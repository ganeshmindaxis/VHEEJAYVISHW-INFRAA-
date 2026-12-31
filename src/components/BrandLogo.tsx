import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const primaryText = variant === 'light' ? 'text-[#F4F7FB]' : 'text-[#0A1626]';
  const secondaryText = variant === 'light' ? 'text-[#9DB2C9]' : 'text-[#516276]';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/images/logo.webp"
        alt=""
        aria-hidden="true"
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        className={`shrink-0 rounded-full object-contain ${
          compact ? 'w-[34px] h-[34px]' : 'w-[38px] h-[38px]'
        } ${variant === 'light' ? 'ring-1 ring-white/15' : 'ring-1 ring-[#0A1626]/8'}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] font-semibold tracking-[0.06em] ${
            compact ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'
          } ${primaryText}`}
        >
          VHEEJAYVISHW
        </span>
        <span
          className={`font-[var(--font-mono)] tracking-[0.18em] uppercase ${
            compact ? 'text-[8.5px] mt-1' : 'text-[9px] mt-1'
          } ${secondaryText}`}
        >
          Infraa Pvt Ltd
        </span>
      </span>
    </span>
  );
};
