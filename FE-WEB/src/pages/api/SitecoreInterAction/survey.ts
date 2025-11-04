import type { NextApiRequest, NextApiResponse } from 'next';

// ==== STATIC VALUES ====
const SITECORE_AUTH_CLIENT_ID = 'skAUNjCKV3YQyKQWtqUMNR7YlRBU55Bn';
const SITECORE_AUTH_CLIENT_SECRET =
  'arUGOCaL2BFBz9kiIz_IR-BDYhTUtfbkg5jF-VvjyHA623n6rqk_o_OqLkWB5ObM';
const SITECORE_AUTH_AUDIENCE = 'https://api.sitecorecloud.io';

const SITECORE_TEMPLATE_ID = '{95AFD377-3FE8-45C1-8389-360CB72B3769}';
const SITECORE_ITEM_PATH = '/sitecore/content/rac/rac/Data/SurveyResult';
const SITECORE_CM_URL = 'https://xmc-ejadasystemea76-racdev0d75-dev78e4.sitecorecloud.io';

const AUTHORING_ENDPOINT = `${SITECORE_CM_URL}/sitecore/api/authoring/graphql/v1`;

// === Your field IDs ===
const FIELD_IDS = {
  SurveyId: '{25DFBB8E-14A8-40E2-BCE1-DD644D7E6DE2}',
  EmployeeEmail: '{107A4E35-9761-422F-B059-848849D57078}',
  SurveyResult: '{40FD8E8E-E486-4F47-9598-80D7DA49F924}',
};

// --- helpers ---
function normalizeGuid(id: string): string {
  return id.trim().replace(/[{}]/g, '').toUpperCase();
}

async function getAccessToken() {
  const formData = new URLSearchParams();
  formData.append('grant_type', 'client_credentials');
  formData.append('audience', SITECORE_AUTH_AUDIENCE);
  formData.append('client_id', SITECORE_AUTH_CLIENT_ID);
  formData.append('client_secret', SITECORE_AUTH_CLIENT_SECRET);

  const res = await fetch('https://auth.sitecorecloud.io/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData,
  });
  if (!res.ok) throw new Error('Failed to get token: ' + (await res.text().catch(() => '')));
  const data = await res.json();
  return data.access_token as string;
}

async function runGql<T>(
  token: string,
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  const resp = await fetch(AUTHORING_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables }),
  });
  const ct = resp.headers.get('content-type') || '';
  const isJSON = ct.includes('application/json');
  const payload = isJSON ? await resp.json() : await resp.text();
  if (!resp.ok || (isJSON && (payload as any)?.errors?.length)) {
    const err = new Error(
      isJSON
        ? JSON.stringify((payload as any)?.errors ?? payload)
        : `Upstream error: ${resp.status} ${resp.statusText}`
    );
    (err as any).__raw = payload;
    throw err;
  }
  return payload as T;
}

type SchemaInfo = {
  createItemInput: {
    hasParent: boolean;
    hasParentItemId: boolean;
    hasDisplayName: boolean;
    hasLanguage: boolean;
    fieldsKey: 'fields' | 'fieldValues'; // which prop to use in CreateItemInput
  };
  setFieldValuesInput: {
    exists: boolean;
    fieldsKey: 'fields' | 'fieldValues'; // which prop to use inside SetFieldValuesInput
  };
  fieldValueInput: {
    acceptsFieldId: boolean; // FieldValueInput has fieldId
    acceptsName: boolean; // FieldValueInput has name
    valueIsScalarString: boolean;
    valueIsInputObject: boolean;
  };
};

async function introspectSchema(token: string): Promise<SchemaInfo> {
  const q = `
    query Introspect {
      createItem: __type(name: "CreateItemInput") { inputFields { name } }
      setFieldValues: __type(name: "SetFieldValuesInput") { inputFields { name } }
      fieldValue: __type(name: "FieldValueInput") {
        inputFields { name type { kind name ofType { kind name } } }
      }
      mutation: __type(name: "Mutation") { fields { name } }
    }
  `;
  const data = await runGql<any>(token, q);

  const createFields: string[] =
    (data?.data?.createItem?.inputFields ?? []).map((f: any) => f.name) ?? [];
  const setFields: string[] =
    (data?.data?.setFieldValues?.inputFields ?? []).map((f: any) => f.name) ?? [];
  const fvFields: any[] = data?.data?.fieldValue?.inputFields ?? [];
  const fvValue = fvFields.find((f: any) => f.name === 'value');
  const kind = fvValue?.type?.kind ?? fvValue?.type?.ofType?.kind;
  const name = fvValue?.type?.name ?? fvValue?.type?.ofType?.name;

  return {
    createItemInput: {
      hasParent: createFields.includes('parent'),
      hasParentItemId: createFields.includes('parentItemId'),
      hasDisplayName: createFields.includes('displayName'),
      hasLanguage: createFields.includes('language'),
      fieldsKey: createFields.includes('fieldValues') ? 'fieldValues' : 'fields',
    },
    setFieldValuesInput: {
      exists: !!data?.data?.setFieldValues,
      fieldsKey: setFields.includes('fieldValues') ? 'fieldValues' : 'fields',
    },
    fieldValueInput: {
      acceptsFieldId: fvFields.some((f: any) => f.name === 'fieldId'),
      acceptsName: fvFields.some((f: any) => f.name === 'name'),
      valueIsScalarString: kind === 'SCALAR' && name === 'String',
      valueIsInputObject: kind === 'INPUT_OBJECT',
    },
  };
}

function buildFieldValue(
  schema: SchemaInfo,
  idOrName: { fieldId?: string; name?: string },
  raw: string
) {
  const value = schema.fieldValueInput.valueIsScalarString
    ? raw
    : schema.fieldValueInput.valueIsInputObject
      ? { value: raw }
      : raw;

  return { ...idOrName, value };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = req.body;

    // Accept ALL variants
    const surveyId = body?.SurveyID ?? body?.surveyId ?? body?.name;
    const employeeEmail = body?.EmployeeEmail ?? body?.employeeEmail ?? body?.email;
    const surveyResultRaw = body?.SurveyResult ?? body?.surveyResult ?? body?.answers;

    const surveyResult =
      typeof surveyResultRaw === 'string' ? surveyResultRaw : JSON.stringify(surveyResultRaw ?? {});

    if (!surveyId || !employeeEmail || !surveyResult) {
      return res.status(400).json({
        success: false,
        error:
          'Missing required fields: surveyId (or name), employeeEmail (or email), surveyResult (or answers)',
      });
    }

    // Token + schema
    const accessToken = await getAccessToken();
    const schema = await introspectSchema(accessToken);

    // Resolve parent by path
    const getParentQuery = `
      query GetParent($path: String!) {
        item(where: { database: "master", path: $path }) { itemId path name }
      }
    `;
    let parentId: string | undefined;
    try {
      const resp = await runGql<any>(accessToken, getParentQuery, { path: SITECORE_ITEM_PATH });
      parentId = resp?.data?.item?.itemId;
      if (!parentId) throw new Error('Parent not found');
    } catch {
      const searchQuery = `
        query FindByPath($path: String!) {
          search(
            model: {
              index: "sitecore_master_index",
              searchStatement: { criteria: [{ field: "_path", value: $path, criteriaType: EXACT }] }
            }
          ) { results { items { itemId path name } } }
        }
      `;
      const s = await runGql<any>(accessToken, searchQuery, { path: SITECORE_ITEM_PATH });
      parentId = s?.data?.search?.results?.items?.[0]?.itemId;
      if (!parentId) {
        return res.status(500).json({ success: false, error: 'Failed to resolve parent by path' });
      }
    }

    // Determine whether to use fieldId or name (prefer fieldId when available)
    const idKey = schema.fieldValueInput.acceptsFieldId ? 'fieldId' : undefined;
    const nameKey = schema.fieldValueInput.acceptsName ? 'name' : undefined;
    if (!idKey && !nameKey) {
      return res.status(500).json({
        success: false,
        error: 'FieldValueInput does not accept fieldId or name',
      });
    }

    const fv = (k: keyof typeof FIELD_IDS, labelFallback: string) => {
      if (idKey) {
        return buildFieldValue(schema, { fieldId: normalizeGuid(FIELD_IDS[k]) }, labelFallback);
      }
      // fallback to name
      return buildFieldValue(schema, { name: labelFallback }, labelFallback);
    };

    // Build field values
    const fieldValues: Array<Record<string, any>> = [
      // for name fallback we pass the intended field name string (use a stable label)
      buildFieldValue(
        schema,
        idKey ? { fieldId: normalizeGuid(FIELD_IDS.SurveyId) } : { name: 'SurveyId' },
        String(surveyId)
      ),
      buildFieldValue(
        schema,
        idKey ? { fieldId: normalizeGuid(FIELD_IDS.EmployeeEmail) } : { name: 'EmployeeEmail' },
        String(employeeEmail)
      ),
      buildFieldValue(
        schema,
        idKey ? { fieldId: normalizeGuid(FIELD_IDS.SurveyResult) } : { name: 'SurveyResult' },
        String(surveyResult)
      ),
    ];

    // Create item input
    const itemName = `Survey-${Date.now()}`;
    const input: Record<string, any> = {
      name: itemName,
      templateId: SITECORE_TEMPLATE_ID,
    };
    if (schema.createItemInput.hasLanguage) input.language = 'en';

    // IMPORTANT: set the correct key (fields or fieldValues)
    input[schema.createItemInput.fieldsKey] = fieldValues;

    if (schema.createItemInput.hasParentItemId) {
      input.parentItemId = parentId;
    } else if (schema.createItemInput.hasParent) {
      input.parent = parentId;
    } else {
      input.parent = { itemId: parentId };
    }

    if (schema.createItemInput.hasDisplayName) input.displayName = String(surveyId);

    const createMutation = `
      mutation CreateSurvey($input: CreateItemInput!) {
        createItem(input: $input) {
          item { itemId name path }
        }
      }
    `;

    let createdItemId: string | undefined;
    let createdItemPath: string | undefined;

    // Try create with field values
    try {
      const created = await runGql<any>(accessToken, createMutation, { input });
      createdItemId = created?.data?.createItem?.item?.itemId;
      createdItemPath = created?.data?.createItem?.item?.path;
    } catch (e: any) {
      const msg = e?.message ?? '';
      const structural = /wrong structure|EXEC_INVALID_TYPE|argument|field/i.test(msg);

      if (!structural) throw e;

      // Create minimal, then set fields
      const minimal = { ...input };
      delete minimal[schema.createItemInput.fieldsKey];
      delete minimal.displayName;

      const created = await runGql<any>(accessToken, createMutation, { input: minimal });
      createdItemId = created?.data?.createItem?.item?.itemId;
      createdItemPath = created?.data?.createItem?.item?.path;

      if (schema.setFieldValuesInput.exists && createdItemId) {
        const setFieldsMutation = `
          mutation SetFields($input: SetFieldValuesInput!) {
            setFieldValues(input: $input) { item { itemId } }
          }
        `;
        const setInput: any = {
          item: { itemId: createdItemId },
          language: 'en',
        };
        // IMPORTANT: correct key for setFieldValues input
        setInput[schema.setFieldValuesInput.fieldsKey] = fieldValues;

        await runGql<any>(accessToken, setFieldsMutation, { input: setInput });
      }
    }

    if (!createdItemId) {
      return res.status(500).json({ success: false, error: 'CreateItem did not return an itemId' });
    }

    return res.status(200).json({
      success: true,
      item: { itemId: createdItemId, path: createdItemPath },
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err?.message || 'Server error',
      raw: (err as any)?.__raw,
    });
  }
}
