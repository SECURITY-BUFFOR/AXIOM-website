+++
title = 'Template'
weight = 200
description = "Write the HTML of a report, with its fields and components."
+++

The PDF is rendered from an HTML template with Vue syntax, then laid out with CSS paged media
(WeasyPrint).

```html
<h1>{{ report.title }}</h1>
<markdown :text="report.executive_summary" />
<section v-for="f in findings" :key="f.id">
  <h2 :id="f.id" class="in-toc">{{ f.title }} ({{ f.cvss.score }})</h2>
  <markdown :text="f.description" />
</section>
```

Data available in templates:

| Name | Content |
|------|---------|
| `report` | All report fields, plus `report.findings` |
| `findings` | Findings in design order; each has its fields, `id`, `created`, `order` |
| `finding_groups` | `[{label, findings}]` when grouping is configured |
| `findings_critical` … `findings_info`, `finding_stats` | Findings per severity and counts (`count_total`, `count_critical`, …) |
| `pentesters` | Project members (`name`, `username`, `email`, `roles`, …), lead first |
| `data` | The raw data object |
| `lodash`, `computed` | Helpers |

Values by type: `cvss` → `{vector, score, level ("critical"…"info"), level_number, …}`, `cwe` →
`{value: "CWE-79", id, name, description}`, `enum` → `{value, label}`, `user` → user object,
`date` → `YYYY-MM-DD`, `markdown` → the source text (render it with `<markdown>`).

Markdown texts can contain `{{ … }}`, too. When such an expression fails, as in a payload that only looks like one, the text stays
as it was written, and the messages of the preview name it.

Components:

| Component | |
|-----------|---|
| `<markdown :text="…" />` | Render markdown (tables, code, footnotes, task lists, math, mermaid, images, template variables `{{ … }}`) |
| `<pagebreak />` | Page break |
| `<table-of-contents v-slot="items">` | Headings with class `in-toc` (`item.title`, `item.href`, `item.level`); page numbers via CSS `target-counter(attr(href), page)`. Attributes such as `id="toc"` stay on a wrapping `<div>` for styling |
| `<list-of-figures v-slot="items">`, `<list-of-tables v-slot="items">` | Figures/tables with captions |
| `<ref to="id" />` | Cross reference (number/title of a heading, figure or table). With a body (`<ref to="id">text</ref>`, or a markdown link `[text](#id)`) a heading reference shows just the text |
| `<chart :config="{…}" :width="15" :height="10" />` | Chart.js chart, rendered to an image (sizes in cm; the chart is laid out at 50 px per cm, so font sizes in the config are relative to that). Fonts named in the config are loaded from the design's `@font-face` rules first |
| `<mermaid-diagram :text="…" />` | Mermaid diagram |
| `<qrcode :value="…" />` | QR code |
| `<comma-and-join>` | Join children with commas and "and" |
