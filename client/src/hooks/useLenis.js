import { useEffect } from 'react';

/**
 * Smooth-scroll hook.
 * Uses Lenis if available (installed), falls back to native CSS smooth-scroll.
 */
const useLenis = () => {
  useEffect(() => {
    let lenisInstance = null;
    let rafId = null;

    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smooth: true,
          mouseMultiplier: 1,
          smoothTouch: false,
          touchMultiplier: 2,
        });

        const raf = (time) => {
          lenisInstance.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      } catch {
        // Lenis not installed — use CSS native smooth scroll as fallback
        document.documentElement.style.scrollBehavior = 'smooth';
      }
    };

    initLenis();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
};

export default useLenis;
