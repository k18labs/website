---
layout: ../../../layouts/DocsLayout.astro
title: k18 Quickstart
project: k18
description: Package a static site and test its bootable HTTPS image in QEMU.
repository: https://github.com/k18labs/k18
---

## What this quickstart covers

k18 turns a static directory into an x86-64 image that serves HTTPS. It has no shell or general-purpose filesystem; page content and certificate are included in the image. This guide covers local testing only. For remote publishing, use the separate [publishing guide](../publishing/) after reviewing provider recovery instructions.

## Host requirements

Use Linux with GNU Make and the build tools listed in the repository README. The CPU must support RDRAND, AES-NI, PCLMULQDQ, SSE4.1, BMI2, and ADX. QEMU is required for local tests. Runtime boot requires BIOS, UEFI with Secure Boot disabled, or GRUB and a virtio-net device.

## Build the example site

Put the static files under `www/`, then run:

```sh
make
./k18 run build
```

The pack step creates a local boot image and disk image. The runner launches QEMU with local port forwarding. Use the generated CA file to verify HTTPS; do not suppress certificate validation. For explicit QEMU and curl commands, consult the root README and `measure.sh`.

## Check content changes

Change a file under the site directory and rebuild. k18 packages the content in the image; it does not watch a writable host directory at runtime. Verify paths, compression, response headers, GET/HEAD behavior, and certificate hostname in QEMU before publishing.

## Where to go next

Read [runtime and operational behavior](../operations/), [publishing](../publishing/), and the [command reference](https://github.com/k18labs/k18/blob/main/docs/commands.md). Keep local private keys and certificates under ignored build directories and out of Git.
