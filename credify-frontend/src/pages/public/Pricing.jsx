import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'

const PLANS = [
  {
    label: 'Free',
    price: 'GHS 0',
    sub: 'forever free',
    primary: false,
    features: [
      'Browse all projects & courses',
      'Start unlimited projects',
      'Enrol in unlimited courses',
      'Free downloadable skill badges',
      'Private student dashboard',
      'Leaderboard ranking',
    ],
    cta: 'Create Free Account',
  },
  {
    label: 'Certificate',
    price: 'GHS 20',
    sub: 'per certificate',
    primary: true,
    features: [
      'Everything in Free',
      'Verified certificate PDF',
      'Unique verification ID',
      'Performance rating included',
      'Employer-ready & shareable',
      'Admin-approved & tamper-proof',
    ],
    cta: 'Get Started Free',
  },
]

const FAQ = [
  ['Do I need to pay to access projects?', 'No. Browsing and starting projects is completely free. You only pay GHS 20 if you want a verified certificate after completing a project or course.'],
  ['How do I pay for a certificate?', 'We accept MTN Mobile Money, Vodafone Cash, and AirtelTigo Money. You\'ll receive a prompt on your phone to approve the payment.'],
  ['Is the free badge enough for my portfolio?', 'Yes! The free badge is downloadable as an SVG file and includes your name, project, skill, rating and date. Many employers accept it. The certificate adds a unique verification ID.'],
  ['What payment methods are supported?', 'MTN MoMo, Vodafone Cash, AirtelTigo Money, and card payments via Paystack and Flutterwave.'],
  ['Can I get a refund on a certificate?', 'Certificates are non-refundable once issued. Please ensure your work is ready for review before submitting.'],
  ['Is there a subscription fee?', 'Not currently. Credify is free to use, with a one-time GHS 20 fee per certificate you wish to obtain.'],
]

const Pricing = () => {
  const nav = useNavigate()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 40px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <h1 className="section-title" style={{ marginBottom: 12, fontSize: 42 }}>Simple, Honest Pricing</h1>
        <p style={{ color: '#4a6080', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
          Earn badges for free. Pay only when you want a verified certificate — no subscriptions, no surprises.
        </p>
      </div>

      {/* Plans */}
      <div className="grid-2" style={{ gap: 24, marginBottom: 64 }}>
        {PLANS.map(p => (
          <div key={p.label} className="card" style={{
            padding: '36px',
            border: p.primary ? '2px solid #1565c0' : '1px solid #e1ecf8',
            position: 'relative', overflow: 'hidden',
          }}>
            {p.primary && (
              <div style={{
                position: 'absolute', top: 18, right: 18,
                background: 'linear-gradient(135deg,#1565c0,#10a070)',
                color: '#fff', fontSize: 10, fontWeight: 800,
                padding: '3px 10px', borderRadius: 20, letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}>Best Value</div>
            )}
            <div style={{
              fontFamily: "'Clash Display',sans-serif", fontSize: 12, fontWeight: 800,
              color: p.primary ? '#1565c0' : '#7a9ec0',
              textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: 14,
            }}>{p.label}</div>
            <div style={{
              fontFamily: "'Clash Display',sans-serif", fontSize: 40, fontWeight: 800,
              color: '#0d1f35', marginBottom: 4, lineHeight: 1,
            }}>{p.price}</div>
            <div style={{ fontSize: 13, color: '#7a9ec0', marginBottom: 28 }}>{p.sub}</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {p.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle size={15} color="#0d7a52" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: '#0d1f35' }}>{f}</span>
                </div>
              ))}
            </div>

            <button
              className={`btn ${p.primary ? 'btn-primary' : 'btn-outline'} btn-block`}
              onClick={() => nav('/register')}
            >{p.cta}</button>
          </div>
        ))}
      </div>

      {/* Payment methods */}
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 20 }}>
          Accepted Payment Methods
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          {[['🟡', 'MTN MoMo'], ['🔴', 'Vodafone Cash'], ['🔵', 'AirtelTigo'], ['💳', 'Paystack'], ['💳', 'Flutterwave']].map(([emoji, label]) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', background: '#fff', borderRadius: 10,
              border: '1px solid #e1ecf8', fontSize: 13.5, fontWeight: 600, color: '#0d1f35',
            }}>
              <span>{emoji}</span> {label}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 28, textAlign: 'center' }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {FAQ.map(([q, a]) => (
            <div key={q} className="card" style={{ padding: '22px 26px' }}>
              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, fontWeight: 700, color: '#0d1f35', marginBottom: 8 }}>{q}</h3>
              <p style={{ fontSize: 14, color: '#4a6080', lineHeight: 1.65 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Pricing
