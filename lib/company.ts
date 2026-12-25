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
