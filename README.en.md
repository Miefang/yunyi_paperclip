<p align="right">
  <a href="./README.md">简体中文</a> &nbsp;|&nbsp; <strong>English</strong>
</p>

<div align="center">
  <img src="ui/public/yunyi-logo.png" alt="yunyi_paperclip" width="64" />
  <h1>yunyi_paperclip</h1>
  <p>My personal fork of Paperclip: relay-first API setup, Simplified Chinese by default, built for running multiple models locally.</p>
  <p>
    <a href="#why-this-fork">Why This Fork</a> &nbsp;·&nbsp;
    <a href="#what-i-changed">What I Changed</a> &nbsp;·&nbsp;
    <a href="#running-locally">Running Locally</a> &nbsp;·&nbsp;
    <a href="#notes">Notes</a> &nbsp;·&nbsp;
    <a href="#commands">Commands</a>
  </p>
</div>

---

<h2 id="why-this-fork">Why This Fork</h2>

The upstream [paperclipai/paperclip](https://github.com/paperclipai/paperclip) project is a great local control plane for multi-agent workflows—setting up agents, assigning tasks, and inspecting run logs and spend. Out of the box, though, it defaults to English and assumes direct official providers or CLI subscriptions, which makes daily use with API relay keys a bit awkward.

I forked it into `yunyi_paperclip` mainly for my own day-to-day work: prefilling my relay endpoint (`https://api.zyai.online/v1`, editable anytime) while keeping direct Claude and OpenAI options available.

<h2 id="what-i-changed">What I Changed</h2>

- **Relay-first onboarding**: Placed API relay setup first in onboarding and connection settings, prefilled with `https://api.zyai.online/v1` (editable, and bare domains auto-complete `/v1`). Removed extra provider entries whose subscription flows didn't work cleanly, keeping Relay, Claude, and OpenAI.
- **Simplified Chinese by default**: Translated navigation, onboarding, agent setup, and settings pages into Simplified Chinese as the default language, with a `中文 / EN` toggle in the UI.
- **Multi-key isolation & local runtime fixes**:
  - Each agent can run with its own relay API key and model, so I can keep 3–4 models running side by side without config collisions.
  - Fixed the authentication conflict when `.codex/config.toml` coexists with managed AI connection settings.
  - Added automatic fallback to a local CLI (such as `opencode`) when no local Rust runner binary is available.
- **Sign-out notice in local mode**: In `local_trusted` mode there is no user session to log out of; clicking sign out now shows a toast explaining why instead of silently doing nothing.

<h2 id="running-locally">Running Locally</h2>

Requirements:

- Node.js `24.11+`
- pnpm `9.15+`

```bash
git clone https://github.com/Miefang/yunyi_paperclip.git
cd yunyi_paperclip
pnpm install

# Optional: local CLI fallback runner (e.g. opencode)
npm install -g opencode-ai

# Start UI + server in dev mode
pnpm dev
```

Once running, open [http://localhost:3100](http://localhost:3100) and enter your relay base URL and API key in the setup flow.

<h2 id="notes">Notes</h2>

1. **Running 3–4 models concurrently**
   Create separate agents and attach distinct connections or API keys to each one. Their configs and keys stay isolated per agent.

2. **Choosing the right API format**
   - Pick **OpenAI Chat Completions** for `/v1/chat/completions` endpoints.
   - Pick **Anthropic Messages** for native Claude `/v1/messages` endpoints.

3. **Switching to authenticated mode**
   `local_trusted` is meant for single-user local usage (so sign-out is disabled). If you expose the instance on a server, switch to `authenticated` mode:
   ```bash
   PAPERCLIP_DEPLOYMENT_MODE=authenticated pnpm dev
   ```
   Or update `~/.paperclip/instances/default/config.json`.

<h2 id="commands">Commands</h2>

```bash
pnpm dev        # Start UI and server
pnpm build      # Build all packages
pnpm typecheck  # Run TypeScript checks
pnpm test       # Run tests
pnpm db:migrate # Run database migrations
```

See [doc/DEVELOPING.md](./doc/DEVELOPING.md) for more development details.

---

Forked from [paperclipai/paperclip](https://github.com/paperclipai/paperclip). Licensed under the [MIT License](./LICENSE).
