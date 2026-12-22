import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Clock, 
  ChevronRight, 
  Search, 
  Sparkles, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  Calendar, 
  Code2, 
  Layers, 
  Activity, 
  X, 
  BookOpen, 
  Shield 
} from 'lucide-react';
import BlogSkeleton from '../components/common/BlogSkeleton';
import useSEO from '../hooks/useSEO';

const POSTS = [
  {
    id: 1,
    slug: 'why-most-agency-websites-are-slow',
    title: 'Why Most Agency Websites Are Slow (And How We Fix It)',
    excerpt: 'Core Web Vitals aren\'t just a Google ranking signal — they\'re a direct measure of revenue lost per second. Here\'s the exact production audit checklist we use to achieve 100/100 Lighthouse scores.',
    category: 'Performance',
    readTime: '6 min read',
    date: 'Feb 28, 2026',
    author: 'Senior Systems Architect',
    stack: ['Lighthouse 100%', 'Edge CDN', 'Brotli', 'Zero-CLS'],
    featured: true,
    codeSnippet: `// Edge cache headers for sub-80ms TTFB
res.setHeader('Cache-Control', 'public, s-maxage=31536000, stale-while-revalidate=86400');
res.setHeader('Content-Encoding', 'br');`,
  },
  {
    id: 2,
    slug: 'mern-vs-next-when-to-use-what',
    title: 'MERN vs Next.js: When to Use What (A Production Engineer\'s Take)',
    excerpt: 'The marketing battle between frameworks ignores the real engineering question: what does your data model, traffic pattern, and team velocity actually demand?',
    category: 'Architecture',
    readTime: '9 min read',
    date: 'Feb 20, 2026',
    author: 'Lead Infrastructure Engineer',
    stack: ['React 19', 'Next.js 15', 'Node/Express', 'MongoDB'],
    featured: false,
    codeSnippet: `// Monolith API vs Edge Serverless Route Decision Matrix
const routingTier = isRealTimeTelemetry 
  ? 'Node_WebSocket_Cluster' 
  : 'Next_Edge_ISR';`,
  },
  {
    id: 3,
    slug: 'building-bots-that-scale',
    title: 'Building Automation Bots That Don\'t Break at 10K Events/Day',
    excerpt: 'Most ChatGPT-wrapper bots fail in production within a week. Here\'s the resilient, asynchronous architecture pattern we use for high-volume enterprise automation pipelines.',
    category: 'Automation',
    readTime: '11 min read',
    date: 'Feb 14, 2026',
    author: 'AI Systems Specialist',
    stack: ['Gemini 2.0', 'Redis BullMQ', 'FastAPI', 'Telemetry'],
    featured: false,
    codeSnippet: `// BullMQ worker queue rate-limiting & exponential backoff
const queue = new Queue('llm_inference', {
  defaultJobOptions: { attempts: 5, backoff: { type: 'exponential' } }
});`,
  },
  {
    id: 4,
    slug: 'react-native-architecture-2026',
    title: 'React Native in 2026: The Architecture Decisions That Still Matter',
    excerpt: 'After shipping a dozen cross-platform apps, these are the navigation, local SQLite caching, and offline-first sync patterns that separate maintainable codebases from spaghetti.',
    category: 'Mobile',
    readTime: '8 min read',
    date: 'Feb 5, 2026',
    author: 'Mobile Core Architect',
    stack: ['React Native 0.76', 'Expo Router', 'WatermelonDB', 'Zustand'],
    featured: false,
    codeSnippet: `// Offline-first delta sync queue
await localDb.write(async () => {
  await syncRegistry.pushChanges({ retryOnReconnect: true });
});`,
  },
  {
    id: 5,
    slug: 'mongodb-schema-design-mistakes',
    title: '5 MongoDB Schema Design Mistakes That Kill Performance at Scale',
    excerpt: 'Embedded vs referenced documents isn\'t a style preference — it\'s a query-pattern decision. Here\'s how we model data for read/write ratios that matter.',
    category: 'Database',
    readTime: '7 min read',
    date: 'Jan 28, 2026',
    author: 'Database Architect',
    stack: ['MongoDB Atlas', 'Compound Indexes', 'Aggregations', 'Redis'],
    featured: false,
    codeSnippet: `// Compound index ordering for equality, sort, range (ESR Rule)
orderSchema.index({ tenantId: 1, status: 1, createdAt: -1 });`,
  },
  {
    id: 6,
    slug: 'cold-email-outreach-for-tech-agencies',
    title: 'What We Learned Sending 2,000 Technical Outreaches to CTOs',
    excerpt: 'Subject lines, technical pitch deck timing, and personalization depth. The winning playbook of communicating engineer-to-engineer with zero sales fluff.',
    category: 'Growth',
    readTime: '5 min read',
    date: 'Jan 15, 2026',
    author: 'Agency Founder',
    stack: ['B2B Sales', 'Technical Teardowns', 'Zero Fluff', 'Conversion'],
    featured: false,
    codeSnippet: `// High-converting B2B outreach principle
const rule = "Never send a sales pitch. Send an unprompted 3-point Lighthouse performance teardown.";`,
  },
];

const CATEGORIES = ['All', 'Performance', 'Architecture', 'Automation', 'Mobile', 'Database', 'Growth'];

const Blog = () => {
  useSEO({
    title: 'The Architecture Dispatch // Engineering Insights',
    description: 'Peer-reviewed technical blueprints, production postmortems, and scalable architecture decisions from the engineers at Stepping Stones.',
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  // Filter logic: category + search keyword query
  const filtered = useMemo(() => {
    return POSTS.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category.toLowerCase() === activeCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.stack.some(s => s.toLowerCase().includes(q))
      );
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const featured = filtered.find(p => p.featured) || (filtered.length > 0 ? filtered[0] : null);
  const remainingPosts = filtered.filter(p => p.id !== featured?.id);

  return (
    <>
      <main className="flex-1 relative overflow-hidden bg-[#050508] pt-28 sm:pt-36 pb-24 blueprint-grid">
        {/* Subtle radial overlay for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">

          {/* ── 1. HEADER / HERO ────────────────────────────────────── */}
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-6"
            >
              <Sparkles size={13} className="text-cyan-400" />
              <span>THE ARCHITECTURE DISPATCH // PRODUCTION PAPERS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[1.08] mb-6"
            >
              PEER-REVIEWED <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-secondary to-blue-500">
                SYSTEM BLUEPRINTS.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 font-mono text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
            >
              No marketing fluff. Production postmortems, framework trade-offs, and scalable architecture decisions written directly by the engineers building the systems.
            </motion.p>
          </div>

          {/* ── 2. SEARCH & TECHNICAL FILTER HUD ───────────────────── */}
          <div className="mb-12 rounded-2xl bg-[#07080e]/90 border border-white/10 p-4 sm:p-5 backdrop-blur-2xl shadow-xl">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              
              {/* Search Bar Input */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Search size={15} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by keyword, tech stack (Next.js, Redis, MERN)..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl pl-9 pr-8 py-2.5 text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count = cat === 'All' ? POSTS.length : POSTS.filter(p => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[0.68rem] uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/80 shadow-[0_0_12px_rgba(0,212,255,0.25)] font-bold'
                          : 'bg-white/[0.02] border border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`text-[0.6rem] px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-cyan-400 text-black font-bold' : 'bg-white/5 text-slate-500'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Results Status Line */}
            <div className="mt-3.5 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.62rem] text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>SHOWING {filtered.length} OF {POSTS.length} PRODUCTION BLUEPRINTS</span>
              </div>
              <div className="text-cyan-400/80">
                ACTIVE DOMAIN: {activeCategory.toUpperCase()} // STATUS: VERIFIED
              </div>
            </div>
          </div>

          {/* ── 3. DISPATCHES CONTENT (FEATURED & GRID) ─────────────── */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <BlogSkeleton featured />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <BlogSkeleton key={i} />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`${activeCategory}-${searchQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8 mb-24"
              >
                {/* ── FEATURED WHITEPAPER HERO CARD ──────────────────── */}
                {featured && (
                  <div className="rounded-3xl border border-cyan-400/40 bg-gradient-to-b from-[#07080e]/95 via-black to-[#07080e]/95 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,212,255,0.12)] overflow-hidden">
                    {/* Terminal Chrome Bar */}
                    <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between bg-black/60 font-mono text-xs">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                        </div>
                        <span className="text-slate-400 text-[0.68rem] hidden sm:inline pl-2 border-l border-white/10">
                          DISPATCH_ID: SS-ENG-089 // FLAGSHIP BLUEPRINT
                        </span>
                      </div>
                      <span className="text-[0.65rem] font-bold text-cyan-300 bg-cyan-400/10 px-2.5 py-0.5 rounded border border-cyan-400/30">
                        FEATURED ESSAY
                      </span>
                    </div>

                    <div className="p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
                      {/* Left: Metadata & Overview */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 font-bold uppercase text-[0.65rem]">
                            {featured.category}
                          </span>
                          <span className="text-slate-400 text-[0.7rem] flex items-center gap-1">
                            <Clock size={12} className="text-cyan-400" />
                            {featured.readTime}
                          </span>
                          <span className="text-slate-500 text-[0.7rem]">
                            // {featured.date}
                          </span>
                        </div>

                        <Link to={`/blog/${featured.slug}`} className="block group">
                          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight group-hover:text-cyan-300 transition-colors leading-tight">
                            {featured.title}
                          </h2>
                        </Link>

                        <p className="text-slate-400 font-mono text-xs sm:text-sm leading-relaxed">
                          {featured.excerpt}
                        </p>

                        {/* Stack pills */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          {featured.stack.map((item, idx) => (
                            <span key={idx} className="text-[0.65rem] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                              #{item}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 flex items-center gap-4">
                          <Link
                            to={`/blog/${featured.slug}`}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,212,255,0.4)] transition-all cursor-pointer"
                          >
                            <span>Read Whitepaper</span>
                            <ArrowRight size={14} />
                          </Link>
                          <span className="font-mono text-[0.68rem] text-slate-500">
                            By {featured.author}
                          </span>
                        </div>
                      </div>

                      {/* Right: Code / Architecture Snippet Frame */}
                      <div className="lg:col-span-5 rounded-2xl bg-black/80 border border-white/10 p-5 font-mono text-xs relative overflow-hidden shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-[0.65rem] text-slate-500">
                          <span className="flex items-center gap-1.5 text-cyan-400">
                            <Code2 size={13} />
                            <span>production-pattern.ts</span>
                          </span>
                          <span>ES6 / Node</span>
                        </div>

                        <pre className="text-cyan-300/90 text-[0.72rem] leading-relaxed overflow-x-auto p-1 font-mono">
                          <code>{featured.codeSnippet}</code>
                        </pre>

                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[0.62rem] text-slate-500">
                          <span>PRODUCTION VERIFIED</span>
                          <span className="text-emerald-400 font-bold">100% PASS RATE</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── BENTO GRID OF ALL OTHER ARTICLES ───────────────── */}
                {remainingPosts.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {remainingPosts.map((post) => (
                      <article
                        key={post.id}
                        className="group rounded-2xl bg-[#07080e]/95 border border-white/10 hover:border-cyan-400/60 p-6 flex flex-col justify-between transition-all duration-300 hover:bg-white/[0.02] shadow-xl relative overflow-hidden"
                      >
                        <Link to={`/blog/${post.slug}`} className="absolute inset-0 z-10" aria-label={`Read ${post.title}`} />

                        <div>
                          {/* Card Header Metadata */}
                          <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[0.68rem]">
                            <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-bold uppercase text-[0.62rem]">
                              {post.category}
                            </span>
                            <span className="text-slate-500 flex items-center gap-1 text-[0.65rem]">
                              <Clock size={11} className="text-cyan-400" />
                              {post.readTime}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight mb-2.5 group-hover:text-cyan-300 transition-colors leading-snug">
                            {post.title}
                          </h3>

                          <p className="text-slate-400 font-mono text-xs leading-relaxed mb-6 line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>

                        <div>
                          {/* Code Preview Pill */}
                          <div className="mb-4 p-2.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[0.62rem] text-slate-400 truncate">
                            <span className="text-cyan-400 mr-1.5">$</span>
                            <span>{post.codeSnippet.split('\n')[0].replace('// ', '')}</span>
                          </div>

                          {/* Card Footer Stack & Arrow */}
                          <div className="pt-3 border-t border-white/5 flex items-center justify-between font-mono text-xs">
                            <div className="flex items-center gap-1.5">
                              {post.stack.slice(0, 2).map((s, idx) => (
                                <span key={idx} className="text-[0.6rem] text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                                  {s}
                                </span>
                              ))}
                            </div>

                            <span className="text-cyan-400 font-bold flex items-center gap-1 text-[0.68rem] group-hover:translate-x-1 transition-transform">
                              <span>Read</span>
                              <ArrowRight size={12} />
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* Empty State */}
                {filtered.length === 0 && (
                  <div className="text-center py-20 rounded-2xl bg-black/40 border border-white/10 p-8">
                    <Terminal size={36} className="text-slate-600 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-white uppercase font-mono mb-2">No Matching Blueprints Found</h3>
                    <p className="text-slate-500 font-mono text-xs max-w-sm mx-auto mb-6">
                      No dispatches match &ldquo;{searchQuery}&rdquo; in category &ldquo;{activeCategory}&rdquo;. Try another technical search term.
                    </p>
                    <button
                      onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                      className="px-5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 font-mono text-xs uppercase cursor-pointer hover:bg-cyan-500/20"
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── 4. RFC SUBSCRIPTION TERMINAL & SCOPE BRIDGE ─────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Newsletter RFC Terminal */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-r from-cyan-950/20 via-black to-[#07080e] border border-cyan-400/40 p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between shadow-2xl">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[0.65rem] uppercase tracking-widest mb-4">
                  <Terminal size={12} className="text-cyan-400" />
                  <span>SUBSCRIBE // THE ARCHITECTURAL RFC</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-2">
                  Direct Technical Briefings to Your Inbox
                </h3>

                <p className="text-slate-400 font-mono text-xs leading-relaxed mb-6">
                  Monthly architecture postmortems, framework benchmarks, and sovereign code recipes. Zero marketing spam. 100% peer-reviewed engineering.
                </p>
              </div>

              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  alert('Registered for Architectural Dispatch RFC notifications.'); 
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  placeholder="executive@company.com"
                  className="flex-1 bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all shadow-inner"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,212,255,0.3)] shrink-0"
                >
                  <span>Subscribe RFC</span>
                  <ChevronRight size={14} />
                </button>
              </form>
            </div>

            {/* Scope Simulator Bridge Card */}
            <div className="lg:col-span-5 rounded-3xl bg-[#07080e]/90 border border-white/10 p-8 sm:p-10 flex flex-col justify-between backdrop-blur-xl shadow-xl">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 mb-4">
                  <Cpu size={20} />
                </div>

                <h4 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                  Need These Systems Built?
                </h4>

                <p className="text-slate-400 font-mono text-xs leading-relaxed mb-6">
                  Turn architectural concepts into live, sovereign production software. Use our interactive calculator to simulate your scope and pricing.
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  to="/pricing"
                  className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyan-400 text-white font-mono text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2 text-center"
                >
                  <span>Launch Blueprint Simulator</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/contact"
                  className="w-full py-3 rounded-xl text-slate-400 hover:text-cyan-300 font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 text-center"
                >
                  <span>Start a Technical Intake →</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
