---
layout: ../../../layouts/DocsLayout.astro
title: Seal Quickstart
project: seal
description: Install Seal and create a verifiable file or directory release.
repository: https://github.com/k18labs/seal
---

## Install

Seal is a release candidate, not a production v1 release. Build from source using the pinned Rust toolchain:

```sh
cargo build --release --locked
```

For a release archive, follow the [installation guide](https://github.com/k18labs/seal/blob/main/docs/INSTALLATION.md): verify the adjacent checksum and GitHub provenance before extracting. Checksums and provenance answer different questions and do not establish that software is safe.

## Hash a file

```sh
seal hash ./release.tar.gz
seal hash ./release.tar.gz --algorithm sha256
seal hash ./release.tar.gz --algorithm blake3
```

SHA-256 is the default. An unsigned digest is meaningful only when the expected value came from an independent trusted channel.

## Create and use a key

```sh
seal keygen --out ./keys/release
seal key fingerprint --public-key ./keys/release.pub
```

Set a strong passphrase when prompted. The private key is encrypted at rest; protect its file and passphrase separately. Share the public key fingerprint through a channel recipients can authenticate.

## Sign and verify

```sh
seal sign ./release.tar.gz --key ./keys/release \
  --output ./release.tar.gz.seal
seal verify ./release.tar.gz --signature ./release.tar.gz.seal \
  --public-key ./keys/release.pub
```

Verification requires the public key explicitly. A signature proves only that matching bytes were signed by the supplied key. See [key management](../key-management/) for the trust model and [directory manifests](../manifests/) for release trees.
