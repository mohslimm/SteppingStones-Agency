import React from 'react';

/**
 * Full-page skeleton for ProjectDetail while the API fetch is in progress.
 * Replaces the old spinner with a content-aware shimmer.
 */
const ProjectDetailSkeleton = () => (
  <>
    <main className="min-h-screen bg-transparent animate-pulse">
      {/* Hero */}
      <div className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Back link */}
          <div className="h-4 w-28 bg-slate-700/50 rounded mb-8" />

          {/* Badges row */}
          <div className="flex gap-3 mb-6">
            <div className="h-6 w-24 bg-slate-700/50 rounded-full" />
            <div className="h-6 w-16 bg-slate-800/50 rounded-full" />
            <div className="h-6 w-20 bg-slate-800/50 rounded-full" />
          </div>

          {/* Title */}
          <div className="space-y-4 mb-10">
            <div className="h-12 bg-slate-700/50 rounded w-3/4" />
            <div className="h-12 bg-slate-700/50 rounded w-1/2" />
          </div>

          {/* Mission card */}
          <div className="max-w-3xl bg-black/40 rounded-xl p-6 border-l-4 border-slate-700/60 space-y-2">
            <div className="h-3 w-24 bg-slate-700/60 rounded" />
            <div className="h-5 bg-slate-700/50 rounded w-full" />
            <div className="h-5 bg-slate-700/50 rounded w-5/6" />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left: Architecture */}
          <div className="lg:col-span-8 space-y-6">
            <div className="h-8 w-56 bg-slate-700/50 rounded mb-8" />
            {[1, 0.9, 0.8].map((_, i) => (
              <div key={i} className="flex items-start gap-4 p-6 rounded-xl border border-white/5 bg-slate-900/40">
                <div className="w-8 h-8 rounded-full bg-slate-700/50 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-700/50 rounded w-full" />
                  <div className="h-4 bg-slate-700/50 rounded w-4/5" />
                </div>
              </div>
            ))}

            {/* Gallery placeholder */}
            <div className="mt-16 space-y-4">
              <div className="h-7 w-40 bg-slate-700/50 rounded mb-6" />
              <div className="h-56 bg-slate-800/50 rounded-xl" />
              <div className="h-56 bg-slate-800/50 rounded-xl" />
            </div>
          </div>

          {/* Right: Stack sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-black/40 rounded-xl p-6 border border-white/10 space-y-4">
              <div className="h-5 w-32 bg-slate-700/50 rounded mb-4" />
              {[1, 0.8, 0.9, 0.7, 0.85].map((_, i) => (
                <div key={i} className="h-4 bg-slate-800/60 rounded w-3/4" />
              ))}
            </div>

            {/* Status badge */}
            <div className="rounded-2xl bg-black/40 border border-emerald-500/20 p-8 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-800/60" />
              <div className="h-3 w-24 bg-slate-700/50 rounded" />
              <div className="h-5 w-36 bg-slate-700/50 rounded" />
            </div>
          </div>
        </div>
      </div>
    </main>
  </>
);

export default ProjectDetailSkeleton;
