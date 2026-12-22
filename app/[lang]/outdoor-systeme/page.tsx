import OutdoorPage from '@/components/SystemsOverviewPage';

export default function OutdoorDeRoute() {
  return <OutdoorPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
