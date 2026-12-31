import React, { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { PROJECTS } from '../data/projects';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const rootRef = useRef<HTMLDivElement | null>(null);

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : null;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current || !project) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-detail-enter]',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [project]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title={`${project.title} | Projects`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        image={project.image}
        type="article"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.category },
        ]}
        badge={
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-[2px] font-medium ${
                project.phase === 'current'
                  ? 'bg-[#0182DE] text-white'
                  : 'bg-white/95 text-[#0A1626]'
              }`}
            >
              {project.phase === 'current' ? 'Ongoing Project' : 'Completed Project'}
            </span>
            <span className="bg-white/15 backdrop-blur-xs text-[#F4F7FB] font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-[2px]">
              {project.category}
            </span>
          </div>
        }
        eyebrow={project.location}
        title={project.title}
        description={project.summary}
        image={project.image}
        imageAlt={project.imageAlt}
      />

      {/* Back Link Strip */}
      <div className="bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[12px] font-[var(--font-mono)] uppercase tracking-[0.12em] text-[#1E2D40] hover:text-[#0182DE]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#516276]">
            <MapPin className="w-3.5 h-3.5 text-[#0182DE]" aria-hidden="true" />
            {project.location}
          </span>
        </div>
      </div>

      {/* Main Content & Specs */}
      <section className="py-16 sm:py-24 bg-[#F4F7FB]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-medium text-[#0A1626]">
                  Project Overview
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-[#1E2D40]">
                  {project.overview}
                </p>
              </div>

              <div className="pt-8 border-t border-[#D0DBE8]">
                <h2 className="font-[var(--font-display)] text-2xl font-medium text-[#0A1626] mb-5">
                  Representative Scope of Supply
                </h2>
                <ul className="space-y-3.5">
                  {project.scope.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#1E2D40]"
                    >
                      <span className="mt-1 inline-flex w-4.5 h-4.5 items-center justify-center rounded-full bg-[#0182DE]/15 text-[#0067B8] shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Supporting Gallery */}
              <div className="pt-8 border-t border-[#D0DBE8]">
                <h2 className="font-[var(--font-display)] text-2xl font-medium text-[#0A1626] mb-6">
                  Supporting Visual References
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {project.gallery.slice(1).map((img, i) => (
                    <div
                      key={img}
                      className="img-zoom-wrap rounded-[2px] border border-[#D0DBE8] overflow-hidden bg-[#112238]"
                    >
                      <img
                        src={img}
                        alt={`${project.title} detail reference ${i + 2}`}
                        className="w-full aspect-[4/3] object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Specs */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#D0DBE8] p-7 sm:p-8 rounded-[2px]">
                <h3 className="font-[var(--font-mono)] text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8] pb-4 border-b border-[#E8EEF6]">
                  Project Specifications
                </h3>
                <dl className="divide-y divide-[#E8EEF6]">
                  {project.specs.map((spec) => (
                    <div key={spec.label} className="py-4 flex flex-col gap-1">
                      <dt className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.12em] text-[#516276]">
                        {spec.label}
                      </dt>
                      <dd className="text-[15px] font-medium text-[#0A1626]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to={`/contact?subject=${encodeURIComponent(`Similar Requirement: ${project.title}`)}`}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#0A1626] hover:bg-[#0182DE] text-[#F4F7FB] px-6 py-3.5 text-[12.5px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[2px]"
                >
                  Discuss a Similar Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section className="bg-[#E8EEF6] border-t border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#BCCAD9]">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group py-10 sm:pr-8 flex flex-col gap-2"
          >
            <span className="inline-flex items-center gap-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#516276]">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Previous Project
            </span>
            <span className="font-[var(--font-display)] text-xl font-medium text-[#0A1626] group-hover:text-[#0067B8] transition-colors">
              {prevProject.title}
            </span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group py-10 sm:pl-8 flex flex-col gap-2 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#516276]">
              Next Project
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-[var(--font-display)] text-xl font-medium text-[#0A1626] group-hover:text-[#0067B8] transition-colors">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};
