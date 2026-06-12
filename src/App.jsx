import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Culture from './components/Culture'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import CallToAction from './components/CallToAction'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-royal-800"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <Culture />
        <Gallery />
        <Reviews />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
