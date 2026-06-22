import Button from '@/components/common/Button'
import { SkillTag } from '@/components/badge/RatingBadge'
import { Trophy } from 'lucide-react'

const CourseCompletionCard = ({ course, onClaim, onGetCert }) => (
  <div style={{
    background: 'linear-gradient(135deg,#0f3460 0%,#0d7a52 100%)',
    borderRadius: 16, padding: '36px', textAlign: 'center',
    boxShadow: '0 12px 40px rgba(15,52,96,0.25)',
  }}>
    <div style={{
      width: 72, height: 72, borderRadius: '50%',
      background: 'rgba(255,255,255,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      margin: '0 auto 20px', fontSize: 36,
    }}>🏅</div>

    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
      <SkillTag skill={course.skill} />
    </div>

    <h2 style={{
      fontFamily: "'Clash Display',sans-serif",
      fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 8,
    }}>Course Completed!</h2>
    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 28, lineHeight: 1.65 }}>
      You've completed <strong style={{ color: '#fff' }}>{course.title}</strong>.<br />
      Claim your free badge or pay GHS 20 for a verified certificate.
    </p>

    <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
      <Button onClick={onClaim} style={{ background: '#fff', color: '#0f3460', border: 'none' }}>
        🏅 Claim Free Badge
      </Button>
      <Button onClick={onGetCert} style={{
        background: 'rgba(255,255,255,0.15)',
        border: '1.5px solid rgba(255,255,255,0.3)',
        color: '#fff',
      }}>
        📜 Get Certificate — GHS 20
      </Button>
    </div>
  </div>
)

export default CourseCompletionCard
