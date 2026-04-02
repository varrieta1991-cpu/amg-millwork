import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import About from '@/components/About'
import Services from '@/components/Services'
import Process from '@/components/Process'
import Gallery from '@/components/Gallery'
import Philosophy from '@/components/Philosophy'
import Values from '@/components/Values'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Process />
        <Gallery />
        <Philosophy />
        <Values />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
