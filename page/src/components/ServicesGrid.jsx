import React from 'react'

const ServicesGrid = () => {
  const services = [
    { icon: '📋', title: 'Get Legal Advice' },
    { icon: '🏛️', title: 'Book A Consultation' },
    { icon: '📝', title: 'Draft A Legal Document' },
    { icon: '⚖️', title: 'View Legal Services' }
  ]

  return (
    <div className="services">
      {services.map((service, index) => (
        <div key={index} className="service-item">
          <div className="service-icon">{service.icon}</div>
          <span>{service.title}</span>
        </div>
      ))}
    </div>
  )
}

export default ServicesGrid