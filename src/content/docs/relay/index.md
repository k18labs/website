---
title: Project overview
description: Current capabilities, build commands, and development limits for Relay.
project: relay
order: 1
track: development
---

# Relay overview

Relay is an early-development Rust HTTP/1.1 reverse proxy. Its README describes the current implementation and states that it is not a production release.

## Capabilities reported by the project

- Routes requests only to configured upstream origins.
- Supports inbound TLS 1.3 and verified HTTPS upstreams.
- Provides host/path routing, streamed HTTP bodies, and connection reuse.
- Applies request/connection admission limits, header/body limits, and timeouts.
- Supports bounded graceful shutdown.

These details come from the project README and have not been independently verified by this site.

## Build and run

The project README documents these commands using its pinned Rust toolchain:

```sh
cargo build --locked
cargo test --locked
cargo run -- check --config relay.example.toml
cargo run -- run --config relay.example.toml
```

TLS is enabled by default in the documented configuration. The README states that HTTP `CONNECT` and protocol upgrades return 501, and that forwarded client identity headers are stripped.

## Development limits

The project README says Linux x86-64/ARM64 builds, fuzzing, performance measurements, independent security review, and signed release artifacts are incomplete. Release status and performance results are not published here.

## Source and further reading

The [Relay repository](https://github.com/k18labs/relay) includes its [configuration guide](https://github.com/k18labs/relay/blob/main/docs/CONFIGURATION.md), [design](https://github.com/k18labs/relay/blob/main/DESIGN.md), and [threat model](https://github.com/k18labs/relay/blob/main/docs/THREAT_MODEL.md).
