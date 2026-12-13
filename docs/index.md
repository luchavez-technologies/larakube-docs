---
sidebar_position: 0
sidebar_label: Start here
title: Welcome to LaraKube
description: LaraKube puts open-source apps, and the apps you build, on a server in your own cloud account. Use it in your browser with LaraKube Cloud, on your computer with LaraKube Desktop, or from the terminal with the LaraKube CLI.
---
# Welcome to LaraKube

LaraKube puts open-source apps, and the apps you build yourself, on a server in **your own cloud account**. You own the server, and your apps keep running without LaraKube.

It comes in three forms. All three install the same apps on the same kind of server, so pick the one that fits how you work.

| | Where you use it | Who it's for | Start here |
| --- | --- | --- | --- |
| **LaraKube Cloud** | In your browser | Teams who want the apps without a terminal | [What is LaraKube Cloud](/docs/cloud/overview) |
| **LaraKube Desktop** | On macOS, Windows or Linux | Teams who also build their own software | [Get started with Desktop](/docs/desktop/get-started) |
| **LaraKube CLI** | In your terminal and in CI | Developers | [Introduction to the CLI](/docs/cli/introduction) |

## LaraKube Cloud

Install apps such as n8n, Vaultwarden and Outline from your browser. Connect your Google Cloud or DigitalOcean account, pick a server, and click **Install**. There is nothing to download.

[What is LaraKube Cloud →](/docs/cloud/overview)

## LaraKube Desktop

Create servers on DigitalOcean, Hetzner Cloud, Google Cloud or AWS, install the same apps, and build, run and deploy your own projects. Desktop installs and runs the LaraKube CLI for you. Free on macOS, Windows and Linux.

[Get started with Desktop →](/docs/desktop/get-started)

## LaraKube CLI

Scaffold, run and deploy Laravel and [other frameworks](/docs/frameworks/) on Kubernetes from the command line, and automate it in CI. Free and open source. Desktop already includes it, so you only need it on its own for scripting and CI.

[Introduction to the CLI →](/docs/cli/introduction) · [Install the CLI →](/docs/onboarding/installation)

## What all three share

These pages apply whichever form you use:

- **The apps:** [Cluster Tools and your apps](/docs/architecture/cluster-tools-and-your-apps) explains how the apps you install sit beside the apps you build.
- **Shared databases:** apps on one server share one set of databases, caching, file storage and search, each in its own private space. See [Plex](/docs/deployment/multiple-projects#going-further-plex).
- **Security:** the [Security Model](/docs/security/overview), [Server Hardening](/docs/security/server-hardening), and the [Cloud Account Access](/docs/security/cloud-access) LaraKube Cloud asks for.
