import ReferencesPage from '@/components/ReferencesPage';

export default function ReferencesTrRoute() {
  return <ReferencesPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
