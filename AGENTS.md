# Repository guidance

## Product and content

- Build the official k18 Labs site as a static Astro site, with strict TypeScript and semantic HTML.
- Keep pages lightweight, accessible, usable without JavaScript, and compatible with static HTTPS hosting.
- Treat project descriptions and security claims in `SPEC.md` as the only verified product facts. Clearly label planned Relay work; do not invent releases, licenses, performance results, advisories, contributors, or capabilities.
- Do not publish empty research, blog, or release pages. Add a route only when useful, approved content exists.
- Preserve minimal, monochrome design and native system fonts. Do not add a logo asset unless verified source geometry is available.

## Engineering

- Prefer Astro components, content collections, native CSS, and build-time processing. Keep client JavaScript absent unless a progressive enhancement has a clear user benefit.
- Validate all content at build time. Render Markdown through Astro's safe content pipeline; do not inject untrusted HTML.
- Keep runtime network requests, analytics, trackers, and backend dependencies out of the site.
- Pin dependencies through `pnpm-lock.yaml`. Pin GitHub Actions by full commit SHA and use least-privilege permissions.
- Keep security headers in deployment documentation/configuration and describe them as recommendations until observed on a live host.
- Follow the specific content, accessibility, and performance constraints in `SPEC.md` and `DESIGN.md`.

## Verification

- Use `pnpm check`, `pnpm test`, and `pnpm build` for the corresponding checks.
- Do not claim targets have been met without measuring the built output under a documented setup.
- Report checks that were unavailable, including browser-based checks, rather than implying they passed.
