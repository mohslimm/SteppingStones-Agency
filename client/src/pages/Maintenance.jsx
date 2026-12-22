import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Settings, Info, MessageSquare, Twitter, Linkedin, Github } from 'lucide-react';
import GlobalNav from '../components/layout/GlobalNav';

const Maintenance = () => {
  useEffect(() => {
    // GSAP Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.maintenance-title', {
      opacity: 0,
      y: 40,
      duration: 1,
      delay: 0.5
    })
    .from('.maintenance-status', {
      opacity: 0,
      scale: 0.9,
      duration: 0.6
    }, '-=0.5')
    .from('.maintenance-description', {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, '-=0.3')
    .from('.social-links', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1
    }, '-=0.3');

    // Gear Rotation
    gsap.to('.gear-icon', {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: 'none'
    });

    // Background Grid Animation (consistent with 404)
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.bg-grid', {
        x: x * 0.5,
        y: y * 0.5,
        duration: 0.5,
        ease: 'power2.out'
      });
    };
    document.addEventListener('mousemove', handleMouseMove);

    // Create Floating Particles
    const particlesContainer = document.getElementById('particles-maint');
    if (particlesContainer) {
      const particleCount = 40;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
        particlesContainer.appendChild(particle);

        gsap.to(particle, {
          y: -100 - Math.random() * 200,
          opacity: 0,
          duration: 4 + Math.random() * 4,
          repeat: -1,
          delay: Math.random() * 5,
          ease: 'none'
        });
      }
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (particlesContainer) particlesContainer.innerHTML = '';
    };
  }, []);

  return (
    <div className="bg-[#050508] min-h-screen flex flex-col font-sans text-white overflow-hidden relative">
      <GlobalNav isMaintenance={true} />

      <style>{`
        .bg-grid {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
          pointer-events: none;
        }

        @keyframes gridMove {
          0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
          100% { transform: perspective(500px) rotateX(60deg) translateY(50px); }
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #fff;
          border-radius: 50%;
          opacity: 0.3;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        }

        .status-badge {
          background: rgba(0, 212, 255, 0.05);
          border: 1px solid rgba(0, 212, 255, 0.1);
          color: var(--neon-cyan);
          text-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
          backdrop-filter: blur(5px);
        }

        .progress-bar {
          width: 240px;
          height: 3px;
          background: rgba(255, 255, 255, 0.05);
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .progress-fill {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 60%;
          background: var(--neon-cyan);
          box-shadow: 0 0 15px var(--neon-cyan);
          animation: progressPulse 2s ease-in-out infinite;
        }

        @keyframes progressPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .social-btn {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
          color: rgba(255, 255, 255, 0.6);
        }

        .social-btn:hover {
          background: rgba(0, 212, 255, 0.1);
          border-color: var(--neon-cyan);
          color: var(--neon-cyan);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 212, 255, 0.2);
        }
      `}</style>

      <div className="bg-grid"></div>
      <div id="particles-maint" className="fixed inset-0 pointer-events-none"></div>

      <main className="flex-1 container mx-auto px-6 flex flex-col items-center justify-center relative z-10 text-center">
        {/* Animated Icon Container */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <Settings className="gear-icon text-white opacity-5" size={160} />
            <Settings className="gear-icon text-primary opacity-20 absolute scale-75 rotate-45" size={120} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <Info className="text-secondary animate-pulse" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="maintenance-status mb-6">
          <div className="status-badge px-4 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-[0.2em] uppercase inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            System Optimization in Progress
          </div>
        </div>

        {/* Title & Desc */}
        <h1 className="maintenance-title text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9]">
          System <br />
          <span className="gradient-text">Expansion</span>
        </h1>
        <p className="maintenance-description text-slate-400 max-w-lg mx-auto mb-10 leading-relaxed text-lg font-medium opacity-80 px-4">
          Our architects are currently re-routing core neural pathways to enhance performance. 
          Expect a more fluid experience shortly.
        </p>

        {/* Progress Display */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="progress-bar rounded-full">
            <div className="progress-fill rounded-full"></div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            Module Deployment: 64% Complete
          </span>
        </div>

        {/* Console / Terminal Section */}
        <div className="w-full max-w-2xl mb-12">
          <div className="glass-card bg-slate-950/40 border border-white/5 rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-slate-900/50 px-4 py-2 flex items-center justify-between border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/20" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                <div className="w-2 h-2 rounded-full bg-green-500/20" />
              </div>
              <span className="text-[9px] font-mono text-slate-600 uppercase tracking-widest">Architecture_Refactor_CLI</span>
            </div>
            <div className="p-4 font-mono text-[10px] text-left space-y-1.5 opacity-60 h-32 overflow-hidden relative">
               <div className="absolute inset-x-0 top-0 h-4 bg-linear-to-b from-slate-950 to-transparent z-10" />
               <div className="flex gap-3 text-emerald-500/80">
                 <span className="text-slate-700">01</span>
                 <span>{`>> `}Initializing re-routing protocols... [OK]</span>
               </div>
               <div className="flex gap-3 text-slate-400">
                 <span className="text-slate-700">02</span>
                 <span>{`>> `}optimizing_neural_grid.sh --force --silent</span>
               </div>
               <div className="flex gap-3 text-primary/80">
                 <span className="text-slate-700">03</span>
                 <span>{`>> `}Applying fluid-layout patches (layer 7)... DONE</span>
               </div>
               <div className="flex gap-3 text-slate-400">
                 <span className="text-slate-700">04</span>
                 <span>{`>> `}Cleaning up redundant artifacts... [3,402 items removed]</span>
               </div>
               <div className="flex gap-3 text-secondary/80">
                 <span className="text-slate-700">05</span>
                 <span>{`>> `}Awaiting final node verification <span className="animate-pulse">_</span></span>
               </div>
            </div>
          </div>
        </div>

        {/* Social Link Shells */}
        <div className="flex items-center gap-4">
          <a href="#" className="social-links social-btn"><Twitter size={20} /></a>
          <a href="#" className="social-links social-btn"><Linkedin size={20} /></a>
          <a href="#" className="social-links social-btn"><Github size={20} /></a>
          <a href="mailto:contact@steppingstones.cloud" className="social-links social-btn"><MessageSquare size={20} /></a>
        </div>

        <div className="mt-16 flex flex-col items-center gap-6">
          <Link to="/" className="text-slate-500 hover:text-white transition-all text-[10px] font-mono border-b border-white/5 hover:border-primary/40 pb-1 tracking-[0.2em] uppercase">
            Bypass Maintenance (Dev Override)
          </Link>
          
          <div className="flex items-center gap-3">
             <div className="w-8 h-px bg-white/5"></div>
             <span className="text-[10px] font-mono text-slate-700 uppercase tracking-[0.5em]">Auth Sig: 0xDEADBEEF</span>
             <div className="w-8 h-px bg-white/5"></div>
          </div>
        </div>
      </main>

      {/* Edge Details */}
      <div className="hidden lg:block absolute top-12 left-12 font-mono text-[9px] text-white/20 tracking-[0.3em] uppercase vertical-text">
        Lat: 25.7617° N // Lng: 80.1918° W
      </div>
      <div className="hidden lg:block absolute top-12 right-12 font-mono text-[9px] text-white/20 tracking-[0.3em] uppercase">
        Sector: Core_Infrastructure
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-8 left-12 font-mono text-[9px] text-white/10 uppercase tracking-[0.5em]">
        Signal: Locked
      </div>
      <div className="absolute bottom-8 right-12 font-mono text-[9px] text-white/10 uppercase tracking-[0.5em]">
        v2.0.4-STABLE
      </div>
    </div>
  );
};

export default Maintenance;
