import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { SERVICES } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

type FilterKey = 'all' | 'products' | 'epc';

export const ServicesPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { hash } = useLocation();
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.group === filter);

  useEffect(() => {
    if (hash) {
      setFilter('all');
      window.setTimeout(() => {
        const target = document.getElementById(hash.replace('#', ''));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 280);
    }
  }, [hash]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-page-enter]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.utils.toArray<HTMLElement>('[data-service-block]').forEach((block) => {
        gsap.fromTo(
          block,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 86%', once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="Products & Services"
        description="Complete industrial products and EPC services from VHEEJAYVISHW INFRAA PVT LTD: PPGI & Galvalume roofing sheets, curved roofing, PUF panels, C & Z purlins, ventilators, roll forming, industrial construction, PEB erection, QA/QC, and commissioning."
        path="/services"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services' },
        ]}
        eyebrow="Products & EPC Services"
        title="Integrated steel products and industrial construction services."
        description="Explore both our precision roofing & PEB product catalog and our end-to-end industrial construction, QA/QC, and commissioning capabilities."
        image="/images/service-roofing-sheets.webp"
        imageAlt="Precision profiled PPGI and Galvalume industrial metal roofing sheets"
      />

      {/* Filter Bar */}
      <div className="bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all' as FilterKey, label: `All Offerings (${SERVICES.length})` },
            {
              key: 'products' as FilterKey,
              label: `Steel & PEB Products (${SERVICES.filter((s) => s.group === 'products').length})`,
            },
            {
              key: 'epc' as FilterKey,
              label: `Industrial & EPC Services (${SERVICES.filter((s) => s.group === 'epc').length})`,
            },
          ].map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-[11.5px] font-[var(--font-mono)] uppercase tracking-[0.1em] rounded-[3px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0182DE] border-[#0182DE] text-white'
                    : 'bg-[#F4F7FB] border-[#D0DBE8] text-[#1E2D40] hover:border-[#0182DE] hover:text-[#0067B8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual Service / Product Sections */}
      <div className="divide-y divide-[#D0DBE8]">
        {visibleServices.map((service, idx) => {
          const reverse = idx % 2 === 1;
          const surface = idx % 2 === 0 ? 'bg-[#F4F7FB]' : 'bg-[#E8EEF6]';

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-[72px] py-12 sm:py-14 lg:min-h-[calc(100svh-72px)] lg:flex lg:items-center ${surface}`}
            >
              <div
                data-service-block
                className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image */}
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="img-zoom-wrap relative rounded-[3px] border border-[#BCCAD9]/70 overflow-hidden bg-[#112238]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full aspect-[16/10] max-h-[390px] object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-4 left-4 bg-[#0A1626]/85 text-[#F4F7FB] font-[var(--font-mono)] text-[10.5px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-[2px]">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                    <p className="font-[var(--font-mono)] text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                      {service.specHighlight}
                    </p>
                    <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.65rem,2.7vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A1626]">
                      {service.title}
                    </h2>
                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[#1E2D40]">
                      {service.description}
                    </p>

                    <div className="mt-5 pt-5 border-t border-[#BCCAD9]/80">
                      <h3 className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.16em] text-[#516276] mb-3">
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#1E2D40]"
                          >
                            <span className="mt-0.5 inline-flex w-4 h-4 items-center justify-center rounded-full bg-[#0182DE]/15 text-[#0067B8] shrink-0">
                              <Check className="w-3 h-3" aria-hidden="true" />
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.applications.map((app) => (
                        <span
                          key={app}
                          className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.08em] bg-[#0A1626]/6 text-[#1E3552] px-2.5 py-1 rounded-[2px]"
                        >
                          {app}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Enquiry: ${service.title}`)}`}
                        className="inline-flex items-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[3px]"
                      >
                        Enquire About {service.shortTitle}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand
        eyebrow="Custom Schedules Welcome"
        title="Need a combined proposal for PEB materials or industrial EPC?"
        description="Send your bill of quantities, drawings, or tentative site dimensions and our desk will coordinate technical guidance for your project."
      />
    </div>
  );
};
