import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'Industrial Building Construction',
  'RCC & Concrete Foundations',
  'Site Development & Earthwork',
  'Heavy Steel Fabrication',
  'Structural Steel & PEB Erection',
  'Approach Roads & Drainage',
  'Compound & Retaining Walls',
  'Masonry, Plastering & Waterproofing',
  'QA/QC & Site Supervision',
];

export const KineticMarquee: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = trackRef.current;
    if (prefersReduced || !track) return;

    tweenRef.current = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });

    const directionTrigger = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        if (!tweenRef.current) return;
        const targetScale = self.direction === 1 ? 1 : -1;
        gsap.to(tweenRef.current, { timeScale: targetScale, duration: 0.4, ease: 'power2.out' });
      },
    });

    return () => {
      directionTrigger.kill();
      tweenRef.current?.kill();
    };
  }, []);

  const handleSpeed = (rate: number) => {
    if (!tweenRef.current) return;
    gsap.to(tweenRef.current, { timeScale: rate, duration: 0.45, ease: 'power2.out' });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => handleSpeed(0.28)}
      onMouseLeave={() => handleSpeed(1)}
      aria-label="Core capabilities ticker"
      className="relative bg-[#0A1626] border-b border-white/10 py-3.5 overflow-hidden select-none"
    >
      {/* Subtle edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#0A1626] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#0A1626] to-transparent z-10"
        aria-hidden="true"
      />

      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-[var(--font-display)] text-[13.5px] sm:text-[14.5px] font-medium tracking-[0.04em] uppercase text-[#E8EEF6]/92 px-6 sm:px-8 whitespace-nowrap">
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#45B8FC] shadow-[0_0_10px_2px_rgba(69,184,252,0.55)] shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
