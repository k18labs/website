---
layout: ../../../layouts/DocsLayout.astro
title: Relay Development
project: relay
description: Build and validate Relay with its pinned Rust toolchain and regression suite.
repository: https://github.com/k18labs/relay
---

## Toolchain and commands

Use the toolchain in `rust-toolchain.toml` and commit lockfile changes intentionally:

```sh
cargo build --locked
cargo fmt --all -- --check
cargo clippy --all-targets --locked -- -D warnings
cargo test --locked
```

`cargo run -- check --config relay.example.toml` validates the example config without binding listeners. Integration tests use TLS fixtures and exercise TCP and HTTP/3 paths; inspect the test file and environment requirements when selecting focused tests.

## Engineering constraints

Read `AGENTS.md`, `SPEC.md`, `DESIGN.md`, and the threat model before proxy behavior changes. Preserve `#![forbid(unsafe_code)]`. Use Hyper/rustls/Quinn implementations instead of hand-rolling HTTP parsing or cryptography. Keep upstream destinations configuration-controlled. Keep bodies streaming and byte/time bounded, and bound queues, connection pools, and graceful shutdown.

Do not log request bodies, cookies, credentials, or sensitive headers. A behavior change needs regression coverage, documentation updates, and a clear statement of which protocol/platform matrix was tested.

## Documentation and releases

Update configuration, protocol support, threat model, and release notes when behavior changes. Do not mark a milestone complete without its acceptance evidence. Review [testing](https://github.com/k18labs/relay/blob/main/docs/TESTING.md), [architecture](https://github.com/k18labs/relay/blob/main/docs/ARCHITECTURE.md), and [contribution rules](https://github.com/k18labs/relay/blob/main/CONTRIBUTING.md).
