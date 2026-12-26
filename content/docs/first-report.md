+++
title = 'Your first report'
weight = 20
description = "From an empty AXIOM to a finished PDF."
+++

You need an AXIOM that is [installed](/docs/setup/installation/) and an account. The installation brings a starter design and
finding templates along.

## 1. Create a project

Open **Projects → New project**. Enter a name, choose a design and add the people who write with you. The design decides
which fields the report has.

## 2. Write the sections

Open the tab **Reporting**. The list on the left has the sections of the report, such as the executive summary, and below them
the findings. Everything is saved while you type, and others see your changes right away.

Text is Markdown. Drop a screenshot into the text to upload it, and click it in the preview to crop it, mark something or
black something out.

## 3. Add findings

Choose **New finding**. Take a [template](/docs/writing/templates/), or enter a title and begin with an empty one. Give it a CVSS
score or a severity, depending on the design.

Do you have results from a scanner? Open the tab **Import scan** and choose the file, for example from Nessus, Nmap, Burp or ZAP. See
[Builtin plugins](/docs/plugins/builtin/).

## 4. Publish it

Open the tab **Publish**. It shows the report as it will be printed, and **Checks** lists what is not finished: required
fields without content, a "TODO" in the text, and sections that nobody marked as finished. A click on an entry opens the
place.

**Download PDF** makes the file, with a password if you enter one. **Download and mark finished** also makes the project
read-only. It can be opened again on the tab **Overview**.
