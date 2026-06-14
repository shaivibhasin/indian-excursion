import { useNavigate } from 'react-router-dom'
import { getPhoto } from '../../data/photoConfig'

// Tours-page preview card (from catData). Clicking navigates to the full category page.
export default function TourCard({ tour, slug }) {
  const navigate = useNavigate()
  // Image resolved centrally from photoConfig by the card's name.
  const photo = getPhoto(tour.name)

  const go = () => navigate(`/tours/category/${slug}`)

  return (
    <div className="tour-card" onClick={go}>
      <div className="tour-top">
        <img src={photo} alt="" />
      </div>
      <div className="tour-body">
        <div className="tour-dur">{tour.dur}</div>
        <div className="tour-name">{tour.name}</div>
        <div className="tour-dest">📍 {tour.dest}</div>
        <div className="tour-hl">✦ {tour.hl}</div>
        <button
          className="btn-tour"
          onClick={(e) => { e.stopPropagation(); go() }}
        >
          View Details →
        </button>
      </div>
    </div>
  )
}
