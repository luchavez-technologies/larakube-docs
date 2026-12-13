---
sidebar_position: 1
title: What is LaraKube Cloud
description: LaraKube Cloud installs open-source apps like n8n, Vaultwarden and Outline on a server in your own Google Cloud or DigitalOcean account, from your browser. How it works, which clouds it supports, and how it fits with LaraKube Desktop and the CLI.
---
# What is LaraKube Cloud

LaraKube Cloud installs open-source apps such as n8n, Vaultwarden and Outline on a server in **your own cloud account**, from your browser. There is no terminal and nothing to install on your computer.

It is made for small teams who would rather not pay a fee per person per app. The apps run on your server, so your cloud provider bills you for the server, and everyone on your team can use the apps.

Sign up at [cloud.larakube.app](https://cloud.larakube.app).

## How it works

You need a Google Cloud or DigitalOcean account with billing turned on. Everything else happens in your browser.

1. **Connect your cloud.** Sign in to Google Cloud, or paste a DigitalOcean API token. LaraKube Cloud asks only for the access it needs, and you can remove that access at any time. [Cloud Account Access](/docs/security/cloud-access) lists every permission.
2. **Pick a server.** Choose where it runs and how big it is. The server lives in your own account, and your provider bills you for it directly, on your credits if you have them.
3. **Install your apps.** Click **Install**. Each app gets its own web address with HTTPS and is ready in a few minutes.

## Which clouds

| Cloud | Status |
| --- | --- |
| Google Cloud | Available |
| DigitalOcean | Available |
| Amazon Web Services | Coming next |
| Hetzner Cloud | Coming next |
| Google Kubernetes Engine (GKE) | Planned |
| Amazon EKS | Planned |

AWS and Hetzner already work in [LaraKube Desktop](/docs/desktop/servers), which can create servers on all four clouds today.

## Your apps share one set of databases

Apps on the same server share one set of databases, caching, file storage and search, and each app gets its own private space in it. This is the same shared-services setup the CLI calls [Plex](/docs/deployment/multiple-projects#going-further-plex). It lets a small server hold more apps.

## The server stays yours

- **Your apps keep running without LaraKube Cloud.** The server is in your own account. If you stop using LaraKube Cloud, your apps stay up, with your data.
- **LaraKube Cloud looks but doesn't touch.** It can see your server's health, and changes the server only when you install or remove an app.
- **You can cut off its access yourself.** Remove LaraKube Cloud's access from your cloud account at any time. See [How to revoke access](/docs/security/cloud-access#what-happens-if-you-revoke-access).

## Cloud, Desktop or CLI

LaraKube comes in three forms, and all three install the same apps.

| | LaraKube Cloud | LaraKube Desktop | LaraKube CLI |
| --- | --- | --- | --- |
| **Use it to** | Install apps from the store on a server in your cloud account | Build your own apps, run them on your computer, and deploy them | Scaffold, run and deploy apps from the terminal, in scripts and in CI |
| **Where it runs** | In your browser | macOS, Windows and Linux | A terminal on macOS, Windows or Linux |
| **Who it's for** | Teams who want the apps without a terminal | Teams who also build their own software | Developers |
| **Start here** | [cloud.larakube.app](https://cloud.larakube.app) | [Get started with Desktop](/docs/desktop/get-started) | [Install the CLI](/docs/onboarding/installation) |

When the apps in the store aren't enough, build the one your team needs in **LaraKube Desktop**. When it's ready, Desktop prepares it to deploy to a server or k3s cluster that LaraKube Cloud set up or attached, next to the apps you installed from the store.
