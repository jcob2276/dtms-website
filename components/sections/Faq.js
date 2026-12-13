import { FAQ } from '@/lib/faq';

export default function Faq({ lang }) {
  const faq = FAQ[lang] || FAQ.pl;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };
  return (
    <section className="py-12 bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container max-w-3xl px-6">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 text-center mb-8">{faq.title}</h2>
        <div className="space-y-3">
          {faq.items.map(([question, answer]) => (
            <details key={question} className="bg-white rounded-2xl border border-slate-200 px-5 py-4">
              <summary className="cursor-pointer font-bold text-slate-900">{question}</summary>
              <p className="mt-3 text-slate-600 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
