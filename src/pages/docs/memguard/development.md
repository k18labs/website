---
layout: ../../../layouts/DocsLayout.astro
title: Memguard Development
project: memguard
description: Configure CMake builds, test native backends, and contribute API and platform evidence.
repository: https://github.com/k18labs/memguard
---

## Build and test

Requirements are CMake 3.25+, Ninja, and a C++20 compiler:

```sh
cmake --preset debug
cmake --build --preset debug
ctest --preset debug
```

Other presets cover release, sanitizer, fuzz, and benchmark builds. Coverage-guided fuzzing requires Linux and Clang libFuzzer; the optional SQLite benchmark is Linux-only and needs `libsqlite3-dev`.

## Test scope

Run the tests on each backend you change. Windows and Linux use different virtual-memory and fault APIs; a build on one OS does not verify the other. The Rust wrapper has its own Cargo tests and needs the native library available through the linker and runtime loader. Do not report an integration as supported based only on a compile.

## Contributor workflow

Read `CONTRIBUTING.md`, the C ABI/C++ contract, and the `DESIGN.md` section affected by a change. Add tests for allocator ownership, alignment, failure, shutdown, and report behavior as applicable. Preserve bounded metadata, no-allocation/error behavior in sensitive paths, and explicit capability reporting. Update `docs/design-coverage.md`, platform support, and release gates when evidence changes.

## Fuzzing and releases

Follow [`docs/fuzzing.md`](https://github.com/k18labs/memguard/blob/main/docs/fuzzing.md) for compiler and harness prerequisites. Release packaging is documented in [`docs/RELEASING.md`](https://github.com/k18labs/memguard/blob/main/docs/RELEASING.md); release artifacts need provenance and SBOM verification, not just a successful build.
