// Pflichtangaben für Impressum (§ 5 DDG) und Datenverarbeitung (Art. 13 DSGVO).
//
// ⚠️ PLATZHALTER: Die mit [ ] markierten Werte MÜSSEN vor dem Livegang durch die
// echten Unternehmensdaten ersetzt werden. Falsche Angaben im Impressum sind
// wettbewerbswidrig und angreifbar (§ 5 DDG, § 3a UWG).
export const COMPANY = {
  legalName: 'Amanos System GmbH',
  legalForm: 'GmbH',
  street: '[Straße, Hausnummer]',
  postalCode: '[PLZ]',
  city: '[Ort]',
  country: 'Deutschland',

  phone: '+49 (0) 000 000 00 00', // TODO: echte Nummer
  phoneHref: 'tel:+49000000000',
  email: 'info@amanossystem.de',
  whatsapp: 'https://wa.me/49000000000',

  registerCourt: '[Amtsgericht – Ort]',
  registerNumber: '[HRB 000000]',
  vatId: '[DE000000000]',
  managingDirector: '[Vor- und Nachname]',
  foundedYear: '[JJJJ]',

  // Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV).
  contentResponsible: '[Vor- und Nachname], [Anschrift]',
} as const;

export interface DealerAddress {
  labelKey: 'address' | 'address1' | 'address2';
  street: string;
  mapsQuery: string;
}

export interface DealerLocation {
  id: string;
  name: string;
  country: 'de' | 'nl';
  kind: 'dealer' | 'showroom';
  addresses: readonly DealerAddress[];
}

export const DEALERS: readonly DealerLocation[] = [
  {
    id: 'ruhr',
    name: 'RUHR ALUMINIUMSYSTEME GMBH',
    country: 'de',
    kind: 'dealer',
    addresses: [
      {
        labelKey: 'address',
        street: 'Westerweide 27, 58456 Herbede',
        mapsQuery: 'Westerweide 27, 58456 Herbede, Germany',
      },
    ],
  },
  {
    id: 'holzon',
    name: 'HOLZON GMBH',
    country: 'de',
    kind: 'dealer',
    addresses: [
      {
        labelKey: 'address1',
        street: 'Kielberg 26B, 38489 Beetzendorf',
        mapsQuery: 'Kielberg 26B, 38489 Beetzendorf, Germany',
      },
      {
        labelKey: 'address2',
        street: 'Porschestraße 1, 38465 Brome',
        mapsQuery: 'Porschestraße 1, 38465 Brome, Germany',
      },
    ],
  },
  {
    id: 'amanos-showroom',
    name: 'AMANOS SYSTEM SHOWROOM',
    country: 'de',
    kind: 'showroom',
    addresses: [
      {
        labelKey: 'address',
        street: 'Porschestraße 1, 38465 Brome',
        mapsQuery: 'Porschestraße 1, 38465 Brome, Germany',
      },
    ],
  },
  {
    id: 'stebuitenwonen',
    name: 'STEBUITENWONEN',
    country: 'nl',
    kind: 'dealer',
    addresses: [
      {
        labelKey: 'address',
        street: 'Ambachtstraat 6C, 7587 BW De Lutte',
        mapsQuery: 'Ambachtstraat 6C, 7587 BW De Lutte, Netherlands',
      },
    ],
  },
] as const;
