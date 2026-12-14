---
layout: ../../../layouts/DocsLayout.astro
title: Memguard Security Boundaries
project: memguard
description: Understand Memguard's in-process protection model, platform dependence, reporting exposure, and exclusions.
repository: https://github.com/k18labs/memguard
---

## Protection model

Memguard routes allocations through pools or dedicated mappings and uses metadata validation, redzones, guard pages, quarantine, and diagnostic events according to policy. Protection is in-process and depends on allocator use, platform support, configuration, and correct application integration. Pool thresholds remain provisional.

Memguard is not a process sandbox, does not make unsafe code universally memory-safe, and cannot prevent all memory corruption. A non-strict profile can continue with reduced protection; inspect degradation events. A successful `doctor` check does not prove that a workload is protected as intended.

## Fault reporting

An emergency notice can confirm access only when the fault address falls in a registered inaccessible guard page or fully inaccessible dedicated quarantine mapping. Other faults remain suspected. Even a confirmed protected-range access does not establish the programming error that caused it. Notices are not persisted reports.

## Data exposure

Stack frames and module bases can reveal address layout. Reports are bounded and omit memory contents, environment values, and absolute paths. Restrict the diagnostic output directory and retain only the reports needed for debugging. Symbolize using trusted local debug artifacts; do not upload sensitive dumps to an untrusted service.

## Platform and third-party boundaries

Current implementation/support evidence is limited to Windows and Linux x86-64/ARM64; macOS is deferred. Optional allocator comparisons do not provide equivalent protection. Review [security policy](https://github.com/k18labs/memguard/blob/main/SECURITY.md), [platform support](https://github.com/k18labs/memguard/blob/main/docs/platform/support-matrix.md), and [release gates](https://github.com/k18labs/memguard/blob/main/docs/release-gates.md).
