import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * React-safe site-wide GSAP continuous scrolling motion engine:
 * Pure transform / opacity / clip-path tweens ONLY (never mutates React DOM nodes),
 * ensuring instant, glitch-free client-side navigation across every route.
 */
export function useGlobalMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx: gsap.Context | null = null;
    const raf = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        // 1. Curtain image wipe + continuous ScrollTrigger parallax drift on photos
        gsap.utils.toArray<HTMLElement>('main .img-zoom-wrap').forEach((wrap) => {
          if (wrap.hasAttribute('data-product-img') || wrap.hasAttribute('data-img-curtain')) {
            return;
          }
          const img = wrap.querySelector('img');
          gsap.fromTo(
            wrap,
            { clipPath: 'inset(7% 0% 7% 0%)', opacity: 0.78 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 92%',
                once: true,
              },
            }
          );

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12, yPercent: -3.5 },
              {
                scale: 1.03,
                yPercent: 3.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: wrap,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.65,
                },
              }
            );
          }
        });

        // 2. Smooth scroll-scrubbed scale polish on non-hero inner sections
        gsap.utils.toArray<HTMLElement>('main > div > section, main > section').forEach((sec, idx) => {
          if (idx === 0 || sec.hasAttribute('data-no-scrub')) return;
          const inner = sec.firstElementChild as HTMLElement | null;
          if (!inner || sec.querySelector('[data-cv-grid]') || sec.querySelector('[data-timeline-wrap]')) {
            return;
          }
          gsap.fromTo(
            inner,
            { y: 24, scale: 0.985 },
            {
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sec,
                start: 'top 96%',
                end: 'top 44%',
                scrub: 0.55,
              },
            }
          );
        });

        // 3. Scroll-linked horizontal drift on kinetic watermark labels
        gsap.utils.toArray<HTMLElement>('[data-scrub-text]').forEach((el, idx) => {
          gsap.fromTo(
            el,
            { xPercent: idx % 2 === 0 ? -10 : 10 },
            {
              xPercent: idx % 2 === 0 ? 10 : -10,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        });

        // 4. Directional alternating GSAP card reveal across inner pages
        gsap.utils.toArray<HTMLElement>('main .card-elevate').forEach((card, idx) => {
          if (card.hasAttribute('data-stagger-item') || card.hasAttribute('data-timeline-item')) {
            return;
          }
          const col = idx % 3;
          const startX = col === 0 ? -24 : col === 2 ? 24 : 0;
          gsap.fromTo(
            card,
            { x: startX, y: 32, scale: 0.95, opacity: 0 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.78,
              delay: col * 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });

        // 5. Alternating split-row entrance on Products & Services page
        gsap.utils.toArray<HTMLElement>('[data-service-block]').forEach((block, idx) => {
          const fromLeft = idx % 2 === 0;
          const cols = block.querySelectorAll('.lg\\:col-span-6');
          if (cols.length >= 2) {
            gsap.fromTo(
              cols[0],
              { x: fromLeft ? -32 : 32, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: { trigger: block, start: 'top 86%', once: true },
              }
            );
            gsap.fromTo(
              cols[1],
              { x: fromLeft ? 32 : -32, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.85,
                delay: 0.08,
                ease: 'power3.out',
                scrollTrigger: { trigger: block, start: 'top 86%', once: true },
              }
            );
          }
        });

        // 6. Subtle scroll-velocity skew on marked showcase grids
        const skewEls = gsap.utils.toArray<HTMLElement>('[data-scroll-skew]');
        if (skewEls.length) {
          const clampSkew = gsap.utils.clamp(-1.4, 1.4);
          let resetTween: gsap.core.Tween | null = null;

          ScrollTrigger.create({
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
              const vel = clampSkew(self.getVelocity() / 1600);
              if (Math.abs(vel) > 0.08) {
                gsap.to(skewEls, {
                  skewY: vel,
                  duration: 0.22,
                  ease: 'power2.out',
                  overwrite: 'auto',
                });
                resetTween?.kill();
                resetTween = gsap.to(skewEls, {
                  skewY: 0,
                  duration: 0.55,
                  delay: 0.08,
                  ease: 'power3.out',
                });
              }
            },
          });
        }

        // 7. Footer columns cascade reveal
        const footerCols = document.querySelectorAll('footer > div > div:first-child > div');
        if (footerCols.length) {
          gsap.fromTo(
            footerCols,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.07,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: 'footer',
                start: 'top 95%',
                once: true,
              },
            }
          );
        }

        ScrollTrigger.refresh();
      });
    });

    return () => {
      window.cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname]);
}
