# TestTube — Official Marketing Website (`testtube.co.in`)

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Live-testtube.co.in-C63031?style=flat)

The official landing page and product showcase for **TestTube** — a zero-friction, bilingual (**English & हिंदी**) mock test platform built for Indian government recruitment exam aspirants preparing for 10th- and 12th-level examinations including **SSC GD Constable**, **SSC MTS**, **DSSSB Peon/MTS**, and upcoming central & state exams.

Built and operated by **Baba Enterprise**.

---

## Features

- **Instant Bilingual Toggle (`EN` / `हिंदी`):** Seamless switching between English and Hindi across the landing page, exam filters, pricing table, and legal pages with Devanagari-optimized typography.
- **Dark & Light Themes:** Custom crimson brand system (`#C63031` / `#E5393A`, `#FAF7F7` light canvas, `#0A0A0C` dark canvas) with layered semi-circular ambient glow and high-contrast card surfaces.
- **Zero-Bloat CSS Animations:** Pure CSS first-load brand intro (`IntroSplash`), staggered hero reveal, magnetic CTAs, and pointer-reactive spotlight bento cards—no heavy animation libraries, with full `prefers-reduced-motion` support.
- **Interactive Product Walkthrough:**
  - Scroll-synced mobile UI preview (`ScrollPhoneShowcase`) demonstrating exam lock-in, focused mock tests, and score diagnostics.
  - Filterable exam catalog (`All`, `Live now`, `Expanding next`) with dynamic exam list & visit counter support.
  - Interactive Free vs. Pro pricing showcase (Quick Try ₹5, Monthly ₹51, Yearly ₹599, and ₹5 Extra Mock top-ups).
- **Mobile-First & PWA Onboarding:** Responsive down to 360px Android screens with a guided `<1 MB` app installation modal (`InstallAppModal`).
- **Compliance-Ready Legal Pages:** Dedicated bilingual **Privacy Policy** (`/privacy`) and **Terms & Conditions** (`/terms`) routes under **Baba Enterprise**.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS Custom Properties (`globals.css`) |
| Hosting | Vercel (`testtube.co.in` → main app on `app.testtube.co.in`) |

---

## Project Structure

```text
testtube-site/
├── app/
│   ├── layout.tsx              # Root layout, fonts & metadata
│   ├── page.tsx                # Homepage entry
│   ├── globals.css             # Theme variables, radial glows & CSS animations
│   ├── privacy/
│   │   └── page.tsx            # Privacy Policy (/privacy)
│   └── terms/
│       └── page.tsx            # Terms & Conditions (/terms)
├── components/
│   ├── Site.tsx                # Main landing page sections
│   ├── Shell.tsx               # Floating navbar, mobile menu, theme/lang toggles & footer
│   ├── IntroSplash.tsx         # First-load typing & golden glow intro
│   ├── ScrollPhoneShowcase.tsx # Interactive phone preview section
│   ├── SpotlightBento.tsx      # Feature bento grid with spotlight borders
│   ├── AnimatedPricing.tsx     # Interactive plans & Free vs. Pro table
│   ├── InstallAppModal.tsx     # <1 MB PWA install guide modal
│   ├── Legal.tsx               # Shared layout for Privacy & Terms pages
│   ├── BilingualText.tsx       # EN / हिंदी text renderer
│   └── MagneticButton.tsx      # Interactive CTA button component
├── lib/
│   ├── content.ts              # Bilingual marketing copy, exam lists & app URLs
│   └── legal.ts                # Bilingual Privacy Policy & Terms content
├── public/
│   └── logo.png                # Brand mark
├── package.json
├── tailwind.config.ts
├── postcss.config.js
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js `18.x` or later
- npm (or pnpm / yarn)

### Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/testtube-site.git
cd testtube-site

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Deployment

This project is configured for zero-config deployment on **Vercel**:

1. Push the repository to GitHub.
2. Import the repository into Vercel and deploy with default Next.js build settings.
3. Attach `testtube.co.in` (and `www.testtube.co.in`) under **Project Settings → Domains**.
4. Ensure `LOGIN_URL` in `lib/content.ts` points to your production app URL (e.g., `https://app.testtube.co.in`).

---

## Disclaimer & License

TestTube is an independent educational mock-test platform operated by **Baba Enterprise**. It is not affiliated with, endorsed by, or officially connected to SSC, DSSSB, RRB, or any central or state government recruitment body.

© 2026 **TestTube** · A product of **Baba Enterprise**. All rights reserved.