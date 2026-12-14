---
sidebar_position: 6
title: LaraKube CLI vs Kamal
description: How LaraKube CLI compares with Kamal, the tool from 37signals that deploys Docker containers to your own servers over SSH.
---
# LaraKube CLI vs Kamal

[Kamal](https://kamal-deploy.org) is an open-source tool from 37signals that deploys Docker containers to your own servers from the terminal. It is the closest alternative to the [LaraKube CLI](/docs/onboarding/installation) for teams who want to deploy to servers they own without a hosting platform.

*Facts about Kamal are from its own site, checked in December 2026. Check it for anything newer.*

## The short version

- **Pick Kamal** if you want the simplest path from a Dockerfile to your servers: plain Docker over SSH, no Kubernetes, and one config file.
- **Pick LaraKube CLI** if you want Kubernetes (k3s) underneath, a local setup that matches production, generated manifests for Laravel and other frameworks, and shared databases across projects.

## Side by side

| | LaraKube CLI | Kamal |
| --- | --- | --- |
| **What runs your apps** | Kubernetes (k3s, or a managed cluster) | Docker on each server |
| **How it reaches servers** | kubectl, against your cluster | SSH |
| **Routing and HTTPS** | Traefik with Let's Encrypt | kamal-proxy, with automatic Let's Encrypt certificates |
| **Zero-downtime deploys** | Kubernetes rolling updates | Gapless deploys through kamal-proxy |
| **Local development** | The same k3s setup on your computer | Not included |
| **Databases and other services** | Generated for you, and shareable across projects with [Plex](/docs/deployment/multiple-projects#going-further-plex) | Run as accessories that you configure |
| **Config you write** | A blueprint. The CLI generates Kustomize manifests from it. | A deploy config file |
| **CI** | Generates a [GitHub Actions](/docs/deployment/github-actions) pipeline | You add it to your own pipeline |
| **License** | Free to use. Source available under FSL-1.1, which turns into MIT after two years. | Free and open source (MIT) |

## Where Kamal is ahead

- **Less to learn.** It is Docker and SSH. There is no cluster to run or understand.
- **Light on servers.** Nothing extra runs on the server besides Docker and kamal-proxy.
- **Proven at scale.** 37signals runs its own products with it.

## Where LaraKube CLI is different

- **Kubernetes when you need it.** Scaling pods, adding nodes and moving to a managed cluster later use standard Kubernetes tools.
- **Local matches production.** You run the same manifests on your laptop that you deploy.
- **Less config to write.** The CLI knows Laravel and many other frameworks and generates the manifests, workers and services for you.
- **Air-gapped installs.** It can build [offline bundles](/docs/deployment/airgapped-bundles) for servers with no internet access.

If you are deciding between Docker Swarm and Kubernetes more generally, see [LaraKube CLI vs Docker Swarm & Spin](./larakube-vs-swarm).
