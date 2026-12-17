# Aung Kaung Sett — Portfolio

Personal portfolio at **https://aungkaungsett.web.app**. The hero is a three.js scene of a full stack: three plates (Interface, API, Data) with request packets moving between them. As you scroll, the stack comes apart and each layer gets its turn. Built with React, Vite, Tailwind, framer-motion, three.js and Lenis. Hosted on Firebase.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run host       # same, but reachable from a phone on the same Wi-Fi
npm run build      # production build into dist/
npm run lint
```

## Change the content

All text, links and images live in [`src/data/content.js`](src/data/content.js):

- `layers` holds the three plates and what each one says during the pinned scroll.
- `projects` drives the horizontal gallery, in order.
- `experience`, `socials` and `posts` cover the rest.

Images are in `public/work/` and screen recordings in `public/video/`. The résumé is `public/Aung_Kaung_SettCV.pdf`.

## How it's put together

| Piece | File |
|---|---|
| 3D stack scene (vanilla three.js, loaded as its own chunk) | `src/three/stackScene.js` |
| Pinned scroll that drives the scene, plus the hero | `src/sections/StackStory.jsx` |
| Horizontal project gallery (stacks vertically below 1024px) | `src/sections/Work.jsx` |
| Smooth scroll, loader, cursor ring | `src/App.jsx`, `src/components/` |
| Colour tokens and shared styles | `src/index.css` |

Colours: brand teal `#1a8b9c`, with `#10707e` behind white text, on white. Fonts: Syne for display, Instrument Sans for text, and Noto Sans Myanmar for the Burmese notes. When `prefers-reduced-motion` is on, smooth scrolling, the loader and the cursor ring are turned off and the scene stays still.

## Deploy

```bash
npm run build
firebase deploy --only hosting
```

`npm run generate-sitemap` rewrites `public/sitemap.xml` when routes change.
