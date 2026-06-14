import { useNavigate } from 'react-router-dom'

// Fixed floating "Back" button, shown only on mobile (<=740px) via CSS.
export default function MobileBackButton() {
  const navigate = useNavigate()
  return (
    <button className="mobile-back-btn" id="mobileBackBtn" onClick={() => navigate(-1)}>
      <svg viewBox="0 0 16 16">
        <polyline points="10 4 6 8 10 12" />
      </svg>
      Back
    </button>
  )
}
