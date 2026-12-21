import { FaqItem } from "@/data/articles";

// Server-rendered so every answer is in the page HTML.
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="article-content mt-8" aria-labelledby="faq">
      <h2 id="faq">Frequently Asked Questions</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </section>
  );
}
