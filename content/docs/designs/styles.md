+++
title = 'Styles and assets'
weight = 210
description = "Style a report with CSS, and set the name of the PDF."
+++

`report_styles` is CSS. `@page` rules set margins and running headers/footers
(`counter(page)`, `string-set`). Upload images and fonts as **assets** and reference them as
`/assets/name/<file>`.

`@import "/assets/global/base.css";` loads the base styles that imported designs are written
against, so their values are fixed:

- Root font size 11pt in Noto Sans; headings sized in `rem` (h1 2rem … h6 1rem); blocks
  (`p`, lists, tables, code blocks) have a 0.8em bottom margin, none when last in a container.
- Tables are full width with 1px black borders; `caption` and `figcaption` are bold.
- Numbering: headings with class `numbered` count with `h1-counter` … `h6-counter`; inside
  an element with class `appendix` with `h1-appendix-counter` … (shown as `A`, `A.1`, …).
  The number is the heading's `::before` content, followed by 5mm padding.
- Figures and tables with a caption are numbered "Figure 3 - …" / "Table 2 - …"; the prefix
  comes from `--prefix-figure` / `--prefix-table` and follows the document language.
- `<ref>` and markdown links to `#id` render as normal text (class `ref`); references to
  numbered headings show the target number (`ref-heading-level2`, `ref-appendix-level1`, …),
  references to figures only "Figure 3".
- Footnotes (`^[text]` in markdown) go to the page's footnote area.
- To-do markers in markdown text (`TODO`, `ToDo`, `TO-DO`, `To-Do`) become
  `<span class="todo">`, so a design can make unfinished text stand out, e.g.
  `.todo { color: red; font-weight: bold; }`.

Fonts available to designs without uploading them: Noto Sans, Noto Serif and Noto Sans Mono
(the defaults), Noto CJK and emoji, Open Sans, Source Code Pro, Roboto Flex, Roboto Mono,
Roboto Serif, STIX Two Text, Exo and Arimo. Arial and Helvetica are replaced by Open Sans,
Verdana by Arimo, Times New Roman by STIX Two Text and Courier New by Noto Sans Mono.

## PDF file name

`<meta name="axiom-filename" content="…">` in the head (via `<teleport to="head">`) sets the
file name of the generated PDF; `<prefix>-filename` tags of imported designs work too.

## Preview

The designer renders the template with **preview data** (`report_preview_data`: `report` and
`findings`), so layouts can be checked without a project. Rendering messages (missing fields,
template errors, broken images) are listed next to the preview and when publishing a report.
