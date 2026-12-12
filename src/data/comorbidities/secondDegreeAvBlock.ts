import { ComorbidityDefinition } from '../../types/comorbidities';

export const secondDegreeAvBlock: ComorbidityDefinition = {
  id: 'second-degree-av-block',
  name: '2. Derece AV Blok (Mobitz Tip I / Wenckebach & Mobitz Tip II)',
  englishName: 'Second-Degree Atrioventricular (AV) Block (Mobitz I & Mobitz II) — Perioperative Pacing & Conduction Management',
  shortCode: '2.° AV Blok',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    '2. Derece AV Blok',
    'İkinci Derece AV Blok',
    'Second-Degree AV Block',
    'Second Degree Atrioventricular Block',
    'Mobitz I',
    'Mobitz Tip I',
    'Mobitz 1',
    'Wenckebach',
    'Mobitz II',
    'Mobitz Tip II',
    'Mobitz 2',
    '2:1 AV Blok',
    'Yüksek Dereceli AV Blok',
    'Atropin Paradoksu',
    'Aritmi',
    'İletim Bozukluğu',
  ],
  tags: [
    { label: 'Mobitz I: AV Düğüm · Atropine Yanıtlı', tone: 'sky' },
    { label: 'Mobitz II: İnfra-Hisiyen · CLASS I PACE!', tone: 'rose' },
    { label: 'Mobitz II’de Atropin Bloku KÖTÜLEŞTİREBİLİR!', tone: 'amber' },
    { label: '2:1 Blokta Geniş QRS = Mobitz II Gibi Yönet', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC/HRS 2018 · ESC Pacing 2021 · ESC NCS 2022 · AHA/ACC 2024',
  summary:
    '2. derece AV blok, bazı atriyal P dalgalarının ventriküllere iletilip bazılarının iletilmediği (aralıklı düşen QRS!) iletim bozukluğudur; anestezi yönetimi açısından hayati öneme sahip iki tamamen farklı alt tipi vardır: Mobitz Tip I (Wenckebach — AV düğüm düzeyi, progresif uzayan PR, dar QRS, asemptomatikse genellikle benign ve Atropin’e yanıtlı) ile Mobitz Tip II (infra-Hisiyen / His–Purkinje düzeyi, SABİT PR, ani uyarısız düşen P, çoğunlukla geniş QRS, ani Tam AV Blok/asistoli riski yüksek — ASEMTOMATİK BİLE OLSA Class I kalıcı pacemaker endikasyonu!).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — MOBİTZ TİP II & YÜKSEK DERECELİ BLOK',
    message:
      '1) MOBİTZ TİP II (veya 3:1 / Yüksek Dereceli AV Blok) ASEMPTOMATİK BİLE OLSA ELEKTİF CERRAHİYİ KESİN ERTELE — ESC 2021 & AHA 2018 Class I kalıcı pacemaker endikasyonudur! 2) ACİL CERRAHİ ZORUNLUYSA İNDÜKSİYON ÖNCESİ GÖĞÜSTE TEST EDİLMİŞ EKSTERNAL PACİNG PEDLERİ VEYA GEÇİCİ TRANSVENÖZ PACEMAKER ŞARTTIR! 3) ATROPİN PARADOKSUNU UNUTMA: İnfra-Hisiyen Mobitz Tip II’de IV Atropin sinüs hızını artırıp His–Purkinje bloğunu DAHA DA KÖTÜLEŞTİREBİLİR (ani 2:1 veya Tam AV Blok!) → Mobitz II’de acil çözüm PACİNG (± İzoproterenol/Adrenalin)! 4) Mobitz II’de AV/His–Purkinje baskılayıcı tüm ilaçlardan (β-bloker, KKB, Deksmedetomidin, Amiodaron, Prokainamid, yüksek spinal) kesin kaçın!',
  },
  ecgStrips: [
    {
      patternId: 'mobitz-1-av-block',
      tabLabel: 'Mobitz Tip I (Wenckebach)',
      title: 'Kalibreli EKG — 2.° AV Blok · Mobitz Tip I (Wenckebach 4:3)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'Atriyal: 81/dk · Ventriküler: ~61/dk',
      keyFinding: 'PR Progresif Uzar (200 → 280 → 340 ms) → Düşen QRS · Dar QRS',
      metrics: [
        { label: 'PR Aralığı', value: 'Progresif Uzar (200 → 280 → 340 ms → Reset)', highlight: true },
        { label: 'Düşen Vuru', value: '4. P Dalgası İletilmez (4:3)' },
        { label: 'QRS Süresi', value: '80 ms (Dar · AV Düğüm)' },
        { label: 'R–R Aralığı', value: 'Döngü Boyunca Kısalır (Grup Vuru)' },
        { label: 'Atropin Yanıtı', value: 'İYİ (İletimi İyileştirir)' },
      ],
      caption:
        'Klasik Wenckebach (4:3): P–P aralığı sabitken PR her vuruda progresif uzar (ilk artış en büyüktür → R–R kısalır!), 4. P dalgası düşer ve 5. P ile PR tekrar 200 ms’ye sıfırlanır. Asemptomatik + dar QRS ise genellikle benigndir.',
    },
    {
      patternId: 'mobitz-2-av-block',
      tabLabel: 'Mobitz Tip II (Yüksek Risk!)',
      title: 'Kalibreli EKG — 2.° AV Blok · Mobitz Tip II (İnfra-Hisiyen)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'Atriyal: 77/dk · Ventriküler: ~46/dk',
      keyFinding: 'PR TAMAMEN SABİT (160 ms) · Ani Uyarısız Düşen P · Geniş QRS!',
      metrics: [
        { label: 'PR Aralığı', value: '160 ms TAMAMEN SABİT (Uzama Yok!)', highlight: true },
        { label: 'Düşen Vuru', value: 'P₃ ve P₅ Uyarısız Bloke!', highlight: true },
        { label: 'QRS Süresi', value: '140 ms (Geniş · İnfra-Hisiyen!)' },
        { label: 'Pacemaker', value: 'CLASS I KALICI PACE (Asemptomatik Olsa Bile!)' },
        { label: 'Atropin Etkisi', value: 'ETKİSİZ / KÖTÜLEŞTİREBİLİR!' },
      ],
      caption:
        'Mobitz Tip II’de iletilen tüm vurularda PR aralığı tamamen sabittir; hiçbir öncü uzama olmaksızın P₃ ve P₅ aniden bloke olur. Çoğunlukla geniş QRS (His–Purkinje hastalığı) eşlik eder ve ani Tam AV Blok / asistoli riski çok yüksektir!',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Mobitz Tip I (Wenckebach)',
      value: 'PR Progresif Uzar · Dar QRS',
      detail: 'AV düğüm düzeyi · Asemptomatik + dar QRS’de erteleme/pace gerekmez · Atropin’e iyi yanıt verir',
      tone: 'sky',
    },
    {
      label: 'Mobitz Tip II (KRİTİK!)',
      value: 'PR SABİT · Ani Düşen P · Geniş QRS',
      detail: 'İnfra-Hisiyen · Asemptomatik olsa bile CLASS I KALICI PACE · Elektif cerrahi KESİN ERTELENİR!',
      tone: 'rose',
    },
    {
      label: 'Atropin Paradoksu',
      value: 'Mobitz I: FAYDALI · Mobitz II: RİSKLİ!',
      detail: 'Mobitz II’de Atropin sinüs hızını artırıp infra-Hisiyen bloğu kötüleştirebilir → Acilde PACİNG 1. basamak!',
      tone: 'amber',
    },
    {
      label: '2:1 AV Blok & Yüksek Dereceli',
      value: 'Geniş QRS = Mobitz II Gibi Yönet',
      detail: '2:1 blokta PR artışı görülmez; geniş QRS veya ≥ 2 ardışık düşen P (3:1+) = yüksek risk / Class I pace!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Mobitz Tip I (Wenckebach — AV Düğüm Düzeyi): AV düğümün artan refrakterliği nedeniyle her atriyal uyarı biraz daha geç iletilir (PR progresif uzar) ve sonunda bir P dalgası tamamen bloke olur; ardından AV düğüm toparlanıp PR sıfırlanır. Sıklıkla vagal tonus artışı, inferior MI (geçici RCA iskemisi) veya AV bloker ilaçlarla (β-bloker, KKB, digoksin) ilişkilidir ve nadiren tam AV bloğa ilerler.',
    'Mobitz Tip II (İnfra-Hisiyen — His Demeti / Purkinje Sistemi): His–Purkinje lifleri “ya hep ya hiç” kuralıyla çalışır; bu nedenle PR aralığında öncü uzama olmadan aniden iletim kesilir! Altta neredeyse daima yaygın yapısal fibrozis (Lev/Lenègre hastalığı), anterior MI (LAD septal perforatör iskemisi!) veya infiltratif/kapak hastalığı vardır — yüksek hızda ani Tam AV Blok ve ventriküler asistoliye ilerler!',
    'Atropin Paradoksunun Fizyolojisi: Atropin yalnızca vagal inervasyonlu SA ve AV düğümleri hızlandırır; His–Purkinje sistemini etkilemez! İnfra-Hisiyen Mobitz II hastasına Atropin verildiğinde sinüs hızı artar → hasta His–Purkinje liflerine dakikada daha fazla uyarı bombardımanı gelir → refrakter periyoda denk gelen uyarılar artarak 3:2 blok aniden 2:1 veya TAM AV BLOĞA kötüleşebilir!',
    '2:1 AV Blok Ayırım Kuralı: Her iki P dalgasından biri düşüyorsa (P–QRS–P–boş–P–QRS) ardışık iki iletilen PR olmadığından yüzey EKG’den tek başına Mobitz I vs II denemez. Dar QRS + uzun iletilen PR (> 200 ms) AV düğümü; GENİŞ QRS + normal PR ise infra-Hisiyen (Mobitz II) bloğu işaret eder ve kesinlikle yüksek riskli yönetilir!',
  ],
  severityClassification: {
    title: '2. Derece AV Blok Alt Tipleri & Perioperatif Karar Matrisi (AHA/ACC/HRS 2018 · ESC 2021)',
    rows: [
      {
        stage: 'Mobitz Tip I (Wenckebach) — Asemptomatik + Dar QRS (< 120 ms)',
        criteria: 'Progresif PR uzaması → düşen P → PR reset · Dar QRS · Semptom/senkop yok',
        anestheticImplication:
          'Genellikle BENİGN! Elektif cerrahi ertelenmez, profilaktik pace gerekmez; aditif AV baskılayıcı ilaçlardan kaçınılır ve Atropin hazır tutulur.',
      },
      {
        stage: 'Mobitz Tip I — Semptomatik veya Geniş QRS (≥ 120 ms)',
        criteria: 'Presenkop/senkop, düşük ventriküler hız (< 45/dk) veya eşlik eden LBBB/RBBB (infra-Hisiyen şüphesi!)',
        anestheticImplication:
          'Elektif cerrahi öncesi Kardiyoloji / EPS / pacemaker değerlendirmesi gerekir; acil vakada göğüste harici pacing pedleri hazır bulundurulur.',
      },
      {
        stage: 'Mobitz Tip II & Yüksek Dereceli AV Blok (3:1, 4:1 · ≥ 2 Ardışık Düşen P) & Geniş-QRS 2:1 Blok',
        criteria: 'Sabit PR → ani uyarısız düşen P (çoğunlukla geniş QRS ≥ 120 ms) veya ≥ 2 ardışık iletilmeyen P dalgası',
        anestheticImplication:
          'CLASS I KALICI PACEMAKER ENDİKASYONU (Asemptomatik olsa bile!)! Elektif cerrahi KESİN ERTELENİR; acil cerrahide pre-indüksiyon test edilmiş transkütan pacing pedleri veya geçici transvenöz pacemaker ZORUNLUDUR!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Mobitz Tip I ile Mobitz Tip II’yi %100 Ayır — İki Farklı Dünya, İki Zıt Karar!',
      content:
        'Asemptomatik dar-QRS Mobitz I’de elektif cerrahi ertelenmez ve profilaktik pace takılmaz. Mobitz Tip II, yüksek dereceli (3:1+) blok veya geniş-QRS 2:1 blokta ise hasta tamamen asemptomatik bile olsa elektif cerrahi KESİN ERTELENİR ve önce kalıcı pacemaker değerlendirilir (ESC 2021 / AHA 2018 Class I)!',
    },
    {
      number: 2,
      title: 'Acil Cerrahide Mobitz Tip II Varsa: İndüksiyon Öncesi Transkütan Pacing Pedlerini Yapıştır & Capture Eşiğini Bil!',
      content:
        'Anestezi indüksiyonu, vagal refleksler veya cerrahi stres infra-Hisiyen Mobitz II’yi saniyeler içinde tam AV bloğa/asistoliye itebilir. Acil vakada göğüste (AP pozisyon!) aktif defibrilatör/pacing pedleri hazır olmalı; yüksek riskli majör cerrahide geçici transvenöz pacemaker (pre-indüksiyon) Kardiyoloji ile koordine edilmelidir.',
    },
    {
      number: 3,
      title: 'Atropin Paradoksu: Mobitz I’de 1. Basamak Atropin · Mobitz II’de PACİNG (+ İzoproterenol / Adrenalin)!',
      content:
        'AV düğüm bloğunda (dar-QRS Mobitz I) IV Atropin (0,5–1 mg) çok etkilidir. Ancak infra-Hisiyen Mobitz II’de Atropin etkisiz kalabilir veya sinüs hızını artırarak bloğu KÖTÜLEŞTİREBİLİR → hemodinamik bozulmada vakit kaybetmeden eksternal pacing başlat!',
    },
    {
      number: 4,
      title: 'Mobitz II’de İletimi Baskılayan Tüm İlaçlardan ve Yüksek Nöraksiyel Bloktan (T1–T4) Kaçın',
      content:
        'Deksmedetomidin, yüksek doz Remifentanil/Sufentanil, β-blokerler, Verapamil/Diltiazem, Amiodaron, Sınıf IA/IC antiaritmikler (Prokainamid, Flekainid), yüksek doz lokal anestezik (Bupivakain toksisitesi!) ve yüksek spinal/epidural (T1–T4 sempatik blok) Mobitz II’de tam bloğu tetikler! NMB reversalinde Sugammadeks tercih et.',
    },
    {
      number: 5,
      title: 'Akut Geri Döndürülebilir Nedenleri (Anterior vs İnferior MI, Hiperkalemi, Aortik Kök Apsesi, İlaç Toksisitesi) Dışla!',
      content:
        'Yeni gelişen Mobitz I sıklıkla inferior MI (RCA) veya dijital/β-bloker/KKB toksisitesine; yeni gelişen Mobitz II ise ANTERİOR MI’ye (LAD septal iskemisi — acil revaskülarizasyon + geçici pace!) veya hiperkalemiye/TAVI sonrası ileti hasarına işaret eder!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'AV / His–Purkinje Baskılayıcılar (β-Bloker, Verapamil/Diltiazem, Digoksin, Amiodaron, Flekainid)',
        action: 'individualize',
        actionLabel: 'MOBİTZ II / SEMPTOMATİKTE KES & KARDİYOLOJİ · STABİL MOBİTZ I’DE BİREYSELLEŞTİR',
        timing: 'Yeni veya semptomatik Mobitz I’de ve TÜM Mobitz II olgularında sorumlu AV/iletim baskılayıcı ilaçlar acil Kardiyoloji ile gözden geçirilip kesilir/azaltılır',
        rationale:
          'İlaç kaynaklı geri döndürülebilir AV blokta sorumlu ajanın kesilmesi ritmi tamamen düzeltebilir; ancak altta yapısal His–Purkinje hastalığı varsa kalıcı pace yine de gerekir.',
      },
    ],
    avoid: [
      {
        agent: 'Mobitz Tip II’de Tek Başına Güvenilen Yüksek Doz Atropin (Pacing Hazırlığı Olmadan!)',
        detail:
          'İnfra-Hisiyen blokta sinüs hızını artırarak refrakter His–Purkinje sisteminde bloğu 2:1’e veya Tam AV Bloğa kötüleştirebilir!',
        alternative: 'DERHAL transkütan/transvenöz pacing ve köprü olarak IV Adrenalin (2–10 mcg/dk) veya İzoproterenol (2–10 mcg/dk).',
      },
      {
        agent: 'Mobitz Tip II / Yüksek Dereceli Blokta AV & His–Purkinje Baskılayıcılar (Deksmedetomidin, Verapamil/Diltiazem, Esmolol/β-Bloker, Amiodaron, Flekainid/Prokainamid)',
        detail: 'Kalan iletim rezervini hızla sıfırlayarak tam AV blok ve ventriküler asistoliye yol açar.',
        alternative: 'İletimi en az etkileyen ajanlar (Etomidat, Sevofluran/İzofluran, dengeli Fentanil, Roküronyum + Sugammadeks).',
      },
      {
        agent: 'Mobitz Tip II’de Yüksek Torasik Spinal / Epidural Anestezi (≥ T4) & Sistemik Bupivakain Toksisitesi',
        detail: 'T1–T4 kardiyoakceleratör sempatik bloğu kaçış ritmini ve AV iletimi çökertir; yüksek plazma bupivakain düzeyi sodyum kanallarını bloke ederek infra-Hisiyen iletimi durdurur.',
        alternative: 'Pacing pedleri hazır genel anestezi veya düşük doz/yüzeyel periferik sinir bloğu.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Remifentanil / Sufentanil & Neostigmin (Mobitz I ve II’de!)',
        detail: 'Güçlü vagal stimülasyon Mobitz I’i derinleştirir; Roküronyum + Sugammadeks tercih edilmelidir.',
      },
      {
        agent: 'Süksinilkolin (Özellikle Tekrarlayan Dozlar / Hiperkalemi Riski)',
        detail: 'Muskarinik vagal bradikardi + K⁺ artışı AV bloğu ağırlaştırabilir → hızlı seri entübasyonda Roküronyum (1,2 mg/kg) + Sugammadeks daha güvenlidir.',
      },
    ],
    preferred: [
      {
        agent: 'Genel Anestezi: Etomidat (veya yavaş titre Propofol) + Dengeli Fentanil + Roküronyum + Sugammadeks · Sevofluran/İzofluran',
        detail: 'His–Purkinje iletimini minimal etkiler ve Neostigmin kaynaklı vagal dalgalanmayı önler.',
      },
      {
        agent: 'Acil Kurtarma — Mobitz I (Dar QRS): IV Atropin (0,5–1 mg; maks. 3 mg)',
        detail: 'AV düğüm düzeyi blokta vagal tonusu kaldırarak 1:1 iletimi hızla geri kazandırır.',
      },
      {
        agent: 'Acil Kurtarma — Mobitz II / Geniş QRS: Transkütan / Transvenöz PACİNG (1. Basamak!) · IV Adrenalin (2–10 mcg/dk) veya İzoproterenol (2–10 mcg/dk) · Dopamin (5–20 mcg/kg/dk)',
        detail: 'Doğrudan ventriküler mekanik yakalama veya His–Purkinje/kaçış hızını destekler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Asemptomatik Mobitz Tip I (Wenckebach) + Dar QRS (< 120 ms) + Stabil / Geri Döndürülebilir Neden Yok',
      decision: 'proceed',
      decisionLabel: 'ERTELEME YOK — GÜVENLE İLERLE',
      detail: 'AHA/ACC/HRS 2018 & ESC 2021: Asemptomatik dar-QRS Mobitz I’de elektif cerrahi ertelenmez ve profilaktik pacemaker gerekmez.',
    },
    {
      condition: 'Mobitz Tip II, Yüksek Dereceli AV Blok (3:1+) veya Geniş-QRS 2:1 AV Blok — Asemptomatik Olsa Bile!',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ÖNCE KALICI PACEMAKER (CLASS I!)',
      detail:
        'ESC 2021 & AHA/ACC 2018 (Class I): Semptom durumundan bağımsız olarak ani tam AV blok ve ani ölüm riski nedeniyle elektif cerrahi kesinlikle ertelenip kalıcı pacemaker takılmalıdır.',
    },
    {
      condition: 'Semptomatik Mobitz Tip I (Senkop, Presenkop, KKY) veya Geniş-QRS Mobitz I veya Yeni Başlayan Akut MI / Hiperkalemi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · KARDİYOLOJİ & NEDEN TEDAVİSİ',
      detail: 'Semptomatik veya infra-Hisiyen şüpheli olgular ile akut MI (özellikle anterior MI!), aortik kök apsesi, Lyme veya K⁺/ilaç toksisitesi önce tedavi edilmelidir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Senkop (Stokes–Adams atağı!), presenkop, baş dönmesi, efor dispnesi, göğüs ağrısı (anterior vs inferior MI!), ateş (endokardit!) ve geçirilmiş TAVI / aort-mitral kapak cerrahisi öyküsü sorgulanmalıdır.',
        'Kullandığı tüm iletim baskılayıcı ilaçlar (β-bloker, Verapamil/Diltiazem, Digoksin, Amiodaron, Flekainid, Lityum, Donepezil) tek tek listelenmelidir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG + Uzun Ritim Şeridi (DII + V1): PR değişimi (progresif uzama = Mobitz I vs tamamen sabit = Mobitz II!), iletim oranı (4:3, 3:2, 2:1, 3:1), **QRS genişliği (< 120 ms vs ≥ 120 ms!)** ve ST-T iskemik değişiklikleri.',
        'Serum Elektrolitleri (K⁺, Mg²⁺, Ca²⁺), Kardiyak Troponin (yeni başlangıçlı blokta MI dışlamak için!) ve (varsa) Digoksin düzeyi.',
      ],
      optimizationAndConsults: [
        'Mobitz II / yüksek dereceli blokta elektif vakalar ertelenir; acil cerrahide ameliyat öncesi Kardiyoloji ile geçici transvenöz pacemaker gereksinimi (veya test edilmiş transkütan pacing pedi) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Asemptomatik dar-QRS Mobitz I’de standart genel/rejyonal anestezi (aditif AV baskılayıcılardan kaçınarak) uygulanabilir.',
        'Acil cerrahiye alınan Mobitz II / yüksek dereceli blokta genel anestezi (Etomidat + Fentanil + Sevofluran + Roküronyum/Sugammadeks) veya yüzeyel periferik blok tercih edilir; yüksek nöraksiyel bloktan (≥ T4) ve Deksmedetomidin’den kesinlikle kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII** net P dalgaları için + **V5** iskemi takibi için!).',
        'Mobitz II, geniş-QRS 2:1 blok veya semptomatik Mobitz I’de **İNDÜKSİYON ÖNCESİ GÖĞÜSTE (ANTEROPOSTERİOR!) HAZIR TRANSKÜTAN PACİNG / DEFİBRİLATÖR PEDLERİ** + yüksek riskli acil vakada pre-indüksiyon invaziv arteriyel hat (mekanik nabız/capture doğrulaması için çok değerlidir!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Mobitz I’de Atropin; Mobitz II’de ise aktif pacing cihazı + IV Adrenalin / İzoproterenol (veya Dopamin) infüzyonu hazır bulundurulur.',
        'Hipoksi, hiperkapni, asidoz, hipotermi ve hiperkalemi His–Purkinje iletimini daha da bozar — normotermi ve normal elektrolit/ABG korunur.',
      ],
      emergenceAndExtubation: [
        'Roküronyum + Sugammadeks tercih edilerek Neostigmin kaynaklı vagal blok derinleşmesi önlenir; uyanma sırasındaki vagal/ağrı dalgalanmaları yakından izlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Acil cerrahi geçiren Mobitz II, yüksek dereceli blok veya intra-op bloğu ilerleyen tüm hastalar post-op sürekli EKG telemetrili ve pacing donanımlı HDU/YBÜ’de (kalıcı pacemaker takılana dek!) izlenmelidir.',
        'Komplike olmamış asemptomatik dar-QRS Mobitz I’de standart PACU izlemi yeterlidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'İlaç kaynaklı olmayan tüm Mobitz II hastaları taburculuk öncesi kalıcı pacemaker açısından Kardiyolojiye devredilir; sorumlu AV baskılayıcı ilaçlar Kardiyoloji onayı olmadan yeniden başlanmaz.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'avb2-2to1-trap-and-tavi',
      title: '2:1 AV Blok Ayırım Anahtarı & TAVI / Kapak Cerrahisi Sonrası İleti Hasarı',
      badge: 'Yatak Başı Kritik Tuzaklar',
      tone: 'indigo',
      items: [
        '2:1 AV Blok (P–QRS–P–boş) Nasıl Ayrılır?: Tek bir EKG şeridinde ardışık iki iletilen P olmadığı için PR uzaması görülemez! İpuçları: (1) Dar QRS (< 120 ms) + uzun iletilen PR (> 200 ms) + önceki/sonraki şeritte Wenckebach dönemleri = AV düğüm (Mobitz I eşdeğeri); (2) GENİŞ QRS (≥ 120 ms) + normal PR + Atropinle kötüleşme = İnfra-Hisiyen (Mobitz II gibi yönet — elektif ertele & pacing hazırla!).',
        'TAVI / Aort Kapak Cerrahisi & İnfiltratif Hastalıklar: TAVI veya cerrahi AVR sonrası gelişen yeni LBBB / 2.° AV blok, aortik anülüse komşu His demetine mekanik bası nedeniyle geç tam AV bloğa ilerleyebilir. Ayrıca Miyotonik Distrofi (DM1), Kardiyak Sarkoidoz ve Lyme karditinde 2.° AV blok hızla tam bloğa döner!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ani Yüksek Dereceli / Tam AV Blok & Ventriküler Asistoli Krizi',
    subtitle: 'Mobitz II’nin ani tam bloğa/asistoliye dönmesi veya semptomatik derin bradikardi (OAB < 60 mmHg / nabızsızlık)',
    triggers: [
      'Mobitz Tip II’nin spontan veya indüksiyon / vagal uyarı / yüksek spinal sonrası ani Tam AV Bloğa ilerlemesi',
      'İnfra-Hisiyen Mobitz II’de yanlışlıkla verilen IV Atropin veya AV baskılayıcı ilaç (Deksmedetomidin, β-bloker, KKB, Neostigmin)',
      'Akut miyokard iskemisi (anterior/inferior MI), hiperkalemi veya derin hipoksemi/asidoz',
    ],
    recognition: [
      'DII’de ardışık ≥ 2 iletilmeyen P dalgası (3:1, 4:1), P–QRS tam disosiyasyonu (< 35–40/dk geniş kaçış ritmi) veya P dalgaları sürerken tamamen düz çizgi (ventriküler asistoli!), arteriyel trasede nabız kaybı ve EtCO₂ çöküşü.',
    ],
    immediateSteps: [
      '1. CERRAHİ VAGAL UYARIYI DERHAL DURDUR & %100 O₂ VER: Pnömoperitonyumu indir, göz/periton/boyun traksiyonunu bırak; nabız yoksa hemen KPR başlat!',
      '2. MOBİTZ I (DAR QRS) vs MOBİTZ II (GENİŞ QRS) ANINDA AYIR:\n• Dar QRS / AV düğüm bloğu: Hemen IV Atropin 1 mg bolus (3–5 dk’da bir, maks. 3 mg).\n• Geniş QRS / Mobitz II / Atropine yanıtsız: VAKİT KAYBETMEDEN göğüsteki pedlerle TRANSKÜTAN EKSTERNAL PACİNG BAŞLAT (hız 70–80/dk, akımı 20 mA’dan mekanik yakalama [capture!] görülene dek artır + 10 mA güvenlik payı ekle; nabzı mutlaka arteriyel hat/femoral nabızla doğrula — EKG spike’ına aldanma!).',
      '3. KRONOTROPİK İLAÇ KÖPRÜSÜ (PACİNG CAPTURE SAĞLANANA DEK!): IV Adrenalin infüzyonu (2–10 mcg/dk; derin hipotansiyon/asistolide 10–50 mcg titre bolus veya arrestte 1 mg) VEYA IV İzoproterenol (2–10 mcg/dk — koroner iskemide dikkat!) VEYA Dopamin (5–20 mcg/kg/dk).',
      '4. ALTTA YATAN NEDENİ DÜZELT & KALICI/GEÇİCİ TRANSVENÖZ PACE: Acil ABG + Serum K⁺ (hiperkalemide IV Kalsiyum Klorür/Glukonat!), 12-derivasyon EKG (MI?) ve acil Kardiyoloji ile geçici transvenöz pacemaker yerleştirilmesi sağlanır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler, Bradikardi & Acil Pacing Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyon EKG + uzun DII şeridi doğrulandı: Mobitz I (progresif PR uzaması, dar QRS) vs Mobitz II (SABİT PR, ani düşen P, geniş QRS) vs 2:1 blok.',
    'Mobitz II / yüksek dereceli blok / geniş-QRS 2:1 blok saptandıysa elektif cerrahi ERTELENDİ (Class I kalıcı pacemaker!).',
    'Acil vakada Mobitz II varsa indüksiyon öncesi göğüste (AP) transkütan pacing pedleri hazırlandı ve geçici transvenöz pace Kardiyoloji ile değerlendirildi.',
    'Mobitz II’de Atropin paradoksu ekiple paylaşıldı; IV Adrenalin / İzoproterenol infüzyonu ve (Mobitz I için) Atropin masada hazır.',
    'Deksmedetomidin, β-bloker, KKB, Amiodaron, yüksek spinal (≥ T4) ve Neostigmin (yerine Sugammadeks!) plandan çıkarıldı.',
    'Serum K⁺/Mg²⁺ ve (yeni blokta) troponin kontrol edildi; yüksek riskli vakada post-op sürekli telemetrili HDU/YBÜ planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler, Bradikardi & Acil Pacing', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Kritik' },
    { label: '1. Derece AV Blok (Karşılaştırma)', href: '#arac=comorbidities&sub=first-degree-av-block', badge: 'Komorbidite' },
    { label: 'EKG Monitörizasyonu (DII vs V5)', href: '#arac=monitoring&sub=ecg', badge: 'Monitör' },
    { label: 'Koroner Arter Hastalığı (Anterior vs İnferior MI)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
    { label: 'Büyük Arter Transpozisyonu (ccTGA AV Blok)', href: '#arac=comorbidities&sub=transposition-of-great-arteries', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'Mobitz Tip II ve yüksek dereceli AV blokta semptomdan bağımsız Class I kalıcı pacemaker endikasyonu; Mobitz I vs II ayrımı ve Atropin’in infra-Hisiyen blokta kaçınılması.',
    },
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.',
      note: '2.° AV blok alt tiplerinde pacing algoritması, 2:1 AV blokta QRS genişliği rehberliği ve TAVI sonrası ileti bozuklukları.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Non-Cardiac Surgery Guidelines & Thompson A, Fleischmann KE, et al. 2024 AHA/ACC Perioperative Cardiovascular Management Guideline.',
      note: 'Elektif cerrahi öncesi yüksek dereceli / Mobitz II AV blokta kalıcı pace için erteleme ve acil cerrahide geçici/transkütan pacing hazırlığı.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (Second-Degree AV Block).',
      note: 'Atropin paradoksu, yüksek spinal (T1–T4) sempatik blok etkisi, anesteziklerin AV/His–Purkinje iletimine etkileri ve mekanik capture doğrulaması.',
    },
  ],
};
