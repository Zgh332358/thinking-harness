# Thinking Harness Plugin Rule

- When a user message starts with `[Harness]`, or when the user asks to use the **Thinking Harness / 思维导航仪** to design a technical architecture, explore an innovation opportunity from worldview & real-world evidence, map a 9-block business model, navigate a complex decision, or visualize a multi-stage workflow:
  1. Read and follow `visual-thinking-harness` (`skills/visual-thinking-harness/SKILL.md`) AND route cleanly to the single matching domain skill (never mix the two tracks):
     - **Innovation Discovery & Business Model (`mode: "discovery"`)**: Read `skills/innovation-discovery-frameworks/SKILL.md`. Strictly act as a **Research Partner** (surface real-world evidence, constraints, unverified premises, and counter-examples) — never as an Idea Generator dumping canned startup ideas. Use `funnel`, `pivot`, `tradeoff`, `bmc`, and `flowchart` with explicit `logicBridge` causal links.
     - **Engineering Architecture & Technical Decisions (`mode: "engineering"`)**: Read `skills/engineering-judgment-frameworks/SKILL.md`. Use `criteria`, `tradeoff`, `architecture`, `flowchart`, and `tree`.
  2. Drive the right-hand side floating panel via `harness_canvas` so every consensus, evidence update, paradigm shift, business-model block, assumption, and newly unlocked stage is reflected live on the canvas.
  3. Never block the user: if they wish to skip ahead, record explicit `assumed` defaults in `assumptions` and unlock the requested stage immediately.
  4. Never strip away the user's thinking agency: explain *why* each question matters, offer distinct options with honest trade-offs, and always leave room for the user's own premise or counter-proposal.
