import LegalPageShell from '@/components/LegalPageShell';

export default function PrivacyEnRoute() {
  return <LegalPageShell kind="privacy" />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
