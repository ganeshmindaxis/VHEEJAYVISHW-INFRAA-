import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { SERVICES } from '../data/services';

type FilterKey = 'all' | 'civil' | 'structural';

interface LifecycleStage {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  items: string[];
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'industrial-project-construction',
    title: 'Industrial Project Construction',
    image: '/images/lifecycle-industrial-construction.webp',
    imageAlt:
      'Three civil engineers reviewing industrial structural blueprints with a yellow safety hard hat on a sunlit conference table',
    imageClassName: 'object-[50%_30%]',
    items: ['Assessment', 'Budgeting', 'Scheduling', 'Value Addition'],
  },
  {
    id: 'planning-implementation',
    title: 'Planning & Implementation',
    image: '/images/lifecycle-planning-implementation.webp',
    imageAlt:
      'Civil engineer interacting with luminous structural wireframe geometry and project timeline bars on a transparent glass display',
    items: [
      'Field Engineering',
      'Material Testing and Inspection',
      'Procurement Services',
      'Quality Assurance / Quality Control',
      'Site Supervision',
    ],
  },
  {
    id: 'construction-management',
    title: 'Construction Management',
    image: '/images/lifecycle-construction-management.webp',
    imageAlt:
      'Project director in a dark suit holding a white hard hat beside architectural elevation sketches etched on a glass partition',
    imageClassName: 'object-[50%_18%]',
    items: [
      'Project Management',
      'Site Evaluation',
      'Cost Planning',
      'Technical Surveys',
    ],
  },
  {
    id: 'project-commissioning',
    title: 'Project Commissioning',
    image: '/images/lifecycle-project-commissioning.webp',
    imageAlt:
      'Senior site engineer in safety vest and hard hat shaking hands with a client director inside a completed sunlit steel facility',
    imageClassName: 'object-[50%_24%]',
    items: ['Operation', 'Maintenance', 'Safety', 'Reliability'],
  },
];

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

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="Construction & Civil Services"
        description="Industrial construction and civil engineering services from VHEEJAYVISHW INFRAA PVT LTD: factory construction, RCC foundations, site development, roads & drainage, structural steel & PEB erection, masonry, plastering, waterproofing, and QA/QC supervision."
        path="/services"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        eyebrow="Industrial Contracting & Civil EPC"
        title="Focused industrial construction and civil engineering services."
        description="Explore our core construction capabilities across RCC foundations, site development, industrial buildings, structural steel erection, masonry, and QA/QC supervision."
        image="/images/hero-services-epc.webp"
        imageAlt="Silhouetted civil engineer in a safety helmet holding structural blueprints between high-rise towers and a tower crane at sunrise"
        imageClassName="object-[50%_32%]"
        overlayClassName="bg-gradient-to-b from-[#081C33]/36 via-[#081C33]/26 to-[#081C33]/44"
      />

      {/* Filter Bar */}
      <div className="bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all' as FilterKey, label: `All Services (${SERVICES.length})` },
            {
              key: 'civil' as FilterKey,
              label: `Construction & Civil (${SERVICES.filter((s) => s.group === 'civil').length})`,
            },
            {
              key: 'structural' as FilterKey,
              label: `Structural & QA/QC (${SERVICES.filter((s) => s.group === 'structural').length})`,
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

      {/* Project Execution Lifecycle — Alternating 4-Stage Delivery Model */}
      <section className="bg-white border-t border-[#D0DBE8] overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 sm:pt-18 pb-6 text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
            <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
              Project Delivery Model
            </span>
            <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1626]">
            End-to-end execution from assessment to commissioning.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-[15px] leading-[1.68] text-[#516276]">
            Structured coordination across every construction milestone—delivering predictable
            schedules, verified quality checks, and safe handover.
          </p>
        </div>

        <div className="divide-y divide-[#E2EAF2]">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const reverse = idx % 2 === 1;
            const surface = idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F9]';

            return (
              <div
                key={stage.id}
                id={stage.id}
                className={`scroll-mt-[72px] py-12 sm:py-16 ${surface}`}
              >
                <div
                  data-service-block
                  className="w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    {/* Image */}
                    <div
                      className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <div className="img-zoom-wrap rounded-[5px] border border-[#D0DBE8] overflow-hidden bg-[#0F223A] shadow-[0_18px_40px_-24px_rgba(10,22,38,0.22)]">
                        <img
                          src={stage.image}
                          alt={stage.imageAlt}
                          className={`w-full aspect-[16/10] object-cover ${
                            stage.imageClassName ?? 'object-center'
                          }`}
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Checklist Content */}
                    <div
                      className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <h3 className="text-[clamp(1.55rem,2.4vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0A1626]">
                        {stage.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="mt-3 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#0182DE] to-[#45B8FC]"
                      />
                      <ul className="mt-6 space-y-3.5">
                        {stage.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-[15.5px] sm:text-[16px] font-medium text-[#1E2D40]"
                          >
                            <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-[#0182DE]/12 text-[#0067B8] shrink-0">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand
        eyebrow="Custom Schedules Welcome"
        title="Need a combined proposal for PEB materials or industrial EPC?"
        description="Send your bill of quantities, drawings, or tentative site dimensions and our desk will coordinate technical guidance for your project."
      />
    </div>
  );
};
