import { ComorbidityDefinition } from '../../types/comorbidities';

export const copd: ComorbidityDefinition = {
  id: 'copd',
  name: 'Kronik Obstrüktif Akciğer Hastalığı (KOAH / COPD)',
  englishName:
    'Chronic Obstructive Pulmonary Disease (COPD · GOLD 2026) — ARISCAT PPC Risk, Auto-PEEP/Bullae Safety, SpO₂ 88–92% & Prophylactic NIV Protocol',
  shortCode: 'KOAH / COPD',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'KOAH',
    'COPD',
    'Kronik Obstrüktif Akciğer Hastalığı',
    'Chronic Obstructive Pulmonary Disease',
    'Amfizem',
    'Kronik Bronşit',
    'Büllöz Akciğer',
    'GOLD',
    'GOLD 2026',
    'ARISCAT',
    'Oto-PEEP',
    'Auto-PEEP',
    'Dinamik Hiperinflasyon',
    'Hiperoksik Hiperkapni',
    'Kor Pulmonale',
    'MAT',
    'İnterskalen Blok',
    'BiPAP',
  ],
  tags: [
    { label: 'GOLD 2026 (FEV₁/FVC < 0,70) · PPC Riski 2–4× ↑ (ARISCAT!)', tone: 'amber' },
    { label: 'Hedef SpO₂ %88–92 (Kör O₂ = Mortalite ↑!) · Bazal PaCO₂ Koru', tone: 'rose' },
    { label: 'N₂O (Bül Rüptürü!) & Ağır KOAH’ta İnterskalen Blok (Frenik Felç!) ✕', tone: 'indigo' },
    { label: 'RR 8–12 · I:E 1:3–1:4 · Sugammadeks (TOFR ≥ 0,95) · Post-Op NIV!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · GOLD Report 2026 · ARISCAT (Anesthesiology 2010/2014) · Austin O₂ RCT (BMJ 2010) · STRONGER (2020) · Stoelting’s 8. Baskı',
  summary:
    'Kronik Obstrüktif Akciğer Hastalığı (**KOAH / COPD**; **GOLD 2026** tanımı: bronkodilatör sonrası `FEV₁/FVC < 0,70`), küçük havayolu hastalığı (kronik bronşit) ve parankim yıkımının (amfizem / elastik geri çekilme kaybı) birleşimiyle kalıcı, ilerleyici ekspiratuar hava akımı kısıtlanması yaratan sistemik bir hastalıktır. **Postoperatif Pulmoner Komplikasyonların (PPC: solunum yetmezliği, pnömoni, atelektazi, uzamış ventilasyon)** en güçlü bağımsız hasta risk faktörlerinden biridir (**2–4 kat artış**); ayrıca **Grup 3 Pulmoner HT / kor pulmonale**, **Multifokal Atriyal Taşikardi (MAT)** ve **KAH** sıklıkla eşlik eder. Altın anestezi stratejisi: (1) tüm **LABA/LAMA/ICS** inhalerleri kesmeden sürdürmek ve akut alevlenmede elektif vakayı **≥ 4 hafta** ertelemek, (2) mümkünse **rejyonal/torasik epidural** seçmek (*ancak ağır KOAH’ta ipsilateral frenik sinir felci yapan **interskalen bloktan** kaçın!*), (3) **N₂O’yu (bül rüptürü / tansiyon pnömotoraks!)** ve **Desfluran’ı** dışlamak, (4) intraoperatif **uzun ekspirasyon (`I:E 1:3–1:4`) + düşük hız (`8–12/dk`) + bazal `PaCO₂`** ile Oto-PEEP ve metabolik alkalozu önlemek, (5) **Sugammadeks (`TOFR ≥ 0,95`)** sonrası **hedef `SpO₂ %88–92`** ve yüksek riskte **proflaktik NIV (BiPAP)** uygulamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — KOAH’TA ASLA YAPMA',
    message:
      '1) BÜLLÖZ AMFİZEM / AĞIR KOAH’TA AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR — BÜLLERİ ŞİŞİRİP RÜPTÜR VE TANSİYON PNÖMOTORAKS YAPAR! 2) AĞIR KOAH’TA (GOLD 3–4 / FEV₁ < 1 L) İNTERSKALEN BRAKİYAL PLEKSUS BLOĞU YAPMA — ~%100 İPSİLATERAL FRENİK SİNİR FELCİ (FEV₁’DE %25–30 KAYIP) İLE AKUT SOLUNUM YETMEZLİĞİ GELİŞİR! 3) EKSTÜBASYON SONRASI KÖR YÜKSEK-FiO₂ OKSİJEN VERME — SpO₂ > %92 (NORMOKAPNİK KOAH’TA BİLE!) HİPEROKSİK HİPERKAPNİ VE MORTALİTEYİ ARTIRIR (HEDEF SpO₂ %88–92)! 4) KRONİK HİPERKAPNİK KOAH’I İNTRAOPERATİF 35 mmHg’YA HİPERVENTİLE ETME (POST-HİPERKAPNİK METABOLİK ALKALOZ!) VE ŞİDDETLİ OTO-PEEP HİPOTANSİYONUNDA DEVREYİ 10–20 SN AYIRMAYI UNUTMA!',
  },
  cockpitHighlights: [
    {
      label: 'Oksijen & CO₂ Hedefi',
      value: 'SpO₂ %88–92 · Bazal PaCO₂',
      detail: 'Austin BMJ 2010: Titre O₂ (%88–92) yüksek akıma göre mortaliteyi ciddi düşürür! Kronik PaCO₂’yi düşürme.',
      tone: 'rose',
    },
    {
      label: 'Ventilasyon & Oto-PEEP',
      value: 'RR 8–12 · I:E 1:3–1:4 · PEEP 4–6',
      detail: 'VT 6–8 mL/kg PBW · Pplato < 28–30 · Akım sıfıra dönmezse Oto-PEEP var! Ani hipotansiyonda devreyi ayır!',
      tone: 'amber',
    },
    {
      label: 'Rejyonal & İlaç Yasakları',
      value: 'TEA ✓ · İnterskalen ✕ · N₂O ✕',
      detail: 'Üst batın/toraksta torasik epidural PPC’yi azaltır; GOLD 3–4’te interskalen blok (frenik felç!) ve Desfluran ✕.',
      tone: 'indigo',
    },
    {
      label: 'Derlenme & Post-Op Destek',
      value: 'TOFR ≥ 0,95 · Proflaktik BiPAP',
      detail: 'Sugammadeks (STRONGER 2020) · GOLD 3–4/hiperkapnik KOAH’ta ekstübasyon sonrası hemen proflaktik NIV!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Elastik Geri Çekilme Kaybı, Dinamik Hiperinflasyon & Oto-PEEP: Amfizemde alveoler duvarların yıkımı küçük havayollarının dış desteğini (radyal traksiyon) yok eder → ekspirasyon sırasında havayolları erken kapanır (**hava hapsi / gas trapping**). Yüksek solunum hızı veya kısa ekspirasyon süresiyle gelişen **Oto-PEEP (intrinsic PEEP)** hem solunum işini katlar hem de intratorasik basıncı artırarak **venöz dönüşü kesip ani obstrüktif şoka** ve **bül rüptürü / tansiyon pnömotoraksa** yol açar!',
    'Hiperoksik Hiperkapni Mekanizması (SpO₂ > %92 Neden Öldürür? — Austin BMJ 2010): KOAH’ta kontrolsüz ek O₂ verilmesiyle `PaCO₂`’nin fırlamasının #1 nedeni sanılanın aksine yalnızca hipoksik dürtü baskılanması değil, esas olarak **HPV’nin (hipoksik pulmoner vazokonstriksiyon) bozulmasıyla alveoler ölü boşluğun (`VD/VT`) büyümesi** + **Haldane etkisi** (oksihemoglobinin CO₂’yi bırakması) + hipoksik dürtü azalmasıdır! Normokapnik KOAH alevlenmelerinde bile `SpO₂ %93–96` (`OR 1,98`) ve `%97–100` (`OR 2,97`) mortaliteyi `%88–92`’ye kıyasla belirgin artırır!',
    'Kronik Respiratuar Asidoz & Post-Hiperkapnik Alkaloz Tuzağı: İleri KOAH hastalarının kronik yüksek `PaCO₂`’si (ör. 52–60 mmHg) renal `HCO₃⁻` retansiyonuyla (`30–36 mmol/L`) kompanse edilmiştir. İntraoperatif agresif ventilasyonla `PaCO₂` hızla 35 mmHg’ya düşürülürse **şiddetli metabolik alkaloz (`pH > 7,55`)**, hipokalemi, aritmiler ve ekstübasyon sonrası ağır hipoventilasyon gelişir!',
    'Kardiyovasküler & Aritmi Kesişimi: Kronik hipoksemi + kapiller yatak kaybı → **Grup 3 Pulmoner HT** ve **sağ ventrikül yetmezliğine (kor pulmonale)** ilerler; sağ atriyal gerilme + hipoksemi + β₂-agonist/teofilin kullanımı **Multifokal Atriyal Taşikardi (MAT)** ve atriyal fibrilasyonu sık tetikler. Ortak sigara öyküsü nedeniyle **sessiz KAH** prevalansı çok yüksektir!',
  ],
  severityClassification: {
    title: 'GOLD 2026 Spirometrik Evreleme, ABE Gruplaması & ARISCAT PPC Riski',
    rows: [
      {
        stage: 'GOLD 1–2 (Hafif–Orta · FEV₁ ≥ %50 · Grup A–B)',
        criteria: 'Post-BD `FEV₁/FVC < 0,70`, `FEV₁ ≥ %50`, bazal normokapni, istirahat `SpO₂ ≥ %92–94`, yılda 0–1 orta alevlenme',
        anestheticImplication:
          'Düşük–orta PPC riski (ARISCAT < 26–44). Mevcut LABA/LAMA inhalerler devam eder; sigara bırakma, akciğer koruyucu ventilasyon (`I:E ≥ 1:2,5–1:3`) ve post-op hedef `SpO₂ %88–92` uygulanır.',
      },
      {
        stage: 'GOLD 3 (Ağır · FEV₁ %30–49 · Grup B–E)',
        criteria: 'Belirgin hava akımı kısıtlanması, sık alevlenmeler (Grup E: yılda ≥ 1–2 orta veya ≥ 1 hastaneye yatış!), sıklıkla üçlü inhaler (`ICS/LABA/LAMA`) ± biyolojik (Dupilumab/Mepolizumab)',
        anestheticImplication:
          '**Yüksek PPC riski!** Mümkünse **rejyonal/torasik epidural** (**interskalen blok ✕**), **N₂O & Desfluran ✕**, invaziv arteriyel hat (majör cerrahide), **Sugammadeks (`TOFR ≥ 0,95`)** ve post-op **HDU/YBÜ + erken NIV** hazır!',
      },
      {
        stage: 'GOLD 4 (Çok Ağır · FEV₁ < %30 · Kronik Hiperkapni / Ev O₂ / Kor Pulmonale)',
        criteria: '`FEV₁ < %30`, kronik hipoksemi (evde LTOT), gündüz hiperkapni (`PaCO₂ > 45–50`), büllöz amfizem, Grup 3 PH / sağ kalp yetmezliği, sıklıkla ARISCAT ≥ 45 (%42 PPC!)',
        anestheticImplication:
          '**EKSTREM PERİOPERATİF RİSK!** Elektif cerrahi endikasyonu ve minimal invaziv alternatifler sorgulanır. Zorunluysa: multidisipliner konsey, **pre-op pulmoner rehabilitasyon/IMT**, uyanık arter, **bazal PaCO₂ ventilasyonu**, **proflaktik post-ekstübasyon BiPAP/NIV** ve **mutlak YBÜ**!',
      },
      {
        stage: 'Akut KOAH Alevlenmesi (ECOPD — Artan Dispne, Pürülan Balgam, Akut Asidoz)',
        criteria: 'Son 4 haftada yeni/artan pürülan balgam, ateş, wheezing, artan kurtarıcı ihtiyacı veya akut respiratuar asidoz (`pH < 7,35`)',
        anestheticImplication:
          '**TÜM ELEKTİF CERRAHİLERİ ≥ 4 HAFTA ERTELE!** Önce sistemik steroid (PO Prednizolon 40 mg × 5 gün) + SABA/SAMA + endikasyon varsa antibiyotik + NIV ile bazale dönmesi beklenir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut Alevlenmede Elektif Cerrahiyi ≥ 4 Hafta Ertele — Tüm İnhalerleri (LABA/LAMA/ICS) Sabah Kesinlikle Ver!',
      content:
        'Yeni pürülan balgam, ateş, artan dispne veya son 4 haftada alevlenme varsa elektif cerrahi ertelenir (ARISCAT’ta son 1 ayda solunum enfeksiyonu tek başına +17 puan ekler!). Stabil hastada tüm **LABA, LAMA, ICS, Ensifentrin** ve **Dupilumab/Mepolizumab** tedavileri kesintisiz sürdürülür; indüksiyon öncesi **inhale Salbutamol + İpratropyum** bronkospazmı azaltır.',
    },
    {
      number: 2,
      title: 'Oksijen Hedefi Her Zaman `SpO₂ %88–92` — Ekstübasyon Sonrası Asla Kör Yüksek Akım O₂ Verme!',
      content:
        '**Austin RCT (BMJ 2010)** ve **Echevarria (EMJ 2021):** KOAH’ta (bazal normokapnik olanlarda dahi!) `SpO₂ > %92` tutulması hiperoksik hiperkapni (`VD/VT ↑` + Haldane) ve hastane içi mortaliteyi belirgin artırır! İndüksiyon preoksijenasyonu sonrası tüm intraoperatif (mümkün olan en düşük `FiO₂` ile `SpO₂ %90–94`) ve **özellikle postoperatif spontan solunumda hedef `SpO₂ %88–92`** olmalıdır!',
    },
    {
      number: 3,
      title: 'Rejyonal & Torasik Epidural Altın Standarttır — Ama Ağır KOAH’ta İnterskalen Bloktan KAÇIN!',
      content:
        'Genel anestezi + ETT’den kaçınmak (periferik blok, lokal, spinal/epidural) PPC riskini keskin azaltır; üst abdominal ve torasik cerrahilerde **Torasik Epidural Analjezi (TEA)** ağrısız öksürük ve derin inspiryum sağlayarak pnömoniyi/re-entübasyonu düşürür. **KRİTİK İSTİSNA:** Standart **interskalen brakiyal pleksus bloğu** ~%100 ipsilateral **frenik sinir felci** (`FEV₁`’de %25–30 kayıp) yaptığından `FEV₁ < 1 L` / GOLD 3–4 KOAH’ta **kontrendikedir** (yerine supraskapular+aksiller veya infraklaviküler/aksiller blok seç!).',
    },
    {
      number: 4,
      title: 'N₂O (Bül Rüptürü!) & Desfluran’ı Dışla — Sevofluran veya Propofol TIVA Seç!',
      content:
        '**N₂O** amfizematöz büllere azottan 34 kat hızlı difüze olarak bül hacmini büyütür ve **tansiyon pnömotoraks** yapar — büllöz KOAH’ta KESİNLİKLE YASAKTIR! **Desfluran** öksürük ve bronkospazm tetikler → **Sevofluran** (non-irritan bronkodilatör) veya **Propofol TIVA** tercih edilir.',
    },
    {
      number: 5,
      title: 'Oto-PEEP & Alkaloz Önleyici Ventilasyon: `VT 6–8 mL/kg PBW` · `RR 8–12` · `I:E 1:3–1:4` · Bazal `PaCO₂`!',
      content:
        'Ekspirasyon akım–zaman grafiğinin bir sonraki nefesten önce **sıfıra dönmesini** sağla! Düşük solunum hızı (**8–12/dk**), uzun ekspirasyon (**`I:E 1:3–1:4`**), ılımlı **eksternal PEEP (`4–6 cmH₂O`** — içsel PEEP’in ≤ %80’i) ve **bazal kronik `PaCO₂` (hedef `pH 7,35–7,42`)** ile hem Oto-PEEP şokunu hem de post-hiperkapnik alkalozu önle!',
    },
    {
      number: 6,
      title: 'Sugammadeks (`TOFR ≥ 0,95`) + Uzun Etkili NMB/Opioid Yasağı — Rezidüel Güçsüzlük KOAH’ta Öldürür!',
      content:
        'KOAH hastalarında solunum kas rezervi minimaldir; en hafif rezidüel kürarizasyon (`TOFR 0,80`) veya uzun etkili opioid birikimi anında akut hiperkapnik solunum yetmezliği ve pnömoni yapar! Uzun etkili NMB’lerden kaçın; **Roküronyum + kantitatif `TOFR ≥ 0,95` + Sugammadeks** (STRONGER 2020) ve **opioid-sparing multimodal / epidural analjezi** kullan!',
    },
    {
      number: 7,
      title: 'Yüksek Riskli KOAH’ta Ekstübasyon Sonrası Hemen Proflaktik NIV (BiPAP) + Sigara / IMT Optimizasyonu!',
      content:
        'GOLD 3–4, kronik hiperkapni (`PaCO₂ > 45`), yüksek ARISCAT (`≥ 45`) veya majör üst abdominal/torasik cerrahi geçiren KOAH hastalarında **ekstübasyon sonrası proflaktik BiPAP / NIV** (gerekirse düşük-FiO₂ HFNC ile dönüşümlü) re-entübasyonu ve mortaliteyi anlamlı azaltır! Elektif cerrahiden **≥ 4–8 hafta önce sigara bırakma** ve **inspiratuar kas eğitimi (IMT)** PPC’leri yarı yarıya düşürebilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O — Büllöz Amfizem / İleri KOAH)',
        detail:
          'Amfizematöz büllere hızla difüze olup genişleme, rüptür ve **tansiyon pnömotoraks** yapar; ayrıca Grup 3 PH varsa PVR’yi artırır.',
        alternative: 'O₂ / Hava karışımı (mümkün olan en düşük FiO₂ ile SpO₂ %90–94)',
      },
      {
        agent: 'Desfluran & Histamin Salgılatan Ajanlar (Atraküryum, Mivaküryum, Hızlı IV Morfin)',
        detail:
          'Desfluran keskin havayolu irritasyonuyla şiddetli öksürük ve bronkospazm yapar; histamin salınımı obstrüksiyonu ve hipotansiyonu ağırlaştırır.',
        alternative: 'Sevofluran veya Propofol TIVA · Roküronyum / Sisatraküryum · Fentanil / Remifentanil',
      },
      {
        agent: 'Ağır KOAH’ta (GOLD 3–4 / FEV₁ < 1 L) Standart İnterskalen Brakiyal Pleksus Bloğu',
        detail:
          '~%100 ipsilateral **frenik sinir paralizisi** (`FEV₁` ve `FVC`’de %25–30 akut düşüş!) → solunum rezervi sınırlı KOAH’ta ani hiperkapnik solunum arresti!',
        alternative: 'Aksiller / infraklaviküler blok · Omuzda diyafram koruyucu supraskapular + aksiller sinir bloğu',
      },
      {
        agent: 'Post-Op Kontrolsüz Yüksek-FiO₂ Oksijen (SpO₂ > %92) & Benzodiazepin / Bazal PCA',
        detail:
          'Yüksek O₂ `VD/VT` artışı + Haldane etkisiyle hiperkapnik asidoz ve mortaliteyi artırır (Austin BMJ 2010); benzodiazepin/bazal PCA santral solunum dürtüsünü susturur.',
        alternative: 'Ventüri maske / düşük akımlı kanül ile hedef SpO₂ %88–92 + BiPAP/NIV · Multimodal / TEA analjezi',
      },
      {
        agent: 'Non-Selektif β-Blokerler (Propranolol · Oftalmik Timolol) & Uzun Etkili NMB (Panküronyum)',
        detail:
          'Non-selektif β-blokerler bronkokonstriksiyonu ağırlaştırır; uzun etkili NMB’ler yüksek rezidüel paralizi ve post-op pnömoni riski taşır.',
        alternative: 'KAH/KY varsa kardiyoselektif β₁-bloker (Metoprolol / Bisoprolol — KOAH’ta güvenli ve mortaliteyi azaltır!) · Roküronyum + Sugammadeks',
      },
    ],
    caution: [
      {
        agent: 'Neostigmin (NMB Geri Dönüşü)',
        detail:
          'Muskarinik etkiyle bronkospazm ve yoğun bronkosekresyon yapabilir → KOAH’ta Roküronyum için **Sugammadeks** açıkça tercih edilir.',
      },
      {
        agent: 'Eşlik Eden Grup 3 PH İçin Rutin PAH Vazodilatörleri (Sildenafil, Bosentan vb.)',
        detail:
          'KOAH’ta HPV’yi bozarak şantı ve hipoksemiyi artırır — rutin kullanılmaz (bkz. Pulmoner Hipertansiyon Grup 3 protokolü!).',
      },
      {
        agent: 'Teofilin / Roflumilast (PDE4 İnhibitörü) & Kronik Loop Diüretikler',
        detail:
          'Teofilin MAT ve ventriküler aritmi eşiğini düşürür; kronik loop diüretikler hipokalemi + kontraksiyon metabolik alkalozuyla solunum dürtüsünü daha da bastırır.',
      },
    ],
    preferred: [
      {
        agent: 'Torasik Epidural Analjezi (TEA) · Periferik Bloklar (Frenik Koruyucu) · Lokal/Spinal',
        detail:
          'Üst abdominal/torasik cerrahide TEA sistemik opioid yükünü azaltır, derin nefes/öksürüğü korur ve PPC/pnömoni oranlarını belirgin düşürür.',
      },
      {
        agent: 'Sevofluran (Bronkodilatör) · Propofol · Kısa Etkili Opioid (Remifentanil/Fentanil) · Ketamin',
        detail:
          'Hızlı derlenme, minimal rezidüel solunum depresyonu ve aktif bronkodilatasyon sağlar.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOFR ≥ 0,95) + Pre-Op İnhale Salbutamol & İpratropyum',
        detail:
          'STRONGER (2020) çalışmasında Sugammadeks post-op solunum yetmezliği ve PPC’yi anlamlı azaltmıştır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Bronkodilatörler & Üçlü Tedavi (LAMA, LABA, ICS/LABA/LAMA, İnhale Ensifentrin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM + İNHALERİ GETİR',
        timing: 'Sabah dozları tam alınır; indüksiyon öncesi gerekirse ek SABA + SAMA (Salbutamol + İpratropyum) uygulanır.',
        rationale:
          'GOLD 2026: İkili/üçlü bronkodilatasyonun kesilmesi hava akımı direncini ve perioperatif bronkospazmı artırır.',
      },
      {
        drugClass: 'GOLD 2026 Biyolojik Ajanları (Dupilumab, Mepolizumab) & Kronik Azitromisin',
        action: 'continue',
        actionLabel: 'DEVAM ET (AZİTROMİSİNDE QTc KONTROL ET)',
        timing: 'Rutin takvimde sürdürülür; profilaktik Azitromisin alanlarda pre-op EKG’de **QTc** kontrol edilir.',
        rationale:
          'Eozinofilik/sık alevlenen KOAH’ta stabiliteyi korur.',
      },
      {
        drugClass: 'Kardiyoselektif β₁-Blokerler (KAH / HFrEF Eşlik Ediyorsa: Bisoprolol, Metoprolol, Nebivolol)',
        action: 'continue',
        actionLabel: 'KESME — KOAH’TA GÜVENLİ VE KARDİYOPROTEKTİF!',
        timing: 'Ameliyat sabahı normal dozda devam eder.',
        rationale:
          'GOLD 2026: Kardiyovasküler endikasyonu olan KOAH hastasında kardiyoselektif β₁-blokerler güvenlidir ve kesilmemelidir.',
      },
      {
        drugClass: 'Kronik Sistemik Steroid (≥ 5 mg/gün Prednizolon > 3–4 Hafta veya Sık Alevlenme OCS Kürleri)',
        action: 'stress_dose',
        actionLabel: 'DEVAM ET + MAJÖR CERRAHİDE HPA STRES DOZU',
        timing: 'Sabah oral doz + majör cerrahide IV Hidrokortizon 100 mg indüksiyon / 200 mg/24 sa.',
        rationale:
          'Adrenal supresyon kaynaklı perioperatif hipotansiyon ve şoku önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut KOAH Alevlenmesi (Yeni Pürülan Balgam, Ateş, Artan Wheezing/Dispne veya Akut Respiratuar Asidoz)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ≥ 4 HAFTA ERTELE & TEDAVİ ET!',
      detail:
        'Alevlenme sırasında elektif cerrahi post-op pnömoni, solunum yetmezliği ve mortaliteyi dramatik artırır; steroid + bronkodilatör + antibiyotik ile tam bazal stabilizasyon beklenir.',
    },
    {
      condition: 'Stabil KOAH (GOLD 1–3, Optimal İnhaler Tedavide, Akut Enfeksiyon/Alevlenme Yok)',
      decision: 'proceed',
      decisionLabel: 'OPTİMİZASYON & PPC ÖNLEMLERİYLE İLERLENEBİLİR',
      detail:
        'Mümkünse sigara bırakma (≥ 4–8 hf ideal; 24–48 sa bile COHb’yi düşürür!), ARISCAT risk katmanlaması, rejyonal/TEA ve proflaktik NIV planıyla yapılır.',
    },
    {
      condition: 'GOLD 4 (FEV₁ < %30) + Dekompanse Kor Pulmonale / Ağır Hiperkapni / ARISCAT ≥ 45 — Düşük Yararlı Elektif Cerrahi',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER KONSEY · MİNİMAL İNVAZİV ALTERNATİF / PRE-HAB!',
      detail:
        'Cerrahi zorunluysa pre-op pulmoner rehabilitasyon + inspiratuar kas eğitimi (IMT) + YBÜ/proflaktik NIV yatağı garanti altına alınarak yapılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '**GOLD 2026 & ARISCAT Değerlendirmesi:** Efor kapasitesi (mMRC/METs), balgam miktarı/renginde değişiklik, son 1 yıldaki alevlenme ve hastane/NIV/entübasyon öyküsü, ev oksijeni (LTOT) veya ev BiPAP kullanımı ve sigara durumu sorgulanır.',
        'Kardiyovasküler eşlikçiler taranır: KAH, kalp yetersizliği, **sağ kalp yetmezliği (JVD, pretibial ödem — Grup 3 PH!)**, aritmi (AF / **MAT**) ve **OSA (KOAH + OSA Overlap Sendromu!)**.',
        'Fizik muayenede istirahat oda havası **SpO₂**, fıçı göğüs, yardımcı solunum kası kullanımı, uzamış ekspiryum, wheezing ve büllöz/sessiz akciğer alanları değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        '**Bazal Arteriyel Kan Gazı (AKG — GOLD 3–4, SpO₂ < %92–94, Majör Cerrahi veya Ev O₂):** İntraoperatif korunacak **bazal kronik `PaCO₂`** ve renal `HCO₃⁻` düzeyini belirler!',
        '**Spirometri (SFT):** Stabil bilinen KOAH’ta non-torasik minör cerrahide rutin şart değildir; ancak **akciğer rezeksiyonu (torasik cerrahi — `ppoFEV₁` & `ppoDLCO`)**, yeni/ilerleyici dispne veya açıklanamayan hipoksemide istenir.',
        '**PA Akciğer Grafisi / BT (Seçilmiş Vakada):** Büyük **amfizematöz büller** (N₂O yasağı + barotravma riski!), pnömoni/infiltrat veya pulmoner hipertansiyon bulguları.',
        '**12-Derivasyon EKG, Hemogram, Elektrolitler & EKO (Gerekirse):** **MAT / AF / RVH / P pulmonale**, sekonder **polisitemi (Hb/Htc ↑)**, diüretik/SABA hipokalemisi ve kor pulmonale şüphesinde EKO (TAPSE/sPAP/LV).',
      ],
      optimizationAndConsults: [
        '**Sigara Bırakma (Ne Kadar Erken O Kadar İyi):** `12–24 saat` → COHb ve nikotin düşer (oksijen sunumu artar!); `≥ 4–8 hafta` → mukosiliyer klirens toparlanır ve PPC anlamlı azalır! *Kısa süre kala bırakmak riski artırmaz — her zaman bırakmayı öner!*',
        '**Pre-op Pulmoner Rehabilitasyon & IMT:** ARISCAT ≥ 45 yüksek riskli elektif cerrahilerde pre-op **inspiratuar kas eğitimi (IMT)** ve göğüs fizyoterapisi PPC’leri %50’ye kadar azaltabilir.',
        'İndüksiyondan 15–30 dk önce **inhale Salbutamol + İpratropyum** ver; GOLD 3–4 / hiperkapnik hastada **post-op YBÜ/HDU + BiPAP** yatağını rezerve et.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih:** Periferik sinir bloğu (**GOLD 3–4’te interskalen blok ✕!**), lokal veya nöraksiyel anestezi (hipoventilasyonsuz hafif sedasyon + `EtCO₂`!).',
        'Üst abdominal / torasik majör cerrahide: **Genel Anestezi + Torasik Epidural Analjezi (TEA)** kombinasyonu altın standarttır! Genel anestezide **Sevofluran** (veya Propofol TIVA), **N₂O & Desfluran KESİNLİKLE ✕!**',
      ],
      monitoringAndAccess: [
        'Sürekli kapnografi (**köpekbalığı yüzgeci** ve artmış `PaCO₂ − EtCO₂` gradientine dikkat — KOAH’ta `EtCO₂`, gerçek `PaCO₂`’yi **10–15 mmHg düşük** gösterebilir!), akım–zaman eğrisi (**Oto-PEEP takibi!**) ve **kantitatif TOF** zorunludur.',
        'GOLD 3–4, kronik hiperkapni veya majör cerrahide **invaziv arteriyel kateter** (seri AKG ile gerçek `PaCO₂ / pH` doğrulaması ve Oto-PEEP/RV hipotansiyon takibi!). *Uyarı:* Büllöz amfizemde SVK gerekiyorsa **subklavyen yerine USG eşliğinde internal juguler ven** seç (pnömotoraks riskini en aza indir!).',
      ],
      ventilationFluidPosition: [
        'Akciğer & Oto-PEEP Koruyucu Ventilasyon: **`VT 6–8 mL/kg PBW`**, **düşük solunum hızı (`8–12/dk`)**, **uzun ekspirasyon (`I:E 1:3–1:4`)**, **eksternal PEEP `4–6 cmH₂O`** (aşırı PEEP’ten kaçın!), **`Pplato < 28–30 cmH₂O`**, **`FiO₂` titre (`SpO₂ %90–94`)** ve **bazal kronik `PaCO₂` (`pH 7,35–7,42`)**!',
        'Akım–zaman grafiğinde ekspiratuar akım sıfıra ulaşmıyorsa **Oto-PEEP** birikiyordur → hızı düşür / ekspirasyonu uzat! **Laparoskopi:** CO₂ absorbsiyonu hiperkapniyi hızla artırır → düşük pnömoperitonyum basıncı (`≤ 10 mmHg`) ve sık AKG!',
        'Sıvı: Kısıtlayıcı / hedefe yönelik övolemi (aşırı sıvı pulmoner ödem, gaz değişim bozukluğu ve RV yetmezliği yapar).',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Şartları: **Kantitatif `TOFR ≥ 0,95`** (**Sugammadeks!**), normotermi, öksürüksüz/ağrısız uyanıklık (TEA / IV Lidokain), **bazal `PaCO₂` ve `pH ≥ 7,32–7,35`** ve **30–45° oturur pozisyon**.',
        'Ekstübasyonun hemen ardından yüksek-FiO₂ maske yerine **hedef `SpO₂ %88–92`** kontrollü O₂ veya GOLD 3–4 / hiperkapnik hastada **doğrudan proflaktik BiPAP/NIV** başlat!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**Hedef Oksijen (`SpO₂ %88–92`):** Tüm KOAH hastalarında (normokapnik olanlar dahil!) post-op Ventüri maske (%24–28) veya düşük akımlı nazal kanülle **`SpO₂ %88–92`** korunur; `SpO₂ > %92` ise O₂ kısılır!',
        '**Proflaktik / Erken Kurtarma NIV (BiPAP):** GOLD 3–4, kronik hiperkapni veya post-op akut respiratuar asidozda (`pH 7,25–7,35`, `PaCO₂ > 45`) **BiPAP (IPAP 12–18 / EPAP 4–6 cmH₂O)** derhal başlatılır (re-entübasyonu ve mortaliteyi %50’ye kadar azaltır!).',
        'Yatak başı **30–45°**, erken mobilizasyon, göğüs fizyoterapisi / insentif spirometri ve yüksek riskte (ARISCAT ≥ 45 / GOLD 3–4) **24–48 sa YBÜ/HDU** izlemi.',
      ],
      analgesiaStrategy: [
        '**Torasik Epidural Analjezi (TEA)** veya periferik/fasyal plan blokları (ESP/TAP) + **Parasetamol + NSAİİ** (KBY/KY yoksa) — sistemik opioidleri minimal tutarak solunum depresyonu ve atelektaziyi önle!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Tüm kronik inhalerler (LAMA/LABA/ICS) PACU’dan itibaren derhal sürdürülür; akut bronkospazm veya alevlenme gelişirse kısa sistemik steroid (**Prednizolon 40 mg/gün × 5 gün**) + nebülize SABA/SAMA eklenir. Post-op **MAT / AF** gelişirse önce **hipoksi, hiperkapni, hipokalemi/hipomagnezemi ve bronkodilatör toksisitesini** düzelt!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'copd-ariscat-and-smoking-timeline',
      title: 'ARISCAT PPC Risk Skoru (Canet 2010) & Sigara Bırakma Fizyoloji Takvimi',
      badge: 'ARISCAT · Pre-Op',
      tone: 'amber',
      items: [
        '**ARISCAT 7 Parametre (Maks 123 Puan):** Yaş (`51–80` = 3 · `> 80` = 16) · Pre-op `SpO₂` (`%91–95` = 8 · `≤ %90` = 24) · **Son 1 Ayda Solunum Enfeksiyonu** (`+17`) · Pre-op Anemi `Hb ≤ 10 g/dL` (`+11`) · **Cerrahi Kesi** (Üst Batın `+15` · İntratorasik `+24`) · **Süre** (`2–3 sa` = 16 · `> 3 sa` = 23) · Acil Cerrahi (`+8`).',
        '**ARISCAT Risk Sınıfları:** **< 26 puan** = Düşük Risk (%1,6 PPC) · **26–44 puan** = Orta Risk (%13,3 PPC) · **≥ 45 puan** = **Yüksek Risk (%42,1 PPC → pre-op IMT, TEA, Sugammadeks, proflaktik NIV/YBÜ!)**.',
        '**Sigara Bırakma Takvimi (Ameliyattan Ne Kadar Önce?):** **12–24 saat** → Karboksihemoglobin (COHb) ve nikotin düşer (dokuya O₂ sunumu ve koroner denge hemen düzelir!) · **1–2 hafta** → Mukosiliyer klirens toparlanmaya başlar · **≥ 4–8 hafta** → Balgam hacmi, havayolu hiperreaktivitesi ve **PPC / yara enfeksiyonu riski anlamlı düşer!** (*Asla “geç kaldın, bırakma” deme!*).',
      ],
    },
    {
      id: 'copd-gold-2026-and-cardiopulmonary',
      title: 'GOLD 2026 Yeni Tedavileri & KOAH’ta Kardiyopulmoner Kesişim (MAT · Grup 3 PH · Overlap)',
      badge: 'GOLD 2026',
      tone: 'indigo',
      items: [
        '**GOLD 2026 Yeni İlaçlar:** Çift bronkodilatasyon (`LABA + LAMA`) ve biyobelirteç (kan eozinofili) kılavuzlu üçlü tedavi (`ICS/LABA/LAMA`) temeldir; **GOLD 2025/2026** ayrıca inhale dual PDE3/PDE4 inhibitörü **Ensifentrin** ve eozinofilik sık alevlenen KOAH’ta biyolojikler (**Dupilumab, Mepolizumab**) için öneriler içerir — tümü perioperatif sürdürülür.',
        '**Multifokal Atriyal Taşikardi (MAT):** İleri KOAH hastasında intra/post-op gelişen düzensiz taşikardide (≥ 3 farklı P dalgası morfolojisi!) **kardiyoversiyon ETKİSİZDİR** → ilk tedavi **hipoksi/hiperkapniyi düzeltmek + IV Magnezyum + K⁺ replasmanı + gerekirse Metoprolol/Esmolol/Verapamil**!',
        '**KOAH + OSA “Overlap Sendromu” & Grup 3 PH:** İkisinin birlikteliği derin nokturnal hipoksemi, ağır hiperkapni ve kor pulmonaleyi katlar → post-op **BiPAP + hedef `SpO₂ %88–92`** ve Grup 3 PH’da rutin PAH vazodilatöründen kaçınma esastır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ağır Oto-PEEP Şoku / Bül Rüptürü (Tansiyon Pnömotoraks) & Post-Op Hiperkapnik KOAH Krizi',
    subtitle: 'İlk 60 Saniyede Hiperinflasyon & Akut Solunum Yetmezliği Kurtarma Protokolü',
    triggers: [
      'Yüksek solunum hızı / kısa ekspirasyonla gelişen masif dinamik hiperinflasyon (Oto-PEEP) veya bül rüptürü (N₂O / barotravma)',
      'Post-op kontrolsüz yüksek-FiO₂ O₂ (SpO₂ > %92), opioid/sedatif veya rezidüel NMB ile akut respiratuar asidoz (pH < 7,25–7,30)',
      'İntraoperatif ağır bronkospazm veya akut sağ kalp (RV) dekompansasyonu',
    ],
    recognition: [
      '**Oto-PEEP Şoku / Tansiyon Pnömotoraks:** Ani derin **hipotansiyon / PEA arrest**, yükselen `Ppeak` ve `Pplato`, ekspiratuar akımın sıfıra dönmemesi; pnömotoraksta tek taraflı solunum sesi kaybı + trakeal deviasyon + JVD!',
      '**Post-Op Hiperkapnik Kriz:** Somnolans/konfüzyon (**CO₂ narkozu**), paradoksal solunum, `SpO₂` ek O₂ ile %95 görünse bile AKG’de **`pH < 7,30` ve `PaCO₂` bazalin > 10–15 mmHg üstünde!**',
    ],
    immediateSteps: [
      '1. İNTRAOP ANİ HİPOTANSİYONDA İLK MANEVRA — OTO-PEEP DEKOMPRESYONU: **Solunum devresini ETT’den 10–20 saniye ayır** ve göğüse nazik ekspiratuar bası uygula! Kan basıncı hızla yükselirse tanı **Oto-PEEP**’tir → ventilatörü **RR 8–10/dk, `I:E 1:4`, düşük PEEP** ile yeniden kur, bronkospazmı tedavi et (**Sevofluran ↑, Salbutamol + İpratropyum, IV Magnezyum/Steroid**)!',
      '2. KAN BASINCI DÜZELMİYORSA → TANSİYON PNÖMOTORAKS DIŞLA (BÜL RÜPTÜRÜ!): Tek taraflı ses kaybı / akciğer USG’de kayma yokluğu varsa **N₂O’yu derhal kapat (açıksa)**, `%100 O₂` ver ve **acil iğne/parmak torakostomi + göğüs tüpü** uygula!',
      '3. POST-OP AKUT HİPERKAPNİK ASİDOZ (`pH 7,25–7,35`) → ACİL BiPAP (NIV): Kontrolsüz yüksek O₂’yi hemen **`SpO₂ %88–92`** hedefine kıs; **BiPAP (`IPAP 14–20 / EPAP 4–6 cmH₂O`)**, nebülize **Salbutamol + İpratropyum** ve **IV Metilprednizolon 40 mg** başlat! Opioid/NMB artığı varsa **titre IV Nalokson (20–40 mcg)** / **Sugammadeks** uygula!',
      '4. NIV BAŞARISIZLIĞI / KOMA / `pH < 7,20` → ENTÜBASYON & KADEMELİ PaCO₂ DÜŞÜRÜMÜ: Havayolu korunamıyorsa entübe et; entübasyon sonrası **`PaCO₂`’yi bir anda 35’e indirme** (kademeli düşürerek `pH 7,32–7,40` hedefle), uzun ekspirasyon (`I:E 1:3–1:4`) koru ve YBÜ’ye devret!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolünü Aç',
  },
  quickChecklist: [
    'GOLD evresi, son 4 hafta alevlenme/enfeksiyon yokluğu, ARISCAT PPC skoru ve sigara bırakma durumu değerlendirildi',
    'GOLD 3–4 / SpO₂ < %92–94 / majör cerrahide bazal AKG (kronik PaCO₂ & HCO₃⁻), EKG (MAT/AF/RVH) ve bül/EKO kontrol edildi',
    'Tüm kronik inhalerler (LAMA/LABA/ICS) ve kardiyoselektif β₁-blokerler ameliyat sabahı devam etti; pre-op Salbutamol + İpratropyum verildi',
    'N₂O, Desfluran, histamin ajanları ve GOLD 3–4’te interskalen blok (frenik felç!) dışlandı; üst batın/toraksta TEA planlandı',
    'Ventilatör: VT 6–8 mL/kg PBW · RR 8–12 · I:E 1:3–1:4 · PEEP 4–6 · bazal PaCO₂ (alkaloz önlemi!) · Oto-PEEP devre ayırma planı hazır',
    'Kantitatif TOFR ≥ 0,95 (Sugammadeks) + post-op kesin hedef SpO₂ %88–92 + yüksek riskte proflaktik BiPAP/NIV ve YBÜ/HDU hazır',
  ],
  contextualLinks: [
    {
      label: 'Non-İnvaziv Ventilasyon (KOAH Alevlenme & Post-Op BiPAP)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Kritik',
    },
    {
      label: 'Tansiyon Pnömotoraks Protokolü (Bül Rüptürü Acili)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Yüksek Ppeak & Bronkospazm Acil Protokolü',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG Analizi (Kronik Respiratuar Asidoz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Multifokal Atriyal Taşikardi (MAT — KOAH Aritmisi!)',
      href: '#arac=comorbidities&sub=multifocal-atrial-tachycardia',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 3 KOAH-PH & Kor Pulmonale)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Grup 3 PH',
    },
    {
      label: 'Kor Pulmonale — Akut ve Kronik (Bazal PaCO₂, Polisitemi & Diüretik Alkalozu)',
      href: '#arac=comorbidities&sub=cor-pulmonale',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Astım (Bronkospazm & Status Astmatikus Ayırıcı Yönetimi)',
      href: '#arac=comorbidities&sub=asthma',
      badge: 'Komorbidite',
    },
    {
      label: 'Sugammadeks Protokolü (STRONGER PPC Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for Prevention, Diagnosis and Management of COPD: 2026 Report. Bethesda: GOLD; 2026.',
      type: 'guideline',
      note: 'Güncel GOLD 2026: spirometrik tanı (FEV₁/FVC < 0,70), ABE sınıflaması, ikili/üçlü bronkodilatasyon, Ensifentrin, Dupilumab/Mepolizumab, kardiyoselektif β₁-bloker güvenliği ve Grup 3 PH.',
    },
    {
      citation:
        'Austin MA, Wills KE, Blizzard L, Walters EH, Wood-Baker R. Effect of high flow oxygen on mortality in chronic obstructive pulmonary disease patients in prehospital setting: randomised controlled trial. BMJ. 2010;341:c5462 & Echevarria C, et al. Emerg Med J. 2021;38(3):170-177.',
      type: 'trial',
      note: 'KOAH’ta titre O₂ (hedef SpO₂ %88–92) stratejisinin yüksek akımlı O₂’ye kıyasla mortaliteyi anlamlı düşürdüğünü (normokapnik KOAH dahil!) kanıtlayan çalışmalar.',
    },
    {
      citation:
        'Canet J, Gallart L, Gomar C, et al.; ARISCAT Group. Prediction of postoperative pulmonary complications in a population-based surgical cohort. Anesthesiology. 2010;113(6):1338-1350 & Mazo V, et al. Anesthesiology. 2014;121(2):219-231.',
      type: 'trial',
      note: '7 parametreli ARISCAT PPC risk skoru (< 26 düşük %1,6 · 26–44 orta %13,3 · ≥ 45 yüksek %42,1) ve çok merkezli dış doğrulaması.',
    },
    {
      citation:
        'Kheterpal S, Vaughn MT, Dubovoy TZ, et al. Sugammadex versus Neostigmine for Reversal of Neuromuscular Blockade and Postoperative Pulmonary Complications (STRONGER). Anesthesiology. 2020;132(6):1371-1381.',
      type: 'trial',
      note: 'Sugammadeksin Neostigmine kıyasla postoperatif pulmoner komplikasyonları ve solunum yetmezliğini anlamlı azalttığını gösteren çok merkezli çalışma.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Chronic Obstructive Pulmonary Disease.',
      type: 'textbook',
      note: 'Büllöz amfizemde N₂O yasağı, interskalen blok frenik felç riski, Oto-PEEP mekaniği, bazal PaCO₂ korunması ve torasik epidural analjezi.',
    },
  ],
};
