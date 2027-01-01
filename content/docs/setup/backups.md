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
`BACKUP_KEY`, the same `ENCRYPTION_KEYS`, and the same or a newer AXIOM version: older data is brought up to date on the way.
When an encryption key is missing, AXIOM says which one and changes nothing. `SECRET_KEY` may be another one; then everybody
signs in again. Stop `axiom-worker` first:

```sh
docker compose stop axiom-worker
docker compose cp axiom.axiombak axiom:/tmp/restore.axiombak
docker compose exec axiom axiom restore --input /tmp/restore.axiombak --yes
docker compose restart
```

When files were missing already as the backup was made, AXIOM says how many at the end.

## Move to another server

Install AXIOM there with the keys of the old server, then restore the backup as above:

```sh
deploy/install.sh --proxy --keys /root/old-app.env    # the app.env of the old server
```

`--keys` takes over `ENCRYPTION_KEYS`, `DEFAULT_ENCRYPTION_KEY_ID`, `ENCRYPTION_PLAINTEXT_FALLBACK` and `BACKUP_KEY`. Everything
else, also `SECRET_KEY`, is made anew. Sidecar plugins without a `secret` of their own get another one, see
`axiom plugin secret <name>`.
