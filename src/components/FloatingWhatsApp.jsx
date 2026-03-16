import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918898212100"
      target="_blank"
      rel="noreferrer"
      className="fixed z-50 bottom-5 right-5 rounded-full bg-emerald-500 p-4 shadow-lg text-white animate-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle />
    </a>
  )
}
