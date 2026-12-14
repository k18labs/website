---
layout: ../../../layouts/DocsLayout.astro
title: Atomik Security Boundaries
project: atomik
description: Understand Atomik credentials, artifact trust, native execution, OCI, WASI, and distributed capability limits.
repository: https://github.com/k18labs/atomik
---

## Security posture

Atomik is experimental and is not a security boundary for hostile workloads. The standalone daemon controls processes and desired state, but native workloads inherit the daemon account's host privileges. Resource ceilings reduce resource consumption when supported; they do not turn native process supervision into a sandbox.

## Credentials and listeners

The daemon binds to loopback by default. Plain HTTP bearer credentials are allowed only on loopback; remote management requires HTTPS. Keep the administrator token in a secret store, restrict the data directory, and do not expose management ports directly to untrusted networks. Readiness endpoints return generic state and do not replace authenticated management APIs.

## Artifact verification

Content-addressed import records SHA-256 bytes but does not by itself establish publisher identity. Native and WASI artifacts may require detached Seal v1 signatures. The trusted public key directory is supplied by the operator and must not be populated from the same untrusted artifact source. Native execution verifies the admitted bytes again at launch. OCI signature verification is unsupported and fails closed.

## Runtime boundaries

OCI support is opt-in and engine-managed: it uses a read-only root, drops Linux capabilities, disables privilege escalation, and disables networking. This does not protect against a compromised host or container engine. Unsupported mandatory controls fail admission; capability reports alone are not proof of enforcement.

WASI Preview 1 runs inside the daemon process, without host directories or network sockets. The memory limit covers guest linear memory, not total daemon memory. A daemon restart stops the guest. It is a constrained runtime interface, not an operating-system sandbox.

Distributed assignments use authentication, fencing, and stop confirmation, but release gates for restart, partitions, and recovery are incomplete. Do not assume takeover is safe after a lease expires. Bonds require privileged Linux capabilities and remain experimental; the shared-kernel provider is not a boundary against host compromise.

## Reporting issues

Do not include tokens, private keys, secret values, sensitive manifests, or customer workload data in bug reports. Follow the repository [security policy](https://github.com/k18labs/atomik/blob/main/SECURITY.md) for vulnerability reports.
