import { useNavigate } from 'react-router-dom'
import { getPhoto } from '../../data/photoConfig'

// Full-photo tour card shown on category listing pages.
export default function ListingCard({ tour }) {
  const navigate = useNavigate()
  // Image resolved centrally from photoConfig by the tour id.
  const photo = getPhoto(tour.id)
  const dests = tour.places.slice(0, 4)
  const extra = tour.places.length - 4

  return (
    <div className="listing-card" onClick={() => navigate(`/tours/${tour.id}`)}>
      <div className="listing-card-img">
        <img className="banner-photo" src={photo} alt="" />
        <div className="listing-card-cat-tag">{tour.type}</div>
        <div className="listing-card-days">{tour.duration}</div>
      </div>
      <div className="listing-card-body">
        <div className="listing-card-title">{tour.name}</div>
        <div className="listing-card-desc">{tour.desc.substring(0, 110)}…</div>
        <div className="listing-card-dests">
          {dests.map((p, i) => (
            <span className="dest-pill" key={i}>{p}</span>
          ))}
          {extra > 0 && <span className="dest-pill">+{extra} more</span>}
        </div>
        <div className="listing-card-footer">
          <span className="inquiry-tag">Inquiry Based · Customized</span>
          <button className="view-btn">View Details →</button>
        </div>
      </div>
    </div>
  )
}
