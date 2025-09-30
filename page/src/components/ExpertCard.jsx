import React from 'react'
import ImageWithFallback from './ImageWithFallback'

const ExpertCard = ({ expert, onVideoCall, isLoading }) => {
  return (
    <div className={`expert-card ${!expert.isAvailable ? 'unavailable' : ''}`}>
      <div className="expert-image-container">
        <ImageWithFallback 
          src={expert.image} 
          alt={expert.name} 
          className="expert-image"
          fallbackText={expert.name}
        />
        {expert.isAvailable && <div className="availability-indicator"></div>}
      </div>
      <div className="expert-info">
        <h4>{expert.name}</h4>
        <div className="rating">
          ⭐ {expert.rating} ({expert.reviews} Reviews)
        </div>
        <p>{expert.specialty} | {expert.experience}</p>
        <div className="expert-actions">
          <button 
            className={`video-call-btn ${isLoading ? 'loading' : ''} ${!expert.isAvailable ? 'disabled' : ''}`}
            onClick={() => onVideoCall(expert)}
            disabled={isLoading || !expert.isAvailable}
          >
            {isLoading ? '⏳ Connecting...' : expert.isAvailable ? '📹 Video Call' : '❌ Unavailable'}
          </button>
          <button className="consult-btn">
            {expert.isAvailable ? 'Consult Now' : 'Schedule Later'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExpertCard