# La Libertad Restaurant

A modern, responsive single-page website for **La Libertad Restaurant**, an authentic Salvadoran restaurant in Pelham, Alabama.

## Features

- **Authentic Salvadoran design** — royal blue (flag-inspired), warm gold, terracotta and wood tones, volcano silhouette section dividers, and subtle traditional textile patterns
- **Sticky navigation** with smooth scrolling and a mobile menu
- **Hero** with full-width pupusa photography and animated headline
- **Our Story** section with family values and side imagery
- **Featured menu** cards (pupusas, yuca frita, tamales, empanadas de leche, pollo asado, horchata, Salvadoran coffee)
- **Experience El Salvador** cultural highlight with volcano/coffee/family/cooking icons
- **Masonry gallery** with full lightbox (keyboard navigation, prev/next, escape to close)
- **Customer reviews** with star ratings
- **Call-to-action banner** with Get Directions / Call Now
- **Contact section** with hours and embedded Google Map
- **SEO**: meta/OG/Twitter tags and `Restaurant` JSON-LD schema markup for local SEO
- **Accessibility**: skip link, semantic landmarks, aria labels, focus styles, reduced-motion support

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) icons

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build
```

## Customization

All site content (menu items, hours, phone, gallery images, reviews) lives in `src/data/site.js`. Replace the placeholder phone, email, and address with the restaurant's real details, and swap photography as needed.
