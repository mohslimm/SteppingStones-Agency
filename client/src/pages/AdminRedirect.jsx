import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminRedirect = () => {
 return (
 <>
 <main className="flex-1 pt-32 pb-24 flex items-center justify-center min-h-screen">
 <motion.div 
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 className="max-w-md w-full mx-6 glass-card p-10 text-center flex flex-col items-center"
 >
 <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-inner mt-2">
 <Lock className="text-slate-500 text-slate-400" size={32} />
 </div>
 
 <h1 className="text-2xl font-bold text-white mb-2">Stepping Stone Admin Portal</h1>
 <p className="text-amber-600 text-amber-500/90 font-medium mb-6 bg-amber-500/10 px-4 py-2 rounded-lg border border-amber-500/20 text-sm">
 Backend Integration Pending
 </p>
 
 <p className="text-slate-400 mb-8 max-w-sm">
 This secure area is currently restricted while we connect the primary backend services.
 </p>
 
 <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors border-b border-white/20 pb-1">
 Return to Homepage
 </Link>
 </motion.div>
 </main>
 </>
 );
};

export default AdminRedirect;


