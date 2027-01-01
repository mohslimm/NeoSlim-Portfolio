import { memo } from 'react';

interface SovereignBrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const SovereignBrandMark = memo(({ 
  size = 'md', 
  showText = true,
  className = '' 
}: SovereignBrandMarkProps) => {
  // Balanced dimensions to ensure zero visual clutter
  const dimensions = {
    sm: { icon: 30, textTitle: 'text-[12px]', textSub: 'text-[7.5px]', gap: 'gap-2.5' },
    md: { icon: 34, textTitle: 'text-[13px]', textSub: 'text-[8px]', gap: 'gap-2.5' },
    lg: { icon: 42, textTitle: 'text-[15px]', textSub: 'text-[9px]', gap: 'gap-3' },
  }[size];

  return (
    <div className={`flex items-center ${dimensions.gap} group select-none ${className}`}>
      {/* NeoSlim Gold Möbius Emblem */}
      <div className="relative shrink-0 flex items-center justify-center">
        <img
          src="/logo-icon.png"
          alt="NeoSlim"
          width={dimensions.icon}
          height={dimensions.icon}
          className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
        />

        {/* Ambient Hover Halo Ring */}
        <div className="absolute -inset-0.5 rounded-full border border-[#c5a059]/0 group-hover:border-[#c5a059]/35 group-hover:shadow-[0_0_15px_rgba(197,160,89,0.25)] transition-all duration-300 pointer-events-none" />
      </div>

      {/* Brand Typography Lockup — matches Hero ("Mohamed" sans + italic gold "Slimani") */}
      {showText && (
        <div className="flex flex-col text-left justify-center">
          <span className={`font-sans ${dimensions.textTitle} font-semibold tracking-[-0.02em] text-[#edeae4] transition-colors leading-tight whitespace-nowrap`}>
            Mohamed{' '}
            <span className="font-serif font-normal italic pr-1 text-transparent bg-clip-text bg-gradient-to-r from-[#edeae4] via-[#e0c48f] to-[#c5a059]">
              Slimani
            </span>
          </span>
          <span className={`font-mono ${dimensions.textSub} text-[#c5a059] tracking-[0.22em] uppercase font-light leading-none mt-1 whitespace-nowrap opacity-90`}>
            Stepping Stones
          </span>
        </div>
      )}
    </div>
  );
});

SovereignBrandMark.displayName = 'SovereignBrandMark';
