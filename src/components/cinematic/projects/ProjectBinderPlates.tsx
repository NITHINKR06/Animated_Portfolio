import { ShieldAlert, Activity, Lock, GitBranch, Zap } from 'lucide-react';

export function BinderProjectPlate({ id }: { id: string }) {
  switch (id) {
    case 'walrus':
      return (
        <div className="relative w-full h-full bg-[#ECE7DC] overflow-hidden">
          <img
            src="/projects/walrus/walrus-thumbnail.webp"
            alt="WALRUS Cybersecurity & Digital Safety Platform"
            className="w-full h-full object-cover object-center"
            style={{
              mixBlendMode: 'multiply',
              filter: 'saturate(0.88) contrast(0.95) brightness(1.02)',
            }}
          />
          <div className="rbk-plate-badge">
            <ShieldAlert className="rbk-plate-icon" />
            <span>BART-MNLI // 96.4% CONFIDENCE</span>
          </div>
        </div>
      );

    case 'chc-secure':
      return (
        <div className="relative w-full h-full bg-[#EAE5DA] overflow-hidden flex items-center justify-center p-[4%]">
          <img
            src="/projects/chc/flowchart.webp"
            alt="CHC Secure Hash-Chain Architecture Flowchart"
            className="w-full h-full object-contain"
            style={{
              mixBlendMode: 'multiply',
              filter: 'contrast(1.04) saturate(0.9)',
            }}
          />
          <div className="rbk-plate-badge">
            <Lock className="rbk-plate-icon" />
            <span>FORWARD SECURITY // HMAC-SHA256</span>
          </div>
        </div>
      );

    case 'codesentinel':
      return (
        <div className="rbk-blueprint bg-[#181715] text-[#F4F1EA]">
          <div className="rbk-bp-grid" />
          <div className="rbk-bp-top">
            <span className="rbk-bp-tag">
              <ShieldAlert className="rbk-plate-icon" /> AST ENGINE // D3 ATTACK GRAPH
            </span>
            <span className="rbk-bp-status">12+ VULN RULES ACTIVE</span>
          </div>
          <svg viewBox="0 0 460 200" className="w-[88%] h-auto relative z-10">
            <defs>
              <marker id="cs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#D93829" />
              </marker>
            </defs>
            <path d="M88,52 L175,52" stroke="#D93829" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#cs-arrow)" />
            <path d="M88,148 L175,112" stroke="rgba(244,241,234,0.45)" strokeWidth="1.6" markerEnd="url(#cs-arrow)" />
            <path d="M275,78 L355,100" stroke="#D93829" strokeWidth="2.2" markerEnd="url(#cs-arrow)" />
            <rect x="14" y="26" width="74" height="50" rx="8" fill="#23211E" stroke="rgba(244,241,234,0.28)" />
            <text x="51" y="48" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="monospace">AST PARSER</text>
            <text x="51" y="63" textAnchor="middle" fill="#D93829" fontSize="8" fontFamily="monospace">REPO / URL</text>

            <rect x="14" y="122" width="74" height="50" rx="8" fill="#23211E" stroke="rgba(244,241,234,0.28)" />
            <text x="51" y="144" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="monospace">CHAIN MAP</text>
            <text x="51" y="159" textAnchor="middle" fill="#9E988E" fontSize="8" fontFamily="monospace">TAINT FLOW</text>

            <rect x="180" y="46" width="95" height="68" rx="10" fill="#2A1816" stroke="#D93829" strokeWidth="1.8" />
            <text x="227" y="72" textAnchor="middle" fill="#F4F1EA" fontSize="10" fontFamily="monospace" fontWeight="bold">EXPLOIT SIM</text>
            <text x="227" y="88" textAnchor="middle" fill="#F59E0B" fontSize="8" fontFamily="monospace">POC VERIFIED</text>
            <text x="227" y="102" textAnchor="middle" fill="#9E988E" fontSize="7.5" fontFamily="monospace">SQLi · XSS · SSRF</text>

            <rect x="358" y="68" width="88" height="64" rx="10" fill="#23211E" stroke="#34D399" strokeWidth="1.5" />
            <text x="402" y="94" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="monospace" fontWeight="bold">LLM PATCH</text>
            <text x="402" y="110" textAnchor="middle" fill="#F4F1EA" fontSize="8" fontFamily="monospace">AUTO PR</text>
            <text x="402" y="122" textAnchor="middle" fill="#9E988E" fontSize="7" fontFamily="monospace">GROQ / OLLAMA</text>
          </svg>
          <div className="rbk-bp-foot">
            <span>DOCKER COMPOSE STACK</span>
            <span>NEXT.JS · FASTAPI · D3.JS</span>
          </div>
        </div>
      );

    case 'driftguard':
      return (
        <div className="rbk-blueprint bg-[#14171C] text-[#F4F1EA]">
          <div className="rbk-bp-grid" />
          <div className="rbk-bp-top">
            <span className="rbk-bp-tag">
              <Activity className="rbk-plate-icon" /> ENSEMBLE IDS // DRIFT ADAPTIVE
            </span>
            <span className="rbk-bp-status">2,380 FLOWS/SEC</span>
          </div>
          <svg viewBox="0 0 460 190" className="w-[90%] h-auto relative z-10">
            <path
              d="M12,132 Q45,130 68,118 T118,128 T165,42 T215,126 T268,94 T320,124 T372,56 T448,122"
              fill="none"
              stroke="#D93829"
              strokeWidth="2.6"
            />
            <path
              d="M12,146 Q62,144 112,138 T212,142 T312,136 T448,140"
              fill="none"
              stroke="rgba(244,241,234,0.35)"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <circle cx="165" cy="42" r="6" fill="#D93829" />
            <circle cx="372" cy="56" r="6" fill="#D93829" />
            <rect x="128" y="12" width="76" height="20" rx="4" fill="#D93829" />
            <text x="166" y="25" textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="monospace">DRIFT SPIKE</text>

            <rect x="16" y="156" width="132" height="24" rx="5" fill="#1F242C" stroke="rgba(244,241,234,0.2)" />
            <text x="82" y="171" textAnchor="middle" fill="#F4F1EA" fontSize="8" fontFamily="monospace">ISOLATION FOREST</text>

            <rect x="164" y="156" width="132" height="24" rx="5" fill="#1F242C" stroke="rgba(244,241,234,0.2)" />
            <text x="230" y="171" textAnchor="middle" fill="#F4F1EA" fontSize="8" fontFamily="monospace">DENSE AUTOENCODER</text>

            <rect x="312" y="156" width="132" height="24" rx="5" fill="#1F242C" stroke="#D93829" />
            <text x="378" y="171" textAnchor="middle" fill="#F4F1EA" fontSize="8" fontFamily="monospace">BI-LSTM FUSION</text>
          </svg>
          <div className="rbk-bp-foot">
            <span>77-FEATURE PACKET FLOW</span>
            <span>WEIGHTED ANOMALY SCORING</span>
          </div>
        </div>
      );

    case 'gitpulse':
      return (
        <div className="rbk-blueprint bg-[#191B1F] text-[#F4F1EA]">
          <div className="rbk-bp-grid" />
          <div className="rbk-bp-top">
            <span className="rbk-bp-tag">
              <GitBranch className="rbk-plate-icon" /> SPRING BOOT // @ASYNC PIPELINE
            </span>
            <span className="rbk-bp-status">REDIS TTL: 10M</span>
          </div>
          <div className="relative z-10 w-[90%] grid grid-cols-3 gap-[3%]">
            <div className="rounded-lg border border-white/15 bg-white/5 p-[8%]">
              <div className="font-mono text-[0.65em] text-[#D93829] uppercase mb-1">01. INGEST</div>
              <div className="font-bold text-[0.95em]">REST Controller</div>
              <div className="font-mono text-[0.65em] text-white/60 mt-1">6 Aggregated Endpoints</div>
            </div>
            <div className="rounded-lg border border-[#D93829]/60 bg-[#D93829]/10 p-[8%]">
              <div className="font-mono text-[0.65em] text-[#D93829] uppercase mb-1">02. CACHE</div>
              <div className="font-bold text-[0.95em]">Redis Store</div>
              <div className="font-mono text-[0.65em] text-white/75 mt-1">Rate-Limit Shield</div>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/5 p-[8%]">
              <div className="font-mono text-[0.65em] text-emerald-400 uppercase mb-1">03. FAN-OUT</div>
              <div className="font-bold text-[0.95em]">CompletableFuture</div>
              <div className="font-mono text-[0.65em] text-white/60 mt-1">Stars · Langs · Repos</div>
            </div>
          </div>
          <div className="rbk-bp-foot">
            <span>JAVA · SPRING CACHE</span>
            <span>DOCKER · THYMELEAF</span>
          </div>
        </div>
      );

    case 'haqms':
    default:
      return (
        <div className="rbk-blueprint bg-[#15141A] text-[#F4F1EA]">
          <div className="rbk-bp-grid" />
          <div className="rbk-bp-top">
            <span className="rbk-bp-tag">
              <Zap className="rbk-plate-icon" /> CLINICAL TRIAGE // LIVE SYNC
            </span>
            <span className="rbk-bp-status">LATENCY &lt;40MS</span>
          </div>
          <div className="relative z-10 w-[90%] space-y-[3%]">
            {[
              { rail: 'CH_01', label: 'TRAUMA / RESUSCITATION', token: 'EM-901', color: '#D93829', load: '92%' },
              { rail: 'CH_02', label: 'CARDIOLOGY SPECIALTY', token: 'CD-214', color: '#EAB308', load: '65%' },
              { rail: 'CH_03', label: 'OUTPATIENT CLINICAL', token: 'OP-052', color: '#34D399', load: '48%' },
            ].map((row) => (
              <div
                key={row.rail}
                className="flex items-center justify-between rounded-md border border-white/12 bg-white/5 px-[4%] py-[2.5%]"
              >
                <div className="flex items-center gap-2 font-mono text-[0.72em]">
                  <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: row.color }} />
                  <span className="text-white/60">{row.rail}</span>
                  <span className="font-semibold text-white">{row.label}</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[0.7em]">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-white">{row.token}</span>
                  <span className="text-white/60">{row.load}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="rbk-bp-foot">
            <span>DISTRIBUTED QUEUE RAILS</span>
            <span>WEBSOCKETS · REDIS · NODE</span>
          </div>
        </div>
      );
  }
}

export default BinderProjectPlate;
