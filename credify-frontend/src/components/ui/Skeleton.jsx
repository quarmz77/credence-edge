/**
 * Skeleton loading placeholder components.
 * Use while data is loading instead of spinners for a smoother UX.
 *
 * Usage:
 *   <Skeleton width={200} height={20} />
 *   <SkeletonCard />
 *   <SkeletonTable rows={5} />
 */

const Skeleton = ({
  width = '100%',
  height = 16,
  borderRadius = 8,
  style = {},
}) => (
  <div style={{
    width,
    height,
    borderRadius,
    background: 'linear-gradient(90deg, #e1ecf8 25%, #f0f7ff 50%, #e1ecf8 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s ease-in-out infinite',
    ...style,
  }}>
    <style>{`
      @keyframes shimmer {
        0%   { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `}</style>
  </div>
)

export const SkeletonCard = () => (
  <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Skeleton width={80} height={22} borderRadius={20} />
      <Skeleton width={60} height={22} borderRadius={20} />
    </div>
    <Skeleton width="70%" height={20} />
    <Skeleton width="100%" height={14} />
    <Skeleton width="85%" height={14} />
    <Skeleton width="90%" height={14} />
    <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
      <Skeleton width={90} height={14} />
      <Skeleton width={70} height={14} />
      <Skeleton width={60} height={14} />
    </div>
    <Skeleton width="100%" height={38} borderRadius={10} style={{ marginTop: 4 }} />
  </div>
)

export const SkeletonProjectGrid = ({ count = 4 }) => (
  <div className="grid-2" style={{ gap: 20 }}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export const SkeletonTable = ({ rows = 5, cols = 4 }) => (
  <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
    {/* Header */}
    <div style={{
      padding: '14px 24px',
      borderBottom: '1px solid #e1ecf8',
      display: 'flex', gap: 16,
    }}>
      {Array.from({ length: cols }).map((_, i) => (
        <Skeleton key={i} width={80 + i * 20} height={12} />
      ))}
    </div>
    {/* Rows */}
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} style={{
        padding: '16px 24px',
        borderBottom: i < rows - 1 ? '1px solid #e1ecf8' : 'none',
        display: 'flex', gap: 16, alignItems: 'center',
        background: i % 2 === 0 ? '#fff' : '#fafcff',
      }}>
        {Array.from({ length: cols }).map((_, j) => (
          <Skeleton key={j} width={60 + j * 30} height={14} />
        ))}
      </div>
    ))}
  </div>
)

export const SkeletonProfile = () => (
  <div className="card" style={{ padding: '28px' }}>
    <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 24 }}>
      <Skeleton width={80} height={80} borderRadius="50%" style={{ flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Skeleton width="60%" height={22} />
        <Skeleton width="40%" height={14} />
        <div style={{ display: 'flex', gap: 8 }}>
          <Skeleton width={60} height={22} borderRadius={20} />
          <Skeleton width={80} height={22} borderRadius={20} />
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {[90, 70, 80, 65].map((w, i) => (
        <Skeleton key={i} width={`${w}%`} height={14} />
      ))}
    </div>
  </div>
)

export const SkeletonBadgeCard = () => (
  <div className="card" style={{ padding: '24px', display: 'flex', gap: 20, alignItems: 'center' }}>
    <Skeleton width={80} height={80} borderRadius={16} style={{ flexShrink: 0 }} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Skeleton width={70} height={22} borderRadius={20} />
        <Skeleton width={90} height={22} borderRadius={20} />
      </div>
      <Skeleton width="65%" height={18} />
      <div style={{ display: 'flex', gap: 12 }}>
        <Skeleton width={110} height={14} />
        <Skeleton width={90} height={14} />
      </div>
    </div>
    <Skeleton width={120} height={36} borderRadius={10} style={{ flexShrink: 0 }} />
  </div>
)

export default Skeleton
