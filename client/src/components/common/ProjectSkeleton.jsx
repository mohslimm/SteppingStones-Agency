import React from 'react';

/**
 * Skeleton card shimmer for the Projects page while data loads.
 * Render an array of these instead of a spinner.
 */
const ProjectSkeleton = () => (
  <div className="rounded-xl overflow-hidden border border-white/5 bg-black/40 animate-pulse">
    {/* Image placeholder */}
    <div className="aspect-video bg-slate-800/60" />
    {/* Content */}
    <div className="p-6 space-y-3">
      {/* Badge */}
      <div className="h-5 w-20 bg-slate-700/60 rounded-full" />
      {/* Title */}
      <div className="h-5 w-3/4 bg-slate-700/60 rounded" />
      {/* Tags */}
      <div className="flex gap-2 pt-1">
        <div className="h-4 w-14 bg-slate-800/80 rounded" />
        <div className="h-4 w-14 bg-slate-800/80 rounded" />
        <div className="h-4 w-10 bg-slate-800/80 rounded" />
      </div>
      {/* Footer bar */}
      <div className="pt-3 border-t border-white/5">
        <div className="h-4 w-1/3 bg-slate-800/60 rounded" />
      </div>
    </div>
  </div>
);

export default ProjectSkeleton;
