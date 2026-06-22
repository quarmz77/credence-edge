import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls the window to the top whenever the route changes.
 * Place <ScrollToTop /> once inside your router, just above <AppRoutes />.
 *
 * Usage:
 *   import useScrollToTop from '@/hooks/useScrollToTop'
 *   const ScrollToTop = () => { useScrollToTop(); return null }
 */
const useScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}

export default useScrollToTop
