import type { NextApiRequest, NextApiResponse } from 'next';

type Ok<T> = { success: true; data: T };
type Err = { success: false; error: string; raw?: unknown };

// === Configure these via env ===
// Example:
// SITECORE_EDGE_URL="https://edge.sitecorecloud.io/api/graph/edge/v1?site=your-site-name"
// SITECORE_EDGE_API_KEY="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
const EDGE_URL =
  'https://xmc-ejadasystemea76-racdev0d75-dev78e4.sitecorecloud.io/sitecore/api/graph/edge';
const EDGE_API_KEY = ' {3897236B-0977-4BD9-B947-035887D286CC}';

// Default filters if none are supplied by the component
const DEFAULT_PATH_GUID = '{8CCB4C44-A8DF-43D4-A187-DA71E7C4CE18}';
const DEFAULT_TEMPLATE_GUID = '{95AFD377-3FE8-45C1-8389-360CB72B3769}';

const QUERY = /* GraphQL */ `
  query Search($pathGuid: String!, $templateGuid: String!) {
    search(
      where: {
        AND: [
          { name: "_path", value: $pathGuid, operator: CONTAINS }
          { name: "_templates", value: $templateGuid, operator: EQ }
        ]
      }
    ) {
      results {
        name
        displayName
        url {
          path
        }
        fields {
          name
          value
        }
      }
    }
  }
`;

export default async function handler(req: NextApiRequest, res: NextApiResponse<Ok<any> | Err>) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    if (!EDGE_URL || !EDGE_API_KEY) {
      return res.status(500).json({
        success: false,
        error:
          'Missing SITECORE_EDGE_URL or SITECORE_EDGE_API_KEY. Set them in your environment and redeploy.',
      });
    }

    const pathGuid =
      (typeof req.query.pathGuid === 'string' && req.query.pathGuid.trim()) || DEFAULT_PATH_GUID;
    const templateGuid =
      (typeof req.query.templateGuid === 'string' && req.query.templateGuid.trim()) ||
      DEFAULT_TEMPLATE_GUID;

    const body = JSON.stringify({
      query: QUERY,
      variables: { pathGuid, templateGuid },
    });

    const scResp = await fetch(EDGE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        sc_apikey: EDGE_API_KEY,
      },
      body,
    });

    // If Sitecore returns a non-200, try to parse JSON to expose GraphQL errors.
    const text = await scResp.text();
    let parsed: any = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      // leave parsed as null; we’ll surface raw text
    }

    if (!scResp.ok || parsed?.errors) {
      const msg =
        parsed?.errors?.map((e: any) => e?.message).join(' | ') ||
        `Upstream ${scResp.status} ${scResp.statusText}`;
      return res.status(502).json({ success: false, error: msg, raw: parsed ?? text });
    }

    // Success
    // Optional: small cache to reduce chatter (tune to your needs)
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

    return res.status(200).json({ success: true, data: parsed.data });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err?.message || 'Unexpected server error',
    });
  }
}
