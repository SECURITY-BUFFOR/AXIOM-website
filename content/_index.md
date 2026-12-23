+++
lead = 'Write pentest reports in Markdown, design them in HTML, deliver them as PDF, on your own servers.'
text = 'AXIOM is for security teams who want their findings, evidence and customer data to stay on infrastructure they control. It is free software under the AGPL.'

[[actions]]
  label = 'Source code'
  url = 'https://github.com/SECURITY-BUFFOR/AXIOM'
[[actions]]
  label = 'Documentation'
  url = 'https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/docs/README.md'
[[actions]]
  label = 'Request a demo'
  url = 'mailto:h4mr3r@securitybuffor.com?subject=AXIOM%20demo'

[[features]]
  name = 'Findings'
  text = 'CVSS 3.1 and 4.0, CWE, affected components and Markdown fields, with a library of reusable templates in several languages.'
[[features]]
  name = 'Working together'
  text = 'Several people can edit the same finding at once, with live cursors, comments on the exact text, mentions and a full version history.'
[[features]]
  name = 'Report designs'
  text = 'HTML and CSS with Vue templates, laid out by WeasyPrint: cover pages, running headers, page numbers, a table of contents, charts and accessible PDF/UA output.'
[[features]]
  name = 'SysReptor import'
  text = 'Designs, projects, finding templates and notes exported from SysReptor import as they are. The design format, template syntax and REST API match, so a design renders the same report.'
[[features]]
  name = 'Scanner import'
  text = 'Nessus and Nmap results become findings, matched to your templates.'
[[features]]
  name = 'Notes'
  text = 'Project and personal notebooks with Markdown, checklists and drawings. A note can be shared with a customer through a password-protected link.'
[[features]]
  name = 'AI assistant'
  text = 'Answers questions about a project and drafts findings and edits, within the permissions of the person asking. Works with Anthropic and OpenAI-compatible models.'
[[features]]
  name = 'Sign-in'
  text = 'TOTP, FIDO2, backup codes and single sign-on.'
[[features]]
  name = 'Encryption'
  text = 'Projects, notes, files and history are encrypted at rest with AES-256-GCM. Finished projects can be archived to your team’s OpenPGP keys, and full backups are encrypted too.'

[[sections]]
  id = 'install'
  title = 'Install'
  text = 'You need a Linux host with Docker and the Compose plugin, 2 CPU cores and 4 GB of RAM.'
  code = '''
git clone https://github.com/SECURITY-BUFFOR/AXIOM.git axiom && cd axiom
deploy/install.sh --host axiom.example.com'''
  note = 'The script asks for the first admin account, builds the images and starts everything. Put a TLS reverse proxy in front of it.'
  [[sections.links]]
    label = 'Install guide'
    url = 'https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/docs/install.md'
  [[sections.links]]
    label = 'Moving from SysReptor'
    url = 'https://github.com/SECURITY-BUFFOR/AXIOM/blob/main/docs/migration-from-sysreptor.md'

[[sections]]
  id = 'report'
  title = 'Report design to start from'
  text = 'The Security Buffor report design, in Polish, on A4: cover, cover letter, contacts, management summary with a findings chart, finding cards, remediation plan and severity appendix. Import the archive under Designs and change it to suit you.'
  [sections.image]
    file = 'images/report.png'
    alt = 'Three pages of the report: black cover with the typed computer, results summary with a severity chart, and the severity levels'
  [[sections.links]]
    label = 'Download the design'
    url = '/downloads/design-security-buffor.tar.gz'
  [[sections.links]]
    label = 'Open the example PDF'
    url = '/examples/designs/security-buffor-report.pdf'

[[sections]]
  id = 'plugins'
  title = 'Plugins'
  text = 'Plugins extend AXIOM without a fork. They run either as sandboxed WebAssembly inside AXIOM, or as your own service in any language beside it.'
  [[sections.items]]
    name = 'API routes'
    text = 'Add endpoints under /api/plugins/.'
  [[sections.items]]
    name = 'Events'
    text = 'React to changes in projects and findings.'
  [[sections.items]]
    name = 'Pages'
    text = 'Add pages to the main menu and the project menu.'
  [[sections.items]]
    name = 'Settings'
    text = 'Keep settings and a private key-value store.'
  [[sections.items]]
    name = 'AXIOM API'
    text = 'Call the API as the person who made the request.'
+++
