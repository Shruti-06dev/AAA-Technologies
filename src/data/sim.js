// Simulated event generator for the demo consoles. Not real telemetry.
export const CITIES = ['Delhi', 'Bengaluru', 'Singapore', 'Dubai', 'London', 'Frankfurt', 'New York', 'San Francisco', 'Tokyo', 'Sydney', 'Johannesburg', 'Bangkok']
const pick = (a) => a[Math.floor(Math.random() * a.length)]
export const templates = {
  t1: ['Port scan detected on perimeter segment', 'Unpatched service banner probed on DMZ host', 'Anomalous traffic burst on edge router'],
  t2: ['SQL injection pattern in /login request', 'Cross-site scripting payload in query string', 'Broken authentication attempt on API gateway'],
  t3: ['Unusual bulk export from database tier', 'Sensitive file transfer to unknown endpoint', 'Unencrypted data path flagged'],
  t4: ['Repeated failed admin logins (brute force)', 'Shared account used from two locations', 'Privileged session outside approved window'],
  t5: ['Storage bucket exposed to public access', 'Default credentials found on device', 'Firewall rule drift from hardened baseline'],
  t6: ['Dormant privileged account sign-in', 'Excess entitlement detected for role', 'Access review overdue for finance group'],
  t7: ['Control evidence missing for access review', 'Retention policy gap against requirement', 'Consent record gap flagged for review'],
  t8: ['Backup job failure on data center node', 'Change made without approved ticket', 'Incident runbook not updated this quarter'],
}
const sevs = ['critical', 'high', 'medium', 'low'], weights = [0.1, 0.25, 0.4, 0.25]
const actions = { critical: ['Blocked', 'Escalated'], high: ['Blocked', 'Flagged'], medium: ['Flagged', 'Logged'], low: ['Logged', 'Queued for audit'] }
const pickSev = () => { let r = Math.random(), i = 0; while (i < 3 && r > weights[i]) { r -= weights[i]; i++ } return sevs[i] }
let seq = 0
export const makeEvent = (origin) => {
  const cat = pick(Object.keys(templates)), sev = pickSev()
  return { id: ++seq, cat, sev, origin: origin || pick(CITIES), msg: pick(templates[cat]), action: pick(actions[sev]), time: new Date().toLocaleTimeString('en-GB') }
}
