import JsonLd from "./JsonLd";

/** FAQPage schema; only emit it for FAQs that are visible on the same page. */
export default function FaqJsonLd({ faqs }: { faqs?: { q: string; a: string }[] }) {
  if (!faqs || faqs.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a.replace(/\n/g, " ") },
        })),
      }}
    />
  );
}
