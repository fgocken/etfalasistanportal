import { ComorbidityDefinition } from '../../types/comorbidities';

export const aorticDissection: ComorbidityDefinition = {
  id: 'aortic-dissection',
  name: 'Aort Diseksiyonu (Kronik Tip B, Opere Tip A / TEVAR Sonrası & Akut Stabilizasyon — Non-Aortik Cerrahi)',
  englishName:
    'Aortic Dissection (Chronic Type B, Post-Repair Type A / TEVAR & Acute Stabilization — Non-Aortic Surgery) — Phase-Based Deferral, Highest-Pressure Limb BP/Arterial Line, Anti-Impulse (HR < 60 → SBP 100–120) vs Malperfusion Window & Residual False Lumen',
  shortCode: 'Aort Diseksiyonu (Tip A/B)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['norolojik_noromuskuler'],
  isOrphan: false,
  aliases: [
    'Aort Diseksiyonu',
    'Aortic Dissection',
    'Akut Aort Sendromu',
    'Acute Aortic Syndrome',
    'Stanford Tip A',
    'Stanford Tip B',
    'Kronik Tip B Diseksiyon',
    'Opere Tip A Diseksiyon',
    'Bentall Sonrası',
    'İntramural Hematom',
    'IMH',
    'Penetran Aortik Ülser',
    'PAU',
    'Anti-İmpuls Tedavisi',
    'Yalancı Lümen',
    'Malperfüzyon Sendromu',
  ],
  tags: [
    { label: 'Akut (< 14 Gün) & Subakut (15–90 Gün): Elektif Non-Aortik Cerrahi MUTLAK KONTRENDİKE!', tone: 'rose' },
    { label: 'Anti-İmpuls: ÖNCE Hız (KH 60–70 Esmolol), SONRA SKB (< 120–130) · β-Blokersiz Vazodilatör ✕!', tone: 'amber' },
    { label: 'Daima YÜKSEK Basıncı Veren Koldan NIBP / Arter Hattı! (Yalancı Lümen & Sol Subklavyen Tuzağı!)', tone: 'indigo' },
    { label: 'Çift Sınır: SKB > 130 (Rüptür) & MAP < 70 (Spinal/Renal Malperfüzyon) ✕ · ESC 2024 Aort', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2024 Aort Kılavuzu · ACC/AHA 2022 Aort Kılavuzu · IRAD Verileri · ESC 2022 NCS · Stoelting’s 8e',
  summary:
    'Bu monograf, (A) daha önce cerrahi olarak onarılmış Stanford Tip A (ör. Bentall / David / ark grefti — hastaların > %60–70’inde inen aortta rezidüel diseksiyon flebi kalır!) veya medikal/TEVAR ile izlenen Kronik Stanford Tip B Aort Diseksiyonlu bir hastanın BAŞKA BİR NON-AORTİK CERRAHİYE gelmesi durumunda komorbidite yönetimini ve (B) pre-op/ameliyathanede beklenmedik Akut Aort Diseksiyonu (veya İntramural Hematom / Penetran Aortik Ülser) yakalandığında ilk 5 dakika anti-impuls stabilizasyonunu kapsar. Non-aortik cerrahide beş temel ilke hayat kurtarır: (1) Zamanlama — akut (≤ 14 gün) ve subakut (15–90 gün) fazda her türlü elektif non-aortik cerrahi MUTLAK ertelenir (stabil kronik faz > 90 gün + güncel BT anjiyo şart!); (2) Doğru ekstremite seçimi — iki kol arasında > 20 mmHg basınç farkı olabilir (yalancı lümen / subklavyen tutulumu veya TEVAR’da kapatılmış sol subklavyen) → NIBP ve arter hattı DAİMA EN YÜKSEK BASINCI VEREN KOLDAN alınır; (3) Çift taraflı dar tansiyon penceresi — üst sınırda ani SKB > 130–140 piki ve taşikardi (dP/dt ↑) yalancı lümeni genişletip rüptür yapar, alt sınırda ise derin hipotansiyon (MAP < 70 mmHg) rezidüel yalancı lümenden beslenen böbrek/bağırsak veya TEVAR sonrası spinal kordda akut malperfüzyon/parapleji yaratır; (4) Hayat boyu β-bloker devamı ve anti-impuls kuralı (ÖNCE Esmolol ile hız, SONRA Nikardipin ile tansiyon — ASLA β-blokersiz vazodilatör!); (5) Mekanik Bentall kapağı antikoagülasyonu (Warfarin), rezidüel aort yetmezliği ve Marfan/Loeys-Dietz bağ dokusu taramasıdır.',
  redFlagBanner: {
    title: 'AORT DİSEKSİYONU 5 MUTLAK KURALI — AKUT/SUBAKUT ERTELEME, ÖNCE HIZ SONRA SKB, DOĞRU KOL SEÇİMİ, DAR MAP PENCERESİ VE TAMPONADDA İĞNE YASAĞI',
    message:
      '1) AKUT (≤ 14 GÜN) VE SUBAKUT (15–90 GÜN) AORT DİSEKSİYONUNDA TÜM ELEKTİF NON-AORTİK CERRAHİLER MUTLAK KONTRENDİKEDİR! KRONİK FAZDA (> 90 GÜN) GÜNCEL BT ANJİYO STABİL OLMADAN ALINMAZ! 2) ANTİ-İMPULS KURALI: ASLA BETA-BLOKER VERMEDEN TEK BAŞINA VAZODİLATÖR (NİTROPRUSİD / NİKARDİPİN / HİDRALAZİN) VERME — REFLEKS TAŞİKARDİ (dP/dt ↑) YIRTIĞI BÜYÜTÜR! ÖNCE IV ESMOLOL (KH 60–70/DK), SONRA SKB KONTROLÜ (< 120–130 mmHg)! 3) İKİ KOLDAN TANSİYON ÖLÇ — DAİMA EN YÜKSEK BASINCI VEREN KOLDAN NIBP VE ARTER HATTI AL (SOL SUBKLAVYEN TUTULUMU / TEVAR’DA SOL KOLDAN ÖLÇMEK GERÇEK HİPERTANSİYONU GİZLEYİP RÜPTÜR YAPAR)! 4) KRONİK TİP B / REZİDÜEL FLEPLİ HASTADA NE SKB > 130–140 PİKİ (RÜPTÜR) NE MAP < 70 mmHg DÜŞÜŞÜ (SPİNAL PARAPLEJİ & RENAL/MEZENTERİK MALPERFÜZYON!) KABUL EDİLEBİLİR! 5) AKUT TİP A DİSEKSİYON + TAMPONADDA AGRESİF PERİKARDİYOSENTEZ ÖLÜMCÜL AORT RÜPTÜRÜ YAPAR — DOĞRUDAN ACİL KVC!',
  },
  cockpitHighlights: [
    {
      label: 'Faz & Erteleme Kuralı',
      value: '≤ 90 Gün ✕ · > 90 Gün BT Şart',
      detail: 'Akut (≤ 14 g) & Subakut (15–90 g): elektif MUTLAK ertele! Kronik (> 90 g) stabil BT + SKB < 120–130 ile önlemlerle devam.',
      tone: 'rose',
    },
    {
      label: 'Anti-İmpuls Sırası',
      value: '1) KH 60–70 → 2) SKB 105–125',
      detail: 'ÖNCE Esmolol (dP/dt ↓), SONRA Nikardipin! β-blokersiz vazodilatör refleks taşikardiyle flebi yırtar; Ketamin ✕!',
      tone: 'amber',
    },
    {
      label: 'Doğru Kol & Dar MAP',
      value: 'Yüksek Kol · MAP 70–85 Koru!',
      detail: 'İki koldan ölç (> 20 mmHg fark?); daima yüksek koldan arter hattı! MAP < 70 = renal/mezenterik/spinal malperfüzyon!',
      tone: 'indigo',
    },
    {
      label: 'Opere Tip A Kontrolleri',
      value: 'Bentall INR · Rezidüel Flep · AY',
      detail: 'Opere Tip A’nın > %60’ında inen aortta rezidüel flep kalır (= kronik Tip B gibi yönet!) · Mekanik kapak Warfarin & AY tara!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İntimal Yırtık, Gerçek vs Yalancı Lümen ve dP/dt Fiziği: Aort intimasındaki yırtıktan yüksek basınçlı kan media tabakasına girerek aort duvarını boylamasına ikiye ayırır (gerçek lümen vs yalancı lümen). Yırtığın ilerlemesini ve dış duvarın rüptürünü belirleyen iki ana fiziksel kuvvet vardır: (1) Sistolik pik basınç (SKB) ve (2) Sol ventrikül ejeksiyon hızı / nabız dalgasının dikliği (dP/dt). Bu yüzden aort diseksiyonu tedavisinin bir numaralı kuralı kan basıncından bile önce kalp hızını ve kontraktiliteyi (β-bloker!) baskılamaktır.',
    'ESC 2024 Zaman Fazları (Neden 90 Gün Kritik Sınırdır?): Hiperakut (< 24 sa), Akut (1–14 gün — en yüksek rüptür ve malperfüzyon mortalitesi), Subakut (15–90 gün — intimal flep hâlâ ince, hareketli ve yeniden şekillenme/yırtılma riski yüksek!), Kronik (> 90 gün — intimal flep kalınlaşıp fibrotik/stabil hale gelir). Bu nedenle elektif non-aortik cerrahi için kronik stabil faz (> 90 gün) beklenir.',
    'Opere Tip A Diseksiyon Hastasındaki Gizli Gerçek — “Rezidüel Kronik Tip B”: Acil Tip A onarımı (çıkan aort grefti / Bentall / David) hayatı kurtarır ancak hastaların %60–80’inde arkus ve inen torakoabdominal aortta rezidüel diseksiyon flebi ve açık yalancı lümen kalır! Dolayısıyla yıllar sonra kolesistektomi veya ortopedi ameliyatına gelen "opere Tip A" hastası hâlâ kronik Tip B diseksiyon hastası gibi (hayat boyu β-bloker, dar SKB/MAP penceresi, doğru kol ölçümü!) yönetilmelidir.',
    'Malperfüzyon & Yalancı Basınç Ölçümü Fiziği: Diseksiyon flebi brakiyosefalik, sol subklavyen, karotis, renal, çölyak/mezenterik veya interkostal arter ağızlarını dinamik veya statik olarak daraltabilir. (1) Subklavyen tutulumu olan koldan (veya sol subklavyeni kapatılmış TEVAR’da sol koldan!) tansiyon ölçmek 30–50 mmHg yalancı düşük değer verir → anestezist vazopresör verip gerçek aort basıncını 200 mmHg’ye çıkararak rüptür yapabilir! (2) Öte yandan daralmış renal/mezenterik/spinal dallar nedeniyle gerçek MAP < 70 mmHg’ye düşerse sessiz ABH, bağırsak iskemisi veya parapleji gelişir!',
    'Akut Aort Sendromu Ailesi (İMH & PAÜ): İntramural Hematom (İMH — intimal yırtık olmadan media içi vasa vasorum kanaması) ve Penetran Aortik Ülser (PAÜ — aterosklerotik plağın mediaya delinmesi) tıpkı klasik diseksiyon gibi Tip A / Tip B olarak sınıflandırılır ve birebir aynı anti-impuls ve zamanlama kurallarıyla yönetilir.',
  ],
  severityClassification: {
    title: 'Aort Diseksiyonu Faz ve Öyküsüne Göre Non-Aortik Cerrahi Karar Matrisi',
    rows: [
      {
        stage: 'Akut (≤ 14 Gün) veya Subakut (15–90 Gün) Tip A / Tip B Diseksiyon (veya İMH / PAÜ)',
        criteria:
          'İnce, kırılgan intimal flep; yüksek rüptür, geriye yayılım (tamponad/AY/Mİ) ve dinamik malperfüzyon riski.',
        anestheticImplication:
          'TÜM ELEKTİF NON-AORTİK CERRAHİLER MUTLAK KONTRENDİKE! Hayat kurtarıcı acil non-aortik cerrahi kaçınılmazsa KVC konseyi, invaziv arter hattı (yüksek kol), Esmolol + Nikardipin ile sıkı anti-impuls (KH < 60–65, SKB 100–120) ve YBÜ zorunlu!',
      },
      {
        stage: 'Kronik Stabil Tip B Diseksiyon (> 90 Gün · Medikal Takip veya TEVAR Sonrası)',
        criteria:
          'Son 6–12 ay BT anjiyoda toplam aort çapı < 5,5 cm, hızlı genişleme yok, yeni ağrı/malperfüzyon yok, ev tansiyonu < 120–130/80 mmHg.',
        anestheticImplication:
          'Elektif non-aortik cerrahiye önlemlerle alınabilir. Yüksek basıncı veren koldan NIBP/arter hattı, β-bloker devamı, dar pencere (SKB 105–130 · MAP 70–85 · KH 60–70), TEVAR varsa spinal koruma (MAP ≥ 75–85, Hb ≥ 9–10) ve post-op bacak motor/renal takibi!',
      },
      {
        stage: 'Opere Stanford Tip A Sonrası Stabil Hasta (Bentall / David / Çıkan Aort Grefti)',
        criteria:
          'Çıkan aort onarılmış; mekanik kapak (Bentall → Warfarin!) veya rezidüel AY olabilir; > %60–80 hastada distal inen aortta rezidüel diseksiyon flebi mevcut!',
        anestheticImplication:
          'Mekanik kapak Warfarin/bridging (ASRA!), güncel TTE (kapak/AY/LVEF), güncel BT anjiyo (distal rezidüel flep çapı!), greft enfeksiyonu profilaksisi ve kronik Tip B ile aynı anti-impuls/yüksek-kol tansiyon yönetimi!',
      },
      {
        stage: 'Komplike / Progrese Kronik Diseksiyon (Çap ≥ 5,5 cm · Yeni Ağrı · Organ Malperfüzyonu · Kontrolsüz HT)',
        criteria:
          'Yalancı lümende anevrizmal büyüme (≥ 5,5 cm), yeni sırt/göğüs ağrısı, yükselen kreatinin/laktat, yeni bacak kladikasyosu veya SKB > 140–150.',
        anestheticImplication:
          'ELEKTİF NON-AORTİK CERRAHİYİ MUTLAK ERTELE → Önce acil KVC/endovasküler değerlendirme ve yoğun antihipertansif optimizasyon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut (≤ 14 Gün) ve Subakut (15–90 Gün) Fazda Elektif Non-Aortik Cerrahi Mutlak Yasaktır!',
      content:
        'İlk 90 gün içinde intimal flep mekanik olarak kırılgandır ve perioperatif hemodinamik dalgalanmalarda rüptür veya malperfüzyon riski son derece yüksektir. Elektif non-aortik cerrahi yalnızca > 90 günlük stabil kronik fazda, güncel BT anjiyo (çap < 5,5 cm, büyüme yok) ve kontrollü tansiyon (SKB < 120–130) doğrulanınca planlanır.',
    },
    {
      number: 2,
      title: 'Anti-İmpuls Kuralı: ÖNCE Hızı Baskıla (KH 60–70/dk), SONRA Tansiyonu Düşür — ASLA β-Blokersiz Vazodilatör!',
      content:
        'Aort duvarını yırtan ana kuvvet kalp hızı ve ejeksiyon hızıdır (dP/dt). Kronik β-bloker ameliyat sabahı KESİNLİKLE verilir! İntraoperatif SKB yükselirse önce IV Esmolol (veya Labetalol) ile kalp hızı 60–70/dk’ya çekilir, ardından gerekiyorsa IV Nikardipin/Nitrogliserin eklenir. β-blokersiz tek başına vazodilatör refleks taşikardiyle flebi büyütür!',
    },
    {
      number: 3,
      title: 'Daima İki Koldan Ölç & En Yüksek Basıncı Veren Koldan NIBP / Arter Hattı Al!',
      content:
        'Subklavyen/brakiyosefalik diseksiyon tutulumu veya TEVAR sırasında sol subklavyen arterin kapatılması nedeniyle iki kol arasında 20–50 mmHg fark olabilir. Düşük basınçlı koldan takip yapmak gerçek merkezi aort hipertansiyonunu gizleyerek gereksiz vazopresör verilmesine ve rüptüre yol açar! Pre-op iki kol (gerekirse bacak) ölçümü yapılıp daima en yüksek basıncı veren kol seçilir.',
    },
    {
      number: 4,
      title: 'Çift Taraflı Dar Tansiyon Penceresi: SKB > 130–140 (Rüptür) ve MAP < 70 (Malperfüzyon/Parapleji) İkisi de Yasak!',
      content:
        'Kronik Tip B veya rezidüel flepli opere Tip A hastasında kan basıncı çok dar bir koridorda (SKB 105–125/130 mmHg, MAP 70–85 mmHg) tutulmalıdır. Ani SKB pikleri yalancı lümeni zorlarken; agresif hipotansiyon (MAP < 65–70) rezidüel daralmış renal/mezenterik arterlerde iskemiye ve özellikle TEVAR sonrası hastada gecikmiş paraplejiye yol açar!',
    },
    {
      number: 5,
      title: 'Opere Tip A Hastasında 4 Gizli Kontrol: Rezidüel Distal Flep · Mekanik Bentall Warfarini · Aort Yetmezliği · Marfan!',
      content:
        'Opere Tip A hastası "iyileşmiş" sayılmaz: (1) > %60–70’inde inen aortta rezidüel diseksiyon vardır (güncel BT gör!), (2) Mekanik Bentall kapağı varsa ömür boyu Warfarin (INR 2,0–3,0) + köprüleme/ASRA gerekir, (3) Kapak koruyucu onarımda (David/Yacoub) güncel TTE ile rezidüel Aort Yetmezliği kontrol edilir, (4) Genç/aile öykülü hastada Marfan/Loeys-Dietz/vEDS (zor hava yolu, dural ektazi, spontan pnömotoraks, doku kırılganlığı!) taranır.',
    },
    {
      number: 6,
      title: 'Akut Diseksiyon Şüphesinde Tamponad Varsa Perikardiyosentez YAPMA & Antikoagülan/Trombolitik VERME!',
      content:
        'Pre-op veya post-op dönemde ani yırtıcı göğüs-sırt ağrısı + ST değişikliği (sağ koroner ağzı diseksiyonu!) geliştiğinde bunu STEMI sanıp Heparin/DAPT/trombolitik vermek ölümcüldür! Tip A diseksiyona bağlı hemoperikardiyum/tamponadda da agresif perikardiyosentez kan basıncını fırlatıp fatal aort rüptürü yapar — hasta saniyeler içinde acil KVC ameliyathanesine gider!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı (1. Öncelik — dP/dt)',
      direction: 'down',
      target: 'Kronik/Opere: 60–70/dk · Akut Stabilizasyonda: < 60/dk (ÖNCE β-bloker!)',
      rationale: 'Ventriküler ejeksiyon hızını (dP/dt) ve aort intimal flebine vuran kesme kuvvetini azaltmanın en güçlü yoludur.',
    },
    {
      parameter: 'Sistolik Kan Basıncı (Üst Sınır — Rüptür Koruması)',
      direction: 'down',
      target: 'Kronik/Opere: SKB 105–125 (maks < 130) mmHg · Akut Stabilizasyonda: SKB 100–120 mmHg (YÜKSEK koldan!)',
      rationale: 'Ani SKB > 130–140 pikleri (laringoskopi, ağrı, ekstübasyon) kronik yalancı lümende rüptür veya yeni yırtık tetikler.',
    },
    {
      parameter: 'Ortalama Arter Basıncı — MAP (Alt Sınır — Malperfüzyon Koruması!)',
      direction: 'stable',
      target: 'MAP 70–85 mmHg (TEVAR / spinal risk varsa 75–85 mmHg · < 65–70 mmHg KESİN ÖNLE!)',
      rationale: 'Rezidüel yalancı lümenden beslenen böbrek, bağırsak ve spinal kord derin hipotansiyonda hızla iskemik hasara girer.',
    },
    {
      parameter: 'Organ Perfüzyonu & İdrar Çıkışı',
      direction: 'stable',
      target: 'İdrar çıkışı ≥ 0,5 mL/kg/sa · Laktat normal · Hb ≥ 9 g/dL (TEVAR’da 9–10 g/dL)',
      rationale: 'Oligüri veya yükselen laktat kronik diseksiyonlu hastada sessiz renal/mezenterik malperfüzyonun en erken habercisidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Beta-Blokersiz Tek Başına Vazodilatörler (Sodyum Nitroprussid, Hidralazin, Tek Başına Nikardipin)',
        detail: 'Baroreseptör aracılı refleks taşikardi ve miyokart kontraktilite (dP/dt) artışıyla diseksiyon flebini ve rüptür riskini şiddetle artırır!',
        alternative: 'DAİMA önce IV Esmolol (veya Labetalol) ile kalp hızını 60–70/dk’ya çek, ancak sonra gerekirse Nikardipin/Nitrogliserin ekle',
      },
      {
        agent: 'Ketamin, Yüksek Doz Efedrin, Desfluran (Hızlı Konsantrasyon Artışı) & Kokain/Sempatomimetikler',
        detail: 'Ani katekolamin deşarjı, taşikardi ve SKB sıçramasıyla aort duvar stresini tehlikeli biçimde artırır.',
        alternative: 'Fentanil/Remifentanil + yavaş titre Propofol/Etomidat + Sevofluran; hipotansiyonda taşikardi yapmayan Fenilefrin veya düşük doz Noradrenalin',
      },
      {
        agent: 'Trombolitikler & Akut Diseksiyon Dışlanmadan Antikoagülan/DAPT (Göğüs Ağrısı + ST Değişikliğinde!)',
        detail: 'Sağ koroner ostium tutulumu olan akut Tip A diseksiyonu STEMI taklit edebilir; trombolitik veya tam antikoagülasyon masif hemoperikardiyum ve aort rüptürüyle ölüme yol açar!',
        alternative: 'Yırtıcı ağrı, kollar arası tansiyon farkı veya yeni AY üfürümü varsa önce acil TTE/TEE/BT anjiyo ile diseksiyonu dışla',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak)',
        detail: 'Kronik diseksiyon hastasında sık eşlik eden renal arter darlığı/KBH’de ABH’yi tetikler, kan basıncını yükseltir ve Bentall Warfariniyle kanama riskini artırır.',
        alternative: 'Parasetamol + dikkatli opioid + uygun vakada periferik sinir bloğu',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Blok (Spinal / Epidural) — Kronik Diseksiyon / TEVAR / Bentall / Marfan’da!',
        detail: 'Dört ayrı tuzak: (1) Mekanik Bentall Warfarini (ASRA!), (2) Ani spinal hipotansiyonun kronik malperfüzyon/TEVAR spinal iskemisini tetiklemesi, (3) Marfan hastasında dural ektazi nedeniyle yetersiz/yamalı spinal blok ve BOS kaçağı!',
        alternative: 'Koagülasyon/ASRA doğrulaması + periferik sinir bloğu veya kontrollü arter-hatlı dengeli GA (rejyonal seçilirse profilaktik Fenilefrin ile MAP ≥ 75!)',
      },
      {
        agent: 'Yüksek Basınçlı Laparoskopi (CO₂ Pnömoperitonyumu)',
        detail: 'Hiperkapni ve intraabdominal basınç artışı SVR/SKB piki ve aynı zamanda renal/splanknik venöz akım azalması yapar.',
        alternative: 'Düşük basınçlı pnömoperitonyum (< 10–12 mmHg), normokapni ve arter hattıyla anlık SKB/MAP yönetimi',
      },
    ],
    preferred: [
      {
        agent: 'Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk infüzyon)',
        detail: 'Ultra-kısa etkili selektif β₁-bloker; aort diseksiyonunda dP/dt ve kalp hızı kontrolünün (60–70/dk) bir numaralı altın standart ajanıdır.',
      },
      {
        agent: 'Nikardipin (5–15 mg/sa IV — Esmolol Sonrası 2. Adım!)',
        detail: 'Kalp hızı β-blokerle kontrol edildikten sonra SKB’yi 105–125 mmHg bandında milimetrik tutan, koroner/serebral akımı koruyan seçici vazodilatördür.',
      },
      {
        agent: 'Remifentanil / Fentanil + IV Lidokain + Düşük-Orta MAK Sevofluran',
        detail: 'Laringoskopi, cerrahi insizyon ve ekstübasyonda sempatik taşikardi/hipertansiyon piklerini tamamen önler.',
      },
      {
        agent: 'Fenilefrin / Düşük Doz Noradrenalin (Yalnızca MAP < 70 mmHg Malperfüzyon Korumasında)',
        detail: 'Taşikardi (dP/dt ↑) yaratmadan spinal ve renal perfüzyon basıncını 70–85 mmHg koridoruna geri taşır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler (Metoprolol, Bisoprolol, Karvedilol, Labetalol — Hayat Boyu Temel Tedavi!)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAK DEVAM',
        timing: 'Asla kesilmez; oral alınamıyorsa post-op IV Esmolol/Metoprolol ile kesintisiz köprülenir',
        rationale: 'Rebound taşikardi ve dP/dt artışı kronik diseksiyonda yalancı lümen rüptürünün en tehlikeli tetikleyicisidir.',
      },
      {
        drugClass: 'Diğer Antihipertansifler (Kalsiyum Kanal Blokerleri / ARB — Örn. Marfan’da Losartan)',
        action: 'individualize',
        actionLabel: 'KKB DEVAM · ARB/ACEi HİPOTANSİYON RİSKİNE GÖRE',
        timing: 'Amlodipin/Nifedipin genellikle devam; ACEi/ARB özellikle TEVAR/majör kanamalı cerrahide indüksiyon hipotansiyonu açısından bireyselleştirilir',
        rationale: 'Hem hipertansif pikten hem de malperfüzyon hipotansiyonundan korunmak esastır.',
      },
      {
        drugClass: 'Warfarin (Opere Tip A Mekanik Bentall Aort Kapağı İçin)',
        action: 'individualize',
        actionLabel: 'MEKANİK AORT KAPAĞI KILAVUZUNA GÖRE KÖPRÜLE / YÖNET',
        timing: 'Düşük kanamalı işlemde INR 2,0–2,5 ile devam; majör cerrahide 5 gün önce kes + yüksek tromboz riskinde DMAH/UFH köprülemesi (ASRA)',
        rationale: 'Mekanik aort kapağı trombozu ile perioperatif kanama dengesi kardiyolojiyle kurulur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hiperakut (< 24 sa), Akut (1–14 Gün) veya Subakut (15–90 Gün) Aort Diseksiyonu (Tip A / Tip B / İMH / PAÜ)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-AORTİK CERRAHİLERİ MUTLAK ERTELE (≥ 90 GÜN!)',
      detail: 'İlk 90 günde intimal flep kırılgandır ve perioperatif rüptür/malperfüzyon riski çok yüksektir; yalnızca hayat kurtarıcı acil cerrahi KVC konseyiyle değerlendirilir.',
    },
    {
      condition: 'Kronik Diseksiyonda Yeni Göğüs/Sırt Ağrısı, Aort Çapı ≥ 5,5 cm, Hızlı Büyüme (> 0,5 cm/yıl) veya Kontrolsüz HT (SKB > 140–150)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Acil BT Anjiyografi & KVC / Antihipertansif Optimizasyon',
      detail: 'Progrese kronik diseksiyon veya yaklaşan rüptür dışlanmadan ve SKB < 120–130 sağlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil Kronik Faz (> 90 Gün) Tip B veya Sorunsuz Opere Tip A / TEVAR (Güncel BT Stabil, SKB < 130, Malperfüzyon Yok)',
      decision: 'proceed',
      decisionLabel: 'ÖNLEMLERLE DEVAM (Yüksek Kol Arter Hattı · KH 60–70 · SKB 105–125 · MAP ≥ 70)',
      detail: 'β-bloker devamı, çift taraflı dar tansiyon kontrolü, Bentall antikoagülasyon/antibiyotik planı ve orta-majör cerrahide YBÜ takibiyle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Diseksiyon tipi (Tip A vs Tip B; İMH/PAÜ), başlangıç tarihi (> 90 gün mü?), geçirilen aort cerrahisi/TEVAR (Bentall mekanik kapak? Sol subklavyen kapatılmış mı?) ve rezidüel distal flep durumu epikrizden netleştirilir.',
        'HER İKİ KOLDAN (ve gerekirse bacaktan) KAN BASINCI ÖLÇÜMÜ ZORUNLUDUR: > 20 mmHg fark varsa yüksek basıncı veren ekstremite anestezi kağıdına büyük harfle işaretlenir!',
        'Yeni göğüs/sırt ağrısı, bacak kladikasyosu/güçsüzlüğü, oligüri, rezidüel aort yetmezliği üfürümü ve bağ dokusu bulguları (Marfan/Loeys-Dietz: uzun ekstremite, pektus, yüksek damak, lens ektopisi!) muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel BT Anjiyografi (son 6–12 ay): Gerçek/yalancı lümen durumu, maksimum çap (< 5,5 cm?), dalların (karotis, subklavyen, renal, mezenterik) hangi lümenden beslendiği!',
        'Transtorasik EKO (özellikle Opere Tip A’da): Aort kapağı/mekanik protez fonksiyonu, rezidüel aort yetmezliği, sol ventrikül hipertrofisi ve LVEF.',
        'Laboratuvar: Kreatinin/eGFR (renal arter tutulumu/kronik malperfüzyon!), karaciğer enzimleri, laktat, tam kan sayımı (Hb ≥ 9–10 hedefi), INR/aPTT (Bentall Warfarini!) ve 12-derivasyon EKG.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / KVC ile son BT stabilitesi, hedef tansiyon aralığı ve mekanik Bentall kapağı varsa antikoagülasyon köprüleme planı kesinleştirilir.',
        'Sentetik aort grefti/mekanik kapak olan opere Tip A hastasında endokardit/greft enfeksiyonu antibiyotik profilaksisi planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Orta-majör cerrahide en öngörülebilir dar tansiyon kontrolü için invaziv arter hatlı dengeli genel anestezi (Esmolol + Nikardipin + Fenilefrin pompaları hazır) genellikle en güvenli yoldur.',
        'Periferik sinir bloğu uygunsa mükemmel bir seçenektir; nöroaksiyel blokta ise Bentall Warfarini (ASRA), ani hipotansiyon (malperfüzyon/TEVAR paraplejisi!) ve Marfan dural ektazisi açısından çok dikkatli karar verilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arter Hattı (EN YÜKSEK BASINCI VEREN KOLDAN — orta/majör her cerrahide ZORUNLU!): Hem laringoskopi SKB piklerini hem MAP < 70 düşüşlerini saniyeler içinde yakalamak için.',
        '5-Derivasyon EKG (DII + V5), idrar sondası (renal malperfüzyon takibi ≥ 0,5 mL/kg/sa!), normotermi ve gereğinde NIRS / yatak başı TEE erişimi.',
      ],
      airwayManagement: [
        'Laringoskopi sempatik yanıtını %100 baskıla: yeterli Fentanil/Remifentanil + IV Lidokain + gerekirse önceden Esmolol (0,5 mg/kg).',
        'Marfan/Loeys-Dietz eşlik ediyorsa yüksek damak, mikrognati ve servikal instabilite/eklem laksitesi nedeniyle nazik video laringoskopi ve boyun aşırı ekstansiyonundan kaçınma!',
      ],
      inductionAndMaintenance: [
        'Yavaş titre Propofol veya Etomidat + Fentanil/Remifentanil + Rokuronyum (Ketamin ve Efedrin’den kaçın!).',
        'İdamede Sevofluran/TIVA ile hedef koridor: KH 60–70/dk, SKB 105–125 mmHg, MAP 70–85 mmHg (TEVAR’da 75–85 mmHg). Yükselirse ÖNCE Esmolol, SONRA Nikardipin; düşerse Fenilefrin/düşük doz Noradrenalin!',
      ],
      ventilationFluidPosition: [
        'Normokapni (hiperkapni sempatik taşikardi/SKB piki yapar!), normoksi, normotermi ve dar övolemi; kanama hızla yerine konur (Hb ≥ 9–10 g/dL).',
        'Laparoskopide düşük karın içi basıncı (< 10–12 mmHg) ve ani derin Trendelenburg’dan kaçınma.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon öksürüğü ve ağrı kaynaklı hipertansif pik en riskli andır → düşük doz Remifentanil veya Esmolol + IV Lidokain + etkin analjeziyle pürüzsüz uyanma; uyanır uyanmaz 4 ekstremite motor/nabız kontrolü!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-majör cerrahi sonrası en az 24 saat YBÜ / HDU izlemi: sürekli invaziv arter basıncı (SKB < 120–130 & MAP ≥ 70–75), saatlik idrar çıkışı, laktat/kreatinin ve bacak motor muayenesi!',
        'Post-op yeni başlayan keskin göğüs/sırt/karın ağrısı, açıklanamayan oligüri/asidoz veya bacak güçsüzlüğü → DERHAL ACİL BT ANJİYOGRAFİ (akut rüptür / yeni malperfüzyon!).',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (Parasetamol + periferik blok + titre opioid — ağrı SKB’yi fırlatıp flebi zorlar!); NSAİİ’lerden kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral alım yoksa β-bloker kesinlikle aksatılmaz (IV Metoprolol / Esmolol köprüsü!). Bentall mekanik kapak antikoagülasyonu cerrahi hemostaz sağlanır sağlanmaz kardiyolojiyle yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'acute-dissection-first-5-minutes',
      title: 'Ameliyathanede / Pre-Op Alanda Beklenmedik Akut Aort Diseksiyonu Yakalanırsa — İlk 5 Dakika Stabilizasyonu',
      badge: 'Acil Stabilizasyon',
      tone: 'rose',
      items: [
        '1. Şüphelen & İki Koldan Ölç: Ani yırtıcı göğüs/sırt ağrısı + kollar arası > 20 mmHg fark + yeni diyastolik aort yetmezliği üfürümü veya fokal nörolojik/ekstremite defisiti → ACİL KVC + YATAK BAŞI TTE/TEE / BT ANJİYO!',
        '2. Güçlü IV Opioid Analjezisi (Fentanil / Morfin): Şiddetli ağrı endojen katekolamin fırtınasıyla SKB ve KH’yi patlatır → ağrıyı saniyeler içinde kes!',
        '3. ÖNCE HIZ (KH < 60/dk — IV Esmolol 0,5 mg/kg + 50–200 mcg/kg/dk veya Labetalol): Beta-bloker verilmeden ASLA tek başına vazodilatör başlama!',
        '4. SONRA TANSİYON (SKB 100–120 mmHg — IV Nikardipin 5–15 mg/sa): Hedef organ perfüzyonunu (bilinç/idrar) bozmayan en düşük güvenli SKB!',
        '5. İki Ölümcül Hata Yapma: (A) STEMI sanıp Heparin/DAPT/trombolitik VERME! (B) Tip A + Hemoperikardiyum/Tamponad varsa agresif perikardiyosentez YAPMA → doğrudan acil KVC ameliyathanesine taşı!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Kronik Diseksiyon Hastasında Perioperatif Ani Rüptür, Geriye Yayılım (Tip A / Tamponad) veya Akut Malperfüzyon Krizi',
    subtitle: 'İlk 60 Saniyede Anti-İmpuls / Acil TEE ve KVC Aktivasyonu',
    triggers: [
      'Şiddetli indüksiyon/ekstübasyon hipertansiyon piki (> 160–180 mmHg) veya β-bloker kesilmesi',
      'Derin uzamış hipotansiyon (MAP < 60–65 mmHg) sonrası renal/mezenterik/spinal malperfüzyon',
    ],
    recognition: [
      'Ani yırtıcı göğüs/sırt ağrısı (uyanık/PACU), ani şok + plevral/perikardiyal sıvı (TEE’de yeni hemotoraks/hemoperikardiyum veya yeni ağır aort yetmezliği!)',
      'Ani tek taraflı nabız kaybı, bacak paraplejisi (spinal iskemi!), anüri veya hızla yükselen laktat/metabolik asidoz (mezenterik malperfüzyon!)',
    ],
    immediateSteps: [
      '1. YARDIM + ACİL KVC + YATAK BAŞI TEE/BT ANJİYO AKTİVE ET: Devam eden non-aortik cerrahiyi durdur, FiO₂ 1,0 ver, iki geniş IV + kan ürünlerini hazırla!',
      '2. HİPERTANSİF İSE (Ağrı / İlerleyen Diseksiyon): Derhal IV Fentanil + IV Esmolol (hedef KH < 60/dk) → ardından IV Nikardipin (hedef SKB 100–120 mmHg) başlat!',
      '3. HİPOTANSİF / RÜPTÜR / TAMPONAD İSE: Tip A tamponadda agresif perikardiyosentez YAPMA! 1:1:1 MTP + permissive hypotension (SKB 80–90 mmHg) ile hastayı saniyeler içinde acil KVC ameliyathanesine taşı!',
      '4. SPİNAL / ORGAN MALPERFÜZYONU (Rüptürsüz Hipotansiyon Kaynaklı Parapleji/Oligüri): Acil BT/KVC ile dinamik flep tıkanıklığını değerlendirirken MAP’ı derhal 85–95 mmHg bandına (Noradrenalin/Fenilefrin + Hb ≥ 10) çıkar ve acil TEVAR / fenestrasyon / BOS drenajı organize et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=hemopericardium',
    portalEmergencyLabel: 'Hemoperikardiyum & Tip A Tamponad Protokolünü Aç',
  },
  quickChecklist: [
    'Diseksiyon fazı (> 90 gün stabil kronik faz mı?) ve güncel BT anjiyo (çap < 5,5 cm, yeni büyüme/malperfüzyon yok) doğrulandı',
    'Her iki koldan kan basıncı ölçüldü; EN YÜKSEK basıncı veren kol NIBP ve invaziv arter hattı için işaretlendi',
    'Kronik β-bloker ameliyat sabahı verildi; intra-op Esmolol (1. adım) + Nikardipin (2. adım) ve Fenilefrin/Noradrenalin hazırlandı',
    'Çift taraflı hedef koridor kuruldu: KH 60–70/dk · SKB 105–125 (maks < 130) · MAP 70–85 mmHg (TEVAR’da ≥ 75–85, Hb ≥ 9–10)',
    'Opere Tip A ise Bentall mekanik kapak Warfarini (ASRA/bridging), rezidüel AY (TTE), greft antibiyotik profilaksisi ve Marfan bulguları kontrol edildi',
    'Pürüzsüz ekstübasyon, uyanmada 4 ekstremite nabız/bacak motor muayenesi ve post-op YBÜ/HDU + saatlik idrar/laktat izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Aort Anevrizması (AAA / TAA & EVAR-TEVAR Sonrası Non-Aortik Cerrahi)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral Otoregülasyon & İnme Koruması)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Hemoperikardiyum (Tip A Diseksiyon Tamponadında İğne Yasağı & Acil KVC)',
      href: '#arac=comorbidities&sub=hemopericardium',
      badge: 'Acil · Perikard',
    },
    {
      label: 'Aort Yetmezliği (Tip A Diseksiyon İlişkili Akut / Rezidüel AY)',
      href: '#arac=comorbidities&sub=aortic-regurgitation',
      badge: 'Kapak',
    },
    {
      label: 'Protez Kalp Kapakları (Opere Tip A Bentall Mekanik Kapak & Warfarin)',
      href: '#arac=comorbidities&sub=prosthetic-heart-valves',
      badge: 'Antikoagülasyon',
    },
    {
      label: 'Hipertansiyon (Perioperatif Antihipertansif Yönetimi)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Esmolol Protokolü (Anti-İmpuls 1. Basamak — Önce KH < 60–70!)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Anti-İmpuls 2. Basamak — Esmolol Sonrası SKB!)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (Bentall Mekanik Kapak Köprüleme)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538-3700.',
      type: 'guideline',
      note: 'Akut (≤ 14 g) / subakut (15–90 g) / kronik (> 90 g) diseksiyon sınıflaması, anti-impuls (önce β-bloker KH < 60, sonra SKB 100–120), kronik Tip B takip/müdahale eşikleri ve opere Tip A rezidüel flep yönetimi.',
    },
    {
      citation:
        'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation / JACC. 2022.',
      type: 'guideline',
      note: 'Akut Aort Sendromları (diseksiyon, İMH, PAÜ), yüksek basınçlı koldan ölçüm kuralı, malperfüzyon sendromları ve uzun dönem β-bloker tedavisi.',
    },
    {
      citation:
        'Evangelista A, Isselbacher EM, Bossone E, et al. (IRAD Investigators). Insights From the International Registry of Acute Aortic Dissection: A 20-Year Experience of Collaborative Clinical Research. Circulation. 2018;137(17):1846-1860.',
      type: 'trial',
      note: 'Tip A/B diseksiyon sunum özellikleri, kollar arası tansiyon farkı, tamponad mortalitesi ve uzun dönem sağkalım verileri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Aortic Dissection.',
      type: 'textbook',
      note: 'Kronik/opere aort diseksiyonlu hastada non-aortik cerrahi anestezisi, dP/dt kontrolü, β-blokersiz vazodilatör yasağı ve spinal/renal perfüzyon dengesi.',
    },
  ],
};
