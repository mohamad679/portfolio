'use client'

import { useState, useEffect } from 'react'

export default function PageEntrance() {
  const [opacity, setOpacity] = useState(1)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Start the fade out slightly after mount to allow CSS transitions to trigger
    const fadeTimeout = setTimeout(() => {
      setOpacity(0)
    }, 50)

    // Set visibility to false (display: none equivalent) after the 0.6s transition is complete
    const hideTimeout = setTimeout(() => {
      setIsVisible(false)
    }, 650)

    return () => {
      clearTimeout(fadeTimeout)
      clearTimeout(hideTimeout)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      style={{
        transition: 'opacity 0.6s ease-out',
        opacity: opacity,
      }}
      className="fixed inset-0 bg-[#050505] z-50 pointer-events-none"
    />
  )
}
