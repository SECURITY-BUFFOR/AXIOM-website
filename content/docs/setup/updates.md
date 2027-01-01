+++
title = 'Updates'
weight = 100
description = "Update AXIOM to a new version."
+++

One script does the whole update. Run it on the server, in the folder of AXIOM:

```sh
deploy/update.sh                                                # source installs: git pull, build
deploy/update.sh --image registry.example.com/axiom:1.2.0      # installs from images you built and pushed
```

The script makes a backup into `deploy/backups/`, updates (image installs are never rebuilt from
source; without `--image` they pull the configured tags again, so a new version needs its name), restarts (migrations run on
start), waits for AXIOM and runs `axiom check`, which fails the update when the database,
migrations or Redis are not in order. It also brings the files in `deploy` of the new version; for an unpacked archive it prints
the command that gets them. Updating needs Docker 25 or newer.

Every run also gets the newest Chromium and system packages in the images, and the newest PostgreSQL 16, Redis 7 and proxy. So
it is worth running now and then without a new version, too.

Releases follow semantic versioning; read the [changelog](https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/CHANGELOG.md) before major
upgrades.

## When an update fails

The script says what went wrong and prints the steps that go back to the version before, with the backup that it has just made.
What was entered after that backup is lost. Otherwise there is no way back to an older version.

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
