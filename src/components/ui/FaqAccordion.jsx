import { useState } from 'react'

// Q&A accordion — all collapsed by default; plus icon rotates 45° when open (via CSS).
export default function FaqAccordion({ faqs }) {
  const [open, setOpen] = useState({})
  const toggle = (i) => setOpen((o) => ({ ...o, [i]: !o[i] }))

  return (
    <div className="faq-list">
      {faqs.map((f, i) => (
        <div className={'faq-item' + (open[i] ? ' open' : '')} key={i}>
          <div className="faq-q" onClick={() => toggle(i)}>
            <span>{f.q}</span>
            <span className="icon">+</span>
          </div>
          <div className="faq-a">{f.a}</div>
        </div>
      ))}
    </div>
  )
}
