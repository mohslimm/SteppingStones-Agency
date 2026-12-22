import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const rafId = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) return;

      rafId.current = requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

        setVisible(scrollTop > 280);

        if (scrollHeight > 0) {
          const progress = Math.min(Math.max(scrollTop / scrollHeight, 0), 1);
          setScrollProgress(progress);
        }

        rafId.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // SVG circular progress parameters
  const size = 52;
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;
  const percentage = Math.round(scrollProgress * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="scroll-top-container"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex items-center gap-2.5"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Floating Monospace Telemetry Tooltip on Hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/90 border border-cyan-400/40 font-mono text-[0.65rem] text-cyan-300 shadow-[0_0_15px_rgba(0,212,255,0.2)] backdrop-blur-md pointer-events-none select-none"
              >
                <span className="text-slate-500 uppercase tracking-widest">ELEVATE</span>
                <span className="text-cyan-400 font-bold">{percentage}%</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Circular Meter & Action Button */}
          <motion.button
            type="button"
            onClick={scrollUp}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Scroll to top of page"
            className="relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#07080e]/90 backdrop-blur-xl border border-white/15 hover:border-cyan-400 text-white flex items-center justify-center shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_20px_rgba(0,212,255,0.2)] transition-all cursor-pointer group"
          >
            {/* SVG Radial Meter */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox={`0 0 ${size} ${size}`}
            >
              {/* Background Track */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth={strokeWidth}
              />
              {/* Active Glowing Progress Ring */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#00d4ff"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-[stroke-dashoffset] duration-150 ease-out drop-shadow-[0_0_6px_rgba(0,212,255,0.8)]"
              />
            </svg>

            {/* Inner Arrow with Hover Animation */}
            <div className="relative z-10 flex flex-col items-center justify-center text-slate-300 group-hover:text-cyan-300 transition-colors">
              <ArrowUp 
                size={17} 
                className="group-hover:-translate-y-0.5 transition-transform duration-200 stroke-[2.4]" 
              />
            </div>

            {/* Subtle Center Aura */}
            <div className="absolute inset-2 rounded-full bg-cyan-500/5 group-hover:bg-cyan-500/15 transition-colors pointer-events-none" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
