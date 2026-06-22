import { useState } from 'react'
import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import CertificatePreview from '@/components/certificate/CertificatePreview'
import toast from 'react-hot-toast'
import { Shield, CheckCircle, XCircle, Eye, Calendar, DollarSign } from 'lucide-react'
import { generateCertificateId } from '@/utils/generateCertificateId'

const MOCK_CERT_REQUESTS = [
  { id: 1, student: 'Annastasia Amarachi', project: 'Social Media Campaign Design', skill: 'Marketing', company: 'AdVantage Ghana', rating: 'green',  date: 'Apr 12, 2025', paymentRef: 'PAY-2025-001', amount: 20, status: 'Pending' },
  { id: 2, student: 'Kwame Asante',        project: 'Build a REST API with Node.js', skill: 'IT',       company: 'TechBridge Ltd',   rating: 'green',  date: 'Apr 14, 2025', paymentRef: 'PAY-2025-002', amount: 20, status: 'Pending' },
  { id: 3, student: 'Ama Boateng',         project: 'Financial Report Analysis',     skill: 'Finance',  company: 'Fidelity Consult', rating: 'yellow', date: 'Apr 10, 2025', paymentRef: 'PAY-2025-003', amount: 20, status: 'Approved' },
  { id: 4, student: 'Kojo Mensah',         project: 'Data Analysis & Visualisation', skill: 'Data',    company: 'DataSight GH',     rating: 'green',  date: 'Apr 16, 2025', paymentRef: 'PAY-2025-004', amount: 20, status: 'Pending' },
]

const CertificatesApproval = () => {
  const [certs, setCerts]         = useState(MOCK_CERT_REQUESTS)
  const [filter, setFilter]       = useState('All')
  const [previewModal, setPreviewModal] = useState(null)
  const [loading, setLoading]     = useState(false)

  const shown = filter === 'All' ? certs : certs.filter(c => c.status === filter)

  const approve = async (id) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const certId = generateCertificateId()
    setCerts(cs => cs.map(c => c.id === id ? { ...c, status: 'Approved', certId } : c))
    setLoading(false)
    setPreviewModal(null)
    toast.success('Certificate approved and issued!')
  }

  const reject = (id) => {
    setCerts(cs => cs.map(c => c.id === id ? { ...c, status: 'Rejected' } : c))
    toast.error('Certificate request rejected.')
    setPreviewModal(null)
  }

  const statusPill = { Pending: 'pill-yellow', Approved: 'pill-green', Rejected: 'pill-red' }
  const totalRevenue = certs.filter(c => c.status === 'Approved').length * 20

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Certificates Approval</h1>
        <p>Review and approve paid certificate requests before issuing to students.</p>
      </div>

      {/* Revenue + summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          ['⏳', 'Pending',  certs.filter(c => c.status === 'Pending').length,  '#fef9c3', '#b45309'],
          ['✅', 'Approved', certs.filter(c => c.status === 'Approved').length, '#dcfce7', '#166534'],
          ['❌', 'Rejected', certs.filter(c => c.status === 'Rejected').length, '#fee2e2', '#991b1b'],
          ['💰', `GHS ${totalRevenue}`, 'Revenue', 'linear-gradient(135deg,#0f3460,#0d7a52)', '#fff'],
        ].map(([icon, val, label, bg, color]) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: '18px', textAlign: 'center', border: typeof bg === 'string' && bg.startsWith('linear') ? 'none' : '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 800, color }}>{val}</div>
            <div style={{ fontSize: 12, color: typeof bg === 'string' && bg.startsWith('linear') ? 'rgba(255,255,255,0.6)' : color, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)} style={{ borderRadius: 20 }}>{f}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {shown.map(cert => (
          <div key={cert.id} className="card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <SkillTag skill={cert.skill} />
                  <RatingBadge rating={cert.rating} />
                  <span className={`pill ${statusPill[cert.status]}`}>{cert.status}</span>
                </div>
                <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, color: '#0d1f35', marginBottom: 6 }}>{cert.project}</h3>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>👤 {cert.student}</span>
                  <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>🏢 {cert.company}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                    <Calendar size={11} /> {cert.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#0d7a52', fontWeight: 600 }}>
                    <DollarSign size={11} /> GHS {cert.amount} · {cert.paymentRef}
                  </span>
                </div>
                {cert.certId && (
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#0d7a52', fontWeight: 600 }}>
                    <Shield size={12} /> Cert ID: {cert.certId}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Button size="sm" variant="outline" onClick={() => setPreviewModal(cert)}>
                  <Eye size={13} /> Preview
                </Button>
                {cert.status === 'Pending' && (
                  <>
                    <Button size="sm" onClick={() => approve(cert.id)} loading={loading}>
                      <CheckCircle size={13} /> Approve
                    </Button>
                    <button className="btn btn-sm btn-danger" onClick={() => reject(cert.id)}>
                      <XCircle size={13} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview modal */}
      <Modal isOpen={!!previewModal} onClose={() => setPreviewModal(null)} title="Certificate Preview" size="lg"
        footer={previewModal?.status === 'Pending' && (
          <>
            <Button variant="danger" onClick={() => reject(previewModal.id)}>Reject</Button>
            <Button loading={loading} onClick={() => approve(previewModal.id)}>Approve & Issue</Button>
          </>
        )}>
        {previewModal && (
          <CertificatePreview
            badge={{ ...previewModal, title: previewModal.project, certId: previewModal.certId || 'PREVIEW-ONLY' }}
            userName={previewModal.student}
          />
        )}
      </Modal>
    </div>
  )
}

export default CertificatesApproval
