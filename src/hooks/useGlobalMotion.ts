import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Kill any orphaned ScrollTrigger whose trigger element has been detached
 * from the document before running ScrollTrigger.refresh(). Prevents GSAP's
 * internal "Cannot read properties of undefined (reading 'end')" race crash
 * during rapid React Router client-side navigation.
 */
function safeScrollRefresh() {
  try {
    const all = ScrollTrigger.getAll();
    for (let i = all.length - 1; i >= 0; i--) {
      const st = all[i];
      if (!st) continue;
      const trig = st.trigger;
      if (trig && !(trig instanceof Window) && !document.body.contains(trig)) {
        st.kill(false);
      }
    }
    ScrollTrigger.refresh();
  } catch {
    // Guard against transient GSAP internal array mutation during route teardown
  }
}

/**
 * React-safe site-wide GSAP cinematic scrolling motion engine.
 * - Pure transform / opacity / clip-path tweens ONLY (zero DOM mutation)
 * - Strictly avoids double-attaching ScrollTriggers to nodes owned by
 *   SectionHeading, [data-reveal], [data-g-reveal], or [data-stagger-item]
 * - Zero ScrollTrigger creation on document.body / document.documentElement
 */
export function useGlobalMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx: gsap.Context | null = null;
    let refreshTimer: number | null = null;
    let removeVelocityListener: (() => void) | null = null;

    const raf = window.requestAnimationFrame(() => {
      try {
        ctx = gsap.context(() => {
          // 1. Alternating horizontal curtain image wipe + continuous scroll parallax
          gsap.utils.toArray<HTMLElement>('main .img-zoom-wrap').forEach((wrap, idx) => {
            if (
              wrap.hasAttribute('data-product-img') ||
              wrap.hasAttribute('data-img-curtain') ||
              wrap.closest('[data-reveal]')
            ) {
              return;
            }
            const img = wrap.querySelector('img');
            const fromLeft = idx % 2 === 0;
            gsap.fromTo(
              wrap,
              {
                clipPath: fromLeft ? 'inset(0% 16% 0% 0%)' : 'inset(0% 0% 0% 16%)',
                opacity: 0.5,
              },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 0.95,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: wrap,
                  start: 'top 90%',
                  once: true,
                },
              }
            );

            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.14, yPercent: -3.5 },
                {
                  scale: 1.02,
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

          // 2. Alternating split-row Left <-> Right entrance on Services page
          gsap.utils.toArray<HTMLElement>('[data-service-block]').forEach((block, idx) => {
            const fromLeft = idx % 2 === 0;
            const cols = block.querySelectorAll('.lg\\:col-span-6');
            if (cols.length >= 2) {
              gsap.fromTo(
                cols[0],
                { x: fromLeft ? -52 : 52, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.95,
                  ease: 'power3.out',
                  scrollTrigger: { trigger: block, start: 'top 86%', once: true },
                }
              );
              gsap.fromTo(
                cols[1],
                { x: fromLeft ? 52 : -52, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.95,
                  delay: 0.1,
                  ease: 'power3.out',
                  scrollTrigger: { trigger: block, start: 'top 86%', once: true },
                }
              );
            }
          });

          // 3. Opposing Left / Right glide on standalone <h2> (skip SectionHeading-owned titles)
          gsap.utils.toArray<HTMLElement>('main section h2').forEach((h2, idx) => {
            if (
              h2.querySelector('[data-sh-word]') ||
              h2.closest('[data-service-block]') ||
              h2.closest('[data-reveal]') ||
              h2.closest('[data-g-reveal]') ||
              h2.closest('#hero-slider')
            ) {
              return;
            }
            const fromRight = idx % 2 === 0;
            gsap.fromTo(
              h2,
              { x: fromRight ? 34 : -34, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: { trigger: h2, start: 'top 90%', once: true },
              }
            );
          });

          // 4. Staggered Left-Slide Checklist Bullets (skip already-animated wrappers)
          gsap.utils.toArray<HTMLElement>('main section ul').forEach((ul) => {
            if (
              ul.closest('nav') ||
              ul.closest('footer') ||
              ul.closest('[role="tablist"]') ||
              ul.closest('[data-reveal]') ||
              ul.closest('[data-service-block]') ||
              ul.closest('[data-stagger-group]')
            ) {
              return;
            }
            const items = ul.querySelectorAll('li');
            if (!items.length || items.length > 10) return;
            gsap.fromTo(
              items,
              { x: -18, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.06,
                ease: 'power3.out',
                scrollTrigger: { trigger: ul, start: 'top 90%', once: true },
              }
            );
          });

          // 5. Scroll-linked horizontal drift on kinetic watermark labels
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
                  scrub: 0.85,
                },
              }
            );
          });

          // 6. Directional 3D alternating card reveals across inner pages
          gsap.utils.toArray<HTMLElement>('main .card-elevate').forEach((card, idx) => {
            if (
              card.hasAttribute('data-stagger-item') ||
              card.hasAttribute('data-timeline-item') ||
              card.closest('[data-stagger-group]') ||
              card.closest('[data-timeline-wrap]')
            ) {
              return;
            }
            const col = idx % 3;
            const startX = col === 0 ? -28 : col === 2 ? 28 : 0;
            const startRotY = col === 0 ? 4 : col === 2 ? -4 : 0;
            gsap.fromTo(
              card,
              {
                x: startX,
                y: 30,
                rotateY: startRotY,
                scale: 0.95,
                opacity: 0,
                transformPerspective: 1000,
              },
              {
                x: 0,
                y: 0,
                rotateY: 0,
                scale: 1,
                opacity: 1,
                duration: 0.82,
                delay: col * 0.07,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              }
            );
          });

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
        });

        // 8. Passive window-scroll velocity skew (zero document.body ScrollTrigger mutation!)
        const skewEls = gsap.utils.toArray<HTMLElement>('[data-scroll-skew]');
        if (skewEls.length) {
          let lastY = window.scrollY;
          let lastT = performance.now();
          let resetTween: gsap.core.Tween | null = null;
          const clampSkew = gsap.utils.clamp(-1.4, 1.4);

          const onScroll = () => {
            const now = performance.now();
            const dt = Math.max(16, now - lastT);
            const vy = ((window.scrollY - lastY) / dt) * 1000;
            lastY = window.scrollY;
            lastT = now;

            const vel = clampSkew(vy / 1500);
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
                duration: 0.52,
                delay: 0.08,
                ease: 'power3.out',
              });
            }
          };

          window.addEventListener('scroll', onScroll, { passive: true });
          removeVelocityListener = () => {
            resetTween?.kill();
            window.removeEventListener('scroll', onScroll);
          };
        }

        refreshTimer = window.setTimeout(safeScrollRefresh, 200);
      } catch {
        // Never allow motion setup to crash page rendering
      }
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      removeVelocityListener?.();
      try {
        ctx?.revert();
      } catch {
        // Safe cleanup during fast route swaps
      }
    };
  }, [pathname]);
}
