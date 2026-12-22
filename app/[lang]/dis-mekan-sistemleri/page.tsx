import OutdoorPage from '@/components/SystemsOverviewPage';

export default function OutdoorTrRoute() {
  return <OutdoorPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
