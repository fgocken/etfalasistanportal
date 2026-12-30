import { ComorbidityDefinition } from '../../types/comorbidities';

export const wilsonDisease: ComorbidityDefinition = {
  id: 'wilson-disease',
  name: 'Wilson Hastalığı — Hepatolentiküler Dejenerasyon (D-Penisilamin & NMB Duyarlılığı, Antidopaminerjik Yasağı, Hemolitik Kriz & Fanconi)',
  englishName: 'Wilson Disease',
  shortCode: 'Wilson Hastalığı',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['norolojik_noromuskuler', 'hematolojik_onkolojik', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:905',
  aliases: [
    'Wilson Disease',
    'Wilson Hastalığı',
    'Hepatolentiküler Dejenerasyon',
    'ATP7B',
    'Kayser-Fleischer Halkası',
    'D-Penisilamin',
    'Trientin',
    'Bakır Birikimi',
    'Coombs-Negatif Hemolitik Kriz',
    'Fanconi Sendromu',
    'ORPHA:905',
  ],
  tags: [
    {
      label: 'D-Penisilamin Tuzağı: Miyastenia Gravis Benzeri NMB Aşırı Duyarlılığı · Sitopeni · Yara İyileşmesi (Ani Kesme = Fulminan Kriz!)',
      tone: 'rose',
    },
    {
      label: 'Ekstrapiramidal / Bulber Tutulum (Disfaji · Distoni · Sialore): Antidopaminerjikler (Metoklopramid / Droperidol / Haloperidol) MUTLAK ✕!',
      tone: 'amber',
    },
    {
      label: 'Coombs-Negatif Hemolitik Kriz · Fulminan Wilson ALF (ALP/Bil < 4 · AST/ALT > 2,2 → Plazmaferez + Nakil!) · Fanconi RTA!',
      tone: 'indigo',
    },
    {
      label: 'Sevofluran / Desfluran · Remifentanil · Sisatrakuryum (TOF!) · Aspirasyon RSI · ORPHA:905 · OrphanAnesthesia',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · AASLD 2022 Wilson · Orphanet (ORPHA:905) · Stoelting’s 8e',
  summary:
    'Wilson Hastalığı (hepatolentiküler dejenerasyon — ORPHA:905), ATP7B bakır taşıyıcı gen mutasyonuna bağlı olarak karaciğer, bazal gangliyonlar, kornea (Kayser-Fleischer halkası) ve böbrek tübüllerinde toksik bakır birikimiyle seyreden otozomal resesif bir metabolizma hastalığıdır. Karaciğer sirozu ve fulminan yetmezlik riskine ek olarak ekstrapiramidal/bulber disfaji (aspirasyon ve antidopaminerjik yasağı), D-Penisilamin ilişkili miyastenik NMB aşırı duyarlılığı, Coombs-negatif hemolitik kriz ve Fanconi tipi renal tübüler asidoz perioperatif anestezi yönetimini belirler.',
  redFlagBanner: {
    title: 'Wilson Hastalığında (ORPHA:905) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Şelatör tedavisini ani kesme yasağı ve D-Penisilamin NMB duyarlılığı: D-Penisilamin veya Trientin’in ani tamamen kesilmesi haftalar içinde fatal fulminan karaciğer yetmezliği ve masif hemolitik kriz tetikler; ancak D-Penisilamin miyastenia benzeri NMB aşırı duyarlılığı, trombositopeni ve yara iyileşmesi gecikmesi yapabildiğinden elektif majör cerrahide doz hepatolojiyle azaltılabilir (Çinko ve Trientin sürdürülür) ve NMB mutlaka kantitatif TOF ile izlenir. 2) Bulber disfaji, sialore ve antidopaminerjik yasağı: Nörolojik Wilson’da dizartri, disfaji, hipersalivasyon ve distoni nedeniyle sessiz aspirasyon riski yüksektir (RSI!); Metoklopramid, Droperidol ve Haloperidol parkinsonizm ve laringeal distoniyi alevlendirdiğinden MUTLAK yasaktır. 3) Fulminan Wilson ALF ve Coombs-negatif hemolitik kriz: Ani hemoliz, düşük ALP/bilirubin (< 4) ve yüksek AST/ALT (> 2,2) neredeyse %100 acil karaciğer nakli gerektirir; köprü tedavide acil plazmaferez/MARS ile serbest bakır temizlenir. 4) Fanconi sendromu ve elektrolit tuzakları: Proksimal renal tübüler bakır toksisitesi normal anyon açıklı metabolik asidoz, hipokalemi, hipofosfatemi ve böbrek taşı yapar; preoperatif kan gazı ve elektrolitler mutlaka düzeltilir. 5) Siroz/koagülopati ve güvenli ajan seçimi: Gizli siroz ve portal hipertansiyon taranır; hepatik kan akımını koruyan Sevofluran/Desfluran, Remifentanil ve Hoffman eliminasyonlu Sisatrakuryum (veya düşük doz Rokuronyum + TOF + Sugammadeks) tercih edilir, Süksinilkolin ileri rijidite/hemolizde dışlanır.',
  },
  cockpitHighlights: [
    {
      label: 'D-Penisilamin & NMB',
      value: 'MG Benzeri Duyarlılık · Ani Kesme ✕',
      detail: 'D-Penisilamin NMB aşırı duyarlılığı, sitopeni ve yara gecikmesi yapar (elektifte %25–50 azaltılabilir, tam kesme ✕!); Sisatrakuryum / TOF!',
      tone: 'rose',
    },
    {
      label: 'Nörolojik & Aspirasyon',
      value: 'Disfaji (RSI) · Metoklopramid ✕',
      detail: 'Sialore, dizartri, distoni ve parkinsonizm! Antidopaminerjikler (Metoklopramid/Droperidol/Haloperidol) ✕; POBK için Ondansetron!',
      tone: 'amber',
    },
    {
      label: 'Hemoliz & Fanconi RTA',
      value: 'Coombs (-) Hemoliz · K⁺ / PO₄³⁻ / pH',
      detail: 'Ani serbest bakır boşalması hemolitik kriz + ALF (ALP/Bil < 4) yapar! Proksimal RTA kaynaklı hipokalemi/hipofosfatemi/asidoz kontrol et!',
      tone: 'indigo',
    },
    {
      label: 'Karaciğer & Kardiyak',
      value: 'Sevofluran · Remifentanil · EKG/TTE',
      detail: 'Siroz/portal HT + nadir bakır KMP/ileti bloğu taraması! Organ bağımsız analjezi/NMB ve NSAİİ/BZD’den kaçınma!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ATP7B Bakır Birikimi & Çoklu Organ Hedefleri: Hepatik ATP7B bakır ATPazının kaybı safra yoluyla bakır atılımını ve seruloplazmine bakır yüklenmesini durdurur. Önce karaciğer parankiminde biriken bakır kronik hepatit, siroz veya fulminan yetmezlik oluşturur; hepatosit nekrozuyla kana taşan serbest bakır eritrosit zarını parçalayarak Coombs-negatif hemolitik anemiye, bazal gangliyonlarda birikerek distoni/parkinsonizm/bulber disfajiye ve böbrek tübüllerinde birikerek Fanconi sendromuna yol açar.',
    'D-Penisilamin’in Üç Özgü Anestezik Etkisi: (1) ACh reseptörüne karşı otoantikor oluşumunu tetikleyerek ilaç ilişkili Miyastenia Gravis benzeri sendrom ve non-depolarizan NMB aşırı duyarlılığı yapabilir; (2) Kemik iliği baskılanması (trombositopeni, lökopeni) ve nefrotik proteinüri geliştirebilir; (3) Kollajen/elastin çapraz bağlanmasını inhibe ederek cerrahi yara ayrışmasını artırabildiğinden AASLD 2022 elektif majör cerrahiden önce dozun geçici %25–50 azaltılmasını (ancak asla tamamen kesilmemesini!) önerir.',
    'Nöropsikiyatrik, Bulber & Kardiyak Tutulum: Nörolojik Wilson hastalarının önemli kısmında faringeal koordinasyon bozukluğu, disfaji, aşırı tükürük (sialore), rijidite, oromandibular/laringeal distoni (zor hava yolu veya ekstübasyon stridoru!) ve psikiyatrik depresyon/psikoz bulunur. Nadir olmakla birlikte miyokardiyal bakır birikimi LV hipertrofisi, diyastolik disfonksiyon, ileti blokları, ortostatik otonom disfonksiyon ve ani aritmiye neden olabilir.',
    'Fulminan Wilson ALF İmzası: Akut karaciğer yetmezliği tablosunda eşzamanlı Coombs-negatif hemolitik anemi + görece düşük alkalen fosfataz (ALP/total bilirubin oranı < 4) + AST/ALT > 2,2 Wilson’un patognomonik işaretidir; medikal tedaviyle mortalite %95’in üzerindedir ve acil plazmaferez köprüsüyle karaciğer nakli tek kurtarıcıdır.',
  ],
  severityClassification: {
    title: 'Wilson Hastalığı Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Presimptomatik / İyi Kontrollü Hepatik Wilson (Siroz Yok)',
        criteria:
          'Çinko veya şelatörle stabil, normal AST/ALT/INR/albümin, nörolojik/bulber bulgu ve hemoliz yok.',
        anestheticImplication:
          'Düşük–orta risk! Şelatör ani kesilmez; D-Penisilamin alanlarda tam kan/proteinüri/TOF kontrolü, hepatik kan akımı koruyan Sevofluran/Remifentanil/Sisatrakuryum!',
      },
      {
        stage: 'Fenotip 2 — Nöropsikiyatrik / Bulber Wilson (Disfaji · Distoni · Parkinsonizm)',
        criteria:
          'Dizartri, disfaji, hipersalivasyon, tremor, rijidite, oromandibular distoni veya psikiyatrik tedavi.',
        anestheticImplication:
          'YÜKSEK ASPİRASYON & EKSTRAPİRAMİDAL KRİZ RİSKİ! Modifiye RSI, antidopaminerjikler (Metoklopramid/Droperidol/Haloperidol) MUTLAK ✕, Süksinilkolin’den kaçınma, post-op yutma/solunum izlemi!',
      },
      {
        stage: 'Fenotip 3 — Dekompanse Wilson Sirozu / Portal Hipertansiyon ± Fanconi RTA',
        criteria:
          'Child-Pugh B–C, asit, varis, trombositopeni, hipokalemi/metabolik asidoz (RTA) veya kardiyak ileti/KMP tutulumu.',
        anestheticImplication:
          'Tam siroz protokolü (Child-Pugh/MELD/VOCAL-Penn, ROTEM, NSAİİ/BZD ✕!) + RTA asit-baz/K⁺/PO₄³⁻ düzeltmesi + preop EKG/TTE!',
      },
      {
        stage: 'Fenotip 4 — Fulminan Wilson ALF & Coombs-Negatif Hemolitik Kriz',
        criteria:
          'Akut karaciğer yetmezliği + ağır hemoliz + ALP/Bilirubin < 4 + AST/ALT > 2,2 + hızlı HE/ABH.',
        anestheticImplication:
          'ACİL KARACİĞER NAKLİ! Tüm elektif girişimler ✕; ALF KİBAS/dekstroz protokolü + serbest bakırı temizlemek için acil plazmaferez/CRRT ve nakil merkezine transfer!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Şelatörleri Asla Tamamen Kesme — D-Penisilamin’de Yara & Miyastenik TOF Dikkatleri!',
      content:
        'D-Penisilamin veya Trientin’in ani ve tam kesilmesi masif hepatik bakır serbestleşmesiyle fulminan karaciğer yetmezliği ve hemolitik kriz tetikler. D-Penisilamin kollajen sentezini bozabildiğinden elektif majör cerrahide hepatoloji onayıyla yara iyileşene dek doz geçici %25–50 azaltılabilir (Trientin ve Çinko normal dozda devam!). D-Penisilamin kullanan her hastada ilaç ilişkili miyastenik NMB aşırı duyarlılığına karşı düşük doz NMB + kantitatif TOF zorunludur.',
    },
    {
      number: 2,
      title: 'Bulber Disfaji & Ekstrapiramidal Koruma — Antidopaminerjikler MUTLAK ✕!',
      content:
        'Nörolojik Wilson’da disfaji, hipersalivasyon ve distoni nedeniyle aspirasyon riski çok yüksektir (modifiye RSI!). Santral D2 blokajı yapan Metoklopramid, Droperidol, Haloperidol ve fenotiyazinler ağır rijidite, distonik kriz ve laringospazm tetiklediğinden kesinlikle verilmez; POBK için Ondansetron + Deksametazon seçilir.',
    },
    {
      number: 3,
      title: 'Hepatik Kan Akımı & Organ Bağımsız Ajanlar: Sevofluran / Desfluran + Remifentanil + Sisatrakuryum',
      content:
        'Karaciğer tutulumunun derecesinden bağımsız olarak hepatik arteriyel kan akımını koruyan Sevofluran/Desfluran, esterazla yıkılan Remifentanil (veya küçük titre Fentanil) ve Hoffman eliminasyonlu Sisatrakuryum (veya RSI’da düşük doz Rokuronyum + TOF + Sugammadeks) en güvenli anestezi temelidir. İleri nörolojik rijidite veya hemolitik krizde hiperkalemi riskiyle Süksinilkolin’den kaçınılır.',
    },
    {
      number: 4,
      title: 'Fanconi Renal Tübüler Asidoz (K⁺ · PO₄³⁻ · pH) & Kardiyak Tarama',
      content:
        'Preoperatif mutlaka serum potasyum, fosfat, bikarbonat/kan gazı ve idrar protein/glukoz değerlendirilir; proksimal RTA kaynaklı hipokalemi ve metabolik asidoz cerrahi öncesi düzeltilir (hipokalemi hem aritmi hem hepatik ensefalopati tetikler!). Miyokardiyal bakır birikimi riskine karşı 12-derivasyon EKG (ileti bloğu/QTc) ve semptomatik veya ileri vakada TTE görülür.',
    },
    {
      number: 5,
      title: 'Koagülasyon, Hemoliz & Kan Ürünleri Hazırlığı',
      content:
        'D-Penisilamin sitopenisi veya hipersplenizm/siroz nedeniyle tam kan (trombosit!), INR/aPTT, fibrinojen ve hemoliz belirteçleri (retikülosit, LDH, haptoglobin, indirekt bilirubin) kontrol edilir. Sirotik zeminde profilaktik TDP yerine ROTEM kılavuzlu hemostaz uygulanır; koagülopati veya trombositopeni varsa nöraksiyel blok yapılmaz.',
    },
    {
      number: 6,
      title: 'Fulminan Wilson Krizini İlk Bakışta Tanı — Acil Plazmaferez & Karaciğer Nakli!',
      content:
        'Genç bir hastada açıklanamayan Coombs-negatif hemolitik anemi + akut karaciğer yetmezliği + düşük ALP (ALP/bilirubin < 4) görüldüğünde tanı fulminan Wilson’dur; standart şelatörler yavaş kalır → acil terapötik plazmaferez (serbest bakır temizliği!) ve karaciğer nakli hazırlığı derhal başlatılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hepatik & Renal Perfüzyon (Siroz / RTA Koruması)',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · Övolemik Dengeli Sıvı · Nefrotoksik (NSAİİ / Aminoglikozit) ✕',
      rationale: 'Bakır toksisitesine maruz kalmış karaciğer ve renal tübüller iskemiye ve nefrotoksiklere aşırı hassastır.',
    },
    {
      parameter: 'Asit-Baz & Elektrolitler (Fanconi Sendromu / Proksimal RTA!)',
      direction: 'stable',
      target: 'pH ≥ 7,35 · K⁺ ≥ 4,0 mEq/L · PO₄³⁻ ≥ 2,5 mg/dL · Normoglisemi',
      rationale: 'Hipokalemi/hipofosfatemi solunum kası güçsüzlüğü, aritmi ve hepatik ensefalopatiye yol açar.',
    },
    {
      parameter: 'Nöromusküler Derlenme (D-Penisilamin Miyastenik Duyarlılık!)',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 (Düşük Doz Sisatrakuryum / Rokuronyum + Sugammadeks) + Tam Uyanık Ekstübasyon',
      rationale: 'D-Penisilamin kaynaklı gizli NMB aşırı duyarlılığı ve bulber disfaji birleştiğinde postoperatif aspirasyon/solunum yetmezliği gelişir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Antidopaminerjikler (Metoklopramid, Droperidol, Haloperidol, Proklorperazin)',
        detail: 'Bazal gangliyon bakır hasarı zemininde ağır parkinsonizm, distonik kriz ve laringospazm/aspirasyon tetikler.',
        alternative: 'POBK için Ondansetron + Deksametazon; ajitasyonda düşük doz Deksmedetomidin veya Ketiapin',
      },
      {
        agent: 'D-Penisilamin / Trientin’in Ani Tamamen Kesilmesi',
        detail: 'Karaciğerden ani serbest bakır boşalmasıyla ölümcül fulminan hepatit ve masif hemolitik krize yol açar.',
        alternative: 'Trientin ve Çinko normal dozda devam; D-Penisilamin yalnızca hepatolojiyle geçici %25–50 azaltılabilir',
      },
      {
        agent: 'NSAİİ’ler, Aminoglikozitler, Benzodiazepinler (Siroz/HE’de) & İleri Rijiditede/Hemolizde Süksinilkolin',
        detail: 'NSAİİ/aminoglikozit Fanconi böbreğini ve sirotik böbreği yıkar; BZD HE’yi derinleştirir; Süksinilkolin hemoliz/rijiditede hiperkalemi riski taşır.',
        alternative: 'Sisatrakuryum veya düşük doz Rokuronyum + TOF + Sugammadeks; düşük doz Parasetamol (≤ 2 g/gün, ALF yoksa!) + Remifentanil',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (D-Penisilamin Alan Hastalarda)',
        detail: 'İlaç ilişkili miyastenik sendrom nedeniyle belirgin aşırı duyarlılık ve uzamış blok görülebilir.',
        alternative: 'Normal dozun %25–50’siyle başla, kantitatif TOF altında titre et ve Sugammadeks ile tam derlenme sağla',
      },
      {
        agent: 'Psikiyatrik İlaçlar (Lityum, SSRI, Antipsikotikler) & Nöraksiyel Blok',
        detail: 'Psikiyatrik ilaçlar QTc uzaması/serotonin etkileşimi yapabilir; D-Penisilamin trombositopenisi veya siroz koagülopatisi nöraksiyel hematom riski taşır.',
        alternative: 'Preop EKG (QTc) ve tam koagülasyon/trombosit kontrolü; şüphede genel anestezi',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil + Sisatrakuryum (veya Düşük Doz Rokuronyum + TOF + Sugammadeks)',
        detail: 'Hepatik kan akımını korur, organ bağımsız derlenir ve ekstrapiramidal belirtileri tetiklemez.',
      },
      {
        agent: 'Ondansetron + Deksametazon (POBK) & Modifiye RSI Aspirasyon Koruması',
        detail: 'D2 blokajı yapmadan bulantı-kusmayı ve bulber disfaji aspirasyonunu önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'D-Penisilamin / Trientin (Bakır Şelatörleri) & Çinko Asetat / Sülfat',
        action: 'individualize',
        actionLabel: 'ASLA TAMAMEN KESME! (TRİENTİN & ÇİNKO DEVAM · D-PENİSİLAMİN MAJÖR CERRAHİDE %25–50 AZALTILABİLİR)',
        timing: 'Trientin ve Çinko kesintisiz sürdürülür; D-Penisilamin elektif majör cerrahide yara iyileşmesi için hepatoloji onayıyla geçici doz düşürülerek devam edilir',
        rationale: 'Ani kesilmeye bağlı fulminan bakır krizini önlerken D-Penisilamin yara ayrışması riskini dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Coombs-Negatif Hemolitik Kriz, Fulminan Wilson ALF, Kontrolsüz Fanconi Asidozu/Hipokalemisi veya Dekompanse Child-Pugh C Siroz',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Hepatoloji / Acil Plazmaferez / Nakil Merkezi & Elektrolit Düzeltmesi',
      detail: 'Aktif serbest bakır toksisitesi veya dekompanse sirozda elektif cerrahi çok yüksek mortalite taşır.',
    },
    {
      condition: 'Stabil Wilson Hastalığı (Şelatör/Çinko Dengeli, Hemoliz/RTA/Koagülopati Kontrol Edilmiş, Antidopaminerjik Dışlanmış)',
      decision: 'proceed',
      decisionLabel: 'Aspirasyon Koruması, Kantitatif TOF ve Hepatik Koruyucu Protokolle Devam',
      detail: 'OrphanAnesthesia Wilson kılavuzu doğrultusunda güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hepatik vs nöropsikiyatrik baskınlık, Child-Pugh/MELD skoru, disfaji/dizartri/sialore/distoni, D-Penisilamin/Trientin/Çinko dozları, hemoliz veya nefrolitiazis öyküsü ve psikiyatrik ilaçlar kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (hemoliz & D-Penisilamin trombositopenisi/lökopenisi!), retikülosit/LDH/haptoglobin (şüphede), AST/ALT/ALP/bilirubin, INR/fibrinojen, albümin, kreatinin, elektrolitler (K⁺, PO₄³⁻, HCO₃⁻ — Fanconi RTA!), tam idrar (proteinüri!) ve 12-derivasyon EKG (± TTE).',
      ],
      optimizationAndConsults: [
        'Hepatoloji konsültasyonu (D-Penisilamin geçici doz ayarı ve siroz optimizasyonu); RTA hipokalemi/asidozunun düzeltilmesi.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil + Sisatrakuryum (veya düşük doz Rokuronyum + TOF + Sugammadeks). Trombosit ve koagülasyon normalse ve nörolojik distoni engel değilse rejyonal bloklar da uygulanabilir.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG, SpO₂, EtCO₂, çekirdek ısı, zorunlu kantitatif TOF (D-Penisilamin NMB duyarlılığı!) ve ileri siroz/majör cerrahide invaziv arter hattı + ROTEM.',
      ],
      airwayManagement: [
        'Bulber disfaji/sialore veya asit varsa modifiye RSI (Süksinilkolin ✕!); oromandibular distoni varsa videolaringoskop hazır.',
      ],
      inductionAndMaintenance: [
        'Hepatik/renal perfüzyon korunur (OAB ≥ 65–70 mmHg), antidopaminerjikler ve NSAİİ verilmez, Ondansetron + Deksametazon POBK profilaksisi uygulanır.',
      ],
      ventilationFluidPosition: [
        'Normokapni, övolemi, aktif ısıtma (36,5–37,0 °C) ve distonik/rijid ekstremitelerde özenli jel yastıklama.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95, normotermi ve tam uyanıklık/yutma güvenliği doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Bulber disfajisi, ileri sirozu veya D-Penisilamin NMB duyarlılığı olan hastalar HDU/YBÜ’de solunum, aspirasyon, elektrolit ve bilinç açısından izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (siroz/ALF yoksa düşük doz Parasetamol ≤ 2 g/gün + lokal/rejyonal + titre kısa etkili opioid; NSAİİ ve BZD ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Şelatör/Çinko tedavisi oral alım açılır açılmaz sürdürülür; postoperatif sarılık/anemi gelişirse akut Coombs-negatif hemolitik kriz açısından derhal hemogram, LDH ve bilirubin kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'wilson-fulminant-and-penicillamine-pearls',
      title: 'İki Özgü Wilson İncisi: D-Penisilamin Miyastenisi & Fulminan Hemolitik Kriz',
      badge: 'D-Penisilamin & Fulminan Kriz',
      tone: 'amber',
      items: [
        'D-Penisilamin & Miyastenik Sendrom: Uzun süreli D-Penisilamin kullanan hastalarda %1–5 oranında geri dönüşümlü otoimmün miyastenia gravis benzeri tablo gelişebilir; klinik semptom olmasa bile non-depolarizan NMB’lere aşırı duyarlılık görülebilir → yarı dozla başlama, kantitatif TOF ve Sugammadeks hayat kurtarır.',
        'Fulminan Wilson Tanı Kuralı: Akut karaciğer yetmezliğinde ALP/total bilirubin < 4 ve AST/ALT > 2,2 + Coombs-negatif hemolitik anemi %95+ duyarlılıkla Wilson hastalığını gösterir. Bu acilde klasik şelatörler etkisizdir; acil plazmaferez/MARS ile serbest bakır yükü indirilip karaciğer nakline köprülenir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Wilson Hastalığında Akut Hemolitik / Fulminan Bakır Krizi veya Ekstrapiramidal Laringeal Distoni Kurtarma',
    subtitle: 'Ani Anemi + Sarılık + ABH veya Post-Op Rijidite / Stridorda İlk Müdahale',
    triggers: [
      'Şelatörün kesilmesi veya ağır cerrahi/enfeksiyon stresiyle hepatositlerden ani bakır boşalması',
      'Yanlışlıkla Metoklopramid, Droperidol veya Haloperidol verilmesiyle akut ekstrapiramidal/laringeal distoni',
      'D-Penisilamin NMB duyarlılığına bağlı uzamış rezidüel blok ve aspirasyon',
    ],
    recognition: [
      'HEMOLİTİK / FULMİNAN KRİZ: Hızla düşen Hb, koyu hemoglobinürik idrar, yükselen bilirubin + düşük ALP, uzayan INR ve akut konfüzyon.',
      'DİSTONİK KRİZ: Şiddetli boyun/çene/laringeal kas spazmı, inspiratuvar stridor ve rijidite.',
    ],
    immediateSteps: [
      '1. AKUT EKSTRAPİRAMİDAL / LARİNGEAL DİSTONİ İSE: Antidopaminerjiği kes, %100 O₂ ver; antikolinerjik IV Biperiden (2,5–5 mg) veya IV Difenhidramin (25–50 mg) uygula; hava yolu obstrüksiyonu düzelmiyorsa gecikmeden Rokuronyumla güvenli entübasyon yap.',
      '2. UZAMIŞ NMB / SOLUNUM YORGUNLUĞU İSE: Ek tam doz IV Sugammadeks (2–4 mg/kg) uygula ve TOF ≥ 0,95 doğrula.',
      '3. AKUT HEMOLİTİK / FULMİNAN BAKIR KRİZİ İSE: ALF nöroproteksiyon/dekstroz protokolünü başlat, eritrosit/ROTEM desteği sağla ve serbest bakırı temizlemek için acil plazmaferez + Karaciğer Nakli Merkezi transferini devreye al.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=acute-liver-failure',
    portalEmergencyLabel: 'Akut Karaciğer Yetmezliği (ALF) Protokolünü Aç',
  },
  quickChecklist: [
    'Wilson fenotipi (hepatik/siroz vs nörolojik/bulber vs hemolitik), Child-Pugh/MELD ve şelatör/Çinko rejimi belgelendi',
    'Şelatörler tamamen kesilmedi (D-Penisilamin majör cerrahide hepatolojiyle %25–50 azaltılabilir); tam kan (sitopeni!) ve Fanconi RTA (K⁺/PO₄³⁻/HCO₃⁻) kontrol edildi',
    'Antidopaminerjikler (Metoklopramid, Droperidol, Haloperidol) ve NSAİİ/BZD dışlandı; POBK için Ondansetron + Deksametazon seçildi',
    'Disfaji/sialore veya asitte modifiye RSI uygulandı; D-Penisilamin NMB duyarlılığı için Sisatrakuryum veya düşük doz Rokuronyum + kantitatif TOF + Sugammadeks hazırlandı',
    'Sevofluran/Desfluran + Remifentanil ile hepatik kan akımı korundu ve post-op hemoliz/yutma/elektrolit izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Siroz ve Portal Hipertansiyon (Child-Pugh, MELD, VOCAL-Penn & ROTEM)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Fulminan Wilson · Plazmaferez & Nakil)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Hepatobilier',
    },
    {
      label: 'Miyastenia Gravis — MG (D-Penisilamin Kaynaklı Miyastenik NMB Duyarlılığı)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöroloji',
    },
    {
      label: 'Parkinson Hastalığı (Ekstrapiramidal Rijidite & Antidopaminerjik Yasağı)',
      href: '#arac=comorbidities&sub=parkinsons-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Sugammadeks Protokolü (D-Penisilamin Duyarlılığında TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Wilson Disease (ORPHA:905; DGAI).',
      type: 'orphan',
      note: 'D-Penisilamin miyastenik NMB aşırı duyarlılığı ve yara iyileşmesi, antidopaminerjik yasağı, bulber aspirasyon koruması, Fanconi RTA ve hepatik koruyucu ajanlar.',
    },
    {
      citation:
        'Schilsky ML, Roberts EA, Bronstein JM, et al. A Multidisciplinary Approach to the Diagnosis and Management of Wilson Disease: 2022 Practice Guidance from the AASLD. Hepatology. 2023;77(4):1428–1455.',
      type: 'guideline',
      note: 'Şelatörlerin ani kesilme yasağı, elektif cerrahide D-Penisilamin doz ayarı, fulminan Wilson ALF tanı oranları (ALP/Bil < 4) ve acil plazmaferez/nakil.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Wilson Disease (Hepatolenticular Degeneration).',
      type: 'textbook',
      note: 'Kardiyak bakır tutulumu, Coombs-negatif hemolitik kriz, proksimal RTA ve Sevofluran/Remifentanil/Sisatrakuryum stratejisi.',
    },
  ],
};
