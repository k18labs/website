---
layout: ../../../layouts/DocsLayout.astro
title: k18-arm Current Status
project: k18-arm
description: Determine what is available in the current k18-arm checkout and what remains proposed work.
repository: https://github.com/k18labs/k18-arm
---

## Current checkout

The checkout currently contains documentation and planning material only. It has no EFI app, kernel sources, Makefile, tool scripts, firmware assets, build outputs, or automated tests. There is no command to boot or deploy k18-arm from this tree.

## How to interpret earlier evidence

Earlier branch or release evidence, if available, applies only to the source revision, test artifacts, firmware, and commands that produced it. It does not establish that the same files exist in this checkout. Check the repository revision and actual paths before following historical instructions.

## Roadmap status

The architecture and plan are inputs to future implementation, not a verified roadmap completion report. A capability becomes available only when code is present, can be built reproducibly, and its acceptance checks run against the current source. Physical hardware support additionally needs hardware evidence; QEMU-only tests are not enough.

## License visibility

The current checkout also lacks a license file. Do not infer a permission grant from project branding or another K18Labs repository. Check the actual repository revision and license before reusing any project source or marks.
