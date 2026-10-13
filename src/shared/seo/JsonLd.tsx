// Structured data reaches the DOM through dangerouslySetInnerHTML, so a raw "<" would let a
// product name containing "</script>" close the tag early and turn data into executable markup.
// Escaping every "<" keeps the JSON byte-identical for parsers while making that impossible.
// The prop stays `object` (not Record<string, unknown>) because interfaces have no implicit
// index signature, so the typed payloads the builders return would not be assignable.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
