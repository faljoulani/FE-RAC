// components/sitecore/SearchResults.tsx
import * as React from 'react';
import clsx from 'clsx';

type Field = { name: string; value: string | null };
type ResultItem = {
  name: string;
  displayName?: string | null;
  url?: { path?: string | null } | null;
  fields?: Field[] | null;
};

type Props = {
  pathGuid?: string;
  templateGuid?: string;
  className?: string;
};

function csvEscape(v: string) {
  const s = v ?? '';
  const needsQuotes = /[",\n]/.test(s);
  const escaped = s.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

function downloadCSV(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map(csvEscape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getFieldValue(fields: Field[] | null | undefined, candidates: string[]) {
  if (!fields || fields.length === 0) return null;
  const exact = fields.find((f) => candidates.includes(f.name))?.value;
  if (exact) return exact;

  const lowerSet = new Set(candidates.map((c) => c.toLowerCase()));
  const ci = fields.find((f) => lowerSet.has(f.name.toLowerCase()))?.value;
  if (ci) return ci;

  const fuzzy = fields.find((f) =>
    candidates.some((c) => f.name.toLowerCase().includes(c.toLowerCase()))
  )?.value;

  return fuzzy ?? null;
}

function extractMeta(fields: Field[] | null | undefined) {
  const surveyId = getFieldValue(fields, [
    'SurveyID',
    'SurveyId',
    'surveyId',
    'surveyID',
    'survey_id',
    'survey',
  ]);
  const employeeEmail = getFieldValue(fields, [
    'EmployeeEmail',
    'employeeEmail',
    'Employee E-mail',
    'Email',
    'email',
    'userEmail',
  ]);
  return { surveyId, employeeEmail };
}

function extractQAPairs(fields: Field[] | null | undefined) {
  if (!fields || fields.length === 0) return [];

  const SURVEY_FIELD_CANDIDATES = ['SurveyResult', 'surveyResult', 'SurveyJSON', 'survey', 'data'];

  const raw =
    fields.find((f) => SURVEY_FIELD_CANDIDATES.includes(f.name))?.value ??
    fields.find((f) => f.name.toLowerCase().includes('survey'))?.value ??
    null;

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      return parsed
        .map((x: any) => ({
          question: String(x?.question ?? ''),
          answer: String(x?.answer ?? ''),
        }))
        .filter((x) => x.question || x.answer);
    }

    if (parsed && typeof parsed === 'object') {
      return Object.entries(parsed).map(([k, v]) => ({
        question: String(k),
        answer: String(v as any),
      }));
    }
  } catch {
    return raw ? [{ question: 'Response', answer: String(raw) }] : [];
  }

  return [];
}

export default function SearchResults({ pathGuid, templateGuid, className }: Props) {
  const [data, setData] = React.useState<ResultItem[] | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const url = new URL('/api/SitecoreInterAction/search', window.location.origin);
        if (pathGuid) url.searchParams.set('pathGuid', pathGuid);
        if (templateGuid) url.searchParams.set('templateGuid', templateGuid);

        const resp = await fetch(url.toString(), { method: 'GET' });
        const ct = resp.headers.get('content-type') || '';
        const isJSON = ct.includes('application/json');
        const payload = isJSON ? await resp.json() : await resp.text();

        if (!resp.ok || (isJSON && payload?.success === false)) {
          const msg = isJSON
            ? typeof payload?.error === 'string'
              ? payload.error
              : JSON.stringify(payload?.error ?? payload)
            : `HTTP ${resp.status} ${resp.statusText} — ${String(payload).slice(0, 300)}…`;
          throw new Error(msg);
        }

        const items = isJSON ? (payload?.data?.search?.results ?? []) : [];
        setData(items);
      } catch (e: any) {
        setError(e?.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    }

    run();
  }, [pathGuid, templateGuid]);

  if (loading) {
    return (
      <div className={clsx('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="h-5 w-1/2 rounded bg-gray-200" />
            <div className="mt-2 h-4 w-1/3 rounded bg-gray-200" />
            <div className="mt-4 space-y-2">
              <div className="h-3 w-3/4 rounded bg-gray-200" />
              <div className="h-3 w-2/3 rounded bg-gray-200" />
              <div className="h-3 w-1/2 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={clsx('rounded-xl border border-red-200 bg-red-50 p-4 text-red-800', className)}
      >
        <p className="font-medium">Failed to fetch Sitecore data</p>
        <p className="text-sm opacity-90">{error}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div
        className={clsx('rounded-xl border border-gray-200 bg-white p-6 text-gray-600', className)}
      >
        No results found.
      </div>
    );
  }

  return (
    <div className={clsx('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {data.map((item, idx) => {
        const qa = extractQAPairs(item.fields);
        const { surveyId, employeeEmail } = extractMeta(item.fields);

        // Build a filename
        const baseName =
          (item.displayName || item.name || 'survey')
            .replace(/[^\w\-]+/g, '_')
            .replace(/^_+|_+$/g, '') || 'survey';
        const filename = `${baseName}${surveyId ? `_${String(surveyId).slice(0, 40)}` : ''}.csv`;

        // Prepare CSV rows for this card
        const rows: string[][] = [];
        rows.push(['SurveyID', surveyId || '']);
        rows.push(['EmployeeEmail', employeeEmail || '']);
        rows.push([]); // empty line
        rows.push(['Question', 'Answer']);
        qa.forEach((r) => rows.push([r.question || '', r.answer || '']));

        const hasAnyData = qa.length > 0 || surveyId || employeeEmail;

        if (!hasAnyData) {
          return (
            <article
              key={`${item.name}-${idx}`}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">No survey data found.</p>
            </article>
          );
        }

        return (
          <article
            key={`${item.name}-${idx}`}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="text-xs text-gray-600">
                {surveyId && (
                  <div>
                    <span className="font-medium text-gray-800">SurveyID: </span>
                    <span className="break-all">{surveyId}</span>
                  </div>
                )}
                {employeeEmail && (
                  <div>
                    <span className="font-medium text-gray-800">EmployeeEmail: </span>
                    <span className="break-all">{employeeEmail}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => downloadCSV(filename, rows)}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                aria-label="Download as Excel CSV"
              >
                Download Excel (CSV)
              </button>
            </div>

            {qa.length > 0 && (
              <ul className="space-y-3">
                {qa.map((row, i) => (
                  <li key={i} className="text-sm">
                    <p className="font-medium text-gray-900">{row.question}</p>
                    <p className="mt-0.5 text-gray-700">{row.answer}</p>
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
