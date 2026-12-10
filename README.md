# DL Theme: landing page

Marketing and sales page for **DL Theme**, the ecommerce mobile app UI kit (Ionic 8 + Angular 18 + Capacitor) by **DisrupTheme**.

- Production: <https://dl-theme-landing.vercel.app>
- Product repository: `axpunto/IonicDLTheme` (private)
- Live demo embedded in the page: <https://ionic-dl-theme.vercel.app/tabs/tab1>

## Stack

React 18 + Vite, plain CSS (no CSS framework), self-hosted fonts (`@fontsource`), Vitest + Testing Library, ESLint 9+ (flat config). Node 22 (`.nvmrc`).

## Scripts

| Command | What it does |
|---|---|
| `npm start` / `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves `dist/` locally |
| `npm run lint` | ESLint |
| `npm test` / `npm run test:ci` | Unit tests (watch / single run) |

## Content

All copy lives in [`src/content.js`](src/content.js). **Every claim must be true for the DL Theme release on sale**: compare it with the theme's `README.md` (Technology Stack and Features) on each theme release. The tests fail if the page promises features the theme does not have (authentication, standalone components, "production-ready", "Angular 8", "starter") or links back to this repository.

Values set to `null` in `content.js` are pending business decisions and the UI hides them until they are set:

- `purchase.url` and `purchase.price`: checkout link and price. While `url` is `null`, the button reads "Licenses coming soon" and is disabled.
- `legal.termsUrl`, `legal.refundUrl`, `legal.privacyUrl`, `legal.contactEmail`: footer links.

## Pages

The site is a small SPA with two pages and no routing library (`src/router.js`, `src/components/Link.jsx`):

- `/`: home, with the build time-lapse playing behind the hero.
- `/license`: the DL Theme license, rendered from `src/legal/dl-theme-license.txt`, a copy of the theme's `LICENSE`. Copy it again whenever the theme's license changes. The text cannot be selected, copied, dragged or opened in the context menu. This is a deterrent, not protection: the text is in the JS bundle and ships with every theme package anyway.

Every page path needs a rewrite to `/index.html` in `vercel.json`.

## Background video

The hero plays a muted, looped time-lapse of how DL Theme was designed and built (`backgroundVideo` in `content.js`), embedded from YouTube in privacy-enhanced mode (`youtube-nocookie.com`). It starts paused on screens 800 px wide or less (and pauses if the window shrinks to that size) and for visitors with `prefers-reduced-motion`, and a "Pause background video" button removes the player (WCAG 2.2.2).

## No third-party resources

The page loads almost nothing from third-party domains (no Google Fonts, no CDNs): fonts are bundled from npm, and the only external origins are the embedded demo and the background video (`www.youtube-nocookie.com`). A test (`src/remote-resources.test.js`) fails if a new external host appears in `src/`, `public/` or `index.html`.

The demo URL can be overridden at build time with `VITE_DEMO_URL`. If the host changes, update `frame-src` in `vercel.json` and `ALLOWED_HOSTS` in the test.

## Deploy (Vercel)

`vercel.json` sets the Vite preset, `npm ci`, `npm run build`, the `dist` output and the security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and a Content Security Policy that only allows the demo host and `www.youtube-nocookie.com` in `frame-src`. It also rewrites `/license` to the SPA. Hashed files under `/assets/` are cached for a year.

The embedded demo must allow this site to frame it: when the theme adds its own CSP, it needs `frame-ancestors 'self' https://dl-theme-landing.vercel.app` (plus the final domain).

## Branches and CI

Feature branches `SPNNN_descriptionInCamelCase` → PR to `develop` → PR `develop` → `main`. GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests and build on PRs to `develop` and `main`.

## License

The source code of this landing page is MIT (see [`LICENSE`](LICENSE)). **DL Theme itself is a commercial product** sold under its own Single Project License, which is not covered by the MIT license.
