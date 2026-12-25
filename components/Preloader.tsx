// First-load preloader. Server-rendered into the static HTML so it covers the
// page before any JS runs; an inline script marks <html data-loaded> on window
// `load` (min 600 ms on screen, 6 s safety cap) and CSS fades it out. The root
// layout persists across client navigations; RouteTransitionLoader.tsx re-shows
// it on route changes by toggling the same attribute.
// Styles live in app/globals.css (`.amanos-preloader`).

const DISMISS_SCRIPT = `(function(){var d=document.documentElement,t=Date.now(),done=false;function hide(){if(done)return;done=true;setTimeout(function(){d.setAttribute('data-loaded','')},Math.max(0,600-(Date.now()-t)))}if(document.readyState==='complete')hide();else window.addEventListener('load',hide);setTimeout(hide,6000)})();`;

export default function Preloader() {
  return (
    <>
      <div className="amanos-preloader" role="status" aria-live="polite" aria-label="Amanos System GmbH">
        <div className="amanos-preloader__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/amanos-emblem.png"
            alt=""
            width={185}
            height={185}
            className="amanos-preloader__emblem"
            fetchPriority="high"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/amanos-wordmark-white.png"
            alt="Amanos"
            width={432}
            height={185}
            className="amanos-preloader__wordmark"
            fetchPriority="high"
          />
        </div>
      </div>
      <noscript>
        <style>{'.amanos-preloader{display:none!important}'}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: DISMISS_SCRIPT }} />
    </>
  );
}
