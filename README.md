<p align="center">
  <img src="ui/public/yunyi-logo.png" alt="yunyi_paperclip logo" width="84" />
</p>

<h1 align="center">yunyi_paperclip</h1>

<p align="center">
  <strong>专为中转站多模型并发接入定制的 AI 智能体团队协作工作台</strong>
</p>

<p align="center">
  <strong>简体中文</strong> &nbsp;|&nbsp; <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="#快速开始"><strong>快速开始</strong></a> &middot;
  <a href="#定制亮点"><strong>定制亮点</strong></a> &middot;
  <a href="#核心功能"><strong>核心功能</strong></a> &middot;
  <a href="#本地开发"><strong>本地开发</strong></a> &middot;
  <a href="#常见问题"><strong>常见问题</strong></a> &middot;
  <a href="https://github.com/Miefang/yunyi_paperclip"><strong>GitHub 仓库</strong></a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
  <a href="https://github.com/Miefang/yunyi_paperclip"><img src="https://img.shields.io/badge/edition-yunyi__paperclip-1677ff" alt="yunyi_paperclip" /></a>
  <a href="https://github.com/paperclipai/paperclip"><img src="https://img.shields.io/badge/upstream-paperclipai%2Fpaperclip-gray" alt="Upstream Paperclip" /></a>
</p>

<br/>

## 项目简介

**yunyi_paperclip** 是基于开源项目 [Paperclip](https://github.com/paperclipai/paperclip) 深度定制与汉化的个人多智能体协作工作台（Node.js + React）。它重点面向**第三方 API 中转站（默认预配置 `https://api.zyai.online/v1`）**的高效接入与多 Key 并发调度，同时也完整保留了 Claude Code 与 OpenAI Codex 的原生连接能力。

你可以在一个界面里统筹多个不同模型、不同职责的 AI 智能体：分配目标与任务、实时对话协作、审核产物、控制预算并自动运行定时流程。

<h2 id="定制亮点">相比原版的核心定制</h2>

- **中转站优先接入（`https://api.zyai.online/v1`）**：
  - 在引导向导与 AI 连接配置中，**中转站 API** 位于**第 1 位**，其后为 Claude 与 OpenAI 原生接入。
  - 默认预填可自由修改的接口地址 `https://api.zyai.online/v1`，对 OpenAI 兼容中转域名自动补全 `/v1`，并自动聚焦 API Key 输入框。
- **多 API Key / 多模型并发隔离**：
  - 支持用同一个中转站的不同 API Key 创建多个连接，分别绑定到不同智能体（例如架构师、开发、审查、文案）。
  - 每次运行时自动生成一次性隔离凭据目录（如 `OPENCODE_CONFIG_CONTENT`、`ANTHROPIC_BASE_URL` 等），3～4 个甚至更多模型同时运行互不串 Key、互不冲突。
- **云驿视觉风格与全站品牌定制**：
  - 默认采用贴近云驿风格的清爽浅色主题（纯白 `#ffffff` 画布 + 云驿蓝 `#1677ff` 主色调 + `#e6f4ff` 高亮状态），同时保留深色模式一键切换。
  - 网页 Favicon、PWA 清单、加载页、登录页及侧边栏顶部统一使用 `yunyi_paperclip` 标识与 Logo。
- **全量简体中文界面（支持实时切换）**：
  - 默认以简体中文展示导航、仪表盘、智能体、任务、对话、引导向导及所有设置子页面，并在侧边栏底部提供 `中文 / EN` 实时切换按钮。
- **本地模式交互与执行修复**：
  - 当本地缺少 Rust Runner 二进制时自动平滑回退到本地 Node/CLI 适配器运行，避免“无法对话无响应”。
  - 在本地免密信任模式（`local_trusted`）下点击“退出登录”会弹出明确的中文提醒，避免误以为退出按钮失效。

| 步骤 | 流程 | 示例 |
| --- | --- | --- |
| **01** | 设定目标 | *“搭建完整应用、输出文档并按周追踪推进。”* |
| **02** | 组建团队 | 用中转站不同 Key 创建多个智能体（Claude / GPT / DeepSeek / Gemini 等），或配合本地 CLI。 |
| **03** | 审批与运行 | 为每个智能体绑定预算和模型，在一个看板中集中推进与验收。 |

<br/>

<div align="center">
<table>
  <tr>
    <td align="center" rowspan="2"><strong>支持<br/>后端</strong></td>
    <td align="center" valign="top"><img src="ui/public/yunyi-logo.png" width="32" height="32" alt="云驿中转站" /><br/><sub>云驿中转站</sub></td>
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

<em>只要能接收心跳唤醒，就能编入团队协同工作。</em>

</div>

除了内置适配器，还支持自定义进程、HTTP 回调和外部适配器插件。完整适配器说明可参考[上游适配器文档](https://docs.paperclip.ing/reference/adapters/overview/)。

<br/>

## 适用场景

- ✅ 需要**用中转站的不同 API Key 同时调度多个模型与智能体**协作干活
- ✅ 同时协同多种工具（OpenCode、Claude Code、Codex、OpenClaw、Cursor），需要统一的目标与任务上下文
- ✅ 开着十几个命令行窗口，经常忘记哪个窗口在做什么、重启后上下文全丢
- ✅ 希望智能体能 24/7 自动执行定时任务，同时保留清晰的操作审计、审批闸门与对话接管能力
- ✅ 需要按**组织、智能体、项目、模型**精确统计花费并设置预算上限
- ✅ 想要一套开箱即用的**中文现代任务协同界面**（可随时切换英文）

<br/>

## 四大核心支柱

一个真正能产出结果的智能体协作团队，离不开四个支柱：**任务流转**、**组织权限**、**技能训练** 与 **运行基础设施**。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="doc/assets/four-pillars-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="doc/assets/four-pillars-light.png">
  <img src="doc/assets/four-pillars-light.png" alt="yunyi_paperclip 四大核心支柱">
</picture>

| 支柱 | 面向角色 | 涵盖能力 |
| --- | --- | --- |
| **智能体任务管理** — 明确意图，智能体自动执行，你负责验收结果 | 日常高频使用 | 任务单、审批流与复核闸门 · 主动协作者 · 可审计定时例程 · 通过 diff、截图与测试验证交付物 |
| **智能体组织架构** — 清晰的角色、汇报线、权限与边界 | 团队管理者 | 人类 + 智能体混合组织架构 · 职责划分与委派 · 细粒度交互权限治理 · 分层密钥与工作区隔离 |
| **智能体技能训练** — 设计、测试并持续打磨 AI 员工能力 | 流程搭建者 | Skill Studio 与组织共享技能库 · 用例回放与评测 · 反馈评价 · 技能版本历史与回滚 · 可复用团队模板 |
| **智能体运行底座** — 支撑稳定执行的基础设施 | 研发与部署 | 跨模型跨运行时调度 · 沙箱隔离与 MCP 服务接入 · RBAC 与成本控制 · 个人/共享连接与完整运行日志追踪 |

<br/>

<h2 id="核心功能">核心功能</h2>

<table>
<tr>
<td align="center" width="33%">
<h3>🔌 灵活接入任意智能体</h3>
任意运行环境都能纳入同一张组织架构，每个智能体独立绑定自己的中转站 Key 或本地 CLI。
</td>
<td align="center" width="33%">
<h3>🎯 目标对齐</h3>
将任务与项目绑定到组织目标，智能体执行时能完整感知“为什么要做这件事”。
</td>
<td align="center" width="33%">
<h3>💓 心跳唤醒机制</h3>
被指派任务、收到对话回复或到达定时计划时自动唤醒工作，支持任务上下游协同。
</td>
</tr>
<tr>
<td align="center">
<h3>💰 预算与费用控制</h3>
支持组织、智能体、项目多级<a href="https://docs.paperclip.ing/guides/day-to-day/costs/">预算</a>，追踪 Token 消耗并在超限前自动告警或暂停。
</td>
<td align="center">
<h3>🏢 多工作区隔离</h3>
一套服务同时管理多个工作区，各自的任务、智能体、密钥与动态完全独立。
</td>
<td align="center">
<h3>🎫 结构化任务线程</h3>
对话、方案、阻塞依赖、文档、附件和每次执行日志全部沉淀在对应任务下。
</td>
</tr>
<tr>
<td align="center">
<h3>🛡️ 审批与治理</h3>
配置<a href="https://docs.paperclip.ing/guides/day-to-day/approvals/">审批与复核阶段</a>、招聘审批、交互权限上限，随时暂停或终止异常运行。
</td>
<td align="center">
<h3>📊 可视化组织架构</h3>
清晰展示上下级关系、岗位职责与汇报路径，防止多人多 Agent 职责混乱。
</td>
<td align="center">
<h3>📱 移动端自适应</h3>
支持在手机或窄屏设备随时查看运行进度、审批决策与收发消息。
</td>
</tr>
<tr>
<td align="center">
<h3>🔗 应用与外部连接</h3>
统一管理中转站连接、GitHub、Notion 或自定义 MCP 网关，并控制工具调用审批策略。
</td>
<td align="center">
<h3>👥 共享与个人凭据隔离</h3>
精细指定<a href="https://docs.paperclip.ing/connectors/access-model/">哪些人或智能体可以使用某条连接</a>，敏感密钥加密存储不泄露。
</td>
<td align="center">
<h3>🧠 技能库与 Skill Studio</h3>
安装或编写<a href="https://docs.paperclip.ing/guides/org/skills/">共享技能（Skills）</a>，支持保存测试用例验证与历史版本恢复。
</td>
</tr>
<tr>
<td align="center">
<h3>📅 定时例程（Routines）</h3>
通过 Cron 定时或 API / Webhook 触发周期性工作，每次自动生成任务并追踪执行历史。
</td>
<td align="center">
<h3>📎 产物预览与批注</h3>
集中查看智能体产出的文件、文档与页面产物，支持在线预览与段落评论反馈。
</td>
<td align="center">
<h3>📦 工作区导入与导出</h3>
一键导出包含智能体、技能与项目的完整模板包（自动脱敏密钥），方便迁移与分享。
</td>
</tr>
</table>

<br/>

## 解决的核心痛点

| 没有 yunyi_paperclip 之前 | 使用 yunyi_paperclip 之后 |
| --- | --- |
| ❌ 开了一堆终端窗口，分不清谁在改什么，重启电脑上下文全丢 | ✅ 所有工作沉淀为任务单与对话线程，会话状态跨重启持久化保留 |
| ❌ 每次新开会话都要重新向模型复制项目背景与目标要求 | ✅ 背景从组织目标 → 项目 → 任务逐层自动传递，智能体始终明确目的 |
| ❌ 多个中转站 API Key 混在全局环境变量里，经常冲突覆盖 | ✅ 每条连接独立加密保存，每次执行注入独立隔离环境，多 Key 并发零冲突 |
| ❌ 智能体死循环疯狂烧中转站额度却毫无察觉 | ✅ 实时费用统计、阈值告警与预算硬停机制，防止额度失控 |
| ❌ 日报、巡检、总结等周期任务每次都要手动敲命令触发 | ✅ 通过定时例程自动创建任务并唤醒指定智能体，结果自动归档 |

<br/>

## 底层架构概览

`yunyi_paperclip` 是一套完整的智能体控制平面（Control Plane），而不仅仅是提示词外壳：

```
┌──────────────────────────────────────────────────────────────┐
│                   yunyi_paperclip 服务端                      │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │ 身份与权限 │  │ 任务与协作 │  │ 心跳调度  │  │ 治理与审批 │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │ 组织架构  │  │ 工作区环境 │  │ 插件系统  │  │ 预算与成本 │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                              │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │ 定时例程  │  │ 密钥与存储 │  │ 动态与审计 │  │ 导入与导出 │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
└──────────────────────────────────────────────────────────────┘
         ▲              ▲              ▲              ▲
   ┌─────┴─────┐  ┌─────┴─────┐  ┌─────┴─────┐  ┌─────┴─────┐
   │  云驿中转  │  │  Claude   │  │   Codex   │  │ OpenCode/ │
   │  API Key  │  │   Code    │  │           │  │ CLI / Bot │
   └───────────┘  └───────────┘  └───────────┘  └───────────┘
```

### 核心子系统说明

<table>
<tr>
<td width="50%">

**身份与访问控制** — 支持本地信任模式（`local_trusted`）与账号密码认证模式（`authenticated`），包含成员角色、智能体密钥与运行期临时 JWT。

</td>
<td width="50%">

**组织架构与智能体** — 管理角色定位、汇报关系、权限边界与预算，支持云驿中转站、OpenCode、Claude Code、Codex、Cursor 等多种后端。

</td>
</tr>
<tr>
<td>

**任务与协作系统** — 任务支持关联项目/目标/父子任务、原子签出锁防并发抢占、阻塞依赖、文档批注与产物追踪。

</td>
<td>

**心跳执行引擎** — 基于数据库唤醒队列的执行调度，自动合并请求、检查预算、注入密钥与技能，并在本地缺省二进制时平滑降级运行。

</td>
</tr>
<tr>
<td>

**工作区与运行时** — 绑定本地项目目录，支持可选 git worktree 隔离执行环境与预览服务，减少多智能体改同一分支的冲突。

</td>
<td>

**治理与交互权限** — 支持招聘审批、执行复核闸门、交互卡片策略上限（所有人 / 仅限人工 / 排除发起方）以及一键暂停或终止。

</td>
</tr>
<tr>
<td>

**预算与成本追踪** — 按工作区、智能体、项目、模型提供商精细记录 Token 与花销，超限自动拦截。

</td>
<td>

**定时例程（Routines）** — 支持 Cron 定时、Webhook 与 API 触发，自动新建对应任务并唤醒责任智能体执行。

</td>
</tr>
<tr>
<td>

**[系统插件](https://docs.paperclip.ing/administration/plugins/)** — 进程外插件运行时，支持独立任务调度、工具扩展与界面扩展插槽。

</td>
<td>

**密钥与存储** — 组织密钥与个人密钥加密管理，支持本地及 S3 兼容文件存储，运行期自动注入凭据且不污染项目配置文件。

</td>
</tr>
<tr>
<td>

**动态与审计日志** — 所有状态变更、心跳运行、审批记录、花费事件与文档操作均保留可追溯日志。

</td>
<td>

**[工作区迁移](https://docs.paperclip.ing/guides/power/export-import/)** — 支持工作区打包预览、导出与导入，并自动剔除敏感密钥明文。

</td>
</tr>
</table>

<br/>

<h2 id="快速开始">快速开始</h2>

> **环境要求：** Node.js `24.11+`、pnpm `9.15+`

1. **克隆仓库并安装依赖**：
   ```bash
   git clone https://github.com/Miefang/yunyi_paperclip.git
   cd yunyi_paperclip
   pnpm install
   ```

2. **（推荐）安装 OpenCode CLI 用于中转站模型调度**：
   ```bash
   npm install -g opencode-ai
   ```
   > 若使用原生 Anthropic 格式走 Claude Code，可额外安装 `@anthropic-ai/claude-code`；使用 OpenAI Responses 格式走 Codex 可安装 `@openai/codex`。

3. **启动服务**：
   ```bash
   pnpm dev
   ```
   启动完成后访问 `http://localhost:3100`，内置 PostgreSQL 数据库会自动初始化，无需手动搭建数据库。

4. **运行模式说明**：
   - **默认本地模式（`local_trusted`）**：本机访问免密直进工作区；点击“退出登录”会弹出中文提示告知当前为免密本地模式。
   - **认证登录模式（`authenticated`）**：如需启用账号注册/登录与退出功能，可设置环境变量 `PAPERCLIP_DEPLOYMENT_MODE=authenticated`（或在 `~/.paperclip/instances/default/config.json` 中修改 `deploymentMode`）。

<br/>

<h2 id="常见问题">常见问题</h2>

**Q：可以用同一个中转站的不同 API Key 同时跑三四个模型吗？**  
**A：** 可以。在连接管理或引导页中创建多个「云驿中转站 API」连接（各自填写不同的 API Key 和目标模型名称），再分别绑定给不同智能体即可。每次执行都会在独立临时目录中注入该连接专属的环境变量与配置，多个模型并行干活互不干扰。

**Q：接中转站时「协议格式」应该怎么选？**  
**A：** 通用场景首选 **`OpenAI Chat Completions`**（走 `opencode_local`，支持中转站上绝大多数 GPT / DeepSeek / Gemini / Claude 模型）；如果中转站提供原生 Anthropic 接口且想用完整 Claude Code 工具链，可选 **`Anthropic Messages`**（走 `claude_local`）。

**Q：为什么本地开发时点了“退出登录”还是停留在工作区里？**  
**A：** 因为本地默认启动的是 `local_trusted`（本地信任模式），对本机回环请求会自动授予 `Local Board` 权限。现在点击退出时会弹出中文提示条说明原因；若需要真正的账密登录和退出切换，改为 `authenticated` 模式启动即可。

<br/>

<h2 id="本地开发">本地开发与常用命令</h2>

```bash
pnpm dev              # 启动全量开发服务（API + UI 热更新）
pnpm dev:once         # 单次启动（不监听文件变动）
pnpm dev:server       # 仅启动服务端
pnpm dev:mobile       # 预览移动端界面（:3101，代理 /api → :3100）
pnpm dev:both         # 同时运行 dev 与 dev:mobile
pnpm build            # 全量构建所有子包
pnpm typecheck        # TypeScript 类型检查
pnpm test             # 运行单元测试（Vitest）
pnpm db:generate      # 生成数据库迁移文件
pnpm db:migrate       # 应用数据库迁移
```

更多开发细节可参考 [doc/DEVELOPING.md](doc/DEVELOPING.md)，路线图与可观测性（OpenTelemetry / Sentry）配置见 [ROADMAP.md](ROADMAP.md) 与 [doc/observability.md](doc/observability.md)。

<br/>

## 开源协议与致谢

本项目基于 [paperclipai/paperclip](https://github.com/paperclipai/paperclip)（[Paperclip Labs, Inc](https://paperclip.ing)）进行二次定制与中文汉化，遵循原仓库的 **MIT** 开源协议（详见 [LICENSE](./LICENSE)）。
