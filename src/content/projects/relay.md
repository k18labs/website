---
title: Relay
summary: A lightweight, security-first HTTP reverse proxy written in Rust.
status: in-development
language: Rust
repository: https://github.com/k18labs/relay
docs: /docs/relay/
license: Apache-2.0
capabilities:
  - HTTP/1.1 reverse proxying to configured upstream origins
  - TLS 1.3 ingress and verified HTTPS upstreams
  - Host/path routing and streamed request bodies
  - Connection reuse and bounded request, connection, header, and body handling
  - Timeouts and bounded graceful shutdown
plannedFeatures: []
---

Relay is an early-development build and is not a production release. Its README lists Linux x86-64/ARM64 builds, fuzzing, performance measurements, independent security review, and signed release artifacts as incomplete. This summary reflects repository documentation, not an independent verification.
