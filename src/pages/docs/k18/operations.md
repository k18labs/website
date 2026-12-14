---
layout: ../../../layouts/DocsLayout.astro
title: k18 Operations
project: k18
description: Understand k18 boot, serving, certificate renewal, update, and recovery behavior.
repository: https://github.com/k18labs/k18
---

## Runtime contract

k18 serves one bundled static site. It accepts GET and HEAD requests over TLS 1.3, supports a bounded HTTP subset, and redirects port 80 to HTTPS. It does not provide dynamic routes, uploads, user sessions, a shell, or a general filesystem. A machine fault resets the system; there is no general-purpose service manager or shell to repair it in place.

## Addressing and networking

The default deployment obtains IPv4 through DHCP. IPv6 behavior depends on the address supplied and provider routing, as described in the server guide. The network interface is virtio. The system is optimized for the documented target; verify the exact CPU feature set and firmware before using other hosts.

## Updating a site

Every content or certificate change means building and publishing a replacement image. Plan a maintenance window and test the candidate image in QEMU first. The filesystem/content is not independently writable, so there is no file-copy update path inside the running machine. Use the documented publish or deploy command and verify the resulting HTTPS fetch.

## Certificate renewal

The image does not renew certificates itself. A trusted host job can invoke `publish --if-due` according to the repository's renewal instructions. Protect provider credentials, domain control, rescue command strings, and generated key material. Verify the renewed certificate from a real client after publishing.

## Recovery

Know the provider console/rescue path before deployment. A failed image write can leave the host booted in rescue; a successful disk write does not guarantee a firmware boot. Keep the last known-good static files and the provider recovery commands. See the [server guide](https://github.com/k18labs/k18/blob/main/docs/server.md) and [pitfalls](https://github.com/k18labs/k18/blob/main/docs/pitfalls.md).
