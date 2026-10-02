---
sidebar_position: 3
title: Servers
description: Create a hardened single-node Kubernetes server on DigitalOcean, Hetzner, Google Cloud or AWS from LaraKube Desktop.
---
# Servers

A server is where your Cluster Tools and apps run. LaraKube Desktop creates it for you and keeps a list under **Servers**.

![The Create a server page](/img/desktop/create-server.webp)

## Create a server

1. Open **Servers → Create a server**.
2. Choose a **cloud provider**. Each one shows **Ready** or **Not connected**. Connect a provider in [Setup](/docs/desktop/get-started#2-let-setup-install-what-it-needs) or **Settings** first.
3. Give the server a name (lowercase letters, numbers and dashes).
4. Pick a **region** and a **size**. The page shows the approximate monthly price.
5. Press **Create server**.

You get a single-node Kubernetes server (k3s), hardened and ready for Cluster Tools. It takes about five minutes and is billed by your provider. You can destroy it at any time.

## Which providers

DigitalOcean, Hetzner Cloud, Google Cloud and Amazon Web Services. For a server you already have, see [Cluster Tools and remote clusters](/docs/onboarding/cluster-tools-only).
