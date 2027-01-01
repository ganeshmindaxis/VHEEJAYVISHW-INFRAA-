import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Quote,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroSlider } from '../components/HeroSlider';
import { KineticMarquee } from '../components/KineticMarquee';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { SectionHeading } from '../components/SectionHeading';
import { COMPANY, KEY_CAPABILITIES } from '../data/company';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/testimonials';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const testimonialCardRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [showcasePhase, setShowcasePhase] = useState<'current' | 'completed'>('completed');

  const showcaseProjects = (
    showcasePhase === 'completed'
      ? [
          PROJECTS.find((p) => p.slug === 'corporate-admin-office-building'),
          PROJECTS.find((p) => p.slug === 'industrial-plant-civil-structure'),
        ]
      : [
          PROJECTS.find((p) => p.slug === 'industrial-logistics-hub-construction'),
          PROJECTS.find((p) => p.slug === 'peb-portal-frame-erection'),
        ]
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  const handleTestimonialChange = (nextIndex: number) => {
    const wrapped = (nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActiveTestimonial(wrapped);
    if (testimonialCardRef.current) {
      gsap.fromTo(
        testimonialCardRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Directional Scroll Reveals (text / headings)
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Curtain Clip-Path + Inner Image Zoom-Settle Animations
      gsap.utils.toArray<HTMLElement>('[data-img-curtain]').forEach((frame) => {
        const innerImg = frame.querySelector('img');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: 'top 85%',
            once: true,
          },
        });
        tl.fromTo(
          frame,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0, ease: 'power3.out' }
        );
        if (innerImg) {
          tl.fromTo(
            innerImg,
            { scale: 1.15 },
            { scale: 1.0, duration: 1.25, ease: 'power3.out' },
            0
          );
        }
      });

      // 5. Subtle Scroll Parallax Drift on Feature Images
      gsap.utils.toArray<HTMLElement>('[data-parallax-img]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      // 6. Staggered Directional Card Groups (left slides in, center rises, right slides in)
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>('[data-stagger-item]'));
        if (!items.length) return;
        items.forEach((item, idx) => {
          const col = idx % 3;
          const xOffset = items.length >= 3 ? (col === 0 ? -28 : col === 2 ? 28 : 0) : 0;
          gsap.fromTo(
            item,
            {
              x: xOffset,
              y: 42,
              rotateX: -14,
              scale: 0.93,
              opacity: 0,
              transformOrigin: '50% 100%',
            },
            {
              x: 0,
              y: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: (idx % 3) * 0.08 + Math.floor(idx / 3) * 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 84%',
                once: true,
              },
            }
          );
        });
      });

      // 7. Product Card Image Sweep Reveal + Continuous Parallax on Scroll
      gsap.utils.toArray<HTMLElement>('[data-product-img]').forEach((wrap, idx) => {
        const img = wrap.querySelector('img');
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.92,
            delay: (idx % 3) * 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 88%',
              once: true,
            },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14, yPercent: -4 },
            {
              scale: 1.02,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: wrap,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      });

      // 8. Opposing horizontal scroll drift on About capability cards
      const capCards = rootRef.current?.querySelectorAll('[data-cap-drift]');
      if (capCards && capCards.length >= 2) {
        gsap.fromTo(
          capCards[0],
          { x: -18 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: capCards[0], start: 'top 95%', end: 'top 55%', scrub: 0.5 },
          }
        );
        gsap.fromTo(
          capCards[1],
          { x: 18 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: capCards[1], start: 'top 95%', end: 'top 55%', scrub: 0.5 },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Crossing Left <-> Right slow GSAP ScrollTrigger on 50/50 Featured Showcase
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrap = showcaseRef.current;
    if (prefersReduced || !wrap) return;

    const mm = gsap.matchMedia();
    const leftCard = wrap.querySelector<HTMLElement>('[data-cross-card="0"]');
    const rightCard = wrap.querySelector<HTMLElement>('[data-cross-card="1"]');
    if (!leftCard || !rightCard) return;

    // Desktop 50/50: panel resting on LEFT enters slowly from RIGHT; panel resting on RIGHT enters slowly from LEFT
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        leftCard,
        { xPercent: 100, scale: 0.94, opacity: 0.85 },
        {
          xPercent: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 95%',
            end: 'center center',
            scrub: 1.5,
          },
        }
      );
      gsap.fromTo(
        rightCard,
        { xPercent: -100, scale: 0.94, opacity: 0.85 },
        {
          xPercent: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 95%',
            end: 'center center',
            scrub: 1.5,
          },
        }
      );
    });

    // Mobile/Tablet stacked: smooth gentle opposing slide-in
    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        leftCard,
        { x: 64, opacity: 0.4 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftCard,
            start: 'top 92%',
            end: 'top 52%',
            scrub: 1.1,
          },
        }
      );
      gsap.fromTo(
        rightCard,
        { x: -64, opacity: 0.4 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rightCard,
            start: 'top 92%',
            end: 'top 52%',
            scrub: 1.1,
          },
        }
      );
    });

    return () => {
      try {
        mm.revert();
      } catch {
        // Guard against transient ScrollTrigger state during tab/route swaps
      }
    };
  }, [showcasePhase]);

  const currentQuote = TESTIMONIALS[activeTestimonial];

  return (
    <div ref={rootRef}>
      <SeoHead
        title={`${COMPANY.legalName} | Precision Steel & PEB Infrastructure`}
        description="VHEEJAYVISHW INFRAA PVT LTD executes industrial building construction, RCC & concrete foundations, site development, roads & drainage, structural steel & PEB erection, and masonry works."
        path="/"
      />

      {/* 1. GSAP-ANIMATED PRODUCT HERO SLIDER */}
      <HeroSlider />

      {/* KINETIC SCROLL-DIRECTION MARQUEE */}
      <KineticMarquee />

      {/* 2. ABOUT US (IN SHORT) */}
      <section
        id="about-short"
        className="relative scroll-mt-[72px] py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#FFFFFF] border-b border-[#D0DBE8] overflow-hidden"
      >
        <span
          data-scrub-text
          className="pointer-events-none select-none absolute -bottom-6 right-0 font-[var(--font-display)] font-bold text-[110px] sm:text-[150px] leading-none tracking-[-0.04em] text-[#F4F7FB] uppercase will-change-transform"
          aria-hidden="true"
        >
          ENGINEERING
        </span>
        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Image Side with GSAP Curtain + Parallax */}
            <div className="lg:col-span-6 space-y-4">
              <div
                data-img-curtain
                className="gsap-img-frame relative rounded-[3px] border border-[#D0DBE8] overflow-hidden bg-[#E8EEF6] shadow-[0_20px_44px_-24px_rgba(10,22,38,0.18)]"
              >
                <img
                  data-parallax-img
                  src="/images/civil-qaqc-supervision.webp"
                  alt="Civil engineers reviewing structural drawings next to RCC columns on site"
                  className="w-full aspect-[16/9] max-h-[340px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-2 gap-3.5" data-stagger-group>
                {KEY_CAPABILITIES.slice(0, 2).map((cap) => (
                  <div
                    key={cap.code}
                    data-stagger-item
                    data-cap-drift
                    className="bg-[#FAF7F2] border border-[#E5DEC9] border-t-[3px] border-t-[#D99A2B] px-4 py-3.5 rounded-[4px] will-change-transform shadow-[0_8px_22px_-16px_rgba(217,154,43,0.3)]"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A87216]">
                      {cap.label}
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0A1626]">
                      {cap.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Text Side */}
            <div className="lg:col-span-6" data-reveal>
              <SectionHeading
                eyebrow="About Us"
                title="Industrial construction & civil engineering built on trust and clarity."
                description={`${COMPANY.legalName} serves the industrial construction and infrastructure sector with dependable civil execution, RCC foundations, site development, structural steel erection, and masonry works.`}
              />

              <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.66] text-[#516276]">
                Whether building a logistics warehouse, manufacturing plant, or commercial
                industrial facility, we emphasize accurate engineering drawings, safe site
                supervision, and schedule-conscious coordination from excavation through handover.
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] text-[#1E2D40]">
                {[
                  'Full-scope RCC foundations, plinth beams, columns, and retaining walls',
                  'Coordinated site grading, roads, storm drainage, and compound walls',
                  'Clear BOQ tracking, QA/QC inspection logs, and reliable site supervision',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex w-4.5 h-4.5 items-center justify-center rounded-full bg-[#0182DE]/12 text-[#0067B8] shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#0A1626] hover:bg-[#0182DE] text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px]"
                >
                  More About Us
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/verticals/industrial"
                  className="inline-flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#0067B8] hover:text-[#0A1626] link-underline"
                >
                  Explore Verticals
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US — GSAP 3D Flip, Parallax & Magnetic Hover */}
      <WhyChooseSection />

      {/* 4. CONSTRUCTION & CIVIL SERVICES OVERVIEW (Warm Architectural Ivory Band) */}
      <section
        id="products-overview"
        className="relative scroll-mt-[72px] py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-b from-[#FAF7F2] via-[#F7F3EC] to-[#EFEAE0] border-b border-[#E3DDD0] overflow-hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full bg-[#D99A2B]/10 blur-[96px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-[360px] h-[360px] rounded-full bg-[#0182DE]/10 blur-[100px]"
        />
        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7" data-reveal>
            <SectionHeading
              eyebrow="Construction & Civil Work"
              title="Core industrial construction & civil engineering services."
              description="Six focused capabilities spanning RCC foundations, industrial buildings, site development, structural steel erection, masonry, and QA/QC supervision."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px] shrink-0 self-start lg:self-auto"
            >
              View All Services
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-stagger-group
            data-scroll-skew
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 will-change-transform"
            style={{ perspective: '1000px' }}
          >
            {SERVICES.map((product) => (
              <Link
                key={product.id}
                to={`/services#${product.id}`}
                data-stagger-item
                className="card-elevate group bg-[#F4F7FB] border border-[#D0DBE8] hover:border-[#0182DE] rounded-[3px] overflow-hidden flex flex-col"
              >
                <div
                  data-product-img
                  className="gsap-img-frame img-zoom-wrap relative aspect-[16/9] max-h-[158px] bg-[#E8EEF6]"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-white/94 backdrop-blur-xs text-[#0067B8] font-[var(--font-mono)] text-[9.5px] font-semibold tracking-[0.12em] uppercase px-2.5 py-0.5 rounded-[2px] shadow-xs">
                    {product.category}
                  </span>
                </div>

                <div className="relative p-4 sm:p-5 flex flex-col flex-1 bg-white overflow-hidden">
                  {/* Unique Dark Midnight Navy Slide-Up Drawer Fill on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1626] via-[#112238] to-[#005DA8] translate-y-full group-hover:translate-y-0 transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <h3 className="relative z-10 font-[var(--font-display)] text-[17px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#0A1626] group-hover:text-white transition-colors duration-300">
                    {product.title}
                  </h3>
                  <p className="relative z-10 mt-1.5 text-[13px] leading-[1.52] text-[#516276] group-hover:text-[#D5E3F2] line-clamp-2 flex-1 transition-colors duration-300">
                    {product.summary}
                  </p>

                  <div className="relative z-10 mt-3 pt-2.5 border-t border-[#E8EEF6] group-hover:border-white/15 flex items-center justify-between gap-2 text-[11.5px] font-medium transition-colors duration-300">
                    <span className="font-[var(--font-mono)] text-[10px] text-[#516276] group-hover:text-[#8FD3FE] truncate transition-colors duration-300">
                      {product.specHighlight}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#0182DE] group-hover:text-white group-hover:bg-[#0182DE] group-hover:px-2.5 group-hover:py-0.5 rounded-full transition-all duration-300 shrink-0">
                      Explore
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4B. FULL-BLEED 50/50 PROJECTS SHOWCASE (Edge-to-Edge Architectural Split) */}
      <section className="relative bg-[#1E242B] text-white overflow-hidden">
        {/* Centered Header Strip */}
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-10 sm:py-12 text-center">
          <p className="inline-flex items-center justify-center gap-2.5 text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#45B8FC]">
            <span className="h-[2.5px] w-7 rounded-full bg-[#45B8FC]" aria-hidden="true" />
            {showcasePhase === 'current' ? 'Current Projects' : 'Featured Completed Projects'}
            <span className="h-[2.5px] w-7 rounded-full bg-[#45B8FC]" aria-hidden="true" />
          </p>
          <p className="mt-3 mx-auto max-w-2xl text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#D3DCE6]">
            Industrial construction, heavy steel fabrication, and civil engineering builds executed
            with precision planning, durable structures, and dependable site supervision across
            Maharashtra.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { key: 'completed' as const, label: 'Completed Showcase' },
              { key: 'current' as const, label: 'Ongoing Projects' },
            ].map((tab) => {
              const active = showcasePhase === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setShowcasePhase(tab.key)}
                  className={`px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.09em] rounded-full border transition-all duration-250 cursor-pointer ${
                    active
                      ? 'bg-[#0182DE] border-[#0182DE] text-white shadow-[0_8px_20px_-8px_rgba(1,130,222,0.6)]'
                      : 'bg-white/[0.06] border-white/20 text-[#D3DCE6] hover:border-[#45B8FC] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#F3C46B] hover:text-white transition-colors"
            >
              View All ({PROJECTS.length})
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Full-Bleed Zero-Gap 50/50 Edge-to-Edge Image Split (Slow Crossing Scroll Swap) */}
        <div
          ref={showcaseRef}
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden bg-[#14191F]"
        >
          {showcaseProjects.map((proj, idx) => (
            <Link
              key={`${showcasePhase}-${proj.slug}`}
              data-cross-card={idx}
              to={`/projects/${proj.slug}`}
              className={`group relative flex flex-col overflow-hidden bg-[#14191F] will-change-transform ${
                idx === 0
                  ? 'z-20 shadow-[24px_0_48px_-24px_rgba(0,0,0,0.55)]'
                  : 'z-10 shadow-[-24px_0_48px_-24px_rgba(0,0,0,0.45)]'
              }`}
            >
              <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[440px] overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                />
                <span className="absolute top-4 left-4 bg-white/95 text-[#0A1626] text-[10.5px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-[3px] shadow-sm">
                  {proj.category}
                </span>
                <span
                  className={`absolute top-4 right-4 text-[10.5px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-[3px] shadow-sm ${
                    proj.phase === 'current'
                      ? 'bg-[#0182DE] text-white'
                      : 'bg-white/95 text-[#0067B8]'
                  }`}
                >
                  {proj.status}
                </span>
              </div>

              {/* Signature Dark Caption Strip Below Each Full-Bleed Image */}
              <div className="px-5 sm:px-7 py-3.5 bg-[#1B2026] border-t border-white/10 group-hover:bg-[#072B52] transition-colors duration-300 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[12.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#45B8FC] group-hover:text-white transition-colors truncate">
                    {proj.title}
                  </p>
                  <p className="text-[11.5px] text-[#B8C5D4] truncate">
                    {proj.location}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#F3C46B] group-hover:text-white shrink-0">
                  Explore
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS (Deep Royal Sapphire + Warm Gold Contrast Band) */}
      <section className="relative scroll-mt-[72px] pt-14 pb-20 sm:pt-18 sm:pb-24 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-gradient-to-br from-[#082F58] via-[#0B4680] to-[#062445] text-white overflow-hidden">
        <span
          data-scrub-text
          className="pointer-events-none select-none absolute -top-4 left-0 font-bold text-[105px] sm:text-[148px] leading-none tracking-[-0.03em] text-white/[0.045] uppercase will-change-transform"
          aria-hidden="true"
        >
          PARTNERS
        </span>
        <div
          className="pointer-events-none absolute -right-24 top-1/4 w-[380px] h-[380px] rounded-full bg-[#45B8FC]/18 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 w-[320px] h-[320px] rounded-full bg-[#D99A2B]/14 blur-[100px]"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5" data-reveal>
              <SectionHeading
                tone="dark"
                eyebrow="Testimonials"
                title="Trusted voice of our project partners."
                description="Read how project owners, consultants, and site partners describe working with our construction and civil engineering team."
              />

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleTestimonialChange(activeTestimonial - 1)}
                  aria-label="Previous testimonial"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/12 border border-white/25 text-white hover:bg-[#D99A2B] hover:border-[#D99A2B] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleTestimonialChange(activeTestimonial + 1)}
                  aria-label="Next testimonial"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/12 border border-white/25 text-white hover:bg-[#D99A2B] hover:border-[#D99A2B] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="ml-2 text-[12.5px] font-semibold text-[#F3C46B]">
                  0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <div
                ref={testimonialCardRef}
                className="bg-white border border-white/80 border-t-[4px] border-t-[#D99A2B] p-7 sm:p-10 rounded-[6px] shadow-[0_28px_56px_-22px_rgba(2,18,38,0.55)]"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-flex w-11 h-11 items-center justify-center rounded-full bg-[#D99A2B]/15 text-[#B97E18]">
                    <Quote className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] bg-[#0182DE]/10 text-[#0067B8] px-3.5 py-1 rounded-full">
                    {currentQuote.projectType}
                  </span>
                </div>

                <blockquote className="font-[var(--font-display)] text-[clamp(1.15rem,1.85vw,1.5rem)] font-medium leading-[1.45] text-[#0A1626]">
                  &ldquo;{currentQuote.quote}&rdquo;
                </blockquote>

                <div className="mt-7 pt-5 border-t border-[#E8EEF6] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#0A1626] text-[#45B8FC]">
                      <Users className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-[var(--font-display)] text-[15px] font-semibold text-[#0A1626]">
                        {currentQuote.author}
                      </p>
                      <p className="text-[12.5px] text-[#516276]">
                        {currentQuote.role} &middot; {currentQuote.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Dots */}
              <div className="mt-4 flex items-center gap-2 justify-end">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Show testimonial ${idx + 1}`}
                    onClick={() => handleTestimonialChange(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeTestimonial
                        ? 'w-8 bg-[#F3C46B]'
                        : 'w-2 bg-white/35 hover:bg-[#F3C46B]/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
