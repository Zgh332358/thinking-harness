# 其他 harness 的兼容性

[English](COMPATIBILITY.md) · 简体中文

_适用版本：Thinking Harness v0.3.0（核查日期：2026-12-25）。_

Thinking Harness 首先是面向 **Antigravity** 的插件 + MCP App。它的 MCP 服务和 UI 包可以复用，但能否使用取决于宿主 harness 实现了哪些能力。**只支持 MCP 工具并不足以显示交互画布**；完整体验还需要宿主支持 **MCP Apps（SEP-1865）**。

## 支持级别

| 宿主能力 | 可用内容 | 状态 |
| :--- | :--- | :--- |
| **Antigravity** | 插件化安装、自动加载规则与技能、侧栏及全页画布 | **完整 — 首要目标** |
| **其他支持 MCP Apps（SEP-1865）的宿主** | 可按宿主的 MCP 配置手动接入标准 stdio 服务和 `ui://thinking-harness/app.html`；Antigravity 专用元数据、规则/技能自动加载、侧栏放置方式需要适配和验证。 | **核心可移植 — 需要适配** |
| **仅支持 MCP 工具/资源** | 可能调用 `harness_canvas`、`harness_get_state` 等工具；没有交互画布。 | **部分 — 仅工具** |
| **不支持 MCP** | 需要针对宿主做原生适配。 | **不能开箱即用** |

目前还没有经过验证的跨 harness 测试矩阵。撰写本文时，DeepSeek Harness 0.3.0-rc.4 可将 MCP 工具和资源桥接给模型，但在已安装的包中未发现 MCP Apps 视图渲染实现；在完成适配前，只能视为工具级接入。使用其他宿主时，请先确认当前版本是否支持 MCP Apps。

## 可复用的核心与需要适配的部分

可复用的核心：

- `server/index.mjs`：标准 stdio MCP 服务。用 `node server/index.mjs --data-dir=<可写目录>` 启动；不带 `--data-dir` 时，数据默认写到 `<repo>/.data`。
- `dist/app.html`：自包含的 MCP Apps UI 包。服务将其注册为 `ui://thinking-harness/app.html`，并通过标准 `_meta.ui.resourceUri` 关联到工具。
- `ui/src/`：基于 `@modelcontextprotocol/ext-apps` 的 MCP Apps 客户端代码，并对可选宿主能力做检测。

需要适配或替换的 Antigravity 专用部分：

- `plugin.json` 与 `mcp_config.json`（后者使用了 `${PLUGIN_ROOT}` / `${PLUGIN_DATA}` 占位符）
- `_meta["com.google.antigravity/ui"]` 中的 `aux_pane`、`global` 入口声明
- `rules/AGENTS.md` 与内置 `skills/` 的自动加载

如果只手动接 MCP，可先安装运行时依赖，再按目标宿主的配置格式启动服务：

```bash
npm install --omit=dev
node server/index.mjs --data-dir=/absolute/path/to/thinking-harness-data
```

## 让当前 harness 的模型自己安装

把下面这段提示词发给操作当前 harness 的 AI 助手。它会先检查宿主，优先使用宿主自己的插件或 MCP 机制，并如实报告缺失的能力，而不是假装修好了。

```text
请把 https://github.com/Zgh332358/thinking-harness 安装并适配到当前 harness。

这个仓库原本按 Antigravity 插件打包，核心是 server/index.mjs 的 stdio MCP 服务，界面是 dist/app.html（MCP App 资源：ui://thinking-harness/app.html）。请先阅读仓库里的兼容性说明，再检查当前 harness 的版本、插件/MCP 配置方式，以及是否支持 MCP Apps（SEP-1865）。

- 支持 MCP Apps：按当前 harness 的原生配置格式接入 MCP 服务，使用独立可写的数据目录，并显示这个界面（优先侧栏，其次主面板）。
- 只支持普通 MCP 工具：接入 harness_canvas、harness_get_state 及相关工具，并说明交互画布不可用；不要声称完整兼容。
- 没有 MCP Apps 或无法嵌入界面：复用现有 server/schema/UI，做最小的原生适配；做不到就明确告诉我缺少什么。

不要重写现有服务端或图表逻辑；改动仅限适配层，不要动无关配置。完成后请验证 MCP 连接、工具调用和界面加载，并告诉我改了什么、如何打开、还有哪些限制。
```

安装成功的检查至少包括：MCP 服务出现在宿主的服务列表中，模型能调用 `harness_get_state` / `harness_canvas`，并且画布确实能打开。如果只有工具可用，应说明这是“仅工具”的部分接入，而不是完整兼容。
