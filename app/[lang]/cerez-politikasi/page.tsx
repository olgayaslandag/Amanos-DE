import LegalPageShell from '@/components/LegalPageShell';

export default function CookiesTrRoute() {
  return <LegalPageShell kind="cookies" />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
