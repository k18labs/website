---
layout: ../../../layouts/DocsLayout.astro
title: vNET Development
project: vnet
description: Build and validate the Rust workspace and run Linux dataplane checks.
repository: https://github.com/k18labs/vNET
---

## Workspace setup

Install Rust 1.88 or newer. Linux developers also need `iproute2`, `nftables`, and WireGuard tools. From the repository root:

```sh
cargo build --workspace
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
```

Control-plane crates can compile on Windows; dataplane behavior needs Linux. Network namespace integration tests require the relevant privileges and should run in disposable environments.

## Test boundaries

Unit tests validate configuration, state transitions, API behavior, and dataplane helpers. A passing unit suite does not prove that a privileged host applied policy correctly. When changing routing, firewall, DNS, API revisions, or credentials, include a regression test for the relevant layer and record any required integration setup.

## Code organization

The workspace separates core config, controller/state, dataplane, agent, overlay, DNS, identity, API, and CLI crates. Keep Linux-specific mechanisms behind their platform boundary. Do not describe overlay primitives as cross-host operation while the controller and agent do not propagate peer changes.

## Contributor checklist

Before a change, read the root [design](https://github.com/k18labs/vNET/blob/main/DESIGN.md), [security policy](https://github.com/k18labs/vNET/blob/main/SECURITY.md), [implementation status](https://github.com/k18labs/vNET/blob/main/docs/IMPLEMENTATION_STATUS.md), and [docs index](https://github.com/k18labs/vNET/blob/main/docs/README.md). Update status and operator docs with evidence whenever implementation behavior changes.
