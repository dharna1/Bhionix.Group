import React from 'react'

const SearchBar = ({ placeholder, value, onChange, showIcon = false }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {showIcon && <span className="search-icon">🔍</span>}
    </div>
  )
}

export default SearchBar