---
sidebar_position: 3
title: Project Roadmap
description: What LaraKube Cloud, Desktop and CLI ship today and what's planned next.
---
# 🗺️ Project Roadmap

LaraKube is three products: **LaraKube Cloud** (provision or attach servers and install apps on them), **LaraKube Desktop** (build your own apps and prepare them to deploy), and the **LaraKube CLI** (the engine underneath). This page is an honest snapshot of what's shipped, what's coming next, and the longer-term vision. Dates are intentionally loose because we'd rather ship right than ship on a calendar.

---

## 🟢 Shipped

### LaraKube Cloud

- [x] **Cloud — Servers**: provision a server on **DigitalOcean** or **Google Cloud**, or attach a server you already run with a one-line script.
- [x] **Cloud — App catalog**: install ready-made apps onto your servers from the catalog, and request or vote for apps that aren't there yet.
- [x] **Cloud — Teams**: invite teammates and share a server with other teams.

### LaraKube Desktop

- [x] **Desktop**: build your own apps and prepare them to deploy to a Cloud server, an attached server, or k3s. *Desktop is in early access (canary builds); the first stable release is still to come.*
- [x] **Desktop — MCP server** 🤖: a local MCP server (Settings → AI & MCP) so AI agents can work with your projects. See [AI Agents and MCP](../development/ai-native-orchestration).

### LaraKube CLI

*The cost-effective, single-VPS path, end to end — plus the schema that lets one blueprint grow.*

- [x] **CLI**: Zero-host-dependency orchestration engine (builds, manifests, deploys).
- [x] **CLI**: The **Single-Node Hero** path — provision a $6–12 VPS, deploy, and GitOps via GitHub Actions.
- [x] **CLI**: **Per-environment blueprint** — each environment sets its own deployment strategy (`single-node` / `multi-node-ha`), ingress (Traefik / Nginx / AWS ALB), managed services, hostnames, and cloud connection.
- [x] **CLI**: **Managed-cluster overlay knobs** — namespace override, ServiceAccount + IRSA annotations, image-pull-secret control, and ingress-annotation passthrough, so generated overlays drop into EKS / GKE / AKS / DOKS.
- [x] **CLI**: **Two apps, one server** — multiple projects on a single node, isolated by namespace (see [Two Apps, One Server](../deployment/multiple-projects)).
- [x] **CLI — Air-Gapped Enterprise Bundles** 📦: compile your entire stack — app image, Kubernetes, Traefik, database, Redis, S3 storage (SeaweedFS or Garage), TLS certificates — into a single folder for fully offline, on-premise delivery. `bundle:build` assembles the kit; `bundle:install` runs a guided wizard on the customer's server; `bundle:update` updates an installed bundle. Includes `--swap=<size>` for 1 GB VPS stability and `--skip-images` for fast re-configuration without re-importing image tarballs. See [Air-Gapped Bundles](../deployment/airgapped-bundles).
- [x] **CLI**: **Portable** CLI-free wrapper so teammates can run the lifecycle without installing the binary.
- [x] **CLI — Plex** 🏘️: multiple apps **share** one Commons — a Postgres *or* MySQL/MariaDB database, Redis, Meilisearch, and S3 (SeaweedFS *or* Garage) — each tenant getting its own isolated database, login, Redis logical DB, and bucket. Commands include `plex:init`, `plex:join`, `plex:show`, `plex:leave`, `plex:migrate`, `plex:evict`, `plex:update`, `plex:rotate`, `plex:start`/`plex:stop`, `plex:remove`, `plex:destroy` and `plex:export`. *Tested on a single-node VPS (via both manual `larakube cloud:deploy` and GitHub Actions) and on multi-node clusters.* See [Two Apps, One Server](../deployment/multiple-projects) and [Two Environments, One Server](../deployment/two-envs-one-server).
- [x] **CLI — Multi-environment Plex** 🔀: `staging` and `production` of the same app as separate tenants on one Plex node — environment-aware tenant identifiers, isolated DB + Redis logical DB + S3 bucket per env, separate GHA workflows per branch. *Validated end-to-end on a $12 VPS.* See [Two Environments, One Server](../deployment/two-envs-one-server).
- [x] **CLI — `plex:resources`** ⚙️: interactively tune memory limits and PVC storage sizes for Plex Commons services without re-running `plex:init`. See [Commons Resource Tuning](../deployment/plex-resources).
- [x] **CLI — Namespace-scoped deploy credentials** 🔐: both `larakube cloud:deploy` and the GitHub Actions workflow deploy as a per-app, per-environment `deployer` ServiceAccount locked to its own namespace — your admin kubeconfig never leaves your machine, and CI holds only a namespace-scoped token. *Validated on a single-node VPS via both manual deploy and GitHub Actions (see [Surgical Credentials](../deployment/surgical-credentials)).*
- [x] **CLI — Server hardening**: `cloud:init` hardens the box (UFW default-deny, fail2ban, automatic security updates, key-only SSH, and a guarded disable-remote-root-login); `cloud:harden` re-applies it to an already-provisioned server.
- [x] **CLI — Teammate RBAC** 👥: per-person, namespace-scoped kube access with **no SSH** — `cluster:grant <environment> --name <person> [--read|--edit|--admin]` (built-in `view`/`edit`/`admin`). **Environment-first**: in a project you name an env and it targets that env's namespace *and* its own cluster context (a literal namespace still works standalone). One identity across many apps, instant upgrade/downgrade, `context:import` onboarding, `cluster:users <env>` to see who has access (`--scope` audits a deploy SA's rules), and `cluster:revoke --name` off-boarding. Replaces the old SSH-teammate flow. *(Per-person OIDC/SSO is the longer-term graduation path.)*
- [x] **CLI — Per-environment registry**: publish each environment's image to **GHCR**, **Docker Hub**, **GitLab**, **Forgejo** or **Google Artifact Registry**, driving both `cloud:deploy`'s registry push and the generated CI workflow.
- [x] **CLI — GitLab CI/CD**: generate a GitLab CI pipeline alongside the GitHub Actions workflow; `env` picks the right one from your git remote.
- [x] **CLI — Autoscaling** 📈: `larakube autoscale <environment>` sets a Horizontal Pod Autoscaler (min/max replicas, target CPU) per component (web, queues, SSR); `--disable` falls back to static replicas.
- [x] **CLI — Multi-node storage strategy** 🗄️: multi-node apps default to **stateless** (uploads on S3/Spaces, sessions/cache on Redis — a Plex Commons supplies both, and `cloud:deploy` warns on anything still local). Apps that need a real shared cross-node folder can opt in with `cloud:init:nfs` + `sharedStorage` (in-cluster NFS → `larakube-nfs` RWX class). *In-cluster NFS is **experimental** — it works on some clusters but not DOKS (mount hangs); see [Shared Storage](../architecture/shared-storage#-storage-across-the-scaling-journey).*
- [x] **Docs**: Linear learning path, [Blueprint Anatomy](../architecture/blueprint-anatomy), and the [Scaling Journey](../deployment/scaling-journey).

---

## 🟡 Next up

- [ ] **Cloud — More providers**: **AWS** and **Hetzner** servers next, then managed Kubernetes on **GKE** and **EKS**.
- [ ] **Cloud — MCP server**: coming soon.
- [ ] **Desktop**: the first stable release.

- [ ] **CLI — DigitalOcean Kubernetes (DOKS) end-to-end**: the tooling shipped in v0.14.0 — `cloud:init:doks` (Traefik + LoadBalancer IP), managed-cluster identity via `cloud.context`, and per-env `storageClass` — but a clean managed multi-node deploy is still being validated end-to-end.
- [ ] **CLI — AWS ECR**: publish an environment's image to Amazon Elastic Container Registry. *(For a self-hosted registry, Forgejo's built-in container registry may already cover it.)*

---

## 🔵 Later — Longer-term vision

*Bigger bets, once the foundation above is solid.*

- [ ] **CLI — Truly-HA shared filesystem**: a `ReadWriteMany` storage class without the single-NFS-pod SPOF — **CephFS / Longhorn / `csi-driver-nfs`** or a managed filer — for teams that need both a shared cross-node folder *and* high availability (today's `cloud:init:nfs` is the experimental, single-pod stopgap).
- [ ] **Cloud — Monitoring**: Cloud already manages many servers from one dashboard; a monitoring section (Prometheus / Grafana) is still to come.
- [ ] **Security audits**: security audit steps in each project's CI/CD pipeline.
- [ ] **Ecosystem**: a marketplace for ready-made blueprints. *(This may become part of the LaraKube Cloud app catalog; not decided yet.)*

---

### 📦 What's already shipped
Release notes live on GitHub: [LaraKube CLI releases](https://github.com/luchavez-technologies/larakube-cli/releases) and [LaraKube Desktop releases](https://github.com/luchavez-technologies/larakube-desktop-releases/releases).

### 💡 Suggest a feature
LaraKube is built for the community. If you have an idea that would make your life easier as a Laravel Artisan, please open an issue on the [LaraKube CLI GitHub](https://github.com/luchavez-technologies/larakube-cli).
