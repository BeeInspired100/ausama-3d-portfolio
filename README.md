# Ausama Salalha — 3D portfolio

React 18 + TypeScript + Tailwind CSS 3 + Framer Motion 12 + Lucide React, built with Vite.
Dark 3D creator landing page with all the content of https://ausamasalalha.framer.ai, in English, Hebrew and Arabic (RTL).

## Run locally
```
npm install
npm run dev        # http://localhost:5173  (add ?lang=he or ?lang=ar)
```

## Build
```
npm run build         # static site in dist/  (deploy to Vercel / Netlify / any static host)
npm run build:single  # one self-contained HTML file in dist-single/
```

## Where things live
- `src/i18n.tsx` — every text in all three languages, contact details, image URLs. Edit copy here.
- `src/sections/` — Hero, Marquee, About, Services, Projects, Journey (+ tech stack), Process, Testimonials (+ video), Contact (+ footer)
- `src/components/` — FadeIn, Magnet, AnimatedText, ContactButton / LiveProjectButton, FitHeading, Portrait3D, LangSwitcher

Language: the switcher in the nav, `?lang=en|he|ar`, remembered in localStorage. Hebrew/Arabic flip to RTL and use Heebo / Cairo (Kanit has no Hebrew or Arabic).

Images live in `src/assets/img/` (downloaded from the Framer site by `.github/workflows/fetch-assets.yml`).
