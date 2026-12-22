import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Maximize2, 
  Minimize2, 
  ShieldCheck, 
  ArrowUpRight, 
  CheckCircle2, 
  MousePointer2,
  ChevronLeft,
  ChevronRight,
  Play,
  Film,
  Sparkles
} from 'lucide-react';

const CinematicProjectShowcase = ({ project }) => {
  // Collect all media items: Main image, Video demo, and Gallery items
  const mediaItems = useMemo(() => {
    const list = [];

    // 1. Primary Hero / Architecture Screenshot
    if (project?.image) {
      list.push({
        type: 'image',
        url: project.image,
        title: '01. System Architecture',
        shortTitle: 'Architecture'
      });
    }

    // 2. Interactive Video Demonstration (if present on the project)
    if (project?.demoVideo) {
      list.push({
        type: 'video',
        url: project.demoVideo,
        title: '🎬 Video Walkthrough',
        shortTitle: 'Video Demo'
      });
    }

    // 3. Additional Gallery items
    if (Array.isArray(project?.gallery)) {
      project.gallery.forEach((url, i) => {
        const isVideo = url.endsWith('.mp4') || url.includes('/video/upload/');
        if (!list.some(item => item.url === url)) {
          list.push({
            type: isVideo ? 'video' : 'image',
            url: url,
            title: isVideo ? `🎬 Video Demo ${i + 1}` : `0${list.length + 1}. Interface ${i + 1}`,
            shortTitle: isVideo ? `Video ${i + 1}` : `View ${i + 1}`
          });
        }
      });
    }

    return list.length > 0 ? list : [{ type: 'image', url: project?.image, title: '01. Production View', shortTitle: 'View' }];
  }, [project]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const scrollContainerRef = useRef(null);

  // Touch gesture tracking for swipe support
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const activeMedia = mediaItems[currentIndex] || mediaItems[0];

  const goNext = useCallback(() => {
    if (mediaItems.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % mediaItems.length);
    if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
  }, [mediaItems.length]);

  const goPrev = useCallback(() => {
    if (mediaItems.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
  }, [mediaItems.length]);

  // Touch swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const swipeThreshold = 45; // Minimum swipe distance in px
    if (diff > swipeThreshold) {
      goNext();
    } else if (diff < -swipeThreshold) {
      goPrev();
    }
  };

  // Keyboard navigation (Arrow keys + Esc)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, goNext, goPrev]);

  // Clean domain extraction
  const displayDomain = useMemo(() => {
    if (!project?.liveUrl) return 'steppingstones.cloud/production';
    try {
      const url = new URL(project.liveUrl);
      return url.hostname.replace(/^www\./, '');
    } catch {
      return 'steppingstones.cloud/production';
    }
  }, [project?.liveUrl]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const displayTags = useMemo(() => {
    if (Array.isArray(project?.techStack)) return project.techStack.slice(0, 4);
    if (typeof project?.techStack === 'string') {
      return project.techStack.split(/[,\s]+/).filter(Boolean).slice(0, 4);
    }
    return ['Next.js', 'React', 'Node.js', 'MongoDB'];
  }, [project?.techStack]);

  return (
    <>
      <div className="w-full relative my-8 sm:my-14">
        {/* Dynamic Atmospheric Backlight Glow (Ambilight) */}
        <div 
          className="absolute -inset-2 sm:-inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-blue-600/10 to-emerald-500/20 blur-2xl opacity-60 pointer-events-none transition-all duration-700" 
        />

        {/* ── CINEMATIC THEATER FRAME ────────────────────────────── */}
        <div 
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative rounded-2xl sm:rounded-3xl border border-white/15 bg-[#07080e]/95 backdrop-blur-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(0,212,255,0.12)] transition-all duration-500"
        >
          {/* Top Luminous Neon Blade Rim */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-30" />

          {/* Mouse Specular Light Glint */}
          {isHovered && (
            <div 
              className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 350px at ${mousePos.x}% ${mousePos.y}%, rgba(0, 212, 255, 0.08), transparent 70%)`
              }}
            />
          )}

          {/* ── TOP OPERATING SYSTEM / BROWSER HUD HEADER ─────────── */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex items-center justify-between gap-4 bg-black/70 backdrop-blur-md relative z-20">
            
            {/* Window Controls & Latency Indicator */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/50 shadow-[0_0_8px_rgba(255,95,86,0.4)]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/50 shadow-[0_0_8px_rgba(255,189,46,0.3)]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/50 shadow-[0_0_8px_rgba(39,201,63,0.4)]" />
              </div>

              <div className="hidden sm:flex items-center gap-2 font-mono text-[0.65rem] text-slate-400 pl-3 border-l border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-bold uppercase tracking-wider">
                  {activeMedia?.type === 'video' ? 'VIDEO STREAM' : 'LIVE NODE'}
                </span>
                <span className="text-slate-600">//</span>
                <span>60 FPS</span>
              </div>
            </div>

            {/* Centered Secure URL Bar */}
            <div className="flex-1 max-w-md mx-auto hidden md:flex items-center justify-center">
              <div className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 shadow-inner">
                <div className="flex items-center gap-2 truncate">
                  <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
                  <span className="text-slate-500">https://</span>
                  <span className="text-cyan-300 font-medium truncate">{displayDomain}</span>
                </div>
                <span className="text-[0.6rem] text-slate-500 shrink-0 uppercase tracking-widest pl-2">SSL-256</span>
              </div>
            </div>

            {/* Right Action Tools */}
            <div className="flex items-center gap-2.5">
              {mediaItems.length > 1 && (
                <span className="font-mono text-xs text-cyan-400/90 hidden xs:inline">
                  {currentIndex + 1} / {mediaItems.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                title="Expand Fullscreen Inspection"
                className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Maximize2 size={13} className="text-cyan-400" />
                <span className="hidden sm:inline">1:1 Inspect</span>
              </button>
            </div>
          </div>

          {/* ── AUTO-FIT RESPONSIVE VIEWPORT (ZERO DEAD BLACK VOID) ── */}
          <div 
            ref={scrollContainerRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-h-[70vh] sm:max-h-[620px] lg:max-h-[700px] overflow-y-auto overflow-x-hidden scroll-smooth bg-[#06070c] group/viewport flex flex-col justify-start"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(0, 212, 255, 0.3) transparent'
            }}
          >
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_60%)] pointer-events-none" />

            {/* Left / Right Chevron Buttons */}
            {mediaItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-cyan-500/20 border border-white/15 hover:border-cyan-400/60 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover/viewport:opacity-100 transition-all cursor-pointer shadow-xl"
                  aria-label="Previous Media"
                >
                  <ChevronLeft size={20} className="text-cyan-300" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-cyan-500/20 border border-white/15 hover:border-cyan-400/60 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover/viewport:opacity-100 transition-all cursor-pointer shadow-xl"
                  aria-label="Next Media"
                >
                  <ChevronRight size={20} className="text-cyan-300" />
                </button>
              </>
            )}

            {/* Active Media: Image or Video Demo */}
            <AnimatePresence mode="wait">
              {activeMedia?.type === 'video' ? (
                <motion.div
                  key={activeMedia.url}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-video bg-black flex items-center justify-center"
                >
                  <video
                    src={activeMedia.url}
                    controls
                    playsInline
                    autoPlay
                    muted
                    preload="metadata"
                    className="w-full h-full object-contain select-none"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={activeMedia?.url}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative w-full"
                >
                  <img
                    src={activeMedia?.url}
                    alt={project?.title || 'System Interface'}
                    className="w-full h-auto block select-none pointer-events-auto"
                    loading="eager"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Navigation Dots */}
            {mediaItems.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                {mediaItems.map((item, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setCurrentIndex(dotIdx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === dotIdx
                        ? 'w-6 bg-cyan-400 shadow-[0_0_8px_rgba(0,212,255,0.8)]'
                        : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── DOCKED STICKY CYBER HUD ───────────────────────────── */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-black/85 backdrop-blur-xl relative z-20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Left: Deployment Specs & Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                <CheckCircle2 size={13} />
                <span>Production Architecture</span>
              </div>

              <div className="flex items-center gap-1.5">
                {displayTags.map((tag) => (
                  <span 
                    key={tag}
                    className="font-mono text-[0.65rem] text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Center: Multi-Media Switcher (Images + Video Demo) */}
            {mediaItems.length > 1 && (
              <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-xl border border-white/10 overflow-x-auto no-scrollbar">
                {mediaItems.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      currentIndex === idx
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,212,255,0.25)]'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.type === 'video' ? <Film size={12} className="text-cyan-400" /> : null}
                    <span>{item.shortTitle}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Right: Direct Launch CTA */}
            <div className="flex items-center gap-3">
              {project?.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Launch Live System</span>
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ) : (
                <div className="font-mono text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Sovereign Client System</span>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* ── FULLSCREEN 1:1 INSPECTION PORTAL MODAL ────────────────── */}
      {isFullscreen && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-2xl flex flex-col"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Modal Top Bar */}
            <div className="px-4 sm:px-6 pt-14 pb-3.5 sm:py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-black/90 backdrop-blur-xl relative z-20 shrink-0">
              
              {/* Title & Counter */}
              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                <div className="min-w-0">
                  <h4 className="text-white font-mono text-xs sm:text-sm font-bold tracking-tight truncate max-w-[200px] xs:max-w-[280px] sm:max-w-md">
                    {project?.title}
                  </h4>
                  <p className="hidden sm:block font-mono text-[0.65rem] text-slate-400 uppercase tracking-wider">
                    {activeMedia?.type === 'video' ? 'Interactive Video Demo' : `Media ${currentIndex + 1} of ${mediaItems.length} // Swipe ◄ ► to navigate`}
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="px-3.5 py-2 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 active:scale-95 text-white font-mono text-xs flex items-center gap-1.5 transition-all shrink-0 shadow-lg cursor-pointer"
                aria-label="Close Fullscreen"
              >
                <Minimize2 size={14} className="text-cyan-400" />
                <span>Close (Esc)</span>
              </button>
            </div>

            {/* Scrollable & Swipeable Lightbox Container */}
            <div 
              onClick={(e) => {
                if (e.target === e.currentTarget) setIsFullscreen(false);
              }}
              className="flex-1 overflow-y-auto p-3 sm:p-8 flex justify-center items-center cursor-zoom-out relative"
            >
              {/* Left / Right Nav Arrows inside Fullscreen Modal */}
              {mediaItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); goPrev(); }}
                    className="fixed left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/75 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-400 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-2xl"
                    aria-label="Previous Media"
                  >
                    <ChevronLeft size={24} className="text-cyan-300" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); goNext(); }}
                    className="fixed right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/75 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-400 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-2xl"
                    aria-label="Next Media"
                  >
                    <ChevronRight size={24} className="text-cyan-300" />
                  </button>
                </>
              )}

              <div 
                onClick={(e) => e.stopPropagation()}
                className="max-w-6xl w-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-black my-auto cursor-default"
              >
                <AnimatePresence mode="wait">
                  {activeMedia?.type === 'video' ? (
                    <motion.div
                      key={activeMedia.url}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full aspect-video bg-black flex items-center justify-center"
                    >
                      <video
                        src={activeMedia.url}
                        controls
                        playsInline
                        autoPlay
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  ) : (
                    <motion.img
                      key={activeMedia?.url}
                      src={activeMedia?.url}
                      alt={project?.title}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="w-full h-auto block select-none"
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Bottom Thumb-Friendly Close Bar with Swipe Notice */}
            <div className="sm:hidden p-3 border-t border-white/10 bg-black/90 backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
              <span className="font-mono text-[0.65rem] text-slate-400">
                ◄ Swipe to change ({currentIndex + 1}/{mediaItems.length}) ►
              </span>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-white font-mono text-xs font-bold active:bg-white/20 transition-all"
              >
                ✕ Close
              </button>
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default CinematicProjectShowcase;
