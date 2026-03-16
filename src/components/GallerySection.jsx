import { images } from '../assets/images'

const gallery = [
  ['Shop exterior', images.heroExterior],
  ['Shop interior', images.shopInterior],
  ['Owner portrait', images.ownerPortrait],
  ['Product shelves', images.productShelves],
  ['Repair work', images.repairWork],
]

export default function GallerySection() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="section-title">Gallery</h2>
      <p className="section-subtitle">Add your real photos in /public/images to instantly update this section.</p>
      <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {gallery.map(([label, src], index) => (
          <figure key={label} className="break-inside-avoid overflow-hidden rounded-2xl shadow-card">
            <img src={src} alt={label} className={`w-full object-cover ${index % 2 ? 'h-52' : 'h-72'}`} loading="lazy" />
            <figcaption className="px-3 py-2 text-sm bg-white">{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
