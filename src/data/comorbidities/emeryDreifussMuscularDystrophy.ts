import { ComorbidityDefinition } from '../../types/comorbidities';

export const emeryDreifussMuscularDystrophy: ComorbidityDefinition = {
  id: 'emery-dreifuss-muscular-dystrophy',
  name: 'Emery-Dreifuss Musküler Distrofi (EDMD · ORPHA:261)',
  englishName:
    'Emery-Dreifuss Muscular Dystrophy (EDMD1 Emerin & EDMD2 LMNA · ORPHA:261) — Atrial Standstill, Complete AV Block, Sudden Cardiac Death, Rigid Neck Airway & Joint Contractures',
  shortCode: 'Emery-Dreifuss MD (EDMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:261',
  aliases: [
    'Emery-Dreifuss Musküler Distrofi',
    'Emery-Dreifuss Kas Distrofisi',
    'Emery-Dreifuss Muscular Dystrophy',
    'EDMD',
    'EDMD1',
    'EDMD2',
    'ORPHA:261',
    'Emerin',
    'EMD',
    'LMNA',
    'Laminopati',
    'Atriyal Standstill',
    'Atriyal Sessizlik',
    'Rijit Omurga',
    'Humeroperoneal Distrofi',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:261) · Klasik Triad: Erken Kontraktür + Humeroperoneal + Ölümcül İletim Bloğu', tone: 'indigo' },
    { label: 'Atriyal Standstill & Tam AV Blok → Yapışık Pacing Pedleri! · Süksinilkolin ✕ · Neostigmin ✕!', tone: 'rose' },
    { label: 'Posterior Servikal Rijidite (Zor Entübasyon & Zor Nöraksiyel!) · Kardiyoembolik İnme (DOAK / Varfarin)', tone: 'amber' },
    { label: 'EDMD2 (LMNA): Yüksek VT / VF & ICD · EDMD1 Taşıyıcı Kadın Riski · ESC 2022 · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · ESC Ventricular Arrhythmias & SCD 2022 (LMNA) · AHA Neuromuscular Cardiomyopathy · OrphanAnesthesia (ORPHA:261) · Stoelting’s 8e',
  summary:
    'Emery-Dreifuss Musküler Distrofi (EDMD; ORPHA:261), nükleer zarf proteinlerindeki mutasyonlarla gelişen (EDMD1 X’e bağlı resesif EMD/Emerin; EDMD2 otozomal dominant LMNA/Lamin A/C) ve üç imza bulguyla karakterize nadir bir kas distrofisidir: (1) Erken çocukluktan itibaren gelişen dirsek fleksiyon, Aşil tendonu ve özellikle posterior servikal/tüm omurga ekstansiyon kontraktürleri (boyun fleksiyonu kilitli — "rijit omurga"); (2) Yavaş ilerleyen humeroperoneal kas güçsüzlüğü; (3) Kas güçsüzlüğüne göre ORANTISIZ ÖLÜMCÜL KARDİYAK İLETİM HASTALIĞI — atriyal standstill (atriyal sessizlik: EKG’de P dalgası yok + yavaş kavşak ritmi!), tam AV blok, malign VT/VF (özellikle LMNA-EDMD2’de!), dilate kardiyomiyopati ve genç yaşta kardiyoembolik inme. Perioperatif yönetimin beş mutlak kuralı vardır: (1) Pacemaker/ICD’si olmayan veya iletim gecikmesi (PR > 200 / QRS > 120) bulunan her hastada indüksiyon öncesi yapışık transkutanöz pacing / defibrilatör pedleri (Atropin atriyal standstill ve infranodal blokta çoğunlukla etkisizdir!); (2) Süksinilkolin ve Neostigmin KESİNLİKLE YASAKTIR (hiperkalemi + ani asistoli/AV blok → NMB gerekirse düşük doz Roküronyum + Sugammadeks!); (3) Posterior servikal kontraktür nedeniyle koklama pozisyonu verilemez → ilk hamlede video laringoskopi / uyanık FOB hazır; (4) Kardiyoembolik inme önleme amaçlı kronik antikoagülasyon (DOAK/Varfarin) ve rijit omurga nedeniyle nöraksiyel planlamada titizlik; (5) EDMD1 taşıyıcı kadınlarda bile %10–20 iletim bloğu/ani ölüm riski bulunduğunun unutulmamasıdır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — ATRİYAL STANDSTİLL / TAM AV BLOK, SÜKSİNİLKOLİN & NEOSTİGMİN YASAĞI VE RİJİT BOYUN',
    message:
      '1) ATRİYAL STANDSTİLL VE TAM AV BLOK EDMD’DE #1 ÖLÜM NEDENİDİR! PACEMAKER / ICD YOKSA VEYA PR > 200 / QRS > 120 İSE İNDÜKSİYON ÖNCESİ YAPIŞIK TRANSKUTANÖZ PACİNG / DEFİBRİLATÖR PEDLERİ ZORUNLUDUR (ATROPİN İNFRANODAL BLOKTA VE ATRİYAL STANDSTİLL’DE ÇOĞUNLUKLA ETKİSİZDİR!). 2) SÜKSİNİLKOLİN (HİPERKALEMİ + ASİSTOLİ!) VE NEOSTİGMİN (ANİ TAM AV BLOK!) KESİNLİKLE YASAKTIR → NMB ZORUNLUYSA DÜŞÜK DOZ ROKÜRONYUM + SUGAMMADEKS! 3) POSTERİOR SERVİKAL KONTRAKTÜR NEDENİYLE BOYUN FLEKSİYONU KİLİTLİDİR (KOKLAMA POZİSYONU VERİLEMEZ!) → İLK HAMLEDE VİDEO LARİNGOSKOPİ / UYANIK FOB HAZIR OLMALIDIR! 4) HAREKETSİZ ATRİYUM GENÇ YAŞTA KARDİYOEMBOLİK İNME YAPTIĞINDAN KRONİK ANTİKOAGÜLASYON (DOAK / VARFARİN) SIKTIR — NÖRAKSİYEL ÖNCESİ MUTLAKA KONTROL ET! 5) EDMD2 (LMNA) YÜKSEK MALİGN VT / VF VE ANİ ÖLÜM RİSKİ TAŞIR; EDMD1 TAŞIYICI KADINLARDA DAHİ %10–20 İLETİM BLOĞU OLABİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'Atriyal Standstill & AV Blok',
      value: 'P Yok · Yapışık Pacing Pedi!',
      detail: 'Atropin sıklıkla etkisiz! Neostigmin ✕ · Pacemaker/ICD yoksa yapışık pedler · CIED varsa bipolar koter/mıknatıs!',
      tone: 'rose',
    },
    {
      label: 'Rijit Boyun & Kontraktür',
      value: 'Boyun Fleksiyonu ✕ · VL / FOB',
      detail: 'Posterior servikal & tüm omurga kontraktürü → zor entübasyon + zor nöraksiyel! Dirsek/Aşil’i asla zorlama!',
      tone: 'indigo',
    },
    {
      label: 'EDMD2 (LMNA) & İnme Riski',
      value: 'VT / VF · ICD · Antikoagülan',
      detail: 'LMNA’da ani kardiyak ölüm & dilate KMP! Atriyal sessizlikte genç yaşta inme → kronik DOAK/Varfarin kontrolü!',
      tone: 'amber',
    },
    {
      label: 'Anestezi & NMB Kuralı',
      value: 'Süks ✕ · Kardiyostabil TIVA',
      detail: 'Gerçek MH değildir ama kardiyostabil TIVA / periferik blok en güvenli! NMB gerekirse düşük Roküronyum + Sugammadeks.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Nükleer Zarf Proteinleri (Emerin ve Lamin A/C) — Klasik EDMD Triadı: EDMD1 (X’e bağlı resesif, EMD/Emerin) ve EDMD2/EDMD3 (otozomal dominant/resesif, LMNA/Lamin A/C) nükleer lamina bütünlüğünü bozarak erken eklem kontraktürleri (dirsek fleksiyonu, Aşil kısalığı, posterior boyun ve torakolomber rijit omurga), yavaş ilerleyen humeroperoneal güçsüzlük ve orantısız ağır kardiyak fibrozis oluşturur.',
    'Atriyal Standstill (Atriyal Sessizlik), Tam AV Blok ve Kardiyoembolik İnme: EDMD’de atriyal miyokart ve His–Purkinje sistemi ilerleyici fibrozisle yer değiştirir. Atriyumlar elektriksel ve mekanik olarak tamamen susar (EKG’de P dalgası kaybolur, yavaş düzenli kavşak/ventriküler kaçış ritmi görülür — sıklıkla "yavaş AF" ile karıştırılır!). Atriyal kasılma (atriyal kick) kaybı ön yük bağımlılığı yaratırken, hareketsiz atriyum içinde gelişen trombüsler 20’li–30’lu yaşlarda dahi ciddi iskemik inmelere yol açar.',
    'EDMD1 vs EDMD2 (LMNA) ve Taşıyıcı Kadınlar: EDMD1 (Emerin) başlıca atriyal standstill, tam AV blok ve inme riski taşır; X’e bağlı taşıyıcı kadınlarda kas gücü tamamen normalken bile %10–20 oranında sessiz iletim bloğu ve ani ölüm riski vardır! EDMD2 (LMNA) ise bunlara ek olarak çok yüksek malign ventriküler aritmi (VT/VF) ve dilate kardiyomiyopati riski nedeniyle ESC 2022 kılavuzunda basit pacemaker yerine doğrudan ICD endikasyonu taşır.',
    'Posterior Servikal & Omurga Rijiditesi (Çifte Kilit): Boyun arka kaslarındaki erken kontraktür servikal fleksiyonu sıfırlar (standart koklama pozisyonu imkânsızdır → zor laringoskopi!), torakolomber omurga sertliği ise hem restriktif göğüs mekaniği hem de ileri nöraksiyel teknik zorluk oluşturur.',
  ],
  severityClassification: {
    title: 'EDMD Genetik / Kardiyak Risk Evreleri (ESC 2022 · AHA · OrphanAnesthesia)',
    rows: [
      {
        stage: '1. Erken Kontraktür Evresi veya EDMD1 (EMD) Taşıyıcı Kadınlar',
        criteria:
          'Hafif dirsek/Aşil kontraktürü veya tamamen asemptomatik EDMD1 taşıyıcı kadın; bazal EKG normal veya hafif PR uzaması',
        anestheticImplication:
          'Taşıyıcı kadınlarda dahi %10–20 gizli AV blok/ani ölüm riski vardır! Pre-op 12 derivasyonlu EKG + EKO gör; Süksinilkolin ✕, Neostigmin ✕, rijit boyun varsa video laringoskopi!',
      },
      {
        stage: '2. Klasik Humeroperoneal + Rijit Boyun / Tüm Omurga Kontraktürü (Normal / Hafif EKG)',
        criteria:
          'Belirgin posterior servikal fleksiyon kısıtlılığı, dirsek fleksiyon ve Aşil kontraktürleri; LVEF korunmuş, belirgin blok yok',
        anestheticImplication:
          'ZOR HAVA YOLU VE POZİSYONLAMA RİSKİ! İlk hamlede video laringoskopi veya uyanık FOB; kilitli dirsek/Aşil eklemlerini asla zorlama (ulnar sinir koruması!); kardiyostabil TIVA veya periferik blok!',
      },
      {
        stage: '3. Atriyal Standstill / AV Blok / Kalıcı Pacemaker Taşıyan EDMD (EDMD1 & EDMD2)',
        criteria:
          'EKG’de P dalgası yok + kavşak ritmi, PR > 200 ms, 2.–3. derece AV blok, kalıcı pacemaker veya kronik antikoagülasyon (DOAK/Varfarin)',
        anestheticImplication:
          'YÜKSEK ASİSTOLİ VE KANAMA / İNME RİSKİ! Pacemaker yoksa yapışık transkutanöz pacing pedleri; pacemaker varsa CIED protokolü (bipolar koter + mıknatıs/asenkron plan); atriyal kick kaybında övolemi koru; Neostigmin ✕ (Sugammadeks!); antikoagülan köprülemesini planla!',
      },
      {
        stage: '4. Malign Aritmik / Dilate KMP Baskın EDMD2 (LMNA) & ICD / CRT-D Hastası',
        criteria:
          'LMNA mutasyonu, nonsustained/sustained VT, dilate KMP (LVEF < %45), miyokart fibrozisi veya kalıcı ICD / CRT-D cihazı',
        anestheticImplication:
          'EN YÜKSEK ANİ ÖLÜM RİSKİ! İndüksiyon öncesi invaziv arter + yapışık AP defibrilatör/pacing pedleri + CIED/ICD yönetimi, kardiyostabil saf TIVA (Etomidat / düşük doz Ketamin + Remifentanil), hazır Amiodaron/inotrop ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Atriyal Standstill & Tam AV Blokta Yapışık Pacing Pedleri Şart — Atropin’e Güvenme!',
      content:
        'EDMD’de en sık ölüm nedeni ani tam AV blok ve atriyal standstill asistolisidir. Kalıcı pacemaker/ICD’si olmayan veya EKG’de PR > 200 ms, QRS > 120 ms ya da P dalgası kaybı bulunan her hastada indüksiyon öncesi göğse yapışık transkutanöz pacing / defibrilatör pedleri hazır olmalıdır! Unutma: Atriyal standstill ve infranodal His–Purkinje bloğunda IV Atropin çoğunlukla etkisizdir — tek güvenilir acil kurtarma elektriksel pacing’dir!',
    },
    {
      number: 2,
      title: 'Süksinilkolin ve Neostigmin Kesinlikle Yasaktır — NMB Gerekirse Roküronyum + Sugammadeks!',
      content:
        'Süksinilkolin hem hiperkalemik arrest hem de ağır vagal bradikardi/asistoli riski nedeniyle mutlak kontrendikedir. Neostigmin ise zaten fibrotik iletim sisteminde saniyeler içinde tam AV blok ve asistoli tetikler → mümkünse NMB’siz teknik seç; cerrahi gevşeme şartsa düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) kullan!',
    },
    {
      number: 3,
      title: 'Posterior Servikal Kontraktür (Rijit Boyun) = İlk Hamlede Video Laringoskopi veya Uyanık FOB!',
      content:
        'Boyun arka kaslarındaki erken kontraktür servikal fleksiyonu kilitlediği için standart koklama pozisyonu verilemez ve direkt laringoskopi sıklıkla başarısız olur. Video laringoskopi ve fiberoptik bronkoskop (FOB) ilk hamlede odada hazır olmalıdır; boynu anestezi altında asla zorla fleksiyona getirmeye çalışma!',
    },
    {
      number: 4,
      title: 'Kardiyoembolik İnme / Antikoagülasyon & Rijit Omurga — Nöraksiyel Kararını Dikkatle Ver',
      content:
        'Atriyal standstill nedeniyle genç EDMD hastaları bile sıklıkla DOAK veya Varfarin kullanır (yüksek inme riski — kesim/köprüleme kardiyolojiyle planlanır!). Ayrıca rijit lomber omurga orta hat nöraksiyel girişi çok zorlaştırır → antikoagülan uygun ve nöraksiyel gerekiyorsa USG rehberliği + paramedyan yaklaşım düşünülür; ekstremite cerrahilerinde ise periferik sinir blokları çok daha temiz bir seçenektir!',
    },
    {
      number: 5,
      title: 'Kardiyostabil Saf TIVA Tercih Et, Dirsek / Aşil Kontraktürlerini Zorlama ve Taşıyıcı Kadınları Tara',
      content:
        'EDMD gerçek RYR1 Malign Hipertermi hastalığı değildir; ancak volatil ajanlar AV iletimi baskılayıp dilate KMP’de depresyon yapabildiğinden ve LMNA miyopatisinde nadir rabdomiyoliz bildirildiğinden kardiyostabil saf TIVA (Etomidat / tasarruflu Propofol + Remifentanil) en güvenli genel anestezi stratejisidir. Sabit dirsek fleksiyon kontraktürünü masada asla zorla düzleştirme (ulnar sinir hasarı / kırık!); EDMD1 taşıyıcı kadın akrabaların cerrahisinde de pre-op EKG + EKO gör!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kardiyak İletim ve Ritim (Atriyal Standstill / AV Blok / LMNA VT-VF)',
      direction: 'up',
      target: 'KH ≥ 55–60/dk · Yapışık pacing/defibrilatör pedleri · CIED kontrolü · K⁺ > 4,0 · Mg²⁺ > 2,0',
      rationale:
        'Atropin’e yanıtsız infranodal tam AV blok ve LMNA malign VT/VF’de anlık elektriksel pacing/defibrilasyon hayat kurtarır.',
    },
    {
      parameter: 'Ön Yük ve Kardiyak Debi (Atriyal Kick Kaybı & Dilate KMP)',
      direction: 'avoid_swing',
      target: 'OAB ≥ 65 mmHg · Övolemi (hipovolemi ve ani SVR düşüşünden kaçın · aşırı sıvı ✕)',
      rationale:
        'Atriyal standstill’de ventrikül dolumunun %20–30’unu sağlayan atriyal kasılma yoktur; ön yük kaybı kalp debisini hızla çökertir.',
    },
    {
      parameter: 'Hava Yolu ve NMB Güvenliği',
      direction: 'up',
      target: 'Süksinilkolin ✕ · Neostigmin ✕ · Video laringoskopi / FOB hazır · TOFR ≥ 0,95 (Sugammadeks)',
      rationale:
        'Rijit boyun zor entübasyon, Neostigmin ise ani tam AV blok/asistoli yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Mutlak Kontrendikasyon',
        detail:
          'Hiperkalemik kardiyak arrest ve muskarinik etkiyle ani ağır bradikardi / asistoli tetikler.',
        alternative: 'NMB’siz kardiyostabil TIVA veya RSI gerekirse düşük–orta doz Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Neostigmin ve Diğer Antikolinesterazlar — Mutlak Kaçınma',
        detail:
          'Fibrotik His–Purkinje sistemi ve atriyal standstill zemininde refrakter tam AV blok ve asistoli oluşturur!',
        alternative: 'Roküronyum kullanıldıysa mutlaka Sugammadeks ile döndür (TOFR ≥ 0,95)!',
      },
      {
        agent: 'AV Düğüm / İletim Baskılayıcı İlaç Bolusları (Verapamil, Diltiazem, Yüksek Doz Beta-Bloker / Deksmedetomidin Bolusu)',
        detail:
          'Pacemaker’ı olmayan EDMD hastasında tam AV blok ve kardiyak arrest tetikleyebilir.',
        alternative: 'Kardiyoloji onaylı kronik tedaviyi sürdür; intraoperatif yapışık pacing pedleri olmadan AV bloker bolusu verme!',
      },
      {
        agent: 'Hızlı Yüksek Doz Propofol Bolusu (Dilate KMP veya Atriyal Standstill Varsa)',
        detail:
          'Atriyal kick kaybı ve dilate KMP zemininde venöz dönüşü ve SVR’yi ani düşürerek kardiyak arreste yol açabilir.',
        alternative: 'Etomidat veya düşük doz Ketamin + yavaş titre Remifentanil / düşük doz Propofol.',
      },
    ],
    caution: [
      {
        agent: 'Volatil İnhalasyon Ajanları (Sevofluran / Desfluran / İzofluran)',
        detail:
          'EDMD gerçek RYR1 MH değildir; ancak iletim gecikmesi/miyokart depresyonu ve LMNA miyopatisinde olası AIR/rabdomiyoliz bildirimleri nedeniyle kardiyostabil saf TIVA (aktif karbon filtreli veya volatilsiz) veya periferik blok daha güvenlidir.',
      },
      {
        agent: 'IV Atropin (Atriyal Standstill / İnfranodal Blokta)',
        detail:
          'Zararlı değildir ama atriyal doku fibrotik olduğundan ve blok His–Purkinje altında olduğundan kalp hızını ARTIRMAYABİLİR → Atropin beklerken zaman kaybetme, derhal transkutanöz pacing’e geç!',
      },
      {
        agent: 'Nöraksiyel Anestezi (Rijit Lomber Omurga & Kronik Antikoagülasyon)',
        detail:
          'DOAK/Varfarin zamanlaması (kardiyoembolik inme profilaksisi!) ve rijit omurga nedeniyle teknik zorluk + ani sempatik blokaj hipotansiyonu (atriyal kick kaybı!) riski taşır → yalnızca koagülasyon tam uygunsa, USG/paramedyan yaklaşımla ve kademeli epidural olarak düşün!',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları (Aşil Uzatma / Dirsek / Ekstremite Cerrahilerinde 1. Tercih)',
        detail:
          'Zor hava yolunu (rijit boyun!), genel anestezi kardiyak depresyonunu ve NMB ihtiyacını tamamen ortadan kaldırır (kontraktür anatomisinde USG eşliğinde!).',
      },
      {
        agent: 'Kardiyostabil Saf TIVA (Etomidat / Tasarruflu Propofol + Remifentanil)',
        detail:
          'İletim sistemini ve dilate KMP’yi en az deprese eden, volatilsiz güvenli genel anestezi rejimi.',
      },
      {
        agent: 'Düşük Doz Roküronyum + Kantitatif TOF + Sugammadeks (NMB Zorunluysa)',
        detail:
          'Neostigmin’in asistoli riskini tamamen dışlayarak tam derlenme (TOFR ≥ 0,95) sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Antikoagülanlar (DOAK / Varfarin — Atriyal Standstill & Kardiyoembolik İnme Önleme)',
        action: 'individualize',
        actionLabel: 'YÜKSEK İNME RİSKİ — KARDİYOLOJİYLE KESİM / KÖPRÜLEME PLANLA',
        timing: 'Atriyal standstill’de inme riski klasik AF kadar (hatta daha) yüksektir; düşük kanamalı işlemde kesilmez, majör cerrahide köprüleme planlanır.',
        rationale: 'Perioperatif inmeyi ve cerrahi/nöraksiyel kanamayı dengeler.',
      },
      {
        drugClass: 'Kalp Yetmezliği & Aritmi İlaçları (Beta-Bloker, ACEi / ARB / ARNI, MRA — Özellikle LMNA-EDMD2)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi / ARNI’Yİ LVEF’YE GÖRE AYARLA',
        timing: 'Beta-bloker ameliyat sabahı sürdürülür; SGLT2i varsa 3–4 gün önce kesilir.',
        rationale: 'Malign VT/VF ve kalp yetmezliği dekompansasyonunu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel 12 Derivasyonlu EKG, Transtorasik EKO ve (İletim Gecikmesi / Çarpıntı / LMNA’da) 24 Saat Holter Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYAK TARAMAYI TAMAMLA',
      detail:
        'Asemptomatik atriyal standstill, yüksek dereceli AV blok veya LMNA VT/VF riski dışlanmadan hiçbir elektif anesteziye başlanmaz (EDMD1 taşıyıcı kadınlar dahil!).',
    },
    {
      condition: 'Yeni Saptanan Atriyal Standstill / Mobitz II–Tam AV Blok veya LMNA Yüksek Aritmi Riski (Henüz Pacemaker / ICD Takılmamış)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYOLOJİ / CIED DEĞERLENDİR',
      detail:
        'ESC 2022 kılavuzuna göre elektif ameliyat öncesi profilaktik pacemaker veya (LMNA’da) ICD implantasyonu değerlendirilmelidir.',
    },
    {
      condition: 'Mevcut Pacemaker / ICD (CIED) İçin Pre-Op İnterogasyon ve Bipolar Koter / Mıknatıs Planının Bulunmaması',
      decision: 'defer',
      decisionLabel: 'CIED PLANI TAMAMLANANA DEK ERTELE',
      detail:
        'Pacemaker bağımlı EDMD hastasında koter interferansı ani asistoliye, ICD’de ise uygunsuz şoka yol açar.',
    },
    {
      condition: 'Kardiyak / CIED Planı Tam, Zor Hava Yolu (VL / FOB) ve Pacing Pedleri Hazır Stabil EDMD',
      decision: 'proceed',
      decisionLabel: 'PERİFERİK BLOK VEYA KARDİYOSTABİL TIVA İLE DEVAM',
      detail:
        'Süksinilkolin ✕, Neostigmin ✕, yapışık pacing/defibrilatör pedleri ve kontraktür korumasıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Genetik alt tipi öğren: EDMD1 (Emerin · X’e bağlı — taşıyıcı kadın akrabalar dahil!) vs EDMD2/3 (LMNA — yüksek VT/VF & dilate KMP!).',
        'Kardiyak geçmişi ayrıntılı sorgula: Atriyal standstill, senkop/presenkop, çarpıntı, genç yaşta inme/TİA, kronik antikoagülan kullanımı, kalıcı pacemaker/ICD kartı ve son pil kontrol tarihi.',
        'Hava yolu ve omurga muayenesi: Posterior servikal fleksiyon kısıtlılığı (çene göğse değiyor mu? boyun ekstansiyonu?), ağız açıklığı ve torakolomber omurga rijiditesi.',
        'Eklem kontraktür haritası: Dirsek fleksiyon açısı (IV/arter erişimi ve ulnar sinir!), Aşil kısalığı (sık pediatrik/genç erişkin Aşil gevşetme cerrahisi!) ve solunum/skolyoz durumu.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Kardiyak Panel (HER EDMD HASTASI VE TAŞIYICI KADINDA!): 12 Derivasyonlu EKG (P dalgası var mı? PR > 200 ms? QRS > 120 ms? kavşak ritmi?), güncel Transtorasik EKO (LVEF, atriyal dilatasyon/trombüs) ve pacemaker’sız hastalarda 24 saat Holter.',
        'CIED (Pacemaker / ICD) Taşıyorsa: Son 6–12 aylık cihaz interogasyon raporu, pacemaker bağımlılığı ve mıknatıs yanıtı.',
        'Solunum (Rijit Omurga / Skolyoz Varsa): SFT (FVC) ve oda havası SpO₂.',
        'Laboratuvar: Bazal K⁺, Mg²⁺, INR/aPTT (antikoagülan!), hemogram ve bazal CK (genellikle hafif–orta yüksek).',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / Elektrofizyoloji Konsültasyonu: Tüm EDMD hastalarında pre-op ritim, antikoagülan köprülemesi ve CIED / geçici pacing planı netleştirilir.',
        'Zor Hava Yolu ve Pacing Hazırlığı: Video laringoskopi + FOB odada hazır; pacemaker’sız veya iletim gecikmeli hastada indüksiyon öncesi transkutanöz pacing / defibrilatör pedleri göğse yapıştırılır!',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Aşil Uzatma · Dirsek · Ekstremite Cerrahisi): USG eşliğinde periferik sinir bloğu + minimal sedasyon (rijit boyun zor hava yolunu ve kardiyak depresyonu tamamen baypas eder!).',
        'Genel Anestezi Gerektiğinde: Kardiyostabil saf TIVA (Etomidat veya yavaş titre tasarruflu Propofol + Remifentanil; Süksinilkolin ✕, Neostigmin ✕!).',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi sürekli 5 derivasyonlu EKG, yapışık transkutanöz pacing / defibrilatör pedleri (CIED varsa AP yerleşim, jeneratörden ≥ 8 cm uzak!), ve atriyal standstill / KMP / LMNA / majör cerrahide invaziv arter!',
        'Antekübital dirsek kontraktürü nedeniyle periferik IV ve radyal arter erişiminde USG yararlıdır; bipolar koter tercih edilir (unipolar zorunluysa toprak plağı CIED’den uzağa!).',
        'Aktif ısıtma (> 36,5 °C) ve NMB kullanıldıysa kantitatif TOF.',
      ],
      airwayManagement: [
        'Posterior servikal kontraktür nedeniyle boyun fleksiyonu yapılamaz → ilk hamlede video laringoskopi veya ileri rijiditede uyanık FOB (topikal Lidokain + düşük doz Ketamin/Remifentanil; ağır AV blokta yüksek doz Deksmedetomidin bolusundan kaçın!).',
        'Boynu zorla fleksiyona/ekstansiyona getirme!',
      ],
      inductionAndMaintenance: [
        'Atriyal kick kaybı ve dilate KMP nedeniyle ön yükü koru, yavaş titre kardiyostabil indüksiyon yap (Etomidat veya düşük doz Ketamin + Remifentanil); Noradrenalin / İzoproterenol / Adrenalin el altında hazır.',
        'NMB gerekmiyorsa hiç verme; gerekiyorsa düşük doz Roküronyum + kantitatif TOF + Sugammadeks.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni — asidoz/hiperkapni LMNA’da VT/VF eşiğini düşürür!).',
        'Pozisyonlama: Sabit dirsek fleksiyon ve Aşil kontraktürleri ASLA zorla açılmaz; kubital tünel (ulnar sinir!), dirsek, diz ve topuklar bol jel pedlerle doğal açısında desteklenir.',
        'Sıvı Yönetimi: Övolemi (atriyal standstill’de hipovolemiden kaçın; dilate KMP’de aşırı sıvı yükleme).',
      ],
      emergenceAndExtubation: [
        'Normotermik, hemodinamik/ritim olarak stabil, tam uyanık ve (Roküronyum verildiyse) Sugammadeks ile doğrulanmış TOFR ≥ 0,95 iken ekstübe et! (Neostigmin KESİNLİKLE ✕!)',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Atriyal standstill, iletim bloğu, LMNA-EDMD2, dilate KMP veya CIED taşıyan tüm hastalar en az 24 saat sürekli EKG telemetri / ara YBÜ / YBÜ izleminde tutulur.',
        'Geçici olarak kapatılan ICD / yeniden programlanan pacemaker derlenme odasında derhal eski moduna döndürülüp kontrol edilir!',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi: Parasetamol + periferik sinir bloğu / yara infiltrasyonu + (KMP/antikoagülan/böbrek uygunsa) NSAİİ + gerekirse dikkatli titre kısa etkili opioid.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Atriyal standstill kaynaklı yüksek inme riski nedeniyle kronik antikoagülanlar (DOAK/Varfarin) cerrahi hemostaz sağlanır sağlanmaz en erken zamanda yeniden başlanır; kalp yetmezliği ilaçları sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'edmd-atrial-standstill-stroke',
      title: 'Atriyal Standstill (Atriyal Sessizlik), Atriyal Kick Kaybı ve Kardiyoembolik İnme',
      badge: 'İmza Kardiyak Tablo',
      tone: 'rose',
      items: [
        'EKG Tanıma: Fibrozis nedeniyle atriyumlar elektriksel olarak tamamen susar → EKG’de P dalgası yoktur, hızı 35–50/dk civarında düzenli yavaş kavşak/ventriküler kaçış ritmi görülür (sıkça "yavaş AF" ile karıştırılır!).',
        'Hemodinami & İlaç Uyarısı: Atriyal kasılma (atriyal kick) kaybolduğundan ventrikül dolumu ön yüke duyarlıdır; ayrıca IV Atropin atriyal standstill’de çoğunlukla etkisizdir → yapışık transkutanöz pacing pedleri hayati zorunluluktur!',
        'Kardiyoembolik İnme: Hareketsiz atriyum içinde trombüs hızla oluşur → genç EDMD hastalarının çoğu inme önleme amaçlı kronik DOAK/Varfarin kullanır (perioperatif kesim/köprüleme ve nöraksiyel zamanlamasına maksimum dikkat!).',
      ],
    },
    {
      id: 'edmd1-vs-edmd2-carriers',
      title: 'EDMD1 (Emerin · Taşıyıcı Kadın Riski!) vs EDMD2 (LMNA · Yüksek VT/VF & ESC ICD Kuralı)',
      badge: 'Genetik & Risk',
      tone: 'indigo',
      items: [
        'EDMD1 (X’e Bağlı EMD / Emerin): Başlıca atriyal standstill, tam AV blok ve inme riski taşır; kalıcı pacemaker hayat kurtarıcıdır. ÇOK ÖNEMLİ: Kas gücü tamamen normal olan X’e bağlı taşıyıcı kadınlarda bile %10–20 oranında sessiz AV blok ve ani kardiyak ölüm riski vardır → taşıyıcı kadınların tüm ameliyatlarında pre-op EKG + EKO zorunludur!',
        'EDMD2 (Otozomal Dominant LMNA / Lamin A-C): AV bloğa ek olarak çok yüksek malign VT/VF ve dilate kardiyomiyopati riski taşır → ESC 2022 kılavuzuna göre pacemaker yerine doğrudan ICD endikasyonu vardır!',
      ],
    },
    {
      id: 'edmd-rigid-neck-contractures',
      title: 'Rijit Boyun (Posterior Servikal Kontraktür), Zor Nöraksiyel ve Dirsek/Aşil Pozisyonlaması',
      badge: 'Hava Yolu & Ortopedi',
      tone: 'amber',
      items: [
        'Zor Hava Yolu: Posterior boyun kontraktürü servikal fleksiyonu sıfırlar → koklama pozisyonu yapılamaz, ilk hamlede video laringoskopi veya uyanık FOB hazır olmalıdır.',
        'Zor Nöraksiyel: Tüm torakolomber omurganın sertleşmesi orta hat spinal/epidural girişi çok zorlaştırır → antikoagülan uygunsa USG + paramedyan yaklaşım veya (ekstremite cerrahilerinde) çok daha güvenli olan periferik sinir blokları seçilir.',
        'Kontraktür Pozisyonlaması: Sabit dirsek fleksiyonunu ve Aşil kontraktürünü anestezi altında asla zorla açma; kubital tünel (ulnar sinir!) ve bası noktalarını bol jel pedle doğal açısında destekle.',
      ],
    },
    {
      id: 'edmd-tiva-cied-neostigmine',
      title: 'Volatil vs Kardiyostabil TIVA, CIED Yönetimi ve Neostigmin Yasağı',
      badge: 'Farmakoloji & CIED',
      tone: 'sky',
      items: [
        'MH / AIR Nüansı: EDMD gerçek RYR1 MH değildir; ancak iletim bloğu/KMP depresyonu ve LMNA miyopatisindeki olası rabdomiyoliz nedeniyle kardiyostabil saf TIVA (Etomidat/tasarruflu Propofol + Remifentanil) en temiz seçenektir.',
        'Neostigmin Yasağı: Fibrotik iletim sisteminde Neostigmin tam AV blok/asistoli yapar → NMB gerekirse daima düşük doz Roküronyum + Sugammadeks!',
        'CIED Yönetimi: Pacemaker/ICD taşıyan EDMD hastalarında bipolar koter, pre-op interogasyon, AP defibrilatör pedleri ve post-op derlenme odasında cihaz yeniden aktivasyonu zorunludur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'EDMD’de İntraoperatif Ani Tam AV Blok / Atriyal Standstill Asistolisi veya LMNA Malign VT/VF Krizi',
    subtitle: 'Atropin’e Yanıtsız Ani Bradikardi / Asistoli — veya LMNA Kaynaklı Refrakter VT/VF',
    triggers: [
      'Yanlışlıkla Neostigmin veya Süksinilkolin uygulanması, vagal refleks (laringoskopi/cerrahi traksiyon) veya koter interferansı (CIED)',
      'LMNA-EDMD2 zemininde hipoksi, hipokalemi/hipomagnezemi, hipotansiyon veya sempatik stresle malign VT/VF',
    ],
    recognition: [
      'İletim Krizi: Ani tam AV blok, kavşak kaçış hızının < 30/dk’ya çökmesi, asistoli veya pacemaker capture kaybı (P dalgası yok + geniş/yavaş kaçış!).',
      'Malign Aritmi (LMNA): Ani hemodinamik çöküşle birlikte monomorfik/polimorfik VT veya VF!',
    ],
    immediateSteps: [
      '1. ANİ TAM AV BLOK / ASİSTOLİDE — ATROPİN’DE ZAMAN KAYBETME, DERHAL PACİNG BAŞLAT!: Koter/vagal uyarıyı durdur, FiO₂ %100 yap, önceden yapışık pedlerle saniyeler içinde TRANSKUTANÖZ PACİNG başlat (capture’ı arteriyel dalga/nabızla doğrula!); pacemaker’lı hastada koter inhibisyonu varsa koter durdur + mıknatısla asenkron moda al!',
      '2. FARMAKOLOJİK KÖPRÜ & KPR: Pacing yakalanana dek nabızsızlıkta hemen KPR + IV Adrenalin (veya İzoproterenol infüzyonu — Atropin denenebilir ancak atriyal standstill/infranodal blokta etkisiz kalması beklenir!); geçici transvenöz pacemaker için kardiyolojiyi ACİL çağır.',
      '3. LMNA MALİGN VT / VF’DE: Derhal bifazik defibrilasyon + ACLS + IV Amiodaron 300 mg + acil K⁺/Mg²⁺ düzeltmesi (hiperkalemi/Süksinilkolin şüphesi varsa IV Kalsiyum Klorür!).',
      '4. STABİLİZASYON SONRASI: Cerrahiyi güvenli en kısa sürede sonlandır ve hastayı kesintisiz pacing/monitörizasyon altında YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi / Tam AV Blok Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Genetik alt tip (EDMD1 Emerin vs EDMD2 LMNA — ve taşıyıcı kadınlar!) belirlendi; güncel 12 derivasyonlu EKG, EKO ve (gerekirse) Holter görüldü.',
    'Pacemaker / ICD (CIED) varsa cihaz raporu, mıknatıs yanıtı, bipolar koter ve AP pedler hazır; cihazı olmayan veya iletim gecikmeli hastada indüksiyon öncesi yapışık transkutanöz pacing pedleri takıldı!',
    'Süksinilkolin ve Neostigmin KESİNLİKLE yasaklandı; NMB gerekirse düşük doz Roküronyum + kantitatif TOF + Sugammadeks hazır.',
    'Posterior servikal kontraktür (rijit boyun) için video laringoskopi ve FOB ilk hamlede odada hazır; kilitli dirsek/Aşil eklemleri için jel ped pozisyonlaması planlandı.',
    'Atriyal standstill kaynaklı kronik antikoagülasyon (DOAK/Varfarin) kesim/köprüleme zamanlaması doğrulandı.',
    'Uygun ekstremite cerrahisinde periferik sinir bloğu, genel anestezide kardiyostabil saf TIVA + övolemi + post-op 24 saat telemetri / YBÜ organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'CIED — Kalp Pili / ICD / CRT-D (EDMD Pacemaker & ICD Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İntraoperatif Bradikardi / Tam AV Blok — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol (LMNA-EDMD2)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Atriyal Fibrilasyon (Atriyal Standstill & Antikoagülasyon Ayrımı)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Limb-Girdle Musküler Distrofi — LGMD (LMNA Laminopati Ortak Gen)',
      href: '#arac=comorbidities&sub=limb-girdle-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Konjenital Musküler Distrofi — CMD (Rijit Omurga & Zor Hava Yolu)',
      href: '#arac=comorbidities&sub=congenital-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Rijit Boyun Zor Hava Yolu)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Kardiyak Risk Değerlendirmesi',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Süksinilkolinsiz Entübasyon & Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Neostigminsiz Güvenli NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death (LMNA / Emery-Dreifuss ICD recommendations). Eur Heart J. 2022;43(40):3997-4126.',
      type: 'guideline',
      note: 'LMNA-EDMD2’de malign ventriküler aritmi risk skorlaması ve birincil koruma ICD endikasyonları.',
    },
    {
      citation:
        'Feingold B, Mahle WT, Auerbach S, et al. Management of Cardiac Involvement Associated With Neuromuscular Diseases (AHA Scientific Statement). Circulation. 2017;136(13):e200-e231.',
      type: 'guideline',
      note: 'EDMD1/EDMD2’de atriyal standstill, tam AV blok, kardiyoembolik inme antikoagülasyonu ve EDMD1 taşıyıcı kadın taraması.',
    },
    {
      citation:
        'Orphanet (ORPHA:261) & OrphanAnesthesia — Anaesthesia recommendations for Emery-Dreifuss muscular dystrophy.',
      type: 'orphan',
      note: 'Süksinilkolin ve Neostigmin yasağı, yapışık transkutanöz pacing, posterior servikal rijiditede zor hava yolu/nöraksiyel ve kardiyostabil TIVA.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Emery-Dreifuss Muscular Dystrophy & Conduction Disorders.',
      type: 'textbook',
      note: 'Atriyal kick kaybı hemodinamisi, Atropin’e yanıtsız infranodal blok ve eklem kontraktürü pozisyonlama ilkeleri.',
    },
  ],
};
