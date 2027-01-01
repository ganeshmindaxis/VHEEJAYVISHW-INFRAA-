import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  as = 'h2',
  className = '',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const Tag = as;
  const titleColor = tone === 'dark' ? 'text-[#F4F7FB]' : 'text-[#0A1626]';
  const descColor = tone === 'dark' ? 'text-[#9DB2C9]' : 'text-[#516276]';
  const eyebrowColor = tone === 'dark' ? 'text-[#45B8FC]' : 'text-[#0067B8]';

  const words = title.split(' ');

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !wrapRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 90%',
          once: true,
        },
      });

      tl.fromTo(
        '[data-sh-line]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          '[data-sh-eyebrow]',
          { x: -16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.42'
        )
        .fromTo(
          '[data-sh-word]',
          { yPercent: 112, rotateX: -65, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.04,
            ease: 'power3.out',
          },
          '-=0.36'
        );

      const desc = wrapRef.current.querySelector('[data-sh-desc]');
      if (desc) {
        tl.fromTo(
          desc,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
          '-=0.48'
        );
      }
    },
    { scope: wrapRef, dependencies: [title, description] }
  );

  const handleHeadingHover = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapRef.current) return;
    const wordEls = wrapRef.current.querySelectorAll<HTMLElement>('[data-sh-word]');
    if (!wordEls.length) return;

    const restColor = tone === 'dark' ? '#F4F7FB' : '#0A1626';
    const accentColor = tone === 'dark' ? '#45B8FC' : '#0182DE';

    gsap.killTweensOf(wordEls, 'rotateX,y,color');
    gsap
      .timeline({ defaults: { ease: 'power2.out' } })
      .to(wordEls, {
        rotateX: 90,
        y: -4,
        color: accentColor,
        duration: 0.2,
        stagger: 0.028,
      })
      .to(
        wordEls,
        {
          rotateX: 0,
          y: 0,
          color: restColor,
          duration: 0.34,
          stagger: 0.028,
          ease: 'back.out(1.6)',
        },
        0.16
      );
  };

  return (
    <div
      ref={wrapRef}
      className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-3.5 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span
          data-sh-line
          className="h-[2.5px] w-9 bg-[#0182DE] rounded-full origin-left"
          aria-hidden="true"
        />
        <span
          data-sh-eyebrow
          className={`font-[var(--font-mono)] text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.14em] font-bold ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      </div>

      <Tag
        onMouseEnter={handleHeadingHover}
        className={`cursor-default font-[var(--font-display)] font-semibold tracking-[-0.028em] leading-[1.14] flex flex-wrap gap-x-[0.25em] gap-y-0.5 ${
          align === 'center' ? 'justify-center' : ''
        } ${
          as === 'h1'
            ? 'text-[clamp(1.85rem,3.3vw,3rem)]'
            : 'text-[clamp(1.6rem,2.6vw,2.35rem)]'
        } ${titleColor}`}
        style={{ perspective: '900px' }}
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5 -mb-0.5">
            <span
              data-sh-word
              className="inline-block will-change-transform origin-bottom"
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>

      {description && (
        <p
          data-sh-desc
          className={`mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.64] ${descColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
