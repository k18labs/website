---
layout: ../../../layouts/DocsLayout.astro
title: Relay
project: relay
description: Configuration, deployment, and protocol documentation for the Relay reverse proxy.
repository: https://github.com/k18labs/relay
---

## What Relay does

Relay is a configured reverse proxy. It accepts HTTP/1.1 and HTTP/2 over TCP/TLS and HTTP/3 over QUIC/TLS, then routes to explicit upstream origins. Routes match normalized host names and segment-boundary path prefixes; the longest matching prefix wins. Upstream destinations are never derived from request input.

Relay is not a production release. Interoperability and native-host performance work, independent security review, and verified release artifacts remain incomplete. Review the [protocol matrix](https://github.com/k18labs/relay/blob/main/docs/PROTOCOL_SUPPORT.md) and [threat model](https://github.com/k18labs/relay/blob/main/docs/THREAT_MODEL.md) before exposure.

## Build and configure

Use the Rust toolchain pinned by `rust-toolchain.toml`. Copy `relay.example.toml` to a deployment-specific path. The example configuration defines a listener, TLS certificate and key, resource limits, and explicit routes:

```toml
[server]
listen = "127.0.0.1:8443"
max_connections = 512
tls = true

[tls]
certificate = "certs/relay.pem"
private_key = "certs/relay-key.pem"

[[routes]]
host = "example.org"
path = "/"
upstream = "https://127.0.0.1:3000"
```

Paths are resolved from the process working directory. Unknown fields are rejected. HTTPS upstreams use system-independent WebPKI roots and validate hostnames; optional CA files can add private trust roots. Protect private keys and restrict configuration write access.

Check before starting:

```sh
cargo build --locked
cargo run -- check --config relay.example.toml
cargo run -- run --config relay.example.toml
```

Inbound TLS is on by default. With TLS enabled, HTTP/2 uses TCP and HTTP/3 binds UDP on the same numeric port. Set `server.tls = false` only for loopback plaintext development.

## Limits and request behavior

Configuration bounds connections, concurrent requests, streams per HTTP/2 or HTTP/3 connection, TLS handshakes, headers, request and response bodies, idle intervals, and shutdown time. Read the [configuration reference](https://github.com/k18labs/relay/blob/main/docs/CONFIGURATION.md) for accepted ranges and timeout semantics. Long response bodies have a configurable total lifetime capped at 24 hours.

`CONNECT` and protocol upgrades return 501. Forwarded client identity headers are stripped, not trusted or generated. Bodies stream through Relay and remain subject to byte and time ceilings. Clients can see a truncated response or stream reset when a configured deadline expires.

## Deploy and operate

Bind to loopback while validating routes and certificates. When deploying behind a firewall or load balancer, open TCP for HTTP/1.1 and HTTP/2 and UDP for HTTP/3, and ensure both map to the configured numeric port. Use an unprivileged service identity, read-only config and key files where practical, and the bounded systemd unit in the repository deployment docs.

If startup fails, run `relay check` first. Common causes include relative certificate paths resolved against the wrong working directory, mismatched certificate/private key, occupied TCP or UDP port, invalid route duplicates, and an unreachable or untrusted upstream. See [deployment](https://github.com/k18labs/relay/blob/main/docs/DEPLOYMENT.md), [testing](https://github.com/k18labs/relay/blob/main/docs/TESTING.md), and [release checklist](https://github.com/k18labs/relay/blob/main/docs/RELEASE_CHECKLIST.md).

## Develop

```sh
cargo test --locked
cargo clippy --locked --all-targets -- -D warnings
```

Follow the repository [contributor rules](https://github.com/k18labs/relay/blob/main/CONTRIBUTING.md) and [agent engineering rules](https://github.com/k18labs/relay/blob/main/AGENTS.md). Proxy behavior changes need regression coverage and matching documentation updates.
