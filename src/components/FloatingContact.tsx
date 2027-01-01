import React from 'react';
import { COMPANY } from '../data/company';

const WHATSAPP_NUMBER = '919511113666';
const WHATSAPP_TEXT = encodeURIComponent(
  `Hello ${COMPANY.legalName}, I would like to enquire about your construction and civil services.`
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

const EnvelopeSolidIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M2 6.75A2.75 2.75 0 0 1 4.75 4h14.5A2.75 2.75 0 0 1 22 6.75v.22l-10 6.25L2 6.97v-.22Zm0 2.02v8.48A2.75 2.75 0 0 0 4.75 20h14.5A2.75 2.75 0 0 0 22 17.25V8.77l-9.47 5.92a1 1 0 0 1-1.06 0L2 8.77Z" />
  </svg>
);

const PhoneSolidIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
  </svg>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L.06 24l6.3-1.65a11.86 11.86 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

export const FloatingContact: React.FC = () => {
  const actions = [
    {
      label: 'Email Us',
      href: COMPANY.emails[0].href,
      external: false,
      circleBg: 'bg-[#0B3B66] hover:bg-[#0182DE] text-white',
      icon: <EnvelopeSolidIcon className="w-[21px] h-[21px]" />,
    },
    {
      label: 'Call Now',
      href: COMPANY.phones[0].href,
      external: false,
      circleBg: 'bg-[#0182DE] hover:bg-[#0067B8] text-white',
      icon: <PhoneSolidIcon className="w-[21px] h-[21px]" />,
    },
    {
      label: 'WhatsApp',
      href: WHATSAPP_URL,
      external: true,
      circleBg: 'bg-[#22C55E] hover:bg-[#16A34A] text-white',
      icon: <WhatsAppIcon className="w-[22px] h-[22px]" />,
    },
  ];

  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3 rounded-l-[30px] bg-white border border-r-0 border-[#D0DBE8]/85 px-2.5 py-3 shadow-[-8px_8px_28px_-6px_rgba(10,22,38,0.18)]"
    >
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noopener noreferrer' : undefined}
          aria-label={action.label}
          className="group relative flex items-center justify-center"
        >
          {/* Hover Tooltip on Left */}
          <span className="pointer-events-none absolute right-[calc(100%+16px)] hidden sm:inline-flex items-center whitespace-nowrap rounded-full bg-[#0A1626] text-white px-3 py-1.5 text-[11.5px] font-semibold tracking-[0.03em] shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            {action.label}
          </span>

          <span
            className={`inline-flex items-center justify-center w-11 h-11 sm:w-[46px] sm:h-[46px] rounded-full shadow-[0_6px_14px_-4px_rgba(10,22,38,0.22)] transition-transform duration-250 group-hover:scale-108 ${action.circleBg}`}
          >
            {action.icon}
          </span>
        </a>
      ))}
    </aside>
  );
};
