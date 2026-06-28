/**
 * Renders a JSON-LD structured-data script.
 * Server component — safe to use in layouts and pages.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
