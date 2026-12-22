import { ArchitecturalPage } from '@/components/SystemsOverviewPage';

export default function ArchEnRoute() {
  return <ArchitecturalPage />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
