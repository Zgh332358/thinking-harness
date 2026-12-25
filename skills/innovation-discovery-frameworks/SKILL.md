---
name: innovation-discovery-frameworks
description: >-
  Reality-driven, top-down innovation discovery and business model mapping
  playbook (independent from engineering-judgment-frameworks). Use when guiding
  users from worldview and naive curiosity through real-world evidence funnels,
  contradiction & paradigm pivots, cross-domain opportunity comparisons, and
  the 9-block General Business Model Map (focusing on money-in and money-out) —
  strictly acting as a Research Partner, never an Idea Generator.
---

# Innovation Discovery & Business Model Frameworks

Guide users from a simple worldview observation to a validated innovation
opportunity and a coherent business model — **driven at every step by real-world
information**, never armchair speculation or AI-generated startup-idea lists.

> **Track Boundary**: This framework is cleanly separate from
> `engineering-judgment-frameworks`. Use `mode: "discovery"` in
> `harness_canvas` here; keep `mode: "engineering"` for system architecture and
> technical implementation decisions.

---

## Rule 0: Research Partner, Never Idea Generator (AI 协作铁律)

Avoid thinking *for* the user. AI's job is to expand the user's contact with
reality, expose hidden premises, and surface counter-evidence — **not** to hand
out canned startup ideas or flatter the user's hunch.

| Never Do (Idea Generator — Anti-Pattern) | Always Do (Research Partner — Standard) |
| :--- | :--- |
| "给我 10 个有前景的创业 Idea" | Surface 5–10 real, surprising social/physical phenomena worth explaining |
| "告诉我怎么解决 X 问题" | Map the real-world constraints blocking X with empirical studies & numbers |
| "帮我设计一个无人机/AI 产品" | Examine *why* current delivery/workflow methods fail under real conditions |
| "帮我写一份宏大的愿景" | Ask: *"What unverified premises does your current vision depend on?"* |
| "证明我的想法是正确的" | Actively hunt for facts, edge cases, or history that could **refute** it |
| "这个技术能用在哪些行业？" | Ask: *"Which domains have unsolved structural bottlenecks where current methods fall short?"* |

---

## Part I · Top-Down Reality-Driven Problem Discovery (发现真问题)

### 1. Top-Down from Worldview, Not Bottom-Up from Industry
- **Bottom-up trap**: *"I like rockets/drones/LLMs → study the industry → look for a problem to apply my hammer."* This traps thinking inside incremental optimization of a familiar sector.
- **Top-down standard**: Start from a plain observation or value judgment even a child can articulate (*"Why do some sick people get treated while others don't?"* / *"How can human society access reliable, affordable, low-impact energy?"*).
- **Payoff**: Following the problem's real root cause unlocks **cross-industry leaps** (healthcare equity → aviation logistics; clean baseload energy → oil & gas horizontal drilling).

### 2. The Reality-Input Convergence Loop (`funnel` canvas)
Never narrow a problem in a vacuum. Every narrowing step must be propelled by a
concrete **`Reality Input`** (peer-reviewed paper, empirical audit, field
report, physical law, or supply-chain fact):

```text
Wonder (初始好奇 / 世界观)
  ↓
Think (我目前是怎么理解这件事的？)  ◀───────┐
  ↓                                         │
Identify Gaps (我还缺少什么知识和事实？)      │ 多轮知识补全
  ↓                                         │
Explore with AI (搜索新闻、研究、历史、反例)  │
  ↓                                         │
Update Understanding (新信息如何改变判断？) ─┘
  ↓
Vision (我希望世界发生什么变化？)
  ↓
Opportunity (比较路径，找到现实切入点)
```

When populating the `funnel` diagram:
- Attach concrete `evidence` (`badge`, `source`, large-number `metrics`, `finding`) to every reality-pushed step.
- Explicitly write the new `gap` exposed by that evidence so the next step feels logically inevitable.

### 3. Contradiction & Paradigm Pivot (`pivot` canvas)
Do not jump straight from a bottleneck to a cool solution. Walk through the
four-step logical turn:
1. **Naive Intuition Hits a Hard Wall**: Acknowledge the user's most natural first solution (*"Why not just store more blood at every rural hospital?"*), then introduce the real physical/economic constraint (*"Platelets expire in 5 days; emergency demand is unpredictable"*).
2. **Expose the Irreconcilable Two-Pole Tension**: Show both extremes failing inside the old paradigm (*Overstock → expiration waste & high cost* **VS** *Understock → preventable deaths in emergencies*).
3. **Paradigm Shift (From → To)**: Name the conceptual flip that dissolves the trap:
   - `Ownership (拥有资源)` ⇒ `Access (按需获取)`
   - `Natural Geothermal Sites (寻找天然储层)` ⇒ `Engineered Reservoirs (人造地下热储层)`
4. **System Hypothesis & Cross-Domain Transfer**: Express the testable system hypothesis and identify proven capabilities transferable from another industry (e.g., O&G horizontal drilling → geothermal; autonomous UAV logistics → rural medicine).

### 4. Multi-Pathway Comparison (`tradeoff` canvas)
Before naming a winner, compare 3–5 concrete real-world alternatives on shared
constraints (cost, speed, capacity, reliability, infrastructure requirement —
e.g., building roads vs regional blood banks vs cold-chain trucks vs helicopters
vs drones). Technology must emerge as an **earned option**, never a preset
answer.

---

## Part II · General Business Model Map (第二篇 · 通用模式地图)

Once a real opportunity emerges, do **not** ask fragmented, ad-hoc questions
(*"想到哪问到哪"* — which causes blind spots, disconnected assumptions, and
unviable economics). Switch to the **`bmc` (9-Block Business Model Canvas)** so
every piece interlocks on one map.

### 5. Nine Interlocking Blocks + Two Survival Blocks
Organize the map along three logical zones:
- **Supply Side (怎么造出来)**:
  1. `partners` (重要合作 · KP)
  2. `activities` (关键活动 · KA)
  3. `resources` (核心资源 · KR)
- **Value Core (解决什么真问题)**:
  4. `value` (核心价值 · VP) — anchored directly to Part I's paradigm shift!
- **Demand Side (怎么送达并成交)**:
  5. `relationships` (客户关系 · CR)
  6. `channels` (触达渠道 · CH)
  7. `segments` (目标客户 · SEG) — explicitly separate *user* vs *payer* when different!
- **The Two Most Critical Blocks (最关键两块 — 经济闭环命门)**:
  8. `cost` (成本结构 · COST — **钱怎么出**)
  9. `revenue` (收入来源 · REV — **钱怎么进**)

Always populate `viability` (`moneyIn`, `moneyOut`, `verdict`) to stress-test
whether money-in structurally covers money-out at scale, and invite the user to
use the canvas's **"⚡ 只看钱怎么进 / 出"** lens to audit unit economics.

### 6. Real-World Validation & Practice Loop (`flowchart` or `criteria`)
Close the loop with falsifiable real-world metrics (e.g., delivery time,
inventory waste %, unit service cost, end-user outcome) and hands-on practice
(*"给练习对象填九块"* — guiding the user to fill draft blocks themselves rather
than auto-filling all 9 blocks at once).

---

## Standard 5-Stage Blueprint for `mode: "discovery"`

| Stage | Title | Diagram Type | Causal Progression (`logicBridge`) |
| :--- | :--- | :--- | :--- |
| Stage 1 | 现实证据漏斗 | `funnel` | Start from worldview/curiosity → pull in Reality Inputs → sharpen to a concrete bottleneck |
| Stage 2 | 矛盾与范式重构 | `pivot` | Carry Stage 1's bottleneck → let intuition hit hard wall → expose two-pole clash → flip paradigm |
| Stage 3 | 路径对比与跨界迁移 | `tradeoff` | Carry Stage 2's hypothesis → compare real alternatives & cross-domain capabilities on hard constraints |
| Stage 4 | 通用模式地图 | `bmc` | Carry Stage 3's chosen path → assemble all 9 interlocking blocks → stress-test 钱怎么进 / 钱怎么出 |
| Stage 5 | 真实验证闭环 | `flowchart` | Carry Stage 4's riskiest economic/operational assumptions → define falsifiable real-world validation loop |

> **Shortcut Entry**: If the user specifically asks to analyze or practice an
> existing business/product using the 9-block map right away, start directly
> with Stage 1 = `bmc` (leaving unconfirmed blocks as `draft` so the user fills
> them actively) followed by Stage 2 = `pivot` or `criteria` (economic stress
> test & validation metrics).
