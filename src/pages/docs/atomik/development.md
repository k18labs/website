---
layout: ../../../layouts/DocsLayout.astro
title: Atomik Development
project: atomik
description: Build, test, and contribute to the Atomik Go codebase.
repository: https://github.com/k18labs/atomik
---

## Toolchain and local build

Install the Go version specified in `go.mod`. From the repository root:

```sh
go mod download
go build ./...
go test ./...
go vet ./...
```

Linux is the target runtime platform. Cross-platform compilation of tools does not imply runtime support. Privileged provider and namespace paths need Linux capabilities and should be tested in disposable environments.

## Test layers

The normal Go suite exercises package behavior without requiring external services. Optional integration checks are separately tagged or script-driven. Etcd integration uses a real quorum and needs operator-controlled TLS endpoints and certificates; the local Compose fixture exercises the store implementation, not assignment-level HA. Read the test description before interpreting a passing backend test as a distributed workload guarantee.

Scheduler benchmarks are deterministic harness workloads, not production capacity commitments. Record the command, commit, host, Go version, and workload parameters when comparing results.

## Change workflow

Keep code and docs aligned. For a runtime change, add focused regression coverage, update README current status, update the relevant operator guide, and add release notes when user-visible behavior changes. State platform scope, privileges, failure behavior, and any unsupported provider combination.

Review [contribution guidance](https://github.com/k18labs/atomik/blob/main/CONTRIBUTING.md), [design gates](https://github.com/k18labs/atomik/blob/main/DESIGN.md), and the [documentation index](https://github.com/k18labs/atomik/blob/main/docs/README.md). Never label a capability supported based only on a design milestone or control-plane API response.
