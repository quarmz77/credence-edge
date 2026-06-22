import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import { formatCertificateId } from '@/utils/generateCertificateId'
import { Shield, Calendar, Building2 } from 'lucide-react'

const CertificateCard = ({ badge, onPay, onDownload }) => (
  <div className="card" style={{ padding: '28px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
          <SkillTag skill={badge.skill} />
          <RatingBadge rating={badge.rating} />
        </div>
        <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, color: '#0d1f35', marginBottom: 6 }}>
          {badge.title}
        </h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 10 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
            <Building2 size={12} /> {badge.company}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
            <Calendar size={12} /> {badge.date}
          </span>
        </div>
        {badge.certPaid && badge.certId && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#0d7a52', fontWeight: 600 }}>
            <Shield size={13} /> ID: {formatCertificateId(badge.certId)}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
        {badge.certPaid ? (
          <>
            <span className="pill pill-green">✓ Certificate Issued</span>
            <button className="btn btn-outline btn-sm" onClick={() => onDownload?.(badge)}>
              Download PDF
            </button>
          </>
        ) : (
          <>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 800,
                background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>GHS 20</div>
              <div style={{ fontSize: 11.5, color: '#7a9ec0' }}>one-time fee</div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => onPay?.(badge)}>
              Pay & Get Certificate
            </button>
          </>
        )}
      </div>
    </div>

    <div style={{
      marginTop: 16, padding: '11px 14px',
      background: '#f0f7ff', borderRadius: 8,
      fontSize: 12.5, color: '#4a6080', lineHeight: 1.6,
    }}>
      📜 Certificate includes: <strong>Name · Project · Skill · Performance Rating · Unique Verification ID</strong>
    </div>
  </div>
)

export default CertificateCard
