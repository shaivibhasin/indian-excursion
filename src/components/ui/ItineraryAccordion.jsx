import { useState } from 'react'

// Day label helper — handles numeric (1) and string ('Day 01') day values, never "Day Day XX".
function dayLabel(dayRaw) {
  if (typeof dayRaw === 'number') return `Day ${String(dayRaw).padStart(2, '0')}`
  const s = String(dayRaw).trim()
  return /^day\s/i.test(s) ? s.replace(/^day\s+/i, 'Day ') : `Day ${s}`
}

// Day-by-day expandable itinerary. First day open by default (matches original).
export default function ItineraryAccordion({ itinerary }) {
  const [open, setOpen] = useState({ 0: true })
  const toggle = (i) => setOpen((o) => ({ ...o, [i]: !o[i] }))

  return (
    <div className="itinerary-list">
      {itinerary.map((day, i) => {
        const sub = day.sub && day.sub !== 'undefined' && String(day.sub).trim() !== '' ? day.sub : ''
        return (
          <div className={'itin-day' + (open[i] ? ' open' : '')} id={`iday_${i}`} key={i}>
            <div className="itin-day-header" onClick={() => toggle(i)}>
              <div className="itin-day-left">
                <div className="itin-day-num">{dayLabel(day.day)}</div>
                <div>
                  <div className="itin-day-title">{day.title || ''}</div>
                  {sub && <div className="itin-day-sub">{sub}</div>}
                </div>
              </div>
              <div className="itin-chevron">▾</div>
            </div>
            <div className="itin-day-body">{day.desc || ''}</div>
          </div>
        )
      })}
    </div>
  )
}
