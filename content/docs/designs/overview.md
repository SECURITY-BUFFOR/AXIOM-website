+++
title = 'Designs and fields'
weight = 190
description = "What a design is, and the fields it gives a report."
+++

A design defines the fields of reports and findings and how the PDF looks. Designs are edited
under **Designs** (designer permission) and exported/imported as `.tar.gz` archives in the same
format as SysReptor (`projecttypes/v2`; `v1` imports too).

Start from the shipped **AXIOM Standard Report** (`axiom seed`; sources in
`designs/axiom-standard/`) and duplicate it.

## Fields

* **Report fields** belong to sections (Management Summary, Scope, …); each section is edited on
  its own page in the project.
* **Finding fields** apply to every finding. `title` is required; `cvss` gives severity and
  sorting.
* Types: `string`, `markdown`, `cvss`, `cwe`, `date`, `number`, `boolean`, `enum`, `combobox`,
  `user`, `json`, `object` (nested fields) and `list` (of any type). Fields have a label, a
  default, `required` (checked before publishing), help text and spell checking.
* **Finding ordering** (for example CVSS descending, then title) and optional **grouping**.
* **Default notes** are copied into every new project's notebook (they can be imported from a
  notes export with *Import default notes*).

## A design to begin with

The [Security Buffor design](/downloads/design-security-buffor.tar.gz) is a complete one: cover, table of contents, summary for
managers, findings and appendix. Import it under **Designs → Import** and look at the
[report it makes](/examples/designs/security-buffor-report.pdf).
