import { brandLogos } from '../assets/images'

export default function BrandsSection() {
  return (
    <section id="brands" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="section-title">Brands We Sell</h2>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {brandLogos.map((brand) => (
          <div key={brand.name} className="card flex flex-col items-center justify-center text-center min-h-28">
            <img src={brand.src} alt={`${brand.name} logo`} className="h-8 object-contain mb-2" loading="lazy" />
            <span className="text-sm font-medium">{brand.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
