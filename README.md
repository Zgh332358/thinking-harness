<div align="center">
  <img src="assets/logo.svg" alt="Thinking Harness Logo" width="72" height="72" />
  <h1>Thinking Harness · 思维导航仪</h1>
  <p>
    <strong>A Dual-Track Visual Thinking Harness Plugin &amp; Interactive MCP App Canvas</strong><br />
    <em>Reality-Driven Top-Down Innovation Discovery · 9-Block Business Model Mapping · Engineering Architecture Decisions</em>
  </p>
  <p>
    <a href="#english"><strong>English</strong></a> &nbsp;·&nbsp; <a href="#简体中文"><strong>简体中文</strong></a>
  </p>
  <p>
    <img alt="Version" src="https://img.shields.io/badge/version-0.3.0-0071e3?style=flat-square" />
    <img alt="MCP App" src="https://img.shields.io/badge/MCP_App-SEP--1865-248a3d?style=flat-square" />
    <img alt="Design" src="https://img.shields.io/badge/UI-Apple_HIG_Craft-1d1d1f?style=flat-square" />
    <img alt="License" src="https://img.shields.io/badge/license-MIT-86868b?style=flat-square" />
  </p>
</div>

---

## Visual Preview / 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/funnel-light.png" alt="Reality-Driven Evidence Funnel" />
      <br /><sub><strong>Evidence Funnel (<code>funnel</code>)</strong> · 现实证据漏斗与收束标尺</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/pivot-slider-light.png" alt="Contradiction & Paradigm Pivot" />
      <br /><sub><strong>Paradigm Pivot (<code>pivot</code>)</strong> · 可拖动双极矛盾滑块与范式跃迁</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-light.png" alt="Business Model Canvas Light Mode" />
      <br /><sub><strong>General Business Model Map (<code>bmc</code>)</strong> · 浅色九宫格与悬停因果流向</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-dark-cash.png" alt="Business Model Canvas Dark Mode Cash Lens" />
      <br /><sub><strong>Dark OLED + Cash-Flow Lens</strong> · 深色模式与「钱怎么进出」聚焦</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/inspector-sheet.png" alt="Floating Inspector Sheet" width="66%" />
  <br /><sub><strong>Floating Frosted Inspector Sheet</strong> · 悬浮毛玻璃节点检视器（现实证据 · 因果逻辑链 · 研究伙伴联动）</sub>
</p>

---

<a id="english"></a>

## English

### What is Thinking Harness?

**Thinking Harness** is an interactive **Antigravity Plugin + MCP App** that pairs AI conversation on the left with a live, Apple HIG-crafted visual thinking canvas in the right-hand side pane (`aux_pane`) or full-page view (`global`).

Instead of letting complex reasoning drown inside walls of chat text — or letting AI strip away human agency by dumping pre-baked answers — Thinking Harness keeps **the big picture, causal logic, assumptions, and decisions continuously visible and manipulable**.

### Two Cleanly Separated Thinking Tracks (`mode`)

Thinking Harness supports two independent tracks that never bleed into one another:

| Track | `mode` | Primary Domain | Built-in Skill | Visual Engines |
| :--- | :--- | :--- | :--- | :--- |
| **Track A · Innovation Discovery & Business Model** | `"discovery"` | Top-down worldview → real-world evidence convergence → contradiction & paradigm pivot → cross-domain pathway comparison → 9-block Business Model Canvas → validation loop | `innovation-discovery-frameworks` | `funnel`, `pivot`, `tradeoff`, `bmc`, `flowchart` |
| **Track B · Engineering Architecture & Decisions** | `"engineering"` | Standards before structure → Design-It-Twice tradeoffs → layered system topology → runtime loops & safety guards → WBS / risk trees | `engineering-judgment-frameworks` | `criteria`, `tradeoff`, `architecture`, `flowchart`, `tree` |

### Core Design Philosophy

1. **AI as a Research Partner, Never an Idea Generator** *(Discovery Track)*
   - Avoids thinking *for* the user. Never dumps canned *"10 startup ideas"*, never designs premature products, and never sycophantically confirms unverified hunches.
   - Instead, AI expands contact with reality: surfacing real anomalies, empirical papers/metrics (`Reality Inputs`), unverified premises, and disconfirming counter-examples.

   | Anti-Pattern (Idea Generator) | Standard (Research Partner) |
   | :--- | :--- |
   | *"Give me 10 promising startup ideas"* | *"Surface 10 real, surprising social/physical phenomena worth explaining"* |
   | *"Tell me how to solve healthcare equity"* | *"What real-world constraints block healthcare equity? Show empirical audits & numbers"* |
   | *"Prove my idea is right"* | *"What real-world facts or counter-examples could refute my current premise?"* |
   | *"Write a grand vision for me"* | *"Which unverified assumptions does my current vision depend on?"* |

2. **Top-Down Reality-Driven Convergence**
   - Starts from a simple worldview observation even a child could question rather than a bottom-up *"I know tech X, where can I sell it?"* hammer.
   - Every problem narrowing step is propelled by concrete real-world evidence (`Wonder → Think → Identify Gaps → Explore with AI → Update Understanding` ↺), allowing natural cross-industry leaps (e.g., healthcare equity → autonomous UAV logistics; clean baseload energy → oil & gas horizontal drilling).

3. **Explicit Cross-Stage Causality (`logicBridge`)**
   - Every stage after Stage 1 displays a dedicated causal bridge strip explaining *why* the previous stage's facts or contradictions logically force the current stage.
   - Clicking any node opens the floating Inspector Sheet showing upstream dependencies, downstream implications, personal thinking notes, and one-click Research Partner follow-ups.

4. **Non-Blocking Soft Guardrails (Explicit Yellow Assumptions)**
   - Users can skip details or jump ahead to locked stages at any time. AI records sensible defaults in the **Assumptions Ledger** (`status: "assumed"`), where every default can be confirmed (`decided`) or challenged later.

### 8 Adaptive Visual Engines

- **`funnel` · Reality-Driven Evidence Funnel**: Top-down worldview hero card, tapered narrowing steps with visual scope meters (`100% → 67% → 34%`), Apple Health-style oversized tabular stat tiles, exposed cognitive gap strips, and a clickable 5-phase research loop dock.
- **`pivot` · Contradiction & Paradigm Pivot**: Walks through *Naive Intuition Hits a Hard Wall* → *Irreconcilable Two-Pole Tension* featuring an **interactive macOS tactile white-knob slider** (drag left or right to physically feel why tweaking inside the old premise cannot solve both sides) → *Keynote-style `FROM → TO` Paradigm Shift* → *Testable System Hypothesis & Cross-Domain Transfer*.
- **`bmc` · General Business Model Map (9-Block Canvas)**: Authentic 5-column Osterwalder spatial layout (auto-reflows via CSS `@container` queries for narrow side panes) highlighting the **two survival blocks (*Money In* & *Money Out*)**, equipped with an Apple-style **sliding-thumb segmented control** (`All 9` / `Money In & Out` / `Supply` / `Demand`), **zero-overlap 12px-gutter SVG causal arrows** on hover, and a bottom unit-economics ledger check.
- **`criteria`**: Grouped standards, hard red lines, and non-goals.
- **`tradeoff`**: Multi-route side-by-side comparison cards with scores, pros/cons, and downstream impacts.
- **`architecture`**: Layered system bands with inter-layer bridges and hover dependency isolation.
- **`flowchart`**: Ranked execution/validation flows with dedicated right-hand SVG feedback loop rails.
- **`tree`**: Collapsible hierarchical WBS / risk breakdown trees.

### Apple HIG Craft & Keyboard-First UX

- **Materials & Surfaces**: Luminous `#F5F5F7` grouped canvas with pure white `20px` continuous-curve cards (Light) and `#000000` OLED canvas with specular `#1C1C1E` cards (Dark); frosted `backdrop-filter: saturate(180%) blur(24px)` vibrancy on the top bar, floating capsule decision dock, and inset Inspector Sheet.
- **Native Micro-Interactions**: Real spring-animated sliding thumb on the BMC segmented control (`cubic-bezier(0.28, 1.15, 0.36, 1)`), 60fps tactile white-knob tension slider, gentle tactile press scale, and full `prefers-reduced-motion` support.
- **Keyboard Shortcuts**:
  - `←` / `→`: Switch stages smoothly
  - `1`–`4` *(in `bmc` view)*: Toggle logic focus lenses (`All` / `Cash Flow` / `Supply` / `Demand`)
  - `Esc`: Dismiss floating inspector sheet or collapse expanded dock

### Quick Start & Installation

#### Prerequisites
- **Node.js 18+**
- **Antigravity** (or any MCP host supporting the SEP-1865 MCP Apps extension)

#### Install as an Antigravity Plugin

```bash
# 1. Clone directly into your Antigravity plugins directory
git clone https://github.com/Zgh332358/thinking-harness.git ~/.gemini/config/plugins/thinking-harness

# 2. Install runtime dependencies (UI dist/app.html is pre-built!)
cd ~/.gemini/config/plugins/thinking-harness
npm install --omit=dev
```

> **Windows PowerShell path**: `%USERPROFILE%\.gemini\config\plugins\thinking-harness`  
> Once installed, open the side pane `+` menu → **思维导航仪** (or mention **Thinking Harness / 思维导航仪** in chat).

#### Developing & Rebuilding the UI

```bash
npm install
npm run build:ui   # Bundles ui/src/* + styles.css into self-contained dist/app.html
```

### Repository Structure

```text
thinking-harness/
├── plugin.json                            # Plugin manifest, metadata & suggested prompts
├── mcp_config.json                        # Stdio MCP server entrypoint (${PLUGIN_ROOT}, ${PLUGIN_DATA})
├── package.json                           # Scripts & dependencies
├── assets/logo.svg                        # Plugin icon
├── rules/AGENTS.md                        # Automatic dual-track routing & agency rules
├── server/
│   ├── index.mjs                          # MCP server, tools (harness_canvas, harness_get_state, app-only tools)
│   └── schema.mjs                         # Workspace & 8-diagram normalizers + mode inference
├── ui/
│   ├── build.mjs                          # Single-file HTML bundler + syntax verifier (esbuild)
│   ├── template.html                      # Offline CSP-compliant MCP App shell
│   └── src/
│       ├── main.js                        # State machine, MCP Apps SDK bridge, keyboard & spring UX
│       ├── renderers.js                   # 8 visual engines + gutter-routed SVG vector tracers
│       └── styles.css                     # Apple HIG Light/Dark tokens, Liquid Glass & animations
├── dist/app.html                          # Pre-built self-contained MCP App UI bundle
├── skills/
│   ├── visual-thinking-harness/           # Core dual-track visual conductor protocol
│   ├── innovation-discovery-frameworks/   # Top-down reality-driven discovery & 9-block BMC playbook
│   └── engineering-judgment-frameworks/   # Senior engineering architecture & ADR playbook
└── docs/screenshots/                      # UI showcase captures
```

### MCP Tools Reference

| Tool | Visibility | Purpose |
| :--- | :--- | :--- |
| `harness_canvas` | Model + App | Initialize (`upsert`), patch a stage (`patch_stage`), record ADR & unlock next stage (`advance_decision`), open (`open`), or delete (`delete`) workspaces across `mode: "discovery"` or `"engineering"`. |
| `harness_get_state` | Model | Read persisted workspace state, user notes, assumptions, and decisions without forcing a redraw. |
| `harness_app_*` | App-only | Eager local persistence for workspace switching, stage selection, personal node notes, and assumption confirmation. |

---

<a id="简体中文"></a>

## 简体中文

### 这是什么？

**Thinking Harness（思维导航仪）** 是一款面向 **Antigravity** 的可视化思维插件（Plugin + MCP App 侧边交互浮窗）。对话在左侧进行，右侧浮窗实时生长出结构化图表、因果逻辑链、暂定假设与决策账本，避免复杂思考被长对话淹没，同时把**思考主权完整保留给人类**。

### 双独立轨道（互不混淆）

| 轨道 | `mode` | 适用场景 | 配套技能 | 核心视图引擎 |
| :--- | :--- | :--- | :--- | :--- |
| **轨道 A · 现实驱动创新发现与商业闭环** | `"discovery"` | 从世界观与朴素好奇出发 → 多轮现实证据收束 → 挖穿矛盾与范式重构 → 多路径跨界对比 → 通用模式地图九宫格 → 真实验证闭环 | `innovation-discovery-frameworks` | `funnel`、`pivot`、`tradeoff`、`bmc`、`flowchart` |
| **轨道 B · 工程架构与技术决策** | `"engineering"` | 实现标准先行 → 二次设计路线对比 → 分层系统架构 → 执行闭环与安全拦截 → 风险与任务拆解树 | `engineering-judgment-frameworks` | `criteria`、`tradeoff`、`architecture`、`flowchart`、`tree` |

### 核心思维框架与设计理念

1. **AI 是研究伙伴（Research Partner），绝不是点子生成器（Idea Generator）**
   - 在创新发现轨道中，严格禁止 AI 替用户思考（不直接吐“10 个创业点子”、不提前替你设计产品、不迎合附和帮你“证明自己对”）。
   - AI 只做四件事：① 呈现真实而反常的社会/物理现象；② 提供真实研究、数据与现实约束（`Reality Inputs`）；③ 追问当前愿景依赖哪些尚未证实的前提；④ 主动寻找可能推翻当前判断的反例。

2. **自上而下（Top-down）× 现实输入驱动收敛**
   - 拒绝“拿着技术锤子找钉子（Bottom-up）”，而是从一个小孩也能问出的朴素世界观起步，每一轮通过真实研究与一线数据推动认知闭环（`初始好奇 → 当前理解 → 发现缺口 → AI 查证 → 修正判断` ↺），自然推导出跨行业跃迁机会（如关心医疗公平 → 航空无人机配送；关心清洁能源 → 迁移油气钻井技术做增强型地热）。

3. **双篇贯通：从“发现真问题”到“通用模式地图九宫格”**
   - 第一篇用现实证据逼出真问题与范式重构（如从 `Ownership 拥有资源` 转向 `Access 按需获取`）；
   - 第二篇用完整的 **9 块商业模式画布** 避免“想到哪问到哪”的碎片化提问，死盯**「钱怎么进 / 钱怎么出」**两块生存命门，并支持逐块练手填图与单位经济对账。

4. **跨阶段因果链（`logicBridge`）+ 不卡死人的软护栏**
   - 每个阶段顶部清晰标注从上一阶段推导至此的因果承接逻辑；
   - 随时可跳过细节或提前跳转未解锁阶段，AI 默认前提自动归档至「暂定假设」黄标清单，可随时一键确认采纳或推翻重议。

### 8 套自适应可视化引擎

1. **`funnel`（现实证据漏斗）**：Top-down 世界观引导卡 + 几何逐层收束漏斗 + 可视化问题收束度标尺（`100% → 67% → 34%`）+ Apple Health 风格大数字统计卡 + 暴露认知缺口提示 + 可点击的 5 环节认知补全闭环条。
2. **`pivot`（矛盾与范式重构）**：直觉方案撞墙 → 双极不可调和矛盾（内置 **macOS 原生白色圆钮滑块**，亲手左右拖动体验旧范式内调参必然两难）→ Keynote 风格「旧前提 → 新范式」高光转折卡 → 系统级核心假设与跨行业能力迁移桥。
3. **`bmc`（通用模式地图 · 九宫格）**：纯正 5 列 Osterwalder 空间九宫格（基于 CSS `@container` 容器查询，窄侧边栏自动重排不溢出），高亮核心价值与「钱怎么进 / 钱怎么出」，配备 **Apple 滑动滑块分段控制器**（`全景九块 / 钱怎么进出 / 供给侧 / 需求侧`）、**悬停 12px 缝隙零遮挡 SVG 因果箭头**与底部经济闭环对账卡。
4. **`criteria`**：实现标准、硬红线与非目标基线图。
5. **`tradeoff`**：多方案横向对比卡（含多维评分、优缺点与下游影响）。
6. **`architecture`**：分层系统架构图（含跨层流向桥与悬停依赖高亮）。
7. **`flowchart`**：执行与验证闭环流程图（支持右侧独立回退闭环轨道）。
8. **`tree`**：可折叠层级任务 / 风险拆解树。

### Apple HIG 视觉与交互体验

- **分组层级与毛玻璃材质**：浅色 `#F5F5F7` 底板 + 纯白 `20px` 圆角浮卡，深色 `#000000` OLED 底 + `#1C1C1E` 顶部高光浮卡；顶栏、底部悬浮决策胶囊与右侧悬浮检视器均采用 `backdrop-filter: saturate(180%) blur(24px)` 毛玻璃材质。
- **实体物理动效与快捷键**：支持 SwiftUI 风格弹簧滑动分段器、60fps 原生白钮滑块、轻按回弹反馈，完整尊重系统减弱动态效果偏好；支持键盘 `←` / `→` 切阶段、`1`–`4` 切九宫格滤镜、`Esc` 收起抽屉与决策栏。

### 快速安装与使用

#### 环境要求
- **Node.js 18+**
- **Antigravity**（或支持 SEP-1865 MCP Apps 协议的客户端）

#### 安装步骤

```bash
# 1. 克隆到 Antigravity 插件目录
# macOS / Linux:
git clone https://github.com/Zgh332358/thinking-harness.git ~/.gemini/config/plugins/thinking-harness

# Windows PowerShell:
# git clone https://github.com/Zgh332358/thinking-harness.git "$env:USERPROFILE\.gemini\config\plugins\thinking-harness"

# 2. 安装运行时依赖（前端 dist/app.html 已预编译好，无需额外打包）
cd ~/.gemini/config/plugins/thinking-harness
npm install --omit=dev
```

安装完成后，在 Antigravity 右侧边栏点 `+ → 思维导航仪` 即可打开浮窗，或直接在聊天框里说：
- *「打开思维导航仪，从世界观和真实证据出发，带我一步步推导一个创新机会并拼出通用模式地图」*
- *「用思维导航仪的通用模式地图九宫格，带我拆解一个产品的商业闭环」*
- *「打开思维导航仪，帮我从零梳理一个复杂系统的实现标准与技术架构」*

#### 二次开发与重新构建 UI

```bash
npm install
npm run build:ui   # 将 ui/src/* 与样式重新打包为离线单文件 dist/app.html
```

---

## License

[MIT](LICENSE)
