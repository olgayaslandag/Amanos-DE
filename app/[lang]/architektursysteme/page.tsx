import { ArchitecturalPage } from '@/components/SystemsOverviewPage';

export default function ArchDeRoute() {
  return <ArchitecturalPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
