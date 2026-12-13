---
sidebar_position: 1
title: Installation
description: Professional installation guide for LaraKube CLI. Learn how to install the standalone binary and prepare your environment for Laravel on Kubernetes.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installation

:::tip Start with LaraKube Desktop
Most people should use [LaraKube Desktop](/docs/desktop/get-started). It installs and runs the CLI for you, and it is the recommended way to use LaraKube. The CLI pages are for advanced use, scripting and CI.
:::

LaraKube CLI is designed for speed and stability. You can get up and running with a single command, or choose a manual installation if you prefer more control.

## ⚡️ One-Step Installation (Recommended)

The fastest way to install LaraKube CLI is using our automated installer. This downloads the latest **standalone binary** for your architecture, installs it globally, and initializes your configuration.

<Tabs groupId="operating-system">
  <TabItem value="windows" label="Windows (PowerShell)" default>

Open **Windows Terminal** (PowerShell) and run:

```powershell
irm https://docs.larakube.app/install.ps1 | iex
```

> 💡 **Note:** Installs `larakube.exe` into `$HOME\.larakube\bin` and automatically adds it to your user `PATH`. Windows Terminal commands automatically orchestrate the underlying WSL2 Kubernetes engine.

  </TabItem>
  <TabItem value="macos-linux" label="macOS & Linux">

Open your terminal and run:

```bash
curl -fsSL https://docs.larakube.app/install.sh | bash
```

> 🔐 **Note:** The installer will ask for your `sudo` password to move the binary into your global `/usr/local/bin` directory.

  </TabItem>
</Tabs>

### Installing a canary build

Canary is the tip of `develop`, republished on every push. Use it when you need a fix or feature that has not reached a tagged release yet — it is unstable by definition and may be broken.

<Tabs groupId="operating-system">
  <TabItem value="windows" label="Windows (PowerShell)" default>

```powershell
$env:LARAKUBE_CHANNEL="canary"; irm https://docs.larakube.app/install.ps1 | iex
```

  </TabItem>
  <TabItem value="macos-linux" label="macOS & Linux">

```bash
curl -fsSL https://docs.larakube.app/install.sh | bash -s -- --canary
```

On macOS, you can also install canary side-by-side using Homebrew:

```bash
brew install luchavez-technologies/larakube/larakube-canary
```

  </TabItem>
</Tabs>

Once installed, you can move between channels at any time:

```bash
larakube update            # latest stable release
larakube update --canary   # latest canary build
```

---

## 🧭 Next: tell LaraKube CLI what this machine is for

```bash
larakube setup
```

`setup` asks a single question, because the answer changes everything that follows:

- **Cluster Tools and remote clusters** — you want to self-host chat, a wiki,
  single sign-on and the rest on a server you own. This installs `kubectl`, offers
  OpenTofu, and skips every local-development step. **No container runtime is
  needed.** See [Cluster Tools Without a Dev Setup](/docs/onboarding/cluster-tools-only).
- **Local development** — you want to build and run your own apps on this machine.
  This needs Docker, OrbStack or Podman with Kubernetes enabled. See the
  [macOS](/docs/onboarding/operating-systems/macos),
  [Linux](/docs/onboarding/operating-systems/linux) and
  [Windows](/docs/onboarding/operating-systems/windows) pages.

When no container runtime is running, the first is the default. Choose without
being asked with `--profile=remote` or `--profile=local`.

---

## 🔌 AI & MCP Configuration
AI agents connect to **LaraKube Desktop**, not the CLI. Open **Settings → AI & MCP** in Desktop, turn on the local MCP server and copy the snippet for your agent. See [AI-Native Orchestration](../development/ai-native-orchestration).

---

## 🏁 Verification
Confirm your installation by checking the version and cluster status:

```bash
larakube about
```

---

## 🔒 Post-Installation: Trusting SSL
To enjoy seamless HTTPS without browser warnings, you should trust the LaraKube Local CA on your host machine.

```bash
# Works on macOS, Linux, and Windows (PowerShell / Windows Terminal)
larakube trust
```

You are now ready — [install your first Cluster Tool](/docs/onboarding/cluster-tools-only)
or [build your first app](/docs/onboarding/first-app). 🚀🍭🕺🐘
