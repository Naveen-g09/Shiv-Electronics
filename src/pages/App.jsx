import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsStrip from '../components/StatsStrip'
import OwnerSection from '../components/OwnerSection'
import ServicesSection from '../components/ServicesSection'
import BrandsSection from '../components/BrandsSection'
import WhyChooseSection from '../components/WhyChooseSection'
import ReviewsSection from '../components/ReviewsSection'
import GallerySection from '../components/GallerySection'
import FaqSection from '../components/FaqSection'
import LocationSection from '../components/LocationSection'
import ContactSection from '../components/ContactSection'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import Footer from '../components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <OwnerSection />
        <ServicesSection />
        <BrandsSection />
        <WhyChooseSection />
        <ReviewsSection />
        <GallerySection />
        <FaqSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
