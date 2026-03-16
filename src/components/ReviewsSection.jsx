const reviews = [
  [
    'This mobile shop offers a wide range of devices from affordable to flagship models. Known for reliability and experience.',
    'Prathamesh Rahate',
  ],
  ['Best place for affordable mobile and accessories. Ramesh bhai is very polite and cooperative.', 'Swapnil Sawant'],
  ['Service is excellent and staff is very friendly. After sales service is also good.', 'Ramkant Raut'],
  ['Excellent experience. Permanent store for me to purchase mobiles.', 'Vikas Sharma'],
]

export default function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="section-title">Customer Reviews</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {reviews.map(([quote, name]) => (
          <blockquote key={name} className="card">
            <p className="text-slate-700">“{quote}”</p>
            <footer className="mt-4 font-semibold text-brand-primary">— {name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
