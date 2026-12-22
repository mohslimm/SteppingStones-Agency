import React, { useState, useEffect, useMemo } from 'react';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import api from '../api';
import ProjectSkeleton from '../components/common/ProjectSkeleton';
import useSEO from '../hooks/useSEO';
import { FALLBACK_PROJECTS } from './ProjectDetail';

const MACRO_PILLARS = [
  {
    id: 'all',
    label: 'All Systems',
    matcher: () => true,
  },
  {
    id: 'enterprise',
    label: 'Enterprise & ERP',
    matcher: (p) => {
      if (!p) return false;
      const text = `${p.nicheCategory || ''} ${p.niche || ''} ${p.title || ''} ${p.shortDescription || ''}`.toLowerCase();
      return /\b(erp|enterprise|logistics|pos|crm|management|inventory)\b/i.test(text);
    },
  },
  {
    id: 'saas',
    label: 'SaaS & Platforms',
    matcher: (p) => {
      if (!p) return false;
      const text = `${p.nicheCategory || ''} ${p.niche || ''} ${p.title || ''} ${p.shortDescription || ''}`.toLowerCase();
      return /\b(saas|proptech|booking|configurator|brokerage|3d|platform)\b/i.test(text);
    },
  },
  {
    id: 'commerce',
    label: 'Commerce & Retail',
    matcher: (p) => {
      if (!p) return false;
      const text = `${p.nicheCategory || ''} ${p.niche || ''} ${p.title || ''} ${p.shortDescription || ''}`.toLowerCase();
      return /\b(commerce|retail|store|shop|parfumerie|checkout)\b/i.test(text);
    },
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    matcher: (p) => {
      if (!p) return false;
      const text = `${p.nicheCategory || ''} ${p.niche || ''} ${p.title || ''} ${p.shortDescription || ''}`.toLowerCase();
      return /\b(ai|automation|intelligence|workflow|voice|autonomous)\b/i.test(text);
    },
  },
];

const getProjectTags = (project, limit = 3) => {
  if (Array.isArray(project?.tags) && project.tags.length > 0) {
    return project.tags.slice(0, limit);
  }
  if (Array.isArray(project?.techStack)) {
    return project.techStack.slice(0, limit);
  }
  if (typeof project?.techStack === 'string') {
    return project.techStack.split(/[,\s]+/).filter(Boolean).slice(0, limit);
  }
  return ['React', 'Node.js'];
};

const getBentoSpan = (index, total) => {
  // If exactly 4 items (like AI): Row 1 is 8+4, Row 2 is 6+6
  if (total === 4) {
    if (index === 0) return 'col-span-1 md:col-span-2 lg:col-span-8 min-h-[380px] lg:min-h-[440px]';
    if (index === 1) return 'col-span-1 md:col-span-1 lg:col-span-4 min-h-[380px] lg:min-h-[440px]';
    return 'col-span-1 md:col-span-1 lg:col-span-6 min-h-[340px] lg:min-h-[380px]';
  }

  // If exactly 5 items (like Commerce): Row 1 is 8+4, Row 2 is 4+4+4
  if (total === 5) {
    if (index === 0) return 'col-span-1 md:col-span-2 lg:col-span-8 min-h-[380px] lg:min-h-[440px]';
    if (index === 1) return 'col-span-1 md:col-span-1 lg:col-span-4 min-h-[380px] lg:min-h-[440px]';
    return 'col-span-1 md:col-span-1 lg:col-span-4 min-h-[340px] lg:min-h-[380px]';
  }

  // Alternating rhythmic editorial cycle for larger sets (7, 15, etc.):
  const patternIndex = index % 7;
  if (patternIndex === 0) {
    return 'col-span-1 md:col-span-2 lg:col-span-8 min-h-[380px] lg:min-h-[440px]';
  }
  if (patternIndex === 6) {
    return 'col-span-1 md:col-span-2 lg:col-span-8 min-h-[380px] lg:min-h-[440px]';
  }
  return 'col-span-1 md:col-span-1 lg:col-span-4 min-h-[340px] lg:min-h-[380px]';
};

const Projects = () => {
  useSEO({ title: 'Portfolio', description: 'Explore Stepping Stones Agency\'s engineering portfolio — MERN apps, React Native mobile, automation systems, and more.' });
  const [projects, setProjects] = useState([]);
  const [activePillar, setActivePillar] = useState('all');
  const [loading, setLoading] = useState(true);
  const [displayText, setDisplayText] = useState('ARCHITECTURE PORTFOLIO');
 
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        if (res.data?.success && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setProjects(res.data.data);
        } else {
          setProjects(FALLBACK_PROJECTS);
        }
      } catch (error) {
        console.error('Failed to fetch projects', error);
        setProjects(FALLBACK_PROJECTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Title Decode Animation
  useEffect(() => {
    const TARGET = 'ARCHITECTURE PORTFOLIO';
    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let iter = 0;
    const interval = setInterval(() => {
      setDisplayText(TARGET.split('').map((ch, i) => {
        if (i < Math.floor(iter / 3)) return TARGET[i];
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join(''));
      iter++;
      if (iter >= TARGET.length * 3) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const counts = useMemo(() => {
    const map = {};
    if (!Array.isArray(projects)) return map;
    MACRO_PILLARS.forEach(pillar => {
      map[pillar.id] = projects.filter(pillar.matcher).length;
    });
    return map;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!Array.isArray(projects)) return [];
    const currentPillar = MACRO_PILLARS.find(p => p.id === activePillar) || MACRO_PILLARS[0];
    return projects.filter(currentPillar.matcher);
  }, [projects, activePillar]);

  return (
    <>
      <main className="min-h-screen bg-[#050508] pt-28 sm:pt-36 pb-24 blueprint-grid relative">
        {/* Subtle radial overlay for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.05)_0%,transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
          
          {/* ── Blueprint Header ───────────────────────────────────── */}
          <div className="mb-10 sm:mb-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-[1px] w-12 bg-secondary/50" />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-secondary/70">System Portfolio v2.1</span>
                </div>
                <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-tight mb-4 sm:mb-6 break-words">
                  {displayText}
                </h1>
                <p className="text-slate-500 font-mono text-xs sm:text-sm max-w-lg leading-relaxed border-l border-white/10 pl-4 sm:pl-6">
                  Technical blueprints of high-performance ecosystems. 
                  Engineered for scale, security, and absolute performance.
                </p>
              </div>

              {/* System Status Mockup */}
              <div className="hidden lg:flex flex-col items-end gap-2 font-mono text-[0.65rem] text-slate-600">
                <div className="flex items-center gap-2">
                  <span>LATENCY: 12ms</span>
                  <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <span>UPTIME: 99.98%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>REGIONS: GLOBAL[04]</span>
                </div>
              </div>
            </div>

            {/* ── Elevated Macro-Discipline Filter Dock ──────────────────────── */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-1.5 sm:p-2 bg-[#090a12]/85 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.08)]">
              
              {/* Segmented Sliding Pill Track */}
              <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5 px-0.5 scroll-smooth">
                <div className="hidden lg:flex items-center gap-2 pl-3 pr-3 font-mono text-[0.65rem] text-slate-400 uppercase tracking-widest border-r border-white/10 shrink-0 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                  <span>Discipline</span>
                </div>

                {MACRO_PILLARS.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  const count = counts[pillar.id] || 0;

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`relative px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-[0.75rem] font-mono uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 cursor-pointer select-none group ${
                        isActive 
                          ? 'text-cyan-300 font-bold' 
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeFilterPill"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 via-cyan-400/25 to-blue-500/20 border border-cyan-400/50 shadow-[0_0_20px_rgba(0,212,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.25)] z-0"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}

                      <span className="relative z-10 flex items-center gap-1.5">
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(0,212,255,1)] shrink-0" />
                        )}
                        {pillar.label}
                      </span>

                      <span
                        className={`relative z-10 font-mono text-[0.62rem] px-1.5 py-0.5 rounded-md border transition-all ${
                          isActive
                            ? 'bg-cyan-400/20 text-cyan-200 border-cyan-400/40 shadow-[0_0_8px_rgba(0,212,255,0.3)]'
                            : 'bg-white/5 text-slate-500 border-white/5 group-hover:text-slate-300'
                        }`}
                      >
                        {count < 10 ? `0${count}` : count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Telemetry Stats */}
              <div className="hidden md:flex items-center gap-2 px-3 font-mono text-[0.68rem] text-slate-500 shrink-0">
                <Layers size={13} className="text-cyan-400" />
                <span>INDEXED:</span>
                <span className="text-cyan-300 font-bold">{filteredProjects.length}</span>
                <span>/</span>
                <span className="text-slate-400">{projects.length} UNITS</span>
              </div>
            </div>
          </div>

          {/* ── Direction 1: The Asymmetrical Bento Canvas ─────────── */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => <ProjectSkeleton key={i} />)}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="py-20 text-center glass rounded-2xl border border-white/10 p-8">
              <p className="text-slate-400 font-mono text-sm">NO SYSTEMS MATCH CURRENT FILTER</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div 
                key={activePillar}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6"
              >
                {filteredProjects.map((project, idx) => {
                  const span = getBentoSpan(idx, filteredProjects.length);
                  const isWide = span.includes('lg:col-span-8');
                  const tags = getProjectTags(project, isWide ? 5 : 3);

                  return (
                    <motion.div
                      key={project._id || project.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className={`${span} group relative tech-card rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 hover:border-cyan-400/80 shadow-[0_4px_25px_rgba(0,0,0,0.6),0_0_15px_rgba(0,212,255,0.06)] hover:shadow-[0_16px_50px_rgba(0,0,0,0.9),0_0_35px_rgba(0,212,255,0.22)] transition-all duration-500 flex flex-col justify-end`}
                    >
                      {/* Top Edge Luminous Border Light Rim */}
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-75 group-hover:opacity-100 group-hover:via-cyan-300 transition-opacity duration-300 pointer-events-none z-20" />

                      {/* Bottom Subtle Light Divider */}
                      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-20" />

                      {/* Whole-card Clickable Link Overlay */}
                      <Link 
                        to={`/projects/${project._id || project.id}`}
                        className="absolute inset-0 z-10"
                        aria-label={`View ${project.title} case study`}
                      />

                      {/* Corner System Telemetry */}
                      <div className="absolute top-3.5 left-4 z-20 flex items-center gap-2 pointer-events-none">
                        <span className="font-mono text-[0.62rem] text-slate-400 tracking-wider bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
                          ID.{idx.toString().padStart(3, '0')}
                        </span>
                        {isWide && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[0.6rem] uppercase tracking-wider backdrop-blur-md">
                            <Sparkles size={10} className="text-cyan-400" /> Featured Architecture
                          </span>
                        )}
                      </div>

                      <div className="absolute top-3.5 right-4 z-20 flex items-center gap-2 pointer-events-none">
                        <span className="flex items-center gap-1.5 font-mono text-[0.6rem] text-emerald-400 uppercase tracking-wider bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>PROD</span>
                        </span>
                      </div>

                      {/* Image Container with Ambient Depth */}
                      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                        <div className={`absolute inset-0 ${
                          isWide 
                            ? 'bg-gradient-to-t from-black via-black/70 md:via-black/50 to-transparent' 
                            : 'bg-gradient-to-t from-black via-black/60 to-transparent'
                        }`} />
                      </div>

                      {/* Info Content Overlay */}
                      <div className={`relative z-20 p-5 sm:p-7 flex flex-col justify-end pointer-events-none ${isWide ? 'max-w-3xl' : ''}`}>
                        
                        {/* Discipline Tag */}
                        <div className="mb-2.5 flex items-center gap-2">
                          <span className="text-[0.62rem] sm:text-[0.68rem] font-mono text-cyan-300 uppercase tracking-widest bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
                            {project.nicheCategory || project.niche}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className={`font-black text-white uppercase tracking-tight group-hover:text-cyan-300 transition-colors line-clamp-2 ${
                          isWide 
                            ? 'text-xl sm:text-2xl lg:text-3xl mb-3' 
                            : 'text-base sm:text-lg lg:text-xl mb-2'
                        }`}>
                          {project.title}
                        </h3>

                        {/* Optional Description snippet on Wide Cards */}
                        {isWide && project.description && (
                          <p className="text-slate-400 text-xs sm:text-sm font-sans line-clamp-2 mb-3 hidden sm:block leading-relaxed">
                            {project.description}
                          </p>
                        )}
                        
                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                          {tags.map((tag, tIdx) => (
                            <span key={`${tag}-${tIdx}`} className="text-[0.6rem] sm:text-[0.65rem] font-mono text-slate-300 bg-white/5 py-0.5 px-2 rounded-md border border-white/10">
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Case Study Link (Visible on mobile, reveals on desktop hover) */}
                        <div className="h-auto opacity-100 md:h-0 md:opacity-0 md:group-hover:h-auto md:group-hover:opacity-100 transition-all duration-300 mt-3 pt-3 border-t border-white/10 pointer-events-auto">
                          <Link 
                            to={`/projects/${project._id || project.id}`}
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase text-cyan-400 hover:text-white transition-colors"
                          >
                            Explore Architecture Blueprint <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>

                      {/* Hover Scanner Laser Line */}
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(0,212,255,0.9)] -translate-y-full group-hover:animate-scan z-30 pointer-events-none" />
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Projects;
