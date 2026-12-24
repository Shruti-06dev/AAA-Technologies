// Contact enquiries use the same endpoint as the main site's Contact page (see aaawebsite/src/pages/Contact.tsx).
export const ENQUIRY_URL = 'https://skyiot.skylabsapp.com/api/aaa_mail'

// Field limits, also used as maxLength on the inputs.
export const LIMITS = { fullName: 60, email: 254, phone: 10, organization: 100, requirements: 1000 }
export const MIN_REQUIREMENTS = 10

// Name: letters from any alphabet (accents and combining marks included), then letters, spaces, apostrophes, hyphens or dots.
// Must start with a letter, so digits and symbols such as @ or # are rejected.
const nameRe = /^\p{L}[\p{L}\p{M}'’.\- ]*$/u
// Organisation: starts with a letter or digit; allows the punctuation found in company names (& . , ' - ( ) /).
const orgRe = /^[\p{L}\p{N}][\p{L}\p{N}\p{M} &.,'’()\/\-]*$/u
// Email: valid local part (no leading/trailing/double dots), valid dotted domain with 2+ letter TLD.
const emailRe = /^[A-Za-z0-9_%+\-]+(?:\.[A-Za-z0-9_%+\-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9\-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/
// Phone: 10-digit mobile number starting with 6, 7, 8 or 9.
const phoneRe = /^[6-9]\d{9}$/

// Keeps digits only. A pasted number such as "+91 98765 43210" or "098765 43210" loses its country or trunk prefix.
export function normalizePhone(v) {
  let d = String(v).replace(/\D/g, '')
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2)
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1)
  return d.slice(0, 10)
}

export function validateEnquiry(f) {
  const e = {}
  const name = f.fullName.trim().replace(/\s+/g, ' ')
  const nameLetters = (name.match(/\p{L}/gu) || []).length
  if (!name) e.fullName = 'Please enter your full name.'
  else if (!nameRe.test(name)) e.fullName = 'Use letters only. Numbers and symbols are not allowed in a name.'
  else if (name.length < 2 || name.length > LIMITS.fullName || nameLetters < 2) e.fullName = `Enter a valid name (2 to ${LIMITS.fullName} characters).`

  const email = f.email.trim()
  if (!email) e.email = 'Please enter your work email address.'
  else if (email.length > LIMITS.email || email.includes('..') || !emailRe.test(email)) e.email = 'Enter a valid email address, like name@company.com.'

  const phone = f.phone.replace(/[\s-]/g, '')
  if (!phone) e.phone = 'Please enter your 10-digit mobile number.'
  else if (!/^\d+$/.test(phone)) e.phone = 'Phone number can contain digits only.'
  else if (phone.length !== 10) e.phone = 'Enter all 10 digits of your mobile number.'
  else if (!phoneRe.test(phone) || /^(\d)\1{9}$/.test(phone)) e.phone = 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.'

  const org = f.organization.trim().replace(/\s+/g, ' ')
  const orgChars = (org.match(/[\p{L}\p{N}]/gu) || []).length
  if (!org) e.organization = 'Please enter your organisation name.'
  else if (org.length < 2 || org.length > LIMITS.organization || orgChars < 2) e.organization = `Organisation name must be 2 to ${LIMITS.organization} characters.`
  else if (!orgRe.test(org)) e.organization = 'Organisation name has characters that are not allowed.'

  if (!f.service) e.service = 'Please choose a service.'

  const req = f.requirements.trim()
  if (!req) e.requirements = 'Please tell us how we can help.'
  else if (req.length < MIN_REQUIREMENTS) e.requirements = `Please enter at least ${MIN_REQUIREMENTS} characters.`
  else if (req.length > LIMITS.requirements) e.requirements = `Please keep this under ${LIMITS.requirements} characters.`
  else if (!/\p{L}{3}/u.test(req)) e.requirements = 'Please describe your requirement in words.'
  return e
}

// Resolves to { ok, message }. Never throws, so callers can show the result as-is.
export async function sendEnquiry(f) {
  try {
    const res = await fetch(ENQUIRY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        fullName: f.fullName.trim(), email: f.email.trim(), phone: f.phone.trim(),
        organization: f.organization.trim(), service: f.service, requirements: f.requirements.trim(),
      }),
    })
    const body = await res.json().catch(() => ({}))
    if (res.ok && body.success !== false) return { ok: true, message: body.message || 'Thank you. Our team will contact you shortly.' }
    return { ok: false, message: body.message || 'Failed to submit. Please try again.' }
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' }
  }
}
