---
layout: ../../../layouts/DocsLayout.astro
title: Relay Security Boundaries
project: relay
description: Understand Relay's configured upstream model, TLS verification, resource limits, and unsupported proxy behavior.
repository: https://github.com/k18labs/relay
---

## Trust boundaries

Relay accepts inbound HTTP traffic and forwards it only to configured origins. Request host, path, and query values do not select an arbitrary upstream. Configuration is validated before sockets bind, unknown fields are rejected, and duplicate routes fail closed.

## TLS behavior

Inbound TLS is TLS 1.3. Upstream HTTPS validates chain and hostname with WebPKI roots and optional configured CA files. Protect private keys and CA configuration. Do not disable verification to work around a bad upstream certificate. Plaintext is intended only for local development.

## Resource controls

Connection, request, stream, handshake, header, body, pool, and time bounds reduce resource exhaustion exposure. They do not constitute a complete denial-of-service defense or replace host network controls. A configured body deadline may result in a truncated downstream response or protocol stream reset after expiry.

## Proxy semantics

`CONNECT` and protocol upgrades return 501. Forwarded client identity headers are stripped; Relay does not assert an authenticated client address. Upstream response headers and protocol behavior should be reviewed against the current protocol support matrix. Avoid logging cookies, authorization data, bodies, or credential-bearing headers.

## Maturity

Relay is not a production release. Interoperability, performance, independent review, and release assurance remain incomplete. See [threat model](https://github.com/k18labs/relay/blob/main/docs/THREAT_MODEL.md), [security model](https://github.com/k18labs/relay/blob/main/docs/SECURITY_MODEL.md), and [security policy](https://github.com/k18labs/relay/blob/main/SECURITY.md).
