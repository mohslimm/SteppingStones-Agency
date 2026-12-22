import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Activity, 
  Users, 
  Lightbulb, 
  Code, 
  Smartphone, 
  Bot, 
  ChevronRight, 
  ArrowLeft,
  Shield,
  Sparkles,
  Zap,
  Clock,
  Radio,
  Check,
  RefreshCw,
  ArrowRight,
  Layers,
  Lock
} from 'lucide-react';
import api from '../api';
import useSEO from '../hooks/useSEO';
import { Turnstile } from '@marsidev/react-turnstile';
import { PRICING_DATA, detectMarket, useMarket } from '../utils/marketPricing';

const projectTypeOptions = [
  { 
    id: 'web', 
    label: 'Web Platform & Ecosystem', 
    desc: 'Next.js 15, MERN full-stack, high-converting platforms & static web',
    icon: Code,
    badge: 'Core Platform'
  },
  { 
    id: 'mobile', 
    label: 'Mobile Native Suite', 
    desc: 'React Native for iOS & Android, offline-first sync & hardware telemetry',
    icon: Smartphone,
    badge: 'iOS + Android'
  },
  { 
    id: 'ai', 
    label: 'Autonomous AI & Voice', 
    desc: 'Sub-second Gemini streaming, RAG knowledge bases & autonomous agents',
    icon: Bot,
    badge: 'AI Engine'
  },
  { 
    id: 'enterprise', 
    label: 'Enterprise OS / ERP Systems', 
    desc: 'Multi-tenant ERP, logistics, POS, microservices & sovereign desktop suites',
    icon: Shield,
    badge: 'Enterprise OS'
  },
];

const niches = [
  { name: 'FinTech & High-Frequency Systems', tag: 'FINTECH' },
  { name: 'SaaS & Enterprise Platforms', tag: 'SAAS' },
  { name: 'E-Commerce & High-Volume Retail', tag: 'COMMERCE' },
  { name: 'Healthcare & Life Sciences', tag: 'HEALTHCARE' },
  { name: 'Real Estate & PropTech Portals', tag: 'PROPTECH' },
  { name: 'Logistics, Supply & Fleet Telemetry', tag: 'LOGISTICS' },
  { name: 'Autonomous AI & DeepTech Labs', tag: 'AI / ML' },
  { name: 'Hospitality & Luxury Ecosystems', tag: 'HOSPITALITY' },
  { name: 'Media, Streaming & Gaming Engines', tag: 'STREAMING' },
  { name: 'LegalTech & Corporate Sovereign OS', tag: 'LEGAL' },
  { name: 'Automotive & Industrial IoT', tag: 'AUTOMOTIVE' },
  { name: 'Boutique Advisory & Consulting', tag: 'ADVISORY' },
];

const Contact = () => {
  useSEO({
    title: 'Start a Project // Engineering Intake',
    description: 'Tell us about your project. Stepping Stones Agency returns a detailed architecture scope and quote within 24 hours.',
  });

  const [searchParams] = useSearchParams();
  const currencyParam = searchParams.get('currency');

  // Silent Geo-Fencing: Algerian visitors get DZD, Global gets USD
  const { market: detectedMarket } = useMarket();
  const market = currencyParam === 'DZD' ? 'DZD' : currencyParam === 'USD' ? 'USD' : detectedMarket;
  const marketData = useMemo(() => PRICING_DATA[market] || PRICING_DATA.USD, [market]);
  const budgets = marketData.budgets;

  const [step, setStep] = useState(1);
  const [lockedSpec, setLockedSpec] = useState(null);

  const [formData, setFormData] = useState({
    projectTypes: ['web'],
    niche: '',
    budget: '',
    name: '',
    email: '',
    details: ''
  });

  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  // Fallback timer: prevents ad-blockers from blocking submission
  useEffect(() => {
    const timer = setTimeout(() => {
      setTurnstileToken((prev) => prev || 'adblock-fallback');
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  // Pre-fill from query params (from Pricing page scope calculator)
  useEffect(() => {
    const arch = searchParams.get('arch');
    const scope = searchParams.get('scope');
    const budget = searchParams.get('budget');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const weeks = searchParams.get('weeks');
    const velocity = searchParams.get('velocity');
    const addonsStr = searchParams.get('addons');

    if (arch || scope || budget) {
      const addons = addonsStr ? addonsStr.split(',').filter(Boolean) : [];

      // Determine project types
      const types = [];
      if (arch === 'landing' || arch === 'fullstack') types.push('web');
      if (arch === 'enterprise_os') types.push('enterprise');
      if (arch === 'ai_engine' || addons.includes('ai_pipeline')) types.push('ai');
      if (addons.includes('mobile')) types.push('mobile');
      if (types.length === 0) types.push('web');

      const defaultBudget = market === 'DZD' ? '500k-1.2M DZD' : '$5k-$15k';

      const specObj = {
        arch: arch || 'fullstack',
        scope: scope || 'Configured System',
        budget: budget || defaultBudget,
        minPrice: minPrice ? Number(minPrice) : null,
        maxPrice: maxPrice ? Number(maxPrice) : null,
        weeks: weeks ? Number(weeks) : null,
        velocity: velocity || 'standard',
        addons: addons,
        currency: currencyParam || marketData.currency
      };

      setLockedSpec(specObj);

      // Pre-fill form state
      setFormData(prev => ({
        ...prev,
        projectTypes: Array.from(new Set([...types])),
        budget: budget || prev.budget || defaultBudget,
        details: prev.details || `Configured Scope: ${scope || 'Custom Architecture'}${addons.length > 0 ? ` with ${addons.join(', ')}` : ''} | Velocity: ${velocity === 'express' ? 'Express Priority' : 'Standard'} (${weeks || 'paced'}w sprint)`
      }));

      // Start on Step 2 (Industry) since Step 1 & 3 are pre-configured
      setStep(2);
    }
  }, [searchParams, market, marketData, currencyParam]);

  const handleTypeToggle = (id) => {
    setFormData(prev => {
      const types = prev.projectTypes.includes(id) 
        ? prev.projectTypes.filter(t => t !== id)
        : [...prev.projectTypes, id];
      // Keep at least one selected
      return { ...prev, projectTypes: types.length > 0 ? types : [id] };
    });
  };

  const calculateProgress = () => {
    let completedSteps = 0;
    if (formData.projectTypes.length > 0) completedSteps++;
    if (formData.niche) completedSteps++;
    if (formData.budget) completedSteps++;
    if (formData.name && formData.email) completedSteps++;
    return (completedSteps / 4) * 100;
  };

  const nextStep = () => {
    if (step === 1 && formData.projectTypes.length === 0) return;
    if (step === 2 && !formData.niche) return;
    if (step === 3 && !formData.budget) return;
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const mappedTypes = formData.projectTypes
        .map(t => projectTypeOptions.find(o => o.id === t)?.label || t)
        .join(', ');

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        targetNiche: formData.niche || 'General',
        projectType: mappedTypes || 'Web Platform',
        budget: formData.budget || (market === 'DZD' ? '500k-1.2M DZD' : '$5k-$15k'),
        message: formData.details ? formData.details.trim() : (lockedSpec ? `Locked Scope: ${lockedSpec.scope}` : ''),
        source: 'contact',
        turnstileToken: turnstileToken || 'adblock-fallback',
      };

      const res = await api.post('/leads', payload);

      if (res.data.success) {
        setStatus('success');
        setStep(1);
        setTimeout(() => {
          setStatus('idle');
          setFormData({ projectTypes: ['web'], niche: '', budget: '', name: '', email: '', details: '' });
          setLockedSpec(null);
          setTurnstileToken('');
          setErrorMessage('');
        }, 3500);
      } else {
        const failMsg = res.data.error || res.data.message || 'Submission failed';
        console.error('Failed to submit form:', failMsg);
        setErrorMessage(failMsg);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      const errorText =
        error.response?.data?.error ||
        error.response?.data?.message ||
        (error.message === 'Network Error'
          ? 'Cannot connect to backend server. Please verify the server is running.'
          : error.message);
      console.error('Failed to submit form:', errorText);
      setErrorMessage(errorText);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <>
      <main className="flex-1 pt-28 sm:pt-36 pb-24 relative min-h-screen blueprint-grid">
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ── LEFT COLUMN: ARCHITECTURAL HOTLINE & SLA ASSURANCE ── */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-4">
                <Sparkles size={12} className="text-cyan-400" />
                <span>Executive Intake Portal</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase leading-tight">
                TRANSMIT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-secondary to-blue-500">
                  SYSTEM SPECS.
                </span>
              </h1>

              <p className="text-slate-400 font-mono text-xs sm:text-sm mt-3 leading-relaxed">
                Connect directly with senior systems architects. We evaluate requirements, analyze scalability, and return an architectural blueprint within 24 hours.
              </p>
            </div>

            {/* Left Value Guarantees Card */}
            <div className="rounded-2xl bg-[#07080e]/90 backdrop-blur-2xl border border-white/10 p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Shield size={14} className="text-cyan-400" />
                  <span>Engineering Guarantees</span>
                </h3>
                <span className="text-[0.62rem] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  ACTIVE
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                  <Users size={16} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xs">Direct Systems Architect Access</h4>
                  <p className="text-slate-400 text-[0.68rem] font-mono mt-0.5 leading-relaxed">
                    Zero sales middlemen. Speak directly with the software engineers who architect and code your platform.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0 mt-0.5">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xs">24-Hour Specification Turnaround</h4>
                  <p className="text-slate-400 text-[0.68rem] font-mono mt-0.5 leading-relaxed">
                    Exhaustive technical audit, database topology recommendation, and fixed milestone sprint estimate.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0 mt-0.5">
                  <Lock size={16} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xs">100% IP & Code Sovereignty</h4>
                  <p className="text-slate-400 text-[0.68rem] font-mono mt-0.5 leading-relaxed">
                    Zero proprietary lock-in. Full Git repository transfer, automated CI/CD pipelines & production Dockerfiles.
                  </p>
                </div>
              </div>
            </div>

            {/* Terminal Telemetry Badge */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-[0.65rem] text-slate-500 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-400">INGRESS GATEWAY: ONLINE</span>
              </div>
              <span className="text-cyan-400 font-bold">TLS 1.3 ENCRYPTED</span>
            </div>
          </div>

          {/* ── RIGHT COLUMN: INTERACTIVE SPECIFICATION TERMINAL ── */}
          <div className="lg:col-span-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-[#07080e]/95 backdrop-blur-2xl border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(0,212,255,0.08)] overflow-hidden"
            >
              
              {/* Top Terminal Chrome Bar */}
              <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/70 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 pl-3 border-l border-white/10">
                    TRANSMISSION TERMINAL v2.8 // SPECIFICATION INTAKE
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                  <Activity size={12} className="animate-pulse" />
                  <span>STEP 0{step} / 04</span>
                </div>
              </div>

              {/* ── LOCKED SCOPE MANIFEST HUD (When coming from Pricing) ── */}
              {lockedSpec && (
                <div className="p-4 sm:p-5 bg-gradient-to-r from-cyan-950/40 via-black to-slate-950 border-b border-cyan-400/30">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono text-[0.65rem] text-cyan-300 font-bold uppercase tracking-wider">
                        <Sparkles size={12} className="text-cyan-400" />
                        <span>PRE-CONFIGURED ARCHITECTURE ATTACHED</span>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-white flex items-center gap-2 flex-wrap">
                        <span>{lockedSpec.scope}</span>
                        {lockedSpec.minPrice && (
                          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
                            {marketData.formatRange(lockedSpec.minPrice, lockedSpec.maxPrice)}
                          </span>
                        )}
                        {lockedSpec.weeks && (
                          <span className="text-xs font-mono text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded border border-cyan-500/30">
                            {lockedSpec.weeks}W Horizon ({lockedSpec.velocity.toUpperCase()})
                          </span>
                        )}
                      </div>
                    </div>

                    <Link
                      to={`/pricing${lockedSpec.currency === 'DZD' ? '?market=dz' : ''}`}
                      className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400/50 bg-white/5 font-mono text-[0.62rem] text-slate-300 hover:text-white uppercase tracking-wider flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                    >
                      <RefreshCw size={11} />
                      <span>Re-tune in Calculator</span>
                    </Link>
                  </div>

                  {/* Modules Pill Row */}
                  {lockedSpec.addons.length > 0 && (
                    <div className="mt-2.5 pt-2.5 border-t border-white/5 flex flex-wrap items-center gap-2">
                      <span className="text-[0.62rem] font-mono text-slate-500 uppercase">Attached Extensions:</span>
                      {lockedSpec.addons.map(addonId => (
                        <span key={addonId} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[0.62rem] text-cyan-300">
                          +{addonId.replace('_', ' ').toUpperCase()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Form Content Body */}
              <div className="p-6 sm:p-8 lg:p-10">
                
                {/* ── INTERACTIVE STEP NAVIGATOR TABS ── */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-white/10 pb-5 mb-8">
                  {[
                    { num: 1, title: 'Architecture', done: formData.projectTypes.length > 0 },
                    { num: 2, title: 'Industry', done: !!formData.niche },
                    { num: 3, title: 'Capital', done: !!formData.budget },
                    { num: 4, title: 'Transmit', done: !!(formData.name && formData.email) },
                  ].map((tab) => {
                    const isActive = step === tab.num;
                    return (
                      <button
                        key={tab.num}
                        type="button"
                        onClick={() => setStep(tab.num)}
                        className={`flex items-center gap-2 p-2 sm:p-2.5 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                          isActive
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-[0_0_15px_rgba(0,212,255,0.25)] font-bold'
                            : tab.done
                            ? 'bg-white/[0.02] text-emerald-400 hover:bg-white/[0.05] border border-emerald-500/30'
                            : 'bg-white/[0.01] text-slate-500 hover:text-slate-300 border border-white/5'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[0.65rem] font-bold shrink-0 ${
                          isActive 
                            ? 'bg-cyan-400 text-black' 
                            : tab.done 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                            : 'bg-white/5 text-slate-400'
                        }`}>
                          {tab.done ? '✓' : tab.num}
                        </span>
                        <span className="truncate">{tab.title}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(0,212,255,0.4)]">
                        <CheckCircle2 size={42} />
                      </div>
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">Specification Captured.</h3>
                      <p className="text-cyan-300 font-mono text-xs max-w-md mx-auto leading-relaxed">
                        Your technical transmission has been routed to our senior engineering desk. We are reviewing your architecture requirements and will return an exhaustive blueprint within 24 hours.
                      </p>
                      <button 
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-4 px-6 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Initialize New Transmission
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>

                      {/* ── STEP 1: ARCHITECTURE PILLARS ── */}
                      {step === 1 && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                                1. Select System Architecture Focus
                              </h3>
                              <p className="text-slate-400 text-xs mt-0.5 font-mono">
                                Multi-select all architectural layers required for your ecosystem.
                              </p>
                            </div>
                            <span className="text-[0.65rem] font-mono text-cyan-400">
                              {formData.projectTypes.length} SELECTED
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {projectTypeOptions.map((type) => {
                              const isSelected = formData.projectTypes.includes(type.id);
                              return (
                                <button
                                  key={type.id}
                                  type="button"
                                  onClick={() => handleTypeToggle(type.id)}
                                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3.5 relative overflow-hidden ${
                                    isSelected
                                      ? 'bg-cyan-500/15 border-cyan-400/80 shadow-[0_0_20px_rgba(0,212,255,0.2)]'
                                      : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/25'
                                  }`}
                                >
                                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                    isSelected 
                                      ? 'bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(0,212,255,0.5)]' 
                                      : 'bg-white/5 text-slate-400'
                                  }`}>
                                    <type.icon size={20} />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1 mb-1">
                                      <h4 className={`text-xs font-bold uppercase truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                                        {type.label}
                                      </h4>
                                      <span className={`text-[0.58rem] font-mono px-2 py-0.5 rounded-full border ${
                                        isSelected 
                                          ? 'bg-cyan-400/20 text-cyan-300 border-cyan-400/40' 
                                          : 'bg-white/5 text-slate-500 border-white/5'
                                      }`}>
                                        {type.badge}
                                      </span>
                                    </div>
                                    <p className="text-[0.68rem] text-slate-400 line-clamp-2 leading-relaxed">
                                      {type.desc}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ── STEP 2: TARGET INDUSTRY / NICHE ── */}
                      {step === 2 && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                                2. Target Industry Domain
                              </h3>
                              <p className="text-slate-400 text-xs mt-0.5 font-mono">
                                Tailors data modeling, compliance, and user flows to your industry standard.
                              </p>
                            </div>
                            <span className="text-[0.65rem] font-mono text-cyan-400">
                              {formData.niche || 'CHOOSE DOMAIN'}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {niches.map((niche) => {
                              const isSelected = formData.niche === niche.name;
                              return (
                                <button
                                  key={niche.name}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, niche: niche.name })}
                                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                                    isSelected
                                      ? 'bg-cyan-500/20 border-cyan-400/80 text-white shadow-[0_0_15px_rgba(0,212,255,0.25)]'
                                      : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.05] hover:border-white/20'
                                  }`}
                                >
                                  <span className="text-xs font-bold leading-snug">{niche.name}</span>
                                  <span className={`text-[0.58rem] font-mono self-start px-2 py-0.5 rounded ${
                                    isSelected ? 'bg-cyan-400 text-black font-bold' : 'bg-white/5 text-slate-500'
                                  }`}>
                                    {niche.tag}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ── STEP 3: CAPITAL ALLOCATION & BUDGET ── */}
                      {step === 3 && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                                3. Capital Allocation & Tier Sizing
                              </h3>
                              <p className="text-slate-400 text-xs mt-0.5 font-mono">
                                Select your investment range to determine sprint velocity and engineering depth.
                              </p>
                            </div>
                            <span className="text-[0.65rem] font-mono text-cyan-400">
                              {formData.budget || 'SELECT TIER'}
                            </span>
                          </div>

                          <div className="space-y-3">
                            {budgets.map((b) => {
                              const isSelected = formData.budget === b.value;
                              return (
                                <button
                                  key={b.value}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, budget: b.value })}
                                  className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                    isSelected
                                      ? 'bg-cyan-500/15 border-cyan-400/80 shadow-[0_0_20px_rgba(0,212,255,0.2)]'
                                      : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                                  }`}
                                >
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className={`text-base sm:text-lg font-black font-mono ${isSelected ? 'text-cyan-300' : 'text-white'}`}>
                                        {b.value}
                                      </span>
                                      <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                                        // {b.label}
                                      </span>
                                    </div>
                                    <p className="text-[0.7rem] font-mono text-slate-400">
                                      {b.subtitle}
                                    </p>
                                  </div>

                                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 self-end sm:self-center ${
                                    isSelected ? 'border-cyan-400 bg-cyan-400 text-black' : 'border-slate-600 bg-transparent'
                                  }`}>
                                    {isSelected && <Check size={14} className="stroke-[3]" />}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ── STEP 4: CONTACT & TRANSMISSION ── */}
                      {step === 4 && (
                        <div className="space-y-5">
                          {status === 'error' && (
                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-xs font-mono">
                              <AlertCircle size={16} className="shrink-0" />
                              <span>{errorMessage || "Transmission error. Please verify input fields and retry."}</span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[0.68rem] font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                                <span>Full Name / Lead</span>
                                <span className="text-cyan-400">*</span>
                              </label>
                              <input
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
                                placeholder="John Doe"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[0.68rem] font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                                <span>Work / Enterprise Email</span>
                                <span className="text-cyan-400">*</span>
                              </label>
                              <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
                                placeholder="executive@company.com"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[0.68rem] font-mono uppercase tracking-wider text-slate-300">
                              Technical Specifications & Custom Requirements
                            </label>
                            <textarea
                              rows={4}
                              value={formData.details}
                              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                              className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner resize-none leading-relaxed"
                              placeholder="Any specific architectural integrations, third-party APIs, or compliance standards needed?"
                            />
                          </div>

                          {/* Transmission Summary Pill */}
                          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-400/30 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.65rem] text-slate-400">
                            <div>
                              <span className="text-slate-500 uppercase">Attached Architecture: </span>
                              <span className="text-cyan-300 font-bold">
                                {formData.projectTypes.map(t => projectTypeOptions.find(o => o.id === t)?.label || t).join(' + ')}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500 uppercase">Tier: </span>
                              <span className="text-emerald-400 font-bold">{formData.budget || 'Unspecified'}</span>
                            </div>
                          </div>

                          {/* Turnstile Anti-Bot Security */}
                          <div className="flex flex-col items-center justify-center pt-1 min-h-[65px]">
                            <Turnstile
                              siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'}
                              onSuccess={(token) => setTurnstileToken(token)}
                              onError={() => setTurnstileToken('adblock-fallback')}
                              onExpire={() => setTurnstileToken('adblock-fallback')}
                              options={{ theme: 'dark' }}
                            />
                          </div>
                        </div>
                      )}

                      {/* ── FOOTER ACTIONS & NAVIGATION BUTTONS ── */}
                      <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                        {step > 1 ? (
                          <button
                            type="button"
                            onClick={prevStep}
                            className="px-4 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
                          >
                            <ArrowLeft size={14} />
                            <span>Previous Step</span>
                          </button>
                        ) : <div />}

                        {step < 4 ? (
                          <button
                            type="submit"
                            disabled={
                              (step === 1 && formData.projectTypes.length === 0) ||
                              (step === 2 && !formData.niche) ||
                              (step === 3 && !formData.budget)
                            }
                            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-secondary to-blue-500 hover:scale-[1.02] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,212,255,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer ml-auto"
                          >
                            <span>Next: {step === 1 ? 'Select Industry' : step === 2 ? 'Select Capital' : 'Final Specifications'}</span>
                            <ChevronRight size={15} />
                          </button>
                        ) : (
                          <button
                            type="submit"
                            disabled={status === 'submitting' || !formData.name || !formData.email}
                            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-secondary to-blue-500 hover:scale-[1.02] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(0,212,255,0.5)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer ml-auto"
                          >
                            <span>{status === 'submitting' ? 'Transmitting Specifications...' : 'Transmit Specs & Request Blueprint'}</span>
                            <Send size={14} />
                          </button>
                        )}
                      </div>

                    </form>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
