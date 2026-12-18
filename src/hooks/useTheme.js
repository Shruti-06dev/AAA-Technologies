import { useEffect, useSyncExternalStore } from 'react'

// Light/dark theme for /sentinel. The choice is saved in localStorage and applied as a `dark` class on <html>
// only while the Sentinel page is mounted (the dark styles live in index.css).
const KEY = 'aaa-theme'
const subs = new Set()
const read = () => { try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light' } catch { return 'light' } }
let theme = read()

export const setTheme = (t) => {
  theme = t
  try { localStorage.setItem(KEY, t) } catch { /* private mode: keep it for this session only */ }
  subs.forEach((f) => f())
}
export const useTheme = () => [useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => theme), setTheme]

// Call once in the page that owns the theme.
export function useApplyTheme() {
  const [t] = useTheme()
  useEffect(() => {
    document.documentElement.classList.toggle('dark', t === 'dark')
    return () => document.documentElement.classList.remove('dark')
  }, [t])
}

// TEMPORARY, root homepage ("/") only: keep <html> in light mode even if a `dark` class is present
// (for example left over from /sentinel). The dark theme itself is untouched and still works on /sentinel.
// To restore dark mode on the root homepage later, remove the useForceLight() call in pages/HomePage.jsx.
export function useForceLight() {
  useEffect(() => {
    const root = document.documentElement
    const strip = () => root.classList.contains('dark') && root.classList.remove('dark')
    strip()
    const mo = new MutationObserver(strip)
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])
}
