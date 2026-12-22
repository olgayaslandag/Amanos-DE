'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseCarouselOptions {
  itemCount: number;
  intervalMs?: number;
}

export function useCarousel({ itemCount, intervalMs = 4500 }: UseCarouselOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(Math.max(1, itemCount));
  const [isPaused, setIsPaused] = useState(false);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return 0;
    const first = track.firstElementChild as HTMLElement;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
    return first.offsetWidth + gap;
  }, []);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const step = getStep();
    const currentScroll = track.scrollLeft;

    if (step > 0) {
      const stops = Math.max(1, Math.round(maxScroll / step) + 1);
      setPageCount(stops);
      const idx =
        currentScroll >= maxScroll - 4
          ? stops - 1
          : Math.min(stops - 1, Math.round(currentScroll / step));
      setActiveIndex(Math.max(0, idx));
    }
  }, [getStep]);

  useEffect(() => {
    syncScrollState();
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(syncScrollState);
    ro.observe(track);
    window.addEventListener('resize', syncScrollState);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncScrollState);
    };
  }, [syncScrollState]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || pageCount <= 0) return;
      const step = getStep();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const wrapped = ((index % pageCount) + pageCount) % pageCount;
      const target = wrapped === pageCount - 1 ? maxScroll : Math.min(maxScroll, wrapped * step);
      track.scrollTo({ left: target, behavior: 'smooth' });
      setActiveIndex(wrapped);
    },
    [getStep, pageCount]
  );

  const handlePrev = useCallback(() => {
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, scrollToIndex]);

  const handleNext = useCallback(() => {
    scrollToIndex(activeIndex + 1);
  }, [activeIndex, scrollToIndex]);

  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (isPaused || pageCount <= 1) return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mql.matches) return;

    const timer = window.setInterval(() => {
      const next = (activeIndexRef.current + 1) % pageCount;
      activeIndexRef.current = next;
      setActiveIndex(next);
      const track = trackRef.current;
      if (track) {
        const step = getStep();
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const target = next === pageCount - 1 ? maxScroll : Math.min(maxScroll, next * step);
        track.scrollTo({ left: target, behavior: 'smooth' });
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [getStep, intervalMs, isPaused, pageCount]);

  const pauseHandlers = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onFocusCapture: () => setIsPaused(true),
    onBlurCapture: () => setIsPaused(false),
    onTouchStart: () => setIsPaused(true),
    onTouchEnd: () => setIsPaused(false),
  };

  return {
    trackRef,
    activeIndex,
    pageCount,
    syncScrollState,
    scrollToIndex,
    handlePrev,
    handleNext,
    pauseHandlers,
  };
}
