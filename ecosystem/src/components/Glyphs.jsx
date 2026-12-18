// Isometric infrastructure glyphs drawn in SVG. Each glyph is centred on (0,0) and
// fits roughly a 120 x 110 box. No gradients/ids are used so glyphs are safe to reuse
// across several <svg> elements on the same page.

const TOP = '#1d2c44'
const LEFT = '#0e1828'
const RIGHT = '#15233a'
const LED_ON = '#35E0A1'

// Point on the right-hand face of an isometric box (u across 0..1, v down 0..1)
const rp = (a, b, h, u, v) => [a * u, -h + b - b * u + v * h]
// Point on the left-hand face
const lp = (a, b, h, u, v) => [-a * u, -h + b - b * u + v * h]
const poly = (pts) => pts.map((p) => p.join(',')).join(' ')

function IsoBox({ a = 22, b = 13, h = 60, c = '#00D5FF', leds = 0, ledSide = 'right', blink = true, seed = 0 }) {
  const top = [[0, -h - b], [a, -h], [0, -h + b], [-a, -h]]
  const left = [[-a, -h], [0, -h + b], [0, b], [-a, 0]]
  const right = [[0, -h + b], [a, -h], [a, 0], [0, b]]
  const rows = []
  for (let i = 0; i < leds; i++) {
    const v0 = 0.1 + (i / leds) * 0.82
    const v1 = v0 + 0.6 / leds
    const fn = ledSide === 'right' ? rp : lp
    const quad = [fn(a, b, h, 0.12, v0), fn(a, b, h, 0.88, v0), fn(a, b, h, 0.88, v1), fn(a, b, h, 0.12, v1)]
    rows.push(
      <g key={i}>
        <polygon points={poly(quad)} fill="#0a121f" stroke={c} strokeOpacity=".35" strokeWidth=".6" />
        <circle cx={fn(a, b, h, 0.2, v0 + 0.3 / leds)[0]} cy={fn(a, b, h, 0.2, v0 + 0.3 / leds)[1]} r="1.3" fill={LED_ON} className={blink ? 'blink' : ''} style={{ animationDelay: `${((i + seed) % 5) * 0.4}s` }} />
        <circle cx={fn(a, b, h, 0.3, v0 + 0.3 / leds)[0]} cy={fn(a, b, h, 0.3, v0 + 0.3 / leds)[1]} r="1.3" fill={c} opacity=".8" />
      </g>
    )
  }
  return (
    <g strokeLinejoin="round">
      <polygon points={poly(left)} fill={LEFT} stroke={c} strokeOpacity=".5" strokeWidth=".8" />
      <polygon points={poly(right)} fill={RIGHT} stroke={c} strokeOpacity=".5" strokeWidth=".8" />
      <polygon points={poly(top)} fill={TOP} stroke={c} strokeOpacity=".7" strokeWidth=".8" />
      {rows}
    </g>
  )
}

function Rack({ c }) {
  return (
    <g>
      <g transform="translate(-26,10)"><IsoBox a={20} b={12} h={56} c={c} leds={5} ledSide="right" seed={0} /></g>
      <g transform="translate(18,18)"><IsoBox a={20} b={12} h={64} c={c} leds={6} ledSide="right" seed={2} /></g>
      <g transform="translate(-4,-6)"><IsoBox a={20} b={12} h={40} c={c} leds={3} ledSide="right" seed={4} /></g>
    </g>
  )
}

function Cloud({ c }) {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="0" cy="34" rx="40" ry="9" fill="none" stroke={c} strokeOpacity=".25" strokeDasharray="2 4" />
      <path d="M-34 14 a14 14 0 0 1 4-27 a20 20 0 0 1 38-6 a16 16 0 0 1 28 14 a12 12 0 0 1 -4 19 z" fill={TOP} stroke={c} strokeOpacity=".8" strokeWidth="1.1" />
      <path d="M-22 4 h46 M-14 -4 h30" stroke={c} strokeOpacity=".3" strokeWidth="1" />
      {[-18, 0, 18].map((x, i) => (
        <g key={x}>
          <rect x={x - 6} y="10" width="12" height="9" rx="1.5" fill={LEFT} stroke={c} strokeOpacity=".6" strokeWidth=".7" />
          <circle cx={x - 3} cy="14.5" r="1.1" fill={LED_ON} className="blink" style={{ animationDelay: `${i * 0.5}s` }} />
        </g>
      ))}
      <path d="M-8 34 v-6 M0 34 v-6 M8 34 v-6" stroke={c} strokeOpacity=".5" />
    </g>
  )
}

function Database({ c }) {
  const disk = (y, k) => (
    <g key={k}>
      <path d={`M-30 ${y} v14 a30 10 0 0 0 60 0 v-14`} fill={RIGHT} stroke={c} strokeOpacity=".6" strokeWidth=".9" />
      <ellipse cx="0" cy={y} rx="30" ry="10" fill={TOP} stroke={c} strokeOpacity=".8" strokeWidth=".9" />
      <path d={`M-22 ${y + 15} a24 8 0 0 0 44 0`} fill="none" stroke={c} strokeOpacity=".35" />
      <circle cx="22" cy={y + 9} r="1.4" fill={LED_ON} className="blink" style={{ animationDelay: `${k * 0.5}s` }} />
    </g>
  )
  return <g>{disk(18, 0)}{disk(0, 1)}{disk(-18, 2)}</g>
}

function App({ c }) {
  return (
    <g strokeLinejoin="round">
      <polygon points="-44,-18 36,-38 48,14 -32,34" fill="#0a121f" opacity=".6" transform="translate(8,10)" />
      <polygon points="-44,-18 36,-38 48,14 -32,34" fill={TOP} stroke={c} strokeOpacity=".85" strokeWidth="1" />
      <polygon points="-44,-18 36,-38 36,-30 -44,-10" fill={RIGHT} stroke={c} strokeOpacity=".5" strokeWidth=".7" />
      {[[-39, -18], [-33, -19.5], [-27, -21]].map(([x, y], i) => <circle key={i} cx={x} cy={y + 3} r="1.5" fill={i === 0 ? '#FF5C7A' : i === 1 ? '#FFB547' : LED_ON} />)}
      <polygon points="-38,-6 -6,-14 -2,6 -34,14" fill={LEFT} stroke={c} strokeOpacity=".5" strokeWidth=".6" />
      <polygon points="2,-15 30,-22 33,-8 5,0" fill={RIGHT} stroke={c} strokeOpacity=".5" strokeWidth=".6" />
      <polygon points="-34,18 -4,10 -2,20 -32,28" fill={RIGHT} stroke={c} strokeOpacity=".4" strokeWidth=".6" />
      <polygon points="8,4 36,-3 38,8 10,15" fill={LEFT} stroke={c} strokeOpacity=".4" strokeWidth=".6" />
      <path d="M-34 -2 l8 -2 M-33 2 l12 -3" stroke={c} strokeOpacity=".6" strokeWidth="1" />
    </g>
  )
}

function Device({ c }) {
  return (
    <g strokeLinejoin="round">
      <polygon points="-40,18 0,30 44,18 4,6" fill={RIGHT} stroke={c} strokeOpacity=".6" strokeWidth=".9" />
      <polygon points="-40,18 -40,22 0,34 0,30" fill={LEFT} stroke={c} strokeOpacity=".5" strokeWidth=".7" />
      <polygon points="0,30 0,34 44,22 44,18" fill={RIGHT} stroke={c} strokeOpacity=".5" strokeWidth=".7" />
      <polygon points="-34,10 -34,-34 8,-44 8,0" fill={TOP} stroke={c} strokeOpacity=".85" strokeWidth="1" />
      <polygon points="-30,6 -30,-30 4,-38 4,-4" fill="#08111e" stroke={c} strokeOpacity=".4" strokeWidth=".6" />
      <path d="M-26 -24 l22 -5 M-26 -16 l16 -4 M-26 -8 l20 -5" stroke={c} strokeOpacity=".7" strokeWidth="1" />
      <g transform="translate(38,0)">
        <rect x="0" y="-8" width="16" height="30" rx="3" transform="skewY(-14)" fill={TOP} stroke={c} strokeOpacity=".8" strokeWidth=".9" />
        <circle cx="8" cy="12" r="1.2" fill={LED_ON} className="blink" />
      </g>
    </g>
  )
}

function Key({ c }) {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="0" cy="26" rx="44" ry="12" fill={LEFT} stroke={c} strokeOpacity=".5" strokeWidth=".8" />
      <ellipse cx="0" cy="22" rx="44" ry="12" fill={TOP} stroke={c} strokeOpacity=".8" strokeWidth=".9" />
      <circle cx="-8" cy="-14" r="14" fill="none" stroke={c} strokeWidth="2" strokeOpacity=".9" />
      <circle cx="-8" cy="-14" r="5" fill={c} fillOpacity=".25" stroke={c} strokeOpacity=".9" />
      <path d="M2 -6 L30 14 M22 8 l5 -4 M27 12 l5 -4" stroke={c} strokeWidth="2" strokeLinecap="round" strokeOpacity=".9" />
      <circle cx="-8" cy="-44" r="7" fill="none" stroke={c} strokeOpacity=".5" />
      <path d="M-20 -30 a12 12 0 0 1 24 0" fill="none" stroke={c} strokeOpacity=".5" />
    </g>
  )
}

function Network({ c }) {
  return (
    <g>
      <g transform="translate(0,22)"><IsoBox a={42} b={20} h={16} c={c} leds={0} /></g>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = rp(42, 20, 16, 0.14 + i * 0.16, 0.5)
        return <rect key={i} x={p[0] - 3} y={p[1] + 22 - 3} width="6" height="6" rx="1" fill="#08111e" stroke={LED_ON} strokeOpacity=".8" strokeWidth=".7" transform={`rotate(-24 ${p[0]} ${p[1] + 22})`} />
      })}
      <path d="M0 4 v-18" stroke={c} strokeOpacity=".8" strokeWidth="1.4" />
      <circle cx="0" cy="-18" r="3" fill={c} />
      {[8, 15, 22].map((r, i) => <path key={r} d={`M${-r} ${-18 - r * 0.2} a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke={c} strokeOpacity={0.7 - i * 0.2} strokeWidth="1" />)}
    </g>
  )
}

function Shield({ c }) {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="0" cy="34" rx="50" ry="14" fill="none" stroke={c} strokeOpacity=".3" strokeDasharray="2 4" />
      <ellipse cx="0" cy="34" rx="36" ry="10" fill={LEFT} stroke={c} strokeOpacity=".7" />
      <path d="M0 -46 L34 -34 V-6 C34 14 18 26 0 34 C-18 26 -34 14 -34 -6 V-34 Z" fill={TOP} stroke={c} strokeWidth="1.4" strokeOpacity=".95" />
      <path d="M0 -36 L25 -27 V-6 C25 8 13 17 0 24 C-13 17 -25 8 -25 -6 V-27 Z" fill="none" stroke={c} strokeOpacity=".4" />
      <path d="M-11 -6 l8 8 l15 -17" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

const MAP = { rack: Rack, cloud: Cloud, db: Database, app: App, device: Device, key: Key, network: Network, shield: Shield }

export default function Glyph({ type, active = false, color = '#00D5FF' }) {
  const G = MAP[type] || Shield
  return (
    <g style={{ filter: active ? `drop-shadow(0 0 14px ${color}88)` : 'none', transition: 'filter .3s' }}>
      <G c={color} />
    </g>
  )
}
