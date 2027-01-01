+++
title = 'Configuration'
weight = 60
description = "Settings from the environment: services, storage and single sign-on."
+++

AXIOM reads **static settings** from the environment (`deploy/app.env`); they need a restart.
**Dynamic settings** can be set in the environment too (then they are read-only in the web
interface) or under **Settings** by superusers; they apply immediately.

Put a value with `$`, `#`, quotes or spaces in single quotes: `EMAIL_HOST_PASSWORD='pa$word'`. AXIOM does not start with a value
that it cannot use, such as `EMAIL_PORT=smtp`, and says which one it is. `docker compose run --rm axiom check` says so before
you restart it.

| Setting | Default | Description |
|---|---|---|
| `SECRET_KEY` | — | Signs sessions and tokens. Required, at least 50 random characters (`axiom keygen`). |
| `ENCRYPTION_KEYS` | — | JSON list of data encryption keys (`[{"id": "…", "key": "<base64 32 bytes>", "cipher": "AES-GCM", "revoked": false}]`). Losing them makes data unrecoverable. |
| `DEFAULT_ENCRYPTION_KEY_ID` | — | Key used for new data; older keys still decrypt. AXIOM does not start without a usable one. Rotate by adding a key and switching this id. |
| `ENCRYPTION_PLAINTEXT_FALLBACK` | `false` | Read unencrypted values (data imported from instances without encryption). |
| `BACKUP_KEY` | — | Encrypts backups; at least 20 characters. Without it backups are disabled. |
| `ALLOWED_HOSTS` | `*` | Host names of the instance (comma separated). Needed for origin checks, FIDO2, password reset. |
| `SECURE_SSL_REDIRECT` | `false` | Behind TLS: mark cookies `Secure`, send HSTS. |
| `USE_X_FORWARDED_HOST` | `false` | Trust `X-Forwarded-Host` from the reverse proxy. |
| `USE_X_FORWARDED_FOR` | `false` | Take the client address (login limits) from the last `X-Forwarded-For` entry, which the reverse proxy must set. Enable only behind a proxy. |
| `DATABASE_URL` | — | `postgres://user:password@host:5432/db` (or `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USER`, `DATABASE_PASSWORD`). |
| `DATABASE_POOL_MAX` | `8` | Database connections per process, at least 3. |
| `REDIS_URL` | — | `redis://:password@host:6379/0`. Needed for several instances (collaboration fan-out, job queue); without it one instance works alone. Queued jobs go to `axiom worker` when one is running and run in the server process otherwise. |
| `BIND_ADDRESS` | `0.0.0.0:8000` | Listen address of `axiom serve`. |
| `SESSION_COOKIE_AGE` | `50400` | Session lifetime in seconds. |
| `MEDIA_ROOT` | `./data` | Base directory of uploaded files on the file system. |
| `FRONTEND_DIR` | `./web/dist` | Built web interface. |
| `PDF_SIDECAR_URL` | — | PDF service (WeasyPrint). Without it Chromium prints PDFs (reduced fidelity). |
| `PDF_RENDER_SCRIPT_PATH` | — | Report render bundle (`web/rendering/dist/bundle.js`). |
| `CHROMIUM_EXECUTABLE` | auto | Chromium used for HTML rendering. |
| `PDF_RENDERING_TIME_LIMIT` | `300` | Seconds per PDF, in AXIOM and in the PDF service. The time in the queue does not count; after two minutes there, AXIOM says that the server is busy. |
| `PDF_RENDER_CONCURRENCY` | `2` | Parallel renders per instance. |
| `SPELLCHECK_URL` | — | LanguageTool server for spell checking. |
| `PLUGIN_DIRS` | — | Directories with plugins (comma separated). A plugin that is in several counts in the first. With Docker, plugins go into the folder `plugins` of AXIOM, see [Switch plugins on](/docs/plugins/installing/). |
| `MFA_FIDO2_RP_ID` | first `ALLOWED_HOSTS` entry | WebAuthn relying party id for security keys. |
| `MFA_SERVER_NAME` | `AXIOM` | Issuer name shown in authenticator apps. |
| `EMAIL_HOST`, `EMAIL_PORT` (25), `EMAIL_USE_TLS`, `EMAIL_USE_SSL`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_TIMEOUT` (10), `DEFAULT_FROM_EMAIL` | — | Outgoing email (password reset). |
| `DISABLE_WEBSOCKETS` | `false` | Clients use the HTTP polling fallback for collaboration. |
| `DISABLE_PERIODIC_TASKS` | `false` | Do not run maintenance in `axiom serve` (when `axiom worker` runs). |
| `UPDATE_CHECK` | `true` | Ask GitHub once a day for a [new version](/docs/setup/updates/#when-a-new-version-is-out) and tell superusers. |
| `UPDATE_CHECK_URL` | `Cargo.toml` on GitHub | Where the newest version is read, if you update from a copy of the source of your own: the address of the `Cargo.toml` there. |
| `LOAD_CONFIGURATIONS_FROM_DB` | `true` | Use dynamic settings saved in the database. |
| `UPLOAD_RANDOMIZE_NAME` | `true` | Add a random suffix to uploaded file names. |
| `IMPORT_MAX_ENTRIES` | `10000` | Most files and folders an uploaded archive (design, template, project or notes import) may contain. |
| `IMPORT_MAX_UNPACKED_SIZE` | `1073741824` | Most bytes an uploaded archive may hold once unpacked (1 GiB); larger archives are refused before anything is stored. |
| `IMPORT_MAX_JSON_SIZE` | `67108864` | Largest single exported object (`<id>.json`) in an uploaded archive, in bytes (64 MiB). |
| `INSTANCE_TAGS` | — | Labels shown in the web interface (for example `staging`). |
| `AXIOM_ALLOW_INSECURE_DEFAULTS` | `false` | Start with placeholder secrets (development only). |
| `DEBUG` | `false` | Verbose errors (development only). |

## Storage

Uploads are stored per area: `UPLOADED_IMAGE`, `UPLOADED_FILE`, `UPLOADED_ASSET`,
`ARCHIVED_FILE`. `DEFAULT_STORAGE` (`filesystem` or `s3`) sets all of them; `<AREA>_STORAGE`
overrides one, `<AREA>_LOCATION` the directory or S3 prefix. S3: `DEFAULT_S3_ACCESS_KEY`,
`DEFAULT_S3_SECRET_KEY`, `DEFAULT_S3_SESSION_TOKEN`, `DEFAULT_S3_BUCKET_NAME`,
`DEFAULT_S3_ENDPOINT_URL`, `DEFAULT_S3_REGION`, or per area `<AREA>_S3_ACCESS_KEY` and so on.
Files are encrypted before they are stored when `ENCRYPTION_KEYS` is set.

## Single sign-on

* **OpenID Connect**: `OIDC_AUTHLIB_OAUTH_CLIENTS`, a JSON object per provider:
  ```json
  {"azure": {"label": "Microsoft", "client_id": "…", "client_secret": "…",
             "server_metadata_url": "https://login.microsoftonline.com/<tenant>/v2.0/.well-known/openid-configuration",
             "client_kwargs": {"scope": "openid email profile"},
             "user_identifier_claim": "email", "require_email_verified": false, "reauth_supported": true}}
  ```
  Register `https://<host>/login/oidc/<provider>/callback` as redirect URI. Users sign in when an
  administrator linked an identity (**Users → user → Sign-in methods**: provider id and the
  claim value, by default the email address). Authorization code flow with PKCE; claims come from
  the ID token received from the token endpoint and the userinfo endpoint.
* **Remote user**: `REMOTE_USER_AUTH_ENABLED=true`, `REMOTE_USER_AUTH_HEADER` (default
  `Remote-User`); identities with provider `remoteuser`. Only use behind a proxy that sets the
  header and strips it from client requests.
* `LOCAL_USER_AUTH_ENABLED=false` turns off password logins.
