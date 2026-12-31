import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SocialIcons } from './SocialIcons';
import { COMPANY } from '../data/company';
import { VERTICALS } from '../data/verticals';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1626] text-[#E8EEF6] border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-[14px] text-[#9DB2C9] leading-relaxed max-w-sm">
              Industrial contracting &amp; EPC, steel roofing sheets, insulated PUF panels,
              cold-formed C &amp; Z purlins, real estate development, and equipment rental support.
            </p>
            <SocialIcons className="pt-1" />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-[var(--font-mono)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#45B8FC]">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#9DB2C9]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About the Company', to: '/about' },
                { label: 'Products & Services', to: '/services' },
                { label: 'Projects / Work', to: '/projects' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#F4F7FB] transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verticals */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-[var(--font-mono)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#45B8FC]">
              Business Verticals
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#9DB2C9]">
              {VERTICALS.map((v) => (
                <li key={v.slug}>
                  <Link
                    to={`/verticals/${v.slug}`}
                    className="hover:text-[#F4F7FB] transition-colors"
                  >
                    {v.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[var(--font-mono)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#45B8FC]">
              Get in Touch
            </h3>
            <div className="space-y-4 text-[14px] text-[#9DB2C9]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[#0182DE] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#E8EEF6] leading-relaxed">
                    {COMPANY.office.line1}
                    <br />
                    {COMPANY.office.line2}
                    <br />
                    {COMPANY.office.cityStatePin}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-[#0182DE] shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  {COMPANY.phones.slice(0, 2).map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="block text-[#E8EEF6] hover:text-[#45B8FC] transition-colors"
                    >
                      {p.number}{' '}
                      <span className="text-[12px] text-[#9DB2C9]">({p.label})</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-[#0182DE] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY.emails[0].href}
                  className="text-[#E8EEF6] hover:text-[#45B8FC] transition-colors"
                >
                  {COMPANY.emails[0].address}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col items-center justify-center text-center gap-2 text-[12.5px] text-[#9DB2C9]">
          <p>
            &copy; {year} {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="text-[12.5px] text-[#9DB2C9]">
            Developed by{' '}
            <a
              href="https://mindaxisinnovation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F4F7FB] hover:text-[#45B8FC] underline-offset-4 hover:underline transition-colors"
            >
              Mindaxiss Innovation Pvt Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
