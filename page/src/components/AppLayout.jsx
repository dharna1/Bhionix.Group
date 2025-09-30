import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BottomNavigation from '../components/BottomNavigation'

const AppLayout = () => {
  const location = useLocation()
  
  // Get current page from pathname
  const getCurrentPage = () => {
    const path = location.pathname
    if (path === '/' || path === '/home') return 'home'
    if (path === '/messages') return 'messages'
    if (path === '/experts') return 'experts'
    if (path === '/bookings') return 'bookings'
    return 'home'
  }

  return (
    <div className="app">
      <div className="main-content">
        <Outlet />
      </div>
      
      <BottomNavigation 
        activeTab={getCurrentPage()}
        onTabChange={() => {}} // Navigation will be handled by React Router
      />
    </div>
  )
}

export default AppLayout