import React from 'react'
import './Features.css'

const features = [
  {
    icon: '👥',
    title: 'Client Management',
    description: 'Comprehensive member profiles with search, filter, and bulk CSV upload. Track member history, subscriptions, and engagement all in one place.'
  },
  {
    icon: '📋',
    title: 'Membership Plans',
    description: 'Create, edit, and archive subscription plans with flexible pricing and duration. Manage renewals and plan upgrades effortlessly.'
  },
  {
    icon: '💳',
    title: 'Payment Processing',
    description: 'Integrated Stripe payment gateway for secure transactions. Handle subscriptions, one-time payments, and automated debt collection.'
  },
  {
    icon: '📊',
    title: 'Debt Tracking',
    description: 'Monitor unpaid balances with automated email reminders. Generate print-ready notices and track payment status in real-time.'
  },
  {
    icon: '🏋️',
    title: 'External Sessions',
    description: 'Schedule personal training and group classes with calendar view. Assign coaches and calculate session revenue automatically.'
  },
  {
    icon: '📈',
    title: 'Expense Tracking',
    description: 'Log operational costs (rent, utilities, equipment). Generate monthly expense reports and track financial health.'
  },
  {
    icon: '📑',
    title: 'Reports & Analytics',
    description: 'Export attendance, revenue, and membership trend reports in PDF and CSV formats. Interactive Tableau dashboards for data visualization.'
  },
  {
    icon: '🔐',
    title: 'Role-Based Access',
    description: 'Secure authentication with JWT tokens. Admin, Staff, and Member roles with customizable permissions and feature access control.'
  },
  {
    icon: '📱',
    title: 'RFID Attendance',
    description: 'RFID reader integration for automatic check-ins. Streamline member entry and track attendance without manual input.'
  }
]

function Features() {
  return (
    <section id="features" className="features">
      <div className="features-container">
        <h2 className="features-title">Complete Gym Management Solution</h2>
        <p className="features-subtitle">Desktop and web applications working together to automate your gym operations and drive growth.</p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

