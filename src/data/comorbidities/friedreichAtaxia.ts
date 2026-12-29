import { ComorbidityDefinition } from '../../types/comorbidities';

export const friedreichAtaxia: ComorbidityDefinition = {
  id: 'friedreich-ataxia',
  name: 'Friedreich Ataksisi — FRDA (Hipertrofik KMP / Aritmi, Ağır Kifoskolyoz, Diyabet, Sch Yasağı, Titre Epidural & Omaveloksolon)',
  englishName:
    'Friedreich Ataxia — FRDA (ORPHA:95) — Hypertrophic to Dilated Cardiomyopathy & Sudden Cardiac Death, Severe Kyphoscoliosis & Restrictive Lung Disease, Insulin-Dependent Diabetes Mellitus, Succinylcholine Ban & NMB Sensitivity, Mitochondrial / Frataxin Propofol Caution, Titrated Neuraxial vs HCM Hemodynamics & Omaveloxolone',
  shortCode: 'Friedreich Ataksisi (ORPHA:95)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:95',
  aliases: [
    'Friedreich Ataksisi',
    'Friedreich Ataxia',
    'FRDA',
    'Frataksin',
    'FXN',
    'Omaveloksolon',
    'Skyclarys',
    'Herediter Ataksi',
    'ORPHA:95',
  ],
  tags: [
    { label: '#1 Ölüm Nedeni: Hipertrofik Kardiyomiyopati (%65–90 → Geç Dilate KMP) & Aritmiler → Zorunlu Preop EKO + EKG + Holter!', tone: 'rose' },
    { label: 'HKMP Hemodinamiği (Preload Koru · SVR Düşürme · Taşikardi ✕!) · Tek Doz Spinal Yerine Titre Epidural veya Genel Anestezi!', tone: 'amber' },
    { label: 'Ağır Kifoskolyoz (Restriktif SFT!) · Diyabet (%10–30 İnsülin!) · Süksinilkolin MUTLAK ✕ (Kantitatif TOF + Sugammadeks!)', tone: 'indigo' },
    { label: 'Mitokondriyal Frataksin Defekti (Uzun Propofol TIVA Dikkati!) · Omaveloksolon (CYP3A4 / KCFT) · OrphanAnesthesia (ORPHA:95)', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia Friedreich Ataxia (ORPHA:95) · Friedreich’s Ataxia Clinical Management Guidelines · Stoelting’s 8e',
  summary:
    'Friedreich Ataksisi (FRDA — ORPHA:95), en sık görülen otozomal resesif kalıtsal ataksidir; FXN genindeki GAA trinükleotid tekrarı mitokondriyal demir-kükürt proteini Frataksin eksikliğine yol açarak omurilik (spinoserebellar yollar, arka kordon, kortikospinal yol), miyokard ve pankreas β-hücrelerinde oksidatif hasar oluşturur. Perioperatif mortalitenin bir numaralı nedeni kardiyak dekompansasyon ve aritmilerdir; altı temel kural hayati riskleri yönetir: (1) Hipertrofik Kardiyomiyopati (%65–90 → geç fibrozis/dilate KMP!) & aritmiler: Çoğu hastada konsantrik/asimetrik sol ventrikül hipertrofisi, diyastolik disfonksiyon, ST-T inversiyonları, AF/SVT/VT ve ani ölüm riski vardır → zorunlu preop 12-derivasyon EKG + EKO + gerekirse Holter; HKMP hemodinamik ilkeleri (sinüs ritmi ve düşük-normal kalp hızı, yeterli preload, SVR’yi düşürmeme, inotrop/taşikardiden kaçınma!) ve geç fibrotik dilate KMP’de düşük EF yönetimi uygulanır; (2) Ağır kifoskolyoz (%75–90) & restriktif akciğer hastalığı: İlerleyici göğüs duvarı deformitesi FVC’yi düşürür, pulmoner HT/uyku apnesi ve zayıf öksürük yaratır (skolyoz füzyonu en sık cerrahileridir!) → preop SFT (FVC) ve bazal AKG; (3) Diyabet (%10–30, sıklıkla insülin bağımlı!) ve bulber disfaji/aspirasyon: Sıkı perioperatif KŞ (110–180 mg/dL, DKA/hipoglisemi ✕!) ve aspirasyon koruması; (4) Süksinilkolin MUTLAK ✕ & NMB duyarlılığı: Üst motor nöron/kas atrofisi ve KMP/aritmi nedeniyle Süksinilkolin hiperkalemi riskiyle yasaktır; non-depolarizanlara artmış/öngörülemez duyarlılık görülebildiğinden düşük doz Rokuronyum + kantitatif TOF + Sugammadeks kullanılır; (5) Mitokondriyal Frataksin mekanizması & nöroaksiyel kararı: Frataksin eksikliği mitokondriyal solunum zincirini zayıflattığından uzun yüksek doz Propofol TIVA infüzyonunda PRIS/laktik asidoz dikkati gösterilir (Etomidat/dengeli Sevofluran/opioid güvenli!); nöroaksiyel anestezi mutlak kontrendike değildir (obstetrikte titre düşük doz epidural başarıyla uygulanmıştır!), ancak ağır kifoskolyozda USG kılavuzluğu ve HKMP’de ani SVR çöküşünden kaçınmak için tek doz spinal yerine yavaş titre epidural seçilir; (6) Yeni hastalık modifiye edici tedavi Omaveloksolon (Skyclarys® — Nrf2 aktivatörü: KCFT yüksekliği, BNP/sıvı retansiyonu ve CYP3A4 etkileşimleri!).',
  redFlagBanner: {
    title: 'FRİEDREİCH ATAKSİSİNDE (ORPHA:95) 5 MUTLAK ANESTEZİ TUZAĞI — GİZLİ HİPERTROFİK / DİLATE KMP & ARİTMİLER, TEK DOZ SPİNALDE SVR ÇÖKÜŞÜ, SÜKSİNİLKOLİN HİPERKALEMİSİ, AĞIR KİFOSKOLYOZ SOLUNUMU VE MİTOKONDRİYAL PROPOFOL DİKKATİ',
    message:
      '1) #1 ÖLÜM NEDENİ KARDİYOMİYOPATİ (%65–90 HKMP → GEÇ DİLATE KMP) & ARİTMİLER: TEKERLEKLİ SANDALYE HASTASINDA EFOR SEMPTOMU GİZLİDİR → GÜNCEL EKO + 12-DERİVASYON EKG OLMADAN ELEKTİF CERRAHİ ✕! HKMP’DE PRELOAD KORU, SVR’Yİ DÜŞÜRME (FENİLEFRİN/NORADRENALİN!), TAŞİKARDİ VE ARİTMOJENLERDEN KAÇIN! 2) SÜKSİNİLKOLİN MUTLAK ✕ (HİPERKALEMİK ARREST!) → DÜŞÜK DOZ ROKURONYUM + KANTİTATİF TOF + SUGAMMADEKS! 3) AĞIR KİFOSKOLYOZ & DİSFAJİ: PREOP SFT (FVC) + AKG, ASPİRASYON KORUMASI VE TAM UYANIK EKSTÜBASYON! 4) NÖROAKSİYEL MUTLAK YASAK DEĞİLDİR ANCAK HKMP’DE TEK DOZ SPİNAL ANİ SVR ÇÖKÜŞÜ YAPAR → USG KILAVUZLU YAVAŞ TİTRE EPİDURAL (VEYA GENEL ANESTEZİ)! 5) İNSÜLİN BAĞIMLI DİYABET (KŞ 110–180!), MİTOKONDRİYAL FRATAKSİN NEDENİYLE UZUN YÜKSEK DOZ PROPOFOL İNFÜZYONUNDA PRIS / LAKTAT DİKKATİ & OMAVELOKSOLONDA KCFT/BNP KONTROLÜ!',
  },
  cockpitHighlights: [
    {
      label: 'KMP & Aritmi (#1 Risk!)',
      value: '%65–90 HKMP → KMP · EKO!',
      detail: 'Tekerlekli sandalyede semptom gizlidir! Preop EKO + EKG + Holter şart. HKMP: sinüs ritmi, preload ↑, SVR ↑, taşikardi ✕!',
      tone: 'rose',
    },
    {
      label: 'NMB & Mitokondriyal Etki',
      value: 'Sch ✕ · TOF · Uzun Propofol !',
      detail: 'Süksinilkolin MUTLAK ✕! Rokuronyum + TOF + Sugammadeks. Frataksin defekti nedeniyle uzun Propofol TIVA’da PRIS/laktat dikkati!',
      tone: 'amber',
    },
    {
      label: 'Kifoskolyoz & Diyabet',
      value: 'FVC ↓ · DM (%10–30) · Disfaji',
      detail: 'Preop SFT + AKG, aspirasyon koruması, sıkı KŞ (110–180 mg/dL, insülin!) ve kor pulmonale/pulmoner HT taraması!',
      tone: 'indigo',
    },
    {
      label: 'Nöroaksiyel & Omaveloksolon',
      value: 'Titre Epidural > Spinal · KCFT',
      detail: 'Nöroaksiyel mutlak yasak değil (USG + bazal defisit kaydı · HKMP’de tek doz spinal ✕!). Omaveloksolon: KCFT, BNP, CYP3A4!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Frataksin (FXN) Eksikliği & Mitokondriyal Demir Toksisitesi: 9q21’deki FXN geninde GAA trinükleotid tekrarı mitokondriyal protein Frataksin’i azaltır → mitokondrilerde demir birikimi, oksidatif stres ve solunum zinciri (Kompleks I–III) disfonksiyonu gelişir. Bu patofizyoloji nedeniyle Friedreich Ataksisi hem nörodejeneratif/spinoserebellar hem de fonksiyonel bir mitokondriyal kardiyomiyopati/diyabet sendromudur!',
    'Kardiyak Tutulum (%65–90 — Bir Numaralı Mortalite Nedeni!): Erken-orta evrede konsantrik/asimetrik hipertrofik kardiyomiyopati (diyastolik sertlik, LV dolum basıncı artışı, yaygın inferolateral T dalga inversiyonları), ileri evrede ise miyokardiyal fibrozisle sistolik yetmezlik/dilate KMP, atriyal fibrilasyon/SVT, ventriküler aritmiler ve ani kardiyak ölüm gelişir. Hastalar çoğunlukla tekerlekli sandalyede olduğu için efor dispnesi/anjina maskelenir!',
    'Nörolojik, Kas-İskelet & Solunum Tutulumu: Arka kordon (propriyosepsiyon kaybı), spinoserebellar yol (ağır ekstremite/gövde ataksisi, dizartri) ve kortikospinal yol (piramidal bulgular, kas güçsüzlüğü/atrofisi, pes kavus, %75–90 ağır kifoskolyoz!) dejenerasyonu görülür. Ayrıca disfaji/sessiz aspirasyon, optik atrofi, sensörinöral işitme kaybı ve skolyoz kaynaklı restriktif akciğer hastalığı / uyku apnesi eşlik eder.',
    'Endokrin (Diyabet %10–30) & Omaveloksolon: Pankreas β-hücre mitokondriyal apoptozuyla sıklıkla insülin gerektiren diyabet (ve ketoasidoz eğilimi!) gelişir. İlk onaylı tedavi Omaveloksolon (Skyclarys® — Nrf2 aktivatörü) güçlü CYP3A4 substratıdır ve aminotransferaz (ALT/AST) ile BNP/sıvı tutulumu artışı yapabilir.',
  ],
  severityClassification: {
    title: 'Friedreich Ataksisi Klinik Evrelemesi ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Evre 1 — Erken / Ambulatuvar FRDA (Hafif Ataksi · EKO Normal veya Hafif LVH · Skolyoz Hafif)',
        criteria:
          'Yürüyebilen genç hasta, belirgin LV çıkış yolu obstrüksiyonu/aritmi yok, FVC ≥ %75, diyabet yok/kontrollü.',
        anestheticImplication:
          'SÜKSİNİLKOLİN ✕! Preop EKG+EKO, düşük doz Rokuronyum + kantitatif TOF + Sugammadeks, dengeli Sevofluran/opioid veya USG titre rejyonal!',
      },
      {
        stage: 'Evre 2 — Orta Evre FRDA (Ağır Kifoskolyoz · Belirgin HKMP / Diyastolik Disfonksiyon · Tekerlekli Sandalye)',
        criteria:
          'Cobb açısı > 40–60° (sıklıkla skolyoz füzyon adayı!), konsantrik HKMP, EKG’de yaygın T inversiyonları, FVC %40–70, ± insülin bağımlı DM.',
        anestheticImplication:
          'YÜKSEK KARDİYOPULMONER RİSK! İnvaziv arter hattı, HKMP hemodinamiği (preload ↑, SVR ↑, taşikardi ✕!), tek doz spinal ✕, SFT/AKG, sıkı KŞ ve post-op HDU/YBÜ!',
      },
      {
        stage: 'Evre 3 — İleri Kardiyak FRDA (Fibrotik Dilate KMP · Düşük EF · AF / VT · Kalp Yetersizliği)',
        criteria:
          'LVEF < %45, tekrarlayan atriyal/ventriküler aritmiler, ICD/pacemaker, ağır dispne veya ödem (en yüksek ani ölüm riski!).',
        anestheticImplication:
          'MAKSİMUM KARDİYAK RİSK! Kardiyoloji + ICD/pacing planı, Etomidat/opioid kardiyostabil indüksiyon, invaziv arter + TEE/CO monitörizasyonu, Noradrenalin/inotrop hazır ve zorunlu YBÜ!',
      },
      {
        stage: 'Evre 4 — Gebelik & Doğumda Friedreich Ataksisi (HKMP + Kifoskolyoz + DM)',
        criteria:
          'Artmış gebelik kan hacmi ve doğum ağrısı taşikardisinin HKMP ve restriktif solunumu zorladığı yüksek riskli gebe.',
        anestheticImplication:
          'ERKEN YAVAŞ TİTRE EPİDURAL (ağrı taşikardisini önler, tek doz spinalin ani SVR çöküşünden kaçınır — USG kılavuzluğu!), bazal defisit kaydı, EKO & KŞ takibi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Zorunlu Preop EKO + EKG + Holter & HKMP / Dilate KMP Hemodinamik Yönetimi',
      content:
        'Friedreich ataksisinde hastalar tekerlekli sandalyede olduğu için ağır kardiyomiyopati tamamen sessiz seyredebilir! Güncel 12-derivasyon EKG (ST-T inversiyonları, LVH, AF, AV blok) ve TTE (LV duvar kalınlığı, diyastolik fonksiyon, LVOT gradienti, LVEF, PAB) olmadan elektif cerrahiye alınmaz! HKMP fazında sinüs ritmi + yavaş-normal kalp hızı (60–75/dk), tam preload ve yüksek-normal SVR (Fenilefrin/Noradrenalin!) korunur; taşikardi, hipovolemi ve vazodilatasyondan kesinlikle kaçınılır! İleri fibrotik dilate KMP’de (düşük EF) ise düşük EF/KY protokolü ve kardiyostabil indüksiyon (Etomidat + Fentanil!) uygulanır.',
    },
    {
      number: 2,
      title: 'Süksinilkolin MUTLAK ✕ — Non-Depolarizan Duyarlılığı İçin Kantitatif TOF + Sugammadeks!',
      content:
        'Üst/alt motor nöron tutulumu, kas atrofisi ve altta yatan KMP/aritmi nedeniyle SÜKSİNİLKOLİN hiperkalemik arrest riskiyle MUTLAK ✕’tir! Non-depolarizan kas gevşeticilere (özellikle ileri güçsüzlükte) artmış ve öngörülemez duyarlılık görülebildiğinden düşük doz Rokuronyum veya Sisatrakuryum KANTİTATİF TOF altında titre edilir ve Sugammadeks ile TOF ≥ 0,95 doğrulanır (Atropin + Neostigmin taşikardi/aritmi nedeniyle HKMP’de istenmez!).',
    },
    {
      number: 3,
      title: 'Ağır Kifoskolyoz (%75–90), Restriktif Solunum & Bulber Disfaji / Aspirasyon Koruması',
      content:
        'Ağır kifoskolyoz FVC’yi belirgin düşürür, uyku apnesi, kronik hiperkapni ve kor pulmonaleye yol açar → preop SFT (FVC), bazal AKG ve akciğer grafisi alınır. Bulber disfaji ve zayıf öksürük nedeniyle aspirasyon koruması (Rokuronyum RSI — Sch ✕!), akciğer koruyucu ventilasyon, opioid-sparing analjezi ve tam uyanık ekstübasyon şarttır.',
    },
    {
      number: 4,
      title: 'Mitokondriyal Frataksin Etkisi — Uzun Yüksek Doz Propofol TIVA Dikkati & Güvenli İdame!',
      content:
        'Frataksin eksikliği mitokondriyal solunum zincirini bozduğundan OrphanAnesthesia literatürü uzun süreli yüksek doz Propofol TIVA infüzyonunda laktik asidoz/PRIS açısından dikkatli olunmasını önerir (kısa tek doz indüksiyon çoğu hastada tolere edilse de KMP’li olgularda Etomidat + Fentanil/Midazolam indüksiyonu ve dengeli Sevofluran/İzofluran + Remifentanil idamesi hem kardiyostabil hem mitokondriyal açıdan daha güvenlidir; Ringer Laktat yerine laktatsız dengeli/izotonik sıvı ve uzun vakalarda seri laktat!).',
    },
    {
      number: 5,
      title: 'Nöroaksiyel Anestezi Kararı — Mutlak Yasak Değil, Ancak HKMP’de Tek Doz Spinal ✕ (USG Titre Epidural!)',
      content:
        'Friedreich ataksisinde nöroaksiyel anestezi hastalığı alevlendirmez ve özellikle doğumda başarıyla uygulanmıştır! Ancak iki hayati koşul vardır: (1) HKMP’de tek doz spinalin yaratacağı ani SVR çöküşü ölümcül kardiyak dekompansasyon yapabileceğinden yavaş titre düşük konsantrasyonlu EPİDURAL (Fenilefrin/Noradrenalin hazır!) tercih edilir; (2) ağır kifoskolyoz ve eski skolyoz cerrahisi tekniği zorlaştırdığından USG kılavuzluğu kullanılır ve mevcut tüm nörolojik defisitler preop yazılı belgelenir!',
    },
    {
      number: 6,
      title: 'İnsülin Bağımlı Diyabet (%10–30) & Omaveloksolon (Skyclarys®) İlaç Etkileşimleri',
      content:
        'Perioperatif kan şekeri 1–2 saatte bir ölçülüp 110–180 mg/dL aralığında tutulur (uzun açlıkta hem hipoglisemi hem DKA/laktik asidoz önlenir!). Omaveloksolon (Skyclarys®) kullanan hastalarda preop ALT/AST ve BNP/sıvı yükü (kalp yetersizliği kötüleşmesi!) kontrol edilir ve güçlü CYP3A4 etkileşimlerine (örn. yüksek doz Midazolam/Fentanil klirensi!) dikkat edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim (HKMP & Aritmi Koruması — #1 Hedef!)',
      direction: 'down',
      target: 'Sinüs Ritmi · HR 60–75/dk (Taşikardi & AF/SVT Tetikleyicileri ✕ · Defibrilatör & Amiodaron Hazır!)',
      rationale: 'Kalınlaşmış sert sol ventrikül diyastolik dolum için yavaş kalp hızına ve atriyal kasılmaya mutlak bağımlıdır.',
    },
    {
      parameter: 'Preload & Sistemik Vasküler Direnç (HKMP vs Geç Dilate KMP)',
      direction: 'stable',
      target: 'HKMP: Övolemi (Preload Koru) + SVR Korunumu (Fenilefrin / Noradrenalin · Ani Vazodilatasyon ✕!)',
      rationale: 'Ani SVR veya preload düşüşü subendokardiyal iskemiyi ve varsa LVOT obstrüksiyonunu hızla kötüleştirir.',
    },
    {
      parameter: 'Metabolik, Glukoz & Laktat Dengesi (DM + Mitokondriyal Frataksin!)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL · Seri Laktat Stabil (Uzun Açlık & DKA ✕!)',
      rationale: 'Diyabetik ketoasidoz ve mitokondriyal laktik asidoz miyokard fonksiyonunu hızla çökertir.',
    },
    {
      parameter: 'Solunum & Nöromusküler Derlenme (Kifoskolyoz & Disfaji)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · PaCO₂ Bazalde · Kantitatif TOF ≥ 0,95 (Sugammadeks — Atropin/Neostigmin ✕!)',
      rationale: 'Sugammadeks hem tam derlenme sağlar hem de Atropin kaynaklı HKMP taşikardisini önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Tüm Friedreich Ataksisi Hastalarında!)',
        detail: 'Motor nöron/kas atrofisi ve altta yatan KMP/aritmi zemininde ölümcül hiperkalemik kardiyak arrest riski taşır!',
        alternative: 'Düşük doz Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'Tek Doz Yüksek Bloklu Spinal Anestezi (Belirgin HKMP’li Hastalarda!)',
        detail: 'Ani sempatik blokajla SVR ve preload’ı çökertip şiddetli hipotansiyon, miyokard iskemisi ve kardiyak arrest yapar!',
        alternative: 'USG kılavuzlu yavaş titre epidural (Fenilefrin/Noradrenalin hazır!) veya kardiyostabil genel anestezi',
      },
      {
        agent: 'Aritmojenik / Taşikardi Yapan Ajanlar (Halotan, Ketamin [HKMP’de!], Efedrin, Atropin/Neostigmin, Teofilin)',
        detail: 'Taşikardi ve artmış kontraktilite HKMP’de diyastolik dolumu bozar ve malign atriyal/ventriküler aritmileri tetikler!',
        alternative: 'Fenilefrin/Noradrenalin, Esmolol (taşikardide!), Sevofluran/Etomidat ve NMB geri dönüşünde Sugammadeks!',
      },
    ],
    caution: [
      {
        agent: 'Uzun Süreli Yüksek Doz Propofol İnfüzyonu (TIVA — Mitokondriyal Frataksin Etkisi & Vazodilatasyon!)',
        detail: 'Hem SVR düşürerek HKMP’yi zorlar hem de mitokondriyal Kompleks I inhibisyonuyla uzun infüzyonda laktik asidoz/PRIS riski taşır!',
        alternative: 'Kardiyostabil Etomidat + Fentanil/Midazolam indüksiyonu ve BIS-titre Sevofluran/İzofluran + Remifentanil idamesi',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum / Vekuronyum / Sisatrakuryum)',
        detail: 'Kas güçsüzlüğü ve nöropati nedeniyle artmış veya değişken duyarlılık görülebilir!',
        alternative: 'Düşük başlangıç dozu + kantitatif TOF + Sugammadeks (TOF ≥ 0,95)',
      },
      {
        agent: 'Omaveloksolon (Skyclarys®) Alanlarda CYP3A4 Substratları & Hepatotoksik Ajanlar / Aşırı Sıvı Yükü',
        detail: 'Omaveloksolon ALT/AST yüksekliği ve BNP/sıvı retansiyonu yapabilir; CYP3A4 inhibitör/indükleyicileriyle etkileşir!',
        alternative: 'Preop KCFT + BNP kontrolü, dengeli sıvı ve titre anestezik dozları',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat + Fentanil / Remifentanil + BIS-Titre Sevofluran / İzofluran + Rokuronyum / Sugammadeks',
        detail: 'HKMP ve dilate KMP’de maksimum hemodinamik kararlılık, taşikardisiz derlenme ve mitokondriyal güvenlik sunar.',
      },
      {
        agent: 'Fenilefrin / Noradrenalin (SVR Koruması) & Esmolol / Amiodaron (HKMP Taşikardi / Aritmi Kontrolü)',
        detail: 'Diyastolik dolum süresini ve koroner perfüzyonu korur.',
      },
      {
        agent: 'USG Kılavuzlu Yavaş Titre Düşük Konsantrasyonlu Epidural (Seçilmiş Obstetrik & Alt Ekstremite Olgularında)',
        detail: 'Ağrı kaynaklı taşikardiyi önlerken ani SVR çöküşünden kaçınır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kardiyak İlaçlar (β-Blokerler, Antiaritmikler, ACEi/ARB — KMP / Aritmi Tedavisi)',
        action: 'continue',
        actionLabel: 'β-BLOKER VE ANTİARİTMİKLER KESİNLİKLE DEVAM! (ACEi/ARB’Yİ HKMP’DE İNDÜKSİYON HİPOTANSİYONUNA GÖRE BİREYSELLEŞTİR)',
        timing: 'β-bloker ameliyat sabahı mutlaka alınır (rebound taşikardi = HKMP krizi!)',
        rationale: 'Kalp hızı kontrolü ve aritmi profilaksisi hayati önem taşır.',
      },
      {
        drugClass: 'İnsülin (Friedreich İlişkili Diyabet — %10–30)',
        action: 'individualize',
        actionLabel: 'BAZAL İNSÜLİNİ %70–80 DOZDA SÜRDÜR · BOLÜSÜ KES · SAATLİK KŞ TAKİBİ (110–180 MG/DL)!',
        timing: 'Uzun vakalarda IV insülin + dekstroz/potasyum protokolü',
        rationale: 'Hem perioperatif hipoglisemiyi hem DKA’yı önler.',
      },
      {
        drugClass: 'Omaveloksolon (Skyclarys®) & İdebenon / CoQ10',
        action: 'continue',
        actionLabel: 'DEVAM — PREOP KCFT (ALT/AST) & BNP / SIVI YÜKÜ KONTROLÜ!',
        timing: 'Sabah dozları alınır; karaciğer enzimleri ve kalp yetersizliği bulguları izlenir',
        rationale: 'Nrf2 antioksidan tedaviyi korurken hepatotoksisite ve sıvı retansiyonunu erken yakalar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Son 6–12 Ayda Güncel EKO + EKG Olmaması, Yeni Saptanan Düşük EF / Dekompanse Kalp Yetersizliği veya Kontrolsüz AF / Ventriküler Aritmi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Kardiyoloji (EKO / Holter / Antiaritmik / ICD) Optimizasyonu',
      detail: 'Tekerlekli sandalyedeki FRDA hastasında kardiyak risk muayeneyle anlaşılamaz — EKO zorunludur.',
    },
    {
      condition: 'Kontrolsüz Diyabet (DKA / KŞ > 300 mg/dL) veya Akut Solunum Enfeksiyonu (Ağır Kifoskolyozda)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Glisemik & Pulmoner Stabilizasyon',
      detail: 'Asidoz ve pnömoni kardiyopulmoner dekompansasyonu hızla tetikler.',
    },
    {
      condition: 'Stabil FRDA (Güncel EKO/EKG/SFT/KŞ Uygun · KMP Hemodinami & YBÜ Planı Net)',
      decision: 'proceed',
      decisionLabel: 'HKMP HEMODİNAMİĞİ, SÜKSİNİLKOLİN YASAĞI, KANTİTATİF TOF & SIKI KŞ İLE DEVAM',
      detail: 'OrphanAnesthesia ilkeleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Ataksi/tekerlekli sandalye düzeyi, çarpıntı/presenkop (aritmi!), ortopne/ödem (KMP!), skolyoz şiddeti ve önceki omurga cerrahisi, disfaji/aspirasyon, görme/işitme kaybı (iletişim desteği!), diyabet/insülin rejimi, Omaveloksolon/β-bloker kullanımı ve bazal nörolojik muayene (yazılı!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu 12-derivasyon EKG, güncel transtorasik EKO (duvar kalınlığı, diyastolik fonksiyon, LVEF, LVOT gradienti, PAB!), çarpıntı/ileri KMP’de 24 saat Holter; ağır kifoskolyozda SFT (FVC) + akciğer grafisi + bazal AKG; açlık KŞ/HbA1c, elektrolitler (K⁺, Mg²⁺!), KCFT ve BNP (özellikle Omaveloksolon alanlarda!).',
      ],
      optimizationAndConsults: [
        'Kardiyolojiyle HKMP vs fibrotik dilate KMP profili ve varsa ICD/pacemaker mıknatıs/programlama planı netleştirilir; diyabetik hasta günün erken vakası alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Etomidat + Fentanil/Remifentanil indüksiyonu + BIS-titre Sevofluran/İzofluran (uzun yüksek doz Propofol TIVA’dan kaçın!) + düşük doz Rokuronyum/Sugammadeks (Süksinilkolin ✕!). Rejyonal seçilecekse HKMP’de tek doz spinal yerine USG kılavuzlu yavaş titre epidural!',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG + defibrilatör pedleri (ileri KMP/aritmi!), invaziv arter hattı (orta-büyük cerrahi, KMP veya skolyoz füzyonu!), kantitatif TOF, BIS, sürekli çekirdek ısı (36,5–37,0 °C) ve ileri KMP’de TEE/kardiyak debi monitörizasyonu!',
      ],
      airwayManagement: [
        'Bulber disfaji/aspirasyon riskinde Rokuronyum RSI (Süksinilkolin MUTLAK ✕!); laringoskopi taşikardisini önlemek için yeterli opioid/Lidokain/Esmolol!',
      ],
      inductionAndMaintenance: [
        'HKMP’de övolemi + SVR korunumu (Fenilefrin/Noradrenalin) + yavaş sinüs ritmi (60–75/dk); dilate KMP’de düşük EF desteği; saatlik KŞ (110–180 mg/dL) ve uzun vakada laktat/AKG takibi (laktatsız dengeli sıvı!).',
      ],
      ventilationFluidPosition: [
        'Kifoskolyozda akciğer koruyucu ventilasyon, aşırı PEEP’ten kaçınma (preload ↓!), pes kavus/kontraktür ve görme/işitme kaybı olan hastada özenli göz/sinir/bası koruması!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 (Atropin/Neostigmin taşikardisi ✕!), ağrısız ve taşikardisiz yumuşak ekstübasyon!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'KMP, aritmi öyküsü veya ağır kifoskolyozlu hastalar post-op HDU/YBÜ’de sürekli EKG/telemetri (en az 24–48 saat — geç aritmiler!), SpO₂/AKG, KŞ ve solunum fizyoterapisi altında izlenir.',
      ],
      analgesiaStrategy: [
        'Ağrı taşikardisini önleyen ancak solunumu baskılamayan multimodal analjezi (Parasetamol + USG rejyonal/titre epidural + düşük doz opioid).',
      ],
      delayedComplicationsAndResumeMeds: [
        'β-bloker, antiaritmik, insülin ve Omaveloksolon erken dönemde sürdürülür; post-op yeni dispne, çarpıntı veya ödemde hızla EKG, troponin, BNP ve yatak başı EKO yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'frda-cardiac-evolution-and-skyclarys',
      title: 'Friedreich Kardiyomiyopatisinin İki Yüzü (Erken HKMP vs Geç Dilate KMP) & Omaveloksolon (Skyclarys®)',
      badge: 'Kardiyak Spektrum & Yeni Tedavi',
      tone: 'indigo',
      items: [
        'Erken-Orta Faz (Hipertrofik KMP — %65–90): Kalın sert sol ventrikül, diyastolik disfonksiyon, çoğu kez korunmuş EF. Hemodinamik motto: “Dolu (preload), Sıkı (SVR), Yavaş (HR 60–75) ve Sinüs Ritmi!” → Hipotansiyonda Fenilefrin/Noradrenalin + sıvı, taşikardide Esmolol, inotrop/vazodilatör/tek doz spinal ✕!',
        'İleri Faz (Fibrotik Dilate KMP — LVEF < %45): Miyokard fibrozisiyle sistolik yetersizlik ve yüksek ventriküler aritmi/AF riski. Hemodinamik motto: “Aşırı sıvı yükünden kaçın, kardiyodepresanları azalt (Etomidat!), Noradrenalin/Dobutamin/Milrinon dengesi ve defibrilatör pedleri hazır!”',
        'Omaveloksolon (Skyclarys®): FRDA’da FDA/EMA onaylı ilk hastalık modifiye edici Nrf2 aktivatörüdür. Perioperatif dönemde ALT/AST yüksekliği, BNP artışı/sıvı retansiyonu ve güçlü CYP3A4 etkileşimleri açısından preop KCFT + BNP kontrolü şarttır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Friedreich Ataksisinde İki Hayati Kriz: HKMP Akut Hipotansiyon / Diyastolik Kollaps vs Malign Aritmi (Hızlı AF / VT)',
    subtitle: 'İndüksiyon/Vazodilatasyon Sonrası Refrakter Hipotansiyon veya Ani Taşiaritmide İlk 60 Saniye',
    triggers: [
      'Propofol bolüsü, tek doz spinal, hipovolemi veya kanama sonrası ani SVR/preload düşüşü (HKMP kollapsı!)',
      'Ağrı, hipoksemi, hipokalemi/hipomagnezemi veya Atropin/katekolamin maruziyeti (Hızlı AF / SVT / VT!)',
    ],
    recognition: [
      'HKMP KOLLAPSI: Ani derin hipotansiyon + refleks taşikardi + ST depresyonu (inotrop verildiğinde daha da kötüleşen tablo!)',
      'MALİGN ARİTMİ: Ani yüksek ventrikül hızlı AF (> 130/dk — atriyal kick kaybıyla şok!) veya hemodinamik olarak unstabil VT!',
    ],
    immediateSteps: [
      '1. HKMP AKUT HİPOTANSİYON İSE: Anestezi derinliğini hafiflet, DERHAL saf α vazopressör IV FENİLEFRİN (50–100 µg bolüsler / infüzyon) veya NORADRENALİN + hızlı dengeli sıvı bolüsü ver! Taşikardi eşlik ediyorsa IV ESMOLOL ile hızı 60–75/dk’ya çek — Efedrin, Adrenalin veya Dobutamin gibi taşikardi yapan inotroplardan KAÇIN (LVOT obstrüksiyonu ve diyastolik dolumu çökertir)!',
      '2. UNSTABİL HIZLI AF / VT İSE: HKMP hastası atriyal kasılmayı kaybettiğinde hızla şoka girer → VAKİT KAYBETMEDEN SENKRONİZE KARDİYOVERSİYON (100–200 J bifazik) uygula! Medikal ritim kontrolü için IV AMİODARON (150 mg, 10 dk’da → infüzyon) ve elektrolit düzeltmesi (K⁺ > 4,0 · Mg²⁺ > 2,0 mEq/L!) uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Acil Kardiyoversiyon Protokolünü Aç',
  },
  quickChecklist: [
    'Güncel transtorasik EKO (HKMP vs geç dilate KMP · LVEF · diyastolik fonksiyon), 12-derivasyon EKG (± Holter) ve kardiyoloji/ICD planı doğrulandı',
    'β-bloker ve antiaritmikler ameliyat sabahı verildi; HKMP için Fenilefrin/Noradrenalin, Esmolol, Amiodaron ve defibrilatör pedleri hazırlandı',
    'Süksinilkolin kesinlikle dışlandı; düşük doz Rokuronyum + kantitatif TOF + Sugammadeks (Atropin/Neostigmin taşikardisi ✕!) planlandı',
    'Ağır kifoskolyoz için SFT/AKG ve bulber disfaji aspirasyon koruması sağlandı; uzun yüksek doz Propofol TIVA’dan kaçınıldı',
    'Diyabette saatlik KŞ (110–180 mg/dL), Omaveloksolonda preop KCFT/BNP ve post-op 24–48 saat HDU/YBÜ telemetri izlemi ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipertrofik Kardiyomiyopati — HKMP (Preload, SVR, Sinüs Ritmi & LVOT Yönetimi Detayı)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Kardiyak',
    },
    {
      label: 'Dilate Kardiyomiyopati — DKMP (İleri Fibrotik FRDA Düşük EF Yönetimi)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyak',
    },
    {
      label: 'Mitokondriyal Hastalıklar (Frataksin / Kompleks I & Uzun Propofol İnfüzyon Dikkati)',
      href: '#arac=comorbidities&sub=mitochondrial-diseases',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Ağır Restriktif Akciğer, Kor Pulmonale & Skolyoz Cerrahisi Riski)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Diabetes Mellitus — DM (İnsülin Bağımlı Perioperatif Glisemik Protokol)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Amiyotrofik Lateral Skleroz — ALS (ORPHA:803 · Motor Nöron Sch Yasağı Karşılaştırması)',
      href: '#arac=comorbidities&sub=amyotrophic-lateral-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Malign Aritmiler Acil Protokolü (HKMP Hızlı AF / VT & Acil Kardiyoversiyon)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (HKMP SVR Koruması & Kardiyak Perfüzyon)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (HKMP Taşikardi Kırma & Diyastolik Dolum Koruması)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Atropinsiz / Taşikardisiz TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Friedreich’s Ataxia (ORPHA:95). German Society of Anaesthesiology and Intensive Care Medicine (A&I 2017;58:S81–S89).',
      type: 'orphan',
      note: 'HKMP/dilate KMP ve ani kardiyak ölüm, Süksinilkolin yasağı, NMB duyarlılığı, mitokondriyal Frataksin/Propofol dikkati ve nöroaksiyel yönetimi.',
    },
    {
      citation:
        'Corben LA, Collins V, Milne S, et al. Clinical Management Guidelines for Friedreich Ataxia: Best Practice in Rare Diseases. Orphanet J Rare Dis. 2022;17:415 & Orphanet (ORPHA:95).',
      type: 'guideline',
      note: 'Kardiyak tarama (EKO/EKG/Holter), skolyoz/solunum izlemi, insülin bağımlı diyabet ve multidisipliner perioperatif bakım.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Lynch DR, et al. (MOXIe Trial). Safety and Efficacy of Omaveloxolone in Friedreich Ataxia. Ann Neurol. 2021;89:212–225.',
      type: 'textbook',
      note: 'HKMP hemodinamik hedefleri, obstetrik titre epidural başarısı ve Omaveloksolon (Skyclarys®) KCFT/BNP/CYP3A4 profili.',
    },
  ],
};
