import React from 'react';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  ArrowRight, 
  Sparkles, 
  Cpu, 
  Lock, 
  GitBranch, 
  Server, 
  Activity, 
  Bot, 
  CheckCircle2, 
  Layers, 
  Users, 
  Check, 
  Terminal, 
  AlertTriangle 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';

const DOCTRINES = [
  {
    num: '01',
    title: 'Mathematical Transparency',
    tag: 'FIXED-SCOPE ARCHITECTURE',
    desc: 'We reject open-ended billable hours. Every engagement is quoted with mathematical precision via clear milestone deliverables, sprint horizons, and zero hidden overhead.',
  },
  {
    num: '02',
    title: 'Code as Institutional Capital',
    tag: '5-YEAR LONGEVITY',
    desc: 'We do not build disposable throwaway code. Every database schema, API route, and UI component is architected as durable, maintainable institutional capital that your company owns 100%.',
  },
  {
    num: '03',
    title: 'Sub-Second Velocity',
    tag: 'RAPID SPRINT CYCLES',
    desc: 'By eliminating bureaucratic sales layers and endless committee reviews, our systems go from architectural blueprint to live cloud deployment in 2 to 6 weeks with automated CI/CD staging.',
  },
  {
    num: '04',
    title: 'Direct Architect Pairing',
    tag: 'ZERO MIDDLEMEN',
    desc: 'You only ever converse with the senior engineers who design and code your platform. Technical decisions are made in seconds directly with the builders, not routed through project managers.',
  },
];

const SOVEREIGN_STANDARDS = [
  {
    icon: Zap,
    title: 'Sub-100ms Edge Performance',
    tag: 'LIGHTHOUSE 100%',
    desc: 'Engineered for sub-second TTFB, ultra-lean JavaScript bundles, server-side caching, and fluid 60 FPS WebGL micro-interactions that convert.',
    specs: ['Core Web Vitals 100%', 'Edge CDN Caching', 'Optimized Asset Pipelines']
  },
  {
    icon: Lock,
    title: '100% IP & Code Sovereignty',
    tag: 'ZERO VENDOR LOCK-IN',
    desc: 'You retain full legal ownership of all source code. Complete Git repository handover, production Dockerfiles, and independent infrastructure hosting.',
    specs: ['Full Git Repo Transfer', 'Dockerized Orchestration', 'Self-Hostable Architecture']
  },
  {
    icon: Shield,
    title: 'Zero-Trust Security & Hardening',
    tag: 'OWASP TOP 10',
    desc: 'Hardened against modern automated threat vectors. Cloudflare Turnstile anti-bot, JWT/RBAC role isolation, strict CORS, and sanitized database queries.',
    specs: ['Turnstile Anti-Bot', 'RBAC Role Perimeter', 'Automated Vulnerability Audits']
  },
  {
    icon: Bot,
    title: 'Autonomous AI & Real-Time Pipelines',
    tag: 'GEMINI 2.0 & WEBSOCKETS',
    desc: 'Native integration of cutting-edge LLMs, RAG knowledge bases, vector search, and sub-second WebSocket telemetry streaming directly into your operational workflow.',
    specs: ['Multimodal AI Streaming', 'Live WebSocket Feeds', 'Vector RAG Pipelines']
  },
];

const About = () => {
  useSEO({
    title: 'About // Sovereign Engineering Syndicate',
    description: 'Stepping Stones is a high-leverage engineering syndicate. No sales middlemen, zero templates, direct architect-to-founder pairing.',
  });

  return (
    <>
      <main className="flex-1 relative overflow-hidden bg-[#050508] pt-28 sm:pt-36 pb-24 blueprint-grid">
        {/* Subtle radial overlay for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">

          {/* ── 1. THE SOVEREIGN MANIFESTO (HERO) ────────────────────── */}
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-24">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-6"
            >
              <Sparkles size={13} className="text-cyan-400" />
              <span>FIRM MANIFESTO // SOVEREIGN ARCHITECTS // EST. 2024</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[1.08] mb-6"
            >
              WE ARE NOT AN AGENCY. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-secondary to-blue-500">
                A HIGH-LEVERAGE SYNDICATE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 font-mono text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10"
            >
              We eliminated the traditional agency bloat: no account managers, no junior hand-offs, no billable-hour padding. Just senior systems architects writing production code directly with founders and CTOs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-secondary to-blue-500 hover:scale-[1.02] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all cursor-pointer"
              >
                <span>Initialize Transmission</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 rounded-xl border border-white/20 hover:border-cyan-400/60 bg-white/[0.02] hover:bg-white/[0.05] text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Calculate Scope Blueprint</span>
              </Link>
            </motion.div>
          </div>

          {/* ── 2. PRODUCTION TELEMETRY HUD ───────────────────────────── */}
          <div className="mb-24 rounded-2xl bg-[#07080e]/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              <div className="p-4 space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-white font-mono block">100%</span>
                <span className="text-[0.68rem] font-mono text-cyan-300 uppercase tracking-wider block font-bold">
                  Code Sovereignty & Transfer
                </span>
                <p className="text-[0.62rem] font-mono text-slate-500">Full Git repo handover upon completion</p>
              </div>

              <div className="p-4 space-y-1 pt-6 lg:pt-4">
                <span className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono block">&lt; 80ms</span>
                <span className="text-[0.68rem] font-mono text-cyan-300 uppercase tracking-wider block font-bold">
                  Global Edge Response Time
                </span>
                <p className="text-[0.62rem] font-mono text-slate-500">Lighthouse 100% core web vitals</p>
              </div>

              <div className="p-4 space-y-1 pt-6 lg:pt-4">
                <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono block">24 Hours</span>
                <span className="text-[0.68rem] font-mono text-cyan-300 uppercase tracking-wider block font-bold">
                  Specification Turnaround
                </span>
                <p className="text-[0.62rem] font-mono text-slate-500">Exhaustive technical audit & roadmap</p>
              </div>

              <div className="p-4 space-y-1 pt-6 lg:pt-4">
                <span className="text-3xl sm:text-4xl font-black text-white font-mono block">0</span>
                <span className="text-[0.68rem] font-mono text-cyan-300 uppercase tracking-wider block font-bold">
                  Sales Middlemen & Juniors
                </span>
                <p className="text-[0.62rem] font-mono text-slate-500">Direct senior systems architect access</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.62rem] text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>OPERATIONAL PIPELINE: OPTIMAL STATUS</span>
              </div>
              <div>
                <span>REGIONAL HUBS: ALGIERS // REMOTE-FIRST // GLOBAL CLIENTS</span>
              </div>
            </div>
          </div>

          {/* ── 3. THE "ANTI-MIDDLEMAN" ARCHITECTURE COMPARISON ─────── */}
          <section className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase font-mono">
                THE STRUCTURAL PARADIGM
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-2 uppercase tracking-tight">
                Why Legacy Agencies Fail You
              </h2>
              <p className="text-slate-400 font-mono text-xs sm:text-sm mt-3">
                Traditional agencies add layers to justify bloated retainers. We strip the layers to maximize engineering impact.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              
              {/* TRADITIONAL AGENCY CARD */}
              <div className="rounded-3xl bg-[#090a0f] border border-red-500/20 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl bg-red-500/10 border-b border-l border-red-500/30 text-red-400 font-mono text-[0.62rem] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle size={12} />
                  <span>The Legacy Agency Trap</span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight mb-2">
                    Bureaucratic Dilution Pipeline
                  </h3>
                  <p className="text-slate-400 font-mono text-xs mb-8 leading-relaxed">
                    Every added layer introduces communication loss, project drag, and billable-hour incentives that penalize fast delivery.
                  </p>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-slate-300">
                      <span>01. Client Founder / Vision</span>
                      <span className="text-[0.65rem] text-slate-500">Initiates Scope</span>
                    </div>
                    <div className="text-center text-slate-600">↓ 35% Translation Loss</div>
                    
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-slate-400">
                      <span>02. Sales Representative</span>
                      <span className="text-[0.65rem] text-amber-500/80">Commission Goal</span>
                    </div>
                    <div className="text-center text-slate-600">↓ 2-Week Meeting Drag</div>

                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-slate-400">
                      <span>03. Account & Project Managers</span>
                      <span className="text-[0.65rem] text-slate-500">Jira Gatekeepers</span>
                    </div>
                    <div className="text-center text-slate-600">↓ Junior Handoff</div>

                    <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 flex items-center justify-between text-red-300">
                      <span>04. Outsourced / Junior Coder</span>
                      <span className="text-[0.65rem] text-red-400 font-bold">Fragile Codebase</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[0.68rem] text-red-400">
                  <span>OUTCOME: 6+ Month Drag</span>
                  <span>High Friction · Bloated Retainers</span>
                </div>
              </div>

              {/* STEPPING STONES SYNDICATE CARD */}
              <div className="rounded-3xl bg-gradient-to-b from-cyan-950/30 via-[#07080e] to-black border border-cyan-400/60 p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(0,212,255,0.15)] relative overflow-hidden">
                <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl bg-cyan-400 text-black font-mono text-[0.62rem] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_12px_rgba(0,212,255,0.5)]">
                  <CheckCircle2 size={12} />
                  <span>The Stepping Stones Standard</span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight mb-2">
                    Direct Senior Systems Pairing
                  </h3>
                  <p className="text-slate-400 font-mono text-xs mb-8 leading-relaxed">
                    You collaborate directly with senior architects who write production code. High-bandwidth communication and instant decision-making.
                  </p>

                  <div className="space-y-4 font-mono text-xs">
                    <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-between text-white font-bold">
                      <span className="flex items-center gap-2">
                        <Users size={14} className="text-cyan-400" />
                        <span>Client Founder / Technical Lead</span>
                      </span>
                      <span className="text-[0.65rem] text-cyan-300">Direct Partner</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-cyan-400 font-mono text-xs py-1">
                      <Activity size={12} className="animate-pulse" />
                      <span>Zero-Latency Direct Collaboration</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-cyan-500/20 border border-cyan-400/80 shadow-[0_0_15px_rgba(0,212,255,0.2)] flex items-center justify-between text-white font-bold">
                      <span className="flex items-center gap-2">
                        <Cpu size={14} className="text-cyan-400" />
                        <span>Senior Systems Architect</span>
                      </span>
                      <span className="text-[0.65rem] text-emerald-400 font-bold">Hands-On Code</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-emerald-400 font-mono text-xs py-1">
                      <span>↓ Automated CI/CD Continuous Staging</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-between text-white font-bold">
                      <span className="flex items-center gap-2">
                        <Server size={14} className="text-emerald-400" />
                        <span>Production Sovereign Cloud</span>
                      </span>
                      <span className="text-[0.65rem] text-emerald-300 font-bold">100% IP Transfer</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-cyan-400/20 flex items-center justify-between font-mono text-[0.68rem] text-cyan-300 font-bold">
                  <span>OUTCOME: 2–6 Week Delivery</span>
                  <span>Lighthouse 100% · Fixed Milestones</span>
                </div>
              </div>

            </div>
          </section>

          {/* ── 4. SOVEREIGN ENGINEERING STANDARDS (BENTO GRID) ──────── */}
          <section className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase font-mono">
                NON-NEGOTIABLE ARCHITECTURE
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-2 uppercase tracking-tight">
                Sovereign Technical Standards
              </h2>
              <p className="text-slate-400 font-mono text-xs sm:text-sm mt-3">
                Every platform shipped from our firm adheres to these baseline engineering specifications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SOVEREIGN_STANDARDS.map((std, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#07080e]/95 border border-white/10 hover:border-cyan-400/50 p-6 sm:p-8 transition-all hover:bg-white/[0.02] shadow-xl group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                        <std.icon size={22} />
                      </div>
                      <span className="font-mono text-[0.62rem] text-cyan-300 font-bold bg-cyan-400/10 px-2.5 py-1 rounded border border-cyan-400/20 uppercase tracking-wider">
                        {std.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-2">
                      {std.title}
                    </h3>
                    <p className="text-slate-400 font-mono text-xs leading-relaxed mb-6">
                      {std.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                    {std.specs.map((spec, si) => (
                      <span key={si} className="text-[0.65rem] font-mono text-slate-300 bg-white/5 px-2.5 py-1 rounded flex items-center gap-1.5 border border-white/5">
                        <Check size={11} className="text-cyan-400" />
                        <span>{spec}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── 5. THE 4 OPERATIONAL DOCTRINES ──────────────────────── */}
          <section className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase font-mono">
                CODE OF CONDUCT
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-2 uppercase tracking-tight">
                Our Operational Doctrines
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DOCTRINES.map((doc) => (
                <div
                  key={doc.num}
                  className="rounded-2xl bg-[#07080e]/80 border border-white/10 p-6 sm:p-7 backdrop-blur-xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl font-black text-white/10 font-mono">
                      {doc.num}
                    </span>
                    <span className="text-[0.6rem] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      // {doc.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white uppercase tracking-tight mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-slate-400 font-mono text-xs leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 6. EXECUTIVE INTAKE TERMINAL (CTA) ──────────────────── */}
          <section className="max-w-4xl mx-auto text-center">
            <div className="rounded-3xl bg-gradient-to-r from-cyan-950/20 via-black to-slate-950 border border-cyan-400/40 p-8 sm:p-14 relative overflow-hidden shadow-[0_0_50px_rgba(0,212,255,0.1)]">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-5 text-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                <Terminal size={22} />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[0.65rem] uppercase tracking-widest mb-3">
                <Activity size={11} className="animate-pulse" />
                <span>ACTIVE CO-ENGINEERING CALENDAR</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">
                Ready to Deploy Sovereign Infrastructure?
              </h3>

              <p className="text-slate-400 font-mono text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Connect directly with senior systems architects. We analyze your requirements, verify technical scope, and return an architectural blueprint within 24 hours.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-secondary to-blue-500 hover:scale-[1.02] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all cursor-pointer"
                >
                  <span>Transmit Specifications</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/pricing"
                  className="px-8 py-4 rounded-xl border border-white/20 hover:border-cyan-400 text-white font-mono text-xs uppercase tracking-wider font-bold transition-all bg-white/[0.02] hover:bg-white/[0.05]"
                >
                  <span>Simulate Architecture Scope</span>
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default About;
