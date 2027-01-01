+++
title = 'Write a plugin'
weight = 240
description = "The manifest, the frontend, and the three kinds of plugins."
+++

A plugin is a directory with a `plugin.toml` manifest, found through `PLUGIN_DIRS` (in Docker:
the folder `plugins` of AXIOM) and [switched on](/docs/plugins/installing/) through the `ENABLED_PLUGINS` setting (names or ids,
environment or settings page; restart to apply). `axiom plugin list|enable|disable|secret|new` manages them from the command line.

| Kind | Runs | Use for |
|------|------|---------|
| static (`backend.kind = "none"`) | browser only | pages that need no server logic |
| `wasm` | WebAssembly module inside AXIOM, sandboxed, with time and memory limits | small integrations, custom API routes, event hooks |
| `sidecar` | your own HTTP service, any language | heavy or long-running work |
| builtin | compiled into AXIOM | first-party plugins: `scanimport`, `numbering`, `mdexport`, `hooks`, `branding` |

## Manifest

```toml
id = "53c38b8f-206b-4f0c-bafe-ecab1063dfa9"   # stable UUID
name = "demoplugin"                           # lowercase letters, digits, underscores
version = "1.0.0"
min_axiom_version = "0.1"

[backend]
kind = "wasm"                    # none | wasm | sidecar
module = "backend/plugin.wasm"   # wasm
# url = "http://myplugin:9000"   # sidecar
# secret = "…"                   # sidecar: the key for the signature, 32 characters or more
# pin = "sha256//…"              # sidecar: fingerprint of the key of its certificate
allowed_hosts = []               # wasm: hosts reachable with the PDK's HTTP functions
timeout_ms = 5000
memory_max_pages = 1024          # 64 KiB pages

[frontend]
entry = "plugin.js"              # relative to static/
static = "static"

[[configuration]]                # shown in Settings, read with axiom_config_get
id = "PLUGIN_DEMOPLUGIN_GREETING"
type = "string"
default = "Hello"

[hooks]
events = ["project.*", "finding.created"]
```

Events: `project.created`, `project.updated`, `project.finished`, `project.archived`,
`project.deleted`, `finding.created`, `finding.updated`, `finding.deleted`, `section.updated`.
Event JSON: `{type, project_id, object_id, user_id, timestamp, data}`; live edits carry
`data.live = true` and come at most every 30 seconds for each object.

A plugin is not started when its manifest names a setting that belongs to AXIOM or another plugin, or when one of its settings
has a value that it cannot use. `axiom plugin list` says why.

## Frontend

Files in `static/` are served at `/static/plugins/<id>/`. The entry module's default export
registers pages:

```js
export default function ({ plugin, pluginHelpers }) {
  pluginHelpers.addRoute({
    scope: 'main',                 // or 'project' (page per project, gets route.params.projectId)
    route: { path: 'demo', component: () => pluginHelpers.iframeComponent({ src: 'index.html' }) },
    menu: { title: 'Demo', icon: 'mdi-puzzle-outline' },
  });
}
```

Pages run in an iframe with the AXIOM session; call your API at `/api/plugins/<id>/api/...` and
send the `csrftoken` cookie as `X-CSRFToken` on writes. The content security policy allows only
same-origin scripts: put JavaScript in files, not inline.

To look like the rest of AXIOM, link the shared stylesheet from your page:

```html
<link rel="stylesheet" href="/static/plugin-ui/plugin-ui.css" />
```

It brings the AXIOM fonts and colours and follows the user's light or dark theme (AXIOM sets
`data-theme` on the iframe's `<html>` and keeps it in sync). Corners are square, and the accent
(`--ax-primary`) is a solid field with `--ax-on-primary` text on it, not a text colour. The pixel
face (`--ax-machine`) is for headings and buttons, at 16px or 32px only. Building blocks: `.ax-page` (page
container), `.ax-title`, `.ax-lead`, `.ax-card`, `.ax-row`, `.ax-field` (label + input),
`.ax-check`, `.ax-btn` and `.ax-btn--primary`, `.ax-drop` (file drop area), `.ax-status`
(`.is-ok`, `.is-error`), `.ax-list`, `.ax-muted`. The [demo plugin](/docs/plugins/demo/) and the builtin "Import scan"
page use it.

## WebAssembly plugins

Build with [extism-pdk](https://github.com/extism/rust-pdk) for `wasm32-unknown-unknown`
(`axiom plugin new <name>` creates a working skeleton; the [demo plugin](/docs/plugins/demo/) shows every feature).

Exports:

* `handle_http(request) -> response` for `/api/plugins/<id>/api/<path>` (logged-in users only).
  Request: `{method, path, query, headers, body, body_base64, user}`; response:
  `{status, headers, body}` (a JSON `body` is sent as JSON). Of the headers,
  `content-type`, `content-disposition`, `content-language`, `etag` and `location` are passed on.
* `on_event(event)` for subscribed events.

Host functions (strings in and out):

| Function | Purpose |
|----------|---------|
| `axiom_log(level, message)` | write to the AXIOM log |
| `axiom_config_get(id)` | value of one of the plugin's own settings (JSON) |
| `axiom_kv_get(key)`, `axiom_kv_set(key, json)`, `axiom_kv_delete(key)`, `axiom_kv_list(prefix)` | the plugin's private key-value store |
| `axiom_api_call({method, path, body})` | call `/api/v1/...` as the user of the current request, with the same permission checks |

Plugins have no direct database access: everything goes through the key-value store or the API,
so a plugin can never see more than the user it serves.

## Sidecar plugins

AXIOM forwards `/api/plugins/<id>/api/<path>` to `<url>/<path>` and POSTs subscribed events to
`<url>/events` (`{"event": …}`). Without a 2xx answer it sends an event again after 2, 10 and 30 seconds, so the same one can
come twice. Users cannot call `/events`, nor paths with `.` or `..` segments,
backslashes or control characters (`400`). Every request carries:

* `X-Axiom-Plugin`, `X-Axiom-Timestamp` (unix seconds), `X-Axiom-Request-Id`
* `X-Axiom-User`: base64 JSON `{id, username, name, is_superuser, is_admin, …}` (empty for events)
* `X-Axiom-Signature-V2`: hex HMAC-SHA256 over these values joined with `"\n"`: `v2`, timestamp,
  request id, method, path, query, hex SHA-256 of the body, `X-Axiom-User`. The path is
  percent-decoded and starts with `/` (without the path of the plugin's `url`); the query is as
  sent, without `?`, and empty when there is none
* `X-Axiom-Signature`: the first version, hex HMAC-SHA256 over
  `timestamp + "\n" + request_id + "\n" + method + "\n" + path + "\n" + X-Axiom-User`. It does
  not protect the query and the body; check `X-Axiom-Signature-V2` instead

The key is `secret` in `plugin.toml`. Without that line AXIOM derives one from its `SECRET_KEY`.
`axiom plugin secret <name>` prints the one that counts. Reject requests with a wrong signature or
an old timestamp; never trust `X-Axiom-User` without checking the signature. In Python:

```python
message = "\n".join(["v2", h["X-Axiom-Timestamp"], h["X-Axiom-Request-Id"], method, path, query,
                     hashlib.sha256(body).hexdigest(), h["X-Axiom-User"]])
expected = hmac.new(secret.encode(), message.encode(), hashlib.sha256).hexdigest()
ok = hmac.compare_digest(expected, h["X-Axiom-Signature-V2"])
```

If the certificate of the service comes from no public authority, put the fingerprint of its key into `pin`, as curl writes
it for `--pinnedpubkey`. AXIOM then accepts this key under any name, and besides it every certificate that it would accept
without `pin`:

```sh
openssl x509 -in service.pem -noout -pubkey | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | base64
```

Both lines stay on the server: AXIOM serves only the folder `static` of a plugin.
