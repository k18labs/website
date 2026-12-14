---
layout: ../../../layouts/DocsLayout.astro
title: nucleus Architecture Proposal
project: nucleus
description: Understand the proposed nucleus modules, deployment profiles, request flow, and unimplemented status.
repository: https://github.com/k18labs/nucleus
---

## Proposal, not a running backend

nucleus currently contains a design draft only. It has no implementation, API server, CLI, database schema migration, installer, or tests. The architecture below is a proposal and is not deployable.

## Proposed shape

The draft describes a modular Go monolith that would expose REST, gRPC, and WebSocket adapters over shared identity, authorization, and service layers. The intended capabilities include structured data, object storage, realtime events, durable queues, secret management, and isolated functions. A standalone profile is proposed around SQLite and local storage; larger installations might use PostgreSQL and S3-compatible adapters.

Those profiles and interfaces are not implemented. The proposed WASM function boundary is also not an available runtime. Do not integrate a client against imagined endpoints or provision infrastructure based on diagrams alone.

## Reading the architecture

Use the root [`design.md`](https://github.com/k18labs/nucleus/blob/main/design.md) as the source document. For each module, identify which identity/tenant context it receives, how authorization is enforced, what state is durable, and how retries behave. Treat any unspecified consistency, isolation, or recovery semantics as open design questions.

## Questions before implementation

The design needs explicit interface compatibility, migrations and rollback, data export, secret backup/rotation, background job delivery guarantees, function resource ceilings, and operational observability. A production claim would need tested failure recovery and threat-boundary evidence for each adapter.
