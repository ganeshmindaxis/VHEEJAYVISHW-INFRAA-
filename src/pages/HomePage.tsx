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
import { TESTIMONIALS } from '../data/testimonials';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const testimonialCardRef = useRef<HTMLDivElement | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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

  const currentQuote = TESTIMONIALS[activeTestimonial];

  return (
    <div ref={rootRef}>
      <SeoHead
        title={`${COMPANY.legalName} | Precision Steel & PEB Infrastructure`}
        description="VHEEJAYVISHW INFRAA PVT LTD supplies precision-engineered industrial roofing sheets, curved steel profiles, insulated PUF panels, C & Z purlins, ventilation systems, and cut-to-length roll forming."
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
                  src="/images/about-steel-facility.webp"
                  alt="Modern precision steel roll-forming manufacturing facility with aligned coils"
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
                    className="bg-[#F4F7FB] border border-[#D0DBE8] px-4 py-3.5 rounded-[3px] will-change-transform"
                  >
                    <p className="font-[var(--font-mono)] text-[9.5px] uppercase tracking-[0.14em] text-[#0067B8]">
                      {cap.label}
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-xl font-semibold text-[#0A1626]">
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
                title="Precision-engineered building envelopes built on trust and clarity."
                description={`${COMPANY.legalName} serves the industrial infrastructure and pre-engineered building (PEB) sector with dependable steel roofing profiles, thermally efficient insulated PUF panels, cold-formed C & Z purlins, and integrated ventilation systems.`}
              />

              <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.66] text-[#516276]">
                Whether supporting a logistics warehouse, manufacturing complex, or custom
                industrial shed, we emphasize accurate profiling, clean finish consistency, and
                schedule-conscious coordination so site teams work with fewer delays and less
                wastage.
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] text-[#1E2D40]">
                {[
                  'Cut-to-length roll forming tailored to exact building bay spans',
                  'Coordinated roof sheets, wall cladding, purlins, louvers, and fasteners',
                  'Straightforward technical support from enquiry through dispatch',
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

      {/* 4. ALL PRODUCT OVERVIEW */}
      <section
        id="products-overview"
        className="scroll-mt-[72px] py-12 sm:py-14 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#FFFFFF] border-b border-[#D0DBE8]"
      >
        <div className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7" data-reveal>
            <SectionHeading
              eyebrow="All Product Overview"
              title="Complete roofing, cladding & structural steel range."
              description="Six verified product lines engineered for precision fit, durability, and clean on-site assembly."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px] shrink-0 self-start lg:self-auto"
            >
              Detailed Specifications
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-stagger-group
            data-scroll-skew
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 will-change-transform"
            style={{ perspective: '1000px' }}
          >
            {SERVICES.filter((p) => p.group === 'products').map((product) => (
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

      {/* 5. TESTIMONIALS */}
      <section className="relative scroll-mt-[72px] py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center bg-[#E8EEF6] border-b border-[#D0DBE8] overflow-hidden">
        <span
          data-scrub-text
          className="pointer-events-none select-none absolute -top-4 left-0 font-[var(--font-display)] font-bold text-[105px] sm:text-[148px] leading-none tracking-[-0.04em] text-[#FFFFFF]/65 uppercase will-change-transform"
          aria-hidden="true"
        >
          PARTNERS
        </span>
        <div
          className="pointer-events-none absolute -right-28 bottom-0 w-[380px] h-[380px] rounded-full bg-[#0182DE]/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5" data-reveal>
              <SectionHeading
                eyebrow="Testimonials"
                title="Trusted voice of our project partners."
                description="Read how contractors, fabricators, and industrial teams describe working with our products and coordination desk."
              />

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleTestimonialChange(activeTestimonial - 1)}
                  aria-label="Previous testimonial"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#C2D0DF] text-[#0A1626] hover:bg-[#0182DE] hover:border-[#0182DE] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleTestimonialChange(activeTestimonial + 1)}
                  aria-label="Next testimonial"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#C2D0DF] text-[#0A1626] hover:bg-[#0182DE] hover:border-[#0182DE] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="ml-2 font-[var(--font-mono)] text-[12px] text-[#516276]">
                  0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <div
                ref={testimonialCardRef}
                className="bg-white border border-[#D0DBE8] p-7 sm:p-10 rounded-[3px] shadow-[0_24px_48px_-26px_rgba(10,22,38,0.16)]"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#0182DE]/10 text-[#0182DE]">
                    <Quote className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] bg-[#0182DE]/8 text-[#0067B8] px-3 py-1 rounded-full">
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
                        ? 'w-8 bg-[#0182DE]'
                        : 'w-2 bg-[#BCCAD9] hover:bg-[#0182DE]/50'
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
