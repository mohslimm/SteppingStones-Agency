import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useMarket } from '../../utils/marketPricing';

const getFaqs = (isDZD) => {
  return [
    {
      q: 'What industries do you primarily serve?',
      a: 'We specialise in high-stakes verticals: FinTech, Real Estate, Healthcare, SaaS, and E-Commerce. These sectors demand the level of performance, security, and scalability we architect by default.',
    },
    {
      q: 'How long does a typical project take?',
      a: 'Most web systems are delivered in 4–8 weeks. Mobile apps and complex multi-platform ecosystems typically run 8–16 weeks. Every engagement starts with a deep audit phase so timelines are set with precision, not guesswork.',
    },
    {
      q: 'What is included in a "Stepping Stone Audit"?',
      a: 'Our audit covers performance bottlenecks (Core Web Vitals, TTFB, caching), security vulnerabilities, UX friction points, and infrastructure scalability. You receive a prioritised technical roadmap on completion.',
    },
    {
      q: 'Do you provide ongoing support after launch?',
      a: 'Yes. We offer tiered retainer packages covering monitoring, incremental feature development, and emergency incident response. You can expect continued direct access to the engineers who built your system.',
    },
    {
      q: 'What is your minimum project budget?',
      a: isDZD 
        ? 'Notre offre Seed démarre à 200 000 DZD pour des livrables ciblés. Les systèmes d\'entreprise avec automatisation complète et déploiement multi-plateforme débutent généralement à 1.2M DZD. Tous nos tarifs sont transparents et sans frais cachés.'
        : 'Our Seed tier starts at $2,000 for scoped deliverables. Enterprise builds with full automation and multi-platform delivery typically begin at $15,000. All scopes are quoted transparently with no hidden fees.',
    },
    {
      q: 'Can you integrate AI or automation into our existing stack?',
      a: 'Absolutely. Bot-logic integration and intelligent automation are core competencies. We have implemented everything from custom NLP pipelines to scheduled scraping engines and real-time event-driven workflows.',
    },
  ];
};

const FAQItem = ({ faq, index, isOpen, onToggle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.06 }}
    className="border border-white/10 rounded-xl overflow-hidden bg-slate-900/50 hover:border-primary/30 transition-colors duration-300"
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
    >
      <span className={`font-semibold text-base transition-colors ${isOpen ? 'text-white' : 'text-slate-300'}`}>
        {faq.q}
      </span>
      <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300 ${
        isOpen ? 'border-primary bg-primary/20 text-primary' : 'border-white/20 text-slate-400'
      }`}>
        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
      </span>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="px-6 pb-6 text-slate-400 leading-relaxed text-sm">
            {faq.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const { market } = useMarket();
  const isDZD = market === 'DZD';
  const faqs = useMemo(() => getFaqs(isDZD), [isDZD]);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-24 relative max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-secondary font-bold tracking-widest text-sm uppercase"
        >
          FAQ
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-white tracking-tight mt-3"
        >
          Questions Engineers Actually Ask
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-slate-400 mt-4 text-lg"
        >
          Everything you need to know before we start architecting.
        </motion.p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <FAQItem
            key={i}
            faq={faq}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
