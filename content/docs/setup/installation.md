+++
title = 'Installation'
weight = 40
description = "Install AXIOM on a Linux server with Docker Compose, or without Docker."
+++

AXIOM runs as a Docker Compose stack: `axiom` (API and web interface), `axiom-worker`
(background jobs and maintenance), `axiom-pdf` (PDF rendering, on an internal network that only
reaches `axiom`), PostgreSQL and Redis.

## Requirements

* Linux host with 2 CPU cores and 4 GB RAM or more.
* Docker 25 or newer with its Compose and buildx plugins, see [Docker](#docker).
* A host name for the instance and a TLS reverse proxy: the one that comes with AXIOM
  ([HTTPS proxy](/docs/setup/https/#the-proxy-that-comes-with-axiom)) or your own (Caddy, nginx, Traefik…).

## Install it

```sh
git clone https://github.com/SECURITY-BUFFOR/AXIOM.git axiom && cd axiom
deploy/install.sh --proxy   # without --proxy, use your own reverse proxy
```

The installer

1. asks for the name under which people open AXIOM (or takes it from `--host axiom.your-company.com`) and for the first
   superuser (name and password, entered twice), or reads `AXIOM_ADMIN` and `AXIOM_PASSWORD` from the environment;
2. writes `deploy/.env` (database and Redis passwords, published port) and `deploy/app.env` with
   fresh `SECRET_KEY`, `ENCRYPTION_KEYS`, `DEFAULT_ENCRYPTION_KEY_ID`, `BACKUP_KEY` and the
   service addresses (`DATABASE_URL`, `REDIS_URL`, `PDF_SIDECAR_URL`; change them there to use
   external services);
3. builds the images from the source, or uses [ready-made ones](https://github.com/SECURITY-BUFFOR/AXIOM/releases)
   with `--image ghcr.io/security-buffor/axiom:<version>`, also from a registry of your own (the PDF image is
   derived as `…/axiom-pdf:<version>`; pass `--pdf-image` for other names);
4. starts the stack, applies the database migrations, creates the superuser and loads the
   starter design and finding templates (`axiom seed`);
5. with `--proxy`, starts the [HTTPS proxy](/docs/setup/https/#the-proxy-that-comes-with-axiom) in front of it.

Instead of cloning the repository, you can unpack the archive of a
[release](https://github.com/SECURITY-BUFFOR/AXIOM/releases), `axiom-<version>-deploy.tar.gz`. Its installer takes the images of
that version.

Options: `--keys <old app.env>` (the keys of [another server](/docs/setup/backups/#move-to-another-server)), `--port 127.0.0.1:8000` (published address; keep it on localhost behind the proxy),
`--no-tls` (cookies without `Secure`, only for testing), `--force-wildcard` (no host name; this
disables origin checks, FIDO2 and password reset). `--proxy` works with neither of the last two.
Set `COMPOSE_PROJECT_NAME` in the environment for a second installation on the same machine; the
default is `axiom`.

**Back up `deploy/app.env` separately.** Without `ENCRYPTION_KEYS` the data cannot be decrypted;
without `BACKUP_KEY` backups cannot be restored.

## Docker

The packages of Debian and Ubuntu are often too old or lack a plugin. Debian 12, for example, has Docker 20.10 without
`buildx`. The installer checks this before it does anything. When you run it as root, it offers to install Docker's own
packages in place of them. You can do that yourself, too:

```sh
curl -fsSL https://get.docker.com | sudo sh
```

Containers that run on the machine stop meanwhile. Images and volumes stay.

## The name

Every computer that opens AXIOM has to find the server under its name. Add the name to your DNS. To try AXIOM out, a line
in the hosts file of your computer is enough (`/etc/hosts`, or `C:\Windows\System32\drivers\etc\hosts`):

```text
192.0.2.10 axiom.your-company.com
```

## Optional services

* **Email** (password reset): `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_HOST_USER`,
  `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, then enable `FORGOT_PASSWORD_ENABLED`.
* **Spell checking**: run LanguageTool (`erikvl87/languagetool`) and set
  `SPELLCHECK_URL=http://languagetool:8010`.
* **Single sign-on**: [Configuration](/docs/setup/configuration/#single-sign-on).
* **AI assistant**: [AI assistant](/docs/ai-assistant/).
* **S3 storage** for uploads: `DEFAULT_STORAGE=s3` and the `*_S3_*` settings in
  [Configuration](/docs/setup/configuration/#storage).

## Without Docker

Build with `cargo build --release -p axiom` and `cd web && npm ci && npm run build`, run
PostgreSQL 14+ and Redis 7, the PDF sidecar (`pdf-sidecar/`, Python with WeasyPrint), then
`axiom serve --migrate` and `axiom worker` with the settings from `deploy/app.env.example` plus
`FRONTEND_DIR`, `PDF_RENDER_SCRIPT_PATH`, `PDF_SIDECAR_URL` and `PLUGIN_DIRS`.
