import { mqI } from '../../data/testimonials'

// Auto-scrolling destination belt — items doubled for a seamless loop (original buildMarquee).
export default function Marquee() {
  const items = [...mqI, ...mqI]
  return (
    <div className="mq">
      <div className="mq-track" id="mqt">
        {items.map((t, i) => (
          <span className="mq-item" key={i}>
            {t}
            <span className="mq-sep"> ◆ </span>
          </span>
        ))}
      </div>
    </div>
  )
}
