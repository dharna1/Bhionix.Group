import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './App.css'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'
import MessagesPage from './pages/MessagesPage'
import ExpertsPage from './pages/ExpertsPage'
import BookingsPage from './pages/BookingsPage'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: '/',
          element: <Navigate to="/home" replace />
        },
        {
          path: '/home',
          element: <HomePage />
        },
        {
          path: '/messages',
          element: <MessagesPage />
        },
        {
          path: '/experts',
          element: <ExpertsPage />
        },
        {
          path: '/bookings',
          element: <BookingsPage />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
