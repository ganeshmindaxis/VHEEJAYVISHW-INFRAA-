import React, { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { CtaBand } from '../components/CtaBand';
import { getVerticalBySlug, VERTICALS } from '../data/verticals';

gsap.registerPlugin(ScrollTrigger);

export const VerticalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const vertical = getVerticalBySlug(slug);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current || !vertical) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-v-hero-img]',
        { scale: 1.08 },
        { scale: 1, duration: 1.2, ease: 'power2.out' }
      );
      gsap.to('[data-v-hero-img]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-v-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.fromTo(
        '[data-v-enter]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 84%', once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [vertical]);

  if (!vertical) {
    return <Navigate to="/verticals/industrial" replace />;
  }

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title={`${vertical.navTitle} | Verticals`}
        description={vertical.subtitle}
        path={`/verticals/${vertical.slug}`}
        image={vertical.heroImage}
      />

      {/* Centered Full-Bleed Background Image Hero with Opposing Left/Right GSAP Motion */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Verticals' },
          { label: vertical.shortTitle },
        ]}
        eyebrow={vertical.eyebrow}
        title={vertical.title}
        description={vertical.subtitle}
        image={vertical.heroImage}
        imageAlt={vertical.heroImageAlt}
      />

      {/* Sibling Verticals Switcher Bar */}
      <div className="bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex items-center gap-2 py-3 overflow-x-auto">
          {VERTICALS.map((v) => {
            const active = v.slug === vertical.slug;
            return (
              <Link
                key={v.slug}
                to={`/verticals/${v.slug}`}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-[3px] text-[12px] font-[var(--font-mono)] font-semibold uppercase tracking-[0.1em] transition-colors border ${
                  active
                    ? 'bg-[#0182DE] border-[#0182DE] text-white'
                    : 'bg-[#F4F7FB] border-[#D0DBE8] text-[#1E2D40] hover:border-[#0182DE] hover:text-[#0067B8]'
                }`}
              >
                {v.shortTitle}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Overview & Sectors */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-126px)] lg:flex lg:items-center bg-[#F4F7FB] border-b border-[#D0DBE8]">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-5" data-reveal>
              <SectionHeading
                eyebrow="Overview"
                title={vertical.overviewTitle}
              />
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#1E2D40]">
                {vertical.overviewCopy.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Enquiry: ${vertical.navTitle}`)}`}
                  className="inline-flex items-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px]"
                >
                  Enquire About {vertical.shortTitle}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {vertical.slug === 'steel-peb' && (
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#0067B8] hover:text-[#0A1626] link-underline"
                  >
                    Detailed Product Specs
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {vertical.sectors && (
              <div
                className="lg:col-span-5 bg-white border border-[#D0DBE8] p-6 sm:p-8 rounded-[3px]"
                data-reveal
              >
                <p className="font-[var(--font-mono)] text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8] pb-3.5 border-b border-[#E8EEF6]">
                  {vertical.sectorsTitle ?? 'Key Sectors'}
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {vertical.sectors.map((sector) => (
                    <li
                      key={sector}
                      className="flex items-center gap-2.5 text-[14px] text-[#1E2D40]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#0182DE] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Capabilities / Offerings Grid */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#FFFFFF] border-b border-[#D0DBE8]">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 sm:mb-10" data-reveal>
            <SectionHeading
              eyebrow="Scope & Offerings"
              title={vertical.offeringsTitle}
            />
          </div>

          <div
            data-stagger-group
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              vertical.offerings.length >= 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-5 items-stretch`}
          >
            {vertical.offerings.map((item, idx) => (
              <article
                key={item.title}
                data-stagger-item
                className="group relative bg-[#F4F7FB] border border-[#D0DBE8] hover:border-[#0A1626] p-6 sm:p-7 rounded-[4px] overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(10,22,38,0.32)] flex flex-col justify-between h-full"
              >
                {/* Unique Top-Left Corner Circle Bloom -> Midnight Navy Fill */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1626] via-[#112238] to-[#005DA8] transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:circle(0%_at_8%_12%)] group-hover:[clip-path:circle(165%_at_8%_12%)]"
                />
                {/* Subtle corner glow ring */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -left-10 w-28 h-28 rounded-full bg-[#45B8FC]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-[var(--font-mono)] text-[11.5px] font-bold tracking-[0.14em] text-[#0182DE] group-hover:text-[#45B8FC] transition-colors duration-300">
                    0{idx + 1}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#6B7E93] opacity-60 group-hover:opacity-100 group-hover:text-[#45B8FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 mt-5">
                  <h3 className="font-[var(--font-display)] text-[19px] font-semibold tracking-[-0.02em] text-[#0A1626] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.62] text-[#516276] group-hover:text-[#D5E3F2] transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Optional EPC Execution Stages */}
      {vertical.processSteps && (
        <section className="py-12 sm:py-16 bg-[#E8EEF6] border-b border-[#D0DBE8]">
          <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="mb-8" data-reveal>
              <SectionHeading
                eyebrow="Execution Framework"
                title={vertical.processTitle ?? 'Delivery Stages'}
              />
            </div>

            <div
              data-stagger-group
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch"
            >
              {vertical.processSteps.map((s) => (
                <div
                  key={s.step}
                  data-stagger-item
                  className="group relative bg-white border border-[#D0DBE8] hover:border-[#0182DE] p-6 rounded-[4px] overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-18px_rgba(1,130,222,0.38)] h-full"
                >
                  {/* Unique Left-to-Right Cobalt Slide Fill */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#005DA8] via-[#0182DE] to-[#0CA0F5] transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0%_100%_0%_0%)] group-hover:[clip-path:inset(0%_0%_0%_0%)]"
                  />
                  <div className="relative z-10">
                    <span className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.14em] text-[#0182DE] group-hover:text-white/90 transition-colors duration-300">
                      Stage {s.step}
                    </span>
                    <h3 className="mt-2 font-[var(--font-display)] text-[18px] font-semibold text-[#0A1626] group-hover:text-white transition-colors duration-300">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#516276] group-hover:text-[#F4F7FB]/92 transition-colors duration-300">
                      {s.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow={vertical.shortTitle}
        title={vertical.ctaTitle}
        description={vertical.ctaDescription}
      />
    </div>
  );
};
