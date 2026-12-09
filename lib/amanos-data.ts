import type { StaticImageData } from 'next/image';
import tornadoImg from '@/src/assets/images/tornado_pergola_1796828831987.jpg';
import amberImg from '@/src/assets/images/amber_veranda_1796828832517.jpg';
import artosImg from '@/src/assets/images/artos_sliding_1796828832949.jpg';
import zirconImg from '@/src/assets/images/zircon_cube_1796828833323.jpg';
import solarCarportImg from '@/src/assets/images/solar_carport_1796828834056.jpg';
import loganNepalImg from '@/src/assets/images/logan_nepal_glass_1796828834125.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  desc: string;
  image: StaticImageData;
  alt: string;
  targetSection: string;
  systemId: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'tornado',
    eyebrow: 'TORNADO BIOKLIMATIK PERGOLA',
    title: 'Ganzjähriger Wohnkomfort im Freien und zeitlose Architektur',
    desc: 'Um 90° drehbare, motorisierte Aluminiumlamellen für klimatisierte Lebensräume in Villen, Cafés und Restaurants.',
    image: tornadoImg,
    alt: 'Tornado Bioklimatik Pergola auf einer modernen Villenterrasse',
    targetSection: '#outdoor',
    systemId: 'tornado',
  },
  {
    id: 'amber-zircon',
    eyebrow: 'AMBER & ZIRCON VERANDA-SYSTEME',
    title: 'Lichtdurchflutete Glasdächer, die Ihr Zuhause aufwerten',
    desc: 'Moderne Verandalösungen mit 4,5 – 6 m Spannweite, integrierter LED-Beleuchtung und hoher Schneelastbeständigkeit.',
    image: amberImg,
    alt: 'Amber und Zircon Glasdach-Verandasysteme',
    targetSection: '#outdoor',
    systemId: 'amber',
  },
  {
    id: 'artos-logan',
    eyebrow: 'ARTOS SCHIEBE- & LOGAN VERTIKALSYSTEME',
    title: 'Panoramablick und hochwärmegedämmte Übergänge',
    desc: 'Hebe-Schiebetüren mit 400 kg Flügelgewicht und motorisierte Vertikalverglasungen für nahtlose Innen-Außen-Verbindungen.',
    image: artosImg,
    alt: 'Artos Schiebesysteme und Logan Vertikalverglasung',
    targetSection: '#mimari',
    systemId: 'artos',
  },
];

export interface SystemSpec {
  label: string;
  value: string;
}

export interface ProductSystem {
  id: string;
  category: 'outdoor' | 'architectural';
  kicker: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: StaticImageData;
  alt: string;
  specs: SystemSpec[];
  highlights: string[];
}

export const OUTDOOR_SYSTEMS: ProductSystem[] = [
  {
    id: 'tornado',
    category: 'outdoor',
    kicker: 'BIOKLIMATIK PERGOLA',
    title: 'TORNADO SERIE',
    shortDesc:
      'Vollständige Klimakontrolle durch um 90° drehbare und einziehbare Aluminium-Motorlamellen.',
    fullDesc:
      'Die Tornado Bioklimatik Pergola verbindet präzise deutsche Statik mit maximaler Flexibilität. Per Fernbedienung oder Somfy-App drehen sich die doppelwandigen Aluminiumlamellen stufenlos bis 90° oder fahren komplett ein, sodass Sie Sonne, Beschattung und Luftzirkulation exakt regulieren.',
    image: tornadoImg,
    alt: 'Tornado Bioklimatik Pergola System',
    specs: [
      { label: 'Max. Spannweite', value: '4,5 m × 7,0 m (koppelbar)' },
      { label: 'Schneelast', value: 'bis 150 kg/m² (EN 1991)' },
      { label: 'Windwiderstand', value: 'Klasse 6 (bis 120 km/h)' },
      { label: 'Antrieb & Steuerung', value: 'Somfy Funkmotor + App' },
      { label: 'Entwässerung', value: 'Verdeckt im Pfostenprofil' },
      { label: 'Beleuchtung', value: 'Dimmbare LED-Spots / RGBW' },
    ],
    highlights: [
      'Um 90° schwenkbare und vollständig einfahrbare Aluminiumlamellen',
      'Kombinierbar mit Logan Vertikalverglasung & Zip-Screens',
      'Wunschfarbe in allen RAL-Feinstrukturtönen (Pulverbeschichtet)',
    ],
  },
  {
    id: 'amber',
    category: 'outdoor',
    kicker: 'GLAS- & POLYCARBONAT-VERANDA',
    title: 'AMBER SERIE',
    shortDesc:
      'Modernes Verandasystem mit 4,5 – 6 m Spannweite und integrierter LED-Beleuchtung.',
    fullDesc:
      'Das Amber Verandasystem schafft helle, wettergeschützte Terrassenräume mit schlanken Sparrenprofilen und verdeckter Rinnenentwässerung. Wählen Sie zwischen 8 mm / 10 mm VSG-Verbundsicherheitsglas oder schlagfesten Polycarbonat-Stegplatten.',
    image: amberImg,
    alt: 'Amber Veranda-System',
    specs: [
      { label: 'Max. Tiefe', value: 'bis 6,0 m (Stahlverstärkt)' },
      { label: 'Dacheindeckung', value: 'VSG 8/10 mm oder Polycarbonat 16 mm' },
      { label: 'Dachneigung', value: '5° bis 15° stufenlos' },
      { label: 'Pfostenabstand', value: 'bis 6,0 m ohne Mittelstütze' },
      { label: 'Erweiterbarkeit', value: 'Jederzeit zum Kaltwintergarten' },
      { label: 'Zertifizierung', value: 'CE & EN 1090-1 konform' },
    ],
    highlights: [
      'Integrierte LED-Beleuchtung direkt in den Dachsparren',
      'Große Stützenabstände für freien Gartenblick ohne störende Pfosten',
      'Modular erweiterbar mit Glasschiebewänden und Unterdachmarkisen',
    ],
  },
  {
    id: 'zircon',
    category: 'outdoor',
    kicker: 'CUBE VERANDA & WINTERGARTEN',
    title: 'ZIRCON SERIE',
    shortDesc:
      'Minimalistische Premium-Kubusveranda mit verdeckter Dachneigung und gerader Optik.',
    fullDesc:
      'Die Zircon Serie steht für kubische Klarheit ohne sichtbare Dachschräge. Im Inneren sorgt eine integrierte 4°-Neigung der Glasfelder für sicheren Wasserablauf, während außen eine streng horizontale Blende die moderne Bauhaus-Architektur fortführt.',
    image: zirconImg,
    alt: 'Zircon Cube Veranda-System',
    specs: [
      { label: 'Optische Neigung', value: '0° Kubus-Attika (4° innen)' },
      { label: 'Bauweise', value: 'Freistehend oder Fassadenanbau' },
      { label: 'Dachverglasung', value: 'VSG 10 mm / 12 mm Klarglas oder Milchglas' },
      { label: 'Schneelast', value: 'bis 160 kg/m²' },
      { label: 'Profiltiefe Attika', value: '240 mm geschlossener Rahmen' },
      { label: 'Wintergarten-Option', value: 'Schiebe- & Faltanlagen integrierbar' },
    ],
    highlights: [
      'Geradlinige Kubus-Optik passend zu moderner Villenarchitektur',
      'Verdeckte Stahlarmierung für extrem schlanke Tragprofile',
      'Perfekte Integration von Insektenschutz, Zip-Senkrechtmarkisen & Heizstrahlern',
    ],
  },
  {
    id: 'lapis',
    category: 'outdoor',
    kicker: 'SCHIEBEGLASDACH',
    title: 'LAPIS SERIE',
    shortDesc:
      'Öffnen Sie den Himmel mit dem ferngesteuerten 2-, 3- oder 4-teiligen Isolierglasdach.',
    fullDesc:
      'Das Lapis Schiebeglasdach vereint die Lichtfülle eines Festglasdachs mit der Freiheit eines Cabriodachs. Bis zu 75 % der Dachfläche lassen sich geräuscharm per Motor aufschieben — ideal für Terrassen und Gastronomie mit Wärmestau-Schutz.',
    image: amberImg,
    alt: 'Lapis Schiebeglasdach',
    specs: [
      { label: 'Öffnungsanteil', value: 'bis 75 % (4-teilig teleskopierbar)' },
      { label: 'Verglasung', value: 'VSG oder 24 mm Isolierverglasung' },
      { label: 'Motorisierung', value: '230V Rohrmotor + Regensensor' },
      { label: 'Dichtungssystem', value: 'Mehrkammer-EPDM umlaufend' },
      { label: 'Max. Ausladung', value: 'bis 5,5 m' },
      { label: 'Sicherheit', value: 'Automatische Schließung bei Regen' },
    ],
    highlights: [
      'Natürliche Belüftung gegen Hitzestau unter dem Glasdach',
      'Wahlweise mit Sicherheits-VSG oder wärmegedämmtem Isolierglas',
      'Integrierter Regen- und Windsensor für vollautomatischen Schutz',
    ],
  },
  {
    id: 'solar-veranda',
    category: 'outdoor',
    kicker: 'ENERGIEERZEUGENDE VERANDA',
    title: 'SOLAR VERANDA',
    shortDesc:
      'Intelligente Veranda mit integrierten Solar-Glasmodulen und vollständig verdeckter Kabelführung.',
    fullDesc:
      'Die Solar Veranda verwandelt Ihre Terrassenüberdachung in ein ästhetisches Kraftwerk. Semi-transparente Bifazial-Glas-Glas-Solarmodule spenden angenehmen Halbschatten und speisen Ihren Haushaltsstrom oder Speicher — ganz ohne sichtbare Kabel.',
    image: solarCarportImg,
    alt: 'Solar Veranda System',
    specs: [
      { label: 'Modultechnik', value: 'Bifazial Glas-Glas (18–40 % Lichtdurchlass)' },
      { label: 'Leistung je Modul', value: 'ca. 280 – 340 Wp' },
      { label: 'Kabelmanagement', value: '100 % verdeckt im Sparrenkanal' },
      { label: 'Hagelschutz', value: 'Zertifiziert nach IEC 61215' },
      { label: 'Wechselrichter', value: 'Kompatibel mit allen PV-Speichern' },
      { label: 'Garantie Module', value: '25 Jahre Leistungsgarantie' },
    ],
    highlights: [
      'Natürliche Beschattung bei gleichzeitiger Stromproduktion',
      'Vollständig unsichtbare DC-Kabelführung in den Aluminiumprofilen',
      'Ideal kombinierbar mit Wärmepumpen und Heimspeichern',
    ],
  },
  {
    id: 'solar-carport',
    category: 'outdoor',
    kicker: 'SOLAR-CARPORT-SYSTEM',
    title: 'SOLAR CARPORT',
    shortDesc:
      'Moderne Überdachung, die eigene Stromerzeugung und Wallbox-Laden für E-Fahrzeuge vereint.',
    fullDesc:
      'Schützen Sie Fahrzeuge zuverlässig vor Witterung und nutzen Sie die Dachfläche für eigene E-Mobilität. Als Einzel-, Doppel- oder Reihencarport für Gewerbeflotten konzipiert, inklusive vorbereiteter Kabelführung für Wallboxen.',
    image: solarCarportImg,
    alt: 'Solar Carport System',
    specs: [
      { label: 'Konfiguration', value: 'Einzel-, Doppel- oder Reihenanlage' },
      { label: 'Leistung (Doppelcarport)', value: 'ca. 5,4 – 6,8 kWp' },
      { label: 'Durchfahrtshöhe', value: '2,35 m – 2,80 m flexibel' },
      { label: 'Wallbox-Vorbereitung', value: 'Integrierte Pfostenkanäle bis 22 kW' },
      { label: 'Schneelast', value: 'bis 180 kg/m² (Zone 2/3)' },
      { label: 'Korrosionsschutz', value: 'Eloxiert / Qualicoat Seaside' },
    ],
    highlights: [
      'Direkte Kopplung mit 11 kW / 22 kW Wallboxen im Tragpfosten',
      'Freitragende Einfahrt ohne mittlere Stützpfeiler möglich',
      'Skalierbar für Firmenparkplätze, Hotels und Mehrfamilienhäuser',
    ],
  },
];

export const ARCHITECTURAL_SYSTEMS: ProductSystem[] = [
  {
    id: 'artos',
    category: 'architectural',
    kicker: 'SCHIEBESYSTEME',
    title: 'ARTOS SERIE',
    shortDesc:
      'Schlanke Panorama-Schiebe- und Hebe-Schiebeanlagen bis 400 kg Flügelgewicht.',
    fullDesc:
      'Die Artos Serie ermöglicht raumhohe Glasfronten mit minimalen Ansichtsbreiten im Mittelstoß (ab 32 mm). Dank präzisem Hebe-Schiebe-Beschlag gleiten selbst 400 kg schwere Dreifachverglasungsflügel federleicht und schließen luft- und schlagregendicht ab.',
    image: artosImg,
    alt: 'Artos Schiebesysteme',
    specs: [
      { label: 'Flügelgewicht', value: 'bis 400 kg pro Flügel' },
      { label: 'Wärmedämmung Uw', value: 'ab 0,85 W/(m²K) (GEG-konform)' },
      { label: 'Glasstärke', value: '24 mm bis 52 mm Dreifach-Iso' },
      { label: 'Mittelstoß-Ansicht', value: '32 mm schlankes Designprofil' },
      { label: 'Bodenschwelle', value: 'Barrierefrei 0-mm-Einbau möglich' },
      { label: 'Einbruchhemmung', value: 'bis RC2 zertifiziert' },
    ],
    highlights: [
      'Schwellenloser Übergang zwischen Wohnraum und Terrasse',
      'Optional motorisierter Antrieb mit Smart-Home-Anbindung',
      'Hervorragende Schlagregendichtheit Klasse 9A nach EN 12208',
    ],
  },
  {
    id: 'nepal',
    category: 'architectural',
    kicker: 'FALT-SCHIEBETÜREN',
    title: 'NEPAL SERIE',
    shortDesc:
      'Thermisch getrennte Faltanlagen mit bis zu 8 Flügeln für schwellenlose Übergänge.',
    fullDesc:
      'Mit der Nepal Faltanlage öffnen Sie komplette Hausfassaden oder Wintergärten auf über 92 % der Gesamtbreite. Die thermisch getrennten Aluminiumprofile bieten zuverlässigen Kälteschutz im Winter und maximale Offenheit im Sommer.',
    image: loganNepalImg,
    alt: 'Nepal Faltanlagen',
    specs: [
      { label: 'Max. Flügelanzahl', value: 'bis zu 8 Flügel (nach innen/außen)' },
      { label: 'Max. Flügelhöhe', value: 'bis 3.200 mm' },
      { label: 'Wärmedämmung Uw', value: 'bis 1,0 W/(m²K)' },
      { label: 'Laufwerk', value: 'Edelstahl-Kugellagerwagen' },
      { label: 'Durchgangsflügel', value: 'Integrierte Alltagstür mit Drücker' },
      { label: 'Schalldämmung', value: 'bis Rw = 42 dB' },
    ],
    highlights: [
      'Nahezu 100 % Öffnungsbreite für Gastronomie und Villen',
      'Flache Laufbodenschiene für barrierefreien Zugang',
      'Wartungsarme, verdeckt liegende Edelstahlscharniere',
    ],
  },
  {
    id: 'logan',
    category: 'architectural',
    kicker: 'VERTIKAL-SCHIEBEFENSTER',
    title: 'LOGAN SERIE',
    shortDesc:
      'Ferngesteuerte Vertikalverglasung als flexibler Windschutz für Terrassen und Gastronomie.',
    fullDesc:
      'Das Logan Guillotine-System fährt motorisiert vertikal nach oben oder unten. Im geöffneten Zustand bildet der untere Festflügel automatisch eine sichere Glasbrüstung — perfekt für Außengastronomie, Balkone und Pergola-Seitenabschlüsse.',
    image: loganNepalImg,
    alt: 'Logan Motorisches Vertikal-Schiebefenster',
    specs: [
      { label: 'Max. Elementbreite', value: 'bis 4.000 mm' },
      { label: 'Max. Elementhöhe', value: 'bis 3.200 mm' },
      { label: 'Antriebstechnik', value: 'Zahnriemen-Kettenantrieb (Somfy/Becker)' },
      { label: 'Verglasung', value: '8 mm ESG oder 20 mm Isolierglas' },
      { label: 'Sicherheit', value: 'Einklemmschutz & Absturzsicherung' },
      { label: 'Bedienung', value: 'Handsender, Taster oder App' },
    ],
    highlights: [
      'Integrierte Glasbrüstung bei vollständig abgesenkten Flügeln',
      'Wetterfester Wind- und Regenschutz in unter 20 Sekunden geschlossen',
      'Kein Platzverlust durch nach innen oder außen schwenkende Flügel',
    ],
  },
  {
    id: 'hekla',
    category: 'architectural',
    kicker: 'ALUMINIUM-TÜREN & FENSTER',
    title: 'HEKLA SERIE',
    shortDesc:
      'Hochwärmegedämmte Profilsysteme gemäß deutschen Energieeffizienzstandards.',
    fullDesc:
      'Hekla bildet die thermische Basis für energieeffiziente Haustüren, Dreh-Kipp-Fenster und Festverglasungen. Mit 77 mm bis 88 mm Bautiefe und mehrstufiger Mitteldichtung erreicht das System Spitzenwerte bei U-Wert, Schlagregen- und Schallschutz.',
    image: zirconImg,
    alt: 'Hekla Tür- und Fenstersysteme',
    specs: [
      { label: 'Bautiefe', value: '77 mm / 88 mm (3-Kammer-System)' },
      { label: 'Wärmedämmung Uw', value: 'bis 0,78 W/(m²K) (Passivhausniveau)' },
      { label: 'Schallschutz', value: 'bis 47 dB (Klasse 5)' },
      { label: 'Sicherheitsklasse', value: 'RC2 / RC3 nach DIN EN 1627' },
      { label: 'Beschläge', value: 'Verdeckt liegende Markenbeschläge' },
      { label: 'Farbvielfalt', value: 'Bicolor (innen/außen getrennt)' },
    ],
    highlights: [
      'Erfüllt Förderanforderungen der BEG / KfW für Neubau und Sanierung',
      'Schmale Flügelansichten für maximalen Tageslichteinfall',
      'Nahtlos kombinierbar mit allen Amanos Veranda- und Wintergartensystemen',
    ],
  },
];

export interface ComplementarySeries {
  id: string;
  name: string;
  category: string;
  summary: string;
  keySpec: string;
}

export const COMPLEMENTARY_SERIES: ComplementarySeries[] = [
  {
    id: 'ural',
    name: 'Ural Serie',
    category: 'Minimalistisches Schiebesystem',
    summary: 'Rahmenlos integrierbare Bodenschiene mit 22 mm Mittelstoß für exklusive Villen.',
    keySpec: 'Uw ab 0,92 W/(m²K) · bis 350 kg/Flügel',
  },
  {
    id: 'bromo',
    name: 'Bromo Serie',
    category: 'Pfosten-Riegel-Fassade',
    summary: 'Thermisch hochgedämmte Glasfassaden und Wintergarten-Steildächer für Objektbauten.',
    keySpec: 'Ansichtsbreite 50 mm · bis 450 kg Glaslast',
  },
  {
    id: 'ida',
    name: 'Ida Serie',
    category: 'Ungedämmtes Ganzglas-Schiebesystem',
    summary: 'Elegante Ganzglas-Schiebewände auf flacher Bodenschiene als flexibler Wetterschutz.',
    keySpec: '10 mm ESG · Schwellenaufbau nur 18 mm',
  },
  {
    id: 'toros',
    name: 'Toros Serie',
    category: 'Sonnenschutz- & Lamellenfassade',
    summary: 'Architektonische Aluminium-Schiebeläden und feststehende Beschattungslamellen.',
    keySpec: 'Motorisiert oder manuell · alle RAL-Farben',
  },
];

export interface SectorItem {
  title: string;
  desc: string;
}

export const SECTORS: SectorItem[] = [
  {
    title: 'Villen & Einfamilienhäuser',
    desc: 'Verwandeln Sie Ihre Terrasse in einen ganzjährig nutzbaren Wintergarten und Wohnraum.',
  },
  {
    title: 'Cafés & Restaurants',
    desc: 'Sichern Sie Ihre Sitzplatzkapazität das ganze Jahr über mit Öffnungsdächern und Vertikalverglasung.',
  },
  {
    title: 'Hotels & Gewerbeprojekte',
    desc: 'Repräsentative Outdoor-Lounges, Solar-Carports und architektonische Fassadenlösungen.',
  },
  {
    title: 'Architekten & Bauträger',
    desc: 'Statische Details nach deutschen EN-Normen, schnelle Kalkulation und termingerechte Lieferung.',
  },
];

export interface QualityCard {
  index: string;
  title: string;
  desc: string;
}

export const QUALITY_CARDS: QualityCard[] = [
  {
    index: '01 · DEUTSCHLANDWEITES AUFMASS',
    title: 'Kostenlose Vor-Ort-Beratung',
    desc: 'Unser Fachteam nimmt direkt bei Ihnen vor Ort per Laser Maß, erstellt eine 3D-Visualisierung und ein Festpreisangebot.',
  },
  {
    index: '02 · STATIK & WÄRMESCHUTZ',
    title: 'CE- & Deutsche EN-Normen',
    desc: 'Alle Veranda-, Pergola- und Profilsysteme erfüllen die europäischen Standards für Wind-, Schneelast und Wärmedämmung.',
  },
  {
    index: '03 · SCHNELL & SAUBER GELIEFERT',
    title: 'Zertifizierte Montage',
    desc: 'Unsere erfahrenen Monteure garantieren eine fachgerechte Abdichtung sowie präzise eingestellte Antriebs- und Steuerungstechnik.',
  },
  {
    index: '04 · PERSÖNLICH ERLEBEN',
    title: 'Showroom-Erlebnis',
    desc: 'Entdecken Sie RAL-Farbmuster, Glasvarianten und betriebsbereite Pergolasysteme live in unserem Showroom.',
  },
];

export interface ReferenceProject {
  id: string;
  meta: string;
  sectorFilter: 'alle' | 'privat' | 'gastronomie' | 'gewerbe';
  title: string;
  desc: string;
  systemsTag: string;
  image: StaticImageData;
  alt: string;
  area: string;
  color: string;
  duration: string;
}

export const REFERENCES: ReferenceProject[] = [
  {
    id: 'taunus-residence',
    meta: 'FRANKFURT AM MAIN · VILLA',
    sectorFilter: 'privat',
    title: 'Taunus Residence Terrasse',
    desc: '42 m² Tornado Bioklimatik Pergola mit integrierter LED-Beleuchtung und motorisierter Vertikalverglasung.',
    systemsTag: 'Tornado + Logan Serie',
    image: tornadoImg,
    alt: 'Frankfurt Villa Terrasse — Tornado Bioklimatik Pergola Referenz',
    area: '42 m²',
    color: 'RAL 7016 Anthrazitgrau Feinstruktur',
    duration: '4 Tage Montagezeit',
  },
  {
    id: 'bistro-lounge',
    meta: 'MÜNCHEN · GASTRONOMIE',
    sectorFilter: 'gastronomie',
    title: 'Bistro & Lounge Wintergarten',
    desc: '85 m² Amber Glasdach-Veranda und Artos Panorama-Schiebeanlage für 40 zusätzliche Sitzplätze.',
    systemsTag: 'Amber + Artos Serie',
    image: amberImg,
    alt: 'München Café-Garten — Amber Veranda Referenz',
    area: '85 m²',
    color: 'RAL 9005 Tiefschwarz Matt',
    duration: '6 Tage Montagezeit',
  },
  {
    id: 'rhein-hotel',
    meta: 'KÖLN · HOTEL & LOUNGE',
    sectorFilter: 'gastronomie',
    title: 'Rhein Boutique Hotel',
    desc: 'Ferngesteuerte Logan Vertikalverglasung und Nepal Falt-Schiebetüren für die Frühstücksterrasse.',
    systemsTag: 'Logan + Nepal Serie',
    image: loganNepalImg,
    alt: 'Köln Boutique-Hotel — Logan Vertikalverglasung und Nepal Faltanlage Referenz',
    area: '64 m²',
    color: 'DB 703 Eisenglimmer',
    duration: '5 Tage Montagezeit',
  },
  {
    id: 'solar-carport-stuttgart',
    meta: 'STUTTGART · GEWERBE',
    sectorFilter: 'gewerbe',
    title: 'Solar Carport & Ladestation',
    desc: 'Solar-Aluminium-Carport für 6 Fahrzeuge inklusive integrierter Ladeinfrastruktur für Elektroautos.',
    systemsTag: 'Solar Carport Serie',
    image: solarCarportImg,
    alt: 'Stuttgart Gewerbeprojekt — Solar Carport Referenz',
    area: '112 m² · 19,2 kWp',
    color: 'RAL 9007 Graualuminium',
    duration: '5 Tage Montagezeit',
  },
];
