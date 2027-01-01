import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { BrandLogo } from './BrandLogo';
import { Topbar } from './Topbar';
import { COMPANY } from '../data/company';
import { VERTICALS } from '../data/verticals';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileVerticalsOpen, setMobileVerticalsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isVerticalActive = pathname.startsWith('/verticals');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenuOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(
        el,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
      gsap.fromTo(
        el.querySelectorAll('[data-mobile-item]'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, delay: 0.08, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13.5px] font-medium tracking-[0.015em] transition-colors relative py-1 ${
      isActive ? 'text-[#0182DE]' : 'text-[#33465C] hover:text-[#0182DE]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#D0DBE8] shadow-[0_8px_30px_-20px_rgba(10,22,38,0.22)]'
            : 'bg-white/90 backdrop-blur-md border-b border-[#D0DBE8]/70'
        }`}
      >
        <Topbar collapsed={scrolled} />
        <div
          className={`mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6 transition-all duration-300 ${
            scrolled ? 'py-3' : 'py-3.5 sm:py-4'
          }`}
        >
          <Link to="/" aria-label={`${COMPANY.legalName} — Home`} className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  About
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>

            {/* Verticals Dropdown (inspired by gawade.com structure) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDesktopMenuOpen(true)}
              onMouseLeave={() => setDesktopMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={desktopMenuOpen}
                onClick={() => setDesktopMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-[13.5px] font-medium tracking-[0.015em] transition-colors relative py-1 cursor-pointer ${
                  isVerticalActive ? 'text-[#0182DE]' : 'text-[#33465C] hover:text-[#0182DE]'
                }`}
              >
                Verticals
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    desktopMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {isVerticalActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                )}
              </button>

              {desktopMenuOpen && (
                <div className="absolute left-0 top-full pt-3 w-[320px] z-50">
                  <div className="bg-white border border-[#D0DBE8] rounded-[4px] shadow-[0_22px_48px_-16px_rgba(10,22,38,0.2)] p-2">
                    {VERTICALS.map((v) => (
                      <Link
                        key={v.slug}
                        to={`/verticals/${v.slug}`}
                        className={`group flex items-start justify-between gap-3 px-3.5 py-3 rounded-[3px] transition-colors ${
                          pathname === `/verticals/${v.slug}`
                            ? 'bg-[#E8EEF6] text-[#0067B8]'
                            : 'hover:bg-[#F4F7FB] text-[#0A1626]'
                        }`}
                      >
                        <div>
                          <p className="text-[13.5px] font-semibold group-hover:text-[#0067B8] transition-colors">
                            {v.navTitle}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-[#516276] line-clamp-1">
                            {v.eyebrow}
                          </p>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 mt-1 text-[#6B7E93] group-hover:text-[#0182DE] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/services" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Services
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/projects" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Projects
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/careers" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Careers
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Contact
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0182DE] rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[12.5px] font-medium tracking-[0.04em] uppercase transition-all duration-300 rounded-[3px] bg-[#0182DE] text-white hover:bg-[#0067B8] shadow-[0_8px_20px_-8px_rgba(1,130,222,0.55)]"
            >
              Enquire Now
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[3px] border border-[#0A1626]/16 text-[#0A1626] hover:bg-[#E8EEF6] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Line (Logo Blue + Sky + Warm Gold Accent) */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0182DE] via-[#45B8FC] via-60% to-[#D99A2B] origin-left scale-x-0 pointer-events-none"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          ref={drawerRef}
          className="fixed inset-0 z-40 bg-[#0A1626] text-[#F4F7FB] pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col border-t border-white/12">
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
            ].map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                data-mobile-item
                className={({ isActive }) =>
                  `flex items-center justify-between py-4 border-b border-white/12 ${
                    isActive ? 'text-[#45B8FC]' : 'text-[#F4F7FB]'
                  }`
                }
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-[var(--font-mono)] text-[11px] text-[#9DB2C9]">
                    0{idx + 1}
                  </span>
                  <span className="font-[var(--font-display)] text-2xl font-medium">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight className="w-5 h-5 opacity-60" />
              </NavLink>
            ))}

            {/* Mobile Verticals Accordion */}
            <div data-mobile-item className="border-b border-white/12">
              <button
                type="button"
                onClick={() => setMobileVerticalsOpen((p) => !p)}
                className="w-full flex items-center justify-between py-4 text-left text-[#F4F7FB]"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-[var(--font-mono)] text-[11px] text-[#9DB2C9]">03</span>
                  <span className="font-[var(--font-display)] text-2xl font-medium">
                    Verticals
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileVerticalsOpen ? 'rotate-180 text-[#45B8FC]' : 'opacity-60'
                  }`}
                />
              </button>
              {mobileVerticalsOpen && (
                <div className="pb-4 pl-8 space-y-2.5">
                  {VERTICALS.map((v) => (
                    <Link
                      key={v.slug}
                      to={`/verticals/${v.slug}`}
                      className="block py-1.5 text-[15px] text-[#9DB2C9] hover:text-[#45B8FC]"
                    >
                      {v.navTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'Services', to: '/services', num: '04' },
              { label: 'Projects', to: '/projects', num: '05' },
              { label: 'Careers', to: '/careers', num: '06' },
              { label: 'Contact', to: '/contact', num: '07' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                data-mobile-item
                className={({ isActive }) =>
                  `flex items-center justify-between py-4 border-b border-white/12 ${
                    isActive ? 'text-[#45B8FC]' : 'text-[#F4F7FB]'
                  }`
                }
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-[var(--font-mono)] text-[11px] text-[#9DB2C9]">
                    {item.num}
                  </span>
                  <span className="font-[var(--font-display)] text-2xl font-medium">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight className="w-5 h-5 opacity-60" />
              </NavLink>
            ))}
          </nav>

          <div data-mobile-item className="pt-8 space-y-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#9DB2C9]">
              Direct Sales Desk
            </p>
            <a
              href={COMPANY.phones[0].href}
              className="block text-xl font-medium text-[#F4F7FB] hover:text-[#45B8FC]"
            >
              {COMPANY.phones[0].number}
            </a>
            <Link
              to="/contact"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[#0182DE] text-white py-3.5 text-sm font-medium tracking-[0.04em] uppercase rounded-[3px]"
            >
              Request Project Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
