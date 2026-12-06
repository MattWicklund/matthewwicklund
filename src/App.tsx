import Navbar from './components/Navbar/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Accessibility from './sections/Accessibility'
import Engineering from './sections/Engineering'
import MusicTransition from './sections/MusicTransition'
import Music from './sections/Music'
import ArtistRelationships from './sections/ArtistRelationships'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Engineering />
        <Accessibility />
        <MusicTransition />
        <Music />
        <ArtistRelationships />
        <Contact />
      </main>
    </>
  )
}

export default App
