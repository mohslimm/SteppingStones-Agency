import fs from 'fs';

const files = [
  'src/pages/Home.jsx',
  'src/pages/Services.jsx',
  'src/pages/Contact.jsx',
  'src/pages/Projects.jsx',
  'src/pages/ProjectDetail.jsx',
  'src/components/home/Hero.jsx',
  'src/components/home/BentoGrid.jsx',
  'src/components/common/LetsTalkModal.jsx',
  'src/components/layout/Navbar.jsx',
  'src/components/layout/Footer.jsx'
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  
  const replacements = [
    ['bg-slate-100/50 bg-slate-900/50', 'bg-slate-900/50'],
    ['bg-secondary/10 bg-secondary/20', 'bg-secondary/20'],
    ['bg-primary/5 bg-primary/5', 'bg-primary/5'],
    ['text-blue-600 text-blue-400', 'text-blue-400'],
    ['bg-emerald-500/10 bg-emerald-500/20', 'bg-emerald-500/20'],
    ['text-emerald-500 text-emerald-400', 'text-emerald-400'],
    ['bg-purple-500/10 bg-purple-500/20', 'bg-purple-500/20'],
    ['text-purple-500 text-purple-400', 'text-purple-400'],
    ['bg-slate-300 bg-slate-800', 'bg-slate-800'],
    ['border-slate-200 border-white/5', 'border-white/5'],
    ['border-slate-200 border-primary/20', 'border-primary/20'],
    ['border-slate-200 border-transparent', 'border-transparent'],
    ['shadow-slate-200/50 shadow-none', 'shadow-none'],
    ['bg-white bg-slate-800/40', 'bg-slate-800/40'],
    ['bg-white bg-slate-900/50', 'bg-slate-900/50'],
    ['bg-white bg-[#0a0a0a]', 'bg-[#0a0a0a]'],
    ['bg-white/80 bg-black/40', 'bg-black/40'],
    ['bg-slate-50 bg-[#050505]', 'bg-[#050505]'],
    ['bg-slate-50 bg-slate-900', 'bg-slate-900'],
    ['bg-slate-50 bg-black', 'bg-black'],
    ['text-slate-900 text-white', 'text-white'],
    ['text-slate-800 text-white', 'text-white'],
    ['text-slate-600 text-slate-400', 'text-slate-400'],
    ['text-slate-600 text-slate-300', 'text-slate-300'],
    ['border-slate-200 border-white/10', 'border-white/10'],
    ['border-slate-300 border-white/10', 'border-white/10'],
    ['hover:border-slate-300 hover:border-white/20', 'hover:border-white/20'],
    ['hover:border-slate-300 hover:border-secondary', 'hover:border-secondary'],
    ['hover:border-slate-300 border-white/5', 'border-white/5'],
    ['bg-white bg-transparent', 'bg-transparent'],
    ['bg-slate-50 text-slate-900', ''],
    ['shadow-slate-200/50', ''],
    ['border-slate-200', 'border-white/10'],
    ['bg-white/60 bg-black/40', 'bg-black/40'],
    ['bg-white/60 bg-black/60', 'bg-black/60'],
    ['text-slate-700 text-slate-300', 'text-slate-300'],
    ['text-slate-700 text-white', 'text-white'],
    ['hover:bg-slate-100 hover:bg-white/5', 'hover:bg-white/5'],
    ['bg-white/5 text-slate-500 text-slate-400', 'bg-white/5 text-slate-400'],
    ['text-slate-500 text-slate-400', 'text-slate-400'],
    ['placeholder-slate-400 placeholder-slate-600', 'placeholder-slate-400'],
    ['placeholder-slate-400 placeholder-slate-500', 'placeholder-slate-500']
  ];

  replacements.forEach(([find, replace]) => {
    // Regex escape
    const escapedFind = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escapedFind, 'g');
    content = content.replace(regex, replace);
  });

  // Clean up double spaces created by removals
  content = content.replace(/ +/g, ' ');

  fs.writeFileSync(file, content);
  console.log('Fixed', file);
});
