const stats = [
  ['4.6★', 'Google Rating'],
  ['10+ Years', 'In Business'],
  ['5000+', 'Happy Customers'],
]

export default function StatsStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 mt-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(([value, label]) => (
          <div key={label} className="card text-center">
            <div className="text-2xl font-bold text-brand-primary">{value}</div>
            <div className="text-slate-600">{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
