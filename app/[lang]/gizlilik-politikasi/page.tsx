import LegalPageShell from '@/components/LegalPageShell';

export default function PrivacyTrRoute() {
  return <LegalPageShell kind="privacy" />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
