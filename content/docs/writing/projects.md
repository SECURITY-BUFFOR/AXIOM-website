+++
title = 'Projects and members'
weight = 130
description = "Who can open a project, and how groups work."
+++

A project's **Overview** lists who can open and edit it.

* **Members** are added individually, each with their own roles (lead, pentester, reviewer, …).
* **Groups** are added as a whole, with roles for the whole group. Every user in the group is a
  member for as long as they are in the group: adding someone to the group gives them access to
  all its projects, removing them (or removing the group from the project, or deleting the group)
  takes that access away again. Someone who is also a member individually keeps their own
  membership and roles.
* **Access through groups** shows who has access only because of a group.

Groups are managed under **Administration → Groups** by superusers and user managers. Group
names are unique (ignoring case). Guests do not see the group list.

Open editing sessions notice lost access within a minute and become read-only.

API: `GET/POST /api/v1/usergroups/`, `GET/PATCH/DELETE /api/v1/usergroups/<id>/`
(`{name, description, members: [user ids]}`). A project's groups are `groups: [{id, roles}]` in
`PATCH /api/v1/pentestprojects/<id>/`; members carry `direct`, `direct_roles` and `via_groups`.
Saving `members` changes individual memberships only.
