+++
title = 'Users and permissions'
weight = 80
description = "Accounts, the permissions they can have, and superuser mode."
+++

## Accounts

Superusers and user managers manage accounts under **Users**. An account can have these permissions:

| Permission | |
|---|---|
| Superuser | Everything, after switching on superuser mode |
| Project admin | Opens all projects |
| Designer | Changes the designs that everybody uses |
| Template editor | Changes the finding templates |
| User manager | Manages users and groups |
| Global archiver | Gets a key part of every [archived project](/docs/writing/archiving/) |
| Guest | Sees only their own projects. What else guests may do is in the [settings](/docs/setup/settings/#permissions) |
| System user | An account for automation |

An account without any of these works on the projects of which it is a member.

## Superuser mode

A superuser works like everybody else until they choose **Enable superuser mode** in the account menu and confirm that it is
them.

## Access to a project

Who may open and change a project is decided in the project itself, for single people and for groups. See
[Projects and members](/docs/writing/projects/).

## Second factor

Everybody can set up an authenticator app, a security key and backup codes in their profile under **Security**. For signing in
with your own identity provider, see [Single sign-on](/docs/setup/configuration/#single-sign-on).
