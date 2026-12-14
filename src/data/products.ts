export type ProductCategory = 'Compute' | 'Networking' | 'Security' | 'Systems';
export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  navSummary: string;
  accent: string;
  iconLight: string;
  iconDark: string;
  headline: string;
  summary: string;
  seoDescription?: string;
  status: string;
  repository: string;
  languages: string[];
  detail: string;
  implemented: string[];
  inProgress: string[];
  architecture: string;
  usage: { audience: string; prerequisites: string[]; firstRun: string[]; workflow: string[]; limits: string };
  developer: { prerequisites: string[]; setup: string[]; checks: string[]; docs: string[] };
  documentationUrl?: string;
  documentationLabel?: string;
  licenseStatus?: 'Apache-2.0 license file present' | 'No license file in repository';
};

export const products: Product[] = [
  {
    slug: 'atomik', name: 'atomik', category: 'Compute', navSummary: 'Compute orchestration', accent: '#4ADE80', iconLight: '/branding/products/atomik/icon-light.svg', iconDark: '/branding/products/atomik/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Workload orchestration, built from first principles.',
    summary: 'An experimental Go orchestrator for trusted Linux processes, optional OCI containers, and WASI Preview 1 workloads.',
    seoDescription: 'Explore atomik, K18Labs’ experimental Linux orchestrator for native processes and optional OCI or WASI Preview 1 workloads. Distributed operation remains gated.',
    status: 'Experimental development · Linux', repository: 'https://github.com/k18labs/atomik', languages: ['Go'],
    detail: 'The standalone daemon handles desired replicas, local-capacity scheduling, authenticated inspection, logs, stop and scaling operations, and revision rollback. It supports native processes, explicitly enabled OCI containers, and WASI Preview 1 modules. This remains experimental and is not a sandbox or production security certification.',
    implemented: ['Native, optional OCI, and WASI Preview 1 standalone runtimes with reconciliation', 'Health checks, capacity scheduling, logs, stop and scaling', 'Readiness-aware rolling deployment and revision rollback', 'Artifact import and trusted signatures for native and WASI file artifacts'],
    inProgress: ['Distributed agents and recovery behavior', 'Release gates, performance work and independent security review'],
    architecture: 'The standalone control plane persists desired state locally and reconciles it through runtime adapters. Native processes execute with host privileges; OCI support is optional. WASI Preview 1 runs inside the daemon process with an explicit guest linear-memory ceiling and restricted host calls; it is not an operating-system sandbox. Distributed agents remain limited and do not provide distributed resource enforcement or full partition recovery.',
    usage: { audience: 'Operators experimenting with trusted workloads on a Linux host.', prerequisites: ['Go toolchain pinned by go.mod; Linux recommended for runtime features.', 'A private data directory and a shell that can store the one-time administrator token.', 'Optional: Docker or Podman installed and running for explicitly enabled OCI workloads.'], firstRun: ['Run `go run ./cmd/atomik init` and save the printed ATOMIK_TOKEN securely.', 'In a second terminal, export ATOMIK_TOKEN and run `go run ./cmd/atomikd standalone`.', 'Use `atomik doctor` to inspect local readiness, then validate a manifest before deploying it.'], workflow: ['Use `atomik validate <manifest.toml>` and `atomik plan <manifest.toml>` before `atomik deploy <manifest.toml>`.', 'Inspect with `atomik atoms list`, `atomik inspect <id>`, and `atomik logs <id>`; change desired count with `atomik scale`.', 'For WASI Preview 1, import a `.wasm` file and set the required `[resources.limits].memory_bytes` guest ceiling.', 'Use `atomik stop` and `atomik rollback` for lifecycle actions; check status after each change.'], limits: 'Experimental. Native workloads run with daemon-user privileges and are not sandboxed. WASI Preview 1 has no host directory or network access, requires a guest-memory ceiling, and still shares the daemon process. OCI is opt-in and engine-managed; distributed agents and recovery gates are incomplete. Do not use it to protect hostile workloads.' },
    developer: { prerequisites: ['Go version from go.mod; Linux for Linux-specific runtime and namespace paths.'], setup: ['Clone the repository and run `go mod download`.', 'Start local daemon with `go run ./cmd/atomikd standalone` after initializing credentials.'], checks: ['Run `go test ./...`.', 'Run `go vet ./...` before submitting changes.'], docs: ['README.md', 'DESIGN.md', 'docs/README.md', 'docs/CONFIGURATION.md', 'docs/OPERATIONS.md', 'docs/TROUBLESHOOTING.md', 'CONTRIBUTING.md', 'docs/runbooks/linux-bond-provider.md'] }
  },
  {
    slug: 'vnet', name: 'vNET', category: 'Networking', navSummary: 'Virtual networking', accent: '#3B82F6', iconLight: '/branding/products/vNET/icon-light.svg', iconDark: '/branding/products/vNET/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Virtual networks with clear boundaries.',
    summary: 'A Rust networking platform for isolated Linux networks, programmable routing and default-deny policy.',
    seoDescription: 'Explore vNET, K18Labs’ Linux networking platform with isolated namespaces, default-deny firewall rules, local DNS, and cross-host networking in progress.',
    status: 'Early implementation', repository: 'https://github.com/k18labs/vNET', languages: ['Rust'],
    detail: 'The Linux v0.1 path creates isolated router and endpoint namespaces, routes traffic with default-deny nftables policy, and provides network-scoped private DNS. Overlay and identity components are progressing, but cross-host control is not complete.',
    implemented: ['Isolated Linux namespaces, routed veth links and IPv4/IPv6 forwarding', 'Default-deny TCP, UDP and ICMP policy with anti-spoof checks', 'Network-scoped UDP/TCP A and AAAA DNS for local endpoints', 'Local API with bearer authentication, revision checks and status'],
    inProgress: ['Authenticated remote agent control and cross-host reconciliation', 'Propagation of enrollment, key rotation and revocation to peers', 'Gateway/NAT enforcement and container or VM adapters'],
    architecture: 'A SQLite controller stores desired state and a local agent reconciles namespaces, routes, nftables policy and endpoint DNS. Identity and WireGuard overlay primitives exist, but identity changes are not propagated by a remote control loop and cross-host networking is not complete.',
    usage: { audience: 'Linux developers evaluating isolated local network namespaces and firewall policy.', prerequisites: ['Rust 1.88 or newer.', 'Linux with iproute2, nftables and WireGuard tools.', 'Root or equivalent capabilities for namespace and firewall operations.'], firstRun: ['Build with `cargo build --workspace --release`.', 'Validate the example with `cargo run -p vnet-cli --bin vnet -- validate examples/production.toml`.', 'Use `apply --dry-run` first; applying live configuration changes host networking and requires elevated privileges.'], workflow: ['Run `vnet status`, `vnet stats`, and `vnet doctor` to inspect controller state.', 'Keep vnetd and vnet-agent running for reconciliation and endpoint DNS.', 'Use the documented identity and API procedures for enrollment; do not assume cross-host peer propagation is complete.'], limits: 'Early implementation. Local Linux dataplane is functional; cross-host networking, identity propagation and gateway enforcement remain incomplete. Do not use to isolate production workloads.' },
    developer: { prerequisites: ['Rust 1.88+.', 'Linux networking tools and privileges for dataplane tests; Windows supports control-plane compilation only.'], setup: ['Clone and enter the repository.', 'Run `cargo build --workspace`.'], checks: ['Run `cargo test --workspace`.', 'Use Linux with required capabilities for namespace and nftables integration checks.'], docs: ['README.md', 'DESIGN.md', 'docs/README.md', 'docs/API.md', 'docs/CONFIGURATION.md', 'docs/OPERATIONS.md', 'docs/DEVELOPMENT.md', 'docs/IMPLEMENTATION_STATUS.md', 'docs/TROUBLESHOOTING.md'] }
  },
  {
    slug: 'relay', name: 'relay', category: 'Networking', navSummary: 'Reverse proxy', accent: '#2DD4BF', iconLight: '/branding/products/relay/icon-light.svg', iconDark: '/branding/products/relay/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A reverse proxy with explicit limits.',
    summary: 'A lightweight Rust proxy for HTTP/1.1, HTTP/2 and HTTP/3 traffic routed to configured upstreams.',
    seoDescription: 'Explore relay, K18Labs’ Rust reverse proxy for HTTP/1.1, HTTP/2 and HTTP/3 with configured upstream routing and bounded request handling.',
    status: 'Not a production release', repository: 'https://github.com/k18labs/relay', languages: ['Rust'],
    detail: 'Relay now supports configured HTTP/1.1, HTTP/2 and HTTP/3 ingress, verified HTTPS upstreams over HTTP/1.1, strict routing and bounded request handling. Interoperability and performance work remain open; this is not a production release.',
    implemented: ['TLS 1.3 with HTTP/1.1 and HTTP/2 over TCP plus HTTP/3 over QUIC', 'Verified HTTPS upstreams and configured host/path routing', 'Streaming bodies, connection reuse, size limits and timeouts', 'Bounded graceful shutdown and external HTTP/3 smoke runs'],
    inProgress: ['Broader protocol interoperability', 'Native-host performance characterization', 'Independent security review and verified release artifacts'],
    architecture: 'Hyper and Tokio handle TCP traffic, while Quinn and h3 carry HTTP/3 over QUIC. Configuration controls the upstream origins, host and path routes, and connection limits.',
    usage: { audience: 'Developers testing a configured reverse proxy in a controlled environment.', prerequisites: ['Rust toolchain pinned by rust-toolchain.toml.', 'A TOML configuration with explicit routes and upstreams.', 'PEM certificate and private key for TLS; the key must be readable only by the service account.'], firstRun: ['Copy `relay.example.toml` and configure listen address, TLS files, and upstream routes.', 'Check configuration using `cargo run -- check --config relay.example.toml`.', 'Start with `cargo run -- run --config relay.example.toml`; use plaintext only on loopback for local development.'], workflow: ['Send requests for a configured host/path and verify upstream behavior.', 'Review timeouts and body/connection limits for expected traffic.', 'Read protocol support and threat model docs before exposing the listener.'], limits: 'Not a production release. Interoperability and performance characterization, independent security review and verified release artifacts remain incomplete. HTTP/3 binds UDP on the configured numeric port.' },
    developer: { prerequisites: ['Rust pinned toolchain in rust-toolchain.toml.'], setup: ['Clone the repository and inspect relay.example.toml.', 'Run `cargo build --locked`.'], checks: ['Run `cargo test --locked`.', 'Run `cargo run -- check --config relay.example.toml`.'], docs: ['README.md', 'docs/README.md', 'docs/CONFIGURATION.md', 'docs/PROTOCOL_SUPPORT.md', 'docs/TESTING.md', 'docs/TROUBLESHOOTING.md', 'CONTRIBUTING.md'] }
  },
  {
    slug: 'memguard', name: 'memguard', category: 'Security', navSummary: 'Memory hardening', accent: '#F87171', iconLight: '/branding/products/memguard/icon-light.svg', iconDark: '/branding/products/memguard/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Memory protections you can inspect.',
    summary: 'A native heap hardening and diagnostics project for Windows and Linux applications.',
    seoDescription: 'Explore memguard, K18Labs’ native heap hardening and diagnostics toolkit for Windows and Linux, now at the 0.1.0 release candidate stage.',
    status: '0.1.0-rc.2', repository: 'https://github.com/k18labs/memguard', languages: ['C++20', 'Rust bindings'],
    detail: 'Memguard has a cross-platform native allocator with slab, span and guarded virtual-memory paths, C ABI integrations and bounded JSON/SARIF reporting. It remains early development; thresholds are provisional and faults are not automatically classified as heap errors.',
    implemented: ['Windows/Linux virtual-memory primitives and bounded ownership metadata', '64 KiB small-object slabs and 1 MiB medium-object spans', 'C ABI, linked application launcher and Rust bindings', 'Bounded JSON/SARIF reports, stack-frame capture and emergency error output'],
    inProgress: ['Empirical tuning of provisional pool thresholds', 'macOS support and validation', 'Independent security review and remaining release gates'],
    architecture: 'Allocation policy routes small and medium unguarded requests to fixed-capacity pools and guarded or larger allocations to dedicated mappings. Diagnostic capture is bounded; stack frames remain raw addresses and a fault notification does not establish that the fault was caused by heap corruption.',
    usage: { audience: 'Native C/C++ or Rust developers who want configurable heap hardening and diagnostics.', prerequisites: ['CMake 3.25+, Ninja and a C++20 compiler.', 'Windows or Linux x86-64/ARM64; macOS is not currently supported.', 'Applications must integrate the C ABI or supported language binding.'], firstRun: ['Download a matching platform package from the GitHub release or build with the debug CMake preset.', 'Run `memguard doctor` and `memguard capabilities` to inspect the local build.', 'Integrate the C ABI or C++ adapter and explicitly initialize the runtime before relying on configured profiles.'], workflow: ['Select a documented profile and validate its config with `memguard config validate FILE`.', 'Flush reports from the application, then inspect with `memguard report` or `memguard inspect REPORT`.', 'Benchmark representative application behavior before selecting allocator settings.'], limits: 'Early release candidate. Protection depends on platform and selected policy; thresholds are provisional. It is not a process sandbox or universal memory safety tool, and diagnostic notices do not prove fault cause.' },
    developer: { prerequisites: ['CMake 3.25+, Ninja, C++20 compiler; Rust toolchain for Rust bindings.'], setup: ['Configure with `cmake --preset debug`.', 'Build with `cmake --build --preset debug`.'], checks: ['Run `ctest --preset debug`.', 'See docs/fuzzing.md for Linux/Clang fuzzing and the platform support matrix.'], docs: ['README.md', 'DESIGN.md', 'docs/README.md', 'docs/INSTALLATION.md', 'docs/CONFIGURATION.md', 'docs/OPERATIONS.md', 'docs/api/c-abi.md', 'docs/api/cpp.md', 'docs/fuzzing.md', 'docs/platform/support-matrix.md', 'CONTRIBUTING.md'] }
  },
  {
    slug: 'seal', name: 'seal', category: 'Security', navSummary: 'Integrity and signing', accent: '#A78BFA', iconLight: '/branding/products/seal/icon-light.svg', iconDark: '/branding/products/seal/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Make integrity checks part of the workflow.',
    summary: 'An offline-first Rust tool for hashing, signing and verifying files and directory manifests.',
    seoDescription: 'Explore seal, K18Labs’ offline Rust tool for file hashing, encrypted-key signing, directory manifests and signature verification.',
    status: '1.0.0 RC · v1 release on hold', repository: 'https://github.com/k18labs/seal', languages: ['Rust'],
    detail: 'Seal supports streaming SHA-256 hashing, optional BLAKE3, Ed25519 signatures and deterministic directory manifests. Private signing keys are encrypted at rest.',
    implemented: ['File hashing, encrypted-key signing and strict manifest verification', 'Shell completions, progress reporting and read-only manifest inspection', 'Six platform release-candidate archives with SBOM and verified provenance attestations'],
    inProgress: ['Production v1 release is on hold pending a maintainer go decision', 'Further v1.1 CLI improvements and documentation'],
    architecture: 'Hashing and manifest creation work offline. A signature proves that data matches a signing key; the user still needs a trusted way to obtain and select the correct public key.',
    usage: { audience: 'Release engineers and maintainers checking file or directory integrity offline.', prerequisites: ['Rust toolchain pinned by rust-toolchain.toml, or a matching release archive.', 'For signatures, a signing key and a trusted source for the verification public key.'], firstRun: ['Build with `cargo build --release --locked` or install a platform archive.', 'Run `seal hash artifact.tar.gz` to compute the default SHA-256 digest.', 'For signing, create a key with `seal keygen --out ./keys/release` and protect its passphrase.'], workflow: ['Sign a file using `seal sign` and verify with the explicitly trusted public key.', 'For releases, create a directory manifest, sign it, and verify it against the extracted root.', 'Use `seal version` and archive verification instructions when automating CI.'], limits: 'A digest is only useful when the expected value comes from a trusted channel. A valid signature does not identify a trustworthy key by itself. The planned production v1 release is on hold.' },
    developer: { prerequisites: ['Rust toolchain in rust-toolchain.toml.'], setup: ['Clone the repository.', 'Build with `cargo build --release --locked`.'], checks: ['Run `cargo test --locked`.', 'Use `cargo build --no-default-features --locked` to check the no-BLAKE3 build.'], docs: ['README.md', 'docs/README.md', 'docs/INSTALLATION.md', 'docs/CLI.md', 'docs/TESTING.md', 'CONTRIBUTING.md'] }
  },
  {
    slug: 'k18', name: 'k18', category: 'Systems', navSummary: 'x86-64 operating system', accent: '#FB923C', iconLight: '/branding/products/k18/icon-light.svg', iconDark: '/branding/products/k18/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A tiny operating system for static sites.',
    summary: 'A 15 KB x86-64 system that boots in BIOS, UEFI or GRUB and serves bundled static files over HTTPS.',
    seoDescription: 'Explore k18, K18Labs’ compact x86-64 operating system that boots from BIOS, UEFI or GRUB and serves static websites over HTTPS.',
    status: 'Work in progress', repository: 'https://github.com/k18labs/k18', languages: ['x86-64 assembly'],
    detail: 'k18 packages a static site and certificate into a small bootable image. It supports DHCP or fixed addressing, TLS 1.3, compressed responses and a bounded HTTP subset. It is purpose-built for static serving and has no shell or general-purpose filesystem.',
    implemented: ['BIOS, UEFI and GRUB boot paths with virtio networking', 'TLS 1.3 static GET/HEAD and port 80 redirect behavior', 'DHCP or fixed addressing, compression, ETags and bounded connections', 'QEMU publishing workflow, hostile-client suite and regression tooling'],
    inProgress: ['Hardware and browser compatibility across a wider matrix', 'Ongoing network and TLS interoperability work'],
    architecture: 'The boot path brings up long mode and a virtio network interface, then serves image-bundled response bytes through its own compact network and TLS stack. The design intentionally has no writable general filesystem, shell or outbound connections.',
    usage: { audience: 'Operators who want to publish a small static site as a bootable image on compatible hardware or QEMU.', prerequisites: ['64-bit CPU with AES-NI, PCLMULQDQ, SSE4.1, BMI2, ADX and RDRAND.', 'BIOS, UEFI without Secure Boot, or GRUB; virtio-net device.', 'A static site directory and a domain name for public certificate issuance.'], firstRun: ['Build an image with `./k18 pack site/ -n example.org`.', 'Test using `./k18 run build-example.org` and open the local HTTPS address.', 'Read docs/server.md before publishing. Remote publishing rewrites the target disk and requires a rescue workflow.'], workflow: ['Repack and republish after site content or certificate changes.', 'Run `./k18 publish --if-due` from a scheduled trusted host process for certificate renewal.', 'Use DHCP by default; configure a fixed address only when required.'], limits: 'Work in progress with a bounded HTTP subset: static GET/HEAD, TLS 1.3, one site per image/server, and no shell, general filesystem, writable content, or automatic renewal. Image updates cause downtime.' },
    developer: { prerequisites: ['Linux development environment with GNU make, assembler/toolchain, QEMU and required crypto test dependencies.'], setup: ['Clone and inspect CLAUDE.md and docs/ before changing low-level code.', 'Run `make` to build the default image.'], checks: ['Run `make test` for core crypto tests.', 'Run `./measure.sh` and `tools/suite.sh` for QEMU and regression coverage; optional external suites are documented in README.'], docs: ['README.md', 'CLAUDE.md', 'docs/README.md', 'docs/server.md', 'bench/README.md'] }
  },
  {
    slug: 'k18-arm', name: 'k18-arm', category: 'Systems', navSummary: 'ARM64 boot project', accent: '#FB923C', iconLight: '/branding/products/k18-arm/icon-light.svg', iconDark: '/branding/products/k18-arm/icon-dark.svg', licenseStatus: 'No license file in repository',
    headline: 'AArch64 edition, starting with its design.',
    summary: 'A separate ARM64 bare-metal system project, currently represented by architecture documentation and implementation plans.',
    seoDescription: 'Explore the K18Labs ARM64 bare-metal system project, with UEFI, virtio networking and static HTTPS serving currently in the design and planning stage.',
    status: 'Implementation planning', repository: 'https://github.com/k18labs/k18-arm', languages: ['C and AArch64 assembly (planned)'],
    detail: 'The repository currently contains design documentation and a porting plan; it does not yet contain an EFI loader or kernel implementation. The plan targets UEFI boot on QEMU virt with virtio networking.',
    implemented: ['Architecture and verification plan'],
    inProgress: ['UEFI loader and kernel foundations', 'AArch64 networking and TLS implementation', 'QEMU boot and protocol verification'],
    architecture: 'The plan separates a small EFI loader from a freestanding kernel, with the kernel owning memory protection, timers, entropy, virtio and network protocols after handoff. No ARM64 runtime capabilities are claimed as implemented.',
    usage: { audience: 'Developers reviewing or contributing to the planned AArch64 port.', prerequisites: ['The current checkout contains design documents only; there is no runnable system.'], firstRun: ['Read docs/architecture.md and the active plan under docs/superpowers/plans/.', 'Treat future boot, network, and HTTPS descriptions as design intent.'], workflow: ['Propose interface and threat-boundary changes with explicit rationale.', 'Define reproducible acceptance evidence before claiming an implementation milestone.'], limits: 'No EFI app, kernel, build system, or test suite is present in the current checkout; no runnable user workflow can be offered.' },
    developer: { prerequisites: ['No toolchain is required to review the current design-only checkout.'], setup: ['Clone the repository and read docs/README.md.'], checks: ['There is no current build or automated test suite.', 'When source returns, add reproducible build and verification instructions with the code.'], docs: ['docs/README.md', 'docs/USAGE.md', 'docs/architecture.md', 'docs/superpowers/plans/2026-12-01-aarch64-port.md'] }
  },
  {
    slug: 'nucleus', name: 'nucleus', category: 'Systems', navSummary: 'Self-hosted backend platform', accent: '#EAB308', iconLight: '/branding/products/nucleus/icon-light.svg', iconDark: '/branding/products/nucleus/icon-dark.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A self-hosted backend, designed around clear boundaries.',
    summary: 'A proposed Go platform for authentication, structured data, object storage, realtime events, isolated functions, durable queues and secrets.',
    seoDescription: 'Explore nucleus, K18Labs’ proposed self-hosted Go backend platform. The repository currently contains a design draft, not an implementation.',
    status: 'Design phase', repository: 'https://github.com/k18labs/nucleus', languages: ['Go (planned)'],
    detail: 'The nucleus repository currently contains a design draft, not an implementation. It proposes a modular Go monolith with a standalone SQLite and local-storage profile, with PostgreSQL and S3-compatible adapters for larger installations.',
    implemented: ['Architecture and threat model draft'],
    inProgress: ['Go service and CLI foundation', 'Project-scoped identity, authorization and data APIs', 'Standalone storage and administration console'],
    architecture: 'The design places REST, gRPC and WebSocket adapters in front of shared identity, authorization and service layers. Those services are planned to use database and object-storage adapters, plus an outbox for durable jobs and realtime delivery. The design also proposes restricted WASM workers. These are planned boundaries; none are implemented yet.',
    usage: { audience: 'Teams evaluating the proposed self-hosted backend architecture.', prerequisites: ['There is no installable server or client API yet.'], firstRun: ['Read the design draft and note that it describes a proposal.', 'Use an existing backend platform for live workloads; nucleus cannot currently be deployed.'], workflow: ['Follow repository discussions and milestones for implementation progress.', 'Review the proposed standalone and larger-installation profiles in the design.'], limits: 'Design phase only. There is no implementation, installer, API endpoint, or deployable service.' },
    developer: { prerequisites: ['No language toolchain is needed to review the current design draft.'], setup: ['Clone the repository.', 'Read README.md and design.md.'], checks: ['No code or automated test suite exists yet.', 'Design contributions should state assumptions, threats and migration implications.'], docs: ['README.md', 'design.md', 'docs/README.md'] }
  }
];

export const categories: ProductCategory[] = ['Compute', 'Networking', 'Security', 'Systems'];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
