# Amanos System GmbH — Web sayfası yapılacaklar denetim raporu

Aşağıda kullanıcının gönderdiği "YAPILACAKLAR TAM LİSTE" maddeleri teker teker incelenip, mevcut kod durumuyla karşılaştırılmıştır. Her maddeye **YAPILDI / YAPILMADI / KISMEN** durumu ve mevcut durumu açıklaması eklenmiştir.

Kod tabanı: `Amanos-DE` (Next.js 15 App Router, statik export, tek dili destekleyen lokalizasyon: `de` / `en` / `tr`, tüm rotalar `/[lang]/` ön eki ile).

---

## 1) TORNADO SERİSİ — grup adı "SOLAR VERANDA VE CARPORT" olacak

**Durum: YAPILDI**

`lib/locales/de.ts:305`, `en.ts:307`, `tr.ts:309` üzerindeki `tornado` grubu zaten:

- de: `'SOLAR VERANDA & CARPORT'`
- en: `'SOLAR VERANDA & CARPORT'`
- tr: `'SOLAR VERANDA VE CARPORT'`

Değişiklik gerekmiyor.

---

## 2) TOROS SERİSİ — grup adı ÇİT SERİSİ olacak

**Durum: YAPILDI**

`lib/locales/tr.ts:540` üzerindeki `toros` grubu zaten `'ÇİT SERİSİ'`.  
(de: `ZAUN-SERIE`, en: `FENCE SERIES`.)

---

## 3) IDA SERİSİ — grup adı OFİS BÖLME (OFFICE PARTİTİON SYSTEMS)

**Durum: YAPILDI**

`lib/locales/tr.ts:613` üzerindeki `ida` grubu zaten `'OFİS BÖLME (OFFICE PARTITION SYSTEMS)'`.

---

## 4) Corporate dropdown'da "Showroom & Consultation" yerine "contact" olacak

**Durum: KISMEN / YAPILMADI (dosya & metin değişebilir)**

Header’da "Corporate"という نامlı bir dropdown yok; `t.nav.company` ("Unternehmen" / "Company") başlığı altında `Über uns` (about), `Einsatzbereiche` (sectors) ve `Beratung & Angebot` (consultation) yer alıyor (`components/Header.tsx:256-282`, `lib/locales/de.ts:19-28`).

- `t.nav.companyItems.consultation.title` zaten `Beratung & Angebot` / `Advice & quote` / `Danışma & Teklif` (de/en/tr).  
- Kullanıcının istediği "contact" — muhtemelen **bu başlığın `t.nav.contact` ("Kontakt") ile değiştirilmesi** yani dropdown'ta bir "Showroom & Consultation" yerine doğrudan "Contact" iletişim girdisi. Şu an bu konsolidasyon yok; sayfadaki `Kontakt` linki zaten Footer'da (`Footer.tsx:101`) ve Header company dropdown'ta ayrı `Beratung & Angebot` olarak var.

> **Aksiyon:** Header company dropdown'una `t.nav.contact` ("Kontakt") girdisi eklenebilir / `Beratung & Angebot` başlığı `contact` ile yeniden adlandırılabilir.

---

## 5) Her serinin içinde "teklif al" kısmı olacak (projeye uygun teklif)

**Durum: YAPILDI (ana sayfa & sistem sayfaları), ALT SAYFALARDA KISMEN**

- `OutdoorSection.tsx` ve `ArchitecturalSection.tsx` kartlarında `quoteCta` ile "Outdoor-Angebot anfordır"/"Katalog & Preis anfordern" butonları var.
- `SystemPage.tsx:225-234` her sistemde "Angebot für dieses System anfordern" (quote) / modele özel "Angebot für dieses Modell anfordern" (quoteModel) butonu var ve `?system=...&model=...` ile `r.contact` (Contact sayfasına) gidiyor.
- `ContactPage.tsx:26-38` sorgu dizisinden (`system`, `model`) gelen preselection'ı `ConsultationSection`'a aktarıyor.
- `ConsultationSection.tsx` zaten sistem/model/sektor/boyut/RAL/form alanları içeren bir "konfiguratör benzeri" teklif formu sunuyor (`sectionId="iletisim"`).

> **Aksiyon:** Sistem serilerinin tek tek çıkış sayfalarında (ör. `tornado-t`, `amber-156` gibi alt modeller) da kendi quote CTA'sı zaten var; eksik bir şey yok. "Teklif al" mevcut ve çalışır durumda.

---

## 6) Alt sayfalarda header siyah olmasın, menü kaybolmasın, anasayfa yapısı korunsun

**Durum: YAPILMADI (tam tersi gerçekleşiyor)**

- `App.tsx` (anasayfa): `Header` **varsayılan variant** (`<Header />` → `variant='absolute'`, kırmızı gradyan arka plan).
- **Tüm alt sayfalar** (`ContactPage`, `AboutPage`, `ReferencesPage`, `SectorsPage`, `SystemsOverviewPage`, `SystemPage`, `LegalPageShell`, `ReferenceDetailPage`) `Header variant="transparent"` ile render ediliyor. `transparent` variant'ı `bg-transparent` + `border-white/15` — yani **siyah değil**, ama menü **kaybolmuyor** (Header var).
- Kullanıcının aslında istediği: "alt sayfalarda anasayfadaki yapı olduğu gibi korunsun" → Header'ı `variant="transparent"` yerine varsayılan kırmızı variant ile tekilleştirebilir, ya da en azından menü/sabit yapıyı koruyabilir.

> **Aksiyon:** İstenirse tüm alt sayfalardaki `variant="transparent"` → varsayılan `<Header />` yapılabilir (header rengi kırmızı gradyan kalır, menü kaybolmaz).

---

## 7) Alt sayfalarda WhatsApp görünmüyor → optimize etmek lazım, anasayfa yapısı korunmalı

**Durum: YAPILMADI (tüm alt sayfalarda zaten görünüyor)**

Her alt sayfa bileşeni en altında `<WhatsAppButton />` render ediyor:

- `AboutPage.tsx:27`, `ContactPage.tsx:63`, `ReferencesPage.tsx:53`, `SectorsPage.tsx:99`, `SystemsOverviewPage.tsx:78`, `SystemPage.tsx:230`, `LegalPageShell.tsx:112`, `ReferenceDetailPage.tsx:312`.

`WhatsAppButton.tsx` zaten `COMPANY.whatsapp` (`wa.me/...`) üzerinden yeni sekmede WhatsApp Web'e gidiyor (`target="_blank"`).

> **Sonuç:** Alt sayfalarda WhatsApp **zaten var**. "Görünmüyor" şeklindeki şikayet şu anki kodda doğru değil. "Optimize etmek" isteniyorsa (ör. sabit alt-sağ köşeye alınması, mobilde görünürlüğü) zaten `fixed bottom-6 right-6` ile mevcut.

---

## 8) WhatsApp ikonuna tıklandığında WhatsApp Web'e atayacak, müşteri iletişimi oradan ilerleyecek

**Durum: YAPILDI**

`components/WhatsAppButton.tsx:8`:

```tsx
const href = `${COMPANY.whatsapp}?text=${encodeURIComponent(t.consultation.whatsappPrefill)}`;
```

`<a href={href} target="_blank" rel="noopener noreferrer">` — tıklandığında WhatsApp Web'e atıyor ve `whatsappPrefill` metni önceden dolduruluyor.

> **Not:** `COMPANY.whatsapp` şu an placeholder `https://wa.me/49000000000` (`lib/company.ts:17`). Canlıdan önce gerçek numara koyulmalı.

---

## 9) Contact sayfası oluşturulacak

**Durum: YAPILDI**

`components/ContactPage.tsx` mevcut ve rotaları her dilde var:

- `/tr/iletisim`, `/de/kontakt`, `/en/contact` (`app/[lang]/contact/page.tsx` ve dil aliasları).
- Sayfa `PageHero` + `ConsultationSection` (konfiguratör/form) + `Footer` + `WhatsAppButton` + `CookieConsent` içeriyor.
- Sistem sayfalarından gelen `?system=` ve `?model=` parametreleri formu öneseçiliyor.

---

## 10) Contact kısmının yerine "konfiguratör" gelecek — "Teklif Al / Get a Price" sekmesi

**Durum: YAPILDI (ConsultationSection zaten bu rolde)**

`ConsultationSection.tsx` zaten:

- Sistem seçimi (`select`), model seçimi (alt modeller varsa), sektör seçimi, boyut, RAL renk, mesaj, gizlilik onayı.
- `sectionId="iletisim"` ile kontakt/#iletisim'ancora bağlanıyor.
- Gönderim sonucu referans numarası (`AMS-2026-XXXXX`) gösteriyor.

"Teklif Al / Get a Price" sekmesi olarak sistem sayfalarındaki quote CTA'sı (`SystemPage.tsx`) zaten buraya (`r.contact?system=...&model=...`) gidiyor.

> **Not:** `ConsultationSection` şu an `style={{ display: 'none' }}` ile gizli (`CLAUDE.md`): "every quote CTA currently scrolls to a hidden section." Bu **bir hata / eksiklik** — `sectionId` verildiği zaman (`ContactPage`) görünür, ama `sectionId` verilmediğinde (ana sayfa CTA'larından) gizli kalıyor.

> **Aksiyon:** `ConsultationSection`'ın `display: 'none'` kaldırılmalı ya da her section'da görünür kılmalı; aksi takdirde "Teklif Al" butonları #iletisim'a gider ama bölüm görünmez.

---

## 11) Sistemler içindeki sistemler sadece mimari katalog olacak; teknik katalog & tekliflendirme için serinin baş kısmında "teklif al" gelecek

**Durum: YAPILDI / MANTIK MEVCUT**

- `amanos-data.ts`'ta `RAW_SUBMODELS` (`tornado-solar-veranda`, `tornado-solar-carport`, `amber-156`, … `hekla-wat-73-plus` vb.) tüm alt modeller tanımlandı.
- `SystemPage.tsx` her bir alt model için kendi sayfası var (`generateStaticParams` tüm `SYSTEM_IDS`'i listeler, `notFound()` bilinmeyen id'ler için).
- Alt model sayfasında da quote CTA var (`quoteModel`: "Angebot für dieses Modell anfordern") ve `r.contact?system=...&model=...` ile teklif sayfasına gidiyor.
- "Serinin en baş kısmında teklif al" → `SystemsOverviewPage.tsx:61` serilerin her birinde `quoteCta` butonu var (`Outdoor-Angebot anfordern` / `Katalog & Preis anfordern`).

> **Sonuç:** Alt sistemler kendi sayfalarında; teklif/konfigürasyon her zaman `ContactPage` üzerinden. Yapı zaten bu şekilde.

---

## 12) Referans kısmı: ilk ekranda ve üst sekmelerde tıklandığında ayrı şekilde açılsın; her referansın kendi sayfası olsun

**Durum: YAPILDI**

- `ReferencesSection.tsx` her referans kartında `viewProject` → `${r.references}/${project.id}` linki (`href={`${r.references}/${project.id}`}`).
- Rotalar her dilde: `app/[lang]/referenzen/[id]/page.tsx`, `app/[lang]/references/[id]/page.tsx`, `app/[lang]/referanslar/[id]/page.tsx` — hepsi `ReferenceDetailPage` component'ini render ediyor.
- `ReferenceDetailPage.tsx` kendi sayfası, lightbox galeri, ilgili 2 proje, `WhatsAppButton` içeriyor.

---

## 13) Anasayfa About Us sectionı aynı tasarımla, carousel şeklinde, 3 item; yapı ve demo içerik üretmek lazım

**Durum: YAPILDI**

- `components/AboutSection.tsx` zaten carousel (`index`, `goTo`, önceki/sonraki butonlar, `0{index + 1} / 0{items.length}`).
- `lib/locales/de.ts:108-128` (`about.carousel`): `beratung`, `norm`, `garantie` — **tam 3 item**, demo içerikli.
- `AboutPage.tsx` ve `AboutSection.tsx` mevcut, rotalar her dilde (`/tr/hakkimizda`, `/de/ueber-uns`, `/en/about`).

> **Sonuç:** About carousel zaten 3 item + demo içerikle tamam. Ek yapı gerekmiyor.

---

## 14) Seriler içindeki açılımlar (ürün listeleri)

Kullanıcı verdiği model listesi mevcut kodla karşılaştırıldığında:

### OUTDOOR SYSTEMS

| Kullanıcı listesi | Kod durumundaki hali | Not |
|---|---|---|
| Amber Series — AMBER 156, AMBER 200 | `amber-156`, `amber-200` mevcut (`amanos-data.ts` + 3 dilde locale) | ✓ |
| Zircon Series — ZIRCON 125, ZIRCON 160 | `zircon-125`, `zircon-160` mevcut | ✓ |
| Lapis Series — LAPIS 151 | `lapis-151` mevcut (`kavinmetal.com` kaynağına işlenmiş) | ✓ |
| Toros Series — 19 model (ALPHA…ZETA T5) | `toros-alpha` … `toros-zeta-t5` (19 adet) hepsi mevcut | ✓ |
| Tornado Series — Solar Veranda & Solar Carport | `tornado-solar-veranda`, `tornado-solar-carport` mevcut; amber'den Solar Veranda, zircon'dan Solar Carport içerikleri `fullDesc`'ta işlenmiş | ✓ |

### MİMARİ SİSTEMLER

| Kullanıcı listesi | Kod durumundaki hali | Not |
|---|---|---|
| Artos — SSA 110, SSA 152, SLAT 83, SAT 120, SAT 125 | `artos-ssa-110`, `artos-ssa-152`, `artos-slat-83`, `artos-sat-120`, `artos-sat-125` mevcut (+ SSA 140, SLA 76, SLAT 64 de var) | ✓ |
| Bromo — CWA 50 | `bromo-cwa-50` + varyantları (EP, HV, SG, ST, TM) mevcut | ✓ |
| Ida — IPA 30, IPA 30M, IPA 45, IPA 101, IDA 48 | `ida-ipa-30`, `ida-ipa-30m`, `ida-ipa-45`, `ida-ipa-101`, `ida-ida-48` mevcut (+ IPA 80, IPA 100) | ✓ |
| Nepal — FA 55, FAT 70 | `nepal-fa-55`, `nepal-fat-70` mevcut | ✓ |
| Hekla — WA 45, WA 55, WAT 63, WAT 70, WAT 73 | `hekla-wa-45`, `hekla-wa-55`, `hekla-wat-63`, `hekla-wat-70`, `hekla-wat-73` (+ WAT 55, WAT 73+) mevcut | ✓ |
| Logan — GSAL 100, GSA 130 | `logan-gsal-100`, `logan-gsa-130` mevcut | ✓ |

**Sonuç:** Tüm seriler ve listedeki **tüm model kodları zaten `amanos-data.ts`'ta ve üç dilde lokalize edilmiş.** Kullanıcının verdiği liste eksiksiz olarak kodunda var.

---

## 15) Kalan / dikkat edilmesi gereken eksiklikler (liste dışında)

Bu maddeler kullanıcının listesinde açıkça yok ama kod tabanında **gerçek bir sorun** oluşturuyor:

### A) ConsultationSection gizli (`display: 'none'`)
`CLAUDE.md`'de belirtilen ve `components/ConsultationSection.tsx:139` kısmında görülen durum: `style={sectionId ? undefined : { display: 'none' }}`. Ana sayfadaki "Teklif Al" CTA'ları `#iletisim`'a scroll ama bölüm görünmez.  
**Öneri:** `display: 'none'` kaldırılmalı veya her durumda görünür kılmalı.

### B) Görsellerden bazıları import edilmiş ama `amanos-data.ts`'ta sistem `image`'i olarak atanmamış
- `src/assets/images/systems/solar-veranda.jpg` ve `solar_carport_1796828834056.jpg` — `src/assets/images` altında var fakat `amanos-data.ts`'taki import listesinde **görünmüyor** (`tornado-solar-veranda` / `tornado-solar-carport` hâlâ `TornadoBioklimatikImg` kullanıyor).  
  Kullanıcı notunda: "Tornado Series görselleri demo.amanossystem.com/sistemler/tornado baz alarak yeniden kendin özgün görseller üret" — bu yeni görseller henüz veri katmanına bağlanmamış.

### C) `COMPANY` placeholder değerleri
`lib/company.ts`: adres, telefon, vergi no, MTSV sorumlusu, whatsapp numarası hepsi `[...]` veya `00000000000`. Canlıdan önce doldurulmalı (Impressum için yasal zorunluluk).

### D) Header company dropdown'da "Showroom & Consultation" (madde 4)
Yukarıda açıklandığı gibi, dropdown'ta `Beratung & Angebot` var; kullanıcı "contact" istemiş. Değişiklik isteğe bağlı.

### E) `SEGMENT_ALIASES` / dil değiştirme
`lib/urls.ts`'ta sistem detay sayfaları için alias var (`systeme` ↔ `systems` ↔ `sistemler`), ama ID kısmı korunduğu için dil değiştirmede sistem sayfası doğru çalışıyor.

---

## Özet tablo

| # | Madde | Durum |
|---|-------|-------|
| 1 | Tornado grubu = Solar Veranda & Carport | ✅ YAPILDI |
| 2 | Toros grubu = Çit Serisi | ✅ YAPILDI |
| 3 | Ida grubu = Ofis Bölme | ✅ YAPILDI |
| 4 | Corporate dropdown'da "contact" | ⚠️ KISMEN (dropdown'da zaten "Beratung & Angebot"; "contact" ekleme/readname görecek) |
| 5 | Her sistemde "teklif al" | ✅ YAPILDI (quote CTA → ContactPage) |
| 6 | Alt sayfalarda header siyah olmasın, menü kaybolmasın | ⚠️ KISMEN (header zaten var, sadece `transparent` variant; kırmızı varsayılana alma tercih edilebilir) |
| 7 | Alt sayfalarda WhatsApp | ✅ ZATEN VAR (tüm alt sayfalarda `<WhatsAppButton />`) |
| 8 | WhatsApp → WhatsApp Web | ✅ YAPILDI (`wa.me` + prefill) |
| 9 | Contact sayfası | ✅ YAPILDI (3 dilde) |
| 10 | Konfiguratör / Teklif Al sekmesi | ✅ YAPILDI (`ConsultationSection`) |
| 11 | Alt sistemler katalog + seride teklif al | ✅ YAPILDI |
| 12 | Referanslar ayrı sayfa | ✅ YAPILDI |
| 13 | About carousel 3 item | ✅ YAPILDI |
| 14 | Seriler içindeki tüm model açılımları | ✅ TÜMÜ MEVCUT |

---

## Önerilen bir sonraki adımlar

1. `ConsultationSection.tsx`'taki `display: 'none'`'ı kaldır (quote CTA'larının işe yarası için).
2. `src/assets/images/systems/solar-veranda.jpg` ve `solar_carport...jpg`'yi `amanos-data.ts`'ta `tornado-solar-veranda` / `tornado-solar-carport` image olarak bağla.
3. `lib/company.ts`'taki placeholder'ları gerçek firma bilgileriyle doldur (İmpressum yasal zorunluluğu).
4. İstenirse Header company dropdown'unda `Beratung & Angebot` yerine `Kontakt` / `contact` kullanımı yap (madde 4).
5. `npm run build` + `npm run lint` çalıştır, TypeScript hatalarını gider (statik export'ta TS hataları build'ı kırar).

Bu raporla listedeki her madde hakkında mevcut durumu bilirsiniz. Hangi maddelerin üzerinde çalışmak istediğinizi belirtirseniz kod değişikliklerine başlayabilirim.
## Görsel kaynakları (stok fotoğraf, ücretsiz ticari lisans)
Pexels/Unsplash lisansı atıf gerektirmez. Atıf gerektiren görsel kalmadı (hero-artos ve ural da Pexels'e geçti).
Orijinal (render) dosyaların yedeği: scratchpad/backup2 ve scratchpad/backup.
