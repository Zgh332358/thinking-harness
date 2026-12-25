// Thinking Harness — Authentic Apple HIG Visual & Interactive 8-Engine Renderers
// Crafted after macOS / iOS HIG, Apple Health, Freeform, Keynote & Liquid Glass

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// SF Symbols-inspired crisp rounded stroke SVG glyphs
export const ICONS = {
  check: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>`,
  chevronRight: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>`,
  chevronDown: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6 8 10.5 12.5 6"/></svg>`,
  arrowDown: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10M4.5 9.5 8 13l3.5-3.5"/></svg>`,
  arrowRight: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5"/></svg>`,
  cornerDown: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v5.5A1.5 1.5 0 0 0 5.5 10H12M9.5 7.5 12 10l-2.5 2.5"/></svg>`,
  compass: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><polygon points="10.4 5.6 9.1 9.1 5.6 10.4 6.9 6.9 10.4 5.6"/></svg>`,
  spark: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8 6.6 6.6 8 2.2Z"/></svg>`,
  alert: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.4M8 10.9h.01"/></svg>`,
  search: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.7 10.7 2.8 2.8"/></svg>`,
  book: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3.5A1.5 1.5 0 0 1 4.5 2H13v11.5H4.5A1.5 1.5 0 0 0 3 15V3.5Z"/><path d="M3 13.5A1.5 1.5 0 0 1 4.5 12H13"/></svg>`,
  repeat: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 5.5A5 5 0 0 0 3.7 4.7M3.5 2.5v2.5H6"/><path d="M3.5 10.5a5 5 0 0 0 8.8.8M12.5 13.5V11H10"/></svg>`,
  scale: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v11M4.5 13.5h7M3 5.5h10"/><path d="M3 5.5 1.5 9.5h3L3 5.5ZM13 5.5l-1.5 4h3L13 5.5Z"/></svg>`,
  shuffle: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h2.2l4.6 7h4.2M11.5 9.5l2 2-2 2"/><path d="M2.5 11.5h2.2l1.4-2.1M9.2 6.6l.1-.1 1.4-2h2.8M11.5 2.5l2 2-2 2"/></svg>`,
  bolt: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.8 3.5 9h4.2L7 14.2 12.5 7H8.3L9 1.8Z"/></svg>`,
  dollar: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v12M10.8 4.8C10.8 3.7 9.6 3 8 3s-2.6.7-2.6 1.8c0 1.2 1.2 1.6 2.6 2 1.4.4 2.8.8 2.8 2.2 0 1.3-1.2 2-2.8 2s-2.8-.7-2.8-2"/></svg>`,
  trendUp: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 11.5 6.5 7.5l2.5 2.5 4.5-5M10 5h3.5v3.5"/></svg>`,
  trendDown: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5 6.5 8.5 9 6l4.5 5M10 11h3.5V7.5"/></svg>`,
  x: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`,
  grid: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.2"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.2"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.2"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.2"/></svg>`,
  plus: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg>`,
  flask: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5h4M6.8 2.5v3.6L3.3 12a1.3 1.3 0 0 0 1.1 2h7.2a1.3 1.3 0 0 0 1.1-2L9.2 6.1V2.5"/></svg>`,
  users: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.2" cy="5.5" r="2.3"/><path d="M2.2 13a4 4 0 0 1 8 0"/><circle cx="11.2" cy="6.2" r="1.7"/><path d="M11.2 10.2c1.5 0 2.8 1.1 2.8 2.8"/></svg>`,
  heart: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13.4s-5.2-3.2-5.2-6.8A3 3 0 0 1 8 4.6a3 3 0 0 1 5.2 2c0 3.6-5.2 6.8-5.2 6.8Z"/></svg>`,
  send: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 2.5 7 9M13.5 2.5 9.6 13.5 7 9 2.5 6.4 13.5 2.5Z"/></svg>`,
  box: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2 13.2 5v6L8 13.8 2.8 11V5L8 2.2Z"/><path d="M2.8 5 8 7.8 13.2 5M8 7.8v6"/></svg>`,
  link: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 9.4a3 3 0 0 0 4.2 0l1.8-1.8a3 3 0 0 0-4.2-4.2L7.3 4.5"/><path d="M9.4 6.6a3 3 0 0 0-4.2 0L3.4 8.4a3 3 0 0 0 4.2 4.2l1.1-1.1"/></svg>`,
  cpu: `<svg class="th-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="8" height="8" rx="1.6"/><path d="M6.5 2v2M9.5 2v2M6.5 12v2M9.5 12v2M2 6.5h2M2 9.5h2M12 6.5h2M12 9.5h2"/></svg>`,
};

export const DIAGRAM_TYPE_LABELS = {
  criteria: '标准基线',
  tradeoff: '路线取舍',
  architecture: '分层架构',
  flowchart: '执行闭环',
  tree: '拆解结构',
  funnel: '现实证据漏斗',
  pivot: '矛盾与范式重构',
  bmc: '通用模式地图',
};

export const STATUS_LABELS = {
  decided: '已拍板',
  assumed: 'AI 暂定',
  open: '当前焦点',
  draft: '待细化',
  risk: '风险点',
};

const KIND_GLYPHS = {
  start: '▶',
  process: '●',
  decision: '◆',
  guard: '⛨',
  end: '✓',
};

const KIND_LABELS = {
  start: '入口',
  process: '步骤',
  decision: '判断',
  guard: '安全拦截',
  end: '终点',
};

const LOOP_PHASES = [
  { id: 'wonder', zh: '初始好奇', prompt: '回到最初的好奇与世界观观察：这个现象背后最值得解释的反常是什么？' },
  { id: 'think', zh: '当前理解', prompt: '请帮我梳理我目前的隐含假设，检验我现在的理解链路是否自洽。' },
  { id: 'gaps', zh: '发现缺口', prompt: '对照当前漏斗，我还缺少哪些关键的现实事实、数据或一线场景知识？' },
  { id: 'explore', zh: 'AI 查证', prompt: '请作为研究伙伴，针对当前缺口补充真实研究、历史案例、统计数据与反例。' },
  { id: 'update', zh: '修正判断', prompt: '基于最新收集到的现实信息，我的问题定义应该如何进一步收束或修正？' },
];

// Apple Health-inspired semantic icon & tint pairing for every BMC block
const BMC_LAYOUT_ORDER = [
  { key: 'partners', area: 'kp', zone: 'supply', icon: ICONS.link, tint: 'slate' },
  { key: 'activities', area: 'ka', zone: 'supply', icon: ICONS.cpu, tint: 'indigo' },
  { key: 'resources', area: 'kr', zone: 'supply', icon: ICONS.box, tint: 'indigo' },
  { key: 'value', area: 'vp', zone: 'value', icon: ICONS.spark, tint: 'blue' },
  { key: 'relationships', area: 'cr', zone: 'demand', icon: ICONS.heart, tint: 'teal' },
  { key: 'channels', area: 'ch', zone: 'demand', icon: ICONS.send, tint: 'teal' },
  { key: 'segments', area: 'seg', zone: 'demand', icon: ICONS.users, tint: 'purple' },
  { key: 'cost', area: 'cost', zone: 'money_out', icon: ICONS.trendDown, tint: 'orange' },
  { key: 'revenue', area: 'rev', zone: 'money_in', icon: ICONS.trendUp, tint: 'green' },
];

export const BMC_LENS_HIGHLIGHT = {
  all: null,
  cash: new Set(['cost', 'revenue', 'value', 'segments']),
  supply: new Set(['partners', 'activities', 'resources', 'value', 'cost']),
  demand: new Set(['value', 'relationships', 'channels', 'segments', 'revenue']),
};

export const BMC_CAUSAL_EDGES = [
  { from: 'partners', to: 'activities', label: '协同执行' },
  { from: 'partners', to: 'resources', label: '外部能力' },
  { from: 'partners', to: 'cost', label: '采购与合作支出' },
  { from: 'activities', to: 'value', label: '创造价值' },
  { from: 'resources', to: 'value', label: '支撑价值' },
  { from: 'activities', to: 'cost', label: '运营成本' },
  { from: 'resources', to: 'cost', label: '资产折旧' },
  { from: 'value', to: 'channels', label: '价值送达' },
  { from: 'value', to: 'relationships', label: '信任维系' },
  { from: 'value', to: 'segments', label: '解决真问题' },
  { from: 'channels', to: 'segments', label: '触达交付' },
  { from: 'relationships', to: 'segments', label: '长期留存' },
  { from: 'segments', to: 'revenue', label: '客户付费' },
  { from: 'value', to: 'revenue', label: '价值定价' },
  { from: 'channels', to: 'cost', label: '渠道成本' },
];

const BMC_KEY_TITLES = {
  partners: '重要合作',
  activities: '关键活动',
  resources: '核心资源',
  value: '核心价值',
  relationships: '客户关系',
  channels: '触达渠道',
  segments: '目标客户',
  cost: '成本结构',
  revenue: '收入来源',
};

function renderMinimalStatusPill(status, hasNote) {
  const parts = [];
  if (status === 'open') {
    parts.push('<span class="th-pill focus">焦点</span>');
  } else if (status === 'assumed') {
    parts.push('<span class="th-pill assumed">暂定</span>');
  } else if (status === 'risk') {
    parts.push('<span class="th-pill risk">风险</span>');
  }
  if (hasNote) {
    parts.push('<span class="th-pill note">笔记</span>');
  }
  return parts.join('');
}

// ---------------- 1. Criteria Map ----------------
function renderCriteria(diagram, ctx) {
  const groups = Array.isArray(diagram.groups) ? diagram.groups : [];
  if (groups.length === 0) {
    return `<div class="th-inset-well">当前阶段尚无标准条目，可以在左侧对话补充或点击下方推进。</div>`;
  }

  return `
    <div class="th-criteria-list">
      ${groups
        .map((g) => {
          const items = (g.items || [])
            .map((it) => {
              const hasNote = Boolean(ctx.notes?.[it.id]);
              return `
                <div class="th-card status-${esc(it.status)} ${ctx.selectedNodeId === it.id ? 'is-selected' : ''}"
                     data-node-id="${esc(it.id)}" role="button" tabindex="0">
                  <div class="th-card-head">
                    <div class="th-card-title-row">
                      <span class="th-dot ${esc(it.status)}" title="${esc(STATUS_LABELS[it.status] || '')}"></span>
                      <span class="th-card-title">${esc(it.label)}</span>
                    </div>
                    <div class="th-pill-row">
                      ${renderMinimalStatusPill(it.status, hasNote)}
                    </div>
                  </div>
                  ${it.detail ? `<div class="th-card-desc">${esc(it.detail)}</div>` : ''}
                </div>
              `;
            })
            .join('');

          return `
            <section class="th-group-card">
              <div class="th-group-head">
                <span class="th-group-title">${esc(g.title)}</span>
                ${g.badge ? `<span class="th-muted">${esc(g.badge)}</span>` : ''}
              </div>
              <div class="th-criteria-items">${items}</div>
            </section>
          `;
        })
        .join('')}
    </div>
  `;
}

// ---------------- 2. Tradeoff Comparison ----------------
function renderTradeoff(diagram) {
  const options = Array.isArray(diagram.options) ? diagram.options : [];
  const whyHtml = diagram.whyItMatters
    ? `<div class="th-callout blue"><span class="th-icon-badge blue">${ICONS.compass}</span><div><strong>为什么这一步关键</strong><div class="th-callout-body">${esc(
        diagram.whyItMatters
      )}</div></div></div>`
    : '';

  if (options.length === 0) {
    return `<div class="th-tradeoff-wrap">${whyHtml}<div class="th-inset-well">等待 AI 给出对比路线。</div></div>`;
  }

  const cardsHtml = options
    .map((opt) => {
      const metrics = Object.entries(opt.scores || {})
        .map(
          ([k, v]) =>
            `<span class="th-metric-chip"><span>${esc(k)}</span><strong>${esc(v)}</strong></span>`
        )
        .join('');

      const bullets = [
        ...(opt.pros || []).map((p) => `<li><span class="th-b-plus">+</span><span>${esc(p)}</span></li>`),
        ...(opt.cons || []).map((c) => `<li><span class="th-b-minus">−</span><span>${esc(c)}</span></li>`),
      ].join('');

      const badge = opt.selected
        ? `<span class="th-pill ok">${ICONS.check} 已选定</span>`
        : opt.recommended
        ? '<span class="th-pill focus">推荐</span>'
        : '';

      return `
        <article class="th-route-card ${opt.selected ? 'is-selected' : ''} ${
        opt.recommended && !opt.selected ? 'is-recommended' : ''
      }">
          <div class="th-card-head">
            <span class="th-route-title">${esc(opt.title)}</span>
            ${badge}
          </div>
          ${opt.tagline ? `<div class="th-route-sub">${esc(opt.tagline)}</div>` : ''}
          ${metrics ? `<div class="th-route-metrics">${metrics}</div>` : ''}
          ${bullets ? `<ul class="th-bullets">${bullets}</ul>` : ''}
          ${
            opt.downstreamImpact
              ? `<div class="th-route-impact"><strong>下游影响：</strong>${esc(opt.downstreamImpact)}</div>`
              : ''
          }
          <div class="th-route-actions">
            <button class="th-btn ${opt.selected ? '' : 'primary'} pill sm"
                    data-pick-tradeoff="${esc(opt.id)}"
                    data-pick-label="${esc(opt.title)}">
              ${opt.selected ? '重议此路线' : '选定并推进'}
              ${!opt.selected ? ICONS.arrowRight : ''}
            </button>
            <button class="th-btn ghost sm" data-challenge-tradeoff="${esc(opt.title)}">追问风险</button>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <div class="th-tradeoff-wrap">
      ${whyHtml}
      <div class="th-tradeoff-cols">${cardsHtml}</div>
      <div class="th-input-row">
        <input class="th-input" data-custom-tradeoff-input
               placeholder="不局限于以上方案？输入你自己的想法或想改的前提..." />
        <button class="th-btn pill sm" data-custom-tradeoff-send>发给 AI 推演</button>
      </div>
    </div>
  `;
}

// ---------------- 3. Layered Architecture ----------------
function renderArchitecture(diagram, ctx) {
  const layers = Array.isArray(diagram.layers) ? diagram.layers : [];
  const connections = Array.isArray(diagram.connections) ? diagram.connections : [];
  if (layers.length === 0) {
    return `<div class="th-inset-well">架构模块将在对齐目标后逐步生长出来。</div>`;
  }

  const nodeLayerIdx = new Map();
  layers.forEach((layer, li) => {
    (layer.nodes || []).forEach((n) => nodeLayerIdx.set(n.id, li));
  });

  const activeFocus = ctx.hoveredNodeId || ctx.selectedNodeId;
  const linkedSet = new Set();
  if (activeFocus) {
    linkedSet.add(activeFocus);
    for (const c of connections) {
      if (c.from === activeFocus) linkedSet.add(c.to);
      if (c.to === activeFocus) linkedSet.add(c.from);
    }
  }

  const parts = [];
  layers.forEach((layer, li) => {
    const nodesHtml = (layer.nodes || [])
      .map((n) => {
        const hasNote = Boolean(ctx.notes?.[n.id]);
        const isSelected = ctx.selectedNodeId === n.id;
        const isLinked = Boolean(activeFocus && linkedSet.has(n.id) && n.id !== activeFocus);
        const isDimmed = Boolean(activeFocus && !linkedSet.has(n.id));
        return `
          <div class="th-card status-${esc(n.status)} ${isSelected ? 'is-selected' : ''} ${
          isLinked ? 'is-linked' : ''
        } ${isDimmed ? 'is-dimmed' : ''}"
               data-node-id="${esc(n.id)}" data-arch-node="${esc(n.id)}" role="button" tabindex="0">
            <div class="th-card-head">
              <div class="th-card-title-row">
                <span class="th-dot ${esc(n.status)}" title="${esc(STATUS_LABELS[n.status] || '')}"></span>
                <span class="th-card-title">${esc(n.title)}</span>
              </div>
              <div class="th-pill-row">
                ${renderMinimalStatusPill(n.status, hasNote)}
              </div>
            </div>
            ${n.role ? `<div class="th-card-desc">${esc(n.role)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    parts.push(`
      <section class="th-group-card">
        <div class="th-group-head">
          <span class="th-arch-band-label">
            <span class="th-band-swatch ${esc(layer.tone || 'neutral')}"></span>
            <span>${esc(layer.name)}</span>
          </span>
          ${layer.subtitle ? `<span class="th-muted">${esc(layer.subtitle)}</span>` : ''}
        </div>
        <div class="th-arch-grid">${nodesHtml}</div>
      </section>
    `);

    if (li < layers.length - 1) {
      const bridgeLabels = [];
      for (const c of connections) {
        const fromL = nodeLayerIdx.get(c.from);
        const toL = nodeLayerIdx.get(c.to);
        if (fromL !== undefined && toL !== undefined && fromL <= li && toL >= li + 1 && c.label) {
          if (!bridgeLabels.includes(c.label)) bridgeLabels.push(c.label);
        }
      }
      const summary = bridgeLabels.slice(0, 2).join(' · ');
      parts.push(`
        <div class="th-flow-connector">
          <span class="th-flow-stem"></span>
          <span class="th-flow-pill">${ICONS.arrowDown}${summary ? `<span>${esc(summary)}</span>` : ''}</span>
          <span class="th-flow-stem"></span>
        </div>
      `);
    }
  });

  return `<div class="th-arch">${parts.join('')}</div>`;
}

// ---------------- 4. Flowchart ----------------
function computeFlowRanks(nodes, edges) {
  const rank = new Map();
  const idSet = new Set(nodes.map((n) => n.id));
  const out = new Map();
  const indeg = new Map();
  const orderIdx = new Map(nodes.map((n, i) => [n.id, i]));

  for (const n of nodes) {
    out.set(n.id, []);
    indeg.set(n.id, 0);
  }

  for (const e of edges) {
    if (!idSet.has(e.from) || !idSet.has(e.to) || e.from === e.to) continue;
    if (e.style === 'loop') continue;
    if (orderIdx.get(e.to) < orderIdx.get(e.from)) continue;
    out.get(e.from).push(e.to);
    indeg.set(e.to, (indeg.get(e.to) || 0) + 1);
  }

  const queue = [];
  for (const n of nodes) {
    if ((indeg.get(n.id) || 0) === 0) {
      rank.set(n.id, 0);
      queue.push(n.id);
    }
  }
  if (queue.length === 0 && nodes.length > 0) {
    rank.set(nodes[0].id, 0);
    queue.push(nodes[0].id);
  }

  let guard = 0;
  while (queue.length > 0 && guard < nodes.length * nodes.length + 20) {
    guard++;
    const cur = queue.shift();
    const curR = rank.get(cur) || 0;
    for (const nxt of out.get(cur) || []) {
      const nextR = Math.max(rank.get(nxt) ?? 0, curR + 1);
      rank.set(nxt, nextR);
      indeg.set(nxt, Math.max(0, (indeg.get(nxt) || 1) - 1));
      if (indeg.get(nxt) === 0) queue.push(nxt);
    }
  }

  let maxR = 0;
  for (const r of rank.values()) maxR = Math.max(maxR, r);
  for (const n of nodes) {
    if (!rank.has(n.id)) {
      maxR += 1;
      rank.set(n.id, maxR);
    }
  }

  const rows = [];
  for (const n of nodes) {
    const r = rank.get(n.id) || 0;
    if (!rows[r]) rows[r] = [];
    rows[r].push(n);
  }
  return rows.filter(Boolean);
}

function renderFlowchart(diagram, ctx) {
  const nodes = Array.isArray(diagram.nodes) ? diagram.nodes : [];
  const edges = Array.isArray(diagram.edges) ? diagram.edges : [];
  if (nodes.length === 0) {
    return `<div class="th-inset-well">流程节点尚未生成。</div>`;
  }

  const rows = computeFlowRanks(nodes, edges);
  const rowsHtml = rows
    .map(
      (row) => `
      <div class="th-flow-row">
        ${row
          .map((n) => {
            const hasNote = Boolean(ctx.notes?.[n.id]);
            return `
              <div class="th-flow-card kind-${esc(n.kind)} status-${esc(n.status)} ${
              ctx.selectedNodeId === n.id ? 'is-selected' : ''
            }" data-node-id="${esc(n.id)}" data-conn-node="${esc(n.id)}" role="button" tabindex="0">
                <span class="th-flow-glyph" title="${esc(KIND_LABELS[n.kind] || '')}">${
              KIND_GLYPHS[n.kind] || '●'
            }</span>
                <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:3px">
                  <div class="th-card-head">
                    <span class="th-card-title">${esc(n.title)}</span>
                    <div class="th-pill-row">
                      ${renderMinimalStatusPill(n.status, hasNote)}
                    </div>
                  </div>
                  ${n.subtitle ? `<div class="th-card-desc">${esc(n.subtitle)}</div>` : ''}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `
    )
    .join('');

  return `
    <div class="th-flow-wrap" data-flow-shell>
      <svg class="th-flow-svg" data-flow-svg></svg>
      ${rowsHtml}
    </div>
  `;
}

// ---------------- 5. Clean Interactive Tree ----------------
function renderTreeBranch(node, ctx, collapsedSet) {
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const isCollapsed = collapsedSet.has(node.id);
  const hasNote = Boolean(ctx.notes?.[node.id]);

  const childrenHtml =
    hasChildren && !isCollapsed
      ? `<div class="th-tree-children">${node.children
          .map((c) => renderTreeBranch(c, ctx, collapsedSet))
          .join('')}</div>`
      : '';

  return `
    <div class="th-tree-branch">
      <div class="th-tree-line">
        ${
          hasChildren
            ? `<button class="th-tree-btn" data-tree-toggle="${esc(node.id)}" title="折叠/展开">${
                isCollapsed ? '+' : '−'
              }</button>`
            : `<span style="width:20px;display:inline-block;text-align:center;color:var(--th-text-3)">·</span>`
        }
        <div class="th-tree-node status-${esc(node.status)} ${ctx.selectedNodeId === node.id ? 'is-selected' : ''}"
             data-node-id="${esc(node.id)}" role="button" tabindex="0">
          <div class="th-card-head">
            <div class="th-card-title-row">
              <span class="th-dot ${esc(node.status)}"></span>
              <span class="th-card-title">${esc(node.title)}</span>
            </div>
            <div class="th-pill-row">
              ${renderMinimalStatusPill(node.status, hasNote)}
            </div>
          </div>
          ${node.subtitle ? `<div class="th-card-desc" style="margin-top:2px">${esc(node.subtitle)}</div>` : ''}
        </div>
      </div>
      ${childrenHtml}
    </div>
  `;
}

function renderTree(diagram, ctx, collapsedSet) {
  if (!diagram.root) {
    return `<div class="th-inset-well">拆解树尚无根节点。</div>`;
  }
  return `<div class="th-tree">${renderTreeBranch(diagram.root, ctx, collapsedSet)}</div>`;
}

// ---------------- 6. APPLE EDITION: Health × Editorial Evidence Funnel (`funnel`) ----------------
function renderFunnel(diagram, ctx) {
  const steps = Array.isArray(diagram.steps) ? diagram.steps : [];
  const framing = diagram.framing;
  const loopCycle = diagram.loopCycle;

  const framingHtml = framing
    ? `
      <section class="th-apple-hero-card">
        <div class="th-apple-hero-top">
          <div class="th-card-title-row">
            <span class="th-icon-badge ${framing.direction === 'top-down' ? 'green' : 'orange'}">${ICONS.compass}</span>
            <span class="th-apple-kicker">${
              framing.direction === 'top-down' ? '自上而下 · 从世界观出发' : '自下而上 · 从行业出发'
            }</span>
          </div>
          <span class="th-muted">${esc(framing.startLabel)}</span>
        </div>
        ${
          framing.startStatement
            ? `<div class="th-apple-quote">“${esc(framing.startStatement)}”</div>`
            : ''
        }
        ${
          framing.antiPattern
            ? `<div class="th-apple-anti">${ICONS.x}<span>${esc(framing.antiPattern)}</span></div>`
            : ''
        }
      </section>
    `
    : '';

  const totalSteps = Math.max(steps.length, 1);

  const stepsHtml =
    steps.length === 0
      ? `<div class="th-inset-well">等待引入第一轮现实证据来收束问题范围。</div>`
      : steps
          .map((st, idx) => {
            const hasNote = Boolean(ctx.notes?.[st.id]);
            const isSelected = ctx.selectedNodeId === st.id;
            const scopePct =
              totalSteps === 1 ? 100 : Math.round(100 - (idx / (totalSteps - 1)) * 66);
            const insetPx = Math.min(idx * 16, 48);
            const cleanLayer =
              String(st.layer || '')
                .replace(/^\d{1,2}\s*[.·、\-\s]\s*/, '')
                .trim() || st.layer;

            const bridgeHtml =
              idx > 0
                ? `
                <div class="th-flow-connector">
                  <span class="th-flow-stem"></span>
                  <span class="th-flow-pill">
                    ${ICONS.arrowDown}
                    <span>${esc(st.trigger || '现实证据推动收束')}</span>
                  </span>
                  <span class="th-flow-stem"></span>
                </div>
              `
                : '';

            const ev = st.evidence;
            const evidenceHtml = ev
              ? `
                <div class="th-health-ev">
                  <div class="th-health-ev-head">
                    <span class="th-health-ev-label">${ICONS.book}<span>${esc(ev.badge)}</span></span>
                    ${ev.source ? `<span class="th-health-ev-src">${esc(ev.source)}</span>` : ''}
                  </div>
                  ${
                    ev.metrics?.length
                      ? `<div class="th-health-stats">
                          ${ev.metrics
                            .map(
                              (m) => `
                              <div class="th-health-tile">
                                <span class="th-health-num">${esc(m.value)}</span>
                                ${m.label ? `<span class="th-health-cap">${esc(m.label)}</span>` : ''}
                              </div>
                            `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                  ${ev.finding ? `<p class="th-health-finding">${esc(ev.finding)}</p>` : ''}
                </div>
              `
              : '';

            const gapHtml = st.gap
              ? `
                <div class="th-apple-gap">
                  <span class="th-icon-badge orange sm">${ICONS.search}</span>
                  <div><strong>暴露缺口：</strong>${esc(st.gap)}</div>
                </div>
              `
              : '';

            return `
              ${bridgeHtml}
              <div class="th-funnel-taper" style="--th-taper:${insetPx}px">
                <article class="th-apple-card status-${esc(st.status)} ${isSelected ? 'is-selected' : ''}"
                         data-node-id="${esc(st.id)}" role="button" tabindex="0">
                  <div class="th-card-head">
                    <div class="th-card-title-row">
                      <span class="th-apple-num">${idx + 1}</span>
                      <span class="th-funnel-layer">${esc(cleanLayer)}</span>
                    </div>
                    <div class="th-pill-row">
                      <span class="th-scope-meter" title="问题聚焦范围：${scopePct}%">
                        <span class="th-scope-track"><span class="th-scope-fill" style="width:${scopePct}%"></span></span>
                        <span class="th-scope-pct">${scopePct}%</span>
                      </span>
                      ${renderMinimalStatusPill(st.status, hasNote)}
                    </div>
                  </div>
                  <h3 class="th-apple-q">${esc(st.question)}</h3>
                  ${st.detail ? `<p class="th-apple-body">${esc(st.detail)}</p>` : ''}
                  ${evidenceHtml}
                  ${gapHtml}
                </article>
              </div>
            `;
          })
          .join('');

  const loopHtml = loopCycle
    ? `
      <section class="th-apple-card compact">
        <div class="th-card-head" style="flex-wrap:wrap">
          <div class="th-card-title-row">
            <span class="th-icon-badge blue sm">${ICONS.repeat}</span>
            <span class="th-card-title">认知补全闭环${loopCycle.round ? ` · 第 ${esc(loopCycle.round)} 轮` : ''}</span>
          </div>
          ${loopCycle.note ? `<span class="th-muted">${esc(loopCycle.note)}</span>` : ''}
        </div>
        <div class="th-loop-pills" role="group" aria-label="点击任意环节向研究伙伴发问">
          ${LOOP_PHASES.map(
            (p, idx) => `
              <button class="th-loop-chip ${loopCycle.activePhase === p.id ? 'is-active' : ''}"
                      data-loop-phase="${esc(p.id)}"
                      data-loop-prompt="${esc(p.prompt)}"
                      title="点击触发「${esc(p.zh)}」追问">
                ${esc(p.zh)}
              </button>
              ${idx < LOOP_PHASES.length - 1 ? `<span class="th-loop-sep">${ICONS.chevronRight}</span>` : ''}
            `
          ).join('')}
        </div>
      </section>
    `
    : '';

  return `
    <div class="th-funnel-shell">
      ${framingHtml}
      <div class="th-funnel-spine">${stepsHtml}</div>
      ${loopHtml}
    </div>
  `;
}

// ---------------- 7. APPLE EDITION: Keynote Slide × Tactile Slider Pivot (`pivot`) ----------------
function renderPivot(diagram, ctx) {
  const { naiveAttempt, tension, shift, hypothesis, crossDomain } = diagram;
  const bias = typeof ctx.tensionBias === 'number' ? ctx.tensionBias : 50;
  const sections = [];

  if (naiveAttempt) {
    const hasNote = Boolean(ctx.notes?.[naiveAttempt.id]);
    sections.push(`
      <section class="th-apple-card status-${esc(naiveAttempt.status)} ${
      ctx.selectedNodeId === naiveAttempt.id ? 'is-selected' : ''
    }" data-node-id="${esc(naiveAttempt.id)}" role="button" tabindex="0">
        <div class="th-card-head">
          <div class="th-card-title-row">
            <span class="th-apple-num">1</span>
            <span class="th-funnel-layer">直觉解法撞墙</span>
          </div>
          <div class="th-pill-row">
            ${naiveAttempt.metric ? `<span class="th-pill neutral">${esc(naiveAttempt.metric)}</span>` : ''}
            ${renderMinimalStatusPill(naiveAttempt.status, hasNote)}
          </div>
        </div>
        <div class="th-apple-q">${esc(naiveAttempt.title)}</div>
        ${
          naiveAttempt.constraint
            ? `<div class="th-apple-wall"><span class="th-icon-badge red sm">${ICONS.alert}</span><div><strong>现实硬约束：</strong>${esc(
                naiveAttempt.constraint
              )}</div></div>`
            : ''
        }
      </section>
    `);
  }

  if (tension && (tension.leftPole || tension.rightPole)) {
    if (sections.length > 0) {
      sections.push(`
        <div class="th-flow-connector">
          <span class="th-flow-stem"></span>
          <span class="th-flow-pill">${ICONS.arrowDown}<span>暴露不可调和的双极死结</span></span>
          <span class="th-flow-stem"></span>
        </div>
      `);
    }

    const leftIntensity = Math.max(20, Math.round(100 - bias * 0.72));
    const rightIntensity = Math.max(20, Math.round(28 + bias * 0.72));
    const leftActive = bias <= 44;
    const rightActive = bias >= 56;
    const verdictText = leftActive
      ? `偏向「${tension.leftPole?.label || '左侧'}」：${tension.leftPole?.metric || '代价飙升'}，依然无解`
      : rightActive
      ? `偏向「${tension.rightPole?.label || '右侧'}」：${tension.rightPole?.metric || '风险失控'}，依然无解`
      : '放在正中：左右两端同时拉扯无解 — 必须跳出旧前提';

    const renderPole = (pole, side, pct, isHot) => {
      if (!pole) return '';
      const hasNote = Boolean(ctx.notes?.[pole.id]);
      return `
        <div class="th-apple-pole side-${side} ${isHot ? 'is-hot' : ''} status-${esc(pole.status)} ${
        ctx.selectedNodeId === pole.id ? 'is-selected' : ''
      }" data-node-id="${esc(pole.id)}" data-tension-pole="${side}" role="button" tabindex="0">
          <div class="th-card-head">
            <span class="th-card-title">${esc(pole.label)}</span>
            <div class="th-pill-row">
              ${pole.metric ? `<span class="th-pill ${side === 'left' ? 'assumed' : 'risk'}">${esc(pole.metric)}</span>` : ''}
              ${hasNote ? '<span class="th-pill note">笔记</span>' : ''}
            </div>
          </div>
          ${pole.detail ? `<div class="th-pole-copy">${esc(pole.detail)}</div>` : ''}
          <div class="th-apple-meter">
            <span class="th-apple-meter-fill ${side === 'left' ? 'orange' : 'red'}" data-pressure-fill="${side}" style="width:${pct}%"></span>
          </div>
        </div>
      `;
    };

    sections.push(`
      <section class="th-apple-card">
        <div class="th-card-head" style="flex-wrap:wrap">
          <div class="th-card-title-row">
            <span class="th-apple-num">2</span>
            <span class="th-card-title">${esc(tension.title)}</span>
          </div>
          <span class="th-muted">拖动滑块体验旧范式两难</span>
        </div>

        <div class="th-tension-grid">
          ${renderPole(tension.leftPole, 'left', leftIntensity, leftActive || !rightActive)}
          <div class="th-apple-vs" aria-hidden="true">${ICONS.scale}</div>
          ${renderPole(tension.rightPole, 'right', rightIntensity, rightActive || !leftActive)}
        </div>

        <div class="th-apple-slider-well">
          <div class="th-slider-labels">
            <span>偏向「${esc(tension.leftPole?.label || '左端')}」</span>
            <span class="th-muted">旧范式内调参</span>
            <span>偏向「${esc(tension.rightPole?.label || '右端')}」</span>
          </div>
          <input type="range" class="th-apple-range" min="0" max="100" value="${bias}"
                 style="--th-range-pct:${bias}%"
                 data-tension-slider
                 data-left-label="${esc(tension.leftPole?.label || '左侧')}"
                 data-left-metric="${esc(tension.leftPole?.metric || '代价飙升')}"
                 data-right-label="${esc(tension.rightPole?.label || '右侧')}"
                 data-right-metric="${esc(tension.rightPole?.metric || '风险失控')}"
                 aria-label="在旧范式内调节两端平衡" />
          <div class="th-slider-verdict" data-tension-readout>${esc(verdictText)}</div>
        </div>
      </section>
    `);
  }

  if (shift) {
    if (sections.length > 0) {
      sections.push(`
        <div class="th-flow-connector">
          <span class="th-flow-stem is-blue"></span>
          <span class="th-flow-pill is-blue">${ICONS.bolt}<span>旧范式无解 · 触发核心范式跃迁</span></span>
          <span class="th-flow-stem is-blue"></span>
        </div>
      `);
    }
    const hasNote = Boolean(ctx.notes?.[shift.id]);
    sections.push(`
      <section class="th-keynote-shift status-${esc(shift.status)} ${
      ctx.selectedNodeId === shift.id ? 'is-selected' : ''
    }" data-node-id="${esc(shift.id)}" role="button" tabindex="0">
        <div class="th-card-head">
          <div class="th-card-title-row">
            <span class="th-icon-badge blue sm">${ICONS.spark}</span>
            <span class="th-keynote-kicker">${esc(shift.badge)}</span>
          </div>
          <div class="th-pill-row">
            ${renderMinimalStatusPill(shift.status, hasNote)}
          </div>
        </div>
        <div class="th-shift-split">
          <div class="th-shift-pane is-from">
            <span class="th-shift-label-tag">旧前提</span>
            <div class="th-shift-name">${esc(shift.fromLabel)}</div>
            ${shift.fromDetail ? `<div class="th-shift-copy">${esc(shift.fromDetail)}</div>` : ''}
          </div>
          <div class="th-shift-orb" aria-hidden="true">${ICONS.arrowRight}</div>
          <div class="th-shift-pane is-to">
            <span class="th-shift-label-tag">新范式</span>
            <div class="th-shift-name">${esc(shift.toLabel)}</div>
            ${shift.toDetail ? `<div class="th-shift-copy">${esc(shift.toDetail)}</div>` : ''}
          </div>
        </div>
        ${shift.rationale ? `<div class="th-shift-foot">${esc(shift.rationale)}</div>` : ''}
      </section>
    `);
  }

  if (hypothesis || crossDomain) {
    if (sections.length > 0) {
      sections.push(`
        <div class="th-flow-connector">
          <span class="th-flow-stem"></span>
          <span class="th-flow-pill">${ICONS.arrowDown}<span>导出系统级假设与跨界迁移</span></span>
          <span class="th-flow-stem"></span>
        </div>
      `);
    }

    const hypHtml = hypothesis
      ? `
        <div class="th-apple-card compact status-${esc(hypothesis.status)} ${
          ctx.selectedNodeId === hypothesis.id ? 'is-selected' : ''
        }" data-node-id="${esc(hypothesis.id)}" role="button" tabindex="0">
          <div class="th-card-head">
            <div class="th-card-title-row">
              <span class="th-icon-badge indigo sm">${ICONS.flask}</span>
              <span class="th-card-title">${esc(hypothesis.title)}</span>
            </div>
            ${renderMinimalStatusPill(hypothesis.status, Boolean(ctx.notes?.[hypothesis.id]))}
          </div>
          <div class="th-apple-body">${esc(hypothesis.statement)}</div>
        </div>
      `
      : '';

    const crossHtml = crossDomain
      ? `
        <div class="th-apple-card compact status-${esc(crossDomain.status)} ${
          ctx.selectedNodeId === crossDomain.id ? 'is-selected' : ''
        }" data-node-id="${esc(crossDomain.id)}" role="button" tabindex="0">
          <div class="th-card-head">
            <div class="th-card-title-row">
              <span class="th-icon-badge blue sm">${ICONS.shuffle}</span>
              <span class="th-card-title">${esc(crossDomain.title)}</span>
            </div>
            ${renderMinimalStatusPill(crossDomain.status, Boolean(ctx.notes?.[crossDomain.id]))}
          </div>
          <div class="th-cross-row">
            <span class="th-pill neutral">${esc(crossDomain.fromDomain || '来源行业')}</span>
            <span class="th-cross-sep">${ICONS.arrowRight}</span>
            <span class="th-pill focus">${esc(crossDomain.toDomain || '目标领域')}</span>
          </div>
          ${crossDomain.capability ? `<div class="th-apple-body">${esc(crossDomain.capability)}</div>` : ''}
        </div>
      `
      : '';

    sections.push(`<div class="th-pv-foot-grid">${hypHtml}${crossHtml}</div>`);
  }

  if (sections.length === 0) {
    return `<div class="th-inset-well">矛盾与范式重构图尚待填充。</div>`;
  }

  return `<div class="th-pivot-shell">${sections.join('')}</div>`;
}

// ---------------- 8. APPLE EDITION: Bento × Freeform Spatial 9-Block BMC (`bmc`) ----------------
function renderBmc(diagram, ctx) {
  const blocks = diagram.blocks || {};
  const lens = ctx.bmcLens || 'all';
  const focusSet = BMC_LENS_HIGHLIGHT[lens] || null;
  const activeKey = ctx.hoveredBmcKey || ctx.selectedBmcKey || null;

  const linkedKeys = new Set();
  if (activeKey) {
    linkedKeys.add(activeKey);
    for (const e of BMC_CAUSAL_EDGES) {
      if (e.from === activeKey) linkedKeys.add(e.to);
      if (e.to === activeKey) linkedKeys.add(e.from);
    }
  }

  let filledCount = 0;
  for (const item of BMC_LAYOUT_ORDER) {
    const b = blocks[item.key];
    if (b && (b.items?.length > 0 || b.summary)) filledCount++;
  }

  const lenses = [
    { id: 'all', key: '1', label: '全景九块' },
    { id: 'cash', key: '2', label: '钱怎么进出' },
    { id: 'supply', key: '3', label: '供给侧' },
    { id: 'demand', key: '4', label: '需求侧' },
  ];

  const cellsHtml = BMC_LAYOUT_ORDER.map(({ key, area, zone, icon, tint }) => {
    const b = blocks[key] || {
      id: `bmc-${area}`,
      key,
      code: area.toUpperCase(),
      title: key,
      items: [],
      summary: '',
      status: 'draft',
      hint: '',
    };
    const hasNote = Boolean(ctx.notes?.[b.id]);
    const isSelected = ctx.selectedNodeId === b.id;
    const isHovered = activeKey === key;
    const isLinked = Boolean(activeKey && linkedKeys.has(key) && key !== activeKey);
    const isDimmedByHover = Boolean(activeKey && !linkedKeys.has(key));
    const isDimmedByLens = Boolean(!activeKey && focusSet && !focusSet.has(key));
    const isDimmed = isDimmedByHover || isDimmedByLens;

    const isMoneyIn = key === 'revenue';
    const isMoneyOut = key === 'cost';
    const isValue = key === 'value';

    const roleTag = isMoneyIn
      ? '<span class="th-pill ok">钱怎么进</span>'
      : isMoneyOut
      ? '<span class="th-pill assumed">钱怎么出</span>'
      : isValue
      ? '<span class="th-pill focus">价值核心</span>'
      : '';

    const bodyHtml =
      b.items?.length > 0
        ? `<ul class="th-bmc-list">${b.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`
        : b.summary
        ? `<div class="th-bmc-summary">${esc(b.summary)}</div>`
        : `<div class="th-bmc-empty">${ICONS.plus}<span>${esc(b.hint || '轻点填写此模块')}</span></div>`;

    return `
      <article class="th-bento-cell zone-${zone} status-${esc(b.status)} ${
      isMoneyIn ? 'is-money-in' : ''
    } ${isMoneyOut ? 'is-money-out' : ''} ${isValue ? 'is-value-core' : ''} ${
      isSelected ? 'is-selected' : ''
    } ${isHovered ? 'is-hovered' : ''} ${isLinked ? 'is-linked' : ''} ${
      isDimmed ? 'is-dimmed' : ''
    }"
               style="grid-area:${area}"
               data-node-id="${esc(b.id)}"
               data-bmc-key="${esc(key)}"
               role="button"
               tabindex="0">
        <div class="th-bmc-head">
          <div class="th-card-title-row">
            <span class="th-icon-badge ${tint} xs">${icon}</span>
            <span class="th-bmc-title">${esc(b.title)}</span>
          </div>
          <div class="th-pill-row">
            ${roleTag}
            ${hasNote ? '<span class="th-pill note">笔记</span>' : ''}
          </div>
        </div>
        ${bodyHtml}
        ${b.items?.length > 0 && b.summary ? `<div class="th-bmc-note">${esc(b.summary)}</div>` : ''}
      </article>
    `;
  }).join('');

  const viab = diagram.viability;
  const viabilityHtml = viab
    ? `
      <section class="th-apple-card compact status-${esc(viab.status)} ${
      ctx.selectedNodeId === viab.id ? 'is-selected' : ''
    }" data-node-id="${esc(viab.id)}" role="button" tabindex="0">
        <div class="th-card-head">
          <div class="th-card-title-row">
            <span class="th-icon-badge green sm">${ICONS.dollar}</span>
            <span class="th-card-title">经济闭环对账</span>
          </div>
          ${renderMinimalStatusPill(viab.status, Boolean(ctx.notes?.[viab.id]))}
        </div>
        <div class="th-wallet-split">
          <div class="th-wallet-well is-in">
            <div class="th-wallet-kicker">${ICONS.trendUp}<span>钱怎么进</span></div>
            <div class="th-wallet-val">${esc(viab.moneyIn || '待明确付费方与定价机制')}</div>
          </div>
          <div class="th-wallet-well is-out">
            <div class="th-wallet-kicker">${ICONS.trendDown}<span>钱怎么出</span></div>
            <div class="th-wallet-val">${esc(viab.moneyOut || '待明确核心固定与变动成本')}</div>
          </div>
        </div>
        ${
          viab.verdict
            ? `<div class="th-wallet-verdict"><strong>闭环判断：</strong>${esc(viab.verdict)}</div>`
            : ''
        }
      </section>
    `
    : '';

  return `
    <div class="th-bmc-shell">
      <div class="th-bmc-bar">
        <div class="th-bmc-meta">
          ${diagram.subject ? `<span class="th-apple-subject">${esc(diagram.subject)}</span>` : ''}
          <span class="th-muted">已拼合 <strong>${filledCount}/9</strong> 块 · 悬停查看因果流向</span>
        </div>
        <div class="th-apple-seg" data-apple-seg role="group" aria-label="逻辑视图聚焦（快捷键 1–4）">
          <span class="th-apple-seg-thumb" data-seg-thumb aria-hidden="true"></span>
          ${lenses
            .map(
              (l) => `
              <button class="th-apple-seg-btn ${lens === l.id ? 'is-active' : ''}"
                      data-bmc-lens="${esc(l.id)}"
                      title="快捷键 ${l.key}">
                ${esc(l.label)}
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="th-bmc-axis">
        <span>供给侧 · 怎么造出来</span>
        <span class="th-axis-mid">核心价值</span>
        <span class="th-axis-right">市场侧 · 怎么送达并收钱</span>
      </div>

      <div class="th-bmc-grid-wrap" data-bmc-shell>
        <svg class="th-bmc-svg" data-bmc-svg aria-hidden="true"></svg>
        <div class="th-bmc-grid">${cellsHtml}</div>
      </div>
      ${viabilityHtml}
    </div>
  `;
}

// ---------------- Zero-Overlap Gutter-Routed SVG Causal Connectors for BMC ----------------
export function drawBmcConnectors(container, diagram, activeKey = null, lens = 'all') {
  if (!container || !diagram || diagram.type !== 'bmc') return;
  const shell = container.querySelector('[data-bmc-shell]');
  const svg = container.querySelector('[data-bmc-svg]');
  if (!shell || !svg) return;

  const shellRect = shell.getBoundingClientRect();
  if (shellRect.width < 600 || shellRect.height < 40) {
    svg.innerHTML = '';
    return;
  }

  let edgesToDraw = [];
  if (activeKey) {
    edgesToDraw = BMC_CAUSAL_EDGES.filter((e) => e.from === activeKey || e.to === activeKey).map((e) => ({
      ...e,
      role: e.to === 'revenue' ? 'cash_in' : e.to === 'cost' ? 'cash_out' : e.from === activeKey ? 'out' : 'in',
    }));
  } else if (lens === 'cash') {
    edgesToDraw = [
      { from: 'partners', to: 'cost', role: 'cash_out' },
      { from: 'resources', to: 'cost', role: 'cash_out' },
      { from: 'value', to: 'revenue', role: 'cash_in' },
      { from: 'segments', to: 'revenue', role: 'cash_in' },
    ];
  } else if (lens === 'supply') {
    edgesToDraw = [
      { from: 'partners', to: 'activities', role: 'out' },
      { from: 'partners', to: 'resources', role: 'out' },
      { from: 'activities', to: 'value', role: 'out' },
      { from: 'resources', to: 'value', role: 'out' },
      { from: 'resources', to: 'cost', role: 'cash_out' },
    ];
  } else if (lens === 'demand') {
    edgesToDraw = [
      { from: 'value', to: 'relationships', role: 'out' },
      { from: 'value', to: 'channels', role: 'out' },
      { from: 'relationships', to: 'segments', role: 'out' },
      { from: 'channels', to: 'segments', role: 'out' },
      { from: 'segments', to: 'revenue', role: 'cash_in' },
    ];
  }

  if (edgesToDraw.length === 0) {
    svg.innerHTML = '';
    return;
  }

  const rects = new Map();
  shell.querySelectorAll('[data-bmc-key]').forEach((el) => {
    const r = el.getBoundingClientRect();
    rects.set(el.getAttribute('data-bmc-key'), {
      l: r.left - shellRect.left,
      r: r.right - shellRect.left,
      t: r.top - shellRect.top,
      b: r.bottom - shellRect.top,
      w: r.width,
      h: r.height,
      cx: r.left - shellRect.left + r.width / 2,
      cy: r.top - shellRect.top + r.height / 2,
    });
  });

  const costRect = rects.get('cost');
  const revRect = rects.get('revenue');
  const vpRect = rects.get('value');
  const midGutterY =
    costRect && vpRect ? (vpRect.b + costRect.t) / 2 : revRect && vpRect ? (vpRect.b + revRect.t) / 2 : 0;
  const topGutterY = vpRect ? vpRect.t - 6 : -6;

  const cs = getComputedStyle(document.documentElement);
  const cAccent = cs.getPropertyValue('--th-accent').trim() || '#0071e3';
  const cOk = cs.getPropertyValue('--th-ok').trim() || '#248a3d';
  const cWarn = cs.getPropertyValue('--th-warn').trim() || '#c96a00';

  const parts = [
    `<defs>
      <marker id="th-bmc-arr-accent" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 9.5 5 L 0 8.5 z" fill="${cAccent}"></path>
      </marker>
      <marker id="th-bmc-arr-ok" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 9.5 5 L 0 8.5 z" fill="${cOk}"></path>
      </marker>
      <marker id="th-bmc-arr-warn" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 9.5 5 L 0 8.5 z" fill="${cWarn}"></path>
      </marker>
    </defs>`,
  ];

  let topArchSlot = 0;

  for (const e of edgesToDraw) {
    const f = rects.get(e.from);
    const t = rects.get(e.to);
    if (!f || !t) continue;

    const stroke =
      e.role === 'cash_in' ? cOk : e.role === 'cash_out' ? cWarn : e.role === 'in' ? cAccent : cOk;
    const marker =
      e.role === 'cash_in'
        ? 'url(#th-bmc-arr-ok)'
        : e.role === 'cash_out'
        ? 'url(#th-bmc-arr-warn)'
        : e.role === 'in'
        ? 'url(#th-bmc-arr-accent)'
        : 'url(#th-bmc-arr-ok)';
    const dash = e.role === 'in' ? 'stroke-dasharray="4 3.5"' : '';

    let d = '';
    let sx = 0;
    let sy = 0;

    const isBottomTarget = e.to === 'cost' || e.to === 'revenue';
    const horizGap = Math.min(Math.abs(t.l - f.r), Math.abs(f.l - t.r));
    const vertOverlap = Math.min(f.b, t.b) - Math.max(f.t, t.t);

    if (isBottomTarget) {
      const isUpperRow1 = e.from === 'activities' || e.from === 'relationships';
      if (isUpperRow1) {
        const goRight = e.from === 'activities';
        const vGutterX = goRight ? f.r + 6 : f.l - 6;
        sx = goRight ? f.r : f.l;
        sy = f.cy;
        const tx = Math.max(t.l + 26, Math.min(t.r - 26, vGutterX));
        d = `M ${sx} ${sy} L ${vGutterX} ${sy} L ${vGutterX} ${midGutterY} L ${tx} ${midGutterY} L ${tx} ${t.t + 1}`;
      } else {
        sx = Math.max(f.l + 24, Math.min(f.r - 24, f.cx));
        sy = f.b;
        const tx = Math.max(t.l + 24, Math.min(t.r - 24, sx));
        if (Math.abs(sx - tx) < 4) {
          d = `M ${sx} ${sy} L ${tx} ${t.t + 1}`;
        } else {
          d = `M ${sx} ${sy} L ${sx} ${midGutterY} L ${tx} ${midGutterY} L ${tx} ${t.t + 1}`;
        }
      }
    } else if (horizGap < 26 && vertOverlap > 24) {
      const goingRight = t.cx > f.cx;
      const yMid = (Math.max(f.t, t.t) + Math.min(f.b, t.b)) / 2;
      sx = goingRight ? f.r : f.l;
      sy = yMid;
      const tx = goingRight ? t.l - 1 : t.r + 1;
      d = `M ${sx} ${sy} L ${tx} ${yMid}`;
    } else {
      topArchSlot++;
      const archY = topGutterY - (topArchSlot - 1) * 5;
      sx = f.cx;
      sy = f.t;
      const tx = t.cx;
      const ty = t.t;
      d = `M ${sx} ${sy} Q ${sx} ${archY}, ${(sx + tx) / 2} ${archY} T ${tx} ${ty - 1}`;
    }

    if (d) {
      parts.push(`<circle cx="${sx}" cy="${sy}" r="2.8" fill="${stroke}" opacity="0.9"></circle>`);
      parts.push(
        `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.82" ${dash} marker-end="${marker}" class="th-bmc-edge-path"></path>`
      );
    }
  }

  svg.setAttribute('viewBox', `0 0 ${shellRect.width} ${shellRect.height}`);
  svg.innerHTML = parts.join('');
}

// ---------------- Dispatcher ----------------
export function renderDiagramHtml(diagram, ctx, collapsedSet) {
  if (!diagram) return '';
  switch (diagram.type) {
    case 'criteria':
      return renderCriteria(diagram, ctx);
    case 'tradeoff':
      return renderTradeoff(diagram, ctx);
    case 'architecture':
      return renderArchitecture(diagram, ctx);
    case 'flowchart':
      return renderFlowchart(diagram, ctx);
    case 'tree':
      return renderTree(diagram, ctx, collapsedSet);
    case 'funnel':
      return renderFunnel(diagram, ctx);
    case 'pivot':
      return renderPivot(diagram, ctx);
    case 'bmc':
      return renderBmc(diagram, ctx);
    default:
      return renderCriteria(diagram, ctx);
  }
}

// ---------------- Clean Flowchart SVG Connector Renderer ----------------
export function drawFlowConnectors(container, diagram) {
  if (!container || !diagram || diagram.type !== 'flowchart') return;
  const shell = container.querySelector('[data-flow-shell]');
  const svg = container.querySelector('[data-flow-svg]');
  if (!shell || !svg) return;

  const edges = diagram.edges || [];
  if (edges.length === 0) {
    svg.innerHTML = '';
    return;
  }

  const shellRect = shell.getBoundingClientRect();
  if (shellRect.width < 10 || shellRect.height < 10) return;

  const rects = new Map();
  shell.querySelectorAll('[data-conn-node]').forEach((el) => {
    rects.set(el.getAttribute('data-conn-node'), el.getBoundingClientRect());
  });

  const cs = getComputedStyle(document.documentElement);
  const strokeMain = cs.getPropertyValue('--th-border-strong').trim() || '#aeaeb2';
  const strokeLoop = cs.getPropertyValue('--th-warn').trim() || '#c96a00';
  const bgCanvas = cs.getPropertyValue('--th-canvas-bg').trim() || '#f5f5f7';
  const textSub = cs.getPropertyValue('--th-text-3').trim() || '#86868b';

  let maxRight = 0;
  for (const r of rects.values()) {
    maxRight = Math.max(maxRight, r.right - shellRect.left);
  }

  const parts = [
    `<defs>
      <marker id="th-fl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="${strokeMain}"></path>
      </marker>
      <marker id="th-fl-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="${strokeLoop}"></path>
      </marker>
    </defs>`,
  ];

  let loopIdx = 0;
  for (const e of edges) {
    const rf = rects.get(e.from);
    const rt = rects.get(e.to);
    if (!rf || !rt) continue;

    const fx = rf.left - shellRect.left;
    const fy = rf.top - shellRect.top;
    const fw = rf.width;
    const fh = rf.height;

    const tx = rt.left - shellRect.left;
    const ty = rt.top - shellRect.top;
    const tw = rt.width;
    const th = rt.height;

    const isLoop = e.style === 'loop' || ty + th * 0.4 < fy;
    let d = '';
    let lx = 0;
    let ly = 0;

    if (isLoop) {
      loopIdx++;
      const x1 = fx + fw;
      const y1 = fy + fh * 0.5;
      const x2 = tx + tw;
      const y2 = ty + th * 0.5;
      const railX = Math.min(shellRect.width - 12, maxRight + 22 + (loopIdx - 1) * 16);
      d = `M ${x1} ${y1} L ${railX - 10} ${y1} Q ${railX} ${y1}, ${railX} ${y1 - 10} L ${railX} ${
        y2 + 10
      } Q ${railX} ${y2}, ${railX - 10} ${y2} L ${x2 + 2} ${y2}`;
      lx = railX;
      ly = (y1 + y2) / 2;
    } else {
      const x1 = fx + fw * 0.5;
      const y1 = fy + fh;
      const x2 = tx + tw * 0.5;
      const y2 = ty;
      if (Math.abs(x1 - x2) < 8) {
        d = `M ${x1} ${y1} L ${x2} ${y2 - 2}`;
      } else {
        const my = (y1 + y2) / 2;
        d = `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2 - 2}`;
      }
      lx = (x1 + x2) / 2;
      ly = (y1 + y2) / 2;
    }

    const stroke = isLoop ? strokeLoop : strokeMain;
    const marker = isLoop ? 'url(#th-fl-loop)' : 'url(#th-fl-arrow)';
    const dash = e.style === 'dashed' || isLoop ? 'stroke-dasharray="4 4"' : '';

    parts.push(
      `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${
        isLoop ? 1.8 : 1.6
      }" ${dash} marker-end="${marker}"></path>`
    );

    if (e.label) {
      const labelText = e.label.length > 14 ? e.label.slice(0, 13) + '…' : e.label;
      if (isLoop) {
        parts.push(
          `<text x="${lx - 6}" y="${ly}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${strokeLoop}" transform="rotate(-90 ${
            lx - 6
          } ${ly})">${esc(labelText)}</text>`
        );
      } else {
        const w = Math.max(38, labelText.length * 10 + 14);
        const px = Math.max(4, Math.min(shellRect.width - w - 4, lx - w / 2));
        const py = ly - 9;
        parts.push(
          `<rect x="${px}" y="${py}" width="${w}" height="18" rx="9" fill="${bgCanvas}"></rect>` +
            `<text x="${px + w / 2}" y="${py + 12.5}" text-anchor="middle" font-size="10.5" font-weight="550" fill="${textSub}">${esc(
              labelText
            )}</text>`
        );
      }
    }
  }

  svg.setAttribute('viewBox', `0 0 ${shellRect.width} ${shellRect.height}`);
  svg.innerHTML = parts.join('');
}

// ---------------- Node Metadata Lookup (All 8 Engines + Logical Causality) ----------------
export function findNodeInStage(stage, nodeId) {
  const d = stage?.diagram;
  if (!d || !nodeId) return null;

  if (d.type === 'criteria') {
    for (const g of d.groups || []) {
      for (const it of g.items || []) {
        if (it.id === nodeId) {
          return {
            id: it.id,
            title: it.label,
            subtitle: it.detail,
            group: g.title,
            status: it.status,
            rationale: it.rationale,
            assumptionNote: it.assumptionNote,
          };
        }
      }
    }
  } else if (d.type === 'architecture') {
    const allNodes = new Map();
    for (const l of d.layers || []) {
      for (const n of l.nodes || []) allNodes.set(n.id, n);
    }
    for (const l of d.layers || []) {
      for (const n of l.nodes || []) {
        if (n.id === nodeId) {
          const upstream = (d.connections || [])
            .filter((c) => c.to === nodeId)
            .map((c) => `${allNodes.get(c.from)?.title || c.from}${c.label ? `（${c.label}）` : ''}`);
          const downstream = (d.connections || [])
            .filter((c) => c.from === nodeId)
            .map((c) => `${allNodes.get(c.to)?.title || c.to}${c.label ? `（${c.label}）` : ''}`);
          return {
            id: n.id,
            title: n.title,
            subtitle: n.role,
            group: l.name,
            status: n.status,
            tags: n.tags,
            rationale: n.rationale,
            assumptionNote: n.assumptionNote,
            upstream,
            downstream,
          };
        }
      }
    }
  } else if (d.type === 'flowchart') {
    for (const n of d.nodes || []) {
      if (n.id === nodeId) {
        return {
          id: n.id,
          title: n.title,
          subtitle: n.subtitle,
          group: KIND_LABELS[n.kind] || n.kind,
          status: n.status,
          rationale: n.rationale,
          assumptionNote: n.assumptionNote,
        };
      }
    }
  } else if (d.type === 'tree' && d.root) {
    const walk = (n) => {
      if (n.id === nodeId) {
        return {
          id: n.id,
          title: n.title,
          subtitle: n.subtitle,
          group: '拆解节点',
          status: n.status,
          rationale: n.rationale,
          assumptionNote: n.assumptionNote,
        };
      }
      for (const c of n.children || []) {
        const hit = walk(c);
        if (hit) return hit;
      }
      return null;
    };
    return walk(d.root);
  } else if (d.type === 'funnel') {
    const steps = d.steps || [];
    const idx = steps.findIndex((s) => s.id === nodeId);
    if (idx !== -1) {
      const st = steps[idx];
      const prev = idx > 0 ? steps[idx - 1] : null;
      const next = idx < steps.length - 1 ? steps[idx + 1] : null;
      return {
        id: st.id,
        title: st.question,
        subtitle: st.detail,
        group: st.layer || '现实漏斗',
        status: st.status,
        evidence: st.evidence,
        gap: st.gap,
        rationale: st.rationale,
        assumptionNote: st.assumptionNote,
        upstream: prev ? [`${prev.question}${st.trigger ? `（经由：${st.trigger}）` : ''}`] : [],
        downstream: next ? [next.question] : [],
      };
    }
  } else if (d.type === 'pivot') {
    if (d.naiveAttempt?.id === nodeId) {
      return {
        id: d.naiveAttempt.id,
        title: d.naiveAttempt.title,
        subtitle: d.naiveAttempt.constraint,
        group: '直觉方案撞墙',
        status: d.naiveAttempt.status,
        rationale: d.naiveAttempt.rationale,
        assumptionNote: d.naiveAttempt.assumptionNote,
        downstream: d.tension ? [`暴露矛盾：${d.tension.title}`] : [],
      };
    }
    if (d.tension?.leftPole?.id === nodeId) {
      const p = d.tension.leftPole;
      return {
        id: p.id,
        title: p.label,
        subtitle: p.detail,
        group: '双极矛盾 · 极点 A',
        status: p.status,
        rationale: p.rationale,
        assumptionNote: p.assumptionNote,
        upstream: d.naiveAttempt ? [d.naiveAttempt.title] : [],
        downstream: d.shift ? [`倒逼重构：${d.shift.fromLabel} → ${d.shift.toLabel}`] : [],
      };
    }
    if (d.tension?.rightPole?.id === nodeId) {
      const p = d.tension.rightPole;
      return {
        id: p.id,
        title: p.label,
        subtitle: p.detail,
        group: '双极矛盾 · 极点 B',
        status: p.status,
        rationale: p.rationale,
        assumptionNote: p.assumptionNote,
        upstream: d.naiveAttempt ? [d.naiveAttempt.title] : [],
        downstream: d.shift ? [`倒逼重构：${d.shift.fromLabel} → ${d.shift.toLabel}`] : [],
      };
    }
    if (d.shift?.id === nodeId) {
      return {
        id: d.shift.id,
        title: `${d.shift.fromLabel} → ${d.shift.toLabel}`,
        subtitle: `${d.shift.fromDetail ? `旧前提：${d.shift.fromDetail}\n` : ''}${d.shift.toDetail ? `新范式：${d.shift.toDetail}` : ''}`,
        group: d.shift.badge || '范式重构',
        status: d.shift.status,
        rationale: d.shift.rationale,
        assumptionNote: d.shift.assumptionNote,
        upstream: d.tension ? [`化解死结：${d.tension.title}`] : [],
        downstream: [
          ...(d.hypothesis ? [`系统假设：${d.hypothesis.statement}`] : []),
          ...(d.crossDomain ? [`跨界迁移：${d.crossDomain.fromDomain} → ${d.crossDomain.toDomain}`] : []),
        ],
      };
    }
    if (d.hypothesis?.id === nodeId) {
      return {
        id: d.hypothesis.id,
        title: d.hypothesis.title,
        subtitle: d.hypothesis.statement,
        group: '系统级核心假设',
        status: d.hypothesis.status,
        rationale: d.hypothesis.rationale,
        assumptionNote: d.hypothesis.assumptionNote,
        upstream: d.shift ? [`源于范式转折：${d.shift.toLabel}`] : [],
      };
    }
    if (d.crossDomain?.id === nodeId) {
      return {
        id: d.crossDomain.id,
        title: `${d.crossDomain.fromDomain} → ${d.crossDomain.toDomain}`,
        subtitle: d.crossDomain.capability,
        group: d.crossDomain.title || '跨行业能力迁移',
        status: d.crossDomain.status,
        rationale: d.crossDomain.rationale,
        assumptionNote: d.crossDomain.assumptionNote,
        upstream: d.shift ? [`承接新范式：${d.shift.toLabel}`] : [],
      };
    }
  } else if (d.type === 'bmc') {
    for (const b of Object.values(d.blocks || {})) {
      if (b && b.id === nodeId) {
        const upstream = BMC_CAUSAL_EDGES.filter((e) => e.to === b.key).map(
          (e) => `${BMC_KEY_TITLES[e.from] || e.from}（${e.label}）`
        );
        const downstream = BMC_CAUSAL_EDGES.filter((e) => e.from === b.key).map(
          (e) => `${BMC_KEY_TITLES[e.to] || e.to}（${e.label}）`
        );
        return {
          id: b.id,
          key: b.key,
          title: b.title,
          subtitle:
            (b.items?.length ? b.items.map((x) => `• ${x}`).join('\n') : '') +
            (b.summary ? `${b.items?.length ? '\n' : ''}${b.summary}` : '') ||
            b.hint,
          group: '通用模式地图',
          status: b.status,
          rationale: b.rationale,
          assumptionNote: b.assumptionNote,
          upstream,
          downstream,
        };
      }
    }
    if (d.viability?.id === nodeId) {
      return {
        id: d.viability.id,
        title: '经济闭环对账',
        subtitle: `钱怎么进：${d.viability.moneyIn}\n钱怎么出：${d.viability.moneyOut}${
          d.viability.verdict ? `\n闭环判断：${d.viability.verdict}` : ''
        }`,
        group: '商业可行性底线',
        status: d.viability.status,
        rationale: d.viability.rationale,
        assumptionNote: d.viability.assumptionNote,
        upstream: ['收入来源', '成本结构'],
      };
    }
  }

  return null;
}
