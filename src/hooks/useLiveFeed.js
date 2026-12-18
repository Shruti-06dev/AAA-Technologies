import { useCallback, useRef, useState } from 'react'
import { makeEvent } from '../data/sim'

// Live (simulated) feed driven by globe attack arrivals. Not real telemetry.
const SEED = [
  { id: -4, cat: 't2', sev: 'critical', time: '10:42:07', origin: 'Singapore', msg: 'SQL injection pattern in /login request', action: 'Blocked' },
  { id: -3, cat: 't4', sev: 'high', time: '10:41:52', origin: 'Frankfurt', msg: 'Repeated failed admin logins (brute force)', action: 'Flagged' },
  { id: -2, cat: 't5', sev: 'medium', time: '10:41:30', origin: 'Delhi', msg: 'Storage bucket exposed to public access', action: 'Flagged' },
  { id: -1, cat: 't7', sev: 'low', time: '10:41:11', origin: 'London', msg: 'Control evidence missing for access review', action: 'Queued for audit' },
]
const SEED_COUNTS = { t1: 14, t2: 11, t3: 6, t4: 9, t5: 12, t6: 8, t7: 10, t8: 5 }
const SEED_SERIES = [3, 4, 3, 5, 4, 6, 5, 4, 7, 5, 4, 6, 8, 5, 4, 5, 7, 6, 4, 5, 9, 6, 5, 4, 6, 5, 7, 5, 4, 5]
const blocked = (a) => a === 'Blocked' || a === 'Escalated'

export function useLiveFeed(max = 5) {
  const [state, setState] = useState({ events: SEED.slice().reverse().slice(0, max), counts: SEED_COUNTS, total: 75, blocked: 38, flagged: 21, series: SEED_SERIES })
  const reduce = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const onAttack = useCallback((origin) => {
    if (reduce.current) return
    const e = makeEvent(origin)
    setState((s) => ({
      events: [e, ...s.events].slice(0, max),
      counts: { ...s.counts, [e.cat]: s.counts[e.cat] + 1 },
      total: s.total + 1,
      blocked: s.blocked + (blocked(e.action) ? 1 : 0),
      flagged: s.flagged + (e.action === 'Flagged' ? 1 : 0),
      series: [...s.series.slice(1), 3 + Math.floor(Math.random() * 7)],
    }))
  }, [max])

  return { ...state, onAttack }
}
