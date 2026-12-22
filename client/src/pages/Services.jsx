import React, { useState, useEffect } from 'react';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Terminal, Database, Smartphone, Bot, Code, Globe, Shield, Zap, Layers, Cpu, 
  ArrowRight, CheckCircle2, Server, Workflow, Sparkles, RefreshCw, Radio, 
  HardDrive, Network, Share2, Eye, ShieldCheck, ChevronRight, Activity, Info
} from 'lucide-react';
import useSEO from '../hooks/useSEO';
import api from '../api';

const ICON_MAP = { Code, Database, Smartphone, Bot, Globe, Shield, Zap, Layers, Terminal, Cpu };

const INITIAL_SERVICES = [
  {
    _id: 'f1',
    title: 'Automation Pack',
    description: '3 custom automated workflows designed to eliminate repetitive operational bottlenecks. Delivered in 1 week.',
    stack: 'n8n · Make · Zapier · OpenAI',
    icon: 'Zap',
    badge: '1-Week Delivery',
    color: 'from-amber-400 via-orange-500 to-amber-600',
    accentColor: '#f59e0b',
    metrics: [
      { label: 'Pipeline Latency', value: '< 800ms' },
      { label: 'Time Saved', value: '~25 hrs/wk' },
      { label: 'Reliability', value: '99.9% Uptime' },
    ],
    architecture: {
      pipelineName: 'Event-Driven Automation Fabric',
      summary: 'Autonomous data pipeline that captures webhooks, triggers intelligent reasoning, and updates client records without human delay.',
      nodes: [
        { id: 'trigger', name: 'Inbound Webhook', tech: 'Stripe / CRM / Forms', type: 'Ingress', icon: Radio, desc: 'Captures external events via HMAC SHA-256 authenticated endpoints.' },
        { id: 'engine', name: 'Workflow Logic', tech: 'n8n / Node.js Engine', type: 'Processor', icon: Workflow, desc: 'Sanitizes payloads, runs business validations, and manages retry queues.' },
        { id: 'ai', name: 'Intelligence Core', tech: 'OpenAI GPT-4o / Claude', type: 'AI Decision', icon: Bot, desc: 'Parses unstructured messages, drafts responses, and auto-tags priority.' },
        { id: 'output', name: 'Target Destination', tech: 'Database / Slack / ERP', type: 'Egress', icon: HardDrive, desc: 'Synchronizes updated state across multiple platforms simultaneously.' },
      ],
      flowSteps: ['HTTP Event Ingest', 'Payload Transformation', 'Model Inference', 'Synced State'],
      security: 'TLS 1.3 · HMAC Signature Verification · Auto-Replay Dead Letter Queue',
    }
  },
  {
    _id: 'f2',
    title: 'MVP Launch',
    description: 'Your functional web app or custom SaaS built from scratch to production. Delivered in 4 to 6 weeks.',
    stack: 'Next.js · Supabase · Node.js · React',
    badge: 'Most Popular',
    color: 'from-cyan-400 via-blue-500 to-indigo-600',
    accentColor: '#06b6d4',
    metrics: [
      { label: 'Time to Ship', value: '4–6 Weeks' },
      { label: 'Lighthouse Score', value: '99/100 Core' },
      { label: 'Scalability', value: '50,000+ MAU' },
    ],
    architecture: {
      pipelineName: 'Full-Stack Modern SaaS Matrix',
      summary: 'High-speed modern web architecture combining server-rendered React components with secure relational persistence.',
      nodes: [
        { id: 'client', name: 'Client App', tech: 'Next.js 15 / React 19', type: 'Edge UI', icon: Globe, desc: 'Edge-rendered with zero cumulative layout shift and instant hydration.' },
        { id: 'edge', name: 'Edge Gateway', tech: 'Cloudflare / Vercel Edge', type: 'CDN & WAF', icon: Network, desc: 'Global edge caching, DDoS protection, and SSL handshake optimization.' },
        { id: 'db', name: 'Database & Auth', tech: 'Supabase / PostgreSQL', type: 'Storage', icon: Database, desc: 'Row-Level Security (RLS), automated daily backups, and realtime tables.' },
        { id: 'services', name: 'Payment & API', tech: 'Stripe / Resend / REST', type: 'Services', icon: Server, desc: 'Automated recurring subscriptions and instant transactional email dispatch.' },
      ],
      flowSteps: ['Hydrated Edge View', 'RPC / REST Call', 'RLS-Protected SQL', 'Webhook Sync'],
      security: 'JWT RSA-256 Tokens · CSP Strict Headers · Automated Point-In-Time Backups',
    }
  },
  {
    _id: 'f3',
    title: 'Full Build + IA',
    description: 'Enterprise-grade ecosystem combining custom software, private AI models, and fault-tolerant infrastructure.',
    stack: 'Full-stack custom · OpenAI · n8n · Firebase',
    badge: 'Enterprise Tier',
    color: 'from-violet-400 via-purple-500 to-indigo-600',
    accentColor: '#8b5cf6',
    metrics: [
      { label: 'Concurrency', value: '5,000+ Sockets' },
      { label: 'AI First-Token', value: '< 150ms TTFT' },
      { label: 'Security Grade', value: 'Zero-Trust Arch' },
    ],
    architecture: {
      pipelineName: 'Neural Enterprise Multi-Platform Stack',
      summary: 'Distributed microservices architecture equipped with private retrieval-augmented intelligence and real-time streaming.',
      nodes: [
        { id: 'omni', name: 'Cross-Platform UI', tech: 'Web + React Native Mobile', type: 'Omnichannel', icon: Smartphone, desc: 'Single coordinated design system across desktop, iOS, and Android.' },
        { id: 'cluster', name: 'Microservices API', tech: 'Node.js 22 / Fastify Cluster', type: 'Core Cluster', icon: Cpu, desc: 'High-throughput event loops with bidirectional WebSocket streaming.' },
        { id: 'rag', name: 'Semantic Memory', tech: 'Vector DB / Embedding RAG', type: 'AI Memory', icon: Bot, desc: 'Private document retrieval engine with cosine-similarity vector queries.' },
        { id: 'infra', name: 'Resilient Cloud', tech: 'Docker / Redis L1 / Atlas', type: 'Infrastructure', icon: Shield, desc: 'Distributed memory caching with automatic failover and container isolation.' },
      ],
      flowSteps: ['Duplex WebSocket', 'Internal gRPC', 'Cosine Vector Match', 'Hot Cache Commits'],
      security: 'End-to-End Encryption · Rate-Limited Redis Enforcers · OpenTelemetry Logs',
    }
  },
];

const Solutions = () => {
  useSEO({
    title: 'Services & Architecture Matrix | Stepping Stones',
    description: 'Explore Stepping Stones service offerings with our interactive Live Architecture Matrix. Real-time visual blueprints for Automation, MVP Launch, and Enterprise AI systems.',
  });

  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const [cards, setCards] = useState(INITIAL_SERVICES);
  // Track which service card has active Architecture Matrix open: string id or null
  const [activeMatrixId, setActiveMatrixId] = useState(null);
  // Track which node is selected inside the active matrix
  const [selectedNodeId, setSelectedNodeId] = useState({});

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        if (res.data.success && res.data.data.length > 0) {
          // Merge API data with architectural blueprints
          const merged = INITIAL_SERVICES.map(initService => {
            const remote = res.data.data.find(d => d.title.toLowerCase() === initService.title.toLowerCase());
            return remote ? { ...initService, ...remote, architecture: initService.architecture } : initService;
          });
          setCards(merged);
        }
      } catch {
        // Silently fall back to initial data
      }
    };
    fetchServices();
  }, []);

  const toggleMatrix = (id) => {
    setActiveMatrixId(prev => (prev === id ? null : id));
  };

  return (
    <>
      <main className="flex-1 pt-32 pb-24 relative overflow-hidden bg-[#050508] text-white">
        {/* Animated Circuit Path Background */}
        <motion.div 
          style={{ y: yPos }}
          className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        >
          <svg className="w-full h-[200%]" xmlns="http://www.w3.org/2000/svg">
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M10 10h80v80h-80z" fill="none" stroke="currentColor" strokeWidth="1"/>
              <circle cx="10" cy="10" r="3" fill="currentColor"/>
              <circle cx="90" cy="90" r="3" fill="currentColor"/>
              <path d="M10 10l80 80M10 90l80-80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)"/>
          </svg>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold tracking-widest uppercase mb-4"
            >
              <Network size={14} className="animate-pulse" />
              Interactive Systems Catalog
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 tracking-tight pb-2 break-words"
            >
              Web Apps, SaaS &amp; Automations
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 mt-4 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed"
            >
              Click any service below to launch its <span className="text-cyan-400 font-mono font-bold">Live Architecture Matrix</span> and inspect the living data pipeline.
            </motion.p>
          </div>

          {/* Service Cards with Live Architecture Matrix Preview */}
          <div className="space-y-8 sm:space-y-10 mb-24">
            {cards.map((card, index) => {
              const Icon = ICON_MAP[card.icon] || Code;
              const isMatrixOpen = activeMatrixId === card._id;
              const activeNodeIdx = selectedNodeId[card._id] ?? 0;
              const activeNode = card.architecture.nodes[activeNodeIdx] || card.architecture.nodes[0];

              return (
                <motion.div
                  key={card._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`rounded-2xl border transition-all duration-300 relative overflow-hidden shadow-2xl ${
                    isMatrixOpen 
                      ? 'bg-[#0a0c16] border-cyan-500/40 shadow-cyan-500/10 ring-1 ring-cyan-500/20' 
                      : 'bg-slate-900/60 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Subtle Ambient Radial Glow */}
                  <div 
                    className={`absolute -top-32 -right-32 w-64 h-64 rounded-full bg-gradient-to-br ${card.color} opacity-10 blur-3xl pointer-events-none`} 
                  />

                  {/* Top Bar of Service Card */}
                  <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shrink-0 shadow-lg border border-white/10`}>
                        <Icon size={28} strokeWidth={2} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`text-[0.65rem] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 uppercase tracking-wider text-slate-300`}>
                            {card.badge}
                          </span>
                          <span className="text-slate-500 text-xs font-mono">
                            {card.stack}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{card.title}</h2>
                      </div>
                    </div>

                    {/* Interactive Matrix Toggle Trigger */}
                    <div className="flex items-center gap-3 self-start md:self-auto">
                      <button
                        type="button"
                        onClick={() => toggleMatrix(card._id)}
                        className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-md ${
                          isMatrixOpen
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/20 ring-1 ring-cyan-400/50'
                            : 'bg-white/10 hover:bg-white/15 text-cyan-300 border border-white/10'
                        }`}
                      >
                        <Share2 size={14} className={isMatrixOpen ? 'rotate-180 transition-transform' : ''} />
                        <span>{isMatrixOpen ? 'Close Matrix' : 'Live Architecture Matrix ⚡'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Standard Summary (when matrix is collapsed) */}
                  {!isMatrixOpen && (
                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/5">
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl pt-4">
                        {card.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleMatrix(card._id)}
                        className="text-xs font-mono text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 self-start shrink-0 group/link pt-2 md:pt-0"
                      >
                        <span>Inspect Tech Blueprint</span>
                        <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  )}

                  {/* LIVE ARCHITECTURE MATRIX PREVIEW (Interactive Expandable Blueprint) */}
                  <AnimatePresence>
                    {isMatrixOpen && (
                      <motion.div
                        key="matrix-content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="border-t border-cyan-500/30 bg-[#07080f]/90 overflow-hidden"
                      >
                        <div className="p-6 sm:p-8 space-y-6">
                          
                          {/* Matrix Banner & Telemetry Specs */}
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/[0.02] p-4 sm:p-5 rounded-xl border border-white/10">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                                  {card.architecture.pipelineName}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                                {card.architecture.summary}
                              </p>
                            </div>

                            {/* Metrics pill strip */}
                            <div className="flex items-center gap-2 sm:gap-4 shrink-0 overflow-x-auto pb-1 lg:pb-0">
                              {card.metrics.map((m, mi) => (
                                <div key={mi} className="bg-black/50 border border-white/10 px-3 py-1.5 rounded-lg text-center min-w-[90px]">
                                  <span className="text-[0.65rem] text-slate-400 uppercase font-mono block">{m.label}</span>
                                  <span className="text-xs font-bold text-white font-mono">{m.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* INTERACTIVE VISUAL PIPELINE GRAPH */}
                          <div className="space-y-2">
                            <span className="text-[0.7rem] font-mono text-slate-400 uppercase tracking-wider block">
                              Connected Pipeline Flow (Click node to inspect):
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative">
                              {card.architecture.nodes.map((node, ni) => {
                                const NodeIcon = node.icon;
                                const isNodeActive = activeNodeIdx === ni;

                                return (
                                  <div
                                    key={node.id}
                                    onClick={() => setSelectedNodeId(prev => ({ ...prev, [card._id]: ni }))}
                                    className={`relative p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group/node ${
                                      isNodeActive
                                        ? 'bg-cyan-950/40 border-cyan-400 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400/40'
                                        : 'bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/5'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-center justify-between mb-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover/node:scale-110 ${
                                          isNodeActive ? 'bg-cyan-500 text-black' : 'bg-white/10 text-cyan-400'
                                        }`}>
                                          <NodeIcon size={16} />
                                        </div>
                                        <span className={`text-[0.65rem] font-mono px-2 py-0.5 rounded-full ${
                                          isNodeActive ? 'bg-cyan-400/20 text-cyan-300 font-bold' : 'text-slate-500 bg-white/5'
                                        }`}>
                                          Node 0{ni + 1}
                                        </span>
                                      </div>

                                      <h3 className={`text-sm font-bold transition-colors ${
                                        isNodeActive ? 'text-white' : 'text-slate-200'
                                      }`}>
                                        {node.name}
                                      </h3>

                                      <p className="text-xs font-mono text-cyan-400/90 mt-0.5">
                                        {node.tech}
                                      </p>
                                    </div>

                                    {/* Connection Arrow Indicator */}
                                    {ni < card.architecture.nodes.length - 1 && (
                                      <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-500">
                                        <ChevronRight size={14} className="text-cyan-400/60 animate-pulse" />
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* ACTIVE NODE INSPECTION DRAWER */}
                          <div className="bg-black/60 rounded-xl border border-white/10 p-5 font-mono text-xs">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                              <div className="flex items-center gap-2 text-cyan-300">
                                <Info size={14} />
                                <span className="font-bold uppercase tracking-wider text-[0.7rem]">
                                  Active Node Inspector: {activeNode.name} [{activeNode.type}]
                                </span>
                              </div>
                              <span className="text-[0.7rem] text-slate-400">
                                Transport: {card.architecture.flowSteps[activeNodeIdx] || 'Internal Bus'}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 items-center">
                              <div className="md:col-span-8 text-slate-300 text-xs leading-relaxed font-sans">
                                {activeNode.desc}
                              </div>
                              <div className="md:col-span-4 bg-white/[0.03] p-3 rounded-lg border border-white/5 text-[0.7rem] space-y-1 text-slate-400">
                                <div className="flex justify-between">
                                  <span>Protocol:</span>
                                  <span className="text-slate-200 font-mono">TLS 1.3 / gRPC</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>State:</span>
                                  <span className="text-emerald-400 font-mono font-bold">100% Deterministic</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Security & Reliability Footer */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400 pt-2 border-t border-white/5 font-mono">
                            <div className="flex items-center gap-2 text-emerald-400 text-[0.7rem]">
                              <ShieldCheck size={14} />
                              <span>{card.architecture.security}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleMatrix(card._id)}
                              className="text-slate-400 hover:text-white underline text-[0.7rem] self-start sm:self-auto"
                            >
                              Collapse Blueprint
                            </button>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </div>

          {/* Terminal Audit Console / Senior Flex */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">The Stepping Stone Audit</h2>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl shadow-primary/20">
              {/* Console Header */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-mono text-sm">
                  <Terminal size={14} />
                  <span>system_analytics_v2.log</span>
                </div>
              </div>
              
              {/* Console Body */}
              <div className="bg-[#0A0A0A] p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed text-slate-300 relative overflow-x-auto no-scrollbar">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-[100px] pointer-events-none" />
                
                <div className="flex gap-4">
                  <span className="select-none text-slate-600">1</span>
                  <span><span className="text-emerald-400">root@stepping-stone</span> <span className="text-blue-400">~/audit</span> $ ./run_diagnostics</span>
                </div>
                <div className="flex gap-4">
                  <span className="select-none text-slate-600">2</span>
                  <span className="text-slate-500">Initializing deep scan of legacy infrastructure...</span>
                </div>
                <div className="flex gap-4 mt-2">
                  <span className="select-none text-slate-600">3</span>
                  <span className="text-yellow-400">&gt; Optimization found: -40% Latency</span>
                </div>
                <div className="flex gap-4">
                  <span className="select-none text-slate-600">4</span>
                  <span className="text-emerald-400">&gt; Mobile UX: Fluid (0.00 CLS)</span>
                </div>
                <div className="flex gap-4">
                  <span className="select-none text-slate-600">5</span>
                  <span className="text-cyan-400">&gt; Architecture: Deterministic &amp; Auto-Scaling</span>
                </div>
                <div className="flex gap-4 mt-2">
                  <span className="select-none text-slate-600">6</span>
                  <span><span className="text-emerald-400">root@stepping-stone</span> <span className="text-blue-400">~/audit</span> $ <span className="animate-pulse">_</span></span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default Solutions;
