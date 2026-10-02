---
sidebar_position: 2
title: Windows (WSL)
description: Run LaraKube Desktop on Windows through the Windows Subsystem for Linux.
---
# Windows (WSL)

On Windows, LaraKube Desktop runs inside the Windows Subsystem for Linux (WSL), the same way the [LaraKube CLI](/docs/onboarding/operating-systems/windows) does.

:::note New in 0.0.1
Running Desktop through WSL is new in 0.0.1. If something does not work, please [tell us](https://github.com/luchavez-technologies/larakube-desktop/issues).
:::

## What you need

- **Windows 11.** It shows Linux apps in a normal window (WSLg).
- **WSL with Ubuntu.**

## Steps

1. Open PowerShell as administrator, run `wsl --install`, and restart.
2. Open the **Ubuntu** app.
3. Download the Linux file from the [download page](/download) into Ubuntu, then make it executable and start it:

   ```bash
   chmod +x LaraKube*.AppImage
   ./LaraKube*.AppImage
   ```

4. Continue with [Setup](/docs/desktop/get-started#2-let-setup-install-what-it-needs).
