import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Process from '@/components/sections/home/Process'
import Pricing from '@/components/sections/home/Pricing'
import Testimonials from '@/components/sections/home/Testimonials'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="process">
        <Process />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}