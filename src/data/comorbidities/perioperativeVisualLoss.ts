import { ComorbidityDefinition } from '../../types/comorbidities';

export const perioperativeVisualLoss: ComorbidityDefinition = {
  id: 'perioperative-visual-loss',
  name: 'Perioperatif Görme Kaybı (POVL) & Nöro-Oftalmolojik Koruma (ION · CRAO · Oftalmik Venöz Tıkanıklık · Kortikal Körlük)',
  englishName:
    'Perioperative Visual Loss (POVL) & High-Risk / Monocular Neuro-Ophthalmologic Protection — Ischemic Optic Neuropathy (AION / PION), Central Retinal Artery Occlusion (CRAO), Ophthalmic Venous Obstruction (CRVO / Venous Congestion) & Cortical Blindness (ASA 2019 POVL Practice Advisory)',
  shortCode: 'POVL · ION · CRAO · Kortikal',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: false,
  aliases: [
    'Perioperatif Görme Kaybı',
    'POVL',
    'Postoperative Visual Loss',
    'İskemik Optik Nöropati',
    'Ischemic Optic Neuropathy',
    'ION',
    'AION',
    'PION',
    'Santral Retinal Arter Oklüzyonu',
    'Retinal Artery Occlusion',
    'CRAO',
    'Oftalmik Venöz Obstrüksiyon',
    'Ophthalmic Venous Obstruction',
    'CRVO',
    'Kortikal Körlük',
    'Cortical Blindness',
    'Anton Sendromu',
    'Tek Gözlü Hasta',
    'Monoküler Hasta',
    'ASA POVL 2019',
  ],
  tags: [
    { label: 'Prone & Kardiyakta En Sık POVL = PION / AION · Kontrollü Hipotansiyon ✕ · Kristalloid + Kolloid (Albümin!) Dengesi!', tone: 'rose' },
    { label: 'CRAO = Dış Göz Basısı (Horseshoe Başlık ✕!) · Baş Kalp Seviyesinde / Üstünde Nötr + Her 15–20 dk Göz Kontrolü!', tone: 'amber' },
    { label: 'Oftalmik Venöz Tıkanıklık (Dik Trendelenburg / Prone / Yüksek PEEP) vs Kortikal Körlük (Pupil Refleksi NORMAL!)', tone: 'indigo' },
    { label: 'Monoküler / Eski ION Hastasında Tek Sağlam Gözü Koru · ASA POVL 2019 Advisory · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ASA POVL Practice Advisory (2019 Update) · POVL Study Group (Anesthesiology) · Stoelting’s 8e',
  summary:
    'Perioperatif Görme Kaybı (POVL), non-oküler cerrahilerde — özellikle uzun prone omurga cerrahisi (%0,03–0,2), kardiyak KPB cerrahisi (%0,06–0,1) ve dik Trendelenburg robotik pelvik cerrahilerde — nadir ancak çoğunlukla geri dönüşsüz olan yıkıcı bir nöro-oftalmolojik komplikasyondur. Bu monografi hem önceden tek gözünde görme kaybı (eski AION/PION, CRAO, CRVO, monoküler hasta) veya yüksek vasküler riski bulunan hastanın diğer sağlam gözünü koruma ilkelerini hem de POVL’un dört ana mekanizmasının yatak başı ayırıcı tanısını birleştirir: (1) İskemik Optik Nöropati (AION / PION): Prone omurga ve kardiyak cerrahide en sık nedendir — POVL Study Group’un 6 bağımsız risk faktörü erkek cinsiyet, obezite, Wilson çerçevesi kullanımı, uzun anestezi süresi (> 6 saat), büyük kan kaybı (> 1 L) ve kan dışı sıvılarda düşük kolloid oranıdır (PION’da erken fundus normal, AION’da soluk ödemli disk vardır; ayrıca > 50 yaşta Arteritik AION/Dev Hücreli Arterit dışlanmalıdır!); (2) Santral Retinal Arter Oklüzyonu (CRAO): Çoğunlukla prone pozisyonda horseshoe (at nalı) başlık kaynaklı doğrudan göz küresi basısı veya emboli sonucu tek taraflı tam körlük, RAPD (+) ve fundusta “kiraz kırmızısı leke” (cherry-red spot) ile ortaya çıkar; (3) Oftalmik Venöz Obstrüksiyon / CRVO: Baş-aşağı/prone/dik Trendelenburg pozisyon, boyun venöz basısı, yüksek PEEP ve aşırı kristalloidin yarattığı interstisyel/optik sinir kılıfı ödemiyle venöz drenaj tıkanır; (4) Kortikal Körlük: Bilateral oksipital lob iskemisi, emboli (hava/yağ/trombüs) veya PRES sonucu gelişir ve PUPİL IŞIK REFLEKSLERİNİN TAMAMEN KORUNMASIYLA ION/CRAO’dan ayrılır! ASA 2019 kılavuzuna göre PION’da kanıtlanmış post-op tedavi yoktur — tek etkili strateji sıfır göz basısı, başın kalp seviyesinde/üstünde nötr pozisyonu, kontrollü hipotansiyondan kaçınma, kristalloid + kolloid dengesi, seri Hb kontrolü ve yüksek riskli/monoküler hastada bilgilendirilmiş onam + gerekirse aşamalı (staged) cerrahidir.',
  redFlagBanner: {
    title: 'POVL & TEK GÖZLÜ HASTADA 5 MUTLAK KORUMA KURALI — HORSESHOE BAŞLIK / GÖZ BASISI YASAĞI, KONTROLLÜ HİPOTANSİYON YASAĞI, AŞIRI KRİSTALLOİD (KOLLOİD EKLE!), BAŞ YUKARI NÖTR POZİSYON VE PACU’DA PUPİL REFLEKSİYLE ACİL AYIRICI TANI',
    message:
      '1) SIFIR GÖZ BASISI (CRAO ÖNLEME): PRONE POZİSYONDA HORSESHOE (AT NALI) BAŞLIK YERİNE MAYFİELD ÇİVİLİ BAŞLIK VEYA GÖZLERİ BOŞTA BIRAKAN AYNALI KÖPÜK YASTIK KULLAN — HER 15–20 DK’DA GÖZLERİN BASISIZ OLDUĞUNU BELGELE! 2) VENÖZ KONJESYON & PION ÖNLEME (ASA 2019): BAŞI KALP SEVİYESİNDE VEYA HAFİF YUKARIDA (+5–10° REVERSE TRENDELENBURG) VE NÖTR ORTA HATTA TUT; BÜYÜK KAN KAYBINDA SADECE KRİSTALLOİD YÜKLEME — KRİSTALLOİD + KOLLOİD (ALBÜMİN!) KOMBİNE ET! 3) KONTROLLÜ HİPOTANSİYON MUTLAK ✕: YÜKSEK RİSKLİ / MONOKÜLER / ESKİ ION HASTASINDA MAP BAZALİN ±%15–20’SİNDE (≥ 70–80 MMHG) VE SERİ Hb ≥ 8–9 G/DL TUTULUR! 4) PACU’DA ANİ GÖRME KAYBINDA İLK MUAYENE = PUPİL IŞIK REFLEKSİ: PUPİLLER NORMAL + BİLATERAL KÖRLÜK = KORTİKAL KÖRLÜK (ACİL BEYİN BT/MRG)! RAPD (+) + KİRAZ KIRMIZISI LEKE = CRAO! RAPD (+) + NORMAL ERKEN FUNDUS = PION! 5) > 50 YAŞTA ARTERİTİK AION (DEV HÜCRELİ ARTERİT) DIŞLA (ESR/CRP + ACİL IV METİLPREDNİZOLON)!',
  },
  cockpitHighlights: [
    {
      label: 'ION (PION / AION) 6 Risk',
      value: 'Prone > 6 sa · > 1 L · Kolloid!',
      detail: 'POVL Study Group: erkek, obezite, Wilson frame, uzun süre, büyük kanama, düşük kolloid oranı! Kontrollü hipotansiyon ✕!',
      tone: 'rose',
    },
    {
      label: 'CRAO & Göz Basısı',
      value: 'Horseshoe ✕ · 15–20 dk Kontrol',
      detail: 'Mayfield çivili başlık veya göz boşluklu köpük yastık; baş nötr & kalp seviyesinde/üstünde! Kiraz kırmızısı leke = CRAO!',
      tone: 'amber',
    },
    {
      label: 'Venöz Tıkanıklık (CRVO)',
      value: 'Trendelenburg · PEEP · Boyun!',
      detail: 'Dik Trendelenburg/prone baş-aşağı, sıkı ETT bağı ve aşırı kristalloid oftalmik venöz konjesyon ve İOP artışı yapar!',
      tone: 'indigo',
    },
    {
      label: 'Kortikal Körlük Ayrımı',
      value: 'Pupil Refleksi NORMAL!',
      detail: 'Bilateral oksipital iskemi/emboli/PRES: ışık refleksi & fundus normal (Anton sendromu olabilir) → Acil Beyin BT/MRG!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İskemik Optik Nöropati — AION vs PION: Optik sinirin ön segmenti (AION) kısa posterior siliyer arterlerden, arka retrobulber segmenti (PION) ise pial damar ağından beslenir ve kollateral dolaşımı çok zayıftır (watershed bölge!). Prone pozisyonda artan santral venöz basınç (SVB/İOP ↑), büyük kristalloid yüklemesinin yarattığı optik sinir kılıfı interstisyel ödemi, hipotansiyon (MAP ↓) ve anemi (O₂ sunumu ↓) optik sinir perfüzyon basıncını (OPP = MAP − İOP veya SVB) çökertir. PION omurga cerrahisinde, AION ise kardiyak KPB cerrahisinde daha sıktır.',
    'Santral Retinal Arter Oklüzyonu (CRAO): Doğrudan göz küresine dış bası (prone pozisyonda horseshoe başlık kayması!) göz içi basıncını santral retinal arter sistolik basıncının üzerine çıkararak 90–100 dakikada geri dönüşsüz retinal nekroza yol açar; diğer mekanizma karotis/kardiyak embolidir. Tipik olarak tek taraflıdır, periorbital ödem/ekimoz/oftalmopleji eşlik edebilir ve fundusta “kiraz kırmızısı leke” (cherry-red spot) görülür.',
    'Oftalmik Venöz Obstrüksiyon (CRVO / Orbital Kompartman & Venöz Konjesyon): Uzun süreli dik Trendelenburg (robotik prostatektomi/jinekolojik cerrahi), baş-aşağı prone pozisyon (Wilson frame!), boyun rotasyonu/sıkı ETT bağı, yüksek intratorasik basınç (PEEP) ve aşırı kristalloid replasmanı superior oftalmik ven ve santral retinal ven drenajını engelleyerek ağır kemosis, İOP artışı ve retinal venöz oklüzyon (“blood-and-thunder” fundus) oluşturur.',
    'Kortikal Körlük (Bilateral Oksipital İskemi / Emboli / PRES): Posterior serebral arter (PCA) sulama alanının derin hipotansiyon, kardiyak emboli, venöz hava/yağ embolisi veya ağır hipertansif ensefalopati/PRES nedeniyle bilateral etkilenmesi sonucu gelişir. Ön görme yolları (retina, optik sinir, pretektal çekirdek) sağlam olduğundan PUPİL IŞIK REFLEKSLERİ VE FUNDUS TAMAMEN NORMALDİR; hasta bazen kör olduğunu inkâr eder (Anton sendromu).',
  ],
  severityClassification: {
    title: 'Perioperatif Görme Kaybının (POVL) 4 Ana Mekanizması — Yatak Başı Ayırıcı Tanı Tablosu',
    rows: [
      {
        stage: 'Mekanizma 1 — İskemik Optik Nöropati (PION / AION · Omurga & Kardiyakta En Sık · %60–80)',
        criteria:
          'Ağrısız görme kaybı (PION’da çoğu kez bilateral!), RAPD (+) veya bilateral tembel pupil; PION’da ilk gün fundus NORMAL, AION’da soluk ödemli optik disk (> 50 yaşta Arteritik AION/GCA dışla!).',
        anestheticImplication:
          'Kanıtlanmış post-op tedavisi yok → TEK ÇARE ÖNLEME! Prone/kardiyakta baş nötr & yüksek, kontrollü hipotansiyon ✕, kristalloid + Albümin dengesi, Hb ≥ 8–9 ve > 6 sa vakada aşamalı cerrahi tartışması!',
      },
      {
        stage: 'Mekanizma 2 — Santral Retinal Arter Oklüzyonu (CRAO · Dış Bası / Emboli)',
        criteria:
          'Tek taraflı ani tam körlük, belirgin RAPD (+), fundusta soluk ödemli retina + KİRAZ KIRMIZISI LEKE (cherry-red spot) ± periorbital ödem/ekimoz/oftalmopleji (bası kanıtı!).',
        anestheticImplication:
          'Önleme: Horseshoe başlık ✕, Mayfield veya göz boşluklu yastık + her 15–20 dk göz kontrolü! Gelişirse ilk 4,5 saatte acil oftalmoloji (İOP düşürme/oküler masaj/tromboliz değerlendirmesi) + emboli taraması!',
      },
      {
        stage: 'Mekanizma 3 — Oftalmik Venöz Obstrüksiyon (CRVO / Ağır Venöz Konjesyon)',
        criteria:
          'Uzun dik Trendelenburg / prone baş-aşağı sonrası tek/çift taraflı bulanık görme, belirgin kemosis/periorbital ödem, yüksek İOP, RAPD (±) ve fundusta yaygın retinal hemorajiler (“blood-and-thunder”).',
        anestheticImplication:
          'Dik Trendelenburg süresini ve kristalloid yükünü sınırla, aşırı PEEP ve boyun basısından kaçın, başı nötr/elevasyonda tut; gelişirse baş 30° yükseltme + acil oftalmoloji + İOP kontrolü!',
      },
      {
        stage: 'Mekanizma 4 — Kortikal Körlük (Bilateral Oksipital İskemi / Emboli / PRES)',
        criteria:
          'Bilateral görme kaybı veya homonim hemianopsi + PUPİL IŞIK REFLEKSLERİ TAMAMEN NORMAL + FUNDUS NORMAL! (Bazen körlüğü inkâr = Anton sendromu; eşlik eden baş ağrısı/nöbet = PRES!)',
        anestheticImplication:
          'Önleme: Derin hipotansiyon ve hava/yağ/trombüs embolisinden kaçın, ağır HT/preeklampsiyi hızla kontrol et! Gelişirse ACİL BEYİN BT/MRG (inme/PRES/emboli), MAP/TA optimizasyonu ve nöroloji!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Yüksek Riskli & Tek Gözlü (Monoküler) Hastada Preop Risk Analizi, Onam & Aşamalı Cerrahi (ASA 2019)',
      content:
        'Önceden tek gözünde AION/PION, CRAO, CRVO veya ciddi optik atrofi bulunan (monoküler / tek sağlam gözlü) hastalar ile uzun (> 6 saat) veya büyük kanamalı (> 1 L) prone omurga, KPB kardiyak ya da dik Trendelenburg robotik cerrahi planlanan erkek, obez ve vasküler riskli (HT, DM, KAH, PAH, sigara, preop anemi) hastalara preoperatif POVL riski açıkça anlatılıp onam alınmalıdır! Mümkünse preop anemi düzeltilir ve çok uzun prone omurga vakalarında cerrahla AŞAMALI (staged) cerrahi planı tartışılır.',
    },
    {
      number: 2,
      title: 'Sıfır Göz Basısı (CRAO Koruması) & Başın Kalp Seviyesinde / Üstünde Nötr Pozisyonu (Venöz Koruması!)',
      content:
        'Prone pozisyonda göz küresine doğrudan bası yapan HORSESHOE (at nalı) başlık yerine Mayfield çivili başlık veya gözleri tamamen boşta bırakan aynalı köpük yastık kullanılır (Wilson frame başı kalp seviyesinin altına düşürdüğü için bağımsız PION risk faktörüdür — kaçın veya gövdeyi +5–10° reverse Trendelenburg’a al!). Baş mutlaka kalp seviyesinde veya hafif yukarıda, boyun nötr orta hatta (rotasyon/fleksiyon ve sıkı ETT bağı venöz drenajı tıkar!) tutulur ve her 15–20 dakikada bir gözlerin basısız olduğu anestezi kaydına işlenir!',
    },
    {
      number: 3,
      title: 'Kristalloid-Kolloid Dengesi (ASA 2019!) & Dik Trendelenburg / PEEP Yönetimi',
      content:
        'POVL Study Group, kan dışı sıvılarda düşük kolloid oranını (yani masif saf kristalloid yüklemesini!) bağımsız PION risk faktörü olarak kanıtlamıştır — çünkü saf kristalloid optik sinir kılıfı ve periorbital interstisyel ödemi artırarak venöz/kapiller kompresyon yaratır! Büyük kan kaybı beklenen prone vakalarda kristalloidlerle birlikte KOLLOİD (Albümin!) kombine edilir; dik Trendelenburg robotik cerrahide ise sıvı kısıtlı/dengeli yönetim, minimal PEEP ve mümkün olan en kısa baş-aşağı süre hedeflenir!',
    },
    {
      number: 4,
      title: 'Kontrollü Hipotansiyon MUTLAK ✕ — Optik Sinir Perfüzyonu (MAP) & Hemoglobin Eşiği!',
      content:
        'Yüksek POVL riskli, vasküler hastalıklı veya tek sağlam gözlü hastalarda kanamayı azaltmak için kasıtlı/kontrollü hipotansiyon MUTLAK ✕’tir! İnvaziv arter hattıyla MAP bazalin ±%15–20’sinde (çoğunlukla ≥ 70–80 mmHg; kronik hipertansifte daha yüksek!) korunur. Hemoglobin/hematokrit periyodik olarak ölçülür; ASA 2019 kesin tek bir transfüzyon eşiği dayatmasa da yüksek riskli/monoküler veya devam eden büyük kanamada Hb’nin < 8–9 g/dL’ye düşmesine izin verilmeden erken eritrosit transfüzyonu planlanır!',
    },
    {
      number: 5,
      title: 'PACU’da İlk 60 Dakikada Görme Kontrolü & Yatak Başı Ayırıcı Tanı (Pupil Refleksi Anahtarı!)',
      content:
        'Yüksek riskli veya monoküler hasta uyanır uyanmaz görme keskinliği ve görme alanı sorgulanır (şiddetli periorbital ödem varsa göz kapağı nazikçe açılıp ışık/parmak sayma kontrol edilir!). (1) Göz ağrısı + yabancı cisim hissi + sulanma = Korneal abrazyon (en sık benign neden!); (2) Ağrılı kırmızı göz + midriyatik sabit pupil + sert glob = Akut açı kapanması glokomu; (3) Ağrısız bilateral görme kaybı + PUPİL IŞIK REFLEKSLERİ NORMAL = KORTİKAL KÖRLÜK; (4) Ağrısız görme kaybı + RAPD (+) = ION (PION’da fundus normal, AION’da ödemli disk) veya CRAO (kiraz kırmızısı leke)!',
    },
    {
      number: 6,
      title: 'Akut POVL Geliştiğinde İlk Müdahale — Geri Döndürülebilir Nedenleri Kaçırma!',
      content:
        'POVL şüphesinde DERHAL acil oftalmoloji (+ kortikal körlük/inme şüphesinde nöroloji) konsültasyonu istenir; baş 30° yükseltilir, Hb ≥ 9–10 g/dL ve MAP yüksek-normal aralığa optimize edilir, SpO₂ ≥ %96 sağlanır. > 50 yaşta Arteritik AION (Dev Hücreli Arterit) için acil ESR/CRP görülüp şüphe yüksekse diğer gözü kurtarmak adına derhal yüksek doz IV Metilprednizolon başlanır! CRAO’da ilk 4,5 saatte oftalmoloji eşliğinde İOP düşürme (IV Asetazolamid/Mannitol/oküler masaj/ön kamara parasentezi) ve tromboliz; Kortikal körlükte acil Beyin BT/MRG (inme/PRES/emboli) uygulanır. *(ASA 2019: Non-arteritik PION’da rutin steroid, antiplatelet veya İOP düşürücülerin kanıtlanmış yararı yoktur.)*',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Optik Sinir Perfüzyonu (OPP = MAP − İOP / SVB)',
      direction: 'stable',
      target: 'MAP Bazalin ±%15–20’si (≥ 70–80 mmHg · Kasıtlı Hipotansiyon MUTLAK ✕!)',
      rationale: 'Prone ve dik Trendelenburg’da İOP/SVB yükseldiğinden küçük MAP düşüşleri bile optik sinirde kritik iskemi yaratır.',
    },
    {
      parameter: 'Hemoglobin & Oksijen Taşıma Kapasitesi (Büyük Kanama / Monoküler Hasta)',
      direction: 'stable',
      target: 'Seri Hb/Hct Takibi (Yüksek Risk / Aktif Kanamada Hb ≥ 8–9 g/dL; Akut POVL’de ≥ 9–10 g/dL!)',
      rationale: 'Anemi + venöz konjesyon birlikteliği PION/AION riskini katlar; kan kaybı arttıkça erken transfüzyon gerekir.',
    },
    {
      parameter: 'Sıvı Dengesi & Kolloid Oranı (ASA 2019 / POVL Study Group!)',
      direction: 'avoid_swing',
      target: 'Aşırı Saf Kristalloid Yükünden Kaçın → Büyük Kanamada Kristalloid + Kolloid (Albümin!) Kombinasyonu',
      rationale: 'Düşük onkotik basınç ve masif kristalloid, optik sinir kılıfı ödemini ve oftalmik venöz konjesyonu doğrudan artırır.',
    },
    {
      parameter: 'Baş Pozisyonu, İOP & Ventilasyon',
      direction: 'stable',
      target: 'Baş Kalp Seviyesinde / +5–10° Yukarıda & Nötr · Sıfır Göz Basısı · Minimal Gerekli PEEP · PaCO₂ 35–40 mmHg',
      rationale: 'Baş aşağı pozisyon, boyun rotasyonu, yüksek PEEP ve hiperkapni oftalmik venöz basıncı ve İOP’u hızla yükseltir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kontrollü / Kasıtlı Hipotansiyon Ajanları (Yüksek POVL Riskli, Eski ION veya Monoküler Hastada!)',
        detail: 'Optik sinir perfüzyon basıncını (OPP = MAP − İOP/SVB) kritik eşiğin altına düşürerek PION/AION ve oksipital watershed iskemisi tetikler!',
        alternative: 'Bazal MAP korunumu (±%15–20), Noradrenalin/Fenilefrin ile perfüzyon desteği ve cerrahi hemostaz (Traneksamik asit!)',
      },
      {
        agent: 'Prone Pozisyonda Horseshoe (At Nalı) Başlık & Göz Basısı Riski Taşıyan Malpozisyonlar',
        detail: 'Doğrudan glob basısı santral retinal arter oklüzyonuna (CRAO) ve 90–100 dakikada kalıcı tek taraflı körlüğe yol açar!',
        alternative: 'Mayfield çivili başlık veya göz boşluklu aynalı köpük yastık + her 15–20 dk belgeli göz kontrolü',
      },
      {
        agent: 'Masif Saf Kristalloid Resüsitasyonu (Kolloidsiz Büyük Kan Kaybında!)',
        detail: 'Düşük kolloid oranı POVL Study Group analizinde PION için bağımsız risk faktörüdür (optik sinir kılıfı interstisyel ödemi ↑)!',
        alternative: 'Dengeli kristalloid + %5/%20 Albümin kombinasyonu + erken eritrosit/kan ürünü replasmanı',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Vazopressörler (Hipovolemi Düzeltilmeden Uzun Süreli Saf Vazokonstriksiyon)',
        detail: 'Optik sinir başı otoregülasyonu bozulduğunda hipovolemi zeminindeki agresif vazokonstriksiyon posterior siliyer perfüzyonu bozabilir!',
        alternative: 'Önce övolemi (kolloid + kan ürünleri!) ve yeterli Hb sağla, ardından MAP ≥ 70–80 mmHg için titre vazopressör (Noradrenalin) kullan',
      },
      {
        agent: 'Yüksek PEEP (> 10–12 cmH₂O) & Hiperkapni (Prone / Dik Trendelenburg Cerrahilerde)',
        detail: 'İntratorasik ve santral venöz basıncı yükselterek oftalmik venöz drenajı engeller ve İOP’u artırır!',
        alternative: 'Akciğer koruyucu ventilasyonda oksijenasyonu koruyan en düşük PEEP ve normokapni (PaCO₂ 35–40 mmHg)',
      },
      {
        agent: 'Akut Non-Arteritik PION’da Rutin Sistemik Steroid / Antiplatelet / İOP Düşürücüler',
        detail: 'ASA 2019 kılavuzuna göre non-arteritik PION’da kanıtlanmış yararları yoktur (yalnızca Arteritik AION/GCA şüphesinde yüksek doz steroid, CRAO’da İOP düşürme uygulanır!).',
        alternative: 'Önce acil oftalmolojiyle kesin mekanizma ayrımı (PION vs Arteritik AION vs CRAO vs Kortikal) yap!',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli Kristalloid + Albümin (Kolloid) + Erken Eritrosit Transfüzyonu & Traneksamik Asit',
        detail: 'Kan kaybını ve optik sinir kılıfı interstisyel ödemini azaltarak OPP ve oksijen sunumunu korur.',
      },
      {
        agent: 'İnvaziv Arteriyel Monitörizasyon + Hedefe Yönelik MAP Desteği (Noradrenalin)',
        detail: 'Prone/kardiyak/dik Trendelenburg vakalarda anlık MAP ve seri Hb/AKG takibi sağlar.',
      },
      {
        agent: 'Göz Koruyucu Yağlayıcı Jel + Nazik Kapak Bantlaması (Sıfır Korneal Abrazyon!)',
        detail: 'En sık post-op göz şikâyeti olan korneal abrazyonu önler ve göz muayenesini kolaylaştırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Glokom Göz Damlaları (Timolol, Latanoprost, Brimonidin, Dorzolamid)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM!',
        timing: 'Sabah rutin damlalar uygulanır (yüksek bazal İOP optik sinir perfüzyon basıncını düşürür!)',
        rationale: 'Prone ve dik Trendelenburg’da İOP zaten yükseldiğinden bazal glokom kontrolü hayati önem taşır.',
      },
      {
        drugClass: 'Kronik Antihipertansifler & Sekonder Koruma Antiplateletler (Eski AION / CRAO / Karotis Hastasında)',
        action: 'individualize',
        actionLabel: 'İNDÜKSİYON HİPOTANSİYONUNU ÖNLE (ACEi/ARB SABAH KESİLEBİLİR) · ANTİPLATELETİ CERRAHİ KANAMA RİSKİYLE DENGELİ YÖNET',
        timing: 'ACEi/ARB ameliyat sabahı refrakter hipotansiyonu önlemek için kesilebilir; düşük doz Aspirin çoğu non-nöroşirürjikal vakada sürdürülür',
        rationale: 'Refrakter indüksiyon hipotansiyonu monoküler/eski ION hastasında diğer gözde iskemi riski yaratır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlangıçlı Açıklanamayan Görme Kaybı, Geçici Monoküler Körlük (Amaurozis Fugaks) veya Şüpheli Dev Hücreli Arterit (Arteritik AION)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Acil Oftalmoloji, Karotis/Kardiyak Emboli & GCA (ESR/CRP/Steroid) Değerlendirmesi',
      detail: 'Akut oftalmik/karotis iskemi veya GCA tedavi edilmeden ameliyata alınırsa tam ve bilateral körlük riski çok yüksektir.',
    },
    {
      condition: 'Yüksek POVL Riskli (Uzun Prone Omurga / Kardiyak) veya Monoküler Hastada Düzeltilebilir Ağır Preoperatif Anemi (Hb < 9–10 g/dL)',
      decision: 'defer',
      decisionLabel: 'ELEKTİFTE OPTİMİZE ET — Preoperatif Anemi Tedavisi (IV Demir vb.) & Aşamalı Cerrahi Planı',
      detail: 'Preoperatif anemi önlenebilir en önemli POVL risk faktörlerindendir.',
    },
    {
      condition: 'Eski Stabil Monoküler Görme Kaybı / Yüksek Vasküler Riskli Hasta (POVL Onamı Alındı · Pozisyon, Arter Hattı, Kolloid & Hb Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'SIFIR GÖZ BASISI, BAŞ YUKARI NÖTR POZİSYON, MAP & Hb KORUMASIYLA DEVAM',
      detail: 'ASA 2019 POVL önleme paketi uygulanarak güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Mevcut görme keskinliği (tek sağlam göz/monoküler durum?), eski AION/PION/CRAO/CRVO veya glokom öyküsü, vasküler risk faktörleri (HT, DM, KAH, karotis darlığı, PAH, sigara, obezite, uyku apnesi!) ve > 50 yaşta GCA belirtileri (temporal baş ağrısı, çene klodikasyonu) mutlaka kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Bazal Hb/Hct (preop anemi taraması!), kan grubu/cross-match hazırlığı, glukoz/HbA1c, böbrek fonksiyonları ve vasküler/kardiyak riskte EKG; yeni görme şikâyeti varsa preop oftalmoloji muayenesi.',
      ],
      optimizationAndConsults: [
        'ASA 2019 gereği yüksek riskli (> 6 saat veya > 1 L kanama öngörülen prone omurga / kardiyak / dik Trendelenburg) ve monoküler hastalardan POVL bilgilendirilmiş onamı alınır; cerrahla aşamalı (staged) cerrahi, Traneksamik asit ve Mayfield/köpük yastık tercihi önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem TIVA hem volatil anestezi kullanılabilir; belirleyici olan ajan değil, MAP korunumu, sıvı/kolloid dengesi, Hb düzeyi ve sıfır göz basısıdır! Kasıtlı hipotansiyon uygulanmaz.',
      ],
      monitoringAndAccess: [
        'Yüksek riskli prone/kardiyak ve monoküler vakalarda invaziv arter hattı (sürekli MAP + seri Hb/AKG!), geniş çift damar yolu, idrar sondası ve her 15–20 dakikada bir belgeli göz/baş pozisyon kontrolü!',
      ],
      airwayManagement: [
        'Prone ve dik Trendelenburg’da ETT tespiti boyun venöz drenajını sıkmayacak biçimde (yapışkan bant — sıkı boyun bağı ✕!) yapılır; korneal koruma (jel + nazik bant) uygulanır.',
      ],
      inductionAndMaintenance: [
        'MAP bazalin ±%15–20’sinde (≥ 70–80 mmHg) korunur; kanama arttıkça seri Hb/Hct izlenir ve kristalloid + kolloid (Albümin!) kombinasyonuyla interstisyel/optik sinir kılıfı ödemi sınırlandırılır; cerrahi kanama kontrolü için uygun vakada Traneksamik asit verilir.',
      ],
      ventilationFluidPosition: [
        'Horseshoe başlık kullanılmaz (Mayfield çivili başlık veya göz boşluklu aynalı köpük yastık!); baş kalp seviyesinde veya +5–10° yukarıda ve nötr orta hatta (Wilson frame yerine Jackson/baş yüksek masa!); minimal gerekli PEEP ve normokapni (PaCO₂ 35–40 mmHg) sağlanır.',
      ],
      emergenceAndExtubation: [
        'Şiddetli öksürme/ıkınma İOP’u aniden > 40–50 mmHg’ye fırlattığından yumuşak ekstübasyon hedeflenir; uyanır uyanmaz (PACU’da ilk 60 dakikada!) görme kontrolü yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek riskli, uzun prone (> 6 saat) veya monoküler hastalarda PACU’da hasta uyanık hale gelir gelmez görme keskinliği ve pupil ışık refleksleri belgelenir; yüz/göz kapağı ödemi olan hastalarda “ödemden dolayı bulanık görüyordur” varsayımı yapılmadan kapak nazikçe açılıp muayene edilir!',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi ile hem ağır ağrı hipertansiyonu (PRES/kanama!) hem de derin sedasyonla muayene gecikmesi önlenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Glokom damlaları aksatılmadan sürdürülür. PION bazen post-op 24–48 saat içinde de ortaya çıkabileceğinden serviste yeni görme bulanıklığı veya alan kaybı acil alarm kabul edilerek anında oftalmolojiye bildirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'povl-pacu-differential-and-asa-2019-bundle',
      title: 'PACU’da Akut Görme Kaybı 60 Saniyelik Ayırıcı Tanı Anahtarı & ASA 2019 Prone Koruma Paketi',
      badge: 'PACU Ayırıcı Tanı · ASA 2019',
      tone: 'indigo',
      items: [
        '1. Ağrılı, Sulanmalı, Yabancı Cisim Hissili Göz → Korneal Abrazyon (en sık post-op göz komplikasyonu — flöresein boyama & antibiyotikli pomad, 24–48 saatte tam iyileşir) vs Ağrılı Kırmızı Göz + Midriyatik Sabit Pupil + Sert Glob → Akut Açı Kapanması Glokomu (acil İOP düşürme!).',
        '2. Ağrısız Görme Kaybı + PUPİL IŞIK REFLEKSLERİ NORMAL + Fundus Normal → KORTİKAL KÖRLÜK (bilateral oksipital iskemi/emboli/PRES; bazen inkâr = Anton sendromu!) → ACİL BEYİN BT/MRG + TA/MAP optimizasyonu!',
        '3. Ağrısız Tek Taraflı Tam Körlük + RAPD (+) + Kiraz Kırmızısı Leke (Cherry-Red Spot) ± Periorbital Ekimoz/Oftalmopleji → CRAO (göz basısı/emboli) → İlk 4,5 saatte acil oftalmoloji (İOP düşürme/oküler masaj/tromboliz)!',
        '4. Ağrısız (Çoğu Kez Bilateral) Görme Kaybı + RAPD (+) + İlk Gün Fundus Normal (PION) veya Soluk Ödemli Disk (AION) → İSKEMİK OPTİK NÖROPATİ! (> 50 yaşta mutlaka ESR/CRP + Arteritik AION/GCA dışla — pozitifse acil IV Metilprednizolon!).',
        'ASA 2019 Prone Omurga Koruma Paketi: (a) Preop POVL onamı & anemi düzeltme, (b) > 6 sa / > 1 L vakada aşamalı cerrahi tartışması, (c) Horseshoe ✕ → Mayfield/aynalı köpük yastık + her 15–20 dk göz kontrolü, (d) Baş kalp seviyesinde/üstünde & nötr, (e) Kontrollü hipotansiyon ✕, (f) Büyük kanamada kristalloid + kolloid (Albümin!) & seri Hb!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PACU / Serviste Akut Postoperatif Görme Kaybı (POVL) — İlk 60 Dakika Acil Kurtarma Algoritması',
    subtitle: 'Uyanmada Görme Kaybı Bildiren Hastada Hızlı Pupil / Fundus Ayrımı, Perfüzyon Optimizasyonu & Geri Döndürülebilir Nedenleri Kurtarma',
    triggers: [
      'Uzun prone omurga cerrahisi (> 6 saat, > 1 L kanama), kardiyak KPB cerrahisi veya dik Trendelenburg robotik cerrahi',
      'Prone pozisyonda göz basısı / malpozisyon, derin intraoperatif hipotansiyon, ağır anemi veya kardiyak/hava/yağ embolisi',
      'Ağır perioperatif hipertansiyon / preeklampsi (PRES → kortikal körlük!) veya > 50 yaşta gizli Dev Hücreli Arterit (Arteritik AION)',
    ],
    recognition: [
      'Hasta PACU’da veya ilk 24–48 saatte tek/çift taraflı tam körlük, bulanık görme veya görme alanı kaybı tarifler!',
      'Yatak başı 3 hızlı muayene: (1) Göz kapağı/periorbital ödem-ekimoz & göz hareketleri, (2) Doğrudan ve konsensüel PUPİL IŞIK REFLEKSİ + RAPD (swinging flashlight testi!), (3) Göz ağrısı / kızarıklık / sert glob kontrolü!',
    ],
    immediateSteps: [
      '1. İLK 5 DAKİKA (ACİL KONSÜLTASYON & OPTİK SİNİR PERFÜZYONUNU MAKSİMİZE ET): DERHAL Acil Oftalmoloji (+ pupil refleksleri normalse / fokal nörolojik bulgu varsa Acil Nöroloji) aktive et! Başı 30° yükselt (venöz drenaj ↑), %100 O₂ ile SpO₂ ≥ %96 sağla, MAP’yi bazal/yüksek-normal düzeye (≥ 75–85 mmHg — PRES/hipertansif kriz yoksa!) çıkar ve acil Hb/Hct, AKG, elektrolit, ESR/CRP gönder!',
      '2. HEMOGLOBİN & ARTERİTİK AION / CRAO ACİL KARARLARI: Hb < 9–10 g/dL ise eritrosit transfüzyonuyla oksijen sunumunu artır! > 50 yaş, temporal baş ağrısı veya ESR/CRP yüksekliği varsa ARTERİTİK AION (Dev Hücreli Arterit) kabul edip diğer gözü kurtarmak için vakit kaybetmeden IV METİLPREDNİZOLON (500–1000 mg/gün) tartış! CRAO saptanırsa ve < 4,5 saat içindeyse oftalmoloji eşliğinde acil İOP düşürme (IV Asetazolamid 500 mg / %20 Mannitol / oküler masaj / ön kamara parasentezi) ve inme ekibiyle tromboliz değerlendir!',
      '3. PUPİL REFLEKSLERİ NORMAL İSE (KORTİKAL KÖRLÜK / PRES / İNME): Zaman kaybetmeden ACİL BEYİN BT + MRG (difüzyon/FLAIR!) çek; PRES varsa agresif ama kontrollü IV antihipertansif (Nikardipin/Labetalol) + eklampside IV MgSO₄; akut oksipital iskemik inmede nörolojiyle trombektomi/inme protokolü başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=icp-crisis',
    portalEmergencyLabel: 'Nörolojik Kriz / KİBAS & Serebral Perfüzyon Protokolünü Aç',
  },
  quickChecklist: [
    'Preop görme durumu (monoküler/eski ION/CRAO/glokom?), vasküler riskler ve Hb/Hct değerlendirildi; yüksek riskli prone/kardiyak/monoküler hastada POVL onamı alındı',
    'Horseshoe başlık dışlandı; Mayfield çivili başlık veya göz boşluklu aynalı köpük yastıkla baş kalp seviyesinde/+5–10° yukarıda nötr yerleştirildi ve her 15–20 dk göz kontrolü belgelendi',
    'Kontrollü hipotansiyon dışlandı; invaziv arter hattıyla MAP bazalin ±%15–20’sinde (≥ 70–80 mmHg) ve büyük kanamada seri Hb ≥ 8–9 g/dL korundu',
    'Büyük kan kaybında saf kristalloid yükünden kaçınılarak kristalloid + Albümin (kolloid) kombinasyonu, minimal PEEP ve normokapni uygulandı',
    'PACU’da hasta uyanır uyanmaz görme keskinliği ve pupil ışık refleksleri kontrol edilip belgelendi (RAPD + → ION/CRAO; pupil normal → Kortikal Körlük!)',
  ],
  contextualLinks: [
    {
      label: 'Dev Hücreli (Temporal) Arterit — GCA (Arteritik AION, ESR/CRP & Acil IV Metilprednizolon)',
      href: '#arac=comorbidities&sub=giant-cell-arteritis',
      badge: 'Vaskülit',
    },
    {
      label: 'Mitokondriyal Hastalıklar (Leber Optik Atrofi — LHON · Kearns-Sayre RP + AV Blok)',
      href: '#arac=comorbidities&sub=mitochondrial-diseases',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'İnme / Stroke (Oksipital Kortikal Körlük, Emboli & Serebral Perfüzyon)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Uzun Prone Omurga Cerrahisi & Solunum/Pozisyon Riski)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Karotis Arter Hastalığı (Amaurozis Fugaks, Embolik CRAO & Serebral Perfüzyon)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Noradrenalin Protokolü (Optik Sinir Perfüzyon Basıncı — MAP Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit Protokolü (Prone Omurga & Kardiyakta Kanama Azaltma)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Asetazolamid Protokolü (Akut CRAO / Yüksek İOP Acil Düşürme)',
      href: '#tedavi=acetazolamide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'American Society of Anesthesiologists Task Force on Perioperative Visual Loss. Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery 2019: An Updated Report. Anesthesiology. 2019;130(1):12–30.',
      type: 'guideline',
      note: 'Preop risk değerlendirmesi ve POVL onamı, aşamalı cerrahi, sıfır göz basısı, başın kalp seviyesinde/üstünde nötr pozisyonu, kolloid-kristalloid dengesi, MAP/Hb korunumu ve post-op değerlendirme.',
    },
    {
      citation:
        'Postoperative Visual Loss Study Group. Risk Factors Associated With Ischemic Optic Neuropathy After Spinal Fusion Surgery. Anesthesiology. 2012;116(1):15–24.',
      type: 'trial',
      note: 'PION/AION için 6 bağımsız risk faktörü: erkek cinsiyet, obezite, Wilson frame, uzun anestezi süresi, büyük kan kaybı ve kan dışı sıvılarda düşük kolloid oranı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Roth S. Perioperative Visual Loss: What Do We Know, What Can We Do? Br J Anaesth. 2009;103(Suppl 1):i31–i40.',
      type: 'textbook',
      note: 'ION (AION/PION), CRAO, oftalmik venöz tıkanıklık (CRVO) ve kortikal körlük (pupil refleksi korunmuş / Anton sendromu) patofizyolojisi ve ayırıcı tanısı.',
    },
  ],
};
