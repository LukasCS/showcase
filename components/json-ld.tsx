/**
 * Structured data for search engines (schema.org vocabulary in JSON-LD) as one script tag in the page.
 * "<" is written as \u003c so that no text in the data can end the script tag early.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
