import { useState, useMemo, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Radio,
  Workflow,
  Bot,
  Database,
  Info,
  ShieldCheck,
  Globe,
  Server,
  Smartphone,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

const EASE_QUIET_LUXURY = [0.16, 1, 0.3, 1] as const;

type PipelineNodeId = 'webhook' | 'workflow' | 'intelligence' | 'destination';
type InfraNodeId = 'web' | 'edge' | 'core' | 'db' | 'mobile' | 'ai';

interface PipelineNode {
  readonly id: PipelineNodeId;
  readonly code: string;
  readonly titleFr: string;
  readonly titleEn: string;
  readonly stack: string;
  readonly roleFr: string;
  readonly roleEn: string;
  readonly descFr: string;
  readonly descEn: string;
  readonly transport: string;
  readonly protocol: string;
  readonly stateLabel: string;
  readonly icon: typeof Radio;
}

interface InfraNode {
  readonly id: InfraNodeId;
  readonly label: string;
  readonly sub: string;
  readonly x: number;
  readonly y: number;
  readonly required?: boolean;
  readonly weeks: number;
  readonly costCad: number;
  readonly icon: typeof Globe;
}

const PIPELINE_NODES: readonly PipelineNode[] = [
  {
    id: 'webhook',
    code: 'Node 01',
    titleFr: 'Webhook Entrant',
    titleEn: 'Inbound Webhook',
    stack: 'Stripe / CRM / Forms',
    roleFr: 'INGESTION',
    roleEn: 'INGESTION',
    descFr: 'Capture chaque événement en temps réel, vérifie la signature HMAC-SHA256 et rejette les doublons dès la frontière.',
    descEn: 'Captures every event in real time, verifies HMAC-SHA256 signatures, and deduplicates payloads at the edge.',
    transport: 'HTTPS POST / Signed JSON',
    protocol: 'TLS 1.3 / HMAC',
    stateLabel: '100% Idempotent',
    icon: Radio,
  },
  {
    id: 'workflow',
    code: 'Node 02',
    titleFr: 'Logique Workflow',
    titleEn: 'Workflow Logic',
    stack: 'n8n / Node.js Engine',
    roleFr: 'PROCESSOR',
    roleEn: 'PROCESSOR',
    descFr: 'Nettoie les payloads avec Zod, applique les règles métier et orchestre les files de retry automatiques.',
    descEn: 'Sanitizes payloads with Zod, runs deterministic business rules, and manages automatic retry queues.',
    transport: 'Payload Transformation',
    protocol: 'TLS 1.3 / gRPC',
    stateLabel: '100% Deterministic',
    icon: Workflow,
  },
  {
    id: 'intelligence',
    code: 'Node 03',
    titleFr: 'Noyau Intelligence',
    titleEn: 'Intelligence Core',
    stack: 'Claude / GPT-4o / Gemini',
    roleFr: 'REASONING',
    roleEn: 'REASONING',
    descFr: 'Exécute le routage multi-LLM avec fallback automatique, sorties structurées validées et contrôle de coût par requête.',
    descEn: 'Runs multi-LLM routing with automatic fallback, schema-validated outputs, and per-request cost guardrails.',
    transport: 'Structured JSON Schema',
    protocol: 'HTTPS / Streaming SSE',
    stateLabel: 'Fallback Ready',
    icon: Bot,
  },
  {
    id: 'destination',
    code: 'Node 04',
    titleFr: 'Destination Cible',
    titleEn: 'Target Destination',
    stack: 'PostgreSQL / Slack / ERP',
    roleFr: 'DELIVERY',
    roleEn: 'DELIVERY',
    descFr: 'Met à jour les dossiers clients, notifie l’équipe en direct et archive une trace complète pour l’audit.',
    descEn: 'Updates client records, notifies teams instantly, and writes a complete audit trail.',
    transport: 'Transactional Write',
    protocol: 'TLS 1.3 / SQL RLS',
    stateLabel: 'Audited & Logged',
    icon: Database,
  },
] as const;

const INFRA_NODES: readonly InfraNode[] = [
  { id: 'web', label: 'WEB ECOSYSTEM', sub: 'Next.js / React 19', x: 18, y: 24, required: true, weeks: 2, costCad: 2200, icon: Globe },
  { id: 'edge', label: 'EDGE GATEWAY', sub: 'Auth RBAC // TLS 1.3', x: 38, y: 48, required: true, weeks: 1, costCad: 900, icon: ShieldCheck },
  { id: 'core', label: 'APPLICATION CORE', sub: 'Node.js // FastAPI', x: 62, y: 48, required: true, weeks: 2, costCad: 1800, icon: Server },
  { id: 'db', label: 'DATABASE CLUSTER', sub: 'PostgreSQL // RLS', x: 82, y: 24, required: true, weeks: 1, costCad: 700, icon: Database },
  { id: 'mobile', label: 'MOBILE NATIVE', sub: '+ React Native / Expo', x: 18, y: 78, weeks: 3, costCad: 2400, icon: Smartphone },
  { id: 'ai', label: 'AI AUTOMATION', sub: '+ n8n // RAG // LLM', x: 82, y: 78, weeks: 2, costCad: 1500, icon: Bot },
] as const;

const INFRA_EDGES: readonly (readonly [InfraNodeId, InfraNodeId])[] = [
  ['web', 'edge'],
  ['edge', 'core'],
  ['core', 'db'],
  ['edge', 'mobile'],
  ['core', 'ai'],
] as const;

export const ScopeSchematic = memo(() => {
  const { language } = useI18n();
  const isFr = language === 'fr';

  const [activePipelineId, setActivePipelineId] = useState<PipelineNodeId>('workflow');
  const [selectedInfra, setSelectedInfra] = useState<ReadonlySet<InfraNodeId>>(
    () => new Set<InfraNodeId>(['web', 'edge', 'core', 'db', 'ai'])
  );

  const activeNode = useMemo(
    () => PIPELINE_NODES.find((n) => n.id === activePipelineId) ?? PIPELINE_NODES[1],
    [activePipelineId]
  );

  const metrics = useMemo(() => {
    const active = INFRA_NODES.filter((n) => selectedInfra.has(n.id));
    const weeks = active.reduce((sum, n) => sum + n.weeks, 0);
    const total = active.reduce((sum, n) => sum + n.costCad, 0);
    return {
      count: active.length,
      weeks,
      low: Math.round(total / 100) * 100,
      high: Math.round((total * 1.25) / 100) * 100,
      names: active.map((n) => n.label).join(', '),
    };
  }, [selectedInfra]);

  const toggleInfraNode = (node: InfraNode) => {
    if (node.required) return;
    setSelectedInfra((prev) => {
      const next = new Set(prev);
      if (next.has(node.id)) {
        next.delete(node.id);
      } else {
        next.add(node.id);
      }
      return next;
    });
  };

  const contactUrl = `/contact?plan=simulator&clusters=${encodeURIComponent(
    metrics.names
  )}&estimate=${encodeURIComponent(`${metrics.low} - ${metrics.high} CAD (~${metrics.weeks} sem.)`)}`;

  return (
    <section
      id="simulator"
      className="relative bg-[#08090c] py-16 md:py-24 text-[#edeae4]"
    >
      <div className="page-shell">
        {/* 1. Connected Pipeline Flow Inspector */}
        <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#0b0d12]/90 p-5 sm:p-7">
          <div className="mb-6 flex flex-col gap-4 border-b border-white/[0.06] pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#4ade80]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
                {isFr ? 'Architecture Événementielle' : 'Event-Driven Automation Fabric'}
              </div>
              <p className="max-w-xl text-sm text-[#c3c0b8]">
                {isFr
                  ? 'Pipeline autonome qui capture vos événements, exécute la logique IA et synchronise vos outils sans délai manuel.'
                  : 'Autonomous data pipeline that captures webhooks, runs intelligent routing, and syncs client records without manual delay.'}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { label: isFr ? 'LATENCE' : 'LATENCY', value: '< 800ms' },
                { label: isFr ? 'GAIN' : 'TIME SAVED', value: '~25 h/sem' },
                { label: isFr ? 'FIABILITÉ' : 'RELIABILITY', value: '99.9%' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-center"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8f8d86]">
                    {kpi.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#edeae4]">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f8d86]">
            {isFr
              ? 'Flux connecté (cliquez sur un nœud pour inspecter) :'
              : 'Connected pipeline flow (click node to inspect):'}
          </p>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            {PIPELINE_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isActive = node.id === activePipelineId;
              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setActivePipelineId(node.id)}
                    aria-pressed={isActive}
                    className={`min-h-[44px] w-full rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-[#c5a059]/60 bg-[#c5a059]/[0.08] shadow-[0_0_24px_rgba(197,160,89,0.12)]'
                        : 'border-white/[0.07] bg-white/[0.02] hover:border-[#c5a059]/30'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          isActive
                            ? 'border-[#c5a059]/50 bg-[#c5a059]/15 text-[#e0c48f]'
                            : 'border-white/[0.08] bg-white/[0.03] text-[#c3c0b8]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? 'border-[#c5a059]/40 bg-[#c5a059]/15 text-[#e0c48f]'
                            : 'border-white/[0.08] bg-white/[0.03] text-[#8f8d86]'
                        }`}
                      >
                        {node.code}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#edeae4]">
                      {isFr ? node.titleFr : node.titleEn}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#c5a059]">{node.stack}</p>
                  </button>
                  {idx < PIPELINE_NODES.length - 1 && (
                    <ChevronRight
                      className="hidden h-4 w-4 shrink-0 self-center text-[#c5a059]/45 md:mx-1 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_QUIET_LUXURY }}
              className="mt-4 flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-[#08090c] p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="max-w-xl">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#e0c48f]">
                  <Info className="h-3.5 w-3.5 text-[#c5a059]" aria-hidden="true" />
                  <span>
                    {isFr ? 'Inspecteur actif' : 'Active node inspector'}:{' '}
                    {(isFr ? activeNode.titleFr : activeNode.titleEn).toUpperCase()} [
                    {isFr ? activeNode.roleFr : activeNode.roleEn}]
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#c3c0b8] sm:text-sm">
                  {isFr ? activeNode.descFr : activeNode.descEn}
                </p>
              </div>
              <div className="shrink-0 rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-3 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-6">
                  <span className="text-[#8f8d86]">Protocol:</span>
                  <span className="text-[#edeae4]">{activeNode.protocol}</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-6">
                  <span className="text-[#8f8d86]">State:</span>
                  <span className="text-[#4ade80]">{activeNode.stateLabel}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#4ade80]/90">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              TLS 1.3 · HMAC Signature Verification · Auto-Replay Dead Letter Queue
            </span>
            <span className="text-[#8f8d86]">{activeNode.transport}</span>
          </div>
        </div>

        {/* 2. Scope Simulator — Live Infrastructure Schematic */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#060610]">
          {/* Obsidian Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0b0d12] px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/80" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f8d86]">
                SCOPE SIMULATOR v2.5 // ARCHITECTURAL SIZING
              </span>
            </div>
            <span className="rounded-full border border-[#c5a059]/30 bg-[#c5a059]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#e0c48f]">
              {isFr ? 'Cliquez Mobile ou IA pour activer' : 'Toggle Mobile or AI clusters'}
            </span>
          </div>

          {/* Interactive SVG Schematic Canvas */}
          <div className="relative h-[360px] w-full bg-[linear-gradient(rgba(237,234,228,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(237,234,228,0.03)_1px,transparent_1px)] bg-[size:44px_44px] sm:h-[420px]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {INFRA_EDGES.map(([fromId, toId]) => {
                const from = INFRA_NODES.find((n) => n.id === fromId);
                const to = INFRA_NODES.find((n) => n.id === toId);
                if (!from || !to) return null;
                const active = selectedInfra.has(fromId) && selectedInfra.has(toId);
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={active ? 'rgba(197,160,89,0.75)' : 'rgba(255,255,255,0.12)'}
                    strokeWidth={active ? '0.55' : '0.35'}
                    strokeDasharray="1.8 1.4"
                  />
                );
              })}
            </svg>

            {INFRA_NODES.map((node) => {
              const Icon = node.icon;
              const isActive = selectedInfra.has(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => toggleInfraNode(node)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  aria-pressed={isActive}
                  aria-disabled={node.required ? true : undefined}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 text-center focus:outline-none ${
                    node.required ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl border transition-all sm:h-14 sm:w-14 ${
                      isActive
                        ? 'border-[#c5a059]/70 bg-[#0f0f20] text-[#e0c48f] shadow-[0_0_28px_rgba(197,160,89,0.28)]'
                        : 'border-white/[0.12] bg-[#0b0d12]/80 text-[#8f8d86] group-hover:border-[#c5a059]/40'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`mt-2 block font-mono text-[9px] font-semibold tracking-[0.14em] sm:text-[10px] ${
                      isActive ? 'text-[#edeae4]' : 'text-[#8f8d86]'
                    }`}
                  >
                    {node.label}
                  </span>
                  <span
                    className={`block font-mono text-[9px] ${
                      isActive ? 'text-[#c5a059]' : 'text-[#8f8d86]/70'
                    }`}
                  >
                    {node.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Telemetry & Conversion Bar */}
          <div className="flex flex-col gap-4 border-t border-white/[0.07] bg-[#0b0d12] px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px]">
              <span className="text-[#c3c0b8]">
                <span className="text-[#8f8d86]">{isFr ? 'BRIQUES' : 'CLUSTERS'}:</span>{' '}
                <strong className="text-[#e0c48f]">{metrics.count} / 6</strong>
              </span>
              <span className="text-[#c3c0b8]">
                <span className="text-[#8f8d86]">{isFr ? 'DÉLAI' : 'TIMELINE'}:</span>{' '}
                <strong className="tabular-nums text-[#edeae4]">~{metrics.weeks} sem.</strong>
              </span>
              <span className="text-[#c3c0b8]">
                <span className="text-[#8f8d86]">{isFr ? 'BUDGET INDICATIF' : 'ESTIMATE'}:</span>{' '}
                <strong className="tabular-nums text-[#4ade80]">
                  {metrics.low.toLocaleString()} $ – {metrics.high.toLocaleString()} $ CAD
                </strong>
              </span>
            </div>

            <Link
              to={contactUrl}
              className="btn-gold-cta inline-flex min-h-[46px] min-w-[250px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-8 text-center text-xs font-semibold uppercase tracking-[0.1em]"
            >
              <span>{isFr ? 'Valider ce blueprint' : 'Send this blueprint'}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

ScopeSchematic.displayName = 'ScopeSchematic';
