import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { images } from '../assets/images'

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
      <div className="relative overflow-hidden rounded-3xl min-h-[520px] flex items-end p-6 md:p-10 shadow-card fade-in-up" style={{
        backgroundImage: `linear-gradient(to top, rgba(15,23,42,.72), rgba(15,23,42,.35)), url(${images.heroExterior})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div className="max-w-2xl text-white">
          <p className="font-semibold text-blue-200">Latest Smartphones. Best Prices. Trusted Since 10+ Years.</p>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3">Best Mobile Store in Kharghar</h1>
          <p className="mt-4 text-slate-100">Shiv Electronics is your neighborhood mobile phone store and trusted repair center in Navi Mumbai.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:+918898212100" className="rounded-full bg-brand-accent px-5 py-3 font-semibold inline-flex items-center gap-2"><Phone size={18}/>Call Now</a>
            <a href="https://maps.app.goo.gl/Hr7ZzXwDFkhmkiB59" target="_blank" rel="noreferrer" className="rounded-full bg-white/15 backdrop-blur px-5 py-3 font-semibold inline-flex items-center gap-2 border border-white/40"><MapPin size={18}/>Get Directions</a>
            <a href="https://wa.me/918898212100" target="_blank" rel="noreferrer" className="rounded-full bg-emerald-500 px-5 py-3 font-semibold inline-flex items-center gap-2"><MessageCircle size={18}/>WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
