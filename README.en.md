<p align="center">
  <img src="ui/public/yunyi-logo.png" alt="yunyi_paperclip logo" width="84" />
</p>

<h1 align="center">yunyi_paperclip</h1>

<p align="center">
  <strong>Relay-first multi-agent orchestration workspace customized from Paperclip</strong>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> &nbsp;|&nbsp; <strong>English</strong>
</p>

<p align="center">
  <a href="#quickstart"><strong>Quickstart</strong></a> &middot;
  <a href="#yunyi-customizations"><strong>Customizations</strong></a> &middot;
  <a href="#features"><strong>Features</strong></a> &middot;
  <a href="#development"><strong>Development</strong></a> &middot;
  <a href="https://github.com/Miefang/yunyi_paperclip"><strong>GitHub</strong></a> &middot;
  <a href="https://docs.paperclip.ing"><strong>Upstream Docs</strong></a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
  <a href="https://github.com/Miefang/yunyi_paperclip"><img src="https://img.shields.io/badge/edition-yunyi__paperclip-1677ff" alt="yunyi_paperclip" /></a>
  <a href="https://github.com/paperclipai/paperclip"><img src="https://img.shields.io/badge/upstream-paperclipai%2Fpaperclip-gray" alt="Upstream Paperclip" /></a>
</p>

<br/>

## yunyi_paperclip

**yunyi_paperclip** is a customized Node.js + React workspace built on top of open-source [Paperclip](https://github.com/paperclipai/paperclip). It turns Paperclip into a personal multi-agent control plane tailored for connecting third-party API relays (pre-configured for `https://api.zyai.online/v1`) while also supporting native Claude Code and OpenAI Codex logins.

Assign goals, run multiple agents concurrently with isolated API keys and models, and track tasks, approvals, skills, and budgets from one dashboard.

<h2 id="yunyi-customizations">What’s Customized in yunyi_paperclip</h2>

- **Relay-First Connection Flow (`https://api.zyai.online/v1`)**: **Yunyi Relay API** sits at the #1 position in both onboarding and AI provider setup, with `https://api.zyai.online/v1` pre-filled (and editable), automatic `/v1` normalization for bare OpenAI-compatible domains, and native Claude / OpenAI options kept right behind it.
- **Concurrent Multi-Key & Multi-Model Execution**: Each agent binds its own connection and model; at runtime every run receives an isolated temporary credential home (`OPENCODE_CONFIG_CONTENT`, `ANTHROPIC_BASE_URL`, etc.), allowing 3–4+ relay API keys and models to work in parallel without interfering with one another.
- **Yunyi Visual Theme & Branding**: Clean light mode default (`#ffffff` surfaces, `#1677ff` brand blue, `#e6f4ff` active accents — matching `api.yunyi.ai`), dark mode toggle preserved, plus the Yunyi logo across favicon, login screen, onboarding, and app sidebars.
- **Full Simplified Chinese Localization (`zh-CN` Default)**: Navigation, dashboards, agents, tasks, onboarding, and detailed settings panels default to idiomatic Simplified Chinese with a live `中文 / EN` switcher in the sidebar footer.
- **Local Mode Sign-Out Notice**: In `local_trusted` loopback mode (which uses automatic `Local Board` access), clicking Sign Out displays a clear reminder explaining why local mode stays signed in and how to enable `authenticated` mode if desired.

|        | Step            | Example                                                            |
| ------ | --------------- | ------------------------------------------------------------------ |
| **01** | Define the goal | _"Build the app, ship docs, and track weekly milestones."_        |
| **02** | Hire the team   | Relay-backed agents (Claude / GPT / DeepSeek / Gemini) + native CLIs. |
| **03** | Approve and run | Set per-agent keys & budgets, then monitor everything from one board. |

<br/>

<div align="center">
<table>
  <tr>
    <td align="center" rowspan="2"><strong>Works<br/>with</strong></td>
    <td align="center" valign="top"><img src="ui/public/yunyi-logo.png" width="32" height="32" alt="Yunyi Relay" /><br/><sub>Yunyi Relay</sub></td>
    <td align="center" valign="top"><img src="doc/assets/logos/openclaw.svg" width="32" height="32" alt="OpenClaw" /><br/><sub>OpenClaw</sub></td>
    <td align="center" valign="top"><img src="doc/assets/logos/claude.svg" width="32" height="32" alt="Claude Code" /><br/><sub>Claude Code</sub></td>
    <td align="center" valign="top"><img src="ui/public/brands/codex-color.svg" width="32" height="32" alt="Codex" /><br/><sub>Codex</sub></td>
    <td align="center" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="ui/public/brands/adapters/cursor-dark.svg" /><img src="ui/public/brands/adapters/cursor.svg" width="32" height="32" alt="Cursor and Cursor Cloud" /></picture><br/><sub>Cursor<br/>+ Cloud</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="ui/public/brands/opencode-logo-dark-square.svg" /><img src="ui/public/brands/opencode-logo-light-square.svg" width="32" height="32" alt="OpenCode" /></picture><br/><sub>OpenCode</sub></td>
    <td align="center" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="ui/public/brands/adapters/pi-dark.svg" /><img src="ui/public/brands/adapters/pi.svg" width="32" height="32" alt="Pi" /></picture><br/><sub>Pi</sub></td>
    <td align="center" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="ui/public/brands/adapters/hermesagent-dark.svg" /><img src="ui/public/brands/adapters/hermesagent.svg" width="32" height="32" alt="Hermes and Hermes Gateway" /></picture><br/><sub>Hermes<br/>+ Gateway</sub></td>
    <td align="center" valign="top"><img src="ui/public/brands/adapters/gemini-color.svg" width="32" height="32" alt="Gemini CLI" /><br/><sub>Gemini CLI</sub></td>
    <td align="center" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="ui/public/brands/adapters/kimi-color.svg" /><img src="ui/public/brands/adapters/kimi-color-light.svg" width="32" height="32" alt="Kimi Code" /></picture><br/><sub>Kimi Code</sub></td>
  </tr>
</table>

<em>If it can receive a heartbeat, it's hired.</em>

</div>

Custom processes, HTTP endpoints, and external adapter packages extend the roster. See the [upstream adapter overview](https://docs.paperclip.ing/reference/adapters/overview/) for setup and capabilities.

<br/>

## When yunyi_paperclip Fits Best

- ✅ You want to run **multi-agent teams powered by relay API keys** (`https://api.zyai.online/v1` or any OpenAI/Anthropic-compatible relay)
- ✅ You **coordinate many different agents** (OpenCode, Claude Code, Codex, OpenClaw, Cursor) toward shared goals
- ✅ You have multiple terminals open and lose track of what each agent is doing
- ✅ You want agents running **autonomously 24/7**, with full audit trails, review gates, and live chat
- ✅ You want to **monitor spend** per agent/connection and enforce budgets
- ✅ You want a clean Chinese & English UI that **feels like a modern task manager**

<br/>

## The Four Pillars

Four things have to work for an organization of AI agents to actually produce: the tasks, the org, the training, and the infrastructure.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="doc/assets/four-pillars-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="doc/assets/four-pillars-light.png">
  <img src="doc/assets/four-pillars-light.png" alt="The four pillars of yunyi_paperclip">
</picture>

| Pillar | Built for | What it covers |
| --- | --- | --- |
| **Agentic Task Manager** — Declare intent. Agents work. You verify the output. | Everyone, daily | Tasks, approvals & review gates · proactive agent coworkers · auditable routines & workflows · verify from diffs, screenshots & tests |
| **Org Chart for Agents** — Roles, permissions & boundaries for humans and agents. | Managers | Mixed human + agent org chart · responsibilities, delegation, specialization · governance: who can do what · scoped secrets & company boundaries · connection permissions & responsible-user identities |
| **Agent Employee Training** — Design, train & evaluate your AI employees. | Enablers | Skill Studio & shared org-wide skills · evals & saved test runs · active learning loops & quality metrics · performance reviews for agents · saved test inputs · skill version history & restore · reusable team templates |
| **Agentic OS** — The infrastructure that makes the work run. | IT & platform | Cross-provider runtime: any model, any agent · sandboxing, integrations & MCP servers · SSO, GRC, RBAC & cost controls · data privacy, internal trace collection, compounding data value · personal & shared app connections · run history & opt-in tracing |

<br/>

<h2 id="features">Features</h2>

<table>
<tr>
<td align="center" width="33%">
<h3>🔌 Bring Your Own Agent</h3>
Any agent, any runtime, one org chart. Bind each agent to its own relay API key or native CLI.
</td>
<td align="center" width="33%">
<h3>🎯 Goal Alignment</h3>
Link tasks and projects to your organization goals so agents understand the context behind their work.
</td>
<td align="center" width="33%">
<h3>💓 Heartbeats</h3>
Agents wake for assigned work, direct chats, follow-up messages, or configured schedules.
</td>
</tr>
<tr>
<td align="center">
<h3>💰 Cost Control</h3>
Company, agent, and project <a href="https://docs.paperclip.ing/guides/day-to-day/costs/">budgets</a>. Track spend, get alerts, and pause work at limits.
</td>
<td align="center">
<h3>🏢 Multi-Organization</h3>
One deployment, many workspaces. Separate tasks, agents, keys, and activity histories for each.
</td>
<td align="center">
<h3>🎫 Task Threads</h3>
Keep conversations, plans, blockers, files, and run history attached to each task.
</td>
</tr>
<tr>
<td align="center">
<h3>🛡️ Governance</h3>
Configure <a href="https://docs.paperclip.ing/guides/day-to-day/approvals/">review and approval stages</a>, approve hires, and pause or stop work anytime.
</td>
<td align="center">
<h3>📊 Org Chart</h3>
Hierarchies, roles, and reporting lines so agents have clear ownership and escalation paths.
</td>
<td align="center">
<h3>📱 Mobile Ready</h3>
Monitor and manage your autonomous agents from anywhere.
</td>
</tr>
<tr>
<td align="center">
<h3>🔗 Apps & Connections</h3>
Manage relay endpoints, AI connections, GitHub, Notion, or MCP servers with granular permissions.
</td>
<td align="center">
<h3>👥 Shared Agents, Personal Keys</h3>
Choose <a href="https://docs.paperclip.ing/connectors/access-model/">who can use a connection and which agents can access it</a>.
</td>
<td align="center">
<h3>🧠 Skills & Skill Studio</h3>
Install or write <a href="https://docs.paperclip.ing/guides/org/skills/">shared skills</a>, test them, inspect results, and restore earlier versions.
</td>
</tr>
<tr>
<td align="center">
<h3>📅 Scheduled Routines</h3>
Run <a href="https://docs.paperclip.ing/guides/projects-workflow/routines/">recurring work</a> on cron schedules or trigger via API/webhook.
</td>
<td align="center">
<h3>📎 Artifacts & Feedback</h3>
Inspect deliverables produced by agents, preview formats, and leave inline comments.
</td>
<td align="center">
<h3>📦 Ready-Made Teams</h3>
Preview, export, and import teams with roles, skills, projects, and routines.
</td>
</tr>
</table>

<br/>

## Problems Solved

| Without yunyi_paperclip | With yunyi_paperclip |
| --- | --- |
| ❌ 20 CLI tabs open with no idea which agent owns what; everything is lost on restart. | ✅ Tasks are ticket-based, conversations are threaded, and sessions persist across restarts. |
| ❌ Manually repeating goals and project background across every agent session. | ✅ Context flows from task up through project and workspace goals automatically. |
| ❌ Relay API keys mixed in shell configs, causing agent config conflicts. | ✅ Each connection stores its own encrypted key and runs in an isolated per-execution environment. |
| ❌ Runaway loops burn API balance before you notice. | ✅ Spend tracking, budget alerts, and automatic pauses keep relay usage under control. |
| ❌ Manually triggering recurring reports, checks, or summaries. | ✅ Routines create assigned tasks on schedule with full run logs. |

<br/>

## What’s Under the Hood

`yunyi_paperclip` is a full control plane, not a thin wrapper:

```
┌──────────────────────────────────────────────────────────────┐
│                   yunyi_paperclip SERVER                     │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │Identity & │  │  Work &   │  │ Heartbeat │  │Governance │  │
│  │  Access   │  │   Tasks   │  │ Execution │  │& Approvals│  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │ Org Chart │  │Workspaces │  │  Plugins  │  │  Budget   │  │
│  │ & Agents  │  │ & Runtime │  │           │  │ & Costs   │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │ Routines  │  │ Secrets & │  │ Activity  │  │ Workspace │  │
│  │& Schedules│  │  Storage  │  │ & Events  │  │Portability│  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
└──────────────────────────────────────────────────────────────┘
         ▲              ▲              ▲              ▲
   ┌─────┴─────┐  ┌─────┴─────┐  ┌─────┴─────┐  ┌─────┴─────┐
   │  Yunyi    │  │  Claude   │  │   Codex   │  │ OpenCode/ │
   │  Relay    │  │   Code    │  │           │  │ CLI / Bot │
   └───────────┘  └───────────┘  └───────────┘  └───────────┘
```

### The Systems

<table>
<tr>
<td width="50%">

**Identity & Access** — Trusted local mode (`local_trusted`) or email/password `authenticated` mode, human roles, agent API keys, short-lived run JWTs, and invite flows.

</td>
<td width="50%">

**Org Chart & Agents** — Agents have roles, titles, reporting lines, permissions, and budgets across Yunyi Relay, OpenCode, Claude Code, Codex, Cursor, OpenClaw, and custom plugins.

</td>
</tr>
<tr>
<td>

**Work & Task System** — Issues carry workspace/project/goal/parent links, atomic checkout with execution locks, blocker dependencies, comments, documents, and attachments.

</td>
<td>

**Heartbeat Execution** — DB-backed wakeup queue with coalescing, budget checks, workspace resolution, secret injection, skill loading, and automatic local adapter fallback.

</td>
</tr>
<tr>
<td>

**Workspaces & Runtime** — Project repositories, optional isolated execution workspaces (git worktrees), runtime services, and sandbox providers.

</td>
<td>

**Governance & Approvals** — Review/approval workflows, decision tracking, budget hard-stops, and agent pause/resume/terminate controls.

</td>
</tr>
<tr>
<td>

**Budget & Cost Control** — Token and cost tracking by workspace, agent, project, goal, provider, and model with threshold alerts.

</td>
<td>

**Routines & Schedules** — Recurring tasks with cron, webhook, and API triggers. Each run creates a tracked issue and wakes the assigned agent.

</td>
</tr>
<tr>
<td>

**[Plugins](https://docs.paperclip.ing/administration/plugins/)** — Instance-wide plugin system with out-of-process workers, job scheduling, tool exposure, and UI contributions.

</td>
<td>

**Secrets & Storage** — Encrypted credential storage, per-person secrets, local or S3-compatible file storage, attachments, and work products.

</td>
</tr>
<tr>
<td>

**Activity & Events** — Mutating actions, heartbeat state changes, cost events, approvals, and comments are recorded as durable audit logs.

</td>
<td>

**[Workspace Portability](https://docs.paperclip.ing/guides/power/export-import/)** — Preview, export, and import organization packages with agents, skills, projects, and routines while scrubbing secrets.

</td>
</tr>
</table>

<br/>

<h2 id="quickstart">Quickstart</h2>

Clone and run **yunyi_paperclip** locally from source:

> **Requirements:** Node.js `24.11+`, pnpm `9.15+`

```bash
git clone https://github.com/Miefang/yunyi_paperclip.git
cd yunyi_paperclip
pnpm install
pnpm dev
```

This starts both the API server and UI at `http://localhost:3100`. An embedded PostgreSQL database is initialized automatically — no external database setup required.

- **Recommended CLI for Relay API (`OpenAI Chat Completions`)**:
  ```bash
  npm install -g opencode-ai
  ```
- **Switch between `local_trusted` and `authenticated` mode**:
  - `local_trusted` (default for local dev): opens directly into your workspace without sign-in.
  - `authenticated`: run with `PAPERCLIP_DEPLOYMENT_MODE=authenticated` (or configure in `~/.paperclip/instances/default/config.json`) to enable email/password sign-in and sign-out.

<br/>

## FAQ

**Q: Can I run 3–4 different models simultaneously with different API keys from the same relay station?**  
**A:** Yes. Create separate AI Connections (each can use `https://api.zyai.online/v1` with its own API Key and model ID) and assign each connection to a different agent. Every run receives an isolated temporary credential directory, so agents run concurrently without key collisions.

**Q: What protocol should I choose for relay connections?**  
**A:** Prefer **`OpenAI Chat Completions`** (runs via `opencode_local`, compatible with almost all models exposed by relays) or **`Anthropic Messages`** (runs via `claude_local` for native Claude Code capabilities).

**Q: Why doesn’t Sign Out take me to the login page by default?**  
**A:** Local development runs in `local_trusted` mode, which automatically authenticates loopback requests as `Local Board`. Clicking Sign Out displays a warning toast explaining this behavior; switch deployment mode to `authenticated` if you want login/logout enforcement.

<br/>

<h2 id="development">Development</h2>

```bash
pnpm dev              # Full dev (API + UI, watch mode)
pnpm dev:once         # Full dev without file watching
pnpm dev:server       # Server only
pnpm dev:mobile       # Serve prebuilt UI on :3101 for mobile preview
pnpm dev:both         # Run `pnpm dev` and `pnpm dev:mobile` together
pnpm build            # Build all packages
pnpm typecheck        # TypeScript type checking
pnpm test             # Unit test run (Vitest)
pnpm db:generate      # Generate DB migration
pnpm db:migrate       # Apply migrations
```

See [doc/DEVELOPING.md](doc/DEVELOPING.md) for the full development guide, and [ROADMAP.md](ROADMAP.md) / [doc/observability.md](doc/observability.md) for upstream roadmap and OpenTelemetry/Sentry configuration.

<br/>

## License & Upstream Credit

MIT &copy; 2026 — Customized from [paperclipai/paperclip](https://github.com/paperclipai/paperclip) ([Paperclip Labs, Inc](https://paperclip.ing)). See [LICENSE](./LICENSE).
