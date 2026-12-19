import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { I18nProvider } from './contexts/I18nContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useLenis } from './hooks/useLenis';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { MonetizedOffers } from './sections/MonetizedOffers';
import { Skills } from './sections/Skills';
import { Portfolio } from './sections/Portfolio';
import { Approach } from './sections/Approach';
import { Footer } from './sections/Footer';
import { ClientMarquee } from './components/ClientMarquee';
import { ArchitectureConsole } from './components/ArchitectureConsole';
import { SovereignLoader } from './components/SovereignLoader';
import './App.css';

// Lazy load heavy page views to optimize initial bundle size & load speed
const ProjectsPage = lazy(() => import('./sections/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const AdminLogin = lazy(() => import('./sections/AdminLogin').then(module => ({ default: module.AdminLogin })));
const AdminDashboard = lazy(() => import('./sections/AdminDashboard').then(module => ({ default: module.AdminDashboard })));

// Grain Overlay Component
function GrainOverlay() {
  return <div className="grain-overlay" aria-hidden="true" />;
}

// Scroll Progress Indicator
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#c5a059]/70 to-[#e0c48f] z-[70]"
      style={{ width: `${progress}%` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: progress > 0 ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      aria-hidden="true"
    />
  );
}

// Main Page Component
function MainPage() {
  return (
    <main id="main" tabIndex={-1} className="relative w-full overflow-x-hidden bg-[#08090c] focus:outline-none">
      <Navigation />
      <Hero />
      <ClientMarquee />
      <Portfolio />
      <Approach />
      <Skills />
      <MonetizedOffers />
      <Footer />
    </main>
  );
}

// Protected Admin Route
function ProtectedAdminRoute() {
  const { user, isLoading } = useAuth();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#08090c] flex items-center justify-center">
        <motion.div
          className="w-10 h-10 border-2 border-[#c5a059] border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  if (!user && !isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard />;
}

// App Content with Router
function AppContent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/admin" element={<ProtectedAdminRoute />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ArchitectureConsole />
    </Router>
  );
}

// Main App
export function App() {
  useLenis(); // Connects Lenis smooth scroll to master GSAP ticker!

  // The intro loader only runs on the first visit of a session — no 3s tax on every navigation.
  const [hasLoaded, setHasLoaded] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('ss-intro-played') === '1';
  });

  useEffect(() => {
    document.title = 'Mohamed Slimani — Architecte logiciel & fondateur de Stepping Stones Agency';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Mohamed Slimani — architecte logiciel et fondateur de Stepping Stones Agency. Systèmes critiques, plateformes web haut de gamme, trading algorithmique et agents IA.'
      );
    }
  }, []);

  return (
    <I18nProvider>
      <AuthProvider>
        {/* Accessibility Skip Link */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-5 focus:py-2.5 focus:bg-[#c5a059] focus:text-[#17120a] focus:font-mono focus:text-xs focus:font-semibold focus:rounded-full focus:shadow-2xl focus:outline-none"
        >
          Passer au contenu principal
        </a>

        {/* Ambient texture */}
        <GrainOverlay />
        <ScrollProgress />

        {/* Intro loader (first visit only) */}
        {!hasLoaded && (
          <SovereignLoader
            onComplete={() => {
              sessionStorage.setItem('ss-intro-played', '1');
              setHasLoaded(true);
            }}
          />
        )}

        {/* Core Application View */}
        <Suspense fallback={
          <div className="min-h-screen bg-[#08090c] flex items-center justify-center">
            <div className="w-10 h-10 border border-[#c5a059]/30 border-t-[#c5a059] rounded-full animate-spin" />
          </div>
        }>
          <AppContent />
        </Suspense>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;
