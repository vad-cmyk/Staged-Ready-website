'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { GA4_ID } from '@/lib/analytics';

export default function SiteInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.add('js-ready');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];
    const on = (
      target: EventTarget,
      type: string,
      handler: EventListenerOrEventListenerObject,
      opts?: AddEventListenerOptions
    ) => {
      target.addEventListener(type, handler, opts);
      cleanups.push(() => target.removeEventListener(type, handler, opts));
    };

    // ─── Nav scroll state ──────────────────────────────────
    const nav = document.getElementById('nav');
    const navBrandName = document.getElementById('nav-brand-name');
    const navBrandSub = document.getElementById('nav-brand-sub');
    const onNavScroll = () => {
      if (!nav) return;
      if (nav.dataset.solid === 'true' || window.scrollY > 60) {
        nav.classList.add('scrolled');
        if (navBrandName) (navBrandName as HTMLElement).style.color = '#2D2926';
        if (navBrandSub) (navBrandSub as HTMLElement).style.color = '#4A4540';
      } else {
        nav.classList.remove('scrolled');
        if (navBrandName) (navBrandName as HTMLElement).style.color = '#F2EDE8';
        if (navBrandSub) (navBrandSub as HTMLElement).style.color = 'rgba(242,237,232,0.65)';
      }
    };
    on(window, 'scroll', onNavScroll, { passive: true });
    onNavScroll();

    // ─── Mobile menu toggle ────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const ham1 = document.getElementById('ham-1');
    const ham2 = document.getElementById('ham-2');
    const ham3 = document.getElementById('ham-3');
    let menuOpen = false;
    const closeMenu = () => {
      menuOpen = false;
      mobileMenu?.classList.remove('open');
      if (ham1) (ham1 as HTMLElement).style.transform = '';
      if (ham2) (ham2 as HTMLElement).style.opacity = '1';
      if (ham3) (ham3 as HTMLElement).style.transform = '';
    };
    const onHamburgerClick = () => {
      menuOpen = !menuOpen;
      mobileMenu?.classList.toggle('open', menuOpen);
      if (ham1) (ham1 as HTMLElement).style.transform = menuOpen ? 'translateY(6px) rotate(45deg)' : '';
      if (ham2) (ham2 as HTMLElement).style.opacity = menuOpen ? '0' : '1';
      if (ham3) (ham3 as HTMLElement).style.transform = menuOpen ? 'translateY(-6px) rotate(-45deg)' : '';
    };
    if (hamburger) on(hamburger, 'click', onHamburgerClick);
    mobileMenu?.querySelectorAll('a').forEach((a) => on(a, 'click', closeMenu));

    // ─── Parallax hero ──────────────────────────────────────
    const heroBg = document.getElementById('hero-bg');
    const onParallax = () => {
      const scrolled = window.scrollY;
      if (heroBg && scrolled < window.innerHeight * 1.5) {
        (heroBg as HTMLElement).style.transform = `translateY(${scrolled * 0.42}px)`;
      }
    };
    if (!reduceMotion) on(window, 'scroll', onParallax, { passive: true });

    // ─── Scroll reveal ──────────────────────────────────────
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      revealObserver.observe(el);
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
    cleanups.push(() => revealObserver.disconnect());

    // ─── Counter animation ──────────────────────────────────
    function animateCounter(el: Element) {
      const target = parseFloat((el as HTMLElement).dataset.target || '0');
      const suffix = (el as HTMLElement).dataset.suffix || '';
      const duration = reduceMotion ? 1 : 2200;
      el.textContent = '0' + suffix;
      const start = performance.now();
      function update(now: number) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-target]').forEach((el) => counterObserver.observe(el));
    cleanups.push(() => counterObserver.disconnect());

    // ─── Magnetic buttons ───────────────────────────────────
    if (!reduceMotion) document.querySelectorAll('.btn-magnetic').forEach((btnEl) => {
      const btn = btnEl as HTMLElement;
      const onMove = (e: Event) => {
        const me = e as MouseEvent;
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (me.clientX - cx) * 0.28;
        const dy = (me.clientY - cy) * 0.28;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
        btn.style.transition = 'transform 0.1s ease';
      };
      const onLeave = () => {
        btn.style.transform = 'translate(0, 0)';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      };
      on(btn, 'mousemove', onMove);
      on(btn, 'mouseleave', onLeave);
    });

    // ─── Gallery filter ─────────────────────────────────────
    // All items are visible by default (no click required); selecting a
    // category tab narrows the grid down to just that category. Clicking
    // the same tab again (toggling it off) restores every item.
    const filterTabs = document.querySelectorAll('#filter-tabs .filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');
    filterTabs.forEach((tabEl) => {
      const tab = tabEl as HTMLElement;
      const onTabClick = () => {
        const alreadyActive = tab.classList.contains('active');
        filterTabs.forEach((t) => t.classList.remove('active'));
        if (alreadyActive) {
          galleryItems.forEach((itemEl) => {
            (itemEl as HTMLElement).style.display = 'block';
          });
          return;
        }
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        galleryItems.forEach((itemEl) => {
          const item = itemEl as HTMLElement;
          if (item.dataset.category === filter) {
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.96)';
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          } else {
            item.style.transition = '';
            item.style.display = 'none';
          }
        });
      };
      on(tab, 'click', onTabClick);
    });

    // ─── Lightbox ───────────────────────────────────────────
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCount = document.getElementById('lightbox-count');
    // The set the viewer steps through: every gallery photo currently shown
    const visibleItems = () =>
      Array.from(galleryItems).filter((el) => (el as HTMLElement).offsetParent !== null) as HTMLElement[];
    let current = -1;
    let opener: HTMLElement | null = null;
    const show = (index: number) => {
      const items = visibleItems();
      if (!items.length || !lightboxImg || !lightbox) return;
      current = (index + items.length) % items.length;
      const item = items[current];
      const src = item.dataset.full;
      if (!src) return;
      lightboxImg.src = src;
      lightboxImg.alt = item.querySelector('img')?.getAttribute('alt') || '';
      lightbox.classList.toggle('has-set', items.length > 1);
      if (lightboxCount) lightboxCount.textContent = items.length > 1 ? `${current + 1} / ${items.length}` : '';
    };
    const closeLightbox = () => {
      if (!lightbox?.classList.contains('open')) return;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      opener?.focus();
    };
    // Swipe left/right on phones
    let touchX: number | null = null;
    if (lightbox) {
      on(lightbox, 'touchstart', (e: Event) => { touchX = (e as TouchEvent).touches[0].clientX; }, { passive: true });
      on(lightbox, 'touchend', (e: Event) => {
        if (touchX === null) return;
        const dx = (e as TouchEvent).changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      });
    }
    if (lightboxPrev) on(lightboxPrev, 'click', () => show(current - 1));
    if (lightboxNext) on(lightboxNext, 'click', () => show(current + 1));
    on(document, 'keydown', (e: Event) => {
      if (!lightbox?.classList.contains('open')) return;
      const key = (e as KeyboardEvent).key;
      if (key === 'ArrowLeft') show(current - 1);
      if (key === 'ArrowRight') show(current + 1);
    });
    galleryItems.forEach((itemEl) => {
      const item = itemEl as HTMLElement;
      const onClick = () => {
        if (!lightbox) return;
        opener = item;
        show(visibleItems().indexOf(item));
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        lightboxClose?.focus();
      };
      const onKeydown = (e: Event) => {
        const ke = e as KeyboardEvent;
        if (ke.key === 'Enter' || ke.key === ' ') {
          ke.preventDefault();
          onClick();
        }
      };
      on(item, 'click', onClick);
      on(item, 'keydown', onKeydown);
    });
    if (lightboxClose) on(lightboxClose, 'click', closeLightbox);
    if (lightbox) {
      on(lightbox, 'click', (e: Event) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    const onEscape = (e: Event) => {
      if ((e as KeyboardEvent).key === 'Escape') closeLightbox();
    };
    on(document, 'keydown', onEscape);

    // ─── GA4 click events ──────────────────────────────────
    const track = (name: string, params?: Record<string, string>) => {
      const w = window as any;
      w.dataLayer = w.dataLayer || [];
      const fn: (...args: any[]) => void =
        typeof w.gtag === 'function' ? w.gtag : (...a) => w.dataLayer.push(a);
      fn('event', name, { ...params, send_to: GA4_ID });
    };
    document.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"]').forEach((el) => {
      on(el, 'click', () => track('phone_click', { link_url: el.href }));
    });
    document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]').forEach((el) => {
      on(el, 'click', () => track('email_click', { link_url: el.href }));
    });
    document.querySelectorAll<HTMLAnchorElement>('a.btn-primary, a.btn-outline').forEach((el) => {
      on(el, 'click', () => track('cta_click', { cta_text: el.innerText.trim() }));
    });

    // ─── Smooth scroll for in-page anchor links ────────────
    document.querySelectorAll('a[href^="#"]').forEach((aEl) => {
      const a = aEl as HTMLAnchorElement;
      const onAnchorClick = (e: Event) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      };
      on(a, 'click', onAnchorClick);
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
