---
sidebar_position: 3
title: LaraKube Cloud vs Coolify and Dokploy
description: How LaraKube Cloud compares with Coolify and Dokploy, the open-source self-hosting panels, for teams that want apps like n8n or Outline on their own server.
---
# LaraKube Cloud vs Coolify and Dokploy

[Coolify](https://coolify.io) and [Dokploy](https://dokploy.com) are open-source panels that deploy apps and one-click services to servers you own. They are the closest alternatives to [LaraKube Cloud](/docs/cloud/overview), and both are good, mature tools. This page explains where they differ, so you can pick the one that fits your team.

*Facts about Coolify and Dokploy are from their own sites and repositories, checked in December 2026. Check them for anything newer.*

## The short version

- **Pick Coolify or Dokploy** if you want a self-hosted panel with a large catalog of one-click services, built on Docker, and you are happy to run the panel yourself or use their hosted dashboard.
- **Pick LaraKube Cloud** if you want the apps on a Kubernetes (k3s) server that Cloud creates in your own Google Cloud or DigitalOcean account, with the apps sharing one set of databases, and a path to build and deploy your own apps with [LaraKube Desktop](/docs/desktop/get-started).

## Side by side

| | LaraKube Cloud | Coolify | Dokploy |
| --- | --- | --- | --- |
| **What runs your apps** | Kubernetes (k3s) | Docker and Docker Compose | Docker, Docker Compose and Docker Swarm |
| **Where the server is** | Your Google Cloud or DigitalOcean account. Cloud creates it. | Any server you can reach over SSH | Any server you can reach over SSH |
| **The control panel** | Hosted at cloud.larakube.app | Self-hosted, or the hosted Coolify Cloud dashboard | Self-hosted, or the hosted Dokploy Cloud dashboard |
| **App catalog** | The LaraKube Cloud App Store | Hundreds of one-click services, built from Docker Compose templates | One-click templates |
| **Databases for apps** | Apps on a server share one set of databases, cache, storage and search, each with its own private space | Each service brings its own, or you add databases yourself | Each service brings its own, or you add databases yourself |
| **More than one server** | One server per install today. Desktop handles your own k3s servers. | Same image on several standalone servers, behind your own load balancer | Docker Swarm across several nodes, built in |
| **License** | Not open source | Apache-2.0 | Apache-2.0, except a proprietary folder |

## Where Coolify and Dokploy are ahead

- **A bigger catalog.** Coolify lists hundreds of one-click services. The LaraKube Cloud App Store is smaller.
- **Any server.** Both work with a server from any provider, or one in your office. LaraKube Cloud supports Google Cloud and DigitalOcean today, with AWS and Hetzner coming next.
- **Open source.** You can read, change and run the whole panel yourself. LaraKube Cloud's panel is not open source.

## Where LaraKube Cloud is different

- **Kubernetes underneath.** Your apps run on k3s, so the same server can later run apps you build in [LaraKube Desktop](/docs/desktop/get-started) or deploy with the [CLI](/docs/onboarding/installation), and you can grow onto managed Kubernetes later.
- **Shared databases.** Apps on one server share one set of databases, caching, file storage and search, which lets a small server hold more apps. The CLI calls this [Plex](/docs/deployment/multiple-projects#going-further-plex).
- **Cloud creates the server.** You connect your cloud account and pick a size. There is no server to prepare or panel to install first.
- **Nothing depends on Cloud staying up.** Your apps keep running in your account if you stop using LaraKube Cloud, and you can [remove its access](/docs/security/cloud-access) at any time.

## Moving between them

Your apps' data lives on your server in all three tools, so you can move. There is no automatic import from Coolify or Dokploy into LaraKube Cloud today. Plan to back up each app's data and restore it into the new install.
