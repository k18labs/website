---
layout: ../../../layouts/DocsLayout.astro
title: vNET Operations
project: vnet
description: Run the vNET daemon and agent, inspect reconciliation, and troubleshoot local network services.
repository: https://github.com/k18labs/vNET
---

## Control plane and agent

`vnetd` stores desired state in SQLite. `vnet-agent` periodically applies it to the local Linux dataplane and records observed revisions and errors. Both processes must use the same desired-state database. A successful API write or `apply` means the requested state was accepted; it does not prove enforcement.

Create a token file readable only by the daemon identity and start the service as documented in [API.md](https://github.com/k18labs/vNET/blob/main/docs/API.md). The API binds to `127.0.0.1` by default. For remote use, configure all mutual TLS inputs and retain bearer-token authentication. Protect both desired-state and separate identity databases.

## Observe state

- `vnet status` shows network and reconciliation state.
- `vnet stats` reports stored object and reconciliation counts, not live traffic metrics.
- `vnet doctor` checks platform prerequisites.
- The API status route reports desired, observed, and applied revisions.

If the applied revision is behind, inspect agent logs and local namespace/firewall state before repeating a change. Reconcile only from one authorized management path at a time.

## Endpoint and DNS lifecycle

Endpoints created separately persist in desired state and are reconciled by the agent; DNS service availability follows the agent process. `vnet run` creates a temporary workload endpoint and DNS lifetime for the command. Stopping the agent removes the DNS-serving process and can disrupt existing endpoints.

## Troubleshooting

For missing prerequisites, verify Linux tools and effective capabilities. For stale state, confirm daemon and agent database paths match. For DNS failures, check agent health and endpoint registration. For remote API failures, check listener binding, server trust, client CA, client certificate, and token. Cross-host connection failure may be an unsupported feature rather than a local configuration problem: endpoint metadata does not install remote WireGuard peers.

See the detailed [troubleshooting guide](https://github.com/k18labs/vNET/blob/main/docs/TROUBLESHOOTING.md) and [API reference](https://github.com/k18labs/vNET/blob/main/docs/API.md).
