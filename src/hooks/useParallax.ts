import { useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Returns a pixel offset driven by window.scrollY × speed.
 * Silently returns 0 when prefers-reduced-motion is active.
 */
export function useParallax(speed = 0.25): number {
  const [offset, setOffset] = useState(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handler = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        setOffset(window.scrollY * speed);
      });
    };

    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => {
      window.removeEventListener('scroll', handler);
      cancelAnimationFrame(rafId.current);
    };
  }, [speed]);

  return offset;
}

/**
 * Returns a subtle vertical parallax offset (in px) relative to the element's
 * distance from the viewport center. Clamped to [-maxOffset, +maxOffset].
 */
export function useElementParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  maxOffset = 22
): number {
  const [offset, setOffset] = useState(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const update = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerProgress));
        setOffset(Number((clamped * maxOffset).toFixed(2)));
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(rafId.current);
    };
  }, [ref, maxOffset]);

  return offset;
}
