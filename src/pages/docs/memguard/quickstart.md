---
layout: ../../../layouts/DocsLayout.astro
title: Memguard Quickstart
project: memguard
description: Build Memguard, inspect platform capabilities, and wire it into a small native application.
repository: https://github.com/k18labs/memguard
---

## Scope and requirements

Memguard is an early native heap hardening library, not a process sandbox or universal memory-safety guarantee. This guide builds the CMake project and points to integration contracts. Supported targets are Windows and Linux x86-64/ARM64; macOS is deferred.

Install CMake 3.25+, Ninja, and a C++20 compiler. Then build and run the local checks:

```sh
cmake --preset debug
cmake --build --preset debug
ctest --preset debug
```

The build includes the shared library, static core, CLI, and C/C++ examples by default. Use `memguard doctor` and `memguard capabilities` to inspect the built CLI and platform adapter; these commands do not certify policy effectiveness.

## Install the package

```sh
cmake --install out/build/debug --prefix out/install
```

Configure a consumer with `-DCMAKE_PREFIX_PATH=out/install`, then link the exported `memguard::core` or `memguard::shared` target as appropriate. Shared-library consumers need the runtime loader to find the installed library. For Rust, build the library first and follow the separate [Rust binding guide](https://github.com/k18labs/memguard/tree/main/bindings/rust).

## First application check

Initialize Memguard through the C ABI or C++ wrapper before relying on profile/config behavior. Run `memguard doctor`, inspect `memguard capabilities`, and validate a schema-v1 configuration before enabling it in a representative process. Keep the runtime alive for all allocations it owns; explicit shutdown can report `BUSY` until tracked allocations are released.

Read the [configuration page](../configuration/) and [integration contracts](https://github.com/k18labs/memguard/tree/main/docs/api/) before adapting an application. Use the test examples as a starting point, not as evidence that every allocator or platform path has identical coverage.
