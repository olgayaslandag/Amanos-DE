import AboutPage from '@/components/AboutPage';

export default function AboutHaRoute() {
  return <AboutPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
