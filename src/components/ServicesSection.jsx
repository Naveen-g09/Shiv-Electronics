import { Laptop, RefreshCw, Smartphone, Wrench } from 'lucide-react'

const services = [
  { icon: Smartphone, text: 'Mobile phone sales' },
  { icon: Smartphone, text: 'Mobile accessories' },
  { icon: Wrench, text: 'Phone screen replacement' },
  { icon: Wrench, text: 'Battery replacement' },
  { icon: Wrench, text: 'Software flashing / repair' },
  { icon: Laptop, text: 'Laptop repair' },
  { icon: RefreshCw, text: 'Exchange offers' },
  { icon: Smartphone, text: 'Chargers, earphones, covers, tempered glass' },
]

export default function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="section-title">Services</h2>
      <p className="section-subtitle">Complete mobile and repair solutions under one roof.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map(({ icon: Icon, text }) => (
          <article key={text} className="card">
            <Icon className="text-brand-accent" />
            <h3 className="font-semibold mt-4">{text}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
