import React from 'react'
import { useNavigate } from 'react-router-dom'

const BottomNavigation = ({ activeTab }) => {
  const navigate = useNavigate()
  
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home', path: '/home' },
    { id: 'messages', icon: '💬', label: 'Messages', path: '/messages' },
    { id: 'experts', icon: '👨‍⚖️', label: 'Experts', path: '/experts' },
    { id: 'bookings', icon: '📅', label: 'Bookings', path: '/bookings' }
  ]

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <div className="bottom-navigation">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => handleNavigation(item.path)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  )
}

export default BottomNavigation