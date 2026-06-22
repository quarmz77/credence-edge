import { getRankSuffix } from '@/utils/calculateScore'

const LeaderboardCard = ({ entry, highlight = false }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 16,
    padding: '14px 20px', borderRadius: 12,
    background: highlight
      ? 'linear-gradient(135deg,rgba(15,52,96,0.08),rgba(13,122,82,0.08))'
      : '#fff',
    border: highlight ? '1.5px solid #42a5f5' : '1px solid #e1ecf8',
    boxShadow: highlight ? '0 4px 16px rgba(21,101,192,0.1)' : 'none',
    transition: 'all 0.15s',
  }}>
    <span style={{
      fontFamily: "'Clash Display',sans-serif", fontWeight: 800,
      fontSize: entry.rank <= 3 ? 22 : 16,
      color: entry.rank === 1 ? '#f59e0b' : entry.rank === 2 ? '#94a3b8' : entry.rank === 3 ? '#b45309' : '#7a9ec0',
      width: 36, textAlign: 'center', flexShrink: 0,
    }}>
      {getRankSuffix(entry.rank)}
    </span>
    <span style={{ flex: 1, fontWeight: highlight ? 700 : 500, fontSize: 14, color: '#0d1f35' }}>
      {entry.name}
    </span>
    <span style={{ fontSize: 13, color: '#7a9ec0' }}>{entry.badges} badges</span>
    <span style={{
      fontFamily: "'Clash Display',sans-serif", fontWeight: 800, fontSize: 17,
      background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
    }}>{entry.score} pts</span>
  </div>
)

export default LeaderboardCard
