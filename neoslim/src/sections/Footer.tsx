import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { Github, Linkedin, Mail, ArrowUpRight, Calendar } from 'lucide-react';
import { SovereignBrandMark } from '../components/SovereignBrandMark';

const CONTACT_EMAIL = 'mohamed.slimani.contact@gmail.com';
const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const socialLinks = [
  { icon: Github, href: 'https://github.com/mohslimm', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/mohamed-slimani-/', label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: 'Email' },
];

const navLinks = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.portfolio', to: '/projects' },
  { key: 'nav.approach', to: '/approach' },
  { key: 'nav.skills', to: '/skills' },
  { key: 'nav.simulator', to: '/simulator' },
  { key: 'nav.offers', to: '/offers' },
  { key: 'nav.contact', to: '/contact' },
];

export function Footer() {
  const { t, language } = useI18n();
  const isFr = language === 'fr';

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/[0.06] bg-[#08090c] scroll-mt-24">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(197,160,89,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="page-shell relative">
        {/* CTA */}
        <div className="py-12 text-center md:py-16">
          <motion.div
            className="mx-auto max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeAntigravity }}
          >
            <span className="badge-luxury mb-6">
              Stepping Stones Agency · {t('footer.contact') as string}
            </span>
            <h2 className="section-title text-balance">
              {isFr ? 'Bâtissons votre ' : "Let's build your "}
              <span className="font-serif font-normal italic text-[#c5a059]">architecture</span>
            </h2>
            <p className="section-lead mx-auto mt-5 mb-9">
              {isFr
                ? "Architectures logicielles critiques, plateformes web à forte conversion ou refontes d'interface. Décrivez votre contexte, je réponds sous 48 h."
                : 'Mission-critical software architectures, high-conversion web platforms, or interface redesigns. Share your context, response within 48h.'}
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                to="/contact"
                className="btn-gold-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 text-sm"
              >
                {isFr ? 'Démarrer un projet' : 'Start a project'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/simulator"
                className="btn-ghost inline-flex min-h-[48px] items-center justify-center gap-2 px-6 text-sm"
              >
                <Calendar className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                {isFr ? 'Simuler mon projet' : 'Scope Simulator'}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/[0.06] py-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <SovereignBrandMark size="lg" />
            <p className="mt-5 max-w-sm text-[13px] font-light leading-relaxed text-[#8f8d86]">
              Architecte logiciel et fondateur de Stepping Stones Agency. Systèmes critiques,
              sécurité applicative et interfaces mesurées — pas de décoration gratuite.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.08] text-[#a8a59d] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label={t('footer.navigation') as string}>
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f8d86]">
              {t('footer.navigation') as string}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[36px] items-center text-[13.5px] text-[#c3c0b8] transition-colors hover:text-[#e0c48f]"
                  >
                    {t(link.key) as string}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f8d86]">
              {t('footer.contact') as string}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#c3c0b8]">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-[#e0c48f]">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Remote · Worldwide</li>
              <li className="flex items-center gap-2 text-[#8f8d86]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
                {isFr ? 'Ouvert aux projets' : 'Open for projects'}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 md:flex-row">
          <p className="font-mono text-[10.5px] tracking-wide text-[#85837c]">
            © {new Date().getFullYear()} Mohamed Slimani — {t('footer.rights') as string}
          </p>
        </div>
      </div>
    </footer>
  );
}

Footer.displayName = 'Footer';
