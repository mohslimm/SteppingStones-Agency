import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ExternalLink } from 'lucide-react';
import api from '../../api';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Static articles (same as Blog.jsx) */
const ARTICLES = [
  {
    id: 1,
    slug: 'why-most-agency-websites-are-slow',
    title: 'Why Most Agency Websites Are Slow (And How We Fix It)',
    excerpt: 'Core Web Vitals aren\'t just a Google ranking signal — they\'re a direct measure of revenue lost per second.',
    category: 'Performance',
    readTime: '6 min',
    date: 'Feb 28, 2026',
    color: '#f97316',
  },
  {
    id: 2,
    slug: 'mern-vs-next-when-to-use-what',
    title: 'MERN vs Next.js: When to Use What (A Production Engineer\'s Take)',
    excerpt: 'The marketing battle between frameworks ignores the real engineering question: what does your data model actually demand?',
    category: 'Architecture',
    readTime: '9 min',
    date: 'Feb 20, 2026',
    color: '#06b6d4',
  },
  {
    id: 3,
    slug: 'building-bots-that-scale',
    title: 'Building Automation Bots That Don\'t Break at 10K Events/Day',
    excerpt: 'Most ChatGPT-wrapper bots fail in production within a week. Here\'s our resilient, observable architecture pattern.',
    category: 'Automation',
    readTime: '11 min',
    date: 'Feb 14, 2026',
    color: '#8b5cf6',
  },
];

const STATIC_PROJECTS = [
  {
    id: 'stonelink-ai',
    title: 'StoneLink — Autonomous AI Voice & Sales Studio',
    category: 'AI Automation',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715879/portfolio_projects/nufhop4qgtwoploc3tnq.jpg',
    stack: ['Next.js 15', 'Gemini Live API', 'MongoDB Atlas', 'Puppeteer']
  },
  {
    id: 'kachef-crm',
    title: 'Kachef (كاشف) — AI COD Risk Intelligence',
    category: 'Risk Intelligence & CRM',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715867/portfolio_projects/tk5evddbpaftr0j3yss9.jpg',
    stack: ['React 19', 'Tailwind CSS v4', 'Express v5', 'MongoDB']
  },
  {
    id: 'resortos-erp',
    title: 'ResortOS — Enterprise SaaS ERP for Luxury Resorts',
    category: 'ERP & Hospitality',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715869/portfolio_projects/vhh7nsblsmsbsfdtyw0n.jpg',
    stack: ['NestJS 11', 'Prisma ORM', 'React 19', 'PostgreSQL']
  },
  {
    id: 'gestia-proptech',
    title: 'Gestia — AI-Powered SaaS Rental Management',
    category: 'SaaS & PropTech',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715871/portfolio_projects/zyfbp7jydogj3sjzh24d.jpg',
    stack: ['React', 'Node.js', 'OpenAI GPT-4o-mini', 'Stripe']
  },
  {
    id: 'nexus-horizon-os',
    title: 'Nexus Horizon — Sovereign Enterprise OS Desktop',
    category: 'Enterprise OS & Systems',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715875/portfolio_projects/vgu0vvatkbcylx23wdib.jpg',
    stack: ['Electron', 'React', 'Express v5', 'Prisma ORM']
  },
  {
    id: 'commercia-pos',
    title: 'Commercia — Next-Gen Retail CRM & POS System',
    category: 'Retail & POS',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715873/portfolio_projects/ov1uubpth4uicimnpijo.jpg',
    stack: ['React', 'Prisma ORM', 'Darija Voice AI', 'Tailwind v4']
  },
  {
    id: 'anis-phone',
    title: 'ANIS PHONE — Tech E-Commerce Premium',
    category: 'E-Commerce & Retail',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715876/portfolio_projects/x5cz2pmithwmlj6dskld.jpg',
    stack: ['Next.js 16', 'React 19', 'Supabase', 'GSAP 3.15']
  },
  {
    id: 'vespera-yacht',
    title: 'Vespera Luxury Brokerage — Superyacht Charters',
    category: 'Luxury Web & Booking',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715877/portfolio_projects/y17muyg9w2p2fn4renel.jpg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 'essente-brand',
    title: 'Essenté — Parisian Haute Parfumerie & Fashion MERN',
    category: 'E-Commerce',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715878/portfolio_projects/msj2ah3jvbkkpkfbsdu1.jpg',
    stack: ['React', 'Node.js', 'Express', 'MongoDB']
  },
  {
    id: 'algeria-logistics-map',
    title: 'Algeria Logistics & Delivery Network — 58 Wilayas',
    category: 'Logistics & Maps',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715880/portfolio_projects/vdrdeltytuax8f7baeoy.jpg',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'SVG Geometry']
  },
  {
    id: 'caravane-3d',
    title: 'Caravane — 3D Campervan Customizer',
    category: '3D Web & Configurator',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1787927980/portfolio_projects/pwtgn2tpnrktr3kq72as.png',
    stack: ['Next.js', 'React Three Fiber', 'Three.js', 'Node.js']
  },
  {
    id: 'yazex-ship',
    title: 'Yazex Ship — Algerian Ultras E-Commerce',
    category: 'E-Commerce',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1776277161/portfolio_projects/jfzvy8rgqnscapc7zep3.jpg',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js']
  },
  {
    id: 'copy-usthb',
    title: 'Copy USTHB — Automated Student Printing Platform',
    category: 'Workflow Automation',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1782893663/portfolio_projects/nufbedvpcmg6cayakyi1.jpg',
    stack: ['Socket.io', 'Cloudinary', 'pdfjs-dist', 'MERN']
  },
  {
    id: 'samy-locks',
    title: 'Samy Locks — Salon Booking & E-Commerce',
    category: 'Booking & Services',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1782905297/portfolio_projects/vkgfl2nn0w1wpy4igfkt.jpg',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Tailwind CSS']
  },
  {
    id: 'restaurant-erp',
    title: 'Restaurant ERP: Ordering, Stock & Admin Dashboard',
    category: 'ERP & Management',
    image: 'https://res.cloudinary.com/drcyxaje9/image/upload/v1766439186/portfolio_projects/gpjtfs4zcwqmlnkdrgni.jpg',
    stack: ['React.js', 'MERN Stack', 'MongoDB', 'Tailwind CSS']
  }
];

/* ─── Articles Preview ─────────────────────────────────────────────────────── */
export const ArticlesPreview = () => (
  <section
    id="articles"
    className="relative"
    style={{ backgroundColor: 'var(--void-black)', padding: 'clamp(3rem, 10vw, 6rem) 1.5rem' }}
  >
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'rgba(157,196,255,0.6)', marginBottom: '0.5rem' }}>
            FROM THE BLOG
          </p>
          <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}>
            ARCHITECTURE DISPATCH
          </h2>
        </div>
        <Link
          to="/blog"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--neon-cyan)', textDecoration: 'none' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          All Articles <ArrowRight style={{ width: '14px', height: '14px' }} />
        </Link>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARTICLES.map(post => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            style={{ textDecoration: 'none', display: 'block' }}
          >
            <article
              style={{
                height: '100%',
                borderRadius: '1rem',
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.02)',
                padding: '1.75rem',
                transition: 'border-color 0.3s, background 0.3s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${post.color}50`; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
            >
              {/* Color accent bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: post.color }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{ padding: '0.2rem 0.75rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700, background: `${post.color}20`, color: post.color, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {post.category}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace' }}>
                  <Clock style={{ width: '11px', height: '11px' }} /> {post.readTime}
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', fontFamily: 'JetBrains Mono, monospace' }}>{post.date}</span>
              </div>

              <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#fff', lineHeight: 1.3, marginBottom: '0.75rem', letterSpacing: '-0.01em' }}>
                {post.title}
              </h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                {post.excerpt}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--neon-cyan)', fontFamily: 'JetBrains Mono, monospace' }}>
                Read Article <ArrowRight style={{ width: '13px', height: '13px' }} />
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Projects Preview ─────────────────────────────────────────────────────── */
export const ProjectsPreview = () => {
  const [projects, setProjects] = useState(STATIC_PROJECTS);
  const [hoveredId, setHoveredId] = useState(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    api.get('/projects')
      .then(res => { if (res.data?.success && res.data.data.length > 0) setProjects(res.data.data.slice(0, 10)); })
      .catch(() => {});
  }, []);

  return (
    <section
      id="projects-preview"
      style={{ backgroundColor: '#080810', padding: 'clamp(4rem, 12vw, 8rem) 0', overflow: 'hidden', position: 'relative' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(1.5rem, 5vw, 3rem)', marginBottom: '3.5rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'rgba(157,196,255,0.6)', marginBottom: '0.5rem' }}>
              REENGINEERED SYSTEMS
            </p>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,4rem)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1 }}>
              SELECTED DEPLOYMENTS
            </h2>
          </div>
          <Link
            to="/projects"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--neon-cyan)', textDecoration: 'none' }}
          >
            Full Portfolio <ArrowRight style={{ width: '14px', height: '14px' }} />
          </Link>
        </div>
      </div>

      {/* Native Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="no-scrollbar"
        style={{ 
          display: 'flex', 
          gap: '2.5rem', 
          overflowX: 'auto', 
          padding: '0 3rem 4rem', 
          scrollSnapType: 'x proximity',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {projects.map((proj) => {
          const id = proj._id || proj.id;
          const isHovered = hoveredId === id;
          const tags = proj.techStack || proj.stack || [];
          const cat = proj.nicheCategory || proj.category;
          return (
            <Link
              key={id}
              to={`/projects/${id}`}
              style={{ textDecoration: 'none', flexShrink: 0, width: 'clamp(280px, 85vw, 480px)', scrollSnapAlign: 'start' }}
            >
              <article
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'linear-gradient(145deg, #0a0a12 0%, #050508 100%)',
                  transition: 'border-color 0.4s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                  borderColor: isHovered ? 'rgba(0,212,255,0.7)' : 'rgba(255,255,255,0.18)',
                  cursor: 'pointer',
                  boxShadow: isHovered ? '0 20px 40px -20px rgba(0,212,255,0.3), inset 0 1px 0 rgba(0,212,255,0.4)' : '0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15)'
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
                  <img
                    src={proj.image}
                    alt={proj.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)', transform: isHovered ? 'scale(1.15)' : 'scale(1)' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,18,0.95), transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                    <span style={{ padding: '0.35rem 0.85rem', borderRadius: '6px', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', fontSize: '0.6rem', fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', border: '1px solid rgba(255,255,255,0.15)' }}>
                      {cat}
                    </span>
                  </div>
                </div>

                <div style={{ padding: '2rem 2.25rem 2.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '1.75rem', color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                      {proj.title}
                    </h3>
                  </div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                    {tags.slice(0, 3).map(t => (
                      <span key={t} style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.65rem', fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: isHovered ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, transition: 'all 0.3s' }}>
                    <span style={{ width: isHovered ? '2rem' : '1.5rem', height: '1px', background: isHovered ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.2)', transition: 'all 0.3s' }} />
                    VIEW CASE STUDY
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
      
      {/* Decorative Progress Line */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '3rem', right: '3rem', height: '1px', background: 'rgba(255,255,255,0.05)' }}>
        <div style={{ width: '15%', height: '100%', background: 'linear-gradient(90deg, transparent, var(--secondary), transparent)', opacity: 0.5 }} />
      </div>
    </section>
  );
};
