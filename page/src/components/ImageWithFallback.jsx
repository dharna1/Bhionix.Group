import React, { useState } from 'react'

const ImageWithFallback = ({ src, alt, className, fallbackText }) => {
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    setHasError(true)
  }

  if (hasError) {
    return (
      <div className={`${className} image-fallback`}>
        {fallbackText ? fallbackText.charAt(0).toUpperCase() : alt.charAt(0).toUpperCase()}
      </div>
    )
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className}
      onError={handleError}
    />
  )
}

export default ImageWithFallback