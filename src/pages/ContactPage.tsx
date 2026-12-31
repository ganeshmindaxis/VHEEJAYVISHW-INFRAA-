import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SocialIcons } from '../components/SocialIcons';
import { COMPANY } from '../data/company';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s\-()]{8,18}$/;

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement | null>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: searchParams.get('subject') ?? '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const subj = searchParams.get('subject');
    if (subj) {
      setForm((prev) => ({ ...prev, subject: subj }));
    }
  }, [searchParams]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-page-enter]',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'Please enter a valid business or personal email address.';
    }
    if (!PHONE_RE.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number (8–18 digits).';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please specify a short subject for your enquiry.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share brief project details (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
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

    // Simulated submission handshake — connect to production API / email endpoint before launch
    window.setTimeout(() => {
      const refCode = `VV-${Date.now().toString().slice(-6)}`;
      setSubmitting(false);
      setSubmittedRef(refCode);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 650);
  };

  const inputBase = (hasError: boolean) =>
    `w-full bg-[#F4F7FB] border px-4 py-3.5 text-[15px] text-[#0A1626] placeholder:text-[#6B7E93] transition-colors rounded-[2px] focus:outline-none focus:bg-[#FFFFFF] ${
      hasError
        ? 'border-red-700 focus:border-red-700'
        : 'border-[#C2D0DF] focus:border-[#0182DE]'
    }`;

  return (
    <div ref={rootRef} className="pt-[66px] sm:pt-[72px]">
      <SeoHead
        title="Contact Us"
        description="Contact VHEEJAYVISHW INFRAA PVT LTD for industrial roofing sheets, insulated PUF panels, C & Z purlins, ventilation systems, and custom roll-forming enquiries."
        path="/contact"
      />

      {/* Full-Bleed Background Image Hero */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact Us' },
        ]}
        eyebrow="Contact & Enquiries"
        title="Speak with our engineering & sales desk."
        description="Share your roofing schedule, panel requirements, EPC scope, or project questions and our team will respond with clear guidance."
        image="/images/quality-engineering.webp"
        imageAlt="Engineer reviewing precision steel profile samples and technical drawings"
      />

      {/* Main Grid: Info + Form */}
      <section className="py-12 sm:py-16 bg-[#E8EEF6]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0A1626] text-[#F4F7FB] p-8 sm:p-10 rounded-[2px] border border-white/10 space-y-8">
                <div>
                  <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.18em] text-[#45B8FC]">
                    Corporate Entity
                  </p>
                  <h2 className="mt-2 font-[var(--font-display)] text-2xl font-medium">
                    {COMPANY.legalName}
                  </h2>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 pt-6 border-t border-white/12">
                  <MapPin className="w-5 h-5 text-[#0182DE] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-[#9DB2C9]">
                      {COMPANY.office.label}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#E8EEF6]">
                      {COMPANY.office.line1}
                      <br />
                      {COMPANY.office.line2}
                      <br />
                      {COMPANY.office.cityStatePin}
                    </p>
                    <a
                      href={COMPANY.office.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-[var(--font-mono)] uppercase tracking-[0.1em] text-[#45B8FC] hover:underline"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start gap-4 pt-6 border-t border-white/12">
                  <Phone className="w-5 h-5 text-[#0182DE] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-2.5">
                    <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-[#9DB2C9]">
                      Contact Numbers
                    </p>
                    {COMPANY.phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="block text-[15px] text-[#E8EEF6] hover:text-[#45B8FC] transition-colors"
                      >
                        {p.number}{' '}
                        <span className="text-[12.5px] text-[#9DB2C9]">— {p.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Emails */}
                <div className="flex items-start gap-4 pt-6 border-t border-white/12">
                  <Mail className="w-5 h-5 text-[#0182DE] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-[#9DB2C9]">
                      Business Email
                    </p>
                    {COMPANY.emails.map((e) => (
                      <div key={e.href}>
                        <a
                          href={e.href}
                          className="text-[15px] text-[#E8EEF6] hover:text-[#45B8FC] transition-colors"
                        >
                          {e.address}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 pt-6 border-t border-white/12">
                  <Clock className="w-5 h-5 text-[#0182DE] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-[#9DB2C9]">
                      Business Hours
                    </p>
                    <p className="mt-1.5 text-[14.5px] text-[#E8EEF6]">
                      {COMPANY.businessHours}
                    </p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-6 border-t border-white/12">
                  <p className="font-[var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-[#9DB2C9] mb-3">
                    Social Channels
                  </p>
                  <SocialIcons />
                </div>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-[#FFFFFF] border border-[#D0DBE8] p-8 sm:p-10 lg:p-12 rounded-[2px]">
                <p className="font-[var(--font-mono)] text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                  Enquiry Form
                </p>
                <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0A1626]">
                  Send your project enquiry
                </h2>
                <p className="mt-2.5 text-[14.5px] text-[#516276] leading-relaxed">
                  Complete the fields below and our sales desk will review your requirement.
                </p>

                {submittedRef && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 border border-emerald-700/30 bg-emerald-50 text-emerald-900 p-4 rounded-[2px]"
                  >
                    <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div className="text-[14px] leading-relaxed">
                      <p className="font-semibold">
                        Enquiry recorded (Reference: {submittedRef})
                      </p>
                      <p className="mt-1 text-emerald-800">
                        Thank you for reaching out to {COMPANY.legalName}. Our sales desk will
                        review your message and respond shortly.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#1E2D40] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Kulkarni"
                        aria-invalid={Boolean(errors.name)}
                        className={inputBase(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#1E2D40] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputBase(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#1E2D40] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBase(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#1E2D40] mb-2"
                      >
                        Subject *
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Roofing Sheets / PUF Panels / Purlins"
                        aria-invalid={Boolean(errors.subject)}
                        className={inputBase(Boolean(errors.subject))}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#1E2D40] mb-2"
                    >
                      Project Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Include approximate site location, product profiles, dimensions, or timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className={inputBase(Boolean(errors.message))}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-red-700">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#0A1626] hover:bg-[#0182DE] disabled:opacity-65 text-[#F4F7FB] px-8 py-4 text-[13px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[2px] cursor-pointer"
                    >
                      {submitting ? 'Submitting...' : 'Send Enquiry'}
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-[12px] text-[#516276]">
                      Fields marked * are required.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="bg-[#F4F7FB] border-t border-[#D0DBE8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-[var(--font-mono)] text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                Location Map
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-medium text-[#0A1626]">
                Uruli Devachi, Pune, Maharashtra
              </h2>
            </div>
            <a
              href={COMPANY.office.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#0A1626] hover:text-[#0182DE] link-underline"
            >
              Get Directions
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-[2px] border border-[#D0DBE8] overflow-hidden bg-[#E8EEF6] aspect-[16/9] max-h-[460px] w-full">
            <iframe
              title="VHEEJAYVISHW INFRAA PVT LTD Location Map"
              src={COMPANY.office.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[25%] contrast-[1.03]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
