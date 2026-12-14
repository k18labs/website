---
layout: ../../../layouts/DocsLayout.astro
title: vNET
project: vnet
description: Setup and operations documentation for the Linux vNET networking preview.
repository: https://github.com/k18labs/vNET
---

## What vNET provides

The current v0.1 path creates isolated Linux network namespaces, routed virtual Ethernet links, and `nftables` forwarding policy. Networks default to deny; explicit TCP, UDP, and ICMP rules permit traffic. The local dataplane provides network-scoped authoritative DNS for endpoint A and AAAA records over UDP and TCP.

This is an early implementation. Do not use it to isolate production workloads. Cross-host peer propagation, identity propagation to agents, and gateway/NAT enforcement are incomplete. WireGuard components exist but do not yet provide a complete cross-host control loop.

## Requirements and privileges

Use Linux with Rust 1.88 or newer, `iproute2`, `nftables`, and WireGuard tools. Network namespace and firewall operations require root or equivalent capabilities. Evaluate changes on a disposable VM: applying a network configuration changes host kernel state. Windows can build the control-plane workspace but cannot run the Linux dataplane.

## Validate and apply a network

Build, validate the checked-in example, and inspect a dry run before applying:

```sh
cargo build --workspace --release
cargo run -p vnet-cli --bin vnet -- validate examples/production.toml
cargo run -p vnet-cli --bin vnet -- apply --dry-run examples/production.toml
```

Review the network CIDR, subnets, default policy, and explicit rules. A normal apply persists desired state and reconciles the local dataplane. It requires networking privileges:

```sh
sudo cargo run -p vnet-cli --bin vnet -- apply examples/production.toml
cargo run -p vnet-cli --bin vnet -- status
cargo run -p vnet-cli --bin vnet -- stats
cargo run -p vnet-cli --bin vnet -- doctor
```

IPv4 reserves the first usable subnet address and IPv6 reserves the subnet-router anycast address. Keep `vnet-agent` running for reconciliation and DNS for separately created endpoints. A `vnet run` workload receives DNS for that command's lifetime.

## Daemon and API

The management API stores desired state; it does not by itself prove that the dataplane has applied the change. Check observed revision and reconciliation state after writes. It binds to loopback by default and reads a bearer token from a protected file. Remote binds require configured mutual TLS and bearer-token controls. See the [API reference](https://github.com/k18labs/vNET/blob/main/docs/API.md) before automating mutations.

Keep desired-state and identity databases protected. Identity operations use a separate database. Enrollment, key rotation, and revocation are local identity functions today; they are not automatically propagated to remote agents or WireGuard peers.

## Operational checks

Use `vnet doctor` to inspect prerequisites, `vnet status` to inspect reconciliation, and system tools such as `ip netns` and `nft list ruleset` to inspect the local host state. Do not infer live traffic metrics from `vnet stats`; it reports stored object and reconciliation counts. When a desired change is accepted but not active, inspect agent health and the applied revision before repeating the request.

## Build, test, contribute

```sh
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
```

Dataplane integration checks need Linux privileges and the required tools. Read [implementation status](https://github.com/k18labs/vNET/blob/main/docs/IMPLEMENTATION_STATUS.md), [design](https://github.com/k18labs/vNET/blob/main/DESIGN.md), [security policy](https://github.com/k18labs/vNET/blob/main/SECURITY.md), and the repository README before proposing behavior changes.
