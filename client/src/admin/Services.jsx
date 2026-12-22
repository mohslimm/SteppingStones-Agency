import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import api from '../api';

const ICON_OPTIONS = ['Code', 'Database', 'Smartphone', 'Bot', 'Globe', 'Shield', 'Zap', 'Layers', 'Terminal', 'Cpu'];

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [editingService, setEditingService] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addLog } = useOutletContext();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await api.get('/services');
      if (res.data.success) setServices(res.data.data);
    } catch (err) {
      addLog('Failed to fetch services.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingService._id) {
        // Update existing
        const res = await api.put(`/services/${editingService._id}`, editingService);
        if (res.data.success) {
          setServices(prev => prev.map(s => s._id === editingService._id ? res.data.data : s));
          addLog(`Updated service: ${editingService.title}`);
        }
      } else {
        // Create new
        const res = await api.post('/services', editingService);
        if (res.data.success) {
          setServices(prev => [...prev, res.data.data]);
          addLog(`Created new service: ${editingService.title}`);
        }
      }
      setEditingService(null);
    } catch (err) {
      addLog('Error saving service.');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/services/${id}`);
      setServices(prev => prev.filter(s => s._id !== id));
      addLog(`Deleted service: ${title}`);
    } catch (err) {
      addLog('Error deleting service.');
    }
  };

  const statusColor = (s) => {
    if (s === 'Active') return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (s === 'Beta') return 'bg-secondary/10 text-secondary border-secondary/20';
    return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  };

  if (loading) return <div className="text-slate-500 font-mono text-sm animate-pulse">Fetching service registry...</div>;

  return (
    <motion.div key="services" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-6">
      {!editingService ? (
        <>
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <h2 className="text-2xl font-bold text-white">Service Offerings <span className="text-slate-500 text-sm font-mono ml-2">{services.length} active</span></h2>
            <button
              onClick={() => setEditingService({ title: '', description: '', icon: 'Code', status: 'Active', order: services.length })}
              className="flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <Plus size={14} /> Add Offering
            </button>
          </div>

          {services.length === 0 && (
            <div className="p-12 text-center text-slate-500 font-mono border border-white/5 rounded-xl bg-black/20">
              No services yet. Add your first offering above.
            </div>
          )}

          <div className="space-y-4">
            {services.map(service => (
              <div key={service._id} className="glass-card border border-white/10 bg-black/40 p-4 sm:p-6 rounded-xl flex flex-col sm:flex-row items-start justify-between gap-4 group">
                <div className="flex-1 sm:pr-6">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white">{service.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${statusColor(service.status)}`}>
                      {service.status}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-mono text-slate-400 leading-relaxed">{service.description}</p>
                </div>
                <div className="flex gap-2 shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                  <button
                    onClick={() => setEditingService({ ...service })}
                    className="flex-1 sm:flex-none px-3 py-2 border border-white/10 hover:border-white/30 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-lg transition-colors"
                  >
                    Modify
                  </button>
                  <button
                    onClick={() => handleDelete(service._id, service.title)}
                    className="px-3 py-2 border border-red-500/20 hover:bg-red-500/10 text-red-400 text-[10px] sm:text-xs font-bold uppercase rounded-lg transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="glass-card border border-white/10 bg-black/60 p-8 rounded-xl max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[60px]" />
          <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider border-b border-white/10 pb-4">
            {editingService._id ? 'Modify Service' : 'New Service Offering'}
          </h3>

          <form onSubmit={handleSave} className="space-y-5 relative z-10">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Offering Name</label>
              <input
                required
                value={editingService.title}
                onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary font-mono text-sm shadow-inner"
                placeholder="e.g. Core Systems (MERN)"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Description</label>
              <textarea
                required
                value={editingService.description}
                onChange={e => setEditingService({ ...editingService, description: e.target.value })}
                rows={3}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary font-mono text-sm resize-none shadow-inner"
                placeholder="What does this service deliver?"
              />
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Icon</label>
                <select
                  value={editingService.icon}
                  onChange={e => setEditingService({ ...editingService, icon: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary font-mono text-sm shadow-inner cursor-pointer"
                >
                  {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Status</label>
                <select
                  value={editingService.status}
                  onChange={e => setEditingService({ ...editingService, status: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary font-mono text-sm shadow-inner cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Beta">Beta</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-white/10">
              <button type="button" onClick={() => setEditingService(null)} className="px-6 py-3 rounded-lg border border-white/10 text-slate-400 font-bold uppercase tracking-wider text-sm hover:bg-white/5 transition-colors">
                Cancel
              </button>
              <button type="submit" className="flex-1 py-3 rounded-lg bg-linear-to-r from-primary to-secondary text-white font-bold uppercase tracking-wider text-sm">
                {editingService._id ? 'Save Changes' : 'Create Service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
};

export default AdminServices;
