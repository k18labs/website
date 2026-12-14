---
layout: ../../../layouts/DocsLayout.astro
title: vNET Configuration
project: vnet
description: Understand vNET network CIDRs, subnets, default policy, rules, DNS, and declared gateway options.
repository: https://github.com/k18labs/vNET
---

## Network document

The canonical full example is [`examples/production.toml`](https://github.com/k18labs/vNET/blob/main/examples/production.toml). A network document has a name, address range, policy default, named subnets, explicit rules, and optional service sections:

```toml
[network]
name = "production"
cidr = "10.100.0.0/16"
default_policy = "deny"

[[subnets]]
name = "frontend"
cidr = "10.100.1.0/24"

[[subnets]]
name = "backend"
cidr = "10.100.2.0/24"

[[policies]]
name = "frontend-to-api"
source = "frontend"
destination = "backend"
protocol = "tcp"
ports = [8080]
action = "allow"
```

The workspace types are the schema authority. Run `vnet validate FILE` after edits; unknown values and invalid ranges should be corrected rather than ignored.

## Address planning

Choose non-overlapping subnets within the network CIDR. IPv4 reserves the first usable subnet address for the router; IPv6 reserves the subnet-router anycast address. Isolated networks may reuse ranges, but overlapping prefixes within a network are not valid. Plan endpoint capacity and avoid collision with host and underlay routes.

## Firewall policy

The local dataplane defaults to deny and applies explicit TCP, UDP, and ICMP rules with deny-before-allow precedence and anti-spoof checks. Rules are network/subnet scoped. Review the complete policy rather than assuming that an `encryption = "wireguard"` declaration means a working cross-host tunnel; remote peer propagation is not complete.

## DNS and gateway fields

Local DNS serves network-scoped authoritative UDP/TCP A and AAAA records for managed endpoints without forwarding. Keep the agent running for persistent endpoint DNS. Gateway/NAT settings are not a complete supported dataplane feature yet. A configuration can parse and persist an intended feature without the host enforcement being implemented; use [implementation status](https://github.com/k18labs/vNET/blob/main/docs/IMPLEMENTATION_STATUS.md) to distinguish those states.

## Validation workflow

Always validate, inspect dry-run output, then apply from the intended privileged environment. The API uses revision preconditions for mutations. See the [management API](https://github.com/k18labs/vNET/blob/main/docs/API.md) for status, ETags, authentication, and errors.
