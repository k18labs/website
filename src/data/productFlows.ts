export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  label: string;
  detail?: string;
  status?: 'planned' | 'design';
};

export type DiagramEdge = { from: string; to: string };
export type DiagramLane = { label: string; x: number; y: number };
export type DiagramPath = { label: string; nodes: string[] };

export type ProductFlow = {
  width: number;
  height: number;
  intro: string;
  note?: string;
  lanes?: DiagramLane[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  mobilePaths: DiagramPath[];
};

const chain = (ids: string[]): DiagramEdge[] =>
  ids.slice(0, -1).map((from, index) => ({ from, to: ids[index + 1] }));

export const productFlows: Record<string, ProductFlow> = {
  atomik: {
    width: 1200, height: 260,
    intro: 'The standalone daemon authenticates a local operator, stores an admitted deployment, and reconciles native processes.',
    note: 'The native runtime starts trusted host processes; it is not a sandbox. OCI, WASI, and distributed agents are not available in the current code.',
    nodes: [
      { id: 'cli', x: 25, y: 94, label: 'atomik CLI', detail: 'validate · plan · deploy' },
      { id: 'api', x: 260, y: 94, label: 'Loopback API', detail: 'bearer authentication' },
      { id: 'state', x: 495, y: 94, label: 'Admission + SQLite', detail: 'strict spec · revision' },
      { id: 'controller', x: 730, y: 94, label: 'Controller + scheduler', detail: 'reconcile desired replicas' },
      { id: 'runtime', x: 965, y: 94, label: 'Native runtime', detail: 'trusted host process' }
    ],
    edges: chain(['cli', 'api', 'state', 'controller', 'runtime']),
    mobilePaths: [{ label: 'Standalone workload path', nodes: ['atomik CLI', 'Loopback API', 'Admission + SQLite', 'Controller + scheduler', 'Native runtime'] }]
  },
  vnet: {
    width: 1220, height: 420,
    intro: 'vNET records local network intent, then reconciles Linux namespaces, virtual links, routing, and firewall policy.',
    note: 'vNET creates each network with Linux namespaces and per-endpoint veth pairs. Routing stays inside the configured network; endpoints have no default route.',
    lanes: [{ label: 'CONTROL PATH', x: 25, y: 30 }, { label: 'PACKET PATH', x: 25, y: 226 }],
    nodes: [
      { id: 'cli', x: 25, y: 52, label: 'vnet CLI / API', detail: 'apply · endpoint changes' },
      { id: 'store', x: 265, y: 52, label: 'SQLite controller', detail: 'desired state · addresses' },
      { id: 'agent', x: 505, y: 52, label: 'Agent / CLI apply', detail: 'periodic or immediate reconcile' },
      { id: 'dataplane', x: 745, y: 52, label: 'Linux dataplane', detail: 'namespaces · routes · nftables' },
      { id: 'endpoint', x: 25, y: 250, label: 'Endpoint namespace', detail: 'workload traffic' },
      { id: 'veth', x: 265, y: 250, label: 'Point-to-point veth', detail: 'private link to router' },
      { id: 'router', x: 505, y: 250, label: 'Router namespace', detail: 'isolated forwarding' },
      { id: 'firewall', x: 745, y: 250, label: 'nftables policy', detail: 'deny first · allow rules' },
      { id: 'allow', x: 985, y: 174, label: 'Configured flow', detail: 'TCP · UDP · ICMP' },
      { id: 'drop', x: 985, y: 318, label: 'Unmatched traffic', detail: 'dropped by default' }
    ],
    edges: [
      ...chain(['cli', 'store', 'agent', 'dataplane']),
      ...chain(['endpoint', 'veth', 'router', 'firewall']),
      { from: 'firewall', to: 'allow' }, { from: 'firewall', to: 'drop' }
    ],
    mobilePaths: [
      { label: 'Control path', nodes: ['vnet CLI / API', 'SQLite controller', 'vnet-agent or immediate CLI apply', 'Linux dataplane'] },
      { label: 'Packet path', nodes: ['Endpoint namespace', 'Point-to-point veth', 'Router namespace', 'nftables policy', 'Configured flow or default drop'] }
    ]
  },
  relay: {
    width: 1220, height: 330,
    intro: 'Relay accepts supported HTTP protocols, selects an explicitly configured route, and connects to that route’s origin.',
    note: 'Upstream requests use HTTP/1.1. The destination comes from validated configuration, not from a client supplied URL.',
    nodes: [
      { id: 'client', x: 25, y: 129, label: 'Client', detail: 'HTTP request' },
      { id: 'tcp', x: 265, y: 48, label: 'TCP listener', detail: 'HTTP/1.1 · HTTP/2 with TLS' },
      { id: 'quic', x: 265, y: 230, label: 'QUIC listener', detail: 'HTTP/3 with TLS' },
      { id: 'route', x: 505, y: 129, label: 'Route selection', detail: 'normalized host · longest path' },
      { id: 'origin', x: 745, y: 129, label: 'Configured origin', detail: 'fixed by route configuration' },
      { id: 'upstream', x: 985, y: 129, label: 'Upstream connector', detail: 'HTTP/1.1 · verified HTTPS' }
    ],
    edges: [
      { from: 'client', to: 'tcp' }, { from: 'client', to: 'quic' },
      { from: 'tcp', to: 'route' }, { from: 'quic', to: 'route' },
      ...chain(['route', 'origin', 'upstream'])
    ],
    mobilePaths: [
      { label: 'TCP path', nodes: ['Client', 'TCP listener: HTTP/1.1 or HTTP/2 with TLS', 'Route selection', 'Configured origin', 'Verified HTTPS upstream over HTTP/1.1'] },
      { label: 'HTTP/3 path', nodes: ['Client', 'QUIC listener: HTTP/3 with TLS', 'Route selection', 'Configured origin', 'Verified HTTPS upstream over HTTP/1.1'] }
    ]
  },
  memguard: {
    width: 1480, height: 390,
    intro: 'Application allocations enter through the native API and take a slab or virtual-memory path according to size, alignment, and guard policy.',
    note: 'Both paths update allocation metadata and bounded diagnostics. Applications can explicitly flush events into JSON or SARIF reports.',
    nodes: [
      { id: 'app', x: 20, y: 157, label: 'Native application', detail: 'C · C++ · Rust' },
      { id: 'abi', x: 260, y: 157, label: 'C ABI / adapters', detail: 'allocate · resize · free' },
      { id: 'policy', x: 500, y: 157, label: 'Allocator + policy', detail: 'size · alignment · guards' },
      { id: 'small', x: 760, y: 55, label: 'Small unguarded', detail: 'up to 2 KiB · alignment ≤64' },
      { id: 'slab', x: 1000, y: 55, label: '64 KiB slabs', detail: 'fixed-capacity size classes' },
      { id: 'large', x: 760, y: 260, label: 'Guarded / larger', detail: 'or over-aligned request' },
      { id: 'mapping', x: 1000, y: 260, label: 'Virtual memory', detail: 'OS mapping · guard pages' },
      { id: 'metadata', x: 1240, y: 157, label: 'Metadata + events', detail: 'ownership · stats · trace' }
    ],
    edges: [
      ...chain(['app', 'abi', 'policy']),
      { from: 'policy', to: 'small' }, { from: 'small', to: 'slab' }, { from: 'slab', to: 'metadata' },
      { from: 'policy', to: 'large' }, { from: 'large', to: 'mapping' }, { from: 'mapping', to: 'metadata' }
    ],
    mobilePaths: [
      { label: 'Small unguarded request', nodes: ['Native application', 'C ABI / adapters', 'Allocator + policy', '64 KiB slab', 'Metadata + events'] },
      { label: 'Guarded, larger, or over-aligned request', nodes: ['Native application', 'C ABI / adapters', 'Allocator + policy', 'OS virtual-memory mapping', 'Metadata + events'] }
    ]
  },
  seal: {
    width: 1000, height: 455,
    intro: 'Seal hashes files or builds deterministic directory manifests; signing and verification are separate offline operations.',
    note: 'Verification checks data against the supplied public key. A valid signature does not establish that the key itself is trusted.',
    lanes: [{ label: 'CREATE / SIGN', x: 25, y: 30 }, { label: 'VERIFY', x: 25, y: 235 }],
    nodes: [
      { id: 'source', x: 25, y: 55, label: 'File / directory', detail: 'selected local input' },
      { id: 'hash', x: 265, y: 55, label: 'Stream hash', detail: 'SHA-256 · BLAKE3 for hash command' },
      { id: 'manifest', x: 505, y: 55, label: 'Digest / manifest', detail: 'sorted canonical file entries' },
      { id: 'sign', x: 745, y: 55, label: 'Optional Ed25519 sign', detail: 'encrypted private key' },
      { id: 'record', x: 745, y: 165, label: 'Signature record', detail: 'file or manifest signature' },
      { id: 'verify-source', x: 25, y: 265, label: 'Artifact / directory', detail: 'content to verify' },
      { id: 'recompute', x: 265, y: 265, label: 'Recompute digest', detail: 'or rebuild manifest' },
      { id: 'key', x: 505, y: 365, label: 'Signature + public key', detail: 'key selected by operator' },
      { id: 'verify', x: 505, y: 265, label: 'Verify signature', detail: 'compare content and signature' },
      { id: 'result', x: 745, y: 265, label: 'Result', detail: 'valid · mismatch · error' }
    ],
    edges: [
      ...chain(['source', 'hash', 'manifest', 'sign', 'record']),
      ...chain(['verify-source', 'recompute', 'verify', 'result']),
      { from: 'key', to: 'verify' }
    ],
    mobilePaths: [
      { label: 'Create and sign', nodes: ['File / directory', 'Stream hash', 'Digest / canonical manifest', 'Optional Ed25519 signature using encrypted key'] },
      { label: 'Verify', nodes: ['Artifact / directory + signature + selected public key', 'Recompute digest / manifest', 'Verify signature', 'Valid, mismatch, or error'] }
    ]
  },
  k18: {
    width: 1360, height: 280,
    intro: 'A packed image boots the small system, brings up a network device, then serves its bundled files over a limited HTTP/TLS stack.',
    note: 'The server handles static GET and HEAD requests from image-bundled files; it has no general-purpose filesystem or shell.',
    nodes: [
      { id: 'image', x: 20, y: 100, label: 'Packed disk image', detail: 'system · site · certificate' },
      { id: 'firmware', x: 285, y: 100, label: 'BIOS / UEFI / GRUB', detail: 'load and transfer control' },
      { id: 'nic', x: 550, y: 100, label: 'Virtio NIC + DHCP', detail: 'or configured address' },
      { id: 'stack', x: 815, y: 100, label: 'ARP / IP / TCP + TLS', detail: 'TLS 1.3 server' },
      { id: 'http', x: 1080, y: 100, label: 'HTTP GET / HEAD', detail: 'return embedded file' }
    ],
    edges: chain(['image', 'firmware', 'nic', 'stack', 'http']),
    mobilePaths: [{ label: 'Boot and request path', nodes: ['Packed disk image', 'BIOS / UEFI / GRUB', 'Virtio NIC + DHCP', 'ARP / IP / TCP + TLS 1.3', 'HTTP GET / HEAD from embedded files'] }]
  },
  'k18-arm': {
    width: 1360, height: 280,
    intro: 'The repository contains an AArch64 UEFI architecture document describing a planned boot and static serving path.',
    note: 'Design only: this repository currently contains architecture documentation, not loader or kernel implementation source.',
    nodes: [
      { id: 'uefi', x: 20, y: 100, label: 'UEFI firmware', detail: 'planned boot start', status: 'design' },
      { id: 'loader', x: 285, y: 100, label: 'EFI loader', detail: 'memory map · device tree', status: 'design' },
      { id: 'handoff', x: 550, y: 100, label: 'Kernel handoff', detail: 'exit boot services', status: 'design' },
      { id: 'network', x: 815, y: 100, label: 'Virtio + network stack', detail: 'DHCP · IPv4 · TCP', status: 'planned' },
      { id: 'server', x: 1080, y: 100, label: 'TLS + static HTTP', detail: 'goal from the design spec', status: 'planned' }
    ],
    edges: chain(['uefi', 'loader', 'handoff', 'network', 'server']),
    mobilePaths: [{ label: 'Proposed AArch64 path', nodes: ['UEFI firmware', 'EFI loader', 'Kernel handoff', 'Planned virtio and network stack', 'Planned TLS and static HTTP'] }]
  }
};
