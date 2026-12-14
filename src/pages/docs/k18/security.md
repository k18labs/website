---
layout: ../../../layouts/DocsLayout.astro
title: k18 Security Boundaries
project: k18
description: Understand k18's small static-serving surface, key handling, TLS support, and deployment risks.
repository: https://github.com/k18labs/k18
---

## Reduced runtime surface

k18 has no shell, users, login, writable general filesystem, dynamic code loader, or outbound connections. Its network surface is intentionally limited to static GET/HEAD service and redirect behavior. Reduced functionality does not make the system invulnerable: protocol parsers, firmware, hardware, boot media, and the publish host remain part of the trust boundary.

## TLS and private keys

TLS 1.3 is supported with the documented cryptographic suite and CPU requirements. The certificate/private key and content are bundled into the image. Treat build and certificate directories as sensitive. The publish workflow may create a key on the host and place it on the target disk; it does not make that key public. Protect backups and host access accordingly.

## HTTP limits

Only a bounded subset of HTTP is implemented. The server does not support arbitrary methods or request headers; GET/HEAD and selected headers are accepted. Clients must support TLS 1.3 and the documented behavior. Do not advertise compatibility with browsers, proxies, or accelerators beyond the evidence in the project test suite.

## Deployment is high impact

Publishing overwrites the target disk from a rescue environment. Verify host identity and command strings. A broken write can leave the server unavailable; a faulty rescue command can target the wrong machine or device. Provider CLI commands passed to k18 execute locally through a shell, so do not construct them from untrusted text.

See the repository [security policy](https://github.com/k18labs/k18/blob/main/SECURITY.md), [pitfalls](https://github.com/k18labs/k18/blob/main/docs/pitfalls.md), and [server instructions](https://github.com/k18labs/k18/blob/main/docs/server.md). k18 remains work in progress.
