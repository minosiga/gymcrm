import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">
          Your Gym. One Powerful Platform.
        </h1>
        <p className="hero-subtitle">
          Streamline membership enrollment, automate attendance tracking, simplify financial reporting, and gain data-driven insights. 
          Full-stack solution with desktop and web applications for complete gym management.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>
    </section>
  )
}

export default Hero

