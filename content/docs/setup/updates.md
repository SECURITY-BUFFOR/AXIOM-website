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
