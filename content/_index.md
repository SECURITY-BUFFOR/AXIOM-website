+++
lead = 'Write pentest reports in Markdown, design them in HTML, deliver them as PDF, on your own servers.'
text = 'AXIOM is for security teams who want their findings, evidence and customer data to stay on infrastructure they control. It is free software under the AGPL.'

[[actions]]
  label = 'Source code'
  url = 'https://github.com/SECURITY-BUFFOR/AXIOM'
[[actions]]
  label = 'Documentation'
  url = '/docs/'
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
  name = 'Compatibility'
  text = 'Report designs and the REST API are compatible with SysReptor.'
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
  text = 'You need a Linux host with 2 CPU cores, 4 GB of RAM and Docker 25 or newer. The script checks Docker first and offers to install it.'
  code = '''
git clone https://github.com/SECURITY-BUFFOR/AXIOM.git axiom && cd axiom
deploy/install.sh --proxy'''
  note = 'It asks for the name of your server and the first admin account, builds the images and starts everything, with an HTTPS proxy in front.'
  [[sections.links]]
    label = 'Install guide'
    url = '/docs/setup/installation/'

[[sections]]
  id = 'report'
  title = 'A report from the first day'
  text = 'AXIOM comes with a finished design in English: cover, document control, executive summary, results with a severity chart, a page for each finding, remediation plan and appendix. Put your name on it, or change all of it. There is a design for phishing campaigns, too.'
  [sections.image]
    file = 'images/designs/penetration-test-report.png'
    alt = 'Three pages of the report: black cover with the typed computer, results with a severity chart, and a finding with its CVSS score'
  [[sections.links]]
    label = 'Open the example PDF'
    url = '/designs/security-buffor-penetration-test-report.pdf'
  [[sections.links]]
    label = 'All designs'
    url = '/designs/'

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
