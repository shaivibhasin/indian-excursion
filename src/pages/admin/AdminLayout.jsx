import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import '../../styles/admin.css'

export default function AdminLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  const handleSignOut = async () => {
    setSigningOut(true)
    await signOut()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="adm-shell">
      {/* Mobile top bar */}
      <header className="adm-topbar">
        <button
          className="adm-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
        <span className="logo-name">Admin</span>
      </header>

      {/* Backdrop for mobile drawer */}
      {menuOpen && <div className="adm-backdrop" onClick={() => setMenuOpen(false)} />}

      <aside className={`adm-sidebar${menuOpen ? ' open' : ''}`}>
        <div className="adm-sidebar-brand">
          <div className="logo-ring">
            <svg viewBox="0 0 16 16"><path d="M8 1C5.8 1 4 2.8 4 5c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" /><circle cx="8" cy="5" r="1.5" /></svg>
          </div>
          <span className="logo-name">Indian Excursion</span>
        </div>

        <nav className="adm-nav" onClick={() => setMenuOpen(false)}>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `adm-nav-link${isActive ? ' active' : ''}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
            Inquiries
          </NavLink>
        </nav>

        <div className="adm-sidebar-foot">
          <div className="adm-user">
            <div className="adm-user-avatar">{(user?.email?.[0] || 'A').toUpperCase()}</div>
            <div className="adm-user-meta">
              <span className="adm-user-label">Signed in as</span>
              <span className="adm-user-email" title={user?.email}>{user?.email}</span>
            </div>
          </div>
          <button className="adm-btn-logout" onClick={handleSignOut} disabled={signingOut}>
            {signingOut ? 'Signing out…' : 'Log Out'}
          </button>
        </div>
      </aside>

      <main className="adm-main">
        <Outlet />
      </main>
    </div>
  )
}
