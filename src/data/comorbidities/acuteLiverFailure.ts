import { ComorbidityDefinition } from '../../types/comorbidities';

export const acuteLiverFailure: ComorbidityDefinition = {
  id: 'acute-liver-failure',
  name: 'Akut Karaciğer Yetmezliği — ALF / Fulminan Hepatit (KİBAS & Beyin Ödemi, Amonyak, Refrakter Hipoglisemi, NAC & King’s College)',
  englishName: 'Acute Liver Failure',
  shortCode: 'Akut Karaciğer Yetmezliği (ALF)',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['norolojik_noromuskuler', 'renal_elektrolit', 'hematolojik_onkolojik'],
  aliases: [
    'Acute Liver Failure',
    'Akut Karaciğer Yetmezliği',
    'ALF',
    'Fulminan Hepatit',
    'Fulminant Hepatic Failure',
    'FHF',
    'Parasetamol Toksisitesi',
    'Asetaminofen Toksisitesi',
    'N-Asetilsistein',
    'NAC',
    'King’s College Kriterleri',
    'Hiperamonyemi',
    'Hepatik Beyin Ödemi',
  ],
  tags: [
    {
      label: '1 Numaralı Ölüm Nedeni: Beyin Ödemi & KİBAS (Amonyak > 150–200 · Evre III–IV HE → Erken Entübasyon + %3 HTS + CRRT!)',
      tone: 'rose',
    },
    {
      label: 'Refrakter Hipoglisemi (Sürekli IV %10–20 Dekstroz!) · Profilaktik TDP ✕ (King’s College INR’sini Maskeleme!)',
      tone: 'amber',
    },
    {
      label: 'IV N-Asetilsistein (NAC): Hem Parasetamol Hem Erken Non-Parasetamol ALF’de Hayat Kurtarıcı (AASLD 2023)!',
      tone: 'indigo',
    },
    {
      label: 'Propofol TIVA · Noradrenalin + Hidrokortizon · Erken CRRT · King’s College Nakil Kriterleri · AASLD 2023 / EASL',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'AASLD 2023 ALF Guidance · EASL ALF Guidelines · Lee NAC RKÇ · Stoelting’s 8e',
  summary:
    'Akut Karaciğer Yetmezliği (ALF — Fulminan Hepatit), önceden bilinen siroz veya kronik karaciğer hastalığı olmaksızın 26 haftadan kısa sürede gelişen ağır hepatoselüler nekroz, koagülopati (INR ≥ 1,5) ve herhangi bir derecede hepatik ensefalopati (HE) ile tanımlanan yüksek mortaliteli bir yoğun bakım acilidir. Kronik sirozdan kritik farkı, özellikle hiperakut olgularda hızla gelişen serebral ödem ve transtentoryal herniasyon (KİBAS), derin refrakter hipoglisemi, hiperdinamik vazoplejik şok ve acil karaciğer nakli (King’s College kriterleri) gereksinimidir.',
  redFlagBanner: {
    title: 'Akut Karaciğer Yetmezliğinde (ALF) 5 Kritik Anestezi ve YBÜ Tuzağı',
    message:
      '1) Beyin ödemi ve KİBAS (birincil ölüm nedeni): Arteriyel amonyak > 150–200 µmol/L ve Evre III–IV hepatik ensefalopati şiddetli serebral ödem ve herniasyon habercisidir; Evre III–IV HE’de erken entübasyon, baş 30° nötr, %3 Hipertonik Salin (hedef Na⁺ 145–150 mEq/L), Propofol TIVA, normokapni ve erken CRRT (aralıklı HD ✕!) uygulanır. 2) Profilaktik TDP (FFP) yasağı: Aktif kanama veya yüksek riskli invaziv işlem yoksa yüksek INR’yi (3–8+) düzeltmek için TDP verilmez; hem King’s College karaciğer nakli prognoz kriterini maskeler hem beyin ödemini/TACO’yu kötüleştirir. 3) Derin refrakter hipoglisemi: Hepatik glikojen ve glukoneogenez tamamen çöktüğünden nöroglikopeni sessizce HE’yi taklit eder; 1–2 saatte bir kan şekeri ölçülür ve sürekli IV %10–20 Dekstroz infüzyonuyla 110–180 mg/dL tutulur. 4) N-Asetilsistein (NAC) gecikmesi: Parasetamol kaynaklı ALF’de saatler içinde başlanmalı, ayrıca erken evre (HE I–II) non-Parasetamol ALF’de de nakilsiz sağkalımı artırdığı için IV NAC verilmelidir. 5) Vazoplejik şok, görece adrenal yetmezlik ve sessiz sepsis: Erken invaziv arter + Noradrenalin (dirençliyse Vazopressin + IV Hidrokortizon!) gerekir; ALF hastalarında ateş/lökositoz olmadan hızla bakteriyel veya fungal sepsis gelişebileceğinden çok düşük eşikte kültür ve ampirik antibiyotik başlatılır.',
  },
  cockpitHighlights: [
    {
      label: 'Beyin Ödemi & KİBAS',
      value: 'Na⁺ 145–150 · Erken CRRT · TIVA',
      detail: 'Amonyak > 150–200 + Evre III–IV HE → erken entübasyon, %3 Hipertonik Salin, Propofol TIVA ve sürekli CRRT (aralıklı HD ✕)!',
      tone: 'rose',
    },
    {
      label: 'Hipoglisemi & NAC',
      value: '%10–20 Dekstroz · IV NAC Şart!',
      detail: '1–2 saatlik KŞ takibi (110–180 mg/dL)! IV NAC hem Parasetamol hem erken non-Parasetamol ALF’de nakilsiz sağkalımı artırır!',
      tone: 'amber',
    },
    {
      label: 'INR & King’s College',
      value: 'Profilaktik TDP ✕ → ROTEM',
      detail: 'Aktif kanama yoksa TDP verme — King’s College INR’sini maskeler ve beyin ödemi/TACO yapar! Erken nakil merkezi nakli!',
      tone: 'indigo',
    },
    {
      label: 'Şok & Sepsis',
      value: 'Noradrenalin + Hidrokortizon',
      detail: 'OAB ≥ 65–75 (CPP ≥ 60)! Görece adrenal yetmezlik (%50–60) ve sessiz Gram-negatif/fungal sepsise karşı proaktif tarama!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'O’Grady Sınıflaması & Etiyolojik Spektrum: Sarılık ile ensefalopati arasındaki süreye göre 3 alt tip vardır: (1) Hiperakut (< 7 gün — Parasetamol toksisitesi, kardiyojenik iskemik hepatit, HAV/HEV → en ağır beyin ödemi ve koagülopati ama yoğun destekle en iyi spontan iyileşme potansiyeli); (2) Akut (7–21 gün — HBV, otoimmün, mantar/Amanita); (3) Subakut (21 gün–26 hafta — idiosinkratik ilaç DILI, Wilson, seronegatif → daha az beyin ödemi ama en kötü nakilsiz sağkalım).',
    'Amonyak & Astrogliyal Serebral Ödem (KİBAS): Üre döngüsü çöktüğünde arteriyel amonyak hızla yükselir (> 150–200 µmol/L). Astrositlerde amonyak glutamatla birleşerek ozmotik olarak aktif glutamin üretir → şiddetli sitotoksik astrosit şişmesi, serebral otoregülasyon kaybı, vazojenik hiperemi ve fatal transtentoryal herniasyon! Hiponatremi, hiperkapni, ateş, nöbetler ve aralıklı hemodiyalizin yarattığı ani osmolalite düşüşü KİBAS’ı dakikalar içinde ölümcül hale getirir.',
    'Rebalanced Koagülopati & Hiperdinamik Çoklu Organ Yetmezliği: Sirozda olduğu gibi ALF’de de INR 4–10’a fırlamasına karşın spontan majör kanama nadir (~%5–10) görülür çünkü doğal antikoagülanlar da düşer ve vWF/FVIII yükselir (ROTEM sıklıkla normal veya hafif hipokoagülabldır!). Bununla birlikte yaygın inflamatuvar sitokin fırtınası derin vazoplejik şok, %50–60 oranında görece adrenal yetmezlik, laktik asidoz, hipoglisemi, ABH (%50–70) ve immün paraliziye (bakteriyel/fungal sepsis!) yol açar.',
    'Erken Karaciğer Nakli Triyajı (King’s College Kriterleri): Spontan iyileşmeyecek hastaların erken tanınıp acil karaciğer nakil merkezine transferi hayatta kalımın tek yoludur. Parasetamol ALF’de resüsitasyon sonrası arteriyel pH < 7,30 (veya laktat > 3,0) YA DA INR > 6,5 + Cr > 3,4 + HE Evre III–IV; Non-Parasetamol ALF’de INR > 6,5 YA DA 5 kriterden ≥ 3’ü (yaş < 10/> 40, kötü etiyoloji, sarılık-HE > 7 gün, INR > 3,5, bilirubin > 17,5) acil nakil endikasyonudur.',
  ],
  severityClassification: {
    title: 'Akut Karaciğer Yetmezliği (ALF) — West Haven HE Evrelemesi ve KİBAS Riski',
    rows: [
      {
        stage: 'Evre I–II Hepatik Ensefalopati (Konfüzyon, Uyku-Uyanıklık Bozukluğu, Letarji, Asteriksis)',
        criteria:
          'INR ≥ 1,5 + hafif-orta bilinç değişikliği, hava yolu refleksleri korunmuş; amonyak < 150 µmol/L.',
        anestheticImplication:
          'YBÜ izlemi, sedatif/BZD ✕, IV NAC başlat, 1–2 saatlik KŞ (%10 Dekstroz!), erken nakil merkezi iletişimi ve yakın nörolojik/pupilla takibi.',
      },
      {
        stage: 'Evre III Hepatik Ensefalopati (Somnolans, Belirgin Konfüzyon, Ajitasyon, Uyarana Açılma)',
        criteria:
          'Hava yolu koruma refleksleri risk altında, hızla Evre IV’e ve beyin ödemine progresyon potansiyeli (~%25–35 beyin ödemi riski!).',
        anestheticImplication:
          'ERKEN ELEKTİF ENTÜBASYON (RSI + Propofol/Fentanil/Rokuronyum)! Baş 30° nötr, %3 Hipertonik Salin (Na⁺ 145–150), Propofol TIVA, PaCO₂ 35–40 ve amonyak > 150 ise erken CRRT!',
      },
      {
        stage: 'Evre IV Hepatik Ensefalopati (Koma · Dekortike/Deserebre Postür · KİBAS Krizi)',
        criteria:
          'GKS ≤ 8, yüksek KİBAS ve herniasyon riski (~%65–75 beyin ödemi!), pupilla asimetrisi/Cushing triadı gelişebilir.',
        anestheticImplication:
          'MAKSİMAL NÖROKRİTİK KİBAS PROTOKOLÜ! Propofol TIVA + Remifentanil + Sisatrakuryum (öksürük/asenkroni ✕), Na⁺ 145–150, erken yüksek doz CRRT, acil %23,4/%3 HTS veya Mannitol bolusları ve acil nakil!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Evre III–IV HE’de Erken Entübasyon & Nöroprotektif KİBAS Demeti (Na⁺ 145–150 + CRRT!)',
      content:
        'Evre III–IV HE gelişen her ALF hastasında aspirasyon ve hiperkapnik KİB sıçramasını önlemek için erken kontrollü entübasyon (RSI!) yapılır. Baş 30° yukarıda nötr, PaCO₂ 35–40 mmHg, çekirdek ısı 36,0–37,0 °C (ateş sıfır tolerans!), %3 Hipertonik Salin infüzyonuyla serum Na⁺ 145–150 mEq/L hedefi ve arteriyel amonyak > 150 µmol/L veya ABH varsa erken sürekli renal replasman tedavisi (CRRT — asla aralıklı HD değil!) başlatılır.',
    },
    {
      number: 2,
      title: 'Profilaktik TDP (FFP) Verme — King’s College INR’sini Koruyup ROTEM Kullan!',
      content:
        'Aktif kanama veya yüksek kanama riskli cerrahi/invaziv girişim (ör. karaciğer nakli, KİB monitörü) yoksa yalnızca yüksek INR (3–8+) nedeniyle TDP transfüzyonu yapılmaz. TDP hem prognoz/nakil kararını belirleyen INR trendini siler hem intravasküler yüklenmeyle beyin ödemini ve pulmoner ödemi (TACO/TRALI) ağırlaştırır. Gerçek kanamada ROTEM/TEG kılavuzluğunda Fibrinojen/Kriyopresipitat (≥ 150–200 mg/dL) ve trombosit (≥ 50.000/µL) uygulanır.',
    },
    {
      number: 3,
      title: 'Refrakter Hipoglisemiye Karşı Sürekli IV %10–20 Dekstroz & 1–2 Saatlik Kan Şekeri!',
      content:
        'Hepatik glikojen depoları ve glukoneogenez tamamen durduğundan ALF hastaları saatler içinde derin nöroglikopeniye (< 40–50 mg/dL) girebilir ve bu tablo hepatik ensefalopatiyle birebir karışır. En geç 1–2 saatte bir kan şekeri ölçülür ve santral hattan sürekli %10–20 Dekstroz infüzyonuyla kan şekeri 110–180 mg/dL aralığında tutulur; laktik asidoz ve hipofosfatemi/hipokalemi/hipomagnezemi yakından düzeltilir.',
    },
    {
      number: 4,
      title: 'IV N-Asetilsistein (NAC) — Hem Parasetamol Hem Erken Non-Parasetamol ALF’de!',
      content:
        'Parasetamol toksisitesinde IV NAC gecikmeden standart 21 saatlik (veya modifiye 2 torbalı) protokolle başlatılır ve INR/transaminaz düzelene kadar sürdürülür. Ayrıca AASLD 2023 kılavuzu, antioksidan ve mikrosirkülasyon yararları nedeniyle erken evre (HE Grade I–II) non-Parasetamol ALF’de de IV NAC infüzyonunu önerir.',
    },
    {
      number: 5,
      title: 'Anestezi Seçimi: Propofol TIVA + Remifentanil + Sisatrakuryum (N₂O, BZD & Yüksek Volatil ✕!)',
      content:
        'ALF hastası acil cerrahiye (karaciğer nakli, acil kanama/perforasyon, KİB monitörü) alındığında Propofol + Remifentanil TIVA altın standarttır: Propofol hem serebral metabolik hızı (CMRO₂) ve KİB’i düşürür hem non-konvülzif nöbetleri baskılar (düşük dozdan titre edilir — vazoplejiye dikkat!). Yüksek MAC volatil ajanlar (serebral vazodilatasyon → KİB ↑), N₂O, Benzodiazepinler ve hepatik atılımlı steroid NMB’ler yerine Hoffman eliminasyonlu Sisatrakuryum seçilir.',
    },
    {
      number: 6,
      title: 'Hiperdinamik Vazopleji (Noradrenalin + Hidrokortizon) & Proaktif Enfeksiyon Koruması',
      content:
        'ALF’de septik şok benzeri derin vazopleji gelişir → OAB ≥ 65–75 mmHg (CPP ≥ 60 mmHg) için ilk tercih Noradrenalin, dirençliyse Vazopressin (0,01–0,04 Ü/dk) ve %50–60 sıklıkta eşlik eden görece adrenal yetmezlik için IV Hidrokortizon (200 mg/gün) eklenir. Ateş veya lökositoz olmadan gizli Gram-negatif/MRSA/Candida sepsisi gelişebildiğinden düşük eşikte kültür alınıp ampirik geniş spektrumlu antibiyotik (± antifungal) başlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'KİB, CPP & Serum Sodyum (Beyin Ödemi Koruması — 1. Öncelik!)',
      direction: 'stable',
      target: 'Na⁺ 145–150 mEq/L (%3 HTS) · PaCO₂ 35–40 mmHg · CPP ≥ 60 mmHg (OAB ≥ 65–75) · 36,0–37,0 °C',
      rationale: 'Amonyak aracılı serebral ödem ve herniasyon ALF’nin birincil ölüm nedenidir; hiponatremi, hiperkapni ve ateş KİB’i hızla patlatır.',
    },
    {
      parameter: 'Kan Şekeri & Metabolik Denge (Glukoneogenez Çöküşü!)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (Sürekli IV %10–20 Dekstroz) · PO₄³⁻, K⁺, Mg²⁺ & Laktat İzlemi',
      rationale: 'Derin hipoglisemi kalıcı beyin hasarı yapar; laktat ve pH trendi hem resüsitasyon hem nakil prognozunu belirler.',
    },
    {
      parameter: 'Renal Destek & Hemostaz',
      direction: 'stable',
      target: 'Amonyak > 150 / ABH’de Erken CRRT (IHD ✕!) · Aktif Kanamada ROTEM (Fib ≥ 150–200 · Plt ≥ 50.000)',
      rationale: 'CRRT hem amonyağı temizler hem hemodinami ve beyin osmolalitesini sarsmadan sıvı/asit-baz kontrolü sağlar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Elektif Non-Nakil Cerrahi, Profilaktik TDP (FFP) & Aralıklı Hemodiyaliz (IHD)',
        detail: 'ALF’de acil/hayat kurtarıcı olmayan her cerrahi kontrendikedir; profilaktik TDP prognoz INR’sini bozar/beyin ödemi yapar; aralıklı HD ani osmolalite düşüşüyle KİBAS herniasyonu tetikler.',
        alternative: 'Yalnızca hayat kurtarıcı acil girişim/karaciğer nakli; ROTEM kılavuzlu kanama yönetimi; sürekli CRRT',
      },
      {
        agent: 'Benzodiazepinler, Uzun Etkili Opioidler (Morfin/Meperidin) & Yüksek MAC Volatiller / N₂O',
        detail: 'BZD ve Morfin ensefalopatiyi derinleştirip nörolojik takibi imkansız kılar; yüksek MAC volatil ve N₂O serebral vazodilatasyonla KİB’i yükseltir.',
        alternative: 'Düşük dozdan titre Propofol TIVA + Remifentanil + Sisatrakuryum',
      },
      {
        agent: 'Parasetamol, NSAİİ’ler, Aminoglikozitler & Hipotonik Sıvılar (%5 Dekstroz Tek Başına / Laktatlı Ringer Aşırı Yükü)',
        detail: 'Parasetamol hepatotoksisiteyi derinleştirir; NSAİİ/aminoglikozit ABH’yi tetikler; hipotonik sıvılar sodyumu düşürerek beyin ödemini patlatır.',
        alternative: 'Santral hattan konsantre %10–20 Dekstroz + %0,9 NaCl / %3 Hipertonik Salin (Na⁺ 145–150!) ve Albümin',
      },
      {
        agent: 'Rutin Laktuloz ile Şiddetli İshal / Bağırsak Distansiyonu (ALF’de!)',
        detail: 'Kronik sirozun aksine ALF’de agresif Laktuloz beyin ödemini/mortaliteyi azaltmaz, bağırsak distansiyonuyla nakil cerrahisini zorlaştırır ve hipovolemi/hipernatremi dengesini bozar.',
        alternative: 'Amonyak klirensi için erken CRRT ve KİBAS nöroproteksiyon demeti',
      },
    ],
    caution: [
      {
        agent: 'Propofol İnfüzyonu (Yüksek Doz / Uzun Süreli Kullanımda)',
        detail: 'KİB ve nöbet kontrolü için en iyi ajandır; ancak vazoplejiyi derinleştirebilir ve ağır mitokondriyal/laktat yükü olan ALF’de PRIS açısından laktat/trigliserid izlenmelidir.',
        alternative: 'BIS kılavuzluğunda en düşük etkin Propofol TIVA + Remifentanil + Noradrenalin desteği',
      },
      {
        agent: 'Süksinilkolin & Steroid NMB’ler (Rokuronyum / Vekuronyum)',
        detail: 'Süksinilkolin geçici KİB artışı ve ABH/hiperkalemi riski taşır; Rokuronyum/Vekuronyum karaciğer klirensi olmadığı için çok uzar.',
        alternative: 'Hoffman eliminasyonlu Sisatrakuryum (RSI şartsa tek doz Rokuronyum + Sugammadeks)',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Sisatrakuryum (KİB & Organ Bağımsız Altın Standart)',
        detail: 'CMRO₂ ve KİB’i düşürür, nöbeti baskılar ve hepatik/renal yetmezlikte birikmez.',
      },
      {
        agent: '%3 Hipertonik Salin (Na⁺ 145–150) + Sürekli IV %10–20 Dekstroz + IV N-Asetilsistein (NAC)',
        detail: 'Beyin ödemini, hipoglisemiyi ve oksidatif hepatik hasarı eşzamanlı hedefler.',
      },
      {
        agent: 'Noradrenalin (± Vazopressin) + IV Hidrokortizon (200 mg/gün) + Erken CRRT',
        detail: 'Vazoplejik şoku, görece adrenal yetmezliği ve hiperamonyemiyi kontrol altına alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'IV N-Asetilsistein (NAC) & Ampirik Geniş Spektrumlu Antibiyotikler (± Antifungal)',
        action: 'continue',
        actionLabel: 'PERİOPERATİF KESİNTİSİZ DEVAM (İNTRAOP REDOZAJ!)',
        timing: 'NAC infüzyonu ve sepsis antibiyotikleri (ör. Piperasilin-Tazobaktam veya Meropenem + Vankomisin) cerrahi boyunca kesilmez',
        rationale: 'Hepatik kurtarma ve ölümcül sepsis kontrolünün temel direğidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Karaciğer Yetmezliği (INR ≥ 1,5 + Herhangi Evre HE) — Acil / Hayat Kurtarıcı Olmayan Her Türlü Cerrahi',
      decision: 'defer',
      decisionLabel: 'Tüm Elektif Cerrahileri Kesin Ertele — Derhal YBÜ & Karaciğer Nakli Merkezi Koordinasyonu',
      detail: 'ALF’de karaciğer nakli veya doğrudan hayat kurtarıcı acil girişim dışındaki tüm ameliyatlar aşırı yüksek beyin ödemi ve ölüm riski taşır.',
    },
    {
      condition: 'Acil Karaciğer Nakli veya Hayat Kurtarıcı Acil Girişim (İnvaziv Arter, SVK, %3 HTS, %10–20 Dekstroz, ROTEM, CRRT & Propofol TIVA Hazır)',
      decision: 'proceed',
      decisionLabel: 'Nöroprotektif KİBAS, Hipoglisemi, Vazopresör ve ROTEM Protokolüyle Acil İlerle',
      detail: 'AASLD 2023 ve EASL ALF yoğun bakım ilkeleriyle multidisipliner yönetim uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'ALF etiyolojisi (Parasetamol, DILI, viral HBV/HAV/HEV, otoimmün, Wilson, Mantar/Amanita, iskemik “shock liver”, gebelikte AFLP/HELLP!), West Haven HE evresi (I–IV), pupilla/beyin sapı refleksleri, King’s College kriterleri ve nakil listesi durumu değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Arteriyel amonyak, seri arteriyel kan gazı (pH, laktat, PaCO₂, Na⁺, K⁺, glukoz!), INR/aPTT/fibrinojen/ROTEM, tam kan, AST/ALT/bilirubin, kreatinin/üre, fosfat/magnezyum, parasetamol düzeyi, viral/otoimmün seroloji, kan/idrar kültürleri ve Evre III–IV HE’de kranial BT (kanama/herniasyon dışlaması!).',
      ],
      optimizationAndConsults: [
        'Derhal Karaciğer Nakli Merkezi / Hepatoloji / YBÜ koordinasyonu; IV NAC başlatma, santral hatla %10–20 Dekstroz ve %3 Hipertonik Salin, amonyak > 150 veya ABH’de erken CRRT ve Evre III–IV HE’de erken entübasyon.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol + Remifentanil TIVA + Sisatrakuryum (N₂O, yüksek MAC volatil ve BZD ✕!). Nöraksiyel anestezi koagülopati ve KİBAS nedeniyle MUTLAK kontrendikedir.',
      ],
      monitoringAndAccess: [
        'İnvaziv arter hattı (zorunlu — 30–60 dk’lık AKG, Na⁺, K⁺, laktat, glukoz!), çok lümenli SVK + geniş volüm kateterleri, 5-derivasyon EKG, BIS/işlenmiş EEG (nöbet & derinlik!), kantitatif TOF, çekirdek ısı, Foley sonda, seri ROTEM/TEG ve gerekirse TEE/optik sinir kılıfı USG.',
      ],
      airwayManagement: [
        'Dolu mide ve KİBAS nedeniyle nazik modifiye RSI (baş 30° yükseltilmiş, hipoksi ve hiperkapni sıfır tolerans!).',
      ],
      inductionAndMaintenance: [
        'OAB ≥ 65–75 mmHg (Noradrenalin ± Vazopressin ± IV Hidrokortizon), Na⁺ 145–150 mEq/L (%3 HTS), glukoz 110–180 mg/dL (sürekli %10–20 Dekstroz), aktif kanamada ROTEM kılavuzlu Fibrinojen/Kriyopresipitat/Trombosit ve gerekirse intraoperatif CRRT devamı.',
      ],
      ventilationFluidPosition: [
        'Baş 30° yukarıda nötr (jugüler venöz drenaj serbest!), kesin normokapni (PaCO₂ 35–40 mmHg — profilaktik hiperventilasyon ✕!), akciğer koruyucu düşük-orta PEEP (yüksek PEEP KİB’i artırabilir!) ve aktif normotermi (36,0–37,0 °C — ateş ✕!).',
      ],
      emergenceAndExtubation: [
        'ALF hastası acil cerrahi sonrasında ameliyathanede ekstübe edilmez; entübe, sedatize (Propofol TIVA), baş 30° yukarıda ve tam invaziv monitörizasyonla YBÜ’ye transfer edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Zorunlu YBÜ / Nakil YBÜ: saatlik pupilla/nörolojik takip, 1–2 saatlik kan şekeri, 4–6 saatlik Na⁺/amonyak/laktat/fosfat, sürekli CRRT, kültür/antibiyotik ve King’s College takibi.',
      ],
      analgesiaStrategy: [
        'Parasetamol ve NSAİİ MUTLAK ✕! Remifentanil veya dikkatli titre Fentanil + Propofol/Deksmedetomidin.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Serebral herniasyon, refrakter fungal/bakteriyel sepsis, pankreatit, hemofagositik/kemik iliği baskılanması ve çoklu organ yetmezliği açısından dinamik YBÜ yönetimi sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'alf-kings-college-and-nac-protocol',
      title: 'King’s College Acil Karaciğer Nakli Kriterleri & IV N-Asetilsistein (NAC) Özeti',
      badge: 'King’s College & NAC',
      tone: 'rose',
      items: [
        'Parasetamol ALF (King’s College): Yeterli sıvı resüsitasyonu sonrası arteriyel pH < 7,30 (veya laktat > 3,0 mmol/L) TEK BAŞINA YA DA üçünün birlikte olması: INR > 6,5 + Kreatinin > 3,4 mg/dL + Evre III–IV HE → Acil Karaciğer Nakli!',
        'Non-Parasetamol ALF (King’s College): INR > 6,5 TEK BAŞINA YA DA 5 kriterden ≥ 3’ü: (1) Yaş < 10 veya > 40, (2) Olumsuz etiyoloji (seronegatif, ilaç DILI, halotan), (3) Sarılıktan HE’ye süre > 7 gün, (4) INR > 3,5, (5) Bilirubin > 17,5 mg/dL → Acil Karaciğer Nakli! (Ayrıca Fulminan Wilson ALF’de ALP/bilirubin < 4 ve AST/ALT > 2,2 neredeyse %100 acil nakil gerektirir!)',
      ],
    },
  ],
  crisisProtocol: {
    title: 'ALF’de Akut KİBAS / Transtentoryal Herniasyon Krizi veya Refrakter Hipoglisemi / Vazoplejik Şok Kurtarma',
    subtitle: 'Pupilla Dilatasyonu, Cushing Triadı veya Derin Şokta İlk 60 Saniye',
    triggers: [
      'Amonyak > 150–200 µmol/L, hiponatremi (< 138 mEq/L), hiperkapni, ateş, öksürme/asenkroni veya aralıklı HD',
      'IV dekstroz kesilmesiyle ani derin hipoglisemi (< 40 mg/dL)',
      'Gizli Gram-negatif/fungal sepsis veya görece adrenal yetmezlik',
    ],
    recognition: [
      'KİBAS / HERNİASYON KRİZİ: Ani tek/çift taraflı pupilla dilatasyonu, ışık refleksi kaybı, hipertansiyon + bradikardi (Cushing triadı), deserebre postür veya KİB > 20–25 mmHg.',
      'NÖROGLİKOPENİ / ŞOK: Hızla düşen KŞ (< 50 mg/dL), artan laktat ve yüksek doz Noradrenalin’e rağmen OAB < 60 mmHg.',
    ],
    immediateSteps: [
      '1. AKUT KİBAS / HERNİASYON İSE: Başı 30° orta hatta doğrula (boyun bağı gevşek!), %100 O₂ + kısa süreli köprü hiperventilasyon (PaCO₂ 30–32 mmHg), Propofol sedasyonunu derinleştir + Sisatrakuryum bolusu ver ve DERHAL IV %23,4 Hipertonik Salin (30 mL santralden) veya %3 HTS (150–250 mL) ya da IV Mannitol (0,5–1 g/kg — serum osmolalitesi < 320 ve anürik değilse!) uygula!',
      '2. DERİN HİPOGLİSEMİ İSE: Derhal IV %20–50 Dekstroz bolusu (25 g glukoz) ver ve santral %10–20 Dekstroz infüzyon hızını artır; 15 dk sonra KŞ’yi yeniden doğrula.',
      '3. REFRAKTER VAZOPLEJİK ŞOK İSE: Noradrenalin’i CPP ≥ 60 mmHg (OAB ≥ 70) hedefine titre et, Vazopressin (0,03 Ü/dk) + IV Hidrokortizon (100 mg bolus → 200 mg/gün) ekle, amonyak/asidoz için sürekli CRRT’yi başlat ve geniş spektrumlu antibiyotik (± antifungal) kapsamını teyit et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=icp-crisis',
    portalEmergencyLabel: 'KİBAS & Herniasyon Acil Protokolünü Aç',
  },
  quickChecklist: [
    'ALF etiyolojisi, West Haven HE evresi, arteriyel amonyak ve King’s College nakil kriterleri belgelendi; nakil merkeziyle iletişim kuruldu',
    'Evre III–IV HE’de erken entübasyon (RSI), baş 30° nötr, %3 Hipertonik Salin (Na⁺ 145–150), Propofol TIVA ve erken CRRT (IHD ✕!) kuruldu',
    'Sürekli IV %10–20 Dekstroz ve 1–2 saatlik kan şekeri takibi (110–180 mg/dL) ile IV N-Asetilsistein (NAC) başlatıldı',
    'Profilaktik TDP verilmedi (King’s College INR’si korundu!); aktif kanama için ROTEM/TEG ve Fibrinojen/Kriyopresipitat hazırlandı',
    'OAB ≥ 65–75 mmHg (Noradrenalin ± Vazopressin ± Hidrokortizon), normotermi (ateş ✕!) ve düşük eşikli sepsis antibiyotik protokolü uygulandı',
  ],
  contextualLinks: [
    {
      label: 'Siroz ve Portal Hipertansiyon (Kronik Siroz vs Akut ALF Beyin Ödemi Karşılaştırması)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'KİBAS & Herniasyon Acil Protokolü (Hipertonik Salin & Nöroproteksiyon)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Propofol Protokolü (ALF’de KİB & Nöbet Baskılayıcı TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (ALF Vazoplejik Şok & CPP ≥ 60 Hedefi)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Vazopressin Protokolü (Dirençli ALF Vazoplejisi)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (ALF’de %50–60 Görece Adrenal Yetmezlik)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Meropenem Monografisi (ALF Şüpheli Sepsiste Geniş Spektrum)',
      href: '#tedavi=meropenem',
      badge: 'Antimikrobiyal',
    },
  ],
  references: [
    {
      citation:
        'Shingina A, Mukhtar N, Wakim-Fleming J, et al. Acute Liver Failure Guidelines (AASLD Practice Guidance). Hepatology. 2023;77(5):1793–1815.',
      type: 'guideline',
      note: 'Güncel AASLD 2023 ALF kılavuzu: erken CRRT (amonyak > 150), %3 HTS (Na⁺ 145–150), hem Parasetamol hem erken non-Parasetamol ALF’de IV NAC, profilaktik TDP yasağı ve King’s College kriterleri.',
    },
    {
      citation:
        'Wendon J, Cordoba J, Dhawan A, et al. EASL Clinical Practical Guidelines on the Management of Acute (Fulminant) Liver Failure. J Hepatol. 2017;66(5):1047–1081.',
      type: 'guideline',
      note: 'Evre III–IV HE’de erken entübasyon, Propofol TIVA, normotermi, görece adrenal yetmezlikte Hidrokortizon ve proaktif sepsis yönetimi.',
    },
    {
      citation:
        'Lee WM, Hynan LS, Rossaro L, et al. Intravenous N-Acetylcysteine Improves Transplant-Free Survival in Early Stage Non-Acetaminophen Acute Liver Failure. Gastroenterology. 2009;137(3):856–864 & Stoelting’s 8e.',
      type: 'trial',
      note: 'Erken evre (HE I–II) non-Parasetamol ALF’de IV NAC’ın nakilsiz sağkalımı anlamlı artırdığını gösteren çok merkezli RKÇ.',
    },
  ],
};
