import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../data/categories'
import { getPhoto } from '../data/photoConfig'
import Breadcrumb from '../components/ui/Breadcrumb'
import SectionLabel from '../components/ui/SectionLabel'

// Editable placeholder blurb shown inside each category tile.
// Change the text per slug here whenever you like — pure placeholder copy.
const TILE_BLURBS = {
  'cultural-heritage': 'Add your own short description here.',
  'wildlife': 'Add your own short description here.',
  'rajasthan': 'Add your own short description here.',
  'north-india': 'Add your own short description here.',
  'south-india': 'Add your own short description here.',
  'himalayan': 'Add your own short description here.',
  'adventure': 'Add your own short description here.',
  'fairs-festivals': 'Add your own short description here.',
}

export default function Tours() {
  const navigate = useNavigate()
  const categories = Object.values(CATEGORIES)

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Tours' }]} />

      <section className="sec" style={{ background: 'var(--bg2)', paddingBottom: '40px' }}>
        <div className="si">
          <SectionLabel>All Tour Packages</SectionLabel>
          <h2 className="sh" style={{ marginBottom: '8px' }}>Find Your<br /><em>Perfect Journey</em></h2>
          <p style={{ fontSize: '13px', color: 'var(--ink3)', marginTop: '8px', fontWeight: 300 }}>
            Browse by category · 8 types · 24+ handcrafted tours
          </p>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--white)', paddingTop: '40px' }}>
        <div className="si">
          <div className="tours-grid" id="categoryGrid">
            {categories.map((c) => (
              <div
                key={c.id}
                className="tour-card"
                onClick={() => navigate(`/tours/category/${c.id}`)}
              >
                <div className="tour-top">
                  <img src={getPhoto(c.id)} alt="" />
                </div>
                <div className="tour-body">
                  <div className="tour-dur">Explore Category</div>
                  <div className="tour-name">{c.name}</div>
                  <div className="tour-dest">📍 {c.subtitle}</div>
                  <div className="tour-hl">✦ {TILE_BLURBS[c.id]}</div>
                  <button
                    className="btn-tour"
                    onClick={(e) => { e.stopPropagation(); navigate(`/tours/category/${c.id}`) }}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
