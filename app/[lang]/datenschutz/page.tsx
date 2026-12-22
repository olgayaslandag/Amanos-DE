import LegalPageShell from '@/components/LegalPageShell';

export default function PrivacyDeRoute() {
  return <LegalPageShell kind="privacy" />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
