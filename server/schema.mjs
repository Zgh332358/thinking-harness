// Schema normalization and stage-progression helpers for Thinking Harness v0.3.0

export const DIAGRAM_TYPES = [
  'criteria',
  'tradeoff',
  'architecture',
  'flowchart',
  'tree',
  'funnel',
  'pivot',
  'bmc',
];

export const STAGE_STATUSES = ['completed', 'active', 'unlocked', 'locked'];
export const NODE_STATUSES = ['decided', 'assumed', 'open', 'draft', 'risk'];
export const WORKSPACE_MODES = ['engineering', 'discovery', 'general'];

export const BMC_BLOCK_DEFS = [
  { key: 'partners', code: 'KP', title: '重要合作', zone: 'supply', hint: '谁帮我们一起完成关键环节？' },
  { key: 'activities', code: 'KA', title: '关键活动', zone: 'supply', hint: '必须做对的核心动作是什么？' },
  { key: 'resources', code: 'KR', title: '核心资源', zone: 'supply', hint: '撑起这套模式最关键的资产/能力？' },
  { key: 'value', code: 'VP', title: '核心价值', zone: 'value', hint: '到底帮客户解决了什么真问题？' },
  { key: 'relationships', code: 'CR', title: '客户关系', zone: 'demand', hint: '靠什么建立信任并持续留存？' },
  { key: 'channels', code: 'CH', title: '触达渠道', zone: 'demand', hint: '价值通过什么路径送到客户手里？' },
  { key: 'segments', code: 'SEG', title: '目标客户', zone: 'demand', hint: '谁是受益方？谁是真正掏钱的人？' },
  { key: 'cost', code: 'COST', title: '成本结构', zone: 'money_out', hint: '钱怎么出：最大的固定与变动开销？' },
  { key: 'revenue', code: 'REV', title: '收入来源', zone: 'money_in', hint: '钱怎么进：谁为什么、按什么方式付钱？' },
];

const BMC_KEY_ALIASES = {
  partners: 'partners',
  kp: 'partners',
  key_partners: 'partners',
  keypartners: 'partners',
  合作: 'partners',
  重要合作: 'partners',

  activities: 'activities',
  ka: 'activities',
  key_activities: 'activities',
  keyactivities: 'activities',
  活动: 'activities',
  关键活动: 'activities',

  resources: 'resources',
  kr: 'resources',
  key_resources: 'resources',
  keyresources: 'resources',
  资源: 'resources',
  核心资源: 'resources',

  value: 'value',
  vp: 'value',
  value_proposition: 'value',
  value_propositions: 'value',
  valueproposition: 'value',
  价值: 'value',
  核心价值: 'value',

  relationships: 'relationships',
  cr: 'relationships',
  customer_relationships: 'relationships',
  customerrelationships: 'relationships',
  关系: 'relationships',
  客户关系: 'relationships',

  channels: 'channels',
  ch: 'channels',
  渠道: 'channels',
  触达渠道: 'channels',

  segments: 'segments',
  seg: 'segments',
  customers: 'segments',
  customer_segments: 'segments',
  customersegments: 'segments',
  客户: 'segments',
  目标客户: 'segments',

  cost: 'cost',
  costs: 'cost',
  cs: 'cost',
  cost_structure: 'cost',
  coststructure: 'cost',
  成本: 'cost',
  成本结构: 'cost',
  钱怎么出: 'cost',

  revenue: 'revenue',
  revenues: 'revenue',
  rev: 'revenue',
  rs: 'revenue',
  revenue_streams: 'revenue',
  revenuestreams: 'revenue',
  收入: 'revenue',
  收入来源: 'revenue',
  钱怎么进: 'revenue',
};

export function slugifyId(input, fallback = 'workspace') {
  const raw = String(input || '').trim().toLowerCase();
  const cleaned = raw
    .replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || `${fallback}-${Date.now().toString(36)}`;
}

function normalizeStatus(raw, fallback = 'open') {
  return NODE_STATUSES.includes(raw) ? raw : fallback;
}

function normalizeMetrics(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(Boolean)
    .slice(0, 4)
    .map((m) => {
      if (typeof m === 'string') {
        return { value: m, label: '' };
      }
      return {
        value: String(m?.value ?? m?.stat ?? ''),
        label: String(m?.label ?? m?.name ?? ''),
      };
    })
    .filter((m) => m.value || m.label);
}

function normalizeFunnel(base, diagram) {
  const framingRaw = diagram.framing && typeof diagram.framing === 'object' ? diagram.framing : null;
  const framing = framingRaw
    ? {
        direction: framingRaw.direction === 'bottom-up' ? 'bottom-up' : 'top-down',
        startLabel: String(framingRaw.startLabel || '世界观起点'),
        startStatement: String(framingRaw.startStatement || framingRaw.worldview || ''),
        antiPattern: String(framingRaw.antiPattern || ''),
      }
    : null;

  const steps = Array.isArray(diagram.steps)
    ? diagram.steps.map((st, idx) => {
        const evRaw = st?.evidence && typeof st.evidence === 'object' ? st.evidence : null;
        const evidence =
          evRaw &&
          (evRaw.source ||
            evRaw.finding ||
            evRaw.summary ||
            (Array.isArray(evRaw.metrics) && evRaw.metrics.length > 0))
            ? {
                badge: String(evRaw.badge || `Reality Input ${String(idx).padStart(2, '0')}`),
                source: String(evRaw.source || ''),
                metrics: normalizeMetrics(evRaw.metrics),
                finding: String(evRaw.finding || evRaw.summary || ''),
              }
            : null;

        return {
          id: String(st?.id || `funnel-${idx + 1}`),
          layer: String(st?.layer || st?.tag || `0${idx + 1} 推导`),
          question: String(st?.question || st?.title || st?.label || `步骤 ${idx + 1}`),
          detail: String(st?.detail || st?.subtitle || ''),
          trigger: String(st?.trigger || st?.connector || ''),
          status: normalizeStatus(st?.status, idx === 0 ? 'decided' : 'open'),
          evidence,
          gap: String(st?.gap || st?.nextQuestion || ''),
          rationale: String(st?.rationale || ''),
          assumptionNote: String(st?.assumptionNote || ''),
        };
      })
    : [];

  const loopRaw = diagram.loopCycle && typeof diagram.loopCycle === 'object' ? diagram.loopCycle : null;
  const validPhases = ['wonder', 'think', 'gaps', 'explore', 'update'];
  const loopCycle = loopRaw
    ? {
        activePhase: validPhases.includes(loopRaw.activePhase) ? loopRaw.activePhase : 'explore',
        round: Number.isFinite(Number(loopRaw.round)) ? Number(loopRaw.round) : null,
        note: String(loopRaw.note || ''),
      }
    : null;

  return { ...base, framing, steps, loopCycle };
}

function normalizePivot(base, diagram) {
  const naiveRaw =
    diagram.naiveAttempt && typeof diagram.naiveAttempt === 'object' ? diagram.naiveAttempt : null;
  const naiveAttempt = naiveRaw
    ? {
        id: String(naiveRaw.id || 'pivot-naive'),
        title: String(naiveRaw.title || naiveRaw.attempt || '直觉方案'),
        constraint: String(naiveRaw.constraint || naiveRaw.realityWall || ''),
        metric: String(naiveRaw.metric || ''),
        status: normalizeStatus(naiveRaw.status, 'decided'),
        rationale: String(naiveRaw.rationale || ''),
        assumptionNote: String(naiveRaw.assumptionNote || ''),
      }
    : null;

  const tensionRaw = diagram.tension && typeof diagram.tension === 'object' ? diagram.tension : null;
  const normPole = (p, fallbackId, fallbackLabel, fallbackSeverity) =>
    p && typeof p === 'object'
      ? {
          id: String(p.id || fallbackId),
          label: String(p.label || p.title || fallbackLabel),
          metric: String(p.metric || ''),
          detail: String(p.detail || p.consequence || ''),
          severity: p.severity === 'warn' ? 'warn' : fallbackSeverity,
          status: normalizeStatus(p.status, 'risk'),
          rationale: String(p.rationale || ''),
          assumptionNote: String(p.assumptionNote || ''),
        }
      : null;

  const tension = tensionRaw
    ? {
        id: String(tensionRaw.id || 'pivot-tension'),
        title: String(tensionRaw.title || '底层不可调和矛盾'),
        summary: String(tensionRaw.summary || ''),
        leftPole: normPole(tensionRaw.leftPole || tensionRaw.left, 'pivot-left', '极点 A', 'warn'),
        rightPole: normPole(tensionRaw.rightPole || tensionRaw.right, 'pivot-right', '极点 B', 'risk'),
      }
    : null;

  const shiftRaw = diagram.shift && typeof diagram.shift === 'object' ? diagram.shift : null;
  const shift = shiftRaw
    ? {
        id: String(shiftRaw.id || 'pivot-shift'),
        badge: String(shiftRaw.badge || '核心范式重构'),
        fromLabel: String(shiftRaw.fromLabel || shiftRaw.from || '旧前提'),
        fromDetail: String(shiftRaw.fromDetail || ''),
        toLabel: String(shiftRaw.toLabel || shiftRaw.to || '新前提'),
        toDetail: String(shiftRaw.toDetail || ''),
        status: normalizeStatus(shiftRaw.status, 'open'),
        rationale: String(shiftRaw.rationale || ''),
        assumptionNote: String(shiftRaw.assumptionNote || ''),
      }
    : null;

  const hypRaw = diagram.hypothesis && typeof diagram.hypothesis === 'object' ? diagram.hypothesis : null;
  const hypothesis = hypRaw
    ? {
        id: String(hypRaw.id || 'pivot-hypothesis'),
        title: String(hypRaw.title || '系统级核心假设'),
        statement: String(hypRaw.statement || hypRaw.detail || ''),
        status: normalizeStatus(hypRaw.status, 'open'),
        rationale: String(hypRaw.rationale || ''),
        assumptionNote: String(hypRaw.assumptionNote || ''),
      }
    : null;

  const crossRaw =
    diagram.crossDomain && typeof diagram.crossDomain === 'object' ? diagram.crossDomain : null;
  const crossDomain = crossRaw
    ? {
        id: String(crossRaw.id || 'pivot-cross'),
        title: String(crossRaw.title || '跨行业能力迁移'),
        fromDomain: String(crossRaw.fromDomain || crossRaw.source || ''),
        capability: String(crossRaw.capability || crossRaw.detail || ''),
        toDomain: String(crossRaw.toDomain || crossRaw.target || ''),
        status: normalizeStatus(crossRaw.status, 'assumed'),
        rationale: String(crossRaw.rationale || ''),
        assumptionNote: String(crossRaw.assumptionNote || ''),
      }
    : null;

  return { ...base, naiveAttempt, tension, shift, hypothesis, crossDomain };
}

function resolveBmcKey(rawKey) {
  const k = String(rawKey || '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
  return BMC_KEY_ALIASES[k] || BMC_KEY_ALIASES[String(rawKey || '').trim()] || null;
}

function normalizeBmc(base, diagram) {
  const rawMap = new Map();

  if (Array.isArray(diagram.blocks)) {
    for (const b of diagram.blocks) {
      if (!b || typeof b !== 'object') continue;
      const canonical = resolveBmcKey(b.key || b.code || b.id || b.title);
      if (canonical) rawMap.set(canonical, b);
    }
  } else if (diagram.blocks && typeof diagram.blocks === 'object') {
    for (const [k, v] of Object.entries(diagram.blocks)) {
      const canonical = resolveBmcKey(k);
      if (canonical && v && typeof v === 'object') rawMap.set(canonical, v);
    }
  }

  const blocks = {};
  for (const def of BMC_BLOCK_DEFS) {
    const src = rawMap.get(def.key);
    const items = Array.isArray(src?.items)
      ? src.items.map(String).filter(Boolean)
      : src?.detail
      ? [String(src.detail)]
      : [];
    const summary = String(src?.summary || '');
    const hasContent = items.length > 0 || Boolean(summary);
    blocks[def.key] = {
      id: String(src?.id || `bmc-${def.code.toLowerCase()}`),
      key: def.key,
      code: def.code,
      title: String(src?.title || def.title),
      zone: def.zone,
      hint: def.hint,
      items,
      summary,
      status: normalizeStatus(src?.status, hasContent ? 'open' : 'draft'),
      rationale: String(src?.rationale || ''),
      assumptionNote: String(src?.assumptionNote || ''),
    };
  }

  const viabRaw = diagram.viability && typeof diagram.viability === 'object' ? diagram.viability : null;
  const viability = viabRaw
    ? {
        id: String(viabRaw.id || 'bmc-viability'),
        moneyIn: String(viabRaw.moneyIn || viabRaw.revenueSummary || ''),
        moneyOut: String(viabRaw.moneyOut || viabRaw.costSummary || ''),
        verdict: String(viabRaw.verdict || viabRaw.conclusion || ''),
        status: normalizeStatus(viabRaw.status, 'open'),
        rationale: String(viabRaw.rationale || ''),
        assumptionNote: String(viabRaw.assumptionNote || ''),
      }
    : null;

  return {
    ...base,
    subject: String(diagram.subject || ''),
    blocks,
    viability,
  };
}

export function normalizeDiagram(diagram, stageTitle = '当前视图') {
  if (!diagram || typeof diagram !== 'object') {
    return {
      type: 'criteria',
      title: stageTitle,
      summary: '等待模型填充该阶段的可视化框架，或点击下方按钮直接推进。',
      groups: [],
    };
  }

  const rawType = String(diagram.type || 'criteria').toLowerCase();
  const type = DIAGRAM_TYPES.includes(rawType) ? rawType : 'criteria';
  const base = {
    type,
    title: String(diagram.title || stageTitle),
    summary: String(diagram.summary || ''),
  };

  if (type === 'criteria') {
    const groups = Array.isArray(diagram.groups)
      ? diagram.groups.map((g, gi) => ({
          id: String(g?.id || `grp-${gi + 1}`),
          title: String(g?.title || `维度 ${gi + 1}`),
          badge: g?.badge ? String(g.badge) : '',
          items: Array.isArray(g?.items)
            ? g.items.map((it, ii) => ({
                id: String(it?.id || `item-${gi + 1}-${ii + 1}`),
                label: String(it?.label || it?.title || '未命名条目'),
                detail: String(it?.detail || it?.subtitle || ''),
                status: normalizeStatus(it?.status, 'open'),
                priority: it?.priority ? String(it.priority) : '',
                rationale: it?.rationale ? String(it.rationale) : '',
                assumptionNote: it?.assumptionNote ? String(it.assumptionNote) : '',
              }))
            : [],
        }))
      : [];
    return { ...base, groups };
  }

  if (type === 'tradeoff') {
    const options = Array.isArray(diagram.options)
      ? diagram.options.map((opt, oi) => ({
          id: String(opt?.id || `opt-${oi + 1}`),
          title: String(opt?.title || opt?.label || `方案 ${oi + 1}`),
          tagline: String(opt?.tagline || opt?.summary || ''),
          recommended: Boolean(opt?.recommended),
          selected: Boolean(opt?.selected),
          scores: opt?.scores && typeof opt.scores === 'object' ? opt.scores : {},
          pros: Array.isArray(opt?.pros) ? opt.pros.map(String) : [],
          cons: Array.isArray(opt?.cons) ? opt.cons.map(String) : [],
          downstreamImpact: String(opt?.downstreamImpact || ''),
          rationale: String(opt?.rationale || ''),
        }))
      : [];
    return {
      ...base,
      question: String(diagram.question || ''),
      whyItMatters: String(diagram.whyItMatters || ''),
      criteriaLabels: Array.isArray(diagram.criteriaLabels)
        ? diagram.criteriaLabels.map(String)
        : [],
      options,
    };
  }

  if (type === 'architecture') {
    const layers = Array.isArray(diagram.layers)
      ? diagram.layers.map((layer, li) => ({
          id: String(layer?.id || `layer-${li + 1}`),
          name: String(layer?.name || layer?.title || `层级 ${li + 1}`),
          subtitle: String(layer?.subtitle || ''),
          tone: ['primary', 'info', 'success', 'warning', 'neutral'].includes(layer?.tone)
            ? layer.tone
            : 'neutral',
          nodes: Array.isArray(layer?.nodes)
            ? layer.nodes.map((n, ni) => ({
                id: String(n?.id || `node-${li + 1}-${ni + 1}`),
                title: String(n?.title || n?.label || '未命名模块'),
                role: String(n?.role || n?.subtitle || ''),
                status: normalizeStatus(n?.status, 'draft'),
                tags: Array.isArray(n?.tags) ? n.tags.map(String).slice(0, 5) : [],
                rationale: String(n?.rationale || ''),
                assumptionNote: String(n?.assumptionNote || ''),
              }))
            : [],
        }))
      : [];
    const connections = Array.isArray(diagram.connections)
      ? diagram.connections
          .filter((c) => c && c.from && c.to)
          .map((c) => ({
            from: String(c.from),
            to: String(c.to),
            label: c.label ? String(c.label) : '',
            style: c.style === 'dashed' ? 'dashed' : 'solid',
          }))
      : [];
    return { ...base, layers, connections };
  }

  if (type === 'flowchart') {
    const nodes = Array.isArray(diagram.nodes)
      ? diagram.nodes.map((n, ni) => ({
          id: String(n?.id || `fn-${ni + 1}`),
          title: String(n?.title || n?.label || `步骤 ${ni + 1}`),
          subtitle: String(n?.subtitle || n?.role || ''),
          kind: ['start', 'process', 'decision', 'guard', 'end'].includes(n?.kind)
            ? n.kind
            : 'process',
          status: normalizeStatus(n?.status, 'decided'),
          rationale: String(n?.rationale || ''),
          assumptionNote: String(n?.assumptionNote || ''),
        }))
      : [];
    const edges = Array.isArray(diagram.edges)
      ? diagram.edges
          .filter((e) => e && e.from && e.to)
          .map((e) => ({
            from: String(e.from),
            to: String(e.to),
            label: e.label ? String(e.label) : '',
            style: ['solid', 'dashed', 'loop'].includes(e.style) ? e.style : 'solid',
          }))
      : [];
    return {
      ...base,
      direction: diagram.direction === 'LR' ? 'LR' : 'TB',
      nodes,
      edges,
    };
  }

  if (type === 'tree') {
    const normalizeNode = (n, path) => ({
      id: String(n?.id || `tree-${path}`),
      title: String(n?.title || n?.label || '节点'),
      subtitle: String(n?.subtitle || ''),
      status: normalizeStatus(n?.status, 'open'),
      rationale: String(n?.rationale || ''),
      assumptionNote: String(n?.assumptionNote || ''),
      children: Array.isArray(n?.children)
        ? n.children.map((c, idx) => normalizeNode(c, `${path}-${idx + 1}`))
        : [],
    });
    const root = diagram.root ? normalizeNode(diagram.root, 'root') : null;
    return { ...base, root };
  }

  if (type === 'funnel') {
    return normalizeFunnel(base, diagram);
  }

  if (type === 'pivot') {
    return normalizePivot(base, diagram);
  }

  if (type === 'bmc') {
    return normalizeBmc(base, diagram);
  }

  return base;
}

export function normalizeDecisionPrompt(prompt) {
  if (!prompt || typeof prompt !== 'object') return null;
  const question = String(prompt.question || '').trim();
  if (!question) return null;
  return {
    id: String(prompt.id || `dp-${Date.now().toString(36)}`),
    title: String(prompt.title || '当前关键取舍'),
    question,
    whyItMatters: String(prompt.whyItMatters || ''),
    allowSkip: prompt.allowSkip !== false,
    skipLabel: String(prompt.skipLabel || '先跳过，按 AI 默认假设继续'),
    options: Array.isArray(prompt.options)
      ? prompt.options.map((opt, idx) => ({
          id: String(opt?.id || `o-${idx + 1}`),
          label: String(opt?.label || opt?.title || `选项 ${idx + 1}`),
          summary: String(opt?.summary || ''),
          tag: opt?.tag ? String(opt.tag) : '',
          recommended: Boolean(opt?.recommended),
          tradeOffHint: opt?.tradeOffHint ? String(opt.tradeOffHint) : '',
        }))
      : [],
  };
}

function inferWorkspaceMode(rawMode, baseMode, stages) {
  if (WORKSPACE_MODES.includes(rawMode)) return rawMode;
  const hasDiscoveryDiagram = stages.some((s) =>
    ['funnel', 'pivot', 'bmc'].includes(s.diagram?.type)
  );
  if (hasDiscoveryDiagram) return 'discovery';
  if (WORKSPACE_MODES.includes(baseMode)) return baseMode;
  return 'engineering';
}

export function normalizeWorkspace(input, existing = null) {
  const now = new Date().toISOString();
  const base = existing ? structuredClone(existing) : null;
  const id = slugifyId(input?.id || base?.id || input?.title || 'thinking-map');

  const rawStages = Array.isArray(input?.stages)
    ? input.stages
    : base?.stages || [];

  const stages = rawStages.map((s, idx) => {
    const stageId = String(s?.id || `stage-${idx + 1}`);
    const title = String(s?.title || `阶段 ${idx + 1}`);
    const status = STAGE_STATUSES.includes(s?.status)
      ? s.status
      : idx === 0
      ? 'active'
      : 'locked';
    return {
      id: stageId,
      index: idx + 1,
      title,
      subtitle: String(s?.subtitle || ''),
      goal: String(s?.goal || ''),
      logicBridge: String(s?.logicBridge || s?.derivedFrom || ''),
      status,
      diagram: normalizeDiagram(s?.diagram, title),
      decisionPrompt: normalizeDecisionPrompt(s?.decisionPrompt),
    };
  });

  const decisions = Array.isArray(input?.decisions)
    ? input.decisions.map((d, idx) => ({
        id: String(d?.id || `dec-${idx + 1}`),
        stageId: String(d?.stageId || stages[0]?.id || 'stage-1'),
        title: String(d?.title || '关键决策'),
        chosen: String(d?.chosen || ''),
        rejected: Array.isArray(d?.rejected) ? d.rejected.map(String) : [],
        rationale: String(d?.rationale || ''),
        timestamp: String(d?.timestamp || now),
      }))
    : base?.decisions || [];

  const assumptions = Array.isArray(input?.assumptions)
    ? input.assumptions.map((a, idx) => ({
        id: String(a?.id || `asm-${idx + 1}`),
        stageId: String(a?.stageId || stages[0]?.id || 'stage-1'),
        nodeId: a?.nodeId ? String(a.nodeId) : '',
        title: String(a?.title || 'AI 暂定假设'),
        detail: String(a?.detail || ''),
        impact: String(a?.impact || ''),
        status: ['assumed', 'confirmed', 'revised'].includes(a?.status)
          ? a.status
          : 'assumed',
      }))
    : base?.assumptions || [];

  const requestedActive = input?.activeStageId || base?.activeStageId;
  const activeStage =
    stages.find((s) => s.id === requestedActive) ||
    stages.find((s) => s.status === 'active') ||
    stages[0];

  const mode = inferWorkspaceMode(input?.mode, base?.mode, stages);

  return {
    id,
    title: String(input?.title || base?.title || '未命名思考框架'),
    mode,
    domain: String(
      input?.domain ||
        base?.domain ||
        (mode === 'discovery' ? '现实驱动创新探索' : '工程架构与决策')
    ),
    summary: String(input?.summary || base?.summary || ''),
    activeStageId: activeStage ? activeStage.id : '',
    stages,
    decisions,
    assumptions,
    notes: { ...(base?.notes || {}), ...(input?.notes || {}) },
    updatedAt: now,
    version: (base?.version || 0) + 1,
    isDemo: Boolean(input?.isDemo ?? base?.isDemo ?? false),
  };
}

export function computeWorkspaceStats(ws) {
  const totalStages = ws.stages.length;
  const completedStages = ws.stages.filter((s) => s.status === 'completed').length;
  const openAssumptions = ws.assumptions.filter((a) => a.status === 'assumed').length;
  const decisionCount = ws.decisions.length;
  return {
    totalStages,
    completedStages,
    progressPct: totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0,
    openAssumptions,
    decisionCount,
  };
}
