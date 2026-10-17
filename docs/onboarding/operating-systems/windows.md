---
sidebar_position: 2
title: Windows
description: How to run LaraKube CLI on Windows with native Windows Terminal commands and WSL2.
---
# 🪟 Windows

LaraKube CLI provides **native Windows CLI support** (`larakube.exe`). You can run all commands directly in **Windows Terminal** (PowerShell or Command Prompt) on Windows — without needing to drop into a Linux shell.

Behind the scenes, LaraKube automatically bridges commands into a dedicated WSL2 Linux environment where Kubernetes, Docker Engine, and k3s run with high performance and full Linux container compatibility.

---

## 🛠 Prerequisites

1. **WSL2 (Ubuntu Recommended)**: If you do not have WSL2 installed yet, run this in PowerShell as Administrator:
   ```powershell
   wsl --install
   ```
2. That's it! `larakube setup` handles the rest — including `.wslconfig` mirrored networking, inner WSL synchronization, and local Kubernetes.

:::tip Only here for Cluster Tools?
Self-hosting chat, a wiki, or single sign-on on remote servers needs no local container runtime at all — pick **Cluster Tools and remote clusters** when `larakube setup` asks. See [Cluster Tools Without a Dev Setup](/docs/onboarding/cluster-tools-only).
:::

:::tip Docker Desktop Users
If you use Docker Desktop, you can keep using it. However, we recommend quitting Docker Desktop before running `larakube setup` so a lightweight, native Docker Engine can be provisioned inside WSL2. When you relaunch Docker Desktop afterwards, both coexist cleanly.
:::

---

## 🚀 Setup Instructions

Run all commands below directly in your **Windows Terminal** (PowerShell).

### 1. Install LaraKube CLI

Open PowerShell and run:

```powershell
irm https://docs.larakube.app/install.ps1 | iex
```

For the latest **canary build** (tip of `develop`):

```powershell
$env:LARAKUBE_CHANNEL="canary"; irm https://docs.larakube.app/install.ps1 | iex
```

This installs `larakube.exe` into `$HOME\.larakube\bin` and automatically adds it to your user `PATH`.

### 2. Run Setup

```powershell
larakube setup
```

Running `larakube setup` from Windows Terminal:
- Configures `%USERPROFILE%\.wslconfig` with **mirrored networking** (`networkingMode=mirrored`) so all local ports and `.dev.test` domains route seamlessly to Windows localhost without NAT hurdles.
- Synchronizes the inner WSL CLI engine (`larakube-linux-x64`).
- Installs Docker Engine and k3s inside WSL2.
- Prompts for a clean WSL restart if `.wslconfig` networking was updated.

### 3. Trust SSL Certificates

```powershell
larakube trust
```

This uses native `certutil.exe` to register the LaraKube Local Root CA into the Windows Certificate Store. Edge, Chrome, and Brave on Windows will immediately trust your local `.dev.test` HTTPS domains.

### 4. Create and Start Your First App

```powershell
larakube new my-app
cd my-app
larakube up
```

All operational verbs (`up`, `down`, `artisan`, `composer`, `npm`, `heal`) execute seamlessly through the WSL bridge while keeping you in Windows Terminal.

---

## ⚙️ WSL Management Commands

LaraKube includes dedicated commands for managing the underlying WSL engine directly from Windows Terminal:

```powershell
larakube wsl:status    # Check running WSL distros and mirrored networking config
larakube wsl:restart   # Safely restart WSL (checks for active distros before shutdown)
larakube wsl:shutdown  # Terminate WSL background processes
```

---

## 📐 Why Native Windows + WSL2?

LaraKube pairs a native Windows binary with WSL2 to give you the best of both worlds:

- **Native Terminal Ergonomics**: You remain in Windows Terminal or PowerShell, using familiar Windows paths, environment variables, and shell tools.
- **True Linux Kernel**: Kubernetes requires native Linux cgroups, namespaces, and kernel features that only WSL2 provides on Windows.
- **Mirrored Networking**: With `networkingMode=mirrored`, Kubernetes ingress ports (80/443) bind directly to Windows `localhost`, eliminating port-forwarding issues.
- **Maximum File Performance**: For maximum I/O speed, store your project repositories inside the WSL filesystem (`\\wsl$\Ubuntu\home\...`), or work across the Windows drive with automatic path translation.
