import React, { Suspense } from 'react'
import useLenis from '../hooks/useLenis'
import Hero from '../components/home/Hero'
import CubeShowcase from '../components/home/CubeShowcase'
import useSEO from '../hooks/useSEO'
import { ArticlesPreview, ProjectsPreview } from '../components/home/HomePreviewSections'
import PricingTour from '../components/home/PricingTour'
import FooterSection from '../components/layout/Footer'

const PageLoader = () => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--void-black)' }}>
    <div style={{ width: '2rem', height: '2rem', borderRadius: '999px', border: '2px solid var(--neon-cyan)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
)

const Home = () => {
  useLenis()
  useSEO({
    title: 'Stepping Stones | Web Apps, SaaS & Automations — Delivered in Weeks',
    description: 'Stepping Stones builds your custom web apps, SaaS, and automations. Modern stack, integrated AI, delivered in weeks.',
  });

  return (
    <main
      className="relative bg-[#050508] min-h-screen text-white overflow-x-hidden selection:bg-primary/30 selection:text-white flex flex-col"
    >
      {/* 1 — Hero uses inline styling for entrance, CSS animation in index.css */}
      <Hero />

      {/* 2 — Scroll-driven 3D Service Cube */}
      <Suspense fallback={<PageLoader />}>
        <CubeShowcase />
      </Suspense>

      {/* 3 — Projects Showcase / Deployments */}
      <ProjectsPreview />

      {/* 4 — Pricing Plans (light-blue section) */}
      <PricingTour />

      {/* 6 — Articles / Blog preview */}
      <ArticlesPreview />

      {/* 7 — Cinematic Footer */}
      <FooterSection />
    </main>
  )
}

export default Home
