import LegalPageShell from '@/components/LegalPageShell';

export default function CookiesRoute() {
  return <LegalPageShell kind="cookies" />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'de' }];
}
