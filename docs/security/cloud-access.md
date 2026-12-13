---
sidebar_position: 5
title: Cloud Account Access
description: Exact permissions LaraKube Cloud requests on Google Cloud and DigitalOcean, why each is needed, and how to revoke access at any time.
---

# Cloud Account Access

LaraKube Cloud creates and manages servers inside **your own cloud account**, never on shared LuchTech infrastructure. Because of that, it asks only for the minimum permissions required to provision a server, attach a static IP, configure firewall rules, and remove the server when you delete it.

You can inspect these permissions in the dashboard on any server's access card and revoke them from your cloud provider at any time.

New to LaraKube Cloud? Start with [What is LaraKube Cloud](/docs/cloud/overview).

---

## Google Cloud

When you connect Google Cloud, LaraKube Cloud supports three ways to grant access:

1. **Sign in with Google (recommended):** Uses a short-lived `online` OAuth token during setup to create a dedicated Google Cloud project, link your chosen billing account, enable the required APIs, and configure a scoped service account.
2. **Google Cloud Shell:** Runs a single `gcloud` command in your own browser shell that sets up the same service account and role bindings without exporting any keys.
3. **Upload your own service account key:** Lets you create a service account manually and upload its JSON key.

### IAM roles granted

By default, LaraKube Cloud creates a dedicated service account in your project and impersonates it using short-lived tokens (`roles/iam.serviceAccountTokenCreator`) instead of storing static keys:

| IAM Role | Why LaraKube Cloud needs it |
| --- | --- |
| `roles/compute.instanceAdmin.v1` | Create, restart, and delete the server itself. |
| `roles/compute.networkAdmin` | Reserve the server's fixed IP address. |
| `roles/compute.securityAdmin` | Open the ports the server needs (web, SSH, Kubernetes) in the firewall. |
| `roles/iam.serviceAccountUser` | Run the server under a Google service account. |
| `roles/serviceusage.serviceUsageConsumer` | Use the enabled Google Cloud APIs on your project's quota. |

### Enabled APIs

Only four APIs are enabled on the connected project:

| API | What it is used for |
| --- | --- |
| `compute.googleapis.com` | Servers, static IP addresses, and firewall rules. |
| `iam.googleapis.com` | Managing the service account LaraKube Cloud uses. |
| `iamcredentials.googleapis.com` | Short-lived sign-ins instead of a stored key. |
| `serviceusage.googleapis.com` | Turning on the APIs above. |

### How to revoke Google Cloud access

1. Open the Google Cloud Console → **IAM & Admin → Service Accounts** for your project.
2. Delete the LaraKube Cloud service account, or remove `roles/iam.serviceAccountTokenCreator` from its permissions.

---

## DigitalOcean

When you connect DigitalOcean, you paste a custom **Personal Access Token** with only the scopes listed below. Note that `droplet` update/admin scopes are intentionally omitted — LaraKube Cloud never resizes or powers off your Droplets.

### Personal Access Token scopes

| Resource | Scopes |
| --- | --- |
| `account` | `read` |
| `droplet` | `create`, `read`, `delete` |
| `ssh_key` | `create`, `read`, `delete` |
| `firewall` | `create`, `read`, `update`, `delete` |
| `tag` | `create`, `read` |
| `regions`, `sizes`, `actions`, `image`, `snapshot`, `vpc` | `read` |

### How to revoke DigitalOcean access

1. Open **DigitalOcean → API → Personal Access Tokens**.
2. Revoke or delete the token you created for LaraKube Cloud.

---

## What happens if you revoke access

Revoking LaraKube Cloud's access **never turns off your server or deletes your apps**. Everything continues running inside your own cloud account with all of your data intact.

Team owners can also download a recovery file containing server state locations and encryption passphrases from LaraKube Cloud at any time.
