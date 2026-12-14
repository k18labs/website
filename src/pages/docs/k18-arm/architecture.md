---
layout: ../../../layouts/DocsLayout.astro
title: k18-arm Architecture Proposal
project: k18-arm
description: Read the proposed AArch64 architecture while distinguishing design intent from current implementation.
repository: https://github.com/k18labs/k18-arm
---

## Current source state

The current checkout contains architecture and planning documents only. It has no bootable code, build system, firmware profile, or runtime. The architecture page below describes proposals and cannot be used to build a system.

## Proposed system shape

The plan proposes a UEFI-to-ELF handoff into a small freestanding AArch64 kernel. The kernel would own memory/platform initialization, exception handling, timer and entropy services, virtio networking, and a bounded static HTTPS server. The intended product direction is related to the x86-64 k18 static server, but the ARM architecture and firmware contract require their own implementation and verification.

## Review the boundaries

For each proposed feature, ask what code would enforce it, what firmware/hardware assumptions it depends on, and which failure states halt safely. Networking and TLS must not be described as available until end-to-end tests exercise the exact shipped source and firmware profile.

## Source documentation

Read [`docs/architecture.md`](https://github.com/k18labs/k18-arm/blob/main/docs/architecture.md) and the [port planning document](https://github.com/k18labs/k18-arm/blob/main/docs/superpowers/plans/2026-12-01-aarch64-port.md). Keep this page explicitly labeled as a proposal until implementation is present again.
