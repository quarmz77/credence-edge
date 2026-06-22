import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, FolderOpen, BookOpen, Award, FileText } from 'lucide-react'
import { MOCK_PROJECTS, MOCK_COURSES } from '@/utils/constants'
import useDebounce from '@/hooks/useDebounce'

const RESULT_TYPES = {
  project:     { icon: <FolderOpen size={14} />,  color: '#1565c0', bg: '#dbeafe',  label: 'Project' },
  course:      { icon: <BookOpen size={14} />,    color: '#0d7a52', bg: '#dcfce7',  label: 'Course'  },
  badge:       { icon: <Award size={14} />,       color: '#7c3aed', bg: '#ede9fe',  label: 'Badge'   },
  certificate: { icon: <FileText size={14} />,    color: '#b45309', bg: '#fef3c7',  label: 'Cert'    },
}

const GlobalSearch = ({ onClose }) => {
  const [query, setQuery]     = useState('')
  const [results, setResults] = useState([])
  const [active, setActive]   = useState(0)
  const inputRef              = useRef()
  const nav                   = useNavigate()
  const debounced             = useDebounce(query, 250)

  useEffect(() => { inputRef.current?.focus() }, [])

  useEffect(() => {
    if (!debounced.trim()) { setResults([]); return }

    const q = debounced.toLowerCase()

    const projectHits = MOCK_PROJECTS
      .filter(p => p.title.toLowerCase().includes(q) || p.skill.toLowerCase().includes(q))
      .slice(0, 3)
      .map(p => ({ type: 'project', id: p.id, title: p.title, sub: p.company, path: '/projects' }))

    const courseHits = MOCK_COURSES
      .filter(c => c.title.toLowerCase().includes(q) || c.skill.toLowerCase().includes(q))
      .slice(0, 2)
      .map(c => ({ type: 'course', id: c.id, title: c.title, sub: `${c.lessons} lessons · ${c.duration}`, path: '/courses' }))

    setResults([...projectHits, ...courseHits])
    setActive(0)
  }, [debounced])

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)) }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
    if (e.key === 'Enter' && results[active]) {
      nav(results[active].path)
      onClose?.()
    }
    if (e.key === 'Escape') onClose?.()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(10,22,40,0.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '12vh',
      padding: '12vh 20px 20px',
    }} onClick={onClose}>
      <div
        style={{
          width: '100%', maxWidth: 560,
          background: '#fff', borderRadius: 16,
          boxShadow: '0 24px 64px rgba(10,22,40,0.22)',
          overflow: 'hidden',
          animation: 'fadeInUp 0.2s ease both',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Search input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '16px 20px',
          borderBottom: results.length ? '1px solid #e1ecf8' : 'none',
        }}>
          <Search size={18} color="#7a9ec0" style={{ flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search projects, courses, skills…"
            style={{
              flex: 1, border: 'none', outline: 'none',
              fontSize: 16, color: '#0d1f35',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              background: 'transparent',
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ background: '#e1ecf8', border: 'none', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#4a6080' }}>
              <X size={12} />
            </button>
          )}
          <kbd style={{ fontSize: 11, color: '#7a9ec0', background: '#f0f7ff', border: '1px solid #c3d8f0', borderRadius: 5, padding: '2px 6px', flexShrink: 0 }}>
            ESC
          </kbd>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div>
            {results.map((r, i) => {
              const t = RESULT_TYPES[r.type] || RESULT_TYPES.project
              return (
                <button
                  key={`${r.type}-${r.id}`}
                  onClick={() => { nav(r.path); onClose?.() }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    width: '100%', padding: '13px 20px',
                    background: i === active ? '#f0f7ff' : '#fff',
                    border: 'none', cursor: 'pointer',
                    borderBottom: i < results.length - 1 ? '1px solid #f0f7ff' : 'none',
                    textAlign: 'left', transition: 'background 0.1s',
                  }}
                  onMouseEnter={() => setActive(i)}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: t.bg, color: t.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {t.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#0d1f35', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#7a9ec0' }}>{r.sub}</div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 700,
                    background: t.bg, color: t.color,
                    padding: '2px 8px', borderRadius: 20,
                    flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.3px',
                  }}>{t.label}</span>
                </button>
              )
            })}
          </div>
        )}

        {/* Empty state */}
        {query && results.length === 0 && (
          <div style={{ padding: '32px 20px', textAlign: 'center', color: '#7a9ec0' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🔍</div>
            <p style={{ fontSize: 14 }}>No results for <strong style={{ color: '#0d1f35' }}>"{query}"</strong></p>
            <p style={{ fontSize: 12.5, marginTop: 4 }}>Try a skill name, project title, or keyword.</p>
          </div>
        )}

        {/* Quick links when empty */}
        {!query && (
          <div style={{ padding: '14px 20px 18px' }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>Quick Links</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[
                ['📌', 'Projects',     '/projects'],
                ['📚', 'Courses',      '/courses'],
                ['📊', 'Leaderboard',  '/leaderboard'],
                ['📜', 'Certificates', '/dashboard/certificates'],
              ].map(([icon, label, path]) => (
                <button key={label} onClick={() => { nav(path); onClose?.() }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '8px 14px', borderRadius: 20,
                    border: '1.5px solid #c3d8f0', background: '#fff',
                    cursor: 'pointer', fontSize: 13, color: '#4a6080',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 500, transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#1565c0'; e.currentTarget.style.color = '#1565c0' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#c3d8f0'; e.currentTarget.style.color = '#4a6080' }}
                >
                  <span>{icon}</span> {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer hint */}
        <div style={{
          display: 'flex', gap: 16, padding: '10px 20px',
          borderTop: '1px solid #e1ecf8', background: '#fafcff',
        }}>
          {[['↑↓', 'Navigate'], ['↵', 'Open'], ['ESC', 'Close']].map(([key, hint]) => (
            <div key={hint} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <kbd style={{ fontSize: 10, color: '#7a9ec0', background: '#fff', border: '1px solid #c3d8f0', borderRadius: 4, padding: '1px 5px' }}>{key}</kbd>
              <span style={{ fontSize: 11, color: '#7a9ec0' }}>{hint}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GlobalSearch
