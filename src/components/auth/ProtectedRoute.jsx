import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import '../../styles/admin.css'

// Full-screen loader shown while the initial Supabase session is resolving.
export function AdminLoading({ label = 'Checking access…' }) {
  return (
    <div className="adm-loading">
      <div className="adm-spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}

export default function ProtectedRoute() {
  const { session, loading } = useAuth()

  if (loading) return <AdminLoading />
  if (!session) return <Navigate to="/admin/login" replace />

  return <Outlet />
}
