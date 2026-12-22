import { ArchitecturalPage } from '@/components/SystemsOverviewPage';

export default function ArchTrRoute() {
  return <ArchitecturalPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
