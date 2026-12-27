import { ComorbidityDefinition } from '../../types/comorbidities';

export const duchenneMuscularDystrophy: ComorbidityDefinition = {
  id: 'duchenne-muscular-dystrophy',
  name: 'Duchenne Musküler Distrofi (DMD · ORPHA:98896)',
  englishName:
    'Duchenne Muscular Dystrophy (DMD / Becker MD Context · ORPHA:98896) — Zero-Volatile / Zero-Succinylcholine TIVA, Anesthesia-Induced Rhabdomyolysis (AIR), Silent Cardiomyopathy & Extubation to NIV',
  shortCode: 'Duchenne MD (DMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:98896',
  aliases: [
    'Duchenne Musküler Distrofi',
    'Duchenne Muscular Dystrophy',
    'DMD',
    'Becker Musküler Distrofi',
    'BMD',
    'Distrofinopati',
    'ORPHA:98896',
    'Anestezi İlişkili Rabdomiyoliz',
    'AIR',
    'Volatilsiz Anestezi',
    'TIVA',
    'Deflazakort',
    'CoughAssist',
    'Dilate Kardiyomiyopati',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:98896) · Distrofinopati · Sıfır Volatil + Sıfır Süksinilkolin = SAF TIVA!', tone: 'rose' },
    { label: 'AIR (Anestezi İlişkili Rabdomiyoliz & Hiperkalemik Arrest!) — Gerçek RYR1 MH Değildir!', tone: 'indigo' },
    { label: 'Sessiz Dilate Kardiyomiyopati (EKO Şart!) · Artmış Kanama (TXA!) · Stres Doz Steroid', tone: 'amber' },
    { label: 'FVC < %30–50 · PCF < 270/160 → Doğrudan NIV’e Ekstübasyon · Birnkrant 2018 · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Birnkrant et al. DMD Care Considerations (Lancet Neurol 2018) · OrphanAnesthesia (ORPHA:98896) · ATS/ACCP · Stoelting’s 8e',
  summary:
    'Duchenne Musküler Distrofi (DMD; ORPHA:98896), X’e bağlı resesif distrofin gen mutasyonu sonucu iskelet kası, kalp kası ve düz kas membranlarının (sarkolemma) kırılganlaştığı, ilerleyici kas yıkımı (yüksek bazal CK), dilate kardiyomiyopati, skolyoz ve restriktif solunum yetmezliğiyle seyreden en sık pediatrik musküler distrofidir (daha hafif allelik formu Becker MD; taşıyıcı kadınlarda dahi %10–20 kardiyomiyopati riski!). Perioperatif yönetimin altı mutlak kuralı vardır: (1) Süksinilkolin ve TÜM volatil inhalasyon ajanları (Sevofluran, Desfluran, İzofluran, Halotan) KESİNLİKLE YASAKTIR — gerçek RYR1 Malign Hipertermisi değil, ölümcül hiperkalemik arrest yapan Anestezi İlişkili Rabdomiyoliz (AIR) tetiklerler → anestezi cihazı volatilsiz hazırlanır ve saf TIVA (Propofol + Remifentanil) uygulanır; (2) Tekerlekli sandalyede asemptomatik seyreden sessiz dilate kardiyomiyopati (pre-op güncel EKO + EKG zorunlu!); (3) Birnkrant solunum eşikleri (FVC < %50 [kritik < %30], öksürük zirve akımı PCF < 270 L/dk [kritik < 160 L/dk]) → doğrudan NIV’e ekstübasyon (extubation to NIV) + CoughAssist (MI-E); (4) Düz kas distrofin eksikliğine bağlı artmış cerrahi kanama (TXA + kan hazırlığı); (5) Kronik Deflazakort / Prednizolon kullanımında stres doz IV Hidrokortizon ve osteoporoz/yağ embolisi uyanıklığı; (6) Mümkünse NMB’siz teknik (zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks) ve makroglossi/gastroparezi hava yolu güvenliğidir.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN ✕, TÜM VOLATİLLER ✕ (AIR!), VOLATİLSİZ CİHAZ + SAF TIVA, EKO VE NIV',
    message:
      '1) SÜKSİNİLKOLİN VE TÜM VOLATİL İNHALASYON AJANLARI (SEVOFLURAN, DESFLURAN, İZOFLURAN, HALOTAN) KESİNLİKLE YASAKTIR! KISA MARUZİYETTE BİLE ANESTEZİ İLİŞKİLİ RABDOMİYOLİZ (AIR), MASİF HİPERKALEMİ (K⁺ > 8 mEq/L) VE ANİ KARDİYAK ARREST YAPARLAR! ANESTEZİ CİHAZINI VOLATİLSİZ HAZIRLA (VAPORİZATÖRLERİ ÇIKAR, TEMİZ DEVRE + AKTİF KARBON FİLTRESİ / YIKAMA) VE SAF TIVA UYGULA! 2) AIR GERÇEK RYR1 MALİGN HİPERTERMİSİ DEĞİLDİR — KRİZDE ASIL ÖLDÜRÜCÜ OLAN HİPERKALEMİDİR: DANTROLEN DEĞİL, DERHAL IV KALSİYUM KLORÜR + İNSÜLİN/DEKSTROZ + BİKARBONAT + SALBUTAMOL + YÜKSEK HACİMLİ SIVI BAŞLA! 3) TEKERLEKLİ SANDALYEDE ASEMPTOMATİK SEYREDEN DİLATE KARDİYOMİYOPATİ SIKTIR → PRE-OP GÜNCEL EKO + EKG OLMADAN İNDÜKLEME! 4) FVC < %50 VEYA PCF < 270 L/dk İSE DOĞRUDAN NIV’E EKSTÜBASYON + COUGHASSİST (MI-E) PLANLA; KÖR YÜKSEK O₂ İLE CO₂ NARKOZUNDAN KAÇIN! 5) KRONİK DEFLAZAKORT / PREDNİZOLONDA STRES DOZ IV HİDROKORTİZON VER!',
  },
  cockpitHighlights: [
    {
      label: 'Sıfır Volatil · Sıfır Süks',
      value: 'SAF TIVA · Volatilsiz Cihaz',
      detail: 'Süksinilkolin ✕ · Sevofluran/Desfluran/İzofluran ✕ (AIR & hiperkalemik arrest!) · Aktif karbon filtresi!',
      tone: 'rose',
    },
    {
      label: 'Sessiz Kardiyomiyopati',
      value: 'Pre-Op EKO + EKG Zorunlu!',
      detail: 'Tekerlekli sandalyede LVEF < %35 asemptomatik olabilir! V1 uzun R / inferolateral derin Q · ACEi/BB devam.',
      tone: 'amber',
    },
    {
      label: 'Solunum & NIV Eşikleri',
      value: 'FVC < %30–50 · PCF < 270',
      detail: 'PCF < 160 L/dk ise sekresyon atılamaz → doğrudan NIV’e ekstübasyon + MI-E (CoughAssist) + YBÜ!',
      tone: 'indigo',
    },
    {
      label: 'Kanama, Steroid & NMB',
      value: 'TXA · Stres Steroid · TOF',
      detail: 'Düz kas kusuru → aşırı kanama! Deflazakort’ta stres Hidrokortizon! NMB’siz veya düşük Roküronyum + Sugammadeks.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Distrofin Eksikliği ve Sarkolemma Kırılganlığı: DMD genindeki çerçeve kayması mutasyonları distrofin proteininin tamamen yokluğuna yol açar (Becker MD’de kısmen işlevsel distrofin vardır; taşıyıcı kadınlarda ise X-inaktivasyonuna bağlı %10–20 subklinik kardiyomiyopati görülebilir). Distrofinsiz kas hücre zarı mekanik ve farmakolojik strese karşı aşırı kırılgandır; bazal kreatin kinaz (CK) 5.000–50.000 U/L düzeyindedir.',
    'Anestezi İlişkili Rabdomiyoliz (AIR) vs Malign Hipertermi (MH): DMD gerçek bir RYR1/CACNA1S Malign Hipertermi sendromu DEĞİLDİR! Ancak hem Süksinilkolin hem de tüm volatil anestezikler kırılgan distrofin-eksik sarkolemmada akut kalsiyum akışı, yaygın miyonekroz, miyoglobinüri ve saniyeler–dakikalar içinde ölümcül hiperkalemik kardiyak arrest (AIR) tetikler. Bu nedenle volatil maruziyetine karşı cihaz hazırlığı MH’deki gibi volatilsiz yapılır, ancak kriz anında birincil hayat kurtarıcı tedavi Dantrolen değil agresif hiperkalemi resüsitasyonudur!',
    'Sessiz Dilate Kardiyomiyopati (DKMP) ve Artmış Cerrahi Kanama: 18 yaşına ulaşan DMD hastalarının > %90’ında miyokart fibrozisi ve dilate KMP bulunur; ancak non-ambulatuvar hasta efor yapmadığı için ileri sol ventrikül disfonksiyonu tamamen gizli kalır. Ayrıca damar duvarı düz kaslarındaki distrofin eksikliği vazokonstriksiyon yanıtını zayıflatarak özellikle skolyoz/posterior spinal füzyon cerrahisinde beklenenden çok daha fazla kan kaybına yol açar.',
    'İlerleyici Restriktif Solunum Yetmezliği, Makroglossi ve Gastroparezi: Solunum kaslarının zayıflaması ve kifoskolyoz FVC’yi ve öksürük gücünü (PCF) ilerleyici biçimde düşürür; uyku hipoventilasyonu ve kronik hiperkapni gelişir. Dil kasındaki psödohipertrofi (makroglossi) + masseter fibrozisi zor entübasyon yaparken, GİS düz kas tutulumu gastroparezi ve kronik kabızlık (dolu mide / aspirasyon riski!) oluşturur.',
  ],
  severityClassification: {
    title: 'DMD Klinik Yaşam Evreleri (Birnkrant 2018) ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'Evre 1 — Erken Ambulatuvar (2–7 Yaş)',
        criteria:
          'Yürüyebiliyor, FVC ve EKO genellikle normal; yüksek bazal CK (bazen henüz tanı konmamış erkek çocuk!)',
        anestheticImplication:
          'Solunum ve kalp normal görünse bile SÜKSİNİLKOLİN VE TÜM VOLATİLLER %100 YASAKTIR! En tehlikeli tuzak tanısız erkek çocukta indüksiyon sırasında beklenmedik AIR/hiperkalemik arresttir — saf TIVA + volatilsiz makine!',
      },
      {
        stage: 'Evre 2 — Geç Ambulatuvar (7–12 Yaş)',
        criteria:
          'Proksimal kas güçsüzlüğü, Gowers bulgusu, kronik Deflazakort / Prednizolon tedavisi, erken EKG/EKO bulguları',
        anestheticImplication:
          'Saf TIVA + volatilsiz cihaz; kronik steroidde stres doz IV Hidrokortizon; steroid kaynaklı osteoporozda atravmatik pozisyonlama (kırık / yağ embolisi önleme!); bazal EKO + EKG zorunlu!',
      },
      {
        stage: 'Evre 3 — Erken Non-Ambulatuvar (10–15 Yaş · Skolyoz / Spinal Füzyon Dönemi)',
        criteria:
          'Tekerlekli sandalye bağımlı, progresif kifoskolyoz, FVC %30–60, gizli kardiyomiyopati başlangıcı',
        anestheticImplication:
          'YÜKSEK KANAMA, KARDİYOMİYOPATİ VE SOLUNUM RİSKİ! Saf TIVA (SSEP/MEP nöromonitörizasyonla tam uyumlu!), TXA + 2 geniş IV + invaziv arter + cross-match kan, pre-op NIV/CoughAssist eğitimi ve post-op ÇYBÜ / YBÜ!',
      },
      {
        stage: 'Evre 4 — Geç Non-Ambulatuvar / Erişkin (≥ 15–18 Yaş)',
        criteria:
          'FVC < %30, PCF < 160 L/dk, ev tipi NIV/trakeostomi, dilate KMP (LVEF < %40), makroglossi / kısıtlı ağız açma, gastroparezi',
        anestheticImplication:
          'EKSTREM KARDİYOPULMONER RİSK! Günübirlik cerrahi KESİNLİKLE ✕! Pre-op kardiyoloji + göğüs konseyi, invaziv arter, düşük doz inotrop/vazopresör hazırlığı, video laringoskopi, doğrudan NIV’e ekstübasyon + MI-E ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin ve Tüm Volatil Anestezikler Kesinlikle Yasak — Volatilsiz Cihaz + Saf TIVA!',
      content:
        'DMD (ve Becker MD) hastasında Süksinilkolin ile Sevofluran, Desfluran, İzofluran ve Halotan en kısa sürede bile ölümcül Anestezi İlişkili Rabdomiyoliz (AIR) ve hiperkalemik arrest tetikleyebilir! Vaporizatörleri cihazdan çıkar, yeni devre/CO₂ absorbanı tak ve aktif karbon filtresi yerleştir (veya üretici protokolüne göre yüksek akımda yıka). Çocukta damar yolu için topikal EMLA/USG kullan; indüksiyon ve idameyi saf TIVA (Propofol + Remifentanil / Ketamin / Deksmedetomidin) ile yap (uzun yüksek doz Propofol infüzyonunda laktat/pH/PRIS izle!).',
    },
    {
      number: 2,
      title: 'AIR Gerçek Malign Hipertermi Değildir — Krizde Önce Hiperkalemiyi Tedavi Et!',
      content:
        'Volatil/Süksinilkolin maruziyeti sonrası ani geniş QRS, sivri T, VF veya asistoli gelişirse birincil neden akut hiperkalemidir. Dantrolen AIR’de hiperkalemiyi düşürmez → derhal IV Kalsiyum Klorür (veya Kalsiyum Glukonat), İnsülin + Dekstroz, Sodyum Bikarbonat, nebülize Salbutamol, hiperventilasyon ve miyoglobinüriye karşı yüksek hacimli sıvı/diürez başlat; refrakter arrestte ECPR aktive et!',
    },
    {
      number: 3,
      title: 'Her DMD Hastasında Güncel EKO ve 12 Derivasyonlu EKG Olmadan İndüksiyona Başlama',
      content:
        'Tekerlekli sandalyedeki hastada LVEF < %35–40 olsa bile efor dispnesi gelişmez. Preoperatif güncel EKO (LVEF, kapak, RV) ve EKG (V1’de uzun R, inferolateral derin Q, PR/QRS iletim bloğu, taşiaritmi) zorunludur. Kronik ACEi/ARB ve Beta-bloker kardiyomiyopati tedavisini kardiyolojiyle koordine et; indüksiyonda miyokart depresan yüksek Propofol boluslarından kaçın (Etomidat / Ketamin veya yavaş titre Propofol + Remifentanil)!',
    },
    {
      number: 4,
      title: 'Solunum Eşikleri (FVC < %30–50 · PCF < 270 / 160) — Doğrudan NIV’e Ekstübasyon + CoughAssist!',
      content:
        'Birnkrant (Lancet Neurol 2018) kılavuzuna göre FVC < %50 (özellikle < %30) veya öksürük zirve akımı (PCF) < 270 L/dk (kritik < 160 L/dk) olan hastalar ameliyat öncesi NIV (BiPAP) ve Mekanik İnsüflasyon–Eksüflasyon (MI-E / CoughAssist) cihazına alıştırılır. Ameliyat sonrası doğrudan NIV’e ekstübasyon (extubation to NIV) uygulanır; kronik hiperkapnik hastaya NIV olmadan kör yüksek akım O₂ vermek solunum dürtüsünü kesip CO₂ narkozu yapar!',
    },
    {
      number: 5,
      title: 'Düz Kas Kanama Eğilimi (TXA!), Kronik Steroid (Stres Doz) ve Osteoporoz Koruması',
      content:
        'Damar düz kasındaki distrofin eksikliği ve kemik vaskülaritesi özellikle skolyoz cerrahisinde masif kanamaya yol açar → profilaktik Traneksamik Asit (TXA), 2 geniş IV, invaziv arter ve kan ürünleri hazır olmalıdır. Kronik Deflazakort/Prednizolon kullananlarda stres doz IV Hidrokortizon ver; ciddi steroid osteoporozu nedeniyle transfer/pozisyonlamada uzun kemik kırığı ve yağ embolisi sendromundan korun!',
    },
    {
      number: 6,
      title: 'Non-Depolarizan NMB’yi Mümkünse Kullanma — Zorunluysa Düşük Doz Roküronyum + TOF + Sugammadeks',
      content:
        'DMD’de non-depolarizan NMB’lerin etki başlangıcı gecikir ve derlenme süresi belirgin uzar; ayrıca spinal füzyonda SSEP/MEP nöromonitörizasyon için zaten NMB’siz saf TIVA idealdir. NMB zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) kullan; Neostigmin’in kolinerjik yan etkilerinden ve öngörülemez derlenmeden kaçın!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Anestezi Rejimi ve Cihaz Güvenliği (AIR Koruması)',
      direction: 'stable',
      target: 'Süksinilkolin ✕ · Volatil ✕ (0 ppm / aktif karbon filtresi) · Saf TIVA + seri K⁺/laktat',
      rationale:
        'En düşük volatil kontaminasyonu bile kırılgan distrofin-eksik kas zarında rabdomiyoliz ve hiperkalemik arrest riski taşır.',
    },
    {
      parameter: 'Sol Ventrikül Perfüzyonu (Dilate Kardiyomiyopati Varsa)',
      direction: 'stable',
      target: 'OAB yaşa uygun normal (≥ 60–65 mmHg) · Yavaş titre indüksiyon · Övolemi (aşırı yükleme ✕)',
      rationale:
        'Sessiz dilate KMP’de hızlı Propofol bolusu veya aşırı kristalloid ani dekompanse kalp yetmezliği ve şok oluşturur.',
    },
    {
      parameter: 'Ekstübasyon ve Post-Op Oksijenasyon (FVC < %50 / PCF < 270)',
      direction: 'up',
      target: 'Doğrudan NIV’e ekstübasyon + MI-E (CoughAssist) · SpO₂ ≥ %95 (yalnız NIV eşliğinde, kör yüksek O₂ ✕!)',
      rationale:
        'NIV olmadan kör oksijen vermek hiperkapniyi maskeleyip CO₂ narkozu ve solunum arrestine yol açar; sekresyon temizliği MI-E ile sağlanır.',
    },
    {
      parameter: 'Uzun TIVA Güvenliği (PRIS & Rabdomiyoliz İzlemi)',
      direction: 'stable',
      target: 'Propofol < 4 mg/kg/sa (mümkünse Deksmedetomidin/Remifentanil eşlikli) · K⁺ < 5,0 · Laktat < 2',
      rationale:
        'Uzun skolyoz cerrahilerinde yüksek doz Propofol infüzyonu PRIS (laktik asidoz, rabdomiyoliz, kalp yetmezliği) riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Mutlak Kontrendikasyon',
        detail:
          'Distrofin-eksik sarkolemmada ve ekstrajonksiyonel AChR’lerde ani masif potasyum boşalması (K⁺ > 8–10 mEq/L) ile refrakter hiperkalemik kardiyak arrest ve rabdomiyoliz yapar.',
        alternative: 'NMB’siz saf TIVA veya zorunluysa düşük doz Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Tüm Volatil İnhalasyon Anestezikleri (Sevofluran, Desfluran, İzofluran, Halotan) — Mutlak Kontrendikasyon',
        detail:
          'Kısa indüksiyonda bile Anestezi İlişkili Rabdomiyoliz (AIR), akut hiperkalemik arrest, miyoglobinüri ve kardiyak depresyon tetikler!',
        alternative: 'Volatilsiz hazırlanmış cihaz (aktif karbon filtresi) + saf Propofol/Remifentanil/Ketamin/Deksmedetomidin TIVA (veya uygun vakada rejyonal anestezi).',
      },
      {
        agent: 'Kör Yüksek Akımlı Oksijen Monoterapisi (Kronik Hiperkapnik / FVC < %50 Hastada NIV Olmadan)',
        detail:
          'Hipoksik solunum dürtüsünü azaltır, V/Q uyumsuzluğunu artırır ve hiperkapniyi gizleyerek sessiz CO₂ narkozu ile solunum arrestine yol açar.',
        alternative: 'NIV (BiPAP) eşliğinde oksijen desteği + Mekanik İnsüflasyon–Eksüflasyon (CoughAssist) ile sekresyon temizliği.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz / Uzun Süreli Propofol İnfüzyonu (> 4 mg/kg/sa veya > 4–6 saat)',
        detail:
          'Uzun skolyoz/ortopedi vakalarında Propofol İnfüzyon Sendromu (PRIS — laktik asidoz, rabdomiyoliz, kardiyak yetmezlik) riskini artırır → Remifentanil + Deksmedetomidin/Ketamin ekleyerek Propofol dozunu düşür ve seri AKG/laktat/K⁺ izle!',
      },
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Gecikmiş etki başlangıcı ve belirgin uzamış derlenme! Mümkünse hiç verme; zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) kullan.',
      },
      {
        agent: 'Uzun Etkili Opioidler ve Benzodiazepin Premedikasyonu',
        detail:
          'Kısıtlı FVC ve zayıf öksürükte hızlı solunum depresyonu, sekresyon retansiyonu ve reentübasyona yol açar → Remifentanil + multimodal rejyonal/non-opioid analjezi seç!',
      },
      {
        agent: 'Azot Protoksit (N₂O — Pediatrik IV Açma Köprüsü Tartışması)',
        detail:
          'AIR tetiklemez; ancak kardiyomiyopati/pulmoner hipertansiyon varsa miyokart depresyonu ve PVR artışı yapabilir — en temiz yol topikal EMLA/USG ile uyanık IV + saf TIVA’dır.',
      },
    ],
    preferred: [
      {
        agent: 'Saf TIVA — Propofol (Tasarruflu Doz) + Remifentanil ± Deksmedetomidin / Ketamin',
        detail:
          'Sıfır volatil, sıfır AIR riski, SSEP/MEP nöromonitörizasyonla tam uyum ve hızlı, solunum depresyonsuz derlenme sağlar.',
      },
      {
        agent: 'Rejyonal / Nöraksiyel Anestezi (Uygun Ekstremite / Alt Batın Cerrahilerinde)',
        detail:
          'Genel anestezi, NMB ve hava yolu manipülasyonu riskini tamamen ortadan kaldırır (ileri skolyozda USG eşliğinde yaklaşım; frenik sinir bloklarından kaçın!).',
      },
      {
        agent: 'Traneksamik Asit (TXA — Özellikle Skolyoz / Ortopedi Cerrahisinde)',
        detail:
          'Düz kas distrofin eksikliğine bağlı artmış intraoperatif kanamayı ve kan ürünü ihtiyacını anlamlı azaltır.',
      },
      {
        agent: 'Sugammadeks (Eğer Roküronyum Kullanıldıysa)',
        detail:
          'Uzamış blok riskini ortadan kaldırıp TOFR ≥ 0,95 tam derlenmeyi güvenceye alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Kortikosteroidler (Deflazakort · Prednizolon)',
        action: 'stress_dose',
        actionLabel: 'KESME — PERİOPERATİF STRES DOZ IV HİDROKORTİZON VER',
        timing: 'Ameliyat sabahı doz sürdürülür; orta–büyük cerrahilerde indüksiyonda IV Hidrokortizon (pediatrik 2 mg/kg [maks 100 mg], ardından 24–48 sa devam) uygulanır.',
        rationale: 'DMD hastalarının çoğu yıllarca günlük steroid alır; HPA eksen baskılanması ölümcül adrenal kriz riski taşır.',
      },
      {
        drugClass: 'Kardiyomiyopati Tedavisi (ACEi / ARB, Beta-Bloker, MRA / Eplerenon)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi / ARB’Yİ LVEF VE KARDİYOLOJİYLE BİREYSELLEŞTİR',
        timing: 'Beta-bloker ameliyat sabahı kesilmez; ileri kalp yetmezliğinde ACEi/ARB kararı kardiyolojiyle birlikte verilir.',
        rationale: 'Kalp yetmezliği alevlenmesini ve perioperatif taşiaritmiyi önler.',
      },
      {
        drugClass: 'Ev Tipi NIV (BiPAP) ve Mekanik İnsüflasyon–Eksüflasyon (MI-E / CoughAssist)',
        action: 'continue',
        actionLabel: 'MUTLAKA HASTANEYE GETİR — DOĞRUDAN NIV’E EKSTÜBASYON',
        timing: 'Ameliyat günü hastayla birlikte YBÜ’ye getirilir ve ekstübasyon anından itibaren kullanılır.',
        rationale: 'FVC < %50 / PCF < 270 L/dk hastada ekstübasyon başarısızlığını ve trakeostomi ihtiyacını dramatik azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel Transtorasik EKO (Son 6–12 Ay) ve 12 Derivasyonlu EKG’nin Bulunmaması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYAK TARAMAYI TAMAMLA',
      detail:
        'Asemptomatik dilate kardiyomiyopati (LVEF < %35–40) tekerlekli sandalyede tamamen gizli kalır; güncel EKO olmadan indüksiyon yapılmaz.',
    },
    {
      condition: 'FVC < %50 veya PCF < 270 L/dk Olup Pre-Op NIV / CoughAssist Eğitimi ve YBÜ Planının Olmaması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — SOLUNUM HAZIRLIĞINI TAMAMLA',
      detail:
        'Birnkrant 2018 kılavuzuna göre yüksek riskli DMD hastası ameliyat öncesi NIV ve MI-E cihazına alıştırılmalı ve post-op YBÜ/ÇYBÜ yatağı kesinleştirilmelidir.',
    },
    {
      condition: 'Akut Solunum Yolu Enfeksiyonu veya Dekompanse Kalp Yetmezliği',
      decision: 'defer',
      decisionLabel: 'TAM İYİLEŞMEYE DEK ERTELE (EN AZ 4–6 HAFTA)',
      detail:
        'Zayıf öksürük nedeniyle en hafif üst/alt solunum yolu enfeksiyonu post-op ağır pnömoni ve uzamış mekanik ventilasyona dönüşür.',
    },
    {
      condition: 'Volatilsiz Cihaz, Güncel EKO/SFT, Stres Steroid ve Gerekirse NIV/YBÜ Hazır Stabil DMD Hastası',
      decision: 'proceed',
      decisionLabel: 'SAF TIVA VE KARDİYOPULMONER KORUMAYLA DEVAM',
      detail:
        'Sıfır volatil, sıfır Süksinilkolin, TXA ve doğrudan NIV’e ekstübasyon planıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'DMD yaşam evresini (ambulatuvar vs non-ambulatuvar), kronik Deflazakort/Prednizolon süresini, kardiyak ilaçları (ACEi, Beta-bloker, Eplerenon) ve yeni nesil exon-skipping / gen tedavilerini kaydet.',
        'Solunum rezervini değerlendir: Gece baş ağrısı/gündüz uykululuğu (hiperkapni!), ev tipi NIV/BiPAP ve CoughAssist (MI-E) kullanımı, öksürük gücü ve skolyoz derecesi.',
        'Hava yolu ve GİS taraması: Dil psödohipertrofisi (makroglossi), masseter fibrozisine bağlı kısıtlı ağız açma, servikal kısıtlılık ve gastroparezi/kronik kabızlık (aspirasyon riski!).',
        'Ailedeki taşıyıcı kadınlar (anne/kız kardeş) cerrahiye alınacaksa %10–20 oranında subklinik dilate kardiyomiyopati olabileceğini unutma (EKO tara!).',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Kardiyak Tarama: Güncel Transtorasik EKO (LVEF, kapak, RV; gerekirse kardiyak MR öyküsü) ve 12 Derivasyonlu EKG (V1 uzun R, inferolateral Q, taşiaritmi, AV/dal bloğu).',
        'Zorunlu Solunum Tarama (Non-Ambulatuvar veya ≥ 6 Yaş): SFT (FVC % ve L), Öksürük Zirve Akımı (PCF L/dk), MIP/MEP, oda havası SpO₂ ve FVC < %50 ise bazal AKG / venöz CO₂.',
        'Laboratuvar: Bazal serum K⁺, kreatinin (DMD’de düşük kas kütlesi nedeniyle kreatinin yapay olarak DÜŞÜK [0,1–0,3 mg/dL] çıkar → eGFR için Cystatin C daha güvenilirdir!), bazal CK (referans değer — zaten çok yüksektir!), glukoz (steroid!), hemogram, koagülasyon ve büyük cerrahide cross-match kan.',
      ],
      optimizationAndConsults: [
        'Multidisipliner Konsey: Pediatrik/erişkin kardiyoloji, göğüs hastalıkları (FVC < %50 veya PCF < 270 için pre-op NIV + MI-E eğitimi!) ve ÇYBÜ / YBÜ yatağı.',
        'Anestezi Cihazı Hazırlığı (Vaka Öncesi Gece / Sabah): Vaporizatörleri fiziksel olarak çıkar, yeni solunum devresi ve taze CO₂ absorbanı tak, aktif karbon filtresi yerleştir (veya cihaz kılavuzuna göre yüksek O₂ akımında yıka!).',
        'Çocukta Damar Yolu Hazırlığı: Volatil gaz indüksiyonu YASAK olduğundan 45–60 dk önceden topikal lokal anestezik krem (EMLA) uygula ve gerekirse USG eşliğinde uyanık atravmatik IV aç!',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Genel Anestezi): Volatilsiz makinede SAF TIVA — Propofol (tasarruflu doz, Remifentanil + Deksmedetomidin / Ketamin eşlikli) + O₂/hava! SSEP/MEP nöromonitörizasyonla (skolyoz cerrahisi!) %100 uyumludur.',
        'Uygun Ekstremite / Alt Batın Vakalarında: Plevra ve frenik sinirden uzak periferik sinir bloğu veya uygun nöraksiyel anestezi + hafif TIVA sedasyonu.',
      ],
      monitoringAndAccess: [
        'Büyük cerrahi (skolyoz!), dilate KMP (LVEF < %45) veya FVC < %50 olgularda indüksiyon öncesi/hemen sonrası invaziv arteriyel kateterizasyon (seri K⁺, laktat, pH, PaCO₂ ve anlık tansiyon için!).',
        'Skolyoz/ortopedi vakasında iki geniş çaplı IV yol, aktif ısıtma + vücut ısısı monitörü (hipotermi kardiyak depresyonu ve NMB’yi uzatır!), idrar sondası (idrar rengi — koyu kola rengi miyoglobinüri alarmı!), BIS ve NMB verildiyse kantitatif TOF.',
      ],
      airwayManagement: [
        'Makroglossi ve kısıtlı ağız açma olasılığına karşı video laringoskopi ve küçük boy ETT’ler ilk hamlede hazır olsun.',
        'Gastroparezi varsa aspirasyon önlemi uygula — RSI gerekirse KESİNLİKLE Süksinilkolin KULLANMA; Remifentanil + Propofol/Etomidat veya düşük–orta doz Roküronyum (+ Sugammadeks) ile entübe et!',
      ],
      inductionAndMaintenance: [
        'Kardiyomiyopati Korumalı Yavaş İndüksiyon: Dilate KMP varsa hızlı Propofol bolusundan kaçın; Etomidat veya düşük doz Ketamin/Fentanil/yavaş titre Propofol kullan, düşük doz Noradrenalin/Dobutamin/Milrinon el altında olsun.',
        'Kronik Deflazakort/Prednizolon alanlarda indüksiyonda stres doz IV Hidrokortizon uygula.',
        'Skolyoz ve majör ortopedik cerrahide düz kas kanama kusuruna karşı profilaktik IV Traneksamik Asit (TXA) yükleme + infüzyon uygula.',
        'Uzun TIVA (> 3–4 saat) süresince 1–2 saatte bir arteriyel kan gazında K⁺, laktat, pH ve baz açığı (PRIS ve sessiz rabdomiyoliz taraması!) takip et.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni veya hastanın kronik bazal PaCO₂ düzeyi).',
        'Pozisyonlama (Osteoporoz & Kontraktür): Kronik steroid osteoporozu nedeniyle uzun kemikler çok kırılgandır (en küçük sert manevra femur/humerus kırığı ve yağ embolisi yapar!) — eklem kontraktürlerini zorlamadan bol jel/köpük yastıkla destekle.',
        'Sıvı Yönetimi: Dilate KMP’de aşırı sıvı yüklenmesinden kaçın (hedefe yönelik övolemi); kanamada erken dengeli kan ürünü replasmanı yap.',
      ],
      emergenceAndExtubation: [
        'FVC < %50 veya PCF < 270 L/dk Hastada "Doğrudan NIV’e Ekstübasyon (Extubation to NIV)": Tam uyanıklık, normotermi, TOFR ≥ 0,95 (Roküronyum verildiyse Sugammadeks!) ve iyi sekresyon temizliği sağlandıktan hemen sonra ekstübe edilip bekletmeden NIV (BiPAP) maskesine geçilir!',
        'İleri KMP, masif kanama/skolyoz cerrahisi veya yetersiz uyanıklıkta ameliyathanede ekstübasyonu zorlama — entübe şekilde ÇYBÜ / YBÜ’ye al!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'FVC < %50, PCF < 270 L/dk, dilate KMP (LVEF < %45), skolyoz/büyük cerrahi veya uzun TIVA uygulanan tüm DMD hastaları en az 24–48 saat ÇYBÜ / YBÜ’de sürekli EKG, SpO₂, transkutanöz CO₂ / seri AKG ve idrar rengi (gecikmiş rabdomiyoliz!) izlemi altında tutulur.',
        'Kör yüksek akımlı O₂ yerine NIV + düzenli MI-E (CoughAssist) ile sekresyon temizliği sürdürülür (SpO₂ < %95 düşerse önce O₂ açma — önce sekresyonu MI-E ile temizle ve NIV basıncını kontrol et!).',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: IV Parasetamol + (böbrek/mide/cerrahi uygunsa) NSAİİ + yara infiltrasyonu / uygun rejyonal blok + düşük doz titre opioid / Deksmedetomidin (solunum depresyonu ve kabızlık/ileus artışı riski!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Gecikmiş Komplikasyon Alarmı: İlk 24–48 saatte geç başlangıçlı rabdomiyoliz (koyu idrar, K⁺ ↑, CK patlaması), steroid osteoporozlu kırık sonrası yağ embolisi sendromu (dispne, konfüzyon, peteşi), dekompanse KMP ve atelektazi/pnömoni.',
        'Kronik Deflazakort/Prednizolon ve kardiyak ilaçlar (ACEi, Beta-bloker, Eplerenon) ilk güvenli fırsatta kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'dmd-air-vs-mh',
      title: 'AIR (Anestezi İlişkili Rabdomiyoliz) vs Malign Hipertermi (MH) — Cihaz & Tedavi Farkı!',
      badge: 'Hayati Ayrım',
      tone: 'rose',
      items: [
        'DMD Gerçek MH Değildir: DMD’de sorun RYR1 kalsiyum kanalı değil, distrofin eksikliğine bağlı kırılgan kas hücre zarıdır (sarkolemma). Süksinilkolin ve volatil ajanlar (Sevofluran/Desfluran/İzofluran) akut miyonekroz ve ani masif hiperkalemik arrest (AIR) oluşturur.',
        'Cihaz Hazırlığı Neden Volatilsiz Olmalıdır?: Az miktarda artık volatil gaz bile AIR tetikleyebildiği için vaporizatörler çıkarılır, temiz devre + aktif karbon filtresi (veya yüksek akım yıkama) ile 0 ppm volatil ortamında SAF TIVA uygulanır.',
        'Tedavi Farkı: MH’de birincil antidot Dantrolen iken, DMD’deki AIR krizinde hastayı dakikalar içinde öldüren şey AKUT HİPERKALEMİDİR → ilk saniyede IV Kalsiyum Klorür + İnsülin/Dekstroz + Sodyum Bikarbonat + Salbutamol + agresif sıvı/diürez (miyoglobinüri koruması) ve refrakter arrestte ECPR uygulanır (Dantrolen hiperkalemiyi düşürmez!).',
      ],
    },
    {
      id: 'dmd-cardiomyopathy-bleeding-carrier',
      title: 'Sessiz Dilate Kardiyomiyopati, Aşırı Kanama (TXA!) ve Becker / Taşıyıcı Kadınlar',
      badge: 'Kardiyovasküler & Kanama',
      tone: 'amber',
      items: [
        'Sessiz Kalp Yetmezliği: Tekerlekli sandalyedeki DMD hastası efor yapmadığı için LVEF < %35–40 olsa dahi tamamen asemptomatik görünebilir → güncel EKO + EKG her ameliyattan önce zorunludur!',
        'Düz Kas Kanama Eğilimi: Damar duvarındaki distrofin eksikliği vazokonstriksiyonu bozar → skolyoz ve büyük ortopedik cerrahilerde kan kaybı sağlıklı yaşıtlarının 2–3 katına çıkabilir → profilaktik TXA ve erken kan hazırlığı şarttır.',
        'Becker MD & Taşıyıcı Kadınlar: Becker MD hastalarında da AIR/Süksinilkolin/volatil yasağı ve kardiyomiyopati riski aynen geçerlidir! DMD taşıyıcısı olan kadınlarda (hastanın annesi/kız kardeşi) %10–20 oranında subklinik dilate kardiyomiyopati gelişebileceğinden cerrahi öncesi EKO önerilir.',
      ],
    },
    {
      id: 'dmd-niv-coughassist',
      title: 'Birnkrant Solunum Eşikleri (FVC / PCF) ve “Doğrudan NIV’e Ekstübasyon + CoughAssist”',
      badge: 'Solunum Kılavuzu',
      tone: 'indigo',
      items: [
        'Risk Eşikleri (Birnkrant 2018 / ATS): Preoperatif FVC < %50 (çok yüksek risk: < %30), Öksürük Zirve Akımı (PCF) < 270 L/dk (kritik: < 160 L/dk — sekresyonunu atamaz!) ve MEP < 60 cmH₂O.',
        'Proaktif Protokol: Bu eşiklerin altındaki hastalar ameliyat öncesi NIV (BiPAP) ve Mekanik İnsüflasyon–Eksüflasyon (MI-E / CoughAssist) cihazına alıştırılır; ameliyat bitiminde doğrudan NIV’e ekstübe edilir.',
        'Kör Oksijen Tuzağı: Postoperatif SpO₂ < %95’e düştüğünde NIV’siz yüksek akım oksijen açmak hiperkapniyi maskeler ve CO₂ narkozuna sokar → önce MI-E ile sekresyonu temizle, ardından NIV desteğini optimize et!',
      ],
    },
    {
      id: 'dmd-scoliosis-airway-creatinine',
      title: 'Skolyoz Cerrahisi (SSEP/MEP), Makroglossi / Gastroparezi ve Yalancı Düşük Kreatinin',
      badge: 'Pratik İnciler',
      tone: 'sky',
      items: [
        'Posterior Spinal Füzyon: Saf TIVA hem AIR’yi sıfırlar hem de SSEP/MEP nöromonitörizasyon için altın standarttır; ancak > 4 saatlik vakalarda Propofol dozunu Remifentanil + Deksmedetomidin ile azaltarak PRIS’ten korun!',
        'Hava Yolu & GİS: Dil psödohipertrofisi (makroglossi), kısıtlı ağız açma ve gastroparezi (aspirasyon riski) sıktır → video laringoskopi hazır, Süksinilkolinsiz RSI!',
        'Yalancı Düşük Serum Kreatinin Tuzağı: İleri kas kaybı nedeniyle DMD hastasında serum kreatinin 0,1–0,3 mg/dL çıkabilir — normal görünmesine rağmen gerçek böbrek fonksiyonu bozuk olabilir (şüphede Cystatin C bak!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Hiperkalemik Kardiyak Arrest & Anestezi İlişkili Rabdomiyoliz (AIR) Krizi',
    subtitle: 'Volatil / Süksinilkolin Maruziyeti veya Uzun TIVA Sonrası Ani Sivri T · Geniş QRS · VF / Asistoli · Koyu İdrar',
    triggers: [
      'Yanlışlıkla Süksinilkolin uygulanması veya volatil anestezik (Sevofluran/Desfluran/İzofluran) maruziyeti / kirli anestezi cihazı',
      'Uzun yüksek doz Propofol infüzyonu (PRIS) veya uzamış turnike/cerrahi kas ezilmesi sonrası reperfüzyon',
    ],
    recognition: [
      'Ani sivri T dalgaları, genişleyen QRS, sinüzoidal EKG, şoka dirençli ventriküler fibrilasyon (VF) veya asistoli',
      'Acil arteriyel kan gazında ani K⁺ > 6,5–8,0 mEq/L, metabolik asidoz, yüksek laktat ve idrar sondasında koyu kola rengi idrar (miyoglobinüri) / CK patlaması',
    ],
    immediateSteps: [
      '1. TÜM TETİKLEYİCİLERİ DERHAL KES VE KPR BAŞLAT: Volatil varsa anında kapat, FiO₂ %100 yüksek akımla devreyi değiştir/AMBU’ya geç, Propofol PRIS şüphesindeyse Propofol’ü durdur (Midazolam/Ketamin/opioide geç) ve yüksek kaliteli KPR + defibrilasyon başlat!',
      '2. ÖNCE KALP MEMBRANINI STABİLİZE ET VE POTASYUMU HÜCRE İÇİNE İT (DANTROLEN HİPERKALEMİYİ DÜŞÜRMEZ!): Derhal IV Kalsiyum Klorür %10 10–20 mg/kg (erişkinde 1–2 g; veya Kalsiyum Glukonat %10 30–60 mg/kg / 30 mL) yavaş puşe + Regüler İnsülin (pediatrik 0,1 Ü/kg / erişkin 10 Ü) + Dekstroz IV + Sodyum Bikarbonat 1–2 mEq/kg IV + yüksek doz nebülize Salbutamol + kontrollü hiperventilasyon!',
      '3. REFRAKTER ARRESTTE ERKEN ECPR: Hiperkalemik AIR arresti konvansiyonel KPR’ye uzun süre dirençli olabilir — KVC / ECPR (V-A ECMO) ekibini ilk dakikalarda aktive et ve KPR’yi K⁺ düşene dek uzun süre bırakma!',
      '4. MİYOGLOBİNÜRİ VE BÖBREK KORUMASI (ROSC SONRASI): Potasyumsuz izotonik sıvılarla yüksek idrar çıkışı (2–3 mL/kg/sa) hedefle, seri K⁺, CK, pH, laktat ve böbrek fonksiyonu (gereğinde acil CRRT/hemodiyaliz!) için YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / VF Arrest Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Süksinilkolin ve TÜM volatil ajanlar (Sevofluran/Desfluran/İzofluran/Halotan) kesinlikle yasaklandı; vaporizatörler cihazdan çıkarıldı, temiz devre + aktif karbon filtresi takıldı.',
    'Saf TIVA (Propofol tasarruflu doz + Remifentanil ± Deksmedetomidin/Ketamin) ve çocukta uyanık IV için topikal EMLA/USG hazırlandı.',
    'Pre-op güncel EKO (sessiz dilate KMP!), 12 derivasyonlu EKG, FVC ve Öksürük Zirve Akımı (PCF) kontrol edildi.',
    'Kronik Deflazakort / Prednizolon için stres doz IV Hidrokortizon hazırlandı; osteoporoz kırık koruması için bol yastıklama planlandı.',
    'Büyük/skolyoz cerrahisinde TXA, 2 geniş IV, invaziv arter, cross-match kan ve seri AKG (K⁺ / laktat / pH — PRIS & AIR izlemi) hazır.',
    'NMB’siz teknik (zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks) ve makroglossi için video laringoskopi hazır.',
    'FVC < %50 veya PCF < 270 L/dk ise hastanın NIV (BiPAP) + CoughAssist (MI-E) cihazı ve post-op ÇYBÜ / YBÜ yatağı kesinleştirildi.',
  ],
  contextualLinks: [
    {
      label: 'Kifoskolyoz (DMD Posterior Spinal Füzyon & Nöromonitörizasyon)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Becker Musküler Distrofi — BMD (ORPHA:98895 · Kardiyak Paradoks)',
      href: '#arac=comorbidities&sub=becker-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (AIR vs MH Ayırıcı Tanı)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Miyastenia Gravis (Nöromusküler NMB Ayırıcı Farmakolojisi)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Guillain-Barré Sendromu (Süksinilkolin Hiperkalemi Karşılaştırması)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Akut Solunum Yetmezliği (NIV & Hipoventilasyon Yönetimi)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Tam NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA — DMD Kanama Koruması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Birnkrant DJ, Bushby K, Bann CM, et al. Diagnosis and management of Duchenne muscular dystrophy, part 2: respiratory, cardiac, bone health, and orthopaedic management. Lancet Neurol. 2018;17(4):347-361.',
      type: 'guideline',
      note: 'FVC < %30–50, PCF < 270 / 160 L/dk, doğrudan NIV’e ekstübasyon, CoughAssist (MI-E), sessiz kardiyomiyopati EKO taraması ve kronik steroid/osteoporoz temel kılavuzu.',
    },
    {
      citation:
        'Orphanet (ORPHA:98896) & OrphanAnesthesia — Anaesthesia recommendations for Duchenne muscular dystrophy (and Becker muscular dystrophy).',
      type: 'orphan',
      note: 'Mutlak Süksinilkolin ve volatil yasağı, volatilsiz cihaz hazırlığı (aktif karbon filtresi), saf TIVA, PRIS uyanıklığı ve Becker/taşıyıcı kadın yönetimi.',
    },
    {
      citation:
        'Gurnaney H, Brown A, Litman RS. Malignant hyperthermia and muscular dystrophies. Anesth Analg. 2009;109(4):1043-1048 & Hayes J, Veyckemans F, Bissonnette B. Duchenne muscular dystrophy: an old anesthesia problem revisited. Paediatr Anaesth. 2008.',
      type: 'trial',
      note: 'AIR (Anestezi İlişkili Rabdomiyoliz) ile gerçek RYR1 Malign Hipertermisi arasındaki biyokimyasal/tedavi ayrımı ve hiperkalemik arrest mekanizması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Coté CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.) — Muscular Dystrophies & Neuromuscular Disorders.',
      type: 'textbook',
      note: 'Düz kas kanama eğilimi (TXA), makroglossi/gastroparezi, yalancı düşük kreatinin ve non-depolarizan NMB farmakolojisi.',
    },
  ],
};
