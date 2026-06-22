import { useUserStore } from '@/store/userStore'
import BadgeCard from '@/components/badge/BadgeCard'
import BadgeDownload from '@/components/badge/BadgeDownload'
import EmptyState from '@/components/common/EmptyState'
import Modal from '@/components/common/Modal'
import CertificatePayment from '@/components/certificate/CertificatePayment'
import Button from '@/components/common/Button'
import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import { useState } from 'react'
import toast from 'react-hot-toast'

const MyBadges = () => {
  const { badges, markCertPaid } = useUserStore()
  const { user } = useAuth()
  const nav = useNavigate()
  const [payModal, setPayModal] = useState(null)

  const handleDownload = (badge) => {
    const { handleDownload } = BadgeDownload({ badge })
    handleDownload()
    toast.success('Badge downloaded!')
  }

  const handlePaySuccess = ({ certId, badgeId }) => {
    markCertPaid(badgeId)
    setPayModal(null)
    toast.success('Certificate issued! Check the Certificates tab.')
    nav('/dashboard/certificates')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>My Badges</h1>
        <p>Skill badges earned from completed projects and courses. All free and downloadable.</p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          ['🏅', 'Total Badges', badges.length],
          ['🟢', 'Excellent Ratings', badges.filter(b => b.rating === 'green').length],
          ['📜', 'Cert Eligible', badges.filter(b => b.certEligible && !b.certPaid).length],
        ].map(([icon, label, val]) => (
          <div key={label} className="card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 800, color: '#0d1f35' }}>{val}</div>
            <div style={{ fontSize: 12.5, color: '#7a9ec0', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {badges.length === 0 ? (
        <EmptyState
          icon="🏅"
          title="No badges yet"
          description="Complete projects and courses to earn free skill badges that you can download and add to your portfolio."
          action={<Button onClick={() => nav('/projects')}>Browse Projects →</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {badges.map(b => (
            <BadgeCard
              key={b.id}
              badge={b}
              onDownload={handleDownload}
              onPayCert={() => setPayModal(b)}
            />
          ))}
        </div>
      )}

      {/* Placeholder for future badges */}
      <div className="card" style={{
        padding: '28px', marginTop: 16, textAlign: 'center',
        border: '2px dashed #c3d8f0', background: 'transparent', boxShadow: 'none',
      }}>
        <p style={{ fontSize: 14, color: '#7a9ec0', marginBottom: 12 }}>
          Complete more projects and courses to earn additional badges.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <Button size="sm" variant="outline" onClick={() => nav('/projects')}>Browse Projects</Button>
          <Button size="sm" variant="outline" onClick={() => nav('/courses')}>Browse Courses</Button>
        </div>
      </div>

      {/* Certificate payment modal */}
      <Modal
        isOpen={!!payModal}
        onClose={() => setPayModal(null)}
        title="Get Your Certificate"
        size="md"
      >
        <CertificatePayment
          badge={payModal}
          userName={user?.name}
          onSuccess={handlePaySuccess}
          onCancel={() => setPayModal(null)}
        />
      </Modal>
    </div>
  )
}

export default MyBadges
