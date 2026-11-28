import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  intensity?: number;
}

export function SmoothScroll({ intensity = 20 }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const duration = (intensity || 10) / 10;
    const lenis = new Lenis({
      duration,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const isScrollBlocked = () =>
      document.documentElement.classList.contains('stop-scroll') ||
      document.body.classList.contains('stop-scroll') ||
      !!document.querySelector('[data-frameruni-stop-scroll]');

    const checkOverflow = () => {
      if (isScrollBlocked()) lenis.stop();
      else lenis.start();
    };
    checkOverflow();

    const observer = new MutationObserver(checkOverflow);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style', 'class'],
      childList: true,
      subtree: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href') || '';
      const hashIdx = rawHref.indexOf('#');
      if (hashIdx === -1) return;
      const hashId = rawHref.slice(hashIdx + 1);
      if (!hashId) return;
      const el = document.getElementById(hashId);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: 0 });
      }
    };
    document.addEventListener('click', handleAnchorClick, true);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('click', handleAnchorClick, true);
      lenis.destroy();
    };
  }, [intensity]);

  return null;
}
