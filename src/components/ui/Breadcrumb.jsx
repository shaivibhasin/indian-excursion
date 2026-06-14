import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'

// items: [{ label, to }] — the final item is the current page (omit `to`).
export default function Breadcrumb({ items }) {
  const navigate = useNavigate()
  return (
    <div className="page-breadcrumb">
      {items.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="bc-sep">◆</span>}
          {it.to ? (
            <span onClick={() => navigate(it.to)}>{it.label}</span>
          ) : (
            <span className="bc-cur">{it.label}</span>
          )}
        </Fragment>
      ))}
    </div>
  )
}
