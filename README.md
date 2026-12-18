# AAA Technologies — Redesign Demo

React 19 + Tailwind CSS v4 + Framer Motion + Lucide React (Vite). **Design demonstration — not the production website.**

    npm install
    npm run dev      # http://localhost:5173
    npm run build
    npm run preview  # serve the production build

## Pages (one app, two routes)
| Route | Page | Notes |
|---|---|---|
| `/` | Main site (`src/pages/HomePage.jsx`) | Light page with a dark hero: live security-console simulation, empanelment logos, What We Do, Threat map, Process, sample report, Track record, Contact, Journey, Industries, Client voices, Awards, Leadership, Investor strip |
| `/` (was `/sentinel`) | Sentinel (`src/pages/SentinelPage.jsx`) | White theme: tilted console, layered infrastructure diagram (click a node to see what auditors check), live posture, services tabs, process, sample report, proof, awards, leadership, contact |

Both pages share `Navbar`, `Footer`, `StickyCta`, `Globe`, `Reveal`/`Tilt` (`src/components/ui.jsx`) and the data in `src/data/content.js`. The legacy URL `/sentinel/index.html` redirects to `/sentinel` in the router. If you deploy to static hosting, add an SPA rewrite so `/sentinel` serves `index.html`.

## Content
- Copy, logos, award photos and leader photos come from https://www.aaatechnologies.co.in/ (see `src/data/content.js`, `public/img/`).
- Company figures (years, organisations, industries) live in one place: `facts` in `src/data/content.js`, so the page cannot contradict itself.
- Everything "live" (globe attacks, event feed, counters, risk scores, coverage percentages, diagram values, hero chips) is a **labelled simulation** for design demonstration only.
- The contact form validates in the browser but does **not** send data anywhere (it says so on screen).

## Open items to confirm with AAA before launch
- `facts` figures: currently 635+ organisations, 12+ industries, founded 2000 (26 years, shown as "25+"). The live site gives conflicting numbers (22+ years / 120+ organisations vs 25+ years / 635+ organisations, and 2000 vs 2002 as founding year).
- Testimonials are anonymised quotes: confirm they are genuine, or label them illustrative.
- Leader name spelling (e.g. "Jyoti Torani" vs the image file name `jyoti-trani.jpg`).
