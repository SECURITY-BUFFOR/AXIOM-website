+++
title = 'Demo plugin'
weight = 235
description = "A complete example to download, with its source."
+++

[**Download the demo plugin**](/downloads/axiom-demoplugin.zip) (ZIP, with its source)

It shows every part of a [WebAssembly plugin](/docs/plugins/writing/) at work, and is a good start for one of your own:

* `plugin.toml`: the manifest, with a setting and events
* `backend/src/lib.rs`: API routes, stored values, calls to the API of AXIOM, event hooks
* `backend/plugin.wasm`: the same, built
* `static/`: a page in the menu, in the look of AXIOM

AXIOM does not come with it, because nobody needs it to write reports.

## Try it

Use an AXIOM for trying things out, not the one with your reports. Unpack the plugin in the folder `plugins`:

```sh
unzip axiom-demoplugin.zip -d plugins
```

Add `demoplugin` to the plugins in `deploy/app.env`, and start AXIOM again:

```sh
ENABLED_PLUGINS=scanimport,mdexport,demoplugin
```

```sh
cd deploy && docker compose up -d
```

The menu now has the entry "Demo Plugin". More about these steps: [Switch plugins on](/docs/plugins/installing/).

## Change it

After a change in `backend/src/lib.rs`, build it again and restart AXIOM. You need Rust with the target
`wasm32-unknown-unknown`:

```sh
rustup target add wasm32-unknown-unknown
sh plugins/demoplugin/build.sh
```

For a plugin of your own, take a new `id` and `name` in `plugin.toml`, or begin with the smaller skeleton that
`axiom plugin new <name>` makes.

## Remove it

Take `demoplugin` out of `ENABLED_PLUGINS`, delete the folder `plugins/demoplugin`, and start AXIOM again.
