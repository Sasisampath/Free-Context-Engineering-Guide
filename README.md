# JazzHQ — Free Context Engineering Guide
All That Jazz · Episode 04. A free, mobile-first educational resource for Instagram audiences commenting CONTEXT. Next.js App Router, TypeScript, static export, no backend or data collection.

## Development and deployment readiness

Node.js 24.x (see .nvmrc and package.json engines). Run from the project root:

```sh
npm ci
npm run typecheck
npm run test:logic
npm run build
```

The built website is `out/`. For local review use a static file server, such as `python -m http.server 8080 --directory out`. Do not run `next start` on an export.

Vercel: import the approved repository at its root using Other (static-site) preset, Node.js 24.x, install `npm ci`, build `npm run build`, output `out`. Checked-in vercel.json, npm lockfile and runtime configuration provide reproducibility. No environment variables or server functions required. The PostCSS override uses a patched transitive dependency; review on framework upgrades and re-run the audit.

## Structure

- src/app/page.tsx — editorial sections and composition.
- src/app/globals.css — responsive JazzHQ palette, Inter font, grid and component styling.
- src/components/Header.tsx and Resource.tsx — shared navigation, sections, architecture and footer.
- src/components/Interactive.tsx — in-memory context playground and checklist.
- src/data/content.ts — editorial content, labels, FAQs, references and signup/download URLs.
- src/lib/playground.ts — deterministic predefined example fragments, no live model.
- toolkit/ — seven editable Markdown files (source for download).
- public/downloads/ — generated working ZIP.
- public/assets/ — exact original SVG marks and Inter WOFF2 with SIL OFL licence, hosted locally.
- tests/playground.test.mjs — eight Node tests covering all 64 switch combinations.
- tests/browser_review.py — optional Python Playwright smoke test for actual static export, screenshots.
- screenshots/ — desktop and mobile hero captures of the production export, unchanged website source. Full-page and playground screenshots remain in the original saved review package.
- VALIDATION.md and OFFICIAL_SOURCES.md — validation status and technical evidence.

## Maintenance
Edit structured content in src/data/content.ts; use the source file and examples to update the playground facts and all applicable logic tests. Keep names, companies and product details fictional. Regenerate toolkit ZIP after editing any Markdown file: `python create_toolkit.py`. Check both download anchors and archive integrity. Verify source links and technical claims periodically, especially when changing guidance about models and frameworks.

Keep signup accurate: it is an interest-registration form, not community membership confirmation. The form opens externally with noopener/noreferrer. No analytics, tracking, cookies, saved user state, form embedding, AI API, server or authentication are present.

## Design reference and assets
Read-only reference repositories:
- https://github.com/Sasisampath/Buyer-Guidehttp.github.io (primary; cream grid, original marks, exact Inter, header/footer/navigation patterns).
- https://github.com/sksasikumar0712-cell/JAZZHQ-UPDATE-Chennai (secondary; editorial resource cards, spacing, responsive styling).
The resource components follow the prior All That Jazz series. Logo and font Git blob hashes match the primary repository. No reference repositories were changed.

## Indexing and future migration
The site is intentionally noindex/nofollow in layout metadata, public/robots.txt and Vercel X-Robots-Tag. Review these together only when public indexing is authorised. Noindex is not access control; use private preview access if needed.

To add this resource to a future JazzHQ hub, migrate the page and reusable components into a route; update absolute links for the new subpath, keep the static ZIP in a stable location and add canonical/social metadata using the approved deployment URL. Review any backend, analytics or authentication addition separately for privacy.

## Target repository
https://github.com/Sasisampath/Free-Context-Engineering-Guide
The destination was empty when inspected. The owner supplied the destination and requested publication on 25 December 2026. Keep noindex during review.

Vercel uses Next.js as a static-site generator only. The explicit `framework: null` override is required for the Other preset, so Vercel serves `out/` rather than searching there for Next.js server routing manifests. The same configuration was successfully deployed for the preceding JazzHQ resource guides.
