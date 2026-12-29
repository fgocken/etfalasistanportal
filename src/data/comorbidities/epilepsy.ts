import { ComorbidityDefinition } from '../../types/comorbidities';

export const epilepsy: ComorbidityDefinition = {
  id: 'epilepsy',
  name: 'Epilepsi ve Nöbet Bozuklukları (ASM Kesintisizliği, CYP450/NMB Direnci, Prokonvülzanlar, Ketojenik Diyet, VNS/RNS & Status Epileptikus)',
  englishName:
    'Epilepsy and Seizure Disorders — Uninterrupted ASM & IV Bridging, CYP450 Enzyme Induction (NMB/Opioid Resistance), Valproate Coagulopathy/Hyperammonemia & Carbapenem Ban, Proconvulsant vs Safe Anesthetics, Ketogenic Diet (Zero Dextrose!), VNS/RNS/DBS Safety & AES/ESETT Status Epilepticus Rescue',
  shortCode: 'Epilepsi',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Epilepsi',
    'Epilepsy',
    'Nöbet Bozukluğu',
    'Seizure Disorder',
    'Status Epileptikus',
    'Status Epilepticus',
    'Antiepileptik',
    'Antinöbet İlaç',
    'ASM',
    'AED',
    'Ketojenik Diyet',
    'VNS',
    'Vagus Sinir Stimülatörü',
    'Valproat',
    'Levetirasetam',
    'Fenitoin',
    'Karbamazepin',
    'Lakozamid',
    'ESETT',
  ],
  tags: [
    { label: 'ASM Sabah Kesintisiz Devam (Uzun NPO → IV Levetirasetam / Valproat / Lakozamid Köprüsü!) · Valproat + Karbapenem MUTLAK ✕!', tone: 'rose' },
    { label: 'Fenitoin / Karbamazepin / Fenobarbital = CYP450 İndüksiyonu → NMB & Opioid Direnci (Kantitatif TOF!)', tone: 'amber' },
    { label: 'Ketojenik Diyette Dekstroz MUTLAK ✕ (%0,9 NaCl/RL + AKG/KŞ/Keton) · VNS (Sol Vokal Kord Parezisi / OSA / Bipolar Koter!)', tone: 'indigo' },
    { label: 'Propofol / İzofluran / Normokapnik Sevofluran ≤ 1,5 MAC ✓ · Meperidin / Tramadol / Flumazenil ✕ · AES / ESETT · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AES Status Epilepticus Guideline · ESETT Trial (NEJM) · ILAE · Stoelting’s 8e',
  summary:
    'Epilepsi, tekrarlayıcı provoke edilmemiş nöbetlerle seyreden ve non-nöroşirürjikal cerrahiye gelen hastalarda sık karşılaşılan kronik bir MSS komorbiditesidir (epilepsi cerrahisi prosedürü ayrı prosedür modülündedir). Perioperatif dönemde altı kritik kural breakthrough nöbetleri, ilaç etkileşimlerini ve refrakter status epileptikusu önler: (1) Antinöbet ilaç (ASM) kesintisizliği: Perioperatif nöbetlerin bir numaralı nedeni atlanan dozlardır — tüm ASM’ler ameliyat sabahı bir yudum suyla alınır, uzun NPO/GİS cerrahisinde IV eşdeğer köprüleme (Levetirasetam, Lakozamid, Valproat 1:1 IV; Fenitoin yavaş infüzyon!) yapılır ve Valproat alan hastada KARBAPENEMLER (Meropenem/İmipenem/Ertapenem) Valproat düzeyini %60–90 çökerttiği için MUTLAK ✕’tir; (2) CYP450 & ASM organ toksisiteleri: Kronik Fenitoin, Karbamazepin ve Fenobarbital güçlü CYP450 indüksiyonu ve AChR up-regülasyonuyla aminosteroid NMB’lere (Rokuronyum/Vekuronyum) ve opioidlere belirgin direnç yapar (Sisatrakuryum veya kantitatif TOF!); Valproat trombositopeni/koagülopati (nöroaksiyel öncesi kontrol!) ve karaciğer enzimleri normalken bile hiperamonyemik ensefalopati (uyanma gecikmesinde plazma AMONYAK!); Karbamazepin/Okskarbazepin SIADH hiponatremisi; Topiramat/Zonisamid non-anyon gap metabolik asidoz; Lakozamid PR uzaması/AV blok yapar; (3) Prokonvülzanlardan kaçınma: Meperidin (normeperidin!), Tramadol, Enfluran, Flumazenil, Aminofilin, yüksek doz Sefepim ve hipokapni eşliğinde yüksek konsantrasyonlu (> 2 MAC) Sevofluran indüksiyonundan kaçınılır — Propofol TIVA, Midazolam, İzofluran/Desfluran ve normokapnik ≤ 1–1,5 MAC Sevofluran güvenlidir; (4) Ketojenik diyet: Dekstrozlu IV sıvılar ve şekerli şuruplar MUTLAK ✕’tir (tek doz şeker ketozu kırıp status epileptikus tetikler!) — yalnızca %0,9 NaCl/RL kullanılır ve KŞ/AKG/bikarbonat izlenir; (5) VNS / RNS / DBS cihazları: VNS’de sol vokal kord parezisi, uyku apnesi/laringospazm ve koter/MRI güvenliği (bipolar koter!) yönetilir; (6) Akut nöbette AES/ESETT basamakları (BZD → IV Levetirasetam/Valproat/Fosfenitoin → Propofol/Midazolam infüzyonu) ve LAST/hipoglisemi ayrımı saniyeler içinde işletilir.',
  redFlagBanner: {
    title: 'EPİLEPSİDE 5 MUTLAK ANESTEZİ TUZAĞI — ASM KESİNTİSİ, VALPROAT + KARBAPENEM YASAĞI, KETOJENİK DİYETTE DEKSTROZ YASAĞI, PROKONVÜLZANLAR / FLUMAZENİL VE HİPERAMONYEMİK UYANMA GECİKMESİ',
    message:
      '1) ASM ASLA ATLANMAZ: AMELİYAT SABAHI BİR YUDUM SUYLA DEVAM — UZUN NPO’DA IV KÖPRÜLEME (LEVETİRASETAM / VALPROAT / LAKOZAMİD 1:1 IV)! 2) VALPROAT + KARBAPENEM (MEROPENEM / İMİPENEM / ERTAPENEM) MUTLAK ✕: VALPROAT SERUM DÜZEYİNİ 24–48 SAATTE %60–90 ÇÖKERTİR VE STATUS EPİLEPTİKUS TETİKLER! 3) KETOJENİK DİYETTE DEKSTROZLU IV SIVILAR (%5 DEKSTROZ / İZODEKS) VE ŞEKERLİ ŞURUPLAR MUTLAK ✕: KETOZU KIRARAK DİRENÇLİ NÖBET YAPAR → YALNIZCA DEKSTROZSUZ %0,9 NaCl / RL + KŞ & BİKARBONAT TAKİBİ! 4) MEPERİDİN, TRAMADOL, FLUMAZENİL, ENFLURAN VE HİPERVENTİLASYONLA YÜKSEK DOZ SEVOFLURAN İNDÜKSİYONU (> 2 MAC) ✕! 5) VALPROAT ALAN HASTADA AÇIKLANAMAYAN POST-OP UYANMA GECİKMESİ / KONFÜZYONDA DERHAL PLAZMA AMONYAK ÖLÇ (KARACİĞER ENZİMLERİ NORMAL OLABİLİR!) & YEREL ANESTEZİK SONRASI NÖBETTE LAST (%20 İNTRALİPİD!) UNUTMA!',
  },
  cockpitHighlights: [
    {
      label: 'ASM & Karbapenem Kuralı',
      value: 'Sabah Devam · IV Köprü!',
      detail: 'Atlanan doz = nöbet! Valproat alan hastada Meropenem/İmipenem/Ertapenem MUTLAK ✕ (düzey %60–90 düşer!).',
      tone: 'rose',
    },
    {
      label: 'CYP450 & ASM Toksisiteleri',
      value: 'NMB Direnci · Plt / Na⁺ / NH₃',
      detail: 'Fenitoin/Karbamazepin → Rokuronyum/opioid direnci (TOF!). Valproat → trombosit/koagülasyon & amonyak! CBZ → Na⁺! Topiramat → HCO₃⁻!',
      tone: 'amber',
    },
    {
      label: 'Ketojenik Diyet & VNS/RNS',
      value: 'Dekstroz ✕ · Bipolar Koter!',
      detail: 'Ketojenikte sıfır dekstroz (%0,9 NaCl/RL + AKG/KŞ)! VNS’de sol vokal kord parezisi, OSA/laringospazm & koter koruması!',
      tone: 'indigo',
    },
    {
      label: 'Güvenli Anestezi & ESETT',
      value: 'Propofol · Normokapni · BZD',
      detail: 'Propofol/İzofluran/≤ 1,5 MAC Sevofluran ✓; Meperidin/Tramadol/Flumazenil ✕. Statusta BZD → IV LEV / VPA / Fosfenitoin!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Perioperatif Nöbet Eşiğini Düşüren Faktörler: Atlanan ASM dozları, GİS emilim bozukluğu/kusma, hipokapni (hiperventilasyon serebral vazokonstriksiyon ve kortikal eksitabilite artışıyla epileptiform deşarjı tetikler!), hipoksi, hiponatremi, hipoglisemi, hipokalsemi, ateş, uyku yoksunluğu, cerrahi stres ve prokonvülzan ilaçlardır.',
    'CYP450 Enzim İndüksiyonu (NMB & Opioid Direnci) vs İnhibisyon: Kronik Fenitoin, Karbamazepin, Fenobarbital ve Primidon karaciğer CYP450 enzimlerini güçlü indükler ve nöromusküler kavşakta AChR up-regülasyonu oluşturur → aminosteroid NMB’lere (Rokuronyum, Vekuronyum) ve opioidlere/Midazolam’a belirgin direnç (doz artışı ve hızlı geri dönüş!) gelişir; Hofmann eliminasyonlu Sisatrakuryum/Atrakuryum daha az etkilenir. Valproat ise enzim inhibitörüdür (Propofol/opioid/Lamotrijin klirensini azaltır!).',
    'Modern ve Klasik ASM’lerin Organ Sistemine Yansıyan Kritik Yan Etkileri: Valproat trombositopeni, trombosit agregasyon defekti, hipofibrinojenemi/edinsel vWH ve üre döngüsü baskılanmasıyla hiperamonyemik ensefalopati (AST/ALT normalken bile!) yapar. Karbamazepin/Okskarbazepin SIADH hiponatremisi, AV blok ve kemik iliği baskılanması; Topiramat/Zonisamid karbonik anhidraz inhibisyonuyla hiperkloremik non-anyon gap metabolik asidoz ve anhidroz; Lakozamid doz-bağımlı PR uzaması ve AV blok; Fenitoin diş eti hiperplazisi ve hızlı IV infüzyonda kardiyak aritmi/mor eldiven sendromu yapar.',
    'Ketojenik Diyet & VNS Fizyolojisi: Ketojenik diyet yüksek yağ / çok düşük karbonhidrat oranıyla keton cisimciklerini (β-hidroksibütirat) nöronal yakıt yaparak nöbet eşiğini yükseltir — en küçük IV dekstroz veya şekerli ilaç yükü ketozu anında kırar; ayrıca bazal metabolik asidoza eğilim yaratır. Sol servikal vagusa yerleştirilen VNS ise uyarı döngülerinde rekürren laringeal lifleri uyararak sol vokal kord parezisi, ses kısıklığı ve uyku apnesi/laringospazm eğilimi doğurabilir.',
  ],
  severityClassification: {
    title: 'Epilepsi Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — İyi Kontrollü Epilepsi (≥ 6–12 Ay Nöbetsiz · Stabil Monoterapi — örn. Levetirasetam / Lamotrijin)',
        criteria:
          'Nöbet sıklığı stabil/nöbetsiz, tek ajan modern ASM, metabolik/hematolojik yan etki yok, cihaz/ketojenik diyet yok.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır: sabah ASM kesintisiz devam, normokapni, prokonvülzanlardan kaçınma (Meperidin/Tramadol/Flumazenil ✕) ve post-op erken doz!',
      },
      {
        stage: 'Fenotip 2 — Aktif / Politerapili Epilepsi (Enzim İndükleyiciler · Valproat · Karbamazepin · Topiramat · Lakozamid)',
        criteria:
          'Çoklu ASM veya dar terapötik aralıklı/enzim indükleyici rejim, ara sıra breakthrough nöbetler veya ilaç yan etkisi riski.',
        anestheticImplication:
          'Preop elektrolit (Na⁺/HCO₃⁻), tam kan/trombosit/koagülasyon (Valproat!), EKG (Lakozamid/CBZ!) ve gerekirse ASM düzeyi; kantitatif TOF (NMB direnci!), Valproat + karbapenem ✕ ve IV ASM köprüsü!',
      },
      {
        stage: 'Fenotip 3 — İlaca Dirençli Epilepsi: Ketojenik Diyet veya Nörostimülatör (VNS / RNS / DBS)',
        criteria:
          'Ketojenik diyet (pediatrik/erişkin) veya implante Vagus Sinir Stimülatörü (VNS) / Responsive Neurostimulator (RNS) / DBS.',
        anestheticImplication:
          'KETOJENİKTE DEKSTROZ MUTLAK ✕ (%0,9 NaCl/RL + 2 saatlik KŞ/AKG/keton!). VNS’de sol vokal kord/OSA/laringospazm koruması + bipolar koter + nötr plaka jeneratörden uzak!',
      },
      {
        stage: 'Fenotip 4 — Yeni Açıklanamayan İlk Nöbet, Sık Kümelenen Nöbetler, Yakın Status veya Gebelikte Epilepsi',
        criteria:
          'Tanısı netleşmemiş ilk nöbet, son günlerde kontrolsüz nöbet kümelenmesi, yakın status epileptikus veya gebe epilepsi hastası.',
        anestheticImplication:
          'YENİ / KONTROLSÜZ NÖBETTE ELEKTİF CERRAHİYİ ERTELE! Gebede ASM düzeyi düşer (özellikle Lamotrijin/Levetirasetam!) ve yeni nöbette EKLAMPSİ (IV MgSO₄!) mutlaka dışlanmalıdır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — ASM Sabah Kesintisiz Devam & Uzun NPO’da IV Köprüleme (Valproat + Karbapenem MUTLAK ✕!)',
      content:
        'Perioperatif nöbetlerin en sık nedeni atlanan antinöbet ilaçlarıdır! Tüm oral ASM’ler ameliyat sabahı bir yudum suyla alınır. Uzun NPO, GİS cerrahisi veya kusmada IV eşdeğer köprüleme yapılır: Levetirasetam 1:1 IV, Lakozamid 1:1 IV, Valproat 1:1 IV, Fosfenitoin/Fenitoin (≤ 50 mg/dk, EKG/TA takibi!). IV formu olmayanlar (Karbamazepin, Okskarbazepin, Lamotrijin, Topiramat) için NG/enteral devam veya nörolojiyle geçici IV Levetirasetam/Lakozamid köprüsü planlanır. VALPROAT ALAN HASTADA KARBAPENEMLER (Meropenem, İmipenem, Ertapenem) serum Valproat düzeyini %60–90 düşürdüğü için MUTLAK ✕’tir!',
    },
    {
      number: 2,
      title: 'CYP450 Enzim İndüksiyonu (NMB & Opioid Direnci) vs Valproat / Karbamazepin / Topiramat / Lakozamid Toksisiteleri',
      content:
        'Kronik Fenitoin, Karbamazepin ve Fenobarbital aminosteroid NMB’lere (Rokuronyum/Vekuronyum) ve opioidlere belirgin direnç yapar → Hofmann eliminasyonlu Sisatrakuryum veya KANTİTATİF TOF altında titre Rokuronyum + Sugammadeks! Valproat trombositopeni/koagülopati (nöroaksiyel öncesi trombosit + PT/aPTT/fibrinojen!) ve AST/ALT normalken bile hiperamonyemik ensefalopati (uyanma gecikmesinde plazma AMONYAK!) yapar. Karbamazepin/Okskarbazepinde Na⁺ (SIADH!), Topiramat/Zonisamidde HCO₃⁻ (metabolik asidoz!), Lakozamidde EKG (PR uzaması/AV blok!) kontrol edilir!',
    },
    {
      number: 3,
      title: 'Prokonvülzanlardan Kaçın & Güvenli Anestezik Seçimi (Sevofluran Normokapni Nüansı!)',
      content:
        'Meperidin (normeperidin nöbeti!), Tramadol, Enfluran, Flumazenil (BZD alan veya epileptik hastada ani status!), Aminofilin/Teofilin, yüksek doz Etomidat, böbrek yetmezliğinde yüksek doz Sefepim ve hipokapni eşliğinde yüksek konsantrasyonlu (> 2 MAC) Sevofluran maske indüksiyonundan kaçınılır! Propofol TIVA (güçlü antikonvülzan — benign myoklonusla gerçek nöbeti karıştırma!), Midazolam, İzofluran/Desfluran, normokapnik ≤ 1–1,5 MAC Sevofluran ve rutin dozlarda Fentanil/Remifentanil güvenlidir!',
    },
    {
      number: 4,
      title: 'Ketojenik Diyette Sıfır Dekstroz Kuralı & Metabolik Asidoz / Hipoglisemi Yönetimi',
      content:
        'Ketojenik diyet uygulayan hastada %5 Dekstroz, İzodeks, şekerli oral premedikasyon şurupları ve karbonhidrat içeren katkı maddeleri MUTLAK ✕’tir — tek bir glukoz yüklemesi ketozu bozarak saatler içinde dirençli nöbet/status epileptikus tetikler! Yalnızca %0,9 NaCl veya dengeli dekstrozsuz kristalloid (RL/Plasmalyte) kullanılır; 1–2 saatte bir KŞ (hedef 60–90 mg/dL; yalnızca semptomatik < 50 mg/dL hipoglisemide minimal titre dekstroz), kan ketonu ve AKG/bikarbonat (HCO₃⁻ < 16–18 mEq/L ise IV bikarbonat!) izlenir.',
    },
    {
      number: 5,
      title: 'VNS / RNS / DBS Nörostimülatör Güvenliği — Sol Vokal Kord Parezisi, OSA & Bipolar Koter!',
      content:
        'Vagus Sinir Stimülatörü (VNS) taşıyan hastada uyarı döngüleri sol vokal kord adduksiyonu/parezisi, ses kısıklığı, laringospazm ve post-op obstrüktif uyku apnesi kötüleşmesi yapabilir (uyku apnesi/ekstübasyon monitörizasyonu şart; sol boyun SVK’sından kaçın!). Tüm nörostimülatörlerde (VNS/RNS/DBS) koter akımı jeneratör/elektrot ısınmasına yol açabilir → mümkünse BİPOLAR koter kullan, monopolar şartsa nötr plakayı jeneratörden en uzak konuma (akım cihazdan geçmeyecek şekilde) yerleştir ve ameliyat öncesi/sonrası cihaz fonksiyonunu nöroloji/programlayıcıyla doğrula (VNS mıknatısının sürekli üstünde tutulması uyarıyı geçici durdurur!).',
    },
    {
      number: 6,
      title: 'Normokapni + Metabolik Homeostaz & Post-Op Nöbet Taklitçilerini (LAST · Hipoglisemi · Amonyak · PNES) Ayırma',
      content:
        'İntraoperatif ve postoperatif normokapni (PaCO₂ 35–40 mmHg — hiperventilasyon nöbet eşiğini düşürür!), normotermi, normonatremi ve normoglisemi korunur. Rejyonal anestezi kontrendike değildir; ancak USG kılavuzluğu ve maksimum lokal anestezik doz sınırlarına titizlikle uyulur — blok sonrası gelişen nöbette ilk akla gelecek tanı LAST (%20 İntralipid!) olmalıdır! Ekstübasyon sonrası konvülziyonda ayrıca hipoglisemi, hiponatremi, Valproat hiperamonyemisi ve psikojenik non-epileptik nöbet (PNES) hızla ayırt edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon & EtCO₂ / PaCO₂ (En Sık İntraop Nöbet Tetikleyicisi!)',
      direction: 'stable',
      target: 'PaCO₂ / EtCO₂ 35–40 mmHg (Hiperventilasyon & Hipokapni ✕!)',
      rationale: 'Hipokapni serebral vazokonstriksiyon ve nöronal hipereksitabilite ile (özellikle Sevofluranda!) epileptiform aktiviteyi tetikler.',
    },
    {
      parameter: 'Serum Sodyum, Glukoz & Asit-Baz (ASM & Ketojenik Diyet!)',
      direction: 'stable',
      target: 'Na⁺ 135–145 mEq/L · Glukoz 70–140 mg/dL (Ketojenikte 60–90 mg/dL, Dekstroz ✕!) · HCO₃⁻ ≥ 18–20',
      rationale: 'Hiponatremi (CBZ/OXC), hipoglisemi ve ketojenik/Topiramat metabolik asidozu nöbet eşiğini hızla düşürür.',
    },
    {
      parameter: 'Nöromusküler Derlenme (CYP450 İndükleyicilerde NMB Direnci!)',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 (Sisatrakuryum veya Titre Rokuronyum + Sugammadeks)',
      rationale: 'Kronik Fenitoin/Karbamazepin/Fenobarbital aminosteroid NMB etki süresini ciddi kısaltır; kontrolsüz yüksek dozlar ise rezidüel blok riski doğurur.',
    },
    {
      parameter: 'Çekirdek Vücut Sıcaklığı & Oksijenasyon',
      direction: 'stable',
      target: '36,2–37,0 °C · SpO₂ ≥ %95',
      rationale: 'Ateş (özellikle çocuklarda ve Dravet/SCNA1 fenotiplerinde!) ve hipoksi güçlü nöbet tetikleyicileridir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Karbapenem Antibiyotikler (Meropenem / İmipenem / Ertapenem — Valproat Alan Hastada MUTLAK ✕!)',
        detail: 'Valproatın enterohepatik geri dönüşümünü bloke ederek serum düzeyini 24–48 saat içinde %60–90 çökertir ve dirençli status epileptikus tetikler!',
        alternative: 'Sefazolin / Piperasilin-Tazobaktam / alternatif cerrahi profilaksi (Valproatla etkileşmeyen!)',
      },
      {
        agent: 'Dekstrozlu IV Sıvılar (%5 Dekstroz, İzodeks) & Şekerli Şuruplar (Ketojenik Diyet Alan Hastada MUTLAK ✕!)',
        detail: 'Tek bir karbonhidrat yüklemesi ketozu anında bozarak saatler içinde ağır breakthrough nöbet / status epileptikus oluşturur!',
        alternative: 'Dekstrozsuz %0,9 NaCl veya dengeli Ringer Laktat / Plasmalyte + şekersiz tablet/IV formülasyonlar',
      },
      {
        agent: 'Prokonvülzan Ajanlar: Meperidin (Petidin), Tramadol, Enfluran, Flumazenil, Aminofilin / Teofilin',
        detail: 'Normeperidin birikimi, serotonerjik/opioid nöbet eşiği düşüşü ve Flumazenil ile ani BZD antagonizması status epileptikus tetikler!',
        alternative: 'Fentanil / Remifentanil, Parasetamol, Propofol, İzofluran/Desfluran ve rejyonal analjezi',
      },
      {
        agent: 'Hipokapni Eşliğinde Yüksek Konsantrasyonlu (> 2 MAC) Sevofluran İndüksiyonu & Yüksek Doz Etomidat / Metoheksital',
        detail: 'Özellikle çocuklarda yüksek konsantrasyonlu Sevofluran + hiperventilasyon belirgin epileptiform EEG deşarjları ve nöbet benzeri aktivite oluşturur!',
        alternative: 'Propofol IV indüksiyon veya normokapnik düşük-orta konsantrasyonlu Sevofluran (≤ 1–1,5 MAC) + Midazolam',
      },
    ],
    caution: [
      {
        agent: 'Aminosteroid NMB’ler (Rokuronyum / Vekuronyum) & Opioidler — Kronik Fenitoin / Karbamazepin / Fenobarbital Alanlarda',
        detail: 'Güçlü CYP450 indüksiyonu ve AChR up-regülasyonu nedeniyle etki süresi belirgin kısalır ve doz gereksinimi artar!',
        alternative: 'Hofmann eliminasyonlu Sisatrakuryum veya kantitatif TOF monitörizasyonu altında titre Rokuronyum + Sugammadeks',
      },
      {
        agent: 'Nöroaksiyel / Rejyonal Anestezi (Valproat Alanlarda & Yüksek Hacimli Bloklarda LAST Riski!)',
        detail: 'Valproat trombositopeni, trombosit fonksiyon bozukluğu ve hipofibrinojenemi yapabilir; ayrıca lokal anestezik toksisitesi (LAST) nöbetle başlar!',
        alternative: 'Valproatta preop trombosit + koagülasyon/fibrinojen kontrolü; USG kılavuzluğu, aspirasyon, maksimum LA dozuna sıkı uyum ve %20 İntralipid hazır!',
      },
      {
        agent: 'Yüksek Doz Sefepim, Florokinolonlar (Siprofloksasin/Levofloksasin) & Klorpromazin / Yüksek Doz Metoklopramid',
        detail: 'Özellikle böbrek yetmezliğinde Sefepim non-konvülzif status epileptikusa yol açabilir; florokinolonlar GABA-A antagonizmasıyla nöbet eşiğini düşürür!',
        alternative: 'Renal fonksiyonla uyumlu alternatif antibiyotik ve POBK profilaksisinde Ondansetron + Deksametazon',
      },
      {
        agent: 'Lakozamid veya Karbamazepin Alan Hastalarda PR Uzatan Ajanlar (β-Bloker, KKB, Deksmedetomidin)',
        detail: 'Aditif PR aralığı uzaması, 2.–3. derece AV blok ve sinüs bradikardisi oluşturabilir!',
        alternative: 'Preop 12-derivasyon EKG + sürekli ritim takibi ve düşük doz titrasyon',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA (İndüksiyon & İdame) + Fentanil / Remifentanil',
        detail: 'Güçlü GABAerjik antikonvülzan etki sunar, hızlı ve berrak post-op nörolojik değerlendirme sağlar (indüksiyon sırasındaki geçici benign myoklonus gerçek epileptik nöbet değildir!).',
      },
      {
        agent: 'İzofluran / Desfluran veya Normokapnik Düşük-Orta Sevofluran (≤ 1–1,5 MAC) + Midazolam',
        detail: 'Terapötik dozlarda antikonvülzan özellik gösterir ve normokapni korunduğunda güvenlidir.',
      },
      {
        agent: 'Sisatrakuryum (CYP450’den Bağımsız!) veya Kantitatif TOF ile Rokuronyum + Sugammadeks',
        detail: 'Enzim indüksiyonuna bağlı öngörülemeyen NMB blok/derlenme dalgalanmalarını önler.',
      },
      {
        agent: 'IV Levetirasetam / Valproat / Lakozamid (1:1 IV Perioperatif Köprüleme)',
        detail: 'Oral alamayacak hastalarda kesintisiz antinöbet koruması sağlar (Valproat + karbapenem yasağına dikkat!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tüm Oral Antinöbet İlaçları — ASM’ler (Levetirasetam, Lamotrijin, Lakozamid, Valproat, Karbamazepin, Okskarbazepin, Topiramat, Fenitoin, Fenobarbital)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI 1 YUDUM SUYLA MUTLAKA DEVAM — UZUN NPO’DA IV KÖPRÜLEME!',
        timing: 'Sabah tam doz alınır; oral alamayacaksa 1:1 IV (LEV/VPA/LCM) veya NG/nöroloji köprüleme planı yapılır',
        rationale: 'Perioperatif breakthrough nöbetlerin ve status epileptikusun bir numaralı nedeni atlanan ASM dozlarıdır.',
      },
      {
        drugClass: 'Valproik Asit / Sodyum Valproat',
        action: 'continue',
        actionLabel: 'DEVAM — PREOP TROMBOSİT / KOAGÜLASYON + KARBAPENEM YASAĞI + AMONYAK FARKINDALIĞI!',
        timing: 'Kesintisiz devam (gerekirse 1:1 IV); Meropenem/İmipenem/Ertapenem MUTLAK ✕; uyanma gecikmesinde plazma NH₃!',
        rationale: 'Nöbet koruması sürdürülürken trombosit/fibrinojen kanama riski, karbapenem etkileşimi ve hiperamonyemi önlenir.',
      },
      {
        drugClass: 'Karbamazepin / Okskarbazepin (Na⁺), Topiramat / Zonisamid (HCO₃⁻) & Lakozamid (PR/AV Blok)',
        action: 'continue',
        actionLabel: 'DEVAM — ELEKTROLİT (Na⁺/HCO₃⁻) & EKG (PR) KONTROLÜ + IV FORMU OLMAYANLARDA KÖPRÜ PLANI',
        timing: 'Ameliyat sabahı devam; CBZ/OXC/Lamotrijin/Topiramatın IV formu olmadığından uzun NPO’da enteral/IV LEV köprüsü planlanır',
        rationale: 'SIADH hiponatremisi, metabolik asidoz ve AV blok önlenirken nöbet kesintisi yaşanmaz.',
      },
      {
        drugClass: 'Ketojenik Diyet & İmplante VNS / RNS / DBS Cihazları',
        action: 'continue',
        actionLabel: 'KETOJENİKTE SIFIR DEKSTROZ · CİHAZDA BİPOLAR KOTER & PRE/POST-OP KONTROL!',
        timing: 'Ketojenik diyette dekstrozsuz IV sıvılar + KŞ/AKG/keton; VNS/RNS/DBS koter/MRI protokolü preop doğrulanır',
        rationale: 'Ketozun kırılması veya nörostimülatör arızası ağır dirençli nöbet kümelenmesine yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlangıçlı Açıklanamayan İlk Nöbet, Son Günlerde Sıklaşan Kümelenme Nöbetleri veya Yakın Status Epileptikus',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Nöroloji Tanısı, Görüntüleme & ASM Stabilizasyonu',
      detail: 'Kontrolsüz epilepsi veya tanısı konmamış altta yatan lezyon (tümör, kanama, enfeksiyon) perioperatif status epileptikus riskini katlar.',
    },
    {
      condition: 'Karbamazepin / Okskarbazepin Ağır Hiponatremisi (Na⁺ < 128 mEq/L), Valproat Ağır Trombositopeni / Koagülopati veya Hiperamonyemik Ensefalopati, ya da Ketojenik / Topiramat Dekompanse Asidozu (pH < 7,25)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Metabolik / Hematolojik Stabilizasyon',
      detail: 'Ağır hiponatremi, hiperamonyemi ve metabolik asidoz önlenebilir perioperatif nöbet ve ensefalopati nedenleridir.',
    },
    {
      condition: 'İyi Kontrollü Stabil Epilepsi (Sabah ASM Alındı · Elektrolit/Trombosit/EKG Uygun · IV Köprü & Cihaz Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'PROKONVÜLZAN YASAĞI, NORMOKAPNİ & KANTİTATİF TOF İLE GÜVENLE DEVAM',
      detail: 'Propofol/İzofluran veya normokapnik ≤ 1,5 MAC Sevofluran ve kesintisiz ASM planıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nöbet tipi (fokal/jeneralize/absans/myoklonik), son nöbet tarihi ve sıklığı, tetikleyiciler, tüm ASM listesi/dozları/son alınma saati, ketojenik diyet durumu, VNS/RNS/DBS varlığı (VNS’de ses kısıklığı/uyku apnesi!), diş eti hiperplazisi (Fenitoin!) ve gebelik olasılığı ayrıntılı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'İyi kontrollü monoterapide rutin ASM kan düzeyi gerekmez; ancak son nöbet artışı, toksisite şüphesi veya dar terapötik indeksli ajanlarda (Fenitoin serbest düzey, Karbamazepin, Valproat, Fenobarbital) düzey bakılır. Karbamazepin/Okskarbazepinde Na⁺ ve tam kan; Valproatta tam kan + trombosit + PT/aPTT/fibrinojen + KCFT (konfüzyonda NH₃!); Topiramat/Zonisamid ve ketojenik diyette AKG/bikarbonat + KŞ + keton; Lakozamid/Karbamazepinde 12-derivasyon EKG!',
      ],
      optimizationAndConsults: [
        'Ameliyat sabahı tüm ASM’lerin bir yudum suyla alınması garanti altına alınır; uzun NPO veya GİS cerrahisinde IV köprüleme (1:1 IV Levetirasetam/Valproat/Lakozamid) reçete edilir. Cerrahi ekiple profilaktik antibiyotik (Valproat varsa karbapenem ✕!) ve VNS/RNS/DBS varsa bipolar koter + nötr plaka yerleşimi önceden netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Fentanil/Remifentanil veya İzofluran/Desfluran (ya da normokapnik ≤ 1–1,5 MAC Sevofluran) güvenlidir. Rejyonal anestezi kontrendike değildir (Valproat koagülopatisi dışlanır, USG kullanılır, maksimum LA dozu aşılmaz!). Meperidin, Tramadol, Enfluran ve Flumazenil kesinlikle kullanılmaz!',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonu + sürekli çekirdek ısı (ateş ✕!), kapnografi (PaCO₂ 35–40 mmHg!), CYP450 indükleyici alanlarda KANTİTATİF TOF (NMB direnci!), uzun/ketojenik olgularda seri KŞ + AKG/elektrolit (Na⁺, HCO₃⁻) ve nörostimülatör varsa koter akım yolu koruması!',
      ],
      airwayManagement: [
        'Fenitoin kaynaklı diş eti hiperplazisinde nazik laringoskopi/kanama koruması; VNS taşıyanlarda sol vokal kord parezisi/laringospazm farkındalığı; sol boyun VNS elektrot tarafında santral venöz kateterden kaçınma!',
      ],
      inductionAndMaintenance: [
        'Uzun cerrahide intraoperatif zamanı gelen ASM dozu IV olarak (Levetirasetam, Lakozamid, Valproat veya yavaş Fenitoin) uygulanır; ketojenik diyette tüm IV taşıyıcılar dekstrozsuz %0,9 NaCl/RL seçilir; Valproat alanlarda profilaksi/tedavi için karbapenem verilmez!',
      ],
      ventilationFluidPosition: [
        'Sıkı normokapni (EtCO₂ 35–40 mmHg — hiperventilasyon ✕!) ve normotermi korunur; ketojenik diyette 1–2 saatte bir KŞ ve bikarbonat kontrol edilir (HCO₃⁻ < 16–18 mEq/L ise IV bikarbonat!).',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır (Flumazenil MUTLAK ✕!). VNS’li hastalarda ekstübasyon sonrası stridor/laringospazm ve obstrüktif apne yakından izlenir; açıklanamayan uzamış sedasyonda non-konvülzif status, hipoglisemi, hiponatremi ve Valproat hiperamonyemisi (NH₃!) taranır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da oksijenasyon, normotermi, erken ağrı/bulantı kontrolü (Ondansetron/Deksametazon — kusma ASM emilimini bozar!) ve VNS/dirençli epilepsi/yakın nöbet öyküsünde yakın nörolojik ve solunum izlemi sağlanır.',
      ],
      analgesiaStrategy: [
        'Parasetamol + uygun olguda NSAİİ + USG rejyonal blok (LAST sınırlarına dikkat!) + Fentanil/Morfin/Hidromorfon (Meperidin ve Tramadol kesinlikle ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral alım başlar başlamaz rutin ASM rejimi kesintisiz sürdürülür; oral alamayan hastalarda IV köprüleme dozu aksatılmaz. Gebe hastada postpartum yeni nöbette eklampsi (IV MgSO₄) ve ASM düzeyi düşüşü birlikte değerlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'epilepsy-ketogenic-vns-pregnancy-pitfalls',
      title: 'Üç Özel Perioperatif Senaryo: Ketojenik Diyet · VNS / RNS / DBS Cihazları · Gebelik & Valproat-Karbapenem Tuzağı',
      badge: 'Ketojenik · VNS · Gebelik',
      tone: 'indigo',
      items: [
        'Ketojenik Diyet Altın Protokolü: (1) Tüm %5 Dekstroz, İzodeks ve şekerli/sorbitollü şuruplar MUTLAK ✕ (yalnızca %0,9 NaCl veya RL/Plasmalyte!); (2) İntraop her 1–2 saatte bir parmak ucu KŞ + AKG/bikarbonat + mümkünse kan β-hidroksibütirat izlenir; (3) KŞ 60–90 mg/dL fizyolojiktir — yalnızca semptomatik veya < 50 mg/dL hipoglisemide minimal titre dekstroz (0,1–0,2 g/kg) verilir; (4) Ketojenik diyet + Topiramat/Zonisamid ciddi non-anyon gap metabolik asidoz yapabilir → HCO₃⁻ < 16–18 mEq/L veya pH < 7,25 ise IV Sodyum Bikarbonat uygulanır; (5) Kısa Propofol indüksiyonu güvenli olsa da uzun süreli yüksek doz Propofol infüzyonu artmış PRIS (Propofol İnfüzyon Sendromu) riski taşır!',
        'VNS / RNS / DBS Cihazları: VNS sol vagusa bağlıdır — ameliyat sonrası sol vokal kord parezisi, inspiratuvar stridor, laringospazm ve ağırlaşmış OSA oluşturabilir! Monopolar koter akımı jeneratör/elektrot ısınması yapabileceğinden BİPOLAR koter tercih edilir; monopolar zorunluysa nötr plaka cihazdan en uzak konuma (akım jeneratörden geçmeyecek şekilde) konur. VNS mıknatısının cihaz üzerinde 1–2 sn kaydırılması nöbeti kesmek için ekstra uyarı verir; mıknatısı cihaz üzerinde SÜREKLİ sabit tutmak ise cihazı geçici olarak kapatır!',
        'Gebelikte Epilepsi vs Eklampsi & Valproat-Karbapenem Yasağı: Gebelikte glomerüler filtrasyon ve glukuronidasyon artışı özellikle Lamotrijin (%50’ye kadar!) ve Levetirasetam düzeylerini düşürerek nöbet sıklığını artırır — ancak 20. gebelik haftasından sonra veya postpartum gelişen yeni nöbette aksi kanıtlanana dek EKLAMPSİ kabul edilip IV Magnezyum Sülfat (4–6 g yükleme + 1–2 g/saat) düşünülür! Valproat kullanan herhangi bir hastada ise Meropenem/İmipenem/Ertapenem reçete edilmesi serum Valproat düzeyini saatler içinde sıfıra yaklaştırarak status epileptikusa yol açar (MUTLAK ✕!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Nöbet & Status Epileptikus Kurtarma Protokolü (AES 2016 / ESETT Basamaklı Algoritması)',
    subtitle: 'Jeneralize Tonik-Klonik Nöbette İlk 5 Dakika (BZD + LAST/Glukoz Ayrımı) → 2. Basamak IV ASM → Refrakter Status',
    triggers: [
      'Atlanan ASM dozu veya Valproat alan hastaya yanlışlıkla Karbapenem verilmesi',
      'Ketojenik diyetli hastada dekstrozlu IV sıvı / ağır hiponatremi / hipoglisemi / hipoksi / ateş',
      'Rejyonal blok sonrası Lokal Anestezik Sistemik Toksisitesi (LAST!) veya prokonvülzan ilaç (Meperidin/Tramadol/Flumazenil)',
    ],
    recognition: [
      'İntraoperatif (nöromusküler blok yoksa) veya PACU’da jeneralize tonik-klonik / fokal motor nöbet, göz deviasyonu, ani taşikardi/hipertansiyon ve EtCO₂/O₂ tüketimi artışı!',
      'NMB altındaki hastada motor kasılma maskelenir → açıklanamayan ani taşikardi, hipertansiyon, pupilla dilatasyonu, BIS/EEG’de ani yüksek frekanslı/spike dalga aktivitesi!',
      '5 dakikayı aşan tek nöbet veya arada bilinci açılmadan tekrarlayan nöbetler = STATUS EPİLEPTİKUS (acil medikal müdahale)!',
    ],
    immediateSteps: [
      '1. 0–5. DAKİKA (STABİLİZASYON + TAKLİTÇİ DIŞLAMA + 1. BASAMAK BENZODİAZEPİN): Cerrahi/uyaranı durdur, %100 O₂ ver, hava yolunu koru ve travmadan sakın! EŞZAMANLI parmak ucu GLUKOZ ölç (hipoglisemide IV dekstroz!), yakın lokal anestezik enjeksiyonu varsa DERHAL LAST PROTOKOLÜ (%20 İNTRALİPİD 1,5 mL/kg bolüs + 0,25 mL/kg/dk!) başlat ve gebeyse IV MgSO₄ ver! İlk basamak: IV MİDAZOLAM 0,1–0,2 mg/kg (tek doz maks 10 mg; IV yol yoksa IM 10 mg!) VEYA IV LORAZEPAM 0,1 mg/kg (maks 4 mg) VEYA IV DİAZEPAM 0,15–0,2 mg/kg (maks 10 mg) — nöbet sürerse 5 dk sonra 1 kez tekrarla!',
      '2. 5–20. DAKİKA (2. BASAMAK — ESETT KANITLI IV ASM YÜKLEMESİ): BZD’ye rağmen nöbet sürüyorsa 3 eşdeğer kanıtlı seçenekten birini hemen yükle: IV LEVETİRASETAM 60 mg/kg (maks 4500 mg, 10–15 dk’da — en az hemodinamik/ilaç etkileşimi!) VEYA IV VALPROAT 40 mg/kg (maks 3000 mg, 10 dk’da — gebelik/KC yetmezliği/mitokondriyal hastalıkta kaçın!) VEYA IV FOSFENİTOİN 20 mg PE/kg (maks 1500 mg PE, ≤ 150 mg PE/dk) / FENİTOİN 20 mg/kg (≤ 50 mg/dk, EKG ve TA monitörlü!). Kan gazı, Na⁺, Ca²⁺, Mg²⁺ ve Valproat alıyorsa AMONYAK gönder!',
      '3. 20–40+ DAKİKA (REFRAKTER STATUS EPİLEPTİKUS — ANESTEZİK KOMA & YBÜ): Hava yolunu entübe et (uzamış statusta hiperkalemi/rabdomiyoliz riskiyle Süksinilkolin yerine ROKURONYUM kullan!), IV PROPOFOL yükleme (1–2 mg/kg) + infüzyon (2–5 mg/kg/saat) VEYA IV MİDAZOLAM yükleme (0,2 mg/kg) + infüzyon (0,1–2 mg/kg/saat) başlat (hemodinamik destek için Noradrenalin hazır; dirençlide IV KETAMİN!). Sürekli EEG (cEEG) monitörizasyonu, non-konvülzif status takibi ve nöroloji/YBÜ konsültasyonu aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Acil Entübasyon Protokolünü Aç',
  },
  quickChecklist: [
    'Nöbet tipi, son nöbet tarihi, tüm ASM’lerin ameliyat sabahı alındığı ve uzun NPO’da 1:1 IV köprüleme planı (Levetirasetam/Valproat/Lakozamid) doğrulandı',
    'Valproat alan hastada trombosit/koagülasyon/fibrinojen kontrol edildi, KARBAPENEM (Meropenem/İmipenem/Ertapenem) kesinlikle yasaklandı ve uyanma gecikmesinde plazma amonyak akılda tutuldu',
    'Fenitoin/Karbamazepin/Fenobarbital alanlarda CYP450/NMB direnci için kantitatif TOF (veya Sisatrakuryum), CBZ/OXC’de Na⁺, Topiramatta HCO₃⁻, Lakozamidde EKG PR aralığı kontrol edildi',
    'Prokonvülzanlar (Meperidin, Tramadol, Enfluran, Flumazenil, hiperventilasyon + > 2 MAC Sevofluran) dışlandı; normokapni (EtCO₂ 35–40 mmHg) ve normotermi planlandı',
    'Ketojenik diyet varsa tüm dekstrozlu IV sıvılar yasaklandı (%0,9 NaCl/RL + KŞ/AKG/keton); VNS/RNS/DBS varsa bipolar koter, sol vokal kord/OSA koruması ve LAST için %20 İntralipid hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Status Epileptikus — CSE / NCSE / RSE / SRSE (Anestezik Koma, PRIS, Ketamin/NMDA, cEEG & NORSE)',
      href: '#arac=comorbidities&sub=status-epilepticus',
      badge: 'Nöroloji · YBÜ',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi — LAST (Rejyonal Sonrası Nöbet & %20 İntralipid)',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil Kriz',
    },
    {
      label: 'İntraoperatif Hipoglisemi Acil Protokolü (Nöbet Taklitçisi & Ketojenik Diyet KŞ)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Tüberoskleroz — TSC (%80–90 Dirençli Epilepsi, Ketojenik Diyet & mTOR İnhibitörleri)',
      href: '#arac=comorbidities&sub=tuberous-sclerosis',
      badge: 'Nöroloji',
    },
    {
      label: 'Sturge-Weber Sendromu (Leptomeningeal Anjiyom & İnatçı Epilepsi)',
      href: '#arac=comorbidities&sub=sturge-weber-syndrome',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Tümörler (Kitle Etkisi, Deksametazon & Perioperatif Nöbet)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Midazolam Protokolü (Status Epileptikus 1. Basamak IV / IM Kurtarma)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Antikonvülzan TIVA & Refrakter Status İnfüzyonu)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (CYP450 NMB Direncinde Kantitatif TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Perks A, Cheema S, Mohanraj R. Anaesthesia and Epilepsy. Br J Anaesth. 2012;108(4):562–571.',
      type: 'textbook',
      note: 'ASM kesintisizliği, CYP450/NMB direnci, prokonvülzan vs güvenli anestezikler, Valproat/Karbamazepin/Topiramat toksisiteleri, ketojenik diyet ve VNS yönetimi.',
    },
    {
      citation:
        'Glauser T, Shinnar S, Gloss D, et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults: Report of the Guideline Committee of the American Epilepsy Society (AES). Epilepsy Curr. 2016;16(1):48–61.',
      type: 'guideline',
      note: 'Konvülzif status epileptikusta 0–5 dk BZD, 5–20 dk IV ASM yükleme ve 20–40+ dk refrakter status anestezik koma basamakları.',
    },
    {
      citation:
        'Kapur J, Elm J, Chamberlain JM, et al. (ESETT Trial Investigators). Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus. N Engl J Med. 2019;381(22):2103–2113.',
      type: 'trial',
      note: 'Benzodiazepin dirençli status epileptikusta IV Levetirasetam (60 mg/kg), Valproat (40 mg/kg) ve Fosfenitoinin (20 mg PE/kg) eşdeğer etkinliğini kanıtlayan randomize çalışma.',
    },
    {
      citation:
        'Valencia I, Pfeifer H, Thiele EA. General Anesthesia and the Ketogenic Diet: Clinical Experience in Nine Patients. Epilepsia. 2002;43(5):525–529 & Hatton KW, et al. Vagus Nerve Stimulator: Perioperative Considerations. J Neurosurg Anesthesiol.',
      type: 'guideline',
      note: 'Ketojenik diyette sıfır dekstroz + bikarbonat/KŞ takibi ve VNS taşıyan hastalarda sol vokal kord parezisi, OSA ve koter güvenliği.',
    },
  ],
};
