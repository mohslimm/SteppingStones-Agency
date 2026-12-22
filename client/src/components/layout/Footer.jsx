import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import api from '../../api';

const TikTokIcon = ({ style, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    style={style}
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const SOCIAL_LINKS = [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/steppingstones.dev/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamed-slimani-/' },
  { icon: TikTokIcon, label: 'TikTok', href: 'https://www.tiktok.com/@steppingstones.dev?is_from_webapp=1&sender_device=pc' },
];

const QUICK_LINKS = [
  { label: 'Services',       href: '/services' },
  { label: 'Projects',       href: '/projects' },
  { label: 'Process',        href: '/process' },
  { label: 'Pricing',        href: '/pricing' },
  { label: 'Blog',           href: '/blog' },
];

const FALLBACK_FOOTER_PROJECTS = [
  {
    id: 'stonelink-ai',
    title: 'StoneLink',
    nicheCategory: 'AI Voice & Automation',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715879/portfolio_projects/nufhop4qgtwoploc3tnq.jpg',
  },
  {
    id: 'kachef-crm',
    title: 'Kachef CRM',
    nicheCategory: 'Risk Intelligence',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715867/portfolio_projects/tk5evddbpaftr0j3yss9.jpg',
  },
  {
    id: 'gestia-proptech',
    title: 'Gestia PropTech',
    nicheCategory: 'SaaS & Real Estate',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715871/portfolio_projects/zyfbp7jydogj3sjzh24d.jpg',
  },
  {
    id: 'anis-phone',
    title: 'ANIS PHONE',
    nicheCategory: 'E-Commerce Luxe',
    image: 'https://res.cloudinary.com/ds8xynpj6/image/upload/v1790715876/portfolio_projects/x5cz2pmithwmlj6dskld.jpg',
  },
];

const FooterSection = () => {
  const [hoveredImage, setHoveredImage] = useState(null);
  const [email, setEmail] = useState('');
  const [featuredProjects, setFeaturedProjects] = useState(FALLBACK_FOOTER_PROJECTS);

  useEffect(() => {
    const fetchFooterProjects = async () => {
      try {
        const res = await api.get('/projects');
        if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
          setFeaturedProjects(res.data.data.slice(0, 4));
        }
      } catch (err) {
        console.warn('Could not fetch projects for footer, using fallback:', err);
      }
    };
    fetchFooterProjects();
  }, []);

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#050508] overflow-hidden border-t border-white/10"
      style={{ backgroundColor: 'var(--void-black)' }}
    >
      {/* Footer content */}
      <div style={{ position: 'relative', backgroundColor: 'var(--void-black)', padding: '4.5rem 1.5rem 3rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* 4-column grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '4.5rem' }}>
            {/* Brand column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '999px', background: 'rgba(0,212,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail style={{ width: '1.25rem', height: '1.25rem', color: 'var(--neon-cyan)' }} />
                </div>
                <span className="font-display text-white" style={{ fontSize: '1.3rem' }}>STEPPINGSTONES</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.7', marginBottom: '0.75rem' }}>
                Web Platforms · Enterprise SaaS · Autonomous AI · Microservices
              </p>
              <div style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: 'rgba(157,196,255,0.6)', marginBottom: '1.5rem' }}>
                FOUNDED 2024 · Remote-First · Global Clients
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      style={{ width: '2.5rem', height: '2.5rem', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.3s, border-color 0.3s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--neon-cyan)'; e.currentTarget.style.borderColor = 'rgba(0,212,255,0.5)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                    >
                      <Icon style={{ width: '1rem', height: '1rem' }} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display uppercase tracking-wider text-white" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Quick Links</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="group"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--soft-blue)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                    >
                      <span>{link.label}</span>
                      <ExternalLink style={{ width: '0.75rem', height: '0.75rem', opacity: 0 }} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display uppercase tracking-wider text-white" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Contact</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Mail style={{ width: '1rem', height: '1rem', color: 'rgba(157,196,255,0.6)', marginTop: '2px' }} />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Email</p>
                    <a href="mailto:contact@steppingstones.cloud" style={{ fontSize: '0.875rem', color: '#fff', textDecoration: 'none', transition: 'color 0.2s' }}>
                      contact@steppingstones.cloud
                    </a>
                  </div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Phone style={{ width: '1rem', height: '1rem', color: 'rgba(157,196,255,0.6)', marginTop: '2px' }} />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Phone</p>
                    <span style={{ fontSize: '0.875rem', color: '#fff' }}>+1 263 3813218</span>
                  </div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <MapPin style={{ width: '1rem', height: '1rem', color: 'rgba(157,196,255,0.6)', marginTop: '2px' }} />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Location</p>
                    <span style={{ fontSize: '0.875rem', color: '#fff' }}>Remote-First · Global</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-display uppercase tracking-wider text-white" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Stay Updated</h4>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1rem' }}>
                Get latest updates on web dev, AI, and agency insights.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{ flexGrow: 1, padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem', fontSize: '0.875rem', color: '#fff', outline: 'none' }}
                />
                <button
                  onClick={() => { if (email) { alert('Thanks for subscribing!'); setEmail(''); } }}
                  style={{ padding: '0.75rem 1rem', background: 'rgba(0,212,255,0.2)', color: 'var(--neon-cyan)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'background 0.3s' }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Featured Projects Showcase (Replaced 4 static cubes with real live projects) */}
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <p className="font-mono-custom uppercase tracking-wider" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-cyan, #00d4ff)', display: 'inline-block' }} />
                Featured Deployments
              </p>
              <Link
                to="/projects"
                style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--neon-cyan, #00d4ff)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                className="hover:underline"
              >
                <span>View All Projects</span>
                <span>→</span>
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
              {featuredProjects.slice(0, 4).map((project, index) => {
                const projectId = project._id || project.id;
                return (
                  <Link
                    key={projectId || index}
                    to={`/projects/${projectId}`}
                    className="group"
                    style={{
                      position: 'relative',
                      aspectRatio: '16/10',
                      overflow: 'hidden',
                      borderRadius: '0.65rem',
                      border: '1px solid rgba(255,255,255,0.1)',
                      backgroundColor: 'rgba(5, 5, 8, 0.8)',
                      textDecoration: 'none',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: hoveredImage === index ? '0 10px 30px rgba(0,212,255,0.2)' : 'none',
                      borderColor: hoveredImage === index ? 'rgba(0,212,255,0.6)' : 'rgba(255,255,255,0.1)'
                    }}
                    onMouseEnter={() => setHoveredImage(index)}
                    onMouseLeave={() => setHoveredImage(null)}
                  >
                    {/* Project Main Image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease, filter 0.3s ease',
                        filter: hoveredImage === index ? 'brightness(1.05)' : 'brightness(0.75)',
                        transform: hoveredImage === index ? 'scale(1.06)' : 'scale(1)'
                      }}
                    />

                    {/* Gradient Overlay & Info */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '0.75rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.6rem',
                          fontFamily: 'monospace',
                          textTransform: 'uppercase',
                          color: 'var(--neon-cyan, #00d4ff)',
                          letterSpacing: '0.08em',
                          marginBottom: '0.15rem'
                        }}
                      >
                        {project.nicheCategory || project.niche || 'Web System'}
                      </span>
                      <h5
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {project.title}
                      </h5>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <p className="font-mono-custom" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
              © {new Date().getFullYear()} Stepping Stones. All rights reserved.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem' }}>
              <Link to="/privacy" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
              >
                Privacy Policy
              </Link>
              <Link to="/terms" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
              >
                Terms of Service
              </Link>
              <Link to="/privacy" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
