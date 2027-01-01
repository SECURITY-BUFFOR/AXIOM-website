+++
title = 'Security'
weight = 280
description = "How AXIOM protects your data, and how to report a vulnerability."
+++

This page says what AXIOM protects and how, and what you should know before you rely on it.

## Model

* All project data, notes, templates, files, history and chat messages are encrypted at rest
  with `ENCRYPTION_KEYS` (AES-256-GCM); search uses blind (HMAC) trigram indexes.
* Sessions are HTTP-only cookies with CSRF protection and origin checks; API tokens are hashed.
  Sensitive actions on one's own account (MFA, tokens, superuser mode, changing the password,
  username or email address, linking a sign-in identity) require a recent re-authentication and
  cannot be done with an API token.
* Multi-factor authentication with TOTP, backup codes and FIDO2 security keys; accounts lock after
  repeated MFA failures. A try is counted before the code is checked and a code is used up in the
  same step that accepts it, so parallel requests get neither more tries nor a second use.
* Password guessing is limited: after 10 attempts for a username from one client address, logins
  for it from there are refused for the rest of a 15-minute window, and after 100 from all
  addresses together (counted in Redis across instances when configured, otherwise per process).
  Someone guessing therefore cannot lock the owner out from their own address. The client address
  is the last `X-Forwarded-For` entry with `USE_X_FORWARDED_FOR=true`, so the reverse proxy must
  set that header (AXIOM's [HTTPS proxy](/docs/setup/https/#the-proxy-that-comes-with-axiom) does; for others see
  [your own reverse proxy](/docs/setup/https/#your-own-reverse-proxy)); without the setting every request
  comes from the proxy's address and the limit applies per username. Password-reset emails are limited to 5 per address and hour. Share
  links are revoked after repeated wrong passwords.
* A strict Content Security Policy with nonces; plugins and report previews run in sandboxes
  (WebAssembly with time/memory limits; iframes; the PDF sidecar sits on an internal network that
  only reaches AXIOM).
* Files uploaded by users (images, attachments, design assets, working files) never run as part of
  AXIOM: only raster images and fonts open in the browser, everything else downloads, HTML and
  scripts lose their media type, and every such response carries a sandboxing policy of its own.
* Archived projects are encrypted to users' OpenPGP keys with Shamir key splitting; the server
  never sees private keys.
* Imports are size-limited and parsed defensively. Scanner results quote what the scanned hosts
  answered, so template expressions (`{{ … }}`) and attribute blocks in them are imported as text;
  in Markdown that users write, expressions are evaluated (see [designs](/docs/designs/overview/)).
* The AI agent acts with the permissions of the user and treats project data as untrusted input.

## Dependency and code checks

GitHub runs `cargo deny` (advisories, licences, sources) and `npm audit` for the web interface before each release, which waits for
them, and once a week. Every change gets clippy with warnings as errors, robustness tests for the archive importer and the
collaboration decoder, browser tests (`web/e2e`).

Reviewed advisories without a fixed release (`.cargo/audit.toml`, `deny.toml`):

| Advisory | Why it does not apply |
|----------|-----------------------|
| RUSTSEC-2023-0071 (rsa, Marvin) | Affects RSA decryption; AXIOM only encrypts to public keys |
| RUSTSEC-2026-0387 (crypto-bigint) | Reached only for X448 encryption with per-message ephemeral keys |
| RUSTSEC-2026-0459 (libsqlite3-sys) | Not compiled (the SQLite driver of sqlx is disabled) |
| RUSTSEC-2026-0543 (chrono), RUSTSEC-2026-0542 (humantime) | Marked unmaintained, no known vulnerability; required by sqlx and object_store |
| npm: minimatch via vue-tsc | Development-only type checker, not shipped |

## Reporting vulnerabilities

Report vulnerabilities privately as [SECURITY.md](https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/SECURITY.md) says; please do not
open public issues for them.
