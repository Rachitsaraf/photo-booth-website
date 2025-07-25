import Header from '@/components/landing/Header'
import Hero from '@/components/landing/Hero'
import Services from '@/components/landing/Services'
import Gallery from '@/components/landing/Gallery'
import Testimonials from '@/components/landing/Testimonials'
import Faq from '@/components/landing/Faq'
import Contact from '@/components/landing/Contact'
import Footer from '@/components/landing/Footer'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
