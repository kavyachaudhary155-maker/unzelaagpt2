# Unzela’s Makeup Artistry

React + Vite website preserving the supplied lavender / pearl / ice-blue visual direction and 3D hero treatment, with responsive layout refinements.

## Included sections
Hero, About, Why Choose Us, Services, Appointment Process, Portfolio Gallery, Compliments / Experience, Reviews, FAQs, Beauty Journal, Location / Map, Appointment Enquiry and final call-to-action.

## Supplied photographs
All ten photographs supplied with the project are included locally in `public/images/` and used in the hero, about area and filterable portfolio gallery.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Vercel
Framework: Vite · Build command: `npm run build` · Output directory: `dist`.

The package manifest pins Rollup through npm overrides to avoid the unavailable `rollup@4.69.0` archive previously reported by the registry. If your GitHub repository contains an old `package-lock.json`, remove it and regenerate it after replacing the project files.

## Before publishing
- The supplied images are included as provided; use higher-resolution originals if available for sharper full-screen portfolio display.
- Review text is placeholder copy. Replace it with genuine approved client testimonials before publishing.
- The appointment form opens WhatsApp with a prefilled enquiry to +1 416 451 0478. The visitor must review and send the message; it does not confirm an appointment.
- Confirm service availability and studio visiting arrangements directly with the artist.
