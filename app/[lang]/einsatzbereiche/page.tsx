import SectorsPage from '@/components/SectorsPage';

export default function SectorsDeRoute() {
  return <SectorsPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
