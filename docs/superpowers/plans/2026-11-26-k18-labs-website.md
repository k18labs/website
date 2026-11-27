# k18 Labs Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an accurate, polished, accessible static k18 Labs website with no unnecessary runtime dependencies.

**Architecture:** Astro statically renders shared layouts and validated project/documentation content. Native CSS supplies responsive themes and layout; native radio controls switch the theme without JavaScript.

**Tech Stack:** Astro, strict TypeScript, pnpm, Markdown content collections, native CSS, build-time Shiki.

**Spec:** `SPEC.md`, with design decisions in `DESIGN.md`.

## Global Constraints

- Use Astro, strict TypeScript, semantic HTML5, native CSS, Markdown/MDX, content collections, static output, and pnpm with a committed lockfile.
- Prefer zero client-side JavaScript on ordinary content pages.
- No external fonts, runtime GitHub API, trackers, ads, or third-party scripts.
- Do not fabricate features, releases, licenses, benchmarks, contributors, or security claims.
- Publish no thin placeholder article, research, or release pages.
- Target WCAG 2.2 AA and report measured performance rather than treating targets as results.
- Do not deploy or overwrite a server.

## Review Focus

- Missing project metadata must remain absent instead of turning into false release/license claims; test rendered entries for omissions.
- Planned Relay capabilities must be visibly labeled as planned; test its rendered status and copy.
- Markdown heading IDs and sidebar links must remain safe for punctuation and Unicode; test built anchors/links.
- Direct nested route loads must resolve in static output; check every published route in the build directory.
- The site must remain readable with scripting disabled and honor reduced-motion preferences; verify content output and stylesheet rules.

---

### Task 1: Astro foundation and validated project content

**Files:** `package.json`, `pnpm-lock.yaml`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `src/content/projects/*.md`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`.

**Interfaces:** project content exposes name, summary, status, language, repository URL, and optional docs URL; the base layout accepts title, description, canonical path, and slot content.

- [x] Create a content validation check that rejects invalid status and malformed repository URLs.
- [x] Run the check and confirm invalid metadata is rejected.
- [x] Configure Astro strict TypeScript, content schema, shared document shell, and design tokens.
- [x] Run `pnpm check` and confirm schemas and layouts type-check.

### Task 2: Home and project routes

**Files:** `src/pages/index.astro`, `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, project collection files, `public/brand/diagram.svg`.

**Interfaces:** project detail routes render collection data; project index renders all published projects; home links to each project and organization repositories.

- [x] Add rendered-content assertions for k18 and Relay descriptions/status and missing unverified fields.
- [x] Confirm the assertions catch invalid metadata and verify unavailable facts are omitted.
- [x] Implement the homepage, index, and generated project details with semantic links and restrained SVG assets.
- [x] Run `pnpm test` and verify all project content assertions pass.

### Task 3: Documentation and supporting public pages

**Files:** `src/content/docs/**`, `src/pages/docs/**`, `src/pages/about.astro`, `src/pages/contribute.astro`, `src/pages/security/**`, `src/pages/privacy.astro`, `src/pages/404.astro`.

**Interfaces:** documentation entries include project, title, description, order, and Markdown body; security pages use static, substantive content and truthful empty states.

- [x] Add route/content checks for every published page and advisory empty-state wording.
- [x] Implement documentation navigation and security/about/contribution/privacy pages using only verified instructions.
- [x] Run `pnpm test` and verify all expected routes are represented.

### Task 4: Security, accessibility, and delivery checks

**Files:** `.github/workflows/ci.yml`, `.github/workflows/security.yml`, `public/robots.txt`, `public/_headers`, `SECURITY.md`, `CONTRIBUTING.md`, `README.md`, test files.

- [x] Write checks for static output, internal links, response-header configuration, and script-free content.
- [x] Add least-privilege workflows with Actions pinned to immutable SHAs and hosting-header examples clearly labeled as configuration.
- [x] Run `pnpm check`, `pnpm test`, `pnpm build`, formatting, dependency audit, static-size checks, browser scans, and Lighthouse; report actual results and limitations in `ROADMAP.md`.

## Coverage gaps

This plan covers initial M0–M4 work. It intentionally defers live header validation, production deployment, verified k18 CLI packaging instructions, published articles/RSS, and real project release metadata until their prerequisites exist.
