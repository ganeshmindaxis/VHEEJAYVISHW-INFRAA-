import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Commitment to Quality',
    description:
      'Consistent dimensional, reinforcement, and concrete cube testing checks across foundations, RCC structures, and structural framing.',
  },
  {
    icon: Compass,
    title: 'Civil Engineering Precision',
    description:
      'Accurate surveying, level control, shuttering alignment, and anchor-bolt placement reduce rework and keep site execution dependable.',
  },
  {
    icon: Layers,
    title: 'Complete Construction Scope',
    description:
      'Earthwork, foundations, RCC superstructures, masonry, plastering, roads, drainage, and PEB erection coordinated under one team.',
  },
  {
    icon: Clock,
    title: 'Schedule-Conscious Delivery',
    description:
      'Clear milestone planning, realistic construction schedules, and active contractor coordination keep industrial builds moving steadily.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Site Supervision',
    description:
      'Dedicated field engineers overseeing safety compliance, material verification, curing discipline, and daily progress documentation.',
  },
  {
    icon: Handshake,
    title: 'Transparent Partnerships',
    description:
      'Straightforward BOQ tracking, candid site communication, and accountable execution built for long-term client relationships.',
  },
];

export const WhyChooseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const floodRef = useRef<HTMLDivElement | null>(null);
  const headWrapRef = useRef<HTMLDivElement | null>(null);

  const handleSectionEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sec = sectionRef.current;
    const flood = floodRef.current;
    if (!sec || !flood) return;

    const rect = sec.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));

    sec.setAttribute('data-sec-hovered', 'true');
    gsap.killTweensOf(flood);
    gsap.fromTo(
      flood,
      { clipPath: `circle(0% at ${xPct}% ${yPct}%)` },
      {
        clipPath: `circle(155% at ${xPct}% ${yPct}%)`,
        duration: 0.85,
        ease: 'power3.out',
      }
    );
  };

  const handleSectionLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sec = sectionRef.current;
    const flood = floodRef.current;
    if (!sec || !flood) return;

    const rect = sec.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));

    sec.removeAttribute('data-sec-hovered');
    gsap.killTweensOf(flood);
    gsap.to(flood, {
      clipPath: `circle(0% at ${xPct}% ${yPct}%)`,
      duration: 0.65,
      ease: 'power3.inOut',
    });
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>('[data-wc-card]');
      const mm = gsap.matchMedia();

      // Desktop 3-column grid: LEFT card enters slowly from RIGHT; RIGHT card enters slowly from LEFT; CENTER rises cleanly
      mm.add('(min-width: 1024px)', () => {
        cards.forEach((card, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const startXPercent = col === 0 ? 115 : col === 2 ? -115 : 0;
          const startY = col === 1 ? 56 : 18;
          const startScale = col === 1 ? 0.9 : 0.94;

          gsap.set(card, { zIndex: col === 1 ? 10 : col === 0 ? 20 : 25 });

          gsap.fromTo(
            card,
            {
              xPercent: startXPercent,
              y: startY,
              scale: startScale,
              opacity: 0.85,
            },
            {
              xPercent: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '[data-wc-grid]',
                start: row === 0 ? 'top 96%' : 'top 82%',
                end: row === 0 ? 'center 56%' : 'bottom 68%',
                scrub: 1.45,
              },
            }
          );

          const iconBox = card.querySelector('[data-wc-icon]');
          const borderSweep = card.querySelector('[data-wc-bar]');
          if (borderSweep) {
            gsap.fromTo(
              borderSweep,
              { scaleX: 0 },
              {
                scaleX: 0.22,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: '[data-wc-grid]',
                  start: 'top 78%',
                  end: 'center 52%',
                  scrub: 1,
                },
              }
            );
          }
          if (iconBox) {
            gsap.fromTo(
              iconBox,
              { scale: 0.65, rotate: col === 0 ? 18 : col === 2 ? -18 : 0 },
              {
                scale: 1,
                rotate: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: '[data-wc-grid]',
                  start: 'top 88%',
                  end: 'center 54%',
                  scrub: 1.2,
                },
              }
            );
          }
        });
      });

      // Mobile / Tablet: gentle alternating left/right opposing glide
      mm.add('(max-width: 1023px)', () => {
        cards.forEach((card, idx) => {
          const fromRight = idx % 2 === 0;
          gsap.fromTo(
            card,
            { x: fromRight ? 58 : -58, opacity: 0.45 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 54%',
                scrub: 1.0,
              },
            }
          );
        });
      });

      return () => {
        try {
          mm.revert();
        } catch {
          // Safe cleanup on route swap
        }
      };
    },
    { scope: sectionRef }
  );

  const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const fill = card.querySelector('[data-wc-fill]');
    const bar = card.querySelector('[data-wc-bar]');
    const icon = card.querySelector('[data-wc-icon]');
    const title = card.querySelector('[data-wc-title]');
    const desc = card.querySelector('[data-wc-desc]');
    const spot = card.querySelector('[data-wc-spot]');

    gsap.to(card, {
      y: -7,
      boxShadow: '0 26px 50px -18px rgba(1, 130, 222, 0.42)',
      borderColor: '#0182DE',
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (fill) {
      gsap.to(fill, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (bar) {
      gsap.to(bar, { scaleX: 1, opacity: 0.45, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
    }
    if (icon) {
      gsap.to(icon, {
        scale: 1.12,
        rotate: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        color: '#FFFFFF',
        boxShadow: '0 10px 24px -6px rgba(10, 22, 38, 0.28)',
        duration: 0.38,
        ease: 'back.out(2)',
        overwrite: 'auto',
      });
    }
    if (title) {
      gsap.to(title, { color: '#FFFFFF', x: 4, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
    }
    if (desc) {
      gsap.to(desc, { color: 'rgba(244, 247, 251, 0.92)', duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
    }
    if (spot) {
      gsap.to(spot, { opacity: 1, duration: 0.35, ease: 'power2.out' });
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;

    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);

    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 800,
      duration: 0.28,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const fill = card.querySelector('[data-wc-fill]');
    const bar = card.querySelector('[data-wc-bar]');
    const icon = card.querySelector('[data-wc-icon]');
    const title = card.querySelector('[data-wc-title]');
    const desc = card.querySelector('[data-wc-desc]');
    const spot = card.querySelector('[data-wc-spot]');

    gsap.to(card, {
      y: 0,
      rotateX: 0,
      rotateY: 0,
      boxShadow: '0 8px 24px -18px rgba(10, 22, 38, 0.1)',
      borderColor: '#D0DBE8',
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (fill) {
      gsap.to(fill, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.42,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
    if (bar) {
      gsap.to(bar, { scaleX: 0.22, opacity: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    }
    if (icon) {
      gsap.to(icon, {
        scale: 1,
        rotate: 0,
        backgroundColor: '#E8EEF6',
        color: '#0182DE',
        boxShadow: '0 0 0 0 rgba(1, 130, 222, 0)',
        duration: 0.38,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (title) {
      gsap.to(title, { color: '#0A1626', x: 0, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
    }
    if (desc) {
      gsap.to(desc, { color: '#516276', duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
    }
    if (spot) {
      gsap.to(spot, { opacity: 0, duration: 0.3, ease: 'power2.out' });
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={handleSectionEnter}
      onMouseLeave={handleSectionLeave}
      className="group/sec relative scroll-mt-[72px] py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-br from-[#F0F5FC] via-[#E5EEF9] to-[#DCE8F6] border-b border-[#D0DBE8] overflow-hidden"
    >
      {/* Full-Section Animated Cursor-Origin Background Flood */}
      <div
        ref={floodRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#072B52] via-[#015BA8] to-[#081F3D] will-change-[clip-path]"
        style={{ clipPath: 'circle(0% at 50% 50%)' }}
      >
        <span
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #9DD7FF 1px, transparent 1px), linear-gradient(to bottom, #9DD7FF 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <span className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#45B8FC]/26 blur-[100px]" />
        <span className="absolute -bottom-24 -left-20 w-[340px] h-[340px] rounded-full bg-[#D99A2B]/18 blur-[96px]" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div
          ref={headWrapRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10"
        >
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Dependable execution designed for modern industry."
            description="Industrial buyers and contractors rely on consistency, transparent communication, and timely delivery."
            className="max-w-3xl [&_h2]:transition-colors [&_h2]:duration-300 [&_p]:transition-colors [&_p]:duration-300 [&_[data-sh-eyebrow]]:transition-colors [&_[data-sh-eyebrow]]:duration-300 group-data-[sec-hovered=true]/sec:[&_h2]:!text-white group-data-[sec-hovered=true]/sec:[&_p]:!text-[#DCEBFF] group-data-[sec-hovered=true]/sec:[&_[data-sh-eyebrow]]:!text-[#F3C46B]"
          />
          <Link
            to="/verticals/industrial"
            className="inline-flex items-center gap-2 border border-[#0182DE] text-[#0067B8] group-data-[sec-hovered=true]/sec:border-[#F3C46B] group-data-[sec-hovered=true]/sec:text-[#F3C46B] group-data-[sec-hovered=true]/sec:bg-white/[0.06] hover:!bg-[#D99A2B] hover:!border-[#D99A2B] hover:!text-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-all duration-300 rounded-[3px] shrink-0 self-start lg:self-auto"
          >
            Explore Verticals
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div
          data-wc-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch"
          style={{ perspective: '1100px' }}
        >
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-wc-card
                onMouseEnter={handleEnter}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                className="relative bg-white border border-[#D0DBE8] p-6 sm:p-7 rounded-[4px] flex flex-col justify-between overflow-hidden will-change-transform shadow-[0_8px_24px_-18px_rgba(10,22,38,0.1)] h-full"
                style={
                  {
                    '--mx': '50%',
                    '--my': '50%',
                    transformStyle: 'preserve-3d',
                  } as React.CSSProperties
                }
              >
                <div
                  data-wc-fill
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#005DA8] via-[#0182DE] to-[#0CA0F5]"
                  style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  aria-hidden="true"
                />
                <span
                  data-wc-bar
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0182DE] via-[#45B8FC] to-white origin-left z-10"
                  aria-hidden="true"
                />
                <span
                  data-wc-spot
                  className="pointer-events-none absolute inset-0 opacity-0 z-10"
                  style={{
                    background:
                      'radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.2), transparent 60%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-20 flex items-center">
                  <span
                    data-wc-icon
                    className="inline-flex w-11 h-11 items-center justify-center rounded-[4px] bg-[#E8EEF6] text-[#0182DE] will-change-transform"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-20 mt-6">
                  <h3
                    data-wc-title
                    className="font-[var(--font-display)] text-[18.5px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#0A1626] flex flex-wrap gap-x-[0.24em]"
                    style={{ perspective: '700px' }}
                  >
                    {item.title.split(' ').map((word, wIdx) => (
                      <span key={`${word}-${wIdx}`} className="inline-block overflow-hidden pb-0.5">
                        <span
                          data-wc-word
                          className="inline-block will-change-transform origin-bottom"
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </h3>
                  <p
                    data-wc-desc
                    className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#516276]"
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
