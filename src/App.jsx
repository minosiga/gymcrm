import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import ApplicationPreview from './components/ApplicationPreview'
import DesktopPreview from './components/DesktopPreview'
import WhyChooseUs from './components/WhyChooseUs'
import CallToAction from './components/CallToAction'
import ContactUs from './components/ContactUs'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Features />
      <ApplicationPreview />
      <DesktopPreview />
      <WhyChooseUs />
      <CallToAction />
      <ContactUs />
    </div>
  )
}

export default App

