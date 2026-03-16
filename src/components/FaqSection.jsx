const faqs = [
  ['Do you repair phones same day?', 'Yes, most repairs are completed the same day.'],
  ['Do you sell original accessories?', 'Yes.'],
  ['Do you provide exchange offers?', 'Yes, on selected devices.'],
  ['Do you repair laptops?', 'Yes.'],
]

export default function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <div className="mt-8 space-y-3">
        {faqs.map(([question, answer]) => (
          <details key={question} className="card group">
            <summary className="font-semibold cursor-pointer">{question}</summary>
            <p className="mt-3 text-slate-600">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
