import { useState } from 'react'
import { Bell, X, CheckCheck } from 'lucide-react'

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'rating',      read: false, time: '2h ago',  message: 'Your "Social Media Campaign" submission has been rated 🟢 Excellent!' },
  { id: 2, type: 'badge',       read: false, time: '2h ago',  message: 'You earned a new Marketing badge! Download it from My Badges.' },
  { id: 3, type: 'project',     read: false, time: '1d ago',  message: 'A new IT project "Build a REST API" is now open. Check it out!' },
  { id: 4, type: 'certificate', read: true,  time: '3d ago',  message: 'Your certificate payment was successful. Download from Certificates.' },
  { id: 5, type: 'system',      read: true,  time: '5d ago',  message: 'Welcome to Credify! Complete your profile to unlock full access.' },
]

const TYPE_ICONS = {
  rating:      '⭐',
  badge:       '🏅',
  project:     '📌',
  certificate: '📜',
  system:      '🔔',
}

const NotificationBell = () => {
  const [open, setOpen]               = useState(false)
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

  const unread = notifications.filter(n => !n.read).length

  const markAllRead = () =>
    setNotifications(ns => ns.map(n => ({ ...n, read: true })))

  const dismiss = (id) =>
    setNotifications(ns => ns.filter(n => n.id !== id))

  return (
    <div style={{ position: 'relative' }}>
      {/* Bell button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'relative',
          width: 38, height: 38, borderRadius: 10,
          background: open ? '#f0f7ff' : 'transparent',
          border: '1.5px solid',
          borderColor: open ? '#c3d8f0' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', transition: 'all 0.15s', color: '#4a6080',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#f0f7ff'
          e.currentTarget.style.borderColor = '#c3d8f0'
        }}
        onMouseLeave={e => {
          if (!open) {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'transparent'
          }
        }}
      >
        <Bell size={17} />
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: -4, right: -4,
            width: 18, height: 18, borderRadius: '50%',
            background: 'linear-gradient(135deg,#1565c0,#0d7a52)',
            color: '#fff', fontSize: 10, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid #fff',
          }}>{unread}</span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            style={{ position: 'fixed', inset: 0, zIndex: 99 }}
            onClick={() => setOpen(false)}
          />

          <div style={{
            position: 'absolute', right: 0, top: 'calc(100% + 10px)',
            width: 360, maxHeight: 440,
            background: '#fff', borderRadius: 14,
            border: '1px solid #e1ecf8',
            boxShadow: '0 12px 40px rgba(10,22,40,0.14)',
            zIndex: 200, overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            animation: 'fadeInUp 0.2s ease both',
          }}>
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 18px',
              borderBottom: '1px solid #e1ecf8',
              flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, fontWeight: 700, color: '#0d1f35' }}>
                  Notifications
                </span>
                {unread > 0 && (
                  <span style={{
                    background: '#dbeafe', color: '#1d4ed8',
                    fontSize: 10, fontWeight: 800,
                    padding: '2px 7px', borderRadius: 10,
                  }}>{unread} new</span>
                )}
              </div>
              {unread > 0 && (
                <button
                  onClick={markAllRead}
                  style={{
                    background: 'none', border: 'none',
                    cursor: 'pointer', color: '#1565c0',
                    fontSize: 12, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}
                >
                  <CheckCheck size={13} /> Mark all read
                </button>
              )}
            </div>

            {/* List */}
            <div style={{ overflowY: 'auto', flex: 1 }}>
              {notifications.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: '#7a9ec0', fontSize: 14 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>🔔</div>
                  No notifications yet.
                </div>
              ) : (
                notifications.map((n, i) => (
                  <div key={n.id} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    padding: '13px 18px',
                    borderBottom: i < notifications.length - 1 ? '1px solid #f0f7ff' : 'none',
                    background: n.read ? '#fff' : '#f0f7ff',
                    transition: 'background 0.15s',
                  }}>
                    {/* Icon */}
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: n.read
                        ? '#f0f7ff'
                        : 'linear-gradient(135deg,rgba(15,52,96,0.1),rgba(13,122,82,0.1))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 17,
                    }}>
                      {TYPE_ICONS[n.type] || '🔔'}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontSize: 13, color: n.read ? '#4a6080' : '#0d1f35',
                        fontWeight: n.read ? 400 : 600,
                        lineHeight: 1.55, margin: 0, marginBottom: 3,
                      }}>{n.message}</p>
                      <span style={{ fontSize: 11.5, color: '#7a9ec0' }}>{n.time}</span>
                    </div>

                    {/* Dismiss */}
                    <button
                      onClick={() => dismiss(n.id)}
                      style={{
                        background: 'none', border: 'none',
                        cursor: 'pointer', color: '#c3d8f0',
                        padding: 2, flexShrink: 0,
                        transition: 'color 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = '#7a9ec0'}
                      onMouseLeave={e => e.currentTarget.style.color = '#c3d8f0'}
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div style={{
              padding: '10px 18px', borderTop: '1px solid #e1ecf8',
              flexShrink: 0, textAlign: 'center',
            }}>
              <button style={{
                background: 'none', border: 'none',
                color: '#1565c0', fontSize: 12.5, fontWeight: 600,
                cursor: 'pointer',
              }}>
                View all notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default NotificationBell
