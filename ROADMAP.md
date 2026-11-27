# Roadmap

## M0 — Foundation

- [x] Record site guidance, specification, design direction, and roadmap.
- [x] Initialize Astro, strict TypeScript, pnpm lockfile, and shared design tokens.
- [x] Add repository, content, security, and contribution documentation.
- [x] Import the user-supplied logo; use the underline-free mark for navigation and favicon.

## M1 — Public website

- [x] Build responsive navigation, footer, homepage, project index and project detail pages.
- [x] Add accurate About and contribution pages.
- [x] Check keyboard use, responsive layout, and no-JavaScript content rendering.

## M2 — Technical content

- [x] Add validated project and documentation collections.
- [x] Add documentation navigation, heading links, code highlighting, and page metadata.
- [x] Keep research/blog/release routes unpublished until substantive content exists.
- [x] Defer RSS until published articles exist.

## M3 — Security center

- [x] Publish security policy, disclosure instructions, advisory and credits empty states, and privacy guidance.
- [x] Document host-level response headers and their deployment limits.
- [x] Keep advisories empty until an approved advisory exists.

## M4 — Optimization

- [x] Measure generated HTML, CSS, JavaScript, transfer size, performance, and accessibility.
- [x] Review dependency footprint and static-host compatibility.
- [x] Meet local size, accessibility, and Lighthouse targets.

## M5 — Release readiness

- [x] Complete route, link, accessibility, responsive, and static-output checks.
- [x] Document actual results, security limitations, and remaining work.
- [x] Verify current k18 CLI packaging syntax before documenting a packaging command.
- [x] Generate the static build artifact; deployment remains a separate action.

## Verification — 2026-11-26

- `pnpm test`: passed 9 static checks and 24 browser checks across Chromium, Firefox, and mobile Chromium. Includes route/link validation, axe WCAG A/AA scans, theme controls, keyboard skip link, reduced motion, mobile overflow, and JavaScript-disabled rendering.
- `pnpm check`: 0 errors, 0 warnings, 0 hints across 28 files.
- `pnpm format:check`: passed.
- `pnpm audit --audit-level high`: no known vulnerabilities.
- `pnpm build`: generated 17 static routes, including the website license page.
- `pnpm measure:static`: homepage HTML 1,969 B gzip; CSS 3,003 B; JavaScript 0 B; logo and illustration SVG 1,359 B; transfer estimate 6,331 B gzip.
- The site itself is licensed under Apache-2.0; the root `LICENSE` and `/license/` page identify it.
- Lighthouse 13.6.0 mobile emulation at 390×844: performance 100, accessibility 100, FCP 0.8 s, LCP 0.9 s, CLS 0, TBT 40 ms. An earlier run scored 86 with 550 ms TBT; later runs scored 100/100.
- GitHub Pages is deployed at `https://k18labs.github.io/website/`; homepage, projects route, and logo asset returned HTTP 200. The Pages setting enforces HTTPS. Exact live security headers were not audited, and `public/_headers` remains Cloudflare-style configuration guidance only.
- Relay and Seal public repositories were verified on 2026-11-26. Their pages and documentation reflect repository-reported capabilities, development status, and limitations.
- Private GitHub vulnerability reporting could not be confirmed; site guidance avoids public exploit details and states this limitation.
