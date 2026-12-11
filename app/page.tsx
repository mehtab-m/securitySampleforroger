import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Clients from '@/components/Clients'
import Services from '@/components/Services'
import FieldReport from '@/components/FieldReport'
import Method from '@/components/Method'
import Reach from '@/components/Reach'
import Founder from '@/components/Founder'
import Recruit from '@/components/Recruit'
import Planner from '@/components/Planner'
import Faq from '@/components/Faq'
import Footer from '@/components/Footer'
import RevealObserver from '@/components/RevealObserver'

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Clients />
        <Services />
        <FieldReport />
        <Method />
        <Reach />
        <Founder />
        <Recruit />
        <Planner />
        <Faq />
      </main>
      <Footer />
      <RevealObserver />
    </>
  )
}
