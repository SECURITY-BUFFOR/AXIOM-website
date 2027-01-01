+++
title = 'Designs and fields'
weight = 190
description = "What a design is, and the fields it gives a report."
+++

A design defines the fields of reports and findings and how the PDF looks. Designs are edited
under **Designs** (designer permission) and exported/imported as `.tar.gz` archives in the same
format as SysReptor (`projecttypes/v2`; `v1` imports too).

Start from the shipped **Security Buffor Penetration Test Report** and duplicate it. A new installation has it already;
in an older one `axiom seed` adds it. Its sources are in `designs/security-buffor-report/`. The name and the website of your company are
fields in the section *Meta*: change their defaults in the design, and every new report has them.

## Fields

* **Report fields** belong to sections (Executive Summary, Appendix, …); each section is edited on
  its own page in the project.
* **Finding fields** apply to every finding. `title` is required; `cvss` gives severity and
  sorting.
* Types: `string`, `markdown`, `cvss`, `cwe`, `date`, `number`, `boolean`, `enum`, `combobox`,
  `user`, `json`, `object` (nested fields) and `list` (of any type). Fields have a label, a
  default, `required` (checked before publishing), help text and spell checking. New report fields cannot be called `id`,
  `created`, `language`, `tags` or `findings`, and new finding fields not `id`, `created`, `order` or `data`: templates have
  values with these names already.
* **Finding ordering** (for example CVSS descending, then title) and optional **grouping**.
* **Default notes** are copied into every new project's notebook (they can be imported from a
  notes export with *Import default notes*).

## More designs

[Report designs](/designs/) has designs to download, each with an example PDF: the shipped one in English and in Polish, and
one for phishing campaigns run with [SIPHON](https://siphon.securitybuffor.com/). Import the file under **Designs → Import**.
