import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { HeroBrandPoster } from './HeroBrandPoster';

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  highlightCopy: React.ReactNode;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaTo: string;
  variant?: 'photo' | 'poster';
}

const SLIDES: HeroSlide[] = [
  {
    id: 'brand-poster',
    variant: 'poster',
    label: 'Vheejayvishw Infraa',
    eyebrow: COMPANY.legalName,
    titleLine1: 'Blueprint Design',
    titleAccent: 'Built Reality',
    highlightCopy: (
      <>Industrial Construction · RCC &amp; Civil Works · Heavy Steel Fabrication</>
    ),
    image: '/images/hero-fresh-campus.webp',
    imageAlt: 'Vheejayvishw Infraa Pvt Ltd — Civil and Industrial Construction',
    ctaLabel: 'Explore Projects',
    ctaTo: '/projects',
  },
  {
    id: 'campus',
    label: 'Corporate & Industrial',
    eyebrow: COMPANY.legalName,
    titleLine1: 'Building Strong Infrastructure.',
    titleAccent: 'Civil Excellence That Lasts.',
    highlightCopy: (
      <>
        Dependable{' '}
        <span className="text-[#F3C46B] font-bold">industrial building construction</span>,{' '}
        <span className="text-[#F3C46B] font-bold">RCC foundations</span>,{' '}
        <span className="text-[#F3C46B] font-bold">heavy steel fabrication</span>, and{' '}
        <span className="text-[#F3C46B] font-bold">turnkey civil engineering</span> across
        Maharashtra.
      </>
    ),
    image: '/images/hero-fresh-campus.webp',
    imageAlt: 'Bright morning architectural view of a modern white-and-blue corporate and engineering campus in Pune',
    ctaLabel: 'Explore Services',
    ctaTo: '/#products-overview',
  },
  {
    id: 'towers',
    label: 'Commercial & Towers',
    eyebrow: 'Multi-Storey RCC Works',
    titleLine1: 'Residential & Commercial Towers.',
    titleAccent: 'Built With Structural Precision.',
    highlightCopy: (
      <>
        Engineered{' '}
        <span className="text-[#F3C46B] font-bold">multi-storey RCC superstructures</span>,{' '}
        <span className="text-[#F3C46B] font-bold">commercial podiums</span>, and disciplined{' '}
        <span className="text-[#F3C46B] font-bold">masonry &amp; finishing works</span>.
      </>
    ),
    image: '/images/hero-fresh-towers.webp',
    imageAlt: 'Modern twin multi-storey residential and commercial towers in Pune under clear daylight',
    ctaLabel: 'View Projects',
    ctaTo: '/projects',
  },
  {
    id: 'factory',
    label: 'Industrial Factories',
    eyebrow: 'Turnkey Industrial EPC',
    titleLine1: 'Factories, Plants & Warehouses.',
    titleAccent: 'Delivered Ready for Operations.',
    highlightCopy: (
      <>
        Complete{' '}
        <span className="text-[#F3C46B] font-bold">industrial plants &amp; warehouses</span>,{' '}
        <span className="text-[#F3C46B] font-bold">concrete approach roads</span>, and{' '}
        <span className="text-[#F3C46B] font-bold">site drainage &amp; compound walls</span>.
      </>
    ),
    image: '/images/hero-fresh-factory.webp',
    imageAlt: 'Spotless completed wide-span white-and-blue PEB factory complex under bright daylight',
    ctaLabel: 'Explore Industrial',
    ctaTo: '/verticals/industrial',
  },
  {
    id: 'construction',
    label: 'Civil Construction',
    eyebrow: 'Active Site Execution',
    titleLine1: 'Foundations & Civil Engineering.',
    titleAccent: 'Strength From the Ground Up.',
    highlightCopy: (
      <>
        Accurate{' '}
        <span className="text-[#F3C46B] font-bold">RCC plinths, columns &amp; footings</span>{' '}
        backed by strict{' '}
        <span className="text-[#F3C46B] font-bold">QA/QC checks &amp; site supervision</span>{' '}
        on every active build.
      </>
    ),
    image: '/images/hero-fresh-construction.webp',
    imageAlt: 'Bright daytime view of rising RCC columns and steel portal frames under active construction',
    ctaLabel: 'View Civil Works',
    ctaTo: '/services#rcc-concrete-foundations',
  },
  {
    id: 'fabrication',
    label: 'Steel Fabrication',
    eyebrow: 'Heavy Steel & PEB Bays',
    titleLine1: 'Heavy Steel Fabrication & PEB.',
    titleAccent: 'Wide Spans. Exact Alignment.',
    highlightCopy: (
      <>
        Precision{' '}
        <span className="text-[#F3C46B] font-bold">portal frames, crane gantry beams</span>, and{' '}
        <span className="text-[#F3C46B] font-bold">clear-span industrial sheds</span> engineered
        for durability and safety.
      </>
    ),
    image: '/images/hero-fresh-fabrication.webp',
    imageAlt: 'Daylight interior of a massive completed heavy structural steel fabrication hall with skylight rafters',
    ctaLabel: 'View Fabrication',
    ctaTo: '/services#structural-steel-peb-erection',
  },
];

const AUTO_DELAY_MS = 5500;

export const HeroSlider: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textStackRef = useRef<HTMLDivElement | null>(null);
  const imageLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + SLIDES.length) % SLIDES.length;
      if (wrapped === activeIndex) return;
      setPrevIndex(activeIndex);
      setActiveIndex(wrapped);
    },
    [activeIndex]
  );

  // Scroll-linked parallax on the hero backdrop container
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('[data-slider-parallax]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate active slide image (curtain reveal + Ken Burns drift) & opposing LEFT/RIGHT text choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const activeLayer = imageLayerRefs.current[activeIndex];
    const activeImg = activeLayer?.querySelector('img');
    const stack = textStackRef.current;

    if (prefersReduced) return;

    if (activeLayer) {
      gsap.killTweensOf(activeLayer);
      gsap.fromTo(
        activeLayer,
        {
          clipPath: prevIndex === null ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)',
          opacity: prevIndex === null ? 1 : 0.85,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: prevIndex === null ? 0.8 : 0.95,
          ease: 'power3.inOut',
        }
      );
    }

    if (activeImg && SLIDES[activeIndex].variant !== 'poster') {
      gsap.killTweensOf(activeImg);
      gsap.fromTo(
        activeImg,
        { scale: 1.12, xPercent: 1.5 },
        { scale: 1.0, xPercent: 0, duration: AUTO_DELAY_MS / 1000 + 0.6, ease: 'power1.out' }
      );
    }

    // Custom opposing entrance choreography for Slide 1 Brand Poster
    if (SLIDES[activeIndex].variant === 'poster' && activeLayer) {
      const pLeft = activeLayer.querySelector('[data-poster-left]');
      const pRight = activeLayer.querySelector('[data-poster-right]');
      const pCrest = activeLayer.querySelector('[data-poster-crest]');
      const pTagL = activeLayer.querySelector('[data-poster-tag-left]');
      const pTo = activeLayer.querySelector('[data-poster-to]');
      const pTagR = activeLayer.querySelector('[data-poster-tag-right]');
      const pSub = activeLayer.querySelector('[data-poster-sub]');
      const pCtas = activeLayer.querySelector('[data-poster-ctas]');

      const pTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: prevIndex === null ? 0.08 : 0.18,
      });

      if (pLeft) {
        gsap.killTweensOf(pLeft);
        pTl.fromTo(pLeft, { x: -110, opacity: 0 }, { x: 0, opacity: 1, duration: 1.35 }, 0);
      }
      if (pRight) {
        gsap.killTweensOf(pRight);
        pTl.fromTo(pRight, { x: 110, opacity: 0 }, { x: 0, opacity: 1, duration: 1.35 }, 0);
      }
      if (pCrest) {
        gsap.killTweensOf(pCrest);
        pTl.fromTo(pCrest, { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05 }, 0.12);
      }
      if (pTagL) {
        gsap.killTweensOf(pTagL);
        pTl.fromTo(pTagL, { x: -85, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, 0.25);
      }
      if (pTo) {
        gsap.killTweensOf(pTo);
        pTl.fromTo(pTo, { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.75 }, 0.42);
      }
      if (pTagR) {
        gsap.killTweensOf(pTagR);
        pTl.fromTo(pTagR, { x: 85, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, 0.25);
      }
      if (pSub) {
        gsap.killTweensOf(pSub);
        pTl.fromTo(pSub, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95 }, 0.56);
      }
      if (pCtas) {
        gsap.killTweensOf(pCtas);
        pTl.fromTo(pCtas, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.68);
      }

      return () => {
        pTl.kill();
      };
    }

    if (!stack) return;

    const pill = stack.querySelector('[data-anim-pill]');
    const line1 = stack.querySelector('[data-anim-line-1]');
    const line2 = stack.querySelector('[data-anim-line-2]');
    const copy = stack.querySelector('[data-anim-copy]');
    const btnLeft = stack.querySelector('[data-anim-btn-left]');
    const btnRight = stack.querySelector('[data-anim-btn-right]');

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      delay: prevIndex === null ? 0.1 : 0.22,
    });

    // Eyebrow pill glides smoothly from LEFT (pure React-safe transform/opacity)
    if (pill) {
      gsap.killTweensOf(pill);
      tl.fromTo(pill, { x: -58, opacity: 0 }, { x: 0, opacity: 1, duration: 1.15 });
    }

    // Headline Line 1 glides smoothly from LEFT, Line 2 accent from RIGHT
    if (line1) {
      gsap.killTweensOf(line1);
      tl.fromTo(line1, { x: -85, opacity: 0 }, { x: 0, opacity: 1, duration: 1.35 }, '-=0.9');
    }
    if (line2) {
      gsap.killTweensOf(line2);
      tl.fromTo(line2, { x: 85, opacity: 0 }, { x: 0, opacity: 1, duration: 1.35 }, '-=1.15');
    }

    // Highlighted subtitle glides smoothly from RIGHT
    if (copy) {
      gsap.killTweensOf(copy);
      tl.fromTo(
        copy,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.25, ease: 'power2.out' },
        '-=0.95'
      );
    }

    // Opposing CTA buttons glide together smoothly
    if (btnLeft) {
      gsap.killTweensOf(btnLeft);
      tl.fromTo(
        btnLeft,
        { x: -42, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, ease: 'power2.out' },
        '-=0.88'
      );
    }
    if (btnRight) {
      gsap.killTweensOf(btnRight);
      tl.fromTo(
        btnRight,
        { x: 42, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, ease: 'power2.out' },
        '<'
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeIndex, prevIndex]);

  // Auto-advance timer with GSAP-driven progress bar
  useEffect(() => {
    progressRefs.current.forEach((bar, i) => {
      if (!bar) return;
      gsap.killTweensOf(bar);
      if (i !== activeIndex) {
        gsap.set(bar, { scaleX: 0 });
      }
    });

    const activeBar = progressRefs.current[activeIndex];
    if (paused) {
      progressTweenRef.current?.pause();
      return;
    }

    if (activeBar) {
      progressTweenRef.current = gsap.fromTo(
        activeBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTO_DELAY_MS / 1000,
          ease: 'none',
          onComplete: () => {
            setPrevIndex(activeIndex);
            setActiveIndex((prev) => (prev + 1) % SLIDES.length);
          },
        }
      );
    }

    return () => {
      progressTweenRef.current?.kill();
    };
  }, [activeIndex, paused]);

  const current = SLIDES[activeIndex];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured products and capabilities showcase"
      className="relative min-h-[calc(100svh-66px)] lg:h-[calc(100svh-72px)] lg:min-h-[580px] lg:max-h-[820px] flex flex-col justify-between bg-[#EAF2FB] text-[#0A1626] overflow-hidden mt-[66px] sm:mt-[72px]"
    >
      {/* Full-Bleed Animated Product Image Stack */}
      <div
        data-slider-parallax
        className="absolute inset-0 overflow-hidden will-change-transform"
        aria-hidden={current.variant !== 'poster'}
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === prevIndex;
          const zIndex = isActive ? 'z-20' : isPrev ? 'z-10' : 'z-0';
          const visibility = isActive || isPrev ? 'block' : 'hidden';

          return (
            <div
              key={slide.id}
              ref={(el) => {
                imageLayerRefs.current[idx] = el;
              }}
              className={`absolute inset-0 ${zIndex} ${visibility}`}
            >
              {slide.variant === 'poster' ? (
                <HeroBrandPoster />
              ) : (
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover object-center will-change-transform"
                  loading={idx === 1 ? 'eager' : 'lazy'}
                />
              )}
            </div>
          );
        })}

      </div>

      {/* Centered Slide Copy (Hidden on Poster Slide Because Poster Has Its Own Centerpiece) */}
      <div
        className={`relative z-40 flex-1 flex items-center justify-center mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 py-10 sm:py-12 ${
          current.variant === 'poster' ? 'pointer-events-none invisible' : ''
        }`}
      >
        <div ref={textStackRef} className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div
            data-anim-pill
            className="inline-flex items-center gap-2.5 bg-white border border-[#0182DE]/25 px-4 py-1.5 rounded-full mb-5 shadow-[0_8px_22px_-10px_rgba(4,18,38,0.45)] will-change-transform"
          >
            <span className="w-2 h-2 rounded-full bg-[#0182DE] animate-pulse" aria-hidden="true" />
            <span
              key={`eyebrow-${current.id}`}
              data-slide-eyebrow
              className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.14em] text-[#0067B8] font-bold"
            >
              {current.eyebrow}
            </span>
          </div>

          <h1
            key={`h1-${current.id}`}
            className="font-bold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.09] tracking-[-0.025em] text-white overflow-visible [text-shadow:0_4px_24px_rgba(4,18,38,0.92),0_1px_4px_rgba(4,18,38,0.95)]"
          >
            <span data-anim-line-1 className="block will-change-transform">
              {current.titleLine1}
            </span>
            <span
              data-anim-line-2
              className="block text-[#8FD3FE] mt-1.5 will-change-transform [text-shadow:0_4px_24px_rgba(4,18,38,0.95),0_1px_4px_rgba(4,18,38,0.98)]"
            >
              {current.titleAccent}
            </span>
          </h1>

          {/* Sleek Minimal Accent Rule */}
          <span
            aria-hidden="true"
            className="mt-5 h-[2.5px] w-16 rounded-full bg-gradient-to-r from-[#45B8FC] via-white to-[#F3C46B] shadow-[0_2px_10px_rgba(4,18,38,0.65)]"
          />

          {/* Clean Unboxed Premium Subheadline (Zero White Wash, Zero Blur Over Photos) */}
          <p
            data-anim-copy
            className="mt-4 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.68] text-white font-semibold text-center will-change-transform [text-shadow:0_3px_18px_rgba(4,18,38,0.95),0_1px_4px_rgba(4,18,38,0.98)]"
          >
            {current.highlightCopy}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto">
            {current.ctaTo.startsWith('/#') ? (
              <a
                data-anim-btn-left
                href={current.ctaTo.slice(1)}
                className="inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.07em] transition-all duration-300 rounded-full shadow-[0_14px_30px_-10px_rgba(1,130,222,0.7)] hover:-translate-y-0.5 will-change-transform"
              >
                {current.ctaLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                data-anim-btn-left
                to={current.ctaTo}
                className="inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.07em] transition-all duration-300 rounded-full shadow-[0_14px_30px_-10px_rgba(1,130,222,0.7)] hover:-translate-y-0.5 will-change-transform"
              >
                {current.ctaLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              data-anim-btn-right
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#0A1626] border border-white hover:border-[#0A1626] text-[#0A1626] hover:text-white px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.07em] transition-all duration-300 rounded-full shadow-[0_12px_26px_-10px_rgba(4,18,38,0.45)] hover:-translate-y-0.5 will-change-transform"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Product Thumbnail Selector + Progress Bars */}
      <div className="relative z-40 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Select hero slide"
            className="flex-1 grid grid-cols-6 gap-1.5 sm:gap-2.5"
          >
            {SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-label={`Show slide: ${slide.label}`}
                  onClick={() => goTo(idx)}
                  className={`group relative text-left rounded-[3px] overflow-hidden border transition-all duration-300 cursor-pointer backdrop-blur-md ${
                    active
                      ? 'bg-white/96 border-[#0182DE] shadow-[0_10px_24px_-12px_rgba(1,130,222,0.5)]'
                      : 'bg-[#0A1626]/55 border-white/25 hover:bg-[#0A1626]/72 hover:border-white/50'
                  }`}
                >
                  <div className="flex items-center gap-2 p-1.5 sm:p-2">
                    {slide.variant === 'poster' ? (
                      <span
                        aria-hidden="true"
                        className="w-8 h-7 sm:w-11 sm:h-8 rounded-[2px] shrink-0 bg-gradient-to-br from-[#071F3F] via-[#0B3464] to-[#041226] border border-[#F3C46B]/55 inline-flex items-center justify-center text-[9px] font-extrabold tracking-tight text-[#F3C46B]"
                      >
                        VV
                      </span>
                    ) : (
                      <img
                        src={slide.image}
                        alt=""
                        aria-hidden="true"
                        className="w-8 h-7 sm:w-11 sm:h-8 rounded-[2px] object-cover shrink-0"
                      />
                    )}
                    <span
                      className={`hidden md:block text-[11.5px] font-semibold truncate ${
                        active ? 'text-[#0A1626]' : 'text-white/90'
                      }`}
                    >
                      {slide.label}
                    </span>
                  </div>

                  {/* GSAP Countdown Progress Rail */}
                  <div className="h-[3px] w-full bg-black/10 overflow-hidden">
                    <div
                      ref={(el) => {
                        progressRefs.current[idx] = el;
                      }}
                      className="h-full w-full bg-[#0182DE] origin-left scale-x-0"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sleek Prev / Next Buttons */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/92 hover:bg-[#0182DE] text-[#0A1626] hover:text-white border border-white/40 transition-colors cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/92 hover:bg-[#0182DE] text-[#0A1626] hover:text-white border border-white/40 transition-colors cursor-pointer shadow-sm"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Sweeping Curved Arch Bottom Border Seamlessly Flowing Into Marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-11 sm:h-16 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block w-full h-full"
        >
          {/* Soft floating sky-blue curved ribbon above the hero bottom border */}
          <path
            d="M0,4 C420,86 1020,86 1440,4 L1440,96 L0,96 Z"
            fill="#45B8FC"
            fillOpacity="0.28"
          />
          {/* Main curved Midnight Navy border matching KineticMarquee directly below */}
          <path
            d="M0,22 C420,100 1020,100 1440,22 L1440,96 L0,96 Z"
            fill="#0A1626"
          />
          {/* Crisp sky-blue highlight rim tracing the exact curved border */}
          <path
            d="M0,22 C420,100 1020,100 1440,22"
            fill="none"
            stroke="#45B8FC"
            strokeWidth="3"
            strokeOpacity="0.82"
          />
        </svg>
      </div>
    </section>
  );
};
