import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { Menu, X, Globe, ArrowUpRight, Terminal } from 'lucide-react';
import { SovereignBrandMark } from '../components/SovereignBrandMark';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const navLinks = [
  { label: 'nav.portfolio', href: '#portfolio', id: 'portfolio' },
  { label: 'nav.approach', href: '#approach', id: 'approach' },
  { label: 'nav.skills', href: '#skills', id: 'skills' },
  { label: 'nav.contact', href: '#contact', id: 'contact' },
];

export function Navigation() {
  const { t, toggleLanguage, language } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlight the section currently in view (no scroll-spy library needed)
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open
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
              ? 'border border-white/[0.08] bg-[#08090c]/85 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center rounded-full focus-visible:outline-none"
          >
            <SovereignBrandMark size="md" />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeSection === link.id}
                className={`nav-link text-[13px] tracking-wide transition-colors ${
                  activeSection === link.id ? 'text-[#edeae4]' : 'text-[#c3c0b8] hover:text-[#edeae4]'
                }`}
              >
                {t(link.label) as string}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('archcli:open'))}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-[#a8a59d] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f] sm:flex"
              aria-label="Ouvrir la console d'architecture (ARCH-CLI)"
              title="ARCH-CLI"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] px-3 font-mono text-[11px] tracking-widest text-[#c3c0b8] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f]"
              title="FR / EN"
            >
              <Globe className="h-3.5 w-3.5 text-[#c5a059]" aria-hidden="true" />
              {language.toUpperCase()}
              <span className="sr-only">
                {language === 'fr' ? 'Passer en anglais' : 'Passer en français'}
              </span>
            </button>

            <a
              href="#contact"
              className="btn-gold-cta hidden h-9 items-center gap-1.5 rounded-full px-4 text-[12px] lg:inline-flex"
            >
              {language === 'fr' ? 'Me contacter' : 'Get in touch'}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-[#edeae4] transition-colors hover:border-[#c5a059]/40 md:hidden"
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
            className="fixed inset-0 z-40 md:hidden"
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
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-baseline justify-between border-b border-white/[0.06] py-4 font-sans text-xl font-medium text-[#edeae4]"
                    >
                      {t(link.label) as string}
                      <span className="font-mono text-[10px] text-[#c5a059]">0{index + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-gold-cta mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm"
              >
                {language === 'fr' ? 'Démarrer un projet' : 'Start a project'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.dispatchEvent(new CustomEvent('archcli:open'));
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a59d] transition-colors hover:border-[#c5a059]/40 hover:text-[#e0c48f]"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                ARCH-CLI
              </button>

              <p className="mt-4 text-center font-mono text-[10px] tracking-widest text-[#8f8d86]">
                neoslim.dev@gmail.com · Montréal
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

Navigation.displayName = 'Navigation';
