import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';
import {
  esc,
  ICONS,
  DIAGRAM_TYPE_LABELS,
  STATUS_LABELS,
  BMC_CAUSAL_EDGES,
  BMC_LENS_HIGHLIGHT,
  renderDiagramHtml,
  drawFlowConnectors,
  drawBmcConnectors,
  findNodeInStage,
} from './renderers.js';

const app = new App({ name: 'ThinkingHarness', version: '0.3.0' }, {});

const state = {
  connected: false,
  caps: {},
  workspace: null,
  workspaces: [],
  showWelcome: false,
  viewingStageId: null,
  selectedNodeId: null,
  hoveredNodeId: null,
  hoveredBmcKey: null,
  bmcLens: 'all', // 'all' | 'cash' | 'supply' | 'demand'
  tensionBias: 50, // 0..100 for interactive pivot contradiction dial
  dockExpanded: false,
  drawer: null, // null | 'node' | 'assumptions' | 'decisions'
  toast: null,
  collapsedTreeNodes: new Set(),
};

function isDiscoveryMode(ws = state.workspace) {
  return ws?.mode === 'discovery';
}

let resizeObserver = null;
let toastTimer = null;
let lastRenderedStageId = null;
let lastRenderedDrawer = null;

function showToast(text, durationMs = 3600) {
  state.toast = text;
  if (toastTimer) clearTimeout(toastTimer);
  render();
  toastTimer = setTimeout(() => {
    state.toast = null;
    render();
  }, durationMs);
}

function applyTheme(ctx) {
  if (!ctx) return;
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.setAttribute('data-theme', ctx.theme);
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
  requestAnimationFrame(redrawConnectors);
}

function ingestPayload(payload, fromToolUpdate = false) {
  if (!payload || typeof payload !== 'object') return;
  const prevWsId = state.workspace?.id;
  const incomingWs = payload.workspace || null;

  state.workspaces = Array.isArray(payload.workspaces) ? payload.workspaces : state.workspaces;

  if (incomingWs) {
    const prevActive = state.workspace?.activeStageId;
    state.workspace = incomingWs;
    state.showWelcome = false;

    if (
      prevWsId !== incomingWs.id ||
      !state.viewingStageId ||
      !incomingWs.stages?.some((s) => s.id === state.viewingStageId) ||
      (fromToolUpdate && incomingWs.activeStageId && incomingWs.activeStageId !== prevActive)
    ) {
      state.viewingStageId = incomingWs.activeStageId || incomingWs.stages?.[0]?.id || null;
      state.dockExpanded = false;
      state.bmcLens = 'all';
    }

    if (payload.event?.message) {
      showToast(payload.event.message, 4200);
      return;
    }
  } else {
    state.workspace = null;
    state.viewingStageId = null;
    state.showWelcome = false;
  }

  render();
}

function getViewingStage() {
  const ws = state.workspace;
  if (!ws || !Array.isArray(ws.stages) || ws.stages.length === 0) return null;
  return (
    ws.stages.find((s) => s.id === state.viewingStageId) ||
    ws.stages.find((s) => s.id === ws.activeStageId) ||
    ws.stages[0]
  );
}

async function sendToChat(text) {
  const caps = app.getHostCapabilities() || state.caps || {};
  if (!caps.message) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('当前为全屏视图，已复制指令到剪贴板，请贴入对话。');
    } catch {
      showToast('请在对话右侧浮窗中使用一键推进功能。');
    }
    return;
  }
  try {
    const res = await app.sendMessage({
      role: 'user',
      content: [{ type: 'text', text }],
    });
    if (res?.isError) {
      showToast('消息未能发送到对话，请稍后再试。');
    } else {
      showToast('已发送到对话，AI 正在推演并更新画布…', 2600);
    }
  } catch (err) {
    showToast(`发送失败：${err?.message || '未知错误'}`);
  }
}

async function attachNodeContext(stage, node) {
  const caps = app.getHostCapabilities() || state.caps || {};
  if (!caps.updateModelContext) {
    showToast('当前视图不支持挂载上下文，可直接点击“深入拆解”或“质疑”发送。');
    return;
  }
  const ws = state.workspace;
  const note = ws?.notes?.[node.id] || '';
  const body = [
    `[Thinking Harness 节点上下文]`,
    `项目：${ws?.title || ''} (${ws?.id || ''})`,
    `阶段：${stage.index}. ${stage.title}`,
    `节点：${node.title} [${STATUS_LABELS[node.status] || node.status}]`,
    node.subtitle ? `说明：${node.subtitle}` : '',
    node.rationale ? `设计理由：${node.rationale}` : '',
    node.assumptionNote ? `AI 暂定假设：${node.assumptionNote}` : '',
    note ? `我的思考笔记：${note}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await app.updateModelContext({
      content: [
        {
          type: 'text',
          text: body,
          _meta: {
            'com.google.antigravity/ui': {
              label: `节点：${node.title}`,
              description: `${stage.title} · ${node.subtitle || node.title}`,
            },
          },
        },
      ],
    });
    showToast(`已将「${node.title}」挂入聊天输入框，你可以自由写下自己的思考`);
  } catch (err) {
    showToast(`挂载失败：${err?.message || '未知错误'}`);
  }
}

async function callAppTool(name, args) {
  const caps = app.getHostCapabilities() || state.caps || {};
  if (!caps.serverTools) return null;
  try {
    return await app.callServerTool({ name, arguments: args });
  } catch (err) {
    console.error('[thinking-harness] app tool error:', name, err);
    return null;
  }
}

// ---------------- ZONE 1: SLIM TOP CHROME ----------------

function renderTopBar(ws, viewingStage) {
  const completedCount = ws.stages.filter((s) => s.status === 'completed').length;
  const totalCount = ws.stages.length || 1;
  const pct = Math.round((completedCount / totalCount) * 100);
  const openAssumptions = (ws.assumptions || []).filter((a) => a.status === 'assumed');
  const decisionsCount = (ws.decisions || []).length;

  const titleEl = `<select class="th-ws-select" data-workspace-select title="切换或新建思考框架">
      ${state.workspaces
        .map(
          (item) =>
            `<option value="${esc(item.id)}" ${item.id === ws.id ? 'selected' : ''}>${esc(
              item.title
            )}</option>`
        )
        .join('')}
      <option value="__new__">+ 新建空白思考框架</option>
    </select>`;

  const stepperHtml = ws.stages
    .map((st, idx) => {
      const hasAsm = (ws.assumptions || []).some(
        (a) => a.stageId === st.id && a.status === 'assumed'
      );
      const isViewing = viewingStage && st.id === viewingStage.id;
      const badge = st.status === 'completed' ? ICONS.check : String(st.index);
      const sep = idx < ws.stages.length - 1 ? `<span class="th-step-sep">${ICONS.chevronRight}</span>` : '';
      return `
        <button class="th-step ${esc(st.status)} ${isViewing ? 'viewing' : ''}"
                data-select-stage="${esc(st.id)}"
                title="${esc(st.subtitle || st.title)}">
          <span class="th-step-index">${badge}</span>
          <span>${esc(st.title)}</span>
          ${hasAsm ? '<span class="th-dot assumed" title="含 AI 暂定假设"></span>' : ''}
        </button>
        ${sep}
      `;
    })
    .join('');

  const modeLabel = ws.mode === 'discovery' ? '创新发现' : ws.mode === 'general' ? '通用决策' : '工程架构';

  return `
    <header class="th-topbar">
      <div class="th-topbar-row">
        <div class="th-title-group">
          <span class="th-logo-mark ${ws.mode === 'discovery' ? 'is-discovery' : ''}"></span>
          ${titleEl}
          <span class="th-mode-badge ${esc(ws.mode || 'engineering')}">${modeLabel}</span>
        </div>
        <div class="th-util-actions">
          <button class="th-ghost-chip ${openAssumptions.length > 0 ? 'has-warn' : ''}" data-open-drawer="assumptions">
            ${openAssumptions.length > 0 ? '<span class="th-dot assumed"></span>' : ''}
            <span>假设 ${openAssumptions.length}</span>
          </button>
          <button class="th-ghost-chip" data-open-drawer="decisions">
            <span>决策 ${decisionsCount}</span>
          </button>
          <button class="th-ghost-chip" data-delete-workspace title="删除当前框架">清理</button>
        </div>
      </div>
      <nav class="th-stepper" role="tablist" aria-label="阶段导航">${stepperHtml}</nav>
      <div class="th-progress-line" title="已完成 ${completedCount}/${totalCount} 阶段 (${pct}%)">
        <div class="th-progress-line-fill" style="width:${pct}%"></div>
      </div>
    </header>
  `;
}

// ---------------- ZONE 3: BOTTOM FLOATING DECISION DOCK ----------------

function renderBottomDock(stage) {
  if (!stage) return '';

  if (stage.decisionPrompt) {
    const dp = stage.decisionPrompt;
    const chipsHtml = (dp.options || [])
      .map(
        (opt) => `
        <button class="th-choice-chip ${opt.recommended ? 'is-rec' : ''}"
                data-decision-pick="${esc(opt.label)}"
                data-decision-summary="${esc(opt.summary || '')}"
                title="${esc(opt.summary || opt.label)}">
          <span>${esc(opt.label)}</span>
          ${opt.recommended ? '<span style="opacity:0.85">★</span>' : ''}
        </button>
      `
      )
      .join('');

    const expandedHtml = state.dockExpanded
      ? `
      <div class="th-dock-expanded">
        ${
          dp.whyItMatters
            ? `<div class="th-why-strip"><strong>为什么先定这一步：</strong>${esc(dp.whyItMatters)}</div>`
            : ''
        }
        ${
          dp.options?.length
            ? `<div class="th-dock-option-grid">
                ${dp.options
                  .map(
                    (opt) => `
                    <button class="th-dock-opt-card ${opt.recommended ? 'is-rec' : ''}"
                            data-decision-pick="${esc(opt.label)}"
                            data-decision-summary="${esc(opt.summary || '')}">
                      <div class="th-card-head">
                        <span class="th-card-title" style="font-size:12.5px">${esc(opt.label)}</span>
                        ${opt.tag ? `<span class="th-muted">${esc(opt.tag)}</span>` : ''}
                      </div>
                      ${opt.summary ? `<div class="th-muted" style="color:var(--th-text-2)">${esc(opt.summary)}</div>` : ''}
                      ${opt.tradeOffHint ? `<div class="th-muted">权衡：${esc(opt.tradeOffHint)}</div>` : ''}
                    </button>
                  `
                  )
                  .join('')}
               </div>`
            : ''
        }
        <div class="th-input-row">
          <input class="th-input" data-custom-decision-input
                 placeholder="保留你的思考：写下不同方案、质疑前提或补充约束..." />
          <button class="th-btn primary sm" data-custom-decision-send>发送</button>
        </div>
        ${
          dp.allowSkip
            ? `<div style="display:flex;justify-content:flex-end">
                 <button class="th-btn ghost sm" data-decision-skip="${esc(dp.skipLabel)}">${esc(dp.skipLabel)} →</button>
               </div>`
            : ''
        }
      </div>
      `
      : '';

    return `
      <footer class="th-dock-shell">
        <div class="th-dock-glass">
          <div class="th-dock-bar">
            <div class="th-dock-top">
              <button class="th-dock-q-trigger" data-toggle-dock title="点击展开完整权衡或输入你自己的想法">
                <span class="th-dock-spark">${ICONS.spark}</span>
                <span class="th-dock-q-text">${esc(dp.question)}</span>
              </button>
              <div style="display:flex;gap:4px;flex-shrink:0">
                <button class="th-btn ghost sm" data-toggle-dock>
                  ${state.dockExpanded ? '收起' : '详情 / 自己写'}
                </button>
              </div>
            </div>
            ${
              !state.dockExpanded
                ? `<div class="th-dock-chips">${chipsHtml}<button class="th-choice-chip is-dashed" data-toggle-dock>${ICONS.plus}<span>写我的想法</span></button></div>`
                : ''
            }
          </div>
          ${expandedHtml}
        </div>
      </footer>
    `;
  }

  const discovery = isDiscoveryMode();
  return `
    <footer class="th-dock-shell">
      <div class="th-dock-glass">
        <div class="th-quiet-dock">
          <span class="th-muted">${
            discovery
              ? '轻点任意卡片查看证据链、记笔记或向 AI 追问反例'
              : '轻点图上任意模块可记笔记、质疑或挂入聊天框'
          }</span>
          <div style="display:flex;gap:6px;flex-shrink:0">
            <button class="th-btn ghost sm" data-stage-review="${esc(stage.title)}">${
              discovery ? '查反例与前提' : '找盲区'
            }</button>
            <button class="th-btn primary pill sm" data-stage-next="${esc(stage.title)}">推进下一步 ${ICONS.arrowRight}</button>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ---------------- DRAWERS ----------------

function renderDrawer(ws, stage, animateOpen = false) {
  if (!state.drawer) return '';
  const openCls = animateOpen ? ' is-opening' : '';

  if (state.drawer === 'node' && state.selectedNodeId) {
    const node = findNodeInStage(stage, state.selectedNodeId);
    if (!node) return '';
    const savedNote = ws.notes?.[node.id] || '';
    const linkedAssumptions = (ws.assumptions || []).filter((a) => a.nodeId === node.id);

    return `
      <div class="th-backdrop${openCls}" data-close-drawer>
        <aside class="th-drawer${openCls}" data-drawer-panel>
          <div class="th-drawer-head">
            <div>
              <div class="th-muted" style="margin-bottom:2px">${esc(stage.title)} · ${esc(node.group || '')}</div>
              <h2 class="th-drawer-title">${esc(node.title)}</h2>
            </div>
            <button class="th-btn ghost sm" data-close-drawer title="关闭 (Esc)">${ICONS.x}</button>
          </div>
          <div class="th-drawer-body">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="th-dot ${esc(node.status)}"></span>
              <span style="font-size:12px;font-weight:600">${esc(STATUS_LABELS[node.status] || node.status)}</span>
              ${(node.tags || []).map((t) => `<span class="th-metric-chip">${esc(t)}</span>`).join('')}
            </div>

            ${node.subtitle ? `<div><div class="th-label">${isDiscoveryMode(ws) ? '核心内容' : '模块职责'}</div><div class="th-block" style="white-space:pre-line">${esc(node.subtitle)}</div></div>` : ''}

            ${
              node.evidence
                ? `<div>
                    <div class="th-label">现实证据输入</div>
                    <div class="th-block" style="display:flex;flex-direction:column;gap:6px">
                      <div style="font-weight:650;color:var(--th-text)">${esc(node.evidence.badge)}${
                        node.evidence.source ? ` · ${esc(node.evidence.source)}` : ''
                      }</div>
                      ${
                        node.evidence.metrics?.length
                          ? `<div style="display:flex;flex-wrap:wrap;gap:6px">${node.evidence.metrics
                              .map(
                                (m) =>
                                  `<span class="th-metric-chip"><strong>${esc(m.value)}</strong>${
                                    m.label ? ` ${esc(m.label)}` : ''
                                  }</span>`
                              )
                              .join('')}</div>`
                          : ''
                      }
                      ${node.evidence.finding ? `<div>${esc(node.evidence.finding)}</div>` : ''}
                    </div>
                  </div>`
                : ''
            }

            ${node.gap ? `<div><div class="th-label">暴露的认知缺口</div><div class="th-block warn">${esc(node.gap)}</div></div>` : ''}

            ${node.rationale ? `<div><div class="th-label">${isDiscoveryMode(ws) ? '推导依据' : '工程理由'}</div><div class="th-block">${esc(node.rationale)}</div></div>` : ''}

            ${
              node.upstream?.length || node.downstream?.length
                ? `<div>
                    <div class="th-label">${isDiscoveryMode(ws) ? '因果逻辑链' : '依赖关系'}</div>
                    <div class="th-block" style="display:flex;flex-direction:column;gap:5px">
                      ${node.upstream?.length ? `<div><strong>${isDiscoveryMode(ws) ? '上游依据' : '上游输入'}：</strong>${esc(node.upstream.join('、'))}</div>` : ''}
                      ${node.downstream?.length ? `<div><strong>${isDiscoveryMode(ws) ? '下游推演' : '下游输出'}：</strong>${esc(node.downstream.join('、'))}</div>` : ''}
                    </div>
                  </div>`
                : ''
            }

            ${
              node.assumptionNote || linkedAssumptions.length
                ? `<div>
                    <div class="th-label">AI 暂定假设</div>
                    <div class="th-block warn">${esc(
                      node.assumptionNote || linkedAssumptions.map((a) => `${a.title}：${a.detail}`).join('；')
                    )}</div>
                  </div>`
                : ''
            }

            <div>
              <div class="th-label">我的思考笔记</div>
              <textarea class="th-textarea" data-node-note-input placeholder="记下你自己的判断、疑问或待核实约束...">${esc(
                savedNote
              )}</textarea>
              <div style="display:flex;justify-content:flex-end;margin-top:6px">
                <button class="th-btn sm" data-save-note="${esc(node.id)}">保存笔记</button>
              </div>
            </div>

            <div>
              <div class="th-label">${isDiscoveryMode(ws) ? '与研究伙伴（AI）联动' : '与 AI 联动'}</div>
              <div class="th-stack">
                <button class="th-btn primary" data-node-deepdive="${esc(node.title)}">${
                  isDiscoveryMode(ws) ? '补现实证据 / 查数据案例 →' : '深入拆解这个模块 →'
                }</button>
                <button class="th-btn" data-node-challenge="${esc(node.title)}">${
                  isDiscoveryMode(ws) ? '找反例 / 检验未证实前提' : '质疑前提 / 换一种方案'
                }</button>
                <button class="th-btn ghost" data-node-attach="${esc(node.id)}">挂入聊天输入框（我自己来写）</button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  if (state.drawer === 'assumptions') {
    const items = ws.assumptions || [];
    const listHtml =
      items.length === 0
        ? `<div class="th-block">当前没有待确认的 AI 暂定假设。</div>`
        : items
            .map((a) => {
              const st = ws.stages.find((s) => s.id === a.stageId);
              const isConfirmed = a.status === 'confirmed';
              return `
                <div class="th-block ${isConfirmed ? '' : 'warn'}" style="display:flex;flex-direction:column;gap:6px">
                  <div class="th-card-head">
                    <strong style="color:var(--th-text)">${esc(a.title)}</strong>
                    <span class="th-muted">${isConfirmed ? '已确认' : '暂定'}</span>
                  </div>
                  ${st ? `<div class="th-muted">阶段 ${st.index} · ${esc(st.title)}</div>` : ''}
                  ${a.detail ? `<div style="color:var(--th-text-2)">${esc(a.detail)}</div>` : ''}
                  ${a.impact ? `<div class="th-muted">变更影响：${esc(a.impact)}</div>` : ''}
                  <div style="display:flex;gap:6px;margin-top:2px">
                    ${!isConfirmed ? `<button class="th-btn sm" data-confirm-asm="${esc(a.id)}">确认采纳</button>` : ''}
                    <button class="th-btn primary sm" data-revise-asm="${esc(a.title)}">修改假设 →</button>
                  </div>
                </div>
              `;
            })
            .join('');

    return `
      <div class="th-backdrop${openCls}" data-close-drawer>
        <aside class="th-drawer${openCls}" data-drawer-panel>
          <div class="th-drawer-head">
            <div>
              <h2 class="th-drawer-title">AI 暂定假设</h2>
              <div class="th-muted">跳过细节时不卡死，所有默认前提集中在此</div>
            </div>
            <button class="th-btn ghost sm" data-close-drawer title="关闭 (Esc)">${ICONS.x}</button>
          </div>
          <div class="th-drawer-body">${listHtml}</div>
        </aside>
      </div>
    `;
  }

  if (state.drawer === 'decisions') {
    const items = ws.decisions || [];
    const listHtml =
      items.length === 0
        ? `<div class="th-block">尚无拍板记录。每次关键取舍后会自动沉淀到这里。</div>`
        : items
            .map((d, i) => {
              const st = ws.stages.find((s) => s.id === d.stageId);
              return `
                <div class="th-block" style="display:flex;flex-direction:column;gap:5px">
                  <div class="th-card-head">
                    <strong style="color:var(--th-text)">#${i + 1} ${esc(d.title)}</strong>
                    ${st ? `<span class="th-muted">${st.index}. ${esc(st.title)}</span>` : ''}
                  </div>
                  <div style="color:var(--th-ok);font-weight:600">已选：${esc(d.chosen)}</div>
                  ${d.rejected?.length ? `<div class="th-muted">已放弃：${esc(d.rejected.join(' / '))}</div>` : ''}
                  ${d.rationale ? `<div>${esc(d.rationale)}</div>` : ''}
                  <div style="margin-top:2px">
                    <button class="th-btn ghost sm" data-revisit-decision="${esc(d.title)}">重议此决策 →</button>
                  </div>
                </div>
              `;
            })
            .join('');

    return `
      <div class="th-backdrop${openCls}" data-close-drawer>
        <aside class="th-drawer${openCls}" data-drawer-panel>
          <div class="th-drawer-head">
            <div>
              <h2 class="th-drawer-title">决策账本（ADR）</h2>
              <div class="th-muted">每一步为什么这样定，清晰可追溯</div>
            </div>
            <button class="th-btn ghost sm" data-close-drawer title="关闭 (Esc)">${ICONS.x}</button>
          </div>
          <div class="th-drawer-body">${listHtml}</div>
        </aside>
      </div>
    `;
  }

  return '';
}

// ---------------- CLEAN DUAL-TRACK WELCOME ----------------

function renderEmptyWelcome() {
  const discoveryStarters = [
    {
      idx: 0,
      badge: '完整双篇',
      title: '从世界观出发 · 现实证据推导创新机会',
      desc: 'Top-down 好奇 → 现实数据漏斗 → 矛盾范式重构 → 跨界路径 → 通用模式地图（AI 只做研究伙伴）',
    },
    {
      idx: 1,
      badge: '九宫格练手',
      title: '用「通用模式地图」拆解一个商业 / 产品模式',
      desc: '拒绝想到哪问到哪：九块拼出完整闭环，死盯「钱怎么进、钱怎么出」两块命门',
    },
  ];

  const engineeringStarters = [
    {
      idx: 2,
      badge: '系统架构',
      title: '从零设计一个系统 / 技术架构',
      desc: '先对齐实现标准，再逐层做路线取舍、长出分层架构与执行闭环',
    },
    {
      idx: 3,
      badge: '路线取舍',
      title: '关键技术方案路线对比与决策',
      desc: '拆解核心约束，用可视化对比看清权衡与下游影响',
    },
  ];

  const backBtn =
    state.workspace && state.showWelcome
      ? `<button class="th-btn ghost sm" data-back-to-ws>返回当前框架</button>`
      : '';

  const renderGroup = (list) =>
    list
      .map(
        (s) => `
        <button class="th-starter-item" data-starter-idx="${s.idx}">
          <div>
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px">
              <span class="th-card-title">${esc(s.title)}</span>
              <span class="th-pill note">${esc(s.badge)}</span>
            </div>
            <div class="th-muted">${esc(s.desc)}</div>
          </div>
          <span style="color:var(--th-text-3);display:inline-flex">${ICONS.chevronRight}</span>
        </button>
      `
      )
      .join('');

  return `
    <header class="th-topbar">
      <div class="th-topbar-row">
        <div class="th-title-group">
          <span class="th-logo-mark"></span>
          <h1 class="th-ws-title">思维导航仪</h1>
        </div>
        ${backBtn}
      </div>
    </header>
    <main class="th-stage-canvas">
      <div class="th-welcome">
        <div>
          <h2 class="th-welcome-title">把复杂思考变成看得见的因果框架</h2>
          <p class="th-welcome-sub">
            支持两条独立轨道：<strong>创新发现与商业闭环</strong>（现实证据漏斗 → 矛盾重构 → 通用模式地图）与 <strong>工程架构决策</strong>。AI 只做引导与研究伙伴，不替你下结论。
          </p>
        </div>

        <div class="th-input-row">
          <input class="th-input" data-new-topic-input
                 placeholder="输入一个现象、好奇问题，或一个要设计的系统..." />
          <button class="th-btn primary pill" data-new-topic-start>开始梳理 ${ICONS.arrowRight}</button>
        </div>

        <div class="th-stack">
          <div class="th-label">轨道 A · 现实驱动创新发现与商业模式</div>
          ${renderGroup(discoveryStarters)}
        </div>

        <div class="th-stack">
          <div class="th-label">轨道 B · 工程架构与技术决策</div>
          ${renderGroup(engineeringStarters)}
        </div>
      </div>
    </main>
  `;
}

// ---------------- MAIN RENDER ----------------

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const ws = state.workspace;
  if (!ws || state.showWelcome) {
    root.innerHTML = renderEmptyWelcome();
    bindEvents(root);
    return;
  }

  const stage = getViewingStage();
  const diagramType = stage?.diagram?.type || 'criteria';

  const toastHtml = state.toast
    ? `<div class="th-toast"><span>${esc(state.toast)}</span><button class="th-toast-close" data-dismiss-toast>✕</button></div>`
    : '';

  const lockedStrip =
    stage?.status === 'locked'
      ? `
      <div class="th-locked-strip">
        <span>此阶段尚未解锁 · 下方为预览草图</span>
        <button class="th-btn sm" data-jump-stage="${esc(stage.title)}">直接跳到本阶段 →</button>
      </div>
    `
      : '';

  const selectedBmcKey =
    stage?.diagram?.type === 'bmc' && state.selectedNodeId
      ? findNodeInStage(stage, state.selectedNodeId)?.key || null
      : null;

  const diagramHtml = stage
    ? renderDiagramHtml(
        stage.diagram,
        {
          notes: ws.notes || {},
          selectedNodeId: state.selectedNodeId,
          hoveredNodeId: state.hoveredNodeId,
          hoveredBmcKey: state.hoveredBmcKey,
          selectedBmcKey,
          bmcLens: state.bmcLens,
          tensionBias: state.tensionBias,
        },
        state.collapsedTreeNodes
      )
    : '';

  const isWideCanvas = diagramType === 'bmc';
  const stageChanged = Boolean(stage && lastRenderedStageId && lastRenderedStageId !== stage.id);
  const drawerJustOpened = Boolean(state.drawer && state.drawer !== lastRenderedDrawer);
  lastRenderedStageId = stage ? stage.id : null;
  lastRenderedDrawer = state.drawer;

  root.innerHTML = `
    ${renderTopBar(ws, stage)}
    ${toastHtml}
    <main class="th-stage-canvas" id="th-scroll-body">
      <div class="th-canvas-inner ${isWideCanvas ? 'is-wide' : ''} ${stageChanged ? 'is-entering' : ''}">
        ${
          stage
            ? `
            <div class="th-stage-hero">
              <div class="th-stage-eyebrow">
                <span>阶段 ${stage.index}</span>
                <span>·</span>
                <span>${esc(DIAGRAM_TYPE_LABELS[diagramType] || diagramType)}</span>
              </div>
              <h2 class="th-stage-title">${esc(stage.diagram?.title || stage.title)}</h2>
              ${
                stage.diagram?.summary || stage.goal
                  ? `<p class="th-stage-desc">${esc(stage.diagram?.summary || stage.goal)}</p>`
                  : ''
              }
              ${
                stage.logicBridge
                  ? `<div class="th-logic-bridge"><span class="th-icon-badge blue xs">${ICONS.cornerDown}</span><span><strong>逻辑承接：</strong>${esc(
                      stage.logicBridge
                    )}</span></div>`
                  : ''
              }
            </div>
            ${lockedStrip}
            <div id="th-diagram-canvas">${diagramHtml}</div>
          `
            : ''
        }
      </div>
    </main>
    ${renderBottomDock(stage)}
    ${renderDrawer(ws, stage, drawerJustOpened)}
  `;

  bindEvents(root);
  setupConnectorObserver();
  requestAnimationFrame(redrawConnectors);
}

function syncAppleSegThumb(instant = false) {
  const seg = document.querySelector('[data-apple-seg]');
  const thumb = seg?.querySelector('[data-seg-thumb]');
  const activeBtn = seg?.querySelector('.th-apple-seg-btn.is-active');
  if (!seg || !thumb || !activeBtn) return;
  const segRect = seg.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  const x = btnRect.left - segRect.left;
  if (instant) thumb.style.transition = 'none';
  thumb.style.width = `${btnRect.width}px`;
  thumb.style.transform = `translateX(${x}px)`;
  thumb.style.opacity = '1';
  if (instant) {
    thumb.getBoundingClientRect();
    thumb.style.transition = '';
  }
}

function redrawConnectors() {
  const canvas = document.getElementById('th-diagram-canvas');
  const stage = getViewingStage();
  syncAppleSegThumb(true);
  if (!canvas || !stage?.diagram) return;
  if (stage.diagram.type === 'flowchart') {
    drawFlowConnectors(canvas, stage.diagram);
  } else if (stage.diagram.type === 'bmc') {
    const selectedBmcKey = state.selectedNodeId
      ? findNodeInStage(stage, state.selectedNodeId)?.key || null
      : null;
    drawBmcConnectors(canvas, stage.diagram, state.hoveredBmcKey || selectedBmcKey, state.bmcLens);
  }
}

function applyBmcHoverHighlight(root, stage, hoveredKey) {
  if (stage?.diagram?.type !== 'bmc') return;
  state.hoveredBmcKey = hoveredKey;
  const selectedKey = state.selectedNodeId
    ? findNodeInStage(stage, state.selectedNodeId)?.key || null
    : null;
  const activeKey = hoveredKey || selectedKey;
  const focusSet = BMC_LENS_HIGHLIGHT[state.bmcLens] || null;
  const linked = new Set();
  if (activeKey) {
    linked.add(activeKey);
    for (const e of BMC_CAUSAL_EDGES) {
      if (e.from === activeKey) linked.add(e.to);
      if (e.to === activeKey) linked.add(e.from);
    }
  }
  root.querySelectorAll('[data-bmc-key]').forEach((el) => {
    const k = el.getAttribute('data-bmc-key');
    el.classList.toggle('is-hovered', Boolean(activeKey && k === activeKey));
    el.classList.toggle('is-linked', Boolean(activeKey && linked.has(k) && k !== activeKey));
    const dim = activeKey ? !linked.has(k) : Boolean(focusSet && !focusSet.has(k));
    el.classList.toggle('is-dimmed', dim);
  });
  const canvas = document.getElementById('th-diagram-canvas');
  if (canvas) drawBmcConnectors(canvas, stage.diagram, activeKey, state.bmcLens);
}

function setupConnectorObserver() {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  const canvas = document.getElementById('th-diagram-canvas');
  if (!canvas || typeof ResizeObserver === 'undefined') return;
  resizeObserver = new ResizeObserver(() => requestAnimationFrame(redrawConnectors));
  resizeObserver.observe(canvas);
}

function applyArchHoverHighlight(root, stage, hoveredId) {
  if (stage?.diagram?.type !== 'architecture') return;
  const connections = stage.diagram.connections || [];
  const activeFocus = hoveredId || state.selectedNodeId;
  const linked = new Set();
  if (activeFocus) {
    linked.add(activeFocus);
    for (const c of connections) {
      if (c.from === activeFocus) linked.add(c.to);
      if (c.to === activeFocus) linked.add(c.from);
    }
  }
  root.querySelectorAll('[data-arch-node]').forEach((el) => {
    const id = el.getAttribute('data-arch-node');
    el.classList.toggle('is-linked', Boolean(activeFocus && linked.has(id) && id !== activeFocus));
    el.classList.toggle('is-dimmed', Boolean(activeFocus && !linked.has(id)));
  });
}

function bindEvents(root) {
  const ws = state.workspace;
  const stage = getViewingStage();

  // Direct topic launcher on welcome screen
  const topicInput = root.querySelector('[data-new-topic-input]');
  const launchTopic = () => {
    const val = topicInput?.value?.trim();
    if (!val) return topicInput?.focus();
    state.showWelcome = false;
    sendToChat(
      `[Harness] 我想用思维导航仪来梳理这个主题：【${val}】。请先为我规划合适的全局阶段路线，从第 1 阶段最关键的问题开始主动引导我。`
    );
    topicInput.value = '';
  };
  root.querySelector('[data-new-topic-start]')?.addEventListener('click', launchTopic);
  topicInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      launchTopic();
    }
  });

  root.querySelector('[data-back-to-ws]')?.addEventListener('click', () => {
    state.showWelcome = false;
    render();
  });

  const starterPrompts = [
    '[Harness] 请用思维导航仪启动「创新发现与商业闭环」轨道（mode="discovery"）：不要直接给我创业点子，请作为我的研究伙伴（Research Partner），先引导我从一个朴素的世界观察或好奇问题出发，用现实证据漏斗一步步收束真问题、挖穿矛盾、再拼出通用模式地图。',
    '[Harness] 请用思维导航仪启动「通用模式地图（九宫格）」练手（mode="discovery"）：避免想到哪问到哪，请先在右侧画布展开 9 块空白/草图框架，并优先带我从核心价值与「钱怎么进、钱怎么出」开始把一个具体对象拼完整。',
    '[Harness] 我想从零设计一个系统/技术架构（mode="engineering"）。请打开思维导航仪，先帮我规划阶段路线，并从明确“实现标准”开始，问我第 1 个最高杠杆的问题。',
    '[Harness] 我有一个关键技术方案需要做路线对比与取舍决策（mode="engineering"）。请启动思维导航仪，先帮我厘清目标与核心约束，再展开路线对比。',
  ];
  root.querySelectorAll('[data-starter-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-starter-idx'));
      state.showWelcome = false;
      if (starterPrompts[idx]) sendToChat(starterPrompts[idx]);
    });
  });

  root.querySelector('[data-workspace-select]')?.addEventListener('change', async (e) => {
    const val = e.target.value;
    if (val === '__new__') {
      state.showWelcome = true;
      render();
      return;
    }
    const res = await callAppTool('harness_app_get_workspace', { workspace_id: val });
    if (res?.structuredContent) ingestPayload(res.structuredContent);
  });

  root.querySelector('[data-delete-workspace]')?.addEventListener('click', async () => {
    if (!ws) return;
    const res = await callAppTool('harness_app_delete_workspace', { workspace_id: ws.id });
    if (res?.structuredContent) ingestPayload(res.structuredContent);
  });

  // Apple Sliding-Thumb Segmented Control (smooth spring glide without full DOM flash!)
  root.querySelectorAll('[data-bmc-lens]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLens = btn.getAttribute('data-bmc-lens') || 'all';
      if (state.bmcLens === nextLens) return;
      state.bmcLens = nextLens;
      state.hoveredBmcKey = null;
      root.querySelectorAll('[data-bmc-lens]').forEach((b) =>
        b.classList.toggle('is-active', b.getAttribute('data-bmc-lens') === nextLens)
      );
      syncAppleSegThumb(false);
      applyBmcHoverHighlight(root, stage, null);
    });
  });

  root.querySelectorAll('[data-bmc-key]').forEach((el) => {
    const key = el.getAttribute('data-bmc-key');
    el.addEventListener('mouseenter', () => applyBmcHoverHighlight(root, stage, key));
    el.addEventListener('mouseleave', () => applyBmcHoverHighlight(root, stage, null));
  });

  // Funnel Cognitive Research Loop interactive triggers
  root.querySelectorAll('[data-loop-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-loop-prompt');
      if (prompt) {
        sendToChat(`[Harness] 在阶段「${stage?.title || ''}」的认知补全闭环中：${prompt}`);
      }
    });
  });

  // Pivot Interactive Old-Paradigm Tension Dial (60fps native Apple slider fill + knob!)
  const tensionSlider = root.querySelector('[data-tension-slider]');
  if (tensionSlider) {
    tensionSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      state.tensionBias = val;
      tensionSlider.style.setProperty('--th-range-pct', `${val}%`);
      const leftPct = Math.max(20, Math.round(100 - val * 0.72));
      const rightPct = Math.max(20, Math.round(28 + val * 0.72));
      const leftFill = root.querySelector('[data-pressure-fill="left"]');
      const rightFill = root.querySelector('[data-pressure-fill="right"]');
      if (leftFill) leftFill.style.width = `${leftPct}%`;
      if (rightFill) rightFill.style.width = `${rightPct}%`;

      const leftPole = root.querySelector('[data-tension-pole="left"]');
      const rightPole = root.querySelector('[data-tension-pole="right"]');
      const leftHot = val <= 44;
      const rightHot = val >= 56;
      leftPole?.classList.toggle('is-hot', leftHot || !rightHot);
      rightPole?.classList.toggle('is-hot', rightHot || !leftHot);

      const readout = root.querySelector('[data-tension-readout]');
      if (readout) {
        const ll = tensionSlider.getAttribute('data-left-label') || '左侧';
        const lm = tensionSlider.getAttribute('data-left-metric') || '代价飙升';
        const rl = tensionSlider.getAttribute('data-right-label') || '右侧';
        const rm = tensionSlider.getAttribute('data-right-metric') || '风险失控';
        readout.textContent = leftHot
          ? `偏向「${ll}」：${lm}，依然无解`
          : rightHot
          ? `偏向「${rl}」：${rm}，依然无解`
          : '放在正中：左右两端同时拉扯无解 — 必须跳出旧前提';
      }
    });
  }

  // Top Stage Stepper
  root.querySelectorAll('[data-select-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-select-stage');
      if (!id) return;
      state.viewingStageId = id;
      state.selectedNodeId = null;
      state.hoveredNodeId = null;
      state.hoveredBmcKey = null;
      state.bmcLens = 'all';
      state.tensionBias = 50;
      state.dockExpanded = false;
      if (state.drawer === 'node') state.drawer = null;
      render();
      if (ws) {
        callAppTool('harness_app_select_stage', { workspace_id: ws.id, stage_id: id });
      }
    });
  });

  root.querySelectorAll('[data-toggle-dock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dockExpanded = !state.dockExpanded;
      render();
      if (state.dockExpanded) {
        setTimeout(() => root.querySelector('[data-custom-decision-input]')?.focus(), 40);
      }
    });
  });

  root.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.drawer = btn.getAttribute('data-open-drawer');
      render();
    });
  });
  root.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target !== el && !el.matches('button')) return;
      state.drawer = null;
      render();
    });
  });
  root.querySelector('[data-drawer-panel]')?.addEventListener('click', (e) => e.stopPropagation());

  root.querySelector('[data-dismiss-toast]')?.addEventListener('click', () => {
    state.toast = null;
    render();
  });

  root.querySelector('[data-jump-stage]')?.addEventListener('click', (e) => {
    const title = e.currentTarget.getAttribute('data-jump-stage');
    sendToChat(
      `[Harness] 我想直接跳到阶段「${title}」讨论。前面未敲定的细节请你先按合理默认假设补全并标为“AI 暂定”，直接解锁并更新本阶段视图。`
    );
  });

  root.querySelectorAll('[data-decision-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-decision-pick');
      const summary = btn.getAttribute('data-decision-summary');
      state.dockExpanded = false;
      sendToChat(
        `[Harness] 在阶段「${stage?.title || ''}」的取舍中，我选择：【${label}】${
          summary ? `（${summary}）` : ''
        }。请记录决策、点亮当前阶段并更新框架图，引导我进入下一个关键问题。`
      );
    });
  });

  root.querySelector('[data-decision-skip]')?.addEventListener('click', (e) => {
    const skipLabel = e.currentTarget.getAttribute('data-decision-skip');
    state.dockExpanded = false;
    sendToChat(
      `[Harness] 在阶段「${stage?.title || ''}」我选择「${skipLabel}」。请你记录默认假设到“暂定假设”清单并直接解锁推进下一阶段。`
    );
  });

  const customInput = root.querySelector('[data-custom-decision-input]');
  const sendCustomDecision = () => {
    const val = customInput?.value?.trim();
    if (!val) return customInput?.focus();
    state.dockExpanded = false;
    sendToChat(
      `[Harness] 在阶段「${stage?.title || ''}」我有自己的思考/前提：${val}。请基于我的判断评估权衡并更新右侧框架图。`
    );
  };
  root.querySelector('[data-custom-decision-send]')?.addEventListener('click', sendCustomDecision);
  customInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendCustomDecision();
    }
  });

  root.querySelectorAll('[data-pick-tradeoff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-pick-label');
      sendToChat(
        `[Harness] 在「${stage?.title || ''}」路线对比中，我拍板选择【${label}】。请记入决策账本、点亮进度，并更新下一阶段视图。`
      );
    });
  });

  root.querySelectorAll('[data-challenge-tradeoff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-challenge-tradeoff');
      sendToChat(
        `[Harness] 针对路线【${label}】，请帮我深挖它最容易踩的 2~3 个工程大坑和隐藏代价。`
      );
    });
  });

  const customTradeInput = root.querySelector('[data-custom-tradeoff-input]');
  const sendCustomTrade = () => {
    const val = customTradeInput?.value?.trim();
    if (!val) return customTradeInput?.focus();
    sendToChat(
      `[Harness] 在「${stage?.title || ''}」路线对比中，我想提出自己的思路/前提：${val}。请纳入对比并推演影响。`
    );
    customTradeInput.value = '';
  };
  root.querySelector('[data-custom-tradeoff-send]')?.addEventListener('click', sendCustomTrade);
  customTradeInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendCustomTrade();
    }
  });

  root.querySelectorAll('[data-tree-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-tree-toggle');
      if (state.collapsedTreeNodes.has(id)) state.collapsedTreeNodes.delete(id);
      else state.collapsedTreeNodes.add(id);
      render();
    });
  });

  root.querySelectorAll('[data-arch-node]').forEach((el) => {
    const id = el.getAttribute('data-arch-node');
    el.addEventListener('mouseenter', () => applyArchHoverHighlight(root, stage, id));
    el.addEventListener('mouseleave', () => applyArchHoverHighlight(root, stage, null));
  });

  root.querySelectorAll('[data-node-id]').forEach((el) => {
    const open = () => {
      state.selectedNodeId = el.getAttribute('data-node-id');
      state.drawer = 'node';
      render();
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  root.querySelector('[data-save-note]')?.addEventListener('click', async (e) => {
    const targetId = e.currentTarget.getAttribute('data-save-note');
    const ta = root.querySelector('[data-node-note-input]');
    const note = ta ? ta.value : '';
    if (!ws) return;
    ws.notes = ws.notes || {};
    if (note.trim()) ws.notes[targetId] = note.trim();
    else delete ws.notes[targetId];
    await callAppTool('harness_app_save_note', { workspace_id: ws.id, target_id: targetId, note });
    showToast('思考笔记已保存', 2200);
  });

  root.querySelector('[data-node-deepdive]')?.addEventListener('click', (e) => {
    const title = e.currentTarget.getAttribute('data-node-deepdive');
    state.drawer = null;
    render();
    if (isDiscoveryMode(ws)) {
      sendToChat(
        `[Harness] 请作为研究伙伴（不要直接替我出点子或下结论），针对阶段「${stage?.title || ''}」中的【${title}】，补充真实的学术研究、一线案例、量化数据与现实约束，帮我更新理解并刷新右侧画布。`
      );
    } else {
      sendToChat(
        `[Harness] 请针对「${stage?.title || ''}」中的模块【${title}】做深入拆解：核心边界、接口与关键权衡是什么？如需拍板请给出选项并更新画布。`
      );
    }
  });

  root.querySelector('[data-node-challenge]')?.addEventListener('click', (e) => {
    const title = e.currentTarget.getAttribute('data-node-challenge');
    state.drawer = null;
    render();
    if (isDiscoveryMode(ws)) {
      sendToChat(
        `[Harness] 请对阶段「${stage?.title || ''}」中的【${title}】做反证检验：它依赖哪些尚未证实的前提？有哪些真实事实或反例可能推翻这个判断？`
      );
    } else {
      sendToChat(
        `[Harness] 我对「${stage?.title || ''}」中的【${title}】有疑虑：若推翻或简化这块，有哪些替代方案？会波及哪些关联模块？`
      );
    }
  });

  root.querySelector('[data-node-attach]')?.addEventListener('click', (e) => {
    const nodeId = e.currentTarget.getAttribute('data-node-attach');
    const node = findNodeInStage(stage, nodeId);
    if (node) attachNodeContext(stage, node);
  });

  root.querySelectorAll('[data-confirm-asm]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const asmId = btn.getAttribute('data-confirm-asm');
      if (!ws) return;
      const res = await callAppTool('harness_app_confirm_assumption', {
        workspace_id: ws.id,
        assumption_id: asmId,
      });
      if (res?.structuredContent) ingestPayload(res.structuredContent);
    });
  });

  root.querySelectorAll('[data-revise-asm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-revise-asm');
      state.drawer = null;
      render();
      sendToChat(
        `[Harness] 我想修改 AI 暂定假设：【${title}】。请告诉我改掉它会影响哪些阶段和模块，并给出替代前提让我拍板。`
      );
    });
  });

  root.querySelectorAll('[data-revisit-decision]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-revisit-decision');
      state.drawer = null;
      render();
      sendToChat(
        `[Harness] 我想重新审视之前拍板的决策：【${title}】。请帮我对比如果改选其他路线，当前架构哪些模块需要联动调整。`
      );
    });
  });

  root.querySelector('[data-stage-review]')?.addEventListener('click', (e) => {
    const title = e.currentTarget.getAttribute('data-stage-review');
    if (isDiscoveryMode(ws)) {
      sendToChat(
        `[Harness] 请作为研究伙伴审视阶段「${title}」：我目前的推导依赖哪些尚未证实的前提？有哪些现实事实或反例可能推翻当前判断？`
      );
    } else {
      sendToChat(
        `[Harness] 请以资深架构师视角对阶段「${title}」挑刺：还有哪些盲区、隐藏假设或潜在单点风险？`
      );
    }
  });

  root.querySelector('[data-stage-next]')?.addEventListener('click', (e) => {
    const title = e.currentTarget.getAttribute('data-stage-next');
    if (isDiscoveryMode(ws)) {
      sendToChat(
        `[Harness] 阶段「${title}」的现实证据与判断已基本厘清，请基于当前因果链路提出下一个关键追问或现实输入，准备点亮进度并解锁下一阶段。`
      );
    } else {
      sendToChat(
        `[Harness] 阶段「${title}」基本清楚了，请你主动抛出下一个最有杠杆的工程取舍问题，准备点亮进度并解锁下一阶段。`
      );
    }
  });
}

// ---------------- Keyboard-First Navigation (Linear / Raycast DNA) ----------------
document.addEventListener('keydown', (e) => {
  const tag = (e.target?.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

  if (e.key === 'Escape') {
    if (state.drawer) {
      state.drawer = null;
      render();
      return;
    }
    if (state.dockExpanded) {
      state.dockExpanded = false;
      render();
      return;
    }
  }

  if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;
  const ws = state.workspace;
  if (!ws || !ws.stages?.length || state.showWelcome) return;

  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const curIdx = ws.stages.findIndex((s) => s.id === state.viewingStageId);
    const nextIdx =
      e.key === 'ArrowRight'
        ? Math.min(ws.stages.length - 1, Math.max(0, curIdx) + 1)
        : Math.max(0, (curIdx === -1 ? 0 : curIdx) - 1);
    const target = ws.stages[nextIdx];
    if (target && target.id !== state.viewingStageId) {
      e.preventDefault();
      state.viewingStageId = target.id;
      state.selectedNodeId = null;
      state.hoveredBmcKey = null;
      state.bmcLens = 'all';
      state.tensionBias = 50;
      if (state.drawer === 'node') state.drawer = null;
      render();
      callAppTool('harness_app_select_stage', { workspace_id: ws.id, stage_id: target.id });
    }
    return;
  }

  const stage = getViewingStage();
  if (stage?.diagram?.type === 'bmc' && ['1', '2', '3', '4'].includes(e.key)) {
    const map = { '1': 'all', '2': 'cash', '3': 'supply', '4': 'demand' };
    const nextLens = map[e.key];
    state.bmcLens = nextLens;
    state.hoveredBmcKey = null;
    const root = document.getElementById('app');
    if (root) {
      root.querySelectorAll('[data-bmc-lens]').forEach((b) =>
        b.classList.toggle('is-active', b.getAttribute('data-bmc-lens') === nextLens)
      );
      syncAppleSegThumb(false);
      applyBmcHoverHighlight(root, stage, null);
    }
  }
});

// ---------------- Bootstrap ----------------

app.ontoolinput = () => {};
app.ontoolresult = (result) => {
  if (result?.structuredContent) ingestPayload(result.structuredContent, true);
};
app.onhostcontextchanged = (ctx) => applyTheme(ctx);

async function init() {
  try {
    await app.connect();
    state.connected = true;
    state.caps = app.getHostCapabilities() || {};
    applyTheme(app.getHostContext());

    setTimeout(async () => {
      if (!state.workspace) {
        const res = await callAppTool('harness_app_get_workspace', {});
        if (res?.structuredContent) ingestPayload(res.structuredContent, false);
        else render();
      }
    }, 250);
  } catch (err) {
    console.error('[thinking-harness] connect error:', err);
    const root = document.getElementById('app');
    if (root) {
      root.innerHTML = `<div class="th-welcome"><div class="th-block warn">连接宿主失败：${esc(
        err?.message || String(err)
      )}</div></div>`;
    }
  }
}

init();
