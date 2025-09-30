import React, { useState, useMemo } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import ServicesGrid from '../components/ServicesGrid'
import CategoryFilter from '../components/CategoryFilter'
import ExpertCard from '../components/ExpertCard'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isLoading, setIsLoading] = useState(false)

  const experts = [
    {
      id: 1,
      name: 'Adv. Meera Kapoor',
      rating: 4.9,
      reviews: 238,
      specialty: 'Family Law',
      experience: '12+ Yrs',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b743?w=150&h=150&fit=crop&crop=face',
      isAvailable: true
    },
    {
      id: 2,
      name: 'Adv. Albin Thomas',
      rating: 4.7,
      reviews: 218,
      specialty: 'Criminal Law',
      experience: '12+ Yrs',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isAvailable: true
    },
    {
      id: 3,
      name: 'Adv. Vimal Kumar',
      rating: 4.9,
      reviews: 138,
      specialty: 'Corporate Law',
      experience: '12+ Yrs',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isAvailable: false
    },
    {
      id: 4,
      name: 'Adv. Laksmi Kv',
      rating: 4.7,
      reviews: 218,
      specialty: 'Property Law',
      experience: '12+ Yrs',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      isAvailable: true
    }
  ]

  const categories = ['All', 'Family', 'Criminal', 'Property', 'Corporate']

  // Filter experts based on search and category
  const filteredExperts = useMemo(() => {
    let filtered = experts

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(expert =>
        expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        expert.specialty.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(expert =>
        expert.specialty.toLowerCase().includes(selectedCategory.toLowerCase())
      )
    }

    return filtered
  }, [searchQuery, selectedCategory, experts])

  const handleVideoCall = async (expert) => {
    if (!expert.isAvailable) {
      alert(`${expert.name} is currently unavailable. Please try again later.`)
      return
    }

    setIsLoading(true)
    try {
      const zoomUrl = `https://zoom.us/j/meeting-with-${expert.name.replace(/\s+/g, '-').toLowerCase()}`
      window.open(zoomUrl, '_blank')
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      console.log(`Successfully started video call with ${expert.name}`)
    } catch (error) {
      console.error('Failed to start video call:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="home-page">
      <Header showLocation={true} showProfile={true} />
      
      <SearchBar 
        placeholder="Search (For Experts/Services/Articles...)"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <ServicesGrid />

      <div className="featured-section">
        <h3>Featured Legal Experts</h3>
        
        <CategoryFilter 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="experts-grid">
          {filteredExperts.length === 0 ? (
            <div className="no-experts">
              <div className="no-experts-content">
                <span className="no-experts-icon">👨‍⚖️</span>
                <h3>No experts found</h3>
                <p>Try adjusting your search or category filter</p>
              </div>
            </div>
          ) : (
            filteredExperts.map(expert => (
              <ExpertCard 
                key={expert.id}
                expert={expert}
                onVideoCall={handleVideoCall}
                isLoading={isLoading}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage