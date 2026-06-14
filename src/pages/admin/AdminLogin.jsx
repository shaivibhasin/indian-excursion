import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { AdminLoading } from '../../components/auth/ProtectedRoute'
import '../../styles/admin.css'

// Turn raw Supabase auth errors into something a human wants to read.
function friendlyError(message) {
  if (!message) return 'Something went wrong. Please try again.'
  const m = message.toLowerCase()
  if (m.includes('invalid login credentials')) return 'Incorrect email or password.'
  if (m.includes('email not confirmed')) return 'This account email has not been confirmed yet.'
  if (m.includes('rate limit') || m.includes('too many')) return 'Too many attempts. Please wait a moment and try again.'
  if (m.includes('network') || m.includes('fetch')) return 'Network error. Check your connection and try again.'
  return message
}

export default function AdminLogin() {
  const { session, loading, signIn } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Wait for the session check before deciding whether to redirect.
  if (loading) return <AdminLoading />
  // Already signed in → no reason to show the login form.
  if (session) return <Navigate to="/admin" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const { error: signInError } = await signIn(email.trim(), password)
    setSubmitting(false)
    if (signInError) {
      setError(friendlyError(signInError.message))
      return
    }
    navigate('/admin', { replace: true })
  }

  return (
    <div className="adm-auth-wrap">
      <form className="adm-auth-card" onSubmit={handleSubmit} noValidate>
        <div className="adm-auth-brand">
          <div className="logo-ring">
            <svg viewBox="0 0 16 16"><path d="M8 1C5.8 1 4 2.8 4 5c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" /><circle cx="8" cy="5" r="1.5" /></svg>
          </div>
          <span className="logo-name">Indian Excursion</span>
        </div>

        <h1 className="adm-auth-title">Admin Login</h1>
        <p className="adm-auth-sub">Sign in to manage inquiries.</p>

        {error && (
          <div className="adm-alert" role="alert">
            {error}
          </div>
        )}

        <label className="adm-field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@indianexcursion.in"
            required
          />
        </label>

        <label className="adm-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        <button className="adm-btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}
