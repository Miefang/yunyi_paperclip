<p align="right">
  <strong>简体中文</strong> &nbsp;|&nbsp; <a href="./README.en.md">English</a>
</p>

<div align="center">
  <img src="ui/public/yunyi-logo.png" alt="yunyi_paperclip" width="64" />
  <h1>yunyi_paperclip</h1>
  <p>我自用的 Paperclip 改版：默认接入中转站 API、全中文界面，方便本地同时挂多个不同模型跑任务。</p>
  <p>
    <a href="#为什么改这个版本">为什么改</a> &nbsp;·&nbsp;
    <a href="#我改了哪些地方">改动内容</a> &nbsp;·&nbsp;
    <a href="#本地运行">本地运行</a> &nbsp;·&nbsp;
    <a href="#几个使用细节">使用细节</a> &nbsp;·&nbsp;
    <a href="#常用命令">常用命令</a>
  </p>
</div>

---

<h2 id="为什么改这个版本">为什么改这个版本</h2>

上游项目 [paperclipai/paperclip](https://github.com/paperclipai/paperclip) 是一套本地多 Agent 协作面板，可以用来建公司、分派任务、看运行日志和费用统计。不过原版默认是全英文界面，接入流程偏向官方直连和本地 CLI 订阅，平时用中转站 API Key 还要绕几步。

我把它 fork 出来改成 `yunyi_paperclip`，主要是为了顺手连自己的中转站（默认填好 `https://api.zyai.online/v1`，随时可改），同时保留 Claude / OpenAI 的直连接口，自己日常写代码和挂多模型跑任务用。

<h2 id="我改了哪些地方">我改了哪些地方</h2>

- **中转站优先接入**：初始化和连接页把中转站放在第一位，默认 Base URL 为可编辑的 `https://api.zyai.online/v1`；只填域名时会自动补全 `/v1`。之前加上但实际用不了订阅登录的多余入口已经删掉了，只保留中转站、Claude 和 OpenAI。
- **默认中文界面**：把导航、公司初始化、Agent 配置、设置菜单等页面翻译成了简体中文，默认就是中文，右上角也留了 `中文 / EN` 一键切换。
- **多 Key 并发与本地运行修复**：
  - 支持给不同 Agent 配不同的中转站 API Key 和模型，一起跑 3～4 个模型互不干扰。
  - 修复了项目里存在 `.codex/config.toml` 时和托管 AI 连接配置冲突的问题。
  - 本地如果没有编译好的 Rust 执行器，会自动回退到本机已装的 CLI（比如 `opencode`）继续跑，不用卡在环境编译上。
- **本地模式退出提示**：本机免登录模式（`local_trusted`）本来就不走账号鉴权，之前点退出登录没反应容易误会，现在点击会弹窗提醒当前模式无法退出。

<h2 id="本地运行">本地运行</h2>

本地跑起来只需要 Node.js 和 pnpm：

- Node.js `24.11+`
- pnpm `9.15+`

```bash
git clone https://github.com/Miefang/yunyi_paperclip.git
cd yunyi_paperclip
pnpm install

# 如需用本地 CLI 回退执行（比如 opencode）
npm install -g opencode-ai

# 启动前后端开发服务
pnpm dev
```

启动后打开浏览器访问 [http://localhost:3100](http://localhost:3100) 即可。首次进入按引导填入中转站地址和 API Key 就能开始创建 Agent。

<h2 id="几个使用细节">几个使用细节</h2>

1. **怎么同时跑三四个不同模型？**
   在后台新建多个 Agent，分别选不同的模型名称并绑定各自的连接或环境变量（比如不同的中转站 Key），它们各自维护独立配置，不会互相覆盖。

2. **中转站选哪个兼容协议？**
   - 走 `/v1/chat/completions`（如 GPT 系列或通用聚合中转）选 **OpenAI Chat Completions**。
   - 走 `/v1/messages`（Claude 原生格式）选 **Anthropic Messages**。

3. **什么时候需要开启账号登录？**
   默认 `local_trusted` 适合自己电脑本地用，打开就能进，也不支持退出登录。如果要挂在服务器或公网，再把部署模式改成 `authenticated`：
   ```bash
   PAPERCLIP_DEPLOYMENT_MODE=authenticated pnpm dev
   ```
   或者修改 `~/.paperclip/instances/default/config.json` 里的配置。

<h2 id="常用命令">常用命令</h2>

```bash
pnpm dev        # 同时启动前端与服务端
pnpm build      # 构建前后端
pnpm typecheck  # TypeScript 类型检查
pnpm test       # 运行测试
pnpm db:migrate # 执行数据库迁移
```

更细的本地开发说明和目录结构可以看 [doc/DEVELOPING.md](./doc/DEVELOPING.md)。

---

基于 [paperclipai/paperclip](https://github.com/paperclipai/paperclip) 修改，沿用原仓库 [MIT License](./LICENSE)。
