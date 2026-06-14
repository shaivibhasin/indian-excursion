import { useNavigate } from 'react-router-dom'

// Numbered destination card on the Home "India's Many Faces" grid.
export default function DestinationCard({ num, name, sub, slug }) {
  const navigate = useNavigate()
  return (
    <div className="dest-card" onClick={() => navigate(`/tours/category/${slug}`)}>
      <div className="dest-num">{num}</div>
      <div className="dest-name">{name}</div>
      <div className="dest-sub">{sub}</div>
    </div>
  )
}
