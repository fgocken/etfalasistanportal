import { ComorbidityDefinition } from '../../types/comorbidities';

export const distalMuscularDystrophy: ComorbidityDefinition = {
  id: 'distal-muscular-dystrophy',
  name: 'Distal Kas Distrofisi / Distal Miyopatiler (DD · ORPHA:599)',
  englishName:
    'Distal Muscular Dystrophy / Distal Myopathies (Miyoshi / DYSF, GNE / Nonaka, Welander, Udd / TTN, Laing / MYH7, Desminopathy / DES & MATR3 · ORPHA:599) — Reverse TOF Pitfall, Cardiomyopathy & Tourniquet Rhabdomyolysis',
  shortCode: 'Distal MD (DD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:599',
  aliases: [
    'Distal Kas Distrofisi',
    'Distal Musküler Distrofi',
    'Distal Miyopati',
    'Distal Muscular Dystrophy',
    'Distal Myopathy',
    'DD',
    'ORPHA:599',
    'Miyoshi Miyopatisi',
    'Disferlinopati',
    'GNE Miyopatisi',
    'Nonaka Miyopatisi',
    'Welander Distal Miyopati',
    'Udd Miyopatisi',
    'Tibial Musküler Distrofi',
    'Laing Distal Miyopati',
    'MYH7',
    'Desminopati',
    'Zaspopati',
    'MATR3',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:599) · El & Ayak Bileği (Düşük Ayak) Ağırlıklı Genetik Miyopatiler', tone: 'indigo' },
    { label: 'Süksinilkolin TÜM Alt Tiplerde ✕ · Ters TOF Tuzağı: El Atrofikse Adductor Pollicis Yanıltır!', tone: 'rose' },
    { label: 'DES / MYH7 / FLNC / TTN: Dilate KMP & Tam AV Blok · Miyoshi (DYSF): Turnike Rabdomiyolizi!', tone: 'amber' },
    { label: 'MATR3 Vokal Kord Parezisi · AAN 2014 · Udd · Orphanet · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Narayanaswami et al. AAN Limb-Girdle & Distal Dystrophies (Neurology 2014) · Udd Distal Myopathies · ORPHA:599 · Stoelting’s 8e',
  summary:
    'Distal Kas Distrofisi / Distal Miyopatiler (DD; ORPHA:599), başlangıçta önkol/el intrinsik kasları ve bacak alt bölümü/ayak bileği kaslarını (düşük ayak, parmak ucunda duramama) tutan genetik olarak heterojen bir kas hastalıkları grubudur (Miyoshi [DYSF], GNE/Nonaka, Welander [TIA1], Udd/Tibial MD [TTN], Laing [MYH7], Markesbery–Griggs/Zaspopati [LDB3], Desminopati [DES] ve Vokal Kord–Faringeal Distal Miyopati [MATR3]). Perioperatif yönetimde diğer distrofilerden ayrılan beş özgün klinik nokta öne çıkar: (1) Ters TOF monitörizasyonu tuzağı — FSHD’de yüz kası tutulu olduğu için yüz TOF’u yanıltırken, distal miyopatide el intrinsik kasları (adductor pollicis) ağır atrofik olabileceğinden ulnar TOF yanıtı yalancı derin blok gösterebilir (indüksiyon öncesi bazal ölçüm şart; el atrofikse korunmuş corrugator supercilii / orbicularis oculi veya NMB’siz teknik!); (2) Süksinilkolin tüm alt tiplerde kesinlikle yasaktır; (3) Alt tipe özgü kardiyak ve solunum riski — DES, MYH7, FLNC, LDB3 ve homozigot TTN’de dilate/hipertrofik KMP, tam AV blok, malign VT/VF ve erken diyafram güçsüzlüğü (pre-op EKO + EKG + pacing hazırlığı!); (4) Miyoshi (DYSF) miyopatisinde çok yüksek bazal CK (10.000–50.000 U/L) ile uzamış turnike/titreme kaynaklı rabdomiyoliz ve GNE’de nadir trombositopeni; (5) MATR3 (VCPDM) alt tipinde vokal kord parezisi, ekstübasyon sonrası stridor ve ağır aspirasyon riskidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN ✕, TERS TOF TUZAĞI (EL ATROFİSİ!), DES / MYH7 KARDİYAK BLOK VE MİYOSHİ TURNİKESİ',
    message:
      '1) SÜKSİNİLKOLİN TÜM DİSTAL MİYOPATİ ALT TİPLERİNDE KESİNLİKLE YASAKTIR (HİPERKALEMİK ARREST & MİYOSHİ RABDOMİYOLİZİ)! 2) TERS TOF TUZAĞINA DÜŞME: EL İNTRİNSİK KASLARI ATROFİKSE (WELANDER, GNE, LAİNG, MİYOSHİ) ULNAR SİNİR / ADDUCTOR POLLICIS TOF YANITI YANILTICI BİÇİMDE ZAYIF VEYA SIFIR ÇIKABİLİR → İNDÜKSİYON ÖNCESİ BAZAL KONTROL AL; EL ATROFİKSE KORUNMUŞ CORRUGATOR SUPERCILII / ORBICULARIS OCULI KULLAN VEYA NMB’SİZ TEKNİK SEÇ! 3) DESMİNOPATİ (DES), LAİNG (MYH7), FİLAMİNOPATİ (FLNC), ZASP (LDB3) VE HOMOZİGOT TİTİN (TTN) ALT TİPLERİNDE DİLATE/HİPERTROFİK KMP, TAM AV BLOK VE MALİGN VT/VF SIKTIR → PRE-OP EKO + EKG (+ PR > 200 / QRS > 120’DE YAPIŞIK PACİNG PEDLERİ) ZORUNLUDUR! 4) MİYOSHİ (DYSF) HASTASINDA UZUN TURNİKE VE TİTREME AKUT RABDOMİYOLİZ YAPAR; MATR3 (VCPDM) ALT TİPİNDE İSE VOKAL KORD PAREZİSİ VE ASPİRASYON RİSKİ VARDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Ters TOF Tuzağı (El Atrofisi)',
      value: 'Bazal TOF · El Atrofikse Yüz!',
      detail: 'FSHD’nin tam tersi! Ağır el atrofisinde adductor pollicis yanıltır → bazal TOF al veya NMB’siz / Sugammadeks!',
      tone: 'rose',
    },
    {
      label: 'Kardiyak Alt Tipler (DES / MYH7)',
      value: 'KMP · Tam AV Blok · VT / VF',
      detail: 'DES, MYH7, FLNC, LDB3, TTN’de pre-op EKO + EKG şart · İletim bloğunda yapışık pacing pedleri · Neostigmin ✕!',
      tone: 'amber',
    },
    {
      label: 'Miyoshi (DYSF) & GNE',
      value: 'CK 10–50 bin · Turnike < 60 dk',
      detail: 'Miyoshi’de uzun turnike/titreme rabdomiyoliz yapar! GNE’de nöraksiyel öncesi trombosit sayısını kontrol et!',
      tone: 'indigo',
    },
    {
      label: 'MATR3 Hava Yolu & Rejyonal',
      value: 'Vokal Kord · Defisit Kaydı!',
      detail: 'MATR3’te ses kısıklığı/stridor & aspirasyon! Düşük ayak/tendon cerrahisinde blok öncesi motor defisiti belgele!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Distal Kas Tutulumu ve Genetik Heterojenite: Çoğu musküler distrofi omuz/kalça kuşağı proksimal kaslarını erken tutarken, distal miyopatiler başlangıçta önkol/el intrinsik kaslarını (Welander, Laing) veya bacak alt bölümü/ayak bileği kaslarını (Miyoshi [posterior baldır], GNE/Nonaka ve Udd/Tibial [anterior tibialis → düşük ayak]) etkiler. İleri evrelerde proksimal kaslar da sürece katılabilir.',
    'Ters Nöromusküler Monitörizasyon (TOF) Mekaniği: El intrinsik kaslarının (adductor pollicis) ileri atrofisi veya fibrozisi bulunan distal miyopati hastasında ulnar sinirden ölçülen TOF yanıtı anestezi başlamadan bile düşük veya sıfır görünebilir. İndüksiyon öncesi bazal kontrol yapılmazsa rezidüel blok yanlış yorumlanır; korunmuş yüz kası (corrugator supercilii / orbicularis oculi) veya NMB’siz rejim bu tuzağı ortadan kaldırır.',
    'Miyofibriler / Sarkomerik Alt Tiplerde Kardiyopulmoner Tehlike: Desmin (DES), Miyozin ağır zincir-7 (MYH7 — Laing), Filamin-C (FLNC), ZASP (LDB3) ve homozigot Titin (TTN) mutasyonları yalnızca iskelet kasını değil, miyokardı ve His–Purkinje iletim sistemini de doğrudan tutar → dilate veya hipertrofik KMP, tam AV blok, malign ventriküler aritmiler ve erken diyafram güçsüzlüğü gelişir.',
    'Özel Biyokimyasal ve Bulber Özellikler: Miyoshi miyopatisi (DYSF — LGMDR2 ile aynı gen) sarkolemma onarım kusuru nedeniyle çok yüksek bazal CK (10.000–50.000 U/L) ve turnike/efor/titreme sonrası rabdomiyoliz riski taşır; GNE miyopatisi (sialik asit biyosentez kusuru) nadiren hafif–orta trombositopeni ile seyreder; MATR3 (VCPDM) ise belirgin vokal kord parezisi ve faringeal disfaji/aspirasyon yapar.',
  ],
  severityClassification: {
    title: 'Distal Miyopati Alt Tiplerine Göre 4 Klinik Risk Grubu (AAN 2014 / Udd)',
    rows: [
      {
        stage: '1. Düşük Kardiyopulmoner Riskli Alt Tipler (Welander [TIA1] · GNE / Nonaka · Heterozigot Udd [TTN])',
        criteria:
          'İzole el parmak ekstansör (Welander) veya kuadriseps koruyan anterior bacak/düşük ayak (GNE/Udd) güçsüzlüğü; normal EKO/EKG ve normal FVC',
        anestheticImplication:
          'Kalp ve solunum genellikle korunur; temel noktalar Süksinilkolin ✕, ters TOF tuzağı (el atrofikse bazal kontrol!), GNE’de hemogram/trombosit kontrolü ve rejyonal blok öncesi mevcut düşük ayak defisitinin belgelenmesidir.',
      },
      {
        stage: '2. Miyoshi Miyopatisi (DYSF — Disferlinopati · LGMDR2 ile Allelik)',
        criteria:
          'Genç erişkin başlangıçlı posterior baldır atrofisi (parmak ucunda duramama), çok yüksek bazal CK (10.000–50.000 U/L), egzersiz miyaljisi',
        anestheticImplication:
          'YÜKSEK RABDOMİYOLİZ VE HİPERKALEMİ RİSKİ! Süksinilkolin KESİNLİKLE ✕, genetik/yüksek CK zemininde volatilsiz saf TIVA (veya rejyonal) güvenli şemsiyedir; kısa turnike (< 60 dk), aktif ısıtma (> 36,5 °C) ve post-op idrar rengi / K⁺ / CK izlemi!',
      },
      {
        stage: '3. Kardiyomiyopati & İletim Bloğu Baskın Alt Tipler (DES · MYH7 · FLNC · LDB3 · Homozigot TTN)',
        criteria:
          'Dilate/hipertrofik KMP, PR > 200 / QRS > 120, AV blok, malign VT/VF, ICD/pacemaker veya erken diyafram güçsüzlüğü (FVC < %60)',
        anestheticImplication:
          'YÜKSEK KARDİYOPULMONER RİSK! Pre-op güncel EKO + EKG + Holter + oturur/supin FVC zorunlu! İletim bloğunda yapışık pacing/defibrilatör pedleri, Neostigmin ✕ (Sugammadeks!), kardiyostabil TIVA/rejyonal ve post-op telemetri / YBÜ!',
      },
      {
        stage: '4. Bulber / Hava Yolu Tutulumlu (MATR3 VCPDM) veya Genetik Alt Tipi Bilinmeyen Distal Miyopati',
        criteria:
          'MATR3: Ses kısıklığı, vokal kord parezisi, disfaji/aspirasyon · VEYA genetik alt tipi henüz doğrulanmamış herhangi bir distal kas distrofisi',
        anestheticImplication:
          'MATR3’te pre-op KBB/nazofaringolaringoskopi, küçük kaflı ETT, aspirasyon önlemi ve ekstübasyon sonrası stridor izlemi! Alt tip bilinmiyorsa en güvenli şemsiye: EKO + EKG + FVC + Süksinilkolin ✕ + volatilsiz saf TIVA / rejyonal!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin Tüm Distal Miyopatilerde Kesinlikle Yasak — Bilinmeyen / Miyoshi Alt Tipte Volatilsiz TIVA!',
      content:
        'Süksinilkolin tüm distal miyopati alt tiplerinde yüksek CK / sarkolemma kırılganlığı ve ekstrajonksiyonel AChR artışı nedeniyle hiperkalemik arrest riski taşır (kesinlikle yasak!). Çoğu klasik distal miyopati gerçek RYR1 MH’si olmasa da Miyoshi (DYSF), Desminopati, Titinopati veya genetik alt tipi kesinleşmemiş hastalarda volatilsiz cihaz + saf TIVA (veya uygun cerrahide rejyonal anestezi!) hem AIR hem de nadir RYR1 karışıklığına karşı %100 koruma sağlar.',
    },
    {
      number: 2,
      title: 'Ters TOF Monitörizasyonu Kuralı: El Kasları Atrofikse Adductor Pollicis’e Güvenme!',
      content:
        'Welander, GNE, Laing ve ileri Miyoshi hastalarında el intrinsik kasları ağır atrofik olabilir; bu hastalarda ulnar sinir / adductor pollicis’ten ölçülen TOF yanıtı başlangıçta bile düşük veya sıfır çıkar. NMB verilecekse mutlaka indüksiyon öncesi bazal kontrol al; el kası atrofikse korunmuş corrugator supercilii / orbicularis oculi’yi izle, mümkünse NMB’siz teknik seç ve Roküronyum kullanıldıysa Sugammadeks ile tam döndür!',
    },
    {
      number: 3,
      title: 'DES, MYH7, FLNC, LDB3 ve TTN Alt Tiplerinde Kalp ve Diyaframı Ayrıntılı Tara',
      content:
        'Desminopati, Laing (MYH7), Filaminopati, Zaspopati ve Titinopati alt tiplerinde dilate/hipertrofik KMP, ilerleyici AV blok, malign VT/VF ve erken diyafram güçsüzlüğü görülür. Güncel 12 derivasyonlu EKG, Transtorasik EKO (+ şüphede Holter) ve oturur/supin FVC görülmeden indüksiyona başlama; PR > 200 ms veya QRS > 120 ms ise indüksiyon öncesi yapışık pacing/defibrilatör pedleri tak ve Neostigmin yerine Sugammadeks seç!',
    },
    {
      number: 4,
      title: 'Miyoshi’de Turnike & Titreme Koruması — GNE’de Trombosit, MATR3’te Vokal Kord Kontrolü!',
      content:
        'Miyoshi (DYSF) hastasında uzun ekstremite turnikesi (< 60 dk tut!) ve postoperatif titreme (> 36,5 °C aktif ısıt!) akut rabdomiyoliz ve miyoglobinüri yapar. GNE miyopatisinde nöraksiyel blok veya büyük cerrahi öncesi trombosit sayısını (nadir trombositopeni!) doğrula. MATR3 (VCPDM) hastasında ses kısıklığı/disfaji varsa pre-op vokal kord değerlendirmesi, küçük kaflı ETT, aspirasyon önlemi ve ekstübasyon sonrası stridor/kaf kaçak izlemi şarttır!',
    },
    {
      number: 5,
      title: 'Düşük Ayak / Tendon Cerrahisinde Rejyonal Blok Öncesi Bazal Nörolojik Defisiti Belgele',
      content:
        'Distal miyopati hastaları sıklıkla düşük ayak için tendon transferi, ayak bileği artrodezi veya el cerrahisine gelir. Periferik sinir bloğu ve nöraksiyel anestezi genel olarak güvenlidir (GNE trombositopenisi ve KMP/antikoagülan kontrolüyle!); ancak mevcut düşük ayak ve distal motor/duyu kaybı işlem öncesi ayrıntılı yazılı olarak kayıt altına alınmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Nöromusküler İzlem (Ters TOF Kuralı)',
      direction: 'up',
      target: 'Süksinilkolin ✕ · Bazal TOF zorunlu (el atrofikse yüz kası!) · TOFR ≥ 0,95 (Sugammadeks)',
      rationale:
        'Atrofik el kasından alınan TOF hatalı derin blok gösterir; Sugammadeks hem rezidüel bloğu hem Neostigmin AV bloğunu önler.',
    },
    {
      parameter: 'Kardiyak İletim ve KMP (DES · MYH7 · FLNC · LDB3 · TTN)',
      direction: 'avoid_swing',
      target: 'OAB ≥ 65 mmHg · Sinüs ritmi · PR > 200 / QRS > 120’de yapışık pacing/defibrilatör pedleri',
      rationale:
        'Miyofibriler ve sarkomerik distal miyopatilerde sessiz KMP ve ani tam AV blok/VT-VF gelişebilir.',
    },
    {
      parameter: 'Rabdomiyoliz Koruması (Özellikle Miyoshi / DYSF)',
      direction: 'stable',
      target: 'Kor ısı > 36,5 °C (titreme ✕!) · Turnike < 60 dk · K⁺ < 5,0 · Yeterli diürez',
      rationale:
        'Sarkolemma onarım kusuru (Disferlin eksikliği) nedeniyle iskemi ve titreme hızla rabdomiyoliz ve miyoglobinüri yapar.',
    },
    {
      parameter: 'Hava Yolu ve Solunum (MATR3 Vokal Kord / DES Diyafram)',
      direction: 'up',
      target: 'MATR3’te kaf kaçak testi + stridor izlemi · DES/MYH7 FVC < %50 ise yarı oturur + NIV',
      rationale:
        'Vokal kord parezisinde ekstübasyon ödemi ani üst hava yolu tıkanıklığına; diyafram tutulumu ise hiperkapnik yetmezliğe yol açar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Tüm Distal Miyopatilerde Mutlak Kontrendikasyon',
        detail:
          'Yüksek bazal CK (Miyoshi) ve ekstrajonksiyonel AChR up-regülasyonu nedeniyle ani hiperkalemik arrest ve masif rabdomiyoliz oluşturur.',
        alternative: 'NMB’siz saf TIVA veya RSI gerekirse düşük–orta doz Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Volatil İnhalasyon Ajanları — Miyoshi (Yüksek CK), Desmin/Titin/RYR1 Şüphesi veya Bilinmeyen Alt Tipte',
        detail:
          'AIR (rabdomiyoliz/hiperkalemi) veya nadir RYR1 miyopati karışıklığına karşı volatilsiz cihaz + saf TIVA en güvenli yaklaşımdır.',
        alternative: 'Aktif karbon filtreli volatilsiz cihazda saf TIVA veya uygun cerrahide rejyonal anestezi.',
      },
      {
        agent: 'Neostigmin (DES / MYH7 / FLNC / LDB3 Kardiyak İletim Bloğu Olan Alt Tiplerde)',
        detail:
          'Subklinik His–Purkinje fibrozisi zemininde ağır bradikardi ve tam AV bloğu tetikleyebilir.',
        alternative: 'Roküronyum kullanıldıysa Sugammadeks ile döndürme (TOFR ≥ 0,95).',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'İleri distal/jeneralize güçsüzlükte duyarlılık artabilir; el kasları atrofikse adductor pollicis TOF’u yanıltır → mümkünse NMB’siz veya düşük doz Roküronyum + korunmuş kastan bazal TOF + Sugammadeks!',
      },
      {
        agent: 'Nöraksiyel Anestezi (GNE Trombositopenisi veya KMP Antikoagülasyonu Varsa)',
        detail:
          'GNE miyopatisinde nadir trombositopeni ve KMP’de antikoagülan kullanımı dışlanmadan nöraksiyel girişim yapılmaz; mevcut düşük ayak/motor defisit mutlaka önceden kaydedilir.',
      },
      {
        agent: 'Uzun Süreli Yüksek Doz Propofol İnfüzyonu (> 4 mg/kg/sa veya > 4–6 saat)',
        detail:
          'PRIS (laktik asidoz, rabdomiyoliz, kardiyak depresyon) riskine karşı Remifentanil + Deksmedetomidin ile Propofol dozunu düşür ve seri K⁺/laktat izle.',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları veya (Trombosit/Koagülasyon/LVEF Uygunsa) Nöraksiyel Anestezi',
        detail:
          'Ayak bileği/tendon transferi ve el cerrahilerinde genel anestezi, NMB ve hava yolu riskini ortadan kaldırır (bazal nörolojik kayıt zorunlu!).',
      },
      {
        agent: 'Kardiyostabil Saf TIVA (Etomidat / Tasarruflu Propofol + Remifentanil ± Deksmedetomidin)',
        detail:
          'Sıfır volatil, sıfır AIR/MH riski, düşük titreme ve hızlı uyanma sağlar.',
      },
      {
        agent: 'Düşük Doz Roküronyum + Korunmuş Kastan TOF + Sugammadeks (NMB Zorunluysa)',
        detail:
          'Hem rezidüel güçsüzlüğü hem de Neostigmin kaynaklı AV blok riskini önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kardiyomiyopati & Aritmi İlaçları (Beta-Bloker, ACEi / ARB / ARNI — DES / MYH7 / FLNC / TTN)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi / ANTİKOAGÜLANI KARDİYOLOJİYLE PLANLA',
        timing: 'Beta-bloker ameliyat sabahı kesilmez; ICD/pacemaker varsa CIED kontrolü tamamlanır.',
        rationale: 'Malign aritmi ve kalp yetmezliği alevlenmesini önler.',
      },
      {
        drugClass: 'Ev Tipi NIV / BiPAP (Diyafram Tutulumlu DES / MYH7 / İleri GNE’de)',
        action: 'continue',
        actionLabel: 'HASTANEYE GETİR — POST-OP ERKEN KULLAN',
        timing: 'Derlenme odasından itibaren hastanın kendi maskesiyle solunum desteği sağlanır.',
        rationale: 'Postoperatif hiperkapni ve atelektaziyi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'DES, MYH7, FLNC, LDB3, TTN veya Alt Tipi Bilinmeyen Distal Miyopatide Güncel EKG ve EKO Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYAK TARAMAYI TAMAMLA',
      detail:
        'Sessiz dilate/hipertrofik KMP ve ilerleyici AV blok dışlanmadan elektif indüksiyon yapılmaz.',
    },
    {
      condition: 'MATR3 (VCPDM) Alt Tipinde Yeni/Ağır Ses Kısıklığı, Stridor veya Disfaji Olup KBB Değerlendirmesinin Bulunmaması',
      decision: 'defer',
      decisionLabel: 'PRE-OP VOKAL KORD DEĞERLENDİRMESİNE DEK ERTELE',
      detail:
        'İki taraflı vokal kord parezisinde kontrolsüz entübasyon/ekstübasyon ani hava yolu tıkanıklığı yapar.',
    },
    {
      condition: 'GNE Miyopatisinde Nöraksiyel / Majör Cerrahi Öncesi Güncel Trombosit Sayısının Görülmemiş Olması',
      decision: 'defer',
      decisionLabel: 'HEMOGRAM / TROMBOSİT KONTROLÜNE DEK ERTELE',
      detail:
        'GNE’de eşlik edebilen hafif–orta trombositopeni nöraksiyel hematom riskini etkiler.',
    },
    {
      condition: 'Alt Tipi Bilinen veya Tam Taranmış (EKG/EKO/FVC/Trombosit), Rejyonal/Saf TIVA Planlı Stabil Distal Miyopati',
      decision: 'proceed',
      decisionLabel: 'TERS TOF, KISA TURNİKE VE SÜKSİNİLKOLİNSİZ PROTOKOLLE DEVAM',
      detail:
        'Bazal motor kayıt, aktif ısıtma ve alt tipe uygun kardiyopulmoner izlemle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Genetik alt tipi (Miyoshi DYSF, GNE/Nonaka, Welander, Udd/TTN, Laing/MYH7, Desminopati/DES, FLNC, LDB3, MATR3?) mutlaka öğren; bilinmiyorsa yüksek risk şemsiyesini seç.',
        'El intrinsik kasları ve ayak bileği/düşük ayak kas gücünü ayrıntılı muayene edip yazılı kaydet (hem ters TOF yerleşimi hem rejyonal blok medikolegal kaydı için!).',
        'Kardiyak belirtileri (çarpıntı, senkop, dispne, ICD/pacemaker), solunum belirtilerini (ortopne, sabah baş ağrısı — DES/MYH7 diyafram!) ve ses kısıklığı/disfajiyi (MATR3 vokal kord!) sorgula.',
        'Miyoshi’de efor sonrası kas ağrısı/koyu idrar ataklarını, GNE’de kolay morarma/kanama öyküsünü sor.',
      ],
      diagnosticsAndLabs: [
        '12 Derivasyonlu EKG (tüm alt tiplerde) + Transtorasik EKO (DES, MYH7, FLNC, LDB3, TTN ve bilinmeyen tüm distal miyopatilerde zorunlu; aritmi/iletim gecikmesinde 24 saat Holter!).',
        'SFT (oturur + supin FVC) ve oda havası SpO₂: DES, MYH7, ileri GNE, MATR3 ve solunum semptomlu olgularda.',
        'MATR3 (VCPDM) ve ses kısıklığı varsa: Preoperatif KBB fleksibl nazofaringolaringoskopi (vokal kord açıklığı!).',
        'Laboratuvar: Bazal serum K⁺, bazal CK (Miyoshi’de çok yüksek — referans!), hemogram/trombosit (GNE!), koagülasyon ve kreatinin.',
      ],
      optimizationAndConsults: [
        'DES/MYH7/FLNC/TTN alt tiplerinde kardiyoloji (CIED/pacing planı!) ve FVC < %50 ise göğüs hastalıkları/YBÜ koordinasyonu.',
        'Miyoshi, DES/TTN veya bilinmeyen alt tipte anestezi cihazı volatilsiz (aktif karbon filtresi) hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Ayak Bileği / Tendon Transferi / El / Alt Ekstremite Cerrahisi): USG eşliğinde periferik sinir bloğu veya (GNE trombositopenisi ve KMP/antikoagülan dışlandıysa!) nöraksiyel anestezi + hafif sedasyon.',
        'Genel Anestezi Gerektiğinde: Süksinilkolin ✕; Miyoshi/DES/TTN veya bilinmeyen alt tipte volatilsiz cihazda kardiyostabil saf TIVA (mümkünse NMB’siz; zorunluysa düşük doz Roküronyum + Sugammadeks).',
      ],
      monitoringAndAccess: [
        'Ters TOF Kuralı: NMB planlanıyorsa indüksiyon öncesi bazal TOF kontrolü yap — el intrinsik kasları atrofikse elektrotları korunmuş corrugator supercilii / orbicularis oculi’ye yerleştir!',
        'DES/MYH7/FLNC/TTN’de (PR > 200 / QRS > 120 veya KMP varsa) indüksiyon öncesi invaziv arter + 5 derivasyonlu EKG + yapışık transkutanöz pacing / defibrilatör pedleri!',
        'Aktif ısıtma + sürekli kor vücut ısısı (> 36,5 °C); Miyoshi’de turnike süresi saati ve büyük vakada idrar sondası (koyu idrar alarmı!).',
      ],
      airwayManagement: [
        'Çoğu distal miyopatide hava yolu normaldir; ancak MATR3 (vokal kord parezisi + disfaji!) varsa video laringoskopi, normalden 0,5–1 numara küçük kaflı ETT, aspirasyon önlemi (Süksinilkolin ✕!) ve ekstübasyon öncesi kaf kaçak testi şarttır!',
      ],
      inductionAndMaintenance: [
        'Dilate/hipertrofik KMP varsa kardiyostabil indüksiyon (Etomidat veya yavaş titre Propofol + Remifentanil); uzun TIVA’da Propofol < 4 mg/kg/sa tut (PRIS önleme!).',
        'Miyoshi (DYSF) hastasında ekstremite turnikesini mümkünse kullanma; zorunluysa < 60 dk tut ve turnike açılırken K⁺, laktat ve EKG’yi yakından izle!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni).',
        'Pozisyonlama: Düşük ayak ve peroneal/ulnar sinir bası noktaları (fibula başı, kubital tünel!) özenle yastıklanır — mevcut distal zayıflık üzerine ek kompresyon nöropatisi eklenmemelidir!',
        'Sıvı Yönetimi: Övolemi (Miyoshi’de rabdomiyoliz böbrek koruması için hipovolemiden kaçın; KMP’de aşırı sıvı yükleme).',
      ],
      emergenceAndExtubation: [
        'Normotermik (> 36,5 °C), titremesiz, korunmuş kastan doğrulanmış TOFR ≥ 0,95 (Sugammadeks ile — DES/MYH7’de Neostigmin ✕!) iken ekstübe et.',
        'MATR3’te ekstübasyon öncesi kaf kaçak testi + nebülize Adrenalin/IV Deksametazon hazır; DES/MYH7 FVC < %50 ise yarı oturur pozisyonda doğrudan NIV’e ekstübasyon!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'KMP/iletim bloğu olan (DES, MYH7, FLNC, LDB3, TTN), vokal kord parezili (MATR3 — ilk 24 saat stridor izlemi!) veya uzun turnike/TIVA uygulanmış Miyoshi hastaları en az 24 saat telemetri / ara YBÜ / YBÜ’de izlenir.',
        'Miyoshi’de ilk 24–48 saat idrar rengi (miyoglobinüri!), K⁺ ve CK takip edilir.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-koruyucu analjezi: Parasetamol + uygun rejyonal blok/infiltrasyon + (KMP/böbrek/trombosit uygunsa) NSAİİ; diyafram tutulumlu DES/MYH7’de aşırı opioidden kaçın.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kardiyak ilaçlar ve ev NIV desteği en erken güvenli fırsatta sürdürülür; düşük ayak/el cerrahisi sonrası bazal muayeneyle karşılaştırmalı nörolojik kontrol yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'dd-reverse-tof-pitfall',
      title: 'Ters TOF Monitörizasyonu Tuzağı — FSHD vs Distal Miyopati Karşılaştırması',
      badge: 'Anestezi İncisi',
      tone: 'rose',
      items: [
        'FSHD’de Ne Oluyordu?: Yüz kasları (orbicularis oculi) tutulu olduğu için yüzden TOF ölçmek hatalıydı → adductor pollicis seçiliyordu.',
        'Distal Miyopatide Tam Tersi!: Welander, GNE, Laing ve ileri Miyoshi’de el intrinsik kasları (adductor pollicis) ağır atrofik olabilir → ulnar sinir TOF yanıtı indüksiyondan önce bile zayıf/yok çıkıp yanlış derin blok izlenimi verir!',
        'Altın Çözüm: NMB kullanılacaksa indüksiyon öncesi mutlaka bazal TOF al; el kası atrofikse korunmuş corrugator supercilii / orbicularis oculi’yi izle veya NMB’siz teknik + Sugammadeks seç!',
      ],
    },
    {
      id: 'dd-subtype-map',
      title: 'Distal Miyopati Genetik Alt Tip Haritası (Klinik Hızlı Referans)',
      badge: 'Alt Tip Rehberi',
      tone: 'indigo',
      items: [
        'Miyoshi (DYSF · LGMDR2 ile Allelik): Posterior baldır atrofisi, çok yüksek CK (10.000–50.000 U/L), turnike/titreme rabdomiyolizi!',
        'GNE / Nonaka (Kuadriseps Koruyan): Düşük ayak, kalp genellikle sağlam, nadir hafif–orta trombositopeni (nöraksiyel öncesi hemogram!).',
        'Welander (TIA1) & Heterozigot Udd (TTN): Geç başlangıçlı izole el parmak ekstansör / tibial güçsüzlük, kalp ve solunum genellikle normal.',
        'Desminopati (DES) · Laing (MYH7) · Filaminopati (FLNC) · Zaspopati (LDB3) · Homozigot TTN: Dilate/hipertrofik KMP, tam AV blok, malign VT/VF ve (DES/MYH7) erken diyafram yetmezliği!',
        'MATR3 (VCPDM — Vokal Kord & Faringeal): Ses kısıklığı, vokal kord parezisi, ekstübasyon stridoru ve ağır disfaji/aspirasyon!',
      ],
    },
    {
      id: 'dd-cardiac-diaphragm',
      title: 'Kardiyak & Diyafram Riski Yüksek Alt Tipler (DES / MYH7 / FLNC / TTN)',
      badge: 'Kardiyopulmoner',
      tone: 'amber',
      items: [
        'Kardiyak Tarama: Güncel 12 derivasyonlu EKG + Transtorasik EKO (+ şüphede Holter) zorunludur; PR > 200 ms veya QRS > 120 ms ise indüksiyon öncesi yapışık transkutanöz pacing / defibrilatör pedleri takılır.',
        'Neostigmin Yasağı: İletim bloğu taşıyan bu alt tiplerde Neostigmin tam AV blok tetikleyebileceğinden NMB döndürmede mutlaka Sugammadeks seçilir.',
        'Diyafram Koruması: DES ve MYH7’de oturur + supin FVC kontrol edilir; FVC < %50 ise doğrudan NIV’e ekstübasyon ve YBÜ planlanır.',
      ],
    },
    {
      id: 'dd-footdrop-tourniquet-regional',
      title: 'Düşük Ayak / Tendon Cerrahisi, Miyoshi Turnikesi ve Rejyonal Blok Kaydı',
      badge: 'Ortopedi & Rejyonal',
      tone: 'sky',
      items: [
        'En Sık Cerrahiler: Düşük ayak için posterior tibial tendon transferi, ayak bileği artrodezi ve el tendon cerrahileri.',
        'Miyoshi Turnike Kuralı: Yüksek bazal CK nedeniyle uzun turnike iskemisi akut rabdomiyoliz ve hiperkalemi başlatabilir → mümkünse turnikesiz veya < 60 dk + aktif ısıtma + post-op idrar rengi/K⁺/CK takibi.',
        'Medikolegal Blok Kaydı: Rejyonal anestezi (popliteal/siyatik/aksiller/nöraksiyel) güvenle yapılabilir ancak işlem öncesi mevcut peroneal/ulnar motor güçsüzlüğü ve duyu muayenesi eksiksiz belgelenmeli, peroneal sinir (fibula başı) basıdan korunmalıdır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Hiperkalemik Rabdomiyoliz (Miyoshi / Süksinilkolin) veya DES / MYH7 Tam AV Blok & Malign Aritmi',
    subtitle: 'Turnike Açılımı / Tetikleyici Sonrası Geniş QRS · Koyu İdrar — veya Ani Tam AV Blok / VT-VF',
    triggers: [
      'Yanlışlıkla Süksinilkolin verilmesi, volatil maruziyeti veya Miyoshi’de uzun ekstremite turnikesi açılımı (reperfüzyon hiperkalemisi/rabdomiyoliz!)',
      'Desminopati (DES), Laing (MYH7), FLNC veya TTN zemininde ani tam AV blok / malign VT-VF',
      'MATR3 (VCPDM) alt tipinde ekstübasyon sonrası ani bilateral vokal kord parezisi stridoru',
    ],
    recognition: [
      'Hiperkalemik Rabdomiyoliz (AIR/Miyoshi): Sivri T, geniş QRS, VF/asistoli, acil AKG’de K⁺ > 6,5–8,0 mEq/L, laktik asidoz ve koyu kola rengi idrar!',
      'Kardiyak İletim / Aritmi Krizi: Normal K⁺ ile ani tam AV blok (< 30/dk kaçış / asistoli) veya polimorfik/monomorfik VT-VF.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ KES VE KPR / DEFİBRİLASYON BAŞLAT: Volatil varsa kapat, FiO₂ %100 temiz devreye geç; VT/VF’de gecikmeden defibrilasyon uygula!',
      '2. ACİL KAN GAZINDA HİPERKALEMİ (K⁺ > 6,0 / GENİŞ QRS) VARSA: IV Kalsiyum Klorür %10 1–2 g (veya Kalsiyum Glukonat %10 30 mL) yavaş puşe + 10 Ü Regüler İnsülin + %50 Dekstroz 50 mL IV + Sodyum Bikarbonat 50–100 mEq IV + nebülize Salbutamol + hiperventilasyon + yüksek hacimli potasyumsuz sıvı/diürez!',
      '3. DES / MYH7 ANİ TAM AV BLOK / ASİSTOLİDE: Önceden yapışık pedlerle DERHAL TRANSKUTANÖZ PACİNG başlat, gerekirse KPR + Adrenalin/İzoproterenol ve acil geçici transvenöz pacemaker için kardiyolojiyi çağır!',
      '4. MATR3 EKSTÜBASYON SONRASI STRİDORDA: %100 O₂ + CPAP + nebülize Adrenalin + IV Deksametazon 8 mg; yanıt yoksa hızla küçük kaflı ETT ile atravmatik reentübasyon (Süksinilkolin ✕) ve KBB değerlendirmesi!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / VF Arrest Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Genetik alt tip (Miyoshi DYSF, GNE, Welander, Udd/TTN, Laing/MYH7, DES, FLNC, LDB3, MATR3?) öğrenildi; bilinmiyorsa yüksek risk şemsiyesi seçildi.',
    'Süksinilkolin KESİNLİKLE yasaklandı; Miyoshi / DES / TTN veya bilinmeyen alt tipte volatilsiz cihaz + saf TIVA (veya rejyonal) hazırlandı.',
    'Ters TOF kuralı uygulandı: İndüksiyon öncesi bazal kontrol alındı; el kasları atrofikse korunmuş yüz kası (corrugator supercilii) veya NMB’siz teknik seçildi.',
    'DES / MYH7 / FLNC / LDB3 / TTN (veya bilinmeyen alt tip) için güncel EKG + EKO görüldü; iletim gecikmesinde yapışık pacing/defibrilatör pedleri takıldı (Neostigmin ✕, Sugammadeks!).',
    'GNE’de trombosit sayısı, MATR3’te vokal kord/aspirasyon durumu, Miyoshi’de kısa turnike (< 60 dk) + aktif ısıtma (> 36,5 °C) kontrol edildi.',
    'Rejyonal blok / tendon cerrahisi öncesi mevcut düşük ayak ve distal motor/duyu defisiti yazılı olarak belgelendi; fibula başı/ulnar sinir yastıklandı.',
  ],
  contextualLinks: [
    {
      label: 'Limb-Girdle Musküler Distrofi — LGMD (Miyoshi / Disferlinopati Ortak Gen)',
      href: '#arac=comorbidities&sub=limb-girdle-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Fasiyoskapulohumeral MD — FSHD (Ters TOF & Düşük Ayak Karşılaştırması)',
      href: '#arac=comorbidities&sub=facioscapulohumeral-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Miyotonik Distrofi — DM1 / DM2 (Distal Güçsüzlük & İletim Bloğu Ayrımı)',
      href: '#arac=comorbidities&sub=myotonic-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD (DES / MYH7 İletim Bloğu Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Kardiyak Risk Değerlendirmesi',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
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
        'Narayanaswami P, Weiss M, Selcen D, et al. Evidence-based guideline summary: Diagnosis and treatment of limb-girdle and distal dystrophies (AAN). Neurology. 2014;83(16):1453-1463.',
      type: 'guideline',
      note: 'Distal miyopatilerde alt tipe özgü kardiyak (DES, MYH7, FLNC, LDB3, TTN), solunumsal ve çoklu disiplinli takip temel kılavuzu.',
    },
    {
      citation:
        'Udd B. Distal myopathies — new genetic entities expand diagnostic challenge. Neuromuscul Disord. 2012;22(1):5-12 & Savarese M, Sarparanta J, Vihola A, et al. Distal myopathies (Handb Clin Neurol / Orphanet ORPHA:599).',
      type: 'orphan',
      note: 'Miyoshi (DYSF), GNE (trombositopeni), Welander, Udd (TTN), Laing (MYH7), Desminopati ve MATR3 (vokal kord/faringeal) klinik-genetik profili.',
    },
    {
      citation:
        'Feingold B, Mahle WT, Auerbach S, et al. Management of Cardiac Involvement Associated With Neuromuscular Diseases (AHA Scientific Statement). Circulation. 2017;136(13):e200-e231.',
      type: 'guideline',
      note: 'Desminopati, Filaminopati, MYH7 ve Titinopatide dilate/hipertrofik KMP, tam AV blok ve ani kardiyak ölüm taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Distal Myopathies, Neuromuscular Monitoring & Myopathies.',
      type: 'textbook',
      note: 'Süksinilkolin yasağı, distrofik el kasında TOF yerleşimi, turnike rabdomiyolizi ve rejyonal anestezi medikolegal ilkeleri.',
    },
  ],
};
