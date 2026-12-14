---
layout: ../../../layouts/DocsLayout.astro
title: k18
project: k18
description: Build, test, and publish a static HTTPS site as a compact bootable x86-64 image.
repository: https://github.com/k18labs/k18
---

## What k18 is

k18 packages a static site and certificate into a compact x86-64 boot image that serves HTTPS. It has a deliberately narrow HTTP surface and no shell or general-purpose filesystem. A content or certificate change requires a new image. The project is work in progress; validate the exact target platform and server recovery path before publishing.

## Requirements

The CPU needs RDRAND, AES-NI, PCLMULQDQ, SSE4.1, BMI2, and ADX. Boot via BIOS, UEFI without Secure Boot, or GRUB, with a virtio-net device. For development, use the GNU toolchain, Make, and QEMU. See the README for tested host requirements.

## Build and test locally

Put static content in `www/`, then:

```sh
make
./k18 run build
```

The local runner launches QEMU and forwards HTTPS to localhost. Use the generated CA to verify the certificate rather than disabling TLS checks. The repository's regression and client suites include `make test`, `./measure.sh`, `tools/suite.sh`, and `tools/sitetest.sh`; see the root README for required packages and optional external suites.

The image contains the site and certificate material. Protect ignored `build*/` and `cert*/` directories; do not commit generated private keys.

## Publish safely

Read the provider-specific [server guide](https://github.com/k18labs/k18/blob/main/docs/server.md) and [pitfalls](https://github.com/k18labs/k18/blob/main/docs/pitfalls.md) first. The publish command enters the provider rescue environment and writes an image to the target disk. Confirm the target name, rescue boot method, backups, and recovery plan before running it.

```sh
./k18 publish site/ SERVER_IP -n example.org --san www.example.org \
  --rescue 'PROVIDER_RESCUE_COMMAND'
```

Replace every placeholder with provider-specific values. A publish operation can make the existing server unavailable if target or rescue configuration is wrong. The generated image uses DHCP by default. Schedule `publish --if-due` only from a trusted host with appropriate provider credentials if following the documented certificate renewal path.

## Runtime behavior and limits

The service is one static site per server image, serves GET/HEAD, accepts bounded request lines and selected headers, negotiates TLS 1.3, and redirects port 80 to HTTPS. It does not support dynamic handlers, uploads, ranges, user accounts, shell access, general file writes, or outbound connections. Updating content requires a new image and a restart/replacement window.

## Developer reference

Use `make test` for the core crypto suite and the QEMU suites listed above for integration and hostile-client coverage. `CLAUDE.md` defines repository-specific engineering rules. Read [commands](https://github.com/k18labs/k18/blob/main/docs/commands.md), [internals](https://github.com/k18labs/k18/blob/main/docs/internals.md), [assembly interface](https://github.com/k18labs/k18/blob/main/docs/assembly-interface.md), and [contributing](https://github.com/k18labs/k18/blob/main/CONTRIBUTING.md) before changing boot, network, or TLS code.
