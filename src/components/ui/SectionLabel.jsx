// Gold line + uppercase eyebrow label. `center` adds the trailing line + centering.
export default function SectionLabel({ children, center = false }) {
  return (
    <div className={'sec-lbl' + (center ? ' sec-lbl-c' : '')}>
      <div className="sec-lbl-line"></div>
      <span className="sec-lbl-txt">{children}</span>
      {center && <div className="sec-lbl-line"></div>}
    </div>
  )
}
