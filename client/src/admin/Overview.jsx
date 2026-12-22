import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext, Link } from 'react-router-dom';
import { Activity, Users, Server, Globe, ArrowUpRight, TrendingUp } from 'lucide-react';
import api from '../api';

const Overview = () => {
  const { addLog } = useOutletContext();
  const [systemLoad, setSystemLoad] = useState(42);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newThisWeek: 0,
    conversionRate: '12.4%' // Static for now
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/leads');
        if (res.data.success) {
          const fetchedLeads = res.data.data;
          setLeads(fetchedLeads.slice(0, 5)); // Just the 5 most recent
          
          // Calculate new this week simply
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
          const newLeads = fetchedLeads.filter(l => new Date(l.createdAt) > oneWeekAgo).length;

          setStats(prev => ({
            ...prev,
            totalLeads: fetchedLeads.length,
            newThisWeek: newLeads
          }));
        }
      } catch (error) {
        addLog('Failed to sync Overview telemetry with central server.');
      }
    };
    fetchDashboardData();
  }, [addLog]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => {
        const variance = Math.floor(Math.random() * 15) - 7;
        let newLoad = prev + variance;
        if (newLoad < 12) newLoad = 12;
        if (newLoad > 98) newLoad = 98;
        return newLoad;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Mock server stats based on current time
  const activeConnections = Math.floor(Math.random() * 50) + 120;
  const cpuLoad = Math.floor(Math.random() * 30) + 15;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* High-Impact Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Leads */}
        <div className="glass-card p-6 border border-white/10 bg-slate-900/40 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4 flex items-center gap-2">
            <Users size={16} className="text-primary" /> Total Leads Captured
          </span>
          <div className="text-3xl font-bold text-white mb-2">{stats.totalLeads}</div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={14} className="text-secondary" />
            <span className="text-secondary font-mono">+{stats.newThisWeek} this week</span>
          </div>
        </div>

        {/* System Load */}
        <div className="glass-card p-6 border border-white/10 bg-slate-900/40 flex flex-col relative overflow-hidden group">
           <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all" />
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4 flex items-center gap-2">
            <Activity size={16} className="text-secondary" /> Active System Load
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-white font-mono">{systemLoad}</span>
            <span className="text-2xl text-secondary font-mono">%</span>
          </div>
          <div className="w-full h-1.5 bg-black/50 rounded-full mt-3 overflow-hidden">
            <motion.div 
              className="h-full bg-secondary"
              animate={{ width: `${systemLoad}%` }}
              transition={{ ease: "linear", duration: 0.5 }}
            />
          </div>
        </div>

        {/* Server Health */}
        <div className="glass-card p-6 border border-white/10 bg-slate-900/40 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4 flex items-center gap-2">
            <Server size={16} className="text-purple-400" /> Server Health
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{cpuLoad}% CPU</span>
            <span className="text-sm text-slate-500">({activeConnections} connections)</span>
          </div>
          <span className="text-slate-400 text-xs mt-2 font-mono">All systems nominal</span>
        </div>
      </div>

      {/* Lead Management Table */}
      <div className="glass-card border border-white/10 bg-slate-900/60 overflow-hidden">
        <div className="px-6 py-5 border-b border-white/10 bg-black/20 flex justify-between items-center">
          <h3 className="font-bold text-lg text-white">Recent Inquiries</h3>
          <Link to="/admin/leads" className="text-xs text-secondary hover:text-white transition-colors font-mono font-bold tracking-wider uppercase">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-xs uppercase tracking-widest bg-black/40">
                <th className="p-4 font-medium">Client Name</th>
                <th className="p-4 font-medium hidden sm:table-cell">Target Niche</th>
                <th className="p-4 font-medium hidden md:table-cell">Project Type</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="text-sm">
                {leads.map((lead) => (
                  <tr key={lead._id} className="border-b border-white/5 hover:bg-white/5 transition-colors group text-xs sm:text-sm">
                    <td className="p-4 font-bold text-white group-hover:text-primary transition-colors truncate max-w-[100px] sm:max-w-none">
                      {lead.name}
                    </td>
                    <td className="p-4 text-slate-400 font-mono text-[10px] sm:text-sm hidden sm:table-cell">{lead.targetNiche}</td>
                    <td className="p-4 text-slate-300 hidden md:table-cell">{lead.projectType}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold uppercase tracking-widest ${
                        lead.status === 'New' ? 'bg-secondary/20 text-secondary border border-secondary/30' :
                        lead.status === 'In Progress' ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' :
                        lead.status === 'Closed' ? 'bg-primary/20 text-primary border border-primary/30' :
                        'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {lead.status || 'New'}
                      </span>
                    </td>
                    <td className="p-4 text-right text-slate-500 font-mono text-[10px] sm:text-xs text-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              {leads.length === 0 && (
                <tbody>
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500 font-mono">No telemetry data intercepted yet.</td>
                  </tr>
                </tbody>
              )}
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Overview;
