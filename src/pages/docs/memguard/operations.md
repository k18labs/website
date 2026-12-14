---
layout: ../../../layouts/DocsLayout.astro
title: Memguard Diagnostics
project: memguard
description: Validate a Memguard deployment, flush bounded reports, inspect events, and symbolize addresses.
repository: https://github.com/k18labs/memguard
---

## Validate the local build

Run `memguard doctor` and `memguard capabilities` with the same binary and host that will run the application. `doctor` checks the virtual-memory adapter and `capabilities` reports compiled support; neither is a proof that every requested protection is active. Validate config with `memguard config validate FILE` and handle strict/non-strict degradation explicitly.

## Produce and inspect a report

Applications persist pending diagnostics by calling `mg_flush_reports`. The CLI reads the matching file configured by `diagnostics.format` and `diagnostics.output`:

```sh
memguard report --format json
memguard inspect ./memguard-report.json
```

`report` prints an existing artifact to stdout; it does not initialize Memguard or trigger a flush. JSON and SARIF output are bounded. A failed report write can lose drained events; subsequent reports include loss counters. Protect report files because they may contain raw addresses and operational metadata.

## Symbolize stack frames

When stack capture is enabled, reports contain raw addresses and module bases. Resolve against matching local debug files:

```sh
memguard symbolize ./memguard-report.json \
  --module-base 0xBASE=./build/app.debug \
  --output ./symbols.json
```

Use a nonzero module base present in the report. ELF/DWARF support needs elfutils at build time; Windows uses PDB/DbgHelp. Missing or mismatched symbols remain unresolved. Symbolization is an offline CLI operation, not part of allocator or fault handling.

## Interpret results carefully

Allocator counters describe Memguard's own allocator view. Reserved virtual bytes are not resident memory; span fragmentation counters are not process-wide fragmentation. A protected-range notice identifies an access to that registered range but does not determine whether the cause was overflow, use-after-free, or another bug. Consult the [support matrix](https://github.com/k18labs/memguard/blob/main/docs/platform/support-matrix.md) and benchmark documentation before making a support or performance claim.
