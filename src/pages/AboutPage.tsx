import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { CtaBand } from '../components/CtaBand';
import { CoreValuesSection } from '../components/CoreValuesSection';
import { COMPANY, JOURNEY_MILESTONES } from '../data/company';

gsap.registerPlugin(ScrollTrigger);

export const AboutPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-hero-img]',
        { scale: 1.08 },
        { scale: 1, duration: 1.25, ease: 'power2.out' }
      );
      gsap.to('[data-about-hero-img]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-about-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.fromTo(
        '[data-page-enter]',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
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

      // Scroll-drawn central timeline spine
      const spine = rootRef.current?.querySelector<HTMLElement>('[data-timeline-progress]');
      const timelineWrap = rootRef.current?.querySelector<HTMLElement>('[data-timeline-wrap]');
      if (spine && timelineWrap) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineWrap,
              start: 'top 72%',
              end: 'bottom 65%',
              scrub: 0.4,
            },
          }
        );
      }

      // Alternating timeline milestone cards
      gsap.utils.toArray<HTMLElement>('[data-timeline-item]').forEach((item, idx) => {
        gsap.fromTo(
          item,
          { y: 30, x: idx % 2 === 0 ? -18 : 18, opacity: 0 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="About the Company"
        description="Learn about VHEEJAYVISHW INFRAA PVT LTD—our focus on industrial roofing systems, PEB components, vision, mission, core values, and commitment to quality."
        path="/about"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About the Company' },
        ]}
        eyebrow={`About ${COMPANY.legalName}`}
        title="Precision steel infrastructure guided by integrity and craft."
        description="Focused on industrial roofing sheets, insulated panels, structural secondary framing, and coordinated building-envelope solutions designed for dependable long-term use."
        image="/images/about-steel-facility.webp"
        imageAlt="Clean modern industrial facility for precision steel roll forming"
      />

      {/* Company Overview */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#F4F7FB]">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Image Column */}
            <div className="lg:col-span-6 space-y-4" data-reveal>
              <div className="img-zoom-wrap rounded-[4px] border border-[#D0DBE8] overflow-hidden bg-[#E8EEF6] shadow-[0_22px_44px_-24px_rgba(10,22,38,0.18)]">
                <img
                  src="/images/vertical-industrial-epc.webp"
                  alt="Modern steel-framed industrial facility built for precision operations"
                  className="w-full aspect-[16/10] max-h-[380px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Domain', value: 'Steel & EPC' },
                  { label: 'Roll Forming', value: 'Up to 14m' },
                  { label: 'Location', value: 'Pune, India' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-[#D0DBE8] px-3.5 py-3 rounded-[3px]"
                  >
                    <p className="font-[var(--font-mono)] text-[9.5px] uppercase tracking-[0.12em] text-[#0067B8]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-[var(--font-display)] text-[14px] sm:text-[15px] font-semibold text-[#0A1626]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-6" data-reveal>
              <div className="inline-flex items-center gap-3 mb-3.5">
                <span className="h-[2.5px] w-9 bg-[#0182DE] rounded-full" aria-hidden="true" />
                <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#0067B8] font-bold">
                  Company Overview
                </span>
              </div>
              <h2 className="font-[var(--font-display)] text-[clamp(1.65rem,2.7vw,2.45rem)] font-semibold leading-[1.13] tracking-[-0.028em] text-[#0A1626]">
                Built for contractors, engineers, and industry leaders.
              </h2>

              <div className="mt-5 space-y-4 text-[15px] sm:text-[15.5px] leading-[1.74] text-[#1E2D40]">
                <p>
                  <strong className="font-semibold text-[#0A1626]">{COMPANY.legalName}</strong>{' '}
                  serves the industrial construction and pre-engineered building (PEB) ecosystem
                  with core building-envelope components—spanning PPGI and Galvalume roofing
                  sheets, curved and crimped profiles, insulated sandwich PUF panels, cold-formed
                  C &amp; Z purlins, industrial ventilation accessories, and custom cut-to-length
                  roll-forming services.
                </p>
                <p>
                  Industrial spaces depend on envelopes that withstand intense weather, streamline
                  thermal comfort, and assemble predictably on site. Our work centers on bringing
                  together accurate manufacturing, clear product communication, and reliable
                  dispatch coordination so every structure rests on well-specified steel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#E8EEF6] border-y border-[#D0DBE8]">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch" data-reveal>
            {/* Vision — Dark Navy blooming into Luminous Corporate Blue from center */}
            <article className="group relative bg-[#0A1626] text-[#F4F7FB] p-9 sm:p-11 rounded-[4px] border border-white/10 hover:border-[#45B8FC]/60 flex flex-col justify-between h-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-22px_rgba(1,130,222,0.45)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#005DA8] via-[#0182DE] to-[#0A1626] transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0%_50%_0%_50%)] group-hover:[clip-path:inset(0%_0%_0%_0%)]"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 text-[#45B8FC] group-hover:text-white mb-6 transition-colors duration-300">
                  <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" aria-hidden="true" />
                  <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em]">
                    Our Vision
                  </span>
                </div>
                <h2 className="font-[var(--font-display)] text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium leading-[1.24] tracking-[-0.02em] group-hover:translate-x-1 transition-transform duration-300">
                  To set a trusted standard in precision-engineered steel building envelopes.
                </h2>
              </div>
              <p className="relative z-10 mt-7 text-[15px] leading-[1.72] text-[#9DB2C9] group-hover:text-[#F4F7FB]/95 transition-colors duration-300">
                We aspire to be recognized for architectural clarity, consistent industrial quality,
                and forward-thinking manufacturing practices that elevate modern warehousing,
                manufacturing, and commercial infrastructure.
              </p>
            </article>

            {/* Mission — Crisp White sweeping horizontally into Deep Midnight Navy */}
            <article className="group relative bg-[#FFFFFF] text-[#0A1626] p-9 sm:p-11 rounded-[4px] border border-[#D0DBE8] hover:border-[#0A1626] flex flex-col justify-between h-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-22px_rgba(10,22,38,0.38)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1626] via-[#112238] to-[#005DA8] transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0%_50%_0%_50%)] group-hover:[clip-path:inset(0%_0%_0%_0%)]"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 text-[#0067B8] group-hover:text-[#45B8FC] mb-6 transition-colors duration-300">
                  <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-400" aria-hidden="true" />
                  <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em]">
                    Our Mission
                  </span>
                </div>
                <h2 className="font-[var(--font-display)] text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium leading-[1.24] tracking-[-0.02em] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  Empowering project teams with accurate components and accountable service.
                </h2>
              </div>
              <p className="relative z-10 mt-7 text-[15px] leading-[1.72] text-[#516276] group-hover:text-[#D5E3F2] transition-colors duration-300">
                To deliver roofing profiles, insulated cladding, secondary framing, and ventilation
                systems tailored to project dimensions—minimizing on-site waste, supporting safe
                erection, and honoring clear commitments to every customer.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Journey — Unique Alternating Architectural Spine Timeline */}
      <section className="py-12 sm:py-14 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#F4F7FB] overflow-hidden">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-10" data-reveal>
            <SectionHeading
              align="center"
              eyebrow="Our Journey"
              title="Milestones built on steady engineering progress."
              description="How our capabilities evolved across industrial roofing, roll forming, insulated cladding, and structural steel."
            />
          </div>

          <div data-timeline-wrap className="relative max-w-5xl mx-auto">
            {/* Background track spine (left on mobile, center on desktop) */}
            <div
              className="absolute top-0 bottom-0 left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[#D0DBE8]"
              aria-hidden="true"
            />
            {/* Scroll-drawn active blue spine */}
            <div
              data-timeline-progress
              className="absolute top-0 bottom-0 left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-[#23B2FE] via-[#0182DE] to-[#0067B8] origin-top"
              aria-hidden="true"
            />

            <div className="space-y-4 sm:space-y-5">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const displayYear = item.period.split(' ')[0];

                return (
                  <div
                    key={item.period}
                    data-timeline-item
                    className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                  >
                    {/* Center / Left Node Dot */}
                    <div
                      className="absolute left-[19px] md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-5 h-5 rounded-full bg-[#F4F7FB] border-2 border-[#0182DE] shadow-[0_0_0_3px_rgba(1,130,222,0.12)]"
                      aria-hidden="true"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#0182DE]" />
                    </div>

                    {/* Horizontal blueprint connector tick (desktop only) */}
                    <div
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1.5px] w-9 bg-[#0182DE]/45 ${
                        isLeft ? 'right-1/2 mr-2.5' : 'left-1/2 ml-2.5'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Card Slot */}
                    <div
                      className={`pl-11 md:pl-0 ${
                        isLeft
                          ? 'md:col-start-1 md:pr-12'
                          : 'md:col-start-2 md:pl-12'
                      }`}
                    >
                      <article className="card-elevate group relative bg-white border border-[#D0DBE8] hover:border-[#0182DE] rounded-[4px] p-5 sm:p-6 overflow-hidden shadow-[0_12px_28px_-20px_rgba(10,22,38,0.16)]">
                        {/* Subtle top blue accent bar */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0182DE] to-[#23B2FE] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          aria-hidden="true"
                        />
                        {/* Oversized translucent architectural year watermark */}
                        <span
                          className="pointer-events-none select-none absolute -bottom-2 right-3 font-[var(--font-display)] font-bold text-[50px] sm:text-[62px] leading-none tracking-[-0.04em] text-[#E8EEF6] group-hover:text-[#0182DE]/10 transition-colors duration-500"
                          aria-hidden="true"
                        >
                          {displayYear}
                        </span>

                        <div className="relative z-10">
                          <div className="inline-flex items-center gap-2 bg-[#0182DE]/8 border border-[#0182DE]/20 px-3 py-0.5 rounded-full mb-2.5">
                            <span className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-[#0067B8]">
                              {item.period}
                            </span>
                          </div>

                          <h3 className="font-[var(--font-display)] text-[18px] sm:text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0A1626] group-hover:text-[#0067B8] transition-colors">
                            {item.title}
                          </h3>

                          <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#516276]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Animated Interactive Architectural Grid */}
      <CoreValuesSection />

      {/* Approach to Quality & Customer Commitment */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#F4F7FB]">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-10" data-reveal>
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
                  <p className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                    Approach to Quality
                  </p>
                </div>
                <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#0A1626]">
                  Measured at every stage of conversion.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#516276]">
                  Consistent steel performance begins with careful coil handling, calibrated
                  roll-forming geometry, clean shearing, and protective bundling prior to
                  dispatch. Our workflow prioritizes verifiable dimensional accuracy before
                  materials leave for site.
                </p>
              </div>

              <div className="pt-8 border-t border-[#D0DBE8]">
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
                  <p className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                    Commitment to Customers
                  </p>
                </div>
                <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#0A1626]">
                  Clear answers. Steady coordination.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#516276]">
                  Whether you are an industrial fabricator sourcing custom-length sheets or a
                  corporate project team reviewing insulated cladding options, we aim to provide
                  straightforward technical information, realistic timelines, and responsive
                  follow-through.
                </p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.06em] text-[#0A1626] hover:text-[#0182DE] link-underline"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <div className="img-zoom-wrap rounded-[2px] border border-[#D0DBE8] overflow-hidden">
                <img
                  src="/images/quality-engineering.webp"
                  alt="Technical inspection of precision metal roofing profiles and drawings"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};
