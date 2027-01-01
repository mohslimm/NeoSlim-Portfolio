import { useState, useMemo, memo, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Linkedin,
  Github,
  Calendar,
  Send,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { PageHeader } from '../components/PageHeader';

const CONTACT_EMAIL = 'mohamed.slimani.contact@gmail.com';
const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ContactPage = memo(() => {
  const { language } = useI18n();
  const isFr = language === 'fr';
  const [searchParams] = useSearchParams();

  const plan = searchParams.get('plan') ?? '';
  const clusters = searchParams.get('clusters') ?? '';
  const estimate = searchParams.get('estimate') ?? '';
  const intent = searchParams.get('intent') ?? '';

  const initialProjectType = useMemo(() => {
    if (plan === 'flagship') return 'Flagship Digital Quiet Luxury (3 500 $ – 7 500 $)';
    if (plan === 'ai-ops') return 'Système Opérationnel IA & n8n (2 500 $ – 5 000 $)';
    if (plan === 'simulator') return `Blueprint Simulateur (${estimate || 'Sur-mesure'})`;
    if (intent === 'cv') return isFr ? 'Demande de CV & Dossier Technique' : 'Resume & Technical Dossier Request';
    return isFr ? 'Architecture Web / SaaS sur-mesure' : 'Custom Web / SaaS Architecture';
  }, [plan, estimate, intent, isFr]);

  const initialMessage = useMemo(() => {
    if (plan === 'simulator' && clusters) {
      return isFr
        ? `Bonjour Mohamed,\n\nVoici ma configuration issue du simulateur :\n• Briques : ${clusters}\n• Estimation : ${estimate}\n\nMon objectif : `
        : `Hi Mohamed,\n\nHere is my configuration from the scope simulator:\n• Clusters: ${clusters}\n• Estimate: ${estimate}\n\nMy goal: `;
    }
    if (intent === 'cv') {
      return isFr
        ? 'Bonjour Mohamed, je souhaite recevoir votre CV complet ainsi que vos disponibilités pour un poste ou une mission.'
        : 'Hi Mohamed, I would like to receive your full resume and current availability.';
    }
    return '';
  }, [plan, clusters, estimate, intent, isFr]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(initialProjectType);
  const [message, setMessage] = useState(initialMessage);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[Portfolio] ${projectType}${name ? ` — ${name}` : ''}`);
    const body = encodeURIComponent(
      `${isFr ? 'Nom' : 'Name'}: ${name || '-'}\nEmail: ${email || '-'}\n${
        isFr ? 'Objet' : 'Scope'
      }: ${projectType}\n\n${message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [projectType, name, email, message, isFr]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <div className="min-h-screen bg-[#08090c] text-[#edeae4]">
      <PageHeader
        eyebrow={isFr ? 'Contact Direct' : 'Direct Contact'}
        title={isFr ? 'Bâtissons votre' : "Let's build your"}
        accent={isFr ? 'architecture' : 'architecture'}
        description={
          isFr
            ? 'Décrivez votre contexte technique ou votre besoin business. Réponse directe sous 48 h ouvrées depuis Montréal.'
            : 'Share your technical scope or business goals. Direct response within 48 business hours from Montreal.'
        }
      />

      <section className="py-16 md:py-24">
        <div className="page-shell grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Interactive Brief Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeAntigravity }}
            className="rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="mb-6 font-sans text-xl font-semibold text-[#edeae4]">
              {isFr ? 'Envoyer un brief structuré' : 'Send a structured brief'}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#c3c0b8]"
                >
                  {isFr ? 'Votre nom' : 'Your name'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Karim Benali"
                  className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#08090c] px-4 text-sm text-[#edeae4] placeholder:text-[#8f8d86]/60 focus:border-[#c5a059] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#c3c0b8]"
                >
                  {isFr ? 'Email professionnel' : 'Work email'}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@entreprise.com"
                  className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#08090c] px-4 text-sm text-[#edeae4] placeholder:text-[#8f8d86]/60 focus:border-[#c5a059] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-scope"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#c3c0b8]"
              >
                {isFr ? 'Formule ou périmètre' : 'Package or scope'}
              </label>
              <input
                id="contact-scope"
                type="text"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#08090c] px-4 text-sm text-[#e0c48f] focus:border-[#c5a059] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#c3c0b8]"
              >
                {isFr ? 'Contexte & objectifs' : 'Context & goals'}
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isFr
                    ? 'Décrivez votre besoin, vos délais et vos contraintes techniques...'
                    : 'Describe your project, timeline, and technical constraints...'
                }
                className="w-full rounded-lg border border-white/[0.1] bg-[#08090c] p-4 text-sm text-[#edeae4] placeholder:text-[#8f8d86]/60 focus:border-[#c5a059] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="btn-gold-cta inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {isFr ? 'Préparer l’envoi par email' : 'Open pre-filled email'}
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-ghost inline-flex min-h-[44px] items-center justify-center gap-2 px-5 text-xs font-mono"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                    {isFr ? 'Email copié ✓' : 'Email copied ✓'}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                    {isFr ? 'Copier l’adresse' : 'Copy email'}
                  </>
                )}
              </button>
            </div>

            {submitted && (
              <p className="mt-4 rounded-lg border border-[#c5a059]/30 bg-[#c5a059]/10 px-4 py-3 text-xs text-[#e0c48f]">
                {isFr
                  ? `Votre client mail va s'ouvrir. Si rien ne s'affiche, écrivez directement à ${CONTACT_EMAIL}.`
                  : `Your email client should open shortly. If not, write directly to ${CONTACT_EMAIL}.`}
              </p>
            )}
          </motion.form>

          {/* Right: Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-6">
              <p className="eyebrow mb-3">{isFr ? 'Canaux directs' : 'Direct channels'}</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-[#edeae4] transition-colors hover:border-[#c5a059]/40"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                      <span>{CONTACT_EMAIL}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8f8d86]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/mohamed-slimani-/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-[#edeae4] transition-colors hover:border-[#c5a059]/40"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                      <span>LinkedIn — Mohamed Slimani</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8f8d86]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/mohslimm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-[#edeae4] transition-colors hover:border-[#c5a059]/40"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                      <span>GitHub — @mohslimm</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8f8d86]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Appel Découverte 15 min — Stepping Stones')}`}
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#c5a059]/30 bg-[#c5a059]/[0.07] px-4 py-3 text-sm text-[#e0c48f] transition-colors hover:border-[#c5a059]/60"
                  >
                    <span className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                      <span>{isFr ? 'Planifier un appel (15 min)' : 'Schedule a 15-min call'}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#c3c0b8]">
                <MapPin className="h-4 w-4 text-[#c5a059]" aria-hidden="true" />
                <span>Montréal, QC, Canada · Remote International</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#8f8d86]">
                {isFr
                  ? 'Besoin d’estimer votre budget avant de nous contacter ? Testez le simulateur interactif.'
                  : 'Want to size your architecture before reaching out? Try the interactive scope simulator.'}
              </p>
              <Link
                to="/simulator"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#e0c48f] hover:underline"
              >
                {isFr ? 'Ouvrir le Simulateur →' : 'Open Scope Simulator →'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

ContactPage.displayName = 'ContactPage';
