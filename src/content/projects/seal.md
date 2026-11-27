---
title: Seal
summary: An offline-first Rust command-line tool for checking file integrity and digital signatures.
status: in-development
language: Rust
repository: https://github.com/k18labs/seal
docs: /docs/seal/
license: Apache-2.0
capabilities:
  - Streaming SHA-256 hashing and optional BLAKE3 hashing
  - Ed25519 file signatures stored as OpenSSH SSHSIG records
  - Signature verification with an explicitly selected public key
plannedFeatures:
  - Directory manifest verification
---

Seal's README describes the current foundation and file hashing, with file signing and verification implemented. It lists key-storage hardening as unfinished. An unsigned digest only helps when its expected value comes through a trusted channel, and a valid signature only identifies the supplied public key; obtaining a trusted key remains the user's responsibility. These details reflect the project README, not an independent security review.
