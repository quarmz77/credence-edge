import LeaderboardTable from '@/components/leaderboard/LeaderboardTable'
import useLeaderboard from '@/hooks/useLeaderboard'
import { useNavigate } from 'react-router-dom'
import CertificateVerification from '@/components/certificate/CertificateVerification'

const Leaderboard = () => {
  const { leaderboard } = useLeaderboard()
  const nav = useNavigate()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 40px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Top 10 Leaderboard</h1>
        <p style={{ color: '#4a6080', fontSize: 15 }}>
          Rankings are based on: <strong>Score = (🟢 × 3) + (🟡 × 2) + (🔴 × 1)</strong>. Projects, submissions and reviews are never shown publicly.
        </p>
      </div>

      {/* Score formula */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 32 }}>
        {[
          ['🟢', 'Excellent', '3 points', 'pill-green'],
          ['🟡', 'Satisfactory', '2 points', 'pill-yellow'],
          ['🔴', 'Needs Improvement', '1 point', 'pill-red'],
        ].map(([emoji, label, pts, cls]) => (
          <div key={label} className="card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{emoji}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{label}</div>
            <span className={`pill ${cls}`}>{pts}</span>
          </div>
        ))}
      </div>

      <LeaderboardTable data={leaderboard} />

      {/* Privacy note */}
      <div style={{ marginTop: 24, padding: '16px 20px', background: '#f0f7ff', borderRadius: 12, border: '1px solid #c3d8f0', fontSize: 13.5, color: '#4a6080', lineHeight: 1.65 }}>
        🔒 <strong>Privacy:</strong> The leaderboard shows only Name, Badges and Score. Projects selected, submissions made and reviewer feedback are <strong>never</strong> visible to anyone else.
      </div>

      {/* Join CTA */}
      <div style={{ marginTop: 32, background: 'linear-gradient(135deg,#0a1628,#0a3d2a)', borderRadius: 16, padding: '36px', textAlign: 'center' }}>
        <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 10 }}>
          Want to appear here?
        </h3>
        <p style={{ color: 'rgba(163,230,208,0.8)', fontSize: 14, marginBottom: 24 }}>
          Complete projects, earn badges, and climb the leaderboard.
        </p>
        <button className="btn btn-primary" onClick={() => nav('/register')}>
          Sign Up Free →
        </button>
      </div>

      {/* Certificate Verify */}
      <div style={{ marginTop: 48 }}>
        <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
          Verify a Certificate
        </h2>
        <p style={{ color: '#4a6080', fontSize: 14, marginBottom: 24 }}>
          Enter a Credify certificate ID to verify its authenticity.
        </p>
        <CertificateVerification />
      </div>
    </div>
  )
}

export default Leaderboard
