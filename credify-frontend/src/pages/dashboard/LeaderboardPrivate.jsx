import useLeaderboard from '@/hooks/useLeaderboard'
import useAuth from '@/hooks/useAuth'
import LeaderboardTable from '@/components/leaderboard/LeaderboardTable'
import RankDisplay from '@/components/leaderboard/RankDisplay'

const LeaderboardPrivate = () => {
  const { leaderboard, userRank } = useLeaderboard()
  const { user } = useAuth()

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Leaderboard</h1>
        <p>Your ranking among all Credify students. Score = (🟢×3) + (🟡×2) + (🔴×1)</p>
      </div>

      {/* Your rank card */}
      <div style={{ marginBottom: 28 }}>
        <RankDisplay rank={userRank.rank} score={userRank.score} badges={userRank.badges} />
      </div>

      {/* How score works */}
      <div className="grid-3" style={{ gap: 14, marginBottom: 28 }}>
        {[
          ['🟢', 'Excellent', '3 points', 'pill-green'],
          ['🟡', 'Satisfactory', '2 points', 'pill-yellow'],
          ['🔴', 'Needs Improvement', '1 point', 'pill-red'],
        ].map(([emoji, label, pts, cls]) => (
          <div key={label} className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 6 }}>{emoji}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>{label}</div>
            <span className={`pill ${cls}`}>{pts}</span>
          </div>
        ))}
      </div>

      {/* Top 10 table */}
      <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
        Top 10 This Month
      </h2>
      <LeaderboardTable data={leaderboard} highlightName={user?.name} />

      {/* Tip */}
      <div style={{
        marginTop: 20, padding: '16px 18px',
        background: '#f0f7ff', borderRadius: 12, border: '1px solid #c3d8f0',
        fontSize: 13.5, color: '#4a6080', lineHeight: 1.65,
      }}>
        💡 <strong>Tip:</strong> Complete more projects and aim for Excellent ratings to climb faster.
        Tie-breakers go to: (1) Total score, (2) Number of badges, (3) Green count.
      </div>

      {/* Privacy note */}
      <div style={{
        marginTop: 14, padding: '14px 18px',
        background: '#f0fdf4', borderRadius: 12, border: '1px solid #bbf7d0',
        fontSize: 13, color: '#166534',
      }}>
        🔒 <strong>Privacy:</strong> The public leaderboard shows only Name, Badges and Score.
        Projects, submissions, and reviews are <strong>never</strong> visible to others.
      </div>
    </div>
  )
}

export default LeaderboardPrivate
