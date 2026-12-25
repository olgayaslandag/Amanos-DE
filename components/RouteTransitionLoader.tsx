'use client';

// Shows the first-load preloader (components/Preloader.tsx) again on client-side
// route changes. App Router has no router events, so a navigation is detected
// from clicks on internal links (capture phase, before next/link handles them)
// and from back/forward (popstate); it ends when usePathname() changes.
// Visibility is driven by the same <html data-loaded> attribute the preloader's
// inline script sets, so all styling stays in app/globals.css.

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const MIN_VISIBLE_MS = 500;
const SAFETY_TIMEOUT_MS = 5000;

export default function RouteTransitionLoader() {
  const pathname = usePathname();
  const startedAt = useRef<number | null>(null);
  const safetyTimer = useRef<number | undefined>(undefined);
  const hideTimer = useRef<number | undefined>(undefined);
  const lastPath = useRef(pathname);
  const hideRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;

    const hide = () => {
      if (startedAt.current === null) return;
      window.clearTimeout(safetyTimer.current);
      window.clearTimeout(hideTimer.current);
      const wait = Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt.current));
      hideTimer.current = window.setTimeout(() => {
        startedAt.current = null;
        root.setAttribute('data-loaded', '');
      }, wait);
    };

    const show = () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(safetyTimer.current);
      startedAt.current = Date.now();
      root.removeAttribute('data-loaded');
      safetyTimer.current = window.setTimeout(hide, SAFETY_TIMEOUT_MS);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.href) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download')) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return; // external, mailto:, tel:
      if (url.pathname === window.location.pathname) return; // same page / #anchor
      show();
    };

    const onPopState = () => {
      if (window.location.pathname !== lastPath.current) show();
    };

    hideRef.current = hide;
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
      window.clearTimeout(safetyTimer.current);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    // Let the new route paint before fading out.
    const id = requestAnimationFrame(() => requestAnimationFrame(() => hideRef.current()));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
