import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { ArrowUpRight } from 'lucide-react';
import { preloadProjectsPage } from '../lib/preload';
import { AwwwardsProjectCard } from '../components/AwwwardsProjectCard';
import { useProjectStore } from '../stores/useProjectStore';

const MotionLink = motion.create(Link);
const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FilterMode = 'elite' | 'all' | 'development' | 'productivity' | 'niches' | 'design';

const ELITE_IDS = [
  'el-mouhami-pro',
  'aegis-alpha-mt5',
  'anis-phone',
  'stonelink',
  'kachef',
  'gestia',
];

export function Portfolio() {
  const { t, language } = useI18n();
  const [activeFilter, setActiveFilter] = useState<FilterMode>('elite');
  const projects = useProjectStore((s) => s.projects);

  const filters: { key: FilterMode; labelFr: string; labelEn: string }[] = [
    { key: 'elite', labelFr: 'Sélection', labelEn: 'Featured' },
    { key: 'all', labelFr: 'Tout le catalogue', labelEn: 'Full catalogue' },
    { key: 'development', labelFr: 'SaaS & IA', labelEn: 'SaaS & AI' },
    { key: 'productivity', labelFr: 'ERP & métier', labelEn: 'ERP & Ops' },
    { key: 'niches', labelFr: 'Verticales', labelEn: 'Verticals' },
    { key: 'design', labelFr: 'Design & Audits', labelEn: 'Design & Audits' },
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'elite') {
      const selected = ELITE_IDS.map((id) => projects.find((p) => p.id === id)).filter(
        (p): p is (typeof projects)[number] => Boolean(p)
      );
      return selected.length > 0 ? selected : projects.slice(0, 6);
    }
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const countFor = (key: FilterMode) => {
    if (key === 'elite') return ELITE_IDS.length;
    if (key === 'all') return projects.length;
    return projects.filter((p) => p.category === key).length;
  };

  return (
    <section id="portfolio" className="relative overflow-hidden bg-[#08090c] section-pad scroll-mt-24">
      <div className="page-shell relative">
        {/* Header */}
        <motion.header
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: easeAntigravity }}
        >
          <span className="badge-luxury mb-5">{t('portfolio.subtitle') as string}</span>
          <h2 className="section-title text-balance">
            {language === 'fr' ? 'Une sélection de ' : 'A selection of '}
            <span className="font-serif font-normal italic text-[#c5a059]">
              {language === 'fr' ? 'systèmes en production' : 'systems in production'}
            </span>
          </h2>
          <p className="section-lead mx-auto mt-5">
            {t('portfolio.description') as string}
          </p>
        </motion.header>

        {/* Filters */}
        <motion.div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          role="group"
          aria-label="Filtrer les projets"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] transition-all duration-300 ${
                  isActive
                    ? 'border-[#c5a059]/60 bg-[#c5a059]/[0.12] text-[#e0c48f]'
                    : 'border-white/[0.08] bg-white/[0.015] text-[#a8a59d] hover:border-white/20 hover:text-[#edeae4]'
                }`}
              >
                {language === 'fr' ? filter.labelFr : filter.labelEn}
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-[#c5a059]' : 'text-[#85837c]'
                  }`}
                >
                  {countFor(filter.key)}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <AwwwardsProjectCard
                key={project.id}
                project={project}
                index={index}
                language={language}
                viewProjectLabel={(t('portfolio.viewProject') as string) || 'Voir le projet'}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Catalogue CTA */}
        <motion.div
          className="mt-12 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <MotionLink
            to="/projects"
            onMouseEnter={preloadProjectsPage}
            className="btn-ghost h-11 px-6 text-[13px]"
          >
            {language === 'fr'
              ? `Parcourir les ${projects.length} projets`
              : `Browse all ${projects.length} projects`}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MotionLink>
        </motion.div>
      </div>
    </section>
  );
}

Portfolio.displayName = 'Portfolio';
