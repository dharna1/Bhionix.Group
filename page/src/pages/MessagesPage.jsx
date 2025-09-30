import React, { useState, useMemo } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import MessageItem from '../components/MessageItem'

const MessagesPage = () => {
  const [chatSearch, setChatSearch] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const messages = [
    {
      id: 1,
      name: 'Adv. Albin Thomas',
      message: 'Fusce Volutpat Lectus Et Nisl Consectetur Et...',
      time: '8:15 PM',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      isOnline: true,
      lastSeen: 'now'
    },
    {
      id: 2,
      name: 'Adv. Meera Kapoor',
      message: 'Lorem Ipsum Dolor Sit Amet, Consectetur Ad...',
      time: '8:15 PM',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b743?w=100&h=100&fit=crop&crop=face',
      isOnline: false,
      lastSeen: '2 hours ago'
    },
    {
      id: 3,
      name: 'Adv. Anjali Mehra',
      message: 'Please Continue The Medication For 5 More...',
      time: '8:15 PM',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      isOnline: true,
      lastSeen: 'now'
    },
    {
      id: 4,
      name: 'Adv. Laksmi Kv',
      message: 'Donec A Eros Justo. Fusce Egestas Tristique...',
      time: '8:15 PM',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      isOnline: false,
      lastSeen: '1 day ago'
    }
  ]

  // Filter messages based on search
  const filteredMessages = useMemo(() => {
    if (!chatSearch.trim()) return messages
    return messages.filter(message =>
      message.name.toLowerCase().includes(chatSearch.toLowerCase())
    )
  }, [chatSearch, messages])

  const handleJoinZoomCall = async (expertName) => {
    setIsLoading(true)
    try {
      const zoomUrl = `https://zoom.us/j/meeting-with-${expertName.replace(/\s+/g, '-').toLowerCase()}`
      window.open(zoomUrl, '_blank')
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Show success message instead of alert
      console.log(`Successfully joined Zoom call with ${expertName}`)
    } catch (error) {
      console.error('Failed to join Zoom call:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartNewChat = () => {
    // Implement new chat functionality
    console.log('Starting new chat...')
  }

  return (
    <div className="messages-page">
      <div className="messages-header">
        <Header title="Messages" />
        <div className="messages-search">
          <SearchBar 
            placeholder="Search Chats By Adv Name"
            value={chatSearch}
            onChange={(e) => setChatSearch(e.target.value)}
            showIcon={true}
          />
        </div>
      </div>

      <div className="messages-list">
        {filteredMessages.length === 0 ? (
          <div className="no-messages">
            <div className="no-messages-content">
              <span className="no-messages-icon">💬</span>
              <h3>No conversations found</h3>
              <p>Try searching with a different name or start a new conversation</p>
            </div>
          </div>
        ) : (
          filteredMessages.map(message => (
            <MessageItem 
              key={message.id}
              message={message}
              onJoinZoomCall={handleJoinZoomCall}
              isLoading={isLoading}
            />
          ))
        )}
      </div>

      <button 
        className="floating-action-btn"
        onClick={handleStartNewChat}
        aria-label="Start new conversation"
      >
        💬
      </button>
    </div>
  )
}

export default MessagesPage