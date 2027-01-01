+++
title = 'Builtin plugins'
weight = 230
description = "Scan import, numbering, Markdown export, webhooks and branding."
+++

These plugins are part of AXIOM. `scanimport` and `mdexport` run from the start, the others when you
[switch them on](/docs/plugins/installing/).

## Scan import

Plugin `scanimport`: the project tab "Import scan". Upload one or more scanner exports, review
the findings they would become, deselect what you do not want and import the rest.

| Tool | Input | Check id in template tags |
| --- | --- | --- |
| Nessus | `.nessus` (v2 XML) | plugin ID |
| Nmap | XML output (`-oX`) | `open-services` (one finding for all open ports) |
| Burp Suite | XML issue export | issue type (decimal). Issues of extensions share one type, so they are told apart by their title, too |
| OWASP ZAP | traditional XML or JSON report | alert reference, else plugin id |

The format is recognised from the content, not the file name. Results of the same check are
merged into one finding; the hosts, ports or URLs go to *affected components* (e.g.
`10.0.0.5:443/tcp (www)`, `https://shop.example/search [q parameter]`). Severity comes from
the scanner (Nessus 0–4, Burp High/Medium/Low/Information, ZAP risk code 0–3) and is
written to a `severity` field; a CVSS vector is taken when the scanner provides one (Nessus:
v3, else v4, else v2). Informational results are offered but not selected; results marked
as false positives in Burp or ZAP are left out.

Texts come from a finding template when one matches, in this order: a template tagged
`import:<tool>:<check id>` (e.g. `import:nessus:19506`, `import:zap:10038-1`), then a template
whose title equals the result's title (tags of the previous importer, `scanimport:…`, are not
used; retag such templates). The most used template wins. The finding gets the template's
values in the project language, the scan's affected components, and the scan's CVSS vector and
severity only when the template has no CVSS vector; it stays linked to the template. Without a
template the scanner's texts are used: title, summary (Nessus synopsis), description with the
scanner's evidence per place (first ten; Nmap: a table of the open services and detected
software), recommendation and references (links, CVE and CWE). Scanner HTML is converted to
Markdown and escaped, so imported text never contains raw HTML. Values for fields the
project's design does not have (summary, recommendation, references, affected components) are
appended to the description; the preview warns when the design has no severity field.

API below `/api/plugins/<id>/api` (logged-in users with write access to the project):
`GET formats` lists the tools; `POST projects/<project>/preview` (multipart, one or more
`file` parts, up to 20 files and 200 MB) returns `files` (tool and count, or the error per
file), `findings` (`key`, `tool`, `check_id`, `title`, `scanner_title`, `level`,
`scanner_level`, `cvss`, `affected_components`, `selected`, `suggested_tag`,
`template: {id, title, matched_by: tag|title, tag}`, `data`) and `warnings`;
`POST projects/<project>/import` with JSON `{"findings": [{"template": id|null, "data":
{…}}]}` (preview entries, possibly edited) creates them and answers
`201 {"created", "findings": [{id, title, template}]}`; the same endpoint with multipart
files reads and imports the default selection in one step (`include_info=true` adds the
informational ones). Findings are created through the regular finding service, so history,
`finding.created` events, webhooks and live editors see them.

## Numbering

Plugin `numbering`, formerly `projectnumber`: gives every new project the next number and
adds it to the project's tags, so it shows in the project list and reaches report templates
with the other tags. `PLUGIN_NUMBERING_FORMAT` builds the tag (default `#{n}`): `{n}` is the
number (`{n:03}` pads it to three digits), `{year}`, `{yy}` and `{month}` the creation date,
e.g. `SB-{year}-{n:03}` → `SB-2026-007`. The format must contain `{n}`; it is padded to at most 20 digits. With the year in the format, numbering restarts every
year. `PLUGIN_NUMBERING_START` is the lowest number handed out. The counter lives in the
plugin's key-value store; `GET /api/plugins/<id>/api/projects/<project>` returns a project's
`{number, tag}`.

## Markdown export

Plugin `mdexport`, formerly `markdownexport`: the project page "Markdown export".
`GET /api/plugins/<id>/api/projects/<project>/export` returns a ZIP: `README.md` (overview
with links), `sections/NN-<id>.md` and `findings/NN-<title>.md` (report order), each with
YAML front matter (title, status, assignee; findings also severity, CVSS vector and score),
and the images and files the texts reference in `images/` and `files/`, with the links
rewritten to them. When one of them cannot be read, `missing-files.txt` names it. `?format=md` returns the whole report as one Markdown document instead.

## Webhooks

Plugin `hooks`, formerly `webhooks`: setting `PLUGIN_HOOKS_ENDPOINTS`, a JSON list of
`{"url", "events", "secret"}` (`events`: types, prefixes like `finding.*`, `*`, or empty
for all). Each matching event is POSTed as `{"event", "timestamp", "data": {"project_id",
"object_id", "user_id", "details"}}` with `X-Axiom-Event`, `X-Axiom-Delivery` and, with a
secret, `X-Axiom-Signature: sha256=<hex HMAC-SHA256 of the body>`. Deliveries without a 2xx
answer are retried after 2, 10 and 30 seconds. Each address gets its events in order, the next one only after that, and what
waits is sent after a restart. So an event can come twice, with the same `X-Axiom-Delivery`. Live edits are sent at most every 30 seconds
per object. The administration page "Webhooks" edits the endpoints, sends a test event
(`ping`) and shows the last 200 deliveries, with the address but without its path, which often is a password (`GET …/deliveries`, `GET …/endpoints`,
`POST …/test`, superusers in superuser mode).

## Branding

Plugin `branding`, formerly `customizetheme`: the administration page "Branding" (with a
light and dark preview) for the product name, logo, browser icon (the logo when empty), a
message on the login page, the default light/dark mode and the accent colour of each mode.
Settings `PLUGIN_BRANDING_APP_NAME`, `…_LOGO`, `…_FAVICON` (data URLs of images, or paths on
this server), `…_LOGIN_MESSAGE`, `…_DEFAULT_THEME` (`auto`, `light`, `dark`),
`…_ACCENT_LIGHT`, `…_ACCENT_DARK` (`#rrggbb`) and `…_COLORS`:
`{"all": {"colors": {…}}, "light": {"colors": {…}}, "dark": {"colors": {…}}}` for any other
colour of the interface (`sev-critical` etc.; `risk-critical` is accepted too). Applies to
everyone, the login page included: the web app reads the public
`GET /api/plugins/<id>/api/theme` when it loads. Other plugins can theme the app the same
way by publishing `theme_url` in their frontend settings.

## Former names

The builtins `projectnumber`, `markdownexport`, `webhooks` and `customizetheme` were renamed.
For this release `ENABLED_PLUGINS` still accepts the old names (the plugin starts and a
deprecation warning is logged and shown in `axiom plugin list` and `/api/v1/utils/plugins/`),
and the old settings are still read while the new one is not set:
`PLUGIN_PROJECTNUMBER_PREFIX` (format `<prefix>{n}`), `PLUGIN_WEBHOOKS_WEBHOOKS` and
`PLUGIN_CUSTOMIZETHEME_CONFIG` (as `PLUGIN_BRANDING_COLORS`). `axiom plugin enable` writes the
new name. The old names will stop working in the next release.
