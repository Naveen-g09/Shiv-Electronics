const points = [
  '10+ years experience',
  'Best price guarantee',
  'Fast repair service',
  'Latest smartphones',
  'Trusted local shop',
]

const offers = [
  'Best price guarantee on smartphones',
  'Exchange offers available',
  'Special discount deals',
  'Latest smartphones available at the best offers',
]

export default function WhyChooseSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="section-title">Why Choose Shiv Electronics</h2>
          <ul className="mt-6 space-y-3">
            {points.map((point) => <li key={point}>✅ {point}</li>)}
          </ul>
        </div>
        <div className="card bg-slate-900 text-white">
          <h3 className="text-2xl font-bold">Latest Offers</h3>
          <ul className="mt-6 space-y-3 text-slate-200">
            {offers.map((offer) => <li key={offer}>🔥 {offer}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
