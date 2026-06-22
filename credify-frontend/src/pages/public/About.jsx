import { useNavigate } from 'react-router-dom'

const About = () => {
  const nav = useNavigate()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 40px' }}>
      {/* Hero */}
      <div style={{ marginBottom: 52 }}>
        <h1 className="section-title" style={{ fontSize: 44, marginBottom: 16 }}>About Credify</h1>
        <p style={{ fontSize: 18, color: '#4a6080', lineHeight: 1.8, maxWidth: 680 }}>
          Credify is a private, project-based learning and verification platform where African students
          gain real experience, earn rated badges, and pay for credible proof of their skills.
        </p>
      </div>

      {/* Mission */}
      <div className="card" style={{ padding: '36px', marginBottom: 28, background: 'linear-gradient(135deg,rgba(15,52,96,0.05),rgba(13,122,82,0.05))', border: '1px solid #c3d8f0' }}>
        <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 14 }}>Our Mission</h2>
        <p style={{ fontSize: 15, color: '#4a6080', lineHeight: 1.8 }}>
          Too many graduates struggle to prove what they can actually do. CVs are full of claims but short
          on evidence. Credify changes that — by connecting students to real work, rating their output
          honestly, and issuing verifiable credentials that employers and companies can trust.
        </p>
      </div>

      {/* Who it's for */}
      <div className="grid-2" style={{ gap: 22, marginBottom: 36 }}>
        {[
          ['👤', 'For Students', 'Build a verified skills portfolio. Complete real projects, earn rated badges, and get GHS 20 certificates that employers can verify by unique ID.'],
          ['🎓', 'For Graduates', 'Bridge the gap between education and employment. Prove your skills with real, rated output — not just a degree certificate.'],
          ['🏢', 'For Companies', 'Post real tasks and discover talented students through verified work. See what applicants can actually do before you hire them.'],
          ['🔐', 'Privacy First', 'All project selections, submissions and reviewer feedback are completely private. Only your public credentials are ever visible to others.'],
        ].map(([icon, title, desc]) => (
          <div key={title} className="card" style={{ padding: '26px' }}>
            <div style={{ fontSize: 30, marginBottom: 10 }}>{icon}</div>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 8, color: '#0d1f35' }}>{title}</h3>
            <p style={{ fontSize: 14, color: '#4a6080', lineHeight: 1.65 }}>{desc}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Our Values</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            ['🎯', 'Skills Over Signals', 'We believe what you can do matters more than where you studied or who you know.'],
            ['🔒', 'Privacy as a Right', 'Your learning journey is personal. We never expose your work, selections or reviews without your consent.'],
            ['✅', 'Honest Ratings', 'Ratings are assigned honestly — green, yellow or red — so credentials carry real weight.'],
            ['🌍', 'Built for Africa', 'Credify is designed for African students, with Mobile Money payments and locally relevant project categories.'],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ display: 'flex', gap: 16, padding: '18px 20px', background: '#fff', borderRadius: 12, border: '1px solid #e1ecf8' }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
              <div>
                <div style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 4, color: '#0d1f35' }}>{title}</div>
                <div style={{ fontSize: 13.5, color: '#4a6080', lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg,#0a1628,#0a3d2a)', borderRadius: 16, padding: '44px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 12 }}>
          Join Credify Today
        </h2>
        <p style={{ color: 'rgba(163,230,208,0.8)', fontSize: 15, marginBottom: 28, maxWidth: 420, margin: '0 auto 28px' }}>
          Start building your verified skills portfolio for free.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => nav('/register')}>Create Free Account</button>
          <button className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.2)' }} onClick={() => nav('/contact')}>Get in Touch</button>
        </div>
      </div>
    </div>
  )
}

export default About
