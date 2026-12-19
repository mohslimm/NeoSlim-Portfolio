import { motion } from 'framer-motion';
import { useI18n } from '../contexts/I18nContext';
import { Code2, Server, Workflow, Gauge } from 'lucide-react';

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

const domains = [
  {
    id: 'frontend',
    icon: Code2,
    tools: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Accessibilité'],
  },
  {
    id: 'backend',
    icon: Server,
    tools: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'MongoDB', 'Redis', 'REST / GraphQL'],
  },
  {
    id: 'ai',
    icon: Workflow,
    tools: ['Agents LLM', 'OpenAI / Claude', 'Python', 'Docker', 'GitHub Actions', 'n8n', 'MetaTrader 5'],
  },
  {
    id: 'devops',
    icon: Gauge,
    tools: ['Core Web Vitals', 'Tests end-to-end', 'CSP / OWASP', 'SEO technique', 'CI/CD', 'Observabilité'],
  },
];

export function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="relative overflow-hidden bg-[#08090c] section-pad scroll-mt-24">
      <div className="page-shell relative">
        <motion.header
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: easeAntigravity }}
        >
          <p className="eyebrow mb-4">{t('skills.subtitle') as string}</p>
          <h2 className="section-title">
            {t('skills.title') as string}{' '}
            <span className="font-serif font-normal italic text-[#c5a059]">tech</span>
          </h2>
          <p className="section-lead mx-auto mt-5">{t('skills.description') as string}</p>
        </motion.header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: easeAntigravity }}
                className="rounded-2xl border border-white/[0.07] bg-[#0b0d12] p-6 transition-colors duration-300 hover:border-[#c5a059]/30 sm:p-7"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c5a059]/20 bg-[#c5a059]/[0.07]">
                      <Icon className="h-[18px] w-[18px] text-[#c5a059]" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-[17px] font-medium leading-tight tracking-tight text-[#edeae4]">
                      {t(`skills.categories.${domain.id}`) as string}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#85837c]">
                    0{index + 1}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {domain.tools.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

Skills.displayName = 'Skills';
