import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { CATEGORIES } from '../data/categories'
import { TOURS } from '../data/tours'
import { getPhoto } from '../data/photoConfig'
import ListingCard from '../components/cards/ListingCard'

export default function CategoryListing() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const cat = CATEGORIES[slug]

  if (!cat) return <Navigate to="/tours" replace />

  const catPhoto = getPhoto(slug)
  const tours = cat.tours.map((id) => TOURS[id]).filter(Boolean)

  return (
    <>
      <div className="cat-hero">
        <img className="banner-photo" src={catPhoto} alt="" />
        <div className="cat-hero-overlay"></div>
        <div className="cat-hero-content">
          <div className="cat-breadcrumb">
            <span onClick={() => navigate('/')}>Home</span>
            <span className="sep">◆</span>
            <span onClick={() => navigate('/tours')}>Tours</span>
            <span className="sep">◆</span>
            <span className="cur">{cat.name}</span>
          </div>
          <div className="cat-hero-label">{cat.name}</div>
          <h1 className="cat-hero-title">{cat.subtitle}</h1>
          <p className="cat-hero-desc">{cat.desc}</p>
          <div className="cat-hero-stats">
            {cat.stats.map((s, i) => (
              <div className="cat-stat" key={i}>
                <div className="cat-stat-n">{s.n}</div>
                <div className="cat-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cat-listing">
        {tours.length > 0 ? (
          <div className="cat-listing-inner">
            <div className="cat-listing-header">
              <div>
                <div style={{ fontSize: '9px', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>All Tours</div>
                <h2 className="sh" style={{ marginBottom: 0 }}>Choose Your <em>Journey</em></h2>
              </div>
              <div className="cat-listing-count"><strong>{tours.length}</strong> tours available</div>
            </div>
            <div className="listing-grid">
              {tours.map((t) => (
                <ListingCard key={t.id} tour={t} />
              ))}
            </div>
            <div style={{ marginTop: '56px', background: 'var(--ink)', padding: '40px', textAlign: 'center' }}>
              <p style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.2rem', color: 'rgba(250,247,242,.85)', marginBottom: '8px', fontWeight: 300 }}>
                Can't find what you're looking for?
              </p>
              <p style={{ fontSize: '13px', color: 'rgba(250,247,242,.45)', marginBottom: '20px' }}>
                We create fully customized itineraries tailored to your interests and timeline.
              </p>
              <button className="btn-solid" onClick={() => navigate('/contact')}>Request Custom Tour →</button>
            </div>
          </div>
        ) : (
          <div className="cat-listing-inner">
            <div className="coming-soon-sec">
              <div className="coming-soon-icon">🌏</div>
              <h2 className="coming-soon-title">{cat.name} Tours<br /><em>Coming Soon</em></h2>
              <p className="coming-soon-desc">
                We're currently curating extraordinary {cat.name} experiences. Contact us for early access
                or to create a bespoke itinerary.
              </p>
              <button className="btn-solid" onClick={() => navigate('/contact')}>Enquire About {cat.name}</button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
