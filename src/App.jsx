import Nav from './components/Nav'
import Hero from './sections/Hero'
import Record from './sections/Record'
import Statement from './sections/Statement'
import Focus from './sections/Focus'
import Advisories from './sections/Advisories'
import Technical from './sections/Technical'
import Writing from './sections/Writing'
import Contact, { Footer } from './sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Record />
        <Statement />
        <Focus />
        <Advisories />
        <Technical />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
