---
layout: ../../../layouts/DocsLayout.astro
title: Seal
project: seal
description: Practical workflows for hashing, signing, verifying, and integrating Seal.
repository: https://github.com/k18labs/seal
---

## What Seal does

Seal is an offline-first command-line tool for file hashes, Ed25519 detached signatures, and deterministic directory manifests. It streams file data and encrypts private signing keys at rest. SHA-256 is the default digest; BLAKE3 is optional. Seal verifies a signature against the public key supplied by the operator; it does not decide whether that key is trusted.

Seal is a release candidate and its production v1 release is on hold. It is not an antivirus or file safety classifier.

## Install

Build with the toolchain pinned by `rust-toolchain.toml`:

```sh
cargo build --release --locked
```

The intended binary channel is GitHub release archives. Before extracting an archive, verify its adjacent checksum and GitHub provenance using the current [installation guide](https://github.com/k18labs/seal/blob/main/docs/INSTALLATION.md). Release provenance identifies repository/workflow context but does not prove the software is safe.

## Hash a file

```sh
seal hash release.tar.gz
seal hash release.tar.gz --algorithm blake3
seal hash release.tar.gz --json
```

An unsigned digest detects a mismatch only if the expected digest came through a trusted channel. Keep both the value and its provenance with the release record.

## Sign and verify a file

```sh
seal keygen --out ./keys/release
seal key fingerprint --public-key ./keys/release.pub
seal sign release.tar.gz --key ./keys/release --output release.tar.gz.seal
seal verify release.tar.gz --signature release.tar.gz.seal --public-key ./keys/release.pub
```

Key generation and signing prompt for the key passphrase. Store the private key and passphrase separately. Distribute the public key fingerprint independently from the signed files. A valid signature proves that the matching key signed those bytes; it does not establish publisher identity until the key fingerprint is trusted.

## Verify a directory release

```sh
seal manifest create ./dist --output release.manifest
seal manifest sign release.manifest --key ./keys/release --output release.manifest.seal
seal manifest verify release.manifest --root ./dist \
  --signature release.manifest.seal --public-key ./keys/release.pub
```

Manifest verification checks the exact file set and rejects symlinks, reparse points, special objects, unsafe paths, and files that change while read. Use `manifest inspect` to review canonical entries and `manifest compare` to compare manifest contents; compare does not verify files on disk.

## Automation and output

Prefer CI secret stores. `--passphrase-file` is for controlled automation only; never commit the file or print its contents. JSON is available for hash, verify, and manifest commands and uses schema version 1. Verification exits nonzero on failure; errors go to stderr. See the [CLI reference](https://github.com/k18labs/seal/blob/main/docs/CLI.md) for exit codes and exact options, [key management](https://github.com/k18labs/seal/blob/main/docs/KEY_MANAGEMENT.md) for key storage, and [integration examples](https://github.com/k18labs/seal/blob/main/docs/INTEGRATION.md) for CI workflows.

## Contribute

Run `cargo test --locked`, `cargo fmt --check`, and `cargo clippy --locked --all-targets -- -D warnings`. Keep file processing streamed and bounded, use established cryptographic libraries, and update strict format documentation when behavior changes. See [testing](https://github.com/k18labs/seal/blob/main/docs/TESTING.md) and [contributor guidance](https://github.com/k18labs/seal/blob/main/CONTRIBUTING.md).
