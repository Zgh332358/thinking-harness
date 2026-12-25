<div align="center">
  <img src="assets/logo.svg" alt="Thinking Harness Logo" width="72" height="72" />
  <h1>Thinking Harness</h1>
  <p>
    <strong>A Dual-Track Visual Thinking Harness Plugin &amp; Interactive MCP App Canvas</strong><br />
    <em>Reality-Driven Top-Down Innovation Discovery · 9-Block Business Model Mapping · Engineering Architecture Decisions</em>
  </p>
  <p>
    <strong>English</strong> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a>
  </p>
  <p>
    <img alt="Version" src="https://img.shields.io/badge/version-0.3.0-0071e3?style=flat-square" />
    <img alt="MCP App" src="https://img.shields.io/badge/MCP_App-SEP--1865-248a3d?style=flat-square" />
    <img alt="Design" src="https://img.shields.io/badge/UI-Apple_HIG_Craft-1d1d1f?style=flat-square" />
    <img alt="License" src="https://img.shields.io/badge/license-MIT-86868b?style=flat-square" />
  </p>
</div>

---

## Watch the 41-second product film

https://github.com/user-attachments/assets/6cfb44f3-97ed-4d0c-8832-222dcaa28cbd

_1080p MP4 · 41 seconds · Chinese on-screen text · ambient soundtrack · [Download the video](docs/promo/thinking-harness-promo-1080p.mp4)_

<details>
<summary><strong>Chapters</strong></summary>

| Time | Scene |
| :--- | :--- |
| 0:00 | The long-conversation problem |
| 0:05 | Two independent thinking tracks |
| 0:09 | Reality-driven evidence funnel |
| 0:16 | Floating frosted inspector |
| 0:21 | Tension slider and paradigm shift |
| 0:28 | 9-block business model canvas |
| 0:33 | Dark OLED and cash-flow lens |
| 0:37 | Closing |

</details>

---

## Visual Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/funnel-light.png" alt="Reality-Driven Evidence Funnel" />
      <br /><sub><strong>Evidence Funnel (<code>funnel</code>)</strong> · Reality-driven evidence funnel and scope meter</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/pivot-slider-light.png" alt="Contradiction & Paradigm Pivot" />
      <br /><sub><strong>Paradigm Pivot (<code>pivot</code>)</strong> · Draggable bipolar tension slider and paradigm shift</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-light.png" alt="Business Model Canvas Light Mode" />
      <br /><sub><strong>General Business Model Map (<code>bmc</code>)</strong> · Light-mode 9-block canvas with hover causality</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/bmc-dark-cash.png" alt="Business Model Canvas Dark Mode Cash Lens" />
      <br /><sub><strong>Dark OLED + Cash-Flow Lens</strong> · Dark mode focused on money in and money out</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/inspector-sheet.png" alt="Floating Inspector Sheet" width="66%" />
  <br /><sub><strong>Floating Frosted Inspector Sheet</strong> · Reality evidence · causal logic · research partner follow-ups</sub>
</p>

---

## What is Thinking Harness?

**Thinking Harness** is an interactive **Antigravity Plugin + MCP App** that pairs AI conversation on the left with a live, Apple HIG-crafted visual thinking canvas in the right-hand side pane (`aux_pane`) or full-page view (`global`).

Instead of letting complex reasoning drown inside walls of chat text — or letting AI strip away human agency by dumping pre-baked answers — Thinking Harness keeps **the big picture, causal logic, assumptions, and decisions continuously visible and manipulable**.

## Two Cleanly Separated Thinking Tracks (`mode`)

Thinking Harness supports two independent tracks that never bleed into one another:

| Track | `mode` | Primary Domain | Built-in Skill | Visual Engines |
| :--- | :--- | :--- | :--- | :--- |
| **Track A · Innovation Discovery & Business Model** | `"discovery"` | Top-down worldview → real-world evidence convergence → contradiction & paradigm pivot → cross-domain pathway comparison → 9-block Business Model Canvas → validation loop | `innovation-discovery-frameworks` | `funnel`, `pivot`, `tradeoff`, `bmc`, `flowchart` |
| **Track B · Engineering Architecture & Decisions** | `"engineering"` | Standards before structure → Design-It-Twice tradeoffs → layered system topology → runtime loops & safety guards → WBS / risk trees | `engineering-judgment-frameworks` | `criteria`, `tradeoff`, `architecture`, `flowchart`, `tree` |

## Core Design Philosophy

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

## 8 Adaptive Visual Engines

- **`funnel` · Reality-Driven Evidence Funnel**: Top-down worldview hero card, tapered narrowing steps with visual scope meters (`100% → 67% → 34%`), Apple Health-style oversized tabular stat tiles, exposed cognitive gap strips, and a clickable 5-phase research loop dock.
- **`pivot` · Contradiction & Paradigm Pivot**: Walks through *Naive Intuition Hits a Hard Wall* → *Irreconcilable Two-Pole Tension* featuring an **interactive macOS tactile white-knob slider** (drag left or right to physically feel why tweaking inside the old premise cannot solve both sides) → *Keynote-style `FROM → TO` Paradigm Shift* → *Testable System Hypothesis & Cross-Domain Transfer*.
- **`bmc` · General Business Model Map (9-Block Canvas)**: Authentic 5-column Osterwalder spatial layout (auto-reflows via CSS `@container` queries for narrow side panes) highlighting the **two survival blocks (*Money In* & *Money Out*)**, equipped with an Apple-style **sliding-thumb segmented control** (`All 9` / `Money In & Out` / `Supply` / `Demand`), **zero-overlap 12px-gutter SVG causal arrows** on hover, and a bottom unit-economics ledger check.
- **`criteria`**: Grouped standards, hard red lines, and non-goals.
- **`tradeoff`**: Multi-route side-by-side comparison cards with scores, pros/cons, and downstream impacts.
- **`architecture`**: Layered system bands with inter-layer bridges and hover dependency isolation.
- **`flowchart`**: Ranked execution/validation flows with dedicated right-hand SVG feedback loop rails.
- **`tree`**: Collapsible hierarchical WBS / risk breakdown trees.

## Apple HIG Craft & Keyboard-First UX

- **Materials & Surfaces**: Luminous `#F5F5F7` grouped canvas with pure white `20px` continuous-curve cards (Light) and `#000000` OLED canvas with specular `#1C1C1E` cards (Dark); frosted `backdrop-filter: saturate(180%) blur(24px)` vibrancy on the top bar, floating capsule decision dock, and inset Inspector Sheet.
- **Native Micro-Interactions**: Real spring-animated sliding thumb on the BMC segmented control (`cubic-bezier(0.28, 1.15, 0.36, 1)`), 60fps tactile white-knob tension slider, gentle tactile press scale, and full `prefers-reduced-motion` support.
- **Keyboard Shortcuts**:
  - `←` / `→`: Switch stages smoothly
  - `1`–`4` *(in `bmc` view)*: Toggle logic focus lenses (`All` / `Cash Flow` / `Supply` / `Demand`)
  - `Esc`: Dismiss floating inspector sheet or collapse expanded dock

## Quick Start & Installation

### Prerequisites
- **Node.js 18+**
- **Antigravity** for the full, ready-to-use plugin experience. Other harnesses require host-specific setup; see [Compatibility with other harnesses](#compatibility-with-other-harnesses).

### Install as an Antigravity Plugin

```bash
# 1. Clone directly into your Antigravity plugins directory
git clone https://github.com/Zgh332358/thinking-harness.git ~/.gemini/config/plugins/thinking-harness

# 2. Install runtime dependencies (UI dist/app.html is pre-built!)
cd ~/.gemini/config/plugins/thinking-harness
npm install --omit=dev
```

> **Windows PowerShell path**: `%USERPROFILE%\.gemini\config\plugins\thinking-harness`  
> Once installed, open the side pane `+` menu → **思维导航仪** (or mention **Thinking Harness / 思维导航仪** in chat).

### Compatibility with other harnesses

**Antigravity is the primary target.** The stdio MCP server uses the standard MCP protocol and the UI uses standard MCP Apps, but other harnesses are not drop-in compatible: the full interactive canvas also requires **MCP Apps (SEP-1865)** support in the host. Antigravity-specific manifests, entry points, rules, and skills also need host-specific adaptation.

| Harness capability | What you get |
| :--- | :--- |
| Antigravity | Full plugin experience: packaged install, rules/skills, side-pane and full-page canvas |
| Another MCP Apps (SEP-1865) host | Core MCP server + UI can be reused after manual registration/adaptation; not verified across hosts |
| Ordinary MCP tools/resources only | Tool calls may work; no interactive canvas |
| No MCP support | Needs a native adapter |

See the [full compatibility notes](docs/COMPATIBILITY.md) for details and the current known-host snapshot. To let the model inside your harness check its own plugin mechanism and make the smallest adaptation, paste this prompt:

```text
Please install and adapt https://github.com/Zgh332358/thinking-harness for this harness.

This repository is packaged as an Antigravity plugin. Its core is the stdio MCP server in server/index.mjs; its UI is dist/app.html (MCP App resource: ui://thinking-harness/app.html). Read the repository's compatibility notes first, then inspect this harness's version, plugin/MCP setup, and MCP Apps (SEP-1865) support.

- If MCP Apps is supported: register the MCP server using this harness's native configuration format, use a separate writable data directory, and surface the UI (side pane first, otherwise the main panel).
- If only ordinary MCP tools are supported: connect harness_canvas, harness_get_state, and related tools; explain that the interactive canvas is unavailable, and do not claim full compatibility.
- If MCP Apps or UI embedding is unavailable: reuse the existing server/schema/UI and build the smallest native adapter you can. If that is not practical, tell me exactly what is missing.

Do not rewrite the existing server or diagram logic; limit changes to the adapter and leave unrelated configuration alone. When done, verify the MCP connection, tool calls, and UI loading, and report what changed, how to open it, and remaining limitations.
```

### Developing & Rebuilding the UI

```bash
npm install
npm run build:ui   # Bundles ui/src/* + styles.css into self-contained dist/app.html
```

## Repository Structure

```text
thinking-harness/
├── README.md                              # English documentation (this page)
├── README.zh-CN.md                        # Simplified Chinese documentation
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
└── docs/
    ├── COMPATIBILITY.md                   # Compatibility notes and install prompt
    ├── COMPATIBILITY.zh-CN.md             # Chinese compatibility notes
    ├── promo/                             # 41-second product film
    └── screenshots/                       # UI showcase captures
```

## MCP Tools Reference

| Tool | Visibility | Purpose |
| :--- | :--- | :--- |
| `harness_canvas` | Model + App | Initialize (`upsert`), patch a stage (`patch_stage`), record ADR & unlock next stage (`advance_decision`), open (`open`), or delete (`delete`) workspaces across `mode: "discovery"` or `"engineering"`. |
| `harness_get_state` | Model | Read persisted workspace state, user notes, assumptions, and decisions without forcing a redraw. |
| `harness_app_*` | App-only | Eager local persistence for workspace switching, stage selection, personal node notes, and assumption confirmation. |

---

## License

[MIT](LICENSE)
