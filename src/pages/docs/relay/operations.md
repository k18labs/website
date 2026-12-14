---
layout: ../../../layouts/DocsLayout.astro
title: Relay Operations
project: relay
description: Deploy Relay as a bounded service, manage listeners and keys, and diagnose proxy failures.
repository: https://github.com/k18labs/relay
---

## Deployment status

Relay is not a production release. Sustained native-host performance characterization, broad protocol interoperability, independent security review, and verified release artifacts remain incomplete. Operate it only in a controlled environment until maintainers publish a verified release and close the stated gates.

## Service account and files

Run with a dedicated unprivileged account. Restrict the TOML file, certificate private key, and any upstream CA bundle to the service identity. Startup validates files before binding. Certificate and key paths resolve from the process working directory, so configure the service working directory explicitly. Relay does not issue or renew certificates and does not implement privilege dropping.

The repository provides a systemd unit under `deploy/systemd/`. Review the unit, user/group, filesystem paths, file-descriptor limits, and stop timeout for the target host. The firewall should allow only intended clients to reach the listener and Relay to reach only configured upstreams.

## Network exposure

Open TCP for HTTP/1.1 and HTTP/2. Open UDP on the same numeric port for HTTP/3 when required. In container platforms, publish both protocols explicitly. Keep upstream routes narrow and bind to loopback during initial validation. Do not expose the admin or metrics interface; Relay has no network administration API.

## Startup and request diagnostics

Run `relay check --config FILE` before restart. If the process cannot bind, check port ownership for both TCP and UDP. If upstream requests fail, verify origin reachability from the service identity and upstream certificate trust. If clients see timeout or truncated responses, inspect configured response/body deadlines and the client's ability to continue reading. `CONNECT` and protocol upgrades are intentionally unsupported; forwarded identity headers are stripped.

See the detailed [troubleshooting guide](https://github.com/k18labs/relay/blob/main/docs/TROUBLESHOOTING.md), [deployment checklist](https://github.com/k18labs/relay/blob/main/docs/DEPLOYMENT.md), and [release checklist](https://github.com/k18labs/relay/blob/main/docs/RELEASE_CHECKLIST.md).
