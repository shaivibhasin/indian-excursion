import SectionLabel from '../components/ui/SectionLabel'
import TestimonialSlider from '../components/ui/TestimonialSlider'
import { reviews } from '../data/testimonials'
import { getPhoto } from '../data/photoConfig'

const galleryImages = [
  getPhoto('gallery1'),
  getPhoto('gallery2'),
  getPhoto('gallery3'),
  getPhoto('gallery4'),
]

export default function Reviews() {
  return (
    <>
      <section className="sec" style={{ background: 'var(--bg2)', paddingBottom: '32px' }}>
        <div className="si">
          <SectionLabel>Guest Speaks</SectionLabel>
          <h2 className="sh">What Our Travelers<br /><em>Say About Us</em></h2>
          <p style={{ fontSize: '13px', color: 'var(--ink3)', marginTop: '8px' }}>
            Verified reviews from travelers across 40+ countries
          </p>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--white)', paddingTop: '56px' }}>
        <div className="si">
          <div className="traveler-photo-gallery">
            {galleryImages.map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" width="600" height="450" />
            ))}
          </div>

          <TestimonialSlider />

          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.2rem', fontWeight: 400, color: 'var(--ink)', marginBottom: '24px' }}>
            More Traveler Reviews
          </h3>
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div className="review-card" key={i}>
                <div className="review-stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span className="star" key={s}>★</span>
                  ))}
                </div>
                <div className="review-text">{r.text}</div>
                <div className="review-name">{r.name}</div>
                <div className="review-badge">{r.badge}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
