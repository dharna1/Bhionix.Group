import React from 'react'

const Header = ({ title, showLocation = false, showProfile = false }) => {
  return (
    <div className="header">
      {showLocation ? (
        <div className="location">
          <span className="location-icon">✈️</span>
          <div>
            <h3>Bengaluru</h3>
            <p>Cubbon Park, Vidhana Soudha</p>
          </div>
        </div>
      ) : (
        <h2 className="page-title">{title}</h2>
      )}
      
      {showProfile && (
        <div className="profile-icon">👤</div>
      )}
    </div>
  )
}

export default Header