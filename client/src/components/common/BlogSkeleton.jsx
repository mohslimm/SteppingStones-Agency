import React from 'react';
// cc
/**
 * Skeleton card shimmer for the Blog page while data loads.
 * Mirrors the layout of PostCard.
 */
const BlogSkeleton = ({ featured = false }) => (
  <div
    className={`rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden flex flex-col animate-pulse ${featured ? 'md:col-span-2 md:flex-row' : ''
      }`}
  >
    {/* Accent bar */}
    <div className={`h-1 w-full bg-slate-700/60 shrink-0 ${featured ? 'md:h-auto md:w-1.5' : ''}`} />

    <div className={`p-7 flex flex-col flex-1 ${featured ? 'md:p-10' : ''}`}>
      {/* Meta row: category badge + read time + date */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-5 w-20 bg-slate-700/60 rounded-full" />
        <div className="h-4 w-14 bg-slate-800/70 rounded" />
        <div className="h-4 w-20 bg-slate-800/50 rounded ml-auto" />
      </div>

      {/* Title */}
      <div className={`space-y-2 mb-3 ${featured ? 'w-3/4' : 'w-full'}`}>
        <div className="h-5 bg-slate-700/60 rounded w-full" />
        <div className="h-5 bg-slate-700/60 rounded w-4/5" />
        {featured && <div className="h-5 bg-slate-700/60 rounded w-3/5" />}
      </div>

      {/* Excerpt */}
      <div className="space-y-2 flex-1 mb-6">
        <div className="h-3.5 bg-slate-800/60 rounded w-full" />
        <div className="h-3.5 bg-slate-800/60 rounded w-full" />
        <div className="h-3.5 bg-slate-800/60 rounded w-2/3" />
      </div>

      {/* CTA */}
      <div className="h-4 w-24 bg-slate-700/50 rounded" />
    </div>
  </div>
);

export default BlogSkeleton;
