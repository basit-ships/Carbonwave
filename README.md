# CarbonWave Consulting — Marketing Site

A single-page React site built with Vite. No backend required.

## Project structure

```
src/
  assets/            Logo image
  components/
    Header/          Sticky nav + mobile menu
    Hero/             Headline, CTA, stats strip
    Services/         5-card service grid
    About/             Firm story + credentials
    Testimonials/      Client quotes + results strip
    CTA/               Contact band (headline + form)
    Footer/            Footer nav + legal
    ContactForm/        Controlled form (no backend wired up — see below)
    EmissionsCurve/     Signature animated SVG divider used between sections
  hooks/
    useScrollFade.js    IntersectionObserver hook for scroll-in animations
  App.jsx              Assembles all sections
  main.jsx              Entry point
  index.css             Design tokens (colors, type, spacing) + globals
index.html               SEO meta tags, fonts, favicon
```

## Customization checklist

Search the codebase for `CUSTOMIZE` comments — every placeholder is marked.
The main ones:

- **Copy & stats**: `Hero.jsx`, `Services.jsx`, `About.jsx`, `Testimonials.jsx` —
  headline, service descriptions, firm story, credentials, testimonials, and
  result figures are all placeholder text/numbers.
- **Contact details**: `CTA.jsx` (email/phone/website) and `Footer.jsx`.
- **Images**: `Hero.jsx` and `About.jsx` currently link to free Unsplash
  photos (credited below) so the site looks complete out of the box. Swap
  the `src` values for the client's own photography before launch.
- **Logo**: `src/assets/logo.jpeg` is the uploaded logo (opaque white
  background). It's placed on a small white card in the header/footer so it
  reads cleanly on dark backgrounds. If you get a transparent-background
  version of the logo, replace the file and drop the `.logoCard` wrapper
  (marked with a `CUSTOMIZE` comment in `Header.jsx` and `Footer.jsx`).
- **Colors/type**: all in one place — `src/index.css`, under `:root`.

### Image credits (swap before commercial launch if you need attribution-free-forever certainty)
- Hero — Karsten Würth, wind turbines (Unsplash License, free to use)
- About — Gabriel, solar panels; Vitaly Gariev, office meeting (Unsplash License, free to use)

### Contact form
The contact form submits to FormSubmit, which emails enquiries to
`info@carbonwaveconsulting.com`. On the first submission, FormSubmit sends a
verification email to that inbox; the recipient must approve it before form
submissions are delivered. The service processes the submitted contact details.
For a different recipient or a self-hosted setup, update `ContactForm.jsx` or
replace its submission request with your serverless function or CRM endpoint.

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` with hot reload.

## Production build

```bash
npm run build
```

Outputs static files to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## Deploy (any static host works — no server needed)

**Vercel / Netlify (recommended, ~2 minutes):**
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel or Netlify.
3. Build command: `npm run build` — Output directory: `dist`.
4. Deploy. Done.

**Manual / any static host (S3, GitHub Pages, Cloudflare Pages, etc.):**
1. Run `npm run build`.
2. Upload the contents of `dist/` to your host.

## Accessibility & performance notes
- Keyboard focus is visible on all interactive elements.
- `prefers-reduced-motion` is respected — animations shorten to near-zero.
- Images use `loading="lazy"` except the hero image (`eager`, since it's
  above the fold).
- No heavy UI library — total JS bundle is ~160KB unminified/~52KB gzipped.
