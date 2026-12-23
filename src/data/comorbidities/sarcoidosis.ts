import { ComorbidityDefinition } from '../../types/comorbidities';

export const sarcoidosis: ComorbidityDefinition = {
  id: 'sarcoidosis',
  name: 'Sarkoidoz (Çoklu Sistem Granülomatöz Hastalık · Pulmoner, Kardiyak ve Hava Yolu Tutulumu)',
  englishName:
    'Sarcoidosis — Multisystem Noncaseating Granulomatous Disease (Scadding Stages 0–IV, Cardiac Sarcoidosis, Laryngeal Airway, Neurosarcoidosis & Hypercalcemia)',
  shortCode: 'Sarkoidoz',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['romatolojik_immunolojik', 'kardiyovaskuler', 'norolojik_noromuskuler'],
  aliases: [
    'Sarkoidoz',
    'Sarkoidozis',
    'Sarcoidosis',
    'Kardiyak Sarkoidoz',
    'Cardiac Sarcoidosis',
    'Laringeal Sarkoidoz',
    'Nörosarkoidoz',
    'Neurosarcoidosis',
    'Scadding Evrelemesi',
    'Löfgren Sendromu',
    'Heerfordt Sendromu',
    'Lupus Pernio',
    'Non-Kazeifiye Granülom',
    'Bilateral Hiler Lenfadenopati',
    'Hiperkalsemi 1-alfa Hidroksilaz',
    'SAPH',
    'Grup 5 Pulmoner Hipertansiyon',
  ],
  tags: [
    { label: 'Gizli Kardiyak Tutulum (%25 Otopsi): Ani Tam AV Blok / VT · Pre-Op EKG Şart', tone: 'rose' },
    { label: 'Supraglottik / Laringeal Granülom (Lupus Pernio!) → Beklenmedik Zor Hava Yolu', tone: 'amber' },
    { label: 'Hiperkalsemi (1α-Hidroksilaz) · Nörosarkoidoz (DI / Kraniyal Sinir) · Grup 5 PH', tone: 'indigo' },
    { label: 'ATS 2020 · ERS 2021 · AHA Kardiyak Sarkoidoz 2024 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · AHA Cardiac Sarcoidosis 2024 · ERS Sarcoidosis Treatment 2021 · ATS Sarcoidosis Diagnosis 2020 · Stoelting’s 8. Baskı',
  summary:
    'Sarkoidoz, etiyolojisi tam bilinmeyen, başta akciğer ve intratorasik lenf nodları (> %90) olmak üzere tüm organları tutabilen çoklu sistemli, non-kazeifiye (kazeifikasyon göstermeyen) epiteloid granülomatöz bir hastalıktır. Perioperatif anestezi yönetimi yalnızca restriktif/obstrüktif akciğer tutulumundan (Scadding Evre 0–IV ve WHO Grup 5 pulmoner hipertansiyon) ibaret değildir; kliniği asıl belirleyen dört gizli sistemik tuzaktır: (1) Kardiyak sarkoidoz (interventriküler septum infiltrasyonuna bağlı ani tam AV blok, ventriküler taşikardi, kardiyomiyopati ve ani ölüm — tüm hastalarda preoperatif EKG zorunludur!), (2) Supraglottik / laringeal sarkoidoz (kalınlaşmış “türban” epiglot ve endobronşiyal daralma nedeniyle beklenmedik zor entübasyon ve postekstübasyon stridor!), (3) Makrofaj 1α-hidroksilaz kaynaklı kalsitriol artışı ile hiperkalsemi (%10–15), nefrokalsinoz ve böbrek yetmezliği, (4) Nörosarkoidoz (kraniyal sinir felçleri, santral diyabetes insipidus, hipopitüitarizm, spinal kord tutulumu) ile kronik kortikosteroid / immünsüpresif (Metotreksat, anti-TNFα) tedavidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — GİZLİ KARDİYAK AV BLOK, LARİNGEAL ZOR HAVA YOLU VE HİPERKALSEMİ',
    message:
      '1) HER SARKOİDOZ HASTASINDA (ASEMPTOMATİK OLSA BİLE!) PREOPERATİF 12 DERİVASYONLU EKG ÇEK — ÇARPINTI, SENKOP, PR UZAMASI, DAL BLOĞU VEYA VENTRİKÜLER EKTOPİ VARSA KARDİYAK SARKOİDOZ (ANİ TAM AV BLOK / VT) AÇISINDAN EKO + HOLTER + KARDİYAK MR OLMADAN ELEKTİF CERRAHİYE ALMA; İNTRAOPERATİF EKSTERNAL PACİNG / DEFİBRİLATÖR PEDLERİNİ HAZIR TUT! 2) SES KISIKLIĞI, STRİDOR, DİSFAJİ VEYA LUPUS PERNİO (BURUN/YANAK LEZYONU) VARSA SUPRAGLOTTİK / LARİNGEAL SARKOİDOZ AÇISINDAN PRE-OP KBB NAZOFARİNGOSKOPİ YAPTIR VE KÜÇÜK ÇAPLI ETT + VİDEO LARİNGOSKOP / UYANIK FİBEROPTİK HAZIRLA! 3) PRE-OP SERUM KALSİYUM (İYONİZE / DÜZELTİLMİŞ Ca²⁺) VE KREATİNİN BAK — AĞIR HİPERKALSEMİDE TİYAZİD VE D VİTAMİNİNDEN KAÇIN, ELEKTİF CERRAHİYİ DÜZELTENE KADAR ERTELE! 4) KRONİK STEROİD VEYA HİPOFİZ NÖROSARKOİDOZUNDA STRES DOZ IV HİDROKORTİZON VER; METOTREKSAT KULLANAN HASTADA N₂O KULLANMA!',
  },
  cockpitHighlights: [
    {
      label: 'En Ölümcül Gizli Tutulum',
      value: 'Kardiyak (Tam AV Blok · VT)',
      detail: 'Klinik %5, otopsi/MR %25! Asemptomatikte bile EKG şart; şüphede EKO/MR + odada pacing/defibrilatör hazır.',
      tone: 'rose',
    },
    {
      label: 'Hava Yolu Tuzağı',
      value: 'Supraglottik / Türban Epiglot',
      detail: 'Ses kısıklığı, stridor veya lupus pernio = KBB endoskopi! Küçük ETT (5,5–6,5), video laringoskop, kaf kaçak testi.',
      tone: 'amber',
    },
    {
      label: 'Metabolik ve Nörolojik',
      value: 'Hiperkalsemi · DI · CN VII',
      detail: 'Granülom 1α-hidroksilaz → Ca²⁺ ↑, kısa QT, KBH · Nörosarkoidoz → kraniyal felç, diyabetes insipidus, spinal tutulum.',
      tone: 'indigo',
    },
    {
      label: 'Akciğer ve İlaç Yönetimi',
      value: 'Mikst SFT · Grup 5 PH · Steroid',
      detail: 'Restriktif + obstrüktif (%20–50) patern · Evre IV’te >%50 PH · Stres doz Hidrokortizon · Metotreksat + N₂O ✕.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Pulmoner Mekanik (Restriktif + Obstrüktif Mikst Patern ve Grup 5 PH): Diğer interstisyel akciğer hastalıklarından farklı olarak sarkoidoz hem parankimal fibrozisle restriktif (FVC ↓, TLC ↓, DLCO ↓) hem de endobronşiyal granülomlar, mukozal ödem ve bronşiyal hiperreaktivite ile obstrüktif (%20–50 olguda FEV₁/FVC ↓!) patern gösterebilir. İleri Evre IV hastalarının > %50’sinde fibrozis, granülomatöz pulmoner vaskülopati, dev hiler lenf nodu basısı ve/veya sol kalp tutulumunun birleşimiyle WHO Grup 5 sarkoidoz ilişkili pulmoner hipertansiyon (SAPH) gelişir.',
    'Kardiyak Sarkoidoz Elektrofizyolojisi (AHA 2024): Granülomlar özellikle bazal interventriküler septum ve His–Purkinje iletim sistemini hedef alır → ani yüksek dereceli/tam AV blok, sağ/sol dal bloğu, skar ilişkili re-entran monomorfik ventriküler taşikardi (VT), papiller kas disfonksiyonu ve dilate/restriktif kardiyomiyopati oluşturur. Genç/orta yaşlı bir erişkinde açıklanamayan tam AV blok veya VT’nin önde gelen nedenlerindendir.',
    'Üst Hava Yolu ve Laringeal Tutulum: Olguların %0,5–5’inde (özellikle burun/yanak cilt lezyonu olan lupus pernio hastalarında çok daha sık!) epiglot, ariepiglottik kıvrımlar ve bant ventriküllerde soluk, sert, ödemli granülomatöz infiltrasyon (“türban epiglot”) oluşur. Gerçek vokal kordlar görece korunduğu için hasta yalnızca hafif ses değişikliği tarif edebilir ancak laringoskopide glottik giriş beklenmedik biçimde tamamen daralmış olabilir!',
    'Kalsitriol Aracılı Hiperkalsemi ve Endokrin / Nörolojik Tutulum: Aktif granülom makrofajları PTH’den bağımsız 1α-hidroksilaz üreterek 25(OH)D’yi aktif 1,25(OH)₂D’ye (kalsitriol) çevirir → hiperkalsemi (%10–15), hiperkalsiüri (%30–40), kısa QT, vazokonstriksiyon, nefrokalsinoz ve akut/kronik böbrek hasarı gelişir. Nörosarkoidozda (%5–10) hipotalamus–hipofiz tutulumu santral diyabetes insipidus (poliüri, ağır hipernatremi!) ve sekonder adrenal yetmezlik; kraniyal tutulum ise fasiyal (CN VII) veya optik (CN II) sinir felci yaratır.',
  ],
  severityClassification: {
    title: 'Pulmoner Scadding Evrelemesi (0–IV) ve Kritik Ekstrapulmoner Tutulum Matrisi',
    rows: [
      {
        stage: 'Scadding Evre 0 ve Evre I (Normal Grafi veya İzole Bilateral Hiler LAP)',
        criteria:
          'Evre 0: Normal akciğer grafisi (izole ekstrapulmoner / kardiyak / nörosarkoidoz olabilir!) · Evre I: İzole BHL (çoğu asemptomatik, %60–80 spontan remisyon; Löfgren sendromu: BHL + eritema nodozum + artrit)',
        anestheticImplication:
          'Pulmoner risk düşük olsa da Evre 0/I olması KARDİYAK SARKOİDOZU DIŞLAMAZ! Mutlaka 12 derivasyonlu EKG, serum Ca²⁺ ve semptom taraması yap; kalp ve hava yolu normalse standart anesteziyle güvenle ilerlenebilir.',
      },
      {
        stage: 'Scadding Evre II ve Evre III (Parankimal İnfiltrat ± BHL)',
        criteria:
          'BHL + parankimal infiltrat (Evre II) veya yalnız parankimal infiltrat (Evre III); hafif–orta restriktif/obstrüktif SFT bozukluğu, DLCO düşüşü, bronşiyal hiperreaktivite; sıklıkla oral steroid / Metotreksat tedavisi altında',
        anestheticImplication:
          'Pre-op SFT/DLCO, EKG ve Ca²⁺ bak. Bronkospazma karşı Sevofluran/Propofol ve bronkodilatör hazırla; VT 6 mL/kg PBW + düşük–orta PEEP (4–6 cmH₂O) + düşük FiO₂; kronik steroidde stres doz Hidrokortizon, Metotreksat kullananlarda N₂O ✕!',
      },
      {
        stage: 'Scadding Evre IV (İleri Pulmoner Fibrozis · Bal Peteği · SAPH / Grup 5 PH)',
        criteria:
          'Geri dönüşümsüz üst/orta zon fibrozisi, traksiyon bronşektazisi, kavitasyon/aspergilloma (hemoptizi riski!), ağır DLCO düşüşü (< %40), kronik hipoksemi ve > %50 oranında Grup 5 pulmoner hipertansiyon',
        anestheticImplication:
          'YÜKSEK PERİOPERATİF RİSK! Frenik koruyucu rejyonal anestezi 1. tercih (interskalen blok ✕!). Genel anestezi şartsa invaziv arter, düşük VT (5–6 mL/kg PBW), düşük PEEP (4–6 cmH₂O), OAB ≥ mPAP (Noradrenalin / Vazopressin), N₂O ✕ ve post-op YBÜ!',
      },
      {
        stage: 'Kardiyak Sarkoidoz (İzole veya Sistemik — AHA 2024 Yüksek Risk)',
        criteria:
          'PR uzaması, Mobitz II / Tam AV blok, RBBB/LBBB, monomorfik/polimorfik VT, LVEF < %50, Kardiyak MR’da geç gadolinyum tutulumu (LGE) veya FDG-PET aktif inflamasyon; çoğu hastada kalp pili / ICD mevcut',
        anestheticImplication:
          'EKSTREM ARİTMİ VE ANİ ÖLÜM RİSKİ! Aktif/tanısız kardiyak bulguda elektif cerrahiyi ertele (Kardiyoloji / Elektrofizyoloji onayı!). İntraop 5 derivasyon EKG, hazır transkutanöz pacing/defibrilatör pedleri, CIED mıknatıs/programlama protokolü, QT uzatan ajanlardan kaçınma ve post-op 24–48 sa telemetri!',
      },
      {
        stage: 'Laringeal / Üst Hava Yolu veya Nörosarkoidoz Tutulumu',
        criteria:
          'Laringeal: Ses kısıklığı, stridor, disfaji, lupus pernio, türban epiglot · Nörolojik: CN VII/II felci, nöbet, santral diyabetes insipidus (poliüri/Na⁺ ↑), hipopitüitarizm, spinal kord tutulumu',
        anestheticImplication:
          'Laringeal: Pre-op KBB endoskopi, video laringoskop / uyanık fiberoptik + küçük çaplı ETT + ekstübasyonda kaf kaçak testi! Nörolojik: Nöraksiyel blok öncesi spinal tutulumu dışla; DI varsa serum Na⁺ + idrar dansitesi + Desmopressin (DDAVP); hipopitüitarizmde stres doz Hidrokortizon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Asemptomatik Olsa Bile Her Sarkoidoz Hastasında Kardiyak Tutulumu (EKG!) Tara',
      content:
        'ATS 2020 ve AHA 2024 kılavuzları: Kardiyak sarkoidoz klinik olarak yalnızca %5 saptanır ama otopsi ve Kardiyak MR serilerinde %25’e ulaşır ve ilk bulgusu ameliyathanede ani tam AV blok veya ölümcül VT olabilir! Her hastada 12 derivasyonlu EKG çek; en küçük iletim kusuru, senkop veya çarpıntı varsa Kardiyoloji (EKO + Holter + Kardiyak MR) onayı olmadan elektif cerrahiye alma.',
    },
    {
      number: 2,
      title: 'Laringeal / Supraglottik Sarkoidozu Atlamadan Hava Yolunu Planla (Lupus Pernio = Kırmızı Bayrak!)',
      content:
        'Ses kısıklığı, boğazda takılma, inspiratuar stridor, disfaji veya yüz/burun cildinde lupus pernio lezyonu olan her sarkoidoz hastasında preoperatif KBB fleksibl laringoskopi yaptır. Supraglottik ödem/granülom varsa video laringoskopi veya uyanık fiberoptik entübasyon, küçük çaplı ETT (5,5–6,5 mm) ve ekstübasyon öncesi mutlaka kaf kaçak testi (cuff leak) + steroid/rasemik adrenalin hazırlığı yap.',
    },
    {
      number: 3,
      title: 'Hiperkalsemiyi ve Böbrek Fonksiyonunu Preoperatif Düzelt — Kısa QT ve İlaç Birikimine Dikkat',
      content:
        'Preoperatif iyonize (veya albümine düzeltilmiş) Ca²⁺, kreatinin ve elektrolit kontrolü şarttır. Belirgin hiperkalsemi (> 11,5–12 mg/dL) aritmi, hipertansiyon, poliüri/dehidratasyon ve nöromusküler bloker yanıtında değişkenlik yaratır → elektif cerrahi öncesi IV izotonik hidrasyon ve kortikosteroidle (1α-hidroksilaz inhibisyonu!) düşür; tiyazid diüretik, D vitamini ve kalsiyum içeren sıvılardan kaçın.',
    },
    {
      number: 4,
      title: 'Akciğer Tutulumu Hem Restriktif Hem Obstrüktif Olabilir — Fibroziste Düşük PEEP ve Grup 5 PH Koruması',
      content:
        'Evre II–IV sarkoidozda hava yolu hiperreaktivitesi (%20–50) nedeniyle Desfluran gibi irrite edici ajanlardan kaçın, inhale bronkodilatörü hazır tut. İleri fibrotik Evre IV ve Grup 5 PH’de ise VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), düşük FiO₂, kısıtlayıcı sıvı, N₂O yasağı ve OAB ≥ mPAP (Noradrenalin / Vazopressin) sağla.',
    },
    {
      number: 5,
      title: 'Nörosarkoidozda Diyabetes İnsipidus, Hipopitüitarizm ve Spinal Kord Taramasını Unutma',
      content:
        'Hipotalamus–hipofiz tutulumlu sarkoidoz hastasında santral diyabetes insipidus (poliüri > 3–4 L/gün, idrar dansitesi < 1.005, hipernatremi) ve sekonder adrenal yetmezlik bulunabilir — intraoperatif saatlik idrar çıkışı, seri serum Na⁺, gerekirse Desmopressin (DDAVP) ve stres doz Hidrokortizon uygula! Spinal kord veya meningeal nörosarkoidoz varsa nöraksiyel blok öncesi mevcut defisitleri belgele ve nöroloji/MR bulgusunu değerlendir.',
    },
    {
      number: 6,
      title: 'Kronik Steroid, Metotreksat (N₂O ✕!), Hidroksiklorokin (QT!) ve Anti-TNFα İlaç Etkileşimlerini Yönet',
      content:
        'Kronik Prednizon alanlarda stres doz IV Hidrokortizon ekle. Metotreksat kullananlarda N₂O (metiyonin sentaz / folat yolu inhibisyonuyla kemik iliği ve nörotoksisiteyi ağırlaştırır!) ve yüksek doz NSAİİ’den kaçın; Hidroksiklorokin alanlarda QT uzatan ajanları (Ondansetron + Haloperidol/Amiodaron birleşimi) dikkatle izle.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kardiyak Ritim ve İletim',
      direction: 'stable',
      target: 'Sinüs ritmi · AV blok / VT uyanıklığı (EKG + hazır pacing/defibrilatör pedleri)',
      rationale:
        'Bazal septum granülomları vagal uyarı, hipoksi veya elektrolit kaymasıyla ani tam AV bloğa veya VT’ye dönebilir.',
    },
    {
      parameter: 'Serum Kalsiyum (Düzeltilmiş / İyonize Ca²⁺) ve Sodyum (DI Varsa)',
      direction: 'stable',
      target: 'Normokalsemi (Ca²⁺ < 10,5–11 mg/dL) · Nörosarkoidoz DI’da Na⁺ 135–145 mEq/L',
      rationale:
        'Hiperkalsemi aritmileri (kısa QT), hipertansiyonu ve böbrek hasarını; kontrolsüz DI ise hızla ağır hipernatremi ve hipovolemiyi tetikler.',
    },
    {
      parameter: 'Ventilasyon ve Grup 5 PH (Evre III–IV)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 4–6 cmH₂O · Pplato < 28–30 cmH₂O · OAB ≥ mPAP',
      rationale:
        'Fibrotik akciğerde yüksek PEEP barotravma ve sağ ventrikül çöküşü yapar; hipoksi/hiperkapni/asidoz PVR’yi artırır.',
    },
    {
      parameter: 'Kan Şekeri (Kronik / Stres Doz Steroid Altında)',
      direction: 'stable',
      target: '140–180 mg/dL',
      rationale: 'Steroid tedavisi perioperatif hiperglisemi ve yara enfeksiyonu riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Metotreksat Kullanan veya Evre IV / Grup 5 PH’li Sarkoidoz Hastasında Azot Protoksit (N₂O)',
        detail:
          'N₂O B12 bağımlı metiyonin sentazı inaktive ederek Metotreksatın hematolojik ve mukozal/nörolojik toksisitesini sinerjistik biçimde artırır; ayrıca fibrotik akciğerde PVR’yi ve pnömotoraks riskini yükseltir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Hiperkalsemik Sarkoidoz Hastasında Tiyazid Diüretikler, D Vitamini ve Kalsiyum İçeren Yüksek Volüm Sıvılar',
        detail:
          'Tiyazidler renal kalsiyum atılımını azaltarak hiperkalsemiyi ağırlaştırır; D vitamini granülom 1α-hidroksilazı için doğrudan substrat sağlar; yüksek hacimli kalsiyumlu sıvılar (Ringer Laktat) serum kalsiyumunu artırabilir.',
        alternative: 'İzotonik %0,9 NaCl ile hidrasyon + kortikosteroid (ve hiperkalsemi krizinde normovolemi sağlandıktan sonra kıvrım diüretiği / kalsitonin).',
      },
      {
        agent: 'Laringeal / Supraglottik Sarkoidozda Zorlayıcı Kör Entübasyon ve Büyük Çaplı ETT',
        detail:
          'Ödemli ve frajil supraglottik granülomlarda tekrarlayan kör denemeler masif laringeal ödem, kanama ve “entübe edilemez / ventile edilemez” (CICO) krizi yaratır.',
        alternative: 'Pre-op KBB endoskopisi, 1. geçişte video laringoskopi veya uyanık fiberoptik entübasyon + küçük çaplı ETT (5,5–6,5 mm).',
      },
      {
        agent: 'Kardiyak Sarkoidoz / AV Blok Riskinde Kontrolsüz AV Düğüm Baskılayıcıları ve QT Uzatan Kombinasyonlar',
        detail:
          'Yüksek doz β-bloker, Verapamil/Diltiazem, Digoksin (özellikle hiperkalsemide dijital toksisitesi!) veya güçlü vagotonik uyaranlar sınırda olan iletim sisteminde tam AV blok tetikler; Hidroksiklorokin ile ek QT uzatan ajanlar Torsades riskini artırır.',
        alternative: 'Kardiyoloji onaylı ritim planı; odada Atropin, İzoprenalin/Adrenalin ve transkutanöz pacing hazır!',
      },
      {
        agent: 'İleri Evre IV Fibrotik Sarkoidozda İnterskalen Brakiyal Pleksus Bloğu',
        detail:
          'Frenik sinir paralizisi kısıtlı FVC’yi %25–30 daha düşürerek akut solunum yetmezliğine yol açar.',
        alternative: 'Aksiller, infraklaviküler veya diyafram koruyucu distal periferik sinir blokları.',
      },
    ],
    caution: [
      {
        agent: 'Desfluran (Hava Yolu Hiperreaktivitesi ve Endobronşiyal Sarkoidozda)',
        detail:
          'Sarkoidozlu hastaların %20–50’sinde obstrüktif hava yolu hiperreaktivitesi mevcuttur; Desfluran öksürük ve bronkospazmı tetikleyebilir (Sevofluran veya Propofol TIVA daha güvenlidir).',
      },
      {
        agent: 'NSAİİ’ler (Metotreksat, Kronik Steroid, Hiperkalsemi veya Nefrokalsinoz / KBH Varlığında)',
        detail:
          'Metotreksatın renal klirensini azaltarak toksisiteyi artırır, steroidle GİS kanama riskini ve hiperkalsemik böbrekte ABH riskini yükseltir.',
        alternative: 'Parasetamol + rejyonal bloklar.',
      },
      {
        agent: 'Nöromusküler Blokerler (Hiperkalsemi, Miyopati veya Böbrek Yetmezliğinde)',
        detail:
          'Hiperkalsemi ve sarkoidoz miyopatisi/nöropatisi NMB yanıtını öngörülemez kılabilir; böbrek yetmezliğinde aminosteroidlerin eliminasyonu uzar → kantitatif TOF monitörizasyonu + Sugammadeks (veya ağır KBH’de Sisatrakuryum) kullan!',
      },
      {
        agent: 'Süksinilkolin (Spinal Kord Nörosarkoidozu veya Ağır Hiperkalemili KBH’de)',
        detail:
          'Spinal kord tutulumu/denervasyon veya renal hiperkalemide fatal hiperkalemik arrest riski taşır → Roküronyum tercih et.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Periferik Sinir Blokları (Spinal Nörosarkoidoz Yoksa ve Frenik Koruyucuysa)',
        detail:
          'Özellikle laringeal tutulumu veya Evre IV fibrozisi olan hastalarda hava yolu travması ve pozitif basınçlı ventilasyon riskini ortadan kaldırır.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Kısa Etkili Opioid (Remifentanil / Fentanil)',
        detail:
          'Bronkodilatör ve hava yolu dostu profil sunar; kardiyak sarkoidozda aşırı miyokard depresyonundan kaçınmak için yavaş titre edilir.',
      },
      {
        agent: 'IV Hidrokortizon (Stres Doz Steroid ve Laringeal Ödem Profilaksisi)',
        detail:
          'Kronik steroid veya hipopitüitarizm kaynaklı adrenal yetmezliği önler ve laringeal manipülasyon sonrası supraglottik ödemi azaltır.',
      },
      {
        agent: 'Desmopressin (DDAVP — Santral Diyabetes İnsipiduslu Nörosarkoidozda)',
        detail:
          'Perioperatif poliüri ve hipernatremiyi kontrol altında tutar (serum Na⁺ sık izlenerek titre edilir!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Kortikosteroidler (Prednizon / Metilprednizolon — 1. Basamak Tedavi)',
        action: 'stress_dose',
        actionLabel: 'KESME — CERRAHİ STRESE GÖRE STRES DOZ IV HİDROKORTİZON EKLE',
        timing: 'Sabah oral dozu alınır; orta/majör cerrahide indüksiyonda 50–100 mg IV Hidrokortizon ve postoperatif idame planlanır.',
        rationale: 'Hem adrenal krizi hem de sarkoidoz/hiperkalsemi alevlenmesini önler.',
      },
      {
        drugClass: 'Klasik İmmünsüpresifler (Metotreksat, Azatiyoprin, Leflunomid, Mikofenolat, Hidroksiklorokin)',
        action: 'continue',
        actionLabel: 'ÇOĞUNDA DEVAM ET · METOTREKSATTA N₂O ✕ · CBC / KCFT / QT KONTROL ET',
        timing: 'Güncel ACR/AAHKS ve ERS yaklaşımıyla non-biyolojik DMARD’lar çoğu elektif cerrahide sürdürülür; pre-op sitopeni ve hepatotoksisite kontrol edilir.',
        rationale: 'Kesilmeleri hastalık alevlenmesi (özellikle kardiyak/nörosarkoidozda tehlikeli!) riski taşır.',
      },
      {
        drugClass: 'Biyolojik Ajanlar — Anti-TNFα (İnfliksimab, Adalimumab — Dirençli Kardiyak / Nörosarkoidoz)',
        action: 'individualize',
        actionLabel: 'ROMATOLOJİ / GÖĞÜS İLE DOZ ZAMANLAMASI (MAJÖR CERRAHİDE DOZ SONUNA PLANLA)',
        timing: 'Majör enfeksiyon riskli elektif cerrahiler (örn. protez) bir sonraki dozun hemen öncesine (doz aralığının sonuna) planlanır; yara iyileşince (~14 gün sonra) yeniden başlanır.',
        rationale: 'Postoperatif cerrahi alan enfeksiyonu riskini azaltırken ağır kardiyak/nörolojik alevlenmeyi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni / Değerlendirilmemiş Kardiyak Bulgular (Senkop, Yeni AV Blok, Dal Bloğu, VT veya Düşük LVEF)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ KESİNLİKLE ERTELE · KARDİYOLOJİ / EKO / KARDİYAK MR',
      detail:
        'Tanısız kardiyak sarkoidozda perioperatif ani tam AV blok ve ventriküler fibrilasyon/ani ölüm riski çok yüksektir; cihaz (ICD/pacer) ve immünsüpresyon değerlendirmesi şarttır.',
    },
    {
      condition: 'Değerlendirilmemiş Ses Kısıklığı, İnspiratuar Stridor veya Semptomatik Üst Hava Yolu / Laringeal Tutulum',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KBB FLEKSİBL NAZOFARİNGOSKOPİ',
      detail:
        'Supraglottik granülomların yaygınlığı ve glottik açıklık görülmeden elektif genel anesteziye alınmamalıdır.',
    },
    {
      condition: 'Orta–Ağır Hiperkalsemi (Düzeltilmiş Ca²⁺ > 11,5–12 mg/dL) veya Kontrolsüz Santral Diyabetes İnsipidus (Na⁺ > 150 mEq/L)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · METABOLİK OPTİMİZASYON',
      detail:
        'IV izotonik hidrasyon, kortikosteroid (veya DI’da DDAVP) ile elektrolitler ve böbrek fonksiyonu stabilize edilmeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil Evre I–III Sarkoidoz (Normal EKG, Normokalsemi, Hava Yolu ve Kardiyak Tutulum Yok)',
      decision: 'proceed',
      decisionLabel: 'STEROİD VE İLAÇ ÖNLEMLERİYLE İLERLENEBİLİR',
      detail:
        'Mevcut kronik tedaviye göre stres doz steroid ve Metotreksat/N₂O uyarısı dikkate alınarak güvenle anestezi uygulanabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Çoklu Organ Tutulum Taraması: Pulmoner evre (Scadding 0–IV) ve dispne/efor kapasitesi; kardiyak semptomlar (senkop, çarpıntı, göğüs ağrısı, ICD/pil varlığı); üst hava yolu belirtileri (ses kısıklığı, stridor, disfaji, burun tıkanıklığı, lupus pernio); nörolojik belirtiler (kraniyal sinir felci, poliüri/polidipsi, nöbet, ekstremite güçsüzlüğü); göz (üveit), böbrek taşı ve karaciğer öyküsü.',
        'İlaç Öyküsü: Güncel veya son 1 yılda sistemik steroid dozu, Metotreksat, Hidroksiklorokin, anti-TNFα ve DDAVP kullanımı.',
      ],
      diagnosticsAndLabs: [
        'Tüm Hastalarda Zorunlu Temel Paket (ATS 2020 / AHA 2024): 12 derivasyonlu EKG (asemptomatikte bile!), serum kalsiyum (albümine düzeltilmiş veya iyonize Ca²⁺), kreatinin/BUN, KCFT, tam kan sayımı ve güncel akciğer grafisi.',
        'Endikasyona Göre İleri Tetkikler: EKG anormalliği veya kardiyak semptomda EKO + 24–72 sa Holter + Kardiyak MR/FDG-PET; Evre II–IV’te SFT + DLCO + EKO (Grup 5 PH taraması!); ses kısıklığı/lupus pernioda KBB fleksibl nazofaringoskopi; poliüride serum Na⁺ + idrar osmolalitesi/dansitesi.',
      ],
      optimizationAndConsults: [
        'Kardiyak sarkoidozda Kardiyoloji/CIED ekibi (pil/ICD mıknatıs ve programlama raporu); laringeal tutulumda KBB (zor hava yolu planı); hiperkalsemi/DI’da Dahiliye/Endokrinoloji ile preoperatif optimizasyon tamamlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun Vakada Rejyonal Anestezi: Laringeal tutulumda veya Evre IV fibroziste entübasyondan kaçınmak büyük avantaj sağlar (ancak spinal nörosarkoidozda nöraksiyel blok öncesi MR/nörolojik durum değerlendirilir; Evre IV’te interskalen blok ✕!).',
        'Genel Anestezi: Sevofluran veya Propofol TIVA + kısa etkili opioid; Metotreksat kullananlarda veya Evre IV/PH’de N₂O kesinlikle kullanılmaz.',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG (V5 + II — AV blok ve ventriküler ektopi takibi!), kantitatif TOF monitörü; kardiyak sarkoidoz, Evre IV veya majör cerrahide invaziv arteriyel kateter ve odada hazır transkutanöz pacing / defibrilatör pedleri; DI varsa saatlik idrar çıkışı ve seri serum Na⁺; kronik steroidde kan şekeri takibi.',
      ],
      airwayManagement: [
        'Laringeal/Supraglottik Tutulum Şüphesinde: Video laringoskopi veya uyanık fiberoptik entübasyon, küçük çaplı ETT (5,5–6,5 mm), atravmatik tek geçiş ve ekstübasyon öncesi mutlaka kaf kaçak testi (cuff leak) + IV Deksametazon / Hidrokortizon!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Evre II–IV’te VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), Pplato < 28–30 cmH₂O, bronkospazm varsa inhale Salbutamol ve uzun ekspirasyon.',
        'Sıvı ve Pozisyonlama: Hiperkalsemi eğiliminde yüksek volüm kalsiyumlu sıvılar yerine izotonik/dengeli strateji; Evre IV/PH’de kısıtlayıcı övolemi; kronik steroid alanlarda osteoporoz ve kırılgan cilt nedeniyle nazik pozisyonlama ve basınç noktalarının özenle desteklenmesi!',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), tam uyanık ve baş 30–45° yukarıda ekstübasyon. Laringeal tutulumu olan hastalarda ekstübasyon sonrası ilk birkaç saatte geç supraglottik ödem / stridor açısından rasemik adrenalin ve reentübasyon seti PACU’da hazır bulundurulur.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Kardiyak sarkoidozda en az 24–48 saat sürekli EKG telemetri (geç AV blok / VT riski!); laringeal tutulumda yakın hava yolu/stridor izlemi; Evre IV / Grup 5 PH’de YBÜ / ara YBÜ takibi; DI’da 4–6 saatlik serum Na⁺ ve idrar dengesi izlemi.',
      ],
      analgesiaStrategy: [
        'Parasetamol ve rejyonal blok merkezli multimodal analjezi; Metotreksat, kronik steroid veya böbrek tutulumu varsa NSAİİ’lerden kaçın.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Stres doz steroid azaltımı planlanır, oral alımla birlikte kronik immünsüpresifler sürdürülür (anti-TNFα yara iyileşmesine göre); postoperatif hiperkalsemi veya diyabetes insipidus alevlenmesi açısından elektrolit takibi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'sarcoid-cardiac-aha-2024',
      title: 'Kardiyak Sarkoidoz: Sessiz Katil ve AHA 2024 Perioperatif Güvenlik Kuralları',
      badge: 'AHA 2024 · Ani AV Blok / VT',
      tone: 'rose',
      items: [
        'Neden Bu Kadar Kritik?: Sarkoidoz ölümlerinin önemli bir bölümü önceden tanı almamış kardiyak tutulumdan kaynaklanır. Bazal interventriküler septum granülomları normal görünen bir hastada anestezi indüksiyonunda ani tam AV blok, polimorfik/monomorfik VT veya kardiyojenik şok yaratabilir.',
        'Tarama Algoritması (ATS 2020 & AHA 2024): Her sarkoidoz hastasında 12 derivasyonlu EKG zorunludur. Çarpıntı, senkop, açıklanamayan dispne veya EKG anormalliği (PR > 200 ms, RBBB, LBBB, sol aks, Q dalgası, PVC) varsa Transtorasik EKO + Holter + Kardiyak MR (LGE) veya FDG-PET yapılır.',
        'Ameliyathane Hazırlığı: Bilinen veya şüpheli kardiyak sarkoidozda transkutanöz pacing/defibrilatör pedlerini indüksiyon öncesi hastaya yapıştır; K⁺ (> 4,0) ve Mg²⁺ (> 2,0) optimize et; kalp pili/ICD varsa CIED protokolünü uygula; yüksek doz β-bloker veya dijital (özellikle hiperkalsemide!) ile iletimi çökertme!',
      ],
    },
    {
      id: 'sarcoid-laryngeal-airway',
      title: 'Üst Hava Yolu ve Laringeal Sarkoidoz: “Türban Epiglot” ve Zor Hava Yolu Stratejisi',
      badge: 'KBB · Zor Hava Yolu',
      tone: 'amber',
      items: [
        'Klinik İpuçları: Ses kısıklığı, boğuk ses, inspiratuar stridor, yutma güçlüğü, uyku apnesi ve özellikle burun/yanaklarda morumsu-kırmızı plaklar olan lupus pernio (üst hava yolu tutulumunun en güçlü cilt belirteci!).',
        'Anatomik Özellik: Granülomlar en sık supraglottik bölgeyi (epiglot, ariepiglottik kıvrımlar, aritenoidler) kalınlaştırır; gerçek vokal kordlar çoğunlukla korunduğundan preoperatif muayenede kolayca gözden kaçabilir. Ayrıca büyük mediastinal/hiler lenf nodları trakea veya ana bronşlara dıştan bası yapabilir.',
        'Anestezi Planı: Şüphede mutlaka pre-op KBB fleksibl nazofaringoskopi + gerekirse boyun/toraks BT. Küçük çaplı ETT (5,5–6,5 mm), video laringoskop ve uyanık fiberoptik hazırla; atravmatik tek geçişle entübe et; ekstübasyon öncesi kaf kaçak testi (cuff leak) + IV Deksametazon/Hidrokortizon uygula ve PACU’da stridor açısından yakından izle!',
      ],
    },
    {
      id: 'sarcoid-hypercalcemia-neurosarcoid',
      title: 'Hiperkalsemi (1α-Hidroksilaz) ve Nörosarkoidoz (Diyabetes İnsipidus / Spinal Tutulum)',
      badge: 'Endokrin · Nöro · Renal',
      tone: 'indigo',
      items: [
        'Hiperkalsemi Mekanizması ve Tedavisi: Aktif granülom makrofajları PTH’den bağımsız 1α-hidroksilaz ile kalsitriol (1,25[OH]₂D) üretir → hiperkalsemi (%10–15), hiperkalsiüri (%30–40), kısa QT, hipertansiyon, poliüri/dehidratasyon ve nefrokalsinoz/KBH. Spesifik tedavisi IV %0,9 NaCl hidrasyonu + sistemik kortikosteroiddir (makrofaj 1α-hidroksilazını 24–72 saatte baskılar!); tiyazid ve D vitamini kesinlikle kesilir.',
        'Nörosarkoidoz (%5–10): En sık tek veya çift taraflı fasiyal sinir (CN VII) paralizisi (Heerfordt sendromu: üveit + parotit + ateş + CN VII felci!), optik nörit, baziler menenjit, nöbetler ve hipotalamik–hipofizer tutulumla santral diyabetes insipidus (DI) + sekonder adrenal/tiroid yetmezliği gelişir.',
        'Perioperatif DI ve Spinal Kural: DI olan hastada saatlik idrar çıkışı, idrar dansitesi ve 2–4 saatlik serum Na⁺ izlenir; aşırı poliüri ve hipernatremide IV/SC Desmopressin (DDAVP 1–2 mcg) titre edilir. Spinal kord veya kauda ekuina tutulumu şüphesinde nöraksiyel anestezi öncesi mevcut nörolojik bulgular ve MR netleştirilmelidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Sarkoidoz Perioperatif Kriz Protokolü: Ani Tam AV Blok / VT veya Laringeal Hava Yolu Obstrüksiyonu',
    subtitle: 'Kardiyak İletim Çöküşü veya Supraglottik Stridor / Zor Entübasyonda İlk 60 Saniye',
    triggers: [
      'Kardiyak sarkoidozda indüksiyon, vagal uyarı, hipoksi veya hiperkalsemiyle ani tam AV blok / monomorfik VT',
      'Tanı konmamış supraglottik/laringeal sarkoidozda beklenmedik zor entübasyon veya postekstübasyon laringeal ödem/stridor',
      'İleri Evre IV / Grup 5 PH hastasında yüksek PEEP, hipoksi veya hiperkapniyle ani sağ ventrikül yetmezliği',
    ],
    recognition: [
      'EKG’de ani AV disosiyasyon / tam kalp bloğu (hız < 35–40/dk, şok!) veya hemodinamiyi bozan geniş QRS monomorfik/polimorfik VT',
      'Laringoskopide soluk, aşırı kalınlaşmış epiglot (“türban epiglot”) ve daralmış supraglottik giriş; ekstübasyonda ani inspiratuar stridor ve desatürasyon',
      'Ani hipoksemi + hipotansiyon + yüksek hava yolu basıncı (Evre IV pnömotoraks veya Grup 5 PH sağ ventrikül çöküşü)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · RİTİM KRİZİ (TAM AV BLOK / VT): Tam AV blok ve hemodinamik çöküşte (infranodal blok olabileceğinden Atropin etkisiz kalabilir!) vakit kaybetmeden TRANSKUTANÖZ PACİNG başlat + Adrenalin (2–10 mcg/dk) veya İzoprenalin infüzyonu hazırla; instabil VT’de anında senkronize kardiyoversiyon (100–200 J), nabızsız VT/VF’de defibrilasyon + ACLS + Amiodaron!',
      '2. LARİNGEAL ZOR HAVA YOLU / STRİDOR KRİZİ: Zorlayıcı tekrarlayan direkt laringoskopiden hemen vazgeç (ödemi kapatır!) → %100 O₂ + maske/2. nesil SGA ile oksijenasyonu koru → video laringoskop veya fiberoptik ile küçük çaplı ETT (5,5–6,0 mm) yerleştir; CICO gelişirse acil ön boyun hava yolu (FONA / krikotirotomi)! Postekstübasyon stridorda: dik pozisyon, nebülize Adrenalin, IV Deksametazon (8–10 mg) / Hidrokortizon ve düzelmezse kontrollü reentübasyon.',
      '3. EVRE IV / GRUP 5 PH SAĞ VENTRİKÜL KRİZİ: N₂O’yu kapat, %100 O₂ ver, yüksek PEEP’i 4–6 cmH₂O’ya indir, pnömotoraksı USG ile dışla, Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla.',
      '4. METABOLİK VE POST-KRİZ GÜVENLİK: Acil AKG + iyonize Ca²⁺ + K⁺ + Mg²⁺ + Na⁺ bak; ağır hiperkalsemi varsa %0,9 NaCl + IV Hidrokortizon/Metilprednizolon başlat ve hastayı 24–48 saat sürekli telemetrili YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=third-degree-av-block',
    portalEmergencyLabel: '3. Derece AV Blok (Tam Kalp Bloğu) Protokolünü Aç',
  },
  quickChecklist: [
    'Tüm hastalarda preoperatif 12 derivasyonlu EKG çekildi; çarpıntı/senkop/EKG bulgusunda EKO + Holter + Kardiyak MR ile kardiyak sarkoidoz tarandı',
    'Ses kısıklığı, stridor, disfaji veya lupus pernio varsa KBB fleksibl nazofaringoskopi yapıldı; küçük çaplı ETT (5,5–6,5 mm) ve video laringoskop hazırlandı',
    'Preoperatif düzeltilmiş/iyonize Ca²⁺ (hiperkalsemi!), kreatinin, KCFT ve tam kan sayımı kontrol edildi',
    'Pulmoner evreye (Scadding 0–IV) göre SFT/DLCO ve Evre IV’te Grup 5 PH için EKO değerlendirildi (Evre IV’te interskalen blok ✕, düşük PEEP 4–6 cmH₂O)',
    'Kronik steroid veya hipopitüitarizm için stres doz IV Hidrokortizon planlandı; Metotreksat kullanımında N₂O yasağı işaretlendi',
    'Kardiyak sarkoidozda pacing/defibrilatör pedleri ve postoperatif 24–48 saat telemetri; DI varsa seri Na⁺ ve DDAVP planı hazır',
  ],
  contextualLinks: [
    {
      label: 'İnterstisyel Akciğer Hastalığı (İAH / ILD — Restriktif Ventilasyon)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: '3. Derece AV Blok (Kardiyak Sarkoidoz İletim Krizi)',
      href: '#arac=comorbidities&sub=third-degree-av-block',
      badge: 'Komorbidite',
    },
    {
      label: 'CIED / Kalp Pili & ICD Yönetimi (Kardiyak Sarkoidoz)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Cihaz',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 5 SAPH ve RV Koruma)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT / DLCO Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'Metilprednizolon Protokolü (Steroid Yönetimi)',
      href: '#tedavi=methylprednisolone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Cheng RK, Kittleson MM, Beavers CJ, et al. Diagnosis and Management of Cardiac Sarcoidosis: A Scientific Statement From the American Heart Association. Circulation. 2024;149(21):e1197-e1216.',
      type: 'guideline',
      note: 'Kardiyak sarkoidozda EKG taraması, Kardiyak MR / FDG-PET tanısı, AV blok ve VT yönetimi ile ICD/kalp pili endikasyonları.',
    },
    {
      citation:
        'Crouser ED, Maier LA, Wilson KC, et al. Diagnosis and Detection of Sarcoidosis. An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2020;201(8):e26-e51.',
      type: 'guideline',
      note: 'Tüm sarkoidoz hastalarında asemptomatik olsa dahi bazal EKG, serum kalsiyum, böbrek/karaciğer ve göz taraması önerileri.',
    },
    {
      citation:
        'Baughman RP, Valeyre D, Korsten P, et al. ERS clinical practice guidelines on treatment of sarcoidosis. Eur Respir J. 2021;58(6):2004079.',
      type: 'guideline',
      note: 'Pulmoner, kardiyak, nörolojik ve kutanöz sarkoidozda kortikosteroid, Metotreksat, Azatiyoprin ve anti-TNFα (İnfliksimab) basamak tedavisi.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension (Group 5 PH — Sarcoidosis-Associated PH). Eur Heart J. 2022;43(38):3618-3731.',
      type: 'guideline',
      note: 'Sarkoidoz ilişkili pulmoner hipertansiyonun (SAPH) multifaktöriyel WHO Grup 5 sınıflaması ve sağ ventrikül risk yönetimi.',
    },
    {
      citation:
        'Sanders MK, et al. Airway management in laryngeal sarcoidosis & Stern BJ, et al. Neurosarcoidosis: Diagnosis and Management. Neurology / Anesth Analg.',
      type: 'trial',
      note: 'Supraglottik/epiglottik (“türban epiglot”) tutulumun zor hava yolu yönetimi, lupus pernio ilişkisi ve nörosarkoidozda diyabetes insipidus/kraniyal sinir tutulumu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Sarcoidosis & Multisystem Granulomatous Diseases.',
      type: 'textbook',
      note: 'Scadding evrelemesi, 1α-hidroksilaz hiperkalsemisi, Metotreksat + N₂O etkileşimi ve sarkoidozda perioperatif anestezi yönetimi.',
    },
  ],
};
