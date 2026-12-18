import { useRef, useState } from 'react'
import { validateEnquiry, sendEnquiry, normalizePhone, LIMITS } from '../lib/enquiry'

// Shared behaviour for both enquiry forms (the landing section and /contact).
// Rules and payload live in lib/enquiry.js (same endpoint and fields as the main site's Contact page).
//  - A field is checked when you leave it (only if you typed something) and re-checked as you type once it shows an error,
//    so the message disappears as soon as the value is valid.
//  - Submitting checks every field, focuses the first invalid one and sends nothing until all are valid.
//  - The phone field only accepts digits (max 10); pasted +91 / 0 prefixes are dropped.
//  - A second submit while one is in flight is ignored. The success message only shows after the API accepts the request.
export function useEnquiryForm(initial, { prefix, toPayload = (f) => f, serviceOptions } = {}) {
  const [f, setF] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const [trap, setTrap] = useState('')
  const inFlight = useRef(false)

  const check = (values) => {
    const e = validateEnquiry(toPayload(values))
    // The service must be one of the options on offer (guards against a tampered value).
    if (serviceOptions && values.service && !serviceOptions.includes(values.service)) e.service = 'Choose a service from the list.'
    return e
  }
  const setErr = (k, msg) => setErrors((p) => { const n = { ...p }; if (msg) n[k] = msg; else delete n[k]; return n })

  const onChange = (k) => (e) => {
    const v = k === 'phone' ? normalizePhone(e.target.value) : e.target.value
    const next = { ...f, [k]: v }
    setF(next); setStatus(null)
    if (errors[k]) setErr(k, check(next)[k])
  }
  const onBlur = (k) => () => { if (String(f[k]).trim()) setErr(k, check(f)[k]) }

  // Props to spread on the control for field k. Error element id: `${id}-err`.
  const field = (k) => ({
    id: `${prefix}-${k}`, name: k, maxLength: LIMITS[k], value: f[k], onChange: onChange(k), onBlur: onBlur(k),
    'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${prefix}-${k}-err` : undefined,
  })
  const errorId = (k) => `${prefix}-${k}-err`

  const submit = async (e) => {
    e.preventDefault()
    if (trap || inFlight.current) return
    const errs = check(f)
    setErrors(errs); setStatus(null)
    const first = Object.keys(errs)[0]
    if (first) { document.getElementById(`${prefix}-${first}`)?.focus(); return }
    inFlight.current = true; setBusy(true)
    const res = await sendEnquiry(toPayload(f))
    inFlight.current = false; setBusy(false); setStatus(res)
    if (res.ok) { setF(initial); setErrors({}) }
  }
  return { f, errors, status, busy, trap, setTrap, field, errorId, submit }
}
