import { ComorbidityDefinition } from '../../types/comorbidities';

export const firstDegreeAvBlock: ComorbidityDefinition = {
  id: 'first-degree-av-block',
  name: '1. Derece Atriyoventriküler (AV) Blok',
  englishName: 'First-Degree Atrioventricular (AV) Block — Perioperative Conduction Assessment & Additive Vagal Risk',
  shortCode: '1.° AV Blok',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    '1. Derece AV Blok',
    'Birinci Derece AV Blok',
    'First-Degree AV Block',
    'First Degree Atrioventricular Block',
    'PR Uzaması',
    'PR > 200 ms',
    'AV İletim Gecikmesi',
    'Pseudo-Pacemaker Sendromu',
    'Trifasiküler Blok',
    'Aritmi',
    'İletim Bozukluğu',
  ],
  tags: [
    { label: 'PR > 200 ms · Sabit 1:1 İletim', tone: 'sky' },
    { label: 'İzole İse Benign · Erteleme / Pace Yok', tone: 'emerald' },
    { label: 'PR ≥ 300 ms = Pseudo-Pacemaker Riski', tone: 'amber' },
    { label: 'Geniş QRS + Senkop = İnfra-Hisiyen Alarm', tone: 'rose' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC/HRS 2018 · ESC Pacing 2021 · ESC NCS 2022 · Stoelting’s 8. Baskı',
  summary:
    '1. derece AV blok, her P dalgasının sabit olarak uzamış bir PR aralığıyla (> 200 ms · > 5 küçük kare) 1:1 ventriküle iletildiği, düşen vurunun olmadığı bir AV iletim gecikmesidir. İzole, dar QRS’li ve asemptomatik 1. derece AV blok BENİGNDİR; elektif cerrahiyi ertelemez ve profilaktik pacemaker gerektirmez. Anestezi açısından klinik önem taşıyan üç istisna vardır: (1) belirgin PR uzaması (≥ 300 ms — pseudo-pacemaker sendromu), (2) eşlik eden geniş QRS / bifasiküler blok + senkop (infra-Hisiyen progresyon riski!) ve (3) intraoperatif aditif vagal refleksler ile AV düğüm baskılayıcı ilaçların (deksmedetomidin, remifentanil, β-bloker, KKB, neostigmin) tetikleyebileceği geçici ileri AV blok.',
  ecgStrip: {
    patternId: 'first-degree-av-block',
    title: 'Kalibreli EKG Ritim Şeridi — 1. Derece AV Blok',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'KH: 68 atım/dk',
    keyFinding: 'PR > 200 ms (Sabit) · 1:1 İletim · Düşen Vuru YOK',
    metrics: [
      { label: 'PR Aralığı', value: '280 ms (7 küçük kare · > 200 ms)', highlight: true },
      { label: 'P : QRS Oranı', value: '1 : 1 (Her P’yi QRS izler)' },
      { label: 'R–R Aralığı', value: 'Düzenli (880 ms)' },
      { label: 'QRS Süresi', value: '80 ms (Dar · AV Düğüm Düzeyi)' },
    ],
    caption:
      'Her sinüs P dalgasından sonra sabit 280 ms (1,4 büyük kare) gecikmeyle dar bir QRS kompleksi gelir; iletilmeyen (düşen) P dalgası yoktur. Geniş QRS (≥ 120 ms) eşlik ediyorsa gecikme infra-Hisiyen olabilir!',
  },
  cockpitHighlights: [
    {
      label: 'EKG Tanı Kriteri',
      value: 'PR > 200 ms · Sabit · 1:1',
      detail: 'Her P dalgası iletilir (düşen vuru YOK); dar QRS çoğunlukla AV düğüm düzeyinde gecikmeyi gösterir',
      tone: 'sky',
    },
    {
      label: 'Elektif Cerrahi & Pacemaker',
      value: 'ERTELEME YOK · PROFL. PACE YOK',
      detail: 'AHA/ACC 2018 & ESC 2021 (Class III): Asemptomatik izole 1.° AV blokta geçici/kalıcı pace gerekmez',
      tone: 'emerald',
    },
    {
      label: 'İstisnai Kırmızı Eşikler',
      value: 'PR ≥ 300 ms · Geniş QRS · Senkop',
      detail: 'PR ≥ 300 ms atriyal katkıyı bozar; geniş QRS (bifasiküler) + senkop infra-Hisiyen ileri blok riskidir',
      tone: 'amber',
    },
    {
      label: 'İntra-Op Tetikleyiciler',
      value: 'Vagal Refleks + AV Baskılayıcılar',
      detail: 'Deksmedetomidin, Remifentanil, Neostigmin, yüksek spinal (T1–T4) ve pnömoperitonyuma dikkat!',
      tone: 'rose',
    },
  ],
  pathophysiologyPoints: [
    'Gerçek Bir “Blok” Değil, İletim Gecikmesidir: İmpulsların tamamı atriyumdan ventriküle geçer (1:1 iletim); gecikme olguların büyük çoğunluğunda AV düğüm düzeyindedir (dar QRS < 120 ms) ve artmış vagal tonusa (sporcular, uyku), yaşa bağlı fibrozise veya AV düğümü yavaşlatan ilaçlara bağlıdır.',
    'Belirgin Uzamış PR (≥ 300 ms — “Pseudo-Pacemaker Sendromu”): PR aralığı 300 ms’yi aştığında atriyal sistol, diyastolün çok erken fazında (hatta önceki ventrikül sistolü/T dalgası sırasında AV kapaklar henüz kapalıyken!) gerçekleşir → atriyal doluş katkısı (atrial kick) kaybolur, juguler venöz kanon dalgaları, diyastolik mitral/triküspit kaçağı ve efor dispnesi gelişir.',
    'İnfra-Hisiyen Hastalık Tuzağı (Geniş QRS / Bifasiküler Blok): 1. derece AV bloğa LBBB veya RBBB + fasiküler blok (eski adıyla “trifasiküler blok”) eşlik ediyorsa gecikme His–Purkinje sisteminde olabilir — özellikle açıklanamayan senkop varsa Mobitz II veya Tam AV Bloğa ani progresyon riski taşır!',
  ],
  severityClassification: {
    title: '1. Derece AV Blok Klinik Alt Grupları & Perioperatif Risk (AHA/ACC/HRS 2018 · ESC 2021)',
    rows: [
      {
        stage: 'İzole Asemptomatik Dar-QRS 1.° AV Blok (PR 200–299 ms)',
        criteria: 'PR 201–299 ms · QRS < 120 ms · Senkop/presenkop veya yeni akut hastalık yok',
        anestheticImplication:
          'BENİGN! Elektif cerrahi ertelenmez, profilaktik pacemaker gerekmez; yalnızca aditif AV düğüm baskılayıcı ilaç/vagal uyarılara karşı standart dikkat yeterlidir.',
      },
      {
        stage: 'Belirgin Uzamış PR (PR ≥ 300 ms · Pseudo-Pacemaker Sendromu)',
        criteria: 'PR ≥ 300 ms · Semptomatik efor dispnesi, halsizlik, presenkop veya diyastolik AV kapak kaçağı',
        anestheticImplication:
          'ESC 2021 / AHA 2018 (Class IIa): Semptomatik hastalarda kalıcı pacemaker endikasyonu doğabilir; elektif majör cerrahi öncesi Kardiyoloji değerlendirmesi önerilir.',
      },
      {
        stage: '1.° AV Blok + Geniş QRS (≥ 120 ms / Bifasiküler Blok) veya Akut Neden',
        criteria: 'LBBB veya RBBB + LAFB/LPFB · Açıklanamayan senkop · Yeni gelişen PR uzaması + akut MI / ateş / hiperkalemi',
        anestheticImplication:
          'Senkop veya akut organik neden (inferior MI, aortik kök apsesi, miyotonik distrofi, Lyme, K⁺ yüksekliği) varsa elektif cerrahi ertelenir; asemptomatik bifasiküler blokta rutin geçici pace gerekmez ama harici pacing pedleri erişilebilir olmalıdır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İzole Asemptomatik 1.° AV Blokta Elektif Cerrahiyi ERTELEME ve Profilaktik Pacemaker TAKMA',
      content:
        'AHA/ACC/HRS 2018 ve ESC 2021 kılavuzları asemptomatik izole 1. derece AV blokta geçici veya kalıcı pacing’i kesinlikle gereksiz (Class III) kabul eder. Gereksiz kardiyoloji ertelemeleri ve invaziv transvenöz pace girişimleri fayda sağlamaz, aksine komplikasyon riski ekler.',
    },
    {
      number: 2,
      title: 'Daima İki Şeyi Kontrol Et: QRS Genişliği (≥ 120 ms?) ve PR Uzunluğu (≥ 300 ms?) + Yeni mi, Eski mi?',
      content:
        'Eski EKG ile karşılaştır! Yeni gelişen 1.° AV blok; akut inferior MI, aort kapak endokarditinde aortik kök apsesi, hiperkalemi veya ilaç toksisitesinin (digoksin, β-bloker, verapamil/diltiazem, amiodaron) ilk habercisi olabilir. Geniş QRS + senkop varsa infra-Hisiyen iletim hastalığını dışla.',
    },
    {
      number: 3,
      title: 'Aditif AV Düğüm Baskılanmasını Önle (Deksmedetomidin + Remifentanil + β-Bloker + Vagal Uyarı!)',
      content:
        'Tek başına güvenli olan ilaçlar bir araya geldiğinde (ör. kronik β-bloker/diltiazem alan hastada yüksek doz Deksmedetomidin + Remifentanil + pnömoperitonyum/Neostigmin) 1.° AV bloğu geçici Mobitz I veya ileri AV bloğa itebilir. NMB reversalinde Sugammadeks, antikolinesteraz + vagal dalgalanmaya kıyasla daha temizdir.',
    },
    {
      number: 4,
      title: 'Yüksek Nöraksiyel Blokta (T1–T4 Kardiyoakceleratör Blok) Sempatik Kaybı & Vagal Hakimiyeti Öngör',
      content:
        'Spinal/epidural bloğun T4 ve üzerine çıkması kardiyak sempatik lifleri bloke edip parasempatik tonusu baskın kılar; bazal PR uzaması olan hastada ani bradikardi/ileri AV blok gelişebilir → Atropin (AV düğüm düzeyi gecikmede çok etkilidir!) ve gerekirse Efedrin/Adrenalin hemen hazır bulundurulmalıdır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'β-Blokerler, Verapamil / Diltiazem, Digoksin & Amiodaron',
        action: 'continue',
        actionLabel: 'STABİL DOZDA DEVAM (TOKSİSİTEYİ DIŞLA!)',
        timing: 'Asemptomatik stabil 1.° AV blokta (PR < 300 ms) kronik hız/KAH tedavisi kesilmez; ancak yeni belirgin PR uzaması (≥ 300 ms) veya bradikardi (< 50/dk) varsa ilaç toksisitesi açısından Kardiyoloji ile gözden geçirilir',
        rationale:
          'Kronik β-blokerlerin ameliyat sabahı kesilmesi rebound taşikardi ve perioperatif MI riskini artırır; yalnızca aşırı PR uzaması/toksisite varsa doz azaltılır.',
      },
    ],
    caution: [
      {
        agent: 'Deksmedetomidin (Yükleme Bolusu!) & Yüksek Doz Remifentanil / Sufentanil',
        detail:
          'Güçlü santral sempatoliz ve vagal tonus artışıyla AV düğüm iletimini belirgin yavaşlatır; kronik β-bloker/KKB kullanan 1.° AV bloklu hastada yükleme dozundan kaçınılır veya düşük doz titre edilir.',
      },
      {
        agent: 'Neostigmin (NMB Reversali)',
        detail:
          'Antikolinerjikle (Atropin/Glikopirolat) birlikte verilse dahi geçici parasempatomimetik etkiyle AV blok derecesini artırabilir → Roküronyum kullanıldıysa Sugammadeks daha öngörülebilirdir.',
      },
      {
        agent: 'Yüksek Torasik Spinal / Epidural Anestezi (≥ T4 Seviyesi)',
        detail:
          'T1–T4 kardiyoakceleratör sempatik blok + vagal baskınlık bradikardi ve geçici yüksek dereceli AV bloğa yol açabilir; blok seviyesi kontrollü tutulmalı ve Atropin hazır olmalıdır.',
      },
      {
        agent: 'İntraoperatif IV Verapamil / Diltiazem / Esmolol / Adenozin',
        detail: 'Kronik AV baskılayıcı alan hastada ek IV AV bloker verilirken PR aralığı ve ritim (DII) yakından izlenmelidir.',
      },
    ],
    preferred: [
      {
        agent: 'Standart Dengeli Genel Anestezi (Sevofluran / Propofol / Fentanil) & Periferik Sinir Blokları',
        detail: 'İzole dar-QRS 1.° AV blokta özel bir anestezik kısıtlaması yoktur; standart güvenli anestezi uygulanır.',
      },
      {
        agent: 'NMB Reversali: Sugammadeks (Roküronyum/Veküronyum kullanıldıysa)',
        detail: 'Neostigmin/antikolinerjik kaynaklı vagal/otonomik dalgalanmayı tamamen ortadan kaldırır.',
      },
      {
        agent: 'İntraoperatif Bradikardi / Geçici İleri AV Blok Tedavisi: IV Atropin (0,5–1 mg)',
        detail: 'AV düğüm düzeyindeki (dar-QRS) iletim gecikmesi vagal tonusa duyarlı olduğundan Atropin’e hızla yanıt verir (*Not: Geniş QRS’li infra-Hisiyen blokta Atropin etkisiz kalabilir → eksternal pacing / İzoproterenol / Adrenalin!*).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İzole Asemptomatik 1.° AV Blok (PR 200–299 ms, Dar QRS < 120 ms, Eski EKG ile Stabil)',
      decision: 'proceed',
      decisionLabel: 'ERTELEME YOK — GÜVENLE İLERLE',
      detail: 'AHA/ACC/HRS 2018 & ESC 2021: Elektif cerrahi ertelenmez; profilaktik pacemaker veya ileri EPS gerekmez.',
    },
    {
      condition: 'Semptomatik PR ≥ 300 ms (Pseudo-Pacemaker Sendromu) VEYA 1.° AV Blok + Geniş QRS (Bifasiküler) + Senkop',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · KARDİYOLOJİ / PACEMAKER DEĞERLENDİRMESİ',
      detail: 'İleri AV bloğa progresyon veya hemodinamik AV dissenkroni nedeniyle elektif cerrahi öncesi Kardiyoloji / kalıcı pacemaker değerlendirmesi gerekir.',
    },
    {
      condition: 'Yeni Başlayan 1.° AV Blok + Göğüs Ağrısı (İnferior MI), Ateş/Üfürüm (Aortik Kök Apsesi!), Hiperkalemi veya İlaç Toksisitesi',
      decision: 'defer',
      decisionLabel: 'AKUT ALTTA YATAN NEDENİ DIŞLA!',
      detail: 'Yeni PR uzaması akut koroner sendromun, infektif endokarditte paravalvüler apsenin veya K⁺/dijital/KKB toksisitesinin ilk bulgusu olabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Presenkop, senkop, açıklanamayan efor dispnesi/yorgunluk (PR ≥ 300 ms pseudo-pacemaker sendromu!), göğüs ağrısı ve ateş (aort kapak endokarditi!) sorgulanmalıdır.',
        'Tüm AV düğüm baskılayıcı ilaçlar (β-bloker, Verapamil, Diltiazem, Digoksin, Amiodaron, Kolinesteraz inhibitörleri — Donepezil!) gözden geçirilmelidir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG (Eski EKG ile Karşılaştır!): Kesin PR süresi (ms), 1:1 iletim (Mobitz I/II dışla!), **QRS genişliği (< 120 ms vs LBBB/RBBB + fasiküler blok!)** ve ST-T iskemik değişiklikleri.',
        'Serum Elektrolitleri (K⁺, Mg²⁺, Ca²⁺): Hiperkalemi ve hipomagnezemi düzeltilmelidir; Digoksin kullanıyorsa toksisite klinik/düzey açısından değerlendirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'İzole dar-QRS 1.° AV blokta genel anestezi, periferik sinir bloğu veya kontrollü nöraksiyel anestezi güvenle uygulanabilir.',
        'Bifasiküler blok + 1.° AV blok (geniş QRS) veya PR ≥ 300 ms varsa aditif AV baskılayıcı kombinasyonlardan (yüksek doz Deksmedetomidin + Remifentanil + yüksek spinal) kaçınılır.',
      ],
      monitoringAndAccess: [
        'Standart 3/5-derivasyonlu EKG (P dalgasını ve PR aralığını en net gösteren **Derivasyon II** mutlaka ekranda açık!).',
        'Asemptomatik bifasiküler blok + 1.° AV blok (geniş QRS) veya PR ≥ 300 ms olgularında rutin profilaktik transvenöz pace takılmaz; ancak **transkütan eksternal pacing özellikli defibrilatör** ameliyathanede hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'Güçlü vagal uyaranlarda (laparoskopi insuflasyonu, okülokardiyak refleks, peritoneal/viseral traksiyon, laringoskopi) ritim DII’de izlenir; Atropin (0,5–1 mg IV) masada hazır olmalıdır.',
      ],
      emergenceAndExtubation: [
        'NMB geri dönüşünde mümkünse Sugammadeks tercih edilerek Neostigmin kaynaklı vagal bradikardi/AV blok dalgalanması önlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İzole asemptomatik 1.° AV blokta standart PACU takibi yeterlidir; yalnızca intraoperatif Mobitz I/II veya geçici ileri AV bloğa ilerleme olduysa 12-derivasyon EKG ve telemetri takibi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'avb1-hidden-etiologies-and-pseudo-pm',
      title: 'Gözden Kaçmaması Gereken Sistemik Nedenler & Pseudo-Pacemaker Sendromu (PR ≥ 300 ms)',
      badge: 'Klinik Ayırıcı Tanı İncileri',
      tone: 'amber',
      items: [
        'Pseudo-Pacemaker Sendromu (PR ≥ 300 ms): Aşırı uzun PR nedeniyle atriyum kasılması bir önceki ventrikül sistolü bitmeden (AV kapaklar kapalıyken) gerçekleşir; kan boyun venlerine geri kaçar (kanon a dalgaları), LV diyastolik doluşu ve kalp debisi düşer → semptomatik hastada ESC 2021 Class IIa kalıcı pacemaker endikasyonu vardır.',
        'Akut & Tehlikeli Nedenler (Yeni Gelişen 1.° AV Blok!): (1) İnferior MI (RCA → AV düğüm arteri iskemisi), (2) Aort kapağı infektif endokarditinde **aortik kök apsesi** (yeni PR uzaması acil cerrahi kırmızı bayrağıdır!), (3) Hiperkalemi ve Digoksin/β-bloker/KKB toksisitesi, (4) Lyme karditi (hızla tam AV bloğa ilerleyebilir!).',
        'Nöromusküler / İnfiltratif Hastalıklar (Genç Hastada Alarm!): **Miyotonik Distrofi Tip 1 (DM1)**, **Emery-Dreifuss musküler distrofisi**, **Kardiyak Sarkoidoz** ve **Kardiyak Amiloidozda** 1.° AV blok (PR > 240 ms) ani tam AV blok ve ani kardiyak ölümün erken habercisi olabilir → ESC 2021’de çok daha düşük eşikle Kardiyoloji/pacemaker değerlendirmesi yapılır!',
      ],
    },
  ],
  quickChecklist: [
    '12-derivasyon EKG doğrulandı: Sabit PR > 200 ms, 1:1 P–QRS iletimi (Mobitz I/II yok!), QRS genişliği (< 120 ms vs bifasiküler blok) ve eski EKG ile karşılaştırma.',
    'Kırmızı bayraklar dışlandı: PR ≥ 300 ms + semptom, açıklanamayan senkop, göğüs ağrısı (inferior MI), ateş/üfürüm (aortik kök apsesi), hiperkalemi veya ilaç toksisitesi.',
    'İzole asemptomatik olguda gereksiz erteleme ve profilaktik pace yapılmadı; kronik hız/KAH ilaçları stabil dozda sürdürüldü.',
    'Monitörde Derivasyon II (net P dalgası ve PR takibi) açık; geniş QRS/PR ≥ 300 ms varsa harici pacing pedleri odada hazır.',
    'Aditif AV düğüm baskılayıcı kombinasyonlardan (yükleme Deksmedetomidin + yüksek Remifentanil + yüksek spinal) kaçınıldı; Atropin ve Sugammadeks hazır.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler, Bradikardi & Acil Pacing', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'EKG Monitörizasyonu (DII vs V5 Modülü)', href: '#arac=monitoring&sub=ecg', badge: 'Monitör' },
    { label: 'Koroner Arter Hastalığı (İnferior MI & AV Blok)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
    { label: 'Büyük Arter Transpozisyonu (ccTGA AV Blok)', href: '#arac=comorbidities&sub=transposition-of-great-arteries', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'Asemptomatik izole 1.° AV blokta pacemaker’ın Class III (gereksiz) olması; semptomatik PR ≥ 300 ms (pseudo-pacemaker sendromu) ve nöromusküler hastalıklarda pacing eşikleri.',
    },
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.',
      note: '1.° AV blok + bifasiküler blok/senkop, miyotonik distrofi (DM1) ve kardiyak sarkoidozda iletim progresyonu ve pacing önerileri.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Perioperatif iletim bozukluklarında elektif cerrahi kararı ve profilaktik geçici pacing gerektirmeyen durumlar.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (First-Degree AV Block).',
      note: 'Aditif AV düğüm baskılayıcı anestezikler, yüksek nöraksiyel sempatik blok (T1–T4), vagal refleksler ve Atropin yanıtı.',
    },
  ],
};
