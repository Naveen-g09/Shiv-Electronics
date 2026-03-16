const links = [
  ['Services', 'services'],
  ['Brands', 'brands'],
  ['Reviews', 'reviews'],
  ['Gallery', 'gallery'],
  ['FAQ', 'faq'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-bold text-lg text-brand-primary">Shiv Electronics</a>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="hover:text-brand-accent transition-colors">{label}</a>
          ))}
        </div>
        <a href="tel:+918898212100" className="rounded-full bg-brand-primary text-white text-sm px-4 py-2">Call Now</a>
      </nav>
    </header>
  )
}
