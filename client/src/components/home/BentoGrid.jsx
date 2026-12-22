import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, Shield, Smartphone, Server, Database, Code2 } from 'lucide-react';

const BentoGrid = () => {
 const containerVariants = {
 hidden: { opacity: 0 },
 visible: {
 opacity: 1,
 transition: {
 staggerChildren: 0.1,
 },
 },
 };

 const itemVariants = {
 hidden: { y: 20, opacity: 0 },
 visible: {
 y: 0,
 opacity: 1,
 transition: { type: 'spring', stiffness: 100 },
 },
 };

 return (
 <section id="services" className="py-24 relative overflow-hidden bg-slate-900/50">
 <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
 
 <div className="text-center mb-16">
 <motion.h2 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-100px" }}
 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
 >
 Architecting The Digital Layer
 </motion.h2>
 <motion.p 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-100px" }}
 transition={{ delay: 0.1 }}
 className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg"
 >
 High-end engineering standards applied to modern web and mobile applications.
 </motion.p>
 </div>

 <motion.div
 variants={containerVariants}
 initial="hidden"
 whileInView="visible"
 viewport={{ once: true, margin: "-100px" }}
 className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-3 gap-6 auto-rows-auto md:auto-rows-[220px]"
 >
 
 {/* Main Card Span 2x2 */}
 <motion.div 
 variants={itemVariants} 
 whileHover={{ y: -10 }}
 className="md:col-span-2 md:row-span-2 glass-glow p-8 flex flex-col relative group border border-white/5 bg-slate-800/40 shadow-xl "
 >
 <div className="absolute top-0 right-0 p-6 flex gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
 <Server className="text-primary w-6 h-6" />
 <Database className="text-secondary w-6 h-6" />
 </div>
 <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 text-primary shadow-lg shadow-primary/20 shrink-0">
 <Layers size={28} />
 </div>
 <h3 className="text-3xl font-extrabold text-white mb-4">Enterprise Architecture</h3>
 <p className="text-slate-400 leading-relaxed text-lg flex-1">
 Scalable, secure, and performant systems designed to handle complex requirements and grow seamlessly. We build infrastructure that doesn't break under pressure.
 </p>
 </motion.div>

 {/* Span 2 Cols */}
 <motion.div 
 variants={itemVariants} 
 whileHover={{ y: -10 }}
 className="md:col-span-2 glass-glow p-8 flex items-center justify-between group overflow-hidden border border-white/5 bg-slate-800/40 shadow-xl "
 >
 <div className="max-w-md z-10">
 <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 text-secondary shadow-lg shadow-secondary/20 border border-secondary/20">
 <Zap size={24} />
 </div>
 <h3 className="text-2xl font-bold text-white mb-2">High-Speed Performance</h3>
 <p className="text-slate-400">Lightning fast load times resulting in higher SEO rankings.</p>
 </div>
 {/* Visual Element */}
 <div className="hidden sm:block absolute right-[-50px] -bottom-10 opacity-20 group-hover:opacity-40 group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-500">
 <Zap size={200} className="text-secondary" />
 </div>
 </motion.div>

 {/* Live Status Card */}
 <motion.div 
 variants={itemVariants} 
 whileHover={{ y: -10 }}
 className="md:col-span-2 glass-glow p-8 flex flex-col relative group border border-primary/20 bg-primary/5 shadow-xl "
 >
 <div className="flex items-center gap-3 mb-6">
 <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
 <span className="text-green-500 font-bold tracking-widest text-sm uppercase">Live Status</span>
 </div>
 <h3 className="text-2xl font-bold text-white mb-4">Tech Infrastructure</h3>
 <div className="flex gap-4 font-mono text-sm">
 <div className="px-4 py-2 rounded-md bg-black/40 text-primary border border-white/10 flex items-center gap-2 relative shadow-sm">
 <div className="absolute inset-0 bg-primary/5 rounded-md mix-blend-multiply" />
 <Code2 size={16} /> Next.js
 </div>
 <div className="px-4 py-2 rounded-md bg-black/40 text-blue-400 border border-white/10 relative shadow-sm">
 <div className="absolute inset-0 bg-blue-500/5 rounded-md mix-blend-multiply" />
 OpenAI
 </div>
 <div className="px-4 py-2 rounded-md bg-black/40 text-secondary border border-white/10 relative shadow-sm">
 <div className="absolute inset-0 bg-secondary/5 rounded-md mix-blend-multiply" />
 n8n Ready
 </div>
 </div>
 </motion.div>

 {/* Single Card 1 */}
 <motion.div 
 variants={itemVariants} 
 whileHover={{ y: -10 }}
 className="glass-glow p-8 flex flex-col relative group border border-white/5 bg-slate-800/40 shadow-xl "
 >
 <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400 shadow-lg shadow-emerald-500/20 border border-emerald-500/20">
 <Shield size={24} />
 </div>
 <h3 className="text-xl font-bold text-white mb-2">Military Security</h3>
 <p className="text-slate-400 text-sm">Data protection by default.</p>
 </motion.div>

 {/* Single Card 2 */}
 <motion.div 
 variants={itemVariants} 
 whileHover={{ y: -10 }}
 className="glass-glow p-8 flex flex-col relative group overflow-hidden border border-white/5 bg-slate-800/40 shadow-xl "
 >
 <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400 shadow-lg shadow-purple-500/20 border border-purple-500/20">
 <Smartphone size={24} />
 </div>
 <h3 className="text-xl font-bold text-white mb-2">Mobile DNA</h3>
 <p className="text-slate-400 text-sm">Cross-platform excellence.</p>
 <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors pointer-events-none" />
 </motion.div>

 </motion.div>

 </div>
 </section>
 );
};

export default BentoGrid;


