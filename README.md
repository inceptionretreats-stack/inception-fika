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
- Four-step pinned bakery story; tabbed menu and selected-product plate with allergen details
- Searchable full menu with vegan filter and allergen details
- Coffee details and adjustable cups/coffee/water brew guide
- Draggable customer-note board, feature-and-stack journal, and eight categorized FAQs
- Box builder with tap/drag addition, quantities, removal, total, shop and pickup time
- One shared cake builder with cake-specific flavours, lead times and size pricing
- Interactive biteable footer wordmark and working local information dialogs
- Validated local basket persistence, including custom cakes, quantities and pickup choices
- Mobile navigation with a direct order link, keyboard dismissal and reduced-motion support
- Shared accessible dialogs with keyboard focus containment, Escape dismissal and focus return

## Source structure

`Experience.jsx` owns the animated bakery scenes; `Details.jsx` contains the reviews, journal, FAQs and footer. `data.js` holds the menu and shop content. `useBasket.js` owns basket validation, legacy storage migration and persistence, while `Modal.jsx` provides the shared dialog behavior. Page composition and the menu/order controls remain in `main.jsx`; decorative motion is isolated in `motion.js` and `motion.css`.

## Functional verification

Checked the main interactions in Chrome at desktop, tablet, phone, 320 px phone and short landscape sizes, plus Firefox desktop and WebKit phone emulation. Coverage includes the bite cycles, pinned story states, menu categories/search/allergens, brew calculator, cake sizes/prices, basket recovery and reload persistence, pickup choices, local checkout, FAQ/journal dialogs, review dragging, mobile navigation, keyboard focus and reduced motion. All 28 grouped checks passed after targeted fixes; build output also passed.

## Motion matching

The supplied recording and live reference were compared over time and at multiple scroll positions. The React version now includes masked headline entrances, a springing and floating pastry, scalloped bites with flying crumbs, a next-bake cycle, and pointer tilt. The four-step morning story stays pinned while its clock, photos, pastry cutouts and captions advance with scrolling. Buttons can also select each step directly.

The menu plate animates between items; photographs move at different scroll speeds; cards and section headings enter in staggered sequences. The full cake scene includes flavour and size choices, a message flag, a fork and bite interaction, and animated price changes. The statistics count up on entry, pastries float above the crumb line, and additions fly into the preorder box. Header, dialog, toast, underline and button motion follows the same timing language.

Scroll handlers schedule one frame at a time and repeating decorative animations pause offscreen. Reduced-motion preferences remove pinning and repeating animations while keeping all content and controls available.

The pre-order is a frontend portfolio demonstration: it saves the basket in this browser and does not send real orders, reservations, messages or payments. No backend or payment credentials are required.

The main-page fidelity pass restores the reference container width and large hero type, a compact mobile hero with a separate full-width ticket, and the mobile menu order of plate, product details, wrapped category tabs and list. Heading reveals observe their layout wrappers so clipped text can reliably enter. Review quotes are identified as sample reference content rather than independently verified customer feedback.

## Reference assets

Visual reference: user-supplied screen recording `Screen Recording 2026-11-26 135534.mp4`. Food/coffee photography and cutouts are the corresponding publicly served Fika preview assets from `primary-ferret-749912.framer.app` / `framerusercontent.com`. Fonts: Caprasimo, Be Vietnam Pro and Courier Prime from Google Fonts. React code and styles are authored for this project; no compiled Framer source is included.
