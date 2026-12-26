+++
title = 'AXIOM documentation'
weight = 10
linkTitle = 'Introduction'
description = "How to install AXIOM, write pentest reports with it and design them."
+++

AXIOM is a platform for writing pentest reports. You write findings in Markdown, together with others, and AXIOM makes the
PDF from a design in HTML and CSS. You host it yourself, and your findings stay on your own servers.

## Where to start

| You want to | Read |
|---|---|
| Set AXIOM up on a server | [Installation](/docs/setup/installation/) |
| Write a report from start to finish | [Your first report](/docs/first-report/) |
| Change how reports look | [Report designs](/docs/designs/overview/) |
| Import scanner results | [Builtin plugins](/docs/plugins/builtin/) |
| Use scripts | [REST API](/docs/api/) |
| Import the results of a phishing campaign | [SIPHON's guide](https://siphon.securitybuffor.com/docs/axiom/import/) |

## The words used here

| Word | Meaning |
|---|---|
| Project | One report with its findings, notes, files and members |
| Finding | One problem, with a rating, a description and a recommendation |
| Section | A part of the report that is not a finding, such as the executive summary |
| Design | The fields of a report and how it looks as a PDF |
| Template | A finding that you wrote once and use again |
