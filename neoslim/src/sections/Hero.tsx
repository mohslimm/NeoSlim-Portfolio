import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { ArrowDown, ArrowUpRight, Cpu } from 'lucide-react';
import { ScrambleText } from '../components/ScrambleText';
import { allProjects } from '../data/projectsData';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easeAntigravity },
  },
};

export function Hero() {
  const { t, language } = useI18n();

  const stats = [
    {
      value: String(allProjects.length),
      label: language === 'fr' ? 'projets livrés' : 'projects shipped',
    },
    {
      value: String(allProjects.filter((p) => p.isNichePack).length),
      label: language === 'fr' ? 'secteurs couverts' : 'industry sectors',
    },
    { value: 'FR · EN', label: language === 'fr' ? 'langues de travail' : 'working languages' },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] justify-center overflow-hidden bg-[#08090c] pt-24 pb-12 text-[#edeae4]"
    >
      {/* Ambient background: one soft light source, one hairline grid — nothing muddy */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% -10%, rgba(197,160,89,0.10) 0%, rgba(197,160,89,0.03) 38%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(237,234,228,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(237,234,228,0.9) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            backgroundPosition: 'center center',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#08090c]" />
      </div>

      <motion.div
        className="page-shell relative z-10 my-auto flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Availability */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/25 bg-[#c5a059]/[0.06] px-3.5 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#d8bd8b]">
              {t('hero.badge') as string}
            </span>
          </span>
        </motion.div>

        <motion.p variants={itemVariants} className="eyebrow mb-4">
          {t('hero.greeting') as string}
        </motion.p>

        {/* Name — fluid size, never clips an edge */}
        <motion.h1
          variants={itemVariants}
          className="mb-5 font-sans font-semibold leading-[1.02] tracking-[-0.045em] text-[#edeae4] text-balance"
          style={{ fontSize: 'clamp(2.4rem, 6.4vw, 5.25rem)' }}
        >
          Mohamed{' '}
          <span className="font-serif font-normal italic pr-2 text-transparent bg-clip-text bg-gradient-to-r from-[#edeae4] via-[#e0c48f] to-[#c5a059]">
            Slimani
          </span>
        </motion.h1>

        {/* Role — proportional type, not tracked-out monospace */}
        <motion.p
          variants={itemVariants}
          className="mb-5 max-w-3xl text-[15px] font-normal leading-snug text-[#c3c0b8] sm:text-lg md:text-xl"
        >
          <ScrambleText text={t('hero.role') as string} duration={0.8} />
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="mb-9 max-w-xl text-[15px] font-light leading-relaxed text-[#a8a59d] md:text-base"
        >
          {t('hero.subtitle') as string}
        </motion.p>

        {/* Clear primary actions */}
        <motion.div variants={itemVariants} className="mb-11 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link to="/projects" className="btn-gold-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 text-sm">
            {language === 'fr' ? 'Voir mes réalisations' : 'View my work'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/simulator" className="btn-ghost inline-flex min-h-[48px] items-center justify-center gap-2 px-6 text-sm">
            <Cpu className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
            {language === 'fr' ? 'Simulateur d’architecture' : 'Architecture Simulator'}
          </Link>
          <Link
            to="/contact"
            className="btn-ghost inline-flex min-h-[48px] items-center justify-center gap-2 px-6 text-sm"
          >
            {language === 'fr' ? 'Me contacter' : 'Get in touch'}
          </Link>
        </motion.div>

        {/* Facts, not decoration */}
        <motion.dl
          variants={itemVariants}
          className="grid w-full max-w-2xl grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.07] bg-white/[0.015] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 py-4">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="flex flex-col items-center">
                <span className="font-sans text-[26px] font-medium text-[#e0c48f]">{stat.value}</span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8d86]">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#portfolio"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 [@media(min-height:820px)]:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-label={t('hero.scroll') as string}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8f8d86]">
          {t('hero.scroll') as string}
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#c5a059]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}

Hero.displayName = 'Hero';
