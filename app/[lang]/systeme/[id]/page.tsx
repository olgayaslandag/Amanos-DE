import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SystemPage from '@/components/SystemPage';
import { SYSTEM_IDS, isSystemId } from '@/lib/amanos-data';
import { de } from '@/lib/locales/de';
import { en } from '@/lib/locales/en';
import { tr } from '@/lib/locales/tr';

const DICTS = { de, en, tr } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  const langs = ['de'] as const;
  return langs.flatMap((lang) => SYSTEM_IDS.map((id) => ({ lang, id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  if (!isSystemId(id)) return {};
  const dict = DICTS[lang as keyof typeof DICTS] ?? de;
  const system = dict.systems[id];
  return {
    title: `${system.title} — Amanos System GmbH`,
    description: system.shortDesc,
    openGraph: { title: system.title, description: system.shortDesc },
  };
}

export default async function SystemRoute({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { id } = await params;
  if (!isSystemId(id)) notFound();
  return <SystemPage systemId={id} />;
}
