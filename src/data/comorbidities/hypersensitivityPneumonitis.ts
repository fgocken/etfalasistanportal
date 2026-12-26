import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypersensitivityPneumonitis: ComorbidityDefinition = {
  id: 'hypersensitivity-pneumonitis',
  name: 'Hipersensitivite Pnömoniti (HP — Non-Fibrotik ve Fibrotik / Ekstrensek Alerjik Alveolit)',
  englishName:
    'Hypersensitivity Pneumonitis (HP / Extrinsic Allergic Alveolitis) — Nonfibrotic vs Fibrotic HP (ATS/JRS/ALAT 2020), Three-Density Sign, Air Trapping & AE-HP Prevention',
  shortCode: 'Hipersensitivite Pnöm.',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['romatolojik_immunolojik', 'kardiyovaskuler'],
  aliases: [
    'Hipersensitivite Pnömoniti',
    'Hypersensitivity Pneumonitis',
    'HP',
    'Ekstrensek Alerjik Alveolit',
    'Extrinsic Allergic Alveolitis',
    'EAA',
    'Kuşçu Akciğeri',
    'Bird Fancier Lung',
    'Çiftçi Akciğeri',
    'Farmer Lung',
    'Hot Tub Lung',
    'Jakuzi Akciğeri',
    'Üç Dansite İşareti',
    'Three-Density Sign',
    'Headcheese Sign',
    'Mozaik Atenüasyon',
    'Fibrotik HP',
    'Non-Fibrotik HP',
    'BAL Lenfositoz',
    'INBUILD',
  ],
  tags: [
    { label: 'ATS/JRS/ALAT 2020: Non-Fibrotik (Geri Dönüşümlü) vs Fibrotik HP (PPF / AE-HP)', tone: 'indigo' },
    { label: 'Bronşiyolosentrik: Restriktif + Küçük Hava Yolu Hapsi (Oto-PEEP · Desfluran ✕)', tone: 'amber' },
    { label: 'Fibrotik HP: Düşük PEEP (4–6) · En Düşük FiO₂ · Stres Doz Steroid · Nintedanib', tone: 'rose' },
    { label: 'ATS/JRS/ALAT 2020 · CHEST 2021 · INBUILD (NEJM 2019) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ATS/JRS/ALAT HP Guideline 2020 · CHEST HP Guideline 2021 · INBUILD (NEJM 2019) · Stoelting’s 8. Baskı',
  summary:
    'Hipersensitivite pnömoniti (HP — ekstrensek alerjik alveolit), duyarlı bireylerde inhale organik veya düşük molekül ağırlıklı inorganik antijenlere (en sık kuş proteinleri [“kuşçu akciğeri”], küflü saman/tahıl [“çiftçi akciğeri”], küflü nemlendirici/jakuzi [“hot tub lung”] ve izosiyanatlar) karşı gelişen immün aracılı, bronşiyolosentrik interstisyel akciğer hastalığıdır. 2020 ATS/JRS/ALAT kılavuzu eski akut/kronik sınıflamayı bırakıp iki net klinik fenotip tanımlamıştır: (1) Non-Fibrotik (İnflamatuar) HP — antijenden uzaklaşma ve sistemik kortikosteroidle büyük ölçüde geri dönüşümlüdür (bu nedenle aktif atakta elektif cerrahi ertelenmelidir); (2) Fibrotik HP — ilerleyici fibrozis (PPF), Grup 3 pulmoner hipertansiyon ve yüksek postoperatif Akut Alevlenme (AE-HP) riski taşır. HP’yi IPF’den ayıran en önemli anestezi özelliği bronşiyolosentrik tutulumdur: restriktif hacim kaybının (FVC ↓, DLCO ↓) yanında küçük hava yolu inflamasyonu, bronşiyal hiperreaktivite ve ekspiratuar hava hapsi (oto-PEEP — HRCT’de klasik “Üç Dansite İşareti”) görülür; bu nedenle Desfluran kullanılmamalı, yeterli ekspirasyon süresi sağlanmalı, fibrotik olguda düşük–orta PEEP (4–6 cmH₂O), en düşük güvenli FiO₂, stres doz steroid ve Nintedanib/immünsüpresif yönetimi uygulanmalıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — BRONŞİYAL HİPERREAKTİVİTE, AKUT ALEVLENME (AE-HP) VE STEROİD',
    message:
      '1) AKTİF NON-FİBROTİK HP ATAĞINDA (ANTİJEN MARUZİYETİ SÜRERKEN / ATEŞ + HİPOKSEMİ) ELEKTİF CERRAHİYİ ERTELE — ANTİJENİN KESİLMESİ VE STEROİD TEDAVİSİYLE HAFTALAR İÇİNDE DRAMATİK DÜZELME SAĞLANIR! 2) HP BRONŞİYOLOSENTRİKTİR (KÜÇÜK HAVA YOLU DARLIĞI + HAVA HAPSİ) — DESFLURAN GİBİ İRRİTAN AJANLARLA BRONKOSPAZM VE HIZLI SOLUNUMLA OTO-PEEP GELİŞİR; SEVOFLURAN / PROPOFOL TIVA + BRONKODİLATÖR HAZIR TUT! 3) FİBROTİK HP’DE (PPF) POSTOPERATİF AKUT ALEVLENME (AE-HP) MORTALİTESİ ÇOK YÜKSEKTİR — YÜKSEK PEEP (> 8 cmH₂O), AGRESİF RECRUİTMENT, HİPEROKSİ, AŞIRI SIVI VE N₂O KULLANMA (VT 5–6 mL/kg PBW · PEEP 4–6 cmH₂O)! 4) KRONİK PREDNİZON ALAN HASTADA STRES DOZ IV HİDROKORTİZON VER; PROGRESİF FİBROTİK HP’DE NİNTEDANİB (YARA İYİLEŞMESİ / KANAMA RİSKİ!) VE MİKOFENOLAT / AZATİYOPRİN PLANINI GÖĞÜS + CERRAHİ EKİBİYLE KOORDİNE ET!',
  },
  cockpitHighlights: [
    {
      label: '2020 ATS/JRS/ALAT Fenotipleri',
      value: 'Non-Fibrotik vs Fibrotik HP',
      detail: 'Non-fibrotik: antijen kesimi + steroidle geri dönüşümlü · Fibrotik: PPF, AE-HP ve Grup 3 PH riski!',
      tone: 'indigo',
    },
    {
      label: 'IPF’den Kritik Fark',
      value: 'Küçük Hava Yolu + Oto-PEEP',
      detail: 'HRCT’de “Üç Dansite İşareti” (hava hapsi). Bronşiyal hiperreaktivite yüksek → Desfluran ✕, bronkodilatör hazır!',
      tone: 'amber',
    },
    {
      label: 'Fibrotik HP Akciğer Koruması',
      value: 'VT 5–6 · PEEP 4–6 · En Düşük FiO₂',
      detail: 'Rejyonal anestezi 1. tercih (interskalen ✕!) · Yüksek PEEP / recruitment / N₂O / aşırı sıvı ✕!',
      tone: 'rose',
    },
    {
      label: 'İlaç ve Ayırıcı Tanı',
      value: 'Steroid · MMF · Nintedanib · BAL',
      detail: 'Stres doz Hidrokortizon · Nintedanib (INBUILD): ~1 hf ara tartış · BAL lenfositoz > %30 (düşük CD4/CD8).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İmmünopatogenez (Tip III ve Tip IV Aşırı Duyarlılık): İnhale edilen çok küçük (< 5 µm) organik veya kimyasal antijenler terminal bronşiyollere ve alveollere ulaşır. Erken fazda immün kompleks (Tip III) aracılı nötrofilik alveolit, ardından T-lenfosit (Tip IV — ağırlıklı CD8+ sitotoksik T-hücreleri!) aracılı non-kazeifiye, gevşek yapılı bronşiyolosentrik granülomatöz inflamasyon gelişir. Sürekli veya gizli antijen maruziyeti devam ederse fibroblast aktivasyonuyla ilerleyici interstisyel fibrozise (Fibrotik HP) dönüşür.',
    'Bronşiyolosentrik Mekanik (Mikst Restriktif + Obstrüktif / Hava Hapsi): Saf alveoler/interstisyel olan IPF’nin aksine HP doğrudan küçük hava yollarını (respiratuar bronşiyoller) tutar. Sonuç olarak klasik restriktif hacim kaybına (FVC ↓, TLC ↓, DLCO ↓↓) ek olarak küçük hava yolu darlığı, bronşiyal hiperreaktivite (%30–50) ve ekspiratuar hava hapsi (HRCT ekspiryum kesitlerinde mozaik atenüasyon ve “Üç Dansite İşareti”) ortaya çıkar.',
    'Fibrotik HP’de Postoperatif Akut Alevlenme (AE-HP) ve Grup 3 PH: İleri fibrotik HP hastalarında cerrahi stres, yüksek tidal volüm / yüksek PEEP barotravması, hiperoksi (ROS) ve aşırı sıvı yükü IPF’deki gibi ölümcül akut alevlenmeyi (AE-HP) tetikleyebilir; ayrıca ileri olgularda kronik hipoksi ve kapiller yıkımla WHO Grup 3 pulmoner hipertansiyon gelişir.',
    'Antijen Kaynakları (Klinik Öykü İncileri): En sık etkenler kuş proteinleri ve tüy yastık/yorganlar (muhabbet kuşu, güvercin, papağan — “kuşçu akciğeri”), küflü saman/tahıl (“çiftçi akciğeri” — termofilik aktinomiçetler), küflü klima/ev nemlendiricileri, jakuzi/kaplıca aerosolleri (“hot tub lung” — Mycobacterium avium complex [MAC]!), metal işleme sıvıları ve boya/köpük izosiyanatlarıdır (olguların ~%30–50’sinde tetikleyici antijen saptanamayabilir — gizli/kriptojenik HP!).',
  ],
  severityClassification: {
    title: 'ATS / JRS / ALAT 2020 HP Fenotip Sınıflaması ve Perioperatif Risk Matrisi',
    rows: [
      {
        stage: '1. Non-Fibrotik (İnflamatuar) HP — Akut / Aktif Maruziyet Fazı',
        criteria:
          'Antijen maruziyetinden 4–12 saat sonra ateş, titreme, halsizlik, kuru öksürük, dispne, raller (viral pnömoniyi taklit eder!); HRCT’de yaygın sentrilobüler buzlu cam nodülleri + mozaik hava hapsi (fibrozis YOK); BAL lenfositozu > %30–40',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Antijen uzaklaştırma (hastane ortamında bile hızla düzelebilir!) + gerekirse kısa süreli oral Prednizon ile haftalar içinde tama yakın iyileşir — stabilize olduktan sonra çok daha düşük riskle ameliyat edilir!',
      },
      {
        stage: '2. Stabil / Remisyondaki Non-Fibrotik HP',
        criteria:
          'Sorumlu antijen tamamen uzaklaştırılmış, semptomlar ve hipoksemi gerilemiş, FVC > %75 ve DLCO > %60, HRCT’de fibrozis yok',
        anestheticImplication:
          'Düşük–orta risk. Yine de rezidüel bronşiyal hiperreaktivite nedeniyle Desflurandan kaçın (Sevofluran/Propofol tercih et); yakın dönemde steroid aldıysa HPA ekseni / stres doz Hidrokortizon açısından değerlendir!',
      },
      {
        stage: '3. Fibrotik HP (Kronik / Stabil — Hafif–Orta Fibrozis)',
        criteria:
          'HRCT’de retikülasyon, traksiyon bronşektazisi ve klasik “Üç Dansite İşareti” (normal + GGO + hava hapsi), FVC %50–75, DLCO %40–60; çoğunlukla Prednizon + Mikofenolat (MMF) veya Azatiyoprin tedavisi altında',
        anestheticImplication:
          'ORTA–YÜKSEK RİSK! Frenik koruyucu rejyonal anestezi 1. tercih (interskalen ✕!). Genel anestezide VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6), uzun/yeterli ekspirasyon (oto-PEEP ✕), en düşük güvenli FiO₂, kısıtlayıcı sıvı ve stres doz steroid!',
      },
      {
        stage: '4. İleri Progresif Fibrotik HP (PPF · Bal Peteği · DLCO < %40 · Grup 3 PH)',
        criteria:
          'UIP benzeri yaygın fibrozis/bal peteği, ev O₂ gereksinimi, EKO’da sağ ventrikül yükü / Grup 3 PH; sıklıkla Nintedanib (INBUILD) + immünsüpresif tedavi altında',
        anestheticImplication:
          'EKSTREM AE-HP VE MORTALİTE RİSKİ! Günübirlik cerrahi YASAK. Elektif cerrahi fayda/zarar konseyde sorgulanır; Nintedanib kesimi (~1 hafta önce) Göğüs + Cerrahi ile planlanır; zorunlu vakada invaziv arter, OAB ≥ mPAP, N₂O ✕ ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif Non-Fibrotik HP Atağında Elektif Cerrahiyi Ertele — Antijen Kesimiyle Hasta Hızla Düzelir',
      content:
        'Non-fibrotik HP’de akut alevlenme grip veya pnömoniyi taklit eder; ancak etken antijenden (kuş, küf, nemlendirici) uzaklaşma ve kısa süreli kortikosteroidle SFT, oksijenasyon ve infiltratlar haftalar içinde dramatik biçimde iyileşir. Aktif inflamasyon sırasında hastayı genel anesteziye sokmak gereksiz yüksek hipoksemi ve bronkospazm riski yaratır.',
    },
    {
      number: 2,
      title: 'Küçük Hava Yolu Tutulumunu Unutma: Desfluran Kullanma, Bronkodilatör Hazırla ve Oto-PEEP’i Önle',
      content:
        'HP bronşiyolosentriktir ve küçük hava yolu hava hapsi + bronşiyal hiperreaktivite barındırır. Desfluran gibi irrite edici ajanlar şiddetli bronkospazm tetikler → Sevofluran veya Propofol TIVA seç, inhale Salbutamol hazır bulundur ve mekanik ventilasyonda ekspiryum akım eğrisinin sıfıra döndüğünü (oto-PEEP olmadığını!) kontrol et.',
    },
    {
      number: 3,
      title: 'Fibrotik HP’de Postoperatif Akut Alevlenmeyi (AE-HP) Önle: Rejyonal Önceliği, Düşük PEEP ve En Düşük FiO₂',
      content:
        'Fibrotik HP’de (özellikle bal peteği / PPF varlığında) perioperatif koruma kuralları IPF ile aynıdır: mümkünse frenik koruyucu rejyonal anestezi (interskalen blok ✕!), genel anestezi şartsa VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O — yüksek PEEP ve recruitment ✕!), SpO₂ %90–94 sağlayacak en düşük FiO₂, N₂O ✕ ve kısıtlayıcı sıvı yönetimi.',
    },
    {
      number: 4,
      title: 'Kronik Steroid (Stres Doz Hidrokortizon), Mikofenolat / Azatiyoprin ve Nintedanib (INBUILD) Yönetimi',
      content:
        'HP tedavisinin bel kemiği sistemik Prednizon + steroid koruyucu Mikofenolat Mofetil (MMF) veya Azatiyoprindir; progresif fibrotik HP’de (INBUILD çalışması) antifibrotik Nintedanib eklenir. Kronik steroidde stres doz IV Hidrokortizon uygula, MMF/Azatiyoprinde CBC/KCFT ve enfeksiyon önlemlerini kontrol et, Nintedanib’i ise majör cerrahide yara iyileşmesi/kanama riskine karşı Göğüs + Cerrahi ortak kararıyla ~1 hafta önce durdur.',
    },
    {
      number: 5,
      title: '“Hot Tub Lung” (MAC) ve Enfeksiyon Ayrımını Netleştir — Steroid Başlamadan Önce Enfeksiyonu Dışla',
      content:
        'Jakuzi/kaplıca ilişkili HP’de (Hot Tub Lung) tetikleyici Mycobacterium avium complex (MAC)’tir; ayrıca aktif non-fibrotik HP ateş ve lökositozla bakteriyel/viral pnömoniyi taklit eder. Preoperatif dönemde aktif enfeksiyon dışlanmadan yüksek doz steroid artırımı yapılmaz ve postoperatif ateş/infiltratta enfeksiyon vs AE-HP ayrımı hızla yapılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ ve FiO₂ Dengesi)',
      direction: 'stable',
      target: 'SpO₂ %90–94 sağlayacak en düşük güvenli FiO₂ (gereksiz hiperoksi > %60 ✕)',
      rationale:
        'Fibrotik HP’de hiperoksi serbest oksijen radikalleriyle (ROS) postoperatif akut alevlenme (AE-HP) riskini artırırken, hipoksi Grup 3 PH’yi derinleştirir.',
    },
    {
      parameter: 'Ventilasyon Mekanikleri (Restriktif + Küçük Hava Yolu)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 4–6 cmH₂O · Pplato < 28–30 cmH₂O · Yeterli ekspiryum (oto-PEEP ✕)',
      rationale:
        'Hem fibrotik akciğerde barotravmayı hem de bronşiyolosentrik küçük hava yollarında hava hapsini önler.',
    },
    {
      parameter: 'Sağ Ventrikül Perfüzyonu (İleri Fibrotik HP / Grup 3 PH)',
      direction: 'up',
      target: 'OAB ≥ mPAP (≥ 65–70 mmHg · Noradrenalin / Vazopressin 1. basamak)',
      rationale:
        'İleri fibrotik HP’de eşlik eden Grup 3 PH’de hipotansiyon sağ koroner perfüzyonu hızla bozar.',
    },
    {
      parameter: 'Sıvı Dengesi ve Kan Şekeri (Steroid Altında)',
      direction: 'stable',
      target: 'Kısıtlayıcı övolemi · Kan şekeri 140–180 mg/dL',
      rationale:
        'Aşırı sıvı interstisyel ödemi/AE-HP’yi, kronik/stres doz steroid ise perioperatif hiperglisemiyi tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Desfluran',
        detail:
          'Bronşiyolosentrik inflamasyon ve hava yolu hiperreaktivitesi nedeniyle öksürük, laringospazm ve şiddetli bronkospazmı tetikler.',
        alternative: 'Sevofluran (bronkodilatör) veya Propofol TIVA.',
      },
      {
        agent: 'Fibrotik HP’de Yüksek PEEP (> 8–10 cmH₂O), Agresif Recruitment Manevraları ve Yüksek Tidal Volüm',
        detail:
          'Fibrotik akciğer açılmaz; yüksek basınç barotravma/pnömotoraks, postoperatif AE-HP ve Grup 3 PH’de sağ ventrikül çöküşüne yol açar.',
        alternative: 'VT 5–6 mL/kg PBW, PEEP 4–6 cmH₂O, Pplato < 28–30 cmH₂O.',
      },
      {
        agent: 'İleri Fibrotik HP’de İnterskalen Brakiyal Pleksus Bloğu ve Azot Protoksit (N₂O)',
        detail:
          'İnterskalen blok frenik sinir felciyle FVC’yi %25–30 daha düşürür; N₂O Grup 3 PH’de PVR’yi artırır ve bal peteği kistlerinde pnömotoraks riskini yükseltir.',
        alternative: 'Aksiller / infraklaviküler distal bloklar; genel anestezide O₂/hava + Sevofluran veya TIVA.',
      },
      {
        agent: 'Grup 3 PH’de (Fibrotik HP İlişkili) Ampirik Sistemik Pulmoner Vazodilatörler (Sildenafil / Bosentan / Riosiguat)',
        detail:
          'HPV’yi bozarak kötü ventile fibrotik/hava hapsi bölgelerine kan akımını artırır ve hipoksemiyi derinleştirir (Riosiguat ve Ambrisentan fibrotik İAH’de kontrendikedir!).',
        alternative: 'Optimal oksijenasyon, düşük PEEP, normokapni ve RV perfüzyon desteği.',
      },
    ],
    caution: [
      {
        agent: 'Nintedanib (Progresif Fibrotik HP — INBUILD Endikasyonu)',
        detail:
          'VEGF yolak inhibisyonu nedeniyle cerrahi yara iyileşmesinde gecikme ve kanama/tromboz riski taşır → majör elektif cerrahiden ~1 hafta önce ara verilmesi Göğüs + Cerrahi ekibiyle planlanır.',
      },
      {
        agent: 'Nöromusküler Blokerler ve Opioid / Benzodiazepin Sedasyonu',
        detail:
          'İleri fibrotik HP’de düşük solunum rezervi nedeniyle hafif rezidüel NMB veya opioid/BZD solunum depresyonu akut solunum yetmezliği yapar → kantitatif TOFR ≥ 0,95 + Sugammadeks ve opioid koruyucu analjezi!',
      },
    ],
    preferred: [
      {
        agent: 'Frenik Koruyucu Periferik Sinir Blokları veya Yavaş Titre Epidural (Uygun Cerrahilerde 1. Tercih)',
        detail:
          'Genel anestezi ve mekanik ventilasyonun tetiklediği bronkospazm ve postoperatif AE-HP riskini en aza indirir.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Remifentanil / Deksmedetomidin + İnhale Salbutamol',
        detail:
          'Bronşiyolosentrik hava yolunu irrite etmeden sakin indüksiyon, bronkodilatasyon ve temiz derlenme sağlar.',
      },
      {
        agent: 'IV Hidrokortizon (Kronik Steroid Alanlarda Stres Doz Koruma)',
        detail:
          'HPA ekseni baskılanmış HP hastasında perioperatif adrenal krizi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Sistemik Kortikosteroidler (Prednizon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'KESME — CERRAHİ STRESE GÖRE STRES DOZ IV HİDROKORTİZON EKLE',
        timing: 'Sabah oral dozu alınır; ≥ 3 hafta kullananlarda orta/majör cerrahide 50–100 mg IV Hidrokortizon indüksiyonda eklenir.',
        rationale: 'Hem adrenal krizi hem de HP inflamasyonunun alevlenmesini önler.',
      },
      {
        drugClass: 'İmmünsüpresifler (Mikofenolat Mofetil [MMF], Azatiyoprin)',
        action: 'individualize',
        actionLabel: 'GÖĞÜS İLE KOORDİNE ET · PRE-OP CBC VE KCFT KONTROL ET',
        timing: 'Stabil hastada çoğunlukla sürdürülür; lökopeni, hepatotoksisite ve enfeksiyon riski preoperatif kontrol edilir.',
        rationale: 'Aniden kesilmeleri fibrotik HP ilerlemesini hızlandırabilir.',
      },
      {
        drugClass: 'Nintedanib (Ofev® — Progresif Fibrotik HP / PPF)',
        action: 'individualize',
        actionLabel: 'GÖĞÜS + CERRAHİ ORTAK KARARI (MAJÖR CERRAHİDE ~1 HAFTA ARA)',
        timing: 'Majör cerrahiden 5–7 gün önce kesilip yara iyileşmesi tamamlanınca (post-op 2–4 hafta) yeniden başlanır.',
        rationale: 'VEGF inhibisyonuna bağlı yara ayrışması ve kanama riskini azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Non-Fibrotik HP Atağı (Devam Eden Antijen Maruziyeti, Ateş, Hipoksemi, Yeni Yaygın GGO) veya Fibrotik HP Akut Alevlenmesi (AE-HP)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Non-fibrotik HP antijen uzaklaştırma + steroidle haftalar içinde belirgin düzelir; aktif AE-HP’de ise cerrahi mortalite çok yüksektir.',
    },
    {
      condition: 'Son 3–6 Ayda Hızlı İlerleyen Fibrotik HP (FVC > %10 veya DLCO > %15 Düşüş) veya Dekompanse Grup 3 PH',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS & KARDİYOLOJİ OPTİMİZASYONU',
      detail:
        'Tedavi yanıtı (immünsüpresyon / Nintedanib) ve sağ ventrikül durumu optimize edilmeden elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Remisyondaki Non-Fibrotik HP veya Stabil Hafif–Orta Fibrotik HP (FVC > %50, DLCO > %40, Sağ Ventrikül Korunmuş)',
      decision: 'proceed',
      decisionLabel: 'HAVA YOLU VE AKCİĞER KORUYUCU PROTOKOLLE İLERLENEBİLİR',
      detail:
        'Desfluran/N₂O yasağı, düşük VT/düşük PEEP, kısıtlayıcı sıvı ve stres doz steroid planıyla güvenle yönetilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Fenotip ve Antijen Öyküsü: Non-fibrotik mi Fibrotik HP mi? Sorumlu antijen (kuş, tüy yastık, küf, çiftlik, jakuzi, izosiyanat) saptanıp ev/iş ortamından tamamen uzaklaştırılmış mı? Son dönemde yeni ateş/öksürük atağı olmuş mu?',
        'Solunum ve İlaç Değerlendirmesi: İstirahat ve yürüyüş SpO₂, oskültasyonda inspiratuar cıyaklama (“inspiratory squeaks” — küçük hava yolu bronşiyoliti için klasik!) veya ince raller; Prednizon, MMF/Azatiyoprin ve Nintedanib dozları.',
      ],
      diagnosticsAndLabs: [
        'SFT ve DLCO: FVC, FEV₁/FVC (mikst obstrüktif bileşen/hava hapsi!) ve DLCO (< %40 yüksek risk!); ağır olguda 6DYT desatürasyonu ve bazal AKG.',
        'HRCT (İnspiryum + Ekspiryum Kesitleri): Sentrilobüler GGO nodülleri vs fibrotik “Üç Dansite İşareti” (normal + GGO + hava hapsi) ve bal peteği varlığı.',
        'İleri Fibrotik HP’de: EKO (Grup 3 PH / sağ ventrikül); MMF/Azatiyoprin kullananlarda CBC, KCFT, böbrek fonksiyonları ve steroid alanlarda açlık kan şekeri / HbA1c.',
      ],
      optimizationAndConsults: [
        'Göğüs Hastalıkları konsültasyonu (antijen kontrolü, Nintedanib kesim/devam ve steroid azaltım planı); ileri fibrotik HP ve majör cerrahilerde postoperatif YBÜ / ara YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih: Frenik siniri koruyan periferik sinir bloğu (interskalen blok ✕!) veya yavaş titre epidural/rejyonal teknik.',
        'Genel Anestezi Gerekiyorsa: Sevofluran veya Propofol TIVA + kısa etkili opioid + Deksmedetomidin/Lidokain; Desfluran ve N₂O kesinlikle kullanılmaz.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: İleri fibrotik HP, Grup 3 PH veya majör cerrahide invaziv arteriyel kateter, sürekli spirometri (Pplato, ΔP ve akım-zaman eğrisiyle oto-PEEP takibi!), kantitatif TOF monitörü ve kan şekeri takibi (steroid!).',
      ],
      airwayManagement: [
        'Bronşiyal hiperreaktivite yüksek olduğundan yeterli anestezi derinliği ve tam kas gevşemesi olmadan laringoskopi yapma; inhale Salbutamol hazır bulundur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O — yüksek PEEP / recruitment ✕!), Pplato < 28–30 cmH₂O, hava hapsi/oto-PEEP varsa I:E oranını uzat (1:2,5–1:3) ve hedef SpO₂ %90–94 sağlayan en düşük FiO₂’yi titre et.',
        'Sıvı ve Steroid: Kısıtlayıcı hedefe yönelik övolemi; kronik steroid alan hastada indüksiyonda stres doz IV Hidrokortizon.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), sakin/öksürüksüz ve baş 30–45° yukarıda ekstübasyon; gereksiz yüksek FiO₂ yerine hedef SpO₂’ye göre titre oksijen.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ağır fibrotik HP veya majör cerrahi sonrası en az 24 saat YBÜ / ara YBÜ’de sürekli SpO₂, solunum hızı ve sıvı dengesi izlemi yapılır (ileri fibrotik HP’de günübirlik cerrahi yapılmaz).',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi (Parasetamol, frenik koruyucu rejyonal bloklar); ağır opioid/benzodiazepin sedasyonundan kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 2.–14. günlerde açıklanamayan hipoksemi + yeni buzlu cam opasiteleri açısından AE-HP (ve enfeksiyon/PTE) uyanıklığı; Nintedanib yara iyileşmesi tamamlanınca Göğüs onayıyla yeniden başlanır; hastanın taburculuk sonrası sorumlu antijene yeniden maruz kalmaması vurgulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hp-hrct-bal-differential',
      title: 'HP’yi IPF, Sarkoidoz ve EVALI’den Ayıran 3 Anahtar Bulgu (Üç Dansite İşareti & BAL)',
      badge: 'ATS/JRS/ALAT 2020 · Ayırıcı Tanı',
      tone: 'indigo',
      items: [
        '1. HRCT “Üç Dansite İşareti” (Three-Density Pattern / Headcheese Sign): Aynı akciğer kesitinde yan yana (a) normal akciğer parankimi, (b) yüksek atenüasyonlu buzlu cam opasitesi (inflamasyon) ve (c) düşük atenüasyonlu koyu lobüler alanların (küçük hava yolu hava hapsi!) bir arada bulunması Fibrotik HP için en özgül radyolojik imzadır (IPF’de bu belirgin hava hapsi beklenmez!).',
        '2. BAL Lenfositozu ve CD4/CD8 Oranı: HP’de bronkoalveoler lavajda belirgin lenfositoz (genellikle > %30–40) görülür ve tipik olarak CD8+ hücreler baskındır (düşük/normal CD4/CD8 oranı — buna karşılık Sarkoidozda CD4/CD8 > 3,5 yüksek, IPF’de ise BAL lenfositozu yoktur veya minimaldir!).',
        '3. Klinik Ayırıcılar: Akut ateş + GGO + lökositozda viral/bakteriyel pnömoni ve son 90 günde vaping öyküsü varsa EVALI dışlanmalıdır; oskültasyonda inspirasyon ortasında duyulan kısa tiz “inspiratory squeaks” (cıyaklama) HP’nin küçük hava yolu tutulumu için klasik muayene ipucudur.',
      ],
    },
    {
      id: 'hp-antigens-and-inbuild-treatment',
      title: 'Sık Antijen Kaynakları ve Güncel Tedavi (Antijen Uzaklaştırma · MMF · INBUILD Nintedanib)',
      badge: 'INBUILD · Tedavi Özeti',
      tone: 'sky',
      items: [
        'En Sık Tetikleyiciler: Evcil kuşlar (muhabbet kuşu, güvercin, papağan) ve kaz/ördek tüyü yastık-yorganlar (“kuşçu akciğeri” — en sık!), küflü saman/tahıl (“çiftçi akciğeri”), nemli/küflü ev klima-nemlendiricileri, sıcak jakuzi/kaplıca (“hot tub lung” — MAC!), mantar sporları ve endüstriyel izosiyanatlar/metal sıvıları.',
        'Tedavi Basamakları: (1) En kritik ve mortaliteyi azaltan adım sorumlu antijenin %100 uzaklaştırılmasıdır! (2) Non-fibrotik HP’de semptomatik/hipoksemik olgularda sistemik Prednizon hızlı yanıt verir. (3) Fibrotik HP’de steroid koruyucu Mikofenolat Mofetil (MMF) veya Azatiyoprin eklenir; progresif fibrozis (PPF) geliştiğinde ise INBUILD çalışması (NEJM 2019) kanıtıyla Nintedanib yıllık FVC kaybını ~%50 yavaşlatır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Hipersensitivite Pnömoniti Perioperatif Kriz Protokolü: Şiddetli Bronkospazm, Oto-PEEP veya AE-HP',
    subtitle: 'İntraoperatif Hava Yolu Direnci / Hipoksemi veya Postoperatif Akut Alevlenmede İlk 60 Saniye',
    triggers: [
      'Desfluran, yüzeyel anestezi veya ETT uyarısıyla bronşiyolosentrik şiddetli bronkospazm ve oto-PEEP',
      'Fibrotik HP’de yüksek PEEP / VT ile barotravma (pnömotoraks) veya Grup 3 PH / sağ ventrikül çöküşü',
      'Postoperatif 2.–14. günlerde yeni yaygın GGO ve derin hipoksemiyle Fibrotik HP Akut Alevlenmesi (AE-HP)',
    ],
    recognition: [
      'Ani yükselen tepe hava yolu basıncı, ekspiryumda köpekbalığı yüzgeci (shark-fin) kapnografi, ekspiratuar hışıltı ve oto-PEEP kaynaklı hipotansiyon',
      'Ani SpO₂ düşüşü + yüksek Pplato + tek taraflı lung sliding kaybı (pnömotoraks) veya EKO’da dilate sağ ventrikül',
      'Postoperatif dönemde enfeksiyon dışı hızlı desatürasyon ve HRCT’de yeni yaygın buzlu cam opasiteleri (AE-HP)',
    ],
    immediateSteps: [
      '1. İNTRAOPERATİF BRONKOSPAZM / OTO-PEEP: Desfluran ve N₂O’yu derhal kapat, Sevofluran veya Propofol ile anesteziyi derinleştir, ETT içinden inhale Salbutamol (ve gerekirse IV Magnezyum Sülfat 2 g) ver! Oto-PEEP kaynaklı hipotansiyonda ventilatörü 5–10 sn ayırarak hapsolan havayı boşalt, ardından uzun ekspirasyonla (I:E 1:3) düşük solunum hızıyla ventile et!',
      '2. PNÖMOTORAKS / GRUP 3 PH KONTROLÜ: Tek taraflı lung sliding kaybı varsa acil dekompresyon (4.–5. İKA ön–orta aksiller hat). Fibrotik HP’de PEEP’i 4–6 cmH₂O’ya indir, VT 5–6 mL/kg PBW koru, Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla!',
      '3. POSTOPERATİF AE-HP YÖNETİMİ: Enfeksiyon (viral/bakteriyel — ampirik antibiyotik başlat), PTE ve kardiyojenik ödemi hızla dışla; HFNC / NIV desteği + Göğüs Hastalıkları / YBÜ ortaklığıyla yüksek doz IV Metilprednizolon protokolünü başlat!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=interstitial-lung-disease',
    portalEmergencyLabel: 'İnterstisyel Akciğer Hastalığı (AE-ILD / Grup 3 PH) Protokolünü Aç',
  },
  quickChecklist: [
    'HP fenotipi (Non-Fibrotik vs Fibrotik HP / PPF) ve antijen maruziyetinin kesilip kesilmediği doğrulandı',
    'Aktif non-fibrotik HP atağı varsa elektif cerrahi antijen kesimi + steroid yanıtına kadar ertelendi',
    'Pre-op SFT (obstrüktif + restriktif bileşen), DLCO (< %40 yüksek risk!), HRCT (Üç Dansite / bal peteği) ve ileri olguda EKO (Grup 3 PH) incelendi',
    'Kronik Prednizon için stres doz IV Hidrokortizon; MMF/Azatiyoprin için CBC/KCFT; Nintedanib için Göğüs + Cerrahi ara kararı netleştirildi',
    'Desfluran ve N₂O yasaklandı; frenik koruyucu rejyonal önceliği (interskalen ✕!), genel anestezide VT 5–6 mL/kg PBW, PEEP 4–6 cmH₂O, yeterli ekspiryum (oto-PEEP ✕) ve en düşük güvenli FiO₂ planlandı',
    'Kantitatif TOFR ≥ 0,95 + Sugammadeks ve ileri fibrotik HP’de postoperatif YBÜ / AE-HP takibi hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'İnterstisyel Akciğer Hastalığı (İAH / IPF · AE-ILD Koruması)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'Sarkoidoz (BAL CD4/CD8 ve Granülomatöz Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=sarcoidosis',
      badge: 'Komorbidite',
    },
    {
      label: 'EVALI (Akut GGO ve Steroid Yanıtı Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=evali',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Fibrotik HP Grup 3 PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Metilprednizolon Protokolü (HP Steroid ve AE-HP)',
      href: '#tedavi=methylprednisolone',
      badge: 'İlaç',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT / DLCO Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
  ],
  references: [
    {
      citation:
        'Raghu G, Remy-Jardin M, Ryerson CJ, et al. Diagnosis of Hypersensitivity Pneumonitis in Adults. An Official ATS/JRS/ALAT Clinical Practice Guideline. Am J Respir Crit Care Med. 2020;202(3):e36-e69.',
      type: 'guideline',
      note: 'Modern Non-Fibrotik vs Fibrotik HP sınıflaması, HRCT “Üç Dansite İşareti” (Three-Density Pattern), antijen anamnezi ve BAL lenfositoz tanı algoritması.',
    },
    {
      citation:
        'Fernández Pérez ER, Travis WD, Lynch DA, et al. Diagnosis and Evaluation of Hypersensitivity Pneumonitis: CHEST Guideline and Expert Panel Report. Chest. 2021;160(2):e97-e156.',
      type: 'guideline',
      note: 'CHEST 2021 HP tanı ve maruziyet değerlendirme kılavuzu, fibrotik HP prognozu ve immünsüpresif tedavi yaklaşımı.',
    },
    {
      citation:
        'Flaherty KR, Wells AU, Cottin V, et al. Nintedanib in Progressive Fibrosing Interstitial Lung Diseases (INBUILD). N Engl J Med. 2019;381(18):1718-1727.',
      type: 'trial',
      note: 'Progresif fibrotik HP dahil fibrotik İAH’lerde (PPF) Nintedanib’in yıllık FVC kaybını anlamlı yavaşlattığını gösteren dönüm noktası RKÇ.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Hypersensitivity Pneumonitis, Interstitial Lung Disease & Bronchial Hyperreactivity.',
      type: 'textbook',
      note: 'Bronşiyolosentrik hava yolu hiperreaktivitesi, küçük hava yolu hava hapsi, stres doz steroid ve fibrotik HP’de perioperatif akciğer koruma ilkeleri.',
    },
  ],
};
