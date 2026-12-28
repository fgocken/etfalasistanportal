import { ComorbidityDefinition } from '../../types/comorbidities';

export const brainDeathOrganDonation: ComorbidityDefinition = {
  id: 'brain-death-organ-donation',
  name: 'Beyin Ölümü ve Organ Donörü Yönetimi (ASA VI — YBÜ & Organ Alımı)',
  englishName:
    'Brain Death & Organ Donor Management (ASA VI — ICU & Multi-Organ Procurement) — AAN 2023 & Turkish Legislation Criteria, Autonomic Storm to Vasoplegia, Rule of 100s, Vasopressin & 4-Hormone Resuscitation, Lung-Protective Ventilation, Atropine-Unresponsive Bradycardia & Cross-Clamp Heparin',
  shortCode: 'Beyin Ölümü & Organ Donörü',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Beyin Ölümü',
    'Brain Death',
    'Organ Donörü',
    'Organ Donation',
    'Organ Alımı',
    'ASA VI',
    'ASA 6',
    'Apne Testi',
    'Lazarus İşareti',
    'Otonom Fırtına',
    'Kadavra Donör',
    'Multi-Organ Procurement',
    'Rule of 100s',
  ],
  tags: [
    { label: 'ASA VI · 1. Basamak Vazopresör = VAZOPRESİN (Hem Vazopleji Hem Santral DI Tedavisi!)', tone: 'teal' },
    { label: 'ATROPİN BRADİKARDİYE YANIT VERMEZ! (Vagal Çekirdek Ölü → Epinefrin / İzoproterenol / Pacing!)', tone: 'rose' },
    { label: 'Spinal Refleksler (Lazarus) & Otonom HT İçin Rokuronyum + Düşük Doz Sevofluran / Esmolol!', tone: 'amber' },
    { label: '100’ler Kuralı · Na⁺ < 150–155 (Karaciğer!) · Akciğer Koruyucu (TV 6–8 · CVP 4–8) · Kros-Klemp Heparin!', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AAN / AAP / CNS / SCCM 2023 BD/DNC · T.C. Sağlık Bakanlığı Organ Nakli Yönetmeliği · Stoelting’s 8e',
  summary:
    'Beyin ölümü (nörolojik kriterlerle ölüm — BD/DNC), serebrum ve beyin sapı dahil tüm beyin fonksiyonlarının geri dönüşsüz kaybıdır (ASA VI). Anestezistin rolü iki hayati aşamayı kapsar: (1) YBÜ’de beyin ölümünün eksiksiz, yasalara uygun tanısı (geri dönüşebilir nedenlerin dışlanması, beyin sapı refleks muayenesi, apne testi ve Türkiye yönetmeliği gereği 2 uzman hekim onayı: 1 Nöroloji/Beyin Cerrahisi + 1 Anesteziyoloji ve Reanimasyon / Yoğun Bakım Uzmanı) ve donör organlarının fizyolojik resüsitasyonu; (2) Organ alımı ameliyatında (multi-organ procurement) organ perfüzyonunun kros-klempe kadar zirvede tutulması! Altı altın kural greft sayısını ve kalitesini belirler: (1) İki fazlı fizyoloji: herniasyondaki şiddetli otonom fırtınada yalnızca kısa etkili ajanlar (Esmolol/Nikardipin), ardından gelişen vazoplejik çöküşte ise 1. basamak VAZOPRESİN (0,01–0,04 Ü/dk) + düşük doz Noradrenalin kullanılır; (2) Santral Diabetes Insipidus (%65–80) kaynaklı hipernatremi (Na⁺ > 155 mEq/L) karaciğer greft kaybı yapar → DDAVP/Vazopresin + serbest suyla Na⁺ < 150–155 tutulur; (3) 4’lü hormon replasmanı (Vazopresin/DDAVP + Metilprednizolon 15 mg/kg + İnsülin + EF < %45’te T3/T4) uygulanır; (4) Akciğer donöründe akciğer koruyucu ventilasyon (TV 6–8 mL/kg IBW, PEEP 8–10, CVP 4–8) şarttır; (5) Ameliyatta bilinç yoktur ama sağlam medulla spinalisten şiddetli Lazarus hareketleri ve refleks HT doğar → Rokuronyum + düşük doz Sevofluran/Esmolol; (6) Vagal çekirdek ölü olduğu için ATROPİN bradikardiye yanıt vermez (Epinefrin/İzoproterenol!), aortik kros-klemp öncesi tam doz IV Heparin (300–400 Ü/kg) verilir.',
  redFlagBanner: {
    title: 'BEYİN ÖLÜMÜ & ORGAN DONÖRÜ 5 MUTLAK ANESTEZİ KURALI — ATROPİN YANITSIZLIĞI, VAZOPRESİN İLK SEÇENEK, Na⁺ < 155 KARACİĞER KORUMASI, SPİNAL REFLEKSLER VE KROS-KLEMP HEPARİNİ',
    message:
      '1) ATROPİN BRADİKARDİYE ASLA YANIT VERMEZ! VAGAL ÇEKİRDEK ÖLÜ OLDUĞU İÇİN BRADİKARDİDE DOĞRUDAN EPİNEFRİN, İZOPROTERENOL, DOPAMİN VEYA PACİNG KULLAN! 2) 1. BASAMAK VAZOPRESÖR = VAZOPRESİN (0,01–0,04 Ü/dk): HEM VAZOPLEJİYİ HEM SANTRAL DİABETES İNSİPİDUSU (%65–80) TEDAVİ EDİP KALP GREFTİNİ YÜKSEK DOZ KATEKOLAMİN TOKSİSİTESİNDEN KORUR! 3) HİPERNATREMİ (Na⁺ > 155 mEq/L) KARACİĞER GREFTİNİ REDDETTİRİR / PRİMER NON-FONKSİYON YAPAR → DDAVP (1–4 mcg IV) + HİPOTONİK/SERBEST SU İLE Na⁺ < 150–155 TUT! 4) AMELİYATTA BİLİNÇ YOKTUR AMA SAĞLAM MEDULLA SPİNALİSTEN ŞİDDETLİ HAREKET (LAZARUS REFLEKSİ!) VE AĞIR REFLEKS HİPERTANSİYON DOĞAR → ROKURONYUM + DÜŞÜK DOZ SEVOFLURAN (ORGAN ÖNKOŞULLAMA!) / ESMOLOL! 5) AKCİĞER DONÖRÜNDE AŞIRI SIVI YÜKLENMESİ GREFTİ KAYBETTİRİR (CVP 4–8 · TV 6–8 · PEEP 8–10) VE AORTİK KROS-KLEMP ÖNCESİ CERRAHİ TEYİTLE TAM DOZ IV HEPARİN (300–400 Ü/kg) UNUTULMAZ!',
  },
  cockpitHighlights: [
    {
      label: '100’ler Kuralı (Rule of 100s)',
      value: 'SKB ≥ 100 · PaO₂ ≥ 100 · İdrar 1–3',
      detail: 'MAP 65–80 · Hb ≥ 8–10 · Glukoz 110–180 · Sıcaklık ≥ 36 °C · Karaciğer grefti için Na⁺ < 150–155 mEq/L!',
      tone: 'teal',
    },
    {
      label: '1. Basamak Vazopresör & Hormon',
      value: 'Vazopresin + 4’lü Hormon Paketi',
      detail: 'Vazopresin (0,01–0,04 Ü/dk) / DDAVP + Metilprednizolon (15 mg/kg) + İnsülin + düşük EF’de T3/T4!',
      tone: 'indigo',
    },
    {
      label: 'Ameliyathane (ASA VI)',
      value: 'Atropin ✕ · Rokuronyum + Sevo',
      detail: 'Spinal refleks/Lazarus & refleks HT için kas gevşetici + düşük doz Sevofluran/Esmolol! Bradikardide direkt Epinefrin/İzoproterenol!',
      tone: 'rose',
    },
    {
      label: 'Akciğer & Kros-Klemp',
      value: 'TV 6–8 · CVP 4–8 · Heparin 300–400',
      detail: 'Akciğer koruyucu ventilasyon (PEEP 8–10, Pplato < 30, kısıtlı sıvı) + kros-klemp öncesi IV Heparin 300–400 Ü/kg!',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    'Faz 1 — Katekolamin / Otonom Fırtına (Beyin Sapı Herniasyonu Sırasında): Medüller vazomotor merkez iskemisiyle (Cushing yanıtı!) kan katekolamin düzeyleri 100–1000 kat artar. Dakikalar süren şiddetli hipertansiyon, taşikardi, subendokardiyal miyokart nekrozu/stunning (geçici düşük EF!) ve nörojenik pulmoner ödem (kapiller basınç patlaması!) oluşur. Bu fırtına geçicidir; uzun etkili antihipertansif verilmesi hemen ardından başlayan vazoplejiyi ölümcül derinleştirir!',
    'Faz 2 — Sempatik Çöküş, Hipotermi & Endokrin Fırtına: Beyin sapı ölümü tamamlandığında sempatik tonus sıfırlanır (derin vazopleji ve vagal çekirdek ölümü → Atropine yanıtsız bradikardi!). Hipotalamus ölümüyle poikilotermi (hızlı hipotermi → aritmi ve koagülopati!), arka hipofiz ölümüyle %65–80 Santral Diabetes Insipidus (ADH eksikliği → saatte > 300–500 mL dilüe poliüri, hipovolemi, hipokalemi, hipomagnezemi ve karaciğer greftini öldüren ağır hipernatremi!), ön hipofiz yetmezliği (kortizol ve T3/T4 düşüşü) ile insülin direnci gelişir.',
    'Sistemik İnflamasyon & Koagülopati (DİK): Nekrotik beyin dokusundan dolaşıma salınan doku tromboplastini ve proinflamatuvar sitokinler (IL-6, TNF-α) akciğer/kalp/böbrek greft hasarına ve dissemine intravasküler koagülasyona (DİK) yol açar → erken yüksek doz IV Metilprednizolon (15 mg/kg) inflamasyonu baskılayıp akciğer ve çoklu organ kullanım oranını anlamlı artırır!',
    'Spinal Refleksler ve Lazarus İşareti (Medulla Spinalis Sağlamdır!): Beyin ölümü tanısında serebral/beyin sapı yanıtı yoktur ancak sağlam medulla spinalis ve sempatik zincir, hem muayenede (triple fleksiyon, kolları göğüste kavuşturma = Lazarus işareti!) hem de organ alımı insizyonunda şiddetli kas hareketleri ve refleks hipertansiyon/taşikardi üretebilir — bu durum kesinlikle bilinç veya ağrı algısı anlamına gelmez!',
  ],
  severityClassification: {
    title: 'Beyin Ölümü ve Organ Donörü Sürecinin 3 Klinik Aşaması',
    rows: [
      {
        stage: 'Aşama 1 — Beyin Ölümü Tanı & Yasal Belgelendirme (AAN 2023 + T.C. Yönetmeliği)',
        criteria:
          'Geri dönüşsüz beyin hasarı kanıtı; hipotermi (< 36 °C), şok, ağır metabolik bozukluk ve sedatif/NMB (TOF 4/4!) dışlanmış; GKS 3 + beyin sapı refleksleri yok + pozitif Apne Testi (PaCO₂ ≥ 60 & Δ ≥ 20 mmHg).',
        anestheticImplication:
          'Türkiye mevzuatı gereği 2 uzman hekim (1 Nöroloji veya Beyin Cerrahisi + 1 Anesteziyoloji ve Reanimasyon / Yoğun Bakım Uzmanı) imzasıyla tutanak düzenlenir; apne testi tolere edilemezse destekleyici test (TCD, BT anjiyo, serebral anjiyo, SPECT) yapılır.',
      },
      {
        stage: 'Aşama 2 — YBÜ Donör Organ Resüsitasyonu (“100’ler Kuralı” & 4’lü Hormon Paketi)',
        criteria:
          'Aile onayı ve organ koordinasyonu sonrası organ alımına kadar geçen kritik saatler; vazopleji, santral DI, hipotermi, akciğer ödemi ve düşük EF yönetimi.',
        anestheticImplication:
          'Vazopresin (1. basamak!) + düşük doz Noradrenalin, DDAVP + serbest suyla Na⁺ < 150–155, Metilprednizolon 15 mg/kg, İnsülin, EF < %45’te T3/T4, akciğer koruyucu ventilasyon (TV 6–8, PEEP 8–10, CVP 4–8) ve aktif ısıtma!',
      },
      {
        stage: 'Aşama 3 — Ameliyathanede Çoklu Organ Alımı (Multi-Organ Procurement · ASA VI)',
        criteria:
          'Kalp, akciğer, karaciğer, pankreas, böbrek ve kornea çıkarımı için ameliyathaneye transfer ve cerrahi diseksiyon süreci.',
        anestheticImplication:
          'Rokuronyum/Sisatrakuryum (spinal hareketleri durdur!) + düşük doz Sevofluran/Esmolol/Nikardipin (spinal refleks HT!), arter hattı + SVK + kan hazırlığı, kros-klemp öncesi tam doz IV Heparin (300–400 Ü/kg) ve akciğer son şişirme protokolü!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Beyin Ölümü Tanı Ön Koşulları & Apne Testi Güvenliği (Türkiye Yönetmeliği & AAN 2023)',
      content:
        'Tanı öncesi sıcaklık ≥ 36 °C, SKB ≥ 100 mmHg (MAP ≥ 60), ağır elektrolit/asit-baz/endokrin bozukluk ve rezidüel sedatif/opioid/kas gevşetici (mutlaka TOF 4/4!) dışlanır. Apne testi öncesi 10 dk FiO₂ 1,0 ile preoksijenasyon (PaO₂ > 200, PaCO₂ 35–45) yapılır, ventilatör ayrılıp trakea içine 4–6 L/dk O₂ (veya CPAP valfi — akciğer donöründe atelektaziyi önler!) verilir; PaCO₂ ≥ 60 mmHg ve bazale göre ≥ 20 mmHg artışta solunum yoksa test pozitiftir. Hipotansiyon/desatürasyonda test durdurulup destekleyici teste geçilir.',
    },
    {
      number: 2,
      title: '1. Basamak Vazopresör = VAZOPRESİN + 4’lü Hormon Replasmanı (Katekolamini Kısıtla!)',
      content:
        'Beyin ölümü sonrası vazoplejide yüksek doz Noradrenalin/Adrenalin/Dopamin (> 10 mcg/kg/dk) kalp greftinde miyokart nekrozuna ve reddine yol açar! Arjinin Vazopresin infüzyonu (0,01–0,04 Ü/dk) hem V₁ reseptörüyle vazoplejiyi düzeltir hem V₂ reseptörüyle santral DI’yı tedavi eder. Ek olarak IV Metilprednizolon (15 mg/kg), İnsülin infüzyonu (glukoz 110–180) ve hemodinamik instabilite veya EF < %45 kalp donöründe Tiroid hormonu (T3 veya IV T4) uygulanır.',
    },
    {
      number: 3,
      title: 'Santral Diabetes Insipidus (%65–80) & Karaciğer Grefti İçin Na⁺ < 150–155 mEq/L Kuralı!',
      content:
        'İdrar çıkışı > 3–4 mL/kg/sa (> 250–300 mL/sa), idrar dansitesi < 1,005 ve yükselen serum Na⁺ santral DI tanısıdır! Hipernatremi (özellikle Na⁺ > 155 mEq/L) karaciğer greftinde osmotik hepatosit hasarı ve primer greft yetmezliği yapar! Vazopresin infüzyonu ve/veya IV Desmopressin (DDAVP 1–4 mcg, 6–8 saatte bir) + hipotonik sıvı (%5 Dekstroz veya %0,45 NaCl) + K⁺/Mg²⁺/PO₄³⁻ replasmanıyla Na⁺ < 150 mEq/L’ye indirilir.',
    },
    {
      number: 4,
      title: 'Akciğer Koruyucu Strateji (En Kırılgan Greft!): TV 6–8 mL/kg + PEEP 8–10 + Kısıtlı Sıvı (CVP 4–8)!',
      content:
        'Akciğer donöründe en sık red nedeni nörojenik/hidrostatik akciğer ödemi ve atelektazidir! TV 6–8 mL/kg IBW, PEEP 8–10 cmH₂O, Pplato < 30 cmH₂O, SpO₂ ≥ %95 sağlayan en düşük FiO₂, kapalı sistem aspirasyon, apne testi sonrası nazik recruitment manevrası ve hedefe yönelik kısıtlı sıvı (CVP 4–8 mmHg, dengeli kristalloid — nişasta/HES böbrek grefti için MUTLAK ✕!) uygulanır.',
    },
    {
      number: 5,
      title: 'Ameliyathanede (ASA VI): Spinal Refleksleri Kas Gevşeticiyle, Otonom HT’yi Sevofluran/Esmolol ile Yönet!',
      content:
        'Donörde bilinç ve ağrı algısı yoktur ancak sternotomi/laparotomi sırasında sağlam medulla spinalisten şiddetli Lazarus/çekme hareketleri ve SKB > 180–200 mmHg refleks hipertansiyon gelişir! Ameliyat başında uzun etkili non-depolarizan kas gevşetici (Rokuronyum/Sisatrakuryum) ve refleks HT/taşikardi için düşük doz Sevofluran (ek olarak organ iskemik önkoşullaması sağlar!) veya kısa etkili Esmolol/Nikardipin/Fentanil kullanılır.',
    },
    {
      number: 6,
      title: 'ATROPİN YANITSIZDIR! & Aortik Kros-Klemp Zaman Çizelgesi (Heparin 300–400 Ü/kg!)',
      content:
        'Vagal çekirdek işlevsiz olduğundan bradikardide Atropin KESİNLİKLE etki etmez → doğrudan Epinefrin, İzoproterenol, Dopamin veya geçici pacing kullanılır! Ameliyat sırasında geniş kan erişimi, aktif ısıtma (> 35–36 °C) ve cross-match kan ürünleri hazır tutulur; aortik kros-klemp öncesi cerrahi ekibin komutuyla tam doz IV Heparin (300–400 Ü/kg — santral/güvenilir hattan verilip 3–5 dk beklenir!) yapılır. Kros-klemp anında ventilatör, infüzyonlar ve monitörler durdurulur (akciğer alınıyorsa cerrahın istediği %50 FiO₂ ve ~15–20 cmH₂O şişirme/tüp çekme protokolü uygulanır!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Perfüzyon (“100’ler Kuralı”)',
      direction: 'stable',
      target: 'SKB ≥ 100 mmHg · MAP 65–80 mmHg · Kalp Hızı 60–100/dk · CVP 4–8 mmHg (Akciğer!)',
      rationale: 'Organ perfüzyonunu korurken (MAP ≥ 65) aşırı sıvı yüklenmesiyle akciğer greft ödemini (CVP > 8–10) önler.',
    },
    {
      parameter: 'Oksijenasyon & Akciğer Koruyucu Ventilasyon',
      direction: 'stable',
      target: 'PaO₂ ≥ 100 mmHg (En düşük FiO₂) · TV 6–8 mL/kg IBW · PEEP 8–10 · Pplato < 30 · pH 7,35–7,45',
      rationale: 'Akciğer donör oranını ve alıcıda primer greft disfonksiyonu (PGD) korumasını iki katına çıkarır.',
    },
    {
      parameter: 'İdrar Çıkışı, Sodyum (Karaciğer!) & Elektrolitler',
      direction: 'stable',
      target: 'İdrar 1–3 mL/kg/sa (≥ 100 mL/sa, DI’da < 250 mL/sa) · Na⁺ < 150–155 mEq/L · K⁺ 3,8–4,8',
      rationale: 'Na⁺ > 155 mEq/L karaciğer greft kaybına; DI kaynaklı hipokalemi/hipomagnezemi ise malign aritmilere yol açar.',
    },
    {
      parameter: 'Hemoglobin, Glukoz & Vücut Sıcaklığı',
      direction: 'stable',
      target: 'Hb ≥ 8–10 g/dL · Glukoz 110–180 mg/dL · Çekirdek Sıcaklık 36,0–37,0 °C',
      rationale: 'Hipotermi aritmi/DİK, ağır anemi organ hipoksisi, hiperglisemi ise ozmotik diürez ve greft hasarı yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Atropin (Beyin Ölümünde Bradikardi Tedavisi İçin)',
        detail: 'Medüller vagal çekirdek ölü olduğu için parasempatik tonus yoktur → Atropin kalp hızını KESİNLİKLE artırmaz ve kritik zaman kaybettirir!',
        alternative: 'Doğrudan β₁-agonist (İzoproterenol, Epinefrin veya Dopamin) ya da transkütan/transvenöz pacing',
      },
      {
        agent: 'Hidroksietil Nişasta (HES) Kolloidleri & Nefrotoksik Ajanlar (Aminoglikozid / NSAİİ / Gereksiz Kontrast)',
        detail: 'HES böbrek tübüler nekrozu yaparak böbrek greftinde gecikmiş greft fonksiyonunu (DGF) belirgin artırır!',
        alternative: 'Dengeli izotonik kristalloidler (veya hipernatremide hipotonik %5 Dekstroz / %0,45 NaCl) + gerekirse Albümin',
      },
      {
        agent: 'Otonom Fırtınada Uzun Etkili Antihipertansifler & Vazoplejide Yüksek Doz Saf Katekolamin Monoterapisi',
        detail: 'Uzun etkili antihipertansifler fırtına bitince derin şok yapar; yüksek doz Noradrenalin/Adrenalin ise kalp greftinde miyokart nekrozu oluşturur.',
        alternative: 'Fırtınada kısa etkili Esmolol/Nikardipin; vazoplejide 1. basamak Vazopresin + düşük doz Noradrenalin + hormon paketi',
      },
    ],
    caution: [
      {
        agent: 'Aşırı Kristalloid Yüklenmesi (Özellikle Akciğer Donöründe!)',
        detail: 'CVP > 8–10 mmHg pozitif sıvı dengesi pulmoner ödem oluşturarak akciğer greftinin reddedilmesine neden olur.',
        alternative: 'Vazopresin ile erken vazopleji kontrolü, dinamik sıvı yanıtı ve CVP 4–8 mmHg hedefi',
      },
      {
        agent: 'Yüksek Doz Volatil Anestezikler (> 1–1,5 MAC) ve Yüksek Doz Opioidler',
        detail: 'Bilinç zaten yoktur; yüksek doz volatil/propofol vazoplejiyi derinleştirip donör organ perfüzyonunu bozar.',
        alternative: 'Kas gevşetici (Rokuronyum) + yalnızca refleks HT olduğunda düşük doz (0,5–0,8 MAC) Sevofluran veya Esmolol/Nikardipin',
      },
    ],
    preferred: [
      {
        agent: 'Arjinin Vazopresin (0,01–0,04 Ü/dk) + Desmopressin / DDAVP (1–4 mcg IV — İzole DI’da)',
        detail: 'Hem vazoplejiyi hem santral DI’yı tedavi ederek katekolamin ihtiyacını düşürür ve çoklu organ sağkalımını artırır.',
      },
      {
        agent: 'IV Metilprednizolon (15 mg/kg) + İnsülin İnfüzyonu + T3 / Levotiroksin (Düşük EF / İnstabil Donörde)',
        detail: '4’lü hormon paketi sitokin fırtınasını, akciğer ödemini ve miyokart stunning’i belirgin azaltır.',
      },
      {
        agent: 'Rokuronyum / Sisatrakuryum + Düşük Doz Sevofluran + Kros-Klemp Öncesi IV Heparin (300–400 Ü/kg)',
        detail: 'Spinal hareketleri/otonom HT’yi önler, iskemik önkoşullama sağlar ve kros-klemp öncesi organ mikrotrombüsünü engeller!',
      },
    ],
  },
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Yasal beyin ölümü tutanağının (Türkiye mevzuatı: 2 uzman hekim imzası — Nöroloji/Beyin Cerrahisi + Anestezi/YBÜ), aile bağış onayının ve alınacak organ listesinin (kalp, akciğer, karaciğer, böbrek, pankreas, kornea) eksiksiz olduğu teyit edilir.',
        'Mevcut vazopresör/hormon infüzyonları, son idrar çıkışı (DI?), sıcaklık, EKO (kalp EF), bronkoskopi/PaO₂/FiO₂ (akciğer) ve kan grubu doğrulanır.',
      ],
      diagnosticsAndLabs: [
        'Güncel arter kan gazı (PaO₂/FiO₂, pH, laktat), serum Na⁺ (< 150–155!), K⁺, Mg²⁺, Ca²⁺, PO₄³⁻, tam kan (Hb, trombosit), INR/aPTT/fibrinojen (DİK!), KCFT, kreatinin, troponin ve çapraz karşılaştırılmış eritrosit/TDP hazır bulundurulur.',
      ],
      optimizationAndConsults: [
        'YBÜ’den ameliyathaneye transferde oksijenasyon (PEEP valfli ventilatör — recruitment kaybı ✕!), Vazopresin/hormon infüzyonları ve sıcaklık kesintisiz sürdürülür.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'ASA VI donörde amaç bilinç kaybı değil, spinal refleks hareketlerinin engellenmesi (Rokuronyum/Sisatrakuryum) ve spinal sempatik hipertansiyonun kontrolü (düşük doz Sevofluran 0,5–0,8 MAC veya Esmolol/Nikardipin/Fentanil) ile maksimum organ perfüzyonudur!',
      ],
      monitoringAndAccess: [
        'İnvaziv arter hattı (tercihen sağ/sol radyal — kalp/torasik diseksiyonda innominat/subklavyen basısı olabileceğinden cerrahi ekiple teyit!), SVK (CVP 4–8 ve vazoaktif infüzyon!), 2 adet geniş çaplı periferik IV hat (ani diseksiyon kanaması için!), 5-derivasyon EKG, çekirdek sıcaklık probu ve saatlik idrar ölçümü.',
      ],
      airwayManagement: [
        'Mevcut ETT kaf basıncı ve derinliği doğrulanır; akciğer donöründe kapalı sistem aspirasyon ve gerekirse cerrahi ekiple fiberoptik bronkoskopi (sekresyon temizliği) desteklenir.',
      ],
      inductionAndMaintenance: [
        'İnsizyon öncesi Rokuronyum (0,6–1 mg/kg) + düşük doz Sevofluran (veya Esmolol/Fentanil); Vazopresin (0,01–0,04 Ü/dk), düşük doz Noradrenalin, insülin, steroid ve aktif ısıtıcı battaniye/37 °C sıvı ısıtıcı sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu ventilasyon (TV 6–8 mL/kg IBW, PEEP 8–10, Pplato < 30, en düşük FiO₂); normokapni (PaCO₂ 35–45), sıcaklık ≥ 36 °C ve cerrahi kanama kaybına göre dengeli kristalloid/eritrosit replasmanı (CVP 4–8, HES ✕!).',
      ],
      emergenceAndExtubation: [
        'AORTİK KROS-KLEMP PROTOKOLÜ: (1) Cerrahi ekibin kesin komutuyla tam doz IV Heparin (300–400 Ü/kg — güvenilir santral hattan verilip 3–5 dk dolaşması beklenir, yüksek sesle teyit edilir!); (2) Akciğer alınacaksa cerrahın istediği anda recruitment/nazik şişirme (%50 FiO₂, ~15–20 cmH₂O) ve trakea stapler öncesi ETT geri çekilir; (3) Kros-klemp ve kardiyopleji/perfüzyon başlangıcıyla tüm vazoaktif infüzyonlar, ventilatör ve monitörler saygılı biçimde kapatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'brain-death-turkey-aan-checklist',
      title: 'Beyin Ölümü Tanı & Apne Testi Kontrol Listesi (AAN 2023 + T.C. Yönetmeliği)',
      badge: 'Tanı & Yasal',
      tone: 'indigo',
      items: [
        '1. Ön Koşullar (Hepsi Sağlanmalı): Geri dönüşsüz beyin hasarı nörogörüntülemeyle kanıtlı · Sıcaklık ≥ 36 °C · SKB ≥ 100 mmHg (MAP ≥ 60) · Ağır elektrolit/asit-baz/glukoz/endokrin bozukluk yok · Sedatif/opioid/kas gevşetici arınmış (TOF 4/4!).',
        '2. Klinik Muayene: GKS 3 (ağrıya serebral yanıt yok — spinal refleksler & Lazarus işareti dışlamaz!) + tüm beyin sapı refleksleri (pupil ışık, kornea, okülosefalik, okülovestibüler/soğuk kalorik, öğürme, öksürük) kesin olarak YOK.',
        '3. Apne Testi: 10 dk FiO₂ 1,0 (PaO₂ > 200, PaCO₂ 35–45) → ventilatörden ayırıp 4–6 L/dk O₂ (veya CPAP valfi) ile PaCO₂ ≥ 60 mmHg ve bazalden ≥ 20 mmHg artışta solunum hareketi yok! Hipotansiyon/desatürasyon gelişirse testi durdurup destekleyici teste (TCD, BT anjiyo, 4-damar anjiyo, SPECT) geç.',
        '4. Türkiye Yasal Prosedürü: 1 Nöroloji veya Beyin Cerrahisi Uzmanı + 1 Anesteziyoloji ve Reanimasyon veya Yoğun Bakım Uzmanı (2 hekim!) tarafından ortak muayene, yasal bekleme/destekleyici test kuralı ve tutanak imzası.',
      ],
    },
    {
      id: 'organ-specific-donor-targets',
      title: 'Organ Bazlı Çelişen Hedeflerin Dengelenmesi (Akciğer vs Karaciğer vs Kalp vs Böbrek)',
      badge: 'Organ Koruma',
      tone: 'teal',
      items: [
        'Akciğer (En Kırılgan!): Kısıtlı sıvı (CVP 4–8 mmHg), TV 6–8 mL/kg IBW, PEEP 8–10 cmH₂O, Pplato < 30, en düşük FiO₂, erken Metilprednizolon 15 mg/kg, kapalı aspirasyon ve nazik recruitment!',
        'Kalp: Yüksek doz katekolaminlerden (miyokart nekrozu!) kaçın → 1. basamak Vazopresin! EF < %45 veya instabilitede T3/T4 + Metilprednizolon (otonom fırtına stunning’i 24–48 saatte düzelebilir — erken reddetme!).',
        'Karaciğer: Na⁺ < 150–155 mEq/L hayati önem taşır (DDAVP + serbest suyla hızla düzelt!), hipoksi/şok ve yüksek CVP hepatik konjesyonundan kaçın!',
        'Böbrek: MAP ≥ 65–70 mmHg, idrar çıkışı 1–3 mL/kg/sa, HES kolloidleri ve tüm nefrotoksik ajanlar MUTLAK ✕!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Organ Donöründe İntraoperatif Atropine Yanıtsız Bradikardi / Arrest veya Dirençli Vazopleji & Masif DI Krizi',
    subtitle: 'Kros-Klempe Kadar Organ Canlılığını Kurtarma Protokolü',
    triggers: [
      'Ağır vazopleji, cerrahi diseksiyon kanaması, derin hipotermi (< 34–35 °C) veya elektrolit kaybı (K⁺/Mg²⁺ ↓)',
      'Tedavisiz santral Diabetes Insipidus (hipovolemik şok + Na⁺ > 160 mEq/L)',
    ],
    recognition: [
      'İlerleyici sinüs bradikardisi (< 45–50/dk), nodal ritim, VT/VF veya nabızsız elektriksel aktivite (PEA)',
      'Yüksek doz vazopresöre rağmen MAP < 55–60 mmHg ve saatte > 400–500 mL açık renkli idrarla hızla yükselen serum Na⁺',
    ],
    immediateSteps: [
      '1. BRADİKARDİ / ARRESTTE ATROPİNLE ZAMAN KAYBETME!: Atropin beyin ölümünde KESİNLİKLE çalışmaz! Şiddetli bradikardide hemen IV Epinefrin (10–50 mcg bolus → infüzyon), İzoproterenol veya transkütan/epikardiyal pacing başlat; arrestte cerrahi ekiple derhal yüksek kaliteli KPR + ACLS (veya hızlı acil kros-klemp / perfüzyon!) uygula!',
      '2. DİRENÇLİ VAZOPLEJİDE: Anestezik gazı (Sevofluran) kapat, cerrahi kanama/IVC basısını kontrol et, Vazopresin infüzyonunu (0,04 Ü/dk) + Noradrenalini optimize et, IV Metilprednizolon (15 mg/kg) / Hidrokortizon 100 mg + Tiroid hormonu (IV T4) ver ve hipotermiyi (< 35 °C) agresif ısıt!',
      '3. MASİF DI & HİPERNATREMİ KRİZİNDE (Na⁺ > 155 mEq/L): Derhal IV Desmopressin (DDAVP 2–4 mcg) + Vazopresin infüzyonu başlat, idrar kaybını hipotonik sıvı (%5 Dekstroz / %0,45 NaCl — glukoz insülinle kontrol edilerek!) ve K⁺/Mg²⁺ ile yerine koy!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS & Kardiyak Arrest Protokolünü Aç',
  },
  quickChecklist: [
    'Yasal beyin ölümü tutanağı (Türkiye: 2 uzman hekim imzası), aile onayı ve alınacak organ listesi ameliyathanede doğrulandı',
    '1. basamak Vazopresin (0,01–0,04 Ü/dk) + 4’lü hormon paketi (Metilprednizolon 15 mg/kg, DDAVP, İnsülin, düşük EF’de T3/T4) kuruldu',
    '100’ler Kuralı (SKB ≥ 100, PaO₂ ≥ 100, idrar 1–3 mL/kg/sa), karaciğer için Na⁺ < 150–155 mEq/L ve akciğer için TV 6–8 / PEEP 8–10 / CVP 4–8 sağlandı',
    'Spinal refleks/Lazarus hareketleri için Rokuronyum + otonom HT için düşük doz Sevofluran/Esmolol hazırlandı; Atropin’in çalışmayacağı (direkt Epinefrin/İzoproterenol!) teyit edildi',
    'Aktif ısıtma (≥ 36 °C), kan ürünleri, HES/nefrotoksik yasağı ve aortik kros-klemp öncesi tam doz IV Heparin (300–400 Ü/kg) + akciğer şişirme zamanlaması cerrahi ekiple netleştirildi',
  ],
  contextualLinks: [
    {
      label: 'Akciğer Nakli Sonrası Hasta (Greft Koruması & Alıcı Perspektifi)',
      href: '#arac=comorbidities&sub=post-lung-transplant',
      badge: 'Nakil',
    },
    {
      label: 'Kalp Nakli Sonrası Hasta (Denerve Kalp & Atropin Yanıtsızlığı Benzerliği)',
      href: '#arac=comorbidities&sub=post-heart-transplant',
      badge: 'Nakil',
    },
    {
      label: 'İntrakraniyal Tümörler (Herniasyon & KİBAS Yönetimi)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'ARDS (Akciğer Koruyucu Ventilasyon · TV 6–8 & PEEP)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Solunum',
    },
    {
      label: 'ACLS & Kardiyak Arrest Acil Protokolü',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Vazopresin Protokolü (Beyin Ölümü Donöründe 1. Basamak Vazopresör & DI)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Metilprednizolon Protokolü (15 mg/kg Sitokin Fırtınası & Akciğer Koruması)',
      href: '#tedavi=methylprednisolone',
      badge: 'İlaç',
    },
    {
      label: 'Heparin Protokolü (Aortik Kros-Klemp Öncesi 300–400 Ü/kg)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bozuklukları Protokolü (Santral DI & Na⁺ < 155 Karaciğer Koruması)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Otonom Fırtına & Spinal Refleks HT Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Greer DM, Kirschen MP, Lewis A, et al. Pediatric and Adult Brain Death/Death by Neurologic Criteria Consensus Guideline: Report of the AAN Guidelines Subcommittee, AAP, CNS, and SCCM. Neurology. 2023;101(24):1112-1132.',
      type: 'guideline',
      note: 'Güncel beyin ölümü tanı ön koşulları (≥ 36 °C, SKB ≥ 100, TOF), apne testi, spinal refleksler ve destekleyici test kriterleri.',
    },
    {
      citation:
        'Kotloff RM, Blosser S, Fulda GJ, et al. Management of the Potential Organ Donor in the ICU: Society of Critical Care Medicine / ACCP / AOPO Consensus Statement. Crit Care Med. 2015;43(6):1291-1325 & Mascia L, et al. JAMA. 2010 (Lung-Protective Donor Ventilation RCT).',
      type: 'guideline',
      note: '100’ler Kuralı, 1. basamak Vazopresin, 4’lü hormon paketi, Na⁺ < 155 karaciğer koruması ve akciğer koruyucu donör ventilasyonu RKÇ’si.',
    },
    {
      citation:
        'T.C. Sağlık Bakanlığı Organ ve Doku Nakli Hizmetleri Yönetmeliği (Beyin Ölümü Kriterleri) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Brain Death & Organ Donation.',
      type: 'textbook',
      note: 'Türkiye’de 2 uzman hekim onayı (Nöroloji/Beyin Cerrahisi + Anestezi/YBÜ), ASA VI ameliyathane yönetimi, Atropin yanıtsızlığı ve kros-klemp Heparin protokolü.',
    },
  ],
};
