import { useState } from 'react'

/**
 * Reusable Tabs component.
 *
 * Usage:
 *   <Tabs
 *     tabs={[
 *       { key: 'overview', label: 'Overview', icon: '⊞' },
 *       { key: 'projects', label: 'Projects', icon: '📌' },
 *     ]}
 *     active={activeTab}
 *     onChange={setActiveTab}
 *   />
 */
const Tabs = ({
  tabs = [],
  active,
  onChange,
  variant = 'pills',  // 'pills' | 'underline' | 'solid'
  size = 'md',
}) => {
  const sizes = { sm: '11px', md: '13.5px', lg: '15px' }
  const fontSize = sizes[size] || sizes.md

  if (variant === 'underline') {
    return (
      <div style={{
        display: 'flex', gap: 0,
        borderBottom: '2px solid #e1ecf8',
        marginBottom: 24,
      }}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onChange?.(tab.key)}
            style={{
              padding: '10px 18px',
              background: 'transparent',
              border: 'none',
              borderBottom: active === tab.key
                ? '2px solid #1565c0'
                : '2px solid transparent',
              marginBottom: '-2px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize,
              fontWeight: active === tab.key ? 700 : 500,
              color: active === tab.key ? '#1565c0' : '#7a9ec0',
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
            {tab.count !== undefined && (
              <span style={{
                background: active === tab.key ? '#dbeafe' : '#f0f7ff',
                color: active === tab.key ? '#1d4ed8' : '#7a9ec0',
                fontSize: 11, fontWeight: 700,
                padding: '1px 7px', borderRadius: 10,
              }}>{tab.count}</span>
            )}
          </button>
        ))}
      </div>
    )
  }

  if (variant === 'solid') {
    return (
      <div style={{
        display: 'flex', gap: 4,
        background: '#f0f7ff',
        padding: 4, borderRadius: 12,
        border: '1px solid #e1ecf8',
        marginBottom: 24,
        flexWrap: 'wrap',
      }}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onChange?.(tab.key)}
            style={{
              flex: 1, minWidth: 80,
              padding: '8px 14px',
              borderRadius: 9,
              border: 'none',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize,
              fontWeight: active === tab.key ? 700 : 500,
              background: active === tab.key
                ? 'linear-gradient(135deg,#1565c0,#0d7a52)'
                : 'transparent',
              color: active === tab.key ? '#fff' : '#7a9ec0',
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              boxShadow: active === tab.key
                ? '0 2px 8px rgba(21,101,192,0.25)'
                : 'none',
            }}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
    )
  }

  // Default: pills
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => onChange?.(tab.key)}
          style={{
            padding: '8px 18px',
            borderRadius: 20,
            border: active === tab.key
              ? 'none'
              : '1.5px solid #c3d8f0',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize,
            fontWeight: active === tab.key ? 700 : 500,
            background: active === tab.key
              ? 'linear-gradient(135deg,#1565c0,#0d7a52)'
              : '#fff',
            color: active === tab.key ? '#fff' : '#4a6080',
            cursor: 'pointer',
            transition: 'all 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            boxShadow: active === tab.key
              ? '0 4px 14px rgba(21,101,192,0.28)'
              : 'none',
          }}
          onMouseEnter={e => {
            if (active !== tab.key) e.currentTarget.style.borderColor = '#1565c0'
          }}
          onMouseLeave={e => {
            if (active !== tab.key) e.currentTarget.style.borderColor = '#c3d8f0'
          }}
        >
          {tab.icon && <span>{tab.icon}</span>}
          {tab.label}
          {tab.count !== undefined && (
            <span style={{
              background: active === tab.key
                ? 'rgba(255,255,255,0.25)'
                : '#f0f7ff',
              color: active === tab.key ? '#fff' : '#7a9ec0',
              fontSize: 11, fontWeight: 800,
              padding: '1px 7px', borderRadius: 10,
            }}>{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  )
}

export default Tabs
