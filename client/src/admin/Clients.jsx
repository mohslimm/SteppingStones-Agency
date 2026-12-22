import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Users, Mail, TrendingUp, CheckCircle, Star, Calendar, X } from 'lucide-react';
import api from '../api';

const Clients = () => {
  const { addLog } = useOutletContext();
  const [clients, setClients] = useState([]);
  const [selected, setSelected] = useState(null);

  // Clients = leads with status of 'Active Build' or 'Closed'
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await api.get('/leads');
        if (res.data.success) {
          // Include new quick-inquiry submissions + old ones without source (identified by projectType)
          setClients(res.data.data.filter(l =>
            l.source === 'quick-inquiry' ||
            (!l.source && l.projectType === 'Quick Inquiry')
          ));
        }
      } catch (err) {
        addLog('Failed to load client registry.');
      }
    };
    fetchClients();
  }, [addLog]);

  const statusColor = (s) => {
    if (s === 'Active Build') return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (s === 'Closed') return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    return 'bg-slate-800 text-slate-400 border-slate-700';
  };

  return (
    <motion.div
      key="clients"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-6"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border border-white/10 bg-slate-900/40 rounded-xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary shrink-0"><Users size={20} /></div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Total Clients</p>
            <p className="text-2xl font-bold text-white">{clients.length}</p>
          </div>
        </div>
        <div className="glass-card p-5 border border-white/10 bg-slate-900/40 rounded-xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0"><TrendingUp size={20} /></div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Active Builds</p>
            <p className="text-2xl font-bold text-white">{clients.filter(c => c.status === 'Active Build').length}</p>
          </div>
        </div>
        <div className="glass-card p-5 border border-white/10 bg-slate-900/40 rounded-xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0"><CheckCircle size={20} /></div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Closed Deals</p>
            <p className="text-2xl font-bold text-white">{clients.filter(c => c.status === 'Closed').length}</p>
          </div>
        </div>
      </div>

      {/* Client Table */}
      {clients.length === 0 ? (
        <div className="glass-card border border-white/10 bg-slate-900/40 rounded-xl p-16 text-center">
          <Users size={40} className="mx-auto text-slate-700 mb-4" />
          <p className="text-slate-500 font-mono text-sm">No active clients yet.</p>
          <p className="text-slate-600 text-xs mt-1">Clients appear here when a lead is set to <span className="text-amber-400">Active Build</span> or <span className="text-emerald-400">Closed</span>.</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* List */}
          <div className={`flex flex-col gap-3 overflow-y-auto ${selected ? 'lg:w-2/5' : 'w-full'}`}>
            {clients.map(client => (
              <div
                key={client._id}
                onClick={() => setSelected(client)}
                className={`cursor-pointer p-5 rounded-xl border flex items-center gap-4 transition-all group ${
                  selected?._id === client._id
                    ? 'border-secondary bg-secondary/10 shadow-lg shadow-secondary/10'
                    : 'border-white/10 bg-black/40 hover:bg-white/5 hover:border-white/20'
                }`}
              >
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary font-extrabold text-lg shrink-0">
                  {client.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold truncate transition-colors ${selected?._id === client._id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                    {client.name}
                  </p>
                  <p className="text-xs text-slate-500 font-mono truncate">{client.email}</p>
                  <div className="flex gap-2 mt-1.5 flex-wrap">
                    {client.targetNiche && <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary">{client.targetNiche}</span>}
                    {client.budget && <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono">{client.budget}</span>}
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest border shrink-0 ${statusColor(client.status)}`}>
                  {client.status}
                </span>
              </div>
            ))}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="lg:w-3/5 glass border border-white/10 bg-slate-900/60 rounded-xl flex flex-col overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-white/10 bg-black/20 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary font-extrabold text-xl">
                    {selected.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${statusColor(selected.status)}`}>{selected.status}</span>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto space-y-6">
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                  {[
                    { label: 'Email', value: selected.email },
                    { label: 'Budget', value: selected.budget },
                    { label: 'Niche', value: selected.targetNiche },
                    { label: 'Project Type', value: selected.projectType },
                    { label: 'Date Signed', value: new Date(selected.createdAt).toLocaleDateString() },
                  ].map(({ label, value }) => value ? (
                    <div key={label} className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1 overflow-hidden">
                      <span className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">{label}</span>
                      <span className="text-xs sm:text-sm font-bold text-slate-200 truncate">{value}</span>
                    </div>
                  ) : null)}
                </div>

                {selected.message && (
                  <div className="space-y-2">
                    <h4 className="text-xs text-slate-500 font-bold uppercase tracking-widest">Project Brief</h4>
                    <div className="p-4 rounded-xl bg-[#080808] border border-white/5 text-slate-400 text-sm leading-relaxed whitespace-pre-wrap font-mono shadow-inner">
                      {selected.message}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5 border-t border-white/10 bg-black/20 flex justify-end gap-3">
                <button onClick={() => setSelected(null)} className="px-5 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 text-sm font-bold uppercase tracking-wider transition-colors">
                  Close
                </button>
                <a
                  href={`mailto:${selected.email}`}
                  className="px-5 py-2 rounded-lg bg-linear-to-r from-primary to-secondary text-white text-sm font-bold uppercase tracking-wider shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2"
                >
                  <Mail size={14} /> Contact Client
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default Clients;
