import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonaryArterialHypertension: ComorbidityDefinition = {
  id: 'pulmonary-arterial-hypertension',
  name: 'Pulmoner Arteriyel Hipertansiyon (PAH — WHO Grup 1)',
  englishName:
    'Pulmonary Arterial Hypertension (ORPHA:182090 · WHO Group 1 Pre-Capillary PH) — Perioperative RV Protection, Targeted Therapy & PH Crisis Management',
  shortCode: 'Pulmoner HT (PAH)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:182090',
  aliases: [
    'Pulmoner Arteriyel Hipertansiyon',
    'Pulmoner Hipertansiyon',
    'Pulmonary Arterial Hypertension',
    'Pulmonary Hypertension',
    'PAH',
    'PH',
    'PHT',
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
    'iNO',
    'Nitrik Oksit',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:182090 · Nadir / Yüksek Risk (%3–18 Mortalite)', tone: 'rose' },
    { label: 'ESC/ERS 2022: mPAP > 20 mmHg · PAWP ≤ 15 · PVR > 2 WU', tone: 'indigo' },
    { label: 'OAB ≥ mPAP (Vazopressin / NA) · PVR Düşük Tut!', tone: 'amber' },
    { label: 'PAH İlaçlarını ASLA Kesme · Tek-Doz Spinal & N₂O ❌', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC/ERS PH 2022 · AHA Noncardiac Surgery PH Statement 2023 · ESC NCS 2022 · Orphanet ORPHA:182090 · Stoelting’s 8. Baskı',
  summary:
    'Pulmoner Arteriyel Hipertansiyon (**PAH — WHO Grup 1**; `ORPHA:182090`, prevalans 1–9/100.000), küçük pulmoner arteriyollerin progresif proliferatif yeniden şekillenmesiyle pulmoner vasküler direncin (PVR) arttığı ve **sağ ventrikül (RV) yetmezliğine** ilerleyen nadir, ölümcül bir pre-kapiller pulmoner vasküler hastalıktır (**2022 ESC/ERS tanımı:** istirahatte `mPAP > 20 mmHg`, `PAWP ≤ 15 mmHg`, `PVR > 2 Wood Ünitesi [WU]`). Non-kardiyak cerrahide perioperatif mortalite **%3–18** (acil vakalarda **>%15–50**) düzeyindedir; ölüm nedeni neredeyse her zaman **akut PVR artışı + sistemik hipotansiyonun tetiklediği “Sağ Ventrikül Ölüm Sarmalı”dır**. Temel anestezi stratejisi: (1) **PAH hedefe yönelik ilaçlarını (özellikle IV Epoprostenol — t½ 3–6 dk!) ASLA kesmemek**, (2) **hipoksi, hiperkapni, asidoz, ağrı, hipotermi, N₂O ve yüksek PEEP’ten kaçınarak PVR’yi düşük tutmak**, (3) **Vazopressin / Noradrenalin** ile **OAB ≥ mPAP** koruyarak RV koroner perfüzyonunu sürdürmek ve (4) **sinüs ritmi + dar övolemi penceresini** korumaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) PAH İLAÇLARINI ASLA KESME — ÖZELLİKLE SÜREKLİ IV EPOPROSTENOL (t½ = 3–6 DK!) 5 DAKİKA BİLE KESİLİRSE ÖLÜMCÜL REBOUND PHT KRİZİ VE ARREST GELİŞİR (DAİMA KENDİ ÖZEL LÜMENİNDEN, ASLA FLUSH YAPMA VE YEDEK POMPA HAZIR TUT)! 2) SİSTEMİK HİPOTANSİYONA (OAB < mPAP) ASLA İZİN VERME — HİPERTROFİK RV’NİN SAĞ KORONER PERFÜZYONU ÇÖKEREK GERİ DÖNÜŞSÜZ RV İSKEMİSİ VE KARDİYAK ARREST YAPAR! 3) TEK-DOZ SPİNAL, N₂O, GÜNÜBİRLİK CERRAHİ, SİLDENAFİL + NİTRAT, YÜKSEK PEEP VE OBSTETRİKTE HIZLI OKSİTOSİN BOLUSU / KARBOPROST (PGF2α) / ERGOMETRİN KESİNLİKLE YASAKTIR! 4) KPR BAŞARISI ÇOK DÜŞÜKTÜR — KRİZİ ÖNLEMEK TEDAVİ ETMEKTEN HAYATİDİR!',
  },
  cockpitHighlights: [
    {
      label: '2022 ESC/ERS Pre-Kapiller Tanım',
      value: 'mPAP > 20 · PAWP ≤ 15 · PVR > 2 WU',
      detail: 'Grup 1 PAH (İdiyopatik, Kalıtsal/BMPR2, SSc, KKH, Portopulmoner) — Grup 2 (Sol Kalp) ayrımı şarttır!',
      tone: 'indigo',
    },
    {
      label: 'RV Ölüm Sarmalı Kırıcısı',
      value: 'OAB ≥ mPAP · PVR DÜŞÜK TUT',
      detail: '1. Basamak Vazopressör: VAZOPRESSİN (PVR↑ yapmaz!) veya Noradrenalin · İnhale iNO / İloprost hazır!',
      tone: 'rose',
    },
    {
      label: 'Ventilasyon & Sıvı Penceresi',
      value: 'SpO₂ ≥ %95 · PEEP ≤ 5 · Dar Övolemi',
      detail: 'Hipoksi, hiperkapni, asidoz, yüksek PEEP ve CO₂ pnömoperitonyum PVR’yi fırlatır; aşırı sıvı RV’yi boğar!',
      tone: 'amber',
    },
    {
      label: 'Hedefe Yönelik Tedavi & Merkez',
      value: 'İLAÇLARI KESME · PHT + YBÜ MERKEZİ',
      detail: 'Günübirlik cerrahi YASAK! Elektif cerrahiler PHT ekibi ve post-op YBÜ/ECMO olanağı olan merkezde yapılır.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sağ Ventrikül (RV) Ölüm Sarmalı (Anestezideki Ana Ölüm Mekanizması): İnce duvarlı RV yüksek hacim artışını tolere eder ama **ani afterload (PVR) artışını tolere edemez**. Hipoksi, hiperkapni, asidoz, ağrı, hipotermi, yüksek PEEP veya N₂O ile PVR fırladığında → **RV hızla dilate olur** → interventriküler septum sola kayarak LV’yi ezer (**D-şekilli LV — ventriküler interdependans!**) → LV dolumu ve kardiyak debi düşer → **sistemik OAB çöker** → hipertrofik RV’nin sağ koroner arter (RCA) perfüzyon basıncı (`OAB − RVEDP`) sıfırlanır → **transmural RV iskemisi → refrakter kardiyak arrest!**',
    '2022 ESC/ERS Hemodinamik & WHO 5 Grup Ayrımı (Neden Önemli?): **Grup 1 (PAH):** Pre-kapiller (`mPAP > 20`, `PAWP ≤ 15`, `PVR > 2 WU`) — İdiyopatik, kalıtsal (`BMPR2`), bağ dokusu hastalığı (sistemik skleroz!), KKH, portopulmoner HT, HIV. **Grup 2:** Sol kalp hastalığı (`PAWP > 15` — izole post-kapiller veya kombine). **Grup 3:** Kronik akciğer/hipoksi (KOAH, İAH, OUA). **Grup 4:** CTEPH (kronik tromboembolik). **Grup 5:** Multifaktöriyel. *Uyarı:* Grup 2 veya nadir PVOD/PCH hastasına verilen pulmoner vazodilatörler **ani pulmoner ödem** yapabilir!',
    'Atriyal Kick & Sinüs Ritmi Bağımlılığı: Basınç yüklenmiş hipertrofik RV diyastolde sertleşmiştir ve dolumunun **%30–40’ını atriyal kontraksiyondan (atriyal kick)** alır. İntraoperatif gelişen ani **AF / Atriyal Flutter / Kavşak Ritmi** anında RV dolumunu ve kardiyak debiyi çökertir → **sinüs ritmi acilen geri kazandırılmalıdır!**',
    'Pozitif Basınçlı Ventilasyon (PPV) & Laparoskopi Tehlikesi: Spontan solunumun negatif intratorasik basıncı RV venöz dönüşünü destekler; buna karşılık mekanik ventilasyondaki pozitif basınç + yüksek PEEP + yüksek tidal hacim hem RV preload’unu azaltır hem de alveoler kapillerleri sıkıştırarak PVR’yi doğrudan yükseltir (U-şekilli PVR–akciğer hacmi eğrisi: en düşük PVR **FRC** düzeyindedir!).',
  ],
  severityClassification: {
    title: 'Perioperatif PAH Risk Katmanlaması (AHA 2023 Scientific Statement & ESC/ERS 2022)',
    rows: [
      {
        stage: 'Düşük Riskli Stabil PAH (WHO-FC I–II · Korunmuş RV · 6DYT > 440 m)',
        criteria: 'Normal RV fonksiyonu (TAPSE > 18 mm), NT-proBNP < 300 pg/mL, RAP < 8 mmHg, CI ≥ 2,5 L/dk/m², senkop yok',
        anestheticImplication:
          'Düşük–orta riskli non-kardiyak cerrahiler deneyimli merkezde, mevcut PAH ilaçları eksiksiz sürdürülerek, tercihen rejyonal/lokal teknikle güvenle yapılabilir.',
      },
      {
        stage: 'Orta Riskli PAH (WHO-FC III · Hafif-Orta RV Disfonksiyonu · 6DYT 165–440 m)',
        criteria: 'TAPSE 14–18 mm, NT-proBNP 300–1100 pg/mL, RAP 8–14 mmHg, CI 2,0–2,4 L/dk/m², nadir senkop',
        anestheticImplication:
          'Yüksek perioperatif risk! Elektif cerrahi gerekliliği sorgulanır; zorunluysa PHT konsültasyonu, **indüksiyon öncesi arteriyel hat**, hazır Vazopressin/Noradrenalin + inhale pulmoner vazodilatör (iNO/İloprost) ve post-op YBÜ zorunludur.',
      },
      {
        stage: 'Yüksek Riskli / Dekompanse PAH (WHO-FC IV · Ağır RV Yetmezliği · mPAP > 50 / PVR > 8 WU)',
        criteria: 'TAPSE < 14 mm, perikardiyal efüzyon, NT-proBNP > 1100 pg/mL, RAP > 14 mmHg, CI < 2,0 L/dk/m², sık senkop, asit/ödem',
        anestheticImplication:
          '**EKSTREM MORTALİTE (%15–50+)!** Tüm elektif cerrahiler kesinlikle ertelenir/iptal edilir. Hayati acil cerrahiler yalnızca **PHT merkezi + Kardiyak Anestezi + TEE + iNO + VA-ECMO yedeği** ile yapılır!',
      },
      {
        stage: 'Gebelikte PAH (mWHO Sınıf IV — Kesin Kontrendike!)',
        criteria: 'Maternal mortalite modern merkezlerde dahi %12–30+ (tarihsel %30–50) · En ölümcül dönem: Postpartum ilk 1–2 hafta!',
        anestheticImplication:
          'Gebelik sürdürülüyorsa tersiyer PHT + perinatoloji merkezinde; ERA (Bosentan/Masitentan) ve Riosiguat **teratojenik** olduğundan kesilip **IV/SC Prostasiklin + Sildenafil** ile yönetilir; arteriyel hat altında **yavaş titre epidural** + postpartum en az 72 sa–1 hf YBÜ izlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'PAH İlaçlarını ASLA Kesme — IV Epoprostenol (t½ 3–6 dk!) İçin Özel Lümen & Yedek Pompa!',
      content:
        'Oral ERA (Bosentan, Ambrisentan, Masitentan), PDE-5i (Sildenafil, Tadalafil), Riosiguat ve Seleksipag ameliyat sabahı **kesintisiz devam eder**. Sürekli IV **Epoprostenol** veya IV/SC **Treprostinil** kendi özel kateterinden ASLA durdurulmadan (ASLA flush yapmadan, aynı hattan başka ilaç vermeden!) devam eder; oral alınamayan hastalarda **iNO (20–40 ppm)**, **inhale İloprost (2,5–5 mcg q2–4h)** veya IV Sildenafil ile köprüleme planlanır!',
    },
    {
      number: 2,
      title: 'PVR’yi Artıran 6 Tetikleyiciyi Blokla: Hipoksi · Hiperkapni · Asidoz · Ağrı · Hipotermi · Yüksek PEEP / N₂O!',
      content:
        'İntraoperatif hedef: `SpO₂ ≥ %95–98`, `PaCO₂ 32–38 mmHg` (hafif hipokapni / normokapni), `pH 7,35–7,45`, derin analjezi, normotermi (`36,5 °C`), FRC’de akciğer koruyucu ventilasyon (`VT 6–8 mL/kg PBW`, **en düşük etkili PEEP ≤ 5 cmH₂O**, `Pplato < 25–28 cmH₂O`) ve **sıfır N₂O**!',
    },
    {
      number: 3,
      title: 'OAB ≥ mPAP Koru — 1. Basamak Vazopressör: VAZOPRESSİN veya NORADRENALİN!',
      content:
        'Basınç yüklenmiş RV’nin koroner kanlanması sistemik aort basıncına (`OAB − RVEDP`) bağımlıdır! **Vazopressin (0,01–0,04 Ü/dk)** pulmoner yatakta V₁ reseptörü minimal olduğundan **PVR’yi artırmadan SVR’yi yükseltir (PVR/SVR oranını düşüren ideal ajan!)**. **Noradrenalin** de β₁ inotropi + α₁ SVR desteğiyle mükemmeldir; yüksek doz **Fenilefrin** ise PVR’yi artırıp refleks bradikardi yapabileceği için tercih edilmez!',
    },
    {
      number: 4,
      title: 'İndüksiyon Öncesi İnvaziv Arteriyel Hat + Etomidat/Opioid İndüksiyonu (Tek-Doz Spinal YASAK!)',
      content:
        'Orta-ağır PAH’ta her genel veya nöroaksiyel anestezi öncesi **uyanık invaziv arteriyel kateter** takılır! Periferik sinir bloğu/lokal anestezi (hipoventilasyonsuz) mümkünse 1. tercihtir; genel anestezi gerekirse **Etomidat + Fentanil/Sufentanil + Roküronyum** (yavaş titre!) seçilir; **tek-doz spinal anestezi** ani SVR çöküşü nedeniyle kesinlikle yasaktır!',
    },
    {
      number: 5,
      title: 'Sıvı Yönetiminde “Dar Altın Pencere”: Ne Hipovolemi Ne Aşırı Sıvı — Küçük 100–250 mL Testler!',
      content:
        'Fazla sıvı, zaten gergin olan RV’yi aşırı gererek (Frank-Starling inen kolu!) triküspit yetmezliğini patlatır ve septumu sola itip LV’yi boğar! Büyük 500–1000 mL boluslardan kaçınılır; **100–250 mL** kristaloid/albümin testleri, **TEE (veya CVP/SVV trendi)** eşliğinde yapılır.',
    },
    {
      number: 6,
      title: 'Sinüs Ritmini Koru — Yeni AF/SVT’de Erken Kardiyoversiyon / Amiodaron (β-Bloker & KKB’den Kaçın!)',
      content:
        'Atriyal kick kaybı anında şok yapar! İntraoperatif yeni AF/Flutter/SVT geliştiğinde negatif inotropik **β-bloker, Diltiazem veya Verapamil** yerine (hemodinami bozulduysa) **anında senkronize kardiyoversiyon** veya **IV Amiodaron** tercih edilir!',
    },
    {
      number: 7,
      title: 'Laparoskopiyi ve Post-Op İlk 48–72 Saati Hafife Alma (En Sık Ölüm Post-Op Dönemdedir!)',
      content:
        'CO₂ pnömoperitonyum + Trendelenburg PVR’yi şiddetle artırır → mümkünse **açık cerrahi** veya düşük basınçlı (`≤ 8–10 mmHg`) laparoskopi! PAH ölümlerinin önemli kısmı ekstübasyon sonrası ilk **48–72 saatte** (ağrı, opioid hipoventilasyonu/hiperkapni, sıvı mobilizasyonu, rebound PHT) gerçekleşir → **post-op YBÜ izlemi** ve opioid-tasarruflu multimodal analjezi şarttır!',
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
      target: 'Mümkün olan en düşük PVR (SpO₂ ≥ %95, PaCO₂ 32–38 mmHg, pH ≥ 7,35, PEEP ≤ 5)',
      rationale:
        'RV afterload’undaki en küçük artış bile atım hacmini keskin biçimde düşürür ve RV ölüm sarmalını başlatır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim (Sinüs + Atriyal Kick)',
      direction: 'stable',
      target: 'Sinüs ritmi · KH 65–95/dk (Ne derin bradikardi ne aşırı taşikardi!)',
      rationale:
        'Sert RV dolumu atriyal kick’e bağımlıdır; bradikardi debiyi düşürür, taşikardi RV diyastolik dolumunu ve koroner perfüzyon süresini kısaltır.',
    },
    {
      parameter: 'Preload (Volüm Dengesi)',
      direction: 'avoid_swing',
      target: 'Dar övolemi penceresi (CVP bazal / 8–12 mmHg · Aşırı sıvıdan KAÇIN!)',
      rationale:
        'Hipovolemi RV çıkışını düşürürken, hipervolemi RV’yi aşırı gerip septumu sola iter (ventriküler interdependansla LV dolum çöküşü!).',
    },
    {
      parameter: 'RV Kontraktilitesi',
      direction: 'stable',
      target: 'Miyokard depresanlarından kaçın · Gerekirse Dobutamin / Milrinon + Vazopressör',
      rationale:
        'RV pompası zaten maksimal gerilimde çalışır; negatif inotroplar ani pompa yetmezliğine yol açar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Sürekli IV / SC Prostasiklinler (Epoprostenol [t½ 3–6 dk!], Treprostinil)',
        action: 'continue',
        actionLabel: 'ASLA KESME — AYRI ÖZEL LÜMEN + YEDEK POMPA!',
        timing: 'Pre-op, intra-op ve post-op kesintisiz (1 saniye bile durdurma!)',
        rationale:
          'Epoprostenolün yarı ömrü 3–6 dakikadır; kesilmesi, bükülmesi veya hattan flush edilmesi ani katastrofik rebound PHT krizi veya hipotansiyon şoku yapar!',
      },
      {
        drugClass: 'Oral PAH İlaçları (Bosentan, Masitentan, Ambrisentan, Sildenafil, Tadalafil, Riosiguat, Seleksipag, Sotatercept)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (ORAL ALAMAZSA İNHALE/IV KÖPRÜLE!)',
        timing: 'Sabah dozları bir yudum suyla alınır; post-op NPO uzarsa iNO / inhale İloprost / IV Sildenafil',
        rationale:
          'Tek dozun bile atlanması rebound pulmoner vazokonstriksiyon tetikler (Not: Sildenafil/Tadalafil alan hastaya ASLA nitrat verme!).',
      },
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Yalnızca Vazoreaktif IPAH’ta Yüksek Doz Nifedipin/Diltiazem)',
        action: 'continue',
        actionLabel: 'VAZOREAKTİF HASTADA DEVAM ET',
        timing: 'Ameliyat sabahı devam (ani kesme rebound PHT yapar!)',
        rationale:
          'Vazoreaktivite testi pozitif (< %10) IPAH grubunda yüksek doz KKB ana pulmoner vazodilatördür.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) & Desfluran (Yüksek/Ani Artışta Sempatik Uyarı)',
        detail:
          'N₂O pulmoner vasküler direnci (PVR) doğrudan artırır ve hava/gaz embolisi riskini büyütür; Desfluran hızlı konsantrasyon artışında sempatik deşarjla PVR’yi yükseltir.',
        alternative: 'O₂ / Hava karışımı + Dengeli Sevofluran (≤ 1 MAK) veya opioid ağırlıklı anestezi',
      },
      {
        agent: 'Tek-Doz Spinal Anestezi & Yüksek Bolus Propofol',
        detail:
          'Ani sempatik blokaj ve sistemik vazodilatasyonla SVR’yi (OAB’yi) hızla çökertir → RV koroner perfüzyonu durur ve refrakter arrest gelişir!',
        alternative: 'Periferik sinir bloğu · Yavaş titre epidural (arter altında) · Etomidat + Fentanil indüksiyonu',
      },
      {
        agent: 'Nitratlar (GTN / SNP) — Özellikle Sildenafil / Tadalafil / Riosiguat Kullananlarda!',
        detail:
          'PDE-5i / sGC stimülatörü ile kombine nitratlar refrakter sistemik vazopleji ve ölümcül hipotansiyon yapar; ayrıca sistemik vazodilatörler PVR’den çok SVR’yi düşürerek RV iskemisini kötüleştirir!',
        alternative: 'Seçici İNHALE pulmoner vazodilatörler: iNO (20–40 ppm), inhale İloprost (Ventavis®) veya inhale Milrinon',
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
          'Yüksek doz Fenilefrin pulmoner α₁ reseptörleriyle PVR’yi artırır ve refleks bradikardi yapar; β-bloker/Diltiazem RV kontraktilitesini çökertir; hızlı Protamin katastrofik tromboksan aracılı PHT krizi yapar!',
        alternative: 'Vazopressin (0,01–0,04 Ü/dk) · Noradrenalin · Aritmide Kardiyoversiyon / Amiodaron',
      },
    ],
    caution: [
      {
        agent: 'Ketamin & Deksmedetomidin',
        detail:
          'Ketamin bazı çalışmalarda erişkinde PVR’yi hafif artırabilir (ancak SVR’yi koruduğu için seçilmiş olguda dikkatli kullanılabilir); Deksmedetomidin yüksek yükleme dozunda geçici α₂-vazokonstriksiyon ve bradikardi yapabileceğinden yüklemesiz düşük doz kullanılmalıdır.',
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
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselterek RV koroner perfüzyon basıncını en fizyolojik biçimde korur.',
      },
      {
        agent: 'Seçici İnhale Pulmoner Vazodilatörler: iNO (20–40 ppm) · İnhale İloprost (2,5–5 mcg) · İnhale Epoprostenol / Milrinon',
        detail: 'Sadece ventile alveollere giderek V/Q uyumunu iyileştirir ve sistemik hipotansiyon yapmadan PVR’yi hızla düşürür!',
      },
      {
        agent: 'İndüksiyon & İnotrop: Etomidat + Fentanil/Sufentanil + Roküronyum/Sugammadeks · RV Yetmezliğinde Dobutamin (2–5 mcg/kg/dk) veya Milrinon (+ Vazopressör)',
        detail: 'SVR ve RV kontraktilitesini en iyi koruyan indüksiyon ve inodilatör kombinasyonudur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'WHO-FC I–II Stabil PAH (Korunmuş RV, Optimal Tedavide, Son 6 Ay EKO Normal) — Zorunlu Non-Kardiyak Cerrahi',
      decision: 'proceed',
      decisionLabel: 'PHT DENEYİMLİ MERKEZDE YAPILABİLİR',
      detail:
        'Günübirlik işlem olarak YAPILMAZ; PHT ekibi onayı, eksiksiz ilaç devamı ve post-op yakın monitörizasyonla ilerlenir.',
    },
    {
      condition: 'Yeni Tanı / Optimize Edilmemiş PAH, WHO-FC III–IV, Dekompanse RV Yetmezliği (Ödem, Asit, Perikardiyal Efüzyon, Senkop) veya Güncel EKO/RHC Yokluğu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · PHT MERKEZİNDE OPTİMİZASYON',
      detail:
        'Volüm optimizasyonu (diürez!), PAH-spesifik kombinasyon tedavisinin oturması ve RV toparlanması olmadan elektif cerrahi ölümcül risk taşır (AHA 2023).',
    },
    {
      condition: 'Kozmetik veya Düşük Yararlı Elektif Cerrahiler (Orta–Ağır PAH)',
      decision: 'defer',
      decisionLabel: 'CERRAHİ DIŞI ALTERNATİF SEÇ / İPTAL ET',
      detail:
        'Perioperatif %3–18 mortalite göz önüne alındığında, medikal/endoskopik/minimal invaziv alternatifler daima cerrahiye tercih edilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'WHO Fonksiyonel Sınıfı (FC I–IV), 6-dakika yürüme testi (6DYT), senkop öyküsü, sağ kalp yetmezliği bulguları (JVD, hepatomegali, asit, periferik ödem) ve altta yatan etyoloji (Skleroderma? Portal HT? KKH? CTEPH?) değerlendirilir.',
        'Tüm PAH ilaçları (özellikle **IV/SC prostasiklin pompa hızı, kateter tipi, yedek pil/kaset**) ve antikoagülanlar kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (< 3–6 ay): **RV boyutu/fonksiyonu (TAPSE, RV FAC, S′)**, tahmini sPAP (TR jet hızı), interventriküler septum düzleşmesi (D-sign), **perikardiyal efüzyon** (kötü prognoz!) ve LV fonksiyonu.',
        'Varsa son Sağ Kalp Kateterizasyonu (RHC: mPAP, PAWP, PVR, RAP, CI, vazoreaktivite), 12-derivasyon EKG (RVH, sağ aks, sağ dal bloğu, AF), **BNP / NT-proBNP**, KCFT (Bosentan hepatotoksisitesi & konjestif hepatopati!), böbrek fonksiyonu, hemogram ve bazal AKG/SpO₂.',
      ],
      optimizationAndConsults: [
        'Multidisipliner PHT Konseyi (Kardiyoloji/Göğüs + Anestezi + Cerrahi + YBÜ): Cerrahi zorunluluğu, **laparoskopi yerine açık/minimal invaziv seçenek**, pre-op sıvı/diüretik optimizasyonu, intraop iNO/inhale İloprost hazırlığı ve post-op YBÜ yatağı kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (uygun cerrahide): **USG eşliğinde periferik sinir bloğu** veya lokal anestezi + çok hafif sedasyon (hipoventilasyon ve CO₂ retansiyonu olmadan!).',
        'Genel anestezi gerekirse: **Etomidat + Fentanil/Sufentanil + Roküronyum**; idame düşük-orta Sevofluran (≤ 1 MAK) + opioid; **N₂O YASAK!**',
      ],
      monitoringAndAccess: [
        '**İndüksiyon öncesi uyanık invaziv arteriyel kateter** (orta-ağır PAH’ta zorunlu!) + 5-derivasyon EKG (DII + V5).',
        'Büyük cerrahi/RV disfonksiyonunda: **Santral venöz kateter (CVP trendi + vazoaktif infüzyon!)** ve **Transözofageal Ekokardiyografi (TEE)** (RV dilatasyonu, D-şekilli LV ve volüm yanıtı için altın standart!). Not: **Pulmoner Arter Kateteri (PAC)** rutin şart değildir — yüksek basınçlı kırılgan PA’da rüptür ve aritmi riski nedeniyle yalnızca deneyimli ellerde seçilmiş olguda kullanılır.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: `FiO₂` ile `SpO₂ ≥ %95–98`, `VT 6–8 mL/kg PBW`, **PEEP ≤ 5 cmH₂O**, `Pplato < 25–28 cmH₂O`, hafif hipokapni (`PaCO₂ 32–38 mmHg`, `pH 7,35–7,45`).',
        'Laparoskopi zorunluysa: Düşük pnömoperitonyum basıncı (`≤ 8–10 mmHg`), yavaş insuflasyon, aşırı Trendelenburg’dan kaçınma ve sık AKG (`PaCO₂` kontrolü; `EtCO₂` ölü boşluk nedeniyle gerçek `PaCO₂`’yi olduğundan düşük gösterebilir!).',
        'Sıvı: Aşırı sıvıdan kesinlikle kaçın; 100–250 mL küçük boluslarla övolemi koru.',
      ],
      emergenceAndExtubation: [
        'Derin analjezi (multimodal + rejyonal), aktif ısıtma (titreme PVR’yi fırlatır!), **Sugammadeks** ile tam NMB geri dönüşü ve nazik/öksürüksüz ekstübasyon (veya ağır olguda YBÜ’de kontrollü uyandırma!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ağır PAH hastaları **en az 24–72 saat YBÜ / yüksek bağımlılık ünitesinde** izlenir (ölümlerin çoğu post-op ilk 2–3 günde gelişen RV yetmezliği ve PHT krizine bağlıdır!).',
      ],
      analgesiaStrategy: [
        'Opioid-tasarruflu multimodal analjezi (Parasetamol + periferik blok/yara yeri kateteri; hipoventilasyon ve hiperkapni yapan yüksek doz sistemik opioidlerden kaçın; NSAİİ’ler böbrek/sıvı retansiyonu ve PGI₂ inhibisyonu nedeniyle risklidir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Tüm oral PAH ilaçları en erken saatte yeniden başlanır (oral alamıyorsa inhale İloprost / iNO / IV Sildenafil köprülemesi kesintisiz sürer). Oksijen desteği ve erken DVT profilaksisi sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pah-targeted-drugs-perioperative-bridge',
      title: 'PAH Hedefe Yönelik İlaç Sınıfları & Perioperatif Anestezi Köprüleme Rehberi',
      badge: 'ESC/ERS 2022 · AHA 2023',
      tone: 'indigo',
      items: [
        'Prostasiklin Yolu: **IV Epoprostenol (Flolan®/Veletri® — t½ 3–6 dk!)**, **IV/SC/İnhale Treprostinil**, **İnhale İloprost (Ventavis® — 2,5–5 mcg q2–4h)**, oral IP agonisti **Seleksipag**. *Kural:* IV Epoprostenol hattına ASLA başka ilaç/bolus/flush bağlanmaz; 5 dk kesinti fatal rebound PHT yapar!',
        'Nitrik Oksit (NO–sGC–cGMP) Yolu: **Sildenafil (Revatio®)**, **Tadalafil**, sGC stimülatörü **Riosiguat (Adempas®)**. *Kural:* Nitratlarla (GTN/SNP) KESİNLİKLE kombine edilmez (şiddetli hipotansiyon!). Oral alınamıyorsa IV Sildenafil veya **iNO (20–40 ppm)** ile köprülenir.',
        'Endotelin Reseptör Antagonistleri (ERA): **Bosentan (Tracleer®)**, **Ambrisentan**, **Masitentan (Opsumit®)**. *Kural:* **Teratojeniktir** (gebelikte kontrendike); Bosentan güçlü **CYP3A4/2C9 indükleyicisidir** ve hepatotoksisite (AST/ALT) açısından izlenir.',
        'Yeni TGF-β / Activin Yolu: **Sotatercept** (SC q3w — 2024+ onaylı; trombositopeni, kanama/epistaksis ve hemoglobin artışı/polisitemi yapabileceğinden pre-op CBC/koagülasyon kontrol edilir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Pulmoner Hipertansif Kriz (PHT Krizi) & Akut Sağ Ventrikül (RV) Yetmezliği',
    subtitle: 'İlk 60 Saniyede “RV Ölüm Sarmalı”nı Kırma Protokolü',
    triggers: [
      'Hipoksi, hiperkapni, asidoz, entübasyon/ekstübasyon ağrısı, yüksek PEEP veya CO₂ pnömoperitonyum',
      'IV Epoprostenol pompası durması / kateter tıkanması (rebound PHT!)',
      'Hızlı Protamin, kemik çimentosu (BCIS!), hava/yağ embolisi veya yeni başlangıçlı AF',
    ],
    recognition: [
      'İntraoperatif ani **EtCO₂ düşüşü** (pulmoner kan akımı çöküşünün ilk sinyali!) + **hızlı hipotansiyon (OAB ↓)** + **desatürasyon (SpO₂ ↓)**',
      'Yükselen CVP (> 15–20 mmHg), dev V dalgaları (akut triküspit yetmezliği) ve EKG’de yeni sağ dal bloğu / ST çökmesi / AF',
      'TEE’de masif dilate hipokinetik RV + sola itilmiş interventriküler septum (**D-şekilli boş LV!**)',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ ANINDA KALDIR: Cerrahiyi/pnömoperitonyumu durdur (desuflasyon!), `%100 FiO₂` ver, PEEP’i `0–5 cmH₂O`’ya düşür, hafif hiperventilasyonla `pH ≥ 7,40–7,45` sağla (gerekirse IV NaHCO₃!), N₂O’yu kapat ve Epoprostenol pompasını kontrol et!',
      '2. RV KORONER PERFÜZYONUNU (OAB ≥ mPAP) ANINDA KURTAR: **IV Vazopressin** (0,5–2 Ü bolus + 0,02–0,04 Ü/dk) ve/veya **Noradrenalin** infüzyonuyla OAB’yi hızla hastanın mPAP’ının üzerine çıkar!',
      '3. SEÇİCİ İNHALE PULMONER VAZODİLATÖR BAŞLAT: Devreye hemen **iNO (20–40 ppm)** veya **nebülize İloprost (5 mcg)** / **inhale Epoprostenol** / **inhale Milrinon (5 mg)** ver (sistemik hipotansiyon yapmadan PVR’yi kırar!).',
      '4. RV İNOTROPİ & RİTİM DESTEĞİ: **IV Dobutamin (2–5 mcg/kg/dk)** veya **Adrenalin (0,02–0,1 mcg/kg/dk)** ya da **IV Milrinon** (+ Vazopressin/NA ile!) ekle. Yeni AF/SVT varsa **anında senkronize kardiyoversiyon** uygula! Aşırı sıvı verme (CVP çok yüksekse sıvıyı kes!).',
      '5. REFRAKTER RV ŞOKU / ARREST: Standart KPR yüksek PVR’yi aşmakta zorlanır — erken **VA-ECMO** ekibini aktive et!',
    ],
    portalEmergencyHref: '#emergencies/cardiac-arrest',
    portalEmergencyLabel: 'Kardiyak Arrest & ACLS Protokolünü Aç',
  },
  quickChecklist: [
    'WHO Grup 1 PAH teyit edildi, güncel EKO (< 3–6 ay: TAPSE/RV/sPAP) ve RHC/BNP gözden geçirildi',
    'Tüm PAH ilaçları (oral + IV/SC prostasiklin ayrı özel lümende + yedek pompa!) ameliyat sabahı kesintisiz devam ediyor',
    'Günübirlik cerrahi dışlandı; post-op 24–72 sa YBÜ yatağı ve PHT ekibi onayı alındı',
    'İndüksiyon öncesi uyanık invaziv arteriyel kateter + Vazopressin & Noradrenalin + inhale pulmoner vazodilatör (iNO/İloprost) odada hazır',
    'N₂O kapalı, tek-doz spinal dışlandı, PEEP ≤ 5 / normokapni / normotermi ve küçük (100–250 mL) sıvı stratejisi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Eisenmenger Sendromu (PAH-CHD)',
      href: '#comorbidities/eisenmenger-syndrome',
      badge: 'ORPHA:97214',
    },
    {
      label: 'Triküspit Yetmezliği (Sağ Kalp)',
      href: '#comorbidities/tricuspid-regurgitation',
      badge: 'RV Yükü',
    },
    {
      label: 'Noradrenalin Protokolü',
      href: '#treatments/norepinephrine',
      badge: 'Vazopressör',
    },
    {
      label: 'Dobutamin Protokolü',
      href: '#treatments/dobutamine',
      badge: 'RV İnotrop',
    },
  ],
  references: [
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. European Heart Journal. 2022;43(38):3618-3731.',
      type: 'guideline',
      note: 'Güncel pre-kapiller PAH tanımı (mPAP > 20 mmHg, PAWP ≤ 15 mmHg, PVR > 2 WU), WHO 5 grup sınıflaması, risk katmanlaması ve gebelik mWHO IV kontrendikasyonu.',
    },
    {
      citation:
        'Rajagopal S, Ruetzler K, Ghadimi K, et al. Evaluation and Management of Pulmonary Hypertension in Noncardiac Surgery: A Scientific Statement From the American Heart Association. Circulation. 2023;147(17):1317-1343.',
      type: 'guideline',
      note: 'Non-kardiyak cerrahide 5 basamaklı PH risk değerlendirmesi, %3–18 perioperatif mortalite, Vazopressin/Noradrenalin ve inhale pulmoner vazodilatör stratejisi.',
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
      note: 'Nadir hastalık prevalansı (1–9/100.000), kalıtsal BMPR2, PVOD/PCH ayrımı ve gebelik mortalitesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Pulmonary Hypertension & Right Ventricular Failure.',
      type: 'textbook',
      note: 'RV ölüm sarmalı fizyolojisi, FRC ventilasyon, Etomidat/opioid indüksiyonu ve akut PHT krizi yönetimi.',
    },
  ],
};
