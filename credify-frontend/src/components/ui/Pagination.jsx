import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Pagination bar — works with usePagination hook.
 *
 * Usage:
 *   const pg = usePagination(items, 6)
 *   <Pagination {...pg} />
 */
const Pagination = ({ page, totalPages, next, prev, goTo, hasNext, hasPrev, from, to, total }) => {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  // Show at most 5 page numbers centred around current
  const visible = pages.filter(p =>
    p === 1 || p === totalPages ||
    (p >= page - 1 && p <= page + 1)
  )

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 0', flexWrap: 'wrap', gap: 12,
    }}>
      <span style={{ fontSize: 13, color: '#7a9ec0' }}>
        Showing <strong style={{ color: '#0d1f35' }}>{from}–{to}</strong> of <strong style={{ color: '#0d1f35' }}>{total}</strong>
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button
          onClick={prev}
          disabled={!hasPrev}
          style={{
            width: 34, height: 34, borderRadius: 8,
            border: '1.5px solid #e1ecf8', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: hasPrev ? 'pointer' : 'not-allowed',
            opacity: hasPrev ? 1 : 0.4,
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { if (hasPrev) e.currentTarget.style.borderColor = '#1565c0' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#e1ecf8' }}
        >
          <ChevronLeft size={15} color="#4a6080" />
        </button>

        {visible.reduce((acc, p, i, arr) => {
          if (i > 0 && arr[i - 1] !== p - 1) {
            acc.push(
              <span key={`gap-${p}`} style={{ fontSize: 13, color: '#c3d8f0', padding: '0 4px' }}>…</span>
            )
          }
          acc.push(
            <button
              key={p}
              onClick={() => goTo(p)}
              style={{
                width: 34, height: 34, borderRadius: 8,
                border: `1.5px solid ${p === page ? '#1565c0' : '#e1ecf8'}`,
                background: p === page ? 'linear-gradient(135deg,#1565c0,#0d7a52)' : '#fff',
                color: p === page ? '#fff' : '#4a6080',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13, fontWeight: p === page ? 700 : 500,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (p !== page) e.currentTarget.style.borderColor = '#1565c0' }}
              onMouseLeave={e => { if (p !== page) e.currentTarget.style.borderColor = '#e1ecf8' }}
            >
              {p}
            </button>
          )
          return acc
        }, [])}

        <button
          onClick={next}
          disabled={!hasNext}
          style={{
            width: 34, height: 34, borderRadius: 8,
            border: '1.5px solid #e1ecf8', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: hasNext ? 'pointer' : 'not-allowed',
            opacity: hasNext ? 1 : 0.4,
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { if (hasNext) e.currentTarget.style.borderColor = '#1565c0' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#e1ecf8' }}
        >
          <ChevronRight size={15} color="#4a6080" />
        </button>
      </div>
    </div>
  )
}

export default Pagination
