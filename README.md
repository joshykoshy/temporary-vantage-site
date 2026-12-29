# Vantage landing page

This is the landing page I built for Vantage, the startup I co-founded with Dev Bhodia. We are making the Vantage
Vision Halo, a head-worn device that helps blind and low-vision people sense what is around them.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion.

```bash
npm install
npm run dev -- -p 3001      # http://localhost:3001
npm run build && npm start  # production
```

- `app/page.tsx`: the whole page (copy lives in the arrays at the top).
- `components/loop-video.tsx`: muted decorative loop over a `next/image` poster, with a pause button.
- `components/motion.tsx`: scroll reveal + hero parallax (reduced motion handled in CSS).
- `docs/stock-footage.md`: where the stock clips come from.
- `docs/scripts/build-assets.js`: regenerates everything in `public/media` and the icons/OG image from the source project:
  `FFMPEG=<path to ffmpeg> node docs/scripts/build-assets.js <vantage-site-main>/public`
- `docs/scripts/contrast.js docs/scripts/pairs.json`: WCAG + APCA check for the palette.
