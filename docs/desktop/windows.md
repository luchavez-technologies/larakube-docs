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
3. Download and start it inside Ubuntu (the file is saved in Ubuntu, not in Windows):

   ```bash
   curl -fL -o LaraKube-Desktop.AppImage https://github.com/luchavez-technologies/larakube-desktop/releases/download/canary/LaraKube-Desktop-linux-x64.AppImage
   chmod +x LaraKube-Desktop.AppImage
   ./LaraKube-Desktop.AppImage
   ```

   If it complains about `FUSE`, run `sudo apt install -y libfuse2t64` (or `libfuse2` on older Ubuntu), or start it with `./LaraKube-Desktop.AppImage --appimage-extract-and-run`.

4. Continue with [Setup](/docs/desktop/get-started#2-let-setup-install-what-it-needs).
