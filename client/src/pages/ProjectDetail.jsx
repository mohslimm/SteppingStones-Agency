import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ChevronRight, Terminal, Code } from 'lucide-react';
import Footer from '../components/layout/Footer';
import api from '../api';
import ProjectDetailSkeleton from '../components/common/ProjectDetailSkeleton';
import CinematicProjectShowcase from '../components/projects/CinematicProjectShowcase';

export const FALLBACK_PROJECTS = [
  {
    id: 'stonelink-ai',
    aliases: ['6abc2832993d9500693c362a'],
    title: 'StoneLink — Autonomous AI Voice & Sales Studio',
    nicheCategory: 'AI Automation',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715879/portfolio_projects/nufhop4qgtwoploc3tnq.jpg',
    techStack: 'Next.js 15, Gemini Live API, MongoDB Atlas, Puppeteer',
    description: 'Enterprise autonomous AI sales agent and outreach studio. Powered by sub-second Google Gemini 2.5 Live Multimodal voice streaming, automated 58-wilaya Google Maps lead scrapers, instant call studio, and live CRM pipeline.',
    liveUrl: 'https://stonelink.neoslim.online'
  },
  {
    id: 'kachef-crm',
    aliases: ['6abc2832993d9500693c362b'],
    title: 'Kachef (كاشف) — AI COD Risk Intelligence',
    nicheCategory: 'Risk Intelligence & CRM',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715867/portfolio_projects/tk5evddbpaftr0j3yss9.jpg',
    techStack: 'React 19, Tailwind CSS v4, Express v5, MongoDB',
    description: 'B2B Risk Scoring & Logistics intelligence engine for e-commerce operators across emerging markets.',
    liveUrl: 'https://www.steppingstones.cloud/projects'
  },
  {
    id: 'gestia-proptech',
    aliases: ['6abc2832993d9500693c362d'],
    title: 'Gestia — AI-Powered SaaS Rental Management',
    nicheCategory: 'SaaS & PropTech',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715871/portfolio_projects/zyfbp7jydogj3sjzh24d.jpg',
    techStack: 'React, Node.js, OpenAI GPT-4o-mini, Stripe',
    description: 'Modern AI-powered SaaS rental management platform tailored for independent landlords managing multi-unit portfolios.',
    liveUrl: 'https://www.steppingstones.cloud/projects'
  },
  {
    id: 'anis-phone',
    aliases: ['6abc2832993d9500693c3630'],
    title: 'ANIS PHONE — Tech E-Commerce Premium',
    nicheCategory: 'E-Commerce & Retail',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715876/portfolio_projects/x5cz2pmithwmlj6dskld.jpg',
    techStack: 'Next.js 16, React 19, Supabase, GSAP 3.15',
    description: 'High-end Algerian tech flagship e-commerce platform dedicated to smartphones and luxury accessories.',
    liveUrl: 'https://www.steppingstones.cloud/projects'
  },
  {
    id: 'caravane',
    title: 'Caravane — 3D Campervan Customizer',
    nicheCategory: '3D Web & Configurator',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1787927980/portfolio_projects/pwtgn2tpnrktr3kq72as.png',
    techStack: 'Next.js, React Three Fiber, Three.js, Node.js, MongoDB',
    description: 'A full-stack procedural 3D ecosystem engineered for an off-grid overland brand featuring a public WebGL studio.',
    liveUrl: 'https://caravane-seven.vercel.app/'
  },
  {
    id: 'nexus-horizon-os',
    title: 'Nexus Horizon — Sovereign Enterprise OS Desktop',
    nicheCategory: 'Enterprise OS & Systems',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715875/portfolio_projects/vgu0vvatkbcylx23wdib.jpg',
    techStack: 'Electron, React, Express v5, Prisma ORM',
    description: 'All-in-one sovereign desktop ERP and Network Operations Center (NOC).',
    liveUrl: 'https://www.steppingstones.cloud/projects'
  }
];

const matchesProjectId = (p, targetId) =>
  Boolean(p && targetId) && (
    p.id === targetId ||
    p._id === targetId ||
    p.slug === targetId ||
    (Array.isArray(p.aliases) && p.aliases.includes(targetId))
  );

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProject = async () => {
      try {
        const res = await api.get('/projects');
        let foundProject = null;
        if (res.data?.success && Array.isArray(res.data.data)) {
          foundProject = res.data.data.find(p => matchesProjectId(p, id));
        }
        if (!foundProject) {
          foundProject = FALLBACK_PROJECTS.find(p => matchesProjectId(p, id)) || null;
        }
        setProject(foundProject);
      } catch (error) {
        console.error('Failed to fetch project detail:', error);
        const fallback = FALLBACK_PROJECTS.find(p => matchesProjectId(p, id)) || null;
        setProject(fallback);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id, navigate]);

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#050508] text-white flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-black uppercase tracking-tight mb-4">Project Not Found</h1>
        <p className="text-slate-400 font-mono text-sm mb-8">No deployment matched ID: {id}</p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 hover:border-secondary text-white font-mono text-xs uppercase tracking-wider transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  // Parse techStack string into array if needed since our dummy form saves it as a string
  let displayTechStack = [];
  let displayTags = [];
  
  if (Array.isArray(project.techStack)) {
    displayTechStack = project.techStack;
  } else if (typeof project.techStack === 'string') {
    displayTechStack = project.techStack.split(',').map(t => t.trim());
  }

  if (Array.isArray(project.tags)) {
    displayTags = project.tags;
  } else if (project.tags && typeof project.tags === 'string') {
    displayTags = project.tags.split(',').map(t => t.trim());
  } else if (!project.tags) {
     // use tech stack as a fallback
     displayTags = displayTechStack.slice(0, 3);
  }

  // Fallback defaults for missing dynamic data (using static structure as mock if backend lacks it)
  const mission = project.description || "To engineer a sophisticated, high-performance platform that disrupts industry standards and empowers scalability.";
  const architecture = [
     "Designed a robust, scalable architecture using modern backend frameworks.",
     "Implemented high-performance, real-time client applications.",
     "Secured critical endpoints with industry-standard encryption protocols."
  ];

  return (
    <>
      <main className="min-h-screen bg-transparent">
        {/* Animated Background Override for Detail Page */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, var(--color-primary), transparent 70%)' }} />
        
        {/* 1. Hero Section */}
        <div className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 z-0">
            <img src={project.image} alt="Background cover" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-linear-to-b from-[#050505]/50 via-[#050505]/80 to-[#050505] backdrop-blur-sm" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <Link to="/projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors text-sm font-mono uppercase tracking-wider">
              <ArrowLeft size={16} /> Back to Gallery
            </Link>
            
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest">
                {project.nicheCategory || project.niche || "Enterprise"}
              </span>
              {displayTags.map(tag => (
                 <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10 text-xs font-bold uppercase tracking-widest">
                   {tag}
                 </span>
              ))}
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 sm:mb-8 break-words">
              {project.title}
            </h1>
            
            <div className="max-w-3xl glass-card p-6 border-l-4 border-secondary bg-black/40 backdrop-blur-md">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Terminal size={14} /> The Mission
              </h3>
              <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-medium">
                "{mission}"
              </p>
            </div>
          </div>
        </div>

        {/* ── 2. CINEMATIC FULL-BLEED SHOWCASE WITH STICKY HUD ──── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 -mt-6 sm:-mt-10 mb-8 sm:mb-12">
          <CinematicProjectShowcase project={project} />
        </section>

        {/* 3. The 'Engine' Section */}
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left side: Architecture */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">System Architecture</h2>
                <div className="flex-1 h-px bg-linear-to-r from-primary to-transparent" />
              </div>
              
              <div className="space-y-6">
                {architecture.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 glass p-6 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/60 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5 border border-primary/20">
                      <ChevronRight size={16} />
                    </div>
                    <p className="text-slate-300 text-lg leading-relaxed">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right side: Stack and Result */}
            <div className="lg:col-span-4 space-y-8 sticky top-32">
              
              {/* Stack */}
              <div className="bg-black/40 rounded-xl p-6 border border-white/10 backdrop-blur-md">
                <h3 className="text-lg font-bold text-white mb-6 font-mono flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-secondary">Execution Stack</span>
                  <Code size={18} className="text-slate-500" />
                </h3>
                 <ul className="space-y-4">
                  {displayTechStack.map((tech, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 font-mono text-sm group">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Result Badge */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-linear-to-br from-[#0A1A10] to-black border border-emerald-500/20 p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Animated Background sweep */}
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-linear-to-r from-transparent via-emerald-500/5 to-transparent skew-x-12"
                />
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/30">
                    <CheckCircle2 size={32} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2">Platform Status</span>
                  <p className="text-xl font-bold text-white leading-snug">
                    {project.liveUrl ? 'Live & Operational' : 'Offline / Internal'}
                  </p>
                  {project.liveUrl && (
                     <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-4 px-4 py-2 bg-emerald-500/10 text-emerald-400 font-bold text-xs uppercase tracking-widest border border-emerald-500/30 hover:bg-emerald-500/20 rounded-lg transition-colors">
                        Launch System
                     </a>
                  )}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProjectDetail;
