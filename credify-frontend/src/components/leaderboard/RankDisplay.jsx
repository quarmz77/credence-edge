import { getRankSuffix } from '@/utils/calculateScore'

const RankDisplay = ({ rank, score, badges }) => (
  <div style={{
    background: 'linear-gradient(135deg,#0f3460 0%,#0d7a52 100%)',
    borderRadius: 16, padding: '24px 28px',
    display: 'flex', alignItems: 'center', gap: 24,
    boxShadow: '0 8px 32px rgba(15,52,96,0.2)',
  }}>
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: "'Clash Display',sans-serif",
        fontSize: 48, fontWeight: 800, color: '#fff', lineHeight: 1,
      }}>{getRankSuffix(rank)}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
        Your Rank
      </div>
    </div>
    <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,0.15)' }} />
    <div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginBottom: 4 }}>Total Score</div>
      <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 32, fontWeight: 800, color: '#fff' }}>
        {score} <span style={{ fontSize: 14, fontWeight: 500, opacity: 0.7 }}>pts</span>
      </div>
    </div>
    <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,0.15)' }} />
    <div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginBottom: 4 }}>Badges Earned</div>
      <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 32, fontWeight: 800, color: '#fff' }}>
        {badges} <span style={{ fontSize: 22 }}>🏅</span>
      </div>
    </div>
  </div>
)

export default RankDisplay
