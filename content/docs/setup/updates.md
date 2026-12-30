+++
title = 'Updates'
weight = 100
description = "Update AXIOM to a new version."
+++

One script does the whole update. Run it on the server, in the folder of AXIOM:

```sh
deploy/update.sh                                                # source installs: git pull, build
deploy/update.sh --image registry.example.com/axiom:1.1.0      # installs from images you built and pushed
```

The script makes a backup into `deploy/backups/`, updates (image installs are never rebuilt from
source; without `--image` they pull the configured tags again), restarts (migrations run on
start), waits for AXIOM and runs `axiom check`, which fails the update when the database,
migrations or Redis are not in order. Releases follow semantic versioning; read `CHANGELOG.md` before major
upgrades. Downgrades are not supported: restore the backup made before the upgrade instead.

## When a new version is out

Superusers see an alert above every page: the new version, the one that runs, and the command. It goes away with the
update. The cross hides it in this browser until the next version.

AXIOM asks once a day, by reading the version in the source on GitHub. The request contains nothing about your server or
your data; GitHub sees the address it comes from, as with `git pull`. **Run now** beside **Check updates** under **Tasks**
asks at once.

To switch it off, for example on a server without internet access, put this line into `deploy/app.env` and run
`docker compose up -d` in `deploy`:

```sh
UPDATE_CHECK=false
```
