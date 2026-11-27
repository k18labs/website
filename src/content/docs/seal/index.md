---
title: Project overview
description: File hashing, signature commands, and current limitations for Seal.
project: seal
order: 1
track: development
---

# Seal overview

Seal is an offline-first Rust command-line tool for checking file integrity and digital signatures. The project README describes streaming SHA-256 and optional BLAKE3 hashing, plus Ed25519 signatures in OpenSSH SSHSIG records. Seal is in development; directory manifest verification is not implemented.

## Build

The project README documents this command with its pinned Rust toolchain:

```sh
cargo build --release --locked
```

## Hash and verify a signature

```sh
seal hash artifact.tar.gz
seal keygen --out ./keys/release
seal sign artifact.tar.gz --key ./keys/release --output artifact.tar.gz.seal
seal verify artifact.tar.gz --signature artifact.tar.gz.seal --public-key ./keys/release.pub
```

Hashing uses a fixed 64 KiB buffer according to the project README. An unsigned digest only establishes a useful integrity check when the expected digest comes through a trusted channel. Signature verification checks against the explicitly supplied public key; a valid signature does not by itself establish that the key is trusted.

## Project status

The README lists key-storage hardening, directory manifest verification, fuzzing, and an independent security audit as unfinished. This page summarizes the project README and is not an independent security review.

## Source

See the [Seal repository](https://github.com/k18labs/seal), [key management guide](https://github.com/k18labs/seal/blob/main/docs/KEY_MANAGEMENT.md), and [signature format](https://github.com/k18labs/seal/blob/main/docs/SIGNATURE_FORMAT.md).
