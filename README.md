# k18 Labs website

An Astro static site for k18 Labs. Its pages are generated at build time and can be served from static hosting without a backend or runtime API.

## Requirements

- Node.js 24 (Astro 7 requires Node.js 22.23.4 or newer)
- pnpm 11.25.0

## Commands

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm test
pnpm build
pnpm measure:static
pnpm measure:lighthouse
pnpm preview
```

The static output is in `dist/`. To run browser tests locally, install Chromium and Firefox with `pnpm exec playwright install chromium firefox`.

`pnpm measure:static` reports gzip sizes for the homepage's HTML, CSS, JavaScript, and SVG resources and checks the size targets. `pnpm measure:lighthouse` serves the built site locally and runs Lighthouse 13.6.0 in mobile emulation (390×844, simulated network/CPU throttling) for performance and accessibility; it exits nonzero below 95 in either category.

## Hosting

The site deploys to [GitHub Pages](https://k18labs.github.io/website/) from `main` using the pinned workflow in `.github/workflows/deploy.yml`. The workflow builds for the `/website/` project-site path, checks links and static files, then publishes the artifact. Local builds default to `/`. `public/_headers` is a Cloudflare Pages-style example, not proof of live response headers. See [SECURITY.md](SECURITY.md) for header and reporting limitations.

To package with k18, build this site, then from the k18 repository root run `./k18 pack /absolute/path/to/website/dist/ -n example.org`, replacing the path and hostname. This syntax was checked against the current k18 README. Read the current k18 repository before packaging or hosting a release; see [k18's documentation](https://github.com/k18labs/k18).

## Content

Project metadata is stored in `src/content/projects/`; project documentation is in `src/content/docs/`. Research, blog, and release pages remain unpublished until substantive content is ready. Security advisories use validated metadata and are generated only from approved entries.

## License

The k18 Labs website source and original website content are licensed under Apache-2.0. See [`LICENSE`](LICENSE). The product license listed on a project page applies to that project.
