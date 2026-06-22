import { useState } from 'react'
import { useUserStore } from '@/store/userStore'
import CertificateCard from '@/components/certificate/CertificateCard'
import CertificatePreview from '@/components/certificate/CertificatePreview'
import CertificatePayment from '@/components/certificate/CertificatePayment'
import Modal from '@/components/common/Modal'
import EmptyState from '@/components/common/EmptyState'
import Button from '@/components/common/Button'
import useAuth from '@/hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { generateCertificateId } from '@/utils/generateCertificateId'

const Certificates = () => {
  const { badges, markCertPaid } = useUserStore()
  const { user } = useAuth()
  const nav = useNavigate()
  const [payModal, setPayModal]     = useState(null)
  const [previewModal, setPreviewModal] = useState(null)

  const eligible = badges.filter(b => b.certEligible)

  const handlePaySuccess = ({ certId, badgeId }) => {
    markCertPaid(badgeId)
    setPayModal(null)
    toast.success('🎉 Certificate issued! You can now download it.')
  }

  const handleDownload = (badge) => {
    toast.success('Certificate download started!')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Certificates</h1>
        <p>Pay GHS 20 per certificate. Includes a unique verification ID, performance rating and your name.</p>
      </div>

      {/* Info card */}
      <div style={{
        background: 'linear-gradient(135deg,#0a1628,#0a3d2a)',
        borderRadius: 16, padding: '24px 28px', marginBottom: 28,
        display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            What's in a Credify Certificate?
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {['Your full name', 'Project / Course title', 'Skill category', 'Performance rating (🟢🟡🔴)', 'Unique verification ID', 'Issue date'].map(item => (
              <span key={item} style={{
                fontSize: 12.5, color: 'rgba(255,255,255,0.8)',
                background: 'rgba(255,255,255,0.1)', borderRadius: 20,
                padding: '4px 12px', display: 'inline-flex', alignItems: 'center', gap: 5,
              }}>
                ✓ {item}
              </span>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{
            fontFamily: "'Clash Display',sans-serif", fontSize: 36, fontWeight: 800,
            background: 'linear-gradient(90deg,#4dd9a8,#90caf9)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>GHS 20</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>per certificate</div>
        </div>
      </div>

      {eligible.length === 0 ? (
        <EmptyState
          icon="📜"
          title="No certificates yet"
          description="Complete a project or course and receive an Excellent or Satisfactory rating to become eligible for a certificate."
          action={<Button onClick={() => nav('/projects')}>Browse Projects →</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {eligible.map(b => (
            <div key={b.id}>
              <CertificateCard
                badge={b}
                onPay={() => setPayModal(b)}
                onDownload={() => handleDownload(b)}
              />
              {/* Preview button */}
              <div style={{ marginTop: 8, paddingLeft: 4 }}>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setPreviewModal(b)}
                  style={{ color: '#1565c0', fontSize: 12.5 }}
                >
                  👁 Preview certificate →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payment modal */}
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

      {/* Preview modal */}
      <Modal
        isOpen={!!previewModal}
        onClose={() => setPreviewModal(null)}
        title="Certificate Preview"
        size="lg"
      >
        {previewModal && (
          <div>
            <CertificatePreview badge={previewModal} userName={user?.name} />
            <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center' }}>
              {!previewModal.certPaid && (
                <Button onClick={() => { setPreviewModal(null); setPayModal(previewModal) }}>
                  Pay GHS 20 & Download
                </Button>
              )}
              <Button variant="outline" onClick={() => setPreviewModal(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Certificates
