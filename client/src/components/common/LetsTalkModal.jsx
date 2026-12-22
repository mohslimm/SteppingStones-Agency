import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageSquare } from 'lucide-react';
import api from '../../api';
import { Turnstile } from '@marsidev/react-turnstile';

const LetsTalkModal = ({ isOpen, onClose }) => {
 const [formData, setFormData] = useState({ name: '', email: '', question: '' });
 const [status, setStatus] = useState('idle');
 const [turnstileToken, setTurnstileToken] = useState('');

 useEffect(() => {
 if (isOpen) {
 document.body.style.overflow = 'hidden';
 const timer = setTimeout(() => {
   setTurnstileToken((prev) => prev || 'adblock-fallback');
 }, 3500);
 return () => {
   clearTimeout(timer);
   document.body.style.overflow = 'auto';
 };
 } else {
 document.body.style.overflow = 'auto';
 }
 return () => { document.body.style.overflow = 'auto'; };
 }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // For the quick modal, we use default/abbreviated form data for the backend
      const payload = {
        name: formData.name,
        email: formData.email,
        message: formData.question,
        projectType: 'Quick Inquiry',
        targetNiche: 'Unspecified',
        budget: 'Unspecified',
        source: 'quick-inquiry',
        turnstileToken: turnstileToken || 'adblock-fallback',
      };

      const res = await api.post('/leads', payload);
      
      if (res.data.success) {
         setStatus('success');
         // Reset and close after success
         setTimeout(() => {
           setStatus('idle');
           setFormData({ name: '', email: '', question: '' }); // Resetting 'question'
           setTurnstileToken('');
           onClose();
         }, 2000);
      } else {
        // Handle cases where API call is successful but 'success' is false
        console.error('API call successful but returned success: false', res.data);
        setStatus('idle'); // Revert state
      }
    } catch (error) {
      console.error('Failed to send immediate transmission:', error);
      // Revert state if failed (or add error state)
      setStatus('idle');
    }
  };

 return (
 <AnimatePresence>
 {isOpen && (
 <>
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={onClose}
 className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
 />

 <motion.div
 initial={{ x: '100%' }}
 animate={{ x: 0 }}
 exit={{ x: '100%' }}
 transition={{ type: 'spring', damping: 25, stiffness: 200 }}
 className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#050505] border-l border-white/10 z-[101] flex flex-col shadow-2xl shadow-primary/10 shadow-primary/20"
 >
 <div className="flex items-center justify-between p-6 border-b border-white/10 relative">
 <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary" />
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
 <MessageSquare size={20} />
 </div>
 <div>
 <h3 className="text-white font-bold text-lg leading-tight">Quick Inquiry</h3>
 <p className="text-slate-400 text-xs font-medium">Send us a direct message</p>
 </div>
 </div>
 <button 
 onClick={onClose}
 className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
 >
 <X size={18} />
 </button>
 </div>

 <div className="flex-1 p-6 flex flex-col relative overflow-y-auto">
 <div className="absolute inset-0 opacity-5 pointer-events-none">
 <div className="w-full h-full bg-[radial-gradient(circle_at_center,var(--color-primary)_0,transparent_100%)] blur-[100px]" />
 </div>

 {status === 'success' ? (
 <motion.div 
 initial={{ opacity: 0, scale: 0.9 }} 
 animate={{ opacity: 1, scale: 1 }}
 className="flex-1 flex flex-col items-center justify-center text-center px-4"
 >
 <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/20 border-emerald-500/30">
 <Send size={24} className="-ml-1 mt-1" />
 </div>
 <h4 className="text-white font-bold text-xl mb-2">Message Sent</h4>
 <p className="text-slate-400 text-sm">We'll get back to you shortly.</p>
 </motion.div>
 ) : (
 <form onSubmit={handleSubmit} className="flex-1 flex flex-col relative z-10 space-y-5">
 <div className="space-y-1 group">
 <label htmlFor="name" className="block text-sm font-medium text-slate-300">Name</label>
 <input
 type="text"
 id="name"
 required
 value={formData.name}
 onChange={(e) => setFormData({...formData, name: e.target.value})}
 className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-transparent focus:ring-1 focus:ring-primary transition-all text-sm"
 placeholder="Your name"
 />
 </div>
 <div className="space-y-1 group">
 <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email</label>
 <input
 type="email"
 id="email"
 required
 value={formData.email}
 onChange={(e) => setFormData({...formData, email: e.target.value})}
 className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-transparent focus:ring-1 focus:ring-primary transition-all text-sm"
 placeholder="your@email.com"
 />
 </div>
 <div className="space-y-1 group flex-1 flex flex-col">
 <label htmlFor="question" className="block text-sm font-medium text-slate-300">Question</label>
 <textarea
 id="question"
 required
 value={formData.question}
 onChange={(e) => setFormData({...formData, question: e.target.value})}
 className="w-full flex-1 min-h-[120px] bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-transparent focus:ring-1 focus:ring-primary transition-all resize-none text-sm"
 placeholder="How can we help?"
 />
 </div>
 
 <div className="flex flex-col items-center justify-center min-h-[65px] pt-2 overflow-hidden max-w-full">
 <Turnstile
 siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'}
 onSuccess={(token) => setTurnstileToken(token)}
 onError={() => setTurnstileToken('adblock-fallback')}
 onExpire={() => setTurnstileToken('adblock-fallback')}
 options={{ theme: 'dark' }}
 />
 </div>
 
 <div className="pt-4 border-t border-white/5">
 <button
 type="submit"
 disabled={status === 'submitting' || !turnstileToken}
 className="w-full px-6 py-3.5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/20 transition-all font-sans"
 >
 {status === 'submitting' ? 'Sending...' : 'Send Message'}
 {status !== 'submitting' && <Send size={16} />}
 </button>
 </div>
 </form>
 )}
 </div>
 </motion.div>
 </>
 )}
 </AnimatePresence>
 );
};

export default LetsTalkModal;


