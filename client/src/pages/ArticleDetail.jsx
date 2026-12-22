import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Share2, Twitter, Linkedin, Facebook, Cpu, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import Footer from '../components/layout/Footer';
import useSEO from '../hooks/useSEO';
import ArticleDetailSkeleton from '../components/common/ArticleDetailSkeleton';

// Reusing same posts array for mock data
const posts = [
  {
    id: 1,
    slug: 'why-most-agency-websites-are-slow',
    title: 'Why Most Agency Websites Are Slow (And How We Fix It)',
    excerpt: 'Core Web Vitals aren\'t just a Google ranking signal — they\'re a direct measure of revenue lost per second.',
    category: 'Performance',
    readTime: '6 min',
    date: 'Feb 28, 2026',
    gradient: 'from-amber-500 to-orange-600',
    content: `
      <p>Welcome to the deep dive on performance engineering. Most agency portfolios load like 1999 Flash websites, hidden behind modern JS frameworks. Let's fix that.</p>
      <h2>The 3-Second Rule is Dead</h2>
      <p>Modern users don't wait 3 seconds. They wait 1.2 seconds. Here is why your <strong>Total Blocking Time</strong> is destroying your conversion rate.</p>
      <img src="/gallery-1.jpg" alt="Performance Graph" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <h3>The Architecture Shift</h3>
      <p>We migrated from standard React SPA to hybrid ISR using Vite and backend edge caching. Notice how the largest contentful paint (LCP) dropped by 60%.</p>
      <img src="/gallery-2.jpg" alt="Architecture Diagram" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <p>By splitting our API and using a CDN for media, we ensure that images are optimized at the edge before hitting the client device, keeping bandwidth lean and fast.</p>
    `
  },
  {
    id: 2,
    slug: 'mern-vs-next-when-to-use-what',
    title: 'MERN vs Next.js: When to Use What (A Production Engineer\'s Take)',
    excerpt: 'The marketing battle between frameworks ignores the real engineering question: what does your data model actually demand?',
    category: 'Architecture',
    readTime: '9 min',
    date: 'Feb 20, 2026',
    gradient: 'from-cyan-500 to-blue-600',
    content: `
      <p>We build in MERN. We build in Next.js. Here is exactly how we decide which stack gets the green light for a client project.</p>
      <h2>The Case for MERN</h2>
      <p>If you are building an interactive dashboard behind an auth wall, SEO does not matter. State management and rapid component re-rendering is king.</p>
      <img src="/gallery-3.jpg" alt="MERN Architecture" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <h3>The Case for Next.js</h3>
      <p>If you are building an e-commerce platform or a public editorial site, SSR/SSG is non-negotiable. It's about how raw HTML reaches the browser.</p>
      <img src="/gallery-4.jpg" alt="Next.js Hydration" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <p>Always align your architecture with your business goals, not just developers' preferences.</p>
    `
  },
  {
    id: 3,
    slug: 'building-bots-that-scale',
    title: 'Building Automation Bots That Don\'t Break at 10K Events/Day',
    excerpt: 'Most ChatGPT-wrapper bots fail in production within a week. Here\'s our resilient, observable architecture pattern.',
    category: 'Automation',
    readTime: '11 min',
    date: 'Feb 14, 2026',
    gradient: 'from-violet-500 to-purple-700',
    content: `
      <p>Connecting OpenAI to a webhook is a weekend project. Engineering a bot that handles rate limits, vector search degradation, and context-window bloat is what we do.</p>
      <h2>The Event Bus Architecture</h2>
      <p>Synchronous HTTP calls will bottleneck your bot during sudden traffic spikes. Here is our asynchronous worker-queue layout using Redis and Node.js.</p>
      <img src="/gallery-5.jpg" alt="Event Bus Diagram" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <h3>RAG (Retrieval-Augmented Generation) Optimization</h3>
      <p>Instead of passing 5 pages of context to the LLM, use a highly optimized MongoDB Atlas Vector Search index to return only the most relevant 3 paragraphs.</p>
      <img src="/gallery-6.jpg" alt="Vector Search" style="width: 100%; border-radius: 12px; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1);" />
      <p>This lowers infrastructure costs and decreases latency per inference request.</p>
    `
  }
];

const ArticleDetail = () => {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug) || posts[0];
  const [isLoading, setIsLoading] = useState(true);

  useSEO({
    title: post.title,
    description: post.excerpt,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(t);
  }, [slug]);

  if (isLoading) {
    return (
      <>
        <main className="flex-1 relative overflow-hidden bg-[#050508] min-h-screen text-slate-100 pb-20 pt-32 md:pt-40">
          <ArticleDetailSkeleton />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* Article Header */}
      <main className="flex-1 relative overflow-hidden bg-[#050508] min-h-screen text-slate-100 pb-20 pt-32 md:pt-40">
        <article className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-mono text-cyan-500 hover:text-cyan-400 mb-8 transition-colors">
            <ArrowLeft size={14} /> <span>Return to Engineering Dispatch</span>
          </Link>

          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6 flex-wrap font-mono">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 uppercase tracking-wider">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Clock size={13} className="text-cyan-400" /> {post.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-slate-500 text-xs ml-auto">
                <Calendar size={13} /> {post.date}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white leading-[1.15] mb-4 sm:mb-6 uppercase tracking-tight break-words">
              {post.title}
            </h1>
            
            <p className="text-base sm:text-lg text-slate-400 font-mono leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[0.68rem] text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>PEER-REVIEWED ARCHITECTURAL PATTERN</span>
              </div>
              <span className="text-cyan-400">BY SENIOR SYSTEMS ARCHITECT</span>
            </div>
          </header>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent my-10" />

          {/* Render HTML content */}
          <div 
            className="prose prose-invert prose-lg max-w-none 
              prose-headings:font-black prose-headings:text-white prose-headings:uppercase prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-xl prose-h3:text-cyan-300 prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-slate-300 prose-p:leading-relaxed prose-p:font-mono prose-p:text-sm
              prose-strong:text-white
              prose-a:text-cyan-400 hover:prose-a:text-cyan-300
              prose-img:rounded-2xl prose-img:border prose-img:border-white/10 prose-img:shadow-2xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

          {/* Social Share */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-white/10 bg-[#07080e] rounded-2xl p-5 sm:p-6 font-mono text-xs">
            <div className="flex items-center gap-2 text-white font-bold uppercase tracking-wider">
              <Share2 size={16} className="text-cyan-400" />
              <span>Share Technical Paper</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-300 hover:text-white text-xs cursor-pointer">Twitter</button>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-300 hover:text-white text-xs cursor-pointer">LinkedIn</button>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-300 hover:text-white text-xs cursor-pointer">Reddit</button>
            </div>
          </div>

          {/* Engineering Bridge CTA Card */}
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-cyan-950/20 via-black to-[#07080e] border border-cyan-400/40 p-8 sm:p-10 text-center relative overflow-hidden shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 mx-auto mb-4">
              <Cpu size={22} />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-2">
              Ready to Implement This Architecture?
            </h3>
            <p className="text-slate-400 font-mono text-xs max-w-md mx-auto leading-relaxed mb-6">
              Connect directly with our senior systems architects to evaluate and deploy this pattern into your production stack.
            </p>
            <div className="flex flex-wrap justify-center gap-3 font-mono text-xs">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,212,255,0.4)] cursor-pointer"
              >
                <span>Initiate Intake</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/pricing"
                className="px-6 py-3 rounded-xl border border-white/20 hover:border-cyan-400 text-white uppercase tracking-wider transition-colors cursor-pointer bg-white/[0.02]"
              >
                <span>Calculate Scope</span>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default ArticleDetail;
