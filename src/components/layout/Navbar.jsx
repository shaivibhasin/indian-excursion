import { Link, NavLink, useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import logo from '../../assets/images/logo.png'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/tours', label: 'Tours' },
  { to: '/about', label: 'About' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const navigate = useNavigate()
  return (
    <nav>
      <Link to="/" className="logo-w" style={{ textDecoration: 'none' }}>
  <div className="logo-ring">
    <img
      src={logo}
      alt="Indian Excursion"
      className="site-logo"
    />
  </div>

  <div>
    <div className="logo-name">Indian Excursion</div>
    <div className="logo-est">Est. 2001 · Jabalpur</div>
  </div>
</Link>
      <div className="nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            style={{ textDecoration: 'none' }}
            className={({ isActive }) => 'nl' + (isActive ? ' active-nav' : '')}
          >
            {item.label}
          </NavLink>
        ))}
        <ThemeToggle />
        <button className="nav-btn" onClick={() => navigate('/contact')}>
          Plan Journey
        </button>
      </div>
    </nav>
  )
}
