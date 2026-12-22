import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Activity, 
  Users, 
  Briefcase, 
  Settings, 
  Database,
  Lock,
  Unlock,
  ChevronRight,
  FolderOpen,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import api from '../api';
import { AnimatePresence } from 'framer-motion';

const AdminLayout = () => {
  // --- STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem('adminToken'));
  const [password, setPassword] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
  const [logs, setLogs] = useState([
    { time: new Date().toLocaleTimeString(), msg: 'System initialized. Awaiting authentication...' }
  ]);
  
  const location = useLocation();
  const navigate = useNavigate();
  const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || '/admin';

  // Responsive resize watcher
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar on navigation (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  // --- HANDLERS ---
  const [loginLoading, setLoginLoading] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    if (loginLoading) return;
    setLoginLoading(true);
    try {
      const response = await api.post('/admin/login', { password });
      if (response.data.success) {
        sessionStorage.setItem('adminToken', response.data.token);
        setIsAuthenticated(true);
        setPassword('');
        addLog('Admin authenticated successfully. Access granted.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      addLog('Authentication failed. Invalid clearance code.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    addLog('Session terminated. Connection closed.');
  };

  const addLog = (msg) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg }]);
  };

  // Active Tab based on routing
  const getActiveTab = () => {
    const path = location.pathname;
    if (path === ADMIN_PATH) return 'Overview';
    if (path.includes('leads')) return 'Leads';
    if (path.includes('clients')) return 'Clients';
    if (path.includes('portfolio')) return 'Portfolio';
    if (path.includes('services')) return 'Services';
    if (path.includes('settings')) return 'System Settings';
    return 'Overview';
  };
  const activeTab = getActiveTab();

  const navItems = [
    { id: 'Overview', icon: Activity, path: ADMIN_PATH },
    { id: 'Leads', icon: Users, path: `${ADMIN_PATH}/leads` },
    { id: 'Clients', icon: CheckCircle, path: `${ADMIN_PATH}/clients` },
    { id: 'Portfolio', icon: FolderOpen, path: `${ADMIN_PATH}/portfolio` },
    { id: 'Services', icon: Briefcase, path: `${ADMIN_PATH}/services` },
    { id: 'System Settings', icon: Settings, path: `${ADMIN_PATH}/settings` },
  ];

  // --- RENDERERS ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-6 bg-[#050505] overflow-hidden font-sans">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute inset-0 blueprint-grid opacity-20" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="glass-card p-1 border-white/10 shadow-2xl overflow-hidden relative group">
            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
              <div className="w-full h-[2px] bg-secondary/20 absolute top-0 left-0 animate-scan" />
            </div>

            <div className="p-8 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-[calc(1rem-4px)] border border-white/5 space-y-8">
              {/* Header */}
              <div className="text-center space-y-2">
                <motion.div 
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 mx-auto bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mb-4 relative"
                >
                  <Lock className="text-primary" size={32} />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0f] animate-pulse" />
                </motion.div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Access Restricted</h2>
                <p className="text-xs font-mono text-slate-500 uppercase tracking-[0.2em]">Clearance Level: Admin</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                    Authorization Code
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-primary transition-colors">
                      <Terminal size={18} />
                    </div>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="ENTER CLEARANCE KEY"
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono text-sm tracking-widest"
                      required
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full group relative overflow-hidden rounded-xl bg-primary px-6 py-4 transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="relative z-10 flex items-center justify-center gap-2 font-bold text-sm text-black uppercase tracking-widest">
                    {loginLoading ? (
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Unlock size={18} />
                        Authenticate
                      </>
                    )}
                  </div>
                  {/* Hover Shine Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent" />
                </button>
              </form>

              {/* Console Output (Mini) */}
              <div className="p-4 rounded-lg bg-black/60 border border-white/5 font-mono text-[10px] space-y-1">
                <div className="flex gap-2">
                  <span className="text-emerald-500">{'>'}</span>
                  <span className="text-slate-500">Awaiting input...</span>
                </div>
                {logs.length > 1 && (
                  <div className="flex gap-2">
                    <span className="text-emerald-500">{'>'}</span>
                    <span className="text-red-400">{logs[logs.length - 1].msg}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-[10px] font-mono text-slate-600 uppercase tracking-[0.3em]">
            Stepping Stones Agency — Secure Portal v2.0
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#050505] relative overflow-hidden text-slate-300">
      
      {/* 1. Enhanced "Blueprint" Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%">
          <pattern id="admin-blueprint" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,140,0,0.3)" strokeWidth="1"/>
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#admin-blueprint)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)]" />
      </div>

      {/* 2. Responsive Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || isDesktop) && (
          <>
            {/* Mobile Overlay */}
            {isSidebarOpen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              />
            )}
            
            <motion.aside 
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed lg:static inset-y-0 left-0 w-64 border-r border-white/10 bg-slate-900/90 lg:bg-slate-900/50 backdrop-blur-2xl z-50 flex flex-col shadow-2xl lg:shadow-none transition-colors`}
            >
              <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                  </div>
                  <span className="font-bold text-white tracking-widest text-xs uppercase">Terminal.OSS</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <nav className="p-4 flex-1 space-y-2 mt-4 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.path);
                        addLog(`Navigated to ${item.id} module.`);
                        if (window.innerWidth < 1024) setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                        isActive 
                          ? 'bg-secondary/10 text-secondary border border-secondary/20 shadow-inner' 
                          : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3 font-medium text-sm tracking-wide">
                        <Icon size={18} /> {item.id}
                      </div>
                      {isActive && <ChevronRight size={16} />}
                    </button>
                  )
                })}
              </nav>
              
              <div className="p-4 border-t border-white/10 bg-black/40">
                <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-tighter">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Network: Verified
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 3. Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
        
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-4 sm:px-8 border-b border-white/10 bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-wide truncate max-w-[150px] sm:max-w-none">
              {activeTab}
            </h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="px-2 sm:px-3 py-1.5 rounded-full border border-white/10 bg-white/5 font-mono text-[10px] sm:text-xs text-slate-400 flex items-center gap-2">
              <Database size={14} className="text-primary hidden sm:block" /> 
              <span className="hidden xs:inline">Connected</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse sm:hidden" />
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 transition-colors flex items-center gap-2"
              title="Logout"
            >
              <X size={16} /> <span className="hidden sm:inline text-xs uppercase font-bold tracking-widest">Exit</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <Outlet context={{ addLog }} />
        </div>

        {/* 4. Admin Console Terminal */}
        <div className="h-48 border-t border-white/10 bg-[#0a0a0a] flex flex-col font-mono text-sm relative z-20">
          <div className="px-4 py-2 border-b border-white/5 bg-black/50 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Terminal size={14} /> System Console
            </div>
            <span>admin@steppingstone:~</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-slate-600">[{log.time}]</span>
                <span className="text-emerald-500">{'>'}</span>
                <span className="text-slate-300">{log.msg}</span>
              </div>
            ))}
            <div className="flex gap-4 animate-pulse">
              <span className="text-emerald-500">{'>'}</span>
              <span className="w-2 h-4 bg-slate-500" />
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminLayout;
