# Chaudhary Detailing Center

Luxury automotive detailing, ceramic coating, paint correction, and interior restoration studio website for **Chaudhary Detailing Center** in Gulshan-e-Ravi, Lahore, Pakistan.

## Business Information

- **Brand:** Chaudhary Detailing Center
- **Phone / WhatsApp:** `0322 7200432`
- **Address:** 4-C, Urdu Nagar, Gulshan-e-Ravi, near Gulshan-e-Ravi Underpass and Umar Market, Samanabad Town, Lahore, Pakistan.

## Key Features

- **Cinematic Luxury Dark Theme:** Obsidian black, metallic champagne gold, and brushed silver visual system.
- **Interactive Service Catalog:** Detailed modals and instant booking pre-selection for Exterior Detailing, Interior Deep Cleaning, Ceramic Coating, Paint Protection, Paint Correction, Car Polishing, Interior Restoration, and Premium Car Wash.
- **Interactive Before & After Slider:** Pointer and keyboard-accessible comparison slider showcasing paint correction and interior restoration results.
- **Filterable Studio Gallery & Lightbox:** Filterable portfolio across luxury vehicles, ceramic coating, paint correction, and detailing processes.
- **Editable Testimonials & Opening Hours:** Built-in client-side editing persisted via `localStorage` so real customer reviews and studio hours can be updated directly without code edits.
- **Google Maps Platform & WhatsApp Integration:** Interactive Lahore studio locator powered by `@vis.gl/react-google-maps` plus validated appointment booking routed directly to studio WhatsApp (`0322 7200432`).

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide React Icons
- `@vis.gl/react-google-maps`

## Local Development

```bash
npm install
npm run dev
```

Configure environment variables in `.env` based on `.env.example`:

```bash
VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
```

## Production Build & Netlify Deployment

```bash
npm run lint
npm run build
```

Netlify deployment is pre-configured via `netlify.toml` (`npm run build`, publishing `dist/` on Node 20 with SPA redirects and security headers).
