# Publication validation — 25 December 2026

Recovered the exact previously verified source package and screenshots from the saved review. Independently reran all 8 deterministic logic tests covering 64 combinations; verified seven toolkit files and ZIP integrity, and confirmed that all three original brand asset Git hashes match the primary reference. Inspected both source reference repositories again and re-opened all five official technical references. Corrected the Vercel framework preset to `null` (Other), retaining the Next static export, build and install commands, security headers and noindex. No page, interaction, design or dependency changes. The browser screenshots below are from the earlier actual compiled-export validation of the same unchanged source.

Fresh clean install (27 packages), `npm run typecheck`, `npm run test:logic` (8/8) and `NEXT_TELEMETRY_DISABLED=1 npm run build` completed successfully in the current workspace. Static export verified at `out/index.html`; first-load JS 106 kB. Original browser screenshots were checked visually; the current runner has no Chromium binary, so a fresh browser rerun is not claimed. Vercel-hosted deployment remains to be verified.

---

# Production validation — 25 December 2026

**PASS: local production export, ready for owner review. No Git commit, push or public deployment initiated.**

## Build
- Node.js 24.24.0, npm 11.21.3, Next.js 15.5.31, PostCSS 8.5.35.
- Clean npm ci succeeded with the checked-in lockfile.
- npm run typecheck passed.
- npm run test:logic: 8 passing tests, including all 64 possible switch combinations; all outputs deterministic and using only selected context components.
- NEXT_TELEMETRY_DISABLED=1 npm run build completed, generated static homepage and 404 in out/. No Next compiler warnings; reported first load JS 106 kB.
- npm audit --omit=dev reports 0 known vulnerabilities at validation time.
- Configured for Vercel's Other (static-site) preset, Node 24.x, npm ci, npm run build and out; no environment variables needed.

## Actual browser export
Headless Chromium loaded the actual Next.js production out/ directory, not a standalone mock-up.
- 320, 390, 768, 1440 px: no horizontal overflow; exact local logo and font loaded; navigation anchors exist.
- Mobile navigation opens, closes and selects the link.
- Playground: all six switches, add all, reset, before/after changes and refresh clearing.
- Nine-item checklist: completes at 100%, reset at 0%, refresh clears state.
- FAQ expands; two actual download anchors return byte-identical valid ZIP; browser completed download.
- JazzClub link has exact external Google Forms URL, new-window and noopener/noreferrer attributes; form not embedded.
- 0 JS page errors, 0 HTTP errors, 0 third-party network requests, 0 cookies and no local/session storage entries in review.
- Noindex/nofollow enabled in metadata, robots.txt and Vercel header configuration.

## Assets and source checks
- Both read-only design repositories inspected via GitHub; primary brand logo (blob 26becd52ef880c7d657b46435b569e1994cbc616), white logo (9c426ae5d5b92dc6f8ed5a41f78b79a007a7b4cb) and Inter font (d15208de03cd1ad7c5199f0a0ce915fe841e4722) copied byte-for-byte. OFL included.
- Source links verified by official-domain documentation retrieval; see OFFICIAL_SOURCES.md.
- Toolkit ZIP includes seven editable files and passed zipfile integrity verification.
- Desktop/mobile hero and populated playground screenshots reviewed; full-page screenshots captured in Chromium.

## Remaining before launch
- Vercel-hosted build has not been run; do not deploy until approved.
- Native Instagram iOS/Android in-app browser and Safari, keyboard/screen-reader audit and actual Google Form availability require independent review. No personal information was submitted.
- The site includes deterministic fictional examples rather than evaluated real-model output. Do not present it as a live model, measured quality uplift or security enforcement system.
- Keep noindex during review. Reference repositories unchanged. Destination confirmed empty at inspection.
