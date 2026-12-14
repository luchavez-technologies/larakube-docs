---
sidebar_position: 5
title: LaraKube vs Laravel Cloud
description: How LaraKube compares with Laravel Cloud, the fully managed hosting platform from the Laravel team.
---
# LaraKube vs Laravel Cloud

[Laravel Cloud](https://cloud.laravel.com) is the Laravel team's fully managed hosting platform. You push your code and Laravel runs it for you. LaraKube takes the other path: your apps run on a server in your own cloud account.

*Facts about Laravel Cloud are from its own site, checked in December 2026. Check it for anything newer, especially pricing.*

## The short version

- **Pick Laravel Cloud** if you want no servers at all: autoscaling, managed databases and hibernation when idle, paid by usage, and you are happy for Laravel to run the infrastructure.
- **Pick LaraKube** if you want the server in your own account, your apps and data to keep running without the tool that set them up, and your team's other open-source tools on the same server.

## Side by side

| | LaraKube | Laravel Cloud |
| --- | --- | --- |
| **Whose account the servers are in** | Yours, on Google Cloud or DigitalOcean in Cloud, and four providers in Desktop | Laravel's, on AWS. A dedicated Private Cloud is also offered. |
| **Scaling** | You choose the server size, and Kubernetes lets you add replicas and nodes | Automatic, including scaling to zero and waking on the next request |
| **Databases** | Shared databases on your server, or managed ones you bring | Managed MySQL and serverless Postgres, plus caches and object storage |
| **What it runs** | Laravel and many other frameworks, plus apps from the LaraKube Cloud App Store | Laravel and other frameworks |
| **Local development** | The same k3s setup on your computer | Not included. Laravel Herd is the local tool. |
| **How you pay** | Your cloud provider bills you for the server | Usage-based billing from Laravel |
| **If you stop using it** | Your apps keep running in your account | Your apps move off the platform |

## Where Laravel Cloud is ahead

- **No infrastructure to think about.** Scaling, patching and database operations are Laravel's job.
- **Scale to zero.** Quiet apps can hibernate and cost little.
- **Made by the Laravel team.** It tracks Laravel releases closely.

## Where LaraKube is different

- **Your account, your data.** The server and its data stay in your cloud account. See [The server stays yours](/docs/cloud/overview#the-server-stays-yours).
- **Predictable server bills.** You pay your provider for a server of a size you picked, not per request.
- **One server for many apps.** Your own apps and tools such as a wiki or chat share one server and one set of databases.
- **Works offline and on-premise.** The CLI can build [air-gapped bundles](/docs/deployment/airgapped-bundles) for servers with no internet access.
