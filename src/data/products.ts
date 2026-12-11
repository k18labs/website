export type ProductCategory = 'Compute' | 'Networking' | 'Security' | 'Systems';
export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  navSummary: string;
  accent: string;
  icon: string;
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
  documentationUrl?: string;
  documentationLabel?: string;
  licenseStatus?: 'Apache-2.0 license file present' | 'No license file in repository';
};

export const products: Product[] = [
  {
    slug: 'atomik', name: 'atomik', category: 'Compute', navSummary: 'Compute orchestration', accent: '#4ADE80', icon: '/branding/products/atomik/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Workload orchestration, built from first principles.',
    summary: 'An experimental Go orchestrator that reconciles native processes and optional OCI containers on Linux, with WASI support developing.',
    seoDescription: 'Explore atomik, K18Labs’ experimental Linux workload orchestrator for native processes and optional OCI containers, with WASI and distributed capabilities in development.',
    status: 'Experimental development · Linux', repository: 'https://github.com/k18labs/atomik', languages: ['Go'],
    detail: 'The standalone daemon now handles desired replicas, local-capacity scheduling, authenticated inspection, logs, stop and scaling operations, and revision rollback. Native processes and explicitly enabled OCI containers are supported; this remains experimental and is not a sandbox or production security certification.',
    implemented: ['Native and OCI standalone runtimes with reconciliation', 'Health checks, capacity scheduling, logs, stop and scaling', 'Readiness-aware rolling deployment and revision rollback', 'Artifact import and trusted signatures for native and WASI file artifacts'],
    inProgress: ['WASI Preview 1 execution runtime', 'Distributed agents and recovery behavior', 'Release gates, performance work and independent security review'],
    architecture: 'The standalone control plane persists desired state locally and reconciles it through runtime adapters. Native processes execute with host privileges; OCI support is optional. WASI work is progressing, while distributed agents remain limited and do not provide distributed resource enforcement or full partition recovery.'
  },
  {
    slug: 'vnet', name: 'vNET', category: 'Networking', navSummary: 'Virtual networking', accent: '#3B82F6', icon: '/branding/products/vNET/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Virtual networks with clear boundaries.',
    summary: 'A Rust networking platform for isolated Linux networks, programmable routing and default-deny policy.',
    seoDescription: 'Explore vNET, K18Labs’ Linux networking platform with isolated namespaces, default-deny firewall rules, local DNS, and cross-host networking in progress.',
    status: 'Early implementation', repository: 'https://github.com/k18labs/vNET', languages: ['Rust'],
    detail: 'The Linux v0.1 path creates isolated router and endpoint namespaces, routes traffic with default-deny nftables policy, and provides network-scoped private DNS. Overlay and identity components are progressing, but cross-host control is not complete.',
    implemented: ['Isolated Linux namespaces, routed veth links and IPv4/IPv6 forwarding', 'Default-deny TCP, UDP and ICMP policy with anti-spoof checks', 'Network-scoped UDP/TCP A and AAAA DNS for local endpoints', 'Local API with bearer authentication, revision checks and status'],
    inProgress: ['Authenticated remote agent control and cross-host reconciliation', 'Propagation of enrollment, key rotation and revocation to peers', 'Gateway/NAT enforcement and container or VM adapters'],
    architecture: 'A SQLite controller stores desired state and a local agent reconciles namespaces, routes, nftables policy and endpoint DNS. Identity and WireGuard overlay primitives exist, but identity changes are not propagated by a remote control loop and cross-host networking is not complete.'
  },
  {
    slug: 'relay', name: 'relay', category: 'Networking', navSummary: 'Reverse proxy', accent: '#2DD4BF', icon: '/branding/products/relay/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A reverse proxy with explicit limits.',
    summary: 'A lightweight Rust proxy for HTTP/1.1, HTTP/2 and HTTP/3 traffic routed to configured upstreams.',
    seoDescription: 'Explore relay, K18Labs’ Rust reverse proxy for HTTP/1.1, HTTP/2 and HTTP/3 with configured upstream routing and bounded request handling.',
    status: 'Not a production release', repository: 'https://github.com/k18labs/relay', languages: ['Rust'],
    detail: 'Relay now supports configured HTTP/1.1, HTTP/2 and HTTP/3 ingress, verified HTTPS upstreams over HTTP/1.1, strict routing and bounded request handling. Interoperability and performance work remain open; this is not a production release.',
    implemented: ['TLS 1.3 with HTTP/1.1 and HTTP/2 over TCP plus HTTP/3 over QUIC', 'Verified HTTPS upstreams and configured host/path routing', 'Streaming bodies, connection reuse, size limits and timeouts', 'Bounded graceful shutdown and external HTTP/3 smoke runs'],
    inProgress: ['Broader protocol interoperability', 'Native-host performance characterization', 'Independent security review and verified release artifacts'],
    architecture: 'Hyper and Tokio handle TCP traffic, while Quinn and h3 carry HTTP/3 over QUIC. Configuration controls the upstream origins, host and path routes, and connection limits.'
  },
  {
    slug: 'memguard', name: 'memguard', category: 'Security', navSummary: 'Memory hardening', accent: '#F87171', icon: '/branding/products/memguard/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Memory protections you can inspect.',
    summary: 'A native heap hardening and diagnostics project for Windows and Linux applications.',
    seoDescription: 'Explore memguard, K18Labs’ native heap hardening and diagnostics toolkit for Windows and Linux, now at the 0.1.0 release candidate stage.',
    status: '0.1.0-rc.2', repository: 'https://github.com/k18labs/memguard', languages: ['C++20', 'Rust bindings'],
    detail: 'Memguard has a cross-platform native allocator with slab, span and guarded virtual-memory paths, C ABI integrations and bounded JSON/SARIF reporting. It remains early development; thresholds are provisional and faults are not automatically classified as heap errors.',
    implemented: ['Windows/Linux virtual-memory primitives and bounded ownership metadata', '64 KiB small-object slabs and 1 MiB medium-object spans', 'C ABI, linked application launcher and Rust bindings', 'Bounded JSON/SARIF reports, stack-frame capture and emergency error output'],
    inProgress: ['Empirical tuning of provisional pool thresholds', 'macOS support and validation', 'Independent security review and remaining release gates'],
    architecture: 'Allocation policy routes small and medium unguarded requests to fixed-capacity pools and guarded or larger allocations to dedicated mappings. Diagnostic capture is bounded; stack frames remain raw addresses and a fault notification does not establish that the fault was caused by heap corruption.'
  },
  {
    slug: 'seal', name: 'seal', category: 'Security', navSummary: 'Integrity and signing', accent: '#A78BFA', icon: '/branding/products/seal/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'Make integrity checks part of the workflow.',
    summary: 'An offline-first Rust tool for hashing, signing and verifying files and directory manifests.',
    seoDescription: 'Explore seal, K18Labs’ offline Rust tool for file hashing, encrypted-key signing, directory manifests and signature verification.',
    status: '1.0.0 RC · v1 release on hold', repository: 'https://github.com/k18labs/seal', languages: ['Rust'],
    detail: 'Seal supports streaming SHA-256 hashing, optional BLAKE3, Ed25519 signatures and deterministic directory manifests. Private signing keys are encrypted at rest.',
    implemented: ['File hashing, encrypted-key signing and strict manifest verification', 'Shell completions, progress reporting and read-only manifest inspection', 'Six platform release-candidate archives with SBOM and verified provenance attestations'],
    inProgress: ['Production v1 release is on hold pending a maintainer go decision', 'Further v1.1 CLI improvements and documentation'],
    architecture: 'Hashing and manifest creation work offline. A signature proves that data matches a signing key; the user still needs a trusted way to obtain and select the correct public key.'
  },
  {
    slug: 'k18', name: 'k18', category: 'Systems', navSummary: 'x86-64 operating system', accent: '#FB923C', icon: '/branding/products/k18/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A tiny operating system for static sites.',
    summary: 'A 15 KB x86-64 system that boots in BIOS, UEFI or GRUB and serves bundled static files over HTTPS.',
    seoDescription: 'Explore k18, K18Labs’ compact x86-64 operating system that boots from BIOS, UEFI or GRUB and serves static websites over HTTPS.',
    status: 'Work in progress', repository: 'https://github.com/k18labs/k18', languages: ['x86-64 assembly'],
    detail: 'k18 packages a static site and certificate into a small bootable image. It supports DHCP or fixed addressing, TLS 1.3, compressed responses and a bounded HTTP subset. It is purpose-built for static serving and has no shell or general-purpose filesystem.',
    implemented: ['BIOS, UEFI and GRUB boot paths with virtio networking', 'TLS 1.3 static GET/HEAD and port 80 redirect behavior', 'DHCP or fixed addressing, compression, ETags and bounded connections', 'QEMU publishing workflow, hostile-client suite and regression tooling'],
    inProgress: ['Hardware and browser compatibility across a wider matrix', 'Ongoing network and TLS interoperability work'],
    architecture: 'The boot path brings up long mode and a virtio network interface, then serves image-bundled response bytes through its own compact network and TLS stack. The design intentionally has no writable general filesystem, shell or outbound connections.'
  },
  {
    slug: 'k18-arm', name: 'k18-arm', category: 'Systems', navSummary: 'ARM64 boot project', accent: '#FB923C', icon: '/branding/products/k18-arm/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'AArch64 edition, starting with its design.',
    summary: 'A separate ARM64 bare-metal system project, currently represented by architecture documentation and implementation plans.',
    seoDescription: 'Explore the K18Labs ARM64 bare-metal system project, with UEFI, virtio networking and static HTTPS serving currently in the design and planning stage.',
    status: 'Implementation planning', repository: 'https://github.com/k18labs/k18-arm', languages: ['C and AArch64 assembly (planned)'],
    detail: 'The repository currently contains design documentation and a porting plan; it does not yet contain an EFI loader or kernel implementation. The plan targets UEFI boot on QEMU virt with virtio networking.',
    implemented: ['Architecture and verification plan'],
    inProgress: ['UEFI loader and kernel foundations', 'AArch64 networking and TLS implementation', 'QEMU boot and protocol verification'],
    architecture: 'The plan separates a small EFI loader from a freestanding kernel, with the kernel owning memory protection, timers, entropy, virtio and network protocols after handoff. No ARM64 runtime capabilities are claimed as implemented.'
  },
  {
    slug: 'nucleus', name: 'nucleus', category: 'Systems', navSummary: 'Self-hosted backend platform', accent: '#EAB308', icon: '/branding/products/nucleus/icon.svg', licenseStatus: 'Apache-2.0 license file present',
    headline: 'A self-hosted backend, designed around clear boundaries.',
    summary: 'A proposed Go platform for authentication, structured data, object storage, realtime events, isolated functions, durable queues and secrets.',
    seoDescription: 'Explore nucleus, K18Labs’ proposed self-hosted Go backend platform. The repository currently contains a design draft, not an implementation.',
    status: 'Design phase', repository: 'https://github.com/k18labs/nucleus', languages: ['Go (planned)'],
    detail: 'The nucleus repository currently contains a design draft, not an implementation. It proposes a modular Go monolith with a standalone SQLite and local-storage profile, with PostgreSQL and S3-compatible adapters for larger installations.',
    implemented: ['Architecture and threat model draft'],
    inProgress: ['Go service and CLI foundation', 'Project-scoped identity, authorization and data APIs', 'Standalone storage and administration console'],
    architecture: 'The design places REST, gRPC and WebSocket adapters in front of shared identity, authorization and service layers. Those services are planned to use database and object-storage adapters, plus an outbox for durable jobs and realtime delivery. The design also proposes restricted WASM workers. These are planned boundaries; none are implemented yet.'
  }
];

export const categories: ProductCategory[] = ['Compute', 'Networking', 'Security', 'Systems'];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
