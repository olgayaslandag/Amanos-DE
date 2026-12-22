import type { StaticImageData } from 'next/image';
import tornadoImg from '@/src/assets/images/tornado_pergola_new_1797936609404.jpg';
import amberImg from '@/src/assets/images/amber_veranda_new_1797936610622.jpg';
import artosIdaImg from '@/src/assets/images/artos_ida_sliding_1797936608873.jpg';
import zirconImg from '@/src/assets/images/zircon_cube_1796828833323.jpg';
import solarCarportImg from '@/src/assets/images/solar_carport_1796828834056.jpg';
import loganImg from '@/src/assets/images/logan_vertical_glass_1797936611715.jpg';
import nepalImg from '@/src/assets/images/nepal_bifold_doors_1797936609806.jpg';
import heklaBromoImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';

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
    alt: 'Tornado Bioklimatik Pergola auf einer modernen Villenterrasse bei Sonnenuntergang',
    targetSection: '#outdoor',
    systemId: 'tornado',
  },
  {
    id: 'amber-zircon',
    eyebrow: 'AMBER & ZIRCON VERANDA-SYSTEME',
    title: 'Lichtdurchflutete Glasdächer, die Ihr Zuhause aufwerten',
    desc: 'Moderne Verandalösungen mit 4,5 – 6 m Spannweite, integrierter LED-Beleuchtung und hoher Schneelastbeständigkeit.',
    image: amberImg,
    alt: 'Amber Glasdach-Verandasystem an einer modernen weißen Villa im Tageslicht',
    targetSection: '#outdoor',
    systemId: 'amber',
  },
  {
    id: 'artos-logan',
    eyebrow: 'ARTOS SCHIEBE- & NEPAL FALTANLAGEN',
    title: 'Panoramablick und hochwärmegedämmte Übergänge',
    desc: 'Hebe-Schiebetüren mit 400 kg Flügelgewicht und schwellenlose Faltanlagen für nahtlose Innen-Außen-Verbindungen.',
    image: artosIdaImg,
    alt: 'Artos Panorama-Schiebeanlage mit schwellenlosem Übergang in der blauen Stunde',
    targetSection: '#mimari',
    systemId: 'artos',
  },
  {
    id: 'logan-hospitality',
    eyebrow: 'LOGAN VERTIKAL- & HEKLA FASSADENSYSTEME',
    title: 'Wettergeschützte Gastronomie & repräsentative Objektarchitektur',
    desc: 'Motorisierte Vertikalverglasung als flexibler Windschutz kombiniert mit hochwärmegedämmten Aluminium-Fassaden.',
    image: loganImg,
    alt: 'Logan motorische Vertikalverglasung auf einer modernen Café- und Hotelterrasse',
    targetSection: '#referanslar',
    systemId: 'logan',
  },
];

export interface SystemSpec {
  label: string;
  value: string;
}

export interface GalleryItem {
  image: StaticImageData;
  alt: string;
  label: string;
  imageClass?: string;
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
  imageClass?: string;
  gallery?: GalleryItem[];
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
    alt: 'Neue Tornado Bioklimatik Pergola Systemansicht mit LED-Beleuchtung',
    imageClass: 'object-center',
    gallery: [
      {
        image: tornadoImg,
        alt: 'Tornado Bioklimatik Pergola bei Abendsonne mit geöffneten Lamellen',
        label: 'Terrassen-Atmosphäre',
        imageClass: 'object-center',
      },
      {
        image: artosIdaImg,
        alt: 'Tornado kombiniert mit Artos Panorama-Schiebeanlage',
        label: 'Kombination mit Artos',
        imageClass: 'object-right',
      },
      {
        image: loganImg,
        alt: 'Tornado Seitenabschluss mit Logan Vertikalverglasung',
        label: 'Gastronomie-Abschluss',
        imageClass: 'object-center',
      },
    ],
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
    alt: 'Neues Amber Glasdach-Verandasystem mit schlanken Aluminiumsparren',
    imageClass: 'object-center',
    gallery: [
      {
        image: amberImg,
        alt: 'Amber Glasdach-Veranda an moderner Wohnarchitektur',
        label: 'Glasdach-Ansicht',
        imageClass: 'object-center',
      },
      {
        image: nepalImg,
        alt: 'Amber Veranda erweitert mit Nepal Falt-Schiebetüren',
        label: 'Übergang mit Nepal',
        imageClass: 'object-center',
      },
      {
        image: zirconImg,
        alt: 'Kubische Detailansicht der Amber & Zircon Verandalösung',
        label: 'Kaltwintergarten-Option',
        imageClass: 'object-right',
      },
    ],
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
    imageClass: 'object-center',
    gallery: [
      {
        image: zirconImg,
        alt: 'Zircon Cube Veranda Gesamtansicht',
        label: 'Kubus-Architektur',
        imageClass: 'object-center',
      },
      {
        image: heklaBromoImg,
        alt: 'Zircon kombiniert mit Hekla & Bromo Fassadenelementen',
        label: 'Fassaden-Integration',
        imageClass: 'object-left',
      },
      {
        image: artosIdaImg,
        alt: 'Zircon Wintergarten mit Artos Schiebeanlage',
        label: 'Abendbeleuchtung',
        imageClass: 'object-left',
      },
    ],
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
    alt: 'Lapis Schiebeglasdach Detailaufnahme der verglasten Dachfelder',
    imageClass: 'object-[70%_18%] scale-105',
    gallery: [
      {
        image: amberImg,
        alt: 'Lapis Schiebeglasdach Sparren- und Glasfeldansicht',
        label: 'Glasdach-Konstruktion',
        imageClass: 'object-[70%_18%]',
      },
      {
        image: tornadoImg,
        alt: 'Lapis Alternative auf moderner Villenterrasse',
        label: 'Villen-Anwendung',
        imageClass: 'object-[60%_25%]',
      },
      {
        image: nepalImg,
        alt: 'Lapis Glasdach kombiniert mit geöffneten Faltwänden',
        label: 'Offenes Wohnen',
        imageClass: 'object-center',
      },
    ],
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
    alt: 'Solar Veranda System mit integrierten Glas-Glas-Solarmodulen',
    imageClass: 'object-[25%_40%] scale-105',
    gallery: [
      {
        image: solarCarportImg,
        alt: 'Solar Glas-Glas-Module mit verdeckter Aluminiumführung',
        label: 'Solar-Modultechnik',
        imageClass: 'object-[25%_40%]',
      },
      {
        image: amberImg,
        alt: 'Terrassenintegration nach dem Amber-Konstruktionsprinzip',
        label: 'Terrassen-Integration',
        imageClass: 'object-left',
      },
    ],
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
    alt: 'Solar Carport System für Elektrofahrzeuge',
    imageClass: 'object-center',
    gallery: [
      {
        image: solarCarportImg,
        alt: 'Solar Carport Gesamtansicht',
        label: 'Carport-Anlage',
        imageClass: 'object-center',
      },
      {
        image: heklaBromoImg,
        alt: 'Kombination mit moderner Gewerbe- und Objektfassade',
        label: 'Gewerbe-Architektur',
        imageClass: 'object-left',
      },
    ],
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
    image: artosIdaImg,
    alt: 'Neue Artos Panorama-Schiebeanlage in moderner Villenarchitektur',
    imageClass: 'object-center',
    gallery: [
      {
        image: artosIdaImg,
        alt: 'Artos Panorama-Schiebetür geöffnet in der blauen Stunde',
        label: 'Panorama-Übergang',
        imageClass: 'object-center',
      },
      {
        image: tornadoImg,
        alt: 'Artos Schiebefront direkt unter einer Tornado Pergola',
        label: 'Mit Tornado Pergola',
        imageClass: 'object-left',
      },
      {
        image: nepalImg,
        alt: 'Vergleich zu schwellenloser Faltanlage für weite Öffnungen',
        label: 'Wohnraum-Öffnung',
        imageClass: 'object-right',
      },
    ],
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
    image: nepalImg,
    alt: 'Neue Nepal Falt-Schiebetüranlage vollständig geöffnet zum Garten',
    imageClass: 'object-center',
    gallery: [
      {
        image: nepalImg,
        alt: 'Nepal Faltanlage mit sauber gestapeltem Flügelpaket',
        label: 'Vollöffnung 92 %',
        imageClass: 'object-center',
      },
      {
        image: amberImg,
        alt: 'Nepal Faltanlage als Seitenverschluss einer Amber Veranda',
        label: 'Mit Amber Veranda',
        imageClass: 'object-left',
      },
      {
        image: artosIdaImg,
        alt: 'Innen-Außen-Komfort im Abendlicht',
        label: 'Schwellenloses Wohnen',
        imageClass: 'object-left',
      },
    ],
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
    image: loganImg,
    alt: 'Neue Logan motorisierte Vertikalverglasung an einer Gastronomieterrasse',
    imageClass: 'object-center',
    gallery: [
      {
        image: loganImg,
        alt: 'Logan Vertikal-Schiebefenster als transparenter Windschutz',
        label: 'Gastronomie-Einsatz',
        imageClass: 'object-center',
      },
      {
        image: tornadoImg,
        alt: 'Logan Seitenverglasung unter einer Bioklimatik Pergola',
        label: 'Terrassen-Kombination',
        imageClass: 'object-right',
      },
    ],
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
    image: heklaBromoImg,
    alt: 'Neue Hekla Aluminium-Haustür und hochwärmegedämmte Fensterfassade',
    imageClass: 'object-right',
    gallery: [
      {
        image: heklaBromoImg,
        alt: 'Hekla Eingangstür und Dreh-Kipp-Elemente in Natursteinfassade',
        label: 'Eingang & Fenster',
        imageClass: 'object-right',
      },
      {
        image: heklaBromoImg,
        alt: 'Kombination von Hekla mit Bromo Pfosten-Riegel-Fassade',
        label: 'Objekt-Fassadendetail',
        imageClass: 'object-left',
      },
      {
        image: artosIdaImg,
        alt: 'Harmonische RAL-Farbabstimmung mit Artos Schiebeanlagen',
        label: 'Wohnraum-Anschluss',
        imageClass: 'object-center',
      },
    ],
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

export interface AtmosphericScene {
  id: string;
  label: string;
  caption: string;
  image: StaticImageData;
  alt: string;
  overlayClass: string;
  positionClass: string;
}

export interface ComplementarySeries {
  id: string;
  name: string;
  category: string;
  summary: string;
  keySpec: string;
  image?: StaticImageData;
  imageAlt?: string;
  imageClass?: string;
  /** When true, omits the standalone product image box and renders dynamic atmospheric application scenes */
  useAtmosphericShowcase?: boolean;
  atmosphericScenes?: AtmosphericScene[];
}

export const COMPLEMENTARY_SERIES: ComplementarySeries[] = [
  {
    id: 'ural',
    name: 'Ural Serie',
    category: 'Minimalistisches Schiebesystem',
    summary: 'Rahmenlos integrierbare Bodenschiene mit 22 mm Mittelstoß für exklusive Villen.',
    keySpec: 'Uw ab 0,92 W/(m²K) · bis 350 kg/Flügel',
    image: nepalImg,
    imageAlt: 'Ural minimalistische Öffnung mit flacher Bodenschiene zum Garten',
    imageClass: 'object-[85%_center]',
  },
  {
    id: 'bromo',
    name: 'Bromo Serie',
    category: 'Pfosten-Riegel-Fassade',
    summary: 'Thermisch hochgedämmte Glasfassaden und Wintergarten-Steildächer für Objektbauten.',
    keySpec: 'Ansichtsbreite 50 mm · bis 450 kg Glaslast',
    image: heklaBromoImg,
    imageAlt: 'Bromo Pfosten-Riegel-Fassade an einem modernen Eckgebäude',
    imageClass: 'object-left',
  },
  {
    id: 'ida',
    name: 'Ida Serie',
    category: 'Ungedämmtes Ganzglas-Schiebesystem',
    summary: 'Elegante Ganzglas-Schiebewände auf flacher Bodenschiene als flexibler Wetterschutz.',
    keySpec: '10 mm ESG · Schwellenaufbau nur 18 mm',
    image: artosIdaImg,
    imageAlt: 'Ida Ganzglas-Schiebesystem im abendlichen Terrasseneinsatz',
    imageClass: 'object-[55%_60%] scale-105',
  },
  {
    id: 'toros',
    name: 'Toros Serie',
    category: 'Sonnenschutz- & Lamellenfassade',
    summary: 'Architektonische Aluminium-Schiebeläden und feststehende Beschattungslamellen für lebendige Licht- und Schattenstimmungen.',
    keySpec: 'Motorisiert oder manuell · alle RAL-Farben',
    useAtmosphericShowcase: true,
    atmosphericScenes: [
      {
        id: 'facade-light',
        label: 'Fassadenlicht',
        caption: 'Rhythmisches Licht- und Schattenspiel in Objekt- und Wohnfassaden',
        image: heklaBromoImg,
        alt: 'Toros Anwendungsszenario an einer modernen Architekturfassade',
        overlayClass: 'from-light-primary/60 via-amber-950/20 to-transparent',
        positionClass: 'object-[30%_35%]',
      },
      {
        id: 'evening-terrace',
        label: 'Terrassenstimmung',
        caption: 'Atmosphärischer Sicht- und Sonnenschutz bei tiefstehender Abendsonne',
        image: tornadoImg,
        alt: 'Toros Lichtstimmung kombiniert mit Bioklimatik-Terrassenarchitektur',
        overlayClass: 'from-light-primary/65 via-amber-900/15 to-transparent',
        positionClass: 'object-[20%_40%]',
      },
      {
        id: 'lounge-glow',
        label: 'Lounge & Gastro',
        caption: 'Warme Tiefenwirkung und blendfreie Abschirmung für repräsentative Außenbereiche',
        image: loganImg,
        alt: 'Toros Anwendungsatmosphäre im abendlichen Gastronomie- und Lounge-Umfeld',
        overlayClass: 'from-light-primary/65 via-light-primary/25 to-transparent',
        positionClass: 'object-[70%_45%]',
      },
    ],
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
  imageClass?: string;
  area: string;
  color: string;
  duration: string;
}

export const REFERENCES: ReferenceProject[] = [
  {
    id: 'taunus-residence',
    meta: 'VILLA',
    sectorFilter: 'privat',
    title: 'Taunus Residence Terrasse',
    desc: '42 m² Tornado Bioklimatik Pergola mit integrierter LED-Beleuchtung und motorisierten Lamellen.',
    systemsTag: 'Tornado + Logan Serie',
    image: tornadoImg,
    alt: 'Referenzprojekt Villa — neue Tornado Bioklimatik Pergola',
    imageClass: 'object-center',
    area: '42 m²',
    color: 'RAL 7016 Anthrazitgrau Feinstruktur',
    duration: '4 Tage Montagezeit',
  },
  {
    id: 'bistro-lounge',
    meta: 'GASTRONOMIE',
    sectorFilter: 'gastronomie',
    title: 'Isar Garten-Veranda',
    desc: 'Lichtdurchflutete Amber Glasdach-Veranda mit integrierten Sparren-Spots für ganzjährige Nutzung.',
    systemsTag: 'Amber + Lapis Serie',
    image: amberImg,
    alt: 'Referenzprojekt Gastronomie — neues Amber Glasdach-Verandasystem',
    imageClass: 'object-center',
    area: '68 m²',
    color: 'RAL 7016 Feinstruktur Matt',
    duration: '5 Tage Montagezeit',
  },
  {
    id: 'rhein-hotel',
    meta: 'HOTEL & LOUNGE',
    sectorFilter: 'gastronomie',
    title: 'Altstadt Café & Bistro',
    desc: 'Ferngesteuerte Logan Vertikalverglasung als transparenter Windschutz für die Außengastronomie.',
    systemsTag: 'Logan Serie',
    image: loganImg,
    alt: 'Referenzprojekt Gastronomie — Logan Vertikalverglasung',
    imageClass: 'object-center',
    area: '64 m²',
    color: 'DB 703 Eisenglimmer',
    duration: '5 Tage Montagezeit',
  },
  {
    id: 'bodensee-residenz',
    meta: 'PRIVATRESIDENZ',
    sectorFilter: 'privat',
    title: 'Bodensee Panorama-Villa',
    desc: 'Raumhohe Artos Hebe-Schiebeanlage und Ida Ganzglas-Abschluss mit barrierefreier Nullschwelle.',
    systemsTag: 'Artos + Ida Serie',
    image: artosIdaImg,
    alt: 'Referenzprojekt Privatresidenz — Artos Panorama-Schiebetür im Abendlicht',
    imageClass: 'object-left',
    area: '54 m² Glasfront',
    color: 'RAL 9005 Tiefschwarz Matt',
    duration: '4 Tage Montagezeit',
  },
  {
    id: 'garden-atelier-nepal',
    meta: 'WOHNHAUS',
    sectorFilter: 'privat',
    title: 'Gartenhaus Faltanlage',
    desc: 'Vollflächig öffnende Nepal Falt-Schiebetüren für einen fließenden Übergang zwischen Esszimmer und Garten.',
    systemsTag: 'Nepal + Ural Serie',
    image: nepalImg,
    alt: 'Referenzprojekt Wohnhaus — Nepal Falt-Schiebetüren zum Garten',
    imageClass: 'object-center',
    area: '36 m² Öffnungsbreite',
    color: 'RAL 7021 Schwarzgrau',
    duration: '3 Tage Montagezeit',
  },
  {
    id: 'atelier-hamburg',
    meta: 'ARCHITEKTUR & OBJEKT',
    sectorFilter: 'gewerbe',
    title: 'Kontorhaus & Designstudio',
    desc: 'Repräsentative Bromo Pfosten-Riegel-Fassade kombiniert mit hochwärmegedämmten Hekla Türelementen.',
    systemsTag: 'Hekla + Bromo + Toros',
    image: heklaBromoImg,
    alt: 'Referenzprojekt Architektur & Objekt — Hekla Türsystem und Bromo Pfosten-Riegel-Fassade',
    imageClass: 'object-center',
    area: '148 m² Fassadenfläche',
    color: 'RAL 9005 Feinstruktur',
    duration: '8 Tage Montagezeit',
  },
  {
    id: 'solar-carport-stuttgart',
    meta: 'GEWERBE',
    sectorFilter: 'gewerbe',
    title: 'Solar Carport & Ladestation',
    desc: 'Solar-Aluminium-Carport für 6 Fahrzeuge inklusive integrierter Ladeinfrastruktur für Elektroautos.',
    systemsTag: 'Solar Carport Serie',
    image: solarCarportImg,
    alt: 'Referenzprojekt Gewerbe — Solar Carport System',
    imageClass: 'object-center',
    area: '112 m² · 19,2 kWp',
    color: 'RAL 9007 Graualuminium',
    duration: '5 Tage Montagezeit',
  },
];
