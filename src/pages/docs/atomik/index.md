---
layout: ../../../layouts/DocsLayout.astro
title: Atomik
project: atomik
description: Operator and developer documentation for the experimental Atomik workload orchestrator.
repository: https://github.com/k18labs/atomik
---

## What Atomik does

Atomik stores desired workload state and reconciles it to runtime processes. The standalone Linux path supports trusted native executables, optional OCI containers, and WASI Preview 1 modules. Artifact import stores a local file by SHA-256 digest; manifests refer to the imported path and digest so the daemon can validate the artifact before starting it.

Atomik is experimental. Native workloads run with the daemon user's privileges; cgroup resource ceilings are resource controls, not a sandbox. OCI isolation is provided by the selected engine and does not protect against a compromised host or engine. Do not use Atomik to contain hostile workloads.

## Install and start locally

Install the Go toolchain declared by `go.mod`, clone the repository, and initialize local state:

```sh
go run ./cmd/atomik init
```

The command prints a one-time administrator token. Store it in a password manager or secret store. In another terminal, export it and start the local daemon:

```sh
export ATOMIK_TOKEN='token-from-init'
go run ./cmd/atomikd standalone
```

The daemon binds to loopback by default. Plain HTTP bearer credentials are permitted only for loopback endpoints; remote management requires HTTPS. Keep the data directory restricted to the service identity. Windows daemon execution is development-only and does not support native process adoption.

## Prepare and operate a workload

Use the example manifests and CLI help in the repository for the exact manifest schema. A safe workflow is:

```sh
atomik doctor
atomik validate workload.toml
atomik plan workload.toml
atomik deploy workload.toml
atomik atoms list
atomik inspect namespace/name
atomik logs namespace/name
```

Scaling and stop operations update desired state and are reconciled asynchronously:

```sh
atomik scale namespace/name --replicas 2
atomik stop namespace/name
```

Confirm the resulting state with `inspect`. Scaling currently uses recreate behavior and can interrupt replicas. Rolling deployments wait for readiness within configured availability bounds. Rollback restores a prior spec but cannot undo external side effects.

## Artifacts and resource controls

Import local executables into the daemon's private content-addressed store with `atomik artifact import --data-dir <data-dir> ./program`; use the printed path and digest in the manifest. Imports are bounded to 1 GiB. Native and WASI artifacts can use the operator-managed trusted-key directory and Seal detached signatures. OCI signature verification is unsupported and fails closed.

`[resources]` values reserve placement capacity. `[resources.limits]` requests hard ceilings only when the required provider is available: native Linux cgroup v2 needs a delegated subtree with CPU, memory, and PID controllers enabled and `ATOMIK_CGROUP_ROOT` configured for both daemon and CLI. Atomik rejects an unavailable required limit rather than silently launching without it. Hard limits do not remove the daemon user's privileges from native code.

WASI Preview 1 modules run inside the daemon process. They receive only manifest arguments and environment values, with no host directories or network sockets; each module requires `[resources.limits].memory_bytes` between 64 KiB and 4 GiB. That ceiling applies to guest linear memory, not total daemon memory. WASI workloads stop when the daemon exits and are restarted from desired state after it returns. This restricted runtime is not an OS sandbox.

## Data, secrets, and recovery

Stop the daemon before creating a validated backup. Backups preserve desired state and credential hashes, not workload processes, logs, or secret values. Restore to a new data directory, provision secrets and artifacts again as needed, and avoid running restored desired state concurrently on the source and restored hosts.

Administrator token rotation requires the daemon to be stopped and exclusive access to the data directory. It revokes existing credentials and prints the new token once. Keep API tokens and signing secrets out of manifests, source control, and logs.

## Distributed mode and Bonds

The assignment protocol, enrollment, fencing, and stop confirmation have implementation, but the `distributed_agents` capability remains disabled until restart, partition, and recovery gates pass. Native Linux Bonds require a privileged provider and remain experimental. Follow the [Linux Bond runbook](https://github.com/k18labs/atomik/blob/main/docs/runbooks/linux-bond-provider.md); capability reports are not evidence that a boundary is enforced.

## Develop and troubleshoot

Build and run the unit suite with:

```sh
go build ./...
go test ./...
```

Start troubleshooting with `atomik doctor`, daemon readiness, and the workload's observed status. If an identity is ambiguous after restart, Atomik reports `RuntimeStateUnknown` and blocks automatic restart or unsafe signaling. Check filesystem ownership, token provisioning, cgroup delegation, artifact digest, and runtime-specific admission before retrying.

See the [repository README](https://github.com/k18labs/atomik/blob/main/README.md), [design](https://github.com/k18labs/atomik/blob/main/DESIGN.md), [artifact signature guide](https://github.com/k18labs/atomik/blob/main/docs/artifact-signatures.md), [release notes](https://github.com/k18labs/atomik/blob/main/docs/releases.md), and [contribution guide](https://github.com/k18labs/atomik/blob/main/CONTRIBUTING.md).
