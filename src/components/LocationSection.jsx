export default function LocationSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" id="location">
      <h2 className="section-title">Find Us in Kharghar</h2>
      <p className="section-subtitle">CHS Plot-11A, Arm Arcade, Shop No-09, Beside Jhama Sweets, Sector 7, Kharghar, Maharashtra 410210</p>
      <div className="mt-8 rounded-3xl overflow-hidden shadow-card border border-slate-200">
        <iframe
          title="Shiv Electronics Google Map"
          src="https://www.google.com/maps?q=Shiv+Electronics+Kharghar&output=embed"
          width="100%"
          height="420"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
