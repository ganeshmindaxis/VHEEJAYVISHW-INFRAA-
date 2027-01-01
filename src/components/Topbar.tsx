import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';

const SOCIAL_SVGS: Record<string, { icon: React.ReactNode; hoverClass: string }> = {
  LinkedIn: {
    hoverClass: 'hover:bg-[#0A66C2] hover:text-white',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  Instagram: {
    hoverClass: 'hover:bg-[#E1306C] hover:text-white',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
        <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
      </svg>
    ),
  },
  YouTube: {
    hoverClass: 'hover:bg-[#FF0000] hover:text-white',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
        <path d="M10 15L15.19 12L10 9V15M21.56 7.17C21.69 7.64 21.78 8.27 21.84 9.07C21.91 9.87 21.94 10.56 21.94 11.16L22 12C22 14.19 21.84 15.8 21.56 16.83C21.31 17.73 20.73 18.31 19.83 18.56C19.36 18.69 18.5 18.78 17.18 18.84C15.88 18.91 14.69 18.94 13.59 18.94L12 19C7.81 19 5.2 18.84 4.17 18.56C3.27 18.31 2.69 17.73 2.44 16.83C2.31 16.36 2.22 15.73 2.16 14.93C2.09 14.13 2.06 13.44 2.06 12.84L2 12C2 9.81 2.16 8.2 2.44 7.17C2.69 6.27 3.27 5.69 4.17 5.44C4.64 5.31 5.5 5.22 6.82 5.16C8.12 5.09 9.31 5.06 10.41 5.06L12 5C16.19 5 18.8 5.16 19.83 5.44C20.73 5.69 21.31 6.27 21.56 7.17Z" />
      </svg>
    ),
  },
};

const TickerContent: React.FC<{ duplicate?: boolean }> = ({ duplicate = false }) => (
  <div
    className="flex items-center shrink-0 gap-5 pr-5"
    aria-hidden={duplicate || undefined}
  >
    <a
      href={COMPANY.emails[0].href}
      tabIndex={duplicate ? -1 : undefined}
      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#E8EEF6] hover:text-[#45B8FC] whitespace-nowrap transition-colors"
    >
      <Mail className="w-3.5 h-3.5 text-[#45B8FC] shrink-0" aria-hidden="true" />
      {COMPANY.emails[0].address}
    </a>
    <span className="h-3 w-px bg-white/20 shrink-0" aria-hidden="true" />
    {COMPANY.phones.slice(0, 2).map((p) => (
      <React.Fragment key={p.href}>
        <a
          href={p.href}
          tabIndex={duplicate ? -1 : undefined}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#E8EEF6] hover:text-[#45B8FC] whitespace-nowrap transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#45B8FC] shrink-0" aria-hidden="true" />
          {p.number}
        </a>
        <span className="h-3 w-px bg-white/20 shrink-0" aria-hidden="true" />
      </React.Fragment>
    ))}
    <div className="inline-flex items-center gap-2 shrink-0">
      {COMPANY.socials.map((s) => {
        const entry = SOCIAL_SVGS[s.name];
        if (!entry) return null;
        return (
          <a
            key={s.name}
            href={s.href}
            tabIndex={duplicate ? -1 : undefined}
            onClick={(e) => {
              if (s.href === '#') e.preventDefault();
            }}
            aria-label={s.name}
            className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-[#E8EEF6] transition-colors ${entry.hoverClass}`}
          >
            {entry.icon}
          </a>
        );
      })}
    </div>
    <span className="w-1.5 h-1.5 rounded-full bg-[#45B8FC] shrink-0" aria-hidden="true" />
  </div>
);

interface TopbarProps {
  collapsed?: boolean;
}

export const Topbar: React.FC<TopbarProps> = ({ collapsed = false }) => {
  return (
    <div
      className={`bg-[#0A1626] text-[#E8EEF6] border-b border-white/10 overflow-hidden transition-all duration-300 ${
        collapsed ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
      }`}
    >
      {/* Desktop / Tablet: Clean Static Row */}
      <div className="hidden md:flex mx-auto max-w-[1380px] h-9 px-5 sm:px-8 lg:px-12 items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-[12px] font-medium">
          <a
            href={COMPANY.emails[0].href}
            className="inline-flex items-center gap-1.5 text-[#E8EEF6] hover:text-[#45B8FC] transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#45B8FC] shrink-0" aria-hidden="true" />
            {COMPANY.emails[0].address}
          </a>
          <span className="h-3.5 w-px bg-white/18 shrink-0" aria-hidden="true" />
          {COMPANY.phones.slice(0, 2).map((p, idx) => (
            <React.Fragment key={p.href}>
              {idx > 0 && (
                <span className="h-3.5 w-px bg-white/18 shrink-0" aria-hidden="true" />
              )}
              <a
                href={p.href}
                className="inline-flex items-center gap-1.5 text-[#E8EEF6] hover:text-[#45B8FC] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#45B8FC] shrink-0" aria-hidden="true" />
                {p.number}
              </a>
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {COMPANY.socials.map((s) => {
            const entry = SOCIAL_SVGS[s.name];
            if (!entry) return null;
            return (
              <a
                key={s.name}
                href={s.href}
                onClick={(e) => {
                  if (s.href === '#') e.preventDefault();
                }}
                aria-label={s.name}
                title={s.name}
                className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-[#E8EEF6] transition-all duration-250 hover:scale-110 ${entry.hoverClass}`}
              >
                {entry.icon}
              </a>
            );
          })}
        </div>
      </div>

      {/* Mobile: Smooth Running Infinite Ticker Strip (pauses on touch/hover) */}
      <div className="flex md:hidden h-9 items-center overflow-hidden relative">
        <div
          className="flex w-max items-center topbar-marquee-track hover:[animation-play-state:paused] active:[animation-play-state:paused]"
        >
          <TickerContent />
          <TickerContent duplicate />
        </div>
      </div>
    </div>
  );
};
