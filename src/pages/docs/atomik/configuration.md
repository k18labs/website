---
layout: ../../../layouts/DocsLayout.astro
title: Atomik Configuration
project: atomik
description: Configure Atomik workload manifests, runtime options, resource requests, limits, health, and secrets.
repository: https://github.com/k18labs/atomik
---

## Configuration model

Atomik separates desired workload state from daemon runtime configuration. A workload manifest describes an atom, runtime/artifact, replicas, resources, environment, and optional health/deployment policy. The daemon starts with command-line options and an operator-managed data directory. Use `atomik validate` for a schema check and `atomik plan` to inspect the proposed change before deploy.

## Resource requests and hard limits

`[resources]` records placement requests. `[resources.limits]` is a distinct set of hard ceilings and must be greater than or equal to matching requests. Example:

```toml
[resources]
cpu_millicores = 500
memory_bytes = 268435456
pids = 32

[resources.limits]
cpu_millicores = 1000
memory_bytes = 536870912
pids = 64
```

Native Linux limits require an operator-provisioned writable cgroup v2 subtree with CPU, memory, and PID controllers delegated and enabled. Set `ATOMIK_CGROUP_ROOT` to that subtree in both the daemon and CLI environment. Atomik checks kernel support and rejects required limits when it cannot enforce them; it does not silently fall back to unconstrained execution. These controls do not sandbox native code.

## Runtime selection

Native execution is the standalone baseline and uses the daemon account's privileges. OCI is disabled unless an installed Docker or Podman executable is explicitly selected at daemon startup. Images must use a SHA-256 digest. Engine isolation is not a boundary against the host or engine. WASI Preview 1 accepts file artifacts and has a mandatory guest memory limit; it does not expose host directories or network sockets. Other WASI versions and unsupported capabilities are rejected.

## Health and rollout behavior

Native workloads support process, HTTP, and exec readiness probes with bounded timeouts and consecutive-failure thresholds. HTTP checks require absolute HTTP(S) URLs, reject redirects, and accept only 2xx. Exec checks use an absolute executable path without a shell but run with daemon-user privileges. OCI currently supports process checks only. Rolling deployments wait for replacements to become ready and honor `deployment.max_unavailable`; scaling uses recreate behavior and can cause downtime. Automatic rollback cannot reverse external side effects.

## Secrets and trust

Store secret values with `atomik secret set` and reference the returned `secret://` identifier from the manifest. Secret files are local to a data directory and are not included in backups. Names are immutable; rotate by provisioning a new secret name and updating the manifest. Native/WASI artifact signature verification is configured from an operator-managed public-key directory. OCI signature verification is unsupported. Follow [artifact signatures](https://github.com/k18labs/atomik/blob/main/docs/artifact-signatures.md) for exact trust setup.
