---
layout: ../../../layouts/DocsLayout.astro
title: Seal Directory Manifests
project: seal
description: Create, inspect, compare, sign, and verify deterministic directory manifests.
repository: https://github.com/k18labs/seal
---

## Create a manifest

```sh
seal manifest create ./dist --output release.manifest
seal manifest inspect release.manifest
```

The manifest is deterministic and records the selected file tree and digests. Review [manifest format](https://github.com/k18labs/seal/blob/main/docs/MANIFEST_FORMAT.md) before consuming it in another implementation. Symlinks, reparse points, special objects, unsafe/unrepresentable paths, and files that change while being read are rejected.

## Sign and verify a release tree

```sh
seal manifest sign release.manifest --key ./keys/release \
  --output release.manifest.seal
seal manifest verify release.manifest --root ./dist \
  --signature release.manifest.seal --public-key ./keys/release.pub
```

Verification checks the exact file set rooted at `--root`; extra or missing files are not silently ignored. Obtain the expected public-key fingerprint independently. A valid manifest signature does not make an untrusted key trustworthy.

## Compare manifests

```sh
seal manifest compare release-a.manifest release-b.manifest --json
```

Compare reports added, removed, and changed manifest entries. It explicitly does not read or verify files on disk, so it is not a substitute for `manifest verify`.

## Automation

Manifest create, inspect, compare, and verify support JSON schema version 1. Progress is written to stderr so JSON output remains parseable on stdout. Verification exits nonzero on failure. See [CLI semantics](https://github.com/k18labs/seal/blob/main/docs/CLI.md) before building a wrapper around output formats or exit status.
