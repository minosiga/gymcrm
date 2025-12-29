import React from 'react'
import './DesktopPreview.css'

const desktopPreviews = [
  {
    title: 'Dashboard',
    description: 'Comprehensive overview with real-time statistics and metrics',
    image: '/images/desktop/dashboard.jpg',
    features: ['New athletes tracking', 'Revenue overview', 'Active members display']
  },
  {
    title: 'Client Management',
    description: 'Manage all your gym members with detailed profiles',
    image: '/images/desktop/list%20of%20clients.jpg',
    features: ['Member profiles', 'Session tracking', 'Registration management']
  },
  {
    title: 'Consumption Analytics',
    description: 'Track gym resources and inventory management',
    image: '/images/desktop/cosumption.jpg',
    features: ['Inventory tracking', 'Resource usage', 'Analytics dashboard']
  },
  {
    title: 'Debt Management',
    description: 'Monitor and manage outstanding payments efficiently',
    image: '/images/desktop/debt.jpg',
    features: ['Debt tracking', 'Payment history', 'Automated reminders']
  },
  {
    title: 'User Management',
    description: 'Control user roles and permissions',
    image: '/images/desktop/users.jpg',
    features: ['Role management', 'User permissions', 'Access control']
  },
  {
    title: 'Offers & Plans',
    description: 'Create and manage membership plans and offers',
    image: '/images/desktop/offers.jpg',
    features: ['Plan creation', 'Pricing management', 'Offer configuration']
  },
  {
    title: 'Charts & Analytics',
    description: 'Visualize data with interactive charts and graphs',
    image: '/images/desktop/charts.jpg',
    features: ['Revenue trends', 'Membership distribution', 'Peak hours analysis']
  },
  {
    title: 'Activity Log',
    description: 'Track all system activities and events',
    image: '/images/desktop/activity.jpg',
    features: ['Activity tracking', 'Event logging', 'System monitoring']
  }
]

function DesktopPreview() {
  return (
    <section id="desktop-preview" className="desktop-preview">
      <div className="desktop-preview-container">
        <div className="desktop-preview-header">
          <h2 className="desktop-preview-title">Desktop Application</h2>
          <p className="desktop-preview-subtitle">
            Powerful JavaFX desktop client for staff operations. Manage your gym with a native desktop experience.
          </p>
        </div>
        <div className="desktop-preview-grid">
          {desktopPreviews.map((preview, index) => (
            <div 
              key={index} 
              className="desktop-preview-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="desktop-preview-image-container">
                <img 
                  src={preview.image} 
                  alt={preview.title}
                  className="desktop-preview-image"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="desktop-preview-image-placeholder" style={{ display: 'none' }}>
                  <div className="desktop-preview-icon">💻</div>
                  <p className="desktop-preview-image-text">{preview.title}</p>
                  <p className="desktop-preview-image-hint">Desktop screenshot</p>
                </div>
              </div>
              <div className="desktop-preview-content">
                <h3 className="desktop-preview-card-title">{preview.title}</h3>
                <p className="desktop-preview-card-description">{preview.description}</p>
                <ul className="desktop-preview-features">
                  {preview.features.map((feature, idx) => (
                    <li key={idx} className="desktop-preview-feature-item">
                      <span className="desktop-feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DesktopPreview

