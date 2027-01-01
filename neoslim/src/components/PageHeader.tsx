import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PageHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly accent: string;
  readonly description: string;
}

export const PageHeader = memo(({ eyebrow, title, accent, description }: PageHeaderProps) => {
  const { language } = useI18n();
  const isFr = language === 'fr';

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#08090c] pt-32 pb-16 text-[#edeae4]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(197,160,89,0.09) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="page-shell relative z-10">
        <Link
          to="/"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#a8a59d] transition-colors hover:text-[#e0c48f]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {isFr ? 'Retour à l’accueil' : 'Back to Home'}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeAntigravity }}
          className="max-w-3xl"
        >
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1
            className="font-sans font-semibold leading-[1.06] tracking-[-0.035em] text-[#edeae4]"
            style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)' }}
          >
            {title}{' '}
            <span className="font-serif font-normal italic text-[#c5a059]">{accent}</span>
          </h1>
          <p className="section-lead mt-5">{description}</p>
        </motion.div>
      </div>
    </section>
  );
});

PageHeader.displayName = 'PageHeader';
