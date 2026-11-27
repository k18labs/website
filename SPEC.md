# k18 Labs website specification

## Purpose

Establish k18 Labs as a credible systems engineering organization and provide accurate project, documentation, and security information. The site should demonstrate the organization's minimalism through its own implementation.

## Audience and outcomes

Systems engineers, operators, security researchers, and open-source contributors should be able to understand the projects, find source and useful documentation, review security practices, and learn how to contribute.

## Product facts

- **k18:** described by the organization as a lightweight x86-64 operating system written in assembly for static HTTPS hosting. Stated design characteristics include TLS 1.3, a small runtime, reproducible builds, and a purpose-built hosting model. These are project descriptions, not independently verified measurements.
- **Relay:** an early-development Rust HTTP/1.1 reverse proxy. Its current README reports configured-origin routing, TLS 1.3 ingress, verified HTTPS upstreams, host/path routing, streaming, connection reuse, admission/resource limits, timeouts, and bounded graceful shutdown. It says the project is not a production release and lists Linux x86-64/ARM64 builds, fuzzing, performance measurements, independent review, and signed release artifacts as incomplete.
- **Seal:** an offline-first Rust CLI for file integrity and signatures. Its current README reports streaming SHA-256, optional BLAKE3, and Ed25519 signatures in OpenSSH SSHSIG records. It says directory manifests are not implemented and lists key-storage hardening, fuzzing, and an independent security audit as unfinished.
- Project repositories: `https://github.com/k18labs/k18`, `https://github.com/k18labs/relay`, and `https://github.com/k18labs/seal`. Organization: `https://github.com/k18labs`.
- The current k18 repository (checked 2026-11-26) describes the project as work in progress, lists Apache-2.0, documents `./k18 pack <site-directory> -n <hostname>`, and contains benchmark and security-policy material. Treat these as repository-reported facts with their source linked; do not restate measured results as independently verified.
- Relay and Seal repository metadata and READMEs were checked on 2026-11-26. Both list Rust and Apache-2.0. Treat implementation details and limitations as repository-reported rather than independently verified.
- No released version, CVE, GHSA, or public advisory entry is verified for this site. The k18 repository's current security policy points to public issues; private vulnerability reporting is not confirmed as enabled. Do not invite public disclosure of exploit details.

## Scope

Initial public scope: `/`, `/projects/`, `/projects/k18/`, `/projects/relay/`, `/projects/seal/`, `/docs/`, `/docs/k18/`, `/docs/relay/`, `/docs/seal/`, `/security/`, `/security/disclosure/`, `/security/advisories/`, `/security/credits/`, `/about/`, `/contribute/`, `/privacy/`, and `/404.html`. Create an optional route only when it contains substantive, accurate content. Research, blog, and releases remain unpublished until content exists.

The project index and project details use a validated content collection. Documentation uses Markdown collections, generated heading links, build-time syntax highlighting, and static previous/next links where content supports them. The initial docs must state scope and limitations honestly rather than invent setup instructions.

## Design and interaction

Use an editorial, Swiss-inspired grid: monochrome surfaces, strong typography, generous whitespace, fine borders, and restrained geometric diagrams. Provide responsive navigation, skip link, visible focus, semantic landmarks, and reduced-motion support. Theme defaults to the operating-system preference. Native radio controls in a disclosure allow per-page light or dark overrides with CSS only; the selection is not persisted across navigation.

## Technical constraints

- Astro static output; TypeScript strict mode; pnpm and a committed lockfile.
- Native CSS and system font stacks; no UI framework, backend, runtime API, tracking, ads, third-party scripts, or remote font requests.
- Keep all page content and theme controls usable without JavaScript. The theme override is per-page and is not persisted across navigation.
- Content is build-time validated; no unsafe HTML injection.
- Deployment produces self-contained static files suitable for k18, Cloudflare Pages, GitHub Pages, and standard static servers.
- Security headers must be documented for hosting-layer configuration. Do not claim headers are live or enable HSTS before domain and HTTPS coverage are verified.

## Quality targets

Target WCAG 2.2 AA. Initial engineering targets from the brief: compressed homepage HTML under 30 KB, initial CSS under 20 KB, initial transfer under 100 KB excluding optional media, no third-party requests, Lighthouse performance and accessibility at least 95 under a documented configuration, and low layout shift. Targets are not results; report measurements and misses. Do not trade away accessibility or security for size.

## Out of scope for initial release

No production deployment, custom vulnerability intake, dynamic GitHub API dependency, fabricated project status, search service, or unverified release and performance claims. Do not create thin placeholder research/blog/release pages.
