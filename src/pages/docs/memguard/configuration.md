---
layout: ../../../layouts/DocsLayout.astro
title: Memguard Configuration
project: memguard
description: Configure Memguard runtime profiles, allocator policy, protection, diagnostics, privacy, and bounded reports.
repository: https://github.com/k18labs/memguard
---

## Schema and defaults

Configuration uses schema version 1. The repository's [`configs/default.toml`](https://github.com/k18labs/memguard/blob/main/configs/default.toml) is the canonical complete example. It selects the balanced profile, strict mode, sampled guard pages, redzones and quarantine, sampled stack traces, JSON output, and bounded report/tracking sizes. Start from that file rather than guessing field names.

Validate before integrating:

```sh
memguard config validate ./memguard.toml
```

Unknown and incompatible combinations are rejected. Privacy fields that request memory contents, environment values, or absolute paths are rejected; reports omit them.

## Profiles and policy choices

The selected profile determines allocator/protection defaults. Strict mode rejects an unsupported requested capability; non-strict mode can record `PROTECTION_DEGRADED` and continue with reduced protection. Treat degraded status as a policy outcome to handle explicitly. The optional thread cache is limited to small slab allocations and is incompatible with secure clearing. It is bounded but changes retention behavior; measure the application's own workload before enabling it.

Guard-page sampling, redzones, quarantine size, allocation tracking, stack capture, report format, and maximum report bytes determine overhead and diagnostic detail. Stack traces expose process address-layout information. Choose `off`, `sampled`, or `all` deliberately and restrict report directory access.

## Report destination and bounds

`diagnostics.output` selects a local output directory. JSON or SARIF report writes are bounded by `max_report_bytes`; the CLI imposes an additional 1 MiB read cap. The allocator emits events only when the application flushes via `mg_flush_reports`; `memguard report` reads the persisted report and does not create one.

## Reference

See [`configs/default.toml`](https://github.com/k18labs/memguard/blob/main/configs/default.toml), the [C ABI contract](https://github.com/k18labs/memguard/blob/main/docs/api/c-abi.md), and the [design coverage guide](https://github.com/k18labs/memguard/blob/main/docs/design-coverage.md) for accepted fields and current enforcement evidence.
