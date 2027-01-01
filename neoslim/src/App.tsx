import { useState, useEffect, lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { I18nProvider, useI18n } from './contexts/I18nContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useLenis } from './hooks/useLenis';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { ClientMarquee } from './components/ClientMarquee';
import { ArchitectureConsole } from './components/ArchitectureConsole';
import { PageHeader } from './components/PageHeader';
import './App.css';

// Lazy load heavy pages & sections
const Portfolio = lazy(() => import('./sections/Portfolio').then((m) => ({ default: m.Portfolio })));
const Approach = lazy(() => import('./sections/Approach').then((m) => ({ default: m.Approach })));
const Skills = lazy(() => import('./sections/Skills').then((m) => ({ default: m.Skills })));
const ScopeSchematic = lazy(() => import('./sections/ScopeSchematic').then((m) => ({ default: m.ScopeSchematic })));
const MonetizedOffers = lazy(() => import('./sections/MonetizedOffers').then((m) => ({ default: m.MonetizedOffers })));
const ContactPage = lazy(() => import('./sections/ContactPage').then((m) => ({ default: m.ContactPage })));
const Footer = lazy(() => import('./sections/Footer').then((m) => ({ default: m.Footer })));
const ProjectsPage = lazy(() => import('./sections/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const AdminLogin = lazy(() => import('./sections/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminDashboard = lazy(() => import('./sections/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));

// GPU-composited Scroll Progress Indicator
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#c5a059]/70 to-[#e0c48f] z-[70]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

// Reset scroll on every route transition
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-[#08090c] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#08090c]">
      <Navigation />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}

// Clean Multi-Page Hub on Home (replaces endless one-page scroll)
function HomeHubDirectory() {
  const { language } = useI18n();
  const isFr = language === 'fr';

  const pages = [
    {
      to: '/simulator',
      icon: Cpu,
      tag: '01 // INTERACTIF',
      titleFr: 'Simulateur & Pipeline IA',
      titleEn: 'Scope & Pipeline Simulator',
      descFr: 'Inspectez notre flux événementiel et composez votre architecture brique par brique.',
      descEn: 'Inspect our event-driven pipeline and size your infrastructure clusters live.',
    },
    {
      to: '/approach',
      icon: Compass,
      tag: '02 // MÉTHODE',
      titleFr: 'Approche d’Ingénierie',
      titleEn: 'Engineering Approach',
      descFr: 'Architecture avant interface, budgets de performance et rigueur de livraison.',
      descEn: 'Architecture before interface, performance budgets, and deterministic delivery.',
    },
    {
      to: '/skills',
      icon: Layers,
      tag: '03 // STACK',
      titleFr: 'Expertise Technique',
      titleEn: 'Technical Stack',
      descFr: 'React 19, TypeScript strict, Node/FastAPI, Docker, n8n et systèmes MT5.',
      descEn: 'React 19, strict TypeScript, Node/FastAPI, Docker, n8n, and MT5 systems.',
    },
    {
      to: '/offers',
      icon: Sparkles,
      tag: '04 // FORMULES',
      titleFr: 'Offres & Retainers',
      titleEn: 'Packages & Retainers',
      descFr: 'Forfaits clé en main, délais garantis et contrats d’exploitation continue.',
      descEn: 'Turnkey productized packages, clear timelines, and ongoing engineering retainers.',
    },
  ] as const;

  return (
    <section className="border-t border-white/[0.06] bg-[#08090c] py-20 md:py-24">
      <div className="page-shell">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-2">{isFr ? 'Explorer le site' : 'Explore the site'}</p>
            <h2 className="section-title text-balance">
              {isFr ? 'Chaque domaine a sa ' : 'Dedicated pages for '}
              <span className="font-serif font-normal italic text-[#c5a059]">
                {isFr ? 'page dédiée' : 'every discipline'}
              </span>
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#e0c48f] hover:underline"
          >
            {isFr ? 'Démarrer un brief →' : 'Start a brief →'}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pages.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-6 transition-all hover:border-[#c5a059]/45"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c5a059]/25 bg-[#c5a059]/10 text-[#e0c48f]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#8f8d86]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-semibold text-[#edeae4] group-hover:text-[#e0c48f]">
                    {isFr ? item.titleFr : item.titleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a8a59d]">
                    {isFr ? item.descFr : item.descEn}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#c5a059]">
                  {isFr ? 'Ouvrir la page' : 'Open page'}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <ClientMarquee />
      <Portfolio />
      <HomeHubDirectory />
    </SiteLayout>
  );
}

function ApproachPage() {
  const { language } = useI18n();
  const isFr = language === 'fr';
  return (
    <SiteLayout>
      <PageHeader
        eyebrow={isFr ? 'Méthode & Principes' : 'Method & Principles'}
        title={isFr ? 'Comment je' : 'How I'}
        accent={isFr ? 'travaille' : 'work'}
        description={
          isFr
            ? 'Une discipline d’architecture appliquée à chaque système : modélisation stricte, mesure continue et design intentionnel.'
            : 'An engineering discipline applied to every system: strict modeling, continuous measurement, and intentional design.'
        }
      />
      <Approach />
    </SiteLayout>
  );
}

function SkillsPage() {
  const { language } = useI18n();
  const isFr = language === 'fr';
  return (
    <SiteLayout>
      <PageHeader
        eyebrow={isFr ? 'Compétences & Stack' : 'Skills & Stack'}
        title={isFr ? 'Expertise' : 'Technical'}
        accent={isFr ? 'technique' : 'arsenal'}
        description={
          isFr
            ? 'Des fondations éprouvées pour livrer des plateformes web, SaaS, backends critiques et pipelines IA autonomes.'
            : 'Battle-tested foundations for shipping web platforms, SaaS products, critical backends, and autonomous AI pipelines.'
        }
      />
      <Skills />
    </SiteLayout>
  );
}

function SimulatorPage() {
  const { language } = useI18n();
  const isFr = language === 'fr';
  return (
    <SiteLayout>
      <PageHeader
        eyebrow={isFr ? 'Architecture Interactive' : 'Interactive Architecture'}
        title={isFr ? 'Simulateur de' : 'Scope'}
        accent={isFr ? 'périmètre' : 'simulator'}
        description={
          isFr
            ? 'Inspectez notre pipeline événementiel et activez les briques d’infrastructure pour estimer votre projet en direct.'
            : 'Inspect our event-driven pipeline and toggle infrastructure clusters to size your project live.'
        }
      />
      <ScopeSchematic />
    </SiteLayout>
  );
}

function OffersPage() {
  const { language } = useI18n();
  const isFr = language === 'fr';
  return (
    <SiteLayout>
      <PageHeader
        eyebrow={isFr ? 'Offres & Tarifs' : 'Packages & Pricing'}
        title={isFr ? 'Formules' : 'Turnkey'}
        accent={isFr ? 'clé en main' : 'packages'}
        description={
          isFr
            ? 'Des engagements forfaitaires clairs, des délais définis et un niveau d’exécution sans compromis.'
            : 'Clear flat-fee engagements, defined timelines, and uncompromising execution.'
        }
      />
      <MonetizedOffers />
    </SiteLayout>
  );
}

function ContactRoutePage() {
  return (
    <SiteLayout>
      <ContactPage />
    </SiteLayout>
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

function AppContent() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectsPage />} />
          <Route path="/projets" element={<ProjectsPage />} />
          <Route path="/projets/:id" element={<ProjectsPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/approche" element={<ApproachPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/expertise" element={<SkillsPage />} />
          <Route path="/simulator" element={<SimulatorPage />} />
          <Route path="/simulateur" element={<SimulatorPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/offres" element={<OffersPage />} />
          <Route path="/contact" element={<ContactRoutePage />} />
          <Route path="/admin" element={<ProtectedAdminRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <ArchitectureConsole />
    </Router>
  );
}

export function App() {
  useLenis();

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
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <AuthProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#c5a059] focus:text-[#17120a] focus:rounded-lg focus:font-mono focus:text-xs"
          >
            Aller au contenu principal
          </a>
          <ScrollProgress />
          <AppContent />
        </AuthProvider>
      </I18nProvider>
    </MotionConfig>
  );
}

export default App;
