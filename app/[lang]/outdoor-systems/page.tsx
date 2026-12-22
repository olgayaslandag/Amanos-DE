import OutdoorPage from '@/components/SystemsOverviewPage';

export default function OutdoorEnRoute() {
  return <OutdoorPage />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
