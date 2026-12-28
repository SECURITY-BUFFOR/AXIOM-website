+++
title = 'Switch plugins on'
weight = 225
description = "Unpack a plugin, name it in app.env and start AXIOM again."
+++

For an AXIOM that `deploy/install.sh` set up with Docker:

1. Unpack the plugin in the folder `plugins` of AXIOM, so that it has a folder of its own there:

   ```sh
   unzip siphon-for-axiom.zip -d plugins
   ```

   This is the plugin of [SIPHON](https://siphon.securitybuffor.com/docs/axiom/import/), and its folder is
   `plugins/siphon`. If the server has no `unzip`: `apt install unzip`. The [builtin plugins](/docs/plugins/builtin/) need no folder.
2. Name every plugin that is to run in `deploy/app.env`:

   ```sh
   ENABLED_PLUGINS=scanimport,mdexport,siphon
   ```

3. Start AXIOM again:

   ```sh
   cd deploy && docker compose up -d
   ```

   `docker compose restart` does not read `app.env` again.

Without the line in `app.env`, `scanimport` and `mdexport` run, or what the settings page says. The line replaces both, so
keep the plugins that you use. The settings page shows the list, but nobody can change it there any more.

After a change in the files of a plugin run `docker compose restart axiom axiom-worker` in the folder `deploy`.

## What runs

```sh
docker compose exec axiom axiom plugin list
```

AXIOM's log names every plugin in the line that it cannot find: `docker compose logs axiom`. Then the name is misspelled,
the folder is in the wrong place, or AXIOM may not read it (`chmod -R a+rX plugins`).

## On the settings page or with a command

Without `ENABLED_PLUGINS` in `app.env`, administrators change the list on the settings page. This does the same:

```sh
docker compose exec axiom axiom plugin enable numbering
docker compose restart axiom axiom-worker
```

## Files and images

Git and the build of the images leave out what you put into `plugins`, because plugins can hold keys. The containers read
the folder itself. To build an image that has a plugin of yours in it, take it out of `.dockerignore`.
