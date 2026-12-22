import SectorsPage from '@/components/SectorsPage';

export default function SectorsEnRoute() {
  return <SectorsPage />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
