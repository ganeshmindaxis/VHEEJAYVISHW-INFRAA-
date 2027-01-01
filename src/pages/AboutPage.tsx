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
  const vmFloodRef = useRef<HTMLDivElement | null>(null);
  const qualityFloodRef = useRef<HTMLDivElement | null>(null);

  const triggerFlood = (
    e: React.MouseEvent<HTMLElement>,
    flood: HTMLDivElement | null,
    enter: boolean
  ) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !flood) return;
    const sec = e.currentTarget;
    const rect = sec.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));

    gsap.killTweensOf(flood);
    if (enter) {
      sec.setAttribute('data-sec-hovered', 'true');
      gsap.fromTo(
        flood,
        { clipPath: `circle(0% at ${xPct}% ${yPct}%)` },
        { clipPath: `circle(155% at ${xPct}% ${yPct}%)`, duration: 0.85, ease: 'power3.out' }
      );
    } else {
      sec.removeAttribute('data-sec-hovered');
      gsap.to(flood, {
        clipPath: `circle(0% at ${xPct}% ${yPct}%)`,
        duration: 0.65,
        ease: 'power3.inOut',
      });
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Scroll-drawn central timeline spine (blue -> gold)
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
              start: 'top 74%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      // Alternating crossing timeline milestone cards
      gsap.utils.toArray<HTMLElement>('[data-timeline-item]').forEach((item, idx) => {
        gsap.fromTo(
          item,
          { y: 24, x: idx % 2 === 0 ? -56 : 56, opacity: 0.35 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 92%',
              end: 'top 58%',
              scrub: 1.0,
            },
          }
        );
      });

      // Desktop crossing Left <-> Right scroll animations on split sections & Vision/Mission
      mm.add('(min-width: 1024px)', () => {
        // Vision & Mission crossing cards
        const vmGrid = rootRef.current?.querySelector<HTMLElement>('[data-vm-grid]');
        const vmCards = rootRef.current?.querySelectorAll<HTMLElement>('[data-vm-card]');
        if (vmGrid && vmCards && vmCards.length >= 2) {
          gsap.fromTo(
            vmCards[0],
            { xPercent: 80, scale: 0.94, opacity: 0.85 },
            {
              xPercent: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: vmGrid,
                start: 'top 95%',
                end: 'center 54%',
                scrub: 1.4,
              },
            }
          );
          gsap.fromTo(
            vmCards[1],
            { xPercent: -80, scale: 0.94, opacity: 0.85 },
            {
              xPercent: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: vmGrid,
                start: 'top 95%',
                end: 'center 54%',
                scrub: 1.4,
              },
            }
          );
        }

        // Overview opposing gentle drift
        const ovGrid = rootRef.current?.querySelector<HTMLElement>('[data-overview-grid]');
        const ovLeft = ovGrid?.querySelector<HTMLElement>('[data-ov-left]');
        const ovRight = ovGrid?.querySelector<HTMLElement>('[data-ov-right]');
        if (ovGrid && ovLeft && ovRight) {
          gsap.fromTo(
            ovLeft,
            { x: -64, opacity: 0.5 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: ovGrid,
                start: 'top 94%',
                end: 'center 56%',
                scrub: 1.2,
              },
            }
          );
          gsap.fromTo(
            ovRight,
            { x: 64, opacity: 0.5 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: ovGrid,
                start: 'top 94%',
                end: 'center 56%',
                scrub: 1.2,
              },
            }
          );
        }

        // Quality & Customer Commitment — full crossing Left <-> Right (matching Home 50/50 showcase)
        const qGrid = rootRef.current?.querySelector<HTMLElement>('[data-quality-grid]');
        const qLeft = qGrid?.querySelector<HTMLElement>('[data-q-left]');
        const qRight = qGrid?.querySelector<HTMLElement>('[data-q-right]');
        if (qGrid && qLeft && qRight) {
          gsap.fromTo(
            qLeft,
            { xPercent: 100, scale: 0.94, opacity: 0.85 },
            {
              xPercent: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: qGrid,
                start: 'top 95%',
                end: 'center center',
                scrub: 1.5,
              },
            }
          );
          gsap.fromTo(
            qRight,
            { xPercent: -100, scale: 0.94, opacity: 0.85 },
            {
              xPercent: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: qGrid,
                start: 'top 95%',
                end: 'center center',
                scrub: 1.5,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => {
      try {
        mm.revert();
        ctx.revert();
      } catch {
        // Safe cleanup on route transitions
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="About the Company"
        description="Learn about VHEEJAYVISHW INFRAA PVT LTD—industrial building construction, RCC foundations, heavy steel fabrication, PEB erection, site development, and civil QA/QC supervision."
        path="/about"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About the Company' },
        ]}
        eyebrow={`About ${COMPANY.legalName}`}
        title="Industrial construction & civil engineering guided by integrity."
        description="Focused on RCC foundations, factory buildings, site development, heavy steel fabrication, PEB erection, and accountable site supervision."
        image="/images/hero-about-banner.webp"
        imageAlt="Civil engineer in a safety helmet holding structural blueprints at a construction site with a tower crane at golden sunrise"
        imageClassName="object-[50%_20%]"
        overlayClassName="bg-gradient-to-b from-[#081C33]/40 via-[#081C33]/32 to-[#081C33]/50"
      />

      {/* Company Overview (White Canvas + Warm Gold-Accented Capability Cards) */}
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-white border-b border-[#D0DBE8] overflow-hidden">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div
            data-overview-grid
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            {/* Left Image Column */}
            <div data-ov-left className="lg:col-span-6 space-y-4 will-change-transform">
              <div className="img-zoom-wrap rounded-[5px] border border-[#D0DBE8] overflow-hidden bg-[#E8EEF6] shadow-[0_22px_44px_-24px_rgba(10,22,38,0.18)]">
                <img
                  src="/images/civil-qaqc-supervision.webp"
                  alt="Civil engineers inspecting structural drawings and surveying setup on site"
                  className="w-full aspect-[16/10] max-h-[380px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Domain', value: 'Civil & EPC' },
                  { label: 'Core Work', value: 'RCC & PEB' },
                  { label: 'Location', value: 'Pune, India' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#FAF7F2] border border-[#E5DEC9] border-t-[3px] border-t-[#D99A2B] px-3.5 py-3 rounded-[4px]"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#A87216]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[14px] sm:text-[15px] font-bold text-[#0A1626]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Text Column */}
            <div data-ov-right className="lg:col-span-6 will-change-transform">
              <div className="inline-flex items-center gap-3 mb-3.5">
                <span className="h-[2.5px] w-9 bg-[#0182DE] rounded-full" aria-hidden="true" />
                <span className="text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#0067B8] font-bold">
                  Company Overview
                </span>
              </div>
              <h2 className="text-[clamp(1.65rem,2.7vw,2.45rem)] font-bold leading-[1.13] tracking-[-0.02em] text-[#0A1626]">
                Built for contractors, engineers, and industry leaders.
              </h2>

              <div className="mt-5 space-y-4 text-[15px] sm:text-[15.5px] leading-[1.74] text-[#1E2D40]">
                <p>
                  <strong className="font-semibold text-[#0A1626]">{COMPANY.legalName}</strong>{' '}
                  serves the industrial construction and civil engineering sector with core site
                  execution—spanning factory and warehouse construction, RCC foundations, plinth
                  beams, retaining walls, earthwork grading, internal roads, storm-water drainage,
                  heavy steel fabrication, PEB erection, and masonry works.
                </p>
                <p>
                  Durable industrial facilities depend on accurate drawings, strong foundations,
                  and disciplined supervision. Our work centers on bringing together practical
                  civil engineering, transparent BOQ tracking, and safety-first execution across
                  every project stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Full-Section Cursor-Origin Sapphire Flood + Crossing Cards */}
      <section
        onMouseEnter={(e) => triggerFlood(e, vmFloodRef.current, true)}
        onMouseLeave={(e) => triggerFlood(e, vmFloodRef.current, false)}
        className="group/vm relative py-14 sm:py-18 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-br from-[#EDF5FC] via-[#E6F0FA] to-[#DCE8F6] border-b border-[#D0DBE8] overflow-hidden"
      >
        <div
          ref={vmFloodRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#072B52] via-[#015BA8] to-[#081F3D] will-change-[clip-path]"
          style={{ clipPath: 'circle(0% at 50% 50%)' }}
        >
          <span
            className="absolute inset-0 opacity-[0.065]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #9DD7FF 1px, transparent 1px), linear-gradient(to bottom, #9DD7FF 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />
          <span className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#45B8FC]/24 blur-[100px]" />
          <span className="absolute -bottom-24 -left-20 w-[340px] h-[340px] rounded-full bg-[#D99A2B]/18 blur-[96px]" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <SectionHeading
              align="center"
              eyebrow="Purpose & Direction"
              title="Guided by clear vision and accountable execution."
              className="[&_h2]:transition-colors [&_h2]:duration-300 [&_[data-sh-eyebrow]]:transition-colors [&_[data-sh-eyebrow]]:duration-300 group-data-[sec-hovered=true]/vm:[&_h2]:!text-white group-data-[sec-hovered=true]/vm:[&_[data-sh-eyebrow]]:!text-[#F3C46B]"
            />
          </div>

          <div
            data-vm-grid
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch"
          >
            {/* Vision Card */}
            <article
              data-vm-card
              className="group relative z-20 bg-[#0A1626] text-[#F4F7FB] p-9 sm:p-11 rounded-[6px] border border-white/12 hover:border-[#F3C46B]/65 flex flex-col justify-between h-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-[0_24px_48px_-22px_rgba(7,43,82,0.4)] will-change-transform"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#005DA8] via-[#0182DE] to-[#0A1626] transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0%_50%_0%_50%)] group-hover:[clip-path:inset(0%_0%_0%_0%)]"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 text-[#F3C46B] group-hover:text-white mb-6 transition-colors duration-300">
                  <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" aria-hidden="true" />
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em]">
                    Our Vision
                  </span>
                </div>
                <h2 className="text-[clamp(1.45rem,2.3vw,1.9rem)] font-semibold leading-[1.24] tracking-[-0.02em] group-hover:translate-x-1 transition-transform duration-300">
                  To set a trusted standard in industrial construction &amp; civil engineering.
                </h2>
              </div>
              <p className="relative z-10 mt-7 text-[15px] leading-[1.72] text-[#C6D5E6] group-hover:text-white/95 transition-colors duration-300">
                We aspire to be recognized for structural reliability, disciplined site safety, and
                transparent engineering practices that elevate modern factories, warehouses, and
                heavy steel fabrication facilities.
              </p>
            </article>

            {/* Mission Card */}
            <article
              data-vm-card
              className="group relative z-10 bg-white text-[#0A1626] p-9 sm:p-11 rounded-[6px] border border-[#D0DBE8] border-t-[4px] border-t-[#D99A2B] hover:border-[#0A1626] flex flex-col justify-between h-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-[0_24px_48px_-22px_rgba(10,22,38,0.22)] will-change-transform"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1626] via-[#112238] to-[#005DA8] transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0%_50%_0%_50%)] group-hover:[clip-path:inset(0%_0%_0%_0%)]"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 text-[#0067B8] group-hover:text-[#F3C46B] mb-6 transition-colors duration-300">
                  <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-400" aria-hidden="true" />
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em]">
                    Our Mission
                  </span>
                </div>
                <h2 className="text-[clamp(1.45rem,2.3vw,1.9rem)] font-semibold leading-[1.24] tracking-[-0.02em] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  Delivering solid foundations, steel structures &amp; accountable site execution.
                </h2>
              </div>
              <p className="relative z-10 mt-7 text-[15px] leading-[1.72] text-[#516276] group-hover:text-[#D5E3F2] transition-colors duration-300">
                To execute RCC foundations, site development, masonry, heavy steel fabrication, and
                PEB erection accurately to drawings—honoring schedules, quality checkpoints, and
                clear commitments to every client.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Journey — Warm Architectural Ivory Band + Alternating Spine Timeline */}
      <section className="py-14 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-b from-[#FAF7F2] via-[#F7F3EC] to-[#EFEAE0] overflow-hidden">
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-10">
            <SectionHeading
              align="center"
              eyebrow="Our Journey"
              title="Milestones built on steady engineering progress."
              description="How our capabilities evolved across industrial civil works, RCC structures, site development, and heavy steel fabrication."
            />
          </div>

          <div data-timeline-wrap className="relative max-w-5xl mx-auto">
            <div
              className="absolute top-0 bottom-0 left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[#DFD7C8]"
              aria-hidden="true"
            />
            <div
              data-timeline-progress
              className="absolute top-0 bottom-0 left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2.5px] bg-gradient-to-b from-[#0182DE] via-[#45B8FC] to-[#D99A2B] origin-top"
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
                    className="relative grid grid-cols-1 md:grid-cols-2 items-center will-change-transform"
                  >
                    <div
                      className="absolute left-[19px] md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-5 h-5 rounded-full bg-[#FAF7F2] border-2 border-[#0182DE] shadow-[0_0_0_3px_rgba(217,154,43,0.18)]"
                      aria-hidden="true"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#D99A2B]" />
                    </div>

                    <div
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1.5px] w-9 bg-[#0182DE]/45 ${
                        isLeft ? 'right-1/2 mr-2.5' : 'left-1/2 ml-2.5'
                      }`}
                      aria-hidden="true"
                    />

                    <div
                      className={`pl-11 md:pl-0 ${
                        isLeft ? 'md:col-start-1 md:pr-12' : 'md:col-start-2 md:pl-12'
                      }`}
                    >
                      <article className="card-elevate group relative bg-white border border-[#E5DEC9] hover:border-[#0182DE] rounded-[5px] p-5 sm:p-6 overflow-hidden shadow-[0_12px_28px_-20px_rgba(10,22,38,0.16)]">
                        <span
                          className="pointer-events-none select-none absolute -bottom-2 right-3 font-bold text-[50px] sm:text-[62px] leading-none tracking-[-0.03em] text-[#EFEAE0] group-hover:text-[#0182DE]/10 transition-colors duration-500"
                          aria-hidden="true"
                        >
                          {displayYear}
                        </span>

                        <div className="relative z-10">
                          <div className="inline-flex items-center gap-2 bg-[#0182DE]/8 border border-[#0182DE]/20 px-3 py-0.5 rounded-full mb-2.5">
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0067B8]">
                              {item.period}
                            </span>
                          </div>

                          <h3 className="text-[18px] sm:text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#0A1626] group-hover:text-[#0067B8] transition-colors">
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

      {/* Core Values — Clean Architectural Gray & Pure White Grid */}
      <CoreValuesSection />

      {/* Approach to Quality & Customer Commitment — Pure White -> Soft Architectural Gray Flood + Crossing Swap */}
      <section
        onMouseEnter={(e) => triggerFlood(e, qualityFloodRef.current, true)}
        onMouseLeave={(e) => triggerFlood(e, qualityFloodRef.current, false)}
        className="group/q relative py-14 sm:py-18 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-white overflow-hidden"
      >
        <div
          ref={qualityFloodRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#F1F4F8] via-[#E6EBF1] to-[#DCE3EC] will-change-[clip-path]"
          style={{ clipPath: 'circle(0% at 50% 50%)' }}
        >
          <span
            className="absolute inset-0 opacity-[0.45]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(10,22,38,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,22,38,0.05) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />
          <span className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#0182DE]/8 blur-[100px]" />
          <span className="absolute -bottom-24 -right-20 w-[340px] h-[340px] rounded-full bg-white/60 blur-[96px]" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div
            data-quality-grid
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            <div data-q-left className="relative z-20 lg:col-span-6 space-y-10 will-change-transform">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
                  <p className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                    Approach to Quality
                  </p>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#0A1626]">
                  Measured at every stage of construction.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#475569]">
                  Consistent construction quality begins with accurate surveying, clean
                  excavation, verified reinforcement tying, proper shuttering alignment, concrete
                  testing, and disciplined curing. Our site workflow prioritizes verifiable
                  structural checks at every stage from foundation to handover.
                </p>
              </div>

              <div className="pt-8 border-t border-[#D8E0EA] group-data-[sec-hovered=true]/q:border-[#BAC6D6] transition-colors duration-300">
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
                  <p className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                    Commitment to Customers
                  </p>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#0A1626]">
                  Clear answers. Steady coordination.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#475569]">
                  Whether you are commissioning an industrial factory, RCC utility block, heavy
                  steel fabrication bay, or complete site development package, we aim to provide
                  straightforward engineering guidance, realistic timelines, and responsive
                  follow-through.
                </p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0067B8] hover:text-[#0A1626] link-underline transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div data-q-right className="relative z-10 lg:col-span-6 will-change-transform">
              <div className="img-zoom-wrap rounded-[6px] border border-[#D8E0EA] overflow-hidden shadow-[0_24px_48px_-22px_rgba(10,22,38,0.22)]">
                <img
                  src="/images/civil-rcc-foundations.webp"
                  alt="Active RCC foundation casting, steel reinforcement cages, and civil supervision on site"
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
