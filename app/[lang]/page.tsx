import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AmanosApp from '@/components/AmanosApp';
import { de } from '@/lib/locales/de';
import { en } from '@/lib/locales/en';
import { tr } from '@/lib/locales/tr';

const DICTS = { de, en, tr } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'tr' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = DICTS[lang as keyof typeof DICTS] ?? de;
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: { title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(['de', 'en', 'tr'] as const).includes(lang as 'de' | 'en' | 'tr')) notFound();
  return <AmanosApp />;
}
