import useScrollToTop from '@/hooks/useScrollToTop'

/**
 * Drop this component once inside your router tree (above AppRoutes).
 * It scrolls to the top on every route change automatically.
 *
 * Usage in App.jsx:
 *   <BrowserRouter>
 *     <ScrollToTop />
 *     <AppRoutes />
 *   </BrowserRouter>
 */
const ScrollToTop = () => {
  useScrollToTop()
  return null
}

export default ScrollToTop
