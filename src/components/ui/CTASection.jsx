import { useNavigate } from 'react-router-dom'

// Dark CTA strip used at the foot of the Home page.
export default function CTASection() {
  const navigate = useNavigate()
  return (
    <section style={{ background: 'var(--ink)', padding: '72px 48px', textAlign: 'center' }}>
      <div className="sec-lbl sec-lbl-c">
        <div className="sec-lbl-line"></div>
        <span style={{ fontSize: '9px', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--gold)' }}>Start Here</span>
        <div className="sec-lbl-line"></div>
      </div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3vw,2.8rem)', fontWeight: 300, color: 'rgba(250,247,242,.9)', margin: '12px 0 24px' }}>
        Ready to Discover<br /><em style={{ color: 'var(--gold)' }}>Your India?</em>
      </h2>
      <p style={{ fontSize: '14px', color: 'rgba(250,247,242,.5)', maxWidth: '480px', margin: '0 auto 36px', lineHeight: 1.9, fontWeight: 300 }}>
        Talk to our expert travel designers. Every journey starts with a single conversation.
      </p>
      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn-solid" onClick={() => navigate('/contact')}>Plan Your Journey</button>
        <button
          style={{ background: 'transparent', color: 'rgba(250,247,242,.7)', border: '1px solid rgba(250,247,242,.2)', padding: '14px 36px', fontFamily: "'DM Sans',sans-serif", fontSize: '11px', letterSpacing: '.16em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all .3s' }}
          onClick={() => navigate('/reviews')}
        >
          Read Traveler Stories
        </button>
      </div>
    </section>
  )
}
