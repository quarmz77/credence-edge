import { SkillTag } from './RatingBadge'
import RatingBadge from './RatingBadge'
import { formatDate } from '@/utils/formatDate'
import { Building2, Calendar } from 'lucide-react'

const BadgeCard = ({ badge, onDownload, onPayCert }) => (
  <div className="card" style={{ padding: '24px', display: 'flex', gap: 20, alignItems: 'center' }}>
    {/* Badge Icon */}
    <div style={{
      width: 80, height: 80, flexShrink: 0,
      background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
      borderRadius: 16, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: 36,
      boxShadow: '0 8px 24px rgba(15,52,96,0.2)',
    }}>🏅</div>

    {/* Info */}
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        <SkillTag skill={badge.skill} />
        <RatingBadge rating={badge.rating} />
      </div>
      <h3 style={{
        fontFamily: "'Clash Display',sans-serif",
        fontSize: 16, fontWeight: 700, color: '#0d1f35', marginBottom: 6,
      }}>{badge.title}</h3>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <Building2 size={12} /> {badge.company}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <Calendar size={12} /> {badge.date || formatDate(badge.earnedAt)}
        </span>
      </div>
    </div>

    {/* Actions */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
      <button className="btn btn-outline btn-sm" onClick={() => onDownload?.(badge)}>
        Download Badge
      </button>
      {badge.certEligible && !badge.certPaid && (
        <button className="btn btn-primary btn-sm" onClick={() => onPayCert?.(badge)}>
          Get Cert — GHS 20
        </button>
      )}
      {badge.certPaid && (
        <span className="pill pill-green" style={{ textAlign: 'center', fontSize: 11 }}>✓ Cert Issued</span>
      )}
    </div>
  </div>
)

export default BadgeCard
