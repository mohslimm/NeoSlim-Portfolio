import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, ArrowUpRight, X, Globe, Search, ShieldCheck, Zap } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { useProjectStore } from '../stores/useProjectStore';
import type { ProjectCategory } from '../data/projectsData';
import { playClick, playChime, playSubtleThud } from '../lib/soundFx';
import { SovereignBrandMark } from '../components/SovereignBrandMark';
import { categoryLabel } from '../lib/labels';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface UnifiedProject {
  id: string;
  title: string;
  description: string;
  image: string;
  category: ProjectCategory;
  antigravityScore: number;
  year: string;
  tags: string[];
  fullDescription: string;
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  gallery?: string[];
  tagline?: string;
  keyAchievement?: string;
  isNichePack?: boolean;
  nicheSector?: string;
  location?: string;
}

export function ProjectsPage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { t, language, toggleLanguage } = useI18n();
  
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'videos'>('videos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);
  const [showModalVideo, setShowModalVideo] = useState(false);

  useEffect(() => {
    // Scroll to top on page mount
    window.scrollTo(0, 0);
  }, []);

  const projects = useProjectStore((s) => s.projects);

  const unifiedProjects: UnifiedProject[] = useMemo(() => projects.map((p) => ({
    id: p.id,
    title: p.title,
    description: language === 'fr' ? p.descriptionFr : p.descriptionEn,
    image: p.image,
    category: p.category,
    antigravityScore: p.antigravityScore,
    year: p.year,
    tags: p.tags,
    fullDescription: language === 'fr' ? p.fullDescriptionFr : p.fullDescriptionEn,
    githubUrl: p.githubUrl,
    demoUrl: p.demoUrl,
    videoUrl: p.videoUrl,
    gallery: p.gallery,
    tagline: language === 'fr' ? p.taglineFr : p.taglineEn,
    keyAchievement: language === 'fr' ? p.keyAchievementFr : p.keyAchievementEn,
    isNichePack: p.isNichePack,
    nicheSector: p.nicheSector,
    location: p.location,
  })), [language]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return unifiedProjects.filter((p) => {
      const matchesCategory =
        activeFilter === 'all' ||
        (activeFilter === 'videos' ? Boolean(p.videoUrl) : p.category === activeFilter);
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        (p.location && p.location.toLowerCase().includes(q)) ||
        (p.nicheSector && p.nicheSector.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [unifiedProjects, activeFilter, searchQuery]);

  const activeProject = unifiedProjects.find((p) => {
    if (p.id === id) return true;
    if (id === '7' && p.id === 'stonelink') return true;
    if (id === '8' && p.id === 'nexus-horizon') return true;
    if (id === '9' && p.id === 'tropicalboat') return true;
    if (id === '1' && p.id === 'anis-phone') return true;
    if (id === '2' && p.id === 'kachef') return true;
    if (id === '3' && p.id === 'resortos') return true;
    if (id === '4' && p.id === 'commercia') return true;
    if (id === '5' && p.id === 'autoshine-pro') return true;
    if (id === '6' && p.id === 'parfait-voyage') return true;
    return false;
  });

  const modalDisplayImage = selectedGalleryImg || activeProject?.image || '';

  const filters: { key: ProjectCategory | 'videos'; label: string }[] = [
    { key: 'videos', label: language === 'fr' ? 'Démos Vidéo (11)' : 'Video Demos (11)' },
    { key: 'all', label: language === 'fr' ? `Tous (${unifiedProjects.length})` : `All (${unifiedProjects.length})` },
    { key: 'development', label: language === 'fr' ? 'Développement SaaS' : 'SaaS Development' },
    { key: 'productivity', label: language === 'fr' ? 'Systèmes ERP' : 'ERP Systems' },
    { key: 'design', label: language === 'fr' ? 'Design & Audits' : 'Design & Audits' },
    { key: 'niches', label: language === 'fr' ? 'Pack Niches Stepping Stones (13)' : 'Stepping Stones Niche Pack (13)' },
  ];

  // Close modal callback
  const handleCloseModal = useCallback(() => {
    playClick();
    setShowModalVideo(false);
    setSelectedGalleryImg(null);
    navigate('/projects');
  }, [navigate]);

  // Sound effect on modal open
  useEffect(() => {
    if (id && activeProject) {
      playSubtleThud();
    }
  }, [id, activeProject]);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && id) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [id, handleCloseModal]);

  // Prevent background page scroll (including Lenis) when modal is open
  useEffect(() => {
    if (id) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-[#08090c] text-[#edeae4] relative">
      {/* Subtle architectural ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-48 left-1/4 w-[640px] h-[640px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(197, 160, 89, 0.07) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[520px] h-[520px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(197, 160, 89, 0.04) 0%, transparent 70%)' }}
        />
      </div>

      {/* STICKY TOP BAR (Fixe au top) */}
      <header className="sticky top-0 z-40 bg-[#08090c]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              onClick={playClick}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-[#c3c0b8] hover:text-white hover:border-[#c5a059]/50 transition-all group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform text-[#c5a059]" />
              <span className="hidden sm:inline">{t('portfolio.backToHome') as string}</span>
            </Link>
            <Link to="/" onClick={playClick} className="flex items-center">
              <SovereignBrandMark size="sm" />
            </Link>
          </div>

          {/* Inline Category Pills */}
          <nav
            className="order-3 -mx-1 flex w-full items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 pt-1 lg:order-none lg:mx-0 lg:w-auto lg:py-0.5"
            aria-label="Filtres projets"
          >
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => {
                  playClick();
                  setActiveFilter(filter.key);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all border ${
                  activeFilter === filter.key
                    ? 'bg-[#c5a059] text-[#17120a] font-bold border-[#c5a059] shadow-[0_0_16px_rgba(197,160,89,0.32)]'
                    : 'bg-white/[0.03] border-white/10 text-[#c3c0b8] hover:border-[#c5a059]/40 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </nav>

          {/* Compact Search + Lang */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-44 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'fr' ? 'Rechercher...' : 'Search...'}
                className="w-full pl-8 pr-7 py-1.5 rounded-full bg-white/[0.04] border border-white/10 focus:border-[#c5a059] text-xs font-mono text-[#edeae4] placeholder:text-[#85837c] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a8a59d] hover:text-white"
                  title="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              onClick={() => {
                playClick();
                toggleLanguage();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 hover:border-[#c5a059]/50 text-[#c3c0b8] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="font-semibold">{language.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="max-w-7xl mx-auto px-4 md:px-8 py-10 relative z-10 focus:outline-none">
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-4 border-b border-white/[0.07] pb-6">
          <div>
            <span className="mb-3 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#c5a059]">
              {language === 'fr' ? `Catalogue · ${filteredProjects.length} projets` : `Catalogue · ${filteredProjects.length} projects`}
            </span>
            <h1 className="section-title">
              {language === 'fr' ? 'Architectures & ' : 'Architectures & '}
              <span className="font-serif font-normal italic text-[#c5a059]">{language === 'fr' ? 'systèmes' : 'systems'}</span>
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#a8a59d]">
            {language === 'fr'
              ? 'Plateformes SaaS, agents IA et interfaces sur mesure. Chaque fiche ouvre le détail technique du projet.'
              : 'SaaS platforms, AI agents and custom interfaces. Each entry opens the technical detail of the project.'}
          </p>
        </div>

        {/* Decluttered Projects Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.length === 0 ? (
              <div className="col-span-full py-20 text-center text-[#a8a59d] font-mono text-sm">
                {t('portfolio.noProjects') as string}
              </div>
            ) : (
              filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: easeAntigravity, delay: Math.min(index * 0.03, 0.25) }}
                  className="group"
                >
                  <Link to={`/projects/${project.id}`} onClick={playClick} className="block h-full">
                    <div className="rounded-2xl overflow-hidden h-full flex flex-col bg-[#0b0d12] border border-white/[0.08] hover:border-[#c5a059]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(197,160,89,0.14)] transition-all duration-300">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#0b0d12]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-transparent to-transparent opacity-75" />

                        <span className="absolute top-3 right-3 z-10 font-mono text-[10px] text-[#c3c0b8] px-2.5 py-0.5 rounded-full bg-[#08090c]/75 border border-white/10 backdrop-blur-md">
                          {project.year}
                        </span>

                        {project.videoUrl && (
                          <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#17120a] px-2.5 py-1 rounded-full bg-[#c5a059] shadow-lg">
                            ▶ Démo Vidéo
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h2 className="mb-1.5 line-clamp-1 font-sans text-[16px] font-medium leading-snug tracking-tight text-[#edeae4] transition-colors group-hover:text-[#e0c48f]">
                            {project.title}
                          </h2>
                          <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-[#a8a59d]">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[10px] font-mono text-[#e0c48f]/90 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-[#c3c0b8] group-hover:text-[#c5a059] transition-colors">
                            <span>{language === 'fr' ? 'Ouvrir' : 'Open'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Dynamic Project Details Modal Overlay */}
      <AnimatePresence>
        {id && activeProject && (
          <motion.div
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            {/* Modal Container */}
            <motion.div
              data-lenis-prevent
              className="rounded-3xl w-full max-w-5xl max-h-[90vh] bg-[#08090c] border border-[#c5a059]/35 overflow-hidden relative shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(197,160,89,0.15)] flex flex-col"
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ duration: 0.5, ease: easeAntigravity }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button overlay */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-30 p-2.5 rounded-full bg-[#08090c]/85 border border-white/10 hover:border-[#c5a059] text-[#f0ede8]/70 hover:text-[#f0ede8] transition-all"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 flex-1 overflow-y-auto md:overflow-hidden overscroll-contain">
                {/* Visual Section - 5cols */}
                <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-0 md:max-h-[90vh] overflow-hidden bg-[#0b0d12] flex items-center justify-center p-4 shrink-0">
                  {showModalVideo && activeProject.videoUrl ? (
                    <video src={activeProject.videoUrl} controls autoPlay playsInline className="w-full h-full object-contain rounded-xl z-20 relative" />
                  ) : (
                    <img
                      src={modalDisplayImage}
                      alt={activeProject.title}
                      className="w-full h-full object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#08090c] via-black/30 to-transparent z-10 pointer-events-none" />

                  {/* Left Bottom Badges */}
                  <div className={`absolute ${showModalVideo ? "top-6 right-6" : "bottom-6 left-6"} z-30 flex flex-wrap gap-2.5`}>
                    <span className="px-3.5 py-1.5 rounded-full bg-black/70 border border-white/10 font-mono text-xs text-[#f0ede8]/80 backdrop-blur-md">
                      {activeProject.year}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-black/70 border border-white/10 font-mono text-xs text-[#c5a059] backdrop-blur-md uppercase">
                      {categoryLabel(activeProject.category, language)}
                    </span>
                    {activeProject.videoUrl && (
                      <button
                        type="button"
                        onClick={() => { playClick(); setShowModalVideo((v) => !v); }}
                        className="px-3.5 py-1.5 rounded-full bg-[#c5a059] hover:bg-[#e8c77a] text-[#17120a] font-mono text-xs font-bold shadow-lg transition-colors"
                      >
                        {showModalVideo ? "Voir Capture" : "▶ Démo Vidéo"}
                      </button>
                    )}
                  </div>

                  {/* Gallery Thumbnails Strip */}
                  {activeProject.gallery && activeProject.gallery.length > 1 && (
                    <div className="absolute top-6 left-6 z-20 flex flex-wrap gap-2 max-w-[80%]">
                      {activeProject.gallery.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            playClick();
                            setSelectedGalleryImg(img);
                          }}
                          className={`w-11 h-11 rounded-lg overflow-hidden border transition-all ${
                            modalDisplayImage === img
                              ? 'border-[#c5a059] ring-2 ring-[#c5a059]/50 scale-105 shadow-lg'
                              : 'border-white/20 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Content Section - 7cols */}
                <div
                  data-lenis-prevent
                  className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between min-h-0 md:max-h-[90vh] md:overflow-y-auto overscroll-contain bg-[#0b0d12]/60"
                >
                  <div>
                    {/* Header score */}
                    <div className="flex items-center justify-between mb-4 pr-12 md:pr-16">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[#c5a059] uppercase tracking-wider block">
                          {categoryLabel(activeProject.category, language)}
                        </span>
                        {activeProject.isNichePack && (
                          <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#c5a059] bg-[#c5a059]/15 border border-[#c5a059]/30 rounded-full">
                            Stepping Stones Niche Pack
                          </span>
                        )}
                        {activeProject.location && (
                          <span className="text-xs text-[#f0ede8]/50 font-mono">
                            • {activeProject.location}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#08090c] border border-[#c5a059]/40 shrink-0">
                        <Star className="w-3.5 h-3.5 text-[#e8c77a] fill-[#e8c77a]" />
                        <span className="font-mono text-xs font-bold text-[#e8c77a]">
                          {t('portfolio.antigravityScore') as string} : {activeProject.antigravityScore}
                        </span>
                      </div>
                    </div>

                    <h2 className="mb-3 pr-12 font-sans text-2xl font-semibold tracking-tight text-[#f0ede8] md:pr-16 md:text-3xl">
                      {activeProject.title}
                    </h2>

                    {activeProject.tagline && (
                      <p className="mb-6 block font-serif text-sm font-normal italic leading-relaxed text-[#e8c77a] md:text-base">
                        {activeProject.tagline}
                      </p>
                    )}

                    <div className="space-y-6 mb-8">
                      <div>
                        <h4 className="text-xs uppercase font-mono text-[#c5a059] tracking-wider mb-2">Description</h4>
                        <p className="text-[#f0ede8]/80 text-sm md:text-base leading-relaxed font-light">
                          {activeProject.fullDescription}
                        </p>
                      </div>

                      {activeProject.keyAchievement && (
                        <div className="p-4 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/25 flex items-start gap-3">
                          <Star className="w-4 h-4 text-[#e8c77a] shrink-0 mt-0.5 fill-[#e8c77a]" />
                          <div>
                            <h5 className="text-[10px] uppercase font-mono text-[#c5a059] tracking-wider mb-1">
                              {language === 'fr' ? 'Réalisation Clé' : 'Key Achievement'}
                            </h5>
                            <p className="text-[#f0ede8] text-xs font-semibold">
                              {activeProject.keyAchievement}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Technical Architecture Specs */}
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-[#c5a059]/25 space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#c5a059]">
                          <span className="flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#22c55e]" />
                            <span>OWASP Hardened // Zero-Trust</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#22c55e]">
                            <Zap className="w-3 h-3" />
                            <span>Grade A+ Performance</span>
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 font-mono text-[10px]">
                          <div>
                            <span className="text-[#f0ede8]/40 block text-[9px]">LATENCY</span>
                            <span className="text-[#f0ede8] font-bold">&lt; 15ms</span>
                          </div>
                          <div>
                            <span className="text-[#f0ede8]/40 block text-[9px]">UPTIME SLA</span>
                            <span className="text-[#22c55e] font-bold">99.99%</span>
                          </div>
                          <div>
                            <span className="text-[#f0ede8]/40 block text-[9px]">LIGHTHOUSE</span>
                            <span className="text-[#e8c77a] font-bold">99 / 100</span>
                          </div>
                        </div>
                      </div>

                      {/* Technical details / Stack */}
                      <div>
                        <h4 className="text-xs uppercase font-mono text-[#c5a059] tracking-wider mb-3">
                          {t('portfolio.techDetails') as string}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 text-xs font-mono text-[#f0ede8] bg-white/[0.03] border border-white/10 rounded-lg"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  {(activeProject.demoUrl || activeProject.githubUrl) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {activeProject.demoUrl && (
                        <a
                          href={activeProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playChime}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#B8924A] via-[#c5a059] to-[#D4B57A] text-[#1a1408] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-[0_2px_12px_rgba(197,160,89,0.3)]"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                          <span>{language === 'fr' ? 'Voir le projet live' : 'View Live Project'}</span>
                        </a>
                      )}
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playClick}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono border border-white/10 text-[#f0ede8]/80 hover:text-[#f0ede8] hover:border-[#c5a059]/50 transition-all duration-200 bg-white/[0.03]"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#c5a059]" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

ProjectsPage.displayName = 'ProjectsPage';
