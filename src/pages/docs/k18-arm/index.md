---
layout: ../../../layouts/DocsLayout.astro
title: k18-arm
project: k18-arm
description: Read and contribute to the AArch64 system design in the current k18-arm checkout.
repository: https://github.com/k18labs/k18-arm
---

## Current checkout status

The current checkout contains architecture documentation and planning material only. It does not contain an EFI application, kernel, build scripts, firmware profile, or bootable image. There is no runnable installation or deployment workflow in this checkout.

The organization’s earlier project plans describe an assembly-first AArch64 system, but a design goal is not an implemented capability. Do not use old build commands or QEMU results as evidence for the current source tree until the relevant files and checks are present again.

## Read the design

Start with the [architecture document](https://github.com/k18labs/k18-arm/blob/main/docs/architecture.md), then review the [active port plan](https://github.com/k18labs/k18-arm/blob/main/docs/superpowers/plans/2026-12-01-aarch64-port.md). Distinguish proposed boot, memory, networking, and HTTPS behavior from code that exists in this checkout.

## Contribute to planning

There is no current build or automated test command because the checkout has no executable source or build system. A planning contribution should document assumptions, interfaces, failure behavior, trust boundaries, and what acceptance evidence will be required. When code is introduced, add a reproducible build, tests, and an operator guide that match the checked-in files.
