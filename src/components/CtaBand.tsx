import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { COMPANY } from '../data/company';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  eyebrow = 'Start a Technical Discussion',
  title = 'Planning an industrial roof, PEB envelope, or insulated facility?',
  description = 'Share your drawings, tentative spans, or material schedule with our team for clear product guidance and timely quotation coordination.',
}) => {
  const bandRef = useRef<HTMLElement | null>(null);
  const words = title.split(' ');

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !bandRef.current) return;

      gsap.fromTo(
        '[data-cta-grid]',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '[data-cta-orb]',
        { scale: 0.85, opacity: 0.35 },
        {
          scale: 1.2,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        '[data-cta-word]',
        { yPercent: 112, rotateX: -65, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-cta-btn]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: bandRef, dependencies: [title] }
  );

  return (
    <section
      ref={bandRef}
      data-no-scrub
      className="relative bg-gradient-to-br from-[#082C54] via-[#0A2547] to-[#061A33] text-[#F4F7FB] overflow-hidden border-t border-white/10"
    >
      <div
        data-cta-grid
        className="absolute -inset-y-10 inset-x-0 bg-arch-grid-dark pointer-events-none will-change-transform"
        aria-hidden="true"
      />
      <div
        data-cta-orb
        className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-[#0182DE]/22 blur-[100px] pointer-events-none will-change-transform"
        aria-hidden="true"
      />
      <div
        className="absolute -left-20 -bottom-20 w-[300px] h-[300px] rounded-full bg-[#D99A2B]/14 blur-[95px] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-20 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="h-[2.5px] w-9 bg-[#F3C46B] rounded-full" aria-hidden="true" />
              <span className="text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#F3C46B] font-bold">
                {eyebrow}
              </span>
            </div>
            <h2
              className="font-[var(--font-display)] text-[clamp(1.65rem,2.8vw,2.5rem)] font-semibold leading-[1.14] tracking-[-0.028em] text-[#F4F7FB] flex flex-wrap gap-x-[0.25em] gap-y-0.5"
              style={{ perspective: '850px' }}
            >
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5 -mb-0.5">
                  <span data-cta-word className="inline-block will-change-transform origin-bottom">
                    {word}
                  </span>
                </span>
              ))}
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#9DB2C9] max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4">
            <Link
              data-cta-btn
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#0182DE] hover:bg-[#0067B8] text-white px-7 py-4 text-[13px] font-medium uppercase tracking-[0.06em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(1,130,222,0.65)] rounded-[3px] w-full sm:w-auto lg:min-w-[260px]"
            >
              Submit Project Enquiry
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              data-cta-btn
              href={COMPANY.phones[0].href}
              className="inline-flex items-center justify-center gap-2.5 border border-white/22 hover:border-[#45B8FC] text-[#F4F7FB] hover:text-[#45B8FC] px-7 py-4 text-[13px] font-medium tracking-[0.04em] transition-all duration-300 hover:-translate-y-0.5 rounded-[3px] w-full sm:w-auto lg:min-w-[260px]"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              {COMPANY.phones[0].number}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
