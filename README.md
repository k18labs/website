# K18Labs website

The website is a static Astro project. Product descriptions and project links are drawn from the K18Labs repositories and the shared `branding/` assets in this workspace.

The website source is licensed under Apache-2.0. See [LICENSE](LICENSE). K18Labs and product names, logos, and other marks remain subject to [TRADEMARKS.md](TRADEMARKS.md); the Apache license does not grant trademark rights. Each product repository has its own license terms.

## Run locally

```sh
npm install
npm run dev
```

Astro prints the local preview address (usually `http://localhost:4321`). To create a static build, run `npm run build`; the generated site is placed in `dist/`.

## Content notes

Product status describes the current repository state and should be reviewed when the project changes. Unverified release dates, benchmarks, support commitments, legal text, and contact details are intentionally omitted.

## Project guides

Every project page under `/solutions/` includes a usage guide with intended audience, prerequisites, a first-run path, routine workflow, and current limits. The `/docs/` section is the complete user and developer reference, with project-specific setup, operations, security, and contribution pages. Keep these guides aligned with the canonical project repositories; do not claim a feature or command that is absent from source documentation. Design-only projects must remain clearly labeled as non-runnable.

Usage guide content is maintained in `src/data/products.ts` alongside project status and repository links. The page template is `src/pages/solutions/[slug].astro`.

## Documentation site

The `/docs/` section is the full website documentation entry point. It has a project catalog and dedicated pages at `/docs/<project>/`, with persistent project navigation and links back to each source repository. It covers all eight software projects and the shared branding system. Keep its claims synchronized with the current checked-out repository state, especially when implementation files or support status change. The docs index and pages live under `src/pages/docs/`; `src/layouts/DocsLayout.astro` provides the navigation and reading layout.
