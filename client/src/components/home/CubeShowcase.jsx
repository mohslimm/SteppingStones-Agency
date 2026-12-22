import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Shield, 
  Bot, 
  Smartphone, 
  Server, 
  Activity, 
  ArrowRight, 
  Sparkles, 
  Rotate3d, 
  Layers, 
  Zap, 
  Cpu 
} from 'lucide-react';

const PILLARS = [
  {
    id: 1,
    num: '01',
    name: 'WEB ECOSYSTEM',
    headline: 'High-Converting Web Platforms',
    desc: 'Next.js 15, Vite SSR, sub-100ms TTFB, Lighthouse 100%, and fluid 60 FPS micro-interactions.',
    metrics: [{ label: 'TTFB', val: '< 80ms' }, { label: 'LIGHTHOUSE', val: '100%' }, { label: 'RUNTIME', val: 'Vercel / Cloudflare' }],
    stack: ['Next.js 15', 'Tailwind', 'Vite', 'Edge CDN'],
    icon: Code,
    color: '#00d4ff',
    angleY: 0,
    face: 'front'
  },
  {
    id: 2,
    num: '02',
    name: 'ENTERPRISE OS',
    headline: 'Multi-Tenant SaaS & ERP',
    desc: 'High-concurrency PostgreSQL & MongoDB data modeling, zero-trust RBAC, and sovereign microservices.',
    metrics: [{ label: 'CONCURRENCY', val: '100K+' }, { label: 'SECURITY', val: 'OWASP Top 10' }, { label: 'DATA', val: 'Postgres / Mongo' }],
    stack: ['Node/Express', 'PostgreSQL', 'Docker', 'JWT/RBAC'],
    icon: Shield,
    color: '#38bdf8',
    angleY: 270,
    face: 'right'
  },
  {
    id: 3,
    num: '03',
    name: 'AUTONOMOUS AI',
    headline: 'Streaming LLMs & Voice Agents',
    desc: 'Sub-second Gemini 2.0 streaming, vector RAG search, and automated background inference pipelines.',
    metrics: [{ label: 'LATENCY', val: '< 350ms' }, { label: 'RAG ACCURACY', val: '99.4%' }, { label: 'ENGINE', val: 'Gemini 2.0' }],
    stack: ['Gemini API', 'BullMQ', 'Redis', 'FastAPI'],
    icon: Bot,
    color: '#a855f7',
    angleY: 180,
    face: 'back'
  },
  {
    id: 4,
    num: '04',
    name: 'MOBILE NATIVE',
    headline: 'Cross-Platform Native Suite',
    desc: 'React Native for iOS and Android with local SQLite caching, offline-first sync, and telemetry.',
    metrics: [{ label: 'FRAME RATE', val: '60 FPS' }, { label: 'SYNC', val: 'Offline-First' }, { label: 'CORE', val: 'Expo 52' }],
    stack: ['React Native', 'SQLite', 'Zustand', 'Expo'],
    icon: Smartphone,
    color: '#10b981',
    angleY: 90,
    face: 'left'
  },
];

const CubeShowcase = () => {
  const containerRef = useRef(null);
  const [rotX, setRotX] = useState(-10);
  const [rotY, setRotY] = useState(25);
  const [isDragging, setIsDragging] = useState(false);
  const [targetRotY, setTargetRotY] = useState(null);
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const lastPos = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0.15, y: 0 });
  const rafRef = useRef(null);
  const idleTimer = useRef(null);
  const isInteracting = useRef(false);

  // Determine currently visible face from rotY
  const updateActivePillar = useCallback((yAngle) => {
    const normalized = ((yAngle % 360) + 360) % 360;
    if (normalized >= 315 || normalized < 45) {
      setActivePillarIndex(0); // Front (0 deg)
    } else if (normalized >= 45 && normalized < 135) {
      setActivePillarIndex(3); // Left (90 deg)
    } else if (normalized >= 135 && normalized < 225) {
      setActivePillarIndex(2); // Back (180 deg)
    } else {
      setActivePillarIndex(1); // Right (270 deg)
    }
  }, []);

  // Animation Loop with smooth inertial physics & gentle idle auto-rotation
  useEffect(() => {
    const loop = () => {
      if (!isInteracting.current) {
        if (targetRotY !== null) {
          // Smoothly interpolate towards target pillar angle
          setRotY((prev) => {
            const diff = targetRotY - prev;
            if (Math.abs(diff) < 0.2) {
              setTargetRotY(null);
              return targetRotY;
            }
            const next = prev + diff * 0.08;
            updateActivePillar(next);
            return next;
          });
        } else {
          // Gentle idle spin & velocity damping
          velocity.current.x *= 0.96;
          velocity.current.y *= 0.96;

          // If inertia dropped below threshold, maintain slow cinematic drift
          if (Math.abs(velocity.current.x) < 0.08) {
            velocity.current.x = 0.12;
          }

          setRotY((prev) => {
            const next = prev + velocity.current.x;
            updateActivePillar(next);
            return next;
          });

          setRotX((prev) => {
            const next = prev + velocity.current.y;
            return Math.max(-35, Math.min(35, next));
          });
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetRotY, updateActivePillar]);

  // Pointer / Touch Handlers for Dragging
  const handlePointerDown = (e) => {
    isInteracting.current = true;
    setIsDragging(true);
    setTargetRotY(null);
    lastPos.current = { x: e.clientX, y: e.clientY };
    velocity.current = { x: 0, y: 0 };
    if (idleTimer.current) clearTimeout(idleTimer.current);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastPos.current.x;
    const deltaY = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };

    const speed = 0.45;
    const newRotY = rotY + deltaX * speed;
    const newRotX = Math.max(-45, Math.min(45, rotX - deltaY * speed));

    velocity.current = { x: deltaX * 0.35, y: -deltaY * 0.25 };

    setRotY(newRotY);
    setRotX(newRotX);
    updateActivePillar(newRotY);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    isInteracting.current = false;
  };

  const selectPillar = (idx) => {
    const pillar = PILLARS[idx];
    if (!pillar) return;

    // Find the closest equivalent angle to avoid 360-degree backflips
    const current = rotY;
    const targetBase = pillar.angleY;
    const currentMod = ((current % 360) + 360) % 360;
    let diff = targetBase - currentMod;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    setTargetRotY(current + diff);
    setActivePillarIndex(idx);
  };

  const activePillar = PILLARS[activePillarIndex];

  return (
    <section
      ref={containerRef}
      id="services-cube"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative w-full min-h-screen bg-[#050508] overflow-hidden flex flex-col items-center justify-between py-16 px-4 sm:px-6 select-none touch-none blueprint-grid transition-colors ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.08) 0%, transparent 60%)`
        }}
      />

      {/* ── TOP HUD HEADER & TYPOGRAPHY FIX ── */}
      <div className="relative z-20 text-center max-w-4xl mx-auto pt-4 sm:pt-8 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-3 backdrop-blur-md">
          <Sparkles size={12} className="text-cyan-400" />
          <span>CORE ENGINEERING ARCHITECTURES // 3D HOLOGRAPHIC EXPLORER</span>
        </div>

        {/* Dynamic Clamped Background Header (No longer cut off!) */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight transition-all duration-300">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-400">
            {activePillar.name}
          </span>
        </h2>
        <p className="text-slate-400 font-mono text-xs sm:text-sm mt-1">
          {activePillar.headline}
        </p>
      </div>

      {/* ── 3D HOLOGRAPHIC REACTOR CORE ── */}
      <div 
        className="relative z-10 w-full flex-1 flex items-center justify-center my-6"
        style={{ perspective: '1100px' }}
      >
        <div className="scale-[0.82] sm:scale-95 md:scale-100 transition-transform duration-300">
          <div
            style={{
              width: '320px',
              height: '320px',
              position: 'relative',
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: isDragging ? 'none' : 'transform 0.1s linear',
            }}
          >
            {/* ── FACE 1: FRONT (WEB ECOSYSTEM) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#07080e]/95 border-2 border-cyan-400/70 p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(0,212,255,0.25)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-cyan-400 font-bold tracking-wider">// PILLAR 01</span>
                <span className="flex items-center gap-1.5 text-emerald-400 text-[0.62rem] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE CORE
                </span>
              </div>

              <div className="my-auto space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(0,212,255,0.4)]">
                  <Code size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">Web Platforms</h3>
                  <p className="text-[0.68rem] text-slate-400 font-mono line-clamp-2">Next.js 15, Vite, TTFB &lt; 80ms, Core Web Vitals 100%.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[0.62rem]">
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">TTFB</span>
                    <span className="text-cyan-300 font-bold">&lt; 80ms</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">LIGHTHOUSE</span>
                    <span className="text-emerald-400 font-bold">100 / 100</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[0.65rem] text-slate-400">
                <span>#Next15 #Vite #Tailwind</span>
                <span className="text-cyan-400 font-bold">01 / 04</span>
              </div>
            </div>

            {/* ── FACE 2: RIGHT (ENTERPRISE SAAS) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(90deg) translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#07080e]/95 border-2 border-sky-400/70 p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(56,189,248,0.25)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-sky-400 font-bold tracking-wider">// PILLAR 02</span>
                <span className="flex items-center gap-1.5 text-cyan-300 text-[0.62rem] bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  SOVEREIGN OS
                </span>
              </div>

              <div className="my-auto space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/50 flex items-center justify-center text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">Enterprise SaaS</h3>
                  <p className="text-[0.68rem] text-slate-400 font-mono line-clamp-2">Multi-tenant ERP, PostgreSQL & Mongo, zero-trust RBAC.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[0.62rem]">
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">CONCURRENCY</span>
                    <span className="text-sky-300 font-bold">100K+ MAU</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">SECURITY</span>
                    <span className="text-emerald-400 font-bold">OWASP Top 10</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[0.65rem] text-slate-400">
                <span>#Node #Postgres #Docker</span>
                <span className="text-sky-400 font-bold">02 / 04</span>
              </div>
            </div>

            {/* ── FACE 3: BACK (AUTONOMOUS AI) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(180deg) translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#07080e]/95 border-2 border-purple-400/70 p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(168,85,247,0.25)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-purple-400 font-bold tracking-wider">// PILLAR 03</span>
                <span className="flex items-center gap-1.5 text-purple-300 text-[0.62rem] bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                  AI STREAMING
                </span>
              </div>

              <div className="my-auto space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/50 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">Autonomous AI</h3>
                  <p className="text-[0.68rem] text-slate-400 font-mono line-clamp-2">Sub-second Gemini streaming, RAG vector pipelines.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[0.62rem]">
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">STREAMING</span>
                    <span className="text-purple-300 font-bold">&lt; 350ms</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">VECTOR RAG</span>
                    <span className="text-emerald-400 font-bold">99.4% Match</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[0.65rem] text-slate-400">
                <span>#Gemini #BullMQ #Redis</span>
                <span className="text-purple-400 font-bold">03 / 04</span>
              </div>
            </div>

            {/* ── FACE 4: LEFT (MOBILE NATIVE) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(270deg) translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#07080e]/95 border-2 border-emerald-400/70 p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(16,185,129,0.25)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-emerald-400 font-bold tracking-wider">// PILLAR 04</span>
                <span className="flex items-center gap-1.5 text-emerald-300 text-[0.62rem] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  NATIVE SYNC
                </span>
              </div>

              <div className="my-auto space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">Mobile Native</h3>
                  <p className="text-[0.68rem] text-slate-400 font-mono line-clamp-2">React Native iOS & Android, offline-first SQLite sync.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[0.62rem]">
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">FRAME RATE</span>
                    <span className="text-emerald-300 font-bold">60 FPS Native</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-slate-500 block">OFFLINE</span>
                    <span className="text-emerald-400 font-bold">SQLite Delta</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[0.65rem] text-slate-400">
                <span>#ReactNative #Expo #Zustand</span>
                <span className="text-emerald-400 font-bold">04 / 04</span>
              </div>
            </div>

            {/* ── FACE 5: TOP (INFRASTRUCTURE & DEVOPS) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateX(90deg) translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#090b14]/95 border-2 border-cyan-500/40 p-6 flex flex-col justify-between backdrop-blur-2xl text-center"
            >
              <div className="font-mono text-[0.65rem] text-cyan-400 uppercase tracking-widest">// CLOUD ORCHESTRATION</div>
              <div className="my-auto space-y-2">
                <Server size={32} className="text-cyan-300 mx-auto" />
                <h4 className="text-sm font-bold text-white uppercase">Sovereign Deployment</h4>
                <p className="text-[0.62rem] text-slate-400 font-mono">100% Code & Docker Handover</p>
              </div>
              <div className="font-mono text-[0.6rem] text-slate-500">DOCKER · CI/CD · EDGE</div>
            </div>

            {/* ── FACE 6: BOTTOM (TELEMETRY & SLA) ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateX(-90deg) translateZ(160px)',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-3xl bg-[#090b14]/95 border-2 border-cyan-500/40 p-6 flex flex-col justify-between backdrop-blur-2xl text-center"
            >
              <div className="font-mono text-[0.65rem] text-cyan-400 uppercase tracking-widest">// TELEMETRY & SLA</div>
              <div className="my-auto space-y-2">
                <Activity size={32} className="text-cyan-300 mx-auto animate-pulse" />
                <h4 className="text-sm font-bold text-white uppercase">24/7 Incident Response</h4>
                <p className="text-[0.62rem] text-slate-400 font-mono">Real-time WebSockets & Monitoring</p>
              </div>
              <div className="font-mono text-[0.6rem] text-slate-500">WSS · REDIS · SLA</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM HUD CONTROLS & PILLAR SWITCHER ── */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        
        {/* Pillar Selection Tabs (Smoothly rotates cube to target face) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 overflow-x-auto max-w-full">
          {PILLARS.map((pillar, idx) => {
            const isSelected = activePillarIndex === idx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => selectPillar(idx)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[0.65rem] uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/80 shadow-[0_0_12px_rgba(0,212,255,0.25)] font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <pillar.icon size={12} className={isSelected ? 'text-cyan-400' : ''} />
                <span>{pillar.num} {pillar.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Drag Hint & CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1.5 font-mono text-[0.65rem] text-slate-400">
            <Rotate3d size={14} className="text-cyan-400 animate-spin" />
            <span>DRAG CUBE TO ROTATE</span>
          </div>

          <Link
            to="/pricing"
            className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,212,255,0.35)] shrink-0 cursor-pointer"
          >
            <span>Scope In Calculator</span>
            <ArrowRight size={13} />
          </Link>
        </div>

      </div>

    </section>
  );
};

export default CubeShowcase;
