import { ComorbidityDefinition } from '../../types/comorbidities';

export const vonHippelLindau: ComorbidityDefinition = {
  id: 'von-hippel-lindau',
  name: 'Von Hippel-Lindau Hastalığı — VHL (Gizli Feokromositoma, SSS/Spinal Hemanjiyoblastom, RCC, Polisitemi & Belzutifan)',
  englishName:
    'Von Hippel-Lindau Disease (VHL — ORPHA:892) — Occult Pheochromocytoma Screening & α-Blockade Mandate, Cerebellar/Spinal Hemangioblastoma Neuraxial Ban, Obstetric Risks, RCC / CKD & Paraneoplastic Polycythemia (EPO ↑), Retinal Hemangioma & Belzutifan (HIF-2α Inhibitor) Anemia/Hypoxia Traps',
  shortCode: 'Von Hippel-Lindau (VHL)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['endokrin_metabolik', 'renal_elektrolit', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:892',
  aliases: [
    'Von Hippel-Lindau',
    'Von Hippel-Lindau Hastalığı',
    'Von Hippel-Lindau Sendromu',
    'Von Hippel-Lindau Disease',
    'VHL',
    'Lindau Hastalığı',
    'ORPHA:892',
    'Serebellar Hemanjiyoblastom',
    'Spinal Hemanjiyoblastom',
    'Retinal Anjiyom',
    'Belzutifan',
  ],
  tags: [
    { label: 'ORPHA:892 · 1. Kural: Her Cerrahi Öncesi GİZLİ FEOKROMOSİTOMA Dışla (Plazma Metanefrin!)', tone: 'rose' },
    { label: 'Güncel Beyin + Tüm Spinal MRG Olmadan Nöroaksiyel MUTLAK ✕ (KİBAS & Spinal Hemanjiyoblastom Kanaması!)', tone: 'amber' },
    { label: 'Belzutifan (HIF-2α İnh.): %90 Anemi & %30 Hipoksi (HPV Baskısı!) · EPO Polisitemisi (Tromboz!)', tone: 'indigo' },
    { label: 'RCC / KBH (NSAİİ ✕) · Retinal GİB Koruması · Bilateral Adrenalektomide Stres Steroid · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'VHL Alliance / International Consensus · OrphanAnesthesia (ORPHA:892) · Stoelting’s 8e',
  summary:
    'Von Hippel-Lindau Hastalığı (VHL — ORPHA:892), 3p25’teki VHL tümör baskılayıcı gen mutasyonuyla HIF-1α/HIF-2α birikimine ve çoklu organlarda aşırı vasküler tümörlere yol açan otozomal dominant bir sendromdur (serebellar/beyin sapı/spinal hemanjiyoblastom, retinal hemanjiyoblastom, berrak hücreli renal hücreli karsinom [RCC], feokromositoma/paraganglioma, pankreatik kist/pNET ve endolenfatik kese tümörü [ELST]). Non-nöroşirürjik, ürolojik, oftalmik veya obstetrik cerrahiye gelen VHL hastasında altı anestezi kuralı yaşam kurtarır: (1) Gizli Feokromositoma kuralı (%10–25 · sıklıkla bilateral ve normetanefrin baskın!): Her elektif ameliyat ve doğum öncesi plazma/24 saatlik idrar metanefrinleri MUTLAKA taranır — feokromositoma varsa önce 7–14 gün α-blokaj (Doksazosin/Fenoksibenzamin) + sıvı yüklemesi yapılmadan cerrahiye alınmaz (Metoklopramid, Ketamin, Efedrin, α-blokajsız β-bloker MUTLAK ✕!); (2) Nöroaksiyel kuralı: Güncel kontrastlı Beyin + Tüm Spinal MRG ile posterior fossa KİBAS ve spinal hemanjiyoblastom dışlanmadan SPİNAL / EPİDURAL ANESTEZİ MUTLAK ✕ (herniasyon veya spinal hematom/parapleji!); (3) Bilateral adrenalektomi geçiren VHL hastasında primer adrenal yetmezlik → perioperatif stres doz IV Hidrokortizon; (4) RCC/çoklu nefrektomi KBH (NSAİİ/nefrotoksikler ✕) ve ektopik EPO’ya bağlı sekonder polisitemi (hiperviskozite/tromboz → övolemi + VTE profilaksisi!); (5) Retinal hemanjiyoblastomda HT piki, öksürük ve pron göz basısı körlük/dekolman yapar; (6) Modern hedefe yönelik tedavi Belzutifan (HIF-2α inhibitörü) kullananlarda ~%90 anemi ve ~%30 hipoksi (HPV baskılanması!) perioperatif olarak öngörülür.',
  redFlagBanner: {
    title: 'VON HİPPEL-LİNDAU (VHL — ORPHA:892) 5 MUTLAK ANESTEZİ TUZAĞI — GİZLİ FEOKROMOSİTOMA, SPİNAL / SEREBELLAR HEMANJİYOBLASTOMDA NÖROAKSİYEL, BELZUTİFAN HİPOKSİ / ANEMİSİ, RETİNAL KANAMA VE BİLATERAL ADRENAL YETMEZLİK',
    message:
      '1) GİZLİ FEOKROMOSİTOMA (%10–25): HER ELEKTİF CERRAHİ & DOĞUM ÖNCESİ PLAZMA SERBEST METANEFRİN / NORMETANEFRİN ZORUNLU! TANISIZ FEOKROMOSİTOMADA METOKLOPRAMİD, DROPERİDOL, KETAMİN, EFEDRİN VE α-BLOKAJSIZ β-BLOKER ÖLÜMCÜL KATEKOLAMİN FIRTINASI YAPAR → ÖNCE 7–14 GÜN α-BLOKAJ! 2) NÖROAKSİYEL YASAĞI: GÜNCEL BEYİN + TÜM SPİNAL MRG İLE SEREBELLAR KİBAS VE SPİNAL HEMANJİYOBLASTOM DIŞLANMADAN SPİNAL / EPİDURAL MUTLAK ✕ (HERNİASYON VEYA DOĞRUDAN HEMANJİYOBLASTOM YIRTILMASI → PARAPLEJİ!). 3) BELZUTİFAN (HIF-2α İNHİBİTÖRÜ): ~%90 ANEMİ & ~%30 HİPOKSİ (HİPOKSİK PULMONER VAZOKONSTRİKSİYON BASKILANMASI!) → PREOP Hb/SpO₂ KONTROLÜ & YÜKSEK FiO₂ HAZIRLIĞI! 4) BİLATERAL ADRENALEKTOMİ ÖYKÜSÜ = ÖMÜR BOYU ADRENAL YETMEZLİK → STRES DOZ IV HİDROKORTİZON! 5) RETİNAL ANJİYOM (HT PİKİ / GİB ↑ / PRON BASI = KÖRLÜK!), RCC KBH (NSAİİ ✕) & SPİNAL MİYELOPATİDE SÜKSİNİLKOLİN ✕!',
  },
  cockpitHighlights: [
    {
      label: '1. Öncelik: Feokromositoma',
      value: 'Plazma Metanefrin Zorunlu!',
      detail: 'VHL feosu sıklıkla bilateral, asemptomatik ve noradrenalin baskındır! Pozitifse 7–14 gün α-blokaj şart (Metoklopramid/Ketamin ✕!).',
      tone: 'rose',
    },
    {
      label: 'SSS & Spinal Hemanjiyoblastom',
      value: 'MRG Olmadan Nöroaksiyel ✕!',
      detail: 'Posterior fossa KİBAS (herniasyon!) ve spinal hemanjiyoblastom (iğneyle rüptür → parapleji!) MRG ile dışlanmadan spinal/epidural ✕!',
      tone: 'amber',
    },
    {
      label: 'Belzutifan & EPO Polisitemisi',
      value: 'HIF-2α: Anemi / Hipoksi · EPO ↑',
      detail: 'Belzutifan ~%90 anemi + ~%30 hipoksi (HPV baskısı!) yapar; tedavisiz tümörlerde ise ektopik EPO polisitemisi (tromboz!) görülür!',
      tone: 'indigo',
    },
    {
      label: 'RCC / KBH, Retina & Adrenal',
      value: 'NSAİİ ✕ · GİB Koru · Steroid',
      detail: 'Çoklu parsiyel nefrektomi KBH (renal doz!), retinal hemanjiyoblastomda HT/öksürük ✕, bilateral adrenalektomide IV Hidrokortizon!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'VHL Gen Mutasyonu (3p25) & HIF-1α / HIF-2α Birikimi: Normalde normokside HIF-α proteinini parçalayan VHL proteini işlevsiz kalınca, hücreler sürekli “yalancı hipoksi” yanıtı verir; VEGF, PDGF ve Eritropoietin (EPO) aşırı üretilir. Sonuçta santral sinir sisteminde, retinada, böbreklerde, adrenallerde ve pankreasta çoklu aşırı vasküler tümörler gelişir.',
    'VHL Tip 1 vs Tip 2 & Gizli Feokromositoma (Normetanefrin Baskın): VHL Tip 2 (2A, 2B, 2C) yüksek feokromositoma/paraganglioma riskiyle karakterizedir (ancak genetik tip 1 denilen olgularda bile feokromositoma dışlanmalıdır!). VHL feokromositomaları sıklıkla genç yaşta, bilateral, ekstra-adrenal ve noradrenalin (normetanefrin) baskındır — sessiz seyredip indüksiyonda katastrofik hipertansif kriz yapabilir!',
    'SSS & Spinal Hemanjiyoblastomlar (%60–80): En sık serebellum (%40–70), beyin sapı (%10–25) ve omurilikte (%15–50; sıklıkla siringomiyeliyle birlikte!) yerleşirler. Kistik büyüme ile obstrüktif hidrosefali/KİBAS oluştururlar; spinal kanal içindeki lezyonlar aşırı vasküler olduğundan nöroaksiyel iğne temasıyla ani spinal hematom ve kalıcı paraplejiye yol açarlar.',
    'RCC, Ektopik EPO Polisitemisi & Modern Belzutifan (HIF-2α İnhibitörü) Çift Ucu: Berrak hücreli RCC (%25–60) ve tekrarlayan parsiyel nefrektomiler kronik böbrek hastalığı oluşturur. Tedavisiz RCC/hemanjiyoblastomlar ektopik EPO ile polisitemi (Hkt > %55 → tromboz!) yaparken, modern HIF-2α inhibitörü Belzutifan kullanan hastalarda tam tersine ~%90 anemi (EPO baskısı) ve ~%30 hipoksi (hipoksik pulmoner vazokonstriksiyon [HPV] ve karotis kemoreseptör yanıtı baskılanması!) görülür.',
  ],
  severityClassification: {
    title: 'Von Hippel-Lindau Hastalığı — Baskın Tümör Yüküne Göre Preoperatif Triyaj',
    rows: [
      {
        stage: 'Fenotip 1 — Aktif / Dışlanmamış Feokromositoma veya Paraganglioma (VHL Tip 2A/2B/2C)',
        criteria:
          'Yüksek plazma/idrar normetanefrin veya metanefrin, adrenal/ekstra-adrenal kitle veya son 12 ayda taranmamış VHL hastası.',
        anestheticImplication:
          'TÜM ELEKTİF NON-ACİL CERRAHİLERİ MUTLAK ERTELE! Önce 7–14 gün α-blokaj (Doksazosin/Fenoksibenzamin) + sıvı/tuz yüklemesi + Roizen hedefleri ve öncelikli feokromositoma yönetimi (Feokromositoma kartıyla birlikte)!',
      },
      {
        stage: 'Fenotip 2 — Aktif Serebellar / Beyin Sapı veya Spinal Hemanjiyoblastom (KİBAS / Siringomiyeli)',
        criteria:
          'Posterior fossa kitle etkisi, hidrosefali, ataksi, bulber bulgular veya torakolomber spinal hemanjiyoblastom.',
        anestheticImplication:
          'SPİNAL / EPİDURAL ANESTEZİ MUTLAK ✕! Spinal miyelopati/siringomiyeli varsa Süksinilkolin ✕! Propofol TIVA, normokapni, HT piki sıfırlama (tümör kanaması!) ve nötr boyun pozisyonu!',
      },
      {
        stage: 'Fenotip 3 — Renal RCC / Çoklu Nefrektomi KBH, Bilateral Adrenalektomi veya Belzutifan Tedavisi',
        criteria:
          'Azalmış GFR, bilateral adrenalektomi (adrenal yetmezlik), polisitemi (EPO ↑) veya Belzutifan kaynaklı anemi/hipoksi.',
        anestheticImplication:
          'Bilateral adrenalektomide stres doz IV Hidrokortizon! KBH’de NSAİİ/nefrotoksik ✕; Belzutifanda preop Hb/SpO₂ + yüksek FiO₂/kan hazırlığı; polisitemide övolemik hidrasyon + VTE profilaksisi!',
      },
      {
        stage: 'Fenotip 4 — Tam Taranmış Stabil VHL (Feokromositoma Negatif · KİBAS & Lomber Spinal Lezyon Yok)',
        criteria:
          'Son 6–12 ayda normal plazma metanefrin, güncel MRG’de KİBAS/lomber hemanjiyoblastom yok, GFR ve retinal durum stabil.',
        anestheticImplication:
          'Elektif cerrahiye alınır: yine de HT pikinden (retinal anjiyom / okült CNS lezyonu!) kaçınılır; lomber MRG temizse nöroaksiyel bireyselleştirilebilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Her Cerrahi & Doğum Öncesi Gizli Feokromositoma Dışlaması (Plazma Metanefrin!)',
      content:
        'VHL hastalarının %10–25’inde (bazen çocuklukta ve tamamen asemptomatik!) bilateral/normetanefrin-baskın feokromositoma vardır. Güncel plazma serbest metanefrin/normetanefrin sonucu olmadan elektif cerrahiye ASLA başlanmaz! Feokromositoma saptanırsa önce 7–14 gün α-blokaj + volüm ekspansiyonu yapılır ve Metoklopramid, Droperidol, Ketamin, Efedrin, Desfluran ile α-blokajsız β-blokerler yasaklanır!',
    },
    {
      number: 2,
      title: 'Güncel Kontrastlı Beyin + Tüm Spinal MRG Olmadan Nöroaksiyel Anestezi MUTLAK ✕!',
      content:
        'VHL hastalarının %60–80’inde serebellar/beyin sapı ve %15–50’sinde spinal hemanjiyoblastom bulunur! Posterior fossa KİBAS’ında spinal/epidural herniasyona; lomber/torasik spinal hemanjiyoblastomda ise iğne teması veya basınç değişimi katastrofik spinal hematom ve kalıcı paraplejiye yol açar! Güncel Beyin + Tüm Spinal MRG temiz değilse nöroaksiyel ASLA uygulanmaz!',
    },
    {
      number: 3,
      title: 'Bilateral Adrenalektomi Öyküsü = Ömür Boyu Adrenal Yetmezlik → Perioperatif Stres Doz Hidrokortizon!',
      content:
        'Tekrarlayan bilateral feokromositomalar nedeniyle bilateral adrenalektomi (veya korteks koruyucu cerrahi sonrası yetersiz rezerv) bulunan VHL hastalarında cerrahi stres altında dirençli vazoplejik şok gelişir → indüksiyonda IV 50–100 mg Hidrokortizon ve cerrahi büyüklüğüne göre 24–48 saat idame uygulanır!',
    },
    {
      number: 4,
      title: 'Belzutifan (HIF-2α İnhibitörü) Perioperatif Tuzağı: ~%90 Anemi & ~%30 Hipoksi (HPV Baskılanması!)',
      content:
        'VHL’de RCC, SSS hemanjiyoblastomu ve pNET için kullanılan Belzutifan (Welireg®) EPO üretimini düşürerek belirgin anemiye, ayrıca hipoksik pulmoner vazokonstriksiyonu (HPV) ve karotis cisimciği hipoksi yanıtını baskılayarak perioperatif açıklanamayan desatürasyona (~%30) yol açar! Preop Hb ve bazal SpO₂ doğrulanır; özellikle torasik/tek akciğer ventilasyonunda şant artışı öngörülür ve gerekirse onkolojiyle kısa ara değerlendirilir.',
    },
    {
      number: 5,
      title: 'RCC / Çoklu Nefrektomi KBH & Paraneoplastik EPO Polisitemisi (Hkt > %55 → Tromboz!)',
      content:
        'Tekrarlayan renal tümör cerrahileri renal rezervi azaltır → NSAİİ, aminoglikozid ve kontrast nefrotoksisitesinden kaçınılır; renal güvenli ilaçlar (Fentanil/Remifentanil, Sisatrakuryum) seçilir. Buna karşın aktif RCC veya serebellar hemanjiyoblastom ektopik EPO ile ağır polisitemi (Hkt > %55–60) yapmışsa hiperviskozite trombozunu önlemek için agresif övolemik hidrasyon ve VTE profilaksisi şarttır!',
    },
    {
      number: 6,
      title: 'Retinal Hemanjiyoblastom (GİB / Körlük), Spinal Miyelopati (Sch ✕) & Gebelikte Hızlı Tümör Büyümesi!',
      content:
        'Retinal anjiyomlarda (%50–60) entübasyon/ekstübasyon HT piki, öksürük, Süksinilkolin GİB artışı ve pron göz basısı retinal hemoraji/dekolman yapar → pürüzsüz indüksiyon/ekstübasyon ve sıkı göz koruması! Spinal hemanjiyoblastom + siringomiyeli/miyelopatide Süksinilkolin MUTLAK ✕! Gebelikte ise hemanjiyoblastomlar hızla büyüyüp kanayabilir ve gizli feokromositoma ölümcüldür → erken MRG + metanefrin taraması şarttır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Sempatik Pik Kontrolü (Feo / Retinal / CNS Hemoraji)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (SKB Piki > 140–150 ✕ · Hipotansiyon / CPP Düşüşü ✕)',
      rationale: 'Hipertansif pik hem gizli feo krizini hem retinal/SSS hemanjiyoblastom kanamasını tetikler; hipotansiyon KİBAS’ta ve KBH’de organ iskemisi yapar.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (Belzutifan Hipoksisi vs KİBAS)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 (Belzutifanda Düşük Eşikle Yüksek FiO₂!) · PaCO₂ 35–40 mmHg',
      rationale: 'Belzutifan HPV’yi baskılayarak ani desatürasyona eğilim yaratır; normokapni serebellar hemanjiyoblastomda KİB’i korur.',
    },
    {
      parameter: 'Hemoglobin / Hematokrit Çift Ucu (Belzutifan Anemisi vs EPO Polisitemisi)',
      direction: 'stable',
      target: 'Hb ≥ 8–9 g/dL (Belzutifan Anemisi!) | Hkt > %55 (EPO Polisitemisi!) İse Övolemik Hemodilüsyon + VTE Profilaksisi',
      rationale: 'VHL hastaları tedavi durumuna göre ya ağır Belzutifan anemisiyle ya da paraneoplastik EPO polisitemisiyle başvurabilir.',
    },
    {
      parameter: 'Glukoz, Adrenal & Göz İçi Basınç (GİB) Koruması',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (pNET/Feo Hipoglisemi Takibi!) · Stres Steroid (Adrenalektomi) · Öksürüksüz Uyanma',
      rationale: 'Pankreatik pNET/feokromositoma sonrası hipoglisemi, adrenalektomi sonrası vazopleji ve retinal kanama önlenir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Metoklopramid, Droperidol, Ketamin, Efedrin, Desfluran, Morfin/Atrakuryum & α-Blokajsız β-Bloker (Feo Dışlanmadıysa / Pozitifse!)',
        detail: 'Gizli VHL feokromositomasından ani katekolamin boşalması ve karşılanmamış α-vazokonstriksiyonla ölümcül hipertansif kriz / akciğer ödemi yapar!',
        alternative: 'Propofol TIVA + Remifentanil + Rokuronyum/Sisatrakuryum + Ondansetron + Nikardipin/Esmolol (yalnızca α-blokaj altında!)',
      },
      {
        agent: 'Güncel Beyin + Tüm Spinal MRG Olmadan Spinal / Epidural Anestezi',
        detail: 'Posterior fossa KİBAS’ında herniasyon; gizli spinal hemanjiyoblastomun iğneyle yırtılmasında ise ani spinal hematom ve kalıcı parapleji oluşturur!',
        alternative: 'Propofol TIVA genel anestezi veya ekstremitede USG periferik sinir bloğu',
      },
      {
        agent: 'NSAİİ’ler, Aminoglikozidler & Gereksiz İyotlu Kontrast (RCC / Tekrarlayan Parsiyel Nefrektomi KBH’de)',
        detail: 'Kalan nefron kütlesinde akut-kronik böbrek yetmezliğini hızlandırır ve vasküler tümörlerde kanama riskini artırır!',
        alternative: 'Parasetamol + renal güvenli opioid (Fentanil / Remifentanil)',
      },
      {
        agent: 'Süksinilkolin (Spinal Hemanjiyoblastom / Siringomiyeli Miyelopatisinde, KİBAS’ta, Feo’da veya Aktif Retinal Anjiyomda!)',
        detail: 'Denervasyonda hiperkalemik arrest, feoda katekolamin deşarjı, retinada GİB artışı ve KİB piki yapar!',
        alternative: 'Rokuronyum (veya GFR < 30’da Sisatrakuryum) + kantitatif TOF',
      },
    ],
    caution: [
      {
        agent: 'Belzutifan (HIF-2α İnhibitörü — Welireg®) Kullanan Hastalarda Tek Akciğer Ventilasyonu & Düşük FiO₂',
        detail: 'Hipoksik pulmoner vazokonstriksiyon (HPV) ve hipoksik solunum yanıtı baskılandığından beklenmedik derin hipoksemi gelişebilir!',
        alternative: 'Preop Hb + oda havası SpO₂ kontrolü, düşük eşikle yüksek FiO₂, yakın AKG takibi ve gerekirse onkolojiyle perioperatif değerlendirme',
      },
      {
        agent: 'Endolenfatik Kese Tümörü (ELST — Vertigo / Tinnitus) Eşlik Eden Hastalarda PONV',
        detail: 'İç kulak tutulumu şiddetli bulantı-kusma yaparak retinal/serebellar kanama riskini artırır!',
        alternative: 'Güçlü ikili PONV profilaksisi (Ondansetron + Deksametazon — feokromositoma dışlanmışsa!; Metoklopramid/Droperidol ✕!)',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Sisatrakuryum / Rokuronyum + IV Lidokain',
        detail: 'KİB’i, GİB’i ve katekolamin yanıtını sakinleştirir; renal yetmezlikte aktif metabolit biriktirmez ve PONV’u en aza indirir.',
      },
      {
        agent: 'IV Nikardipin (veya Fentolamin / Magnezyum Sülfat) + Esmolol (Feo / HT Piki Kontrolü)',
        detail: 'Gizli veya bilinen VHL feokromositoması krizinde ve retinal/CNS tümör kanama korumasında hızla titre edilebilir kontrol sağlar.',
      },
      {
        agent: 'IV Hidrokortizon (Bilateral Adrenalektomi / Yetersiz Adrenal Rezervde)',
        detail: 'Cerrahi stres altında akut adrenal krizi ve vazopressör dirençli hipotansiyonu önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'α-Blokerler (Doksazosin / Fenoksibenzamin) & β-Blokerler (Aktif VHL Feokromositoması)',
        action: 'continue',
        actionLabel: '7–14 GÜN OPTİMİZASYON SONRASI AMELİYAT SABAHI DEVAM!',
        timing: 'β-bloker asla α-blokajdan önce başlanmaz',
        rationale: 'İntraoperatif katekolamin fırtınasını önlemenin temelidir.',
      },
      {
        drugClass: 'Hidrokortizon + Fludrokortizon (Bilateral Adrenalektomi Sonrası Primer Adrenal Yetmezlik)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + İNDÜKSİYONDA STRES DOZ IV 50–100 mg HİDROKORTİZON!',
        timing: 'Cerrahi büyüklüğüne göre 24–48 saat IV idame',
        rationale: 'Adrenal kriz kaynaklı dirençli şok ve hiponatremiyi önler.',
      },
      {
        drugClass: 'Belzutifan (HIF-2α İnhibitörü — Welireg®)',
        action: 'individualize',
        actionLabel: 'ONKOLOJİYLE BİREYSELLEŞTİR (ANEMİ < 9 g/dL & HİPOKSİ < %92 VARSA ARA DEĞERLENDİR!)',
        timing: 'Yarı ömür ~14 saat; majör torasik/hipoksi riskli cerrahide onkoloji görüşü alınır',
        rationale: 'Perioperatif anemi ve HPV baskılanmasına bağlı desatürasyon riskini yönetir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Son 6–12 Ayda Feokromositoma Taraması Yapılmamış VHL Hastası veya Biyokimyasal Pozitif / Hazırlıksız Feokromositoma',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Önce Plazma Metanefrin & Pozitifse 7–14 Gün α-Blokaj!',
      detail: 'Tanısız VHL feokromositoması intraoperatif mortalitesi en yüksek önlenebilir nedendir.',
    },
    {
      condition: 'Değerlendirilmemiş Yeni Baş Ağrısı, Ataksi, Bulber Bulgular veya Spinal Miyelopati (Güncel MRG Yok)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Kontrastlı Beyin + Tüm Spinal MRG & Nöroşirürji Değerlendirmesi',
      detail: 'Kistik serebellar hemanjiyoblastom obstrüktif hidrosefaliye hızla ilerleyebilir.',
    },
    {
      condition: 'Feokromositoma Dışlanmış (veya α-Blokajlı), MRG Güncel, Hb/SpO₂ (Belzutifan) & Adrenal/Renal Planı Net Stabil VHL',
      decision: 'proceed',
      decisionLabel: 'HT PİKİ SIFIRLAMA, GÖZ/RENAL KORUMA & MRG REHBERLİĞİNDE ANESTEZİYLE DEVAM',
      detail: 'Acil vazoaktifler (Nikardipin/Esmolol/Noradrenalin) hazır tutularak güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'VHL organ haritası çıkarılır: geçmiş/aktif feokromositoma (çarpıntı, terleme, baş ağrısı, HT!), bilateral adrenalektomi öyküsü, serebellar/spinal hemanjiyoblastom (ataksi, baş ağrısı, sırt ağrısı, güçsüzlük), retinal anjiyom, RCC/parsiyel nefrektomiler, pankreatik kist/pNET, ELST (işitme/vertigo) ve Belzutifan kullanımı.',
      ],
      diagnosticsAndLabs: [
        'Plazma serbest metanefrin + normetanefrin (veya 24 saatlik idrar metanefrinleri — ZORUNLU!), güncel kontrastlı Beyin + Tüm Spinal MRG (özellikle nöroaksiyel düşünülüyorsa veya nörolojik semptom varsa!), tam kan/Hkt (Belzutifan anemisi vs EPO polisitemisi!), kreatinin/GFR, açlık glukozu, oda havası SpO₂ ve 12-derivasyon EKG (feo şüphesinde EKO!).',
      ],
      optimizationAndConsults: [
        'Pozitif feokromositomada Endokrinoloji ile 7–14 gün α-blokaj + tuz/sıvı yüklemesi; gebelikte Kadın Doğum + Nöroşirürji + Endokrinoloji ortak konseyi (erken MRG + metanefrin + doğum/anestezi planı!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil + Sisatrakuryum/Rokuronyum standart ve en güvenli yaklaşımdır. Nöroaksiyel anestezi yalnızca güncel MRG ile KİBAS ve lomber/torasik spinal hemanjiyoblastom kesin olarak dışlandıysa + feokromositoma negatifse/bloke ise düşünülebilir!',
      ],
      monitoringAndAccess: [
        'Aktif/şüpheli feokromositoma, büyük CNS/RCC tümörü veya yüksek riskli cerrahide indüksiyon ÖNCESİ İnvaziv Arter Hattı, 5-derivasyon EKG, geniş IV damar yolları (aşırı vasküler tümörler!), kantitatif TOF, idrar sondası ve Belzutifan hastasında sürekli SpO₂ + seri AKG!',
      ],
      airwayManagement: [
        'Hemodinamik piksiz (HT piki → retinal/CNS kanama ve feo krizi!) pürüzsüz video laringoskopi (Remifentanil + IV Lidokain; Süksinilkolin ve Ketamin ✕!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda bilateral adrenalektomi öyküsü varsa IV 50–100 mg Hidrokortizon verilir. Nikardipin ve Esmolol elde hazır tutulur; Metoklopramid/Droperidol yerine Ondansetron (ve feo yoksa Deksametazon) ile güçlü PONV profilaksisi (ELST/retinal koruma!) yapılır.',
      ],
      ventilationFluidPosition: [
        'Normokapni (PaCO₂ 35–40), Belzutifanda düşük eşikle yüksek FiO₂, pron/yan pozisyonda sıfır göz basısı (retinal anjiyom!) ve nötr boyun; EPO polisitemisinde övolemik hidrasyon, RCC KBH’de nefrotoksiklerden kaçınma!',
      ],
      emergenceAndExtubation: [
        'Tamamen öksürüksüz, HT piksiz ekstübasyon (IV Lidokain + Esmolol + Sugammadeks/TOF ≥ 0,95 — retinal dekolman ve serebellar kanama koruması!) ve erken nörolojik/görsel muayene.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Feokromositoma, CNS hemanjiyoblastomu, bilateral adrenalektomi veya Belzutifan hipoksisi bulunan hastalar 24 saat HDU/YBÜ’de sürekli KB, SpO₂, kan şekeri (pNET/feo hipoglisemisi!) ve nörolojik izlemde tutulur.',
      ],
      analgesiaStrategy: [
        'Parasetamol + renal güvenli kısa etkili opioid (Fentanil/Remifentanil) + uygun yara infiltrasyonu (NSAİİ’ler KBH ve vasküler tümör kanama riskiyle ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Adrenal replasman (Hidrokortizon) kesilmez; EPO polisitemisinde erken mobilizasyon + VTE profilaksisi sağlanır; post-op yeni görme bulanıklığı, şiddetli baş ağrısı, sırt ağrısı/bacak güçsüzlüğü veya ani hipertansif krizde acil oftalmoloji/BT-MRG/endokrin değerlendirme yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'vhl-pregnancy-and-belzutifan',
      title: 'İki Kritik VHL Özel Senaryosu: Gebelikte VHL Yönetimi & Belzutifan (HIF-2α İnhibitörü) Farmakolojisi',
      badge: 'Obstetrik & Belzutifan',
      tone: 'indigo',
      items: [
        'Gebelik & Doğum Yönetimi (Chestnut’s): Gebelikte plazma hacmi ve anjiyojenik faktör artışıyla serebellar/spinal hemanjiyoblastomlar hızla büyüyüp kanayabilir; tanısız feokromositoma ise anne ve fetüs için > %30–40 mortalite taşır! (1) Gebelik başında ve 3. trimesterde plazma serbest metanefrinler + kontrastsız Beyin/Spinal MRG taranır; (2) Feokromositoma saptanırsa derhal α-blokaj başlatılır (mümkünse 2. trimesterde laparoskopik rezeksiyon veya termde sezaryenle birlikte!); (3) Güncel MRG’de KİBAS/lomber hemanjiyoblastom YOKSA ve feokromositoma dışlandıysa ağrısız erken epidural 2. evre Valsalva’sını (retinal/CNS kanama!) önler; şüphede veya spinal lezyonda genel anestezi + sezaryen!',
        'Belzutifan (Welireg® — Oral HIF-2α İnhibitörü): VHL ilişkili RCC, SSS hemanjiyoblastomu ve pNET’lerde cerrahi ihtiyacını azaltan çığır açıcı tedavidir. Anestezisti doğrudan etkileyen iki yan etkisi: (1) ~%90 Anemi (EPO baskılanması → preop Hb/transfüzyon eşiği dikkat!); (2) ~%30 Hipoksi (HPV ve hipoksik solunum yanıtı baskılanması → düşük eşikle yüksek FiO₂, post-op uzamış O₂ monitörizasyonu ve tek akciğer ventilasyonunda şant hazırlığı!). Ayrıca ciddi embriyofetal toksisitesi nedeniyle gebelikte kontrendikedir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'VHL’de İntraoperatif Beklenmedik Katekolamin Fırtınası (Gizli Feokromositoma) veya Akut Spinal / Serebellar Hemoraji',
    subtitle: 'Ani SKB > 220 + Taşiaritmi / Akciğer Ödemi veya Nöroaksiyel Sonrası Paraplejide İlk 60 Saniye',
    triggers: [
      'Tanısız/yetersiz blokajlı VHL feokromositomasında indüksiyon, pnömoperitonyum veya Metoklopramid/Ketamin/Efedrin',
      'Güncel MRG olmadan yapılan nöroaksiyel blok sonrası spinal hemanjiyoblastom yırtılması veya posterior fossa herniasyonu',
      'Bilateral adrenalektomi öykülü hastada stres doz steroid verilmemesi (dirençli vazoplejik şok!)',
    ],
    recognition: [
      'GİZLİ FEOKROMOSİTOMA KRİZİ: Saniyeler içinde SKB > 200–250 mmHg, şiddetli SVT/VT, ST değişiklikleri ve pembe köpüklü pulmoner ödem!',
      'ADRENAL KRİZ: Sıvıya ve vazopressöre dirençli açıklanamayan derin hipotansiyon + hiponatremi/hipoglisemi!',
      'SPİNAL HEMATOM / KİBAS: Nöroaksiyel sonrası şiddetli sırt ağrısı, ilerleyici motor blok/parapleji veya ani anizokori/Cushing yanıtı!',
    ],
    immediateSteps: [
      '1. KATEKOLAMİN FIRTINASI İSE: Cerrahi manipülasyonu/pnömoperitonyumu DERHAL durdur, FiO₂ 1,0 ver ve anesteziyi derinleştir! Hemen IV Nikardipin (5–15 mg/saat veya 0,5–1 mg mikro-bolus) veya Fentolamin / Sodyum Nitroprussid + Magnezyum Sülfat (2–4 g IV) başlat; α-blokajsız tek başına β-bloker/Labetalol VERME (yalnızca vazodilatör altında HR > 120 ise Esmolol ekle)!',
      '2. HAZIRLIKSIZ İNSİDENTAL FEOKROMOSİTOMA İSE: Hasta stabilize edilir edilmez elektif cerrahiyi sonlandır, YBÜ’ye al ve 7–14 gün α-blokaj sonrası yeniden planla!',
      '3. DİRENÇLİ VAZOPLEJİ (ADRENAL KRİZ) İSE: Derhal IV 100 mg Hidrokortizon bolusu + dengeli kristalloid + Noradrenalin uygula! Nöroaksiyel sonrası spinal hematom şüphesinde ise ACİL SPİNAL MRG + < 6–8 saat içinde acil nöroşirürjik dekompresyonu aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pheochromocytoma-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Feokromositoma Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Güncel plazma serbest metanefrin/normetanefrin ile gizli feokromositoma dışlandı (pozitifse 7–14 gün α-blokaj tamamlandı!)',
    'Güncel kontrastlı Beyin + Tüm Spinal MRG incelendi (KİBAS veya spinal hemanjiyoblastom varsa nöroaksiyel kesinlikle dışlandı!)',
    'Bilateral adrenalektomi öyküsü sorgulandı (varsa indüksiyonda stres doz IV 50–100 mg Hidrokortizon hazır!)',
    'Belzutifan (anemi/hipoksi — HPV baskısı!) vs ektopik EPO polisitemisi (Hkt > %55 — övolemi/VTE!), RCC KBH (NSAİİ ✕) ve retinal anjiyom (GİB/göz koruması!) değerlendirildi',
    'Metoklopramid/Droperidol/Ketamin/Efedrin ve spinal miyelopatide Süksinilkolin dışlandı; Nikardipin + Esmolol hazır tutularak HT-piksiz/öksürüksüz anestezi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Feokromositoma ve Paraganglioma (7–14 Gün α-Blokaj, PRESCRIPT & Kriz Yönetimi)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'İntrakraniyal Tümörler (Posterior Fossa KİBAS, Herniasyon & Propofol TIVA)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Tüberoz Skleroz Kompleksi — TSC (Diğer Öksüz Nörokutanöz Sendrom — ORPHA:805)',
      href: '#arac=comorbidities&sub=tuberous-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Nörofibromatozis — NF1 / NF2 (ORPHA:636 · Hava Yolu, Gizli Feo & Spinal MRG)',
      href: '#arac=comorbidities&sub=neurofibromatosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Chiari Malformasyonu & Siringomiyeli (Spinal Kord / Syrinx Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Feokromositoma Krizi (10 Aşamalı Acil Protokol)',
      href: '#arac=emergencies&sub=pheochromocytoma-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Nikardipin Protokolü (VHL Feokromositoma & Retinal/CNS HT Piki Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (α-Blokaj / Vazodilatör Altında Taşiaritmi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Bilateral Adrenalektomi Stres Doz Steroidi)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (KİB, GİB & Katekolamin Korumalı TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet Rare Disease Database — Von Hippel-Lindau Disease (ORPHA:892) & OrphanAnesthesia Guideline: Von Hippel-Lindau Disease.',
      type: 'orphan',
      note: 'ORPHA:892 perioperatif anestezi kuralları: gizli feokromositoma taraması, beyin/spinal MRG şartı, retinal GİB ve obstetrik yaklaşım.',
    },
    {
      citation:
        'Daniels AB, Tirosh A, Huntoon K, et al. Guidelines for Surveillance of Patients With Von Hippel-Lindau Disease: Consensus Statement of the International VHL Surveillance Guidelines Consortium & VHL Alliance. Cancer. 2023;129:2927–2940.',
      type: 'guideline',
      note: 'Feokromositoma taraması, SSS/spinal hemanjiyoblastom MRG izlemi, RCC 3 cm eşiği ve HIF-2α inhibitörü Belzutifan kullanımı.',
    },
    {
      citation:
        'Jonasch E, Donskov F, Iliopoulos O, et al. Belzutifan for Renal Cell Carcinoma in Von Hippel-Lindau Disease (LITESPARK-004). N Engl J Med. 2021;385:2036–2046 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'trial',
      note: 'Belzutifan kaynaklı anemi (~%90) ve hipoksi (~%30 — HPV baskılanması) profili ile Stoelting nörokutanöz anestezi ilkeleri.',
    },
  ],
};
