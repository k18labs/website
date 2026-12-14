---
layout: ../../../layouts/DocsLayout.astro
title: Memguard
project: memguard
description: Build, integrate, configure, and inspect Memguard native heap diagnostics.
repository: https://github.com/k18labs/memguard
---

## What Memguard is

Memguard is an early native heap hardening and diagnostics library for Windows and Linux applications. It provides allocator paths, bounded ownership metadata, C ABI integration, C++ support, Rust bindings, and JSON/SARIF reporting. The CLI can validate profiles, inspect reports, benchmark allocator workloads, and symbolize captured addresses against local debug files.

Memguard is not a process sandbox or universal memory-safety system. Protection coverage depends on platform capabilities and policy. Pool thresholds remain provisional; benchmark results do not prove production overhead or security goals. macOS development is deferred.

## Build and install

Install CMake 3.25+, Ninja, and a C++20 compiler. Configure and build the debug preset:

```sh
cmake --preset debug
cmake --build --preset debug
ctest --preset debug
```

Install the CMake package for a consumer project:

```sh
cmake --install out/build/debug --prefix out/install
```

Configure the consumer with `-DCMAKE_PREFIX_PATH=out/install`. The package exports `memguard::core` and `memguard::shared`. CMake builds C ABI and C++ RAII examples by default. Use a matching platform release archive only after verifying its checksums and provenance according to the [release notes](https://github.com/k18labs/memguard/blob/main/docs/RELEASING.md).

## Integrate an application

Choose either the C ABI, C++ adapter, or Rust binding. Link the shared library when using the CLI launcher. The application must initialize the process-global runtime before expecting its selected profile to apply. Keep runtime lifetime explicit if shutdown errors matter; Rust allocations can make close return `BUSY` until those allocations are released.

The `memguard run` command launches applications that dynamically link Memguard and call `mg_initialize(NULL)`. It is not a generic wrapper for arbitrary unlinked programs. See the [C ABI contract](https://github.com/k18labs/memguard/blob/main/docs/api/c-abi.md), [C++ contract](https://github.com/k18labs/memguard/blob/main/docs/api/cpp.md), and [`bindings/rust` guide](https://github.com/k18labs/memguard/tree/main/bindings/rust).

## Validate, diagnose, report

```sh
memguard doctor
memguard capabilities
memguard config validate ./memguard.json
memguard inspect ./memguard-report.json
```

`doctor` checks the platform adapter; it does not prove that a policy provides all desired protections. Configure bounded report output, then call `mg_flush_reports` from the application. `memguard report --format json` prints an existing persisted JSON report; it does not create one. SARIF output can be consumed by compatible code-scanning tools.

Stack frames are raw addresses until symbolized with the matching local ELF/DWARF files or Windows PDBs. Reports intentionally omit memory contents and environment values. Fault notices confirm access to a protected range only in specific cases and do not identify root cause.

## Profiles and benchmarks

Read the profile and capability documentation before enabling optional thread caching or a global allocator. Cache compatibility depends on policy settings and cache lanes are bounded. Benchmark representative application work with repeated runs; synthetic allocator scenarios are not application performance claims.

## Developer workflow

Use `cmake --preset debug`, build the selected preset, and run `ctest --preset debug`. Linux/Clang fuzzing has separate prerequisites in the [fuzzing guide](https://github.com/k18labs/memguard/blob/main/docs/fuzzing.md). The [platform matrix](https://github.com/k18labs/memguard/blob/main/docs/platform/support-matrix.md), [release gates](https://github.com/k18labs/memguard/blob/main/docs/release-gates.md), and [contribution guide](https://github.com/k18labs/memguard/blob/main/CONTRIBUTING.md) describe verified support and remaining work.
