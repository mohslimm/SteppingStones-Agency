import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Phone, Briefcase, Zap, Menu, X, BookOpen, User, CreditCard, Home } from 'lucide-react';

// ─── Framer Motion Variants ───────────────────────────────────────────────────
const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const navItemVariants = {
  hidden:  { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
};

const NAV_ITEMS = [
  { label: 'Home',     href: '/',         icon: Home },
  { label: 'Services', href: '/services', icon: Briefcase },
  { label: 'Projects', href: '/projects', icon: Play },
  { label: 'Blog',     href: '/blog',     icon: BookOpen },
  { label: 'About',    href: '/about',    icon: User },
  { label: 'Pricing',  href: '/pricing',  icon: CreditCard },
  { label: 'Process',  href: '/process',  icon: Zap },
  { label: 'Contact',  href: '/contact',  icon: Phone },
];

const GlobalNav = ({ isMaintenance = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isCurrentActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* ── Main Navigation Header ─────────────────────────────────────────── */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: 'clamp(0.75rem, 2vw, 1rem) clamp(1rem, 3vw, 2rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(5,5,8,0.88) 0%, rgba(5,5,8,0.45) 70%, transparent 100%)',
        }}
      >
        {/* ── Brand ──────────────────────────────────────────────────────────── */}
        <Link 
          to="/" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            textDecoration: 'none',
            pointerEvents: 'auto'
          }}
        >
          <img
            src="/logo.png"
            alt="Stepping Stones"
            className="h-[42px] sm:h-[50px] md:h-[60px] xl:h-[70px] w-auto object-contain"
          />
          <span className="hidden xl:inline-block" style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: '0.95rem',
            color: '#ffffff',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            whiteSpace: 'nowrap'
          }}>
            STEPPING STONES AGENCY
          </span>
        </Link>

        {/* ── Nav & Labels Group ──────────────────────────────────────────────── */}
        {!isMaintenance && (
          <div style={{ position: 'relative', pointerEvents: 'none' }}>
            {/* Floating nav pill */}
            <motion.nav
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_SMOOTH, delay: 0.3 }}
              style={{
                pointerEvents: 'auto',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '999px',
                padding: '0.3rem 0.4rem',
              }}
            >
              {/* Desktop */}
              <div className="hidden xl:flex" style={{ alignItems: 'center', gap: '0.2rem' }}>
                {NAV_ITEMS.map(({ label, href, icon: Icon }, i) => {
                  const active = isCurrentActive(href);
                  return (
                    <motion.div
                      key={label}
                      variants={navItemVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{ duration: 0.4, ease: EASE_SMOOTH, delay: 0.35 + i * 0.05 }}
                    >
                      <Link
                        to={href}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.45rem',
                          padding: '0.5rem 0.85rem',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.75rem',
                          fontWeight: active ? 700 : 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: active ? '#00d4ff' : 'rgba(255,255,255,0.7)',
                          background: active ? 'rgba(0,212,255,0.1)' : 'transparent',
                          textDecoration: 'none',
                          borderRadius: '999px',
                          transition: 'color 0.2s, background 0.2s',
                        }}
                        onMouseEnter={e => {
                          if (!active) {
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                          }
                        }}
                        onMouseLeave={e => {
                          if (!active) {
                            e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        <Icon style={{ width: '13px', height: '13px', color: active ? '#00d4ff' : 'inherit' }} />
                        {label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile / Tablet Button */}
              <style>{`
                .mobile-menu-btn { display: flex; }
                @media (min-width: 1280px) {
                  .mobile-menu-btn { display: none !important; }
                }
              `}</style>
              <button
                className="mobile-menu-btn"
                style={{
                  alignItems: 'center', gap: '0.5rem',
                  padding: '0.55rem 1rem',
                  color: 'rgba(255,255,255,0.85)',
                  background: 'none', border: 'none', cursor: 'pointer',
                }}
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Toggle navigation menu"
              >
                {menuOpen
                  ? <X style={{ width: '18px', height: '18px' }} />
                  : <Menu style={{ width: '18px', height: '18px' }} />}
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.8rem', fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}>Menu</span>
              </button>
            </motion.nav>

            {/* Boutique Labels */}
            <div className="hidden xl:block" style={{
              position: 'absolute', top: '100%', right: '1.5rem',
              marginTop: '0.5rem', textAlign: 'right', whiteSpace: 'nowrap',
            }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)',
                textTransform: 'uppercase', letterSpacing: '0.2em', margin: 0,
              }}>
                BOUTIQUE AGENCY
              </p>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.55rem', color: 'rgba(157,196,255,0.3)',
                textTransform: 'uppercase', letterSpacing: '0.2em', margin: 0,
              }}>
                Built Different · Est. 2024
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            style={{
              position: 'fixed',
              top: '4.5rem',
              right: 'clamp(1rem, 3vw, 2rem)',
              zIndex: 100,
              background: 'rgba(5,5,8,0.96)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '1rem',
              padding: '0.5rem',
              width: 'calc(100vw - 2rem)',
              maxWidth: '240px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
            }}
          >
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const active = isCurrentActive(href);
              return (
                <Link
                  key={label}
                  to={href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem 1.25rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                    color: active ? '#00d4ff' : 'rgba(255,255,255,0.7)',
                    background: active ? 'rgba(0,212,255,0.08)' : 'transparent',
                    borderRadius: '0.5rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon style={{ width: '14px', height: '14px', color: active ? '#00d4ff' : 'inherit' }} />
                  {label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GlobalNav;