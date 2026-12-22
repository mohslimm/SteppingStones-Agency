import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const PARALLAX_TOP = [
  { id: 1, src: '/parallax-1.jpg', alt: 'Agency Work' },
  { id: 2, src: '/parallax-2.jpg', alt: 'Tech Build' },
  { id: 3, src: '/parallax-3.jpg', alt: 'Digital Product' },
  { id: 4, src: '/parallax-1.jpg', alt: 'Agency Work' },
  { id: 5, src: '/parallax-2.jpg', alt: 'Tech Build' },
  { id: 6, src: '/parallax-3.jpg', alt: 'Digital Product' },
];

const PARALLAX_BOTTOM = [
  { id: 1, src: '/parallax-4.jpg', alt: 'Automation' },
  { id: 2, src: '/parallax-5.jpg', alt: 'Mobile App' },
  { id: 3, src: '/parallax-6.jpg', alt: 'Backend' },
  { id: 4, src: '/parallax-4.jpg', alt: 'Automation' },
  { id: 5, src: '/parallax-5.jpg', alt: 'Mobile App' },
  { id: 6, src: '/parallax-6.jpg', alt: 'Backend' },
];

const GALLERY_IMAGES = [
  { id: 1, src: '/gallery-1.jpg', title: 'E-Commerce Platform',  date: 'React + Node.js' },
  { id: 2, src: '/gallery-2.jpg', title: 'Mobile Banking App',   date: 'React Native' },
  { id: 3, src: '/gallery-3.jpg', title: 'SaaS Analytics',       date: 'Full-Stack' },
  { id: 4, src: '/gallery-4.jpg', title: 'AI Chatbot System',    date: 'OpenAI + MERN' },
  { id: 5, src: '/gallery-5.jpg', title: 'Startup Landing Page', date: 'React + Vite' },
  { id: 6, src: '/gallery-6.jpg', title: 'DevOps Automation',    date: 'CI/CD Pipeline' },
];

const MARQUEE_TEXTS = [
  'REACT', 'NODE.JS', 'REACT NATIVE', 'MONGODB', 'EXPRESS',
  'AI INTEGRATION', 'WEB DESIGN', 'AUTOMATION', 'API DEV',
];

const ParallaxGallery = () => {
  const sectionRef = useRef(null);
  const parallaxContainerRef = useRef(null);
  const topRowRef = useRef(null);
  const bottomRowRef = useRef(null);
  const galleryRef = useRef(null);
  const galleryTrackRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    let stInstances = [];

    if (topRowRef.current && bottomRowRef.current) {
      stInstances.push(ScrollTrigger.create({
        trigger: parallaxContainerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.3,
        onUpdate: (self) => {
          const progress = self.progress;
          if (topRowRef.current) gsap.set(topRowRef.current, { x: -progress * 300 });
          if (bottomRowRef.current) gsap.set(bottomRowRef.current, { x: progress * 300 - 150 });
        },
      }));
    }

    if (galleryRef.current && galleryTrackRef.current) {
      const trackWidth = galleryTrackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      stInstances.push(ScrollTrigger.create({
        trigger: galleryRef.current,
        start: 'top top',
        end: () => `+=${trackWidth - viewportWidth}`,
        pin: true,
        scrub: 0.3,
        onUpdate: (self) => {
          if (galleryTrackRef.current) {
            gsap.set(galleryTrackRef.current, { x: -self.progress * (trackWidth - viewportWidth) });
          }
        },
      }));
    }

    return () => stInstances.forEach(st => st.kill());
  }, []);


  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative w-full bg-void-black"
      style={{ backgroundColor: 'var(--void-black)' }}
    >
      {/* Parallax Strips */}
      <div ref={parallaxContainerRef} className="relative py-12 md:py-20 overflow-hidden">
        {/* Header */}
        <div style={{ padding: '0 clamp(1.5rem, 5vw, 3rem)', marginBottom: 'clamp(2rem, 6vw, 3.5rem)' }}>
          <p className="font-mono-custom uppercase tracking-wider" style={{ fontSize: '0.7rem', color: 'rgba(157,196,255,0.6)', marginBottom: '0.5rem' }}>
            OUR WORK
          </p>
          <h2 className="font-display text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            BUILT FOR IMPACT
          </h2>
        </div>

        {/* Top row — moves left */}
        <div ref={topRowRef} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', willChange: 'transform' }}>
          {PARALLAX_TOP.map((img) => (
            <div
              key={img.id}
              className="image-hover-scale"
              style={{ position: 'relative', flexShrink: 0, width: 'clamp(280px, 60vw, 400px)', height: 'clamp(180px, 40vw, 250px)', overflow: 'hidden', borderRadius: '0.75rem' }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,8,0.5), transparent)' }} />
            </div>
          ))}
        </div>

        {/* Bottom row — moves right */}
        <div
          ref={bottomRowRef}
          style={{ display: 'flex', gap: '1rem', willChange: 'transform', transform: 'translateX(-150px)' }}
        >
          {PARALLAX_BOTTOM.map((img) => (
            <div
              key={img.id}
              className="image-hover-scale"
              style={{ position: 'relative', flexShrink: 0, width: 'clamp(280px, 60vw, 400px)', height: 'clamp(180px, 40vw, 250px)', overflow: 'hidden', borderRadius: '0.75rem' }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,8,0.5), transparent)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div
        className="relative overflow-hidden"
        style={{ padding: '2rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#080810' }}
      >
        <div className="animate-marquee" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '2rem', margin: '0 2rem' }}>
              {MARQUEE_TEXTS.map((text, j) => (
                <span key={j} className="font-display" style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.2)' }}>
                  {text}
                </span>
              ))}
              <ExternalLink style={{ width: '1.5rem', height: '1.5rem', color: 'rgba(255,255,255,0.15)' }} />
              <ArrowRight style={{ width: '1.5rem', height: '1.5rem', color: 'rgba(255,255,255,0.15)' }} />
            </span>
          ))}
        </div>
      </div>

      {/* Pinned horizontal gallery */}
      <div
        ref={galleryRef}
        style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden' }}
      >
        {/* Header */}
        <div style={{ position: 'absolute', top: '3rem', left: '3rem', zIndex: 20 }}>
          <p className="font-mono-custom uppercase tracking-wider" style={{ fontSize: '0.7rem', color: 'rgba(157,196,255,0.6)', marginBottom: '0.5rem' }}>
            CASE STUDIES
          </p>
          <h2 className="font-display text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            FEATURED PROJECTS
          </h2>
        </div>

        {/* Scrolling track */}
        <div
          ref={galleryTrackRef}
          style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1rem, 4vw, 2.5rem)', height: '100%', paddingLeft: 'clamp(1rem, 5vw, 3rem)', paddingTop: '6rem', willChange: 'transform', width: 'fit-content' }}
        >
          {GALLERY_IMAGES.map((img, index) => (
            <div
              key={img.id}
              style={{ position: 'relative', flexShrink: 0, marginTop: index % 2 === 0 ? '0' : '60px', cursor: 'pointer' }}
              className="group"
            >
              <div style={{ position: 'relative', width: 'clamp(280px, 80vw, 450px)', height: 'clamp(200px, 50vh, 300px)', overflow: 'hidden', borderRadius: '1rem' }}>
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,8,0.8), transparent, transparent)', pointerEvents: 'none' }} />
                {/* Info */}
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', pointerEvents: 'none' }}>
                  <p className="font-mono-custom" style={{ fontSize: '0.7rem', color: 'rgba(157,196,255,0.8)', marginBottom: '0.25rem' }}>{img.date}</p>
                  <h3 className="font-display text-white" style={{ fontSize: '1.5rem' }}>{img.title}</h3>
                </div>
              </div>
              {/* Index number */}
              <div
                className="font-mono-custom font-bold"
                style={{ position: 'absolute', top: '-2rem', left: '-1rem', fontSize: '4.5rem', color: 'rgba(255,255,255,0.05)' }}
              >
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}

          {/* End CTA */}
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '300px', height: '300px' }}>
            <Link
              to="/projects"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: '#ffffff', textDecoration: 'none', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--neon-cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = '#ffffff')}
            >
              <div
                style={{ width: '5rem', height: '5rem', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.3s' }}
              >
                <ArrowRight style={{ width: '2rem', height: '2rem' }} />
              </div>
              <span className="font-display uppercase tracking-wider" style={{ fontSize: '1rem', textAlign: 'center' }}>
                View All Projects
              </span>
            </Link>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div
          style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem', height: '1px', background: 'rgba(255,255,255,0.1)' }}
        />
      </div>
    </section>
  );
};

export default ParallaxGallery;
