+++
title = 'HTTPS and certificates'
weight = 50
description = "The HTTPS proxy that comes with AXIOM, or your own reverse proxy."
+++

## The proxy that comes with AXIOM

```sh
deploy/install.sh --proxy
```

This also sets up [Caddy](https://caddyserver.com) in front of AXIOM, from the folder
`deploy/proxy`. It answers on the ports 80 and 443 of this machine, leads people from HTTP to HTTPS,
and passes everything on to AXIOM: WebSockets, live AI output, uploads of up to 200 MB and the
address of each client. AXIOM itself stays on `127.0.0.1:8000`. The script needs `openssl`.

| In `deploy/proxy` | |
|---|---|
| `certs/axiom.pem` | The certificate of AXIOM, followed by its chain |
| `certs/axiom.key` | The key for it, without a password |
| `authority/` | The authority of the example certificate |
| `.env` | Host name, ports, Let's Encrypt. `.env.example` explains each line. |

Git ignores all four. AXIOM's [backups](/docs/setup/backups/) do not contain them either, so keep a copy.

If the two files in `certs` are there before you run the script, it uses them. If `certs` is empty,
it makes an example, so you can start at once and replace it later: a small authority, and a
certificate from it that is valid for one year. Browsers warn until they trust
`authority/authority.pem`:

* Firefox: Settings → Privacy & Security → View Certificates → Authorities → Import.
* Chrome and Chromium: `chrome://certificate-manager` → Custom → Import.
* For all programs on Debian and Ubuntu: copy it to `/usr/local/share/ca-certificates/axiom.crt`
  and run `sudo update-ca-certificates`.

**Add it only on machines you use for testing:** whoever gets its key can imitate any website there.
Remove it when you no longer need it.

To use other ports, or only one address of the machine, copy `.env.example` to `.env` and change
`HTTP_PORT`, `HTTPS_PORT` or `BIND` there before you run the script. Links in emails for a password
reset lead to port 443, so they need the usual port.

When people come over IPv6, AXIOM sees the address of Docker instead of theirs, so its login limits
count them all together. To answer over IPv4 only, set `BIND` to the IPv4 address of the machine.

The proxy signs nobody in, so leave `REMOTE_USER_AUTH_ENABLED` off. It removes the header
`Remote-User` from what people send; another name in `REMOTE_USER_AUTH_HEADER` it would let through.

### Under another address

The proxy answers for AXIOM only under the name in `deploy/proxy/.env`: `AXIOM_HOST`. Under the IP
address of the machine, or any other name, a page says that this address is not allowed. It does not
tell which one is, and nothing of such a visit reaches AXIOM.

With `http://` the page opens at once. With `https://` browsers warn first. The proxy shows a
certificate of its own there, because the one of AXIOM would tell its name.

### Replace the certificate

The certificate can come from any authority. It must be for the host name of AXIOM, in PEM format.
With ADCS as the example:

1. Make a key and a request, in the folder `deploy/proxy`:

   ```sh
   openssl req -new -newkey rsa:3072 -nodes -keyout certs/new.key -out certs/new.csr \
     -subj "/CN=axiom.example.com" -addext "subjectAltName=DNS:axiom.example.com"
   ```

2. Send `new.csr` to ADCS, with a template for web servers: on the page
   `https://<server>/certsrv`, or on Windows with
   `certreq -submit -attrib "CertificateTemplate:WebServer" new.csr axiom.cer`. Get the certificate
   and those of the authorities below the root as *Base 64 encoded*, and copy them to `certs`.

3. Put the certificate and its chain into one file, the certificate of AXIOM first, and check it:

   ```sh
   cat certs/axiom.cer certs/issuing-authority.cer > certs/new.pem
   ./check-certs.sh certs/new.pem certs/new.key
   ```

4. Keep the old files, put the new ones in place, and start the proxy again:

   ```sh
   mv certs/axiom.pem certs/old.pem && mv certs/new.pem certs/axiom.pem
   mv certs/axiom.key certs/old.key && mv certs/new.key certs/axiom.key
   docker compose up -d --force-recreate --wait
   ```

From a PFX file, these commands make the two files for step 3. If `openssl` says that something in it
is unsupported, add `-legacy`:

```sh
openssl pkcs12 -in certs/axiom.pfx -nocerts -nodes -out certs/new.key
openssl pkcs12 -in certs/axiom.pfx -clcerts -nokeys -out certs/new.pem
openssl pkcs12 -in certs/axiom.pfx -cacerts -nokeys >> certs/new.pem
```

To renew an example certificate, move `certs/axiom.pem` away, run `./example-certs.sh` and start the
proxy again. The script never writes over a file.

If the proxy does not start, or browsers warn, `./check-certs.sh` says what is wrong with the files in
`certs`: one is missing, they do not belong together, the certificate is for another name or too old.
The last two do not keep the proxy from starting. If the files are missing, it does not start, and
`docker compose logs caddy` names the file.

### Let's Encrypt

Set `AXIOM_LETSENCRYPT` in `deploy/proxy/.env` to your email address: before you run `install.sh`, or
later, and then run `docker compose up -d --wait` in `deploy/proxy`. Caddy gets the certificate and
renews it. This only works if the name leads to this machine from the internet, on the ports 80 and
443. Everybody can read in public lists which names have such a certificate.

### Add it to an installation you have

1. In `deploy/proxy`: copy `.env.example` to `.env` and set `AXIOM_HOST`, and with another
   `COMPOSE_PROJECT_NAME` than `axiom` also `AXIOM_NETWORK`. Put your certificate into `certs`, or run
   `./example-certs.sh`.
2. In `deploy/app.env`:

   ```sh
   ALLOWED_HOSTS=axiom.example.com
   SECURE_SSL_REDIRECT=true
   USE_X_FORWARDED_FOR=true
   ```

   In `deploy/.env`: `BIND_PORT=127.0.0.1:8000`.
3. End your old proxy. Then run `docker compose up -d --wait` in `deploy`, and after that in
   `deploy/proxy`.

### Update or stop it

`deploy/update.sh` updates AXIOM and leaves the proxy alone. For a new version of Caddy, in
`deploy/proxy`:

```sh
docker compose pull && docker compose up -d --force-recreate --wait
```

Run the second command also when an update of AXIOM changed something in `deploy/proxy`.
`docker compose down` there stops the proxy. Do that before `docker compose down` in `deploy`,
because both use the same network.

### Together with SIPHON

AXIOM and SIPHON can run on two machines or on one.

**On two machines** each has its own proxy, set up with `--proxy`. SIPHON's plugin in AXIOM asks
SIPHON under its usual address, so AXIOM's machine has to reach that on port 443. The plugin knows
SIPHON's certificate, also when it is an example or from your own authority: see
[Import into AXIOM](https://siphon.securitybuffor.com/docs/axiom/import/).

**On one machine** only one proxy can have the ports 80 and 443, so `install.sh --proxy` refuses when
SIPHON's proxy has them. That proxy serves AXIOM, too:

1. Install AXIOM without `--proxy`: `deploy/install.sh --host axiom.example.com`. If AXIOM has its own
   proxy already, run `docker compose down` in its `deploy/proxy`.
2. In `deploy/proxy/.env` of **SIPHON**:

   ```sh
   COMPOSE_FILE=docker-compose.yml:axiom.yml
   AXIOM_HOST=axiom.example.com
   ```

3. Put `axiom.pem`, with its chain, and `axiom.key` into `deploy/proxy/certs` of SIPHON, or let
   `./example-certs.sh` there make them. For Let's Encrypt set `AXIOM_LETSENCRYPT` in that `.env`
   instead.
4. Run `docker compose up -d --wait` in `deploy/proxy` of SIPHON.

## Your own reverse proxy

Forward everything to the published port, including WebSockets (`/api/ws/…`), raise the
upload size limit, and pass the client address in `X-Forwarded-For` (Caddy does this by
default; `USE_X_FORWARDED_FOR=true` in `app.env` makes AXIOM use it for the login limits). Caddy:

```caddyfile
axiom.example.com {
    reverse_proxy 127.0.0.1:8000
    request_body {
        max_size 200MB
    }
}
```

nginx:

```nginx
server {
    listen 443 ssl http2;
    server_name axiom.example.com;
    client_max_body_size 200m;
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-For $remote_addr;   # client address for the login limits
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 300s;
        proxy_buffering off;   # live AI output (server-sent events)
    }
}
```
