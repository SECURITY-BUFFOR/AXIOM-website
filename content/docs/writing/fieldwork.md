+++
title = 'Fieldwork'
weight = 160
description = "Keep scan output, screenshots and captures with the project."
+++

The **Fieldwork** tab holds the project's working files: scan output, screenshots, captures,
notes from tools. Files are kept in folders, encrypted at rest like all other content.

* Upload with the **Upload** button (files or a whole folder) or drop files and folders from
  your desktop onto the page; folder structure is kept. Same names get a number: `scan (2).xml`
  (names are unique per folder ignoring case).
* Create folders, rename, move (drag items onto a folder or onto the path at the top, or use
  **Move to…**), delete (folders with their contents), select several items at once.
* Click an image to preview it; other files download. **Download** gives a folder, or
  everything, as `.tar.gz`.
* Finished (read-only) projects show fieldwork but do not change it.

Fieldwork is part of full backups and of **Export with notes and files**, which archiving uses,
so archived and restored projects keep it. It is not part of the plain export.

API under `/api/v1/pentestprojects/<id>/fieldwork/`: list (`GET`), `folders/` (`POST {name,
parent}`), `upload/` (multipart `file`, `parent`, optional `name`), `<item>/` (`PATCH {name,
parent}`, `DELETE`), `<item>/download/`, `archive/?folder=<id>`. Files are limited to 100 MB each.
