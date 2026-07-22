import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Statistics from '@/components/sections/Statistics'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Programs from '@/components/sections/Programs'
import Pricing from '@/components/sections/Pricing'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'
import Location from '@/components/sections/Location'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Statistics />
      <WhyChooseUs />
      <Programs />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Location />
    </>
  )
}
