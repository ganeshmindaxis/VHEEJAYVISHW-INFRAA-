import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './ErrorBoundary';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingContact } from './FloatingContact';
import { ScrollTopButton } from './ScrollTopButton';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useGlobalMotion } from '../hooks/useGlobalMotion';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  useSmoothScroll();
  useGlobalMotion();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0F1D2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#0A1626] focus:text-[#F4F7FB] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 w-full pt-9">
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingContact />
      <ScrollTopButton />
    </div>
  );
};
