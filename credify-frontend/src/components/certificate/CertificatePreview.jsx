import { formatCertificateId } from '@/utils/generateCertificateId'
import { RATINGS } from '@/utils/constants'

const CertificatePreview = ({ badge, userName }) => {
  const rating = RATINGS[badge?.rating?.toUpperCase()]

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0a1628 0%, #0a3d2a 50%, #0d2040 100%)',
      borderRadius: 16, padding: '48px 52px', textAlign: 'center',
      border: '1px solid rgba(255,255,255,0.12)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* BG circles */}
      {[[-60, -60, 220], [70, 60, 180]].map(([l, t, s], i) => (
        <div key={i} style={{
          position: 'absolute', left: `${l}%`, top: `${t}%`,
          width: s, height: s, borderRadius: '50%',
          background: i === 0 ? 'rgba(15,52,96,0.3)' : 'rgba(13,122,82,0.2)',
          pointerEvents: 'none',
        }} />
      ))}
      <div style={{ position: 'relative' }}>
        <div style={{
          fontFamily: "'Clash Display',sans-serif", fontWeight: 800,
          fontSize: 13, letterSpacing: '2px', color: 'rgba(255,255,255,0.45)',
          textTransform: 'uppercase', marginBottom: 24,
        }}>Certificate of Achievement</div>

        <div style={{ fontSize: 48, marginBottom: 16 }}>🏅</div>

        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 8 }}>This certifies that</div>
        <div style={{
          fontFamily: "'Clash Display',sans-serif", fontSize: 28, fontWeight: 700,
          color: '#fff', marginBottom: 16, letterSpacing: '-0.5px',
        }}>{userName || 'Annastasia Amarachi'}</div>

        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>has successfully completed</div>
        <div style={{
          fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700,
          background: 'linear-gradient(90deg,#4dd9a8,#90caf9)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          marginBottom: 8,
        }}>{badge?.title}</div>

        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>
          Skill: {badge?.skill} · {badge?.company}
        </div>

        {rating && (
          <div style={{
            display: 'inline-block', padding: '6px 18px', borderRadius: 20,
            background: rating.bg, color: rating.color,
            fontWeight: 700, fontSize: 13, marginBottom: 24,
          }}>
            {rating.emoji} {rating.label}
          </div>
        )}

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20,
          fontSize: 11.5, color: 'rgba(255,255,255,0.35)',
          fontFamily: 'monospace', letterSpacing: '0.5px',
        }}>
          Issued by Credify · {badge?.date} · ID: {formatCertificateId(badge?.certId || 'CRED-2025-DEMO')}
        </div>
      </div>
    </div>
  )
}

export default CertificatePreview
