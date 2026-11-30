import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/home/HeroSection'
import ServicesSection from '../components/home/ServicesSection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import TestimonialSection from '../components/home/TestimonialSection'
import SEO from '../components/seo/SEO'

export default function Home() {
  return (
    <div className="page-layout">
      <SEO
        canonical="/"
        description="Tratamientos faciales premium y productos orgánicos en Santiago. Agenda tu cita en línea."
      />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <FeaturedProducts />
        <TestimonialSection />
      </main>
      <Footer />
    </div>
  )
}
