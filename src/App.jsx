import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import About from './components/About.jsx'
import WhyNicky from './components/WhyNicky.jsx'
import WhoITrain from './components/WhoITrain.jsx'
import Plan from './components/Plan.jsx'
import Programs from './components/Programs.jsx'
import Pricing from './components/Pricing.jsx'
import Testimonials from './components/Testimonials.jsx'
// Gallery is off until the photos are ready. Put back the import, the <Gallery />
// below and change the divider under it to from="card" to switch it on again.
// import Gallery from './components/Gallery.jsx'
import WhySwimming from './components/WhySwimming.jsx'
import Faq from './components/Faq.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import { WaveDivider } from './components/ui.jsx'

export default function App() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <HowItWorks />
        <WaveDivider from="shell" to="card" />
        <About />
        <WhyNicky />
        <WhoITrain />
        <WaveDivider from="card" to="mist" />
        <Plan />
        <Programs />
        <Pricing />
        <Testimonials />
        <WaveDivider from="shell" to="deep" />
        <WhySwimming />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
