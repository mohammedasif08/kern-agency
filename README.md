# Kern — Design Agency Homepage

A one-page design agency homepage built for the Next.js Developer Internship task. Studio name: **Kern** (a real typography term — the space between letters), which shaped the visual identity: a serif display face, a cobalt accent, and an animated bracket `[ ]` motif in the hero that visually "kerns" open on load.

## Live demo & repo

- GitHub: _add your repo link here after pushing_
- Live (Vercel): _add your deployment link here after deploying_

## Tech stack

- **Next.js 14** (App Router)
- **React 18**, functional components only
- **Tailwind CSS** for styling, with a custom design-token theme (`tailwind.config.js`)
- **Framer Motion** for scroll/entry animations
- **next/font/google** for optimized, self-hosted Fraunces + Inter fonts
- No backend — the contact form validates client-side and simulates a successful submission (see Assumptions below)

## Folder structure

```
app/
  layout.js       # root layout, fonts, SEO metadata
  page.js         # composes all four sections
  globals.css     # Tailwind base + design tokens
components/
  Navbar.jsx      # sticky nav with mobile menu
  Hero.jsx        # agency name, tagline, CTA, animated bracket signature
  Services.jsx    # 4 service cards
  Portfolio.jsx   # 6-project grid with hover effects
  Contact.jsx     # form with validation + success state
  Footer.jsx
```

Each section is its own component, and `page.js` only composes them — no logic lives in the page file.

## Setup instructions

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).
3. Production build:
   ```bash
   npm run build
   npm start
   ```

### Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new) — no config needed, it auto-detects Next.js.
3. Deploy. Done.

## Assumptions & additional notes

- **Contact form has no backend.** Per the brief this was optional; the form does full client-side validation (required fields, email format) and shows a success message on valid submit, but doesn't send anywhere. Wiring it to an API route + email service (e.g. Resend) would be the next step.
- **Portfolio thumbnails are CSS gradients**, not photos — kept the design self-contained without depending on external stock image URLs that could break. Swapping in real project images just means dropping files into `public/` and using `next/image` in `Portfolio.jsx`.
- **Responsive**: tested down to mobile widths (nav collapses to a menu, grids stack to a single column, hero type scales with `vw` units).
- **Accessibility**: visible focus states on all interactive elements, labeled form fields with `aria-invalid`/`aria-describedby` on errors, `prefers-reduced-motion` respected.
- **SEO**: metadata (title, description, keywords, Open Graph, Twitter card) set in `app/layout.js`.
