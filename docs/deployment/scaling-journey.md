---
sidebar_position: 2
title: The Scaling Journey
description: From a $6 droplet to a resilient fleet — the six topologies LaraKube CLI grows through, and which one fits a solopreneur, a startup, an MSME, or an agency. The same blueprint climbs the ladder; you just turn two dials.
---
# 🪜 The Scaling Journey

The promise of LaraKube CLI is simple: **start cheap, grow without rewrites.** The blueprint that runs your first $6 droplet is the same blueprint that runs a high-availability cluster later. To climb, you turn two dials:

- **Resilience** — how many machines: a single node (cheapest) → multiple nodes (survives a machine dying).
- **Density** — how you pack apps: one app per box → several apps side by side → several apps *sharing* one database and cache (the **Commons**) — a setup we call a **Plex**.

That's a 2 × 3 grid. Here's the whole journey, who each rung is for, and how you move between them.

| | **One app** | **Two+ apps, isolated** | **Plex — shared Commons** |
|---|---|---|---|
| **Single node** | ① Solopreneur's first launch | ② Startup with a couple of services | ③ Hobbyist on a shoestring |
| **Multiple nodes** | ④ A SaaS that can't go down | ⑤ Company with budget for isolation | ⑥ Agency keeping a fleet cheap |

> **What's shipping today:** all six rungs. Plex, where multiple apps *share* a Postgres/Redis "Commons" via `larakube plex`, is tested on a single-node VPS. Running it on a managed multi-node cluster (rung ⑥) hasn't been verified end to end yet; see the [roadmap](../community/roadmap).

## 💸 What it costs — and what it doesn't

The monthly figures in each rung below are what you'd pay **your cloud provider** — the examples use **DigitalOcean (early 2026, approximate; prices change and vary by region and usage)**. A few things that are explicitly *not* a cost or a catch:

- **LaraKube CLI is free and open source.** No subscription, no per-seat pricing, no usage fees, no paywalled "pro" tier — and no hidden fees. The CLI *is* the whole product.
- **You own everything.** It deploys to *your* cloud account, *your* servers, *your* data — you pay the provider directly. There's no LaraKube CLI-hosted platform in the middle, and nothing to "migrate off" if you stop using it tomorrow.
- **It only generates files.** LaraKube CLI writes standard Kubernetes manifests (kustomize) and Dockerfiles into your repo — that's it. **Nothing runs in your cluster on LaraKube CLI's behalf, and nothing phones home.** The output is plain YAML and Docker you can read, audit, commit, and even `kubectl apply` *by hand* without the CLI. At runtime the only thing running is your own app, on infrastructure you control.

---

## ① Single node, single app — *the first launch*

**Meet Maya, a solopreneur.** She's built *Tallio*, a small invoicing SaaS, on nights and weekends. She doesn't have a DevOps team — she has a credit card and a deadline.

LaraKube CLI puts Tallio on a **single $6–12/mo droplet**: her app, its Postgres, its Redis, HTTPS via Let's Encrypt, all from one `larakube` deploy. No Kubernetes expertise required.

```jsonc
"strategy": "single-node",
"environments": { "production": { "hosts": { "web": "tallio.app" } } }
```

**Rough cost:** ~$6–12/mo — a single droplet (1–2 GB), nothing else.

This is where ~90% of projects should start. → [The Single-Node Hero](../architecture/single-node-hero)

## ② Single node, two apps — *a startup finds its shape*

**Meet Drift Labs, a two-person startup.** Their product is really *two* things: the customer app and a separate notifications/billing service (different repo, different release cadence). They don't want to pay for two servers yet.

Both apps deploy to the **same box, in separate namespaces**. Traefik routes each to its own domain by host header. Each keeps its own database — fully isolated, just co-located.

```text
one VPS
 ├─ drift-app-production       (drift.io)
 └─ drift-notify-production    (notify.drift.io)
```

**Rough cost:** still ~$12–24/mo — one 2 GB droplet sized for both apps. A second server would double the bill; co-locating them doesn't.

Great for microservices on a budget, or an app + its marketing site. → [Two Apps, One Server](./multiple-projects)

## ③ Single node, Plex — *the shoestring hobbyist*

**Meet Sam, a serial side-projecter.** Sam has four small apps that barely get traffic. Paying for a database per app is absurd — but each one idling its own Postgres would blow past a 2GB box.

A **Plex** packs them onto one cheap node where they *share* a single Postgres and Redis (the **Commons**), each with its own isolated database and login — exactly like several apps sharing one managed database, but on a $12 box. Maximum density, minimum spend. One `larakube plex:join` per app.

```text
one $12 VPS
 ├─ larakube-plex:    Postgres + Redis   (the Commons)
 ├─ app-a   ─┐
 ├─ app-b    ├─ each: own DB + login in the Commons
 └─ app-c   ─┘
```

**Rough cost:** ~$12/mo — one droplet for *several* apps, since they share a single Postgres + Redis instead of each running their own.

For the hobbyist whose constraint is *dollars*, not uptime. → [Share a Commons](./multiple-projects#going-further-plex)

## ④ Multiple nodes, single app — *a SaaS that can't go down*

**Maya, one year later.** Tallio has paying customers now, and an outage means refund emails. She graduates to a **managed, multi-node cluster** (DigitalOcean, Google Cloud or AWS). A node can die at 3am and her app stays up.

The move is a **dial, not a rewrite**: flip the strategy, point the database at a managed provider, redeploy. Same blueprint.

```jsonc
"environments": {
  "production": {
    "strategy": "multi-node-ha",
    "managed": ["postgres", "redis"]
  }
}
```

**Rough cost:** ~$50–90/mo — a 2-node managed cluster (DOKS) + a load balancer + a managed database. The jump from $12 is what "survives a node dying at 3am" costs.

This is the natural "we're a real business now" step. → [How you climb, step by step](#graduating-single-node-to-multi-node-ha-step-by-step) · [Deployment journey](./journey)

## ⑤ Multiple nodes, two apps — *a company that wants clean lines*

**Meet Northwind, an established MSME.** Two products, a team for each, and uptime expectations from customers. Budget isn't the tight constraint — *isolation and resilience* are.

Each product runs as its own app across a resilient multi-node cluster, in its own namespace, with its own managed database. Clean blast-radius boundaries: a bad deploy on one product can't touch the other.

This is rungs ② and ④ combined — independent apps, each highly available.

**Rough cost:** ~$90–160/mo — a larger node pool plus a managed database per product. You're paying for isolation and HA on purpose, not by accident.

## ⑥ Multiple nodes, Plex — *an agency keeping a fleet cheap*  🟡 *not yet verified end to end*

**Meet Atelier, a bootstrapped agency.** They host a dozen small client apps. Each client wants their site to stay up, but a dozen separate databases would wreck the margins.

A Plex on a **resilient cluster**: every client app shares a managed Commons (or a single managed database with per-tenant isolation), so they get multi-node uptime while paying for shared backing services once. When a client outgrows the shared tier, they **graduate** to their own managed database — a one-line host change, no migration.

**Rough cost:** ~$60–120/mo for the *whole fleet* — a resilient cluster + one shared managed database across many client apps. Per-app cost keeps dropping as you add tenants.

For agencies and platforms running many small tenants that still need to stay online. → [Roadmap](../community/roadmap)

---

## 🎚️ How you climb — without rewrites

The whole point: **moving between rungs is configuration, not a port.** Your application code never knows which rung it's on.

- **More resilience (down → right on the grid):** change `strategy` from `single-node` to `multi-node-ha`. LaraKube CLI replicates your workloads and runs the app pods **stateless** (block storage can't span nodes), so state externalizes to object storage + Redis. **`larakube cloud:externalize <env>`** wires that up in one guided step — see [`cloud:externalize`](../commands/cloud#cloud-externalize) and [Shared Storage](../architecture/shared-storage#-storage-across-the-scaling-journey).
- **Offload a heavy service:** mark it `managed` and point at a provider endpoint. Your app just sees a connection string — whether that's an in-Plex Postgres, a DigitalOcean Managed Database, or RDS.
- **More density:** add a second repo to the same cluster (rung ②), or join a **Plex** to share the Commons (rung ③/⑥) with `larakube plex:join`.

Because a service is "just a host" to your app, the scariest-sounding migration — *"move our database off the shared box"* — is a hostname change and a redeploy. That's the endgame LaraKube CLI is built for: **pick the rung that fits your wallet and your risk today, and climb the moment you need to — never by rewriting, only by reconfiguring.**

### Graduating single-node to multi-node HA, step by step

The most common climb (rung ① or ② → ④) looks like this:

1. **Update the blueprint.** Usually you don't even need to edit it by hand — recording a multi-node managed cluster (via `cloud:create --managed` or `cloud:configure` against a cluster like DOKS/EKS) auto-detects the node count and switches `strategy` to `multi-node-ha` for you. To set it manually, change `strategy` in `.larakube.json` from `"single-node"` to `"multi-node-ha"`.
2. **Externalize state:** `larakube cloud:externalize production` — flips `FILESYSTEM_DISK`, `SESSION_DRIVER`, `CACHE_STORE`, and `QUEUE_CONNECTION` to S3/Spaces and Redis, since stateless pods can land on any node.
3. **Regenerate manifests:** `larakube heal`.
4. **Deploy:** commit, push, and let CI/CD (or `cloud:deploy`) roll it out.

Under the hood, that strategy switch changes three things:
- **Stateless pods** — `web`/`horizon`/`ssr` drop persistent storage for ephemeral `emptyDir` volumes, so Kubernetes can replicate them across nodes instantly.
- **Ingress** — Traefik shifts from HostPort-based ingress (single-node) to a Cloud LoadBalancer (managed clusters like DOKS).
- **Redundancy** — replica counts increase and pod anti-affinity spreads services strictly across nodes for real high availability.

Legacy app that truly needs a shared filesystem across nodes? Set `"sharedStorage": true` and run `larakube cloud:init:nfs` — but externalizing to S3 is strongly recommended first. Your application code stays completely untouched either way.

## 🛠️ The same commands at every stage

Climbing barely changes your workflow — the commands are nearly identical from your laptop to a managed cluster. What changes is the blueprint's `strategy` and where the cluster lives.

```mermaid
sequenceDiagram
    participant You
    participant Local as Local (k3s)
    participant VPS as Single-Node VPS (k3s)
    participant Cloud as Managed Cluster (DOKS)

    Note over You,Local: Develop
    You->>Local: larakube up
    Local-->>You: App on *.test

    Note over You,VPS: Rung ① — Single-Node Hero
    You->>VPS: larakube cloud:init
    VPS-->>You: k3s installed, kubeconfig returned
    You->>VPS: larakube cloud:configure --only=ci
    You->>VPS: git push  (GitHub Actions builds & deploys)
    VPS-->>You: Live on your production domain

    Note over You,Cloud: Rung ④ — Multi-Node HA
    You->>Cloud: Create the managed cluster, fetch its kubeconfig
    You->>Cloud: Set strategy: multi-node-ha in .larakube.json
    You->>Cloud: larakube cloud:configure --only=ci  (with the DOKS kubeconfig)
    You->>Cloud: git push
    Cloud-->>You: Running with high availability
```

Same app, same blueprint — you turned the resilience dial and pointed at a bigger cluster. No application code changes. (Note: a managed cluster like DOKS is created through your provider and its kubeconfig handed to LaraKube CLI — `cloud:init` is for standing up k3s on a plain VPS.)

→ Next: pin down every field on the blueprint in the [Blueprint Anatomy](../architecture/blueprint-anatomy).
