import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  badge?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  badge,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  // Split title cleanly into two balanced visual halves so React owns 100% of DOM nodes
  const words = title.split(' ');
  const mid = Math.ceil(words.length / 2);
  const firstHalf = words.slice(0, mid).join(' ');
  const secondHalf = words.slice(mid).join(' ');

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !heroRef.current) return;

      gsap.fromTo(
        '[data-ph-img]',
        { scale: 1.1 },
        { scale: 1, duration: 1.35, ease: 'power2.out' }
      );
      gsap.to('[data-ph-img]', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });

      tl.fromTo(
        '[data-ph-crumb]',
        { x: -48, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05 }
      );

      if (heroRef.current.querySelector('[data-ph-badge]')) {
        tl.fromTo(
          '[data-ph-badge]',
          { x: 48, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.05 },
          '-=0.88'
        );
      }

      tl.fromTo(
        '[data-ph-line-left]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.85, ease: 'power2.out' },
        '-=0.78'
      )
        .fromTo(
          '[data-ph-line-right]',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power2.out' },
          '<'
        )
        .fromTo(
          '[data-ph-eyebrow]',
          { x: -38, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0 },
          '-=0.7'
        )
        // Smooth slow opposing LEFT / RIGHT headline halves
        .fromTo(
          '[data-ph-half-1]',
          { x: -82, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.35 },
          '-=0.72'
        );

      if (secondHalf) {
        tl.fromTo(
          '[data-ph-half-2]',
          { x: 82, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.35 },
          '-=1.15'
        );
      }

      tl.fromTo(
        '[data-ph-desc]',
        { x: 56, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.25, ease: 'power2.out' },
        '-=0.92'
      );
    },
    { scope: heroRef, dependencies: [image, title, eyebrow] }
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-[340px] sm:min-h-[395px] lg:min-h-[435px] flex items-center justify-center bg-[#0A1626] overflow-hidden border-b border-[#D0DBE8]"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          data-ph-img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,22,38,0.78)_0%,rgba(10,22,38,0.62)_58%,rgba(10,22,38,0.44)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1626]/55 via-transparent to-[#0A1626]/30" />
      </div>

      {/* Subtle Prism Light-Refraction Ambient Flares */}
      <span
        aria-hidden="true"
        className="prism-orb absolute -top-24 -left-16 z-0 w-[300px] h-[300px] bg-gradient-to-br from-[#45B8FC]/30 via-[#67E8F9]/15 to-transparent"
      />
      <span
        aria-hidden="true"
        className="prism-orb prism-orb-delay absolute -bottom-24 right-[8%] z-0 w-[280px] h-[280px] bg-gradient-to-tl from-[#818CF8]/24 via-[#0182DE]/22 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(120deg,transparent_22%,rgba(103,232,249,0.07)_42%,rgba(255,255,255,0.1)_50%,rgba(129,140,248,0.07)_58%,transparent_76%)]"
      />

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <nav
            aria-label="Breadcrumb"
            data-ph-crumb
            className="mb-4 flex flex-wrap items-center justify-center gap-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#D0DBE8] will-change-transform"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <span className="opacity-55">/</span>}
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to} className="hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? 'text-[#45B8FC]' : ''}>{crumb.label}</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {badge && (
            <div data-ph-badge className="mb-3.5 flex justify-center will-change-transform">
              {badge}
            </div>
          )}

          <div className="inline-flex items-center justify-center gap-3 mb-3.5">
            <span
              data-ph-line-left
              className="h-[2.5px] w-8 bg-[#45B8FC] rounded-full origin-right"
              aria-hidden="true"
            />
            <span
              data-ph-eyebrow
              className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#45B8FC] font-bold will-change-transform"
            >
              {eyebrow}
            </span>
            <span
              data-ph-line-right
              className="h-[2.5px] w-8 bg-[#45B8FC] rounded-full origin-left"
              aria-hidden="true"
            />
          </div>

          <h1 className="font-[var(--font-display)] font-semibold text-[clamp(1.85rem,3.3vw,3rem)] leading-[1.12] tracking-[-0.03em] text-white text-center">
            <span data-ph-half-1 className="block will-change-transform">
              {firstHalf}
            </span>
            {secondHalf && (
              <span data-ph-half-2 className="block text-[#8FD3FE] mt-0.5 will-change-transform">
                {secondHalf}
              </span>
            )}
          </h1>

          <p
            data-ph-desc
            className="mt-4 max-w-2xl mx-auto text-[14.5px] sm:text-[15.5px] leading-[1.66] text-[#E8EEF6]/92 text-center will-change-transform"
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
