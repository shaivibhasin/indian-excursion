import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import '../../styles/admin.css'

function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Dashboard() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // all | contacted | pending

  const [pendingDelete, setPendingDelete] = useState(null) // row awaiting delete confirmation
  const [busyId, setBusyId] = useState(null) // row currently being mutated

  // Fetch all inquiries, newest first.
  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      setError('')
      const { data, error: fetchError } = await supabase
        .from('info')
        .select('*')
        .order('created_at', { ascending: false })

      if (!active) return
      if (fetchError) {
        setError(fetchError.message)
        setInquiries([])
      } else {
        setInquiries(data ?? [])
      }
      setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [])

  const stats = useMemo(() => {
    const total = inquiries.length
    const contacted = inquiries.filter((i) => i.contacted).length
    return { total, contacted, pending: total - contacted }
  }, [inquiries])

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return inquiries.filter((i) => {
      if (filter === 'contacted' && !i.contacted) return false
      if (filter === 'pending' && i.contacted) return false
      if (!q) return true
      return [i.full_name, i.email, i.phone, i.tour_interest, i.message]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q))
    })
  }, [inquiries, search, filter])

  const toggleContacted = async (row) => {
    setBusyId(row.id)
    const next = !row.contacted
    const { error: updateError } = await supabase
      .from('info')
      .update({ contacted: next })
      .eq('id', row.id)
    setBusyId(null)
    if (updateError) {
      setError(updateError.message)
      return
    }
    setInquiries((prev) => prev.map((i) => (i.id === row.id ? { ...i, contacted: next } : i)))
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    const row = pendingDelete
    setBusyId(row.id)
    const { error: deleteError } = await supabase.from('info').delete().eq('id', row.id)
    setBusyId(null)
    setPendingDelete(null)
    if (deleteError) {
      setError(deleteError.message)
      return
    }
    setInquiries((prev) => prev.filter((i) => i.id !== row.id))
  }

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <h1 className="adm-h1">Inquiries</h1>
          <p className="adm-page-sub">Contact-form submissions from indianexcursion.in</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="adm-stats">
        <div className="adm-stat-card">
          <span className="adm-stat-label">Total Inquiries</span>
          <span className="adm-stat-value">{stats.total}</span>
        </div>
        <div className="adm-stat-card">
          <span className="adm-stat-label">Contacted</span>
          <span className="adm-stat-value adm-stat-ok">{stats.contacted}</span>
        </div>
        <div className="adm-stat-card">
          <span className="adm-stat-label">Pending</span>
          <span className="adm-stat-value adm-stat-warn">{stats.pending}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="adm-toolbar">
        <div className="adm-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input
            type="search"
            placeholder="Search name, email, phone, message…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="adm-filters" role="group" aria-label="Filter by status">
          {[
            { key: 'all', label: 'All' },
            { key: 'pending', label: 'Pending' },
            { key: 'contacted', label: 'Contacted' },
          ].map((f) => (
            <button
              key={f.key}
              className={`adm-chip${filter === f.key ? ' on' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="adm-alert" role="alert">{error}</div>}

      {/* Body */}
      {loading ? (
        <div className="adm-empty">
          <div className="adm-spinner adm-spinner-sm" />
          <p>Loading inquiries…</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="adm-empty">
          <p>{inquiries.length === 0 ? 'No inquiries yet.' : 'No inquiries match your search.'}</p>
        </div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact</th>
                <th>Interest</th>
                <th>Message</th>
                <th>Submitted</th>
                <th>Status</th>
                <th className="adm-col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className={row.contacted ? 'is-contacted' : ''}>
                  <td data-label="Name" className="adm-cell-name">{row.full_name || '—'}</td>
                  <td data-label="Contact">
                    <a href={`mailto:${row.email}`} className="adm-link">{row.email || '—'}</a>
                    <div className="adm-muted">{row.phone || '—'}</div>
                  </td>
                  <td data-label="Interest">{row.tour_interest || '—'}</td>
                  <td data-label="Message" className="adm-cell-msg" title={row.message}>
                    {row.message || '—'}
                  </td>
                  <td data-label="Submitted" className="adm-muted">{formatDate(row.created_at)}</td>
                  <td data-label="Status">
                    <span className={`adm-badge${row.contacted ? ' ok' : ' warn'}`}>
                      {row.contacted ? 'Contacted' : 'Pending'}
                    </span>
                  </td>
                  <td data-label="Actions" className="adm-col-actions">
                    <div className="adm-row-actions">
                      <button
                        className="adm-btn-sm"
                        onClick={() => toggleContacted(row)}
                        disabled={busyId === row.id}
                      >
                        {row.contacted ? 'Mark Pending' : 'Mark Contacted'}
                      </button>
                      <button
                        className="adm-btn-sm danger"
                        onClick={() => setPendingDelete(row)}
                        disabled={busyId === row.id}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete confirmation modal */}
      {pendingDelete && (
        <div className="adm-modal-overlay" onClick={() => setPendingDelete(null)}>
          <div
            className="adm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="adm-del-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="adm-del-title" className="adm-modal-title">Delete inquiry?</h2>
            <p className="adm-modal-text">
              This will permanently delete the inquiry from{' '}
              <strong>{pendingDelete.full_name || pendingDelete.email || 'this contact'}</strong>.
              This action cannot be undone.
            </p>
            <div className="adm-modal-actions">
              <button className="adm-btn-ghost" onClick={() => setPendingDelete(null)}>
                Cancel
              </button>
              <button
                className="adm-btn-primary danger"
                onClick={confirmDelete}
                disabled={busyId === pendingDelete.id}
              >
                {busyId === pendingDelete.id ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
