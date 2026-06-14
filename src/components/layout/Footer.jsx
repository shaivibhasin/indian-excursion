import { Link, useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer>
      <div className="ft-inner">
        <div>
          <div className="ft-brand">Indian Excursion</div>
          <div className="ft-est">Est. 2001 · Jabalpur, India</div>
          <p className="ft-desc">
            Crafting extraordinary India journeys since 2001. Ministry of Tourism recognized ·
            IATO certified · Trusted by 5,000+ travelers.
          </p>
        </div>
        <div>
          <div className="ft-col-title">Tours</div>
          <span className="ft-lnk" onClick={() => navigate('/tours/category/rajasthan')}>Rajasthan</span>
          <span className="ft-lnk" onClick={() => navigate('/tours/category/wildlife')}>Tiger Safari</span>
          <span className="ft-lnk" onClick={() => navigate('/tours/category/cultural-heritage')}>Cultural &amp; Heritage</span>
          <Link className="ft-lnk" to="/tours">All Tours</Link>
        </div>
        <div>
          <div className="ft-col-title">Company</div>
          <Link className="ft-lnk" to="/about">About Us</Link>
          <Link className="ft-lnk" to="/about">Founder Story</Link>
          <Link className="ft-lnk" to="/reviews">Reviews</Link>
        </div>
        <div>
          <div className="ft-col-title">Contact</div>
          <Link className="ft-lnk" to="/contact">Plan a Journey</Link>
          <span className="ft-lnk">+91 94253 23214</span>
          <span className="ft-lnk">info@indianexcursion.in</span>
        </div>
      </div>
      <div className="ft-bottom">
        <span>© 2024 Indian Excursion. All rights reserved.</span>
        <span>S-4, Jain Towers, Russel Square, Jabalpur 482001</span>
      </div>
    </footer>
  )
}
