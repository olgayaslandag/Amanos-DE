import { QUALITY_CARDS } from '@/lib/amanos-data';

export default function QualitySection() {
  return (
    <section id="avantajlar" className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex flex-col gap-1.5 max-w-4xl mb-8">
        <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
          AMANOS SYSTEM GMBH QUALITÄT
        </span>
        <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
          Schlüsselfertig vom Aufmaß bis zur Montage
        </h2>
        <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant max-w-2xl">
          Mit deutschlandweiter Projektplanung, zertifizierter Normkonformität und unserem
          eigenen Montageteam setzen wir Ihr Bauvorhaben mühelos um.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {QUALITY_CARDS.map((card) => (
          <article
            key={card.index}
            className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-secondary rounded-md p-6 flex flex-col gap-4"
          >
            <span className="font-mono text-[12px] font-medium text-light-secondary tabular-nums">
              {card.index}
            </span>
            <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">
              {card.title}
            </h3>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              {card.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
