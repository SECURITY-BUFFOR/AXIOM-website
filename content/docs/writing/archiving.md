+++
title = 'Archiving'
weight = 170
description = "Encrypt finished projects, so that only several people together can open them."
+++

Finished projects can be archived: the project is encrypted and the key split among the archiving
users' OpenPGP keys (any configured number of them must cooperate to restore). Archives are part
of backups. See **Projects → Archive** and `ARCHIVING_THRESHOLD` in the configuration.

* **Key holders** are the project's members (unless `PROJECT_MEMBERS_CAN_ARCHIVE_PROJECTS` is
  off) and every user with the archiver role, as long as they are active and have registered an
  enabled OpenPGP key under **Profile → Archiving keys**. Each gets one key part, encrypted to
  their newest key. The project's **Archive** card lists who would get one; archiving needs at
  least `ARCHIVING_THRESHOLD` of them.
* The archive holds the project with notes, comments, fieldwork and all files (as **Export with
  notes and files**). The project is removed once the archive is stored.
* **Restoring:** under **Projects → Archived**, each key holder clicks **Release my key share**,
  decrypts the shown message with their private key (`gpg --decrypt`) and pastes the result. When
  enough shares are released, the project is restored (finished, with its members) and the archive
  is deleted. Shares released for a restore that is not completed within three days of the last
  release are forgotten and must be released again.
* Users and keys that hold key parts cannot be deleted while the archive exists (disable a key
  instead).
* **Automatic archiving and deletion** (checked hourly): with
  `AUTOMATICALLY_ARCHIVE_PROJECTS_AFTER`, finished projects are archived that many days after they
  were finished (skipped while they lack enough key holders); with
  `AUTOMATICALLY_DELETE_PROJECTS_AFTER`, archives are deleted that many days after they were made,
  and, when automatic archiving is off, finished projects are deleted that many days after they
  were finished. Projects and archives show the date as `delete_date`.
