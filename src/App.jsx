import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-navy text-line">
      <Nav />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Footer />
    </div>
  )
}

export default App
