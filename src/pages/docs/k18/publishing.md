---
layout: ../../../layouts/DocsLayout.astro
title: k18 Publishing
project: k18
description: Prepare and publish a k18 static-site image using a verified rescue workflow.
repository: https://github.com/k18labs/k18
---

## Read before running

Publishing writes a boot image over the target server disk. It can cause downtime or make a server unrecoverable if the host, rescue, boot, or disk values are wrong. Read the complete [server guide](https://github.com/k18labs/k18/blob/main/docs/server.md), identify your provider's supported boot path, confirm backups, and test restore access first.

## Understand the command

The repository's `publish` workflow packs the site, obtains or reuses a certificate through its rescue flow, writes the image, verifies the write, reboots, and waits for a verified fetch. Rescue/boot/reset command strings execute through the local shell as the user running k18. Treat them as trusted code; do not interpolate untrusted network, issue, or pull-request values into them.

```sh
./k18 publish ./site SERVER_IP -n example.org \
  --san www.example.org \
  --rescue 'PROVIDER_RESCUE_COMMAND'
```

All uppercase values are placeholders. Consult the exact provider example in the server guide. First publication may require `--first` when the existing machine has no identity material to prove itself. Do not add `--first` casually: it changes the rescue identity requirement.

## Before the write

Confirm the target IP/name and provider resource ID refer to the same machine. Confirm the rescue system can access the intended disk and that the boot command returns to that disk. Keep provider CLI credentials scoped to this operation. Use `--disk` when the rescue system exposes more than one disk, following provider instructions.

The publish tool aims to avoid writing when packing fails or no valid certificate is available. A partial write failure can leave the machine in rescue and require `--first` on the next attempt; plan console access before starting.

## Certificate lifecycle

The image includes the certificate and private key. A content or certificate change requires a new image. There is no autonomous in-image renewal. Use `publish --if-due` from a trusted host scheduler only after testing the provider rescue workflow and protecting credentials. See [commands](https://github.com/k18labs/k18/blob/main/docs/commands.md) for exact flags and [pitfalls](https://github.com/k18labs/k18/blob/main/docs/pitfalls.md) for edge cases.
