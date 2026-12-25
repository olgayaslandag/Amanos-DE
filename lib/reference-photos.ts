// Real Amanos reference photos (source: ./referanslar, converted to WebP).
// Each entry belongs to one real project; `systems` are series ids shown in it.
import type { StaticImageData } from 'next/image';
import type { SeriesId } from '@/lib/amanos-data';
import type { Dict } from '@/lib/locales/de';
import rZirconKubus01 from '@/src/assets/images/references/real/zircon-kubus-01.webp';
import rZirconKubus06 from '@/src/assets/images/references/real/zircon-kubus-06.webp';
import rZirconKubus07 from '@/src/assets/images/references/real/zircon-kubus-07.webp';
import rAmberHolz01 from '@/src/assets/images/references/real/amber-holz-01.webp';
import rAmberHolz03 from '@/src/assets/images/references/real/amber-holz-03.webp';
import rAmberHolz06 from '@/src/assets/images/references/real/amber-holz-06.webp';
import rArtosGlashaus01 from '@/src/assets/images/references/real/artos-glashaus-01.webp';
import rArtosGlashaus02 from '@/src/assets/images/references/real/artos-glashaus-02.webp';
import rArtosGlashaus03 from '@/src/assets/images/references/real/artos-glashaus-03.webp';
import rLapisInnenhof01 from '@/src/assets/images/references/real/lapis-innenhof-01.webp';
import rLapisInnenhof03 from '@/src/assets/images/references/real/lapis-innenhof-03.webp';
import rNepalBar01 from '@/src/assets/images/references/real/nepal-bar-01.webp';
import rNepalBar05 from '@/src/assets/images/references/real/nepal-bar-05.webp';
import rBromoVordach01 from '@/src/assets/images/references/real/bromo-vordach-01.webp';
import rBromoVordach02 from '@/src/assets/images/references/real/bromo-vordach-02.webp';
import rZirconAlpen01 from '@/src/assets/images/references/real/zircon-alpen-01.webp';
import rZirconAlpen03 from '@/src/assets/images/references/real/zircon-alpen-03.webp';
import rZirconAlpen04 from '@/src/assets/images/references/real/zircon-alpen-04.webp';
import rZirconAlpen05 from '@/src/assets/images/references/real/zircon-alpen-05.webp';
import rTorosMauer01 from '@/src/assets/images/references/real/toros-mauer-01.webp';
import rTorosMauer03 from '@/src/assets/images/references/real/toros-mauer-03.webp';
import rTorosMauer05 from '@/src/assets/images/references/real/toros-mauer-05.webp';
import rArtosWintergarten01 from '@/src/assets/images/references/real/artos-wintergarten-01.webp';
import rArtosWintergarten03 from '@/src/assets/images/references/real/artos-wintergarten-03.webp';
import rArtosWintergarten04 from '@/src/assets/images/references/real/artos-wintergarten-04.webp';
import rArtosWintergarten06 from '@/src/assets/images/references/real/artos-wintergarten-06.webp';
import rArtosWintergarten07 from '@/src/assets/images/references/real/artos-wintergarten-07.webp';
import rArtosWintergarten08 from '@/src/assets/images/references/real/artos-wintergarten-08.webp';
import rBromoTurm01 from '@/src/assets/images/references/real/bromo-turm-01.webp';
import rBromoTurm02 from '@/src/assets/images/references/real/bromo-turm-02.webp';
import rAmberAnthrazit02 from '@/src/assets/images/references/real/amber-anthrazit-02.webp';
import rAmberAnthrazit03 from '@/src/assets/images/references/real/amber-anthrazit-03.webp';
import rLapisLoganRestaurant01 from '@/src/assets/images/references/real/lapis-logan-restaurant-01.webp';
import rTorosBuero01 from '@/src/assets/images/references/real/toros-buero-01.webp';
import rTorosBuero02 from '@/src/assets/images/references/real/toros-buero-02.webp';
import rTorosBuero04 from '@/src/assets/images/references/real/toros-buero-04.webp';
import rTorosBuero08 from '@/src/assets/images/references/real/toros-buero-08.webp';
import rZirconCarport01 from '@/src/assets/images/references/real/zircon-carport-01.webp';
import rZirconCarport02 from '@/src/assets/images/references/real/zircon-carport-02.webp';
import rBromoLaden01 from '@/src/assets/images/references/real/bromo-laden-01.webp';
import rBromoLaden04 from '@/src/assets/images/references/real/bromo-laden-04.webp';
import rAmberNaturstein01 from '@/src/assets/images/references/real/amber-naturstein-01.webp';
import rAmberNaturstein02 from '@/src/assets/images/references/real/amber-naturstein-02.webp';
import rTornadoSolar01 from '@/src/assets/images/references/real/tornado-solar-01.webp';
import rArtosHeklaDach01 from '@/src/assets/images/references/real/artos-hekla-dach-01.webp';
import rBromoFassade01 from '@/src/assets/images/references/real/bromo-fassade-01.webp';
import rBromoFassade02 from '@/src/assets/images/references/real/bromo-fassade-02.webp';
import rTorosStrasse01 from '@/src/assets/images/references/real/toros-strasse-01.webp';
import rTorosStrasse03 from '@/src/assets/images/references/real/toros-strasse-03.webp';
import rZirconTerrasse01 from '@/src/assets/images/references/real/zircon-terrasse-01.webp';
import rLapisGlasdach01 from '@/src/assets/images/references/real/lapis-glasdach-01.webp';
import rLapisGlasdach02 from '@/src/assets/images/references/real/lapis-glasdach-02.webp';
import rBromoBuero01 from '@/src/assets/images/references/real/bromo-buero-01.webp';
import rArtosTerrasse01 from '@/src/assets/images/references/real/artos-terrasse-01.webp';
import rTorosPergola01 from '@/src/assets/images/references/real/toros-pergola-01.webp';

export const REFERENCE_PROJECT_IDS = [
  'zircon-kubus',
  'amber-holz',
  'artos-glashaus',
  'lapis-innenhof',
  'nepal-bar',
  'bromo-vordach',
  'zircon-alpen',
  'toros-mauer',
  'artos-wintergarten',
  'bromo-turm',
  'amber-anthrazit',
  'lapis-logan-restaurant',
  'toros-buero',
  'zircon-carport',
  'bromo-laden',
  'amber-naturstein',
  'tornado-solar',
  'artos-hekla-dach',
  'bromo-fassade',
  'toros-strasse',
  'zircon-terrasse',
  'lapis-glasdach',
  'bromo-buero',
  'artos-terrasse',
  'toros-pergola',
] as const;
export type ReferenceProjectId = (typeof REFERENCE_PROJECT_IDS)[number];

export interface ReferencePhoto {
  image: StaticImageData;
  project: ReferenceProjectId;
  systems: SeriesId[];
}

const PROJECTS: Record<ReferenceProjectId, { systems: SeriesId[]; images: StaticImageData[] }> = {
  'zircon-kubus': { systems: ['zircon'], images: [rZirconKubus01, rZirconKubus06, rZirconKubus07] },
  'amber-holz': { systems: ['amber'], images: [rAmberHolz01, rAmberHolz03, rAmberHolz06] },
  'artos-glashaus': { systems: ['artos'], images: [rArtosGlashaus01, rArtosGlashaus02, rArtosGlashaus03] },
  'lapis-innenhof': { systems: ['lapis'], images: [rLapisInnenhof01, rLapisInnenhof03] },
  'nepal-bar': { systems: ['nepal'], images: [rNepalBar01, rNepalBar05] },
  'bromo-vordach': { systems: ['bromo'], images: [rBromoVordach01, rBromoVordach02] },
  'zircon-alpen': { systems: ['zircon'], images: [rZirconAlpen01, rZirconAlpen03, rZirconAlpen04, rZirconAlpen05] },
  'toros-mauer': { systems: ['toros'], images: [rTorosMauer01, rTorosMauer03, rTorosMauer05] },
  'artos-wintergarten': { systems: ['artos'], images: [rArtosWintergarten01, rArtosWintergarten03, rArtosWintergarten04, rArtosWintergarten06, rArtosWintergarten07, rArtosWintergarten08] },
  'bromo-turm': { systems: ['bromo'], images: [rBromoTurm01, rBromoTurm02] },
  'amber-anthrazit': { systems: ['amber'], images: [rAmberAnthrazit02, rAmberAnthrazit03] },
  'lapis-logan-restaurant': { systems: ['lapis', 'logan'], images: [rLapisLoganRestaurant01] },
  'toros-buero': { systems: ['toros'], images: [rTorosBuero01, rTorosBuero02, rTorosBuero04, rTorosBuero08] },
  'zircon-carport': { systems: ['zircon'], images: [rZirconCarport01, rZirconCarport02] },
  'bromo-laden': { systems: ['bromo'], images: [rBromoLaden01, rBromoLaden04] },
  'amber-naturstein': { systems: ['amber'], images: [rAmberNaturstein01, rAmberNaturstein02] },
  'tornado-solar': { systems: ['tornado'], images: [rTornadoSolar01] },
  'artos-hekla-dach': { systems: ['artos', 'hekla'], images: [rArtosHeklaDach01] },
  'bromo-fassade': { systems: ['bromo'], images: [rBromoFassade01, rBromoFassade02] },
  'toros-strasse': { systems: ['toros'], images: [rTorosStrasse01, rTorosStrasse03] },
  'zircon-terrasse': { systems: ['zircon'], images: [rZirconTerrasse01] },
  'lapis-glasdach': { systems: ['lapis'], images: [rLapisGlasdach01, rLapisGlasdach02] },
  'bromo-buero': { systems: ['bromo'], images: [rBromoBuero01] },
  'artos-terrasse': { systems: ['artos'], images: [rArtosTerrasse01] },
  'toros-pergola': { systems: ['toros'], images: [rTorosPergola01] },
};

/** All reference photos, grouped by project in display order. */
export const REFERENCE_PHOTOS: ReferencePhoto[] = REFERENCE_PROJECT_IDS.flatMap((project) =>
  PROJECTS[project].images.map((image) => ({ image, project, systems: PROJECTS[project].systems }))
);

/** Curated selection for the home page: one strong photo per project / system. */
export const HOME_REFERENCE_PHOTOS: ReferencePhoto[] = [
  rZirconKubus01, rAmberHolz01, rArtosGlashaus01, rLapisInnenhof01,
  rNepalBar01, rBromoVordach01, rZirconAlpen01, rTorosMauer01,
].map((image) => REFERENCE_PHOTOS.find((p) => p.image === image)!);

/** Photos showing a series (sub-models resolve to their parent series). */
export function referencePhotosFor(seriesId: string): ReferencePhoto[] {
  return REFERENCE_PHOTOS.filter((p) => (p.systems as string[]).includes(seriesId));
}

/** Series that appear in at least one reference photo, in product order. */
export function seriesWithReferences(order: readonly string[]): SeriesId[] {
  const present = new Set<string>(REFERENCE_PHOTOS.flatMap((p) => p.systems));
  return order.filter((id) => present.has(id)) as SeriesId[];
}

/** Resolve localized captions for the grid / lightbox. */
export function referenceGridItems(
  photos: ReferencePhoto[],
  t: Dict
): { image: StaticImageData; caption: string; systems: SeriesId[] }[] {
  const captions = t.referencePhotos.projects as Record<string, string>;
  return photos.map((p) => ({ image: p.image, caption: captions[p.project] ?? '', systems: p.systems }));
}
