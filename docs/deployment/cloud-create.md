---
sidebar_position: 5
title: Provisioning Infrastructure (cloud:create)
description: Provision a server or managed Kubernetes cluster on DigitalOcean, Hetzner, Google Cloud or AWS with larakube cloud:create, then attach environments, list stacks, and tear infrastructure down.
---
# Provisioning Infrastructure (`cloud:create`)

`cloud:create` provisions real infrastructure — a server or a managed Kubernetes cluster on DigitalOcean, Hetzner, Google Cloud or AWS — instead of assuming you already have one. It's the step that now comes *before* `cloud:init` (or `cloud:init:doks`, `cloud:init:gke`, `cloud:init:eks`) in the [deployment journey](./journey): OpenTofu creates the box or the cluster, then LaraKube CLI hands off to the same pipeline a manually-created server would go through.

See [Provisioning with OpenTofu & Terraform](../architecture/provisioning) for how this works under the hood (the stack model, state, encryption). This page is the walkthrough.

:::tip Not required
You can still bring your own server or cluster (created by hand, or via `doctl`) and run `cloud:init` / `cloud:init:doks` directly against it — see the [DOKS quickstart](./doks-quickstart) for that path. `cloud:create` is the automated alternative.
:::

## Prerequisites

- **Cloud Provider Credentials**:
  - **DigitalOcean**: An [API token](https://cloud.digitalocean.com/account/api/tokens) (read + write).
  - **Hetzner Cloud**: A project API token.
  - **Google Cloud**: `gcloud` authenticated CLI or Service Account JSON key.
  - **Amazon Web Services (AWS)**: IAM user Access Key ID & Secret Access Key with EC2 access (see [AWS IAM Permissions](#aws-iam-permissions) below).
- OpenTofu or Terraform on your PATH — `cloud:create` offers to install OpenTofu for you if neither is found.
- An SSH key pair (for the VPS path).

## AWS IAM Permissions {#aws-iam-permissions}

When provisioning on AWS (`--provider=aws --vps` or creating a Dev Box), LaraKube uses OpenTofu to provision an EC2 instance, security group, SSH key pair, gp3 EBS volume, and query default VPC subnets.

### Option 1: 1-Click AWS Managed Policy (Fastest)
In the AWS IAM Console, when creating or modifying your IAM user:
1. Select **Attach policies directly**.
2. Search for and check **`AmazonEC2FullAccess`**.
3. Generate an Access Key (under *Security credentials* &rarr; *CLI*) and supply it to LaraKube.

### Option 2: Minimal Least-Privilege Custom Policy
For locked-down enterprise environments that require least privilege, create a custom IAM policy in AWS with the following JSON:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "LaraKubeEC2LeastPrivilege",
      "Effect": "Allow",
      "Action": [
        "ec2:Describe*",
        "ec2:ImportKeyPair",
        "ec2:DeleteKeyPair",
        "ec2:CreateSecurityGroup",
        "ec2:DeleteSecurityGroup",
        "ec2:AuthorizeSecurityGroupIngress",
        "ec2:AuthorizeSecurityGroupEgress",
        "ec2:RevokeSecurityGroupIngress",
        "ec2:RevokeSecurityGroupEgress",
        "ec2:RunInstances",
        "ec2:StartInstances",
        "ec2:StopInstances",
        "ec2:TerminateInstances",
        "ec2:ModifyInstanceAttribute",
        "ec2:CreateVolume",
        "ec2:AttachVolume",
        "ec2:DetachVolume",
        "ec2:DeleteVolume",
        "ec2:ModifyVolume",
        "ec2:ModifyVolumeAttribute",
        "ec2:CreateNetworkInterface",
        "ec2:AttachNetworkInterface",
        "ec2:DeleteNetworkInterface",
        "ec2:ModifyNetworkInterfaceAttribute",
        "ec2:CreateTags",
        "ec2:DeleteTags"
      ],
      "Resource": "*"
    }
  ]
}
```

## Provision a VPS

```bash
larakube cloud:create --provider=do --vps
```

Walks through:
1. **Stack name, region, droplet size** — sensible defaults (`s-1vcpu-1gb`, `nyc1`) you can override.
2. **SSH key** — path to your private key; the matching public key is uploaded (or reused if DigitalOcean already has it).
3. **Admin CIDR (optional)** — restrict SSH and the k3s API (6443) to your IP instead of leaving them open.
4. **Apply** — a final confirmation before anything is created (real resources, real cost).

Once the droplet exists, LaraKube CLI waits for SSH to come up, then runs the same install-and-harden pipeline as `cloud:init`: K3s, UFW/fail2ban, key-only SSH, Traefik. If you ran this from inside a project (and passed/answered an environment), that environment is bound to the new stack automatically — no separate `cloud:configure` step needed.

## Provision a managed cluster

```bash
larakube cloud:create --provider=do --managed
```

Prompts for stack name, region, node size, node count, and (optionally) a Kubernetes version prefix. After `tofu apply`, LaraKube CLI merges the cluster's kubeconfig locally and runs `cloud:init:doks` for you — Traefik + Let's Encrypt install, LoadBalancer IP included. Same binding behavior as the VPS path if an environment is attached.

On Google Cloud and AWS, `--provider=gcp --managed` and `--provider=aws --managed` create a GKE or EKS cluster and run `cloud:init:gke` or `cloud:init:eks` the same way. Those two paths haven't been verified end to end yet. Hetzner has no managed Kubernetes, so it is VPS only.

:::tip Node count drives the strategy
A single node pool provisions the `single-node` strategy; 2+ nodes provisions `multi-node-ha` (stateless app pods — see [Going multi-node](./doks-quickstart#going-multi-node)).
:::

## Attaching an environment to an existing stack

If a stack of the requested kind (`vps` or `doks`) is already registered, `cloud:create` asks up front whether to provision a **new** one or **attach** the current environment to an existing one:

```bash
larakube cloud:create staging
# Create a NEW vps stack? (No = attach this env to an existing one)
```

Attaching does no provisioning — it just records the stack's IP/context on the environment (namespace-isolated from anything else already deployed there) and registers the binding. This is how two environments, or two different projects, end up co-tenant on one VPS or cluster. See [Two Apps, One Server](./multiple-projects) and [Two Environments, One Server](./two-envs-one-server).

## Listing and destroying stacks

```bash
larakube cloud:stacks
```

Lists every stack registered on this machine — name, kind, region, IP/context, and which `app/environment` pairs are bound to it.

```bash
larakube cloud:destroy [stack]
```

Runs `tofu destroy` against the chosen stack and removes it from the registry. It warns if any environments are still bound (best-effort — only bindings recorded on this machine show up), requires a typed confirmation, and offers to remove the local kube-context afterward. This is destructive and permanent — it deletes the droplet or cluster and everything on it.

`cloud:destroy` is distinct from [`cloud:nuke`](../commands/cloud), which only wipes an app's namespace/resources and leaves the underlying infrastructure running.

## Next steps

Once a stack exists and an environment is bound to it, the rest of the journey is unchanged:

```bash
larakube cloud:configure <environment> --only=registry   # container registry
larakube cloud:configure <environment> --only=ci          # CI secrets
larakube cloud:deploy <environment>
```
