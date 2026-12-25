<div align="center">
  <img src="assets/logo.svg" alt="Thinking Harness Logo" width="72" height="72" />
  <h1>Thinking Harness · 思维导航仪</h1>
  <p>
    <strong>双轨可视化思维插件与交互式 MCP App 画布</strong><br />
    <em>现实驱动的自上而下创新发现 · 9 格商业模式画布 · 工程架构决策</em>
  </p>
  <p>
    <a href="./README.md">English</a> &nbsp;·&nbsp; <strong>简体中文</strong>
  </p>
  <p>
    <img alt="Version" src="https://img.shields.io/badge/version-0.3.0-0071e3?style=flat-square" />
    <img alt="MCP App" src="https://img.shields.io/badge/MCP_App-SEP--1865-248a3d?style=flat-square" />
    <img alt="Design" src="https://img.shields.io/badge/UI-Apple_HIG_Craft-1d1d1f?style=flat-square" />
    <img alt="License" src="https://img.shields.io/badge/license-MIT-86868b?style=flat-square" />
  </p>
</div>

---

## 观看 41 秒宣传片

<p align="center">
  <a href="docs/promo/thinking-harness-promo-1080p.mp4">
    <img src="docs/promo/thinking-harness-promo-poster.jpg" alt="观看 41 秒 Thinking Harness 宣传片" width="100%" />
  </a>
</p>

<p align="center">
  <a href="docs/promo/thinking-harness-promo-1080p.mp4"><strong>▶ 播放宣传片</strong></a><br />
  <sub>1080p MP4 · 41 秒 · 中文画面 · 环境配乐</sub>
</p>

<details>
<summary><strong>章节导航</strong></summary>

| 时间 | 场景 |
| :--- | :--- |
| 0:00 | 痛点开场：好思考，不该淹没在长对话里 |
| 0:05 | 双轨欢迎页 |
| 0:09 | 现实证据漏斗 |
| 0:16 | 悬浮毛玻璃检视器 |
| 0:21 | 矛盾滑块与范式跃迁 |
| 0:28 | 九宫格悬停因果流向 |
| 0:33 | 深色 OLED 现金流视角 |
| 0:37 | 收尾 |

</details>

---

## 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/funnel-light.png" alt="现实驱动的证据漏斗" />
      <br /><sub><strong>现实证据漏斗（<code>funnel</code>）</strong> · 收束标尺与认知缺口</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/pivot-slider-light.png" alt="矛盾与范式重构" />
      <br /><sub><strong>矛盾与范式重构（<code>pivot</code>）</strong> · 可拖动双极矛盾滑块与范式跃迁</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-light.png" alt="商业模式画布浅色模式" />
      <br /><sub><strong>通用模式地图（<code>bmc</code>）</strong> · 浅色九宫格与悬停因果流向</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-dark-cash.png" alt="商业模式画布深色模式现金流视角" />
      <br /><sub><strong>深色 OLED + 现金流视角</strong> · 聚焦「钱怎么进 / 钱怎么出」</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/inspector-sheet.png" alt="悬浮毛玻璃节点检视器" width="66%" />
  <br /><sub><strong>悬浮毛玻璃节点检视器</strong> · 现实证据 · 因果逻辑链 · 研究伙伴联动</sub>
</p>

---

## 这是什么？

**Thinking Harness（思维导航仪）** 是一款面向 **Antigravity** 的可视化思维插件（Plugin + MCP App 侧边交互浮窗）。对话在左侧进行，右侧浮窗实时生长出结构化图表、因果逻辑链、暂定假设与决策账本，避免复杂思考被长对话淹没，同时把**思考主权完整保留给人类**。

## 双独立轨道（互不混淆）

| 轨道 | `mode` | 适用场景 | 配套技能 | 核心视图引擎 |
| :--- | :--- | :--- | :--- | :--- |
| **轨道 A · 现实驱动创新发现与商业闭环** | `"discovery"` | 从世界观与朴素好奇出发 → 多轮现实证据收束 → 挖穿矛盾与范式重构 → 多路径跨界对比 → 通用模式地图九宫格 → 真实验证闭环 | `innovation-discovery-frameworks` | `funnel`、`pivot`、`tradeoff`、`bmc`、`flowchart` |
| **轨道 B · 工程架构与技术决策** | `"engineering"` | 实现标准先行 → 二次设计路线对比 → 分层系统架构 → 执行闭环与安全拦截 → 风险与任务拆解树 | `engineering-judgment-frameworks` | `criteria`、`tradeoff`、`architecture`、`flowchart`、`tree` |

## 核心思维框架与设计理念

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

## 8 套自适应可视化引擎

1. **`funnel`（现实证据漏斗）**：Top-down 世界观引导卡 + 几何逐层收束漏斗 + 可视化问题收束度标尺（`100% → 67% → 34%`）+ Apple Health 风格大数字统计卡 + 暴露认知缺口提示 + 可点击的 5 环节认知补全闭环条。
2. **`pivot`（矛盾与范式重构）**：直觉方案撞墙 → 双极不可调和矛盾（内置 **macOS 原生白色圆钮滑块**，亲手左右拖动体验旧范式内调参必然两难）→ Keynote 风格「旧前提 → 新范式」高光转折卡 → 系统级核心假设与跨行业能力迁移桥。
3. **`bmc`（通用模式地图 · 九宫格）**：纯正 5 列 Osterwalder 空间九宫格（基于 CSS `@container` 容器查询，窄侧边栏自动重排不溢出），高亮核心价值与「钱怎么进 / 钱怎么出」，配备 **Apple 滑动滑块分段控制器**（`全景九块 / 钱怎么进出 / 供给侧 / 需求侧`）、**悬停 12px 缝隙零遮挡 SVG 因果箭头**与底部经济闭环对账卡。
4. **`criteria`**：实现标准、硬红线与非目标基线图。
5. **`tradeoff`**：多方案横向对比卡（含多维评分、优缺点与下游影响）。
6. **`architecture`**：分层系统架构图（含跨层流向桥与悬停依赖高亮）。
7. **`flowchart`**：执行与验证闭环流程图（支持右侧独立回退闭环轨道）。
8. **`tree`**：可折叠层级任务 / 风险拆解树。

## Apple HIG 视觉与交互体验

- **分组层级与毛玻璃材质**：浅色 `#F5F5F7` 底板 + 纯白 `20px` 圆角浮卡，深色 `#000000` OLED 底 + `#1C1C1E` 顶部高光浮卡；顶栏、底部悬浮决策胶囊与右侧悬浮检视器均采用 `backdrop-filter: saturate(180%) blur(24px)` 毛玻璃材质。
- **实体物理动效与快捷键**：支持 SwiftUI 风格弹簧滑动分段器、60fps 原生白钮滑块、轻按回弹反馈，完整尊重系统减弱动态效果偏好；支持键盘 `←` / `→` 切阶段、`1`–`4` 切九宫格滤镜、`Esc` 收起抽屉与决策栏。

## 快速安装与使用

### 环境要求
- **Node.js 18+**
- **Antigravity**（或支持 SEP-1865 MCP Apps 协议的客户端）

### 安装步骤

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

### 二次开发与重新构建 UI

```bash
npm install
npm run build:ui   # 将 ui/src/* 与样式重新打包为离线单文件 dist/app.html
```

## 仓库结构

```text
thinking-harness/
├── README.md                              # 英文文档（默认）
├── README.zh-CN.md                        # 简体中文文档
├── plugin.json                            # 插件清单、元数据与推荐提示词
├── mcp_config.json                        # Stdio MCP 服务入口（${PLUGIN_ROOT}、${PLUGIN_DATA}）
├── package.json                           # 脚本与依赖
├── assets/logo.svg                        # 插件图标
├── rules/AGENTS.md                        # 自动双轨路由与思考主权规则
├── server/
│   ├── index.mjs                          # MCP 服务器、工具（harness_canvas、harness_get_state、仅 App 工具）
│   └── schema.mjs                         # 工作区与 8 类图表规范化器 + 模式推断
├── ui/
│   ├── build.mjs                          # 单文件 HTML 打包与语法校验（esbuild）
│   ├── template.html                      # 离线 CSP 兼容 MCP App 外壳
│   └── src/
│       ├── main.js                        # 状态机、MCP Apps SDK 桥接、键盘与弹簧动效
│       ├── renderers.js                   # 8 套可视化引擎 + 缝隙路由 SVG 矢量连线
│       └── styles.css                     # Apple HIG 浅/深色 token、Liquid Glass 与动画
├── dist/app.html                          # 预构建的自包含 MCP App UI 包
├── skills/
│   ├── visual-thinking-harness/           # 双轨可视化引导核心协议
│   ├── innovation-discovery-frameworks/   # 自上而下现实驱动发现与 9 格 BMC 手册
│   └── engineering-judgment-frameworks/   # 资深工程架构与 ADR 手册
└── docs/
    ├── promo/                             # 41 秒宣传片与封面
    └── screenshots/                       # 界面截图
```

## MCP 工具参考

| 工具 | 可见性 | 用途 |
| :--- | :--- | :--- |
| `harness_canvas` | 模型 + App | 在 `mode: "discovery"` 或 `"engineering"` 下初始化（`upsert`）工作区、局部更新阶段（`patch_stage`）、记录 ADR 并解锁下一阶段（`advance_decision`）、打开（`open`）或删除（`delete`）工作区。 |
| `harness_get_state` | 模型 | 读取持久化的工作区状态、用户笔记、暂定假设与决策，不触发重绘。 |
| `harness_app_*` | 仅 App | 为工作区切换、阶段选择、个人节点笔记与假设确认提供即时本地持久化。 |

---

## License

[MIT](LICENSE)
