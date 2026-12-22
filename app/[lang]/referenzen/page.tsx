import ReferencesPage from '@/components/ReferencesPage';

export default function ReferencesDeRoute() {
  return <ReferencesPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
