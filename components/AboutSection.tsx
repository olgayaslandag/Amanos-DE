'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import aboutImg from '@/src/assets/images/ida_office_partition_1797949730753.jpg';

interface AboutSectionProps {
  onRequestQuote?: (context: string) => void;
}

/** Static "About us" band on the home page: intro + the two strengths. */
export default function AboutSection(_props: AboutSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const strengths = t.about.carousel.items.slice(0, 2);

  return (
    <section
      id="hakkimizda"
      aria-labelledby="hakkimizda-title"
      className="relative bg-light-primary-container text-white overflow-hidden min-h-[600px] lg:min-h-[680px] flex flex-col justify-end"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={aboutImg}
          alt={t.about.title}
          fill
          sizes="100vw"
          className="w-full h-full object-cover"
          fallbackLabel={t.about.eyebrow}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-light-primary/55 via-light-primary/30 to-light-primary/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-light-primary/70 via-light-primary/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-16 pt-28">
        <div className="max-w-2xl flex flex-col gap-4">
          <h2
            id="hakkimizda-title"
            className="font-display text-[30px] leading-[36px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.75px] text-white text-balance"
          >
            {t.about.title}
          </h2>
          <p className="font-body text-[17px] leading-[27px] text-light-inverse-on-surface max-w-prose">
            {t.about.intro}
          </p>
          <div className="pt-2">
            <Link
              href={r.about}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap"
            >
              <span>{t.nav.about}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-light-on-primary-container/25">
          <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
            {t.about.carousel.title}
          </span>
          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {strengths.map((item) => (
              <li
                key={item.id}
                className="rounded-md border border-white/15 bg-light-primary/45 backdrop-blur-sm p-5 flex flex-col gap-1.5"
              >
                <h3 className="font-headline text-[18px] leading-[24px] font-bold text-white">{item.title}</h3>
                <p className="font-body text-[15px] leading-[23px] text-light-inverse-on-surface">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
