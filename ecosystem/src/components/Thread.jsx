// A continuous digital "thread": a faint base path, a flowing dashed stroke and glowing
// particles that travel along the same path (SMIL animateMotion, no JS per frame).

// Quadratic curve between two points with a perpendicular bend (fraction of length)
export function curve([x1, y1], [x2, y2], bend = 0.14) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const dx = x2 - x1, dy = y2 - y1
  const cx = mx - dy * bend, cy = my + dx * bend
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export default function Thread({ id, d, color = '#00D5FF', active = false, dim = false, particles = 2, dur = 5, reverse = false, animate = true, width = 1.4 }) {
  const op = dim ? 0.14 : 1
  return (
    <g style={{ opacity: op, transition: 'opacity .35s' }}>
      <path id={id} d={d} fill="none" stroke={color} strokeOpacity={active ? 0.45 : 0.22} strokeWidth={active ? width + 0.8 : width} strokeLinecap="round" style={{ transition: 'stroke-opacity .3s, stroke-width .3s' }} />
      <path d={d} fill="none" stroke={color} strokeOpacity={active ? 0.95 : 0.5} strokeWidth={active ? width : width * 0.7} strokeLinecap="round" className={animate ? (reverse ? 'thread-flow-rev' : 'thread-flow') : ''} />
      {animate && Array.from({ length: active ? particles + 2 : particles }).map((_, i, arr) => (
        <circle key={i} r={active ? 3.6 : 2.6} fill={color} style={{ filter: `drop-shadow(0 0 5px ${color})` }}>
          <animateMotion dur={`${active ? dur * 0.7 : dur}s`} begin={`${-(i * (active ? dur * 0.7 : dur)) / arr.length}s`} repeatCount="indefinite" keyPoints={reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear">
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  )
}
