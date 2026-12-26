+++
title = 'Backups and restore'
weight = 90
description = "Make backups of AXIOM and restore one."
+++

## Backups

A backup contains the whole database and all uploaded files, encrypted with `BACKUP_KEY`
(PBKDF2-SHA256 key derivation, AES-256-GCM in chunks). Data stays encrypted with
`ENCRYPTION_KEYS` inside it.

* Command line: `axiom backup --output axiom.axiombak` (or `--output -` for stdout):
  `docker compose exec -T axiom axiom backup --output - > axiom.axiombak`.
* Web interface: **Admin → Backup** (superusers), or `POST /api/v1/utils/backup/` with the key.
* The backup log (**Admin → Backup**) shows when backups ran; AXIOM notifies superusers when no
  backup was made for a while.

Keep backups and `deploy/app.env` (with `ENCRYPTION_KEYS` and `BACKUP_KEY`) in different places.

With the [HTTPS proxy](/docs/setup/https/#the-proxy-that-comes-with-axiom), keep a copy of `.env`, `certs/` and `authority/` from
`deploy/proxy` as well. On a new server, put them there before you run `deploy/install.sh --proxy`.

## Restore

`axiom restore --input FILE --yes` **replaces all data** of the instance. It needs the same
`BACKUP_KEY`, the same `ENCRYPTION_KEYS`, and the same or a newer AXIOM version (migrations run
after the restore). Stop `axiom-worker` first:

```sh
docker compose stop axiom-worker
docker compose cp axiom.axiombak axiom:/tmp/restore.axiombak
docker compose exec axiom axiom restore --input /tmp/restore.axiombak --yes
docker compose restart
```
