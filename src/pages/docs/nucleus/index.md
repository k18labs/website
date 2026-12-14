---
layout: ../../../layouts/DocsLayout.astro
title: nucleus
project: nucleus
description: Read the nucleus self-hosted backend proposal and contribute to its design.
repository: https://github.com/k18labs/nucleus
---

## Status: design draft

nucleus proposes a self-hosted backend platform for authentication, structured data, object storage, realtime events, durable queues, secrets, and isolated functions. The repository currently contains a design document, not an implementation. There is no server binary, installer, API endpoint, migration tool, or automated software test suite.

Do not use the proposal as a deployable service or assume that the planned API and security boundaries exist in code.

## Read the proposal

Start with [`design.md`](https://github.com/k18labs/nucleus/blob/main/design.md). It describes the proposed module boundaries, standalone profile, scaling adapters, identity and authorization model, data access, object storage, realtime delivery, queues, secrets, function execution, operations, and threat assumptions. Treat future tense and diagrams as design intent until implementation and verification evidence are added.

The draft proposes a modular Go monolith. A local profile is intended to use SQLite and local storage; larger installations may use PostgreSQL and S3-compatible storage. These are not selectable modes today. The design also proposes restricted WASM workers, but no worker runtime is present.

## Evaluating the design

When reviewing the proposal, ask:

- Which security boundary is enforced in code, and which is only an architectural intention?
- How are project and tenant identifiers authorized at every read and write path?
- What consistency and recovery behavior follows a database or object-store failure?
- Which operations are idempotent, auditable, and safe to retry?
- How are secrets rotated, backed up, and excluded from logs and diagnostic output?
- What resource and isolation limits apply to user-provided functions?

Keep deployment advice separate from the proposal until there is a runnable artifact and tested operations guide.

## Contributing

No build command or automated test suite applies yet. Contributions should improve the design draft and state assumptions, threat changes, operational tradeoffs, and migration consequences. When executable components are introduced, add a reproducible build, tests, operator documentation, and evidence for each claimed boundary before describing a capability as available.
