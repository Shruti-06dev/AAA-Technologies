import { Suspense, lazy, useEffect } from 'react'
import './hooks/useSentinelView' // installs the redirect from the old /sentinel/... URLs before the first render

// The Sentinel site is now the main website. It handles every URL itself (see hooks/useSentinelView.js and
// components/SentinelViews.jsx): "/" is its landing page, and /contact, /expertise, /about/overview ... are its inner pages.
const SentinelPage = lazy(() => import('./pages/SentinelPage'))

// DEACTIVATED: the previous landing page that used to be the root route.
// Its source (pages/HomePage.jsx and its components) is kept. To bring it back, restore it as a route here.
// import HomePage from './pages/HomePage'

export default function App() {
  useEffect(() => { document.title = 'AAA Sentinel — Live Infrastructure Audit View (Redesign Demo)' }, [])
  return (
    <Suspense fallback={null}>
      <SentinelPage />
    </Suspense>
  )
}
