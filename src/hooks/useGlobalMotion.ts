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
 * React-safe site-wide GSAP crossing Left <-> Right scrolling motion engine.
 * Applies the signature slow opposing swap animation consistently across
 * Services, Verticals, Projects, Project Detail, Careers, and Contact pages
 * while skipping sections that manage their own triggers (Home, About, WhyChoose).
 */
export function useGlobalMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx: gsap.Context | null = null;
    let mm: gsap.MatchMedia | null = null;
    let refreshTimer: number | null = null;
    let removeVelocityListener: (() => void) | null = null;

    const raf = window.requestAnimationFrame(() => {
      try {
        mm = gsap.matchMedia();

        ctx = gsap.context(() => {
          // 1. Alternating horizontal curtain image wipe + continuous scroll parallax
          gsap.utils.toArray<HTMLElement>('main .img-zoom-wrap').forEach((wrap, idx) => {
            if (
              wrap.hasAttribute('data-product-img') ||
              wrap.hasAttribute('data-img-curtain') ||
              wrap.closest('[data-reveal]') ||
              wrap.closest('[data-service-block]') ||
              wrap.closest('[data-overview-grid]') ||
              wrap.closest('[data-quality-grid]')
            ) {
              return;
            }
            const img = wrap.querySelector('img');
            const fromLeft = idx % 2 === 0;
            gsap.fromTo(
              wrap,
              {
                clipPath: fromLeft ? 'inset(0% 14% 0% 0%)' : 'inset(0% 0% 0% 14%)',
                opacity: 0.65,
              },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 0.95,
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
                { scale: 1.12, yPercent: -3 },
                {
                  scale: 1.02,
                  yPercent: 3,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: wrap,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.7,
                  },
                }
              );
            }
          });

          // 2. DESKTOP — Signature Crossing Left <-> Right Swap on All Remaining Pages
          mm?.add('(min-width: 1024px)', () => {
            // A) ServicesPage alternating 2-column image/text blocks
            gsap.utils.toArray<HTMLElement>('[data-service-block]').forEach((block) => {
              const grid = block.querySelector<HTMLElement>('.grid');
              if (!grid) return;
              const cols = Array.from(grid.children).filter(
                (el): el is HTMLElement => el instanceof HTMLElement && el.className.includes('lg:col-span-6')
              );
              if (cols.length < 2) return;

              // Determine visual order (left vs right) so swap always crosses cleanly
              const leftEl = cols.find((c) => c.className.includes('lg:order-1')) ?? cols[0];
              const rightEl = cols.find((c) => c !== leftEl) ?? cols[1];

              leftEl.style.zIndex = '20';
              rightEl.style.zIndex = '10';
              block.style.overflowX = 'clip';

              gsap.fromTo(
                leftEl,
                { xPercent: 85, scale: 0.94, opacity: 0.85 },
                {
                  xPercent: 0,
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: block,
                    start: 'top 94%',
                    end: 'center 55%',
                    scrub: 1.45,
                  },
                }
              );
              gsap.fromTo(
                rightEl,
                { xPercent: -85, scale: 0.94, opacity: 0.85 },
                {
                  xPercent: 0,
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: block,
                    start: 'top 94%',
                    end: 'center 55%',
                    scrub: 1.45,
                  },
                }
              );
            });

            // B) Remaining 2-column split grids (Verticals Overview, Contact, Project Detail)
            gsap.utils.toArray<HTMLElement>('main section .grid').forEach((grid) => {
              if (
                grid.hasAttribute('data-stagger-group') ||
                grid.hasAttribute('data-wc-grid') ||
                grid.hasAttribute('data-vm-grid') ||
                grid.hasAttribute('data-overview-grid') ||
                grid.hasAttribute('data-quality-grid') ||
                grid.hasAttribute('data-cv-grid') ||
                grid.closest('[data-service-block]') ||
                grid.closest('[data-timeline-wrap]') ||
                grid.closest('[data-cross-card]') ||
                grid.closest('#hero-slider') ||
                grid.closest('#about-short') ||
                grid.closest('#products-overview') ||
                grid.closest('[role="dialog"]')
              ) {
                return;
              }
              const cols = Array.from(grid.children).filter(
                (el): el is HTMLElement =>
                  el instanceof HTMLElement &&
                  el.className.includes('lg:col-span-')
              );
              if (cols.length !== 2) return;

              const sec = grid.closest('section');
              if (sec) sec.style.overflowX = 'clip';
              cols[0].style.zIndex = '20';
              cols[1].style.zIndex = '10';

              // Skip sticky sidebars for massive xPercent translate (causes position glitches)
              const hasSticky = cols.some((c) => c.className.includes('lg:sticky'));
              const shift = hasSticky ? 42 : 80;

              gsap.fromTo(
                cols[0],
                { xPercent: shift, scale: 0.95, opacity: 0.85 },
                {
                  xPercent: 0,
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: grid,
                    start: 'top 95%',
                    end: 'center 56%',
                    scrub: 1.4,
                  },
                }
              );
              gsap.fromTo(
                cols[1],
                { xPercent: -shift, scale: 0.95, opacity: 0.85 },
                {
                  xPercent: 0,
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: grid,
                    start: 'top 95%',
                    end: 'center 56%',
                    scrub: 1.4,
                  },
                }
              );
            });

            // C) 3-column Card Grids (ProjectsPage, VerticalPage Offerings)
            gsap.utils.toArray<HTMLElement>('main section .grid.lg\\:grid-cols-3').forEach((grid) => {
              if (
                grid.hasAttribute('data-stagger-group') ||
                grid.hasAttribute('data-wc-grid') ||
                grid.closest('#products-overview')
              ) {
                return;
              }
              const cards = Array.from(grid.children).filter(
                (el): el is HTMLElement => el instanceof HTMLElement
              );
              if (cards.length < 3) return;

              const sec = grid.closest('section');
              if (sec) sec.style.overflowX = 'clip';

              cards.forEach((card, idx) => {
                const col = idx % 3;
                const startX = col === 0 ? 105 : col === 2 ? -105 : 0;
                const startY = col === 1 ? 48 : 16;
                card.style.zIndex = col === 1 ? '10' : col === 0 ? '20' : '25';

                gsap.fromTo(
                  card,
                  { xPercent: startX, y: startY, scale: col === 1 ? 0.9 : 0.94, opacity: 0.85 },
                  {
                    xPercent: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                      trigger: card,
                      start: 'top 96%',
                      end: 'center 62%',
                      scrub: 1.35,
                    },
                  }
                );
              });
            });

            // D) Careers 5-photo gallery strip & 4-column culture strip opposing glide
            gsap.utils.toArray<HTMLElement>('main section figure').forEach((fig, idx) => {
              if (fig.closest('[data-service-block]')) return;
              const fromRight = idx % 2 === 0;
              gsap.fromTo(
                fig,
                { x: fromRight ? 48 : -48, scale: 0.94, opacity: 0.75 },
                {
                  x: 0,
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: fig,
                    start: 'top 95%',
                    end: 'top 62%',
                    scrub: 1.2,
                  },
                }
              );
            });
          });

          // 3. MOBILE / TABLET — Gentle alternating opposing glide (zero horizontal overflow)
          mm?.add('(max-width: 1023px)', () => {
            gsap.utils.toArray<HTMLElement>('[data-service-block], main .card-elevate').forEach((el, idx) => {
              if (
                el.hasAttribute('data-stagger-item') ||
                el.hasAttribute('data-timeline-item') ||
                el.closest('[data-wc-grid]') ||
                el.closest('[data-timeline-wrap]') ||
                el.closest('[data-stagger-group]')
              ) {
                return;
              }
              const fromRight = idx % 2 === 0;
              gsap.fromTo(
                el,
                { x: fromRight ? 46 : -46, opacity: 0.5 },
                {
                  x: 0,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 92%',
                    end: 'top 56%',
                    scrub: 1.0,
                  },
                }
              );
            });
          });

          // 4. Opposing Left / Right glide on standalone <h2> (skip SectionHeading-owned titles)
          gsap.utils.toArray<HTMLElement>('main section h2').forEach((h2, idx) => {
            if (
              h2.querySelector('[data-sh-word]') ||
              h2.closest('[data-service-block]') ||
              h2.closest('[data-reveal]') ||
              h2.closest('[data-g-reveal]') ||
              h2.closest('[data-overview-grid]') ||
              h2.closest('[data-quality-grid]') ||
              h2.closest('[data-vm-grid]') ||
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

          // 6. Footer columns cascade reveal
          const footerCols = document.querySelectorAll('footer .grid > div');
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

        // 7. Passive window-scroll velocity skew on marked grids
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

        refreshTimer = window.setTimeout(safeScrollRefresh, 220);
      } catch {
        // Never allow motion setup to crash page rendering
      }
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      removeVelocityListener?.();
      try {
        mm?.revert();
        ctx?.revert();
      } catch {
        // Safe cleanup during fast route swaps
      }
    };
  }, [pathname]);
}
