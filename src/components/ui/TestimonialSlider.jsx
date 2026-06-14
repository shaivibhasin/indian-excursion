import { useEffect, useRef, useState } from 'react'
import { testis } from '../../data/testimonials'

// Featured testimonial with dot navigation + 6s auto-rotate.
// Preserves the original fade-out → swap → fade-in (350ms) behaviour.
export default function TestimonialSlider() {
  const [active, setActive] = useState(0)   // immediate dot highlight
  const [shown, setShown] = useState(0)      // text content (swaps after fade-out)
  const [opacity, setOpacity] = useState(1)
  const activeRef = useRef(0)

  const showT = (i) => {
    activeRef.current = i
    setActive(i)
    setOpacity(0)
    setTimeout(() => {
      setShown(i)
      setOpacity(1)
    }, 350)
  }

  useEffect(() => {
    const id = setInterval(() => showT((activeRef.current + 1) % testis.length), 6000)
    return () => clearInterval(id)
  }, [])

  const t = testis[shown]

  return (
    <div className="testi-featured">
      <div className="testi-mark">"</div>
      <div className="testi-txt" id="tTxt2" style={{ paddingLeft: '8px', opacity }}>{t.t}</div>
      <div className="testi-author-row" style={{ marginTop: '20px' }}>
        <div className="testi-avt" id="tAvt2">{t.av}</div>
        <div>
          <div className="testi-name" id="tName2">{t.n}</div>
          <div className="testi-from" id="tFrom2">{t.f}</div>
          <div className="testi-country" id="tCountry2">{t.c}</div>
        </div>
      </div>
      <div className="t-dots" id="tDots2">
        {testis.map((_, i) => (
          <button
            key={i}
            className={'t-dot' + (i === active ? ' on' : '')}
            onClick={() => showT(i)}
          />
        ))}
      </div>
    </div>
  )
}
