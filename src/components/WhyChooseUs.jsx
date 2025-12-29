import React from 'react'
import './WhyChooseUs.css'

const benefits = [
  {
    title: 'Full-Stack Architecture',
    description: 'JavaFX desktop app for staff, React web portal for members, and Spring Boot REST APIs. Cross-platform support with MySQL database.'
  },
  {
    title: 'Data-Driven Insights',
    description: 'Interactive Tableau dashboards provide real-time analytics on membership trends, revenue streams, and customer behavior patterns.'
  },
  {
    title: 'Secure & Scalable',
    description: 'JWT authentication, role-based access control, and modular design. Built to scale as your gym grows with future mobile app support.'
  }
]

function WhyChooseUs() {
  return (
    <section id="why-us" className="why-choose-us">
      <div className="why-choose-us-container">
        <h2 className="why-choose-us-title">Why Choose Us?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="benefit-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

