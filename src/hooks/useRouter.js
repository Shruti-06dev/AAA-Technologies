import { useSyncExternalStore } from 'react'

// Routing for the whole site. A "view" is the URL path without its leading slash, e.g. 'about/overview' for
// /about/overview; null means the landing page at /. State lives in the real URL, so direct links, refresh and
// back/forward work.
// (The site used to live under /sentinel. Those old URLs are redirected by redirectLegacy() below.)
const subs = new Set()
const emit = () => subs.forEach((f) => f())

const LEGACY = '/sentinel'

// Maps an old URL (/sentinel, /sentinel/index.html, /sentinel/<page>) to the new one, keeping the query string and hash.
// Returns null when the URL is not a legacy one, so there can be no redirect loop.
export const legacyTarget = (loc = window.location) => {
  const p = loc.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  if (p !== LEGACY && !p.startsWith(`${LEGACY}/`)) return null
  return `${p.slice(LEGACY.length) || '/'}${loc.search}${loc.hash}`
}
export const redirectLegacy = () => {
  const to = legacyTarget()
  if (to) window.history.replaceState(null, '', to)
}

if (typeof window !== 'undefined') {
  redirectLegacy() // before the first render, so the old URL never shows
  window.addEventListener('popstate', () => { redirectLegacy(); emit() })
}

export const getView = () => {
  const p = window.location.pathname.replace(/\/index\.html$/, '').replace(/^\/+|\/+$/g, '')
  return p || null
}
export const viewHref = (key, query) => `${key ? `/${key}` : '/'}${query ? `?${new URLSearchParams(query)}` : ''}`

export const openView = (key, query) => {
  const url = viewHref(key, query)
  if (url !== window.location.pathname + window.location.search) window.history.pushState({}, '', url)
  emit()
  window.scrollTo({ top: 0, behavior: 'auto' })
}
export const closeView = () => openView(null)
export const useView = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, getView)
