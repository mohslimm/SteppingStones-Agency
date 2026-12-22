import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Calendar, X, Clock, CheckCircle, TrendingUp, User } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import api from '../api';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const { addLog } = useOutletContext();

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await api.get('/leads');
        if (res.data.success) {
          // Exclude quick-inquiry submissions (both new ones with source field + old ones identified by projectType)
          setLeads(res.data.data.filter(l =>
            l.source === 'contact' ||
            (!l.source && l.projectType !== 'Quick Inquiry')
          ));
        }
      } catch (err) {
        addLog('Failed to fetch leads from secure server.');
      }
    };
    fetchLeads();
  }, [addLog]);

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      const res = await api.put(`/leads/${leadId}`, { status: newStatus });
      if (res.data.success) {
        setLeads(prev => prev.map(l => l._id === leadId ? { ...l, status: newStatus } : l));
        if (selectedLead && selectedLead._id === leadId) {
          setSelectedLead(prev => ({ ...prev, status: newStatus }));
        }
        addLog(`Lead [${leadId}] status updated → ${newStatus}`);
      }
    } catch (err) {
      addLog(`Error updating status for lead ${leadId}.`);
    }
  };

  const statuses = ['All', 'New', 'Reviewing', 'Active Build', 'Rejected'];
  const filtered = filterStatus === 'All' ? leads : leads.filter(l => (l.status || 'New') === filterStatus);

  const statusColor = (s) => {
    if (s === 'New') return 'bg-secondary/20 text-secondary border-secondary/30';
    if (s === 'Reviewing') return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    if (s === 'Active Build') return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (s === 'Rejected') return 'bg-red-500/20 text-red-400 border-red-500/30';
    return 'bg-slate-800 text-slate-400 border-slate-700';
  };

  return (
    <motion.div
      key="leads"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-6 h-full max-w-7xl mx-auto"
    >
      {/* Filter Bar */}
      <div className="flex items-center gap-2 flex-wrap">
        {statuses.map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest border transition-all ${
              filterStatus === s
                ? 'bg-secondary text-black border-secondary'
                : 'border-white/10 text-slate-400 hover:border-white/30 hover:text-white bg-black/40'
            }`}
          >
            {s}
          </button>
        ))}
        <span className="ml-auto text-slate-500 font-mono text-xs">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 overflow-hidden">

        {/* Lead List */}
        <div className={`flex flex-col gap-2 overflow-y-auto ${selectedLead ? 'lg:w-2/5' : 'w-full'}`}>
          {filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-mono border border-white/5 rounded-xl bg-black/20">
              No leads match this filter.
            </div>
          ) : filtered.map(lead => (
            <div
              key={lead._id}
              onClick={() => setSelectedLead(lead)}
              className={`cursor-pointer p-4 rounded-xl border flex flex-col gap-2 transition-all group ${
                selectedLead?._id === lead._id
                  ? 'border-secondary bg-secondary/10 shadow-lg shadow-secondary/10'
                  : 'border-white/10 bg-black/40 hover:bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <span className={`font-bold transition-colors ${selectedLead?._id === lead._id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                  {lead.name}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border shrink-0 ${statusColor(lead.status || 'New')}`}>
                  {lead.status || 'New'}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
                <span className="flex items-center gap-1"><Mail size={10} />{lead.email}</span>
                <span className="ml-auto flex items-center gap-1"><Clock size={10} />{new Date(lead.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-1">
                {lead.targetNiche && (
                  <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] text-primary font-mono">{lead.targetNiche}</span>
                )}
                {lead.projectType && (
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono">{lead.projectType}</span>
                )}
                {lead.budget && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-mono">{lead.budget}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {selectedLead && (
          <div className="lg:w-3/5 glass border border-white/10 bg-slate-900/60 rounded-xl flex flex-col overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/5 rounded-full blur-[60px] pointer-events-none" />

            {/* Header */}
            <div className="p-6 border-b border-white/10 bg-black/20 flex justify-between items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary font-bold shrink-0">
                    {selectedLead.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white leading-tight">{selectedLead.name}</h2>
                    <a href={`mailto:${selectedLead.email}`} className="text-primary hover:text-secondary transition-colors text-sm font-mono">
                      {selectedLead.email}
                    </a>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-slate-500 hover:text-white transition-colors shrink-0">
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 overflow-y-auto space-y-6 relative z-10">

              {/* Key Details Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Target Niche', value: selectedLead.targetNiche },
                  { label: 'Project Type', value: selectedLead.projectType },
                  { label: 'Budget', value: selectedLead.budget, highlight: 'emerald' },
                  { label: 'Date Received', value: new Date(selectedLead.createdAt).toLocaleDateString() },
                  { label: 'Lead ID', value: selectedLead._id?.slice(-8), mono: true },
                ].map(({ label, value, highlight, mono }) => value ? (
                  <div key={label} className="flex flex-col gap-1 p-3 rounded-lg bg-black/40 border border-white/5 overflow-hidden">
                    <span className="text-[10px] sm:text-xs font-medium text-slate-500 truncate">{label}</span>
                    <span className={`font-bold text-xs sm:text-sm truncate ${
                      highlight === 'emerald' ? 'text-emerald-400' : 'text-slate-200'
                    } ${mono ? 'font-mono' : ''}`}>
                      {value}
                    </span>
                  </div>
                ) : null)}
              </div>

              {/* Message / Details */}
              {selectedLead.message && (
                <div className="space-y-2">
                  <h4 className="text-xs text-slate-500 font-bold uppercase tracking-widest">Client Message</h4>
                  <div className="p-4 rounded-xl bg-[#080808] border border-white/5 text-slate-400 text-sm leading-relaxed whitespace-pre-wrap font-mono min-h-[100px] shadow-inner">
                    {selectedLead.message}
                  </div>
                </div>
              )}

              {/* Status Update */}
              <div className="space-y-2">
                <h4 className="text-xs text-slate-500 font-bold uppercase tracking-widest">Update Status</h4>
                <div className="flex flex-wrap gap-2">
                  {['New', 'Reviewing', 'Active Build', 'Rejected'].map(s => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(selectedLead._id, s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest border transition-all ${
                        (selectedLead.status || 'New') === s
                          ? statusColor(s) + ' scale-105'
                          : 'border-white/10 text-slate-500 hover:text-white hover:border-white/20 bg-black/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-5 border-t border-white/10 bg-black/20 flex justify-between gap-3">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-5 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 text-sm font-bold uppercase tracking-wider transition-colors"
              >
                Close
              </button>
              <a
                href={`mailto:${selectedLead.email}?subject=Re: Your Project Request`}
                className="px-5 py-2 rounded-lg bg-linear-to-r from-primary to-secondary text-white text-sm font-bold uppercase tracking-wider shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
              >
                <Mail size={14} /> Reply via Email
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Leads;
