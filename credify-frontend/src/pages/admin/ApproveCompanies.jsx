import { useState } from 'react'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { CheckCircle, XCircle, Eye, Building2, MapPin, Globe, Phone, Mail } from 'lucide-react'

const MOCK_COMPANIES = [
  { id: 1, name: 'TechBridge Ltd',    industry: 'Technology', location: 'Accra, Ghana',  email: 'hr@techbridge.gh',    phone: '0302111222', website: 'techbridge.gh',    description: 'A technology firm specialising in software development, cloud solutions and digital transformation for businesses across West Africa.', registration: 'Registered',     status: 'Pending',  projects: 0, joined: 'Jan 20, 2025' },
  { id: 2, name: 'AdVantage Ghana',   industry: 'Marketing',  location: 'Kumasi, Ghana', email: 'contact@advantage.gh', phone: '0244333444', website: 'advantage.gh',     description: 'Full-service digital marketing agency offering brand strategy, social media management, content production and paid advertising services.', registration: 'Registered', status: 'Approved', projects: 2, joined: 'Feb 5, 2025'  },
  { id: 3, name: 'Fidelity Consult',  industry: 'Finance',    location: 'Accra, Ghana',  email: 'info@fidelity.gh',    phone: '0302555666', website: 'fidelityconsult.gh', description: 'Financial advisory and consulting firm providing services in audit, tax, investment advisory and business valuation.', registration: 'Sole Proprietor', status: 'Pending', projects: 0, joined: 'Mar 2, 2025'  },
  { id: 4, name: 'Pulse Media',       industry: 'Media',      location: 'Accra, Ghana',  email: 'jobs@pulsemedia.gh',  phone: '0208777888', website: 'pulsemedia.gh',    description: 'Leading online media company producing digital content, news, entertainment and branded campaigns for African audiences.', registration: 'Registered',     status: 'Approved', projects: 1, joined: 'Jan 28, 2025' },
  { id: 5, name: 'DataSight GH',      industry: 'Technology', location: 'Tema, Ghana',   email: 'hello@datasight.gh',  phone: '0244999000', website: 'datasight.gh',     description: 'Data analytics and business intelligence company helping organisations turn data into actionable insights.', registration: 'Registered',     status: 'Pending',  projects: 0, joined: 'Apr 1, 2025'  },
]

const STATUS_PILL = { Pending: 'pill-yellow', Approved: 'pill-green', Rejected: 'pill-red' }

const ApproveCompanies = () => {
  const [companies, setCompanies] = useState(MOCK_COMPANIES)
  const [filter, setFilter]       = useState('All')
  const [viewModal, setViewModal] = useState(null)
  const [loading, setLoading]     = useState(false)
  const [rejectModal, setRejectModal] = useState(null)
  const [rejectReason, setRejectReason] = useState('')

  const shown = filter === 'All' ? companies : companies.filter(c => c.status === filter)

  const approve = async (id) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setCompanies(cs => cs.map(c => c.id === id ? { ...c, status: 'Approved' } : c))
    setLoading(false)
    setViewModal(null)
    toast.success('Company approved! They can now post projects.')
  }

  const reject = async (id) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setCompanies(cs => cs.map(c => c.id === id ? { ...c, status: 'Rejected' } : c))
    setLoading(false)
    setRejectModal(null)
    setViewModal(null)
    toast.error('Company rejected.')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Approve Companies</h1>
        <p>Verify company profiles before they can post projects and appear on the platform.</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          ['⏳', 'Pending',  companies.filter(c => c.status === 'Pending').length,  '#fef9c3', '#b45309'],
          ['✅', 'Approved', companies.filter(c => c.status === 'Approved').length, '#dcfce7', '#166534'],
          ['❌', 'Rejected', companies.filter(c => c.status === 'Rejected').length, '#fee2e2', '#991b1b'],
        ].map(([icon, label, count, bg, color]) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: '18px', textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 26, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 12.5, color, fontWeight: 600 }}>{label}</div>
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

      {/* Company cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {shown.map(c => (
          <div key={c.id} className="card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 16, flex: 1, alignItems: 'flex-start' }}>
                {/* Logo */}
                <div style={{
                  width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                  background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Clash Display',sans-serif", fontWeight: 800, fontSize: 22, color: '#fff',
                }}>{c.name.charAt(0)}</div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                    <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, color: '#0d1f35', margin: 0 }}>{c.name}</h3>
                    <span className={`pill ${STATUS_PILL[c.status]}`}>{c.status}</span>
                    <span className="pill pill-gray" style={{ fontSize: 10 }}>{c.industry}</span>
                  </div>
                  <p style={{ fontSize: 13.5, color: '#4a6080', lineHeight: 1.6, marginBottom: 8, maxWidth: 540 }}>
                    {c.description.length > 120 ? c.description.slice(0, 120) + '…' : c.description}
                  </p>
                  <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#7a9ec0' }}><MapPin size={11} /> {c.location}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#7a9ec0' }}><Mail size={11} /> {c.email}</span>
                    <span style={{ fontSize: 12, color: '#7a9ec0' }}>📋 {c.registration}</span>
                    <span style={{ fontSize: 12, color: '#7a9ec0' }}>Joined {c.joined}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Button size="sm" variant="outline" onClick={() => setViewModal(c)}>
                  <Eye size={13} /> Review
                </Button>
                {c.status === 'Pending' && (
                  <>
                    <Button size="sm" onClick={() => approve(c.id)} loading={loading}>
                      <CheckCircle size={13} /> Approve
                    </Button>
                    <button className="btn btn-sm btn-danger" onClick={() => { setRejectModal(c); setRejectReason('') }}>
                      <XCircle size={13} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}

        {shown.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7a9ec0', fontSize: 14 }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🏢</div>
            No companies in this category.
          </div>
        )}
      </div>

      {/* Detail modal */}
      <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Company Profile Review" size="md"
        footer={viewModal?.status === 'Pending' && (
          <>
            <Button variant="danger" onClick={() => { setRejectModal(viewModal); setViewModal(null); setRejectReason('') }}>Reject</Button>
            <Button loading={loading} onClick={() => approve(viewModal.id)}>Approve Company</Button>
          </>
        )}>
        {viewModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Header */}
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: 14, background: 'linear-gradient(135deg,#0f3460,#0d7a52)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Clash Display',sans-serif", fontWeight: 800, fontSize: 26, color: '#fff', flexShrink: 0 }}>
                {viewModal.name.charAt(0)}
              </div>
              <div>
                <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{viewModal.name}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className={`pill ${STATUS_PILL[viewModal.status]}`}>{viewModal.status}</span>
                  <span className="pill pill-gray">{viewModal.industry}</span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: 14, color: '#4a6080', lineHeight: 1.7, padding: '14px 16px', background: '#f0f7ff', borderRadius: 10 }}>
              {viewModal.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                [<MapPin size={13} />, 'Location', viewModal.location],
                [<Mail size={13} />, 'Email', viewModal.email],
                [<Phone size={13} />, 'Phone', viewModal.phone],
                [<Globe size={13} />, 'Website', viewModal.website],
                [<Building2 size={13} />, 'Registration', viewModal.registration],
                [null, 'Joined', viewModal.joined],
              ].map(([icon, label, value]) => (
                <div key={label} style={{ padding: '12px 14px', background: '#f8fbff', borderRadius: 8, border: '1px solid #e1ecf8' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#7a9ec0', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>
                    {icon} {label}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0d1f35' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Reject modal */}
      <Modal isOpen={!!rejectModal} onClose={() => setRejectModal(null)} title="Reject Company" size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setRejectModal(null)}>Cancel</Button>
            <Button variant="danger" loading={loading} onClick={() => reject(rejectModal.id)}>Confirm Reject</Button>
          </>
        }>
        {rejectModal && (
          <div>
            <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 16 }}>
              You are about to reject <strong>{rejectModal.name}</strong>. Please provide a reason (optional):
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="e.g. Incomplete registration details, unable to verify company..."
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ApproveCompanies
