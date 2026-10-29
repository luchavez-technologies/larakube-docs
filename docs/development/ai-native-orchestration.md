---
sidebar_position: 10
title: AI-Native Orchestration
description: LaraKube CLI is the first AI-native Kubernetes orchestrator. Learn about the Local Mechanic MCP server and how to register it with your AI tools.
---
# 🤖 AI-Native Orchestration

LaraKube CLI is the first Kubernetes orchestrator designed for the age of AI. It ships its own **Model Context Protocol (MCP)** server so AI agents get direct, local execution power over your project.

## 🔌 Model Context Protocol (MCP)

LaraKube CLI implements an MCP server to give AI agents (like Gemini CLI, Claude Desktop, or Cursor) direct access to your project's architecture and orchestration verbs.

### 🛠 The Local Mechanic (`larakube-cli`)
The CLI MCP handles **Local Execution**. It has direct access to your source code, `.env` files, and orchestration verbs.

- **Status**: 🟢 Ready (6 Expert Tools)
- **Best For**: Scaffolding new projects, adding services, and patching local configuration.
- **Tools**:
  - `inspect-local-code`: Deep-scan your project for architectural DNA.
  - `local-health-check`: Verify Docker, K3d, and host networking status.
  - `orchestrate-verb`: Run core verbs like `up`, `down`, `heal`, and `add`.
  - `patch-blueprint`: Surgically modify `.larakube.json`.
  - `patch-local-env`: Update your local `.env` configuration.
  - `run-proxy`: Execute `artisan`, `composer`, or `npm` inside the cluster.

#### One-Click Registration
You can automatically register the Local Mechanic with your favorite AI tools:
```bash
# Register with Gemini CLI
larakube mcp:register --gemini

# Register with Claude Desktop
larakube mcp:register --claude

# Register with all supported tools
larakube mcp:register --all
```

---

### 💡 Pro Tip
For fleet-wide visibility — monitoring pod health, reading logs, and reviewing project history across your whole cluster — use **LaraKube Desktop**, the companion app, rather than driving it through an AI agent.
