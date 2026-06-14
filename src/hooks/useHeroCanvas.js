import { useEffect } from 'react'

// Home hero — rotating Fibonacci-point sphere of golden particles (original animH()).
export default function useHeroCanvas(canvasRef) {
  useEffect(() => {
    const hc = canvasRef.current
    if (!hc) return

    let hT = 0
    const pts = []
    for (let i = 0; i < 180; i++) {
      const th = Math.acos(1 - 2 * (i + 0.5) / 180)
      const ph = Math.PI * (1 + Math.sqrt(5)) * i
      pts.push({ th, ph, sz: Math.random() < 0.1 ? 1.8 : 0.9 })
    }

    let raf
    function animH() {
      hc.width = hc.offsetWidth || window.innerWidth || 680
      hc.height = 600
      const hx = hc.getContext('2d')
      hx.clearRect(0, 0, hc.width, hc.height)
      const cx = hc.width / 2, cy = 280, R = Math.min(hc.width, 560) * 0.28
      const cY = Math.cos(hT * 0.1), sY = Math.sin(hT * 0.1), cX = Math.cos(hT * 0.05), sX = Math.sin(hT * 0.05)
      pts.forEach(p => {
        const ph = p.ph + hT * 0.004
        let x = R * Math.sin(p.th) * Math.cos(ph), y = R * Math.sin(p.th) * Math.sin(ph), z = R * Math.cos(p.th)
        const x2 = x * cY + z * sY, z2 = -x * sY + z * cY, y2 = y * cX - z2 * sX, z3 = y * sX + z2 * cX
        const sc = R / (R - z3 * 0.6), sx = cx + x2 * sc, sy = cy + y2 * sc
        const d = (z3 + R) / (2 * R), a = d * 0.5 + 0.05
        hx.beginPath()
        hx.arc(sx, sy, Math.max(p.sz * sc * 0.45, 0.25), 0, Math.PI * 2)
        hx.fillStyle = `rgba(184,135,42,${a * 0.4})`
        hx.fill()
      })
      hx.strokeStyle = 'rgba(184,135,42,0.035)'
      hx.lineWidth = 1
      for (let i = 1; i < 7; i++) { hx.beginPath(); hx.moveTo(0, i * hc.height / 7); hx.lineTo(hc.width, i * hc.height / 7); hx.stroke() }
      for (let i = 1; i < 11; i++) { hx.beginPath(); hx.moveTo(i * hc.width / 11, 0); hx.lineTo(i * hc.width / 11, hc.height); hx.stroke() }
      hT += 0.008
      raf = requestAnimationFrame(animH)
    }
    animH()

    return () => cancelAnimationFrame(raf)
  }, [canvasRef])
}
