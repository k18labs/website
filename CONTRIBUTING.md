# Contributing

## Development

Requirements: Node.js 24 and pnpm 11.25 or a compatible supported pnpm release.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm format:check
pnpm check
pnpm test
pnpm build
pnpm preview
```

`pnpm test` builds the site, checks project/advisory content and generated output, then runs Playwright checks in Chromium, Firefox, and a mobile Chromium viewport. Install the browsers with `pnpm exec playwright install chromium firefox` before running locally.

## Content and review

Update project metadata through validated content collections. Label repository-reported capabilities and unfinished work clearly. Do not add a release, advisory, security claim, license, benchmark, contributor, or acknowledgement without an authoritative source and permission where needed. Keep technical pages clear about version and verification scope.

Keep changes focused and include the commands and results you verified. Do not commit generated `dist/` output or browser-test artifacts.
