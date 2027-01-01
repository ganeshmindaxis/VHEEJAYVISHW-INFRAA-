import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
  TrendingUp,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/company';
import { CULTURE_PILLARS, JOB_OPENINGS } from '../data/careers';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CULTURE_ICONS = [TrendingUp, Award, Users, HeartHandshake];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s\-()]{8,18}$/;

const GALLERY_ITEMS = [
  {
    src: '/images/civil-industrial-construction.webp',
    alt: 'Active industrial factory building construction with crane and portal frames',
    label: 'Construction Site',
  },
  {
    src: '/images/civil-rcc-foundations.webp',
    alt: 'RCC isolated column footings, rebar cages, and active concrete pouring',
    label: 'RCC & Foundations',
  },
  {
    src: '/images/civil-structural-erection.webp',
    alt: 'Wide-span structural steel portal frame erection with concrete pedestals',
    label: 'Structural Steel',
  },
  {
    src: '/images/civil-masonry-plastering.webp',
    alt: 'AAC block masonry, scaffolding, plastering, and site plumb inspection',
    label: 'Masonry & Civil',
  },
  {
    src: '/images/civil-qaqc-supervision.webp',
    alt: 'Civil engineers reviewing structural blueprint drawings on site',
    label: 'Site Supervision',
  },
] as const;

interface ApplicationForm {
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  message: string;
}

type ApplicationErrors = Partial<Record<keyof ApplicationForm | 'resume', string>>;

export const CareersPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(JOB_OPENINGS[0].id);
  const [activeDept, setActiveDept] = useState<string>('All');
  const [applyOpen, setApplyOpen] = useState(false);

  const [form, setForm] = useState<ApplicationForm>({
    name: '',
    email: '',
    phone: '',
    position: JOB_OPENINGS[0].title,
    experience: '',
    message: '',
  });
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const departments = ['All', ...Array.from(new Set(JOB_OPENINGS.map((j) => j.department)))];
  const filteredJobs =
    activeDept === 'All'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((j) => j.department === activeDept);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !rootRef.current) return;

      gsap.utils.toArray<HTMLElement>('[data-g-reveal]').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: (idx % 5) * 0.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          }
        );
      });
    },
    { scope: rootRef }
  );

  // Close modal on Escape key
  useEffect(() => {
    if (!applyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setApplyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyOpen]);

  const openApplyModal = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, position: roleTitle }));
    setSubmittedRef(null);
    setErrors({});
    setApplyOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeName(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'File must be under 5 MB.' }));
      setResumeName(null);
      return;
    }
    setErrors((prev) => ({ ...prev, resume: undefined }));
    setResumeName(file.name);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ApplicationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (values: ApplicationForm): ApplicationErrors => {
    const next: ApplicationErrors = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (!PHONE_RE.test(values.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (!values.experience.trim()) next.experience = 'Please share your experience level.';
    if (values.message.trim().length < 10) {
      next.message = 'Please include a brief note about your background.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    setErrors({});
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(`HR-${Date.now().toString().slice(-6)}`);
      setForm({
        name: '',
        email: '',
        phone: '',
        position: JOB_OPENINGS[0].title,
        experience: '',
        message: '',
      });
      setResumeName(null);
    }, 550);
  };

  const inputClass = (hasErr: boolean) =>
    `w-full bg-[#F4F7FB] border px-3.5 py-2.5 text-[14px] text-[#0A1626] placeholder:text-[#6B7E93] transition-colors rounded-[4px] focus:outline-none focus:bg-white ${
      hasErr ? 'border-red-700 focus:border-red-700' : 'border-[#C2D0DF] focus:border-[#0182DE]'
    }`;

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="Careers"
        description={`Careers at ${COMPANY.legalName}. Explore open roles across civil engineering, site execution, QA/QC, billing, and structural detailing in Pune.`}
        path="/careers"
      />

      {/* Centered Hero Banner */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Careers' },
        ]}
        eyebrow="Careers"
        title="Come Work With Us"
        description="Build lasting civil and industrial construction projects in a safety-first, merit-based workplace focused on practical site growth and teamwork."
        image="/images/hero-careers-team.webp"
        imageAlt="Two civil engineers collaborating over structural CAD drawings at a studio workstation under a white desk lamp"
        imageClassName="object-[50%_22%]"
        overlayClassName="bg-gradient-to-b from-[#0A0F17]/42 via-[#0A0F17]/30 to-[#0A0F17]/48"
      />

      {/* Work Culture Intro + Compact 4-Column Strip */}
      <section className="py-11 sm:py-13 bg-white border-b border-[#E2EAF2]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-9" data-g-reveal>
            <div className="inline-flex items-center justify-center gap-3 mb-2.5">
              <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
              <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                Work Culture
              </span>
              <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
            </div>
            <h2 className="font-[var(--font-display)] text-[clamp(1.65rem,2.7vw,2.3rem)] font-bold tracking-[-0.025em] text-[#0A1626]">
              Dedicated people build enduring infrastructure.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#516276]">
              At {COMPANY.legalName}, individual initiative, honest collaboration, and healthy
              work-life balance come together across Pune and our regional industrial project sites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D0DBE8] divide-y sm:divide-y-0 sm:divide-x divide-[#D0DBE8] rounded-[5px] overflow-hidden bg-[#F4F7FB]">
            {CULTURE_PILLARS.map((pillar, idx) => {
              const Icon = CULTURE_ICONS[idx % CULTURE_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  data-g-reveal
                  className="group p-5 sm:p-6 text-center hover:bg-[#0182DE] transition-colors duration-350"
                >
                  <span className="mx-auto inline-flex w-10 h-10 items-center justify-center rounded-full bg-white border border-[#D0DBE8] text-[#0182DE] group-hover:bg-white/20 group-hover:border-white/30 group-hover:text-white transition-colors">
                    <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-[var(--font-display)] text-[16.5px] font-semibold text-[#0A1626] group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#516276] group-hover:text-[#F4F7FB]/92 transition-colors">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Single-Row Workplace Gallery Strip */}
      <section className="py-7 sm:py-8 bg-white border-b border-[#D0DBE8]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.label}
                data-g-reveal
                className="group relative h-32 sm:h-36 lg:h-38 rounded-[4px] overflow-hidden border border-[#D0DBE8] bg-[#0A1626]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A1626]/85 via-[#0A1626]/35 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 px-3 py-2">
                  <span className="font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.1em] text-white">
                    {item.label}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Corporate Job Openings — Full-Width Expandable Rows */}
      <section id="openings" className="py-12 sm:py-16 bg-[#F4F7FB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8" data-g-reveal>
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="h-[2.5px] w-8 bg-[#0182DE] rounded-full" aria-hidden="true" />
                <span className="font-[var(--font-mono)] text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                  Current Openings
                </span>
              </div>
              <h2 className="font-[var(--font-display)] text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold tracking-[-0.025em] text-[#0A1626]">
                Explore available positions.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter positions by department"
              className="flex flex-wrap gap-1.5"
            >
              {departments.map((dept) => {
                const active = activeDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDept(dept)}
                    className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] rounded-[3px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A1626] border-[#0A1626] text-white'
                        : 'bg-white border-[#D0DBE8] text-[#1E2D40] hover:border-[#0182DE] hover:text-[#0067B8]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#D0DBE8] rounded-[6px] divide-y divide-[#E2EAF2] overflow-hidden shadow-[0_14px_34px_-26px_rgba(10,22,38,0.22)]">
            {filteredJobs.map((job) => {
              const isExpanded = expandedRoleId === job.id;
              const mailHref = `${COMPANY.emails[1].href}?subject=${encodeURIComponent(
                `Application: ${job.title}`
              )}`;

              return (
                <article
                  key={job.id}
                  className={`transition-colors duration-250 ${
                    isExpanded ? 'bg-[#FAFCFF]' : 'bg-white hover:bg-[#F7FAFE]'
                  }`}
                >
                  {/* Summary Row Header */}
                  <div className="p-5 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                    <button
                      type="button"
                      onClick={() => setExpandedRoleId(isExpanded ? null : job.id)}
                      aria-expanded={isExpanded}
                      className="flex-1 text-left grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-4 items-center cursor-pointer min-w-0"
                    >
                      <div className="lg:col-span-6 min-w-0">
                        <span className="font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0067B8]">
                          {job.department} · {job.type}
                        </span>
                        <h3 className="mt-0.5 font-[var(--font-display)] text-[18px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#0A1626]">
                          {job.title}
                        </h3>
                      </div>

                      <div className="lg:col-span-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#516276]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0182DE] shrink-0" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#0182DE] shrink-0" aria-hidden="true" />
                          {job.experience}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedRoleId(isExpanded ? null : job.id)}
                        aria-label={isExpanded ? `Collapse ${job.title}` : `Expand ${job.title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#1E2D40] border border-[#D0DBE8] bg-white hover:border-[#0182DE] hover:text-[#0067B8] rounded-[3px] transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Hide <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            Details <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openApplyModal(job.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] bg-[#0182DE] hover:bg-[#0067B8] text-white rounded-[3px] transition-colors cursor-pointer"
                      >
                        Apply
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Smooth Expandable Details Panel */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-7 pb-6 pt-1 border-t border-[#E8EEF6]">
                        <p className="mt-4 text-[14.5px] leading-[1.68] text-[#1E2D40] max-w-4xl">
                          {job.summary}
                        </p>

                        <div className="mt-4">
                          <p className="font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0067B8] mb-2.5">
                            Qualifications &amp; Requirements
                          </p>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                            {job.qualifications.map((q) => (
                              <li
                                key={q}
                                className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#516276]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#0182DE] mt-0.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#E8EEF6]/80 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {job.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[11.5px] font-medium text-[#1E2D40] bg-[#E8EEF6]/70 px-2.5 py-1 rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <a
                            href={mailHref}
                            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0067B8] hover:text-[#0A1626] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            Email CV for this role
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Simple Executive "Email CV" CTA Bar */}
      <section className="py-10 sm:py-12 bg-[#0A1626] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div
            data-g-reveal
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="font-[var(--font-mono)] text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#45B8FC]">
                Direct HR Desk
              </p>
              <h2 className="mt-1.5 font-[var(--font-display)] text-[clamp(1.45rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-white">
                Interested in joining our team? Share your CV.
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#B6C7DA]">
                Email your resume with the subject line{' '}
                <span className="text-white font-medium">&ldquo;Interested in [Department]&rdquo;</span>{' '}
                to{' '}
                <a
                  href={`${COMPANY.emails[1].href}?subject=Career%20Application`}
                  className="text-[#45B8FC] underline underline-offset-4 hover:text-white transition-colors"
                >
                  {COMPANY.emails[1].address}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`${COMPANY.emails[1].href}?subject=Career%20Application`}
                className="inline-flex items-center gap-2 bg-[#0182DE] hover:bg-[#45B8FC] hover:text-[#0A1626] text-white px-5 py-3 text-[12.5px] font-semibold uppercase tracking-[0.06em] rounded-[4px] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Your CV
              </a>

              <a
                href={COMPANY.phones[0].href}
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#45B8FC] text-[#F4F7FB] hover:text-[#45B8FC] px-5 py-3 text-[12.5px] font-semibold uppercase tracking-[0.06em] rounded-[4px] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {COMPANY.phones[0].number}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightweight Apply Modal (Opens on demand when clicking "Apply") */}
      {applyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#0A1626]/70 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setApplyOpen(false);
          }}
        >
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-[6px] border border-[#D0DBE8] shadow-[0_28px_64px_-20px_rgba(0,0,0,0.5)] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E8EEF6]">
              <div>
                <p className="font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                  Quick Application
                </p>
                <h2
                  id="apply-modal-title"
                  className="mt-1 font-[var(--font-display)] text-xl font-bold text-[#0A1626]"
                >
                  Apply Online
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setApplyOpen(false)}
                aria-label="Close application form"
                className="inline-flex w-8 h-8 items-center justify-center rounded-full border border-[#D0DBE8] text-[#516276] hover:bg-[#F4F7FB] hover:text-[#0A1626] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {submittedRef ? (
              <div className="py-8 text-center">
                <span className="mx-auto inline-flex w-12 h-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-[#0A1626]">
                  Application received
                </h3>
                <p className="mt-1.5 text-[14px] text-[#516276]">
                  Reference ID: <span className="font-[var(--font-mono)] font-bold text-[#0067B8]">{submittedRef}</span>. Our HR desk will contact shortlisted candidates.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyOpen(false)}
                  className="mt-6 bg-[#0A1626] hover:bg-[#0182DE] text-white px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] rounded-[4px] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="modal-position"
                    className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                  >
                    Position *
                  </label>
                  <select
                    id="modal-position"
                    name="position"
                    value={form.position}
                    onChange={handleChange}
                    className={inputClass(false)}
                  >
                    {JOB_OPENINGS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                    <option value="General Application">General Application</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                    >
                      Email *
                    </label>
                    <input
                      id="modal-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                    >
                      Phone *
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className={inputClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-exp"
                    className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                  >
                    Experience *
                  </label>
                  <input
                    id="modal-exp"
                    name="experience"
                    type="text"
                    value={form.experience}
                    onChange={handleChange}
                    placeholder="e.g. 3 Years / Fresher"
                    className={inputClass(Boolean(errors.experience))}
                  />
                  {errors.experience && (
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-resume"
                    className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                  >
                    Attach Resume (PDF / DOC, max 5 MB)
                  </label>
                  <label
                    htmlFor="modal-resume"
                    className="flex items-center gap-2 bg-[#F4F7FB] hover:bg-[#EAF2FB] border border-dashed border-[#0182DE]/60 px-3.5 py-2.5 text-[13px] text-[#0067B8] rounded-[4px] cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{resumeName ?? 'Upload CV / Resume'}</span>
                    <input
                      id="modal-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {errors.resume && (
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.resume}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-message"
                    className="block font-[var(--font-mono)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1E2D40] mb-1"
                  >
                    Brief Note *
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your background and key skills..."
                    className={inputClass(Boolean(errors.message))}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#0067B8] disabled:opacity-65 text-white px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.06em] rounded-[4px] transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
