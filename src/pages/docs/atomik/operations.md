---
layout: ../../../layouts/DocsLayout.astro
title: Atomik Operations
project: atomik
description: Operate Atomik workload lifecycle, logs, backups, credentials, and recovery.
repository: https://github.com/k18labs/atomik
---

## Observe the control plane

Use `atomik doctor` for local prerequisites and `atomik atoms list` for workloads. `atomik inspect <id-or-namespace/name>` reports desired and observed state; use it to distinguish accepted desired changes from completed reconciliation. `atomik logs <id>` reads the bounded workload log view. Native logs are persisted with rotation/quota settings; recovered native processes cannot be reattached to the old stdout/stderr pipe.

## Lifecycle changes

Scale explicitly and inspect the result:

```sh
atomik scale namespace/name --replicas 3
atomik inspect namespace/name
```

Scaling currently uses recreate behavior and may cause downtime. Stop requests are desired-state changes; wait for the daemon to confirm process exit. If process identity becomes ambiguous after restart, Atomik reports unknown state and refuses unsafe signaling/restart rather than guessing.

Rollback restores a previous specification as a new audited revision. It does not reverse database writes, external requests, or other workload side effects and may resume older code. Review the target revision and health behavior before using it.

## Backup and restore

Stop the daemon before creating a validated state and credential backup:

```sh
atomik backup create --output atomik-backup.bin --data-dir /var/lib/atomik
atomik backup restore --input atomik-backup.bin --data-dir /var/lib/atomik-restored
```

Restore publishes only to a new data directory and refuses to overwrite an existing one. Backups do not include workload processes, logs, or secret values. Stop workloads on the source host before bringing restored desired state online elsewhere to avoid running duplicate copies.

## Credential recovery and secrets

If the administrator token is lost, stop the daemon, obtain exclusive access to its data directory, and run `atomik auth rotate-admin --data-dir <path>`. Rotation revokes all existing credentials and prints the replacement once. Re-provision secrets independently after restore. Protect the data directory with POSIX permissions or a Windows ACL for the service identity.

## Distributed mode

The assignment protocol does not make the distributed agent capability production ready. `distributed_agents` remains disabled until restart, partition, and recovery gates pass. Do not use lease expiration as permission to take over a workload; reservations remain held until authenticated stop confirmation. See the [Linux Bond runbook](https://github.com/k18labs/atomik/blob/main/docs/runbooks/linux-bond-provider.md) before any privileged provider experiment.
