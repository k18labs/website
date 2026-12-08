# K18Labs — Official Website Design Specification

**Repository:** `k18labs/website`  
**Status:** Implementation reference; local Astro site in progress
**Version:** 1.0  
**Design direction:** Enterprise infrastructure × premium product design

## 1. Mission and scope

Build the official public home of K18Labs, an independent systems engineering organization developing lightweight, security-focused computing infrastructure. The website must communicate the organization’s engineering work, provide a coherent product portfolio, and make technical information easy to discover. It is not a personal portfolio, SaaS dashboard, storefront, or claim of enterprise production readiness.

Use HashiCorp as a reference for information architecture and product organization, and Linear as a reference for typography, composition, polish and restrained motion. Do not copy their layouts, assets, wordmarks or source code. Preserve the existing K18Labs brand and approved product assets.

### Goals

- Explain what K18Labs builds within the first viewport.
- Give every project a dedicated, technically substantive home.
- Provide discoverable documentation, releases, research and security information.
- Support static-first deployment, accessibility, maintainability and fast loading.
- Distinguish design goals, implemented features, experimental work and stable releases.

### Non-goals

No accounts, billing, customer dashboard, fabricated testimonials, invented benchmarks, unsupported compliance claims, mandatory cookies or artificial scarcity. Do not include vFS or dmz. Do not imply that all projects are commercially supported or production-ready.

## 2. Audience and user journeys

| Audience | Primary task | Path |
|---|---|---|
| Infrastructure engineer | Understand a project and its architecture | Home → Products → Product → Architecture |
| Developer | Install or evaluate available software | Product → Documentation → Quickstart |
| Contributor | Find source and contribution guidance | Developers → Open source → Repository |
| Security researcher | Find disclosure instructions | Security → Reporting policy |
| Technical reader | Find published engineering work | Research → Article |
| Collaborator | Understand the organization | About → Contact |

Each primary journey should take no more than three meaningful navigation decisions from the homepage. Never provide an installation CTA for software without a verified installation path.

## 3. Brand and editorial voice

Use the canonical spelling **K18Labs**. Product names retain their exact casing: `k18`, `k18-arm`, `relay`, `seal`, `vNET`, `memguard`, `atomik`. Use the existing organization wordmark and product SVGs; do not redraw or substitute generic icons in production. Confirm asset ownership and repository paths before implementation. Use approved light-background variants or create reviewed contrast variants without altering geometry.

Homepage headline: **Infrastructure built on better foundations.**

Supporting copy: Open-source systems software for secure computation, networking and modern infrastructure.

Primary CTA: Explore products. Secondary CTA: View GitHub.

Voice: precise, restrained, technically literate. Prefer concrete nouns and active verbs. Avoid claims such as revolutionary, unbreakable, military-grade, industry-leading or guaranteed secure. Use “designed to” for design intent and “supports” only for verified functionality.

## 4. Visual system

### 4.1 Palette

| Token | Value | Role |
|---|---|---|
| `--dark-bg` | `#09090B` | Hero and footer |
| `--dark-surface` | `#111116` | Technical showcases |
| `--dark-border` | `#27272C` | Dark dividers |
| `--dark-text` | `#F4F4F5` | Primary dark-section text |
| `--dark-muted` | `#A5A5B0` | Secondary dark-section text |
| `--light-bg` | `#FAFAFA` | Editorial sections |
| `--light-surface` | `#FFFFFF` | Documentation and inset content |
| `--light-text` | `#151518` | Primary light-section text |
| `--light-muted` | `#62626D` | Secondary light-section text |
| `--light-border` | `#DEDEE3` | Light dividers |
| `--focus` | `#6366F1` | Keyboard focus, subject to contrast testing |

Product accents: k18 and k18-arm `#FB923C`; relay `#2DD4BF`; seal `#A78BFA`; vNET `#3B82F6`; memguard `#F87171`; atomik `#4ADE80`. These are branding colors, not automatically accessible text colors. Derive contrast-tested foreground variants on light surfaces. The organization remains predominantly neutral. Restrained cool-toned gradients may support a hero illustration, never replace content hierarchy.

### 4.2 Typography

Inter for interface and editorial text; Geist Mono for code, technical metadata and identifiers. Self-host licensed WOFF2 subsets with system fallbacks and `font-display: swap`. No external font requests. Verify font licenses and include required notices.

| Role | Desktop | Mobile | Line height |
|---|---|---|---|
| Hero H1 | 80–96px | 40–52px | 1.04 |
| Page H1 | 56–72px | 36–44px | 1.08 |
| H2 | 44–56px | 30–38px | 1.12 |
| H3 | 24–30px | 22–26px | 1.25 |
| Body | 16–18px | 16px | 1.6 |
| Metadata | 12–14px | 12–14px | 1.5 |

Use fluid `clamp()` sizing. Large headings use tight tracking, approximately -0.045em to -0.06em; body tracking remains normal. Avoid all-uppercase paragraphs. Limit reading measure to 65–75 characters.

### 4.3 Layout

Maximum content width 1280px; 12-column desktop grid, 8-column tablet, 4-column mobile. Gutters 24px desktop, 20px tablet, 16px mobile. Breakpoints: 640, 768, 1024, 1280px. Use 4px spacing base and scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 144px. Section spacing 96–144px desktop, 48–72px mobile. Navigation height 72px desktop and 64px mobile. Buttons and controls use 6–8px radius; editorial sections are unboxed. Avoid nested cards, excessive borders and repeated bento grids.

### 4.4 Illustration and motion

Create original SVG illustrations grounded in each product’s actual architecture. Hero: layered dimensional computing infrastructure, neutral surfaces, subtle product-color traces, generous negative space. Avoid generic network globes, fake dashboards, random hexagons and stock photos. Diagrams must have accessible text equivalents; decorative graphics are hidden from assistive technology. Use 150–250ms hover/focus transitions and optional 400–600ms illustration entrance motion. No scroll hijacking, autoplay video or required animation. Respect `prefers-reduced-motion`.

## 5. Information architecture

```text
/
/solutions/
/solutions/k18/
/solutions/k18-arm/
/solutions/relay/
/solutions/seal/
/solutions/vnet/
/solutions/memguard/
/solutions/atomik/
/docs/
/docs/{product}/{version}/{slug}/
/developers/
/open-source/
/releases/
/releases/{product}/
/research/
/research/{slug}/
/engineering/
/security/
/security/advisories/
/security/advisories/{id}/
/about/
/contact/
/brand/
/legal/privacy/
/legal/terms/                       # only after approved text exists
/search/
/404.html
/.well-known/security.txt           # only with verified reporting contact
```

Use lowercase canonical URLs, trailing slash consistently, and permanent redirects for changed public routes. Hide unfinished sections from navigation and sitemap. Do not publish empty placeholder pages. Documentation versions must correspond to actual release or explicitly labeled development snapshots.

## 6. Global navigation

Desktop: wordmark left; Products, Developers, Resources, Company centrally; GitHub and search right. Products mega menu groups Compute (atomik), Networking (vNET, relay), Security (memguard, seal), Systems (k18, k18-arm). Developers links to documentation, contribution guides, releases and source. Resources links to research, engineering and security. Company links to About, Contact and Brand when available.

Menus open on explicit click or keyboard activation, optionally pointer hover with delay. Escape closes and returns focus. Tab order follows visual order; outside click closes. Use semantic buttons with `aria-expanded` and `aria-controls`; ordinary navigation links remain links, not ARIA application menus. Mobile uses an accessible disclosure navigation with nested groups, no hover dependency. Search is reachable via visible button and optional Ctrl/Cmd+K; keyboard shortcut must not override text entry.

Footer: organization description, product directory, developer resources, security, company, legal, GitHub and copyright. Only verified external destinations. No personal contact details without explicit approval.

## 7. Homepage

### 7.1 Hero (dark)

Full-width dark canvas, left-aligned headline and supporting copy, two CTAs, layered infrastructure illustration occupying the right/lower composition. At 1440px, content sits within 1280px container; headline takes roughly seven columns. Illustration must not reduce text contrast or obscure controls. On mobile stack text and art. No fake customer logo strip.

### 7.2 Product portfolio (light)

Heading: “Purpose-built technologies. Every layer of infrastructure.” Short introductory paragraph. Use an editorial directory, not a card wall: each row includes approved product icon, name, concise purpose, optional verified maturity label and arrow. Group by Compute, Networking, Security and Systems if needed. Rows link to internal product pages, not directly to GitHub. On mobile stack description below name.

### 7.3 Engineering spotlight (dark)

Feature atomik initially as a proposed orchestration platform. Split editorial composition with headline, explanatory text, internal product link and a readable TOML example marked “Proposed configuration”. Replace with verified runnable example when implementation exists. Other products may rotate through manually curated content, not an autoplay carousel.

### 7.4 Architecture and engineering (light)

Explain how projects address different layers of computing. Show a conceptual diagram of compute, networking, security and operating systems. Label optional integrations and distinguish conceptual relationships from implemented integrations. Provide a link to Engineering.

### 7.5 Latest development (light or neutral)

Show up to three actual release notes, research articles or engineering updates in an editorial list with date, category and title. If no published content exists, omit this section rather than fabricate entries.

### 7.6 Principles and closing (light → dark)

Three short editorial columns: Secure by design, Lightweight by default, Open by principle. Closing CTA links to documentation or GitHub. Footer follows without unnecessary promotional banners.

## 8. Product pages

Shared template with individual accent and original illustration. Product navigation: Overview, Architecture, Documentation, Releases, Source; hide unavailable destinations. Page order: breadcrumb, product identity and maturity, headline and summary, primary CTA, technical illustration, capabilities, architecture, use cases, supported platforms, documentation, roadmap, releases, related projects. No unverified installation commands. Clearly mark planned features and illustrative examples. Do not force every page to have identical content length.

| Product | Positioning | Illustration concept |
|---|---|---|
| atomik | Orchestrate computation. | Distributed workload topology |
| vNET | Networks without physical boundaries. | Virtual network routing |
| memguard | Protect memory at its foundation. | Allocation and protection boundaries |
| seal | Establish trust. Enforce integrity. | Trust boundaries |
| relay | Connectivity, engineered. | Communication topology |
| k18 | Rethinking the operating system. | Kernel architecture |
| k18-arm | Engineering across architectures. | ARM system layers |

atomik is designed in Go, Linux-first, with proposed native, OCI, WASM and microVM runtimes. Its design includes security contracts, scheduling and optional K18Labs integrations. Do not present these as shipped features without verification. memguard is a proposed C++ memory-hardening and diagnostics project; do not claim it guarantees memory safety. Verify descriptions, languages, supported architectures, licenses and maturity against each repository before publication. No vFS dependency.

## 9. Documentation portal

Use Astro Starlight with shared brand tokens, accessible navigation and Pagefind search. Documentation home lists projects and available versions. Each project has Introduction, Quickstart (when runnable), Concepts, Architecture, Configuration, API/CLI reference, Troubleshooting, Security and Contributing as appropriate. Desktop: left navigation, central reading column, right table of contents. Mobile: collapsible navigation and table of contents. Code blocks include language labels and copy controls with accessible feedback. Provide deep-linkable headings, previous/next navigation, edit-source links where appropriate, and version banners. Never silently redirect an old version to incompatible instructions. Development docs must be visibly labeled.

## 10. Other page templates

- **Developers:** entry points to docs, source, examples, releases and contribution guides.
- **Engineering:** architecture principles, design documents and technical decisions; distinguish design intent from measurements.
- **Research:** chronological published articles with title, author attribution when approved, date, abstract, tags and references. Publish only authorized material; no confidential vulnerability reports.
- **Releases:** filter by product; link to canonical GitHub release and display verified version, date, prerelease status and notes. Empty state is explicit.
- **Security:** coordinated disclosure instructions, supported versions when known, advisory index and verified reporting contact. Never expose embargoed information. Security policy must reflect actual practices, not aspirational response guarantees.
- **About:** organization mission, scope, engineering values and open-source model; no invented team size or corporate registration.
- **Contact:** verified organization channels; initially prefer links over a form. If a form is added, specify retention, abuse protection, validation and consent separately.
- **Brand:** approved logos, variants, colors, usage rules and downloadable assets with appropriate license terms.
- **Legal:** publish reviewed privacy/terms content that reflects actual data collection and legal status. Do not invent legal entity details.
- **404:** concise message, home link, products and search; return actual HTTP 404.

## 11. Content architecture

Use Astro content collections with runtime schema validation at build time. Keep product data separate from presentation. Example conceptual schema:

```ts
type Product = {
  slug: string;
  name: string;
  category: 'compute' | 'networking' | 'security' | 'systems';
  summary: string;
  headline: string;
  accent: string;
  logo: string;
  maturity: 'design' | 'experimental' | 'alpha' | 'beta' | 'stable' | 'unknown';
  repository?: string;
  docs?: string;
  license?: string;
  languages: string[];
  platforms: string[];
  capabilities: { title: string; description: string; state: 'planned' | 'implemented' }[];
  lastReviewed?: string;
  published: boolean;
};
```

Research entries require title, slug, description, publication date, body and publication status. Releases require product, version, date, canonical URL and prerelease flag. Advisory entries require public identifier, publication/update dates, affected products and canonical references. Validate unique slugs, internal references, date formats, image paths and allowed URL protocols. Missing optional metadata is omitted, not guessed. Drafts are excluded from production output and search index.

## 12. Component system

| Component | Responsibility |
|---|---|
| BaseLayout | Metadata, theme, header, footer, skip link |
| Header / MegaMenu / MobileNav | Accessible global navigation |
| Hero / SectionHeading | Editorial hierarchy |
| ProductDirectory / ProductRow | Product discovery |
| ProductLayout / ProductSubnav | Product-specific pages |
| TechnicalIllustration | Responsive SVG and text alternative |
| CodeExample | Highlighted, copyable code |
| MaturityLabel | Verified project status |
| ArticleList / ReleaseList | Published updates |
| SearchDialog | Local indexed search |
| Breadcrumbs | Hierarchy and structured navigation |
| Footer | Organization-wide links |

Use Astro components by default. Hydrate only components requiring client state. Prefer native HTML and small TypeScript modules over a global React application. If React islands are necessary, isolate them and measure their bundle cost. No mandatory component-library styling.

## 13. Technology and repository structure

Astro + TypeScript, custom CSS tokens, Starlight, MDX, Pagefind, GitHub Actions, Cloudflare Pages. Pin compatible dependencies and lockfile. Use a supported Node LTS release and a pinned package manager; exact versions selected after inspecting existing repository. Prefer static output. Cloudflare Workers are optional for genuinely dynamic requirements, not required for launch.

```text
website/
  public/
    branding/
    illustrations/
    favicon.svg
    robots.txt
    .well-known/
  src/
    components/{navigation,editorial,products,docs,search}/
    layouts/
    content/{products,docs,research,engineering,advisories}/
    content.config.ts
    pages/
    lib/{github,metadata,validation}/
    styles/{tokens,base,layout,components}.css
  scripts/
  tests/{unit,e2e,accessibility}/
  .github/workflows/
  astro.config.mjs
  package.json
  tsconfig.json
  DESIGN.md
  README.md
```

Adapt the tree to Starlight’s supported content configuration rather than duplicating documentation routes. Existing repository must be audited before migration; preserve approved assets and useful content. No destructive rewrite without review.

## 14. GitHub integration and search

Use GitHub public repository metadata at build time or through a separately cached server endpoint. Maintain an explicit allowlist of repositories; verify names and visibility. Use minimal read-only credentials only if necessary; never expose tokens to client bundles. Cache snapshots, respect rate limits and retry with bounded backoff. On failure retain last verified snapshot or omit metadata. Label snapshot timestamp. Never infer maturity from stars or commit activity. Avoid rendering untrusted remote HTML.

Pagefind indexes generated public HTML after build. Exclude drafts, duplicate navigation, private content and unapproved advisories. Search supports keyboard navigation, result titles, excerpts and product context. Empty query shows helpful navigation; no results offers clear feedback. Search should work without a backend and without transmitting queries to third parties.

## 15. Responsive and accessibility requirements

Target WCAG 2.2 AA. Semantic landmarks, one meaningful H1 per page, logical heading order, skip link, visible focus, descriptive link labels, accessible dialogs, text alternatives, 4.5:1 normal text contrast and 3:1 large text/UI contrast where applicable. Aim for 44px touch targets. Ensure content works at 320px width, 200% text zoom and 400% browser zoom without page-wide horizontal scrolling; code blocks may scroll independently. No information conveyed by color alone. Test keyboard-only navigation, screen reader announcements, reduced motion, high contrast and both section palettes. Provide accessible alternatives to interactive diagrams.

## 16. Performance budgets

Proposed targets, not measured results: Lighthouse performance ≥95 on representative mobile profiles; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile when field data becomes available. Aim for ≤50KB compressed initial JavaScript on marketing pages, ≤150KB compressed initial CSS and fonts combined, and ≤300KB initial illustration payload. Track documentation/search separately. Use responsive images, explicit dimensions, lazy loading below fold, optimized SVG, local fonts and immutable caching for hashed assets. Do not lazy-load the LCP asset. Avoid third-party scripts by default. Establish baseline measurements before enforcing stricter budgets.

## 17. Security and privacy

Threat model includes malicious content contributions, compromised dependencies, leaked build credentials, untrusted GitHub metadata, XSS and deployment misconfiguration. Use reviewed pull requests, lockfile integrity, dependency scanning, least-privilege CI permissions and protected production deployment. Escape untrusted content; sanitize any intentionally supported HTML; validate URLs; avoid unsafe DOM insertion. Never render arbitrary remote Markdown with executable MDX. Keep secrets in deployment environment, not source or generated artifacts.

Configure CSP based on actual Astro/Starlight output; start in report-only mode on preview, then enforce after testing. Prefer self-hosted scripts/styles and hashes or nonces where appropriate. Set `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'` unless embedding is explicitly required; restrict other directives to necessary origins. Add `X-Content-Type-Options: nosniff`, appropriate Referrer-Policy and Permissions-Policy. Enable HSTS only after confirming HTTPS readiness and subdomain implications. Verify headers on static and error responses. No analytics by default; optional privacy-conscious analytics require reviewed disclosure. No user accounts or persistent identifiers for launch.

## 18. SEO and metadata

Unique title and description per page, canonical URL, Open Graph metadata, social preview assets, sitemap, robots policy, RSS for published articles/releases, and meaningful internal links. Use Organization, BreadcrumbList, Article or SoftwareApplication structured data only where accurate. No fabricated ratings, prices or legal identifiers. Configure production canonical domain only after confirmation; previews use noindex and must not expose confidential content. Robots/noindex are not access controls.

## 19. Deployment and operations

Cloudflare Pages static deployment from reviewed production branch. Preview deployments for pull requests; production only after CI succeeds. Build command and output directory verified against selected Astro setup (typically `astro build`, `dist/`). Configure custom domain, HTTPS, redirects, headers and cache rules. HTML uses short/revalidation-aware caching; hashed assets use long immutable caching. Keep build artifacts and known-good deployment references for rollback. Document how to revert a bad deployment. No DNS or account changes are authorized by this document alone.

CI pipeline: frozen dependency install → typecheck → lint/format check → unit tests → production build → Pagefind index → internal link check → browser smoke tests → accessibility checks → preview/deploy. Separate optional network-dependent metadata refresh from deterministic tests. Restrict secrets from untrusted PR workflows. Record dependency updates and release changes.

## 20. Testing and acceptance

Test Chromium, Firefox and WebKit at 320, 390, 768, 1024 and 1440px representative widths. Unit-test content schemas, metadata normalization and URL generation. Playwright tests cover navigation, mobile disclosures, search, product routes, code copy, keyboard focus and 404. Run axe-core checks plus manual accessibility review. Test missing GitHub data, stale cache, empty content, slow connections and disabled JavaScript. Capture visual regression screenshots for homepage, product, docs, research and security templates. Verify all external links and actual product claims before release.

Acceptance checklist:

- [ ] Homepage matches approved HashiCorp/Linear-inspired direction without copying assets.
- [ ] All seven project routes exist with reviewed content and approved SVGs.
- [ ] No vFS or dmz references in portfolio or navigation.
- [ ] No fake metrics, customers, certifications or production-readiness claims.
- [ ] Documentation and search index only published content.
- [ ] Mobile navigation and keyboard interactions pass manual tests.
- [ ] Contrast, reduced motion and accessibility checks pass.
- [ ] Build, links, metadata, headers and deployment rollback verified.
- [ ] Security contact, domain, privacy text and external links approved.
- [ ] Performance budgets measured and exceptions documented.

## 21. Implementation roadmap

1. Audit existing repository, assets, routes, hosting and project metadata. Establish migration plan.
2. Implement design tokens, typography, responsive layout, navigation and footer. Review desktop/mobile homepage before expanding.
3. Build homepage and original hero illustration; approve visual direction using screenshots.
4. Implement product content schemas, directory and all product templates; review claims with maintainers.
5. Integrate documentation, search and developer resources.
6. Add research, releases, engineering, security, about and brand pages when content is available.
7. Harden build, accessibility, performance, security headers and deployment pipeline.
8. Launch after acceptance review; maintain content review dates and periodic link/security checks.

## 22. Open decisions and implementation constraints

Go is atomik’s selected language, not the website language. Astro/TypeScript, Starlight, Pagefind, Cloudflare Pages, Inter and Geist Mono are proposed website defaults. Exact dependency versions, canonical domain, legal status, organization contact, project maturity and documentation ownership still require verification. The local implementation currently includes the homepage, seven product pages, a product directory, engineering, developer resources, security-policy links, open-source/license information and an About page. Build and local route checks are recorded separately. This specification describes intended design; it is not evidence of deployment, performance measurements, accessibility certification, or project capabilities beyond source-backed page content.
