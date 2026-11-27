# Design: k18 Labs official website

## Intent

Present k18 Labs as a careful systems engineering organization through an unusually restrained, fast, accessible site. Help visitors identify the projects and move directly to their source, documentation, security information, or contribution guidance.

## Goals

- Deliver a polished, responsive static site with useful home, project, documentation, security, about, contribution, and privacy pages.
- Maintain a clear distinction between stated project design and verified releases or results.
- Keep content easy to extend through validated Astro collections.
- Keep the generated output self-contained and usable without JavaScript.

## Non-goals and anti-goals

- No CMS, database, runtime server, custom report backend, analytics, advertising, or third-party font dependency.
- No placeholder articles, invented data, fake terminal demos, stock imagery, generic cyber motifs, or unverified brand mark.
- No production deployment or overwriting of a hosted site.

## Approaches considered

1. **Astro static site with content collections (selected):** matches the supplied stack and static-hosting target, supports build-time validation and Markdown, and keeps ordinary pages server-free. It adds a build toolchain but no runtime framework.
2. **Hand-authored HTML/CSS:** smallest dependency surface and direct control, but duplicates layouts and lacks the requested content validation and documentation system.
3. **Client-rendered application:** flexible interaction, but adds runtime code and dependencies without a matching site requirement.

Astro is selected because the brief explicitly requires it and the collection/layout model can support future projects without scattering metadata through page templates.

## Architecture

- Astro generates all routes at build time. Shared `BaseLayout`, `Header`, `Footer`, and project/documentation layouts centralize repeated structure.
- A schema-validated project collection is the authoritative source for project name, status, language, summary, and repository links.
- Markdown documentation is organized by project and order. Astro's content renderer provides safe build-time HTML and headings; Shiki provides build-time code highlighting.
- Security, about, contribution, and privacy pages are static prose. Advisories and credits show a truthful empty state until approved entries exist.
- Styling uses custom properties for the supplied dark and light palettes, a fluid editorial grid, system fonts, visible focus, responsive breakpoints, and reduced-motion rules.
- A native, CSS-only theme selector defaults to the operating-system preference and applies a per-page light/dark override. The selection is not persisted, which avoids client-side code and keeps the site's same-origin script policy straightforward.
- Security headers are documented as host-level settings. Static files alone cannot guarantee all host headers.

## Visual direction

The homepage opens with the exact headline “Minimal by design. Secure by principle.” beside a custom line-and-grid SVG representing a small system boundary. A narrow metadata rail, generous whitespace, hairline borders, and compact uppercase labels create a technical editorial feel. Project entries remain typographic rows rather than repeated rounded cards. The full palette and type rules follow `SPEC.md` and the supplied prompt.

## Content and trust rules

Use only the facts in `SPEC.md` unless verified from authoritative project material. Label project-reported capabilities and unfinished work accurately, and avoid implying independent verification. Omit releases, benchmarks, advisory identifiers, CVEs, credits, and supported-version claims until verified. Do not say the site is protected by headers merely because config examples exist.

## Validation

Use strict type and content checks, route/link checks against the built output, an accessibility scan, static output checks, and a documented browser/performance pass when browser tooling is available. Measure compressed HTML/CSS/JS and report the actual values. A build passing does not prove a live hosting header or Lighthouse target.
