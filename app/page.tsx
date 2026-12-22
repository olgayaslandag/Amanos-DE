/**
 * Root entry: the canonical home page lives under /[lang]. German is the
 * default language, so visitors land on /de.
 *
 * Static export: a server `redirect('/de')` only works behind a Node server —
 * the exported index.html would carry an RSC redirect payload nobody
 * executes, leaving `/` blank on static hosting. Instead we emit a real
 * browser redirect (meta refresh + script) plus a crawlable fallback link.
 * A plain <a> is intentional here: this page never hydrates as an app shell.
 */
export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/de" />
      <link rel="canonical" href="/de" />
      <script
        dangerouslySetInnerHTML={{
          __html: 'try{location.replace("/de")}catch(e){}',
        }}
      />
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- non-App-Router fallback link on a static redirect page */}
      <a
        href="/de"
        style={{
          fontFamily: 'system-ui, sans-serif',
          display: 'block',
          padding: 24,
        }}
      >
        Amanos System GmbH — weiter zur Startseite
      </a>
    </>
  );
}
