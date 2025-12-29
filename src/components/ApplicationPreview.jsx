import React from 'react'
import './ApplicationPreview.css'

const previews = [
  {
    title: 'Dashboard',
    description: 'Real-time metrics and analytics at a glance',
    image: '/images/web/dash1.jpg',
    features: ['Revenue tracking', 'Member statistics', 'Interactive charts']
  },
  {
    title: 'Client Management',
    description: 'Comprehensive member profiles and management',
    image: '/images/web/client.jpg',
    features: ['Member profiles', 'Search & filter', 'Bulk operations']
  },
  {
    title: 'Debt Tracking',
    description: 'Monitor and manage outstanding payments',
    image: '/images/web/debt%20tracking.jpg',
    features: ['Payment tracking', 'Automated reminders', 'Payment history']
  },
  {
    title: 'External Sessions',
    description: 'Schedule and manage training sessions',
    image: '/images/web/sessions.jpg',
    features: ['Session scheduling', 'Coach assignment', 'Revenue calculation']
  },
  {
    title: 'Expense Management',
    description: 'Track operational costs and expenses',
    image: '/images/web/expenses.jpg',
    features: ['Expense logging', 'Monthly reports', 'Category tracking']
  },
  {
    title: 'Reports & Analytics',
    description: 'Generate comprehensive reports and insights',
    image: '/images/web/reports.jpg',
    features: ['PDF/CSV export', 'Data visualization', 'Trend analysis']
  }
]

function ApplicationPreview() {
  return (
    <section id="preview" className="app-preview">
      <div className="app-preview-container">
        <div className="preview-header">
          <h2 className="preview-title">Web Application</h2>
          <p className="preview-subtitle">
            Modern React web portal accessible from any device. Manage your gym operations through a beautiful web interface.
          </p>
        </div>
        <div className="preview-grid">
          {previews.map((preview, index) => (
            <div 
              key={index} 
              className="preview-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="preview-image-container">
                <img 
                  src={preview.image} 
                  alt={preview.title}
                  className="preview-image"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="preview-image-placeholder" style={{ display: 'none' }}>
                  <div className="preview-icon">📊</div>
                  <p className="preview-image-text">{preview.title}</p>
                  <p className="preview-image-hint">Screenshot will load here</p>
                </div>
              </div>
              <div className="preview-content">
                <h3 className="preview-card-title">{preview.title}</h3>
                <p className="preview-card-description">{preview.description}</p>
                <ul className="preview-features">
                  {preview.features.map((feature, idx) => (
                    <li key={idx} className="preview-feature-item">
                      <span className="feature-check">✓</span>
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

export default ApplicationPreview

