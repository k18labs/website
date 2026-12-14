---
layout: ../../../layouts/DocsLayout.astro
title: Relay Configuration
project: relay
description: Configure Relay listeners, TLS, upstream routes, request limits, timeouts, and connection bounds.
repository: https://github.com/k18labs/relay
---

## Minimal TLS configuration

```toml
[server]
listen = "127.0.0.1:8443"
max_connections = 512
workers = 2
tls = true

[tls]
certificate = "certs/relay.pem"
private_key = "certs/relay-key.pem"
# Optional private upstream CA roots:
# upstream_ca_files = ["certs/internal-ca.pem"]

[limits]
max_header_bytes = 16384
max_header_count = 64
max_body_bytes = 10485760
max_concurrent_requests = 1024
max_concurrent_streams_per_connection = 64
max_concurrent_tls_handshakes = 128
header_timeout_ms = 5000
handshake_timeout_ms = 5000
connect_timeout_ms = 5000
response_timeout_ms = 30000
body_idle_timeout_ms = 30000
request_body_timeout_ms = 300000
response_body_timeout_ms = 3600000
upstream_idle_timeout_ms = 30000
shutdown_timeout_ms = 5000
max_idle_upstream_per_host = 8

[[routes]]
host = "example.org"
path = "/"
upstream = "https://127.0.0.1:3000"
```

The complete reference is [docs/CONFIGURATION.md](https://github.com/k18labs/relay/blob/main/docs/CONFIGURATION.md). Keep the example values as explicit bounds and adjust them to expected request sizes and lifetimes instead of removing limits.

## Route matching

Hosts are normalized case-insensitively; a final DNS dot is ignored. Paths must be absolute prefixes and match on segment boundaries. `/api` matches `/api/x`, not `/apix`; the longest matching path wins. Duplicate normalized host/path pairs are rejected. Upstreams are HTTP/HTTPS origins only—no credentials, path, or query—and are not derived from incoming request values.

## TLS and trust

Inbound TLS uses TLS 1.3 and requires both certificate and private key. Upstream HTTPS uses WebPKI roots plus any configured PEM roots and verifies hostname and chain. Paths are relative to the process working directory. `server.tls = false` disables inbound TLS and does not accept inbound TLS credentials.

## Bounds and timeouts

Limits cover connection admission, concurrent requests, per-connection HTTP/2/3 streams, TLS handshakes, headers, body bytes, upstream pool size, idle time, and shutdown. `response_timeout_ms` bounds waiting for upstream response headers; body-idle timeouts bound gaps between frames. Total request and response body deadlines prevent a slowly streaming peer from retaining capacity forever. Response body lifetime is capped at 24 hours. See the source config reference for exact accepted ranges and defaults; the runtime rejects zero or out-of-range values rather than silently clamping them.
