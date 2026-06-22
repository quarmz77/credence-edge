import { SkillTag } from '@/components/badge/RatingBadge'
import { MapPin, Phone, Mail, Linkedin } from 'lucide-react'

const ProfileCard = ({ user, onEdit }) => (
  <div className="card" style={{ padding: '32px' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 24 }}>
      {/* Avatar */}
      <div style={{
        width: 80, height: 80, borderRadius: '50%', flexShrink: 0,
        background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 32, fontWeight: 800, color: '#fff',
        fontFamily: "'Clash Display',sans-serif",
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(15,52,96,0.2)',
      }}>
        {user?.avatar
          ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : (user?.name?.charAt(0) || 'U')}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>
              {user?.name}
            </h2>
            <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 6 }}>
              {user?.programme} · {user?.university}
            </p>
            <span className={`pill ${user?.role === 'student' ? 'pill-blue' : user?.role === 'company' ? 'pill-green' : 'pill-gray'}`}
              style={{ textTransform: 'capitalize' }}>
              {user?.role}
            </span>
          </div>
          {onEdit && (
            <button className="btn btn-outline btn-sm" onClick={onEdit}>Edit Profile</button>
          )}
        </div>
      </div>
    </div>

    <hr className="divider" style={{ marginBottom: 20 }} />

    {/* Contact */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
      {[
        { icon: <Mail size={14} />, label: user?.email },
        { icon: <Phone size={14} />, label: user?.phone },
        { icon: <MapPin size={14} />, label: user?.location },
        user?.linkedin && { icon: <Linkedin size={14} />, label: user.linkedin },
      ].filter(Boolean).map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#4a6080' }}>
          <span style={{ color: '#7a9ec0', flexShrink: 0 }}>{item.icon}</span>
          {item.label}
        </div>
      ))}
    </div>

    {/* Skills */}
    {user?.skills?.length > 0 && (
      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Skills</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {user.skills.map(s => <SkillTag key={s} skill={s} />)}
        </div>
      </div>
    )}

    {/* Interests */}
    {user?.interests?.length > 0 && (
      <div>
        <p style={{ fontSize: 12, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Interests</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {user.interests.map(i => (
            <span key={i} className="pill pill-gray">{i}</span>
          ))}
        </div>
      </div>
    )}
  </div>
)

export default ProfileCard
