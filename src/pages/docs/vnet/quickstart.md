---
layout: ../../../layouts/DocsLayout.astro
title: vNET Quickstart
project: vnet
description: Prepare, validate, and apply a local Linux vNET configuration.
repository: https://github.com/k18labs/vNET
---

## Preview boundaries

This quickstart configures a local Linux dataplane. It changes kernel network namespaces, routes, virtual links, and firewall rules, so use a disposable VM while evaluating it. Cross-host networking and gateway enforcement are incomplete; do not use vNET to isolate production workloads.

## Requirements

Use Linux with Rust 1.88+, `iproute2`, `nftables`, and WireGuard tools. Applying changes requires root or equivalent networking capabilities. Windows supports control-plane compilation only.

## Build and validate

```sh
cargo build --workspace --release
cargo run -p vnet-cli --bin vnet -- validate examples/production.toml
cargo run -p vnet-cli --bin vnet -- apply --dry-run examples/production.toml
```

Review the generated summary. The example defines a named network, CIDR, default-deny policy, subnets, explicit allow rules, DNS domain, and gateway intent. Not every declared future component is currently enforced; consult the [configuration guide](../configuration/) and implementation status before relying on a field.

## Apply and inspect

```sh
sudo cargo run -p vnet-cli --bin vnet -- apply examples/production.toml
cargo run -p vnet-cli --bin vnet -- status
cargo run -p vnet-cli --bin vnet -- stats
cargo run -p vnet-cli --bin vnet -- doctor
```

`apply` stores desired state and reconciles local Linux networking. Run the separate `vnet-agent` against the same database to keep dataplane state and DNS reconciled. Status distinguishes desired from applied revision; wait for the applied revision before testing a workload.

## Try a workload

Use `vnet run` with a configured network and command, or create an endpoint and run an agent. The workload namespace receives only the configured routed connectivity. Traffic is denied unless an explicit policy permits it. DNS records are scoped to the network and serve A/AAAA records locally; they are not general recursive DNS.

For daemon authentication, use the [API and service guide](../operations/). For setup issues, review `vnet doctor`, the agent logs, and the repository's [current README](https://github.com/k18labs/vNET/blob/main/README.md).
