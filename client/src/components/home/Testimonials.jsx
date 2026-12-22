import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Holt',
    role: 'CEO, NexaFintech',
    niche: 'FinTech SaaS',
    quote:
      'Stepping Stone didn\'t just build our platform — they stress-tested every layer. The result: zero downtime on launch day and a 60% reduction in API latency. Engineering excellence, not buzzwords.',
    stars: 5,
    initials: 'MH',
    color: 'from-violet-500 to-purple-700',
  },
  {
    name: 'Layla Osei',
    role: 'Head of Product, UrbanNest',
    niche: 'Real Estate',
    quote:
      'Our legacy property portal was a nightmare. Within 8 weeks, Stepping Stone had rebuilt the entire ecosystem on MERN with a React Native app. Conversions doubled within the first month.',
    stars: 5,
    initials: 'LO',
    color: 'from-cyan-500 to-blue-700',
  },
  {
    name: 'Tariq Amin',
    role: 'Founder, MeddocAI',
    niche: 'HealthTech',
    quote:
      'Security and HIPAA compliance were non-negotiable. The team architected a bulletproof data layer and delivered a mobile app our doctors actually enjoy using. Rare talent.',
    stars: 5,
    initials: 'TA',
    color: 'from-emerald-500 to-teal-700',
  },
  {
    name: 'Sofia Reyes',
    role: 'VP Engineering, CartDrop',
    niche: 'E-Commerce',
    quote:
      'We needed an automation backend that could handle 50K+ daily orders without flinching. Stepping Stone built the bot logic and monitoring suite in 3 weeks. Flawless.',
    stars: 5,
    initials: 'SR',
    color: 'from-rose-500 to-pink-700',
  },
];

const StarRating = ({ count }) => (
  <div className="flex gap-1 mb-4">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
    ))}
  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir) => {
    setDirection(dir);
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[active];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60, transition: { duration: 0.3 } }),
  };

  return (
    <section className="py-24 relative max-w-5xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-secondary font-bold tracking-widest text-sm uppercase"
        >
          Client Outcomes
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-white tracking-tight mt-3"
        >
          Trusted By Engineers &amp; Founders
        </motion.h2>
      </div>

      {/* Card */}
      <div className="relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={active}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="glass-card bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            {/* Decorative gradient blob */}
            <div className={`absolute -top-12 -right-12 w-48 h-48 rounded-full bg-linear-to-br ${current.color} opacity-10 blur-2xl pointer-events-none`} />

            {/* Quote Icon */}
            <Quote size={40} className="text-primary/20 mb-4 md:mb-6" />

            <StarRating count={current.stars} />

            <p className="text-lg md:text-2xl text-slate-200 leading-relaxed font-light mb-8 md:mb-10 italic">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full bg-linear-to-br ${current.color} flex items-center justify-center text-white font-black text-sm shadow-lg`}>
                {current.initials}
              </div>
              <div>
                <p className="text-white font-bold">{current.name}</p>
                <p className="text-slate-400 text-sm">{current.role}</p>
              </div>
              <span className="ml-auto px-3 py-1 rounded-full text-xs font-mono border border-white/10 text-slate-400 bg-white/5">
                {current.niche}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-8 justify-center">
          <button
            onClick={() => go(-1)}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-all"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > active ? 1 : -1); setActive(i); }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-linear-to-r from-primary to-secondary' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
