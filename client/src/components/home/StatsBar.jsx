import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 24, suffix: '+', label: 'Projects Shipped' },
  { value: 8,  suffix: '+', label: 'Industries Served' },
  { value: 100, suffix: '%', label: 'On-Time Delivery' },
  { value: 99,  suffix: '+', label: 'Lighthouse Score' },
];

const CountUp = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
};

const StatsBar = () => {
  return (
    <section className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 mt-8 mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-slate-900/80 backdrop-blur-xl px-4 sm:px-6 py-6 sm:py-8 flex flex-col items-center text-center group hover:bg-slate-800/80 transition-colors duration-300"
          >
            <span className="text-4xl font-black bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary mb-2 leading-none">
              <CountUp target={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-slate-400 text-sm font-medium tracking-wide">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default StatsBar;
