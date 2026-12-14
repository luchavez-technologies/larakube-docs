---
sidebar_position: 5
title: Cluster Lifecycle
description: Manage the local Kubernetes cluster and who can reach it with LaraKube CLI's cluster:* commands.
---
# Cluster Lifecycle

These commands manage the **local Kubernetes cluster itself**, the k3s control plane that LaraKube CLI projects deploy into, plus who on your team can reach a cluster. Project-level commands (`up`, `down`, `stop`, `start`) live inside the cluster; these commands run *one level up*.

:::tip You usually don't think about these
For day-to-day work, `larakube up` offers to set up the cluster on first run and reuses it after. These commands are for cluster lifecycle moments: initial provisioning, freeing memory, a clean restart, or giving a teammate access.
:::

:::info Which cluster you get
`cluster:setup` installs **native k3s** on Linux and on Windows through WSL2. On macOS, use OrbStack's built-in Kubernetes or Docker Desktop's, and LaraKube CLI deploys into whichever one is active. The local context is named `k3s-larakube`.
:::

## `cluster:setup`
The "Cluster Installer." Installs and configures native k3s on Linux or WSL2.
- **What it does**: installs k3s, waits for the node to be ready, renames the context to `k3s-larakube`, and lets `larakube up` import locally built images without a password prompt.
- **Idempotent**: Safe to re-run; a re-run finishes a setup that timed out on a slow first boot.
- **First-time setup**: `larakube up` offers to run it when no cluster is reachable.

## `cluster:start`
The "Cluster Resume." Starts the k3s service again after `cluster:stop`, without losing data.

## `cluster:stop`
The "Cluster Pause." Stops the k3s service. Data (PVCs, configs, images) stays intact.
- **Use when**: You want to free up memory or CPU on your laptop without losing work.
- **Resume with**: `larakube cluster:start`.

## `cluster:destroy`
The "Cluster Wipe." Uninstalls k3s and removes the local cluster, including all data, projects and images.
- **Destructive**: Every project's PVCs, secrets and configmaps are permanently deleted.
- **Confirmation**: Requires explicit confirmation.
- **Recovery**: Run `cluster:setup` (or just `up`) afterward to start fresh.

## `cluster:capacity`
Shows the cluster's CPU and memory breakdown and whether a [Cluster Tool](../tools/index.md) would fit before you install it.

## `cluster:grant`
Gives a teammate scoped access to an environment and writes them a kubeconfig.
- **Roles**: `--read` (logs and status), `--edit` (operate the app, the default) or `--admin` (also manage access within the namespace).
- **Scope**: one environment, `--namespaces=` for several, or `--cluster` as a last resort.
- **Re-run** it to change someone's role or add another app; their existing kubeconfig keeps working.

## `cluster:users`
Lists who has access to a namespace, or every LaraKube identity across the cluster.

## `cluster:revoke`
Revokes a teammate's access or a deploy credential.

See [Teams](../teams/overview.md) for the full onboarding walkthrough.
