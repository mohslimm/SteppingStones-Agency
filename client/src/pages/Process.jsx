import React, { useState } from 'react';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Cpu, Hammer, Rocket, HeartPulse, ArrowRight, Clock, 
  Terminal, CheckCircle2, Code2, Activity, Copy, Check, Eye, ChevronRight, Layers, ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';

const phases = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & Audit',
    duration: '3–5 days',
    color: 'from-amber-500 to-orange-600',
    accentColor: '#f59e0b',
    desc: 'We don\'t start building until we fully understand what we\'re replacing or building upon. Every engagement starts with a deep dive.',
    steps: [
      { name: 'Codebase and infrastructure review', note: 'Deep scan of legacy dependencies & architecture bottlenecks' },
      { name: 'Core Web Vitals & Lighthouse audit', note: 'Measuring real-world TTFB, LCP, CLS, and FID' },
      { name: 'Security vulnerability scan', note: 'OWASP Top 10 automated penetration & injection testing' },
      { name: 'UX friction mapping', note: 'Identifying drop-off points in user interaction flows' },
      { name: 'Stakeholder requirements extraction', note: 'Aligning business KPIs with hard technical targets' },
      { name: 'Competitive landscape analysis', note: 'Benchmarking performance against category leaders' },
    ],
    deliverable: 'Technical Audit Report + Prioritized Roadmap',
    terminal: {
      file: 'audit_telemetry.sh',
      command: 'npx steppingstones audit --target=client.prod --full',
      metrics: [
        { label: 'Lighthouse Score', value: '99 / 100', color: 'text-emerald-400' },
        { label: 'Target Latency', value: '< 35ms TTFB', color: 'text-amber-400' },
        { label: 'Security Grade', value: 'A+ (0 CVEs)', color: 'text-cyan-400' },
      ],
      output: `[AUDIT_INIT] Connecting to client domain...
[SSL/TLS] TLS 1.3 Strict | HSTS Max-Age: 31536000 | Grade: A+
[CORE_VITALS] FCP: 0.4s | LCP: 0.8s | CLS: 0.00 | TBT: 0ms
[VULNERABILITIES] 0 Critical, 0 High, 2 Deprecated libraries identified
[REPORT] Compiled 18-page Architecture Blueprint & Priority Matrix.`
    }
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Architecture Design',
    duration: '3–7 days',
    color: 'from-violet-500 to-indigo-600',
    accentColor: '#8b5cf6',
    desc: 'Architecture decisions made here define the entire project. We design for your traffic patterns, team size, and 3-year growth horizon — not just today.',
    steps: [
      { name: 'System architecture diagram', note: 'Decoupled services, event loops & edge execution map' },
      { name: 'Database schema & indexing strategy', note: 'B-tree index optimization and multi-tenant partitioning' },
      { name: 'API contract definition', note: 'Type-safe OpenAPI 3.1 & tRPC payload specifications' },
      { name: 'Authentication & security layer design', note: 'Stateless JWT RSA-256 + token rotation mechanics' },
      { name: 'Third-party integration planning', note: 'Stripe, AI inference APIs, and CRM webhooks' },
      { name: 'Scalability stress model', note: '10k concurrent socket sessions simulated' },
    ],
    deliverable: 'Architecture Blueprint + Tech Stack Decision Doc',
    terminal: {
      file: 'topology_spec.ts',
      command: 'deno eval "import { verifyTopology } from \'@spec/core\'"',
      metrics: [
        { label: 'DB Indexing', value: 'B-Tree Optimized', color: 'text-indigo-400' },
        { label: 'Throughput', value: '10k req/sec', color: 'text-violet-400' },
        { label: 'Auth Vector', value: 'JWT RSA-256', color: 'text-emerald-400' },
      ],
      output: `// System Architecture Contract
export interface SystemTopology {
  edge: "Cloudflare Workers (Distributed)";
  backend: "Node.js 22 LTS / Fastify Runtime";
  database: "MongoDB Atlas ReplicaSet + Redis L1 Cache";
  auth: { type: "Bearer RSA-256", rateLimit: "100req/min/ip" };
  dataIsolation: "Strict Tenant Partitioning Enforced";
}`
    }
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Engineering Sprint',
    duration: '2–10 weeks',
    color: 'from-cyan-500 to-blue-600',
    accentColor: '#06b6d4',
    desc: 'Precision engineering in 1-week sprints. You get visibility into every build cycle — no black box, no surprises at delivery.',
    steps: [
      { name: 'Weekly sprint demos via Loom or live call', note: 'Interactive live walk-through every Friday' },
      { name: 'Git-based progress tracking', note: 'Atomic commits with direct GitHub board access' },
      { name: 'Staging environment with real data', note: 'Ephemeral previews for each pull request' },
      { name: 'Code review by senior engineers', note: 'Strict linting, memory profile & typing guarantees' },
      { name: 'Mobile-first responsive implementation', note: 'Tested across 12 physical device viewports' },
      { name: 'Automated test coverage', note: 'Unit, integration, and Playwright E2E suites' },
    ],
    deliverable: 'Staged Application + Sprint Report per Week',
    terminal: {
      file: 'sprint_telemetry.log',
      command: 'git log --oneline -n 4 && npm test',
      metrics: [
        { label: 'E2E Tests', value: '142 / 142 Passing', color: 'text-emerald-400' },
        { label: 'Bundle Size', value: '64.2 kB gzip', color: 'text-cyan-400' },
        { label: 'Sprint Pace', value: 'On Schedule (100%)', color: 'text-blue-400' },
      ],
      output: `✔ PASS tests/auth.spec.ts (14 tests) [124ms]
✔ PASS tests/realtime_sync.spec.ts (28 tests) [380ms]
✔ PASS tests/billing_flow.spec.ts (18 tests) [210ms]
------------------------------------------------------
All 142 integration tests passed cleanly in 2.4s.
Artifact bundle: 64.2 kB (tree-shaken, zero memory leaks).`
    }
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Deployment',
    duration: '2–5 days',
    color: 'from-emerald-500 to-teal-600',
    accentColor: '#10b981',
    desc: 'Zero-downtime deployments. We configure your CI/CD pipeline, run final load tests, and hand over a production-ready system with documentation.',
    steps: [
      { name: 'Pre-launch load & stress testing', note: 'Simulating traffic spikes up to 5,000 req/sec' },
      { name: 'CI/CD pipeline setup (GitHub Actions / Railway)', note: 'Automated build, test, and release triggers' },
      { name: 'DNS & SSL configuration', note: 'Global CDN edge propagation with zero downtime' },
      { name: 'Monitoring & alerting integration', note: 'Real-time telemetry, Sentry & health checks' },
      { name: 'Full handover documentation', note: 'Architecture wiki, API docs, and runbooks' },
      { name: 'Team onboarding walkthrough', note: 'Recorded hands-on orientation for your internal team' },
    ],
    deliverable: 'Live Production System + Full Handover Docs',
    terminal: {
      file: 'deploy_pipeline.yml',
      command: 'steppingstones release --env=production --zero-downtime',
      metrics: [
        { label: 'Downtime', value: '0.00 ms (Blue/Green)', color: 'text-emerald-400' },
        { label: 'DNS Propagation', value: '100% Global', color: 'text-teal-400' },
        { label: 'Health Status', value: 'HTTP 200 OK', color: 'text-cyan-400' },
      ],
      output: `[DEPLOY] Triggering Blue/Green container swap...
[BUILD] Container SHA-256 verified. Image size: 48MB.
[HEALTHCHECK] Primary cluster responding in 18ms.
[TRAFFIC] Migrated 100% live traffic to production cluster.
[STATUS] Zero downtime release completed. System LIVE.`
    }
  },
  {
    number: '05',
    icon: HeartPulse,
    title: 'Retainer & Growth',
    duration: 'Ongoing',
    color: 'from-rose-500 to-pink-600',
    accentColor: '#f43f5e',
    desc: 'The best systems evolve. Our growth retainer gives you a dedicated engineering team that ships new features, monitors performance, and responds to incidents.',
    steps: [
      { name: 'Dedicated monthly engineering hours', note: 'Guaranteed senior capacity reserved for your roadmap' },
      { name: 'Feature roadmap management', note: 'Bi-weekly sprint planning and backlog grooming' },
      { name: 'Proactive performance monitoring', note: 'Catching latency regressions before users notice' },
      { name: '24-hour incident response SLA', note: 'Direct PagerDuty escalation line for critical bugs' },
      { name: 'Monthly engineering report', note: 'Detailed breakdown of hours, commits, and optimizations' },
      { name: 'Quarterly architecture review', note: 'Continuous upgrades to keep your stack bleeding-edge' },
    ],
    deliverable: 'Monthly Engineering Report + Feature Releases',
    terminal: {
      file: 'telemetry_monitor.sys',
      command: 'steppingstones monitor --sla --live',
      metrics: [
        { label: 'Uptime SLA', value: '99.98%', color: 'text-emerald-400' },
        { label: 'Incident SLA', value: '< 15 Min Response', color: 'text-rose-400' },
        { label: 'Sprint Capacity', value: 'Active / Reserved', color: 'text-pink-400' },
      ],
      output: `[SLA_MONITOR] Uptime (30d): 99.98% | Mean Latency: 28ms
[INCIDENT_LOG] 0 Unresolved P1/P2 tickets.
[ROADMAP_SPRINT] Feature Release v2.4 in progress.
[AUTO_HEAL] Zero memory spikes detected. Clusters healthy.`
    }
  },
];

const Process = () => {
  useSEO({
    title: 'Engineering Process & Methodology | Stepping Stones',
    description: 'Explore the 5-phase engineering methodology at Stepping Stones. Transparent architecture, weekly sprints, zero-downtime launches, and interactive telemetry inspection.',
  });

  // State to track which view is active per phase: 'checklist' | 'inspect'
  const [activeViews, setActiveViews] = useState({});
  // State to track selected step per phase for deep inspecting
  const [selectedSteps, setSelectedSteps] = useState({});
  // Copy state for terminal snippets
  const [copiedPhase, setCopiedPhase] = useState(null);

  const toggleView = (phaseIndex, view) => {
    setActiveViews(prev => ({
      ...prev,
      [phaseIndex]: view
    }));
  };

  const handleCopy = (phaseIndex, text) => {
    navigator.clipboard.writeText(text);
    setCopiedPhase(phaseIndex);
    setTimeout(() => setCopiedPhase(null), 2000);
  };

  return (
    <>
      <main className="flex-1 relative overflow-hidden bg-[#050508]">

        {/* Hero */}
        <section className="pt-40 pb-20 text-center max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-xs font-mono font-bold tracking-widest uppercase mb-4"
          >
            <Activity size={14} className="animate-pulse" />
            Deterministic Engineering Framework
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight mt-2 mb-6 leading-tight break-words"
          >
            How We
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-secondary">
              Build Systems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Five phases. Zero black-box surprises. Click any step below or switch to{' '}
            <span className="text-cyan-400 font-mono font-bold">Inspect Mode</span> to explore the live technical blueprints.
          </motion.p>
        </section>

        {/* Phase Timeline with Interactive Step Inspect */}
        <section className="pb-24 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="relative">
            {/* Ambient vertical connector line */}
            <div className="hidden md:block absolute left-[28px] top-8 bottom-8 w-px bg-gradient-to-b from-amber-500 via-cyan-500 to-rose-500 opacity-20 pointer-events-none" />

            <div className="space-y-10 sm:space-y-12">
              {phases.map((phase, i) => {
                const currentView = activeViews[i] || 'checklist';
                const activeStepIdx = selectedSteps[i] ?? 0;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex flex-col md:flex-row gap-4 sm:gap-8 items-start group"
                  >
                    {/* Node / Phase Badge */}
                    <div className="shrink-0 flex items-center gap-3 md:block relative z-10">
                      <div 
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center shadow-lg shadow-black/50 group-hover:scale-105 transition-all duration-300 border border-white/10`}
                      >
                        <phase.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div className="md:hidden">
                        <span className={`text-xs font-mono font-bold bg-gradient-to-r ${phase.color} bg-clip-text text-transparent uppercase tracking-widest`}>
                          Phase {phase.number}
                        </span>
                        <h2 className="text-lg font-bold text-white leading-tight">{phase.title}</h2>
                      </div>
                    </div>

                    {/* Card container */}
                    <div className="flex-1 w-full glass-card bg-[#0b0c14]/90 border border-white/10 rounded-2xl p-5 sm:p-8 hover:border-white/20 transition-all duration-300 shadow-2xl relative overflow-hidden">
                      {/* Ambient corner glow */}
                      <div 
                        className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${phase.color} opacity-10 blur-3xl pointer-events-none`} 
                      />

                      {/* Card Header & Inspect Mode Switcher */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
                        <div className="hidden md:block">
                          <span className={`text-xs font-mono font-bold bg-gradient-to-r ${phase.color} bg-clip-text text-transparent uppercase tracking-widest block mb-1`}>
                            Phase {phase.number}
                          </span>
                          <h2 className="text-2xl font-black text-white">{phase.title}</h2>
                        </div>

                        {/* Mode Switcher Buttons */}
                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          <div className="bg-black/50 p-1 rounded-xl border border-white/10 flex items-center gap-1 text-xs">
                            <button
                              type="button"
                              onClick={() => toggleView(i, 'checklist')}
                              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                                currentView === 'checklist'
                                  ? 'bg-white/10 text-white shadow-sm'
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <Layers size={13} />
                              <span>Steps</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleView(i, 'inspect')}
                              className={`px-3 py-1.5 rounded-lg font-mono font-bold transition-all flex items-center gap-1.5 ${
                                currentView === 'inspect'
                                  ? 'bg-gradient-to-r ' + phase.color + ' text-white shadow-md'
                                  : 'text-slate-400 hover:text-cyan-400'
                              }`}
                            >
                              <Terminal size={13} />
                              <span>Inspect Specs ⚡</span>
                            </button>
                          </div>

                          <div className="hidden lg:flex items-center gap-1.5 text-slate-400 text-xs font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
                            <Clock size={13} />
                            <span>{phase.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Phase Description */}
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed my-5">
                        {phase.desc}
                      </p>

                      {/* Content Toggle: Checklist View vs Interactive Inspect View */}
                      <AnimatePresence mode="wait">
                        {currentView === 'checklist' ? (
                          <motion.div
                            key="checklist"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-4"
                          >
                            {/* Interactive Step Items */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {phase.steps.map((step, si) => {
                                const isSelected = activeStepIdx === si;
                                return (
                                  <div
                                    key={si}
                                    onClick={() => setSelectedSteps(prev => ({ ...prev, [i]: si }))}
                                    className={`group/step p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                                      isSelected
                                        ? 'bg-white/10 border-white/20 shadow-md'
                                        : 'bg-black/30 border-white/5 hover:border-white/15 hover:bg-white/5'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2.5">
                                      <span className={`text-xs font-mono font-bold mt-0.5 transition-colors ${
                                        isSelected ? 'text-cyan-400' : 'text-slate-500 group-hover/step:text-slate-300'
                                      }`}>
                                        0{si + 1}.
                                      </span>
                                      <div>
                                        <p className={`text-xs sm:text-sm font-semibold transition-colors ${
                                          isSelected ? 'text-white' : 'text-slate-300 group-hover/step:text-white'
                                        }`}>
                                          {step.name}
                                        </p>
                                        <p className="text-[0.75rem] text-slate-400 mt-1 leading-snug">
                                          {step.note}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Deliverable Ribbon with Quick Inspect Trigger */}
                            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5 mt-4">
                              <div className="inline-flex items-center gap-2 text-xs">
                                <span className="text-slate-400 font-mono">Deliverable:</span>
                                <span className="font-bold text-white bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                                  {phase.deliverable}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => toggleView(i, 'inspect')}
                                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 self-start sm:self-auto group/btn transition-colors"
                              >
                                <span>Open Telemetry Console</span>
                                <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                              </button>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="inspect"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl font-mono text-xs"
                          >
                            {/* Terminal Top Window Bar */}
                            <div className="px-4 py-3 bg-[#11121c] border-b border-white/10 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                <span className="text-slate-400 text-[0.7rem] ml-2 text-slate-300 font-medium">
                                  {phase.terminal.file}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleCopy(i, phase.terminal.output)}
                                  className="text-slate-400 hover:text-white p-1 rounded transition-colors flex items-center gap-1 text-[0.7rem]"
                                  title="Copy output"
                                >
                                  {copiedPhase === i ? (
                                    <>
                                      <Check size={12} className="text-emerald-400" />
                                      <span className="text-emerald-400">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={12} />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Telemetry Metrics Bar */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/5 bg-white/[0.02] border-b border-white/5">
                              {phase.terminal.metrics.map((m, mi) => (
                                <div key={mi} className="px-4 py-2.5 flex flex-col">
                                  <span className="text-[0.65rem] text-slate-500 uppercase tracking-wider">
                                    {m.label}
                                  </span>
                                  <span className={`text-xs font-bold mt-0.5 ${m.color}`}>
                                    {m.value}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Terminal Console Output */}
                            <div className="p-4 sm:p-5 text-slate-300 font-mono space-y-2 overflow-x-auto leading-relaxed text-[0.75rem] sm:text-xs bg-[#08090f]">
                              <div className="flex items-center gap-2 text-cyan-400 opacity-80">
                                <span className="text-emerald-400">➜</span>
                                <span className="text-slate-500">steppingstones ~</span>
                                <span className="text-white">{phase.terminal.command}</span>
                              </div>
                              <pre className="text-slate-300 whitespace-pre-wrap font-mono mt-3 leading-relaxed">
                                {phase.terminal.output}
                              </pre>
                            </div>

                            {/* Terminal Footer Bar */}
                            <div className="px-4 py-2.5 bg-[#11121c] border-t border-white/5 flex items-center justify-between text-[0.7rem] text-slate-400">
                              <span className="flex items-center gap-1.5 text-emerald-400">
                                <ShieldCheck size={13} />
                                Verified Contract Output
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleView(i, 'checklist')}
                                className="text-slate-400 hover:text-white transition-colors underline"
                              >
                                Back to Checklist
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why it works / Engineering Rigor */}
        <section className="pb-24 max-w-4xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { v: 'Zero Surprises', d: 'Every phase has verified outputs. You know what you\'re getting before a single line is written.' },
              { v: 'Engineer-Led', d: 'No project managers playing telephone. You speak directly with the architects building your system.' },
              { v: 'Measurable Output', d: 'Every milestone concludes with tangible benchmarks — never vague status updates.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-900/60 border border-white/10 rounded-xl p-6 text-center hover:border-primary/30 transition-colors shadow-lg"
              >
                <h3 className="text-white font-bold text-lg mb-2">{item.v}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24 max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card bg-slate-900/60 border border-white/10 rounded-2xl p-10 sm:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 pointer-events-none" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 relative z-10">
              Ready to Kick Off Phase 01?
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mb-8 relative z-10 max-w-xl mx-auto">
              Submit your specifications and our senior architects will deliver a comprehensive audit and project scope within 24 hours.
            </p>
            <Link
              to="/contact"
              className="relative z-10 inline-flex items-center gap-2 px-8 sm:px-10 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
            >
              <span>Request Technical Audit</span>
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default Process;
