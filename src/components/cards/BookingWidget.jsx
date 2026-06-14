import { useNavigate } from 'react-router-dom'

// Sticky sidebar on the tour detail page — journey details + inquiry CTAs.
export default function BookingWidget({ tour }) {
  const navigate = useNavigate()
  return (
    <div className="tour-detail-sidebar">
      <div className="booking-widget luxury-inquiry-card">
        <div className="bw-luxury-badge">
          <span className="bw-luxury-line"></span>
          <span className="bw-luxury-badge-txt">Curated Journey</span>
          <span className="bw-luxury-line"></span>
        </div>
        <div className="bw-title">Journey Details</div>
        <div className="bw-info-row"><span className="k">Duration</span><span className="v">{tour.duration}</span></div>
        <div className="bw-info-row"><span className="k">Tour Type</span><span className="v">{tour.type}</span></div>
        <div className="bw-info-row"><span className="k">Best Season</span><span className="v">{tour.season}</span></div>
        <div className="bw-info-row"><span className="k">Destinations</span><span className="v">{tour.places.length} places</span></div>
        <div className="bw-info-row"><span className="k">Travel Style</span><span className="v">Luxury Private Journey</span></div>
        <div className="bw-divider"></div>
        <button
  className="btn-book"
  onClick={() =>
    navigate(`/contact?tour=${encodeURIComponent(tour.title || tour.name)}`)
  }
>
  Book Consultation
</button>

<button
  className="btn-enquire"
  onClick={() =>
    navigate(`/contact?tour=${encodeURIComponent(tour.title || tour.name)}`)
  }
>
  Send Inquiry
</button>
        <div className="bw-inquiry-note">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="8" cy="8" r="6.5" />
            <line x1="8" y1="7" x2="8" y2="11" />
            <circle cx="8" cy="5" r=".7" fill="currentColor" stroke="none" />
          </svg>
          Pricing tailored to your group, dates &amp; preferences
        </div>
      </div>
      <div className="booking-widget" style={{ marginTop: '16px' }}>
        <div className="bw-title" style={{ fontSize: '.9rem' }}>Need Help Planning?</div>
        <p style={{ fontSize: '12px', color: 'var(--ink3)', lineHeight: 1.7, marginBottom: '16px' }}>
          Our travel designers craft each journey exclusively around you.
        </p>
        <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--gold)' }}>📞</span> +91 94253 23214
        </div>
        <div style={{ fontSize: '12px', color: 'var(--ink2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--gold)' }}>✉</span> info@indianexcursion.in
        </div>
      </div>
    </div>
  )
}
