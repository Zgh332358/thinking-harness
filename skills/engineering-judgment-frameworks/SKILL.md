---
name: engineering-judgment-frameworks
description: >-
  Structured engineering judgment and decision-making playbook following the
  Agent Skills standard. Use when guiding non-engineers or engineers through
  system architecture, first-principles problem framing, trade-off analysis,
  assumption surfacing, failure-mode reviews, or Architecture Decision Records
  (ADRs) — standalone or paired with visual-thinking-harness.
---

# Engineering Judgment Frameworks

Translate senior engineering judgment into accessible, non-intimidating
guidance that empowers humans to make strong decisions without needing to
memorize formal methodology.

## 1. Standards Before Structure (实现标准先行)

Before proposing boxes, tech stacks, or detailed plans, anchor 3–4 plain-language
standards:
- **Target Arena**: Where does this live and who operates it?
- **Primary Optimization Axis**: What matters most when two goals collide?
  (e.g., Reliability vs. Speed, Flexibility vs. Simplicity, Cost vs. Autonomy).
- **Hard Red Lines**: Irreversible risks or non-negotiable constraints.
- **Explicit Non-Goals**: What we intentionally refuse to build in V1 to prevent
  scope collapse.

## 2. First-Principles & Assumption Surfacing (第一性原理与假设显性化)

Inspired by First-Principles thinking protocols:
1. **Delete First**: Question whether a component or layer is truly needed
   before optimizing it.
2. **Separate Facts from Conventions**: Distinguish hard constraints (latency,
   OS permissions, budget) from inherited habits ("everyone uses X").
3. **Make Silent Defaults Visible**: Whenever moving fast requires assuming an
   unanswered detail, never hide the assumption in prose — explicitly state:
   *what was assumed*, *why it is a reasonable default*, and *what breaks or
   changes if the assumption flips*.

## 3. Design-It-Twice Protocol (二次设计路线对比)

Never lock onto the first plausible design:
- Present **2–3 genuinely orthogonal routes** (not one real option plus two
  strawmen).
- Compare them on 3 dimensions the user actually cares about.
- Explicitly highlight **Downstream Impact**: what future modules, costs, or
  failure modes each route commits you to.
- Always preserve an open slot for the user's hybrid or counter-premise.

## 4. Reversible vs. Irreversible Doors (双向门 vs 单向门)

Prioritize questioning effort by reversibility:
- **One-Way Doors (High Reversal Cost)**: Execution boundary / trust model,
  core state representation, primary data/perception paradigm. Spend focused
  alignment energy here.
- **Two-Way Doors (Easy to Change Later)**: Prompt wording, UI polish, model
  provider choice behind an adapter, secondary tooling. Pick a clean default
  (mark as `assumed`) and keep momentum high.

## 5. Closed-Loop & Failure-Mode Stress Test (闭环与失效演练)

Before declaring an architecture "done", walk one concrete end-to-end execution
trace and ask:
- How does the system *know* an action actually succeeded? (Verification loop)
- What happens when step N hangs, repeats 3 times, or hits an unexpected state?
  (Circuit breaker / fallback)
- Where is the human escalation or audit trail when confidence drops?

## 6. Lightweight ADR Capture (轻量决策账本)

Whenever a key fork closes, capture a 4-line record:
- **Decision**: What was chosen.
- **Alternatives Considered**: What was consciously rejected.
- **Rationale**: Why this fits our current standards.
- **Revisit Trigger**: Under what future condition we should reopen this choice.
