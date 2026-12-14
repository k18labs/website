---
layout: ../../../layouts/DocsLayout.astro
title: Atomik Quickstart
project: atomik
description: Start a local Atomik daemon and deploy a trusted workload on one Linux host.
repository: https://github.com/k18labs/atomik
---

## Scope

This quickstart covers the standalone daemon. It assumes a development Linux host and trusted programs. For runtime selection, resource settings, and security gates, see [configuration](../configuration/), [operations](../operations/), and [security boundaries](../security/).

## Requirements

Install the Go version declared by the repository `go.mod`. Linux is the supported execution target. Choose a private writable data directory and run the daemon under a dedicated service identity. Do not share its token or data directory with untrusted users.

## Initialize and launch

From a clone of the Atomik repository:

```sh
go run ./cmd/atomik init
```

Save the one-time administrator token printed by `init`. Start the daemon in a second terminal, exporting the token for CLI commands:

```sh
export ATOMIK_TOKEN='paste-the-one-time-token'
go run ./cmd/atomikd standalone
```

The default management listener is loopback. Plain HTTP bearer tokens are accepted only for loopback access; remote management requires HTTPS. Keep tokens out of shell history in regular operations, CI logs, and issue reports.

## Import and deploy

Use the example manifest checked into the repository or the schema documented in the README. Import a local native executable into the daemon's content-addressed store:

```sh
atomik artifact import --data-dir /var/lib/atomik ./build/my-service
```

The output prints the path and SHA-256 digest to place in the manifest. Then validate, preview, and deploy:

```sh
atomik doctor
atomik validate service.toml
atomik plan service.toml
atomik deploy service.toml
```

Validation does not override daemon admission. The daemon rechecks runtime capabilities and artifact bytes before launch. Native executables are trusted host programs and run as the daemon account.

## Run a WASI Preview 1 module

Atomik also supports WASI Preview 1 modules in the standalone daemon. Import a `.wasm` artifact and use the path and SHA-256 digest printed by the command:

```sh
atomik artifact import --data-dir /var/lib/atomik ./program.wasm
```

Start from `examples/wasm.toml`, replace its example artifact path and digest with the import output, and set `[resources.limits].memory_bytes` to the guest's required memory ceiling. WASI runs inside the daemon process and has no host-directory or network access; supported capabilities are limited to WASI Preview 1.

## Confirm state

```sh
atomik atoms list
atomik inspect namespace/service
atomik logs namespace/service
```

Check status until observed state reports the requested generation. A successful CLI request means desired state was accepted; reconciliation and health checks are separate steps. Scale/stop and rollback procedures are in the [operations guide](../operations/).
