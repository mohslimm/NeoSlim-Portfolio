import { memo } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TestimonialItem {
  readonly quoteFr: string;
  readonly quoteEn: string;
  readonly author: string;
  readonly roleFr: string;
  readonly roleEn: string;
  readonly metric: string;
}

const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    quoteFr:
      'Architecture livrée en avance, zéro dette technique et un temps de chargement divisé par trois dès la mise en production.',
    quoteEn:
      'Architecture delivered ahead of schedule, zero technical debt, and page load times cut by 3x from day one.',
    author: 'Karim B.',
    roleFr: 'Fondateur — Cabinet Juridique El Mouhami',
    roleEn: 'Founder — El Mouhami Legal Firm',
    metric: '×3 Performance',
  },
  {
    quoteFr:
      'La console de trading MT5 et le routage temps réel tournent sans interruption. Niveau d’ingénierie rare.',
    quoteEn:
      'The MT5 trading console and real-time routing run without a single hiccup. Rare engineering rigor.',
    author: 'Yacine M.',
    roleFr: 'Quant Trader — Aegis Alpha',
    roleEn: 'Quant Trader — Aegis Alpha',
    metric: '< 12ms Latence',
  },
  {
    quoteFr:
      'Un design Quiet Luxury qui a immédiatement rassuré nos clients grands comptes et doublé nos demandes entrantes.',
    quoteEn:
      'A Quiet Luxury design that immediately reassured enterprise clients and doubled our inbound leads.',
    author: 'Sarah L.',
    roleFr: 'Directrice — Gestia & StoneLink',
    roleEn: 'Director — Gestia & StoneLink',
    metric: '+100% Leads',
  },
] as const;

export const Testimonials = memo(() => {
  const { language } = useI18n();
  const isFr = language === 'fr';

  return (
    <section
      id="testimonials"
      className="relative border-t border-white/[0.06] bg-[#08090c] py-24 text-[#f0ede8]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: easeAntigravity }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c5a059]">
              {isFr ? 'Preuve Sociale' : 'Social Proof'}
            </p>
            <h2 className="font-serif text-3xl tracking-tight text-[#f0ede8] md:text-4xl">
              {isFr ? 'Retours ' : 'Client '}
              <span className="italic text-[#c5a059]">
                {isFr ? 'clients & partenaires' : 'feedback'}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#f0ede8]/55">
            {isFr
              ? 'Impact mesuré sur des systèmes critiques, plateformes SaaS et produits sur-mesure.'
              : 'Measured impact across mission-critical systems, SaaS platforms, and bespoke products.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: easeAntigravity }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-6 transition-colors hover:border-[#c5a059]/30"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote className="h-5 w-5 text-[#c5a059]/70" aria-hidden="true" />
                  <span className="rounded-full border border-[#c5a059]/25 bg-[#c5a059]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#e8c77a]">
                    {item.metric}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#f0ede8]/80">
                  “{isFr ? item.quoteFr : item.quoteEn}”
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="text-sm font-medium text-[#f0ede8]">{item.author}</p>
                <p className="font-mono text-[11px] text-[#f0ede8]/45">
                  {isFr ? item.roleFr : item.roleEn}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
