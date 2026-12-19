import { memo } from 'react';
import { Code2, Server, Database, Boxes, Activity, Bot } from 'lucide-react';

interface MarqueeItem {
  icon: typeof Code2;
  label: string;
}

const ITEMS: MarqueeItem[] = [
  { icon: Code2, label: 'React 19 · Next.js' },
  { icon: Server, label: 'Node.js · Express' },
  { icon: Database, label: 'PostgreSQL · Supabase' },
  { icon: Boxes, label: 'Three.js · WebGL' },
  { icon: Activity, label: 'MetaTrader 5 · IPC' },
  { icon: Bot, label: 'Agents IA · LLM' },
];

function MarqueeGroup() {
  return (
    <ul className="flex shrink-0 items-center">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label} className="flex items-center gap-2.5 px-7">
            <Icon className="h-3.5 w-3.5 text-[#c5a059]" aria-hidden="true" />
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8d86]">
              {item.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export const ClientMarquee = memo(function ClientMarquee() {
  return (
    <div className="marquee-group relative w-full overflow-hidden border-y border-white/[0.06] bg-[#0b0d12]/60 py-4">
      {/* Edge masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#08090c] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#08090c] to-transparent sm:w-28" />

      <div className="marquee-track flex w-max items-center" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>

      {/* Accessible, static equivalent of the ticker */}
      <span className="sr-only">
        Stack technique : React 19 et Next.js, Node.js et Express, PostgreSQL et Supabase, Three.js et WebGL,
        MetaTrader 5 IPC, agents IA.
      </span>
    </div>
  );
});

ClientMarquee.displayName = 'ClientMarquee';
