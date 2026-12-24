import { Suspense, lazy, useEffect } from 'react'
import './hooks/useRouter' // redirects legacy /sentinel/... URLs before the first render

// Main website entrypoint. Client-side routes (/, /about/*, /services/*, /products/*, /blog/*, /investors/*, /contact)
// are handled via hooks/useRouter.js and pages/CorporatePages.jsx.
const HomePage = lazy(() => import('./pages/HomePage'))

export default function App() {
  useEffect(() => { document.title = 'AAA Technologies — Cyber Security & IT Audit' }, [])
  return (
    <Suspense fallback={null}>
      <HomePage />
    </Suspense>
  )
}
