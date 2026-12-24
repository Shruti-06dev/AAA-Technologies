import { useEffect, useRef } from 'react'
import { CITIES } from '../../data/sim'

// Canvas globe: simulated attack arcs travel to the Mumbai hub and are "blocked". Illustrative only.
const HUB = [19.07, 72.88]
const NODES = [[28.6, 77.2], [12.97, 77.59], [1.35, 103.8], [25.2, 55.27], [51.5, -0.12], [50.1, 8.68], [40.7, -74], [37.77, -122.4], [35.68, 139.7], [-33.87, 151.2], [-26.2, 28.04], [13.75, 100.5]]
const D = Math.PI / 180
const vec = (lat, lon) => [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)]
function fib(n) {
  const pts = [], g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) { const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y); pts.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r]) }
  return pts
}

export default function Globe({ className = '', onAttack }) {
  const ref = useRef(null)
  const cb = useRef(onAttack)
  cb.current = onAttack

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = fib(1500), hub = vec(...HUB), nodes = NODES.map((n) => vec(...n))
    const omega = nodes.map((b) => Math.acos(Math.min(1, Math.max(-1, hub[0] * b[0] + hub[1] * b[1] + hub[2] * b[2]))))
    let W = 0, H = 0, raf, rot = -1.2, last = performance.now(), visible = true, next = last + 600
    const attacks = [], ripples = []
    let tilt = 0.4, targetTilt = 0.4, vel = 0, dragging = false, lastX = 0
    const INC = 0.95, ORBIT = 1.2

    // Pointer: drag to spin (with inertia), hover to tilt. Mouse/pen only for hover so touch scrolling is untouched.
    const onDown = (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture?.(e.pointerId); canvas.style.cursor = 'grabbing' }
    const onMove = (e) => {
      if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; rot += dx * 0.006; vel = dx * 0.0008 }
      else if (e.pointerType === 'mouse' && !reduce) { const r = canvas.getBoundingClientRect(); targetTilt = 0.4 + ((e.clientY - r.top) / r.height - 0.5) * 0.35 }
    }
    const onUp = () => { dragging = false; canvas.style.cursor = 'grab' }
    const onLeave = () => { targetTilt = 0.4 }
    canvas.style.cursor = 'grab'; canvas.style.touchAction = 'pan-y'
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp); canvas.addEventListener('pointerleave', onLeave)

    const resize = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
    const xf = ([x, y, z], R, cx, cy) => {
      const c = Math.cos(rot), s = Math.sin(rot), x1 = x * c + z * s, z1 = -x * s + z * c
      const ct = Math.cos(tilt), st = Math.sin(tilt), y2 = y * ct - z1 * st, z2 = y * st + z1 * ct
      return [cx + x1 * R, cy - y2 * R, z2]
    }
    const arc = (a, b, w, t, lift) => {
      const k = Math.sin(w), A = Math.sin((1 - t) * w) / k, B = Math.sin(t * w) / k, s = 1 + lift * Math.sin(Math.PI * t)
      return [(a[0] * A + b[0] * B) * s, (a[1] * A + b[1] * B) * s, (a[2] * A + b[2] * B) * s]
    }

    const draw = (now) => {
      raf = requestAnimationFrame(draw)
      if (!visible) { last = now; return }
      const dt = Math.min((now - last) / 1000, 0.1); last = now
      if (!reduce && !dragging) rot += dt * 0.1 + vel
      vel *= 0.94; tilt += (targetTilt - tilt) * 0.08
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.4
      ctx.clearRect(0, 0, W, H)
      // Orbit ring + satellite: back half is drawn behind the globe, front half over it.
      const orbit = (front) => {
        let prev = null
        for (let s = 0; s <= 72; s++) {
          const a = (s / 72) * Math.PI * 2
          const p = xf([ORBIT * Math.cos(a), ORBIT * Math.sin(a) * Math.sin(INC), ORBIT * Math.sin(a) * Math.cos(INC)], R, cx, cy)
          if (prev && (p[2] >= 0) === front && (prev[2] >= 0) === front) { ctx.strokeStyle = front ? 'rgba(170,200,255,.38)' : 'rgba(170,200,255,.12)'; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke() }
          prev = p
        }
        const sa = now / 4200, sp = xf([ORBIT * Math.cos(sa), ORBIT * Math.sin(sa) * Math.sin(INC), ORBIT * Math.sin(sa) * Math.cos(INC)], R, cx, cy)
        if ((sp[2] >= 0) === front) { ctx.fillStyle = front ? '#e6f0ff' : 'rgba(230,240,255,.4)'; ctx.shadowColor = '#8fb4ff'; ctx.shadowBlur = front ? 10 : 0; ctx.beginPath(); ctx.arc(sp[0], sp[1], front ? 2.6 : 1.8, 0, 7); ctx.fill(); ctx.shadowBlur = 0 }
      }
      orbit(false)
      if (now > next) { attacks.push({ i: Math.floor(Math.random() * nodes.length), start: now, dur: 2200 + Math.random() * 800 }); next = now + 700 + Math.random() * 1100 }

      const halo = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.4)
      halo.addColorStop(0, 'rgba(120,100,255,0.28)'); halo.addColorStop(1, 'rgba(120,100,255,0)')
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.4, 0, 7); ctx.fill()
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      body.addColorStop(0, '#2a2086'); body.addColorStop(1, '#0b0828')
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill()
      // Rim light for volume: soft atmospheric edge.
      const rim = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R)
      rim.addColorStop(0, 'rgba(120,170,255,0)'); rim.addColorStop(1, 'rgba(120,170,255,0.32)')
      ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill()
      ctx.strokeStyle = 'rgba(160,150,255,0.35)'; ctx.stroke()
      for (const d of dots) { const [x, y, z] = xf(d, R, cx, cy); if (z < 0) continue; ctx.fillStyle = `rgba(175,165,255,${0.18 + z * 0.6})`; ctx.fillRect(x, y, 1.7, 1.7) }

      nodes.forEach((n, i) => {
        let prev = null
        for (let s = 0; s <= 24; s++) {
          const p = xf(arc(n, hub, omega[i], s / 24, 0.2 + omega[i] * 0.05), R, cx, cy)
          if (prev && p[2] > 0 && prev[2] > 0) { ctx.strokeStyle = 'rgba(160,150,255,.14)'; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke() }
          prev = p
        }
      })

      for (let k = attacks.length - 1; k >= 0; k--) {
        const a = attacks[k], t = (now - a.start) / a.dur
        if (t >= 1) { attacks.splice(k, 1); ripples.push({ start: now }); cb.current && cb.current(CITIES[a.i]); continue }
        const lift = 0.2 + omega[a.i] * 0.05
        let prev = null
        for (let s = 0; s <= 14; s++) {
          const tt = Math.max(0, t - 0.28) + (Math.min(t, 1) - Math.max(0, t - 0.28)) * (s / 14)
          const p = xf(arc(nodes[a.i], hub, omega[a.i], tt, lift), R, cx, cy)
          if (prev && p[2] > -0.05) { ctx.strokeStyle = `rgba(255,95,110,${(s / 14) * 0.95})`; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke() }
          prev = p
        }
        ctx.lineWidth = 1
        const [ox, oy, oz] = xf(nodes[a.i], R, cx, cy)
        if (oz > 0) { ctx.strokeStyle = `rgba(255,95,110,${1 - t})`; ctx.beginPath(); ctx.arc(ox, oy, 4 + t * 10, 0, 7); ctx.stroke() }
        if (prev && prev[2] > 0) { ctx.fillStyle = '#ff8a95'; ctx.shadowColor = '#ff5f6e'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.6, 0, 7); ctx.fill(); ctx.shadowBlur = 0 }
      }
      nodes.forEach((n) => { const [x, y, z] = xf(n, R, cx, cy); if (z < 0) return; ctx.fillStyle = '#c9c2ff'; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill() })
      const [hx, hy, hz] = xf(hub, R, cx, cy)
      for (let k = ripples.length - 1; k >= 0; k--) {
        const t = (now - ripples[k].start) / 900
        if (t >= 1) { ripples.splice(k, 1); continue }
        if (hz > 0) { ctx.strokeStyle = `rgba(54,211,153,${1 - t})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(hx, hy, 6 + t * 26, 0, 7); ctx.stroke(); ctx.lineWidth = 1 }
      }
      if (hz > 0) { ctx.fillStyle = '#36d399'; ctx.shadowColor = '#36d399'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, 7); ctx.fill(); ctx.shadowBlur = 0 }
      orbit(true)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp); canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={className} role="img" aria-label="Simulated rotating globe: attack paths travelling to a protected hub and being blocked" />
}
