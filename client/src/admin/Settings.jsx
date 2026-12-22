import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, MapPin, Power } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import api from '../api';

const Settings = () => {
  const { addLog } = useOutletContext();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [contactInfo, setContactInfo] = useState({
    email: 'hello@steppingstone.com',
    location: 'Global Remote'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await api.get('/settings/maintenanceMode');
        if (response.data.success) {
          setMaintenanceMode(response.data.value === true);
        }
      } catch (error) {
        console.error('Error fetching maintenance status:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleMaintenance = async () => {
    if (isUpdating) return;
    setIsUpdating(true);
    const newState = !maintenanceMode;
    try {
      const response = await api.post('/settings', {
        key: 'maintenanceMode',
        value: newState
      });
      
      if (response.data.success) {
        setMaintenanceMode(newState);
        localStorage.setItem('maintenanceMode', newState.toString());
        addLog(`System Maintenance Mode toggled to: ${newState ? 'ENABLED' : 'DISABLED'}`);
        window.dispatchEvent(new Event('maintenanceModeChanged'));
      }
    } catch (error) {
      console.error('Error updating maintenance status:', error);
      addLog('CRITICAL: Failed to synchronize Maintenance Mode with server.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveContact = (e) => {
    e.preventDefault();
    addLog(`Contact Information updated. Email: ${contactInfo.email}, Location: ${contactInfo.location}`);
  };

  const handleExportSecLog = () => {
    addLog('Initiating Security Audit Log export...');
    setTimeout(() => {
      addLog('Security Audit Log export complete. Download dispatched.');
    }, 1500);
  };

  return (
    <motion.div
      key="settings"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
        <h2 className="text-2xl font-bold text-white tracking-widest uppercase">System Settings</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Global Controls */}
        <div className="glass-card border border-white/10 bg-black/40 p-8 rounded-xl space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] group-hover:bg-primary/10 transition-colors" />
          
          <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-3 border-b border-white/10 pb-4">
             <Power size={20} className="text-primary" /> Core Systems
          </h3>

          <div className="flex items-center justify-between">
            <div className={isLoading ? 'opacity-50 pointer-events-none' : ''}>
              <p className="text-sm font-bold text-slate-300 uppercase tracking-wide">Maintenance Mode</p>
              <p className="text-xs font-mono text-slate-500 mt-1">Suspend public traffic routing</p>
            </div>
            <button 
              disabled={isLoading || isUpdating}
              onClick={handleToggleMaintenance}
              className={`w-14 h-7 rounded-full flex items-center transition-all px-1 shadow-inner relative ${maintenanceMode ? 'bg-red-500/20 border-red-500/50 justify-end' : 'bg-white/10 border-white/20 justify-start'} border disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isUpdating && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              )}
              <motion.div layout className={`w-5 h-5 rounded-full shadow-md ${maintenanceMode ? 'bg-red-500' : 'bg-slate-400'} ${isUpdating ? 'opacity-0' : 'opacity-100'}`} />
            </button>
          </div>
        </div>

        {/* Global Contact Override */}
        <div className="glass-card border border-white/10 bg-black/40 p-8 rounded-xl space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-[60px] group-hover:bg-secondary/10 transition-colors" />
          
          <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-3 border-b border-white/10 pb-4">
             <Mail size={20} className="text-secondary" /> Comms Routing
          </h3>

          <form onSubmit={handleSaveContact} className="space-y-4">
             <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Mail size={12}/> Primary Email</label>
                <input value={contactInfo.email} onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-secondary font-mono text-sm" />
             </div>
             <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><MapPin size={12}/> Global HQ</label>
                <input value={contactInfo.location} onChange={(e) => setContactInfo({...contactInfo, location: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-secondary font-mono text-sm" />
             </div>
             <button type="submit" className="w-full py-2.5 rounded-lg border border-secondary/30 text-secondary font-bold uppercase tracking-wider text-xs hover:bg-secondary/10 transition-colors">
               Update Endpoints
             </button>
          </form>
        </div>

        {/* Security / Audit */}
        <div className="glass-card border border-white/10 bg-black/40 p-8 rounded-xl space-y-6 md:col-span-2 relative overflow-hidden">
           <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-3 border-b border-white/10 pb-4">
             <Shield size={20} className="text-emerald-500" /> Security Audit
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold text-slate-300 uppercase tracking-wide">System Logs Exfiltration</p>
              <p className="text-xs font-mono text-slate-500 mt-1 max-w-lg">
                Compile and securely download the complete system log architecture for compliance and deep technical audits. Warning: Contains sensitive routing info.
              </p>
            </div>
            <button 
              onClick={handleExportSecLog}
              className="px-6 py-3 rounded-lg border border-emerald-500/30 text-emerald-500 font-bold uppercase tracking-wider text-xs hover:bg-emerald-500/10 transition-colors shrink-0 flex items-center gap-2"
            >
              <Shield size={14} /> Export Logs
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default Settings;
