import { notFound } from 'next/navigation';
import ReferenceDetailPage from '@/components/ReferenceDetailPage';
import { REFERENCE_IDS } from '@/lib/amanos-data';
import { de } from '@/lib/locales/de';
import { en } from '@/lib/locales/en';
import { tr } from '@/lib/locales/tr';

const DICTS = { de, en, tr } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  const langs = ['en'] as const;
  return langs.flatMap((lang) => REFERENCE_IDS.map((id) => ({ lang, id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const dict = DICTS[lang as keyof typeof DICTS] ?? de;
  const item = dict.referencesSection.items[id as keyof typeof dict.referencesSection.items];
  if (!item) return {};
  return { title: `${item.title} — Amanos System GmbH`, description: item.desc };
}

export default async function ReferenceRoute({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { id } = await params;
  if (!(REFERENCE_IDS as readonly string[]).includes(id)) notFound();
  return <ReferenceDetailPage referenceId={id} />;
}
