---
layout: ../../../layouts/DocsLayout.astro
title: Seal Development
project: seal
description: Build, test, lint, and extend the Seal CLI and its strict file formats.
repository: https://github.com/k18labs/seal
---

## Build and checks

Use the toolchain pinned by `rust-toolchain.toml`:

```sh
cargo build --release --locked
cargo fmt --all -- --check
cargo test --locked
cargo clippy --all-targets --all-features --locked -- -D warnings
```

Build without optional BLAKE3 support with `cargo build --no-default-features --locked`.

## Design constraints

Keep hashing and verification streamed and bounded in memory. Use established cryptographic libraries; do not implement primitives. Do not trust public keys carried by the artifact being verified. Formats must remain strict, versioned, documented, and reject unknown identifiers. Error paths must preserve nonzero verification status and avoid printing secrets.

## Regression coverage

Add tests for both success and malformed/mutated inputs, including I/O races and directory edge cases relevant to your change. Format or CLI changes need corresponding updates to `docs/CLI.md`, the format reference, and integration guidance. Cryptographic behavior changes require review against the threat model and test vectors.

## Release candidate status

The production v1 release is on hold. Read the [release checklist](https://github.com/k18labs/seal/blob/main/docs/RELEASE_CHECKLIST.md), [testing guide](https://github.com/k18labs/seal/blob/main/docs/TESTING.md), and [contributor guide](https://github.com/k18labs/seal/blob/main/CONTRIBUTING.md). Do not describe a candidate archive as a stable production release.
