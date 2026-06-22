import { useState, useEffect } from 'react'

/**
 * Returns current window width and height.
 * Useful for conditional rendering based on screen size.
 *
 * Usage:
 *   const { width, isMobile, isTablet } = useWindowSize()
 */
const useWindowSize = () => {
  const [size, setSize] = useState({
    width:  window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return {
    width:    size.width,
    height:   size.height,
    isMobile: size.width < 640,
    isTablet: size.width >= 640 && size.width < 1024,
    isDesktop:size.width >= 1024,
  }
}

export default useWindowSize
