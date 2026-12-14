---
layout: ../../../layouts/DocsLayout.astro
title: vNET Security Boundaries
project: vnet
description: Review vNET's local Linux namespace, firewall, identity, API, and incomplete cross-host security boundaries.
repository: https://github.com/k18labs/vNET
---

## Local isolation model

The implemented local Linux path creates a router namespace per network and a namespace per endpoint, connects them with routed veth links, and programs `nftables` default-deny rules with anti-spoofing. Explicit policy permits selected TCP/UDP/ICMP flows. This is a Linux host networking boundary with kernel and administrator dependencies; it is not an independently reviewed production isolation product.

## Management API

The API requires a bearer token for management routes and binds loopback by default. Remote binding requires mutual TLS plus the token. Keep tokens and private keys readable only to the intended identities, validate server certificates from clients, and firewall the listener. The health endpoint is intentionally unauthenticated and must not be treated as a management credential.

## Identity and overlay limits

Enrollment, key rotation, revocation, and overlay primitives exist, but identity updates are not propagated through a completed remote agent control loop. An underlay endpoint is metadata, not an authenticated peer connection. Do not claim cross-host confidentiality or authorization from a locally stored WireGuard key alone.

## Workload constraints

`vnet run` drops Linux capabilities from the workload, but namespace routing and kernel behavior remain shared with the host. Root or privileged agent compromise can alter network controls. Gateway/NAT enforcement and independent security review are incomplete. Do not expose this version as a production workload isolation boundary.

## Security reporting

Read the repository [security policy](https://github.com/k18labs/vNET/blob/main/SECURITY.md). Avoid sharing API tokens, client keys, or sensitive network topology in public issue reports.
