import { ComorbidityDefinition } from '../../types/comorbidities';

export const spinalCordInjury: ComorbidityDefinition = {
  id: 'spinal-cord-injury',
  name: 'Spinal Kord Yaralanması — SCI (Otonomik Hiperrefleksi T6+, Süksinilkolin Yasağı, Nörojenik Şok / MAP 85–90, Vagal Asistoli & Solunum)',
  englishName:
    'Spinal Cord Injury (Acute/Subacute & Chronic Non-Spinal Surgery) — Autonomic Hyperreflexia / Dysreflexia (T6+), Succinylcholine Hyperkalemia Ban (> 24–48 h), Neurogenic Shock & Vagal Asystole (T1–T4), AANS/CNS MAP 85–90 mmHg, Supine vs Sitting Diaphragm Mechanics, Poikilothermia, Intrathecal Baclofen & Obstetric Epidural',
  shortCode: 'Spinal Kord Yaralanması (SCI)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum', 'ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Spinal Kord Yaralanması',
    'Spinal Cord Injury',
    'SCI',
    'Omurilik Yaralanması',
    'Otonomik Hiperrefleksi',
    'Otonomik Disrefleksi',
    'Autonomic Hyperreflexia',
    'Autonomic Dysreflexia',
    'Nörojenik Şok',
    'Spinal Şok',
    'Parapleji',
    'Tetrapleji',
    'Kuadripleji',
    'Poikilotermi',
    'İntratekal Baklofen',
  ],
  tags: [
    { label: 'T6+ Kronik SCI = Otonomik Hiperrefleksi! (“Hissetmiyor = Anestezi Yok” ✕ → Nöroaksiyel veya Derin Genel Anestezi Şart!)', tone: 'rose' },
    { label: 'Yaralanma Sonrası > 24–48 Saat İtibarıyla Süksinilkolin MUTLAK ✕ (Hiperkalemik Arrest!) → Rokuronyum + Sugammadeks!', tone: 'amber' },
    { label: 'Akut T1–T4+ Nörojenik Şok: Vazopleji + Vagal Asistoli (Aspirasyonda Atropin Hazır!) · AANS/CNS İlk 7 Gün MAP 85–90 mmHg!', tone: 'indigo' },
    { label: 'C3–C5 Diyafram (Supin > Oturur Solunum!) · Poikilotermi · VTE · Baklofen · Osteoporoz · Lateks · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AANS/CNS Acute SCI Guidelines · PVA Autonomic Dysreflexia Guideline · Chestnut’s Obstetric · Stoelting’s 8e',
  summary:
    'Spinal Kord Yaralanması (SCI), akut/subakut dönemde (spinal şok & nörojenik şok) veya kronik parapleji/tetrapleji evresinde non-spinal cerrahi (sistoskopi, mesane taşı, dekübit flebi, ortopedik kırık, kolektomi, doğum/sezaryen, trakeostomi/PEG) için ameliyathaneye gelen hastalarda perioperatif mortalite riski yüksek bir komorbiditedir (omurga füzyon cerrahisinin ameliyat adımları prosedür modüllerindedir). Faz ve lezyon seviyesine göre altı hayati kural ölümcül komplikasyonları önler: (1) Süksinilkolin zaman penceresi & mutlak yasağı: Yaralanmadan 24–48 saat geçtikten sonra (özellikle 72 saat – 6–12 ay ve kronik spastisite/denervasyon boyunca!) ekstrasinaptik AChR up-regülasyonu nedeniyle SÜKSİNİLKOLİN ani ölümcül hiperkalemik kardiyak arrest yapar (MUTLAK ✕) → Rokuronyum + kantitatif TOF + Sugammadeks!; (2) Otonomik hiperrefleksi / disrefleksi (T6 ve üstü kronik SCI, ≥ 3–6 hafta): Sistoskopi, mesane distansiyonu, doğum sancısı veya alt ekstremite cerrahisi gibi lezyon altı uyaranlar splanknik sempatik fırtına yaratarak malign hipertansiyon (> 220/120 mmHg), refleks bradikardi, intrakraniyal kanama ve pulmoner ödem tetikler — “hasta belden aşağısını hissetmiyor, anestezi gerekmez” tuzağı ÖLÜMCÜLDÜR → nöroaksiyel blok (spinal/epidural!) veya derin genel anestezi zorunludur!; (3) Akut nörojenik şok & vagal asistoli (T1–T4+): Kardiyoakceleratör lif kaybıyla vazopleji, dirençli bradikardi ve trakeal aspirasyon/laringoskopide ani VAGAL ASİSTOLİ gelişir → Atropin/Glikopirolat hazır, Noradrenalin (hem α hem β₁!) ile ilk 7 günde AANS/CNS MAP 85–90 mmHg spinal kord perfüzyon hedefi!; (4) Seviyeye bağlı solunum mekaniği: C3–C5 diyafram, T1–T12 interkostal/karın kası tutulumu; tetraplejik hasta karın içi organ basısı sayesinde SUPİN pozisyonda oturur pozisyondan DAHA RAHAT nefes alır; (5) Poikilotermi (termoregülasyon kaybı), intratekal/oral Baklofen kesintisizliği, yüksek VTE riski, kronik osteoporoz (pozisyonlamada patolojik kırık!) ve tekrarlayan kateterizasyonlara bağlı lateks alerjisi; (6) Akut otonomik hiperrefleksi krizinde uyaranı durdur, başı 30–45° yükselt, anesteziyi derinleştir ve hızlı IV vazodilatör (Nikardipin/Nitrogliserin — saf β-bloker tek başına ✕!) uygula.',
  redFlagBanner: {
    title: 'SPİNAL KORD YARALANMASINDA (SCI) 5 MUTLAK ANESTEZİ TUZAĞI — T6+ OTONOMİK HİPERREFLEKSİ (“HİSSETMİYOR = ANESTEZİ YOK” ✕!), > 24–48 SAATTE SÜKSİNİLKOLİN HİPERKALEMİSİ, AKUT VAGAL ASİSTOLİ, SAF β-BLOKER HATASI VE İNTRATEKAL BAKLOFEN YOKSUNLUĞU',
    message:
      '1) T6 VE ÜSTÜ KRONİK SCI (≥ 3–6 HAFTA) = OTONOMİK HİPERREFLEKSİ! SİSTOSKOPİ, DOĞUM VEYA DEKÜBİT CERRAHİSİNDE “DUYU YOK, ANESTEZİ GEREKMEZ” DEMEK MALİGN HİPERTANSİYON (> 220/120), İNTRAKRANİYAL KANAMA VE PULMONER ÖDEME YOL AÇAR → SPİNAL / EPİDURAL VEYA DERİN GENEL ANESTEZİ ZORUNLU! 2) YARALANMADAN > 24–48 SAAT SONRA SÜKSİNİLKOLİN MUTLAK ✕: ÖLÜMCÜL HİPERKALEMİK ARREST YAPAR → ROKURONYUM + SUGAMMADEKS! 3) AKUT T1–T4+ NÖROJENİK ŞOKTA TRAKEAL ASPİRASYON / LARİNGOSKOPİDE ANİ VAGAL ASİSTOLİ → ATROPİN / GLİKOPİROLAT ÇEKİLİ HAZIR + NORADRENALİN (İLK 7 GÜN MAP 85–90 MMHG)! 4) OTONOMİK HİPERREFLEKSİ KRİZİNDE SAF β-BLOKER TEK BAŞINA ✕ (BRADİKARDİYİ VE KARŞILANMAMIŞ α VAZOKONSTRİKSİYONU KÖTÜLEŞTİRİR!) → UYARANI DURDUR + BAŞ 30–45° YUKARI + NİKARDİPİN / NİTROGLİSERİN! 5) İNTRATEKAL / ORAL BAKLOFEN ASLA KESİLMEZ & KRONİK OSTEOPOROZDA POZİSYONLAMADA PATOLOJİK KIRIK KORUMASI!',
  },
  cockpitHighlights: [
    {
      label: 'T6+ Otonomik Hiperrefleksi',
      value: 'Spinal / Epidural · Derin GA!',
      detail: 'Sistoskopi/doğum/dekübitte “hissetmiyor = anestezi yok” ✕! Krizde uyaranı kes, baş 30–45° yukarı, Nikardipin/NTG (saf β-bloker ✕!).',
      tone: 'rose',
    },
    {
      label: 'Süksinilkolin Yasağı',
      value: '> 24–48 sa = MUTLAK ✕!',
      detail: 'Ekstrasinaptik AChR up-regülasyonu → ani hiperkalemik arrest! Rokuronyum + en az etkilenen koldan kantitatif TOF + Sugammadeks.',
      tone: 'amber',
    },
    {
      label: 'Akut Nörojenik Şok',
      value: 'MAP 85–90 · Vagal Asistoli!',
      detail: 'T1–T4+ kardiyoakceleratör kaybı: aspirasyonda Atropin hazır, vazopressörde Noradrenalin (α + β₁), ilk 7 gün MAP 85–90 mmHg!',
      tone: 'indigo',
    },
    {
      label: 'Solunum · Isı · Baklofen',
      value: 'Supin > Oturur · Poikilotermi',
      detail: 'C3–C5 diyafram (tetraplejik supinde daha rahat solur!), termoregülasyon kaybı, intratekal Baklofen devam, VTE & lateks/osteoporoz!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İki Fazlı Otonomik Fizyoloji — Akut Spinal/Nörojenik Şok vs Kronik Otonomik Hiperrefleksi: Akut fazda (saatler–haftalar) supraspinal sempatik çıkışın ani kesilmesiyle lezyon altında derin vazodilatasyon, göllenme ve T1–T4 kardiyoakceleratör lif kaybıyla karşılanmamış vagal bradikardi/asistoli (nörojenik şok!) görülür. 3–6 hafta sonra spinal refleksler geri döndüğünde ise T6 ve üstü (splanknik sempatik çıkış T5–L2!) lezyonlarda lezyon altı ağrılı/visseral uyarı kontrolsüz splanknik vazokonstriksiyona yol açar; sağlam karotis baroreseptörleri lezyon üstünde flushing/terleme ve refleks bradikardi üretse de lezyon altını inhibe edemez → OTONOMİK HİPERREFLEKSİ (AD) (%85 görülme sıklığı T6+ tam lezyonlarda!).',
    'Ekstrasinaptik AChR Up-Regülasyonu (Süksinilkolin Hiperkalemisi): Üst motor nöron hasarından 24–48 saat sonra denerve kas liflerinin tüm yüzeyinde olgunlaşmamış nikotinik ACh reseptörleri çoğalır. Süksinilkolin verildiğinde masif K⁺ çıkışı (serum K⁺ dakikalar içinde > 8–10 mEq/L!) ve refrakter hiperkalemik kardiyak arrest gelişir; risk özellikle 72 saat – 6–12 ay arasında zirvededir ve kronik spastisite/denervasyonda da ömür boyu kaçınılması en güvenli yaklaşımdır.',
    'Seviyeye Göre Solunum Mekaniği & Supin Paradoksu: C3–C5 (frenik sinir) lezyonları diyafram felci ve ventilatör bağımlılığı yaratır; alt servikal/torasik (C6–T12) lezyonlarda diyafram çalışır ancak interkostal ve abdominal kaslar felçlidir → FVC %30–60 düşer ve öksürük zayıflar (atelektazi/pnömoni!). Abdominal kas tonusu olmadığı için tetraplejik hasta OTURUR pozisyonda karın organlarının aşağı sarkmasıyla diyaframı düzleştirip zorlanır, SUPİN pozisyonda ise karın organları diyaframı yukarı iterek mekanik avantaj sağlar!',
    'Sistemik Kronik SCI Eşlikçileri: Lezyon altında vazomotor ve terleme kontrolü kaybolduğundan hasta ortam sıcaklığına uyar (poikilotermi — hızla soğur veya hipertermik olur!); kronik nörojenik mesane/tekrarlayan kateterizasyonlar ürosepsis ve yüksek LATEKS alerjisi riski yaratır; hareketsizlik ağır osteoporoz (pozisyonlamada femur/humerus patolojik kırığı!), kronik anemi, bası yarası ve derin ven trombozu/PE (%40–80 profilaksisiz!) doğurur.',
  ],
  severityClassification: {
    title: 'Spinal Kord Yaralanması (SCI) Faz & Seviye Bazlı Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Faz 1 — Akut / Subakut SCI (0–7+ Gün · Spinal Şok & Nörojenik Şok · T6 ve Üstü)',
        criteria:
          'Yeni yaralanma, flask paralizi, vazoplejik hipotansiyon + bradikardi, servikal instabilite (MILS!), gastroparezi/ileus, yüksek VTE riski.',
        anestheticImplication:
          'AANS/CNS ilk 7 gün MAP 85–90 mmHg (Noradrenalin!), aspirasyonda vagal asistoliye karşı Atropin hazır, MILS + video laringoskopi/uyanık FOB, > 24–48 sa Süksinilkolin ✕, aspirasyon koruması!',
      },
      {
        stage: 'Faz 2 — Yüksek Servikal SCI (C1–C5 · Diyafram Tutulumu / Trakeostomi / Ventilatör Bağımlı)',
        criteria:
          'Frenik sinir/diyafram güçsüzlüğü, zayıf/yok öksürük, supin pozisyonda daha iyi ventilasyon, sekresyon retansiyonu ve otonomik labilite.',
        anestheticImplication:
          'Preop FVC/NIF & AKG, opioid-sparing analjezi, tam NMB derlenmesi (TOF ≥ 0,95), sekresyon temizliği/öksürük asisti, post-op YBÜ/NIV veya mevcut ventilatör ayarlarının korunması!',
      },
      {
        stage: 'Faz 3 — Kronik T6 ve Üstü SCI (≥ 3–6 Hafta · Yüksek Otonomik Hiperrefleksi Riski!)',
        criteria:
          'Spinal reflekslerin dönmüş olması, spastisite (± intratekal Baklofen!), sistoskopi/üroloji, doğum/sezaryen veya pelvis/alt ekstremite cerrahisi.',
        anestheticImplication:
          'OTONOMİK HİPERREFLEKSİ RİSKİ %85! “Hissetmiyor” diye anestezisiz işlem ✕ → SPİNAL / EPİDURAL (en etkili koruma!) veya derin genel anestezi + arter hattı + Nikardipin/NTG hazır + Baklofen devam!',
      },
      {
        stage: 'Faz 4 — Kronik T6 Altı Parapleji (Düşük Hiperrefleksi Riski · Kronik Sistemik Komplikasyonlar)',
        criteria:
          'T7–L5/S lezyonu; splanknik sempatik kontrol büyük ölçüde korunmuş, ancak motor denervasyon, nörojenik mesane, osteoporoz ve DVT riski mevcut.',
        anestheticImplication:
          'Süksinilkolin ✕, poikilotermi koruması, nazik pozisyonlama (osteoporoz kırığı & bası yarası!), lateks-free ortam, VTE profilaksisi ve kronik ürosepsis/anemi kontrolü!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — T6+ Kronik SCI’da Otonomik Hiperrefleksi Koruması (“Hissetmiyor = Anestezi Yok” ✕!)',
      content:
        'T6 ve üstü kronik SCI hastası lezyon altını hissetmese bile sistoskopi, mesane taşı/TUR, dekübit flebi, kolonoskopi veya doğum sancısı ölümcül otonomik hiperrefleksi (TA > 220/120, refleks bradikardi, İKH, pulmoner ödem, nöbet!) tetikler! Sadece topikal jel veya hafif sedasyon YETERSİZDİR → en güvenilir koruma nöroaksiyel bloktur (spinal veya epidural — afferent refleks arkını tamamen bloke eder!; zorlu anatomide/geçmiş omurga enstrümantasyonunda USG kılavuzluğu veya derin volatil/TIVA genel anestezi + invaziv arter!).',
    },
    {
      number: 2,
      title: 'Süksinilkolin Zaman Penceresi & Mutlak Yasağı (> 24–48 Saat İtibarıyla Ömür Boyu Kaçın!)',
      content:
        'Yaralanmadan > 24–48 saat sonra (özellikle 72 saat – 6–12 ay arasında en yüksek ve kronik spastik/denerve hastada süregiden riskle!) SÜKSİNİLKOLİN ekstrasinaptik AChR up-regülasyonuyla ani ölümcül hiperkalemik arrest yapar (MUTLAK ✕)! Tüm olgularda Rokuronyum (RSI’da 1,2 mg/kg) + sağlam/en az etkilenen üst ekstremiteden KANTİTATİF TOF + Sugammadeks (TOF ≥ 0,95) kullanılır (denerve ekstremitede TOF yanlış direnç/yanıt verebilir!).',
    },
    {
      number: 3,
      title: 'Akut Nörojenik Şok, Vagal Asistoli & AANS/CNS MAP 85–90 mmHg Kord Perfüzyonu',
      content:
        'Akut T1–T4+ SCI’da kardiyoakceleratör liflerin kaybı vazopleji, dirençli bradikardi ve trakeal aspirasyon/laringoskopi/hipoksi sırasında ani VAGAL ASİSTOLİ oluşturur → aspirasyon öncesi %100 O₂ preoksijenasyon ve çekili IV Atropin/Glikopirolat şarttır! Hemodinamik destekte ilk tercih NORADRENALİN’dir (α vazokonstriksiyon + β₁ kronotropi; saf α Fenilefrin refleks bradikardiyi ağırlaştırabilir!). Akut SCI’da ilk 7 gün boyunca AANS/CNS kılavuzuna göre MAP 85–90 mmHg hedeflenir (hemorajik/hipovolemik şok mutlaka eşzamanlı dışlanır!).',
    },
    {
      number: 4,
      title: 'Seviyeye Göre Solunum Mekaniği, Supin Paradoksu & Servikal Hava Yolu Güvenliği',
      content:
        'Akut servikal yaralanmada MILS (manuel in-line stabilizasyon) altında video laringoskopi veya uyanık fiberoptik entübasyon uygulanır. C3–C5 lezyonları diyaframı, alt servikal/torasik lezyonlar interkostal ve abdominal kasları tutar → tetraplejik hasta abdominal organların diyaframı desteklemesi nedeniyle SUPİN pozisyonda oturur pozisyondan daha rahat nefes alır (abdominal korse/bant otururken yardımcı olur!). Akut/subakut gastroparezi/ileus nedeniyle aspirasyon koruması ve zayıf öksürük için opioid-sparing analjezi + tam uyanık ekstübasyon şarttır.',
    },
    {
      number: 5,
      title: 'Poikilotermi, İntratekal Baklofen, Osteoporoz Kırıkları, VTE & Lateks Alerjisi',
      content:
        'Lezyon altında vazokonstriksiyon, titreme ve terleme kaybolduğundan hasta ortam sıcaklığına uyar (poikilotermi) → sürekli çekirdek ısı probu ve aktif ısıtma/soğutma dengesi (36,2–37,0 °C) gerekir! Spastisite için kullanılan oral veya intratekal BAKLOFEN ASLA KESİLMEZ (saatler içinde ölümcül yoksunluk: hipertermi, şiddetli spastisite, rabdomiyoliz, çoklu organ yetmezliği!). Uzun süreli paralizi ağır osteoporoz (pozisyon çevirmede patolojik femur/humerus kırığı!), yüksek DVT/PE (kesintisiz mekanik + farmakolojik profilaksi!) ve tekrarlayan sonda/eldiven teması nedeniyle LATEKS ALERJİSİ riski yaratır.',
    },
    {
      number: 6,
      title: 'Gebelik & Doğumda SCI (Chestnut’s): Erken Epidural Otonomik Hiperrefleksiyi Önler!',
      content:
        'T6 ve üstü SCI’lı gebe uterus kontraksiyonlarını ağrı olarak hissetmeyebilir — ilk belirti ani hipertansiyon, baş ağrısı, burun tıkanıklığı ve terleme (otonomik hiperrefleksi) olabilir ve PREEKLAMPSİ ile karışır (ayrım: AD kontraksiyonla zirve yapıp arada düşer, proteinüri yoktur!). Doğumun en başından itibaren yerleştirilen DÜŞÜK KONSANTRASYONLU EPİDURAL ANALJEZİ (T10–S4 bloku) otonomik hiperrefleksiyi önlemenin altın standardıdır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — Akut SCI (İlk 7 Gün · AANS/CNS Kord Perfüzyonu!)',
      direction: 'up',
      target: 'MAP 85–90 mmHg (Noradrenalin · Hipovolemi & Hipotansiyon MUTLAK ✕!)',
      rationale: 'Yaralanmış omurilikte otoregülasyon kaybolmuştur; ilk 7 gün yüksek MAP sekonder kord iskemisini azaltır.',
    },
    {
      parameter: 'Kan Basıncı — Kronik T6+ SCI (Otonomik Hiperrefleksi Koruması!)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (Kronik SCI Bazal SKB Genellikle 90–110 mmHg → SKB > 130–140 mmHg Bile AD Alarmı Olabilir!)',
      rationale: 'Kronik tetraplejik hastanın bazal TA’sı düşüktür; SKB’de bazale göre +20–40 mmHg artış bile aktif otonomik hiperrefleksi göstergesidir!',
    },
    {
      parameter: 'Kalp Hızı & Vagal Refleks Koruması (T1–T4+ Lezyonlar)',
      direction: 'avoid_swing',
      target: 'HR ≥ 50–60/dk · Aspirasyon / Laringoskopi Öncesi %100 O₂ & Çekili Atropin / Glikopirolat!',
      rationale: 'Karşılanmamış parasempatik tonus nedeniyle hipoksi ve trakeal uyarı saniyeler içinde ağır bradikardi/asistoli tetikler.',
    },
    {
      parameter: 'Çekirdek Sıcaklık (Poikilotermi) & Nöromusküler Derlenme',
      direction: 'stable',
      target: '36,2–37,0 °C (Sürekli Prob) · Sağlam Koldan Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Lezyon altı vazomotor/terleme kaybı ısıyı hızla bozar; denerve koldaki TOF ise yanlış sonuç verebilir!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Yaralanmadan > 24–48 Saat Geçtikten Sonra — Akut Geç Faz & Tüm Kronik SCI!)',
        detail: 'Ekstrasinaptik nikotinik AChR up-regülasyonu nedeniyle ani masif potasyum salınımı ve refrakter hiperkalemik kardiyak arrest yapar!',
        alternative: 'Rokuronyum (RSI 1,2 mg/kg) + sağlam üst ekstremiteden kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Saf β-Bloker Monoterapisi (Metoprolol / Esmolol — Otonomik Hiperrefleksi Hipertansiyon Krizinde!)',
        detail: 'AD krizinde zaten refleks bradikardi vardır — saf β-bloker hem bradikardiyi/asistoliyi ağırlaştırır hem de karşılanmamış α vazokonstriksiyonu artırır!',
        alternative: 'Uyaranı durdur + baş 30–45° yukarı + hızlı vazodilatör (IV Nikardipin, IV/SL Nitrogliserin veya Nitropruzid!)',
      },
      {
        agent: 'T6+ Kronik SCI’da Anestezisiz / Yalnızca Topikal Jelli Sistoskopi, Mesane, Pelvis veya Alt Ekstremite İşlemleri',
        detail: 'Ağrı duyusu olmasa da visseral/somatik refleks arkı sağlamdır → ani malign hipertansiyon, İKH ve pulmoner ödem gelişir!',
        alternative: 'Spinal/epidural anestezi veya derin genel anestezi + arteriyel TA takibi',
      },
      {
        agent: 'Lateks İçeren Eldiven / Kateter / Malzemeler (Kronik Nörojenik Mesaneli SCI Hastalarında!)',
        detail: 'Yıllarca süren temiz aralıklı kateterizasyon ve cerrahiler yüksek tip I lateks anafilaksisi duyarlılığı oluşturur!',
        alternative: 'Lateks-free (nitril/silikon) eldiven, foley ve hava yolu malzemeleri',
      },
    ],
    caution: [
      {
        agent: 'Saf α-Agonist Fenilefrin (Akut T1–T4+ Nörojenik Şokta Tek Başına)',
        detail: 'Refleks vagal bradikardiyi derinleştirip kardiyak debiyi düşürebilir!',
        alternative: 'İlk tercih Noradrenalin (α + β₁); dirençli bradikardide Atropin / Glikopirolat / Dopamin / İzoproterenol',
      },
      {
        agent: 'Nöroaksiyel Anestezi (Geçirilmiş Omurga Enstrümantasyonu / Füzyon veya Düzey Değerlendirme Zorluğu)',
        detail: 'Eski posterior füzyon materyalleri tekniği zorlaştırabilir ve mevcut duyusal kayıp nedeniyle blok üst seviyesini test etmek güçtür (ancak AD koruması mükemmeldir!).',
        alternative: 'Preop omurga grafisi + USG kılavuzlu spinal/epidural (enstrümantasyon altı/üstü açık aralık) veya derin genel anestezi!',
      },
      {
        agent: 'Yüksek Doz Sistemik Opioidler & Sedatifler (Servikal / Yüksek Torasik SCI’da)',
        detail: 'Zayıf öksürük ve kısıtlı FVC nedeniyle kolayca post-op hiperkapnik solunum yetmezliği ve atelektazi oluşturur!',
        alternative: 'Nöroaksiyel/rejyonal analjezi + Parasetamol + titre minimal kısa etkili opioid',
      },
    ],
    preferred: [
      {
        agent: 'Nöroaksiyel Anestezi (Spinal veya Epidural — Kronik T6+ SCI Sistoskopi, Pelvis, Alt Ekstremite & Doğum!)',
        detail: 'Spinal refleks arkını tamamen bloke ederek otonomik hiperrefleksiyi önleyen en etkili tekniktir; ayrıca solunum fonksiyonunu korur.',
      },
      {
        agent: 'Noradrenalin (Akut Nörojenik Şok · MAP 85–90 mmHg) & IV Nikardipin / Nitrogliserin (AD Hipertansif Krizi)',
        detail: 'Fazına göre tam mekanizmatik hemodinamik kontrol sağlar.',
      },
      {
        agent: 'Rokuronyum + Sağlam Koldan Kantitatif TOF + Sugammadeks & Propofol / Sevofluran Genel Anestezi',
        detail: 'Süksinilkolin riski olmadan güvenli entübasyon ve rezidüel bloksuz solunum derlenmesi sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral veya İntratekal Baklofen (Kronik Spastisite Tedavisi)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE KESİLMEZ! (ANİ KESİM = ÖLÜMCÜL BAKLOFEN YOKSUNLUĞU!)',
        timing: 'İntratekal pompa rezervuarı/alarmı preop kontrol edilir; oral alamayacaksa NG/IV BZD köprülemesi',
        rationale: 'Saatler içinde hipertermi, şiddetli spastisite, rabdomiyoliz, nöbet ve çoklu organ yetmezliği önlenir.',
      },
      {
        drugClass: 'Antimuskarinikler (Oksibutinin/Solifenasin — Nörojenik Mesane) & Nöropatik Ağrı İlaçları (Gabapentin/Pregabalin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (SEDASYON ETKİLEŞİMİNİ İZLE)',
        timing: 'Sabah devam; gabapentinoidlerin opioidlerle aditif solunum depresyonu dikkate alınır',
        rationale: 'Mesane spazmını (AD tetikleyicisi!) ve rebound nöropatik ağrıyı önler.',
      },
      {
        drugClass: 'VTE Profilaksisi (DMAH / UFH — Akut/Subakut SCI) & Kronik Antikoagülanlar',
        action: 'individualize',
        actionLabel: 'ASRA NÖROAKSİYEL SÜRELERİNE UY · MEKANİK IPC KESİNTİSİZ DEVAM!',
        timing: 'Nöroaksiyel planlanıyorsa ASRA kesim pencerelerine uyulur; post-op en erken dönemde yeniden başlanır',
        rationale: 'SCI ilk 3 ayda en yüksek VTE/PE riskli hasta gruplarından biridir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Kontrolsüz Otonomik Hiperrefleksi Atakları, Tedavi Edilmemiş Ürosepsis / İYE veya Akut Solunum Enfeksiyonu / Atelektazi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Enfeksiyon, Mesane/Bağırsak Drenajı & Solunum Optimizasyonu',
      detail: 'Gizli İYE, mesane taşı tıkanıklığı ve pnömoni perioperatif AD krizi ve solunum yetmezliğini katlar.',
    },
    {
      condition: 'Akut Fazda (İlk 7–14 Gün) Hayati Olmayan Elektif Non-Spinal Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİFİ ERTELE — Önce Nörojenik Şok, Servikal Stabilite & Akut Kord Perfüzyonu Tamamlansın',
      detail: 'Akut nörojenik şok ve servikal instabilite döneminde yalnızca acil/hayati girişimler yapılır.',
    },
    {
      condition: 'Stabil Kronik SCI (Enfeksiyon/Ürosepsis Yok · Bazal TA, Seviye, Baklofen & AD Önleme Planı Net)',
      decision: 'proceed',
      decisionLabel: 'SÜKSİNİLKOLİN YASAĞI, SPİNAL/EPİDURAL VEYA DERİN GA & POİKİLOTERMİ KORUMASIYLA DEVAM',
      detail: 'Lateks-free ortam, nazik pozisyonlama ve yakın TA takibiyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Yaralanma tarihi (akut < 24–48 sa vs subakut/kronik!), anatomik ve ASIA motor/duyusal seviyesi (C3–C5 diyafram? T1–T4 kardiyak? T6+ AD riski?), önceki otonomik hiperrefleksi atakları ve bazal TA (çoğunlukla 90–110/60!), solunum/öksürük gücü, trakeostomi/NIV, intratekal Baklofen pompası, eski omurga enstrümantasyonu, bası yarası/osteoporoz ve lateks alerjisi sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (kronik hastalık anemisi!), elektrolitler (K⁺!) ve BUN/Kreatinin (kronik nörojenik mesane/hidronefroz!), idrar tetkiki/kültürü (sessiz İYE/ürosepsis!), 12-derivasyon EKG (bradikardi/iletim!); C3–T6 üstü ve kronik akciğer riskinde akciğer grafisi, SFT (FVC/NIF) ve bazal AKG; nöroaksiyel planlanıyorsa eski omurga ameliyat grafisi!',
      ],
      optimizationAndConsults: [
        'Mesane sondasının açık ve tıkasız olduğu, bağırsak impaksiyonunun olmadığı doğrulanır; lateks-free ameliyathane hazırlanır; akut fazda servikal stabilite (MILS/boyunluk) ve AANS/CNS MAP 85–90 hedefi ekiple paylaşılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'T6+ kronik SCI’da sistoskopi, üroloji, pelvis, doğum ve alt ekstremite cerrahisinde SPİNAL veya EPİDURAL anestezi otonomik hiperrefleksiyi en iyi önleyen ilk tercihtir (ancak yüksek blokta hipotansiyonu önlemek için övolemi + Noradrenalin/Efedrin!). Genel anestezi seçilirse AD’yi bastırmak için yeterli derinlikte Sevofluran/Propofol TIVA + opioid uygulanır (yalnızca hafif sedasyon/lokal ✕!).',
      ],
      monitoringAndAccess: [
        'T6+ kronik SCI’da (AD riski!) ve akut nörojenik şokta invaziv arter hattı (anlık TA takibi!), 5-derivasyon EKG, sürekli çekirdek ısı probu (poikilotermi!), sağlam üst ekstremiteden kantitatif TOF ve foley idrar çıkışı (tıkanıklık kontrolü!) şarttır.',
      ],
      airwayManagement: [
        'Akut servikal SCI’da MILS + video laringoskopi/uyanık FOB; kronik servikal füzyonda kısıtlı boyun ekstansiyonu (zor hava yolu hazırlığı!); > 24–48 saatte Süksinilkolin MUTLAK ✕ (Rokuronyum 1,2 mg/kg!). Trakeal aspirasyon öncesi mutlaka %100 O₂ preoksijenasyon ve çekili Atropin!',
      ],
      inductionAndMaintenance: [
        'Akut fazda MAP 85–90 mmHg için Noradrenalin; kronik T6+ fazda ani TA yükselmesine karşı IV Nikardipin / Nitrogliserin hazır bulundurulur. İntratekal Baklofen pompası koter akım yolundan uzak tutulur (bipolar koter tercih!).',
      ],
      ventilationFluidPosition: [
        'Aktif ısıtma/soğutma ile 36,2–37,0 °C korunur (poikilotermi!). Osteoporotik ekstremiteler ve duyusuz bası bölgeleri çok nazik taşınır ve kalın jel yastıklarla korunur (patolojik kırık & yeni dekübit ✕!). C3–T6 tetraplejikte uyanık/spontan solunumda supin pozisyon mekanik avantaj sağlar.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile sağlam koldan TOF ≥ 0,95 doğrulanır; foley sondasının tıkalı olmadığı (uyanma sırasında mesane distansiyonu = PACU’da AD krizi!) teyit edilerek tam uyanık ve güçlü sekresyon temizliğiyle ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek servikal/torasik (C3–T6) SCI, akut nörojenik şok veya intraop AD atağı geçiren hastalar HDU/YBÜ’de sürekli EKG, TA (AD takibi!), solunum/öksürük asisti ve ısı izlemi altında tutulur.',
      ],
      analgesiaStrategy: [
        'Spinal/epidural etkisi geçerken (özellikle T6+ hastada!) cerrahi ağrı veya dolu mesane gecikmiş PACU/servis otonomik hiperrefleksisi tetikleyebilir → etkili multimodal analjezi (Parasetamol + epidural/blok + titre opioid) ve açık foley şarttır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral/intratekal Baklofen ve VTE profilaksisi kesintisiz sürdürülür. Serviste ani baş ağrısı, yüzde kızarma/terleme, burun tıkanıklığı ve TA yükselmesi = AKUT OTONOMİK HİPERREFLEKSİ kabul edilip ilk iş foley tıkanıklığı ve baş elevasyonu uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'sci-ad-vs-preeclampsia-and-level-guide',
      title: 'Seviye Bazlı Klinik Rehber & Gebelikte Otonomik Hiperrefleksi vs Preeklampsi Ayrımı',
      badge: 'Seviye Haritası & Obstetrik',
      tone: 'indigo',
      items: [
        'Anatomik Seviye Hızlı Özet: C3–C5 = Diyafram/frenik sinir (ventilatör/supin solunum avantajı) · T1–T4 = Kardiyak sempatik lifler (akut dirençli bradikardi & aspirasyonda vagal asistoli!) · T6 ve Üstü = Splanknik sempatik çıkış (T5–L2) kontrolsüz kalır → %85 Otonomik Hiperrefleksi (AD)! · T6 Altı = AD nadir, ancak Süksinilkolin, VTE, osteoporoz, lateks ve poikilotermi riskleri aynen sürer.',
        'Gebelikte Otonomik Hiperrefleksi vs Preeklampsi (Chestnut’s): T6+ SCI’lı gebe doğum sancısını hissetmez; her uterus kontraksiyonunda SKB > 180–220 mmHg fırlayıp kontraksiyonlar arasında düşüyorsa ve proteinüri/trombositopeni/KCFT yüksekliği yoksa tanı OTONOMİK HİPERREFLEKSİ’dir! Erken yerleştirilen düşük konsantrasyonlu EPİDURAL (T10–S4) hem AD’yi durdurur hem de sağlıklı doğum sağlar; sezaryende spinal/epidural ilk tercihtir!',
        'Nöromusküler Monitörizasyon (TOF) Tuzağı: Denerve/spastik paralitik ekstremitede ekstrasinaptik AChR artışı nedeniyle non-depolarizanlara yalancı DİRENÇ (TOF erken dönmüş gibi görünür!) gelişebilir → TOF elektrotları her zaman lezyon üstündeki SAĞLAM (ör. yüz/üst ekstremite) kasa yerleştirilir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Otonomik Hiperrefleksi (Disrefleksi) Hipertansif Krizi vs Akut Nörojenik Şok Vagal Asistolisi',
    subtitle: 'T6+ SCI’da Ani Malign Hipertansiyon (> 200/120 + Bradikardi) veya Aspirasyonda Ani Asistolide İlk 60 Saniye',
    triggers: [
      'Sistoskopi/mesane irrigasyonu, tıkalı foley sondası, rektal/kolonoskopi uyarısı, doğum kontraksiyonu veya yetersiz anestezi derinliği (Otonomik Hiperrefleksi!)',
      'Akut T1–T4+ SCI’da derin trakeal aspirasyon, laringoskopi veya hipoksi (Vagal Asistoli!)',
    ],
    recognition: [
      'OTONOMİK HİPERREFLEKSİ (AD): Ani SKB > 160–240 mmHg (veya bazalden +20–40 mmHg artış!), refleks bradikardi (bazen aritmi/AF), lezyon üstünde flushing/terleme/burun tıkanıklığı/zonklayıcı baş ağrısı, lezyon altında soğuk soluk cilt ve piloereksiyon!',
      'VAGAL ASİSTOLİ: Akut T1–T4+ hastada trakeal aspirasyon/entübasyon anında HR’nin saniyeler içinde < 30/dk’ya düşmesi veya asistoli!',
    ],
    immediateSteps: [
      '1. OTONOMİK HİPERREFLEKSİ KRİZİ İSE — UYARANI KES & BAŞI YÜKSELT: Cerrahi işlemi (sistoskopi/irrigasyon/pelvik traksiyon) DERHAL durdur, tıkalı foley sondasını kontrol et/mesaneyi yavaşça boşalt ve sıkı giysi/kemerleri gevşet! Mümkünse hastayı OTURUR veya BAŞ 30–45° YUKARI (reverse Trendelenburg) pozisyona al (alt ekstremitede kan göllenmesi TA’yı hızla düşürür!).',
      '2. ANESTEZİYİ DERİNLEŞTİR & HIZLI VAZODİLATÖR BAŞLA (SAF β-BLOKER ✕!): Genel anestezide volatil/Propofol derinliğini hızla artır; epidural kateter varsa top-up yap! TA hâlâ > 150–160 mmHg ise hızlı, kısa etkili IV vazodilatör başlat: IV NİKARDİPİN (5–15 mg/saat) VEYA IV NİTROGLİSERİN (10–200 µg/dk) VEYA SL Nitrogliserin / Nitropruzid! SAF β-BLOKER (Metoprolol/Esmolol) TEK BAŞINA KULLANMA (bradikardiyi ve α vazokonstriksiyonu kötüleştirir!).',
      '3. AKUT T1–T4+ VAGAL ASİSTOLİ / DERİN BRADİKARDİ İSE: Aspirasyonu/laringoskopiyi DERHAL durdur, %100 O₂ ile ventile et, IV ATROPİN (0,5–1 mg — gerekirse tekrarla!) veya Glikopirolat ver; yanıt yetersizse derhal IV ADRENALİN / İzoproterenol ve KPR + transkütan pacing başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Vagal Asistoli Protokolünü Aç',
  },
  quickChecklist: [
    'Yaralanma zamanı (> 24–48 saatte Süksinilkolin MUTLAK ✕!), anatomik seviye (C3–C5 diyafram · T1–T4 vagal · T6+ AD!), bazal TA ve intratekal Baklofen/eski füzyon öyküsü doğrulandı',
    'T6+ kronik SCI’da anestezisiz işlem dışlandı; spinal/epidural (en etkili AD koruması!) veya derin genel anestezi + invaziv arter + IV Nikardipin/Nitrogliserin hazırlandı (saf β-bloker ✕!)',
    'Akut T1–T4+ nörojenik şokta MILS hava yolu, aspirasyon öncesi %100 O₂ + çekili Atropin ve Noradrenalinle ilk 7 gün MAP 85–90 mmHg hedefi kuruldu',
    'Lateks-free ortam, sürekli ısı probu (poikilotermi 36,2–37,0 °C!), sağlam üst ekstremiteden kantitatif TOF + Sugammadeks ve osteoporotik ekstremite/bası koruması sağlandı',
    'Foley sondasının açık olduğu (PACU’da mesane distansiyonu = AD!) teyit edildi, oral/intratekal Baklofen ve VTE profilaksisi kesintisiz planlandı',
  ],
  contextualLinks: [
    {
      label: 'Travmatik Beyin Hasarı — TBH (Çoklu Travma, Servikal MILS & Perfüzyon Koruması)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'Multipl Skleroz — MS (İntratekal Baklofen Yoksunluğu & Üst Motor Nöron Sch Yasağı)',
      href: '#arac=comorbidities&sub=multiple-sclerosis',
      badge: 'Nöroloji',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (SCI Yüksek DVT / PE Riski & ASRA Profilaksi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Guillain-Barré Sendromu — GBS (Otonomik Labilite, Vagal Asistoli & Sch Yasağı)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Nöroloji',
    },
    {
      label: 'İntraoperatif Bradikardi Acil Protokolü (Akut T1–T4+ Vagal Asistoli Kurtarma)',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hava Yolu Kriz Protokolü (Servikal İnstabilite / MILS & Zor Entübasyon)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (Akut Nörojenik Şok & MAP 85–90 mmHg Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Akut Otonomik Hiperrefleksi Hipertansiyon Kurtarma)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz Güvenli RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Sağlam Koldan TOF ≥ 0,95 Tam Solunum Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the Management of Acute Cervical Spine and Spinal Cord Injuries (AANS/CNS Joint Section). Neurosurgery. 2013;60(Suppl 1):82–91 & Kwon BK, et al. AO Spine / Praxis 2024 Hemodynamic Management Guideline.',
      type: 'guideline',
      note: 'Akut SCI’da ilk 7 günde MAP 85–90 mmHg kord perfüzyon hedefi, MILS hava yolu güvenliği ve nörojenik şok vazopressör yönetimi.',
    },
    {
      citation:
        'Krassioukov A, Linsenmeyer TA, Beck LA, et al. Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions: Paralyzed Veterans of America (PVA) Clinical Practice Guideline. Top Spinal Cord Inj Rehabil. 2021;27(2):225–290.',
      type: 'guideline',
      note: 'T6+ kronik SCI’da otonomik hiperrefleksi tanı eşiği (+20–40 mmHg), uyaran kaldırma, baş elevasyonu ve hızlı vazodilatör protokolü.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Chestnut DH, et al. Chestnut’s Obstetric Anesthesia (6th Ed.) — Spinal Cord Injury.',
      type: 'textbook',
      note: '> 24–48 saat Süksinilkolin hiperkalemisi, supin vs oturur diyafram mekaniği, poikilotermi, intratekal Baklofen, lateks/osteoporoz ve doğumda erken epidural analjezi.',
    },
  ],
};
