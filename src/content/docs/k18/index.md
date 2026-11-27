---
title: Project overview
description: Scope and stated design characteristics of the k18 operating system.
project: k18
order: 1
track: development
---

# k18 overview

k18 is described as an x86-64 operating system written in assembly for serving static websites directly over HTTPS.

## Design scope

The project's supplied description identifies a purpose-built static hosting model, TLS 1.3, a small runtime footprint, and reproducible builds as design characteristics.

The project repository documents the implementation, tests, security and benchmark evidence. Those remain project-reported results and are not independently verified by this site.

## Package a static site

After building this website, the generated files are in `dist/`. From the k18 repository root, the current CLI documents this command form:

```sh
./k18 pack /absolute/path/to/website/dist/ -n example.org
```

Replace the directory with the actual path to `dist/` and `example.org` with the hostname for the site. The repository documents image output under `build-example.org/`, including `os.bin` and `disk.img`. Check the current k18 documentation before using the command with a later CLI version.

The current k18 documentation describes one site per server, GET and HEAD requests, a 4 KB request limit, and TLS 1.3 clients. Review its current compatibility notes before choosing it as a host.

## Not documented here

For implementation, supported hardware, security testing, and benchmark methodology, see the [current k18 repository](https://github.com/k18labs/k18), its [server notes](https://github.com/k18labs/k18/blob/main/docs/server.md), and [benchmark notes](https://github.com/k18labs/k18/blob/main/bench/README.md).

## Source

The source repository is [k18 on GitHub](https://github.com/k18labs/k18).
