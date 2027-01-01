import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  ProjectPhase,
  PROJECTS,
} from '../data/projects';

const ProjectCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const isCurrent = project.phase === 'current';

  return (
    <Link
      to={`/projects/${project.slug}`}
      data-project-card
      data-flip-id={project.slug}
      className="card-elevate group bg-white border border-[#D0DBE8] hover:border-[#0182DE] transition-all duration-300 flex flex-col rounded-[3px] overflow-hidden"
    >
      <div className="img-zoom-wrap relative aspect-[16/10] bg-[#112238]">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="bg-[#0A1626]/86 text-[#F4F7FB] font-[var(--font-mono)] text-[9.5px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-[2px]">
            {project.category}
          </span>
          <span
            className={`font-[var(--font-mono)] text-[9px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-[2px] font-medium ${
              isCurrent
                ? 'bg-[#0182DE] text-white'
                : 'bg-white/95 text-[#0A1626] border border-[#D0DBE8]'
            }`}
          >
            {isCurrent ? 'Ongoing' : 'Completed'}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <span className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#0067B8]">
            {project.category}
          </span>
          <ArrowUpRight
            className="w-4 h-4 text-[#516276] group-hover:text-[#0182DE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-2 font-[var(--font-display)] text-[19px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#0A1626] group-hover:text-[#0067B8] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.58] text-[#516276] line-clamp-2 flex-1">
          {project.summary}
        </p>
        <div className="mt-4 pt-3.5 border-t border-[#E8EEF6] flex items-center justify-between gap-2 text-[11.5px] text-[#516276]">
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#0182DE] shrink-0" aria-hidden="true" />
            <span className="truncate">{project.location}</span>
          </span>
          <span className="font-[var(--font-mono)] text-[9.5px] uppercase tracking-[0.1em] text-[#0067B8] shrink-0">
            {project.status}
          </span>
        </div>
      </div>
    </Link>
  );
};

export const ProjectsPage: React.FC = () => {
  const [activePhase, setActivePhase] = useState<ProjectPhase>('all');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const headerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const handlePhaseChange = (next: ProjectPhase) => {
    setActivePhase(next);
  };

  const handleCategoryChange = (next: ProjectCategory) => {
    setActiveCategory(next);
  };

  const byCategory = (list: ProjectItem[]) =>
    activeCategory === 'All' ? list : list.filter((p) => p.category === activeCategory);

  const currentProjects = byCategory(PROJECTS.filter((p) => p.phase === 'current'));
  const completedProjects = byCategory(PROJECTS.filter((p) => p.phase === 'completed'));

  const showCurrent = activePhase === 'all' || activePhase === 'current';
  const showCompleted = activePhase === 'all' || activePhase === 'completed';

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-page-enter]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.08, ease: 'power3.out' }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !contentRef.current) return;

    const cards = contentRef.current.querySelectorAll('[data-project-card]');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { y: 24, scale: 0.96, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.55, stagger: 0.055, ease: 'power3.out' }
    );
  }, [activePhase, activeCategory]);

  return (
    <div className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="Current & Completed Projects"
        description="Explore ongoing and completed projects by VHEEJAYVISHW INFRAA PVT LTD across industrial construction, civil & RCC works, structural steel & PEB erection, and site development."
        path="/projects"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects' },
        ]}
        eyebrow="Project Portfolio"
        title="Current & completed industrial projects."
        description="Browse ongoing executions and completed projects across industrial construction, RCC & civil works, heavy steel fabrication, PEB erection, and site development."
        image="/images/hero-projects-banner.webp"
        imageAlt="Engineer reviewing architectural floor plans beside a tablet and scale building model at a studio desk"
        imageClassName="object-[50%_42%]"
        overlayClassName="bg-gradient-to-b from-[#081C33]/48 via-[#081C33]/42 to-[#081C33]/56"
      />

      {/* Filter & Status Bar */}
      <section ref={headerRef} className="bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter projects by status"
              className="flex flex-wrap gap-2"
            >
              {[
                { key: 'all' as ProjectPhase, label: `All Projects (${PROJECTS.length})` },
                {
                  key: 'current' as ProjectPhase,
                  label: `Current / Ongoing (${PROJECTS.filter((p) => p.phase === 'current').length})`,
                },
                {
                  key: 'completed' as ProjectPhase,
                  label: `Completed (${PROJECTS.filter((p) => p.phase === 'completed').length})`,
                },
              ].map((tab) => {
                const active = activePhase === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handlePhaseChange(tab.key)}
                    className={`px-4 py-2 text-[11.5px] font-[var(--font-mono)] uppercase tracking-[0.1em] transition-colors rounded-[3px] border cursor-pointer ${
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

            <div className="flex flex-wrap gap-1.5">
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-1.5 text-[11px] font-[var(--font-mono)] uppercase tracking-[0.08em] rounded-[2px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A1626] border-[#0A1626] text-white'
                        : 'bg-transparent border-[#C2D0DF] text-[#516276] hover:border-[#0182DE] hover:text-[#0067B8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div ref={contentRef}>
        {/* CURRENT / ONGOING PROJECTS */}
        {showCurrent && (
          <section className="py-12 sm:py-16 bg-[#E8EEF6] border-b border-[#D0DBE8]">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#0182DE]" aria-hidden="true" />
                    <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#0067B8] font-bold">
                      Current &amp; Ongoing Projects
                    </span>
                  </div>
                  <h2 className="font-[var(--font-display)] text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold tracking-[-0.025em] text-[#0A1626]">
                    Active developments in progress
                  </h2>
                </div>
                <span className="font-[var(--font-mono)] text-[11.5px] text-[#516276]">
                  {currentProjects.length}{' '}
                  {currentProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              </div>

              {currentProjects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {currentProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-[#D0DBE8] p-8 rounded-[3px] text-center text-[14.5px] text-[#516276]">
                  No ongoing projects match the selected category filter.
                </div>
              )}
            </div>
          </section>
        )}

        {/* COMPLETED PROJECTS */}
        {showCompleted && (
          <section className="py-12 sm:py-16 bg-[#F4F7FB]">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#0A1626]" aria-hidden="true" />
                    <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#0A1626] font-bold">
                      Completed Projects
                    </span>
                  </div>
                  <h2 className="font-[var(--font-display)] text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold tracking-[-0.025em] text-[#0A1626]">
                    Delivered industrial installations
                  </h2>
                </div>
                <span className="font-[var(--font-mono)] text-[11.5px] text-[#516276]">
                  {completedProjects.length}{' '}
                  {completedProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              </div>

              {completedProjects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {completedProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-[#D0DBE8] p-8 rounded-[3px] text-center text-[14.5px] text-[#516276]">
                  No completed projects match the selected category filter.
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      <CtaBand
        eyebrow="Share Your Requirement"
        title="Have a civil construction or heavy fabrication project to discuss?"
        description="Get in touch with our team to review industrial building construction, RCC foundations, heavy steel fabrication, or PEB erection requirements."
      />
    </div>
  );
};
