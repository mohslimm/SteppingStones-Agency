import React, { useState, useMemo } from 'react';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Zap, 
  Shield, 
  ArrowRight, 
  Star, 
  Cpu, 
  Sparkles, 
  Layers, 
  Sliders, 
  Activity, 
  Clock, 
  DollarSign, 
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ArchitectureBlueprintCore from '../components/pricing/ArchitectureBlueprintCore';
import useSEO from '../hooks/useSEO';
import { useMarket } from '../utils/marketPricing';

const Pricing = () => {
  useSEO({
    title: 'Pricing & Scope Calculator',
    description: 'Interactive architecture scope calculator and transparent engineering tiers for Stepping Stones Agency.',
  });

  // Silent Geo-Fencing: Algerian visitors automatically get DZD, Global gets USD
  const { market, marketData } = useMarket();

  const SCOPE_ARCHITECTURES = marketData.architectures;
  const ADDONS_OPTIONS = marketData.addons;
  const plans = marketData.plans;
  const addOnsList = marketData.standaloneAddons;

  const [selectedArchId, setSelectedArchId] = useState('fullstack');
  const [isExpress, setIsExpress] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState(['websockets']);

  const selectedArch = useMemo(() => {
    return SCOPE_ARCHITECTURES.find(a => a.id === selectedArchId) || SCOPE_ARCHITECTURES[1];
  }, [selectedArchId, SCOPE_ARCHITECTURES]);

  const toggleAddon = (id) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculation Engine
  const estimate = useMemo(() => {
    let total = selectedArch.basePrice;
    let weeks = selectedArch.baseWeeks;

    selectedAddons.forEach(addonId => {
      const found = ADDONS_OPTIONS.find(a => a.id === addonId);
      if (found) {
        total += found.cost;
        weeks += found.extraWeeks;
      }
    });

    if (isExpress) {
      total = Math.round(total * 1.25);
      weeks = Math.max(Math.round(weeks * 0.65), 2);
    }

    // Determine matching plan
    let tier = 'growth';
    if (market === 'DZD') {
      if (total <= 400000) tier = 'seed';
      else if (total > 1200000) tier = 'enterprise';
    } else {
      if (total <= 5000) tier = 'seed';
      else if (total > 14000) tier = 'enterprise';
    }

    const minPrice = Math.round(total * 0.9);
    const maxPrice = Math.round(total * 1.15);

    return {
      minPrice,
      maxPrice,
      weeks,
      tier,
      matchedPlan: plans.find(p => p.id === tier) || plans[1]
    };
  }, [selectedArch, selectedAddons, isExpress, market, plans, ADDONS_OPTIONS]);

  // Sub-renderers for interactive scope controls
  const renderArchSelector = () => (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Sliders size={13} className="text-cyan-400" />
          <span>1. System Architecture Type</span>
        </label>
        <span className="text-[0.65rem] font-mono text-slate-500">SELECT CORE SYSTEM</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SCOPE_ARCHITECTURES.map((arch) => {
          const isSelected = selectedArchId === arch.id;
          return (
            <button
              key={arch.id}
              type="button"
              onClick={() => setSelectedArchId(arch.id)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                isSelected
                  ? 'bg-cyan-500/10 border-cyan-400/80 shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                  : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                isSelected ? 'bg-cyan-400 text-black font-bold' : 'bg-white/5 text-slate-400'
              }`}>
                <arch.icon size={16} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <h4 className={`text-xs font-bold uppercase truncate ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {arch.name}
                  </h4>
                </div>
                <p className="text-[0.65rem] text-slate-400 line-clamp-2 leading-relaxed">
                  {arch.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderVelocitySelector = () => (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Clock size={13} className="text-cyan-400" />
          <span>2. Delivery Sprint Velocity</span>
        </label>
        <span className="text-[0.65rem] font-mono text-slate-500">SPRINT SPEED</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setIsExpress(false)}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
            !isExpress 
              ? 'bg-cyan-500/10 border-cyan-400/70 shadow-[0_0_12px_rgba(0,212,255,0.15)]' 
              : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05]'
          }`}
        >
          <div>
            <span className="text-xs font-bold text-white block">Standard Engineering Velocity</span>
            <span className="text-[0.62rem] font-mono text-slate-400">Paced sprints, full test coverage</span>
          </div>
          <span className="text-[0.68rem] font-mono text-emerald-400 font-bold">Included</span>
        </button>

        <button
          type="button"
          onClick={() => setIsExpress(true)}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
            isExpress 
              ? 'bg-cyan-500/10 border-cyan-400/70 shadow-[0_0_12px_rgba(0,212,255,0.15)]' 
              : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05]'
          }`}
        >
          <div>
            <span className="text-xs font-bold text-white block">⚡ Express Priority Deployment</span>
            <span className="text-[0.62rem] font-mono text-slate-400">Accelerated deadline & dedicated sprint</span>
          </div>
          <span className="text-[0.68rem] font-mono text-cyan-300 font-bold">+25%</span>
        </button>
      </div>
    </div>
  );

  const renderAddonsSelector = () => (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Layers size={13} className="text-cyan-400" />
          <span>3. Architectural Add-On Modules</span>
        </label>
        <span className="text-[0.65rem] font-mono text-slate-500">OPTIONAL EXTENSIONS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {ADDONS_OPTIONS.map(addon => {
          const isChecked = selectedAddons.includes(addon.id);
          return (
            <button
              key={addon.id}
              type="button"
              onClick={() => toggleAddon(addon.id)}
              className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between ${
                isChecked
                  ? 'bg-cyan-500/15 border-cyan-400/60 text-white'
                  : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              <span className="text-xs truncate mr-2 font-medium">{addon.name}</span>
              <span className="text-[0.65rem] font-mono text-cyan-300 shrink-0">+{marketData.formatPrice(addon.cost)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderTelemetryHUD = () => (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-black via-cyan-950/20 to-black border border-cyan-400/40 shadow-[0_0_30px_rgba(0,212,255,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[0.65rem] font-mono text-slate-400 uppercase tracking-wider">
            ESTIMATED ARCHITECTURE BUDGET:
          </span>
        </div>
        <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-400">
          {marketData.formatRange(estimate.minPrice, estimate.maxPrice)}
        </div>
        <div className="text-[0.68rem] font-mono text-slate-400">
          Sprint Horizon: <span className="text-cyan-300 font-bold">{estimate.weeks} Weeks</span> // Recommended Blueprint: <span className="text-emerald-400 font-bold uppercase">{estimate.matchedPlan.name} Tier</span>
        </div>
      </div>

      <Link
        to={`/contact?currency=${marketData.currency}&arch=${selectedArchId}&scope=${encodeURIComponent(selectedArch.name)}&budget=${estimate.matchedPlan.contactBudget}&minPrice=${estimate.minPrice}&maxPrice=${estimate.maxPrice}&weeks=${estimate.weeks}&velocity=${isExpress ? 'express' : 'standard'}${selectedAddons.length > 0 ? `&addons=${selectedAddons.join(',')}` : ''}`}
        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-secondary to-blue-500 hover:scale-[1.02] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all shrink-0 cursor-pointer"
      >
        <span>Lock In This Scope</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  );

  return (
    <>
      <main className="flex-1 relative overflow-hidden bg-[#050508] pt-28 sm:pt-36 pb-24 blueprint-grid">
        {/* Subtle radial overlay for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">

          {/* ── Blueprint Header ───────────────────────────────────── */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-4">
              <Sparkles size={12} className="text-cyan-400" />
              <span>Transparent Engineering Blueprint</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-tight mb-4 sm:mb-6">
              NO SURPRISES. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-secondary to-blue-500">
                JUST HIGH PERFORMANCE.
              </span>
            </h1>

            <p className="text-slate-400 font-mono text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Every system is scoped, architected, and executed with mathematical transparency.
              Use the interactive scope simulator below or choose a battle-tested tier.
            </p>
          </div>

          {/* ── INTERACTIVE ARCHITECTURE SIMULATOR & SCOPE DECK ─────── */}
          <div className="mb-20 sm:mb-24 rounded-3xl border border-white/15 bg-[#07080e]/90 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(0,212,255,0.08)] overflow-hidden">
            
            {/* Top Deck Chrome Bar */}
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-black/70 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="font-mono text-xs text-slate-400 pl-3 border-l border-white/10 hidden sm:inline">
                  SCOPE SIMULATOR v2.5 // ARCHITECTURAL SIZING
                </span>
              </div>

              {/* Blueprint Indicator */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/40 font-mono text-[0.68rem] text-cyan-300 uppercase tracking-wider">
                <Cpu size={13} className="text-cyan-400 animate-pulse" />
                <span className="font-bold">SYSTEM ARCHITECTURE BLUEPRINT</span>
              </div>

              <div className="hidden md:flex items-center gap-2 font-mono text-xs text-cyan-400">
                <Activity size={13} className="animate-pulse" />
                <span>DYNAMIC TELEMETRY ACTIVE</span>
              </div>
            </div>

            {/* Deck Body: System Architecture Blueprint */}
            <div className="flex flex-col">
              {/* Visual Centerpiece: Interactive Blueprint Schematic */}
              <div className="p-2 sm:p-5 lg:p-6 border-b border-white/10 bg-black/40">
                <ArchitectureBlueprintCore 
                  tier={estimate.tier}
                  selectedArchId={selectedArchId}
                  selectedAddons={selectedAddons}
                  onToggleAddon={toggleAddon}
                  onSelectArch={setSelectedArchId}
                />
              </div>

              {/* Scope Control Grid */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Architecture & Velocity */}
                  <div className="lg:col-span-6 space-y-6">
                    {renderArchSelector()}
                    {renderVelocitySelector()}
                  </div>

                  {/* Right Column: Add-ons & Telemetry HUD */}
                  <div className="lg:col-span-6 space-y-6 flex flex-col justify-between h-full">
                    {renderAddonsSelector()}
                    {renderTelemetryHUD()}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ── BATTLE-TESTED FIXED TIERS ──────────────────────────── */}
          <div className="mb-12 text-center">
            <span className="text-secondary font-bold tracking-widest text-xs uppercase font-mono">STANDARDIZED ENGAGEMENTS</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 uppercase tracking-tight">Core Engineering Blueprints</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-24">
            {plans.map((plan) => {
              const isRecommended = plan.id === estimate.tier;

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className={`relative rounded-3xl border transition-all duration-500 bg-[#07080e]/95 backdrop-blur-2xl overflow-hidden flex flex-col justify-between shadow-2xl ${
                    isRecommended
                      ? 'border-cyan-400/90 shadow-[0_0_40px_rgba(0,212,255,0.22)] ring-1 ring-cyan-400/50 scale-[1.02]'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Top Neon Accent Blade */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${plan.color}`} />

                  {isRecommended && (
                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-3 py-1 rounded-full text-[0.62rem] font-mono font-bold uppercase tracking-wider bg-cyan-400 text-black shadow-[0_0_12px_rgba(0,212,255,0.6)] flex items-center gap-1">
                        <Sparkles size={10} /> Active Recommendation
                      </span>
                    </div>
                  )}

                  <div className="p-7 sm:p-8 flex flex-col flex-1">
                    
                    {/* Plan Icon & Topology Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg border border-white/15`}>
                        <plan.icon size={22} className="text-white" />
                      </div>
                      <span className="font-mono text-[0.6rem] text-slate-500 uppercase tracking-widest">
                        {plan.id}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-1">{plan.name}</h3>
                    <p className="text-slate-400 text-xs font-mono mb-6 leading-relaxed">{plan.tagline}</p>

                    <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
                        {plan.price}
                      </div>
                      <span className="text-slate-500 font-mono text-[0.68rem] uppercase tracking-wider block mt-1">/ Fixed-Scope Engagement</span>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-8 flex-1">
                      <span className="text-[0.62rem] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                        DELIVERABLES & ARCHITECTURE:
                      </span>
                      {plan.features.map((f, fi) => (
                        <div key={fi} className="flex items-start gap-3 text-xs sm:text-[0.8rem] text-slate-300">
                          <CheckCircle2 size={15} className="text-cyan-400 mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Link to Contact */}
                    <Link
                      to={`/contact?currency=${marketData.currency}&budget=${plan.contactBudget}&arch=${plan.id === 'seed' ? 'landing' : plan.id === 'growth' ? 'fullstack' : 'enterprise_os'}&scope=${encodeURIComponent(plan.name + ' Tier')}`}
                      className={`w-full py-3.5 rounded-xl font-mono text-xs uppercase tracking-wider font-bold text-center transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                        isRecommended
                          ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:brightness-110'
                          : 'border border-white/15 text-white hover:bg-white/5 hover:border-cyan-400/50'
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ── EXTEND ANY PLAN (ADDONS) ───────────────────────────── */}
          <section className="mb-24 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase font-mono">MODULAR EXTENSIONS</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1 uppercase">Standalone Engineering Modules</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addOnsList.map((addon, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-slate-900/60 border border-white/10 rounded-2xl p-5 hover:border-cyan-400/40 transition-colors group"
                >
                  <div>
                    <h4 className="text-white font-bold text-sm group-hover:text-cyan-300 transition-colors">{addon.name}</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{addon.desc}</p>
                  </div>
                  <span className="text-cyan-300 font-mono font-bold text-xs shrink-0 sm:ml-4 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ── GUARANTEE & CUSTOM SCOPING ─────────────────────────── */}
          <section className="max-w-4xl mx-auto text-center">
            <div className="rounded-3xl bg-gradient-to-r from-cyan-950/20 via-black to-slate-950 border border-white/10 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
                <Lock size={20} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase mb-3">
                Have a Complex or Non-Standard Scope?
              </h3>
              
              <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed mb-6 font-mono">
                Submit your architecture specifications or pitch deck. We will return an exhaustive technical scope, breakdown, and guaranteed timeline within 24 hours.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-cyan-400 text-white font-mono text-xs uppercase tracking-widest font-bold transition-all shadow-lg"
              >
                <span>Request Custom Enterprise Scope</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default Pricing;
