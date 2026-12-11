interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders a Schema.org JSON-LD script tag for search engines and AI answer engines.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
