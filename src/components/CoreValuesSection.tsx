import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Compass, Handshake, Layers, ShieldCheck } from 'lucide-react';
import { CORE_VALUES } from '../data/company';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VALUE_ICONS = [ShieldCheck, Compass, Layers, Handshake];
const VALUE_WATERMARKS = ['INTEGRITY', 'EXECUTION', 'PRECISION', 'TRUST'];
const HEADING_WORDS = ['Principles', 'that', 'shape', 'every', 'decision.'];

export const CoreValuesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !sectionRef.current) return;

      gsap.fromTo(
        '[data-cv-glow]',
        { yPercent: -18, opacity: 0.45 },
        {
          yPercent: 22,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '[data-cv-grid-bg]',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      const headTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      headTl
        .fromTo(
          '[data-cv-eyebrow-line]',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power3.out' }
        )
        .fromTo(
          '[data-cv-eyebrow-text]',
          { x: -16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '[data-cv-split-word]',
          { yPercent: 118, opacity: 0, rotateX: -65 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.82,
            stagger: 0.06,
            ease: 'power3.out',
          },
          '-=0.35'
        );

      gsap.fromTo(
        '[data-cv-rule-x]',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '[data-cv-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-cv-rule-y]',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.0,
          delay: 0.12,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '[data-cv-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('[data-cv-card]').forEach((card, idx) => {
        const iconWrap = card.querySelector('[data-cv-icon]');
        const titleWords = card.querySelectorAll('[data-cv-title-word]');
        const desc = card.querySelector('[data-cv-desc-line]');
        const watermark = card.querySelector('[data-cv-watermark]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-cv-grid]',
            start: 'top 80%',
            once: true,
          },
          delay: idx * 0.12,
        });

        tl.fromTo(
          card,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0, y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
          }
        );

        if (iconWrap) {
          tl.fromTo(
            iconWrap,
            { scale: 0.72, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.7)' },
            '-=0.5'
          );
        }

        if (titleWords.length) {
          tl.fromTo(
            titleWords,
            { yPercent: 115, rotateX: -65, opacity: 0 },
            {
              yPercent: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.055,
              ease: 'power3.out',
            },
            '-=0.45'
          );
        }

        if (desc) {
          tl.fromTo(
            desc,
            { yPercent: 108, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.68, ease: 'power3.out' },
            '-=0.46'
          );
        }

        if (watermark) {
          tl.fromTo(
            watermark,
            { xPercent: 12, opacity: 0 },
            { xPercent: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
            '-=0.65'
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('[data-cv-watermark]').forEach((wm, idx) => {
        gsap.to(wm, {
          xPercent: idx % 2 === 0 ? -8 : 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-cv-grid]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-br from-[#0E4A84] via-[#0B62AD] to-[#083C70] text-white overflow-hidden"
    >
      <div
        data-cv-grid-bg
        className="absolute -inset-y-12 inset-x-0 pointer-events-none will-change-transform opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />
      <div
        data-cv-glow
        className="pointer-events-none absolute -right-24 top-1/4 w-[480px] h-[480px] rounded-full bg-[#45B8FC]/30 blur-[120px] will-change-transform"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 w-[360px] h-[360px] rounded-full bg-[#D99A2B]/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span
              data-cv-eyebrow-line
              className="h-[2.5px] w-9 bg-[#45B8FC] rounded-full origin-left"
              aria-hidden="true"
            />
            <span
              data-cv-eyebrow-text
              className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#F3C46B]"
            >
              Core Values
            </span>
          </div>

          <h2
            className="font-[var(--font-display)] text-[clamp(1.8rem,3.1vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.14] text-[#F4F7FB] flex flex-wrap gap-x-[0.26em] gap-y-0.5"
            style={{ perspective: '800px' }}
          >
            {HEADING_WORDS.map((word) => (
              <span key={word} className="inline-block overflow-hidden pb-1 -mb-1">
                <span
                  data-cv-split-word
                  className="inline-block will-change-transform origin-bottom"
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div
          data-cv-grid
          className="relative grid grid-cols-1 md:grid-cols-2 border border-white/25 bg-white/[0.08] backdrop-blur-md rounded-[8px] overflow-hidden shadow-[0_28px_60px_-24px_rgba(4,28,58,0.45)]"
        >
          <div
            data-cv-rule-x
            className="hidden md:block pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/45 to-transparent origin-center z-20"
            aria-hidden="true"
          />
          <div
            data-cv-rule-y
            className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/45 to-transparent origin-center z-20"
            aria-hidden="true"
          />
          <span
            className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#F3C46B] shadow-[0_0_18px_4px_rgba(243,196,107,0.65)] z-30"
            aria-hidden="true"
          />

          {CORE_VALUES.map((val, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            const watermarkWord = VALUE_WATERMARKS[idx % VALUE_WATERMARKS.length];

            return (
              <div
                key={val.title}
                data-cv-card
                onMouseMove={handleMouseMove}
                className={`group relative p-7 sm:p-9 lg:p-10 overflow-hidden transition-colors duration-500 hover:bg-white/[0.14] border-white/18 ${
                  idx < 3 ? 'border-b md:border-b-0' : ''
                }`}
                style={
                  {
                    '--mx': '50%',
                    '--my': '50%',
                  } as React.CSSProperties
                }
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(360px circle at var(--mx) var(--my), rgba(35, 178, 254, 0.16), transparent 62%)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#23B2FE] to-[#0182DE] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
                  aria-hidden="true"
                />
                <span
                  data-cv-watermark
                  className="pointer-events-none select-none absolute -bottom-2 right-5 font-bold text-[46px] sm:text-[58px] leading-none tracking-[0.06em] uppercase text-white/[0.08] group-hover:text-[#F3C46B]/[0.22] transition-colors duration-500 will-change-transform"
                  aria-hidden="true"
                >
                  {watermarkWord}
                </span>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center mb-5">
                    <span
                      data-cv-icon
                      className="inline-flex w-11 h-11 items-center justify-center rounded-[5px] bg-white/[0.14] border border-white/25 text-[#F3C46B] group-hover:bg-[#F3C46B] group-hover:border-[#F3C46B] group-hover:text-[#072B52] group-hover:scale-105 group-hover:shadow-[0_0_24px_-4px_rgba(243,196,107,0.7)] transition-all duration-400"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3
                    className="font-[var(--font-display)] text-[21px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#F4F7FB] flex flex-wrap gap-x-[0.24em] group-hover:text-white group-hover:translate-x-1.5 transition-all duration-300"
                    style={{ perspective: '700px' }}
                  >
                    {val.title.split(' ').map((word, wIdx) => (
                      <span key={`${word}-${wIdx}`} className="inline-block overflow-hidden pb-0.5">
                        <span
                          data-cv-title-word
                          className="inline-block will-change-transform origin-bottom"
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </h3>

                  <div className="mt-2.5 overflow-hidden max-w-lg">
                    <p
                      data-cv-desc-line
                      className="will-change-transform text-[14.5px] sm:text-[15px] leading-[1.68] text-[#DCEBFF] group-hover:text-white transition-colors duration-300"
                    >
                      {val.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
