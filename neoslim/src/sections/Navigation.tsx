import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { Menu, X, Globe, ArrowUpRight, Terminal } from 'lucide-react';
import { SovereignBrandMark } from '../components/SovereignBrandMark';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const navLinks = [
  { labelKey: 'nav.portfolio', to: '/projects' },
  { labelKey: 'nav.approach', to: '/approach' },
  { labelKey: 'nav.skills', to: '/skills' },
  { labelKey: 'nav.simulator', to: '/simulator' },
  { labelKey: 'nav.offers', to: '/offers' },
] as const;

export function Navigation() {
  const { t, toggleLanguage, language } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: easeAntigravity }}
      >
        <div
          className={`mx-auto mt-3 flex h-[60px] max-w-page items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-500 ${
            isScrolled
              ? 'border border-white/[0.1] bg-[#08090c]/95 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'border border-white/[0.05] bg-[#08090c]/75 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <Link
            to="/"
            className="flex min-h-[44px] items-center rounded-full focus-visible:outline-none"
            aria-label="Mohamed Slimani — Accueil"
          >
            <SovereignBrandMark size="md" />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-5 lg:gap-7 lg:flex" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-link inline-flex min-h-[44px] items-center whitespace-nowrap text-[13px] tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#e0c48f] font-medium'
                      : 'text-[#c3c0b8] hover:text-[#edeae4]'
                  }`
                }
              >
                {t(link.labelKey) as string}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('archcli:open'))}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-[#a8a59d] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f] sm:flex"
              aria-label="Ouvrir la console d'architecture (ARCH-CLI)"
              title="ARCH-CLI"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="flex h-11 items-center gap-1.5 rounded-full border border-white/[0.08] px-3.5 font-mono text-[11px] tracking-widest text-[#c3c0b8] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f]"
              title="FR / EN"
            >
              <Globe className="h-3.5 w-3.5 text-[#c5a059]" aria-hidden="true" />
              {language.toUpperCase()}
              <span className="sr-only">
                {language === 'fr' ? 'Passer en anglais' : 'Passer en français'}
              </span>
            </button>

            <Link
              to="/contact"
              className="btn-gold-cta hidden h-10 items-center gap-1.5 rounded-full px-4 text-[12px] lg:inline-flex"
            >
              {language === 'fr' ? 'Me contacter' : 'Get in touch'}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-[#edeae4] transition-colors hover:border-[#c5a059]/40 lg:hidden"
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-[#08090c]/95 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.nav
              className="absolute inset-x-0 top-[84px] mx-4 rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-6"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: easeAntigravity }}
              aria-label="Navigation mobile"
            >
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[48px] items-baseline justify-between border-b border-white/[0.06] py-3.5 font-sans text-lg font-medium ${
                          isActive ? 'text-[#e0c48f]' : 'text-[#edeae4]'
                        }`
                      }
                    >
                      {t(link.labelKey) as string}
                      <span className="font-mono text-[10px] text-[#c5a059]">0{index + 1}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-gold-cta mt-6 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full text-sm"
              >
                {language === 'fr' ? 'Démarrer un projet' : 'Start a project'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.dispatchEvent(new CustomEvent('archcli:open'));
                }}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a59d] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f]"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                ARCH-CLI
              </button>

              <p className="mt-4 text-center font-mono text-[10px] tracking-widest text-[#8f8d86]">
                mohamed.slimani.contact@gmail.com · Remote · Worldwide
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

Navigation.displayName = 'Navigation';
