import React from 'react'
import ImageWithFallback from './ImageWithFallback'

const MessageItem = ({ message, onJoinZoomCall, isLoading }) => {
  return (
    <div className="message-item">
      <div className="message-avatar-container">
        <ImageWithFallback 
          src={message.avatar} 
          alt={message.name} 
          className="message-avatar"
          fallbackText={message.name}
        />
        {message.isOnline && <div className="online-indicator"></div>}
      </div>
      <div className="message-content">
        <div className="message-header">
          <h4>{message.name}</h4>
          <span className="message-time">{message.time}</span>
        </div>
        <p className="message-text">{message.message}</p>
        <div className="message-actions">
          <button 
            className={`zoom-call-btn ${isLoading ? 'loading' : ''}`}
            onClick={() => onJoinZoomCall(message.name)}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Connecting...' : '📹 Join Zoom Call'}
          </button>
          {!message.isOnline && (
            <span className="last-seen">Last seen {message.lastSeen}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default MessageItem