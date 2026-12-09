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
  status: string;
  repository: string;
  languages: string[];
  detail: string;
  implemented: string[];
  inProgress: string[];
  architecture: string;
  documentationUrl?: string;
  documentationLabel?: string;
};

export const products: Product[] = [
  {
    slug: 'atomik', name: 'atomik', category: 'Compute', navSummary: 'Compute orchestration', accent: '#4ADE80', icon: '/branding/products/atomik/icon.svg',
    headline: 'Workload orchestration, built from first principles.',
    summary: 'A proposed security-first orchestrator for native programs and other workloads, designed to start on one Linux machine.',
    status: 'Under active development', repository: 'https://github.com/k18labs/atomik', languages: ['Go'],
    detail: 'atomik is being bootstrapped from its design. Its direction is a small, standalone control plane with declarative state and explicit security boundaries. The project does not claim Kubernetes compatibility or production security certification.',
    implemented: ['Repository and architecture specification'],
    inProgress: ['Single-node native workload lifecycle', 'Durable state and reconciliation', 'Runtime adapters for OCI and WebAssembly'],
    architecture: 'The design starts with a local controller and durable desired state. Runtime adapters are planned behind a narrow boundary, so the first useful system can run without a remote database or K18Labs service.'
  },
  {
    slug: 'vnet', name: 'vNET', category: 'Networking', navSummary: 'Virtual networking', accent: '#3B82F6', icon: '/branding/products/vNET/icon.svg',
    headline: 'Virtual networks with clear boundaries.',
    summary: 'A Rust networking platform for isolated Linux networks, programmable routing and default-deny policy.',
    status: 'Early implementation', repository: 'https://github.com/k18labs/vNET', languages: ['Rust'],
    detail: 'The local Linux dataplane creates a private router namespace for each network, isolates endpoints in their own namespaces, and applies configured TCP, UDP and ICMP policy with nftables.',
    implemented: ['Local Linux namespaces and routed virtual Ethernet links', 'Default-deny firewall policy', 'Configuration validation and local API'],
    inProgress: ['Cross-host encrypted overlays', 'Node enrollment and management authentication', 'Private DNS and gateways'],
    architecture: 'A local controller stores desired state. An agent reconciles that state into per-network namespaces and firewall rules. Cross-host routing, enrollment and private DNS remain incomplete.'
  },
  {
    slug: 'relay', name: 'relay', category: 'Networking', navSummary: 'Reverse proxy', accent: '#2DD4BF', icon: '/branding/products/relay/icon.svg',
    headline: 'A reverse proxy with explicit limits.',
    summary: 'A lightweight Rust proxy for HTTP/1.1, HTTP/2 and HTTP/3 traffic routed to configured upstreams.',
    status: 'Not a production release', repository: 'https://github.com/k18labs/relay', languages: ['Rust'],
    detail: 'Relay supports inbound HTTP/1.1 and HTTP/2 over TCP/TLS and HTTP/3 over QUIC/TLS. Upstream requests currently use HTTP/1.1, and routes are limited to configured origins.',
    implemented: ['TLS 1.3 and protocol routing', 'Verified HTTPS upstreams', 'Request limits, timeouts and bounded shutdown'],
    inProgress: ['Broader protocol interoperability', 'Native-host performance characterization', 'Independent security review and release artifacts'],
    architecture: 'Hyper and Tokio handle TCP traffic, while Quinn and h3 carry HTTP/3 over QUIC. Configuration controls the upstream origins, host and path routes, and connection limits.'
  },
  {
    slug: 'memguard', name: 'memguard', category: 'Security', navSummary: 'Memory hardening', accent: '#F87171', icon: '/branding/products/memguard/icon.svg',
    headline: 'Memory protections you can inspect.',
    summary: 'A native heap hardening and diagnostics project for Windows and Linux applications.',
    status: 'Early development', repository: 'https://github.com/k18labs/memguard', languages: ['C++20'],
    detail: 'Memguard is an in-process hardening aid, not a sandbox and not a promise of universal memory safety. Protection coverage depends on policy and platform capabilities.',
    implemented: ['Virtual-memory primitives for Windows and Linux', 'Guarded allocation runtime and C ABI', 'Configuration validation and bounded diagnostics'],
    inProgress: ['Small-object slabs and medium-object spans', 'Complete CLI/report workflow', 'Release validation and additional adapters'],
    architecture: 'The current allocator maps memory per allocation and places bounded ownership metadata alongside diagnostics. The planned allocator tiers are not yet complete.'
  },
  {
    slug: 'seal', name: 'seal', category: 'Security', navSummary: 'Integrity and signing', accent: '#A78BFA', icon: '/branding/products/seal/icon.svg',
    headline: 'Make integrity checks part of the workflow.',
    summary: 'An offline-first Rust tool for hashing, signing and verifying files and directory manifests.',
    status: '1.0 release candidate', repository: 'https://github.com/k18labs/seal', languages: ['Rust'],
    detail: 'Seal supports streaming SHA-256 hashing, optional BLAKE3, Ed25519 signatures and deterministic directory manifests. Private signing keys are encrypted at rest.',
    implemented: ['File hashing and encrypted-key signing', 'Strict signed-manifest verification', 'CLI and JSON output'],
    inProgress: ['Final v1 release review'],
    architecture: 'Hashing and manifest creation work offline. A signature proves that data matches a signing key; the user still needs a trusted way to obtain and select the correct public key.'
  },
  {
    slug: 'k18', name: 'k18', category: 'Systems', navSummary: 'x86-64 operating system', accent: '#FB923C', icon: '/branding/products/k18/icon.svg',
    headline: 'A tiny operating system for static sites.',
    summary: 'An x86-64 system written in assembly that serves static files over HTTPS with a compact, purpose-built stack.',
    status: 'Work in progress', repository: 'https://github.com/k18labs/k18', languages: ['x86-64 assembly'],
    detail: 'k18 boots as a small standalone system with virtio networking, TCP, TLS 1.3 and an HTTP subset suited to static content. A site and its certificate are packaged into the disk image.',
    implemented: ['BIOS, UEFI and GRUB boot paths', 'Static GET and HEAD responses', 'QEMU and network regression tooling'],
    inProgress: ['Ongoing network and browser compatibility work'],
    architecture: 'The boot path enters long mode and brings up a virtio network interface. A minimal TCP and TLS stack serves image-bundled files; the system does not include a general-purpose filesystem or shell.'
  },
  {
    slug: 'k18-arm', name: 'k18-arm', category: 'Systems', navSummary: 'ARM64 boot project', accent: '#FB923C', icon: '/branding/products/k18-arm/icon.svg',
    headline: 'Taking the k18 approach to ARM64.',
    summary: 'An early AArch64 restart with a hand-written UEFI boot seed and a roadmap toward k18 parity.',
    status: 'Early development', repository: 'https://github.com/k18labs/k18-arm', languages: ['AArch64 assembly'],
    detail: 'The project starts with the architecture-specific boot path. It is separate from the x86-64 k18 system, and broad feature parity is a roadmap goal rather than a current capability.',
    implemented: ['AArch64 UEFI boot seed'],
    inProgress: ['Boot and platform foundations', 'A staged path toward k18 feature parity'],
    architecture: 'The initial work establishes an AArch64 UEFI entry point. Networking, TLS and static serving are not presented as completed ARM features.'
  },
  {
    slug: 'nucleus', name: 'nucleus', category: 'Systems', navSummary: 'Self-hosted backend platform', accent: '#EAB308', icon: '/branding/products/nucleus/icon.svg',
    headline: 'A self-hosted backend, designed around clear boundaries.',
    summary: 'A proposed Go platform for authentication, structured data, object storage, realtime events, isolated functions, durable queues and secrets.',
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
