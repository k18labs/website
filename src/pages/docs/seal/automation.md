---
layout: ../../../layouts/DocsLayout.astro
title: Seal Automation
project: seal
description: Integrate Seal into release pipelines without leaking signing secrets or confusing trust checks.
repository: https://github.com/k18labs/seal
---

## Separate the checks

Release verification commonly needs three independent checks: archive checksum for transfer integrity, build provenance for repository/workflow context, and a Seal signature verified against a public key fingerprint obtained out of band. None substitutes for the others. Follow the current [installation guide](https://github.com/k18labs/seal/blob/main/docs/INSTALLATION.md) for exact artifact formats and provenance commands.

## Keep secrets out of the build log

Store the encrypted private key in a restricted CI secret volume and provide its passphrase via the CI secret store. If using `--passphrase-file`, create it only in a private temporary path, avoid shell tracing and command-line interpolation, and remove it after the job. Do not echo key data or include it in artifacts/cache. Use isolated signing jobs with minimal repository and release permissions.

## Hash and manifest workflow

For a file, hash before publishing and record the expected SHA-256 through an authenticated release channel. For a directory, create and sign the manifest after build outputs are finalized, then verify the extracted tree in a separate consumer step. Avoid modifying files between manifest creation and publication.

## Parse structured output safely

JSON-capable commands emit schema version 1. Parse `verified` and structured error fields; never treat successful JSON serialization as a successful verification. Nonzero exit status remains authoritative for failures. Diagnostics and progress use stderr. Unknown schema versions should be rejected by downstream automation.

See [integration examples](https://github.com/k18labs/seal/blob/main/docs/INTEGRATION.md), [CLI reference](https://github.com/k18labs/seal/blob/main/docs/CLI.md), and [threat model](https://github.com/k18labs/seal/blob/main/docs/THREAT_MODEL.md).
