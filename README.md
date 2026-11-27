# Fika — React bakery recreation

An independently authored React and Vite implementation of the Fika bakery shown in the supplied screen recording. Imagery is separated from editable text and native controls.

## Run

```sh
npm ci
npm run dev
```

`npm run build` produces `dist/`; `npm run preview` serves the production build. Deploy as Vite with output directory `dist`. A Vercel Git integration can deploy every push to `main`.

## Included

- Six-bite pastry hero, mouse tilt and next-bake state
- Arrival-time slider with real bake availability
- Three-step bakery story; tabbed menu and selected-product plate
- Searchable full menu with vegan filter and allergen details
- Coffee details, journal articles and FAQ dialogs
- Box builder with tap/drag addition, quantities, removal, total, shop and pickup time
- Cake flavour, size and message builder
- Local basket persistence, mobile navigation and reduced-motion support

The pre-order is a frontend portfolio demonstration: it saves the basket in this browser and does not send real orders, reservations, messages or payments. No backend or payment credentials are required.

## Reference assets

Visual reference: user-supplied screen recording `Screen Recording 2026-11-26 135534.mp4`. Food/coffee photography and cutouts are the corresponding publicly served Fika preview assets from `primary-ferret-749912.framer.app` / `framerusercontent.com`. Fonts: Caprasimo, Be Vietnam Pro and Courier Prime from Google Fonts. React code and styles are authored for this project; no compiled Framer source is included.
