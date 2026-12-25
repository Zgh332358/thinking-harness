#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  normalizeWorkspace,
  normalizeDiagram,
  normalizeDecisionPrompt,
  computeWorkspaceStats,
  slugifyId,
  STAGE_STATUSES,
  WORKSPACE_MODES,
} from './schema.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, '..');

const APP_URI = 'ui://thinking-harness/app.html';
const APP_MIME = 'text/html;profile=mcp-app';

function parseDataDir() {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith('--data-dir=')) {
      return arg.slice('--data-dir='.length);
    }
  }
  const idx = process.argv.indexOf('--data-dir');
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  if (process.env.THINKING_HARNESS_DATA_DIR) {
    return process.env.THINKING_HARNESS_DATA_DIR;
  }
  return path.join(PLUGIN_ROOT, '.data');
}

const DATA_DIR = parseDataDir();
const WORKSPACES_DIR = path.join(DATA_DIR, 'workspaces');
const INDEX_FILE = path.join(DATA_DIR, 'index.json');

function ensureStorage() {
  fs.mkdirSync(WORKSPACES_DIR, { recursive: true });
}

function readIndex() {
  ensureStorage();
  if (!fs.existsSync(INDEX_FILE)) {
    return { lastWorkspaceId: null };
  }
  try {
    return JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  } catch {
    return { lastWorkspaceId: null };
  }
}

function writeIndex(indexData) {
  ensureStorage();
  fs.writeFileSync(INDEX_FILE, JSON.stringify(indexData, null, 2), 'utf8');
}

function workspacePath(id) {
  return path.join(WORKSPACES_DIR, `${slugifyId(id)}.json`);
}

function loadWorkspace(id) {
  if (!id) return null;
  const p = workspacePath(id);
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

function saveWorkspace(ws) {
  ensureStorage();
  const p = workspacePath(ws.id);
  fs.writeFileSync(p, JSON.stringify(ws, null, 2), 'utf8');
  const idx = readIndex();
  idx.lastWorkspaceId = ws.id;
  writeIndex(idx);
  return ws;
}

function listWorkspaceSummaries() {
  ensureStorage();
  const files = fs.readdirSync(WORKSPACES_DIR).filter((f) => f.endsWith('.json'));
  const items = [];
  for (const file of files) {
    try {
      const ws = JSON.parse(fs.readFileSync(path.join(WORKSPACES_DIR, file), 'utf8'));
      const stats = computeWorkspaceStats(ws);
      items.push({
        id: ws.id,
        title: ws.title,
        mode: ws.mode || 'engineering',
        domain: ws.domain || '',
        updatedAt: ws.updatedAt || '',
        ...stats,
      });
    } catch {
      // skip corrupt files
    }
  }
  items.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return items;
}

function deleteWorkspace(id) {
  if (!id) return;
  const p = workspacePath(id);
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
  }
  const idx = readIndex();
  if (idx.lastWorkspaceId === id) {
    const remaining = listWorkspaceSummaries();
    idx.lastWorkspaceId = remaining[0]?.id || null;
    writeIndex(idx);
  }
}

function getActiveOrDefaultWorkspace(requestedId = null) {
  if (requestedId) {
    const found = loadWorkspace(requestedId);
    if (found) return found;
  }
  const idx = readIndex();
  if (idx.lastWorkspaceId) {
    const last = loadWorkspace(idx.lastWorkspaceId);
    if (last) return last;
  }
  const all = listWorkspaceSummaries();
  if (all.length > 0) {
    const first = loadWorkspace(all[0].id);
    if (first) return first;
  }
  return null;
}

function buildPayload(workspace, event = null) {
  const summaries = listWorkspaceSummaries();
  return {
    workspace: workspace || null,
    stats: workspace ? computeWorkspaceStats(workspace) : null,
    workspaces: summaries,
    event,
    serverVersion: '0.3.0',
  };
}

function formatTextSummary(ws, event) {
  if (!ws) {
    return 'Thinking Harness 侧边浮窗已就绪（当前无活跃框架，可在左侧或右侧输入主题开始梳理）。';
  }
  const stats = computeWorkspaceStats(ws);
  const activeStage = ws.stages.find((s) => s.id === ws.activeStageId) || ws.stages[0];
  const lines = [
    `[Thinking Harness] 已同步「${ws.title}」(${ws.id})`,
    `进度：${stats.completedStages}/${stats.totalStages} 阶段已点亮 (${stats.progressPct}%) | 已定决策 ${stats.decisionCount} 项 | 待确认暂定假设 ${stats.openAssumptions} 项`,
  ];
  if (activeStage) {
    lines.push(
      `当前聚焦阶段：${activeStage.index}. ${activeStage.title} [${activeStage.status}] · 视图类型：${activeStage.diagram?.type || 'criteria'}`
    );
  }
  if (event?.message) {
    lines.push(`动态：${event.message}`);
  }
  return lines.join('\n');
}

function loadAppHtml() {
  const overridePath = process.env.THINKING_HARNESS_APP_HTML;
  const htmlPath = overridePath || path.join(PLUGIN_ROOT, 'dist', 'app.html');
  if (!fs.existsSync(htmlPath)) {
    return `<!DOCTYPE html><html><body style="font-family:system-ui;padding:16px"><h3>Thinking Harness UI 未构建</h3><p>请运行 <code>npm run build:ui</code> 生成 dist/app.html。</p></body></html>`;
  }
  return fs.readFileSync(htmlPath, 'utf8');
}

const server = new McpServer({
  name: 'thinking-harness',
  version: '0.3.0',
});

server.registerResource(
  'thinking-harness-app',
  APP_URI,
  {
    title: 'Thinking Harness · 思维导航仪',
    description: 'Interactive side-pane visual engineering & decision harness canvas.',
    mimeType: APP_MIME,
    _meta: {
      ui: {
        prefersBorder: false,
      },
    },
  },
  async () => ({
    contents: [
      {
        uri: APP_URI,
        mimeType: APP_MIME,
        text: loadAppHtml(),
        _meta: {
          ui: {
            prefersBorder: false,
          },
        },
      },
    ],
  })
);

server.registerTool(
  'harness_canvas',
  {
    title: '思维导航仪',
    description:
      'Open or live-update the right-hand Thinking Harness visual canvas across two independent modes: "engineering" (criteria, tradeoff, architecture, flowchart, tree) and "discovery" (reality-driven top-down innovation discovery & business model mapping: funnel, pivot, tradeoff, bmc, flowchart). Supports cross-stage logicBridge causality, ADR decisions, and non-blocking AI assumptions. Call with {} to open current state; pass workspace_id + mode + stages/stage_update/decision/assumptions to initialize or evolve the map.',
    inputSchema: {
      action: z
        .enum(['open', 'upsert', 'patch_stage', 'advance_decision', 'delete'])
        .optional()
        .describe(
          'open: show latest/specified workspace; upsert: create or replace full workspace map; patch_stage: update one stage diagram/prompt/status; advance_decision: record a user decision, light up current stage, and unlock/focus next stage; delete: remove a workspace.'
        ),
      workspace_id: z.string().optional().describe('Stable slug ID for the thinking workspace.'),
      title: z.string().optional().describe('Human-readable workspace title.'),
      mode: z
        .enum(['engineering', 'discovery', 'general'])
        .optional()
        .describe(
          'Thinking track: "discovery" for top-down reality-driven innovation discovery & business model canvas (Research Partner mode), "engineering" for technical architecture & system decisions.'
        ),
      domain: z.string().optional().describe('Domain subtitle (e.g. "现实驱动创新探索", "商业模式映射", "系统架构").'),
      summary: z.string().optional().describe('One-line big-picture summary.'),
      active_stage_id: z.string().optional().describe('Stage ID to focus in the right-hand canvas.'),
      stages: z
        .array(z.any())
        .optional()
        .describe(
          'Full list of stages for upsert. Each stage: { id, title, subtitle?, goal?, logicBridge?, status: "completed"|"active"|"unlocked"|"locked", diagram: { type: "criteria"|"tradeoff"|"architecture"|"flowchart"|"tree"|"funnel"|"pivot"|"bmc", title, summary, ... }, decisionPrompt? }.'
        ),
      stage_update: z
        .any()
        .optional()
        .describe(
          'For patch_stage or advance_decision: partial stage update { id, title?, subtitle?, goal?, logicBridge?, status?, diagram?, decisionPrompt? }.'
        ),
      next_stage_update: z
        .any()
        .optional()
        .describe(
          'Optional update for the newly unlocked next stage when calling advance_decision (e.g. setting its diagram and next decisionPrompt).'
        ),
      decision: z
        .object({
          id: z.string().optional(),
          stageId: z.string().optional(),
          title: z.string(),
          chosen: z.string(),
          rejected: z.array(z.string()).optional(),
          rationale: z.string().optional(),
        })
        .optional()
        .describe('Decision (ADR) to append when user makes a tradeoff choice.'),
      decisions: z.array(z.any()).optional().describe('Full decisions list (used with upsert).'),
      assumptions: z
        .array(z.any())
        .optional()
        .describe(
          'List of explicit AI default assumptions (non-blocking soft guardrails): [{ id, stageId, nodeId?, title, detail, impact?, status: "assumed"|"confirmed"|"revised" }].'
        ),
      append_assumptions: z
        .array(z.any())
        .optional()
        .describe('Assumptions to add or merge by id without erasing existing assumptions.'),
      complete_stage_id: z
        .string()
        .optional()
        .describe('For advance_decision: stage ID to mark completed (lights up progress).'),
      unlock_stage_id: z
        .string()
        .optional()
        .describe('For advance_decision: next stage ID to unlock and activate.'),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: '思维导航仪', hideFloatingComposer: true },
          { type: 'global', title: '思维导航仪' },
        ],
      },
    },
  },
  async (args = {}) => {
    const action =
      args.action ||
      (args.stages
        ? 'upsert'
        : args.decision || args.complete_stage_id
        ? 'advance_decision'
        : args.stage_update
        ? 'patch_stage'
        : 'open');

    if (action === 'delete') {
      const targetId = args.workspace_id || readIndex().lastWorkspaceId;
      if (targetId) deleteWorkspace(targetId);
      const nextWs = getActiveOrDefaultWorkspace(null);
      const event = { type: 'deleted', message: '已清理指定思考框架。' };
      return {
        content: [{ type: 'text', text: formatTextSummary(nextWs, event) }],
        structuredContent: buildPayload(nextWs, event),
      };
    }

    if (action === 'open') {
      const ws = getActiveOrDefaultWorkspace(args.workspace_id);
      if (ws && args.active_stage_id) {
        const exists = ws.stages.some((s) => s.id === args.active_stage_id);
        if (exists) {
          ws.activeStageId = args.active_stage_id;
          saveWorkspace(ws);
        }
      }
      const payload = buildPayload(ws);
      return {
        content: [{ type: 'text', text: formatTextSummary(ws, null) }],
        structuredContent: payload,
      };
    }

    if (action === 'upsert') {
      const existing = args.workspace_id ? loadWorkspace(args.workspace_id) : null;
      const ws = normalizeWorkspace(
        {
          id: args.workspace_id || existing?.id || slugifyId(args.title || 'thinking-map'),
          title: args.title,
          mode: args.mode,
          domain: args.domain,
          summary: args.summary,
          activeStageId: args.active_stage_id,
          stages: args.stages,
          decisions: args.decisions ?? existing?.decisions ?? [],
          assumptions: args.assumptions ?? existing?.assumptions ?? [],
          isDemo: false,
        },
        existing
      );

      if (Array.isArray(args.append_assumptions) && args.append_assumptions.length > 0) {
        mergeAssumptions(ws, args.append_assumptions);
      }
      if (args.decision) {
        appendDecision(ws, args.decision);
      }

      saveWorkspace(ws);
      const event = {
        type: existing ? 'updated' : 'created',
        message: existing ? `已更新「${ws.title}」的框架图。` : `已初始化「${ws.title}」全局导航图。`,
      };
      return {
        content: [{ type: 'text', text: formatTextSummary(ws, event) }],
        structuredContent: buildPayload(ws, event),
      };
    }

    const existing = getActiveOrDefaultWorkspace(args.workspace_id);
    if (!existing) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `未找到工作区 "${args.workspace_id || '(latest)'}"。请先使用 action="upsert" 初始化阶段与框架图。`,
          },
        ],
      };
    }

    const ws = structuredClone(existing);
    ws.isDemo = false;
    if (args.title) ws.title = args.title;
    if (args.mode && WORKSPACE_MODES.includes(args.mode)) ws.mode = args.mode;
    if (args.domain) ws.domain = args.domain;
    if (args.summary) ws.summary = args.summary;

    const unlockedTitles = [];
    const completedTitles = [];

    if (args.stage_update && args.stage_update.id) {
      applyStagePatch(ws, args.stage_update);
    }

    if (args.decision) {
      appendDecision(ws, args.decision);
    }

    if (Array.isArray(args.assumptions)) {
      ws.assumptions = normalizeWorkspace({ ...ws, assumptions: args.assumptions }, ws).assumptions;
    }
    if (Array.isArray(args.append_assumptions) && args.append_assumptions.length > 0) {
      mergeAssumptions(ws, args.append_assumptions);
    }

    if (args.complete_stage_id) {
      const st = ws.stages.find((s) => s.id === args.complete_stage_id);
      if (st) {
        if (st.status !== 'completed') completedTitles.push(st.title);
        st.status = 'completed';
        st.decisionPrompt = null;
      }
    }

    if (args.unlock_stage_id) {
      const nextSt = ws.stages.find((s) => s.id === args.unlock_stage_id);
      if (nextSt) {
        if (nextSt.status === 'locked') unlockedTitles.push(nextSt.title);
        if (nextSt.status !== 'completed') nextSt.status = 'active';
        ws.activeStageId = nextSt.id;
      }
    } else if (args.complete_stage_id) {
      const idx = ws.stages.findIndex((s) => s.id === args.complete_stage_id);
      if (idx !== -1 && ws.stages[idx + 1]) {
        const nextSt = ws.stages[idx + 1];
        if (nextSt.status === 'locked') unlockedTitles.push(nextSt.title);
        if (nextSt.status !== 'completed') nextSt.status = 'active';
        ws.activeStageId = nextSt.id;
      }
    }

    if (args.next_stage_update && args.next_stage_update.id) {
      applyStagePatch(ws, args.next_stage_update);
    }

    if (args.active_stage_id && ws.stages.some((s) => s.id === args.active_stage_id)) {
      ws.activeStageId = args.active_stage_id;
    }

    ws.updatedAt = new Date().toISOString();
    ws.version = (ws.version || 1) + 1;
    saveWorkspace(ws);

    let eventMessage = `已更新「${ws.title}」视图。`;
    let eventType = 'updated';
    if (completedTitles.length > 0 && unlockedTitles.length > 0) {
      eventType = 'stage_unlocked';
      eventMessage = `已点亮「${completedTitles.join('、')}」，并解锁下一阶段「${unlockedTitles.join('、')}」！`;
    } else if (completedTitles.length > 0) {
      eventType = 'stage_completed';
      eventMessage = `已点亮完成「${completedTitles.join('、')}」！`;
    } else if (unlockedTitles.length > 0) {
      eventType = 'stage_unlocked';
      eventMessage = `已解锁「${unlockedTitles.join('、')}」！`;
    }

    const event = {
      type: eventType,
      message: eventMessage,
      completedStages: completedTitles,
      unlockedStages: unlockedTitles,
    };

    return {
      content: [{ type: 'text', text: formatTextSummary(ws, event) }],
      structuredContent: buildPayload(ws, event),
    };
  }
);

server.registerTool(
  'harness_get_state',
  {
    title: '读取思维导航状态',
    description:
      'Read the persisted Thinking Harness workspace state, user notes, decisions, and assumptions without forcing a side-pane redraw. Useful at the start of a follow-up turn.',
    inputSchema: {
      workspace_id: z.string().optional().describe('Optional workspace ID; defaults to most recently updated workspace.'),
    },
  },
  async (args = {}) => {
    const ws = getActiveOrDefaultWorkspace(args.workspace_id);
    const summaries = listWorkspaceSummaries();
    if (!ws) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ workspace: null, workspaces: summaries }, null, 2),
          },
        ],
      };
    }
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              workspace: ws,
              stats: computeWorkspaceStats(ws),
              workspaces: summaries,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// ---------------- App-Only Tools ----------------

const APP_ONLY_META = { ui: { visibility: ['app'] } };

server.registerTool(
  'harness_app_get_workspace',
  {
    title: 'Load workspace for app',
    description: 'App-only: fetch a workspace by id.',
    inputSchema: {
      workspace_id: z.string().optional(),
    },
    _meta: APP_ONLY_META,
  },
  async (args = {}) => {
    const ws = getActiveOrDefaultWorkspace(args.workspace_id);
    if (ws) {
      const idx = readIndex();
      idx.lastWorkspaceId = ws.id;
      writeIndex(idx);
    }
    return {
      content: [{ type: 'text', text: 'ok' }],
      structuredContent: buildPayload(ws),
    };
  }
);

server.registerTool(
  'harness_app_select_stage',
  {
    title: 'Persist selected stage',
    description: 'App-only: persist currently viewed stage in a saved workspace.',
    inputSchema: {
      workspace_id: z.string(),
      stage_id: z.string(),
    },
    _meta: APP_ONLY_META,
  },
  async ({ workspace_id, stage_id }) => {
    const ws = loadWorkspace(workspace_id);
    if (ws && ws.stages.some((s) => s.id === stage_id)) {
      ws.activeStageId = stage_id;
      ws.updatedAt = new Date().toISOString();
      saveWorkspace(ws);
    }
    return {
      content: [{ type: 'text', text: 'ok' }],
      structuredContent: { ok: true },
    };
  }
);

server.registerTool(
  'harness_app_save_note',
  {
    title: 'Save human thinking note',
    description: 'App-only: eagerly persist a user note on a node or stage.',
    inputSchema: {
      workspace_id: z.string(),
      target_id: z.string(),
      note: z.string(),
    },
    _meta: APP_ONLY_META,
  },
  async ({ workspace_id, target_id, note }) => {
    const ws = loadWorkspace(workspace_id);
    if (!ws) {
      return {
        content: [{ type: 'text', text: 'not-found' }],
        structuredContent: { ok: false },
      };
    }
    ws.notes = ws.notes || {};
    const trimmed = note.trim();
    if (trimmed) {
      ws.notes[target_id] = trimmed;
    } else {
      delete ws.notes[target_id];
    }
    ws.updatedAt = new Date().toISOString();
    saveWorkspace(ws);
    return {
      content: [{ type: 'text', text: 'ok' }],
      structuredContent: { ok: true, notes: ws.notes },
    };
  }
);

server.registerTool(
  'harness_app_confirm_assumption',
  {
    title: 'Confirm AI assumption',
    description: 'App-only: mark an AI default assumption as confirmed by the user.',
    inputSchema: {
      workspace_id: z.string(),
      assumption_id: z.string(),
    },
    _meta: APP_ONLY_META,
  },
  async ({ workspace_id, assumption_id }) => {
    const ws = loadWorkspace(workspace_id);
    if (!ws) {
      return { content: [{ type: 'text', text: 'not-found' }], structuredContent: { ok: false } };
    }
    const asm = ws.assumptions.find((a) => a.id === assumption_id);
    if (asm) {
      asm.status = 'confirmed';
      if (asm.nodeId) {
        flipNodeStatus(ws, asm.nodeId, 'decided');
      }
      ws.updatedAt = new Date().toISOString();
      saveWorkspace(ws);
    }
    return {
      content: [{ type: 'text', text: 'ok' }],
      structuredContent: buildPayload(ws, {
        type: 'assumption_confirmed',
        message: asm ? `已确认采纳假设「${asm.title}」` : '已更新假设状态',
      }),
    };
  }
);

server.registerTool(
  'harness_app_delete_workspace',
  {
    title: 'Delete saved workspace',
    description: 'App-only: delete a workspace from local disk.',
    inputSchema: {
      workspace_id: z.string(),
    },
    _meta: APP_ONLY_META,
  },
  async ({ workspace_id }) => {
    deleteWorkspace(workspace_id);
    const nextWs = getActiveOrDefaultWorkspace(null);
    return {
      content: [{ type: 'text', text: 'ok' }],
      structuredContent: buildPayload(nextWs, {
        type: 'deleted',
        message: '已删除该思考框架。',
      }),
    };
  }
);

// ---------------- Internal helpers ----------------

function applyStagePatch(ws, patch) {
  const st = ws.stages.find((s) => s.id === patch.id);
  if (!st) {
    const nextIdx = ws.stages.length + 1;
    ws.stages.push({
      id: String(patch.id),
      index: nextIdx,
      title: String(patch.title || `阶段 ${nextIdx}`),
      subtitle: String(patch.subtitle || ''),
      goal: String(patch.goal || ''),
      logicBridge: String(patch.logicBridge || patch.derivedFrom || ''),
      status: STAGE_STATUSES.includes(patch.status) ? patch.status : 'unlocked',
      diagram: normalizeDiagram(patch.diagram, patch.title || `阶段 ${nextIdx}`),
      decisionPrompt: normalizeDecisionPrompt(patch.decisionPrompt),
    });
    return;
  }
  if (patch.title !== undefined) st.title = String(patch.title);
  if (patch.subtitle !== undefined) st.subtitle = String(patch.subtitle);
  if (patch.goal !== undefined) st.goal = String(patch.goal);
  if (patch.logicBridge !== undefined || patch.derivedFrom !== undefined) {
    st.logicBridge = String(patch.logicBridge ?? patch.derivedFrom ?? '');
  }
  if (patch.status && STAGE_STATUSES.includes(patch.status)) st.status = patch.status;
  if (patch.diagram !== undefined) st.diagram = normalizeDiagram(patch.diagram, st.title);
  if (patch.decisionPrompt !== undefined) {
    st.decisionPrompt = normalizeDecisionPrompt(patch.decisionPrompt);
  }
}

function appendDecision(ws, dec) {
  const now = new Date().toISOString();
  const normalized = {
    id: String(dec.id || `dec-${Date.now().toString(36)}`),
    stageId: String(dec.stageId || ws.activeStageId || ws.stages[0]?.id || 'stage-1'),
    title: String(dec.title || '关键决策'),
    chosen: String(dec.chosen || ''),
    rejected: Array.isArray(dec.rejected) ? dec.rejected.map(String) : [],
    rationale: String(dec.rationale || ''),
    timestamp: now,
  };
  const idx = ws.decisions.findIndex((d) => d.id === normalized.id);
  if (idx >= 0) {
    ws.decisions[idx] = normalized;
  } else {
    ws.decisions.push(normalized);
  }
}

function mergeAssumptions(ws, incoming) {
  for (const a of incoming) {
    if (!a || !a.title) continue;
    const norm = {
      id: String(a.id || `asm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`),
      stageId: String(a.stageId || ws.activeStageId || ws.stages[0]?.id || 'stage-1'),
      nodeId: a.nodeId ? String(a.nodeId) : '',
      title: String(a.title),
      detail: String(a.detail || ''),
      impact: String(a.impact || ''),
      status: ['assumed', 'confirmed', 'revised'].includes(a.status) ? a.status : 'assumed',
    };
    const idx = ws.assumptions.findIndex((x) => x.id === norm.id);
    if (idx >= 0) {
      ws.assumptions[idx] = norm;
    } else {
      ws.assumptions.push(norm);
    }
  }
}

function flipNodeStatus(ws, nodeId, newStatus) {
  for (const st of ws.stages) {
    const d = st.diagram;
    if (!d) continue;
    if (d.type === 'criteria' && Array.isArray(d.groups)) {
      for (const g of d.groups) {
        for (const it of g.items || []) {
          if (it.id === nodeId) it.status = newStatus;
        }
      }
    } else if (d.type === 'architecture' && Array.isArray(d.layers)) {
      for (const l of d.layers) {
        for (const n of l.nodes || []) {
          if (n.id === nodeId) n.status = newStatus;
        }
      }
    } else if (d.type === 'flowchart' && Array.isArray(d.nodes)) {
      for (const n of d.nodes) {
        if (n.id === nodeId) n.status = newStatus;
      }
    } else if (d.type === 'tree' && d.root) {
      const walk = (n) => {
        if (n.id === nodeId) n.status = newStatus;
        for (const c of n.children || []) walk(c);
      };
      walk(d.root);
    } else if (d.type === 'funnel' && Array.isArray(d.steps)) {
      for (const s of d.steps) {
        if (s.id === nodeId) s.status = newStatus;
      }
    } else if (d.type === 'pivot') {
      const candidates = [
        d.naiveAttempt,
        d.tension?.leftPole,
        d.tension?.rightPole,
        d.shift,
        d.hypothesis,
        d.crossDomain,
      ];
      for (const c of candidates) {
        if (c && c.id === nodeId) c.status = newStatus;
      }
    } else if (d.type === 'bmc') {
      if (d.blocks && typeof d.blocks === 'object') {
        for (const b of Object.values(d.blocks)) {
          if (b && b.id === nodeId) b.status = newStatus;
        }
      }
      if (d.viability && d.viability.id === nodeId) {
        d.viability.status = newStatus;
      }
    }
  }
}

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('[thinking-harness] fatal error:', err);
  process.exit(1);
});
