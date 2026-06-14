import SectionLabel from '../components/ui/SectionLabel'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const EMPTY_FORM = {
  full_name: '',
  email: '',
  phone: '',
  tour_interest: '',
  message: '',
}

// Keyless Google Maps embed for the Jabalpur office.
const MAP_SRC =
  'https://maps.google.com/maps?q=Jain%20Towers%2C%20Russel%20Square%2C%20Jabalpur%2C%20Madhya%20Pradesh%20482001&t=&z=15&ie=UTF8&iwloc=&output=embed'

export default function Contact() {
 const [searchParams] = useSearchParams()
const selectedTour =
  searchParams.get('tour') || ''
  const [formData, setFormData] = useState({
  ...EMPTY_FORM,
  tour_interest: selectedTour,
})
  // status: { type: 'success' | 'error', text } | null
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    // Clear any previous banner the moment the user starts editing again.
    if (status) setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return

    setSubmitting(true)
    setStatus(null)

    // NOTE: database write is intentionally unchanged — same table, same columns.
    const { error } = await supabase.from('info').insert([formData])

    if (error) {
      console.error(error)
      setStatus({
        type: 'error',
        text: "Something went wrong while sending your inquiry. Please try again, or reach us on WhatsApp.",
      })
      setSubmitting(false)
      return
    }

    setStatus({
      type: 'success',
      text: "Thank you — your inquiry has reached us. Our team will respond within 24 hours.",
    })
    setFormData(EMPTY_FORM)
    setSubmitting(false)
  }

  return (
    <>
      <section className="sec" style={{ background: 'var(--bg2)', paddingBottom: '32px' }}>
        <div className="si">
          <SectionLabel>Reach Us</SectionLabel>
          <h2 className="sh">Begin Your<br /><em>Journey Here</em></h2>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--white)', paddingTop: '56px' }}>
        <div className="si">
          <div className="contact-grid">
            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.2rem', fontWeight: 300, color: 'var(--ink)', marginBottom: '22px' }}>
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} noValidate>
                {selectedTour && (
  <div
    style={{
      padding: '14px',
      marginBottom: '20px',
      background: '#f8f5ef',
      border: '1px solid #d4af37',
      borderRadius: '8px'
    }}
  >
    <strong>Tour Selected:</strong> {selectedTour}
  </div>
)}
                <div className="field">
                  <input
                    id="cf-name"
                    className="fi"
                    type="text"
                    placeholder=" "
                    value={formData.full_name}
                    onChange={handleChange('full_name')}
                    required
                  />
                  <label htmlFor="cf-name" className="fl">Full Name <span className="req">*</span></label>
                </div>

                <div className="field">
                  <input
                    id="cf-email"
                    className="fi"
                    type="email"
                    placeholder=" "
                    value={formData.email}
                    onChange={handleChange('email')}
                    required
                  />
                  <label htmlFor="cf-email" className="fl">Email Address <span className="req">*</span></label>
                </div>

                <div className="field">
                  <input
                    id="cf-phone"
                    className="fi"
                    type="tel"
                    placeholder=" "
                    value={formData.phone}
                    onChange={handleChange('phone')}
                  />
                  <label htmlFor="cf-phone" className="fl">Phone Number</label>
                </div>

                <div className="field">
                  <input
                    id="cf-tour"
                    className="fi"
                    type="text"
                    placeholder=" "
                    value={formData.tour_interest}
                    onChange={handleChange('tour_interest')}
                  />
                  <label htmlFor="cf-tour" className="fl">Tour Interest (e.g. Tiger Safari, Rajasthan)</label>
                </div>

                <div className="field">
                  <textarea
                    id="cf-msg"
                    className="fi"
                    placeholder=" "
                    maxLength={1000}
                    value={formData.message}
                    onChange={handleChange('message')}
                  />
                  <label htmlFor="cf-msg" className="fl">Tell us about your dream India journey — dates, group size, interests…</label>
                  <span className="fi-count">{formData.message.length}/1000</span>
                </div>

                {status && (
                  <div className={'form-status form-status--' + status.type} role="status" aria-live="polite">
                    <span className="form-status-ico" aria-hidden="true">
                      {status.type === 'success' ? '✓' : '!'}
                    </span>
                    <span>{status.text}</span>
                  </div>
                )}

                <button className="btn-send" type="submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    'Send Inquiry →'
                  )}
                </button>
              </form>

              <p style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '12px', lineHeight: 1.7 }}>
                We respond within 24 hours. For urgent queries, please WhatsApp or call directly.
              </p>
            </div>

            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.2rem', fontWeight: 300, color: 'var(--ink)', marginBottom: '22px' }}>
                Our Office
              </h3>
              <div className="ci-row">
                <div className="ci-box">
                  <svg viewBox="0 0 16 16"><path d="M8 1C5.8 1 4 2.8 4 5c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" /><circle cx="8" cy="5" r="1.5" /></svg>
                </div>
                <div>
                  <div className="ci-lbl">Address</div>
                  <div className="ci-val">S-4, 2nd Floor, Jain Towers,<br />Russel Square, Jabalpur,<br />Madhya Pradesh – 482001, India</div>
                </div>
              </div>
              <div className="ci-row">
                <div className="ci-box">
                  <svg viewBox="0 0 16 16"><path d="M2 2h4l1.5 3-1.8 1.1a9 9 0 003.2 3.2L10 7.5l3 1.5v4a1 1 0 01-1 1C5.4 14.5 1.5 10.6 1 4a1 1 0 011-1z" /></svg>
                </div>
                <div>
                  <div className="ci-lbl">Phone</div>
                  <div className="ci-val">+91 94253 23214</div>
                </div>
              </div>
              <div className="ci-row">
                <div className="ci-box">
                  <svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="10" rx="1" /><path d="M1 4l7 5 7-5" /></svg>
                </div>
                <div>
                  <div className="ci-lbl">Email</div>
                  <div className="ci-val">info@indianexcursion.in</div>
                </div>
              </div>
              <div className="wa-strip">
                <div className="wa-icon">
                  <svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1s-.8.9-1 1.1c-.2.2-.3.2-.6.1a8 8 0 01-2.3-1.4 8.5 8.5 0 01-1.6-2c-.2-.3 0-.5.1-.6l.5-.6.3-.6v-.6l-.9-2.1c-.2-.5-.5-.5-.7-.5H8c-.2 0-.5.1-.8.4C6.9 8.5 6 9.4 6 11.2c0 1.8 1.3 3.5 1.5 3.7s2.6 3.9 6.3 5.5c.9.4 1.5.6 2.1.7.9.2 1.7.2 2.3.1.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.1-.3-.2-.6-.3z" /><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.6 1.4 5.1L2 22l5-1.3A10 10 0 1012 2z" /></svg>
                </div>
                <div className="wa-info">
                  <h4>Chat on WhatsApp</h4>
                  <p>+91 94253 23214 · Reply within minutes</p>
                </div>
                <button className="btn-wa" onClick={() => window.open('https://wa.me/919425323214', '_blank')}>Chat Now</button>
              </div>

              <div className="contact-map">
                <iframe
                  title="Indian Excursion office — Jain Towers, Russel Square, Jabalpur"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
                <a
                  className="map-directions"
                  href="https://www.google.com/maps/dir/?api=1&destination=Jain+Towers,+Russel+Square,+Jabalpur,+Madhya+Pradesh+482001"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
