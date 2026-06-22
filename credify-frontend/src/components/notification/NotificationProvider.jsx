import { createContext, useContext, useState, useCallback } from 'react'

const NotificationContext = createContext(null)

/**
 * Provides a global notification store.
 * Wrap your app or dashboard layout with <NotificationProvider>.
 *
 * Usage:
 *   const { notifications, addNotification, markRead, clearAll } = useNotifications()
 */
export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])

  const addNotification = useCallback((notification) => {
    setNotifications(prev => [{
      id: Date.now(),
      read: false,
      time: 'just now',
      ...notification,
    }, ...prev])
  }, [])

  const markRead = useCallback((id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const dismiss = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  const clearAll = useCallback(() => setNotifications([]), [])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount,
      addNotification, markRead, markAllRead, dismiss, clearAll,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used inside NotificationProvider')
  return ctx
}
