import { FaqItem } from "@/data/articles";

// Server-rendered so every answer is in the page HTML.
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-line" aria-labelledby="faq">
      <h2 id="faq" className="font-serif text-2xl font-bold">
        Frequently asked questions
      </h2>
      <div className="mt-4 divide-y divide-line">
        {faqs.map((faq) => (
          <div key={faq.question} className="py-4">
            <h3 className="font-semibold">{faq.question}</h3>
            <p className="mt-1.5 text-ink leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
