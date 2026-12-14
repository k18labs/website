---
layout: ../../../layouts/DocsLayout.astro
title: k18 Development
project: k18
description: Build the k18 image, run crypto and QEMU suites, and safely modify assembly interfaces.
repository: https://github.com/k18labs/k18
---

## Development environment

The project uses GNU Make, assembler/compiler tools, Python and QEMU. Some external crypto/interoperability suites require additional dependencies and network downloads; the README documents these separately. Inspect `CLAUDE.md` before changing low-level code because it records project-specific constraints and current state.

## Build and checks

```sh
make
make test
./measure.sh
tools/suite.sh
tools/sitetest.sh
```

`make test` exercises core crypto behavior. `measure.sh` boots the image and checks a client flow; the suite scripts cover broader regressions and hostile clients. Optional external checks may require network namespaces and fetched tools. Use a disposable test environment for packet and publish simulations.

## Low-level change discipline

The code is assembly-first and interfaces are explicit. Preserve calling conventions, page-table permissions, secret-independent crypto behavior, packet bounds, and deterministic build expectations. Add regression coverage for malformed input, reordered/lost traffic, and resource exhaustion where appropriate. Never weaken a check solely to make a QEMU profile pass.

## Documentation and benchmarks

Update [commands](https://github.com/k18labs/k18/blob/main/docs/commands.md), [internals](https://github.com/k18labs/k18/blob/main/docs/internals.md), [pitfalls](https://github.com/k18labs/k18/blob/main/docs/pitfalls.md), and the root README when behavior changes. Benchmark methodology is in [`bench/README.md`](https://github.com/k18labs/k18/blob/main/bench/README.md); retain environment and command details with every measurement.
