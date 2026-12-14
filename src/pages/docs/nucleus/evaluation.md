---
layout: ../../../layouts/DocsLayout.astro
title: nucleus Evaluation Guide
project: nucleus
description: Evaluate the nucleus proposal without mistaking planned APIs or profiles for implemented software.
repository: https://github.com/k18labs/nucleus
---

## What can be evaluated today

Only the written proposal can be evaluated in the current repository. There is no service to install, API to call, schema to migrate, or benchmark to run. Use the [architecture proposal](../architecture/) and repository `design.md`; keep feedback tied to a specific section and assumption.

## Design review questions

### Identity and authorization

How is tenant/project context created and propagated? Does each storage, queue, object, and realtime operation authorize against the same resource scope? How are service credentials and end-user credentials distinguished?

### Persistence and recovery

What is the consistency model for SQLite and PostgreSQL? Which writes are transactional across modules? How are migrations, backups, restore, and point-in-time recovery tested? What happens when the database commits but a queue or object store operation fails?

### Async work and realtime

Are jobs at-least-once, at-most-once, or exactly-once from the caller's perspective? How do idempotency keys, retries, dead-letter handling, and event ordering work? What retention and backpressure limits bound subscriptions?

### Functions and secrets

What runtime capabilities are available to user functions? Which CPU, memory, time, storage, and network limits are enforced? How are secret values injected, rotated, redacted, and excluded from worker logs and crash output?

## Evidence threshold

Before recommending adoption, require a runnable release, reproducible deployment procedure, API/format compatibility policy, tests for failure paths, and independent review of security-sensitive boundaries. A design diagram or planned adapter does not satisfy those gates.
