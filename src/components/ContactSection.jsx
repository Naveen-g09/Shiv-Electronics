import { Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-16">
      <div className="card">
        <h2 className="section-title">Contact Shiv Electronics</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div>
            <Phone className="text-brand-accent" />
            <h3 className="font-semibold mt-2">Phone</h3>
            <a href="tel:+918898212100" className="text-slate-600">+91 8898212100</a>
          </div>
          <div>
            <MapPin className="text-brand-accent" />
            <h3 className="font-semibold mt-2">Address</h3>
            <p className="text-slate-600">CHS Plot-11A, Arm Arcade, Shop No-09, Beside Jhama Sweets, Sector 7, Kharghar, Maharashtra 410210</p>
          </div>
          <div>
            <Clock3 className="text-brand-accent" />
            <h3 className="font-semibold mt-2">Business Hours</h3>
            <p className="text-slate-600">9:30 AM – 10:30 PM<br/>Open All Days</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="tel:+918898212100" className="rounded-full bg-brand-primary text-white px-5 py-3 font-semibold">Call Now</a>
          <a href="https://wa.me/918898212100" target="_blank" rel="noreferrer" className="rounded-full bg-emerald-500 text-white px-5 py-3 font-semibold inline-flex items-center gap-2"><MessageCircle size={18}/>WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
