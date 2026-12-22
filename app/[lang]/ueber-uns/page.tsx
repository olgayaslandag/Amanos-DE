import AboutPage from '@/components/AboutPage';

export default function AboutDeRoute() {
  return <AboutPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
