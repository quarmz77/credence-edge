import { useState } from 'react'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import toast from 'react-hot-toast'
import { Search, Shield, Ban, Eye } from 'lucide-react'

const MOCK_USERS = [
  { id: 1, name: 'Annastasia Amarachi', email: 'annastasia@gmail.com', role: 'student', university: 'University of Ghana', badges: 1, joined: 'Jan 12, 2025', status: 'Active' },
  { id: 2, name: 'Kwame Asante',        email: 'kwame@gmail.com',      role: 'student', university: 'KNUST',                badges: 9, joined: 'Feb 3, 2025',  status: 'Active' },
  { id: 3, name: 'Ama Boateng',         email: 'ama@gmail.com',        role: 'graduate',university: 'UCC',                  badges: 8, joined: 'Mar 1, 2025',  status: 'Active' },
  { id: 4, name: 'TechBridge Ltd',      email: 'hr@techbridge.gh',     role: 'company', university: '—',                    badges: 0, joined: 'Jan 20, 2025', status: 'Pending' },
  { id: 5, name: 'Kojo Mensah',         email: 'kojo@gmail.com',       role: 'student', university: 'UG',                   badges: 6, joined: 'Apr 5, 2025',  status: 'Active' },
  { id: 6, name: 'DataSight GH',        email: 'info@datasight.gh',    role: 'company', university: '—',                    badges: 0, joined: 'Feb 14, 2025', status: 'Active' },
]

const ROLE_PILL = { student: 'pill-blue', graduate: 'pill-green', company: 'pill-gray', admin: 'pill-red' }

const ManageUsers = () => {
  const [search, setSearch]       = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [viewUser, setViewUser]   = useState(null)
  const [users, setUsers]         = useState(MOCK_USERS)

  const shown = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole   = roleFilter === 'All' || u.role === roleFilter
    return matchSearch && matchRole
  })

  const suspendUser = (id) => {
    setUsers(us => us.map(u => u.id === id ? { ...u, status: u.status === 'Suspended' ? 'Active' : 'Suspended' } : u))
    toast.success('User status updated.')
    setViewUser(null)
  }

  const promoteAdmin = (id) => {
    setUsers(us => us.map(u => u.id === id ? { ...u, role: 'admin' } : u))
    toast.success('User promoted to admin.')
    setViewUser(null)
  }

  const statusPill = { Active: 'pill-green', Pending: 'pill-yellow', Suspended: 'pill-red' }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Manage Users</h1>
        <p>View and manage all students, graduates, and companies on the platform.</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
          <input className="form-input" placeholder="Search by name or email…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 36 }} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All', 'student', 'graduate', 'company', 'admin'].map(r => (
            <button key={r} className={`btn btn-sm ${roleFilter === r ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setRoleFilter(r)} style={{ borderRadius: 20, textTransform: 'capitalize' }}>{r}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid #e1ecf8', display: 'grid', gridTemplateColumns: '1fr 160px 80px 80px 100px 80px', gap: 12 }}>
          {['Name / Email', 'Institution', 'Role', 'Badges', 'Status', 'Actions'].map(h => (
            <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</span>
          ))}
        </div>
        {shown.map((u, i) => (
          <div key={u.id} style={{
            padding: '14px 24px', borderBottom: i < shown.length - 1 ? '1px solid #e1ecf8' : 'none',
            display: 'grid', gridTemplateColumns: '1fr 160px 80px 80px 100px 80px',
            gap: 12, alignItems: 'center',
            background: i % 2 === 0 ? '#fff' : '#fafcff',
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0d1f35' }}>{u.name}</div>
              <div style={{ fontSize: 12, color: '#7a9ec0' }}>{u.email}</div>
            </div>
            <span style={{ fontSize: 12.5, color: '#4a6080' }}>{u.university}</span>
            <span className={`pill ${ROLE_PILL[u.role] || 'pill-gray'}`} style={{ textTransform: 'capitalize' }}>{u.role}</span>
            <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 16, color: '#0d1f35' }}>{u.badges}</span>
            <span className={`pill ${statusPill[u.status]}`}>{u.status}</span>
            <button className="btn btn-ghost btn-sm" style={{ padding: '5px 8px' }} onClick={() => setViewUser(u)}>
              <Eye size={14} />
            </button>
          </div>
        ))}
        {shown.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#7a9ec0', fontSize: 14 }}>
            No users match your search.
          </div>
        )}
      </div>

      {/* User detail modal */}
      <Modal isOpen={!!viewUser} onClose={() => setViewUser(null)} title="User Details"
        footer={viewUser && (
          <>
            <Button variant="outline" onClick={() => setViewUser(null)}>Close</Button>
            <Button variant="danger" onClick={() => suspendUser(viewUser.id)}>
              {viewUser.status === 'Suspended' ? 'Unsuspend' : 'Suspend'} User
            </Button>
            {viewUser.role !== 'admin' && (
              <Button onClick={() => promoteAdmin(viewUser.id)}>
                <Shield size={13} /> Promote to Admin
              </Button>
            )}
          </>
        )}>
        {viewUser && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{
                width: 60, height: 60, borderRadius: '50%',
                background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Clash Display',sans-serif", fontWeight: 800, fontSize: 24, color: '#fff', flexShrink: 0,
              }}>{viewUser.name.charAt(0)}</div>
              <div>
                <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700 }}>{viewUser.name}</div>
                <div style={{ fontSize: 13, color: '#4a6080' }}>{viewUser.email}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                  <span className={`pill ${ROLE_PILL[viewUser.role]}`} style={{ textTransform: 'capitalize' }}>{viewUser.role}</span>
                  <span className={`pill ${statusPill[viewUser.status]}`}>{viewUser.status}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '16px', background: '#f0f7ff', borderRadius: 10 }}>
              {[
                ['Institution', viewUser.university],
                ['Badges Earned', viewUser.badges],
                ['Joined', viewUser.joined],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: '#7a9ec0', fontWeight: 600 }}>{k}</span>
                  <span style={{ fontSize: 13, color: '#0d1f35', fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ManageUsers
