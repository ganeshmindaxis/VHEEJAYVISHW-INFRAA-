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

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>('[data-wc-card]');

      cards.forEach((card, idx) => {
        const iconBox = card.querySelector('[data-wc-icon]');
        const titleWords = card.querySelectorAll('[data-wc-word]');
        const descEl = card.querySelector('[data-wc-desc]');
        const borderSweep = card.querySelector('[data-wc-bar]');

        const col = idx % 3;
        const startX = col === 0 ? -24 : col === 2 ? 24 : 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-wc-grid]',
            start: 'top 86%',
            once: true,
          },
          delay: idx * 0.08,
        });

        tl.fromTo(
          card,
          {
            x: startX,
            y: 42,
            rotateX: -22,
            scale: 0.94,
            opacity: 0,
            transformOrigin: '50% 100%',
          },
          {
            x: 0,
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          }
        );

        if (borderSweep) {
          tl.fromTo(
            borderSweep,
            { scaleX: 0 },
            { scaleX: 0.22, duration: 0.5, ease: 'power2.out' },
            '-=0.45'
          );
        }

        if (iconBox) {
          tl.fromTo(
            iconBox,
            { scale: 0.55, rotate: -14, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.55, ease: 'back.out(2.2)' },
            '-=0.52'
          );
        }

        if (titleWords.length) {
          tl.fromTo(
            titleWords,
            { yPercent: 112, rotateX: -58, opacity: 0 },
            {
              yPercent: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.66,
              stagger: 0.04,
              ease: 'power3.out',
            },
            '-=0.44'
          );
        }

        if (descEl) {
          tl.fromTo(
            descEl,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.58, ease: 'power3.out' },
            '-=0.42'
          );
        }
      });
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
      className="scroll-mt-[72px] py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#F4F7FB] border-b border-[#D0DBE8] overflow-hidden"
    >
      <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Dependable execution designed for modern industry."
            description="Industrial buyers and contractors rely on consistency, transparent communication, and timely delivery."
            className="max-w-3xl"
          />
          <Link
            to="/verticals/industrial"
            className="inline-flex items-center gap-2 border border-[#0182DE] text-[#0067B8] hover:bg-[#0182DE] hover:text-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px] shrink-0 self-start lg:self-auto"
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
