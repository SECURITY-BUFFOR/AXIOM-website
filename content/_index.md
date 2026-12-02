---
title: 'AXIOM — Pentest Reporting Platform'
description: 'AXIOM is a self-hosted pentest reporting platform by Security Buffor: Markdown findings, CVSS scoring, real-time collaboration, scanner imports, SysReptor-compatible designs and client-ready PDF reports.'

hero:
  kicker: 'Pentest reporting platform'
  lead: 'Findings in. Reports out.'
  text: 'Write findings in Markdown with your team, design the report in HTML, and publish a client-ready PDF, all on your own servers.'
  screen: 'images/axiom/slides/03-finding-editor.png'
  screen_alt: 'AXIOM finding editor with CVSS score, CWE, affected component and a split Markdown editor'
  screen_title: 'AXIOM — FINDING EDITOR'
  primary: { text: 'Take the tour', url: '#tour' }
  secondary: { text: 'View on GitHub', url: 'https://github.com/SECURITY-BUFFOR/AXIOM' }
  specs:
    - { key: 'Scoring', value: 'CVSS 3.1 + 4.0' }
    - { key: 'Output', value: 'PDF via WeasyPrint' }
    - { key: 'Import', value: 'Nessus · Nmap' }
    - { key: 'Designs', value: 'SysReptor-compatible' }

trust:
  items:
    - { name: 'Self-hosted', text: 'Runs entirely on your own infrastructure. No engagement data leaves it.' }
    - { name: 'Encrypted at rest', text: 'Projects, notes, files and history sealed with AES-256-GCM.' }
    - { name: 'Hardened access', text: 'TOTP, FIDO2, backup codes and single sign-on for every account.' }

pipeline:
  title: 'Engagement pipeline'
  steps:
    - { name: 'Import', text: 'Pull scanner output into findings.' }
    - { name: 'Author', text: 'Write from structured templates.' }
    - { name: 'Score', text: 'Rate severity with built-in CVSS.' }
    - { name: 'Review', text: 'Comment and co-edit live.' }
    - { name: 'Deliver', text: 'Export a client-ready PDF.' }

tour:
  title: 'Product tour'
  text: 'Follow an assessment from sign-in through findings, review and notes to the designed, client-ready report.'

features:
  title: 'Features'
  text: 'Everything a reporting team needs, in one application you run yourself.'
  items:
    - name: 'PDF report generation'
      description: 'Designs are HTML and CSS with Vue templates, laid out by WeasyPrint: cover pages, running headers, page numbers, table of contents, charts and accessible PDF/UA output.'
    - name: 'Real-time collaboration'
      description: 'Several pentesters edit the same finding at once, with live cursors, comments on the exact text, @mentions and a full version history.'
    - name: 'Finding management'
      description: 'CVSS 3.1 and 4.0 vectors, CWE, affected components and Markdown fields, with a library of reusable finding templates in several languages.'
    - name: 'SysReptor-compatible designs'
      description: 'Import designs, projects, finding templates and notes exported from SysReptor. Same design format, template syntax and REST API, so a design renders the same report.'
    - name: 'Scanner import'
      description: 'Turn Nessus and Nmap results into findings, matched to your finding templates.'
    - name: 'Plugin system'
      description: 'Sandboxed WebAssembly plugins and sidecar services in any language add API routes, react to events and add pages to the interface.'
    - name: 'AI assistant'
      description: 'Ask questions about a project or let the agent draft findings and edits, always within the permissions of the user. Works with Anthropic and OpenAI-compatible models.'
    - name: 'Notes and sharing'
      description: 'Project and personal notebooks with Markdown, checklists and drawings. Share a note with your customer through a password-protected link.'
    - name: 'Archiving and backups'
      description: 'Archive finished projects encrypted to your team’s OpenPGP keys, and take encrypted full backups from the interface or the command line.'

showcase:
  title: 'Report template'
  text: 'Start from a complete A4 report design instead of a blank page. Import it as a design and adapt it to your house style.'
  chips_label: "What's inside"
  scale_label: 'Severity scale'
  chips:
    - 'Cover page'
    - 'Table of contents'
    - 'Finding cards'
    - 'Severity system'
    - 'Data tables'
    - 'Code blocks'
    - 'Lists & markers'
    - 'Typography'
  scale: ['Critical', 'High', 'Medium', 'Low', 'Info']

modules:
  title: 'Plugins'
  text: 'Extend AXIOM without forking it. WebAssembly plugins run sandboxed inside AXIOM; sidecar plugins are your own services in any language.'
  points_label: 'Extension points'
  extensions:
    - { name: 'API routes', text: 'Add endpoints under /api/plugins/' }
    - { name: 'Events', text: 'React to project and finding events' }
    - { name: 'Frontend', text: 'Add pages to the main and project menus' }
    - { name: 'Settings', text: 'Own settings and a private key-value store' }
    - { name: 'AXIOM API', text: 'Call the API as the requesting user' }

cta:
  kicker: 'Get started'
  title: 'Run AXIOM on your own servers.'
  text: 'Install it on a Linux host with Docker. Bring your SysReptor designs or start from the built-in report design.'
  primary: { text: 'Install guide', url: 'https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/docs/install.md' }
  secondary: { text: 'View on GitHub', url: 'https://github.com/SECURITY-BUFFOR/AXIOM' }
---
