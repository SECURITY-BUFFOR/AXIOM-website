+++
title = 'Report designs'
description = 'Free report designs for AXIOM: a penetration test report in English and Polish, and a social engineering report for campaigns run with SIPHON. Each with an example PDF.'
layout = 'designs'
lead = 'Free designs for AXIOM: download one, import it, and write your report in it.'
text = 'A design decides which fields a report has and how the PDF looks. All of it is HTML and CSS that you can change. The examples are about a company that does not exist.'

[[sections]]
  id = 'penetration-test'
  title = 'Penetration test report'
  text = 'In English. This is the design that AXIOM comes with, so a new installation has it already. It has a cover, document control, an executive summary, results with a severity chart, the attack step by step, a page for each finding, a remediation plan and the severity ratings.'
  [sections.image]
    file = 'images/designs/penetration-test-report.png'
    alt = 'Three pages of the penetration test report: black cover with the typed computer, results with a severity chart, and a finding with its CVSS score'
  [[sections.links]]
    label = 'Download the design'
    url = '/designs/security-buffor-penetration-test-report.tar.gz'
  [[sections.links]]
    label = 'Open the example PDF'
    url = '/designs/security-buffor-penetration-test-report.pdf'

[[sections]]
  id = 'social-engineering'
  title = 'Social engineering report'
  text = 'In English, for phishing campaigns run with SIPHON. The SIPHON plugin for AXIOM fills in the numbers: how far people went, how fast the first password and the first report came, and how services and departments compare. It also draws the flow graph of each scenario, with a framed place for a screenshot of the email and of every page.'
  [sections.image]
    file = 'images/designs/social-engineering-report.png'
    alt = 'Three pages of the social engineering report: black cover with the typed computer, campaign results with bars for each step, and the flow graph of a scenario with its email, pages and rules'
  [[sections.links]]
    label = 'Download the design'
    url = '/designs/security-buffor-social-engineering-report.tar.gz'
  [[sections.links]]
    label = 'Open the example PDF'
    url = '/designs/security-buffor-social-engineering-report.pdf'
  [[sections.links]]
    label = 'How to import a campaign'
    url = 'https://siphon.securitybuffor.com/docs/axiom/import/'

[[sections]]
  id = 'penetration-test-polish'
  title = 'Penetration test report, in Polish'
  text = 'The original of the English design, for reports in Polish.'
  [sections.image]
    file = 'images/designs/penetration-test-report-pl.png'
    alt = 'Three pages of the Polish report: black cover with the typed computer, results summary with a severity chart, and the severity levels'
  [[sections.links]]
    label = 'Download the design'
    url = '/downloads/design-security-buffor.tar.gz'
  [[sections.links]]
    label = 'Open the example PDF'
    url = '/examples/designs/security-buffor-report.pdf'

[[sections]]
  id = 'use'
  title = 'Use a design'
  [[sections.items]]
    name = 'Import it'
    text = 'In AXIOM open Designs, choose Import and take the file. You need the designer permission.'
  [[sections.items]]
    name = 'Make it yours'
    text = 'In the English designs the name and the website of your company are fields in the section Meta. Change their defaults once, and every new report has them. The pictures are under Assets in the PDF designer.'
  [[sections.items]]
    name = 'Write with it'
    text = 'Choose the design when you create a project.'
  [[sections.links]]
    label = 'Documentation of designs'
    url = '/docs/designs/overview/'
+++
