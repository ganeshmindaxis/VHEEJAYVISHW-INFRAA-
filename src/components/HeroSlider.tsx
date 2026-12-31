import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/company';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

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
}

const SLIDES: HeroSlide[] = [
  {
    id: 'campus',
    label: 'Campus & EPC',
    eyebrow: COMPANY.legalName,
    titleLine1: 'Building Stronger Steel Infrastructure.',
    titleAccent: 'Precision That Lasts.',
    highlightCopy: (
      <>
        Engineered{' '}
        <span className="text-[#0067B8] font-bold">PPGI &amp; Galvalume roofing sheets</span>,{' '}
        <span className="text-[#0067B8] font-bold">insulated PUF panels</span>,{' '}
        <span className="text-[#0067B8] font-bold">cold-formed C &amp; Z purlins</span>, and{' '}
        <span className="text-[#0067B8] font-bold">turnkey EPC solutions</span> tailored for
        modern industry.
      </>
    ),
    image: '/images/hero-infrastructure-light.webp',
    imageAlt: 'Bright sunlit modern pre-engineered steel industrial campus under a clear blue sky',
    ctaLabel: 'Explore Products',
    ctaTo: '/#products-overview',
  },
  {
    id: 'roofing',
    label: 'Roofing Sheets',
    eyebrow: 'Building Envelope',
    titleLine1: 'PPGI & Galvalume Roofing Sheets.',
    titleAccent: 'Engineered for Every Climate.',
    highlightCopy: (
      <>
        Precision-profiled{' '}
        <span className="text-[#0067B8] font-bold">hi-rib &amp; color-coated sheets</span>{' '}
        cut to length up to <span className="text-[#0067B8] font-bold">14 meters</span> to
        minimize overlaps, reduce site wastage, and ensure watertight protection.
      </>
    ),
    image: '/images/service-roofing-sheets.webp',
    imageAlt: 'Precision profiled PPGI and Galvalume hi-rib metal roofing sheets',
    ctaLabel: 'View Roofing Sheets',
    ctaTo: '/services#ppgi-galvalume-roofing',
  },
  {
    id: 'puf',
    label: 'PUF Panels',
    eyebrow: 'Thermal Cladding',
    titleLine1: 'Insulated Sandwich PUF Panels.',
    titleAccent: 'Clean Facades. Thermal Control.',
    highlightCopy: (
      <>
        Rigid-core{' '}
        <span className="text-[#0067B8] font-bold">insulated wall &amp; roof panels</span>{' '}
        built for <span className="text-[#0067B8] font-bold">cold-chain facilities</span>,
        clean manufacturing units, and sleek modern industrial exteriors.
      </>
    ),
    image: '/images/service-puf-panels.webp',
    imageAlt: 'Modern cold-chain industrial facility clad in flush insulated sandwich PUF panels',
    ctaLabel: 'View PUF Panels',
    ctaTo: '/services#puf-insulated-panels',
  },
  {
    id: 'purlins',
    label: 'C & Z Purlins',
    eyebrow: 'Secondary Framing',
    titleLine1: 'Cold-Formed C & Z Steel Purlins.',
    titleAccent: 'Strength in Exact Alignment.',
    highlightCopy: (
      <>
        High-tensile{' '}
        <span className="text-[#0067B8] font-bold">galvanized C &amp; Z purlins</span> with{' '}
        <span className="text-[#0067B8] font-bold">pre-punched bolt holes</span> designed for
        faster, cleaner PEB portal-frame erection on site.
      </>
    ),
    image: '/images/service-purlins.webp',
    imageAlt: 'Upward view of precision cold-formed galvanized C and Z steel purlins inside a PEB hall',
    ctaLabel: 'View C & Z Purlins',
    ctaTo: '/services#structural-purlins',
  },
  {
    id: 'curved',
    label: 'Curved Roofing',
    eyebrow: 'Architectural Profiles',
    titleLine1: 'Curved & Crimped Roofing Systems.',
    titleAccent: 'Seamless Wide-Span Form.',
    highlightCopy: (
      <>
        Uniform radius-crimped{' '}
        <span className="text-[#0067B8] font-bold">curved steel roofing</span> ideal for{' '}
        <span className="text-[#0067B8] font-bold">arched canopies, loading bays</span>, and
        contemporary industrial terminal roofs.
      </>
    ),
    image: '/images/service-curved-roofing.webp',
    imageAlt: 'Sweeping curved crimped metal arch roof spanning a modern industrial terminal',
    ctaLabel: 'View Curved Roofing',
    ctaTo: '/services#curved-crimped-roofing',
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

    if (activeImg) {
      gsap.killTweensOf(activeImg);
      gsap.fromTo(
        activeImg,
        { scale: 1.12, xPercent: 1.5 },
        { scale: 1.0, xPercent: 0, duration: AUTO_DELAY_MS / 1000 + 0.6, ease: 'power1.out' }
      );
    }

    if (!stack) return;

    const pill = stack.querySelector('[data-anim-pill]');
    const line1 = stack.querySelector('[data-anim-line-1]');
    const line2 = stack.querySelector('[data-anim-line-2]');
    const copy = stack.querySelector('[data-anim-copy]');
    const btnLeft = stack.querySelector('[data-anim-btn-left]');
    const btnRight = stack.querySelector('[data-anim-btn-right]');
    const eyebrowTextEl = stack.querySelector<HTMLElement>('[data-slide-eyebrow]');

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      delay: prevIndex === null ? 0.1 : 0.22,
    });

    // Eyebrow pill glides smoothly from LEFT
    if (pill) {
      gsap.killTweensOf(pill);
      tl.fromTo(pill, { x: -58, opacity: 0 }, { x: 0, opacity: 1, duration: 1.15 });
    }
    if (eyebrowTextEl) {
      gsap.killTweensOf(eyebrowTextEl);
      tl.to(
        eyebrowTextEl,
        {
          duration: 1.15,
          scrambleText: {
            text: SLIDES[activeIndex].eyebrow,
            chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
            speed: 0.42,
          },
        },
        '<'
      );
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
        aria-hidden="true"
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
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="w-full h-full object-cover object-center will-change-transform"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}

        {/* Balanced Soft Light Center Scrim keeping product imagery vivid around edges */}
        <div className="absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.88)_0%,rgba(244,247,251,0.68)_52%,rgba(10,22,38,0.22)_100%)]" />
        <div className="absolute inset-0 z-30 bg-gradient-to-t from-[#0A1626]/58 via-transparent to-white/25" />
      </div>

      {/* Centered Slide Copy */}
      <div className="relative z-40 flex-1 flex items-center justify-center mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
        <div ref={textStackRef} className="max-w-2xl lg:max-w-3xl mx-auto text-center flex flex-col items-center">
          <div
            data-anim-pill
            className="inline-flex items-center gap-2.5 bg-white/92 backdrop-blur-sm border border-[#0182DE]/25 px-4 py-1.5 rounded-full mb-4 shadow-[0_8px_24px_-12px_rgba(1,130,222,0.3)] will-change-transform"
          >
            <span className="w-2 h-2 rounded-full bg-[#0182DE]" aria-hidden="true" />
            <span
              key={`eyebrow-${current.id}`}
              data-slide-eyebrow
              className="font-[var(--font-mono)] text-[11.5px] sm:text-[12px] uppercase tracking-[0.15em] text-[#0067B8] font-bold"
            >
              {current.eyebrow}
            </span>
          </div>

          <h1
            key={`h1-${current.id}`}
            className="font-[var(--font-display)] font-semibold text-[clamp(1.85rem,3.25vw,3.05rem)] leading-[1.1] tracking-[-0.03em] text-[#0A1626] overflow-visible"
          >
            <span data-anim-line-1 className="block will-change-transform">
              {current.titleLine1}
            </span>
            <span data-anim-line-2 className="block text-[#0182DE] mt-1 will-change-transform">
              {current.titleAccent}
            </span>
          </h1>

          <p
            data-anim-copy
            className="mt-5 max-w-2xl border-t-[3px] border-[#0182DE] bg-white/90 backdrop-blur-sm px-6 py-3.5 rounded-b-[4px] shadow-[0_12px_30px_-14px_rgba(10,22,38,0.22)] text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#0A1626] font-semibold text-center will-change-transform"
          >
            {current.highlightCopy}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
            {current.ctaTo.startsWith('/#') ? (
              <a
                data-anim-btn-left
                href={current.ctaTo.slice(1)}
                className="inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-all rounded-[3px] shadow-[0_14px_28px_-12px_rgba(1,130,222,0.55)] will-change-transform"
              >
                {current.ctaLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                data-anim-btn-left
                to={current.ctaTo}
                className="inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-all rounded-[3px] shadow-[0_14px_28px_-12px_rgba(1,130,222,0.55)] will-change-transform"
              >
                {current.ctaLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              data-anim-btn-right
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/94 hover:bg-[#0A1626] border border-[#0A1626]/20 hover:border-[#0A1626] text-[#0A1626] hover:text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-all rounded-[3px] will-change-transform"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Product Thumbnail Selector + Progress Bars */}
      <div className="relative z-40 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-5 sm:pb-6">
        <div className="flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Select hero slide"
            className="flex-1 grid grid-cols-5 gap-2 sm:gap-3"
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
                  <div className="flex items-center gap-2.5 p-1.5 sm:p-2">
                    <img
                      src={slide.image}
                      alt=""
                      aria-hidden="true"
                      className="w-9 h-7 sm:w-12 sm:h-8 rounded-[2px] object-cover shrink-0"
                    />
                    <span
                      className={`hidden md:block text-[12px] font-semibold truncate ${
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
    </section>
  );
};
