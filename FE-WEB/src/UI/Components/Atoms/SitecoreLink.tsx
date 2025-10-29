// components/SitecoreLink.tsx
import * as React from 'react';

type ParsedLink = {
  text?: string;
  url?: string;
  anchor?: string;
  title?: string;
  target?: string;
  linktype?: string;
  class?: string;
  id?: string;
  querystring?: string;
};

function parseSitecoreLink(xml: string): ParsedLink | null {
  if (!xml) return null;

  // Extract attributes from a single self-closing <link ... />
  const attrRegex = /(\w+)="([^"]*)"/g;
  const out: Record<string, string> = {};
  let m: RegExpExecArray | null;
  while ((m = attrRegex.exec(xml)) !== null) {
    out[m[1]] = m[2];
  }
  // Normalize keys to our ParsedLink type
  const parsed: ParsedLink = {
    text: out.text,
    url: out.url,
    anchor: out.anchor,
    title: out.title,
    target: out.target,
    linktype: out.linktype,
    class: out.class,
    id: out.id,
    querystring: out.querystring,
  };
  return parsed;
}

export type SitecoreLinkProps = {
  /** The raw Sitecore link XML, e.g. `<link text="LEARNMORE" linktype="external" url="https://..." target="_blank" />` */
  linkXml: string;
  /** Optional override for className */
  className?: string;
  /** If provided, renders this instead of the `text` attribute */
  children?: React.ReactNode;
};

export function SitecoreLink({ linkXml, className, children }: SitecoreLinkProps) {
  const parsed = React.useMemo(() => parseSitecoreLink(linkXml), [linkXml]);
  if (!parsed) return null;

  // Build href
  let href = parsed.url || '';
  if (parsed.querystring) {
    const qs = parsed.querystring.startsWith('?') ? parsed.querystring : `?${parsed.querystring}`;
    href += qs;
  }
  if (parsed.anchor) {
    const hash = parsed.anchor.startsWith('#') ? parsed.anchor : `#${parsed.anchor}`;
    href += hash;
  }

  // Basic guards
  if (!href) return null;

  const isBlank = parsed.target === '_blank';
  const rel = isBlank ? 'noopener noreferrer' : undefined;

  return (
    <a
      href={href}
      target={parsed.target || undefined}
      rel={rel}
      title={parsed.title || undefined}
      className={className}
      id={parsed.id || undefined}
    >
      {children ?? parsed.text ?? href}
    </a>
  );
}
