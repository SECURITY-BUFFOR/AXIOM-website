+++
title = 'Command line'
weight = 110
description = "The commands of the axiom program."
+++

In Docker, run a command with `docker compose exec axiom axiom <command>` in the folder `deploy`.

| Command | |
|---------|---|
| `axiom serve [--migrate]` | API server and web interface |
| `axiom worker` | Background jobs and periodic maintenance. Workers announce themselves in Redis; while none is running, jobs such as "Run now" on the Tasks page run inside `axiom serve` |
| `axiom migrate` | Apply database migrations |
| `axiom user create --username NAME [--superuser]…` | Create a user |
| `axiom seed [--as USER]` | Add the starter design and templates that are missing |
| `axiom keygen` | Print new secrets for `app.env` |
| `axiom check` | Validate configuration and connectivity |
| `axiom backup --output FILE` / `axiom restore --input FILE --yes` | [Backups](/docs/setup/backups/) |
| `axiom plugin list\|enable\|disable\|secret\|new` | [Plugins](/docs/plugins/installing/) |
