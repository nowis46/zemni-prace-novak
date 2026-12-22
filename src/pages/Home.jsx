import { ContentProvider } from '../context/ContentContext.jsx'
import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import About from '../components/About.jsx'
import Machines from '../components/Machines.jsx'
import Gallery from '../components/Gallery.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'
import CookieBanner from '../components/CookieBanner.jsx'
import useReveal from '../hooks/useReveal.js'
import { useContent } from '../context/ContentContext.jsx'

function PageContent() {
  const { loaded } = useContent()
  useReveal([loaded])
  return (
    <div className="site">
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Machines />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}

export default function Home({ initialContent }) {
  return (
    <ContentProvider isAdmin={false} initialContent={initialContent}>
      <PageContent />
    </ContentProvider>
  )
}
