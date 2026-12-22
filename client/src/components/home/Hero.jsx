import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { containerVariants, fadeInUp, EASE } from '../../lib/variants.js';

const MotionLink = motion.create(Link);

const TARGET_TEXT = 'DELIVERED IN WEEKS';
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

const Hero = () => {
  const [displayText, setDisplayText] = useState(TARGET_TEXT);
  const [isDecoding, setIsDecoding] = useState(false);

  // Decode text animation — purely cosmetic
  useEffect(() => {
    setIsDecoding(true);
    let iter = 0;
    const max = TARGET_TEXT.length * 6;
    const id = setInterval(() => {
      setDisplayText(
        TARGET_TEXT.split('').map((ch, i) => {
          if (i < Math.floor(iter / 6)) return TARGET_TEXT[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join('')
      );
      iter++;
      if (iter >= max) {
        clearInterval(id);
        setDisplayText(TARGET_TEXT);
        setIsDecoding(false);
      }
    }, 18);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        minHeight: '600px',
        overflow: 'hidden',
        backgroundColor: 'var(--void-black)',
      }}
    >
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/hero-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(5,5,8,0.4) 0%, rgba(5,5,8,0.6) 50%, rgba(5,5,8,0.95) 100%)',
          }}
        />
      </div>

      {/* Hero text (bottom-centre) */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        style={{
          position: 'relative', zIndex: 10,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'flex-end',
          height: '100%',
          paddingBottom: 'clamp(3rem, 10vh, 5rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
        }}
      >
        {/* Decode title */}
        <motion.h1
          variants={fadeInUp}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: 'clamp(1.35rem, 7.5vw, 7rem)',
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
            textShadow: isDecoding ? '0 0 24px rgba(0,212,255,0.5)' : 'none',
            transition: 'text-shadow 0.5s ease',
            wordBreak: 'break-word',
          }}
        >
          {displayText}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(0.65rem, 1.4vw, 0.9rem)',
            color: 'rgba(157,196,255,1)',
            textAlign: 'center',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: 'clamp(1.5rem, 5vh, 3.5rem)',
            maxWidth: '650px',
            lineHeight: 1.6,
          }}
        >
          Web Apps · Custom SaaS · Automations · Integrated AI
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeInUp}
          className="w-full max-w-xs sm:max-w-none"
          style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <MotionLink
            to="/contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full sm:w-auto text-center"
            style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 800,
              fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em',
              padding: '0.875rem 1.75rem', borderRadius: '999px',
              background: '#ffffff', color: 'var(--void-black)',
              textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--soft-blue)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; }}
          >
            Let&apos;s discuss your project
          </MotionLink>
          <MotionLink
            to="/services"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full sm:w-auto text-center"
            style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 800,
              fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em',
              padding: '0.875rem 1.75rem', borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff',
              textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--neon-cyan)';
              e.currentTarget.style.color = 'var(--neon-cyan)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
              e.currentTarget.style.color = '#ffffff';
            }}
          >
            Our Services
          </MotionLink>
        </motion.div>
      </motion.div>

      {/* Bottom gradient line */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.4), transparent)',
        }}
      />
    </section>
  );
};

export default Hero;