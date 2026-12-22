import React from 'react';

/**
 * Skeleton layout for ArticleDetail — mirrors the article header and body structure.
 */
const ArticleDetailSkeleton = () => (
  <div className="max-w-3xl mx-auto px-6 animate-pulse">
    {/* Back link */}
    <div className="h-4 w-32 bg-slate-700/50 rounded mb-8" />

    {/* Meta: badge + read time + date */}
    <div className="flex items-center gap-3 mb-6 flex-wrap">
      <div className="h-5 w-24 bg-slate-700/60 rounded-full" />
      <div className="h-4 w-16 bg-slate-800/60 rounded" />
      <div className="h-4 w-24 bg-slate-800/50 rounded ml-auto" />
    </div>

    {/* Title */}
    <div className="space-y-3 mb-6">
      <div className="h-9 bg-slate-700/60 rounded w-full" />
      <div className="h-9 bg-slate-700/60 rounded w-5/6" />
      <div className="h-9 bg-slate-700/60 rounded w-3/4" />
    </div>

    {/* Excerpt */}
    <div className="space-y-2 mb-10">
      <div className="h-5 bg-slate-800/60 rounded w-full" />
      <div className="h-5 bg-slate-800/60 rounded w-4/5" />
    </div>

    {/* Divider */}
    <div className="h-px w-full bg-slate-800/60 my-10" />

    {/* Body paragraphs */}
    <div className="space-y-4">
      {[1, 0.9, 0.7, 1, 0.85, 0.6].map((w, i) => (
        <div key={i} className="h-4 bg-slate-800/50 rounded" style={{ width: `${w * 100}%` }} />
      ))}

      {/* Fake heading */}
      <div className="h-7 bg-slate-700/50 rounded w-1/2 mt-8" />

      {[1, 0.95, 0.8, 0.65].map((w, i) => (
        <div key={`b${i}`} className="h-4 bg-slate-800/50 rounded" style={{ width: `${w * 100}%` }} />
      ))}

      {/* Fake image */}
      <div className="h-56 w-full bg-slate-800/50 rounded-xl mt-6 mb-6" />

      {[1, 0.9, 0.75].map((w, i) => (
        <div key={`c${i}`} className="h-4 bg-slate-800/50 rounded" style={{ width: `${w * 100}%` }} />
      ))}
    </div>
  </div>
);

export default ArticleDetailSkeleton;
