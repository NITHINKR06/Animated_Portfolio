export interface BinderProjectMeta {
  id: string;
  tabLabel: string;
  watermark: string;
  shortTitle: string;
  category: string;
  figureCaption: string;
  quote: string;
  kpi: string;
  kpiLabel: string;
}

export const BINDER_FLAGSHIP_META: BinderProjectMeta[] = [
  {
    id: 'codesentinel',
    tabLabel: 'CodeSentinel',
    watermark: 'CODESENTINEL.',
    shortTitle: 'CODESENTINEL: AST & EXPLOIT ENGINE',
    category: 'Security Platform, AST Analysis, LLM Patching',
    figureCaption: 'Fig. 01 — Automated AST scanning, attack-graph modeling & PoC synthesis.',
    quote: 'FIND THE FLAW BEFORE IT SHIPS. PATCH IT BEFORE IT BREAKS.',
    kpi: '12+',
    kpiLabel: 'AST Vulnerability Classes & Chained PoC Exploit Paths',
  },
  {
    id: 'driftguard',
    tabLabel: 'DriftGuard',
    watermark: 'DRIFTGUARD.',
    shortTitle: 'DRIFTGUARD: ML INTRUSION DETECTOR',
    category: 'Ensemble ML, Network Security, PyTorch',
    figureCaption: 'Fig. 02 — Isolation Forest + Dense Autoencoder + Bi-LSTM weighted fusion.',
    quote: 'ZERO-DAY TRAFFIC CHANGES SHAPE. THE DETECTOR ADAPTS IN REAL TIME.',
    kpi: '2,380',
    kpiLabel: 'Network Flows/Sec Ensemble Inference Throughput',
  },
  {
    id: 'walrus',
    tabLabel: 'WALRUS',
    watermark: 'WALRUS.',
    shortTitle: 'WALRUS: CYBER SAFETY PLATFORM',
    category: 'NLP Threat Detection, Full-Stack, Multi-Language',
    figureCaption: 'Fig. 03 — Hugging Face BART-large-MNLI scam analyzer & interactive modules.',
    quote: 'PHISHING SPEAKS EVERY LANGUAGE. DEFENSE SHOULD TOO.',
    kpi: '3-LANG',
    kpiLabel: 'Real-Time AI Scam Classifier (EN · HI · KN) + OCR',
  },
  {
    id: 'gitpulse',
    tabLabel: 'GitPulse',
    watermark: 'GITPULSE.',
    shortTitle: 'GITPULSE: DEVELOPER PROFILE API',
    category: 'Spring Boot, Redis Cache, Async Java',
    figureCaption: 'Fig. 04 — Non-blocking CompletableFuture aggregation with 10-min Redis TTL.',
    quote: 'SIX ENDPOINTS. ZERO RATE-LIMIT BOTTLENECKS.',
    kpi: '10m',
    kpiLabel: 'Redis Cache TTL Protecting Concurrent GitHub Aggregations',
  },
  {
    id: 'haqms',
    tabLabel: 'HAQMS',
    watermark: 'HAQMS.',
    shortTitle: 'HAQMS: CLINICAL QUEUE ENGINE',
    category: 'Distributed Systems, WebSockets, Real-Time Triage',
    figureCaption: 'Fig. 05 — Priority-tiered hospital triage channels with live Redis sync.',
    quote: 'IN EMERGENCY TRIAGE, LATENCY IS NOT A METRIC. IT IS TIME.',
    kpi: '<40ms',
    kpiLabel: 'Live WebSocket + Redis Queue Sync Across Clinical Rails',
  },
  {
    id: 'chc-secure',
    tabLabel: 'CHC Secure',
    watermark: 'CHC SECURE.',
    shortTitle: 'CHC SECURE: FORWARD-KEY VAULT',
    category: 'Cryptography, HMAC-SHA256, Forward Security',
    figureCaption: 'Fig. 06 — Contextual hash-chain architecture isolating key compromise.',
    quote: 'ONE COMPROMISED KEY NEVER EXPOSES WHAT CAME BEFORE.',
    kpi: 'SHA256',
    kpiLabel: 'Contextual HMAC Hash-Chain with Tamper-Proof Audit Trail',
  },
];

export function getBinderMeta(projectId: string, index: number): BinderProjectMeta {
  const found = BINDER_FLAGSHIP_META.find((m) => m.id === projectId);
  if (found) return found;
  return {
    id: projectId,
    tabLabel: `Case ${String(index + 1).padStart(2, '0')}`,
    watermark: `CASE ${String(index + 1).padStart(2, '0')}.`,
    shortTitle: projectId.toUpperCase(),
    category: 'Full-Stack Engineering',
    figureCaption: `Fig. ${String(index + 1).padStart(2, '0')} — Production Case Study`,
    quote: 'ENGINEERED FOR PRODUCTION RELIABILITY.',
    kpi: String(index + 1).padStart(2, '0'),
    kpiLabel: 'Flagship Engineering Build',
  };
}
