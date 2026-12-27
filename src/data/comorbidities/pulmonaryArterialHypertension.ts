import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonaryArterialHypertension: ComorbidityDefinition = {
  id: 'pulmonary-arterial-hypertension',
  name: 'Pulmoner Hipertansiyon (PH — WHO Grup 1–5) & Pulmoner Arteriyel Hipertansiyon (PAH)',
  englishName:
    'Pulmonary Hypertension (WHO Groups 1–5) & Pulmonary Arterial Hypertension (Group 1 PAH · ORPHA:182090) — Group-Specific Perioperative RV Protection & PH Crisis Protocol',
  shortCode: 'Pulmoner HT (PH / PAH)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:182090',
  aliases: [
    'Pulmoner Hipertansiyon',
    'Pulmoner Arteriyel Hipertansiyon',
    'Pulmonary Hypertension',
    'Pulmonary Arterial Hypertension',
    'PH',
    'PHT',
    'PAH',
    'WHO Grup 1',
    'WHO Grup 2',
    'WHO Grup 3',
    'WHO Grup 4',
    'WHO Grup 5',
    'CTEPH',
    'Kronik Tromboembolik Pulmoner Hipertansiyon',
    'Sol Kalp PH',
    'IpcPH',
    'CpcPH',
    'Pre-kapiller PH',
    'Post-kapiller PH',
    'Kor Pulmonale',
    'IPAH',
    'HPAH',
    'ORPHA:182090',
    'Sağ Ventrikül Yetmezliği',
    'RV Failure',
    'Epoprostenol',
    'Treprostinil',
    'İloprost',
    'Bosentan',
    'Masitentan',
    'Sildenafil',
    'Riosiguat',
    'iNO',
    'Nitrik Oksit',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ESC/ERS 2022: mPAP > 20 mmHg · Pre vs Post-Kapiller Ayrımı Şart!', tone: 'indigo' },
    { label: 'Grup 1 PAH (ORPHA:182090) · Grup 2 Sol Kalp · Grup 3 Akciğer · Grup 4 CTEPH', tone: 'sky' },
    { label: 'OAB ≥ mPAP (Vazopressin / NA) · RV Ölüm Sarmalını Önle!', tone: 'rose' },
    { label: 'Grup 2’de Pulmoner Vazodilatör = Akciğer Ödemi! · Grup 1/4 İlaçlarını Kesme!', tone: 'amber' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC/ERS PH 2022 · AHA Noncardiac Surgery PH Statement 2023 · ESC NCS 2022 · Orphanet ORPHA:182090 · Stoelting’s 8. Baskı',
  summary:
    'Pulmoner Hipertansiyon (**PH**; 2022 ESC/ERS tanımı: istirahatte `mPAP > 20 mmHg`), **WHO 5 klinik grupta** sınıflandırılan ve non-kardiyak cerrahide **%3–18** (acil vakalarda **>%15–50**) perioperatif mortalite taşıyan yüksek riskli bir sendromdur. Ameliyathanedeki ilk hayati adım **WHO grubunu ve pre-kapiller / post-kapiller fenotipi ayırt etmektir**: (1) **Grup 1 PAH** (`ORPHA:182090`, nadir pre-kapiller; `PAWP ≤ 15, PVR > 2 WU`) ve **Grup 4 CTEPH**’te hedefe yönelik PAH ilaçları (özellikle IV Epoprostenol — `t½ 3–6 dk!`) ve CTEPH antikoagülasyonu kesintisiz yönetilir, krizde seçici **inhale pulmoner vazodilatör (iNO/İloprost)** hayat kurtarır. (2) Günlük pratikte en sık (%65–80) karşılaşılan **Grup 2 PH (Sol Kalp — `PAWP > 15`)**’de ise pulmoner vazodilatörler LV yükünü artırıp **ani akciğer ödemi** yapabilir; temel hedef LV/kapak optimizasyonudur! (3) **Grup 3 PH (KOAH, İAH, OSA/OHS)**’de vazodilatörler HPV’yi bozarak **V/Q uyumsuzluğunu ve hipoksemiyi artırır**; odak bronkodilatasyon, akciğer koruyucu ventilasyon ve oksijenasyondur. Tüm gruplarda ortak payda **RV ölüm sarmalını önlemek**: `OAB ≥ mPAP` (**Vazopressin/Noradrenalin**), düşük PVR, sinüs ritmi ve dar övolemi penceresidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — GRUP AYRIMI & ASLA YAPMA',
    message:
      '1) ÖNCE WHO GRUBUNU BELİRLE: GRUP 2 (SOL KALP / PAWP > 15) VEYA PVOD/PCH HASTASINA PULMONER VAZODİLATÖR (iNO / SİLDENAFİL / PROSTASİKLİN) VERMEK ANİ AKCİĞER ÖDEMİ YAPAR; GRUP 3 (KOAH/İAH) HASTASINDA VAZODİLATÖR HPV’Yİ KIRIP HİPOKSEMİYİ DERİNLEŞTİRİR! 2) GRUP 1 PAH & GRUP 4 CTEPH İLAÇLARINI ASLA KESME — ÖZELLİKLE SÜREKLİ IV EPOPROSTENOL (t½ = 3–6 DK!) 5 DK BİLE DURURSA ÖLÜMCÜL REBOUND PHT KRİZİ GELİŞİR (ÖZEL LÜMEN + YEDEK POMPA + ASLA FLUSH YAPMA)! 3) SİSTEMİK HİPOTANSİYONA (OAB < mPAP) ASLA İZİN VERME — HİPERTROFİK RV’NİN SAĞ KORONER PERFÜZYONU ÇÖKER! 4) TEK-DOZ SPİNAL, N₂O, GÜNÜBİRLİK CERRAHİ (ORTA-AĞIR PH), SİLDENAFİL/RİOSİGUAT + NİTRAT, YÜKSEK PEEP VE OBSTETRİKTE HIZLI OKSİTOSİN BOLUSU / KARBOPROST / ERGOMETRİN KESİNLİKLE YASAKTIR!',
  },
  cockpitHighlights: [
    {
      label: '2022 ESC/ERS Hemodinamik Tanım',
      value: 'mPAP > 20 · PAWP ≤ 15 vs > 15',
      detail: 'Pre-kapiller (Grup 1, 3, 4): PAWP ≤ 15 & PVR > 2 WU · Post-kapiller (Grup 2): PAWP > 15 (IpcPH vs CpcPH)!',
      tone: 'indigo',
    },
    {
      label: 'Ortak RV Koruma Kuralı',
      value: 'OAB ≥ mPAP · PVR DÜŞÜK TUT',
      detail: '1. Basamak Vazopressör: VAZOPRESSİN (PVR↑ yapmaz!) veya Noradrenalin · Sinüs ritmi + dar övolemi penceresi!',
      tone: 'rose',
    },
    {
      label: 'Gruba Göre Kritik Tuzak',
      value: 'G2 Ödem · G3 V/Q · G4 Antikoag.',
      detail: 'Grup 1/4: PAH ilaçlarını kesme + iNO hazır · Grup 2: Vazodilatör=Ödem! · Grup 3: HPV koru · Grup 4: Bridging!',
      tone: 'amber',
    },
    {
      label: 'Ventilasyon & Post-Op Güvenlik',
      value: 'PEEP ≤ 5 · N₂O ✕ · YBÜ 24–72 sa',
      detail: 'Orta-ağır PH’da günübirlik cerrahi YASAK! En sık ölüm ekstübasyon sonrası ilk 48–72 saatte (RV yetmezliği) gelişir.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sağ Ventrikül (RV) Ölüm Sarmalı (Tüm PH Gruplarında Ortak Ölüm Mekanizması): İnce duvarlı RV hacim artışını tolere eder ama **ani afterload (PVR) artışını tolere edemez**. Hipoksi, hiperkapni, asidoz, ağrı, hipotermi, yüksek PEEP veya N₂O ile PVR fırladığında → **RV hızla dilate olur** → interventriküler septum sola kayarak LV’yi ezer (**D-şekilli LV — ventriküler interdependans!**) → LV dolumu ve kardiyak debi düşer → **sistemik OAB çöker** → hipertrofik RV’nin sağ koroner arter (RCA) perfüzyon basıncı (`OAB − RVEDP`) sıfırlanır → **transmural RV iskemisi → refrakter kardiyak arrest!**',
    'Pre-Kapiller vs Post-Kapiller (IpcPH / CpcPH) Ayrımı Neden Hayati?: **Pre-kapiller PH (Grup 1 PAH, Grup 3, Grup 4 CTEPH):** `mPAP > 20`, `PAWP ≤ 15`, `PVR > 2 WU` — sorun pulmoner arteriyol/vasküler yataktadır; seçici inhale vazodilatörler (Grup 1/4’te) RV afterload’unu güvenle düşürür. **Post-kapiller PH (Grup 2 — Sol Kalp; en sık %65–80):** `PAWP > 15 mmHg` — basınç sol atriyumdan geriye yansır (**IpcPH:** `PVR ≤ 2 WU`; **CpcPH:** kronik yeniden şekillenme eklenince `PVR > 2 WU`!). Grup 2’ye pulmoner vazodilatör verilirse artan RV debisi hasta sol kalbe yüklenir ve **fulminan akciğer ödemi** patlar!',
    'Atriyal Kick & Sinüs Ritmi Bağımlılığı: Basınç yüklenmiş hipertrofik RV diyastolde sertleşmiştir ve dolumunun **%30–40’ını atriyal kontraksiyondan (atriyal kick)** alır. İntraoperatif gelişen ani **AF / Atriyal Flutter / Kavşak Ritmi** anında RV dolumunu ve kardiyak debiyi çökertir → **sinüs ritmi acilen geri kazandırılmalıdır!**',
    'Pozitif Basınçlı Ventilasyon (PPV), HPV & Laparoskopi Fiziği: Pozitif basınç + yüksek PEEP + yüksek tidal hacim hem RV preload’unu azaltır hem de alveoler kapillerleri sıkıştırarak PVR’yi doğrudan yükseltir (en düşük PVR **FRC** düzeyindedir!). **Grup 3 (KOAH/İAH/OHS)** hastalarında ek olarak hipoksik pulmoner vazokonstriksiyon (HPV) V/Q dengesini koruyan savunma mekanizmasıdır ve oto-PEEP/hava hapsi RV’yi hızla çökertir.',
  ],
  severityClassification: {
    title: 'Perioperatif PH Risk Katmanlaması (AHA 2023 Scientific Statement & ESC/ERS 2022)',
    rows: [
      {
        stage: 'Düşük Riskli Stabil PH (WHO-FC I–II · Korunmuş RV · Hafif Sekonder PH / IpcPH)',
        criteria: 'Normal RV fonksiyonu (TAPSE > 18 mm), NT-proBNP < 300 pg/mL, RAP < 8 mmHg, CI ≥ 2,5 L/dk/m², senkop yok (Grup 2/3’te primer hastalık stabil)',
        anestheticImplication:
          'Düşük–orta riskli non-kardiyak cerrahiler deneyimli ekipte, mevcut tedaviler (PAH ilaçları / KY / KOAH) eksiksiz sürdürülerek, tercihen rejyonal/lokal teknikle güvenle yapılabilir.',
      },
      {
        stage: 'Orta Riskli PH (WHO-FC III · Hafif-Orta RV Disfonksiyonu · CpcPH / Orta Grup 1–4)',
        criteria: 'TAPSE 14–18 mm, NT-proBNP 300–1100 pg/mL, RAP 8–14 mmHg, CI 2,0–2,4 L/dk/m², 6DYT 165–440 m, nadir senkop',
        anestheticImplication:
          'Yüksek perioperatif risk! Elektif cerrahi gerekliliği sorgulanır; zorunluysa multidisipliner konsey, **indüksiyon öncesi arteriyel hat**, hazır Vazopressin/Noradrenalin (+ Grup 1/4’te inhale iNO/İloprost) ve post-op YBÜ/ara YBÜ zorunludur.',
      },
      {
        stage: 'Yüksek Riskli / Dekompanse PH (WHO-FC IV · Ağır RV Yetmezliği · mPAP > 50 / PVR > 8 WU)',
        criteria: 'TAPSE < 14 mm, perikardiyal efüzyon, NT-proBNP > 1100 pg/mL, RAP > 14 mmHg, CI < 2,0 L/dk/m², sık senkop, asit/ödem',
        anestheticImplication:
          '**EKSTREM MORTALİTE (%15–50+)!** Tüm elektif cerrahiler kesinlikle ertelenir/iptal edilir. Hayati acil cerrahiler yalnızca **PHT merkezi + Kardiyak Anestezi + TEE + iNO (Grup 1/4) + VA-ECMO yedeği** ile yapılır!',
      },
      {
        stage: 'Gebelikte PH / PAH (Grup 1 & Ağır Pre-Kapiller PH = mWHO Sınıf IV — Kesin Kontrendike!)',
        criteria: 'Maternal mortalite modern merkezlerde dahi %12–30+ (en ölümcül dönem: Postpartum ilk 1–2 hafta — ototransfüzyon + PVR sıçraması!)',
        anestheticImplication:
          'Gebelik sürdürülüyorsa tersiyer PHT + perinatoloji merkezinde; ERA (Bosentan/Masitentan) ve Riosiguat **teratojenik** olduğundan kesilip **IV/SC Prostasiklin + Sildenafil** ile yönetilir; arteriyel hat altında **yavaş titre epidural** + postpartum en az 72 sa–1 hf YBÜ izlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İndüksiyondan Önce WHO Grubunu (1–5) & Pre/Post-Kapiller Fenotipi Kesinleştir!',
      content:
        'Her PH aynı tedavi edilmez! **Grup 1 PAH** (`ORPHA:182090`) ve **Grup 4 CTEPH** pre-kapillerdir (PAH ilaçları devam + krizde iNO/İloprost). **Grup 2 (Sol Kalp — `PAWP > 15`)** hastasında pulmoner vazodilatör **akciğer ödemi** yapar; asıl odak LV/kapak yönetimidir! **Grup 3 (KOAH/İAH/OSA)**’de vazodilatörler HPV’yi bozar; odak bronkodilatasyon ve akciğer koruyucu ventilasyondur!',
    },
    {
      number: 2,
      title: 'Grup 1 PAH & Grup 4 CTEPH İlaçlarını ASLA Kesme — IV Epoprostenol (t½ 3–6 dk!) Özel Lümen!',
      content:
        'Oral ERA (Bosentan, Ambrisentan, Masitentan), PDE-5i (Sildenafil, Tadalafil), Riosiguat (Grup 1 & 4!) ve Seleksipag ameliyat sabahı **kesintisiz devam eder**. Sürekli IV **Epoprostenol** / **Treprostinil** kendi özel kateterinden ASLA durdurulmadan (ASLA flush yapmadan, aynı hattan başka ilaç vermeden!) ve yedek pompayla sürer; oral alınamıyorsa **iNO (20–40 ppm)**, **inhale İloprost** veya IV Sildenafil ile köprülenir. Grup 4 CTEPH’te **ömür boyu antikoagülasyonun** güvenli perioperatif köprülemesi (LMWH/UFH) şarttır!',
    },
    {
      number: 3,
      title: 'PVR’yi Artıran 6 Tetikleyiciyi Blokla: Hipoksi · Hiperkapni · Asidoz · Ağrı · Hipotermi · Yüksek PEEP / N₂O!',
      content:
        'Genel hedef: `SpO₂ ≥ %95` (Grup 3 KOAH/OHS kronik hiperkapnide `SpO₂ %90–94` ve hastanın **bazal kronik PaCO₂** düzeyi!), `pH 7,35–7,45`, derin analjezi, normotermi (`36,5 °C`), FRC’de akciğer koruyucu ventilasyon (`VT 6–8 mL/kg PBW`, **en düşük etkili PEEP ≤ 5 cmH₂O**, oto-PEEP’ten kaçın) ve **sıfır N₂O**!',
    },
    {
      number: 4,
      title: 'OAB ≥ mPAP Koru — 1. Basamak Vazopressör: VAZOPRESSİN veya NORADRENALİN!',
      content:
        'Basınç yüklenmiş RV’nin koroner kanlanması sistemik aort basıncına (`OAB − RVEDP`) bağımlıdır! **Vazopressin (0,01–0,04 Ü/dk)** pulmoner yatakta V₁ reseptörü minimal olduğundan **PVR’yi artırmadan SVR’yi yükseltir (PVR/SVR oranını düşüren ideal ajan!)**. **Noradrenalin** de β₁ inotropi + α₁ SVR desteğiyle mükemmeldir; yüksek doz **Fenilefrin** PVR’yi artırıp refleks bradikardi yapabileceği için tercih edilmez!',
    },
    {
      number: 5,
      title: 'İndüksiyon Öncesi İnvaziv Arteriyel Hat + Etomidat/Opioid İndüksiyonu (Tek-Doz Spinal YASAK!)',
      content:
        'Orta-ağır PH’da (tüm gruplarda, özellikle RV disfonksiyonu varsa) genel veya nöroaksiyel anestezi öncesi **uyanık invaziv arteriyel kateter** takılır! Periferik sinir bloğu/lokal anestezi (hipoventilasyonsuz!) mümkünse 1. tercihtir; genel anestezi gerekirse **Etomidat + Fentanil/Sufentanil + Roküronyum** (yavaş titre!) seçilir; **tek-doz spinal anestezi** ani SVR çöküşü nedeniyle orta-ağır PH’da kesinlikle yasaktır!',
    },
    {
      number: 6,
      title: 'Sıvı Yönetiminde “Dar Altın Pencere” & Sinüs Ritmi Koruması!',
      content:
        'Fazla sıvı, zaten gergin olan RV’yi aşırı gererek (Frank-Starling inen kolu!) triküspit yetmezliğini patlatır, septumu sola itip LV’yi boğar (Grup 2’de ayrıca hızla akciğer ödemi yapar!). **100–250 mL** küçük testler TEE/CVP trendiyle yapılır. Yeni AF/Flutter/SVT geliştiğinde negatif inotropik β-bloker/Diltiazem yerine hemodinami bozulduysa **anında senkronize kardiyoversiyon** veya **IV Amiodaron** tercih edilir!',
    },
    {
      number: 7,
      title: 'Laparoskopiyi ve Post-Op İlk 48–72 Saati Hafife Alma (En Sık Ölüm Post-Op Dönemdedir!)',
      content:
        'CO₂ pnömoperitonyum + Trendelenburg PVR’yi şiddetle artırır → mümkünse **açık cerrahi** veya düşük basınçlı (`≤ 8–10 mmHg`) laparoskopi! PH ölümlerinin önemli kısmı ekstübasyon sonrası ilk **48–72 saatte** (ağrı, opioid hipoventilasyonu/hiperkapni, sıvı mobilizasyonu, rebound PHT, Grup 4’te rekürren PE) gerçekleşir → **post-op YBÜ izlemi** ve opioid-tasarruflu multimodal analjezi şarttır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik Kan Basıncı (SVR / OAB)',
      direction: 'up',
      target: 'OAB ≥ mPAP (genellikle OAB ≥ 65–75 mmHg veya hastanın bazali ± %10)',
      rationale:
        'Hipertrofik RV’nin sağ koroner arter (RCA) perfüzyonu yalnızca OAB > RVEDP/mPAP iken sürer; hipotansiyon saniyeler içinde RV iskemisi yapar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Mümkün olan en düşük PVR (Normoksi/SpO₂ ≥ %95 [KOAH %90–94], normokapni, pH ≥ 7,35, PEEP ≤ 5)',
      rationale:
        'RV afterload’undaki en küçük artış bile atım hacmini keskin biçimde düşürür ve RV ölüm sarmalını başlatır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim (Sinüs + Atriyal Kick)',
      direction: 'stable',
      target: 'Sinüs ritmi · KH 65–95/dk (Grup 2 Mitral Stenoz/Diyastolik KY varsa KH 60–75/dk!)',
      rationale:
        'Sert RV dolumu atriyal kick’e bağımlıdır; bradikardi debiyi düşürür, taşikardi hem RV koroner perfüzyon süresini hem Grup 2’de LV diyastolik dolumunu kısaltır.',
    },
    {
      parameter: 'Preload (Volüm Dengesi)',
      direction: 'avoid_swing',
      target: 'Dar övolemi penceresi (CVP bazal / 8–12 mmHg · Aşırı sıvıdan KAÇIN!)',
      rationale:
        'Hipovolemi RV çıkışını düşürürken, hipervolemi RV’yi aşırı gerip septumu sola iter (Grup 2’de ek olarak sol atriyum basıncını fırlatıp akciğer ödemi yapar!).',
    },
    {
      parameter: 'RV & LV Kontraktilitesi',
      direction: 'stable',
      target: 'Miyokard depresanlarından kaçın · RV desteğinde Dobutamin / Milrinon (+ Vazopressör)',
      rationale:
        'RV pompası zaten maksimal gerilimde çalışır; negatif inotroplar ani biventriküler/RV pompa yetmezliğine yol açar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Sürekli IV / SC Prostasiklinler (Grup 1 PAH: Epoprostenol [t½ 3–6 dk!], Treprostinil)',
        action: 'continue',
        actionLabel: 'ASLA KESME — AYRI ÖZEL LÜMEN + YEDEK POMPA!',
        timing: 'Pre-op, intra-op ve post-op kesintisiz (1 saniye bile durdurma!)',
        rationale:
          'Epoprostenolün yarı ömrü 3–6 dakikadır; kesilmesi, bükülmesi veya hattan flush edilmesi ani katastrofik rebound PHT krizi veya hipotansiyon şoku yapar!',
      },
      {
        drugClass: 'Oral PAH / CTEPH İlaçları (Bosentan, Masitentan, Ambrisentan, Sildenafil, Tadalafil, Riosiguat, Seleksipag, Sotatercept)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (ORAL ALAMAZSA İNHALE/IV KÖPRÜLE!)',
        timing: 'Sabah dozları bir yudum suyla alınır; post-op NPO uzarsa iNO / inhale İloprost / IV Sildenafil',
        rationale:
          'Tek dozun bile atlanması rebound pulmoner vazokonstriksiyon tetikler (Not: Sildenafil/Tadalafil/Riosiguat alan hastaya ASLA nitrat verme!).',
      },
      {
        drugClass: 'Grup 4 CTEPH Ömür Boyu Antikoagülasyon (Varfarin / DOAC)',
        action: 'individualize',
        actionLabel: 'YÜKSEK TROMBOZ RİSKİ — ASRA/ESC KÖPRÜLEME (BRIDGING)!',
        timing: 'Kanama riskine göre kesim + yüksek tromboz riskinde LMWH/UFH köprülemesi ve post-op en erken yeniden başlatma!',
        rationale:
          'CTEPH hastalarında antikoagülasyonun gereksiz uzun kesilmesi akut pulmoner emboli rekürrensi ve ani ölümcül RV çöküşü tetikler.',
      },
      {
        drugClass: 'Grup 2 Sol Kalp (GDMT/Diüretik) & Grup 3 Akciğer (İnhaler Bronkodilatör / CPAP) Tedavileri',
        action: 'continue',
        actionLabel: 'PRİMER HASTALIK TEDAVİSİNİ OPTİMİZE & DEVAM ET',
        timing: 'İnhaler bronkodilatörler ve ev CPAP/BiPAP ameliyat sabahı devam; diüretik/ACEi-ARB volüm-tansiyon dengesine göre bireyselleştirilir.',
        rationale:
          'Grup 2 ve Grup 3 PH’da perioperatif güvenliği belirleyen ana unsur altta yatan sol kalp veya akciğer/hipoksi hastalığının optimal kontrolüdür.',
      },
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Yalnızca Vazoreaktif Grup 1 IPAH’ta Yüksek Doz Nifedipin/Diltiazem)',
        action: 'continue',
        actionLabel: 'VAZOREAKTİF HASTADA DEVAM ET',
        timing: 'Ameliyat sabahı devam (ani kesme rebound PHT yapar!)',
        rationale:
          'Vazoreaktivite testi pozitif (< %10) IPAH grubunda yüksek doz KKB ana pulmoner vazodilatördür.',
      },
    ],
    avoid: [
      {
        agent: 'Grup 2 PH (Sol Kalp — PAWP > 15) & PVOD/PCH’da Pulmoner Vazodilatörler (iNO, Prostasiklin, PDE-5i, ERA)!',
        detail:
          'Pulmoner arterleri genişletip RV çıkışını aniden artırdığında, sert/hasta sol kalbe (HFpEF, HFrEF, Mitral Stenoz) fazla kan hücum eder → **fulminan akciğer ödemi ve hipoksemik çöküş** gelişir!',
        alternative: 'Grup 2’de diürez, LV afterload/ritim kontrolü, kapak yönetimi ve gerekirse LV inodilatör (Milrinon/Dobutamin)',
      },
      {
        agent: 'Grup 3 PH (KOAH / İAH / OSA) Hastasında Rutin Sistemik/İnhale PAH İlaçları (HPV Kırılması!)',
        detail:
          'Kötü ventile akciğer alanlarında fizyolojik hipoksik pulmoner vazokonstriksiyonu (HPV) ortadan kaldırarak **intrapulmoner şantı ve hipoksemiyi ağırlaştırır** (İstisna: seçilmiş ağır İAH-PH’da onaylı inhale Treprostinil).',
        alternative: 'Bronkodilatasyon, kontrollü O₂ (SpO₂ %90–94), akciğer koruyucu ventilasyon, CPAP/NIV',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Desfluran (Yüksek/Ani Artışta Sempatik Uyarı)',
        detail:
          'N₂O pulmoner vasküler direnci (PVR) doğrudan artırır ve hava/gaz embolisi riskini büyütür; Desfluran hızlı konsantrasyon artışında sempatik deşarjla PVR’yi yükseltir.',
        alternative: 'O₂ / Hava karışımı + Dengeli Sevofluran (≤ 1 MAK) veya opioid ağırlıklı anestezi',
      },
      {
        agent: 'Tek-Doz Spinal Anestezi & Yüksek Bolus Propofol (Orta–Ağır PH)',
        detail:
          'Ani sempatik blokaj ve sistemik vazodilatasyonla SVR’yi (OAB’yi) hızla çökertir → RV koroner perfüzyonu durur ve refrakter arrest gelişir!',
        alternative: 'Periferik sinir bloğu · Yavaş titre epidural (arter altında) · Etomidat + Fentanil indüksiyonu',
      },
      {
        agent: 'Nitratlar (GTN / SNP) — Sildenafil / Tadalafil / Riosiguat Kullananlarda!',
        detail:
          'PDE-5i / sGC stimülatörü ile kombine nitratlar refrakter sistemik vazopleji ve ölümcül hipotansiyon yapar; ayrıca pre-kapiller PH’da sistemik vazodilatörler PVR’den çok SVR’yi düşürerek RV iskemisini kötüleştirir!',
        alternative: 'Grup 1/4’te seçici İNHALE pulmoner vazodilatörler: iNO (20–40 ppm), inhale İloprost (Ventavis®) veya inhale Milrinon',
      },
      {
        agent: 'Obstetrikte Hızlı IV Oksitosin Bolusu · Karboprost (PGF2α) · Ergometrin!',
        detail:
          'Hızlı Oksitosin bolusu SVR’yi çökertip PVR’yi artırır; Karboprost ve Ergometrin şiddetli pulmoner vazokonstriksiyonla ani RV arresti tetikler!',
        alternative: 'Çok yavaş titre Oksitosin infüzyonu · Gerekirse Misoprostol / mekanik tamponad',
      },
      {
        agent: 'Yüksek Doz Fenilefrin · Agresif β-Bloker / Non-DHP KKB · Protamin Hızlı İnfüzyon',
        detail:
          'Yüksek doz Fenilefrin pulmoner α₁ reseptörleriyle PVR’yi artırır ve refleks bradikardi yapar; β-bloker/Diltiazem dekompanse RV kontraktilitesini çökertir; hızlı Protamin katastrofik tromboksan aracılı PHT krizi yapar!',
        alternative: 'Vazopressin (0,01–0,04 Ü/dk) · Noradrenalin · Aritmide Kardiyoversiyon / Amiodaron',
      },
    ],
    caution: [
      {
        agent: 'Ketamin & Deksmedetomidin',
        detail:
          'Ketamin erişkinde PVR’yi hafif artırabilir (ancak SVR’yi koruduğu için seçilmiş olguda dikkatli kullanılabilir); Deksmedetomidin yüksek yükleme dozunda geçici α₂-vazokonstriksiyon ve bradikardi yapabileceğinden yüklemesiz düşük doz kullanılmalıdır.',
      },
      {
        agent: 'Opioidler (Post-Op Solunum Depresyonu → Hiperkapni!)',
        detail:
          'İntraoperatif Fentanil/Sufentanil PVR üzerine minimal etkili ve çok güvenlidir; ancak post-op aşırı opioid hipoventilasyon → hiperkapni + hipoksi → **gecikmiş PHT krizi** tetikler! Rejyonal/multimodal analjezi esastır.',
      },
    ],
    preferred: [
      {
        agent: 'Vazopressörler: VAZOPRESSİN (0,01–0,04 Ü/dk — 1. Seçenek!) & NORADRENALİN (0,02–0,2 mcg/kg/dk)',
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselterek tüm PH gruplarında RV koroner perfüzyon basıncını en fizyolojik biçimde korur.',
      },
      {
        agent: 'Seçici İnhale Pulmoner Vazodilatörler (Grup 1 PAH & Grup 4 CTEPH): iNO (20–40 ppm) · İnhale İloprost (2,5–5 mcg) · İnhale Epoprostenol / Milrinon',
        detail: 'Pre-kapiller PH’da sadece ventile alveollere giderek V/Q uyumunu iyileştirir ve sistemik hipotansiyon yapmadan PVR’yi hızla düşürür (*Grup 2’de akciğer ödemi riskine dikkat!*).',
      },
      {
        agent: 'İndüksiyon & İnotrop: Etomidat + Fentanil/Sufentanil + Roküronyum/Sugammadeks · RV/Biventriküler Yetmezlikte Dobutamin (2–5 mcg/kg/dk) veya Milrinon (+ Vazopressör)',
        detail: 'SVR ve RV kontraktilitesini en iyi koruyan indüksiyon ve inodilatör kombinasyonudur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'WHO-FC I–II Stabil PH (Korunmuş RV, Optimal Primer/PAH Tedavide, Son 6 Ay EKO Stabil) — Zorunlu Non-Kardiyak Cerrahi',
      decision: 'proceed',
      decisionLabel: 'DENEYİMLİ MERKEZDE YAPILABİLİR',
      detail:
        'Orta-ağır PH’da günübirlik işlem olarak YAPILMAZ; PHT/Kardiyoloji/Göğüs onayı, eksiksiz ilaç devamı ve post-op yakın monitörizasyonla ilerlenir.',
    },
    {
      condition: 'Yeni Tanı / Sınıflandırılmamış Ağır PH (WHO Grubu Belirsiz!), WHO-FC III–IV, Dekompanse RV Yetmezliği (Ödem, Asit, Perikardiyal Efüzyon, Senkop) veya Güncel EKO Yokluğu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · ETYOLOJİ & OPTİMİZASYON',
      detail:
        'WHO grubunun netleştirilmesi (Grup 1–4 ayrımı!), volüm optimizasyonu (diürez!), Grup 2’de KY/kapak, Grup 3’te KOAH/OHS ve Grup 1/4’te PAH/CTEPH tedavisinin oturması olmadan elektif cerrahi ölümcül risk taşır (AHA 2023).',
    },
    {
      condition: 'Kozmetik veya Düşük Yararlı Elektif Cerrahiler (Orta–Ağır PH / RV Disfonksiyonu)',
      decision: 'defer',
      decisionLabel: 'CERRAHİ DIŞI ALTERNATİF SEÇ / İPTAL ET',
      detail:
        'Perioperatif %3–18 mortalite göz önüne alındığında, medikal/endoskopik/minimal invaziv alternatifler daima cerrahiye tercih edilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '**1. Adım — WHO Grubunu Belirle:** Sol kalp/kapak hastalığı (Grup 2)? KOAH/İAH/OSA-OHS (Grup 3)? DVT/PE öyküsü veya PEA/BPA (Grup 4 CTEPH)? İdiyopatik/Skleroderma/KKH/Portal HT (Grup 1 PAH)? Orak hücre/sarkoidoz/KBY-AV fistül (Grup 5)?',
        'WHO Fonksiyonel Sınıfı (FC I–IV), 6-dakika yürüme testi (6DYT), senkop öyküsü, sağ kalp yetmezliği bulguları (JVD, hepatomegali, asit, periferik ödem) ve tüm ilaçlar (**IV/SC prostasiklin pompa hızı/yedek kaset**, oral PAH ilaçları, **CTEPH antikoagülasyonu**, inhaler/CPAP) kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (< 3–6 ay): **RV boyutu/fonksiyonu (TAPSE, RV FAC, S′)**, tahmini sPAP (TR jet hızı), interventriküler septum düzleşmesi (D-sign), **perikardiyal efüzyon** (kötü prognoz!), **LV EF / diyastolik fonksiyon / sol atriyum boyutu / kapaklar (Grup 2 ayrımı!)**.',
        'Varsa son Sağ Kalp Kateterizasyonu (RHC: mPAP, **PAWP ≤ 15 vs > 15**, PVR, RAP, CI), 12-derivasyon EKG (RVH, sağ aks, RBBB, AF), **BNP / NT-proBNP**, KCFT (Bosentan & konjestif hepatopati), böbrek fonksiyonu, hemogram (Grup 3’te polisitemi / Grup 5’te anemi), koagülasyon (CTEPH INR) ve bazal AKG/SpO₂.',
      ],
      optimizationAndConsults: [
        'Multidisipliner Konsey (Kardiyoloji / Göğüs / PHT Ekibi + Anestezi + Cerrahi + YBÜ): Cerrahi zorunluluğu, **laparoskopi yerine açık/minimal invaziv seçenek**, pre-op diürez/bronkodilatasyon/CPAP optimizasyonu, CTEPH antikoagülasyon köprülemesi, Grup 1/4’te iNO/İloprost hazırlığı ve post-op YBÜ yatağı kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (uygun cerrahide): **USG eşliğinde periferik sinir bloğu** veya lokal anestezi + çok hafif sedasyon (hipoventilasyon ve CO₂ retansiyonu olmadan!).',
        'Genel anestezi gerekirse: **Etomidat + Fentanil/Sufentanil + Roküronyum**; idame düşük-orta Sevofluran (≤ 1 MAK) + opioid; **N₂O YASAK!** (Grup 3 KOAH/astım eşlik ediyorsa Sevofluran bronkodilatör avantaj sağlar.)',
      ],
      monitoringAndAccess: [
        '**İndüksiyon öncesi uyanık invaziv arteriyel kateter** (orta-ağır PH veya RV disfonksiyonunda zorunlu!) + 5-derivasyon EKG (DII + V5).',
        'Büyük cerrahi/RV disfonksiyonunda: **Santral venöz kateter (CVP trendi + vazoaktif infüzyon!)** ve **Transözofageal Ekokardiyografi (TEE)** (RV dilatasyonu, D-şekilli LV, Grup 2’de LV dolumu/MR ve volüm yanıtı için altın standart!). Not: **Pulmoner Arter Kateteri (PAC)** rutin şart değildir — yüksek basınçlı kırılgan PA’da rüptür ve aritmi riski nedeniyle yalnızca deneyimli ellerde seçilmiş olguda kullanılır.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Grup 1/2/4’te `SpO₂ ≥ %95–98`, `PaCO₂ 32–38 mmHg`, `pH 7,35–7,45`, `VT 6–8 mL/kg PBW`, **PEEP ≤ 5 cmH₂O**, `Pplato < 25–28 cmH₂O`. **Grup 3 (KOAH/OHS)**’te hedef `SpO₂ %90–94`, uzun ekspirasyon (`I:E 1:3–1:4`) ile **oto-PEEP önleme** ve hastanın **bazal kronik PaCO₂**’sini koruma!',
        'Laparoskopi zorunluysa: Düşük pnömoperitonyum basıncı (`≤ 8–10 mmHg`), yavaş insuflasyon, aşırı Trendelenburg’dan kaçınma ve sık AKG (`PaCO₂` kontrolü; `EtCO₂` ölü boşluk nedeniyle gerçek `PaCO₂`’yi olduğundan düşük gösterebilir!).',
        'Sıvı: Aşırı sıvıdan kesinlikle kaçın; 100–250 mL küçük boluslarla övolemi koru (Grup 2’de aşırı sıvı hızla pulmoner ödem yapar!).',
      ],
      emergenceAndExtubation: [
        'Derin analjezi (multimodal + rejyonal), aktif ısıtma (titreme PVR’yi fırlatır!), **Sugammadeks** ile tam NMB geri dönüşü (`TOFR ≥ 0,95`) ve nazik/öksürüksüz ekstübasyon (Grup 3 OSA/OHS’de post-op hemen CPAP/NIV; ağır PH olgusunda YBÜ’de kontrollü uyandırma!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ağır PH hastaları (tüm gruplarda RV disfonksiyonu varsa) **en az 24–72 saat YBÜ / yüksek bağımlılık ünitesinde** izlenir (ölümlerin çoğu post-op ilk 2–3 günde gelişen RV yetmezliği, PHT krizi, akciğer ödemi veya rekürren PE’ye bağlıdır!).',
      ],
      analgesiaStrategy: [
        'Opioid-tasarruflu multimodal analjezi (Parasetamol + periferik blok/yara yeri kateteri; hipoventilasyon ve hiperkapni yapan yüksek doz sistemik opioidlerden kaçın; NSAİİ’ler böbrek/sıvı retansiyonu, Grup 2 KY alevlenmesi ve PGI₂ inhibisyonu nedeniyle risklidir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Grup 1/4’te tüm oral PAH/CTEPH ilaçları en erken saatte yeniden başlanır (NPO uzarsa inhale İloprost / iNO / IV Sildenafil köprülemesi!). Grup 4 CTEPH’te **antikoagülasyon / VTE profilaksisi** cerrahi hemostaz sağlanır sağlanmaz başlatılır; Grup 2’de sıvı mobilizasyonu (2.–3. gün) diürezle izlenir; Grup 3’te bronkodilatör ve CPAP/O₂ devam eder.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ph-who-groups-1-to-5-perioperative-matrix',
      title: 'WHO Grup 1–5 Sınıflaması & Gruba Özgü Perioperatif Anestezi Farklılıkları',
      badge: 'ESC/ERS 2022 · AHA 2023',
      tone: 'amber',
      items: [
        '**Grup 1 — Pulmoner Arteriyel Hipertansiyon (PAH · ORPHA:182090):** Pre-kapiller (`PAWP ≤ 15, PVR > 2 WU`). İdiyopatik, kalıtsal (`BMPR2`), bağ dokusu hastalığı (sistemik skleroz!), KKH/Eisenmenger, portopulmoner HT, HIV. *Anestezi Odağı:* **PAH ilaçlarını (IV Epoprostenol t½ 3–6 dk!) ASLA kesme**; krizde **iNO / inhale İloprost** + **Vazopressin/NA** + erken VA-ECMO!',
        '**Grup 2 — Sol Kalp Hastalığına Bağlı PH (EN SIK · %65–80!):** Post-kapiller (`PAWP > 15`: **IpcPH** `PVR ≤ 2` veya **CpcPH** `PVR > 2`). HFrEF/HFpEF, mitral/aort kapak hastalığı. *Anestezi Odağı:* **Pulmoner vazodilatör (iNO/Sildenafil/Prostasiklin) VERME → ANİ AKCİĞER ÖDEMİ!** Öncelik: LV preload/afterload kontrolü, diürez, kapak hedefleri (ör. MS’de yavaş hız!), CpcPH’da ek olarak RV perfüzyonu (`OAB ≥ mPAP`) + Milrinon/Dobutamin.',
        '**Grup 3 — Akciğer Hastalıkları & Hipoksiye Bağlı PH:** Pre-kapiller (`PAWP ≤ 15`). KOAH, interstisyel akciğer hastalığı (İAH), OSA / OHS, yüksek irtifa. *Anestezi Odağı:* **Rutin PAH vazodilatörü VERME → HPV’yi bozup V/Q şantını ve hipoksemiyi artırır!** (İstisna: seçilmiş İAH-PH’da inhale Treprostinil). Öncelik: bronkodilatasyon, oto-PEEP önleme, kontrollü `SpO₂ %90–94`, bazal kronik `PaCO₂` korunması ve post-op CPAP/NIV.',
        '**Grup 4 — Kronik Tromboembolik PH (CTEPH):** Pre-kapiller (`PAWP ≤ 15`). Organize kronik PA trombüsleri; küratif tedavisi pulmoner endarterektomi (PEA) veya balon pulmoner anjiyoplasti (BPA), medikal tedavisi **Riosiguat** + **ömür boyu antikoagülasyon**. *Anestezi Odağı:* **Antikoagülasyon köprülemesi (LMWH/UFH) ve agresif VTE profilaksisi hayati!** Riosiguat devam eder (nitrat YASAK!), akut RV krizinde iNO/İloprost etkilidir.',
        '**Grup 5 — Belirsiz / Multifaktöriyel PH:** Hematolojik (orak hücreli anemi, kronik hemolitik anemi, myeloproliferatif), sistemik (sarkoidoz), metabolik (tiroid, glikojen depo) ve **KBY / yüksek debili diyaliz AV fistülü**. *Anestezi Odağı:* Altta yatan mekanizmaya özel yönetim (orak hücrede hipoksi/asidoz/hipotermi/dehidratasyon önleme + Hb optimizasyonu; KBY’de pre-op diyalizle kuru ağırlık!).',
      ],
    },
    {
      id: 'pah-targeted-drugs-perioperative-bridge',
      title: 'Grup 1 PAH & Grup 4 CTEPH Hedefe Yönelik İlaç Sınıfları & Perioperatif Köprüleme',
      badge: 'ESC/ERS 2022 · AHA 2023',
      tone: 'indigo',
      items: [
        'Prostasiklin Yolu: **IV Epoprostenol (Flolan®/Veletri® — t½ 3–6 dk!)**, **IV/SC/İnhale Treprostinil**, **İnhale İloprost (Ventavis® — 2,5–5 mcg q2–4h)**, oral IP agonisti **Seleksipag**. *Kural:* IV Epoprostenol hattına ASLA başka ilaç/bolus/flush bağlanmaz; 5 dk kesinti fatal rebound PHT yapar!',
        'Nitrik Oksit (NO–sGC–cGMP) Yolu: **Sildenafil (Revatio®)**, **Tadalafil**, sGC stimülatörü **Riosiguat (Adempas® — Grup 1 & Grup 4 CTEPH onaylı!)**. *Kural:* Nitratlarla (GTN/SNP) KESİNLİKLE kombine edilmez (şiddetli hipotansiyon!). Oral alınamıyorsa IV Sildenafil veya **iNO (20–40 ppm)** ile köprülenir.',
        'Endotelin Reseptör Antagonistleri (ERA): **Bosentan (Tracleer®)**, **Ambrisentan**, **Masitentan (Opsumit®)**. *Kural:* **Teratojeniktir** (gebelikte kontrendike); Bosentan güçlü **CYP3A4/2C9 indükleyicisidir** ve hepatotoksisite (AST/ALT) açısından izlenir.',
        'Yeni TGF-β / Activin Yolu: **Sotatercept** (SC q3w — 2024+ Grup 1 PAH onaylı; trombositopeni, kanama/epistaksis ve hemoglobin artışı/polisitemi yapabileceğinden pre-op CBC/koagülasyon kontrol edilir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Pulmoner Hipertansif Kriz (PHT Krizi) & Akut Sağ Ventrikül (RV) Yetmezliği',
    subtitle: 'İlk 60 Saniyede “RV Ölüm Sarmalı”nı Kırma Protokolü',
    triggers: [
      'Hipoksi, hiperkapni, asidoz, entübasyon/ekstübasyon ağrısı, yüksek PEEP/oto-PEEP veya CO₂ pnömoperitonyum',
      'IV Epoprostenol pompası durması / kateter tıkanması (Grup 1 rebound PHT!) veya Grup 4’te akut rekürren PE',
      'Hızlı Protamin, kemik çimentosu (BCIS!), hava/yağ embolisi, yeni başlangıçlı AF veya Grup 2’de akut LV/mitral dekompansasyon',
    ],
    recognition: [
      'İntraoperatif ani **EtCO₂ düşüşü** (pulmoner kan akımı çöküşünün ilk sinyali!) + **hızlı hipotansiyon (OAB ↓)** + **desatürasyon (SpO₂ ↓)**',
      'Yükselen CVP (> 15–20 mmHg), dev V dalgaları (akut triküspit yetmezliği) ve EKG’de yeni sağ dal bloğu / ST çökmesi / AF',
      'TEE’de masif dilate hipokinetik RV + sola itilmiş interventriküler septum (**D-şekilli boş LV!** — Grup 2’de ek olarak dilate/hiperdinamik ya da hipokinetik LV ve sol atriyum yüklenmesi!)',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ ANINDA KALDIR: Cerrahiyi/pnömoperitonyumu durdur (desuflasyon!), `%100 FiO₂` ver, PEEP’i `0–5 cmH₂O`’ya düşür (oto-PEEP varsa bağlantıyı anlık ayırıp akciğeri boşalt!), hafif hiperventilasyonla `pH ≥ 7,40–7,45` sağla (gerekirse IV NaHCO₃!), N₂O’yu kapat ve Epoprostenol pompasını kontrol et!',
      '2. RV KORONER PERFÜZYONUNU (OAB ≥ mPAP) ANINDA KURTAR: **IV Vazopressin** (0,5–2 Ü bolus + 0,02–0,04 Ü/dk) ve/veya **Noradrenalin** infüzyonuyla OAB’yi hızla hastanın mPAP’ının üzerine çıkar!',
      '3. WHO GRUBUNA GÖRE VAZODİLATÖR / LV KARARI: **Pre-kapiller PH (Grup 1 / Grup 4)** ise hemen **iNO (20–40 ppm)** veya **nebülize İloprost (5 mcg)** / **inhale Epoprostenol** / **inhale Milrinon (5 mg)** başlat! **Grup 2 (Sol Kalp / Akciğer Ödemi)** ise pulmoner vazodilatör yerine **IV Furosemid + LV inotrop (Dobutamin/Milrinon + NA)** ile sol kalbi boşalt!',
      '4. RV İNOTROPİ & RİTİM DESTEĞİ: **IV Dobutamin (2–5 mcg/kg/dk)** veya **Adrenalin (0,02–0,1 mcg/kg/dk)** ya da **IV Milrinon** (+ Vazopressin/NA ile!) ekle. Yeni AF/SVT varsa **anında senkronize kardiyoversiyon** uygula! Aşırı sıvı verme (CVP yüksekse sıvıyı kes!).',
      '5. REFRAKTER RV ŞOKU / ARREST: Standart KPR yüksek PVR’yi aşmakta zorlanır — erken **VA-ECMO** ekibini aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'Kardiyak Arrest & ACLS Protokolünü Aç',
  },
  quickChecklist: [
    'WHO PH Grubu (1–5) ve pre-kapiller (PAWP ≤ 15) vs post-kapiller (Grup 2 · PAWP > 15) fenotip teyit edildi; güncel EKO (< 3–6 ay: TAPSE/RV/LV/sPAP) gözden geçirildi',
    'Grup 1/4: Tüm PAH/CTEPH ilaçları (IV/SC prostasiklin ayrı özel lümende + yedek pompa!) kesintisiz devam ediyor; Grup 4 antikoagülasyon köprülemesi planlandı',
    'Grup 2’de pulmoner vazodilatör (akciğer ödemi) ve Grup 3’te rutin vazodilatör/oto-PEEP (V/Q bozulması) tuzakları ekipte vurgulandı',
    'Orta-ağır PH’da günübirlik cerrahi dışlandı; post-op 24–72 sa YBÜ yatağı ve multidisipliner onay alındı',
    'İndüksiyon öncesi uyanık invaziv arteriyel kateter + Vazopressin & Noradrenalin (+ Grup 1/4’te inhale iNO/İloprost) odada hazır',
    'N₂O kapalı, tek-doz spinal dışlandı, PEEP ≤ 5 / normokapni / normotermi ve küçük (100–250 mL) sıvı stratejisi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Sağ Kalp Yetmezliği — RHF (RV Ölüm Sarmalı, MAP > PAB & Aşırı Sıvı Tuzağı)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Kor Pulmonale — Akut ve Kronik (Grup 3 PH, Bazal PaCO₂, SpO₂ %88–92 & Polisitemi)',
      href: '#arac=comorbidities&sub=cor-pulmonale',
      badge: 'Grup 3 / ACP',
    },
    {
      label: 'Perikardiyal Efüzyon (PAH’ta Efüzyon Drenaj Yasağı & Pre-Op Triyaj)',
      href: '#arac=comorbidities&sub=pericardial-effusion',
      badge: 'Kritik Tuzak',
    },
    {
      label: 'Eisenmenger Sendromu (Grup 1 PAH-CHD)',
      href: '#arac=comorbidities&sub=eisenmenger-syndrome',
      badge: 'ORPHA:97214',
    },
    {
      label: 'Triküspit Yetmezliği (Sağ Kalp / RV Yükü)',
      href: '#arac=comorbidities&sub=tricuspid-regurgitation',
      badge: 'Komorbidite',
    },
    {
      label: 'Mitral Stenoz (Grup 2 Sol Kalp PH Prototipi)',
      href: '#arac=comorbidities&sub=mitral-stenosis',
      badge: 'Grup 2 PH',
    },
    {
      label: 'Obstrüktif Uyku Apnesi / OHS (Grup 3 PH)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Grup 3 PH',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (Grup 4 CTEPH Bridging)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Grup 4 CTEPH',
    },
    {
      label: 'Noradrenalin Protokolü',
      href: '#tedavi=norepinephrine',
      badge: 'Vazopressör',
    },
    {
      label: 'Dobutamin Protokolü',
      href: '#tedavi=dobutamine',
      badge: 'RV İnotrop',
    },
  ],
  references: [
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. European Heart Journal. 2022;43(38):3618-3731.',
      type: 'guideline',
      note: 'Güncel PH tanımı (mPAP > 20 mmHg), pre-kapiller vs IpcPH/CpcPH ayrımı (PAWP ≤ 15 vs > 15, PVR > 2 WU), WHO 1–5 grup sınıflaması, Grup 2/3 vazodilatör kontrendikasyonları ve Grup 4 CTEPH yönetimi.',
    },
    {
      citation:
        'Rajagopal S, Ruetzler K, Ghadimi K, et al. Evaluation and Management of Pulmonary Hypertension in Noncardiac Surgery: A Scientific Statement From the American Heart Association. Circulation. 2023;147(17):1317-1343.',
      type: 'guideline',
      note: 'Non-kardiyak cerrahide WHO grup bazlı 5 basamaklı PH risk değerlendirmesi, %3–18 perioperatif mortalite, Vazopressin/Noradrenalin ve seçici inhale pulmoner vazodilatör stratejisi.',
    },
    {
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. European Heart Journal. 2022;43(39):3826-3924.',
      type: 'guideline',
      note: 'PAH ilaçlarının perioperatif devamı (Sınıf I), PHT merkezi / YBÜ zorunluluğu ve post-op 48–72 saat izlem.',
    },
    {
      citation:
        'Orphanet Rare Disease Registry — Pulmonary Arterial Hypertension (ORPHA:182090).',
      type: 'orphan',
      note: 'WHO Grup 1 PAH nadir hastalık prevalansı (1–9/100.000), kalıtsal BMPR2, PVOD/PCH ayrımı ve gebelik mortalitesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Pulmonary Hypertension & Right Ventricular Failure.',
      type: 'textbook',
      note: 'RV ölüm sarmalı fizyolojisi, pre/post-kapiller yönetim farkları, FRC ventilasyon ve akut PHT krizi yönetimi.',
    },
  ],
};
