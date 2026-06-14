import { useNavigate } from 'react-router-dom'
import { getPhoto } from '../data/photoConfig'

const founderImg = getPhoto('founder')
const cert1 = getPhoto('cert1')
const cert2 = getPhoto('cert2')
const cert3 = getPhoto('cert3')

const heroStats = [
  { n: '25+', l: 'Years of Experience' },
  { n: '5000+', l: 'Happy Travellers' },
  { n: '40+', l: 'Countries Served' },
  { n: '✦', l: 'Govt. Recognized' },
]

const timeline = [
  { year: '2001', title: 'Founded', desc: 'Jabalpur, India' },
  { year: '2005', title: 'Govt. Recognized', desc: 'Ministry of Tourism' },
  { year: '2010', title: 'Global Reach', desc: '40+ Countries' },
  { year: '2022', title: 'IATO Member', desc: 'National Body' },
  { year: '2026', title: '25 Years', desc: 'Of Excellence', active: true },
]

const certs = [
  { img: cert1, alt: 'Ministry of Tourism — Inbound Tour Operator Certificate', badge: 'Inbound Tour Operator · Ministry of Tourism' },
  { img: cert2, alt: 'Government of India — Ministry of Tourism Certificate', badge: 'Government of India · Multi-Category Approval' },
  { img: cert3, alt: 'IATO — Active Member Certificate', badge: 'IATO Active Member · National Tour Operators Body' },
]

const trust = [
  { name: 'Government Recognized', sub: 'Ministry of Tourism, India' },
  { name: 'IATO Certified', sub: 'Active Member · National Body' },
  { name: 'Inbound Specialist', sub: 'Experienced Operator' },
  { name: 'Trusted Travel Partner', sub: '5000+ Happy Travelers' },
  { name: 'Est. 2001', sub: '25+ Years Excellence' },
]

const pillars = [
  { icon: '🏯', title: 'Authentic Experiences', body: 'India beyond the guidebook' },
  { icon: '✂️', title: 'Personalized Journeys', body: 'Crafted only around you' },
  { icon: '🌿', title: 'Responsible Travel', body: 'Conscious, sustainable, mindful' },
  { icon: '🤝', title: 'Local Expertise', body: '25+ years embedded in India' },
  { icon: '👑', title: 'Curated Luxury', body: 'Palace stays, jungle lodges, havelis' },
  { icon: '🙏', title: 'Cultural Immersion', body: 'Rituals, festivals, village life' },
  { icon: '🦁', title: 'Wildlife & Nature', body: 'Tigers, jungles, national parks' },
  { icon: '👩', title: 'Women-Friendly', body: 'Safe, supported, empowered travel' },
]

const curated = [
  { num: '01', title: 'Expert Local Guides', desc: 'Naturalists, historians & cultural storytellers — the finest in their fields.' },
  { num: '02', title: 'Finest Luxury Stays', desc: 'Palace hotels, heritage havelis and intimate jungle lodges.' },
  { num: '03', title: '24 / 7 Support', desc: 'Always present throughout your journey — on the ground, in real time.' },
  { num: '04', title: 'Women-Friendly Travel', desc: 'Vetted stays, local women guides & complete peace of mind.' },
  { num: '05', title: 'Every Budget Honored', desc: 'From intimate boutique to ultra-luxury — designed to your vision.' },
  { num: '06', title: 'Deep India Access', desc: 'Hidden temples, private forests, village ceremonies inaccessible to most.' },
]

const numbers = [
  { num: '25', plus: '+', lbl: 'Years of Excellence', sub: 'Est. 2001, Jabalpur' },
  { num: '5000', plus: '+', lbl: 'Travelers Served', sub: 'From 40+ countries worldwide', featured: true },
  { num: '40', plus: '+', lbl: 'Countries Represented', sub: 'Global trust, local heart' },
  { num: '62', plus: '+', lbl: 'Five-Star Reviews', sub: 'Verified global testimonials' },
  { govt: true, lbl: 'Govt. Recognised', sub: 'Ministry of Tourism, India' },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <>
      <div className="about-back-btn" onClick={() => navigate('/')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M5 12l7-7M5 12l7 7" /></svg>
        <span>Back to Home</span>
      </div>

      {/* HERO */}
      <section className="ab-hero">
        <canvas id="ab-particles"></canvas>
        <div className="ab-hero-overlay"></div>
        <div className="ab-hero-content">
          <div className="ab-hero-chip">
            <div className="ab-chip-line"></div>
            <span className="ab-chip-txt">Est. 2001 · Ministry of Tourism Recognized</span>
            <div className="ab-chip-line"></div>
          </div>
          <h1 className="ab-hero-h1">About<br /><em>Indian Excursion</em></h1>
          <p className="ab-hero-p">Crafting extraordinary India journeys since 2001 — recognized, trusted, and deeply personal.</p>
          <div className="ab-scroll-ind">
            <span className="ab-scroll-lbl">Discover Our Story</span>
            <div className="ab-scroll-line"></div>
          </div>
          <div className="ab-hero-stats-bar">
            {heroStats.map((s, i) => (
              <div className="ab-hstat" key={i}>
                <div className="ab-hstat-num">{s.n}</div>
                <div className="ab-hstat-lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT */}
      <section className="ab-founder">
        <div className="ab-founder-inner">
          <div className="ab-founder-visual">
            <div className="ab-founder-gold-bar"></div>
            <div className="ab-founder-frame">
              <img
                src={founderImg}
                alt="Vishal Bhasin — Founder, Indian Excursion"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              <div className="ab-founder-name-plate">
                <div className="ab-founder-name-plate-name"><strong>Vishal Bhasin</strong></div>
                <div className="ab-founder-name-plate-title">Founder &amp; Managing Director · Indian Excursion</div>
              </div>
            </div>
            <div className="ab-founder-year-badge">
              <span>2001</span>
              <span>Founded</span>
            </div>
          </div>

          <div className="ab-founder-content">
            <div className="ab-founder-eyebrow">
              <div className="ab-founder-eyebrow-line"></div>
              <span>Founder Spotlight</span>
            </div>
            <h2 className="ab-founder-h2">Meet<br /><span className="gold-name">Vishal Bhasin</span></h2>
            <div className="ab-founder-subtitle">
              "Built on passion, authenticity, and decades of deep-rooted travel expertise."
            </div>
            <div className="ab-founder-quote">
              <p>"India is not just a destination — it is a transformation. Every journey I design carries the soul of this land, the warmth of its people, and the magic of its untold stories."</p>
            </div>
            <p className="ab-founder-bio">Vishal Bhasin founded Indian Excursion in 2001 in Jabalpur with a simple but profound belief: that the finest way to travel India is with someone who truly loves it. Over the past 25 years, he has built a company recognised by the Ministry of Tourism, Government of India, and trusted by thousands of discerning travellers from over 40 countries.</p>
            <p className="ab-founder-bio">Under his personal leadership, Indian Excursion has become a benchmark for authentic, responsible, and deeply personal luxury travel — creating journeys that touch the heart of India's wildlife, heritage, spirituality, and culture.</p>

            <div className="ab-htl">
              <div className="ab-htl-label">Our Journey</div>
              <div className="ab-htl-track">
                <div className="ab-htl-line"></div>
                <div className="ab-htl-nodes">
                  {timeline.map((n, i) => (
                    <div className={'ab-htl-node' + (n.active ? ' ab-htl-node-active' : '')} key={i}>
                      <div className="ab-htl-dot"></div>
                      <div className="ab-htl-card">
                        <div className="ab-htl-year">{n.year}</div>
                        <div className="ab-htl-title">{n.title}</div>
                        <div className="ab-htl-desc">{n.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="ab-certs-v2">
        <div className="ab-certs-v2-inner">
          <div className="ab-certs-header-row">
            <div>
              <div className="ab-sec-chip" style={{ marginBottom: '20px' }}>
                <div className="ab-chip-line-s"></div>
                <span>Official Recognition</span>
              </div>
              <h2 className="ab-certs-h-title">Recognized<br /><em>Excellence</em></h2>
            </div>
            <p className="ab-certs-h-desc">Our credentials are not merely a badge — they are a promise of quality, accountability, and trust upheld for over two decades. Indian Excursion holds the highest certifications from the Government of India and the country's national body of tour operators.</p>
          </div>

          <div className="ab-certs-grid-v2">
            {certs.map((c, i) => (
              <div className="ab-cert-v2" key={i}>
                <div className="ab-cert-v2-frame">
                  <img className="ab-cert-v2-img" src={c.img} alt={c.alt} />
                  <div className="ab-cert-v2-gold-corners tl"></div>
                  <div className="ab-cert-v2-gold-corners br"></div>
                  <div className="ab-cert-v2-shine"></div>
                </div>
                <div className="ab-cert-v2-label">
                  <div className="ab-cert-v2-label-badge">
                    <span className="gem">✦</span>
                    {c.badge}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ab-certs-trust-row">
            {trust.map((t, i) => (
              <div className="ab-trust-item" key={i}>
                <div className="ab-trust-gem">✦</div>
                <div className="ab-trust-name">{t.name}</div>
                <div className="ab-trust-sub">{t.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="ab-pillars-v2">
        <div className="ab-pillars-v2-inner">
          <div className="ab-pv2-header">
            <div className="ab-sec-chip" style={{ marginBottom: '16px' }}>
              <div className="ab-chip-line-s"></div>
              <span>What We Stand For</span>
            </div>
            <h2 className="ab-pv2-h2">Our <em>Philosophy</em></h2>
          </div>
          <div className="ab-pv2-grid">
            {pillars.map((p, i) => (
              <div className="ab-pv2-card" key={i}>
                <div className="ab-pv2-icon">{p.icon}</div>
                <div className="ab-pv2-title">{p.title}</div>
                <div className="ab-pv2-line"></div>
                <div className="ab-pv2-body">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ART OF CURATED TRAVEL */}
      <section className="ab-curated">
        <div className="ab-curated-inner">
          <div className="ab-curated-row">
            <div className="ab-curated-left">
              <div className="ab-sec-chip" style={{ marginBottom: '18px' }}>
                <div className="ab-chip-line-s"></div>
                <span>The Art of Travel</span>
              </div>
              <h2 className="ab-curated-h2">Handcrafted.<br /><em>Unhurried.</em><br />Unforgettable.</h2>
              <p className="ab-curated-lead">We don't sell packages. We design transformative journeys — each one a living work of art, conceived specifically for you.</p>
              <div className="ab-curated-divider">
                <div className="ab-curated-div-line"></div>
                <span>✦</span>
                <div className="ab-curated-div-line"></div>
              </div>
            </div>
            <div className="ab-curated-cards">
              {curated.map((c, i) => (
                <div className="ab-curated-card" key={i}>
                  <div className="ab-curated-card-num">{c.num}</div>
                  <div className="ab-curated-card-body">
                    <div className="ab-curated-card-title">{c.title}</div>
                    <div className="ab-curated-card-desc">{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="ab-numbers">
        <div className="ab-numbers-inner">
          <div className="ab-sec-chip ab-chip-center" style={{ marginBottom: '56px' }}>
            <div className="ab-chip-line-s" style={{ background: 'rgba(184,135,42,.4)' }}></div>
            <span style={{ color: 'rgba(250,247,242,.6)' }}>By The Numbers</span>
            <div className="ab-chip-line-s" style={{ background: 'rgba(184,135,42,.4)' }}></div>
          </div>
          <div className="ab-stats-grid">
            {numbers.map((s, i) => (
              <div className={'ab-stat-card' + (s.featured ? ' ab-stat-featured' : '')} key={i}>
                {s.govt ? (
                  <div className="ab-stat-govt">✦</div>
                ) : (
                  <div className="ab-stat-num">{s.num}<span className="ab-stat-plus">{s.plus}</span></div>
                )}
                <div className="ab-stat-lbl">{s.lbl}</div>
                <div className="ab-stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'var(--border)', margin: '0 48px' }}></div>

      {/* PHILOSOPHY */}
      <section className="ab-philosophy">
        <div className="ab-philosophy-inner">
          <div className="ab-phil-ornament">✦</div>
          <h2 className="ab-phil-h2">"Travel should feel personal,<br /><em>transformative, and unforgettable."</em></h2>
          <p className="ab-phil-p">We believe the finest journeys are those that leave an imprint — not just on your camera roll, but on your understanding of the world. At Indian Excursion, we design every experience to touch something deeper: the serenity of a monastery at dawn, the scent of marigolds at a village festival, the silence of a forest before a tiger appears. This is India as it truly is. This is how we travel.</p>
          <div className="ab-phil-divider">
            <div className="ab-phil-div-line"></div>
            <span className="ab-phil-div-gem">◆</span>
            <div className="ab-phil-div-line"></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ab-cta">
        <div className="ab-cta-glow"></div>
        <canvas id="ab-cta-particles"></canvas>
        <div className="ab-cta-inner">
          <div className="ab-sec-chip ab-chip-center" style={{ marginBottom: '28px' }}>
            <div className="ab-chip-line-s" style={{ background: 'rgba(184,135,42,.5)' }}></div>
            <span style={{ color: 'rgba(250,247,242,.5)', letterSpacing: '.3em', fontSize: '9px' }}>BEGIN YOUR JOURNEY</span>
            <div className="ab-chip-line-s" style={{ background: 'rgba(184,135,42,.5)' }}></div>
          </div>
          <h2 className="ab-cta-h2">Your Journey Into<br /><em>India Begins Here</em></h2>
          <p className="ab-cta-p">Connect with our experts and let us design your extraordinary India journey — tailor-made, deeply personal, and unforgettable.</p>
          <div className="ab-cta-btns">
            <button className="btn-solid ab-cta-btn-solid" onClick={() => navigate('/contact')}>Plan Your Journey</button>
            <button className="btn-line ab-cta-btn-line" onClick={() => window.open('https://wa.me/919424668090', '_blank')}>Speak With Our Experts</button>
          </div>
        </div>
      </section>
    </>
  )
}
