import React from 'react'
import Header from './Components/Header/Header'
import Hero from './Components/Hero/Hero'
import WhatIDo from './Components/sections/WhatIDo'
import Resume from './Components/Resume/Resume'
import Portfolio from './Components/Portfolio/Portfolio'
import ProfessionalFooter from './Components/Footer/ProfessionalFooter'
import Testimonial from './Components/Testimonial/Testimonial'
import Contact from './Components/Contact/Contact'

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <WhatIDo />
      <Resume />
      <Portfolio />
      <Testimonial />
      <Contact />
      <ProfessionalFooter />

    </>
  )
}

export default App
