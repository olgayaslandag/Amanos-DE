import SectorsPage from '@/components/SectorsPage';

export default function SectorsTrRoute() {
  return <SectorsPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
