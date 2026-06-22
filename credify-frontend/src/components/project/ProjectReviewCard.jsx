import RatingBadge from '@/components/badge/RatingBadge'
import { formatDate } from '@/utils/formatDate'

const ProjectReviewCard = ({ submission }) => (
  <div style={{
    background: 'linear-gradient(135deg,rgba(15,52,96,0.04),rgba(13,122,82,0.04))',
    borderRadius: 12, padding: '18px 20px',
    border: '1px solid #e1ecf8', marginTop: 14,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: '#0d1f35' }}>Reviewer Feedback</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {submission.rating && <RatingBadge rating={submission.rating} />}
        {submission.reviewedAt && (
          <span style={{ fontSize: 11.5, color: '#7a9ec0' }}>{formatDate(submission.reviewedAt)}</span>
        )}
      </div>
    </div>
    {submission.feedback ? (
      <p style={{
        fontSize: 13.5, color: '#4a6080', lineHeight: 1.65,
        borderLeft: '3px solid #1dbf86', paddingLeft: 12,
      }}>{submission.feedback}</p>
    ) : (
      <p style={{ fontSize: 13.5, color: '#7a9ec0', fontStyle: 'italic' }}>Review pending…</p>
    )}
  </div>
)

export default ProjectReviewCard
