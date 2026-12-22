import ReferencesPage from '@/components/ReferencesPage';

export default function ReferencesEnRoute() {
  return <ReferencesPage />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
