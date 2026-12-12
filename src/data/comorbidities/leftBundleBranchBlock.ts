import { ComorbidityDefinition } from '../../types/comorbidities';

export const leftBundleBranchBlock: ComorbidityDefinition = {
  id: 'left-bundle-branch-block',
  name: 'Sol Dal Bloğu (LBBB)',
  englishName: 'Left Bundle Branch Block (LBBB) — Perioperative PAC Complete Block Trap, Sgarbossa Ischemia & Structural Evaluation',
  shortCode: 'LBBB',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'LBBB',
    'Sol Dal Bloğu',
    'Sol Dal Blok',
    'Left Bundle Branch Block',
    'Sgarbossa',
    'Modifiye Sgarbossa',
    'WiLLiaM',
    'Alternan Dal Bloğu',
    'CRT',
    'PAC Tam AV Blok',
    'İletim Bozukluğu',
    'Aritmi',
  ],
  tags: [
    { label: 'PAC / SVK Teli = Ani TAM AV BLOK (%3–11)!', tone: 'rose' },
    { label: 'ST İskemi Takibi Maskelenir (Sgarbossa!)', tone: 'amber' },
    { label: 'Yeni LBBB → TTE Şart (Yapısal Kalp!)', tone: 'indigo' },
    { label: 'İzole Kronik LBBB: Profilaktik Pace YOK', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC/HRS 2018 · ESC Pacing 2021 · ESC NCS 2022 · AHA/ACC 2024 · Modifiye Sgarbossa',
  summary:
    'Sol dal bloğu (LBBB — QRS ≥ 120 ms, V6/I/aVL’de septal Q olmadan geniş çentikli monofazik R ve V1’de derin geniş rS/QS), sağ dal bloğunun aksine nadiren masumdur ve çoğunlukla altta yatan yapısal kalp hastalığının (KAH, HFrEF, LVH, aort stenozu) işaretidir. Kronik asemptomatik izole LBBB elektif cerrahiyi ertelemez ve profilaktik pacemaker gerektirmez; ancak anestezi açısından iki büyük tuzağı vardır: (1) Pulmoner arter kateteri (PAC) veya derine itilen SVK kılavuz telinin sağ dala mekanik travma yaparak ANİ TAM AV BLOK (%3–11) oluşturması ve (2) sekonder ST-T diskordansı nedeniyle intraoperatif miyokard iskemisinin EKG’de maskelenmesi!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) LBBB’Lİ HASTADA GÖĞÜSTE AKTİF TRANSKÜTAN PACİNG PEDLERİ HAZIR OLMADAN ASLA PULMONER ARTER KATETERİ (PAC / SWAN-GANZ) TAKMA — kateterin sağ ventrikül septumundaki yüzeyel sağ dala çarpması geçici RBBB + mevcut LBBB = ANİ TAM AV BLOK VE ASİSTOLİ (%3–11) yapar! SVK takarken de kılavuz teli sağ ventriküle ilerletme! 2) İNTRAOPERATİF MONİTÖRDEKİ ST DEĞİŞİKLİĞİNE GÜVENİP İSKEMİYİ DIŞLAMA (VEYA DİSKORDAN ST↑’Yİ YANLIŞLIKLA STEMI SANMA!) — Modifiye Sgarbossa Kriterlerini ve majör vakada TEE’yi kullan! 3) ALTERNAN DAL BLOĞU (LBBB ↔ RBBB) VARSA ELEKTİFİ KESİN ERTELE (Class I Kalıcı Pace)!',
  },
  ecgStrips: [
    {
      patternId: 'lbbb-v6',
      tabLabel: 'V6 (Lateral — “M” R Dalgası)',
      title: 'Kalibreli EKG — Sol Dal Bloğu (LBBB · Derivasyon V6)',
      leadLabel: 'Derivasyon V6 (I, aVL, V5–V6)',
      heartRateLabel: 'KH: 72 atım/dk · Düzenli Sinüs',
      keyFinding: 'QRS ≥ 120 ms (148 ms) · Geniş Çentikli R (“M”) · Septal Q Yok · Diskordan ST↓/T↓',
      metrics: [
        { label: 'QRS Süresi', value: '148 ms (3,7 küçük kare · ≥ 120 ms)', highlight: true },
        { label: 'V6 Morfolojisi', value: 'Geniş çentikli monofazik R–R’ (“M”) · Q YOK', highlight: true },
        { label: 'ST–T İlişkisi', value: 'Uygun Diskordans (Pozitif QRS → ST↓ / T↓)' },
        { label: 'İskemi Takibi', value: 'Standart ST Monitörü GÜVENİLMEZ!' },
      ],
      caption:
        'Sol lateral derivasyonlarda (I, aVL, V5, V6) normal septal Q dalgası kaybolur; sol ventrikülün sağdan sola gecikmeli depolarizasyonu geniş, çentikli/plato yapan monofazik R dalgası (≥ 120 ms) ve sekonder diskordan ST depresyonu/T negatifliği oluşturur.',
    },
    {
      patternId: 'lbbb-v1',
      tabLabel: 'V1 (Sağ Prekordiyal — “W” rS/QS)',
      title: 'Kalibreli EKG — Sol Dal Bloğu (LBBB · Derivasyon V1)',
      leadLabel: 'Derivasyon V1 (V1–V3)',
      heartRateLabel: 'KH: 72 atım/dk · Düzenli Sinüs',
      keyFinding: 'Derin Geniş rS/QS (148 ms) · Uygun Diskordan ST↑ (+1,5 mm Normal!)',
      metrics: [
        { label: 'V1 Morfolojisi', value: 'Küçük r + Derin Geniş S (“W” / QS · 148 ms)', highlight: true },
        { label: 'V1–V3 ST Segmenti', value: 'Hafif Diskordan ST↑ (+1–3 mm NORMALDİR!)' },
        { label: 'Akut MI Alarmı', value: 'Sgarbossa: Konkordan ST↑ ≥ 1 mm veya ST/S ≥ %25!', highlight: true },
        { label: 'Anımsatıcı', value: 'WiLLiaM (V1’de W · V6’da M = LBBB)' },
      ],
      caption:
        'V1–V3’te derin geniş rS/QS dalgalarını izleyen hafif yukarı eğimli ST elevasyonu ve dik T dalgası LBBB’nin normal sekonder diskordansıdır (tek başına STEMI değildir!). Ancak konkordan ST değişiklikleri veya S dalgasının ≥ %25’i kadar aşırı ST elevasyonu akut koroner oklüzyondur!',
    },
  ],
  cockpitHighlights: [
    {
      label: 'PAC / SVK Kılavuz Tel Tuzağı',
      value: 'Rutin PAC TAKMA · Pedler Hazır!',
      detail: 'Sağ dala mekanik travma → mevcut LBBB ile birleşip %3–11 ANİ TAM AV BLOK yapar; SVK telini kısa tut!',
      tone: 'rose',
    },
    {
      label: 'İskemi Maskelemesi',
      value: 'Modifiye Sgarbossa + TEE / Troponin',
      detail: 'ST monitörü güvenilmezdir! Konkordan ST↑/↓ ≥ 1 mm veya ST/S ≤ −0,25 = Akut Koroner Oklüzyon!',
      tone: 'amber',
    },
    {
      label: 'Pre-Op Yapısal Kalp Taraması',
      value: 'Yeni LBBB → MUTLAKA TTE!',
      detail: 'RBBB’den farklı olarak nadiren masumdur: HFrEF (LVEF ≤ %35 → CRT?), KAH ve Aort Stenozu taranır',
      tone: 'indigo',
    },
    {
      label: 'Elektif Cerrahi & Pacemaker',
      value: 'Kronik İzole: İLERLE (Profl. Pace Yok)',
      detail: 'Senkop veya Alternan Dal Bloğu (LBBB ↔ RBBB — Class I Pace!) yoksa elektif cerrahi ertelenmez',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Mekanik Dissenkroni & Yapısal Kalp İlişkisi: Sol dal iletimi kesildiğinde septum anormal biçimde sağdan sola depolarize olur (V5–V6’da septal Q kaybolur!) ve sol ventrikül geç kasılır. Bu intraventriküler dissenkroni zamanla LV sistolik fonksiyonunu bozabilir; ayrıca yeni tanı LBBB olgularının çoğunda altta KAH, hipertansif LVH, kardiyomiyopati veya aort kapak kalsifikasyonu yatar.',
    'PAC / Kılavuz Tel İyatrojenik Tam AV Blok Mekanizması (%3–11): Sağ dal, interventriküler septumun sağ ventrikül yüzünde endokardın hemen altında yüzeyel seyreder. Pulmoner arter kateteri (Swan-Ganz) veya sağ ventriküle fazla itilen SVK J-teli sağ dala mekanik çarpma/ödem yaptığında, zaten sol dalı çalışmayan hastada anında BİLATERAL DAL BLOĞU = TAM AV BLOK ve ventriküler asistoli gelişir!',
    'Sekonder Repolarizasyon Diskordansı & İskemi Maskelemesi: Anormal depolarizasyon yönü nedeniyle ST segmenti ve T dalgası daima ana QRS vektörünün TERSİ yönünde (uygun diskordans) yer alır (V1–V3’te ST↑/T↑, I/aVL/V5–V6’da ST↓/T↓). Bu nedenle standart ST segment trend monitörleri ve efor EKG’si miyokard iskemisini güvenilir biçimde saptayamaz.',
    'Egzersiz / Dobutamin Nükleer Stres Testi Yanılgısı: LBBB’de septal dissenkroni nedeniyle egzersiz veya dobutaminle yapılan miyokard perfüzyon sintigrafisinde (SPECT) koroner arterler tamamen normal olsa bile YALANCI SEPTAL PERFÜZYON DEFEKTİ görülür → iskemi testi gerekirse vazodilatör (Adenozin/Regadenozon) stres görüntüleme veya Koroner BT Anjiyografi (CCTA) seçilir!',
  ],
  severityClassification: {
    title: 'Sol Dal Bloğu (LBBB) Klinik Senaryoları & Perioperatif Karar (ESC 2021 · ESC 2022 · AHA/ACC 2024)',
    rows: [
      {
        stage: 'Kronik Asemptomatik İzole LBBB (Bilinen Eski EKG · Korunmuş LVEF · Senkop Yok)',
        criteria: 'QRS ≥ 120 ms · Eski EKG ile aynı · LVEF > %40–50 · Presenkop/senkop veya göğüs ağrısı yok',
        anestheticImplication:
          'Elektif cerrahi ERTELENMEZ ve profilaktik pacemaker GEREKMEZ (Class III)! Yalnızca PAC/SVK tel yasağına uyulur ve ST monitörünün maskelendiği bilinir.',
      },
      {
        stage: 'Yeni Saptanan / Daha Önce Değerlendirilmemiş LBBB (veya HFrEF / QRS ≥ 150 ms)',
        criteria: 'Eski EKG yok veya yeni LBBB · Altta yatan LVEF / KAH / Aort Stenozu bilinmiyor · LVEF ≤ %35 + QRS ≥ 150 ms (CRT adayı!)',
        anestheticImplication:
          'Elektif orta-yüksek riskli cerrahi öncesi TTE (LVEF, AS, duvar hareketi) ve KAH/kalp yetersizliği değerlendirmesi yapılır; akut göğüs ağrısı varsa Modifiye Sgarbossa + seri hs-Troponin ile akut MI dışlanır!',
      },
      {
        stage: 'LBBB + Açıklanamayan Senkop VEYA Alternan Dal Bloğu (LBBB ↔ RBBB)',
        criteria: 'Farklı EKG’lerde dönüşümlü LBBB ve RBBB (Alternan Dal Bloğu!) veya LBBB + açıklanamayan senkop / uzamış HV ≥ 70 ms',
        anestheticImplication:
          'Alternan dal bloğu asemptomatik olsa bile CLASS I KALICI PACEMAKER endikasyonudur! Elektif cerrahi KESİN ERTELENİR; acil vakada göğüste aktif transkütan pacing pedleri ZORUNLUDUR!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'LBBB’de Rutin PAC (Swan-Ganz) Takma; Zorunluysa ÖNCE Transkütan Pacing Pedlerini Göğse Yapıştır!',
      content:
        'PAC ilerletilirken sağ dala çarpma sonucu %3–11 oranında ani tam AV blok gelişir! Hemodinamik izlem için non-invaziv/arteriyel nabız kontur analizi veya TEE tercih edilmelidir. PAC kesinlikle gerekliyse işlem öncesi göğüste AP pozisyonda aktif pacing pedleri + test edilmiş defibrilatör/pacer hazır olmadan ASLA ilerletilmez; SVK yerleştirirken de kılavuz teli sağ ventriküle itme (15–18 cm’de kısa tut!).',
    },
    {
      number: 2,
      title: 'İntraoperatif ST Monitörüne Güvenme — Akut İskemi İçin Modifiye Sgarbossa, TEE ve Post-Op Troponin Kullan!',
      content:
        'LBBB’de V1–V3’teki hafif ST↑ ve V5–V6’daki ST↓ normaldir. Akut koroner oklüzyon şüphesinde Modifiye Sgarbossa kriterlerine bak (konkordan ST↑/↓ ≥ 1 mm veya ST/S ≤ −0,25); yüksek KAH riskli majör cerrahide yeni bölgesel duvar hareket kusuru için TEE ve post-op MINS taraması (hs-Troponin) esastır.',
    },
    {
      number: 3,
      title: 'Yeni Saptanan LBBB’de TTE Olmadan Elektif Majör Cerrahiye Girme (Gizli HFrEF & Aort Stenozu!)',
      content:
        'LBBB’nin aksine RBBB sıkça benign olabilir; ancak LBBB’de altta sessiz HFrEF (LVEF ≤ %35 — CRT adayı!), ciddi Aort Stenozu veya KAH çıkma olasılığı yüksektir. Eski EKG ile karşılaştır ve TTE’yi mutlaka gör!',
    },
    {
      number: 4,
      title: 'Kronik İzole Asemptomatik LBBB’de Gereksiz Profilaktik Pace Takma; Ama Alternan Dal Bloğunu Asla Atlama!',
      content:
        'AHA/ACC/HRS 2018 ve ESC 2021 kılavuzlarına göre kronik asemptomatik LBBB’de (PR uzaması eşlik etse bile senkop yoksa!) rutin profilaktik geçici pacemaker önerilmez. Ancak senkop öyküsü veya alternan dal bloğu (LBBB ↔ RBBB) varsa elektif cerrahi kesin ertelenir.',
    },
    {
      number: 5,
      title: 'Hız-Bağımlı (Rate-Related) İntraoperatif LBBB’yi Tanı: Taşikardiyle Ortaya Çıkar, Hız Düşünce Kaybolur!',
      content:
        'Cerrahi sırasında kalp hızı kritik bir eşiğin üzerine çıktığında (ör. > 100–120/dk) aniden geniş QRS / LBBB gelişebilir (Faz 3 aberasyonu) — bunu ventriküler taşikardi (VT) ile karıştırıp yanlışlıkla şok/Amiodaron verme! Önce 12-derivasyon/DII’de her QRS önünde P dalgasını doğrula, ağrıyı/taşikardiyi azalt (gerekirse Esmolol — LVEF iyiyse!) ve miyokard iskemisini dışla.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Altta Yatan KAH / HFrEF İlaçları (β-Bloker, ACEi/ARB/ARNI, SGLT2i, Statin)',
        action: 'individualize',
        actionLabel: 'β-BLOKER & STATİN DEVAM · SGLT2i 3–4 GÜN ÖNCE KES',
        timing: 'β-bloker ve statin ameliyat sabahı devam; SGLT2i (eDKA riski!) 3–4 gün önce kesilir; ACEi/ARB indüksiyon hipotansiyonu riskine göre bireyselleştirilir',
        rationale: 'LBBB’li hastaların önemli bir kısmı KAH/HFrEF nedeniyle GDMT almaktadır.',
      },
    ],
    avoid: [
      {
        agent: 'Pacing Hazırlığı Olmadan Pulmoner Arter Kateteri (PAC) & Derine İtilen SVK Kılavuz Teli',
        detail: 'Sağ dala mekanik travma oluşturarak %3–11 oranında ani 3. derece tam AV blok ve ventriküler asistoli tetikler!',
        alternative: 'Arteriyel hat + nabız kontur analizi veya TEE; SVK’da kılavuz teli sağ atriyum üstünde (< 18 cm) kısa tut; PAC zorunluysa önce göğse AP transkütan pacing pedleri yapıştır.',
      },
      {
        agent: 'LBBB + Bilinen İleri İletim Hastalığında (Senkop / Alternan Dal Bloğu) Sınıf IA / IC Antiaritmikler (Flekainid, Propafenon, Prokainamid) & Yüksek Doz Bupivakain Toksisitesi',
        detail: 'Sodyum kanal blokajıyla kalan tek sağlam iletim yolu olan sağ dalı (His–Purkinje) da durdurarak tam AV blok yapar.',
        alternative: 'İletimi koruyan ajanlar ve ultrason eşliğinde düşük doz lokal anestezik.',
      },
    ],
    caution: [
      {
        agent: 'Aditif İletim Baskılayıcı Kombinasyonlar (Deksmedetomidin + Yüksek Remifentanil + β-Bloker + Yüksek T1–T4 Spinal)',
        detail: 'Özellikle eşlik eden 1.° AV blok (PR > 200 ms) varsa geçici yüksek dereceli AV bloğa ilerleme riski nedeniyle dikkatli titre edilir.',
      },
      {
        agent: 'Egzersiz / Dobutamin Nükleer Stres Testi (Pre-Op KAH Taramasında)',
        detail: 'LBBB’de septal dissenkroni nedeniyle yalancı pozitif septal perfüzyon defekti verir → vazodilatör (Adenozin/Regadenozon) stres testi veya CCTA tercih edilmelidir.',
      },
    ],
    preferred: [
      {
        agent: 'Standart Kardiyak-Stabil Anestezi (LVEF’ye Göre Bireyselleştirilmiş) & Sugammadeks',
        detail: 'İzole korunmuş LVEF’li LBBB’de özel anestezik kısıtlaması yoktur; LVEF düşükse Etomidat/opioid bazlı HFrEF stratejisi uygulanır.',
      },
      {
        agent: 'İntraoperatif İskemi & Hemodinami Monitörizasyonu: TEE + Post-Op hs-Troponin (MINS)',
        detail: 'EKG ST segmentinin maskelendiği LBBB’de yeni bölgesel duvar hareket kusurunu ve sessiz perioperatif miyokard hasarını yakalamanın en güvenilir yoludur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kronik Asemptomatik İzole LBBB (Eski EKG ile Aynı · Korunmuş LVEF · Senkop Yok)',
      decision: 'proceed',
      decisionLabel: 'ERTELEME YOK — PAC/TEL KURALIYLA İLERLE',
      detail: 'AHA/ACC 2018 & ESC 2022: Elektif cerrahi ertelenmez ve profilaktik pacemaker gerekmez.',
    },
    {
      condition: 'Yeni Başlayan LBBB + İskemik Semptom / Sgarbossa Pozitifliği VEYA Daha Önce Hiç Değerlendirilmemiş LBBB (Majör Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ÖNCE AKUT MI DIŞLA & TTE (LVEF / AS) GÖR!',
      detail: 'Yeni LBBB’de akut koroner oklüzyon (Sgarbossa + hs-Troponin) ve gizli HFrEF/Aort Stenozu (TTE) dışlanmadan elektif majör cerrahiye girilmez.',
    },
    {
      condition: 'Alternan Dal Bloğu (LBBB ↔ RBBB) veya LBBB + Açıklanamayan Senkop',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · KARDİYOLOJİ / PACEMAKER (CLASS I!)',
      detail: 'ESC 2021 & AHA 2018: Alternan dal bloğu asemptomatik olsa bile Class I kalıcı pacemaker endikasyonudur.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'LBBB’nin yeni mi yoksa eski mi olduğu (önceki EKG’ler!), göğüs ağrısı, efor dispnesi/ortopne (gizli HFrEF!), senkop/presenkop (intermitan tam AV blok / VT!) ve geçirilmiş TAVI/kapak cerrahisi mutlaka sorgulanmalıdır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG (Eski EKG ile Karşılaştır!): QRS genişliği (≥ 150 ms = CRT eşiği!), eşlik eden PR uzaması (> 200 ms?), Modifiye Sgarbossa kriterleri ve eski kayıtlarda RBBB (alternan dal bloğu?) varlığı.',
        'Transtorasik Ekokardiyografi (TTE — yeni veya son dönemde değerlendirilmemiş LBBB’de şart!): LVEF, duvar hareket kusuru, sol ventrikül dissenkronisi ve eşlik eden Aort Stenozu/MY.',
        'Serum K⁺/Mg²⁺ ve (yeni LBBB veya yüksek KAH riskinde) bazal hs-Troponin.',
      ],
      optimizationAndConsults: [
        'LVEF ≤ %35 + QRS ≥ 150 ms (NYHA II–IV) olan hastalarda Kardiyoloji ile CRT (biventriküler pacemaker) ve GDMT optimizasyonu değerlendirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Anestezi tekniği cerrahiye ve altta yatan LVEF/KAH/kapak durumuna göre seçilir; izole korunmuş LVEF’li LBBB’de hem genel hem rejyonal anestezi güvenle uygulanabilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (ST trendi maskelendiğinden ritim ve QRS/P ilişkisine odaklan; Sgarbossa konkordan ST değişikliklerini izle!).',
        'SVK / PAC Kuralı: **Rutin PAC takma!** SVK takarken J-kılavuz telini sağ ventriküle ilerletme (< 18 cm!). PAC takılması kaçınılmazsa **ÖNCE göğse AP transkütan pacing pedleri yapıştır** ve cihazı hazır beklet!',
        'Yüksek KAH riskli majör cerrahide intraoperatif iskemi tespiti için **TEE** (bölgesel duvar hareketi) en güvenilir yöntemdir.',
      ],
      inductionAndMaintenance: [
        'Altta yatan KAH/HFrEF olasılığı nedeniyle belirgin taşikardi (hız-bağımlı LBBB veya miyokard iskemisi!) ve derin hipotansiyondan kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Sakin ekstübasyon ve Sugammadeks (Neostigmin kaynaklı bradikardi/iletim dalgalanmasından kaçınmak için) tercih edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek KAH riskli majör cerrahi geçiren LBBB hastalarında (EKG ST iskemiyi maskelediğinden!) post-op ilk 24–48 saatte **hs-Troponin (MINS sürveyansı)** ve klinik/hemodinamik takip özellikle değerlidir.',
        'İntra-op PAC takıldıysa veya geçici AV blok geliştiyse post-op 24 saat telemetri takibi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'lbbb-modified-sgarbossa-and-rate-dependent',
      title: 'Modifiye Sgarbossa (Smith) Kriterleri & Hız-Bağımlı LBBB vs VT Ayrımı',
      badge: 'Yatak Başı Kritik Kriterler',
      tone: 'amber',
      items: [
        'Modifiye Sgarbossa (Smith) Kriterleri (LBBB’de Akut Koroner Oklüzyon — Herhangi Biri Pozitifse ACİL!): (1) Pozitif QRS’li herhangi bir derivasyonda ≥ 1 mm KONKORDAN ST elevasyonu; (2) V1–V3’te ≥ 1 mm KONKORDAN ST depresyonu; (3) Negatif QRS’li derivasyonda (V1–V3) aşırı DİSKORDAN ST elevasyonu: ST elevasyonu / S dalgası derinliği ≥ %25 (ST/S ≤ −0,25)!',
        'Hız-Bağımlı (Faz 3) İntraoperatif LBBB vs Ventriküler Taşikardi (VT): İntraoperatif ağrı/taşikardi sırasında aniden geniş QRS ortaya çıkabilir. Düzenli P dalgaları her QRS’ten sabit PR ile önce geliyorsa ve tipik LBBB morfolojisi varsa bu VT değil hız-bağımlı LBBB’dir — ağrıyı/hızı azaltarak QRS’in daraldığını gör ve miyokard iskemisini dışla!',
        'LBBB + HFrEF (LVEF ≤ %35) & CRT: QRS ≥ 150 ms + LBBB + LVEF ≤ %35 olan kalp yetersizliği hastalarında Biventriküler Pacing (CRT) mortaliteyi ve hastaneye yatışı anlamlı azaltır (ESC 2021 Class I).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'LBBB’de PAC / Kılavuz Tel Kaynaklı İyatrojenik Tam AV Blok (Asistoli) & Sgarbossa Pozitif Akut MI',
    subtitle: 'SVK/PAC ilerletilmesi sırasında ani tam AV blok/asistoli VEYA konkordan ST değişikliği + şok',
    triggers: [
      'PAC (Swan-Ganz) veya derine itilen SVK kılavuz telinin sağ ventrikül septumundaki sağ dala mekanik travması',
      'Akut koroner arter oklüzyonu (Modifiye Sgarbossa pozitif) veya ciddi elektrolit bozukluğu (hiperkalemi)',
    ],
    recognition: [
      'İyatrojenik Tam AV Blok: SVK/PAC ilerletildiği anda monitörde ani P–QRS disosiyasyonu, geniş yavaş kaçış (< 35/dk) veya ventriküler asistoli + arteriyel nabız ve EtCO₂ kaybı!',
      'Sgarbossa Pozitif Akut MI: Konkordan ST elevasyonu/depresyonu ≥ 1 mm veya ST/S ≤ −0,25 + hipotansiyon, yeni mitral yetmezliği veya TEE’de yeni bölgesel duvar hareket kusuru.',
    ],
    immediateSteps: [
      '1. SVK TELİNİ / PAC’Yİ DERHAL GERİ ÇEK (BALONU İNDİREREK!): Sağ dal üzerindeki mekanik basıyı saniyeler içinde kaldır — çoğu geçici RBBB geri çekilmeyle dakikalar içinde düzelir, ancak düzelene dek aktif destek şarttır!',
      '2. ANINDA TRANSKÜTAN PACİNG BAŞLAT (NABIZ YOKSA KPR!): Göğüsteki AP pedlerle 70–80/dk hızında transkütan pacing başlat ve mekanik capture’ı arteriyel hat/femoral nabızla doğrula; eşzamanlı IV Adrenalin (2–10 mcg/dk; arrestte 1 mg) veya İzoproterenol (2–10 mcg/dk) ile köprüle (*Atropin bilateral dal bloğunda ETKİSİZDİR!*).',
      '3. SGARBOSSA POZİTİF AKUT MİYOKARD İSKEMİSİ İSE: %100 O₂ ver, hemodinamiyi ve koroner perfüzyonu koru (OAB ≥ 65–70 mmHg), acil 12-derivasyon EKG + TEE + hs-Troponin + acil Kardiyoloji / primer PKG aktivasyonu yap; cerrahiyi mümkün olan en kısa sürede sonlandır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler, Asistoli & Acil Pacing Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyon EKG eski EKG ile karşılaştırıldı: Yeni mi kronik mi, QRS süresi (≥ 150 ms?), PR (> 200 ms?), Modifiye Sgarbossa ve alternan dal bloğu (LBBB ↔ RBBB?) tarandı.',
    'Yeni veya değerlendirilmemiş LBBB’de pre-op TTE görüldü (LVEF, bölgesel duvar hareketi, Aort Stenozu).',
    'Kronik izole asemptomatik LBBB’de gereksiz profilaktik pace takılmadı; ancak senkop/alternan dal bloğunda elektif cerrahi ertelendi.',
    'Rutin PAC (Swan-Ganz) plan dışı bırakıldı; SVK takılacaksa kılavuz telin < 18 cm kısa tutulması ve PAC zorunluysa ÖNCE AP transkütan pacing pedlerinin yapıştırılması planlandı.',
    'İntraoperatif ST monitörünün maskelendiği ekiple paylaşıldı; yüksek riskli majör cerrahide TEE ve post-op hs-Troponin (MINS) planlandı.',
  ],
  contextualLinks: [
    { label: '3. Derece (Tam) AV Blok (PAC Sonrası Risk!)', href: '#arac=comorbidities&sub=third-degree-av-block', badge: 'Komorbidite' },
    { label: '2. Derece AV Blok (Mobitz I & II)', href: '#arac=comorbidities&sub=second-degree-av-block', badge: 'Komorbidite' },
    { label: 'Koroner Arter Hastalığı (MINS & Sgarbossa)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
    { label: 'Malign Aritmiler & Acil Pacing', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'EKG Monitörizasyonu (DII vs V5)', href: '#arac=monitoring&sub=ecg', badge: 'Monitör' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'İzole asemptomatik LBBB’de profilaktik pace gerekmemesi (Class III), alternan dal bloğunda Class I kalıcı pace ve LBBB’de TTE önerisi.',
    },
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy & Halvorsen S et al. 2022 ESC Non-Cardiac Surgery Guidelines. Eur Heart J.',
      note: 'LBBB + HFrEF (LVEF ≤ %35, QRS ≥ 150 ms) CRT Class I endikasyonu, yeni LBBB değerlendirmesi ve perioperatif risk.',
    },
    {
      type: 'trial',
      citation:
        'Smith SW, Dodd KW, Henry TD, Dvorak DM, Pearce LA. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the ST-elevation to S-wave ratio in a modified Sgarbossa rule. Ann Emerg Med. 2012;60(6):766–776.',
      note: 'Modifiye Sgarbossa kriterleri (konkordan ST↑/↓ ≥ 1 mm veya ST/S ≤ −0,25) ile LBBB’de akut koroner oklüzyon tanısı.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (Left Bundle Branch Block).',
      note: 'PAC/SVK kılavuz telinin sağ dal travmasıyla %3–11 tam AV blok riski, vazodilatör stres testi tercihi ve hız-bağımlı LBBB yönetimi.',
    },
  ],
};
