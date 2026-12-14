---
layout: ../../../layouts/DocsLayout.astro
title: Relay Quickstart
project: relay
description: Build, configure, check, and start a local Relay reverse proxy.
repository: https://github.com/k18labs/relay
---

## Before you start

Relay is an early-development proxy, not a production release. Run this quickstart on loopback with a test upstream. Install the Rust toolchain pinned in `rust-toolchain.toml`; TLS is enabled by default.

## Configure one route

Copy `relay.example.toml` and set an available listener, certificate/key pair, and one explicit upstream origin. Paths in the TOML are resolved from the process working directory. For local test certificates, use a local CA trusted by your client. Never point the proxy at an arbitrary user-controlled target: upstream destinations must remain configuration-controlled.

Check configuration before opening sockets:

```sh
cargo build --locked
cargo run -- check --config relay.example.toml
```

The checker validates TOML, bounds, routes, and TLS files before binding. Unknown fields are errors. See [configuration](../configuration/) for a complete annotated example.

## Start and send a request

```sh
cargo run -- run --config relay.example.toml
curl --resolve example.test:8443:127.0.0.1 \
  --cacert ./certs/test-ca.pem https://example.test:8443/health
```

Use a hostname covered by the configured certificate and route. Observe both Relay and upstream logs, but do not add request-body, cookie, authorization, or private-key logging.

## Transport notes

With TLS enabled, HTTP/1.1 and HTTP/2 use the TCP listener; HTTP/3 uses QUIC over UDP on the same numeric port. A local client that only supports TCP will not exercise HTTP/3. To use plaintext locally, bind to loopback and set `server.tls = false`; do not use plaintext for remote bearer credentials or public traffic.

## Next steps

Review [limits](../configuration/), [deployment](../operations/), [security](../security/), and the repo's [protocol matrix](https://github.com/k18labs/relay/blob/main/docs/PROTOCOL_SUPPORT.md) before exposing Relay beyond a development machine.
