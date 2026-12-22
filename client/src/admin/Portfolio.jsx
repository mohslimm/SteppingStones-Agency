import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import api from '../api';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isEditingProject, setIsEditingProject] = useState(false);
  const { addLog } = useOutletContext();

  // Fetch Projects on Load
  React.useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        if (res.data.success) {
          setProjects(res.data.data);
        }
      } catch (error) {
        addLog('Failed to synchronize project portfolio with the server.');
      }
    };
    fetchProjects();
  }, []);

  const handleSaveProject = async (e) => {
    e.preventDefault();

    try {
      if (selectedProject.id) {
         // Update Logic (To be implemented later if PUT route is added)
         addLog(`[WARNING] Update route not yet active for: ${selectedProject.title}`);
      } else {
         // Create new using FormData for Media Uploads
         addLog(`Initiating deployment protocol for Architecture: ${selectedProject.title}...`);
         
         const formData = new FormData();
         formData.append('title', selectedProject.title);
         formData.append('description', selectedProject.description);
         formData.append('nicheCategory', selectedProject.niche);
         
         // Assuming techStack and tags are strings that the backend expects as arrays. 
         // Since our backend schema says [String], we can send them, but we need to format.
         // For now we'll pass the tech stack string as a single item or handle parsing on backend.
         formData.append('techStack', selectedProject.tech);
         if (selectedProject.link) formData.append('liveUrl', selectedProject.link);
         
         // Append Media Files
         if (selectedProject.image instanceof File) {
             formData.append('image', selectedProject.image);
         }
         if (selectedProject.gallery && selectedProject.gallery.length > 0) {
             selectedProject.gallery.forEach(file => {
                 formData.append('gallery', file);
             });
         }

         const res = await api.post('/projects', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
         });

         if (res.data.success) {
            setProjects([res.data.data, ...projects]);
            addLog(`Deployment Successful: ${selectedProject.title} is now active.`);
         }
      }
    } catch (error) {
      console.error('Failed to deploy project:', error);
      addLog(`[ERROR] Deployment failed for: ${selectedProject.title}`);
    }
    
    setIsEditingProject(false);
    setSelectedProject(null);
  };

  return (
    <motion.div
      key="portfolio"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-7xl mx-auto space-y-6 h-full flex flex-col"
    >
      {!isEditingProject ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Project Architecture (Portfolio)</h2>
            <button 
              onClick={() => {
                setSelectedProject({ title: '', niche: '', tech: '', tags: [], description: '', image: '', link: '', gallery: [] });
                setIsEditingProject(true);
              }}
              className="px-4 py-2 bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30 rounded-lg font-bold uppercase tracking-wider text-sm transition-colors"
            >
              + New Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-8">
            {projects.map(project => (
              <div key={project.id} className="glass-card border border-white/10 bg-slate-900/40 rounded-xl overflow-hidden group">
                <div className="h-48 relative overflow-hidden bg-black border-b border-white/10">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-100" />
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/80 backdrop-blur rounded text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
                    {project.niche}
                  </div>
                </div>
                <div className="p-5 relative">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-xs font-mono text-slate-500 mb-4">{project.tech}</p>
                  
                  <div className="flex gap-2 flex-wrap mb-6">
                     {(project.tags || project.techStack || []).slice(0, 3).map(tag => (
                       <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono">
                         {tag}
                       </span>
                     ))}
                  </div>

                  <button 
                    onClick={() => { setSelectedProject(project); setIsEditingProject(true); }}
                    className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded uppercase text-xs font-bold tracking-widest text-slate-300 transition-colors"
                  >
                    Edit Blueprint
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="glass-card border border-white/10 bg-slate-900/80 rounded-xl p-4 sm:p-8 max-w-3xl mx-auto w-full relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary to-secondary" />
           
           <div className="flex justify-between items-center mb-6 sm:mb-8 border-b border-white/10 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wider">
                {selectedProject.id ? 'Edit Platform Blueprint' : 'Initialize New Platform'}
              </h2>
              <button 
                onClick={() => { setIsEditingProject(false); setSelectedProject(null); }}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
           </div>

           <form onSubmit={handleSaveProject} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Project Title</label>
                   <input required value={selectedProject.title} onChange={(e) => setSelectedProject({...selectedProject, title: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Target Niche</label>
                   <input required value={selectedProject.niche} onChange={(e) => setSelectedProject({...selectedProject, niche: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tech Stack Synopsis</label>
                 <input required value={selectedProject.tech} onChange={(e) => setSelectedProject({...selectedProject, tech: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm" placeholder="e.g. Next.js, Node, PostgreSQL" />
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tags (comma separated)</label>
                 <input value={selectedProject.tags?.join ? selectedProject.tags.join(', ') : selectedProject.tags} onChange={(e) => setSelectedProject({...selectedProject, tags: e.target.value.split(',').map(t => t.trim())})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm" placeholder="Enterprise, Analytics, Mobile" />
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Description</label>
                 <textarea required value={selectedProject.description} onChange={(e) => setSelectedProject({...selectedProject, description: e.target.value})} rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm resize-none" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Media Upload</label>
                   <input 
                     required={!selectedProject.id && !selectedProject.image} 
                     type="file" 
                     accept="image/*,video/*" 
                     onChange={(e) => setSelectedProject({...selectedProject, image: e.target.files[0]})} 
                     className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-1.5 text-white focus:outline-none focus:border-primary font-mono text-sm file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-bold file:uppercase file:bg-primary/20 file:text-primary cursor-pointer" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Link (Optional)</label>
                   <input value={selectedProject.link} onChange={(e) => setSelectedProject({...selectedProject, link: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary font-mono text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Additional Gallery Media</label>
                 <input 
                   type="file" 
                   accept="image/*,video/*" 
                   multiple
                   onChange={(e) => {
                     const filesAdmin = Array.from(e.target.files);
                     setSelectedProject({...selectedProject, gallery: filesAdmin});
                   }} 
                   className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-1.5 text-white focus:outline-none focus:border-primary font-mono text-sm file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-bold file:uppercase file:bg-primary/20 file:text-primary cursor-pointer" 
                 />
                 {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                   <div className="flex flex-wrap gap-2 mt-2">
                     {selectedProject.gallery.map((file, idx) => (
                       <span key={idx} className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5 truncate max-w-[150px]">
                         {typeof file === 'string' ? file.split('/').pop() : file.name}
                       </span>
                     ))}
                   </div>
                 )}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end">
                 <button type="submit" className="px-8 py-3 bg-primary text-white font-bold rounded-lg tracking-widest uppercase hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                    {selectedProject.id ? 'Save Architecture' : 'Deploy Architecture'}
                 </button>
              </div>
           </form>
        </div>
      )}
    </motion.div>
  );
};

export default Portfolio;
