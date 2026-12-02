import { FAQ } from "../lib/aiFacts";

const TITLES = { en: "Frequently asked questions", ru: "Часто задаваемые вопросы", ka: "ხშირად დასმული კითხვები", he: "Frequently asked questions" };

export default function SiteFaq({ lang = "en" }) {
  const items = FAQ[lang] || FAQ.en;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section aria-labelledby="site-faq" style={{ maxWidth: 900, margin: "48px auto", padding: "0 20px" }} dir={FAQ[lang] ? undefined : "ltr"}>
      <h2 id="site-faq" style={{ marginBottom: 16 }}>{TITLES[lang] || TITLES.en}</h2>
      {items.map(([q, a]) => (
        <details key={q} style={{ borderBottom: "1px solid rgba(128,128,128,.3)", padding: "12px 0" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600 }}>{q}</summary>
          <p style={{ margin: "8px 0 0" }}>{a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </section>
  );
}
