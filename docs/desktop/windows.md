---
sidebar_position: 2
title: Windows
description: Install LaraKube Desktop natively on Windows.
---
# Windows

LaraKube Desktop installs like a normal Windows app — no manual WSL setup, no Ubuntu app to open. You never see a
terminal.

Under the hood, the LaraKube CLI still needs Linux, so the app turns on WSL and imports **LaraKube Linux** (the `larakube-ubuntu` WSL distro, separate from any Ubuntu you may already have) the first time you run Setup. This part of Windows support is newer
than macOS and Linux, so if something looks off, please [tell us](https://github.com/luchavez-technologies/larakube-desktop-releases/issues).

## What you need

- **Windows 10 or 11, 64-bit**, with virtualization enabled (on by default on most machines).

## Steps

1. Download the installer from the [download page](/download) and run it.
2. The build isn't signed yet, so Windows SmartScreen will warn you. Choose **More info**, then **Run anyway**.
3. Open **Setup**. It turns on WSL (one administrator prompt, possibly one restart) and downloads the **LaraKube Linux** image — you don't install or configure anything by hand.
4. Continue with the rest of [Setup](/docs/desktop/get-started#2-let-setup-install-what-it-needs).

## Setup tabs

On Windows, **Setup** splits tools into two tabs:

- **This computer** — tools installed directly on Windows, such as `larakube`, `kubectl`, OpenTofu, and the optional AWS and Google Cloud CLIs. You install and update these from Setup.
- **LaraKube Linux** — the LaraKube CLI inside LaraKube Linux, which you can install and update from here, and the tools that come with the image (k3s, `kubectl`, Git, Podman, the GitHub and Tea CLIs, and the AWS and Google Cloud CLIs). Those are read-only: updating LaraKube Linux updates them.

Tools available in both places show an **Also in…** badge so you can see where each tool lives.

## Waking LaraKube Linux

Windows stops WSL automatically about 15 seconds after the last process inside it exits. When that happens, **Dashboard** and **Projects** show **LaraKube Linux is asleep** instead of waking it in the background.

- Press **Wake up** to start LaraKube Linux and keep it awake for as long as LaraKube Desktop stays open.
- Running **Up**, **Start**, or **Heal** on a local project wakes it and keeps it awake automatically too.

## Shared logins and where commands run

Cloud and cluster logins (`~/.kube`, `~/.aws`, Google Cloud config, `~/.larakube/config.json`, and Windows SSH keys) are shared into LaraKube Linux automatically, so you only sign in once.

Project actions always run inside LaraKube Linux, while server and Cluster Tool actions run directly on Windows. If you only manage servers and Cluster Tools, you do not need LaraKube Linux at all. See the [Windows CLI guide](/docs/onboarding/operating-systems/windows) for the full command split.
