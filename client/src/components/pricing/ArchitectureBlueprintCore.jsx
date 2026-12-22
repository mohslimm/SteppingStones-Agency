import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  ShieldCheck, 
  Server, 
  Database, 
  Bot, 
  Radio, 
  Lock,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';

const ArchitectureBlueprintCore = ({ 
  tier = 'growth',
  selectedArchId = 'fullstack',
  selectedAddons = [],
  onToggleAddon,
  onSelectArch
}) => {
  const hasMobile = selectedAddons.includes('mobile');
  const hasAI = selectedAddons.includes('ai_pipeline') || selectedArchId === 'ai_engine';
  const hasSockets = selectedAddons.includes('websockets');
  const hasSLA = selectedAddons.includes('sla_retainer') || tier === 'enterprise';

  return (
    <div className="relative w-full rounded-2xl bg-[#06070d]/95 border border-white/10 p-3 sm:p-5 overflow-hidden shadow-2xl">
      {/* Blueprint Grid Texture Background */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(0, 212, 255, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 212, 255, 0.15) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between gap-4 mb-3 relative z-10 border-b border-white/5 pb-2.5 font-mono text-[0.65rem]">
        <div className="flex items-center gap-2 text-cyan-400">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
          <span className="font-bold tracking-wider uppercase">
            LIVE INFRASTRUCTURE SCHEMATIC // {tier.toUpperCase()} TIER TOPOLOGY
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-slate-400">
          <span>LATENCY: <strong className="text-cyan-300 font-bold">{tier === 'seed' ? '18ms' : tier === 'growth' ? '12ms' : '4ms EDGE'}</strong></span>
          <span className="text-white/20">|</span>
          <span>SLA TARGET: <strong className="text-emerald-400 font-bold">99.98%</strong></span>
          <span className="text-white/20">|</span>
          <span className="text-cyan-400 font-bold">INTERACTIVE CIRCUIT</span>
        </div>
      </div>

      {/* SVG Diagram Canvas with expanded 860 / 360 Aspect Ratio Container */}
      <div 
        className="relative w-full max-w-[960px] mx-auto select-none my-1"
        style={{ aspectRatio: '860 / 360' }}
      >
        <svg 
          viewBox="0 0 860 360" 
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── CIRCUIT BUS LINES & FILTERS ────────────────────────── */}
          <defs>
            <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
            </linearGradient>

            <linearGradient id="purpleLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="greenLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.3" />
            </linearGradient>

            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Line 1: Web Client (110, 85) -> Gateway (290, 180) */}
          <path
            d="M 140 85 L 260 180"
            stroke="url(#cyanLine)"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="animate-pulse"
          />

          {/* Line 2: Mobile Client (110, 275) -> Gateway (290, 180) (if active) */}
          {hasMobile ? (
            <path
              d="M 140 275 L 260 180"
              stroke="url(#greenLine)"
              strokeWidth="2.2"
              filter="url(#neonGlow)"
              strokeDasharray="4 4"
            />
          ) : (
            <path
              d="M 140 275 L 260 180"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.25"
            />
          )}

          {/* Line 3: Gateway (290, 180) -> Application Core (490, 180) */}
          <path
            d="M 325 180 L 455 180"
            stroke="#00f0ff"
            strokeWidth="3"
            filter="url(#neonGlow)"
          />

          {/* Line 4: Application Core (490, 180) -> Database Cluster (740, 85) */}
          <path
            d="M 525 180 L 710 85"
            stroke="url(#cyanLine)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Line 5: Application Core (490, 180) -> AI Engine (740, 275) */}
          {hasAI ? (
            <path
              d="M 525 180 L 710 275"
              stroke="url(#purpleLine)"
              strokeWidth="2.2"
              filter="url(#neonGlow)"
              strokeDasharray="4 4"
            />
          ) : (
            <path
              d="M 525 180 L 710 275"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.25"
            />
          )}

          {/* Line 6: Vertical Branch UP: Core (490, 145) -> WebSockets (490, 60) */}
          {hasSockets ? (
            <g>
              <path
                d="M 490 145 L 490 60"
                stroke="#38bdf8"
                strokeWidth="2.2"
                filter="url(#neonGlow)"
                strokeDasharray="3 3"
              />
              <circle cx="490" cy="145" r="3" fill="#38bdf8" />
            </g>
          ) : (
            <path
              d="M 490 145 L 490 60"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.2"
            />
          )}

          {/* Line 7: Vertical Branch DOWN: Core (490, 215) -> SLA Daemon (490, 300) */}
          {hasSLA ? (
            <g>
              <path
                d="M 490 215 L 490 300"
                stroke="#10b981"
                strokeWidth="2.2"
                filter="url(#neonGlow)"
                strokeDasharray="3 3"
              />
              <circle cx="490" cy="215" r="3" fill="#10b981" />
            </g>
          ) : (
            <path
              d="M 490 215 L 490 300"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.2"
            />
          )}

          {/* ── DATA PACKET ANIMATIONS ───────────────────────────── */}
          {/* Main Web Traffic Packet */}
          <circle r="4" fill="#00f0ff" filter="url(#neonGlow)">
            <animateMotion
              path="M 110 85 L 290 180 L 490 180 L 740 85"
              dur="2.8s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Mobile Traffic Packet */}
          {hasMobile && (
            <circle r="4" fill="#34d399" filter="url(#neonGlow)">
              <animateMotion
                path="M 110 275 L 290 180 L 490 180 L 740 85"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
          )}

          {/* AI Pipeline Packet */}
          {hasAI && (
            <circle r="4.5" fill="#c084fc" filter="url(#neonGlow)">
              <animateMotion
                path="M 290 180 L 490 180 L 740 275"
                dur="2.1s"
                repeatCount="indefinite"
              />
            </circle>
          )}

          {/* WebSockets Fast Pulse Packet */}
          {hasSockets && (
            <circle r="3.5" fill="#38bdf8" filter="url(#neonGlow)">
              <animateMotion
                path="M 490 175 L 490 45 L 490 175"
                dur="1.6s"
                repeatCount="indefinite"
              />
            </circle>
          )}

          {/* SLA Retainer Daemon Pulse */}
          {hasSLA && (
            <circle r="3.5" fill="#10b981" filter="url(#neonGlow)">
              <animateMotion
                path="M 490 185 L 490 315 L 490 185"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </circle>
          )}
        </svg>

        {/* ── INTERACTIVE HTML NODES OVERLAY (Expanded 860x360 coordinate space) ── */}
        
        {/* Node 1: Web Client (X: 110/860 = 12.8%, Y: 85/360 = 23.6%) */}
        <div className="absolute left-[12.8%] top-[23.6%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
          <div className="w-10 h-10 sm:w-13 sm:h-13 rounded-xl bg-cyan-500/15 border border-cyan-400/70 shadow-[0_0_22px_rgba(0,212,255,0.35)] flex items-center justify-center text-cyan-300">
            <Globe size={20} className="sm:w-6 sm:h-6" />
          </div>
          <span className="font-mono text-[0.58rem] sm:text-[0.68rem] text-slate-200 mt-1 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            Web Ecosystem
          </span>
          <span className="text-[0.52rem] sm:text-[0.58rem] font-mono text-cyan-400 whitespace-nowrap">Next.js / SSR</span>
        </div>

        {/* Node 2: Mobile Client (X: 110/860 = 12.8%, Y: 275/360 = 76.4%) */}
        <div 
          onClick={() => onToggleAddon && onToggleAddon('mobile')}
          className={`absolute left-[12.8%] top-[76.4%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-all duration-300 hover:scale-105 ${
            hasMobile ? 'opacity-100' : 'opacity-40 hover:opacity-75'
          }`}
          title="Click to toggle Mobile Native App scope"
        >
          <div className={`w-10 h-10 sm:w-13 sm:h-13 rounded-xl flex items-center justify-center transition-all ${
            hasMobile 
              ? 'bg-emerald-500/20 border border-emerald-400/90 shadow-[0_0_24px_rgba(52,211,153,0.5)] text-emerald-300' 
              : 'bg-white/5 border border-white/10 text-slate-500'
          }`}>
            <Smartphone size={20} className="sm:w-6 sm:h-6" />
          </div>
          <span className="font-mono text-[0.58rem] sm:text-[0.68rem] text-slate-200 mt-1 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            Mobile Native
          </span>
          <span className={`text-[0.52rem] sm:text-[0.58rem] font-mono whitespace-nowrap ${hasMobile ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
            {hasMobile ? 'iOS + Android' : '+ ADD MOBILE'}
          </span>
        </div>

        {/* Node 3: Edge API Gateway / Reverse Proxy (X: 290/860 = 33.7%, Y: 180/360 = 50%) */}
        <div className="absolute left-[33.7%] top-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
          <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/25 via-blue-600/20 to-black border border-cyan-400/80 shadow-[0_0_35px_rgba(0,212,255,0.4)] flex items-center justify-center text-cyan-300">
            <ShieldCheck size={26} className="sm:w-8 sm:h-8" />
          </div>
          <span className="font-mono text-[0.62rem] sm:text-[0.72rem] text-white mt-1.5 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            Edge Gateway
          </span>
          <span className="text-[0.52rem] sm:text-[0.58rem] font-mono text-cyan-400 whitespace-nowrap">Auth RBAC // TLS 1.3</span>
        </div>

        {/* Node 4: Application Core Service (X: 490/860 = 57.0%, Y: 180/360 = 50%) */}
        <div className="absolute left-[57.0%] top-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
          <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-2xl bg-black border border-cyan-400/80 shadow-[0_0_35px_rgba(0,212,255,0.4)] flex items-center justify-center text-cyan-300">
            <Server size={26} className="sm:w-8 sm:h-8" />
          </div>
          <span className="font-mono text-[0.62rem] sm:text-[0.72rem] text-white mt-1.5 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            {tier === 'enterprise' ? 'Microservices Core' : 'Application Core'}
          </span>
          <span className="text-[0.52rem] sm:text-[0.58rem] font-mono text-cyan-400 whitespace-nowrap">
            {tier === 'enterprise' ? 'Kubernetes // Go' : 'Node.js // Express'}
          </span>
        </div>

        {/* Node 5: WebSockets Telemetry Beacon (Top Center: X: 490/860 = 57.0%, Y: 38/360 = 10.6%) */}
        <button
          type="button"
          onClick={() => onToggleAddon && onToggleAddon('websockets')}
          className={`absolute left-[57.0%] top-[10.6%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-mono text-[0.58rem] sm:text-[0.65rem] transition-all cursor-pointer whitespace-nowrap z-20 ${
            hasSockets 
              ? 'bg-cyan-500/25 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,212,255,0.4)] animate-pulse'
              : 'bg-black/85 border-white/10 text-slate-500 hover:border-white/30'
          }`}
          title="Click to toggle WebSockets telemetry channel"
        >
          <Radio size={12} className={hasSockets ? 'text-cyan-300' : 'text-slate-500'} />
          <span className="font-bold">{hasSockets ? 'WSS 60 FPS ACTIVE' : '+ WSS TELEMETRY'}</span>
        </button>

        {/* Node 6: SLA Retainer Daemon (Bottom Center: X: 490/860 = 57.0%, Y: 322/360 = 89.4%) */}
        <button
          type="button"
          onClick={() => onToggleAddon && onToggleAddon('sla_retainer')}
          className={`absolute left-[57.0%] top-[89.4%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-mono text-[0.58rem] sm:text-[0.65rem] transition-all cursor-pointer whitespace-nowrap z-20 ${
            hasSLA 
              ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.4)]'
              : 'bg-black/85 border-white/10 text-slate-500 hover:border-white/30'
          }`}
          title="Click to toggle SLA Retainer support"
        >
          <ShieldCheck size={12} className={hasSLA ? 'text-emerald-300' : 'text-slate-500'} />
          <span className="font-bold">{hasSLA ? '24/7 SLA GUARANTEE' : '+ 90-DAY SLA'}</span>
        </button>

        {/* Node 7: Database Cluster (X: 740/860 = 86.0%, Y: 85/360 = 23.6%) */}
        <div className="absolute left-[86.0%] top-[23.6%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
          <div className="w-10 h-10 sm:w-13 sm:h-13 rounded-xl bg-blue-500/15 border border-blue-400/70 shadow-[0_0_22px_rgba(59,130,246,0.35)] flex items-center justify-center text-blue-300">
            <Database size={20} className="sm:w-6 sm:h-6" />
          </div>
          <span className="font-mono text-[0.58rem] sm:text-[0.68rem] text-slate-200 mt-1 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            Database Cluster
          </span>
          <span className="text-[0.52rem] sm:text-[0.58rem] font-mono text-blue-400 whitespace-nowrap">Atlas // Prisma ORM</span>
        </div>

        {/* Node 8: AI Streaming Engine (X: 740/860 = 86.0%, Y: 275/360 = 76.4%) */}
        <div 
          onClick={() => onToggleAddon && onToggleAddon('ai_pipeline')}
          className={`absolute left-[86.0%] top-[76.4%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-all duration-300 hover:scale-105 ${
            hasAI ? 'opacity-100' : 'opacity-40 hover:opacity-75'
          }`}
          title="Click to toggle AI Pipeline scope"
        >
          <div className={`w-10 h-10 sm:w-13 sm:h-13 rounded-xl flex items-center justify-center transition-all ${
            hasAI 
              ? 'bg-purple-500/25 border border-purple-400/90 shadow-[0_0_30px_rgba(168,85,247,0.6)] text-purple-300' 
              : 'bg-white/5 border border-white/10 text-slate-500'
          }`}>
            <Bot size={20} className="sm:w-6 sm:h-6" />
          </div>
          <span className="font-mono text-[0.58rem] sm:text-[0.68rem] text-slate-200 mt-1 uppercase font-bold tracking-wider text-center whitespace-nowrap">
            AI Streaming Engine
          </span>
          <span className={`text-[0.52rem] sm:text-[0.58rem] font-mono whitespace-nowrap ${hasAI ? 'text-purple-400 font-bold' : 'text-slate-500'}`}>
            {hasAI ? 'Gemini 2.5 // RAG' : '+ ADD AI'}
          </span>
        </div>

      </div>

      {/* Dynamic Summary Bar below diagram */}
      <div className="mt-2.5 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.65rem] text-slate-400">
        <div className="flex items-center gap-3">
          <span className="text-slate-500">ACTIVE INFRASTRUCTURE:</span>
          <span className="text-cyan-300 font-bold">
            {3 + (hasMobile ? 1 : 0) + (hasAI ? 1 : 0) + (hasSockets ? 1 : 0) + (hasSLA ? 1 : 0)} CONNECTED CLUSTERS
          </span>
          <span className="text-white/20 hidden sm:inline">|</span>
          <span className="text-slate-500 hidden sm:inline">INTERACTION:</span>
          <span className="text-emerald-400 hidden sm:inline font-bold">Click any chip above to toggle scope</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-500">PIPELINE SECURITY:</span>
          <span className="text-emerald-400 font-bold">OWASP Top 10 // SSL 256-Bit TLS</span>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureBlueprintCore;
