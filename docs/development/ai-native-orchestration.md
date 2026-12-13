---
sidebar_position: 10
title: AI Agents and MCP
description: Connect AI agents such as Claude Code, Claude Desktop or Cursor to LaraKube Desktop's MCP server, which manages projects, servers, cluster tools and live workloads.
---
# 🤖 AI Agents and MCP

LaraKube Desktop runs a **Model Context Protocol (MCP)** server, so AI agents can work with your projects, servers, cluster tools and live workloads. LaraKube CLI no longer has an MCP server of its own, and a LaraKube Cloud MCP server is coming soon.

## 🔌 Connect an AI agent

1. Open **LaraKube Desktop**, then **Settings → AI & MCP**.
2. Turn on the **Local MCP Server (HTTP)**. It listens on `http://127.0.0.1:22222/mcp` by default; you can change the port there.
3. Copy the snippet for your agent. Each request carries the server's access token, which the same screen can reveal or regenerate.

For Claude Code, the snippet looks like this:

```bash
claude mcp add --transport http larakube-desktop http://127.0.0.1:22222/mcp --header "Authorization: Bearer <your token>"
```

Use **Test with cURL** on that screen to check the server answers before you connect an agent.

---

### 💡 Pro Tip
For fleet-wide visibility, such as pod health, logs and project history across your whole cluster, LaraKube Desktop's own screens are often quicker than asking an agent.
