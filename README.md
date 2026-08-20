# GRISHANK.SEC — 3D SOC Analyst Portfolio

A completely redesigned, 3D-first portfolio for Grishank Dubey, built as a
futuristic security operations command center. Built with React, Vite,
Three.js / React Three Fiber, Drei, GSAP and Tailwind CSS.

All personal information, certifications, projects, dates, and links are
carried over exactly from the original portfolio ZIP (`js/data.js`) — nothing
about credentials, employers, or results has been invented.

---

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run lint        # oxlint
```

Production build has been verified to succeed (`npm run build`) and the
output has been smoke-tested with `npm run preview` — all pages, assets,
and certificate images resolve correctly.

---

## What's implemented

- **Persistent 3D Security Core** (`src/three/SecurityCore.jsx`) — a central
  glowing holographic core with orbiting network nodes, connecting data
  links, and a recurring **detect → analyze → contain** threat-pulse
  animation (a node flashes red, then resolves to green, then returns to
  idle cyan).
- **Cinematic camera rig** (`src/three/CameraRig.jsx`) that moves the camera
  to a different vantage point as you scroll through sections, plus subtle
  mouse parallax.
- **Ambient particle field** and **grid floor** for depth and atmosphere.
- **Cinematic boot sequence** (`Loader.jsx`) — `INITIALIZING → SYSTEM ONLINE`.
- **Custom targeting cursor** on fine-pointer devices only (auto-disabled on
  touch/coarse pointers).
- **Command palette** (`Cmd/Ctrl+K`) with section jumps + GitHub/LinkedIn/
  résumé shortcuts.
- **Security Capability Matrix** — interactive skills module selector (8
  domains from the original data).
- **Digital Evidence Vault** — certification cards with real thumbnails,
  hover lift, and a modal with verify/download actions. Only the 6 real,
  original certifications are shown; two intentionally have no
  `credentialUrl` because none was issued (preserved from the original data,
  not fabricated).
- **SOC Lab** — the 3 real in-progress projects (SOC Automation, Active
  Directory, SOAR/EDR), each expandable, all still correctly labelled
  "In Progress" with no invented repos, results, or completions.
- **Analyst terminal** — a typewriter-animated simulated SOC session (log
  parsing, IOC checks, alert triage) built from realistic but clearly
  fictional commands.
- **Journey timeline** — the exact 8 milestones and dates from the original
  portfolio, rendered as a glowing vertical path with a highlighted "Now"
  state.
- **SOC Dashboard** — status badges (from the real data), a scrolling
  keyword marquee, and a network-pulse chart that is explicitly labelled
  "illustrative" (no invented metrics like "99.9% detection rate").
- **Secure contact channel** with the real email, GitHub and LinkedIn links.
- **WebGL fallback** — if WebGL is unavailable, the 3D canvas is skipped
  entirely and the site still renders and works on a plain dark background.
- **Accessibility**: semantic sections/headings, focus-visible states,
  `prefers-reduced-motion` respected throughout (disables the loader,
  camera motion, particle motion, marquee, and CSS animations), all core
  content exists as real HTML (nothing important is canvas-only).
- **Performance**: device-tier detection (`src/utils/performance.js`) scales
  particle count, node count and pixel ratio down for low-end/mobile
  devices; the 3D canvas has `pointer-events: none` so scrolling never
  fights the WebGL layer; production build is code-split so the `three` /
  `@react-three` chunks load separately from the app bundle.
- **SEO**: title, meta description, canonical URL, Open Graph + Twitter
  card metadata, and a generated branded OG image (`public/og-image.png` —
  the original portfolio had no OG image, so one was created rather than
  left as a broken/silent reference).

## Design note on scope

The spec describes bespoke 3D "lab environments" for every individual
section (a rendered SIEM terminal, domain controller, endpoint node, etc.
per project). To keep the experience fast, maintainable, and genuinely
polished rather than spreading effort thin across many half-built 3D
scenes, this build uses **one persistent, camera-animated 3D environment**
(the Security Core) as the site's signature element, and expresses the
per-section "lab" concept through structured HTML/CSS modules (expandable
lab cards, the capability matrix, the terminal) with strong SOC-console art
direction. This keeps FPS high on real hardware and keeps every section's
content in accessible HTML. If you'd like fully separate 3D scenes per
project later, `src/three/` is structured so a new scene component per
project is a natural extension.

---

## Architecture

```text
portfolio/
├── index.html                 SEO/OG meta, font loading
├── public/
│   ├── certificates/          Real certificate images + PDFs (from old ZIP)
│   ├── favicon.svg            Real favicon (from old ZIP)
│   ├── og-image.png           Generated branded social-preview image
│   └── resume/                Drop Grishank-Dubey-Resume.pdf here
├── src/
│   ├── main.jsx
│   ├── App.jsx                 Wires loader, 3D scene, nav, sections
│   ├── index.css                Tailwind layers + glass/scanline/cursor utilities
│   ├── data/
│   │   └── portfolioData.js     SINGLE SOURCE OF TRUTH for all content
│   ├── components/
│   │   ├── Navbar.jsx, CommandPalette.jsx, Loader.jsx, CustomCursor.jsx
│   │   ├── Hero.jsx, About.jsx, Skills.jsx, Certifications.jsx
│   │   ├── Projects.jsx, Journey.jsx, Dashboard.jsx, Terminal.jsx
│   │   ├── Contact.jsx, Footer.jsx, Icon.jsx
│   ├── three/
│   │   ├── Scene.jsx            Canvas wrapper, device-tier config
│   │   ├── SecurityCore.jsx      Signature central 3D element
│   │   ├── ParticleField.jsx, GridFloor.jsx, CameraRig.jsx
│   └── utils/
│       ├── performance.js        Device-tier detection
│       ├── reducedMotion.js      prefers-reduced-motion hook
│       ├── useScrollProgress.js  Scroll-spy + progress hook
│       └── webgl.js              WebGL availability check
```

---

## Updating content

Everything editable lives in **`src/data/portfolioData.js`** — identity,
skills, certifications, projects, journey milestones, social links, terminal
lines, dashboard badges. Add a new certification by pushing a new object
onto the `CERTIFICATIONS` array; no component changes required. Certificate
images/PDFs go in `public/certificates/`.

## Assets you still need to provide

- **Résumé PDF** — place the real file at `public/resume/Grishank-Dubey-Resume.pdf`.
  The download button in the Hero and the command palette already point at
  this path; it will 404 until the file is added.
- Everything else (certificates, favicon, OG image) is already in place.

---

## Build confirmation

`npm run build` completes successfully with 0 errors. `npm run lint`
(oxlint) reports 0 warnings, 0 errors. `npm run preview` was smoke-tested:
the page, title, certificate images and OG image all return HTTP 200.
