---
layout: ../../../layouts/DocsLayout.astro
title: Seal Key Management
project: seal
description: Generate, protect, distribute, rotate, and trust Seal signing keys.
repository: https://github.com/k18labs/seal
---

## Generate a key pair

```sh
seal keygen --out ./keys/release
seal key fingerprint --public-key ./keys/release.pub
```

Key generation creates an encrypted private-key file and an OpenSSH Ed25519 public key. It fails rather than overwriting existing paths. The default prompts twice for a passphrase; signing prompts once. Passphrases must be 12 to 1024 bytes. For automation, `--passphrase-file` reads one UTF-8 line and must point to a controlled secret file.

## Protect private material

Store private keys in a restricted directory and passphrases separately in a password manager or CI secret store. Keep encrypted backups protected; encryption does not help if the passphrase is stored alongside the key. Do not commit keys, passphrase files, or CI credentials. Seal uses an encrypted container with Argon2id and XChaCha20-Poly1305; this protects data at rest against ordinary local accounts, not a compromised user, administrator, kernel, memory inspection, or weak passphrase.

## Establish public-key trust

Compute the public key fingerprint and convey it through an independently authenticated channel. Recipients compare the complete fingerprint before trusting the key. Do not accept a public key and its claimed fingerprint from the same untrusted archive or manifest.

The signature record's key identity is only a hint. Verification requires an explicit `--public-key`, and the supplied key must match exactly. Seal does not implement a global trust store or decide publisher identity.

## Rotate and revoke

Introduce a new key pair, distribute its fingerprint through the trusted channel, update signers and verifiers, then stop accepting the old key according to your release policy. Key rotation does not retroactively invalidate artifacts unless consumers change their trusted key set. Protect old keys and audit which releases used each key. See the repository's [key rotation guide](https://github.com/k18labs/seal/blob/main/docs/KEY_ROTATION.md).
