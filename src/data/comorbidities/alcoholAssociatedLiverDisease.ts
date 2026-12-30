import { ComorbidityDefinition } from '../../types/comorbidities';

export const alcoholAssociatedLiverDisease: ComorbidityDefinition = {
  id: 'alcohol-associated-liver-disease',
  name: 'Alkol İlişkili Karaciğer Hastalığı (ALD), Akut Alkolik Hepatit & Alkol Çekilmesi (Maddrey DF · CIWA-Ar · DT · Wernicke)',
  englishName: 'Alcohol-Associated Liver Disease, Alcoholic Hepatitis & Withdrawal',
  shortCode: 'ALD · Alkolik Hepatit & DT',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler'],
  aliases: [
    'Alcohol-Associated Liver Disease',
    'ALD',
    'Alcoholic Liver Disease',
    'Alkolik Karaciğer Hastalığı',
    'Alkol İlişkili Karaciğer Hastalığı',
    'Akut Alkolik Hepatit',
    'Alcoholic Hepatitis',
    'Maddrey',
    'Maddrey DF',
    'Lille Skoru',
    'Alkol Çekilmesi',
    'Alcohol Withdrawal Syndrome',
    'AWS',
    'CIWA-Ar',
    'Deliryum Tremens',
    'Delirium Tremens',
    'Wernicke Ensefalopatisi',
    'Alkolik Kardiyomiyopati',
    'Kronik Alkolizm',
  ],
  tags: [
    {
      label: 'Akut Alkolik Hepatit (Maddrey DF ≥ 32 / MELD > 20): Elektif Cerrahi MUTLAK ✕ (%50–60+ Mortalite!)',
      tone: 'rose',
    },
    {
      label: 'Glukozdan ÖNCE IV Tiamin 200–500 mg (Wernicke!) + Mg²⁺ / K⁺ / PO₄³⁻ · Aktif İçicide Parasetamol ✕ / ≤ 2 g!',
      tone: 'amber',
    },
    {
      label: 'Akut İntoksikasyon (MAC ↓ · RSI!) vs Kronik Alkolizm (CYP2E1 ↑ · MAC ↑ · Çapraz Tolerans!)',
      tone: 'indigo',
    },
    {
      label: 'Alkol Çekilmesi / DT: CIWA-Ar + Lorazepam / Oksazepam (Sirozda!) + Fenobarbital / Deksmedetomidin (Adjuvan)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'AASLD / ACG 2024 ALD · ASAM Alcohol Withdrawal · Tønnesen RCT · Stoelting’s 8e',
  summary:
    'Alkol ilişkili karaciğer hastalığı (ALD), basit steatozdan yüksek mortaliteli akut alkolik hepatit ve dekompanse siroza uzanan yelpazede anestezik duyarlılık paradoksu (akut intoksikasyonda ↓ MAC, kronik kullanımda ↑ MAC), alkolik kardiyomiyopati, Wernicke ensefalopatisi ve hayatı tehdit eden deliryum tremens (DT) riskiyle seyreder. Perioperatif güvenliği belirleyen temel adımlar akut alkolik hepatitte elektif cerrahiyi kesin ertelemek, dekstrozdan önce IV Tiamin vermek, aktif alkol alımında Parasetamol toksisitesinden kaçınmak ve CIWA-Ar kılavuzlu çekilme profilaksisi uygulamaktır.',
  redFlagBanner: {
    title: 'ALD, Akut Alkolik Hepatit ve Alkol Çekilmesinde 5 Kritik Anestezi Tuzağı',
    message:
      '1) Akut alkolik hepatitte elektif cerrahi yasağı: Sarılık, AST > ALT (genellikle 2:1, < 300–400 Ü/L), lökositoz ve koagülopatiyle seyreden akut alkolik hepatitte (özellikle Maddrey DF ≥ 32 veya MELD > 20) elektif abdominal/majör cerrahi mortalitesi %50–60’ı aşar; yalnızca hayat kurtarıcı aciller dışında kesinlikle ertelenir. 2) Dekstrozdan önce IV Tiamin (Wernicke kuralı): Kronik alkolizmde tiamin depoları tükenmiştir; IV glukoz/dekstroz verilmeden önce mutlaka IV Tiamin (200–500 mg) uygulanmazsa akut Wernicke ensefalopatisi ve refrakter laktik asidoz tetiklenir; eşzamanlı hipomagnezemi, hipokalemi ve hipofosfatemi de düzeltilir. 3) Akut intoksikasyon ile kronik alkolizmin zıt anestezik etkisi: Akut alkol intoksikasyonunda MSS sinerjisiyle MAC ve Propofol ihtiyacı düşer ve dolu mide nedeniyle RSI gerekir; ayık kronik alkolikte ise CYP2E1 indüksiyonu ve nöronal çapraz toleransla anestezik/opioid ihtiyacı artar (ancak alkolik kardiyomiyopati/siroz varsa derin hipotansiyon riski unutulmaz). 4) Parasetamol hepatotoksisite tuzağı: Kronik alkol CYP2E1’i indükleyip toksik NAPQI üretimini artırırken malnütrisyon glutatyon depolarını tüketir; aktif ağır alkol alımında standart 4 g/gün Parasetamol dahi fulminan karaciğer yetmezliği yapabilir (aktif içicide kaçınılır veya zorunluysa ≤ 2 g/gün çok kısa süreli!). 5) Postoperatif alkol çekilmesi ve Deliryum Tremens (DT): Son alkolden 48–96 saat sonra pik yapan DT’de ateş, ağır ajitasyon, otonomik fırtına ve nöbet mortaldir; 1. basamak tedavi CIWA-Ar kılavuzlu Benzodiazepinlerdir (karaciğer hasarında Lorazepam/Oksazepam!), Deksmedetomidin otonomik kontrol için mükemmel adjuvandır ancak tek başına çekilme nöbetini önlemez.',
  },
  cockpitHighlights: [
    {
      label: 'Akut Alkolik Hepatit',
      value: 'Maddrey DF ≥ 32 → ERTELE!',
      detail: 'Elektif cerrahi mortalitesi %50–60+! Steroid (Prednizolon 40 mg) alıyorsa stres doz Hidrokortizon & enfeksiyon koruması!',
      tone: 'rose',
    },
    {
      label: 'Wernicke & Elektrolit',
      value: 'Glukozdan ÖNCE IV Tiamin',
      detail: 'IV Tiamin 200–500 mg + Mg²⁺/K⁺/PO₄³⁻! Aktif alkolde CYP2E1 ↑ + glutatyon ↓ → Parasetamol toksisite tuzağı (✕ veya ≤ 2 g)!',
      tone: 'amber',
    },
    {
      label: 'Anestezik Paradoks',
      value: 'Akut: MAC ↓ · Kronik: MAC ↑',
      detail: 'Akut intoksikasyonda RSI + düşük doz + hipoglisemi/hipotermi; kronik ayık hastada çapraz tolerans ama KMP’ye dikkat!',
      tone: 'indigo',
    },
    {
      label: 'Çekilme & Deliryum Tremens',
      value: 'CIWA-Ar · Lorazepam / Oksazepam',
      detail: '48–96 sa DT piki! Sirozda Lorazepam; dirençli DT’de Fenobarbital/Propofol; Deksmedetomidin yalnız adjuvan (nöbet önlemez!).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ALD Spektrumu & Akut Alkolik Hepatit (AAH): Alkol ilişkili karaciğer hasarı steatoz → alkolik steatohepatit (akut alkolik hepatit) → fibrozis/siroz hattında ilerler. Akut alkolik hepatit; yeni gelişen sarılık (< 8 hafta), AST/ALT > 1,5–2 (genellikle < 300–400 Ü/L), belirgin nötrofilik lökositoz, ateş ve koagülopatiyle seyreden akut enflamatuar bir fırtınadır (Maddrey DF = 4,6 × [hasta PT − kontrol PT] + total bilirubin mg/dL; ≥ 32 ağır AAH). Cerrahi travma ve hepatik hipoperfüzyon bu zeminde %50–60’ı aşan akut karaciğer yetmezliği mortalitesi yaratır.',
    'Akut İntoksikasyon vs Kronik Alkolizm Farmakodinamik Paradoksu: Akut etanol GABA-A reseptörlerini potansiyalize edip NMDA reseptörlerini inhibe ederek anesteziklerle (Propofol, volatiller, opioidler) güçlü aditif MSS depresyonu yapar, mide boşalmasını geciktirir (aspirasyon!) ve hepatik glukoneogenezi bloke ederek hipoglisemi oluşturur. Kronik kullanımda ise GABA-A down-regülasyonu, NMDA up-regülasyonu ve mikrozomal CYP2E1 indüksiyonu gelişir → ayık kronik alkolikte Propofol, volatil (MAC) ve opioid ihtiyacı yükselirken alkol aniden kesildiğinde kontrolsüz glutamaterjik/adrenerjik eksitasyon (çekilme nöbeti ve Deliryum Tremens) patlar.',
    'Çoklu Organ Alkol Toksisitesi: Karaciğer dışında (1) Alkolik Dilate Kardiyomiyopati (düşük LVEF, QTc uzaması, atriyal fibrilasyon — “Holiday Heart” sendromu), (2) Tiamin (B₁), folat, Mg²⁺, K⁺ ve PO₄³⁻ eksikliği (Wernicke-Korsakoff, miyopati, periferik/otonomik nöropati, malign aritmiler), (3) Kemik iliği süpresyonu (trombositopeni, makrositik anemi), (4) Akut/kronik pankreatit ve (5) Bozulmuş nötrofil/bağışıklık yanıtıyla 2–3× artmış cerrahi alan enfeksiyonu ve anastomoz kaçağı sıktır.',
  ],
  severityClassification: {
    title: 'ALD, Akut Alkolik Hepatit (Maddrey DF / MELD) ve Çekilme Risk Evrelemesi',
    rows: [
      {
        stage: 'Alkolik Steatoz / Kompanse Kronik Alkol Kullanımı (Aktif Hepatit & Siroz Yok)',
        criteria:
          'Normal sentez fonksiyonu (INR, albümin, bilirubin normal), Maddrey DF < 32, aktif intoksikasyon yok; ancak AUDIT-C pozitif / yüksek çekilme riski.',
        anestheticImplication:
          'Elektif cerrahide mümkünse 4–8 hafta önceden alkol bırakma (Tønnesen RCT: komplikasyonları ~%50 azaltır!). Ameliyat gününde IV Tiamin, Mg²⁺/K⁺ düzeltmesi, CYP2E1/MAC farkındalığı ve proaktif CIWA-Ar protokolü şarttır.',
      },
      {
        stage: 'Akut Alkol İntoksikasyonu (Acil Travma / Cerrahi)',
        criteria:
          'Pozitif kan etanolü, dizartri/ajitasyon veya letarji, dolu mide ve artmış hipoglisemi/hipotermi riski.',
        anestheticImplication:
          'ACİL CERRAHİDE DOLU MİDE (Modifiye RSI!), düşmüş anestezik gereksinimi (dikkatli titre et!), sık KŞ/ısı kontrolü, IV Tiamin (glukozdan önce!) ve kafa travması/intrakraniyal kanamanın alkole bağlanıp atlanmaması hayatidir.',
      },
      {
        stage: 'Akut Alkolik Hepatit (Maddrey DF ≥ 32 veya MELD > 20 — Ağır AAH)',
        criteria:
          'Yeni sarılık (Bilirubin > 3 mg/dL), AST/ALT > 1,5–2, lökositoz, ateş, uzamış PT/INR, ensefalopati veya Prednizolon tedavisi (7. gün Lille skoru).',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK KONTRENDİKE (%50–60+ mortalite!). Yalnızca hayat kurtarıcı acilde; stres doz steroid (Prednizolon alıyorsa), ROTEM, hepatik/renal koruma ve YBÜ gerektirir.',
      },
      {
        stage: 'Alkol Çekilmesi (AWS) & Deliryum Tremens (DT · 48–96 Saat Piki)',
        criteria:
          'CIWA-Ar ≥ 10–15+, tremor, terleme, taşikardi/HT, halüsinasyon, çekilme nöbeti (12–48 sa) veya ateş + ağır deliryum (DT).',
        anestheticImplication:
          'TIBBİ ACİL! Elektif cerrahi derhal ertelenir; IV Tiamin + CIWA-Ar kılavuzlu Benzodiazepin (sirozda Lorazepam/Oksazepam), dirençli olguda Fenobarbital/Propofol + YBÜ hava yolu koruması uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut Alkolik Hepatitte (Maddrey DF ≥ 32 / MELD > 20) Elektif Cerrahiyi Kesin Ertele',
      content:
        'Akut alkolik hepatit, siroz kadar hatta çoğu zaman daha yüksek perioperatif mortaliteye (%50–60+) sahiptir. Sarılık, AST > ALT yüksekliği ve koagülopati saptanan alkol kullanım öykülü hastada elektif cerrahi ertelenerek alkol kesilmesi, beslenme ve hepatoloji optimizasyonu (gerekirse Prednizolon + 7. gün Lille değerlendirmesi) sağlanır. Kompanse kronik içicilerde dahi 4–8 haftalık preoperatif alkol bırakma postoperatif enfeksiyon, kanama ve kardiyopulmoner komplikasyonları anlamlı azaltır.',
    },
    {
      number: 2,
      title: 'Glukozdan ÖNCE IV Tiamin (200–500 mg) & Elektrolit (Mg²⁺ · K⁺ · PO₄³⁻) Replasmanı',
      content:
        'Kronik alkolizmde malnütrisyon ve bozulmuş emilim nedeniyle tiamin (B₁) depoları tükenmiştir. Dekstroz içeren sıvı verilmeden önce IV Tiamin (profilaktik 100–200 mg; Wernicke şüphesinde 500 mg IV 3×1 × 3 gün) uygulanarak akut Wernicke ensefalopatisi ve laktik asidoz önlenir. Hipomagnezemi (refrakter hipokalemi ve Torsades de Pointes nedeni!) ve hipofosfatemi (solunum kası güçsüzlüğü ve uzamış ventilasyon!) indüksiyon öncesi düzeltilir.',
    },
    {
      number: 3,
      title: 'Akut İntoksikasyon (↓ MAC · RSI) vs Kronik Alkolizm (↑ MAC · KMP Kontrolü) Ayrımı',
      content:
        'Acil vakada akut alkol intoksikasyonu varsa mide dolu kabul edilir (RSI!), anestezik/opioid dozları belirgin azaltılır, hipoglisemi ve hipotermi yakından izlenir ve nörolojik defisit asla yalnız alkole bağlanmaz (BT ile intrakraniyal kanama dışlanır). Ayık kronik alkolikte ise çapraz tolerans nedeniyle indüksiyon/idame dozları yüksek gerekebilir — ancak gizli alkolik kardiyomiyopati veya siroz eşlik ediyorsa yüksek bolus şiddetli hipotansiyon yapacağından BIS/entropi kılavuzluğunda titre edilir.',
    },
    {
      number: 4,
      title: 'Aktif Alkol Alımında Parasetamol (NAPQI) & Dekompanse ALD’de NSAİİ Yasağı',
      content:
        'Kronik alkol indüklü CYP2E1 ve düşük hepatik glutatyon depoları nedeniyle aktif ağır alkol tüketen hastalarda standart 3–4 g/gün Parasetamol dozları dahi ağır hepatonekroz yapabilir; aktif içicilerde Parasetamolden kaçınılır (veya kısa süreli zorunlu kullanımda ≤ 2 g/gün ile sınırlanır). Portal hipertansiyon/siroz, koagülopati veya alkolik gastrit/ülser varsa NSAİİ’ler HRS-AKI ve GİS kanaması nedeniyle kontrendikedir.',
    },
    {
      number: 5,
      title: 'Proaktif Alkol Çekilmesi (CIWA-Ar) & Deliryum Tremens Yönetimi (Lorazepam / Fenobarbital / Deksmedetomidin)',
      content:
        'Ameliyat öncesi düzenli ağır alkol alımı olan her hasta postoperatif 6–96 saat boyunca CIWA-Ar protokolüne alınır. 1. basamak tedavi GABA-A agonisti Benzodiazepinlerdir: karaciğer fonksiyonu bozuk/sirotik hastada oksidatif metabolizmaya uğramayan Lorazepam veya Oksazepam (birikim riski düşük!) seçilir. Benzodiazepin dirençli şiddetli çekilmede Fenobarbital (veya entübe YBÜ’de Propofol) kullanılır; Deksmedetomidin taşikardi/HT/ajitasyonu ve BZD ihtiyacını azaltan mükemmel bir adjuvandır ancak tek başına çekilme nöbetini ve DT’yi önlemez!',
    },
    {
      number: 6,
      title: 'Alkolik Kardiyomiyopati, QTc Uzaması, Koagülopati & Periferik Nöropati Taraması',
      content:
        'Kronik alkolizmde sessiz dilate kardiyomiyopati, atriyal fibrilasyon ve QTc uzaması (hipomagnezemi/hipokalemiyle Torsades riski!) için preoperatif EKG ve şüphede TTE yapılır. Trombositopeni ve K vitamini eksikliği/siroz koagülopatisi değerlendirilir; rejyonal veya nöraksiyel blok planlanıyorsa mevcut alkolik periferik nöropati defisitleri ve trombosit/INR değerleri işlem öncesi mutlaka belgelenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hepatik / Kardiyak Perfüzyon & Ritim (Alkolik KMP & QTc)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Mg²⁺ > 2,0 mg/dL · K⁺ ≥ 4,0 mEq/L · QTc İzlemi · Noradrenalin Hazır',
      rationale: 'Alkolik kardiyomiyopati ve hipomagnezemi indüksiyon hipotansiyonu ile ventriküler aritmi (Torsades) riskini artırır.',
    },
    {
      parameter: 'Glisemi, Tiamin & Metabolik Denge',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (ÖNCE IV Tiamin!) · PO₄³⁻ > 2,5 mg/dL · Normotermi (≥ 36,5 °C)',
      rationale: 'Alkolik ketoasidoz, glukoneogenez inhibisyonu (hipoglisemi) ve hipofosfatemi solunum yetmezliği ve nöbet tetikler.',
    },
    {
      parameter: 'Otonomik Denge & Çekilme Kontrolü',
      direction: 'avoid_swing',
      target: 'CIWA-Ar < 8–10 · Kalp Hızı < 100/dk · Sakin Uyanma (RASS 0 / −1)',
      rationale: 'Postoperatif taşikardi, HT ve ajitasyonun erken tanınması Deliryum Tremens’e gidişi ve MINS/kardiyak iskemiyi önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tiamin Vermeden IV Dekstroz / Yüksek Glukoz Yüklemesi',
        detail: 'Tiamin bağımlı pirüvat dehidrogenaz yolunu tüketerek saatler içinde geri dönüşsüz Wernicke ensefalopatisi ve ağır laktik asidoz tetikler.',
        alternative: 'Her zaman önce IV Tiamin 200–500 mg uygula, ardından gerekirse dekstrozlu sıvı ver',
      },
      {
        agent: 'Aktif Ağır Alkol Alımında Standart/Yüksek Doz Parasetamol (3–4 g/gün)',
        detail: 'İndüklenmiş CYP2E1 + tükenmiş glutatyon nedeniyle toksik NAPQI birikimiyle fulminan hepatotoksisite geliştirir.',
        alternative: 'Aktif içicide Parasetamolden kaçın (siroz/aktif hepatit yoksa kısa süreli maks ≤ 2 g/gün); USG rejyonal blok + multimodal adjuvanlar',
      },
      {
        agent: 'Deliryum Tremens / Alkol Çekilmesinde Tek Başına Deksmedetomidin veya Haloperidol Monoterapisi',
        detail: 'Deksmedetomidin ve antipsikotikler GABA-A aracılı çekilme nöbetlerini ve DT mortalitesini önlemez; Haloperidol ayrıca nöbet eşiğini düşürür ve QTc’yi uzatır!',
        alternative: 'Mutlaka Benzodiazepin (sirozda Lorazepam/Oksazepam) veya Fenobarbital bazının YANINDA adjuvan Deksmedetomidin kullan',
      },
      {
        agent: 'Siroz/Karaciğer Hasarı Eşlik Eden ALD’de Diazepam / Klordiazepoksit (Uzun Aktif Metabolitli BZD) & NSAİİ',
        detail: 'Oksidatif metabolizmaya uğrayan BZD’ler hepatik yetmezlikte aşırı birikip koma/HE yapar; NSAİİ’ler HRS-AKI ve varis/ülser kanaması tetikler.',
        alternative: 'Çekilme için glukuronidasyonla atılan Lorazepam/Oksazepam; analjezide rejyonal blok ve dikkatli titre kısa etkili opioid',
      },
    ],
    caution: [
      {
        agent: 'Propofol, Volatiller & Opioidler (Akut İntoksikasyon vs Kronik Alkolizm)',
        detail: 'Akut intoksikasyonda aşırı duyarlılık ve solunum depresyonu; ayık kronik alkolikte çapraz tolerans (yüksek doz gereksinimi) ancak KMP/sirozda vazopleji riski vardır.',
        alternative: 'BIS/entropi kılavuzluğunda yavaş titre indüksiyon + Sevofluran/Desfluran + Remifentanil + Sisatrakuryum',
      },
      {
        agent: 'Naltrekson / Disülfiram / Akamprosat (Alkol Kullanım Bozukluğu İlaçları)',
        detail: 'Oral/depo Naltrekson μ-opioid reseptörlerini bloke ederek intra/post-op opioid analjezisini etkisiz kılar (ani kesim sonrası aşırı duyarlılık!); Disülfiram alkol içerikli preparatlarla şiddetli vazopleji/hipotansiyon yapar.',
        alternative: 'Oral Naltreksonu elektif cerrahiden 48–72 sa önce (depo IM formu 28–30 gün!) kes veya opioid-free/rejyonal analjezi planla; Disülfiramı 7–10 gün önce kes',
      },
    ],
    preferred: [
      {
        agent: 'IV Tiamin (200–500 mg) + MgSO₄ + Dengeli Elektrolit Solüsyonları',
        detail: 'Wernicke ensefalopatisini, alkolik ketoasidozu ve hipomagnezemik Torsades de Pointes’i güvenle önler.',
      },
      {
        agent: 'Sevofluran / Desfluran + Remifentanil + Sisatrakuryum (veya RSI’da Rokuronyum + Sugammadeks)',
        detail: 'Hepatik perfüzyonu korur, karaciğer klirensine bağımlı olmayan öngörülebilir derlenme sağlar.',
      },
      {
        agent: 'Lorazepam / Oksazepam (CIWA-Ar Kılavuzlu) + Adjuvan Deksmedetomidin / Fenobarbital',
        detail: 'Karaciğer hastalığında aktif metabolit birikimi olmadan alkol çekilmesi ve Deliryum Tremens’i güvenle kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Prednizolon (Ağır Akut Alkolik Hepatit Tedavisi — 40 mg/gün)',
        action: 'stress_dose',
        actionLabel: 'ACİL CERRAHİDE STRES DOZ IV HİDROKORTİZON + ENFEKSİYON TAKİBİ',
        timing: 'Elektif cerrahi zaten ertelenir; acilde HPA aks baskılanması nedeniyle IV Hidrokortizon 100 mg → 50 mg q6–8h uygulanır',
        rationale: 'Adrenal krizi önlerken steroid ilişkili enfeksiyon/sepsis ve GİS kanaması riski yakından izlenir.',
      },
      {
        drugClass: 'Naltrekson (Oral / Depo IM — Alkol Bırakma Tedavisi)',
        action: 'hold',
        actionLabel: 'ORAL 48–72 SAAT ÖNCE KES (ACİLDE OPİOİD-FREE / REJYONAL!)',
        timing: 'Oral Naltrekson 48–72 sa önce kesilir; son 28 günde IM depo aldıysa opioid yanıtı bloklu kabul edilir',
        rationale: 'Opioid blokajına bağlı kontrolsüz postoperatif ağrıyı ve yüksek doz opioid denemesindeki solunum arrestini önler.',
      },
      {
        drugClass: 'Disülfiram (Antabuse)',
        action: 'hold',
        actionLabel: 'ELEKTİF CERRAHİDEN 7–10 GÜN ÖNCE KES',
        timing: '7–10 gün önce kesilir; acilde alkol içerikli IV çözücülerden ve dopamin β-hidroksilaz inhibisyonu nedeniyle indirekt vazopresörlerden (Efedrin!) kaçınılır',
        rationale: 'Disülfiram dopamin β-hidroksilazı inhibe ederek noradrenalin sentezini azaltır → hipotansiyonda direkt etkili Fenilefrin/Noradrenalin gerekir!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Alkolik Hepatit (Maddrey DF ≥ 32, MELD > 20, Yeni Sarılık + Lökositoz) veya Aktif Alkol Çekilmesi / Deliryum Tremens',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — Alkol Kesilmesi, Tiamin/Çekilme Tedavisi ve Hepatoloji Optimizasyonu',
      detail: 'Akut alkolik hepatitte elektif cerrahi mortalitesi %50–60+ olup aktif DT’de perioperatif kardiyopulmoner arrest ve ağır deliryum riski çok yüksektir.',
    },
    {
      condition: 'Aktif Ağır Alkol Kullanımı Olan Elektif Cerrahi Adayı (Akut Hepatit / Dekompanse Siroz Yok)',
      decision: 'individualize',
      decisionLabel: 'Mümkünse 4–8 Hafta Preoperatif Alkol Bırakma Programı Öner (Tønnesen RCT)',
      detail: '4–8 haftalık preoperatif bırakma yara enfeksiyonu, kanama, kardiyak ve solunum komplikasyonlarını anlamlı azaltır; acil/kanser cerrahisinde proaktif Tiamin + CIWA-Ar ile ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Günlük alkol miktarı, son alkol alım saati (çekilme penceresi hesabı!), önceki çekilme nöbeti/DT öyküsü, AUDIT-C, sarılık/asit/varis/HE belirtileri, dispne/ortopne (alkolik KMP!), epigastrik ağrı (pankreatit) ve periferik nöropati defisitleri ayrıntılı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (MCV yüksekliği, trombositopeni!), AST/ALT (AST:ALT > 2!), GGT, ALP, bilirubin, albümin, PT/INR (Maddrey DF & MELD!), kreatinin, elektrolitler (K⁺, Mg²⁺, PO₄³⁻!), açlık kan şekeri, amilaz/lipaz (şüphede), 12-derivasyon EKG (QTc, AF, LVH!) ve şüphede TTE (alkolik KMP!).',
      ],
      optimizationAndConsults: [
        'Glukozdan önce IV Tiamin 200–500 mg + folat + multivitamin + Mg²⁺/K⁺/PO₄³⁻ replasmanı; postoperatif CIWA-Ar çekilme order seti ve (gerekirse) alkol/psikiyatri & hepatoloji konsültasyonu önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil + Sisatrakuryum (RSI’da Rokuronyum + Sugammadeks). Rejyonal/nöraksiyel blok öncesi trombosit, INR, koagülasyon ve mevcut periferik nöropati mutlaka doğrulanır; aktif çekilme/ajitasyonda tek başına rejyonal zor olabilir.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (QTc & aritmi!), BIS/entropi (akut vs kronik anestezik doz paradoksu!), kantitatif TOF, çekirdek ısı, sık KŞ; ağır ALD/KMP veya majör cerrahide invaziv arter hattı ve saatlik idrar izlemi.',
      ],
      airwayManagement: [
        'Akut alkol intoksikasyonu, eşlik eden asit, GİS kanaması veya gastroparezi varsa dolu mide kabul edilerek modifiye RSI uygulanır.',
      ],
      inductionAndMaintenance: [
        'Glukozdan önce IV Tiamin verildiği doğrulanır. Akut intoksikasyonda dozlar azaltılır; kronik ayık alkolikte BIS kılavuzluğunda titre edilir. Hipotansiyonda direkt etkili vazopresör (Noradrenalin/Fenilefrin — Disülfiram kullananlarda Efedrin etkisizdir!) tercih edilir.',
      ],
      ventilationFluidPosition: [
        'Dengeli elektrolit solüsyonları + Mg²⁺/K⁺ replasmanı; sıkı normotermi (≥ 36,5 °C — alkolik vazodilatasyon hipotermiyi hızlandırır!); alkolik nöropati ve malnütrisyon nedeniyle tüm basınç noktaları özenle desteklenir.',
      ],
      emergenceAndExtubation: [
        'Sakin uyanma sağlanır (ajitasyonun hipoksi, ağrı, hipoglisemi, idrar retansiyonu veya erken alkol çekilmesi kaynaklı olup olmadığı hızla ayırt edilir); kantitatif TOF ≥ 0,95 ile ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 72–96 saat (DT pik penceresi!) boyunca düzenli CIWA-Ar skorlaması, vital bulgular (taşikardi, ateş, HT), bilinç/halüsinasyon ve elektrolit/KŞ takibi yapılır; yüksek DT riski veya şiddetli çekilmede HDU/YBÜ izlemi şarttır.',
      ],
      analgesiaStrategy: [
        'Aktif ağır alkol alımında Parasetamol’den kaçınılır (veya ≤ 2 g/gün çok kısa süreli); dekompanse ALD’de NSAİİ ✕! USG rejyonal bloklar + dikkatli titre kısa etkili opioid + adjuvan Deksmedetomidin/Ketamin tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        '48–96. saatte gelişen Deliryum Tremens, çekilme nöbeti, aspirasyon pnömonisi, yara enfeksiyonu, akut pankreatit, alkolik ketoasidoz ve refeeding sendromu açısından uyanık olunur; IV Tiamin en az 3–5 gün sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ald-withdrawal-timeline-and-treatment',
      title: 'Alkol Çekilmesi (AWS) Zaman Çizelgesi & Kanıta Dayalı Basamaklı Tedavi',
      badge: 'CIWA-Ar · DT',
      tone: 'indigo',
      items: [
        '6–24 Saat (Erken Otonomik Çekilme): Tremor, anksiyete, terleme, bulantı, taşikardi ve hipertansiyon. CIWA-Ar ≥ 8–10 olduğunda semptom tetiklemeli IV/PO Benzodiazepin başlanır (siroz/ALD’de Lorazepam 1–2 mg IV veya Oksazepam; normal karaciğerde Diazepam 5–10 mg IV).',
        '12–48 Saat (Çekilme Nöbetleri & Alkolik Halüsinozis): Genellikle jeneralize tonik-klonik nöbetler (status epileptikusa ilerleyebilir!). Tedavi Fenitoin değil, IV Benzodiazepin (Lorazepam 2–4 mg) + dirençliyse IV Fenobarbital (130–260 mg titre) ve IV Tiamin + Mg²⁺ + KŞ kontrolüdür.',
        '48–96 Saat (Deliryum Tremens — DT): Ağır deliryum, görsel/taktil halüsinasyonlar, yüksek ateş, aşırı taşikardi/HT ve kardiyovasküler kolaps! Yüksek doz IV Lorazepam/Diazepam yetmezse (BZD-refrakter DT) → IV Fenobarbital yükleme (10 mg/kg yavaş) veya entübe YBÜ’de Propofol infüzyonu! Deksmedetomidin otonomik fırtınayı yatıştıran mükemmel bir adjuvandır ama nöbet koruması sağlamadığı için asla tek başına kullanılmaz.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Deliryum Tremens (DT) / Çekilme Nöbeti & Wernicke / Alkolik Ketoasidoz Krizi',
    subtitle: 'İlk 60 Saniyede Hava Yolu, Tiamin, GABA-A Kurtarma ve Otonomik Stabilizasyon',
    triggers: [
      'Preoperatif alkol öyküsünün atlanmasıyla postoperatif 24–96. saatte gelişen Deliryum Tremens veya çekilme nöbeti',
      'Tiamin verilmeden dekstroz uygulanmasıyla tetiklenen akut Wernicke ensefalopatisi / laktik asidoz',
      'Hipomagnezemi/hipokalemi ve uzun QTc zemininde malign ventriküler aritmi (Torsades de Pointes)',
    ],
    recognition: [
      'DT / NÖBET: Ani ağır ajitasyon, terleme, taşikardi (> 120–140/dk), ateş (> 38,5 °C), halüsinasyon veya jeneralize tonik-klonik nöbet.',
      'WERNİCKE / HİPOGLİSEMİ / AKA: Konfüzyon, oftalmopleji/nistagmus, ataksi, KŞ < 70 mg/dL veya yüksek anyon açıklı ketoasidoz (laktat + keton ↑).',
    ],
    immediateSteps: [
      '1. ABC, KŞ & IV TİAMİN: Hava yolunu koru, %100 O₂ ver, derhal yatak başı KŞ ölç ve hipoglisemi varsa dahi eşzamanlı/öncesinde IV Tiamin 500 mg (30 dk infüzyon) + gerekirse 25 g IV Dekstroz uygula!',
      '2. GABA-A KURTARMA (DT / NÖBET): Derhal IV Lorazepam 2–4 mg (5–10 dk’da bir sakinleşene kadar titre); BZD-refrakter DT veya status epileptikusta IV Fenobarbital (130–260 mg boluslarla veya 10 mg/kg yükleme) ya da entübasyon + Propofol infüzyonu! Adjuvan olarak otonomik fırtınada Deksmedetomidin ekle (Haloperidol/tek başına Deksmedetomidin ✕!).',
      '3. ELEKTROLİT & AYIRICI TANI: IV MgSO₄ 2 g + K⁺ + PO₄³⁻ düzelt; ateş/deliryumun sepsis, hipoksi, intrakraniyal kanama veya hepatik ensefalopati olmadığından emin ol; YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=cirrhosis',
    portalEmergencyLabel: 'Siroz & Portal Hipertansiyon Yönetimine Geç',
  },
  quickChecklist: [
    'Son alkol saati, günlük miktar, Maddrey DF / MELD (akut alkolik hepatit dışlandı!) ve önceki DT/nöbet öyküsü sorgulandı',
    'Glukoz/dekstrozdan ÖNCE IV Tiamin (200–500 mg) verildi; Mg²⁺, K⁺ ve PO₄³⁻ replase edildi',
    'Akut intoksikasyon (RSI + ↓ doz) vs kronik alkolizm (↑ doz + alkolik KMP/QTc taraması) ayrımı yapıldı',
    'Aktif alkol alımında Parasetamol (✕ veya ≤ 2 g/gün) ve Naltrekson/Disülfiram ilaç etkileşimleri kontrol edildi',
    'Postoperatif 72–96 saat CIWA-Ar protokolü ve karaciğer güvenli Lorazepam/Oksazepam (+ gerekirse adjuvan Deksmedetomidin) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Siroz & Portal Hipertansiyon (Child-Pugh · MELD · VOCAL-Penn · ROTEM)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Fulminan KİBAS & Parasetamol/NAC)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Kritik',
    },
    {
      label: 'Dilate Kardiyomiyopati (Alkolik KMP & Düşük EF Yönetimi)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Status Epilepticus (Refrakter Çekilme Nöbeti Yönetimi)',
      href: '#arac=comorbidities&sub=status-epilepticus',
      badge: 'Nöroloji',
    },
    {
      label: 'Deksmedetomidin Protokolü (DT Otonomik Fırtına Adjuvanı)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Kronik Alkolizmde CYP2E1 / NAPQI Sınırı)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jophlin LL, Singal AK, Bataller R, et al. ACG Clinical Guideline: Alcohol-Associated Liver Disease. Am J Gastroenterol. 2024;119(1):30–54 & Crabb DW et al. AASLD Practice Guidance on Alcohol-Associated Liver Disease. Hepatology. 2020.',
      type: 'guideline',
      note: 'Akut alkolik hepatit tanısı, Maddrey DF ≥ 32, Lille skoru, steroid tedavisi ve yüksek perioperatif cerrahi mortalite.',
    },
    {
      citation:
        'American Society of Addiction Medicine (ASAM). The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. J Addict Med. 2020;14(3S):1–72.',
      type: 'guideline',
      note: 'CIWA-Ar semptom tetiklemeli tedavi, sirozda Lorazepam/Oksazepam seçimi, Fenobarbital/Propofol ve adjuvan Deksmedetomidin rolü.',
    },
    {
      citation:
        'Tønnesen H, Rosenberg J, Nielsen HJ, et al. Effect of preoperative abstinence on poor postoperative outcome in alcohol misusers: randomised controlled trial. BMJ. 1999;318:1311–1316 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'trial',
      note: 'Preoperatif alkol bırakmanın postoperatif komplikasyonları azaltması, Tiamin/Wernicke kuralı ve akut-kronik anestezik doz paradoksu.',
    },
  ],
};
