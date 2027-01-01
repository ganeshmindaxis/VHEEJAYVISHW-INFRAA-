import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SocialIcons } from './SocialIcons';
import { COMPANY } from '../data/company';
import { VERTICALS } from '../data/verticals';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative -mt-6 sm:-mt-10 bg-transparent text-white z-10">
      {/* Main Curved Top Border (True Architectural Arch Silhouette Over Page Above) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full h-12 sm:h-16 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block w-full h-full"
        >
          {/* Soft floating sky-blue curved ribbon above the main border */}
          <path
            d="M0,4 C420,90 1020,90 1440,4 L1440,100 L0,100 Z"
            fill="#45B8FC"
            fillOpacity="0.28"
          />
          {/* Main solid footer sapphire arch — creates the true curved top border */}
          <path
            d="M0,22 C420,104 1020,104 1440,22 L1440,100 L0,100 Z"
            fill="#072B52"
          />
          {/* Crisp luminous sky-blue rim tracing the exact main curved border */}
          <path
            d="M0,22 C420,104 1020,104 1440,22"
            fill="none"
            stroke="#45B8FC"
            strokeWidth="3"
            strokeOpacity="0.8"
          />
        </svg>
      </div>

      {/* Main Footer Body Seamlessly Continuing From The Curved Top Border */}
      <div className="relative -mt-px overflow-hidden bg-gradient-to-b from-[#072B52] via-[#063A6F] to-[#042344]">

      {/* Ambient Atmospheric Glows & Subtle Architectural Grid */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[260px] rounded-full bg-[#0182DE]/22 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[380px] h-[380px] rounded-full bg-[#45B8FC]/15 blur-[96px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #9DD7FF 1px, transparent 1px), linear-gradient(to bottom, #9DD7FF 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        {/* Background Full Brand Wordmark Behind Footer Links */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-extrabold uppercase tracking-[0.12em] text-[clamp(1.5rem,5vw,4.4rem)] leading-none text-[#7BD0FF]/[0.11] z-0"
        >
          VHEEJAYVISHW INFRAA
        </span>

        {/* Main 4-Column Executive Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <span className="inline-flex items-center rounded-[6px] bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]">
                <BrandLogo variant="dark" />
              </span>
            </Link>
            <p className="text-[14px] text-[#DCEBFF] leading-[1.7] max-w-sm">
              Industrial building construction, RCC foundations, site development, roads &amp;
              drainage, heavy steel fabrication, PEB erection, and civil QA/QC supervision.
            </p>
            <SocialIcons className="pt-1" />
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7BD0FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#45B8FC]" aria-hidden="true" />
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCEBFF]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Projects', to: '/projects' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#45B8FC] opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verticals & Core Expertise */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7BD0FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#45B8FC]" aria-hidden="true" />
              Expertise
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCEBFF]">
              {VERTICALS.map((v) => (
                <li key={v.slug}>
                  <Link
                    to={`/verticals/${v.slug}`}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#45B8FC] opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                      aria-hidden="true"
                    />
                    <span>{v.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services#structural-steel-peb-erection"
                  className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#45B8FC] opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    aria-hidden="true"
                  />
                  <span>Steel Fabrication</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/services#rcc-concrete-foundations"
                  className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#45B8FC] opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    aria-hidden="true"
                  />
                  <span>RCC Foundations</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/services#site-development-drainage"
                  className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#45B8FC] opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    aria-hidden="true"
                  />
                  <span>Site Development</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Frosted Glass Contact Card */}
          <div className="lg:col-span-4">
            <div className="rounded-[8px] bg-white/[0.065] backdrop-blur-sm border border-white/14 p-5 sm:p-6 space-y-4">
              <h3 className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7BD0FF]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45B8FC]" aria-hidden="true" />
                Registered Office &amp; Works
              </h3>

              <div className="space-y-3.5 text-[13.5px] text-[#E6F2FF]">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#0182DE]/28 border border-[#45B8FC]/30 text-[#7BD0FF] shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <p className="leading-relaxed text-white/95">
                    {COMPANY.office.line1} {COMPANY.office.line2} {COMPANY.office.cityStatePin}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#0182DE]/28 border border-[#45B8FC]/30 text-[#7BD0FF] shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-0.5">
                    {COMPANY.phones.slice(0, 2).map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="block text-white font-medium hover:text-[#7BD0FF] transition-colors"
                      >
                        {p.number}{' '}
                        <span className="text-[11.5px] font-normal text-[#BFDDF9]">
                          · {p.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#0182DE]/28 border border-[#45B8FC]/30 text-[#7BD0FF] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <a
                    href={COMPANY.emails[0].href}
                    className="text-white font-medium hover:text-[#7BD0FF] transition-colors"
                  >
                    {COMPANY.emails[0].address}
                  </a>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-white/12 text-[12.5px] text-[#CFE6FF]">
                  <Clock className="w-3.5 h-3.5 text-[#7BD0FF] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.businessHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Curved Wave Divider Above Legal Bar */}
      <div aria-hidden="true" className="relative z-10 w-full h-8 overflow-hidden -mb-px">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          className="block w-full h-full"
        >
          <path
            d="M0,16 C420,42 1020,42 1440,16"
            fill="none"
            stroke="#45B8FC"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          <path
            d="M0,16 C420,42 1020,42 1440,16 L1440,40 L0,40 Z"
            fill="#031B36"
            fillOpacity="0.65"
          />
        </svg>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 bg-[#031B36]/65">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-6 flex flex-col items-center justify-center text-center gap-2.5 text-[12.5px] text-[#CFE6FF]">
          <p>
            &copy; {year} {COMPANY.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span>Developed by</span>
            <a
              href="https://mindaxisinnovation.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mind Axis Innovation Pvt Ltd"
              className="inline-flex items-center bg-white rounded-[4px] px-2.5 py-1 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform duration-300"
            >
              <img
                src="/images/mindaxis-logo.webp"
                alt="Mind Axis Innovation Pvt Ltd"
                className="h-[26px] sm:h-[28px] w-auto object-contain block"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
};
