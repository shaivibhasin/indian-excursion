import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import useHeroCanvas from '../hooks/useHeroCanvas'
import SectionLabel from '../components/ui/SectionLabel'
import Marquee from '../components/ui/Marquee'
import CTASection from '../components/ui/CTASection'
import DestinationCard from '../components/cards/DestinationCard'

const packages = [
  {   title: 'Wildlife Tours', desc: "Encounter Bengal tigers, elephants and leopards with expert naturalists in India's premier reserves.", slug: 'wildlife' },
  { title: 'Cultural Tours', desc: 'Immerse in living traditions, folk arts, ancient crafts, and the warmth of Indian communities.', slug: 'cultural-heritage' },
  {   title: 'Spiritual Journeys', desc: 'Walk the ghats of Varanasi, witness dawn at Bodh Gaya, feel the divine pulse of sacred India.', slug: 'cultural-heritage' },
  {  title: 'Heritage Tours', desc: 'Explore Mughal grandeur, Rajput palaces, rock-cut temples and UNESCO World Heritage marvels.', slug: 'cultural-heritage' },
  {  title: 'Himalayan Adventures', desc: 'Trek through cedar forests, alpine meadows, and remote Himalayan villages above the clouds.', slug: 'himalayan' },
  {  title: 'Beach Holidays', desc: "Unwind on Goa's sunlit shores or Kerala's secret beaches framed by swaying palms and backwaters.", slug: 'south-india' },
]

const destinations = [
  { num: '01', name: 'Rajasthan', sub: 'Land of Kings', slug: 'rajasthan' },
  { num: '02', name: 'Madhya Pradesh', sub: 'Heart of India', slug: 'wildlife' },
  { num: '03', name: 'Kerala', sub: "God's Own Country", slug: 'south-india' },
  { num: '04', name: 'Himachal', sub: 'Valley of Gods', slug: 'himalayan' },
  { num: '05', name: 'Varanasi', sub: 'City of Light', slug: 'cultural-heritage' },
  { num: '06', name: 'Wildlife Parks', sub: 'Wilderness Calls', slug: 'wildlife' },
  { num: '07', name: 'Kashmir', sub: 'Paradise on Earth', slug: 'himalayan' },
  { num: '08', name: 'Northeast India', sub: 'Seven Sisters', slug: 'north-india' },
]

const whyCards = [
  { num: '01', title: 'Tailored Itineraries', body: 'Every journey crafted uniquely for you — your pace, passions, and the India you want to encounter.' },
  { num: '02', title: 'Local Expertise', body: '25 years of on-ground knowledge with guides who know every hidden temple, forest track, and family kitchen.' },
  { num: '03', title: 'Wildlife Specialists', body: "Certified naturalists and expert trackers for the most intimate safari experiences in India's premier reserves." },
  { num: '04', title: 'Safe & Inclusive', body: 'Dedicated women-friendly programs, vetted stays, and around-the-clock emergency support.' },
  { num: '05', title: 'Responsible Travel', body: 'We partner with local communities, artisans and conservation bodies — your journey gives back.' },
  { num: '06', title: 'Curated Stays', body: 'From heritage havelis to private jungle camps — every property hand-selected for character and authenticity.' },
]

export default function Home() {
  const navigate = useNavigate()
  const heroRef = useRef(null)
  useHeroCanvas(heroRef)

  return (
    <>
      {/* HERO */}
      <div className="hero">
        <canvas id="hc" ref={heroRef}></canvas>
        <div className="hero-vig"></div>
        <div className="hero-cnt">
          <div className="hero-chip">
            <div className="hero-chip-line"></div>
            <span className="hero-chip-txt">Ministry of Tourism Recognized · Since 2001</span>
            <div className="hero-chip-line"></div>
          </div>
          <h1 className="hero-h1">Experience The<br /><em>Incredible India</em></h1>
          <p className="hero-p">
            Culture, wildlife, spirituality, heritage &amp; adventure — woven into journeys that stay with
            you forever. Trusted by 5,000+ travelers from 40+ countries.
          </p>
          <div className="hero-btns">
            <button className="btn-solid" onClick={() => navigate('/tours')}>Explore Tours</button>
            <button className="btn-line" onClick={() => navigate('/contact')}>Plan Your Journey</button>
          </div>
          <div style={{ marginTop: '48px', animation: 'fadeUp .9s .7s both', display: 'flex', justifyContent: 'center' }}>
            <div className="hero-stats">
              <div className="hs-i"><div className="hs-n">25+</div><div className="hs-l">Years Experience</div></div>
              <div className="hs-i"><div className="hs-n">5K+</div><div className="hs-l">Happy Travelers</div></div>
              <div className="hs-i"><div className="hs-n">Govt.</div><div className="hs-l">Recognized</div></div>
              <div className="hs-i"><div className="hs-n">IATO</div><div className="hs-l">Certified</div></div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-wrap"><span className="scroll-lbl">Scroll</span><div className="scroll-line"></div></div>
      </div>

      <Marquee />

      {/* Packages */}
      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="si">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center', marginBottom: '56px' }}>
            <div>
              <SectionLabel>What We Offer</SectionLabel>
              <h2 className="sh">Journeys as Rich as<br /><em>India Herself</em></h2>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--ink3)', lineHeight: 1.95, fontWeight: 300 }}>
              India offers an enriching experience in scenic beauty, wildlife, culture, cuisine and traditions.
              Ancient temples, forts, palaces, festivals and spiritual destinations make India truly extraordinary.
            </p>
          </div>
          <div className="pkg-grid">
            {packages.map((p, i) => (
              <div className="pkg-card" key={i} onClick={() => navigate(`/tours/category/${p.slug}`)}>
                <div className="pkg-icon">{p.icon}</div>
                <div className="pkg-title">{p.title}</div>
                <div className="pkg-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations preview */}
      <section className="sec" style={{ background: 'var(--bg2)' }}>
        <div className="si">
          <SectionLabel center>Top Destinations</SectionLabel>
          <h2 className="sh" style={{ textAlign: 'center', marginBottom: '6px' }}>India's Many<br /><em>Faces</em></h2>
          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--ink3)', marginBottom: 0, fontWeight: 300 }}>
            Click any destination to explore
          </p>
          <div className="dest-grid">
            {destinations.map((d, i) => (
              <DestinationCard key={i} {...d} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn-solid" onClick={() => navigate('/destinations')}>View All Destinations</button>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="si">
          <SectionLabel center>Why Choose Us</SectionLabel>
          <h2 className="sh" style={{ textAlign: 'center', marginBottom: '48px' }}>The Indian Excursion<br /><em>Difference</em></h2>
          <div className="why-grid">
            {whyCards.map((w, i) => (
              <div className="why-card" key={i}>
                <div className="why-num">{w.num}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-body">{w.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
