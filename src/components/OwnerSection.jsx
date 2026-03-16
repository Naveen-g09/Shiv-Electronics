import { images } from '../assets/images'

export default function OwnerSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" id="owner">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img src={images.ownerPortrait} alt="Ramesh Purohit, owner of Shiv Electronics" className="w-full h-[360px] object-cover rounded-3xl shadow-card" />
        <div>
          <h2 className="section-title">Meet the Owner: Ramesh Purohit</h2>
          <p className="section-subtitle">For more than 10 years, Ramesh Purohit has helped customers choose the right phones, get fair prices, and receive genuine service. Locals trust him for honest advice, friendly support, and dependable after-sales care.</p>
        </div>
      </div>
    </section>
  )
}
