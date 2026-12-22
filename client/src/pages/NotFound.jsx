import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const NotFound = () => {
  useEffect(() => {
    // GSAP Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.error-code', {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'elastic.out(1, 0.5)',
      delay: 0.2
    })
    .to('.error-message', {
      opacity: 1,
      y: 0,
      duration: 0.6
    }, '-=0.5')
    .to('.description', {
      opacity: 1,
      y: 0,
      duration: 0.6
    }, '-=0.3')
    .to('.cta-container', {
      opacity: 1,
      y: 0,
      duration: 0.6
    }, '-=0.3');

    // Create Floating Particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
        particlesContainer.appendChild(particle);

        // Animate each particle
        gsap.to(particle, {
            y: -100 - Math.random() * 200,
            x: (Math.random() - 0.5) * 100,
            opacity: 0,
            duration: 5 + Math.random() * 5,
            repeat: -1,
            delay: Math.random() * 5,
            ease: 'none'
        });
        }
    }

    // Create Circuit Lines
    const circuitsContainer = document.getElementById('circuits');
    if (circuitsContainer) {
        const circuitCount = 8;
        for (let i = 0; i < circuitCount; i++) {
        const line = document.createElement('div');
        line.className = 'circuit-line horizontal';
        line.style.top = (Math.random() * 100) + '%';
        line.style.width = (100 + Math.random() * 200) + 'px';
        line.style.animationDelay = (Math.random() * 4) + 's';
        line.style.animationDuration = (3 + Math.random() * 2) + 's';
        circuitsContainer.appendChild(line);
        }

        for (let i = 0; i < circuitCount; i++) {
        const line = document.createElement('div');
        line.className = 'circuit-line vertical';
        line.style.left = (Math.random() * 100) + '%';
        line.style.height = (100 + Math.random() * 200) + 'px';
        line.style.animationDelay = (Math.random() * 4) + 's';
        line.style.animationDuration = (3 + Math.random() * 2) + 's';
        circuitsContainer.appendChild(line);
        }
    }

    // Create Binary Rain
    const binaryRainContainer = document.getElementById('binaryRain');
    if (binaryRainContainer) {
        const columnCount = 20;
        for (let i = 0; i < columnCount; i++) {
        const column = document.createElement('div');
        column.className = 'binary-column';
        column.style.left = (i * 5 + Math.random() * 3) + '%';
        column.style.animationDuration = (10 + Math.random() * 10) + 's';
        column.style.animationDelay = (Math.random() * 10) + 's';
        
        let binary = '';
        for (let j = 0; j < 50; j++) {
            binary += Math.random() > 0.5 ? '1' : '0';
        }
        column.textContent = binary;
        binaryRainContainer.appendChild(column);
        }
    }

    // Mouse Parallax Effect
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.error-code', {
        x: x,
        y: y,
        duration: 0.5,
        ease: 'power2.out'
      });

      gsap.to('.bg-grid', {
        x: x * 0.5,
        y: y * 0.5,
        duration: 0.5,
        ease: 'power2.out'
      });
    };
    document.addEventListener('mousemove', handleMouseMove);

    // Random glitch effect on 404
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        gsap.to('.error-code', {
          skewX: (Math.random() - 0.5) * 10,
          duration: 0.1,
          yoyo: true,
          repeat: 1
        });
      }
    }, 2000);

    // Button hover effects
    const btns = document.querySelectorAll('.btn-notfound');
    const handleMouseEnter = (e) => { gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 }); };
    const handleMouseLeave = (e) => { gsap.to(e.currentTarget, { scale: 1, duration: 0.2 }); };
    
    btns.forEach(btn => {
      btn.addEventListener('mouseenter', handleMouseEnter);
      btn.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        clearInterval(glitchInterval);
        btns.forEach(btn => {
            btn.removeEventListener('mouseenter', handleMouseEnter);
            btn.removeEventListener('mouseleave', handleMouseLeave);
        });
        if (particlesContainer) particlesContainer.innerHTML = '';
        if (circuitsContainer) circuitsContainer.innerHTML = '';
        if (binaryRainContainer) binaryRainContainer.innerHTML = '';
    };
  }, []);

  return (
    <div className="bg-[#050508] min-h-screen flex flex-col font-sans text-white overflow-hidden relative">

      <style>{`
        /* Animated Background Grid */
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
    
        /* Floating Particles */
        .particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
        }
    
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--neon-cyan);
          border-radius: 50%;
          opacity: 0.6;
          box-shadow: 0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan);
        }
    
        /* Main Container */
        .container-notfound {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          position: relative;
          z-index: 10;
          padding: 2rem;
          margin-top: 4rem;
        }
    
        /* 404 Number */
        .error-code {
          position: relative;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(4.5rem, 18vw, 16rem);
          font-weight: 800;
          line-height: 1;
          color: #FFFFFF;
          text-shadow: 
            0 0 20px var(--neon-cyan),
            0 0 40px var(--neon-cyan),
            0 0 80px var(--neon-blue);
          opacity: 0;
          transform: scale(0.8);
        }
    
        .error-code::before,
        .error-code::after {
          content: '404';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }
    
        .error-code::before {
          color: var(--neon-cyan);
          animation: glitch1 2s infinite linear alternate-reverse;
          clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
        }
    
        .error-code::after {
          color: var(--neon-blue);
          animation: glitch2 3s infinite linear alternate-reverse;
          clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
        }
    
        @keyframes glitch1 {
          0%, 90%, 100% { transform: translate(0); }
          92% { transform: translate(-5px, 2px); }
          94% { transform: translate(5px, -2px); }
          96% { transform: translate(-3px, 0); }
        }
    
        @keyframes glitch2 {
          0%, 85%, 100% { transform: translate(0); }
          87% { transform: translate(5px, -2px); }
          89% { transform: translate(-5px, 2px); }
          91% { transform: translate(3px, 0); }
        }
    
        /* Error Message */
        .error-message {
          margin-top: 2rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(1rem, 2.5vw, 1.5rem);
          color: #8A8A9A;
          text-align: center;
          opacity: 0;
          letter-spacing: 0.2em;
        }
    
        .error-message .highlight {
          color: var(--neon-cyan);
          text-shadow: 0 0 10px var(--neon-cyan);
        }
    
        /* Description */
        .description-text {
          margin-top: 1.5rem;
          max-width: 500px;
          text-align: center;
          color: #8A8A9A;
          font-size: 1rem;
          line-height: 1.6;
          opacity: 0;
        }
    
        /* CTA Button */
        .cta-container {
          margin-top: 3rem;
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          opacity: 0;
          z-index: 20;
        }
    
        .btn-notfound {
          padding: 1rem 2.5rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.875rem;
          font-weight: 600;
          text-decoration: none;
          border-radius: 50px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          border: none;
        }
    
        .btn-primary {
          background: #FFFFFF;
          color: #050508;
        }
    
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.3);
        }
    
        .btn-secondary {
          background: transparent;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
    
        .btn-secondary:hover {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
          transform: translateY(-3px);
        }
    
        /* Animated Circuit Lines */
        .circuits {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
    
        .circuit-line {
          position: absolute;
          background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
          opacity: 0.3;
        }
    
        .circuit-line.horizontal {
          height: 1px;
          animation: circuitMoveH 4s linear infinite;
        }
    
        .circuit-line.vertical {
          width: 1px;
          animation: circuitMoveV 4s linear infinite;
        }
    
        @keyframes circuitMoveH {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(100vw); opacity: 0; }
        }
    
        @keyframes circuitMoveV {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
    
        /* Binary Rain Effect */
        .binary-rain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
    
        .binary-column {
          position: absolute;
          top: -100%;
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          color: var(--neon-cyan);
          opacity: 0.15;
          line-height: 1.5;
          writing-mode: vertical-rl;
          text-orientation: upright;
          animation: binaryFall linear infinite;
        }
    
        @keyframes binaryFall {
          0% { transform: translateY(0); }
          100% { transform: translateY(200vh); }
        }
    
        /* Scanline Effect */
        .scanlines {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.1),
            rgba(0, 0, 0, 0.1) 1px,
            transparent 1px,
            transparent 2px
          );
          pointer-events: none;
          z-index: 100;
          opacity: 0.3;
        }
    
        @media (max-width: 768px) {
          .cta-container {
            flex-direction: column;
            width: 100%;
            max-width: 300px;
          }
          .btn-notfound {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
      
      <div className="bg-grid"></div>
      <div className="particles" id="particles"></div>
      <div className="circuits" id="circuits"></div>
      <div className="binary-rain" id="binaryRain"></div>
      <div className="scanlines"></div>

      <div className="container-notfound relative w-full flex-col">
        <div className="error-code">404</div>
        <div className="error-message">
          <span className="highlight">ERROR:</span> PAGE NOT FOUND
        </div>
        <p className="description-text description">
          The page you're looking for seems to have drifted into the void. 
          It might have been moved, deleted, or never existed in this dimension.
        </p>
        <div className="cta-container">
          <Link to="/" className="btn-notfound btn-primary">← Back to Home</Link>
          <a href="mailto:support@steppingstones.cloud" className="btn-notfound btn-secondary">Contact Support</a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
