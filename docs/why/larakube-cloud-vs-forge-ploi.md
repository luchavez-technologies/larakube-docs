---
sidebar_position: 4
title: LaraKube vs Laravel Forge and Ploi
description: How LaraKube compares with Laravel Forge and Ploi, the server managers many Laravel teams already pay for.
---
# LaraKube vs Laravel Forge and Ploi

[Laravel Forge](https://forge.laravel.com) and [Ploi](https://ploi.io) set up and manage servers for PHP apps. Many Laravel teams already use one of them, so this is often the first comparison people make. Both are excellent at what they do.

*Facts about Forge and Ploi are from their own sites, checked in December 2026. Check them for anything newer, especially plans and prices.*

## The short version

- **Pick Forge or Ploi** if you deploy Laravel or PHP apps to traditional servers, want a polished dashboard for sites, queues and deploys, and are happy with a flat monthly plan on top of your server bill.
- **Pick LaraKube** if you want your apps in containers on Kubernetes (k3s), the same setup on your laptop as in production, and your team's open-source tools such as a wiki or chat on the same server.

## Side by side

| | LaraKube | Laravel Forge | Ploi |
| --- | --- | --- | --- |
| **How apps run** | Containers on Kubernetes (k3s) | Directly on the server, with Nginx and PHP | Directly on the server, or a Docker server type |
| **Servers on** | Google Cloud and DigitalOcean in Cloud. DigitalOcean, Hetzner, AWS and Google Cloud in Desktop. | Laravel VPS, or your own DigitalOcean, AWS or Hetzner servers | DigitalOcean, Hetzner, AWS, Vultr, UpCloud, Scaleway, Hostinger and Linode, or your own server |
| **Zero-downtime deploys** | Kubernetes rolling updates | Yes | Yes |
| **Local development** | The same k3s setup on your computer | Not included. Laravel Herd is the local tool. | Not included |
| **One-click apps** | The LaraKube Cloud App Store and Desktop's tools | Laravel, WordPress, Statamic and more | Laravel, WordPress, Statamic, Craft, Nextcloud and more |
| **Frameworks** | Laravel, plus many others through the CLI | Laravel, PHP, WordPress, Statamic, Node, Nuxt and Next | PHP apps and the installers above |
| **How you pay** | Your cloud provider bills you for the server | A Forge plan plus your server bill | A Ploi plan plus your server bill |

## Where Forge and Ploi are ahead

- **Made for PHP servers.** Sites, PHP versions, queues, cron jobs and SSL are all one click, and there is no Kubernetes to learn.
- **More server providers.** Ploi in particular works with many providers, and both work with any server you already have.
- **Years of polish.** Both have been used by many thousands of Laravel teams.

## Where LaraKube is different

- **Containers, not hand-tuned servers.** Each app runs in its own container with its own PHP version and extensions, and a deploy replaces containers instead of changing files on a live server.
- **Local matches production.** The [CLI](/docs/onboarding/installation) and [Desktop](/docs/desktop/get-started) run the same setup on your computer that runs on your server.
- **More than Laravel apps.** The same server can run your team's open-source tools from the [LaraKube Cloud App Store](/docs/cloud/overview), sharing one set of databases.
- **No per-server plan from LaraKube in Desktop or the CLI.** Your provider bills you for the server. The CLI and Desktop are free to use, and their source is public under the FSL-1.1 license.

For a closer look at the CLI next to Forge, see the [Tool Comparison](./comparison#-larakube-cli-vs-laravel-forge).
