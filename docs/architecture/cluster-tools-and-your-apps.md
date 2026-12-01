---
sidebar_position: 2
title: Apps and Projects
description: The two kinds of workload on a LaraKube CLI cluster — ready-made apps like Outline and Twenty, and the projects you scaffold with new or nextjs:new — how they differ, and how both share the same Plex Commons.
---

# 🏙️ Apps and Projects

Two kinds of things run on a LaraKube CLI cluster. From the outside they look the same — a Deployment behind an Ingress — but they arrive differently, live in different namespaces and are redeployed differently. They also share something: the same database, cache and storage services, the **Plex Commons**.

## 🧭 The two categories

:::info Why the commands still say "tool"
These used to be called **Cluster Tools**. The LaraKube CLI's commands keep that name (`tool:init`, `tool:list`, `{tool}:remove`), so scripts and LaraKube Desktop keep working. In these docs, a "tool" in a command is an app.
:::

| | **Apps** | **Your projects** |
|---|---|---|
| **What it is** | Ready-made software: an Outline wiki, a Twenty CRM, Matrix chat, Zitadel single sign-on… | Code you write: [Laravel, Next.js, Django and the rest](../frameworks/) |
| **Installed by** | That app's `:init`, e.g. `larakube tool:init --tool=outline` | `larakube new`, `nextjs:new` or another scaffolder, or `larakube init` in an existing repo |
| **Where its manifests come from** | A template shipped inside the CLI | Your project: `.infrastructure/`, a Dockerfile, a CI workflow |
| **Has a `.larakube.json`** | No | Yes — that file is what makes a directory a project |
| **Namespace** | `larakube-shared` (single sign-on, VPN, secrets and passwords get their own) | `{name}-{environment}`, e.g. `storefront-production` |
| **More than one copy** | Another `--domain` installs another instance | Another environment: `local`, `staging`, `production` |
| **Redeploy** | Re-run its `:init` after upgrading the CLI — there is no CI/CD for apps | `larakube cloud:deploy`, or your pipeline |
| **Remove** | `larakube {tool}:remove` | `larakube down`, plus `plex:leave` or `plex:evict` for its Commons data |
| **Listed by** | `larakube tool:list` | `larakube plex:show` |

## 🏘️ One cluster, one Commons

```mermaid
flowchart TB
  subgraph shared["larakube-shared · Apps"]
    notes["📚 Outline<br/>tool:init --tool=outline"]
    crm["🤝 Twenty<br/>tool:init --tool=twenty"]
  end
  subgraph storefront["storefront-production · your project"]
    next["⚛️ Next.js<br/>nextjs:new"]
  end
  subgraph shop["shop-production · your project"]
    laravel["🐘 Laravel<br/>new"]
  end
  subgraph plex["larakube-plex · Plex Commons"]
    pg[("PostgreSQL")]
    kv[("Valkey")]
    s3[("S3 storage")]
  end
  shared --> plex
  storefront --> plex
  shop --> plex
```

Nobody gets their own copy of PostgreSQL. Each app and each project environment gets a **tenant** — its own slice of the shared services:

| Service | What a tenant gets |
|---|---|
| **PostgreSQL / MySQL / MariaDB** | Its own database and its own login |
| **Valkey** (Redis) | Its own logical database — one of 16 |
| **S3 storage** | Its own bucket (the access keys are shared; isolation is by bucket) |
| **Meilisearch** | Its own indexes (the key is shared; isolation is by index name) |

## 🔑 Who allocates what

- **An app allocates its own tenant while it installs.** `tool:init --tool=outline` creates Outline's database, Redis slot and bucket, then deploys Outline pointed at them. The tenant is named after the app and its instance.
- **Your project joins with `larakube plex:join`.** `new`, `statamic:new`, `wordpress:new` and `nextjs:new` run it for you straight after scaffolding; the other frameworks join as each one is verified. The tenant is named after the project and environment: `storefront` in production, `storefront_staging` in staging, `storefront_local` on your machine.

:::caution 16 Redis slots, shared by both
Apps and your projects draw from the same 16 logical databases. When they run out, an app's `:init` stops with an error, while your project keeps its own Redis pod and still joins for the database and storage. A deleted project's tenant keeps its slot until you reclaim it with `larakube plex:evict`.
:::

## 🔍 Which one am I looking at?

- **Is there a `.larakube.json`?** Then it's your project.
- **Was it installed by a `:init` command?** Then it's an app, and its manifest lives inside the CLI, not in any repo you can push.
- **Listing them:** `tool:list` shows apps; `plex:show` shows your projects' Commons tenants. No command shows both — `plex:show` deliberately hides app tenants, since an app isn't anybody's project.

:::note Exceptions worth knowing
- **Mail doesn't use the Commons on cloud.** Stalwart (`tool:init --tool=stalwart`) keeps its own embedded store.
- **Some apps can skip the Commons** with `--no-plex` and bundle their own storage: chat, desk, drive, errors, flow, git, insights and sso. The rest need it.
- **Your project can opt out too**, with `--no-plex` on the scaffolders that join.
- **Monitoring** (`tool:init --tool=grafana`) keeps Grafana's data in a Commons database by default.
- **Static sites** — Vite, Astro, Docusaurus — have no database, so there's nothing to share.
:::

## ➡️ Next

- [Frameworks](../frameworks/) — every stack you can scaffold, with its status.
- [Share a Commons with Plex](../deployment/multiple-projects#going-further-plex) — joining, leaving and evicting tenants.
- [Apps](../tools/) — every app in depth.
