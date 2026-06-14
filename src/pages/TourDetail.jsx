import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { TOURS } from '../data/tours'
import { CATEGORIES } from '../data/categories'
import { getPhoto } from '../data/photoConfig'
import ItineraryAccordion from '../components/ui/ItineraryAccordion'
import FaqAccordion from '../components/ui/FaqAccordion'
import RelatedCard from '../components/cards/RelatedCard'
import BookingWidget from '../components/cards/BookingWidget'

// Keyword → emoji map for plain-string highlights (ported verbatim from showTourDetail).
const iconMap = [
  [['tiger', 'leopard', 'safari', 'wildlife', 'jungle', 'kanha', 'bandhavgarh', 'ranthambhore', 'corbett'], '🐯'],
  [['camel', 'desert', 'jaisalmer', 'thar'], '🐪'],
  [['elephant', 'amber fort'], '🐘'],
  [['taj mahal', 'agra', 'mughal', 'minar'], '🕌'],
  [['temple', 'khajuraho', 'varanasi', 'ganges', 'ganga', 'spiritual', 'sacred'], '⛩️'],
  [['fort', 'palace', 'rajput', 'heritage', 'royal', 'udaipur', 'jaipur', 'jodhpur'], '🏰'],
  [['boat', 'lake', 'backwater', 'houseboat', 'pichola', 'kerala'], '⛵'],
  [['mountain', 'himalaya', 'trek', 'ladakh', 'sikkim', 'darjeeling'], '🏔️'],
  [['bird', 'birding', 'wildlife', 'national park'], '🦅'],
  [['beach', 'kovalam', 'goa', 'coastal'], '🏖️'],
  [['tea', 'plantation', 'munnar'], '🍃'],
  [['yoga', 'ayurvedic', 'wellness', 'meditation'], '🧘'],
  [['dance', 'folk', 'cultural', 'performance', 'festival'], '🎭'],
]

const isEmojiChar = (s) =>
  s && (s.length <= 4 || /^\p{Emoji_Presentation}/u.test(s.trim()) || /^\p{Emoji}️?$/u.test(s.trim()))

function buildHighlights(highlights) {
  if (!highlights || highlights.length === 0) return []
  const isPaired =
    highlights.length >= 2 &&
    highlights.length % 2 === 0 &&
    isEmojiChar(highlights[0]) &&
    isEmojiChar(highlights[2] || highlights[0])

  if (isPaired) {
    const out = []
    for (let i = 0; i < highlights.length; i += 2) {
      const text = highlights[i + 1] || ''
      if (text) out.push({ icon: highlights[i], text: '✦ ' + text })
    }
    return out
  }

  return highlights.map((h) => {
    const hLower = h.toLowerCase()
    let icon = '✦'
    for (const [keywords, em] of iconMap) {
      if (keywords.some((kw) => hLower.includes(kw))) { icon = em; break }
    }
    return { icon, text: h }
  })
}

export default function TourDetail() {
  const { tourId } = useParams()
  const navigate = useNavigate()
  const t = TOURS[tourId]

  if (!t) return <Navigate to="/tours" replace />

  const cat = CATEGORIES[t.category]
  const photo = getPhoto(tourId)
  const highlights = buildHighlights(t.highlights)
  const related = t.related.map((id) => TOURS[id]).filter(Boolean)

  return (
    <>
      <div className="tour-detail-hero">
        <img className="banner-photo" src={photo} alt="" />
        <div className="tdh-overlay"></div>
        <div className="tdh-content">
          <div className="tdh-breadcrumb">
            <span onClick={() => navigate('/')}>Home</span>
            <span className="sep">◆</span>
            <span onClick={() => navigate('/tours')}>Tours</span>
            <span className="sep">◆</span>
            <span onClick={() => navigate(`/tours/category/${t.category}`)}>{cat ? cat.name : ''}</span>
            <span className="sep">◆</span>
            <span className="cur">{t.name}</span>
          </div>
          <div className="tdh-tags">
            <span className="tdh-tag">{t.type}</span>
            <span className="tdh-tag">{t.duration}</span>
            <span className="tdh-tag">Best Season: {t.season}</span>
          </div>
          <h1 className="tdh-title">{t.name}</h1>
          <div className="tdh-meta">
            <div className="tdh-meta-item"><span className="label">Duration</span><span className="val">{t.duration}</span></div>
            <div className="tdh-meta-item"><span className="label">Season</span><span className="val">{t.season}</span></div>
            <div className="tdh-meta-item"><span className="label">Style</span><span className="val">Luxury Private Journey</span></div>
          </div>
        </div>
      </div>

      <div className="tour-detail-body" style={{ paddingTop: '56px' }}>
        <div className="tour-detail-main">
          {/* Overview */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">Overview</span></div>
            <h2 className="td-sec-title">About This Journey</h2>
            <p className="td-desc">{t.desc}</p>
          </div>

          {/* Places Covered */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">Places Covered</span></div>
            <h2 className="td-sec-title">Destinations</h2>
            <div className="places-flow">
              {t.places.map((p, i) => (
                <div className="place-node" key={i}>
                  <span className="place-name">{p}</span>
                  {i < t.places.length - 1 && <span className="place-arrow">→</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">Highlights</span></div>
            <h2 className="td-sec-title">Tour Highlights</h2>
            <div className="highlights-grid">
              {highlights.map((h, i) => (
                <div className="highlight-item" key={i}>
                  <span className="hi-icon">{h.icon}</span>
                  <span>{h.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">Day by Day</span></div>
            <h2 className="td-sec-title">Detailed Itinerary</h2>
            <ItineraryAccordion itinerary={t.itinerary} />
          </div>

          {/* FAQ */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">FAQ</span></div>
            <h2 className="td-sec-title">Frequently Asked Questions</h2>
            <FaqAccordion faqs={t.faqs} />
          </div>

          {/* Related */}
          <div className="td-section">
            <div className="td-sec-label"><div className="td-sec-label-line"></div><span className="td-sec-label-txt">Explore More</span></div>
            <h2 className="td-sec-title">Similar Tours</h2>
            <div className="related-grid">
              {related.map((r) => (
                <RelatedCard key={r.id} tour={r} />
              ))}
            </div>
          </div>
        </div>

        <BookingWidget tour={t} />
      </div>
    </>
  )
}
