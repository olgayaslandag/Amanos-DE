import type { Metadata } from 'next';
import { Sintony, Fira_Code } from 'next/font/google';
import './globals.css';
import Preloader from '@/components/Preloader';
import RouteTransitionLoader from '@/components/RouteTransitionLoader';

const sintony = Sintony({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-sintony',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amanos System GmbH — Outdoor- & Architektursysteme aus Aluminium',
  description:
    'Ganzjähriger Wohnkomfort im Freien und zeitlose Architektur: Bioklimatik Pergolen, Veranda-Systeme, Schiebe- und Faltanlagen, Fassaden- und Sonnenschutzsysteme deutschlandweit.',
  openGraph: {
    title: 'Amanos System GmbH — Outdoor- & Architektursysteme aus Aluminium',
    description:
      'Ganzjähriger Wohnkomfort im Freien und zeitlose Architektur: Bioklimatik Pergolen, Veranda-Systeme, Schiebe- und Faltanlagen, Fassaden- und Sonnenschutzsysteme deutschlandweit.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amanos System GmbH — Outdoor- & Architektursysteme aus Aluminium',
    description:
      'Ganzjähriger Wohnkomfort im Freien und zeitlose Architektur: Bioklimatik Pergolen, Veranda-Systeme, Schiebe- und Faltanlagen, Fassaden- und Sonnenschutzsysteme deutschlandweit.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${sintony.variable} ${firaCode.variable}`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-secondary selection:text-light-on-secondary"
      >
        <Preloader />
        <RouteTransitionLoader />
        {children}
      </body>
    </html>
  );
}
