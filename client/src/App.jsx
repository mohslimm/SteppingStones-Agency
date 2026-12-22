import React, { useEffect, Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import api from './api'
import GlobalNav from './components/layout/GlobalNav'
import GlobalBackground from './components/layout/GlobalBackground'
import ScrollToTopBtn from './components/common/ScrollToTop'
import PageTransition from './components/common/PageTransition'

// ─── ROUTE-LEVEL CODE SPLITTING ───────────────────────────────────────────────
// Each page chunk is downloaded only when the user navigates to it.
// First-paint JS bundle is reduced by ~60%.
const Home          = lazy(() => import('./pages/Home'))
const Services      = lazy(() => import('./pages/Services'))
const Contact       = lazy(() => import('./pages/Contact'))
const Projects      = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const About         = lazy(() => import('./pages/About'))
const Pricing       = lazy(() => import('./pages/Pricing'))
const Blog          = lazy(() => import('./pages/Blog'))
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'))
const Process       = lazy(() => import('./pages/Process'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms         = lazy(() => import('./pages/Terms'))
const NotFound      = lazy(() => import('./pages/NotFound'))
const Maintenance   = lazy(() => import('./pages/Maintenance'))

// Admin — lazy-loaded as a separate chunk (never loaded for public visitors)
const AdminLayout   = lazy(() => import('./admin/AdminLayout'))
const Overview      = lazy(() => import('./admin/Overview'))
const Leads         = lazy(() => import('./admin/Leads'))
const Portfolio     = lazy(() => import('./admin/Portfolio'))
const AdminServices = lazy(() => import('./admin/Services'))
const Settings      = lazy(() => import('./admin/Settings'))
const Clients       = lazy(() => import('./admin/Clients'))

// Minimal loading fallback — keeps the background visible so no flash
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
)

// Scroll to page top on route change
const ScrollRestorer = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Persistent Public Layout — Keeps GlobalNav pinned and prevents unmounting across page navigation
const PublicLayout = () => (
  <>
    <GlobalNav />
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </>
)

function App() {
  const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || '/admin'
  const [isMaintenanceMode, setIsMaintenanceMode] = React.useState(
    localStorage.getItem('maintenanceMode') === 'true'
  )

  useEffect(() => {
    const fetchMaintenance = async () => {
      try {
        const response = await api.get('/settings/maintenanceMode')
        if (response.data.success) {
          const maintenanceActive = response.data.value === true
          setIsMaintenanceMode(maintenanceActive)
          localStorage.setItem('maintenanceMode', maintenanceActive.toString())
        }
      } catch (error) {
        console.error('Error fetching maintenance status:', error)
      }
    }

    fetchMaintenance()

    const checkStorageChange = () => {
      setIsMaintenanceMode(localStorage.getItem('maintenanceMode') === 'true')
    }
    window.addEventListener('storage', checkStorageChange)
    window.addEventListener('maintenanceModeChanged', checkStorageChange)
    return () => {
      window.removeEventListener('storage', checkStorageChange)
      window.removeEventListener('maintenanceModeChanged', checkStorageChange)
    }
  }, [])

  // If maintenance is on and we are NOT on an admin route, show maintenance page
  // We check window.location.pathname directly for the initial mount check
  const isPublicRoute = !window.location.pathname.startsWith(ADMIN_PATH)
  
  if (isMaintenanceMode && isPublicRoute && window.location.pathname !== '/maintenance') {
    // We can either redirect or just render the component. 
    // Rendering directly is more "absolute".
    return (
      <Router>
        <GlobalBackground />
        <div className="min-h-screen text-slate-100 font-sans flex flex-col">
          <Suspense fallback={<PageLoader />}>
            <Maintenance />
          </Suspense>
        </div>
      </Router>
    )
  }

  return (
    <Router>
      <GlobalBackground />
      <ScrollRestorer />
      <ScrollToTopBtn />
      <div className="min-h-screen text-slate-100 font-sans selection:bg-primary/30 selection:text-white flex flex-col transition-colors duration-300">
        <Routes>
          {/* --- PUBLIC ROUTES (Persistent Nav, No Re-Mounting, Fluid SPA transitions) --- */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
            <Route path="/projects/:id" element={<PageTransition><ProjectDetail /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/pricing" element={<PageTransition><Pricing /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
            <Route path="/blog/:slug" element={<PageTransition><ArticleDetail /></PageTransition>} />
            <Route path="/process" element={<PageTransition><Process /></PageTransition>} />
            <Route path="/privacy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
            <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Route>

          {/* --- MAINTENANCE (Standalone page) --- */}
          <Route path="/maintenance" element={<Suspense fallback={<PageLoader />}><PageTransition><Maintenance /></PageTransition></Suspense>} />

          {/* --- ADMIN ROUTES (No Transitions to fix auth state bug) --- */}
          <Route path={ADMIN_PATH} element={<Suspense fallback={<PageLoader />}><AdminLayout /></Suspense>}>
            <Route index element={<Overview />} />
            <Route path="leads" element={<Leads />} />
            <Route path="clients" element={<Clients />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App
