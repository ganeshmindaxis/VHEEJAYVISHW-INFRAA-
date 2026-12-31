import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="min-h-[75vh] pt-32 pb-24 flex items-center bg-[#F4F7FB]">
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found."
        path="/404"
      />
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <p className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em] text-[#0067B8]">
          Error 404
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#0A1626]">
          Page not found.
        </h1>
        <p className="mt-5 text-[16px] text-[#516276] max-w-lg leading-relaxed">
          The page you are looking for may have moved or is no longer available. Return to our
          homepage to continue exploring VHEEJAYVISHW INFRAA PVT LTD.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2.5 bg-[#0A1626] hover:bg-[#0182DE] text-[#F4F7FB] px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] transition-colors rounded-[2px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
};
