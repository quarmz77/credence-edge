import { useState } from 'react'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import TextArea from '@/components/common/TextArea'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin } from 'lucide-react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast.error('Please fill all required fields'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    toast.success('Message sent! We\'ll get back to you within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: '64px 40px' }}>
      <div style={{ marginBottom: 52 }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Contact Us</h1>
        <p style={{ color: '#4a6080', fontSize: 15 }}>We'd love to hear from you — students, companies, partners and press welcome.</p>
      </div>

      <div className="grid-2" style={{ gap: 40, alignItems: 'start' }}>
        {/* Form */}
        <div className="card" style={{ padding: '36px' }}>
          <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Send a Message</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Input label="Full Name" name="name" placeholder="e.g. Kwame Asante" value={form.name} onChange={set('name')} required />
            <Input label="Email" name="email" type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} required />
            <Select
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={set('subject')}
              options={['General Enquiry', 'Student Support', 'Company Partnership', 'Technical Issue', 'Press / Media']}
            />
            <TextArea label="Message" name="message" placeholder="Tell us what you need..." value={form.message} onChange={set('message')} rows={5} required />
            <Button type="submit" loading={loading} block>Send Message →</Button>
          </form>
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {[
            { icon: <Mail size={20} />, title: 'Email', value: 'hello@credify.com.gh', sub: 'We reply within 24 hours' },
            { icon: <Phone size={20} />, title: 'Phone / WhatsApp', value: '+233 XX XXX XXXX', sub: 'Mon–Fri, 9am–6pm GMT' },
            { icon: <MapPin size={20} />, title: 'Location', value: 'Accra, Ghana 🇬🇭', sub: 'Remote-first team' },
          ].map(item => (
            <div key={item.title} className="card" style={{ padding: '22px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'linear-gradient(135deg,rgba(15,52,96,0.08),rgba(13,122,82,0.08))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1565c0', flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{item.value}</div>
                <div style={{ fontSize: 12.5, color: '#7a9ec0' }}>{item.sub}</div>
              </div>
            </div>
          ))}

          <div className="card" style={{ padding: '24px', background: 'linear-gradient(135deg,#0a1628,#0a3d2a)', border: 'none' }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
              Company Partnership?
            </h3>
            <p style={{ fontSize: 13.5, color: 'rgba(163,230,208,0.8)', lineHeight: 1.65, marginBottom: 16 }}>
              Want to post projects, discover talent, and verify student skills? Let's talk.
            </p>
            <button className="btn btn-primary btn-sm">Partner With Us</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
