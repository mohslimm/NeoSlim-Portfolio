import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const principles = [
  {
    id: 'architecture',
    fr: {
      title: 'L’architecture avant l’interface',
      body: 'Modèle de données, flux, sécurité et budget de performance sont arrêtés avant la première maquette. Le reste en découle.',
    },
    en: {
      title: 'Architecture before interface',
      body: 'Data model, flows, security and performance budget are settled before the first mockup. Everything else follows.',
    },
  },
  {
    id: 'measure',
    fr: {
      title: 'Ce qui n’est pas mesuré n’existe pas',
      body: 'Core Web Vitals suivis en intégration continue, budget de poids par page, tests de bout en bout sur les parcours critiques.',
    },
    en: {
      title: 'What is not measured does not exist',
      body: 'Core Web Vitals tracked in continuous integration, a weight budget per page, end-to-end tests on critical journeys.',
    },
  },
  {
    id: 'design',
    fr: {
      title: 'Un design qui décide',
      body: 'Hiérarchie, contraste, mouvement : chaque choix visuel porte une intention. Aucun élément décoratif sans fonction.',
    },
    en: {
      title: 'Design that decides',
      body: 'Hierarchy, contrast, motion: every visual choice carries an intent. No decoration without a function.',
    },
  },
];

export function Approach() {
  const { language } = useI18n();
  const fr = language === 'fr';

  return (
    <section id="approach" className="relative overflow-hidden bg-[#0b0d12]/40 section-pad scroll-mt-24">
      <div className="page-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: easeAntigravity }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="eyebrow mb-4">{fr ? 'Méthode' : 'Method'}</p>
            <h2 className="section-title text-balance">
              {fr ? 'Comment je ' : 'How I '}
              <span className="font-serif font-normal italic text-[#c5a059]">
                {fr ? 'travaille' : 'work'}
              </span>
            </h2>
            <p className="section-lead mt-5">
              {fr
                ? 'Trois règles, appliquées à chaque projet, du terminal de trading à la plateforme juridique.'
                : 'Three rules, applied to every project, from the trading terminal to the legal platform.'}
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 text-[13px] text-[#c3c0b8] transition-colors hover:text-[#e0c48f]"
            >
              {fr ? 'En parler' : 'Talk about it'}
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>

          {/* Principles */}
          <ol className="space-y-0">
            {principles.map((principle, index) => {
              const content = fr ? principle.fr : principle.en;
              return (
                <motion.li
                  key={principle.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: easeAntigravity }}
                  className="group border-t border-white/[0.08] py-7 first:border-t-0 first:pt-0"
                >
                  <div className="flex gap-5">
                    <span className="mt-1 font-mono text-[11px] tracking-[0.16em] text-[#c5a059]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="mb-2 font-sans text-[17px] font-medium leading-snug tracking-tight text-[#edeae4]">
                        {content.title}
                      </h3>
                      <p className="max-w-lg text-[13.5px] font-normal leading-relaxed text-[#a8a59d]">
                        {content.body}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

Approach.displayName = 'Approach';
