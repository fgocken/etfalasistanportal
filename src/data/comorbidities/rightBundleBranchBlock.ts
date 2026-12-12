import { ComorbidityDefinition } from '../../types/comorbidities';

export const rightBundleBranchBlock: ComorbidityDefinition = {
  id: 'right-bundle-branch-block',
  name: 'Sağ Dal Bloğu (RBBB)',
  englishName: 'Right Bundle Branch Block (RBBB) — Perioperative Bifascicular Risk, Acute PE/LAD Rule-Out & Brugada Mimicry',
  shortCode: 'RBBB',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'RBBB',
    'Sağ Dal Bloğu',
    'Sağ Dal Blok',
    'Right Bundle Branch Block',
    'MaRRoW',
    'Tavşan Kulağı',
    'Bifasiküler Blok',
    'LAFB',
    'LPFB',
    'Brugada Taklidi',
    'İletim Bozukluğu',
    'Aritmi',
  ],
  tags: [
    { label: 'İzole RBBB: Benign · Erteleme / Pace Yok', tone: 'emerald' },
    { label: 'LBBB’den Farkı: STEMI Maskelenmez · PAC Güvenli', tone: 'sky' },
    { label: 'Yeni RBBB = Akut PE veya Proksimal LAD MI!', tone: 'rose' },
    { label: 'Brugada Tip 1 Taklidini Dışla!', tone: 'amber' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC/HRS 2018 · ESC Pacing 2021 · ESC NCS 2022 · ESC STEMI 2023',
  summary:
    'Sağ dal bloğu (RBBB — QRS ≥ 120 ms, V1–V2’de tavşan kulağı rsR’ ve I/V6’da geniş künt terminal S dalgası), LBBB’den farklı olarak tamamen sağlıklı bireylerde de görülebilen çoğunlukla benign bir bulgudur; lateral/inferior STEMI’yi maskelemez ve PAC (Swan-Ganz) ile tam AV blok riski taşımaz. Kronik asemptomatik izole RBBB (ve asemptomatik bifasiküler blok) elektif cerrahiyi ertelemez ve profilaktik pacemaker gerektirmez. Anestezistin odaklanması gereken dört gerçek tuzak vardır: (1) yeni gelişen RBBB’de akut Pulmoner Emboli (PE) veya proksimal LAD MI, (2) bifasiküler blok + senkop veya alternan dal bloğu, (3) Brugada Tip 1 paterninin yanlışlıkla RBBB sanılması ve (4) genç hastada ASD / rTOF / Ebstein gibi sağ kalp anomalileri.',
  ecgStrips: [
    {
      patternId: 'rbbb-v1',
      tabLabel: 'V1 (Sağ Prekordiyal — “M” rsR’)',
      title: 'Kalibreli EKG — Sağ Dal Bloğu (RBBB · Derivasyon V1)',
      leadLabel: 'Derivasyon V1 (V1–V2)',
      heartRateLabel: 'KH: 72 atım/dk · Düzenli Sinüs',
      keyFinding: 'QRS ≥ 120 ms (144 ms) · rsR’ (“Tavşan Kulağı” · R’ > r) · Diskordan T↓',
      metrics: [
        { label: 'QRS Süresi', value: '144 ms (3,6 küçük kare · ≥ 120 ms)', highlight: true },
        { label: 'V1 Morfolojisi', value: 'rsR’ (“M” · Sağ Kulak R’ Daha Uzun)', highlight: true },
        { label: 'V1–V3 T Dalgası', value: 'Diskordan Negatif T Normaldir (Kubbe ST↑ YOK!)' },
        { label: 'Kritik Ayırıcı', value: 'V1–V2’de Kubbe ST↑ ≥ 2 mm = BRUGADA TİP 1!' },
      ],
      caption:
        'Sol ventrikül normal zamanında aktive olur (dar başlangıç r’si), ardından sağ ventrikülün gecikmeli kas-içi depolarizasyonu yüksek geniş ikincil R’ dalgasını (“M” / tavşan kulağı) ve V1–V3’te normal diskordan T negatifliğini oluşturur.',
    },
    {
      patternId: 'rbbb-v6',
      tabLabel: 'V6 / DI (Lateral — “W” Geniş Künt S)',
      title: 'Kalibreli EKG — Sağ Dal Bloğu (RBBB · Derivasyon V6 / DI)',
      leadLabel: 'Derivasyon V6 / DI (I, aVL, V5–V6)',
      heartRateLabel: 'KH: 72 atım/dk · Düzenli Sinüs',
      keyFinding: 'Normal Septal qR + Geniş Künt Terminal S (> 40 ms) · Normal İzoelektrik ST!',
      metrics: [
        { label: 'V6 / DI Morfolojisi', value: 'Normal qR + Geniş Künt Terminal S (“W”)', highlight: true },
        { label: 'ST Segmenti', value: 'İzoelektrik · LBBB’den Farkı: STEMI Maskelenmez!', highlight: true },
        { label: 'Brugada Ayrımı', value: 'Gerçek RBBB’de V6/DI’de Geniş S Vardır (Brugada’da YOK)' },
        { label: 'Anımsatıcı', value: 'MaRRoW (V1’de M · V6’da W = RBBB)' },
      ],
      caption:
        'Sol ventrikül depolarizasyonu korunduğundan lateral derivasyonlarda normal septal q, keskin R ve izoelektrik ST–T görülür; yalnızca sağ ventrikülün gecikmeli aktivasyonu nedeniyle > 40 ms genişliğinde künt terminal S dalgası eklenir.',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Elektif Cerrahi & Pacemaker',
      value: 'İzole RBBB: İLERLE (Profl. Pace Yok)',
      detail: 'Asemptomatik izole RBBB ve asemptomatik bifasiküler blokta elektif erteleme / geçici pace gerekmez!',
      tone: 'emerald',
    },
    {
      label: 'LBBB’den 2 Büyük Farkı',
      value: 'STEMI Maskelenmez · PAC Güvenli',
      detail: 'Lateral/inferior ST izlemi güvenilirdir; sol dal sağlam olduğundan PAC takılması tam AV blok yapmaz',
      tone: 'sky',
    },
    {
      label: 'Yeni RBBB = Akut Alarm!',
      value: 'Akut PE · Proksimal LAD MI · PHT',
      detail: 'Yeni gelişen RBBB’yi masum sanma: S1Q3T3/dispne = PE; göğüs ağrısı = yüksek riskli proksimal LAD MI!',
      tone: 'rose',
    },
    {
      label: 'Kritik Taklitçi & Senkop',
      value: 'Brugada Tip 1? · Bifasiküler + Senkop?',
      detail: 'V1–V2’de kubbe ST↑ (V6’da geniş S yok) = Brugada! Alternan dal bloğu (RBBB ↔ LBBB) = Class I Pace!',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    'Neden LBBB’den Daha Benigndir?: Sol ventrikül ve septum depolarizasyonu tamamen normal kalır; yalnızca sağ ventrikül geç aktive olur. Bu nedenle izole RBBB sol ventrikül mekanik dissenkronisine yol açmaz, sıklıkla yapısal kalp hastalığı olmadan (sağlıklı yaşlanma veya izole iletim fibrozisi) görülür ve lateral/inferior derivasyonlarda ST elevasyonlu MI tanısını engellemez.',
    'Yeni Başlayan RBBB’nin Akut Anlamı: Sağ dal uzun ve ince olup sağ ventrikül içi basınca ve proksimal LAD’nin ilk septal dalına duyarlıdır. Bu nedenle YENİ gelişen RBBB; (1) akut sağ ventrikül gerilmesi (**Akut Pulmoner Emboli**), (2) **akut proksimal LAD oklüzyonu** (ESC 2023 ACS/STEMI: yeni RBBB + iskemik semptom yüksek mortaliteli acil PKG adayıdır!) veya (3) sağ kalp kateterizasyonu/TAVI travması işaretidir.',
    'Bifasiküler Blok (RBBB + LAFB veya LPFB): Sol dal iki fasiküle (anterior ve posterior) ayrılır. RBBB’ye sol aks sapması (**LAFB — en sık**) veya sağ aks sapması (**LPFB — daha nadir ama daha yüksek riskli**) eklendiğinde kalbin 3 fasikülünden 2’si bloke olur. Asemptomatik bifasiküler blokta dahi perioperatif tam AV bloğa ilerleme nadirdir (< %1–2); ancak **senkop öyküsü** veya **alternan dal bloğu (RBBB ↔ LBBB)** varsa ani tam AV blok riski yüksektir!',
  ],
  severityClassification: {
    title: 'Sağ Dal Bloğu (RBBB) Klinik Alt Grupları & Perioperatif Karar (AHA/ACC 2018 · ESC 2021 · ESC 2022)',
    rows: [
      {
        stage: 'Kronik Asemptomatik İzole RBBB (veya Asemptomatik Bifasiküler Blok ± 1.° AV Blok)',
        criteria: 'Eski EKG ile aynı · QRS ≥ 120 ms · Senkop, göğüs ağrısı, dispne veya Brugada paterni yok',
        anestheticImplication:
          'Elektif cerrahi ERTELENMEZ ve profilaktik geçici/kalıcı pacemaker GEREKMEZ (Class III)! Bifasiküler + 1.° AV blok varsa yalnızca harici pacing pedlerinin erişilebilir olması akılcıdır.',
      },
      {
        stage: 'Yeni Gelişen RBBB (veya Semptomatik Akut Tablo)',
        criteria: 'Eski EKG’de yok · Göğüs ağrısı, ani dispne/hipoksemi/taşikardi veya hipotansiyon eşlik ediyor',
        anestheticImplication:
          'ELEKTİF CERRAHİ ERTELENİR! Acilen Akut Pulmoner Emboli (D-dimer/BTPA/TTE) ve Akut Proksimal LAD MI (seri hs-Troponin, V1–V4 ST elevasyonu!) dışlanmalıdır.',
      },
      {
        stage: 'RBBB + Açıklanamayan Senkop · Alternan Dal Bloğu (RBBB ↔ LBBB) · Brugada Tip 1 Taklidi',
        criteria: 'Senkop öyküsü, dönüşümlü RBBB/LBBB veya V1–V2’de ≥ 2 mm kubbe ST↑ (V6’da geniş S yok = Brugada!)',
        anestheticImplication:
          'Alternan dal bloğu Class I kalıcı pacemaker endikasyonudur (elektif kesin ertelenir). Brugada Tip 1 saptanırsa RBBB değil Öksüz Brugada protokolü (Propofol infüzyonu, Bupivakain, Neostigmin YASAK!) uygulanır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kronik Asemptomatik İzole RBBB (ve Asemptomatik Bifasiküler Blok) Elektif Cerrahiyi ERTELEMEZ ve Pace GEREKTİRMEZ',
      content:
        'AHA/ACC/HRS 2018 ve ESC 2021 kılavuzları asemptomatik RBBB’de (LAFB/LPFB veya 1.° AV blok eşlik etse bile senkop yoksa!) rutin profilaktik geçici pacemaker’ı gereksiz (Class III) kabul eder; gereksiz erteleme yapma.',
    },
    {
      number: 2,
      title: 'Daima Eski EKG ile Karşılaştır: YENİ RBBB = Önce Akut Pulmoner Emboli & Proksimal LAD MI Dışla!',
      content:
        'Akut masif/submasif PE sağ ventrikülü aniden gererek yeni RBBB oluşturabilir; akut proksimal LAD oklüzyonu ise septal dalı tıkayarak yüksek mortaliteli yeni RBBB + anteroseptal STEMI yapar. RBBB’de ST segmentleri okunabildiği için V1–V4 veya lateral/inferior ST elevasyonunu asla gözden kaçırma!',
    },
    {
      number: 3,
      title: 'V1–V2’de “Pseudo-RBBB + Kubbe ST↑” Görürsen Dur: Brugada Tip 1’i Gerçek RBBB ile ASLA Karıştırma!',
      content:
        'Gerçek RBBB’de lateral derivasyonlarda (I, aVL, V5, V6) geniş künt terminal S dalgası vardır ve V1–V2’de kubbe ST elevasyonu yoktur. V1–V2’de ≥ 2 mm kubbe ST elevasyonu + V6’da geniş S yokluğu Brugada Tip 1’dir — bu hastada Bupivakain, uzun Propofol infüzyonu, ateş veya Neostigmin ölümcül VF tetikler!',
    },
    {
      number: 4,
      title: 'Bifasiküler Blokta (RBBB + LAFB/LPFB) Senkop ve Alternan Dal Bloğunu Sorgula; Genç Hastada ASD / rTOF Tara',
      content:
        'Bifasiküler blok + senkop veya alternan dal bloğu (RBBB ↔ LBBB) elektif cerrahi öncesi Kardiyoloji / kalıcı pacemaker gerektirir. Genç hastada açıklanamayan RBBB varsa Ostium Sekundum ASD (sabit çift S2!), onarılmış Fallot Tetralojisi (rTOF — QRS ≥ 180 ms = VT alarmı!) veya Ebstein anomalisini akla getir.',
    },
  ],
  drugSafety: {
    caution: [
      {
        agent: 'Bifasiküler Blok (RBBB + LAFB/LPFB) ± 1.° AV Blokta Aditif İletim Baskılayıcılar (Deksmedetomidin, Yüksek Remifentanil, Sınıf IA/IC Antiaritmik, Yüksek T1–T4 Spinal)',
        detail:
          'İzole RBBB’de sorun yaratmaz; ancak kalan tek fasiküle bağımlı bifasiküler bloklu (özellikle PR > 200 ms) hastalarda aditif vagal/sodyum kanal blokajı geçici ileri AV bloğa eğilimi artırabilir.',
      },
      {
        agent: 'Brugada Tip 1 Dışlanmamış “Atipik RBBB” Görünümü (V1–V2’de ST↑)',
        detail:
          'Brugada olasılığı dışlanmadan Bupivakain/Ropivakain, yüksek doz Propofol infüzyonu ve Neostigmin verilmemelidir!',
      },
    ],
    preferred: [
      {
        agent: 'Standart Genel Anestezi, Periferik Sinir Blokları & Kontrollü Nöraksiyel Anestezi',
        detail: 'Kronik asemptomatik izole RBBB’de özel bir anestezik ajan kısıtlaması yoktur; cerrahiye uygun standart güvenli anestezi uygulanır.',
      },
      {
        agent: 'NMB Reversali (Bifasiküler + 1.° AV Blok Varsa): Sugammadeks',
        detail: 'Neostigmin kaynaklı vagal/iletim dalgalanmasını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kronik Asemptomatik İzole RBBB veya Asemptomatik Bifasiküler Blok (Eski EKG ile Stabil, Senkop Yok)',
      decision: 'proceed',
      decisionLabel: 'ERTELEME YOK — GÜVENLE İLERLE',
      detail: 'AHA/ACC 2018 & ESC 2021: Elektif cerrahi ertelenmez; profilaktik geçici/kalıcı pace gerekmez.',
    },
    {
      condition: 'Yeni Gelişen RBBB (Eski EKG’de Yok) + Göğüs Ağrısı, Dispne, Hipoksemi veya Hemodinamik İnstabilite',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · AKUT PE & PROKSİMAL LAD MI DIŞLA!',
      detail: 'Yeni RBBB akut pulmoner emboli veya yüksek riskli akut LAD koroner oklüzyonunun ilk bulgusu olabilir.',
    },
    {
      condition: 'Alternan Dal Bloğu (RBBB ↔ LBBB) veya Bifasiküler Blok + Açıklanamayan Senkop',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · KARDİYOLOJİ / PACEMAKER',
      detail: 'Alternan dal bloğu asemptomatik olsa bile Class I kalıcı pacemaker endikasyonudur; senkoplu bifasiküler blokta EPS/pace değerlendirmesi gerekir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'RBBB’nin kronik mi yeni mi olduğu, senkop/presenkop, ani dispne/bacak şişliği (PE!), göğüs ağrısı (MI!), ailede ani ölüm öyküsü (Brugada!) ve çocuklukta konjenital kalp ameliyatı (rTOF/ASD/VSD!) sorgulanmalıdır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG (Eski EKG ile Karşılaştır!): QRS genişliği (rTOF’ta ≥ 180 ms!), **elektriksel aks** (sol aks = RBBB + LAFB · sağ aks = RBBB + LPFB!), eşlik eden PR uzaması (> 200 ms?), **V1–V2’de kubbe ST↑ (Brugada?)** ve V1–V4 / lateral / inferior ST elevasyonu.',
        'Rutin TTE izole asemptomatik kronik RBBB’de şart değildir; ancak yeni RBBB, üfürüm/sabit çift S2 (ASD!), dispne veya sağ kalp yüklenmesi bulgusu varsa TTE istenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kronik izole RBBB’de genel, periferik veya nöraksiyel anestezi güvenle uygulanır; LBBB’den farklı olarak PAC (Swan-Ganz) takılması gerektiğinde bilateral dal bloğu riski oluşturmaz.',
      ],
      monitoringAndAccess: [
        'Standart 3/5-derivasyonlu EKG (**V5** lateral iskemi takibi RBBB’de LBBB’nin aksine GÜVENİLİRDİR!).',
        'Asemptomatik bifasiküler blok + 1.° AV blok varsa rutin geçici transvenöz pace takılmaz; ancak transkütan pacing özellikli defibrilatör ameliyathanede erişilebilir bulundurulur.',
      ],
      emergenceAndExtubation: [
        'Standart güvenli uyanma; bifasiküler blok + 1.° AV blokta Sugammadeks tercih edilebilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İzole asemptomatik RBBB’de standart PACU izlemi yeterlidir; yalnızca yeni intraoperatif RBBB geliştiyse post-op acil 12-derivasyon EKG, hs-Troponin ve akut PE/sağ kalp değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'rbbb-brugada-and-congenital-pearls',
      title: 'Brugada Tip 1 Taklidi, LBBB vs RBBB Kıyaslaması & Konjenital Sağ Kalp İlişkileri',
      badge: 'Yatak Başı Ayırıcı Tanı',
      tone: 'indigo',
      items: [
        'Gerçek RBBB vs Brugada Tip 1 Ayrımı: Her ikisi de V1–V2’de rSr’ benzeri görünüm verir. Gerçek RBBB’de I ve V6’da geniş künt S dalgası (> 40 ms) bulunur ve V1–V2’de kubbe ST elevasyonu yoktur; Brugada Tip 1’de ise V1–V2’de ≥ 2 mm aşağı eğimli kubbe (coved) ST elevasyonu + negatif T vardır ve lateral geniş S dalgası YOKTUR!',
        'LBBB vs RBBB Hızlı Anestezi Kıyaslaması: LBBB’de PAC = %3–11 Tam AV Blok riski + ST iskemisi maskelenir + yeni LBBB’de TTE şarttır. RBBB’de ise PAC tam AV blok yapmaz, lateral/inferior STEMI maskelenmez ve izole kronik RBBB çoğunlukla benigndir.',
        'Genç Hastada RBBB İpuçları: Ostium Sekundum ASD (inkomplet/komplet RBBB + sabit çift S2), Onarılmış Fallot Tetralojisi (rTOF — QRS ≥ 180 ms ise malign VT / ICD alarmı!), Ebstein Anomalisi (geniş atipik RBBB + WPW!) ve ARVC (V1–V3’te epsilon dalgası + T negatifliği!).',
      ],
    },
  ],
  quickChecklist: [
    '12-derivasyon EKG eski EKG ile karşılaştırıldı: Kronik vs Yeni RBBB, QRS genişliği, aks (LAFB/LPFB bifasiküler blok?) ve PR süresi (> 200 ms?).',
    'V1–V2’de Brugada Tip 1 (≥ 2 mm kubbe ST↑, V6’da geniş S yokluğu) kesin olarak dışlandı.',
    'Yeni RBBB varsa akut Pulmoner Emboli (PE) ve akut proksimal LAD MI (ST elevasyonu/troponin) dışlandı.',
    'Senkop öyküsü ve alternan dal bloğu (RBBB ↔ LBBB) dışlandı; kronik asemptomatik RBBB’de gereksiz erteleme ve profilaktik pace yapılmadı.',
    'V5 ST iskemi izleminin RBBB’de güvenilir olduğu ve PAC’nin LBBB’deki gibi tam AV blok riski taşımadığı not edildi.',
  ],
  contextualLinks: [
    { label: 'Sol Dal Bloğu (LBBB — Karşılaştırma)', href: '#arac=comorbidities&sub=left-bundle-branch-block', badge: 'Komorbidite' },
    { label: '1. Derece AV Blok (Bifasiküler + PR > 200 ms)', href: '#arac=comorbidities&sub=first-degree-av-block', badge: 'Komorbidite' },
    { label: '3. Derece (Tam) AV Blok', href: '#arac=comorbidities&sub=third-degree-av-block', badge: 'Komorbidite' },
    { label: 'Fallot Tetralojisi (rTOF RBBB & QRS ≥ 180 ms)', href: '#arac=comorbidities&sub=tetralogy-of-fallot', badge: 'Komorbidite' },
    { label: 'Atriyal Septal Defekt (Sekundum ASD & RBBB)', href: '#arac=comorbidities&sub=atrial-septal-defect', badge: 'Komorbidite' },
    { label: 'EKG Monitörizasyonu (DII vs V5)', href: '#arac=monitoring&sub=ecg', badge: 'Monitör' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'Asemptomatik izole RBBB ve asemptomatik bifasiküler blokta profilaktik pacing’in Class III (gereksiz) olması; alternan dal bloğunda Class I kalıcı pace.',
    },
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy & Byrne RA et al. 2023 ESC Acute Coronary Syndromes Guidelines. Eur Heart J.',
      note: 'Bifasiküler blok + senkop yönetimi ve yeni RBBB + iskemik semptomun yüksek riskli akut LAD oklüzyonu olarak ele alınması.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Non-Cardiac Surgery Guidelines & Zeppenfeld K et al. 2022 ESC Ventricular Arrhythmias Guidelines.',
      note: 'Perioperatif RBBB riski ve Brugada Tip 1 paterninin RBBB’den ayrımı.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (Right Bundle Branch Block).',
      note: 'RBBB’de PAC güvenliliği (LBBB’den farkı), lateral ST izleminin korunması, akut PE ile yeni RBBB ilişkisi ve konjenital sağ kalp nedenleri.',
    },
  ],
};
