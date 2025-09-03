import React from 'react'
import Navbar from './components/Navbar'
import About from './components/About'

import Hero from './components/Hero'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Courses from './components/Courses'



const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Courses />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App