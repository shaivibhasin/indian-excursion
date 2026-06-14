import { useNavigate } from 'react-router-dom'

// Compact related-tour suggestion shown in the tour detail page.
export default function RelatedCard({ tour }) {
  const navigate = useNavigate()
  return (
    <div className="related-card" onClick={() => navigate(`/tours/${tour.id}`)}>
      <div className="related-card-dur">{tour.duration}</div>
      <div className="related-card-name">{tour.name}</div>
      <div className="related-card-dest">📍 {tour.places.slice(0, 3).join(' · ')}</div>
    </div>
  )
}
