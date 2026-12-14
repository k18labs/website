---
layout: ../../../layouts/DocsLayout.astro
title: k18-arm Design Contributions
project: k18-arm
description: Contribute architecture, threat analysis, and verification plans to the current design-only checkout.
repository: https://github.com/k18labs/k18-arm
---

## What can be changed now

The current checkout supports documentation and planning work. There is no source build or test suite. Proposals should improve the architecture, interfaces, failure semantics, threat model, or acceptance strategy without claiming a runnable capability.

## Review checklist

- State the firmware, CPU, memory-map, timer, interrupt, entropy, and device assumptions.
- Define ownership at each boot and privilege transition.
- Specify malformed-input and initialization-failure behavior, including whether the machine halts safely.
- Explain how the proposed test observes the behavior and what it cannot prove.
- Separate QEMU evidence from physical hardware claims.
- Identify secrets, keys, and generated output that must never enter source control.

## When implementation returns

Add assembly/source units and build manifests together. Provide a reproducible toolchain setup, deterministic host tests, QEMU scenarios, and a status page tying each claim to evidence. Add operator documentation only for flows that can actually be built from the current checkout.

Current references: [architecture](../architecture/) and [status](../status/).
