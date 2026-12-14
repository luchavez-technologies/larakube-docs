---
sidebar_position: 7
title: LaraKube Desktop vs OrbStack, Docker Desktop and Lens
description: How LaraKube Desktop relates to OrbStack, Docker Desktop and Lens, the desktop apps many developers already use for containers and Kubernetes.
---
# LaraKube Desktop vs OrbStack, Docker Desktop and Lens

[OrbStack](https://orbstack.dev), [Docker Desktop](https://www.docker.com/products/docker-desktop/) and [Lens](https://lenshq.io) are desktop apps for running containers or looking after Kubernetes clusters. [LaraKube Desktop](/docs/desktop/get-started) overlaps with each of them a little, but it does a different job, and on a Mac it works with OrbStack or Docker Desktop rather than replacing them.

*Facts about these apps are from their own sites, checked in December 2026. Check them for anything newer, especially licensing for company use.*

## The short version

- **OrbStack and Docker Desktop** run containers and a local Kubernetes cluster on your computer. They don't create cloud servers or install apps for your team.
- **Lens** shows you what is running in a Kubernetes cluster you already have, and lets you manage it. It doesn't create clusters or set up apps.
- **LaraKube Desktop** creates servers in your cloud account, installs your team's tools on them, and builds and deploys your own apps, without a terminal.

## How they fit together

| | LaraKube Desktop | OrbStack | Docker Desktop | Lens |
| --- | --- | --- | --- | --- |
| **Main job** | Create servers, install tools, build and deploy apps | Run containers and Linux machines on a Mac | Run containers on your computer | View and manage Kubernetes clusters |
| **Runs on** | macOS, Windows and Linux | macOS | macOS, Windows and Linux | macOS, Windows and Linux |
| **Local Kubernetes** | Sets up k3s on Linux and Windows (WSL). On macOS it uses OrbStack's or Docker Desktop's. | Built in | Built in | Connects to clusters you already have |
| **Creates cloud servers** | Yes, on DigitalOcean, Hetzner, AWS and Google Cloud | No | No | No |
| **Installs apps for your team** | Yes, such as chat, a wiki and sign-in | No | No | No |
| **Free for company use** | Yes. Source available under FSL-1.1. | Free for personal use. Commercial use needs a paid license. | Free plan for some users. Larger companies need a paid plan. | Free for personal use and small organizations. Larger ones need a paid plan. |

## On a Mac, you use them together

Kubernetes needs a Linux kernel, so on macOS it runs inside a Linux VM. LaraKube uses the one that OrbStack or Docker Desktop provides. Turn on Kubernetes in either app, and LaraKube Desktop and the CLI use that cluster. See [macOS](/docs/onboarding/operating-systems/macos) for the steps.

If you only want to install tools on a cloud server, you don't need OrbStack or Docker Desktop at all. See [Cluster Tools without a dev setup](/docs/onboarding/cluster-tools-only).

## Where the others are ahead

- **OrbStack** is very fast and light on a Mac, and runs full Linux machines as well as containers.
- **Docker Desktop** is the most widely used container app, with the largest set of extensions and guides.
- **Lens** gives a detailed live view of any cluster, including ones LaraKube didn't create.

## Where LaraKube Desktop is different

- **From nothing to a running server.** It creates a hardened single-node k3s server in your own cloud account. See [Servers](/docs/desktop/servers).
- **Your team's tools in a click.** It installs and connects open-source tools such as chat, a wiki and single sign-on.
- **Your own apps too.** It builds your apps and deploys them to the same servers.
- **Setup does the installing.** It installs the LaraKube CLI, kubectl and OpenTofu for you.
