import { ComorbidityDefinition } from '../../types/comorbidities';

export const giantCellArteritis: ComorbidityDefinition = {
  id: 'giant-cell-arteritis',
  name: 'Temporal (Dev Hücreli) Arterit — GCA (Horton Hastalığı)',
  englishName:
    'Giant Cell (Temporal) Arteritis (GCA / Horton Disease — ORPHA:397) — Blindness Prevention (AION / POVL), High-Dose Corticosteroid Continuation & Stress Dosing, Hidden Thoracic Aortic Aneurysm & Subclavian Stenosis, Jaw Claudication & Tocilizumab CRP Masking',
  shortCode: 'Temporal Arterit (GCA)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:397',
  aliases: [
    'Temporal Arterit',
    'Dev Hücreli Arterit',
    'Giant Cell Arteritis',
    'GCA',
    'Horton Hastalığı',
    'ORPHA:397',
    'Polimiyalji Romatika',
    'Arteritik İskemik Optik Nöropati',
    'AION',
  ],
  tags: [
    { label: 'ORPHA:397 · Kalıcı Körlük Tehlikesi (AION / POVL)! → MAP ≥ Bazal · Hb ≥ 8–9 · Göz Basısı ✕ · Steroid ASLA KESİLMEZ!', tone: 'rose' },
    { label: 'Yüksek Doz Kronik Steroid → Perioperatif IV Hidrokortizon Stres Dozu + Glukoz & Kırılgan Cilt/Kemik Koruması!', tone: 'amber' },
    { label: 'Gizli Büyük Damar (%15–30): Torasik Aort Anevrizması (17x!) & Subklavyen Darlık (2 Kol Tansiyon Ölç!)', tone: 'indigo' },
    { label: 'Çene Klodikasyonu (Ağız Açıklığı!) · Tosilizumab CRP’yi Baskılar! · EULAR & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'EULAR 2023/2024 Büyük Damar Vasküliti · Orphanet ORPHA:397 · Stoelting’s 8e · ASA POVL',
  summary:
    'Temporal (Dev Hücreli) Arterit (GCA / Horton Hastalığı — ORPHA:397), > 50–60 yaş erişkinlerde en sık görülen büyük-orta damar granülomatöz vaskülitidir (%40–50 Polimiyalji Romatika ile birliktedir). Ekstrakraniyal karotis dallarını (temporal, oftalmik, posterior siliyer arterler) ve %15–30 oranında aort arkı ile subklavyen/aksiller arterleri tutar. En korkulan komplikasyonu posterior siliyer arter tıkanmasına bağlı geri dönüşsüz kalıcı körlüktür (Arteritik İskemik Optik Nöropati — AION)! Non-vasküler cerrahiye gelen GCA hastasında beş kritik anestezi kuralı görmeyi ve hayatı korur: (1) Yüksek doz kortikosteroid (Prednizolon 40–60 mg/gün veya görme tehdidinde IV Metilprednizolon pulse) ASLA kesilmez/geciktirilmez ve perioperatif IV Hidrokortizon stres dozu verilir; (2) Optik sinir zaten kritik sınırda beslendiğinden perioperatif görme kaybını (POVL/AION) önlemek için MAP ≥ bazal (%95–110), Hb ≥ 8–9 g/dL, nötr baş pozisyonu ve (özellikle yüzüstü/omurga cerrahisinde!) göz küresi basısından kesin kaçınma şarttır; (3) %15–20 gizli torasik aort anevrizması/diseksiyonu ve subklavyen stenozu nedeniyle her iki koldan tansiyon ölçülür ve entübasyon/ekstübasyon HT pikleri önlenir; (4) Çene klodikasyonu ağız açıklığını kısıtlayabilir, kronik steroid ise hiperglisemi, osteoporoz ve cilt yırtılmasına yol açar; (5) Tosilizumab (anti-IL-6) alan hastada post-op enfeksiyon ve alevlenmede CRP/ateş yalancı normal kalır.',
  redFlagBanner: {
    title: 'TEMPORAL (DEV HÜCRELİ) ARTERİT 5 MUTLAK ANESTEZİ TUZAĞI — KALICI KÖRLÜK (AION / POVL), STEROİD KESİLMESİ & ADRENAL KRİZ, GİZLİ TORASİK AORT ANEVRİZMASI, SUBKLAVYEN FARKI VE TOSİLİZUMAB MASKESİ',
    message:
      '1) İNTRAOPERATİF HİPOTANSİYON + ANEMİ + YÜZÜSTÜ (PRONE) GÖZ BASISI = GERİ DÖNÜŞSÜZ BİLATERAL KÖRLÜK (AION / POVL)! MAP ≥ BAZAL (%95–110), Hb ≥ 8–9 g/dL VE GÖZ KÜRESİNE SIFIR BASI (BAŞ 10–15° YUKARIDA!) ZORUNLUDUR! 2) AKTİF GCA’DA YÜKSEK DOZ KORTİKOSTEROİD ASLA KESİLMEZ VE TEMPORAL ARTER BİYOPSİSİ İÇİN BİLE GECİKTİRİLMEZ — KRONİK STEROİD KULLANIMINDA PERİOPERATİF IV HİDROKORTİZON STRES DOZU ZORUNLUDUR! 3) HASTALARIN %15–20’SİNDE GİZLİ TORASİK AORT ANEVRİZMASI (17 KAT ARTIŞ!) VE %15–30’UNDA SUBKLAVYEN DARLIK VARDIR — İKİ KOLDAN TANSİYON ÖLÇ VE HİPERTANSİF PİKLERİ (dP/dt!) ÖNLE! 4) YÜKSEK DOZ STEROİD = ŞİDDETLİ OSTEOPOROZ, KAĞIT GİBİ CİLT (FLASTER/POZİSYON YIRTIĞI!), HİPERGLİSEMİ VE GİS ÜLSER RİSKİ! 5) TOSİLİZUMAB (ANTİ-IL-6) KULLANAN HASTADA POST-OP SEPSİS/ALEVLENMEDE CRP VE ATEŞ YÜKSELMEZ — KLİNİK UYANIKLIK ŞART!',
  },
  cockpitHighlights: [
    {
      label: 'Optik Sinir Koruması',
      value: 'MAP ≥ Bazal · Hb ≥ 8–9 · Bası ✕',
      detail: 'Posterior siliyer arterler kritik darlıktadır! Hipotansiyon, anemi ve prone pozisyon göz basısı kalıcı körlük (AION/POVL) yapar!',
      tone: 'rose',
    },
    {
      label: 'Steroid & Adrenal Aks',
      value: 'ASLA Kesme + Stres Doz IV!',
      detail: 'Aktif GCA’da yüksek doz steroid görmeyi korur; orta-majör cerrahide IV Hidrokortizon 50–100 mg + insülin + IV PPI!',
      tone: 'amber',
    },
    {
      label: 'Gizli Aort & Subklavyen',
      value: '2 Kol Ölç! · Torasik Aort (17x)',
      detail: '%15–30 subklavyen darlık (sağlam koldan ölç!) ve gizli torasik aort anevrizması → entübasyon/ekstübasyon HT pikini önle!',
      tone: 'indigo',
    },
    {
      label: 'Çene, Cilt & Tosilizumab',
      value: 'Çene Kısıtlılığı · CRP Maskeli',
      detail: 'Çene klodikasyonu ağız açıklığını azaltabilir; steroid cildi yırtılır (silikon bant!). Tosilizumab post-op CRP’yi baskılar!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Posterior Siliyer Arter İskemisi ve Kalıcı Körlük (AION / POVL): GCA, oftalmik arterin arka siliyer dallarında granülomatöz lümen daralmasına yol açarak optik sinir başını kritik iskemi eşiğine getirir. Tedavisiz olguların %15–20’sinde kalıcı görme kaybı gelişir ve bir gözde körlük oluştuğunda steroid verilmezse birkaç gün içinde diğer göz de kaybedilebilir! Anestezi sırasında MAP düşüşü, akut kanama/anemi veya baş-aşağı/yüzüstü venöz konjesyon bu kritik eşiği aşarak perioperatif görme kaybı (POVL) yapar.',
    'Ekstrakraniyal Büyük Damar GCA (%15–30 — Gizli Aort & Subklavyen): Sadece şakak (temporal) arter hastalığı değildir! Torasik aort anevrizması ve diseksiyonu riski genel popülasyondan ~17 kat fazladır; ayrıca subklavyen ve aksiller arter darlıkları (%15–30) iki kol arası > 15–20 mmHg tansiyon farkına ve yalancı hipotansiyona yol açar.',
    'Yüksek Doz Uzun Süreli Kortikosteroid Yükü (Yaşlı Hasta!): Yaşlı (> 65–75 yaş) GCA hastaları aylarca-yıllarca Prednizolon (başlangıç 40–60 mg/gün) alır → (1) derin HPA aks baskılanması (adrenal kriz!), (2) steroid diyabeti/hiperglisemi, (3) ağır osteoporoz ve kırılgan deri (pozisyonlamada vertebra/ekstremite kırığı ve flaster soyulmasında deri avülsiyonu!), (4) miyopati ve GİS kanama riski.',
    'Tosilizumab (Anti-IL-6 Reseptör Blokeri) & Enfeksiyon Maskelemesi: Steroid azaltıcı olarak yaygın kullanılan Tosilizumab, karaciğerden CRP sentezini doğrudan durdurur ve ateş yanıtını köreltir — postoperatif abse, anastomoz kaçağı veya sepsis normal CRP ile seyredebilir!',
  ],
  severityClassification: {
    title: 'GCA Klinik Evresi ve Non-Vasküler Cerrahi Yönetimi',
    rows: [
      {
        stage: 'Akut Görme Tehditli GCA (Amaurosis Fugax, Diplopi, Yeni Görme Kaybı veya Yeni Başlangıçlı Aktif Baş Ağrısı/Çene Klodikasyonu)',
        criteria:
          'Aktif kraniyal iskemi bulguları, çok yüksek ESR/CRP, yüksek doz oral/pulse IV kortikosteroid başlangıç dönemi.',
        anestheticImplication:
          'TEMPORAL ARTER BİYOPSİSİ (lokal anestezi!) VE YAŞAMI TEHDİT EDEN ACİLLER DIŞINDA TÜM ELEKTİF CERRAHİLERİ ERTELE! Steroidi ASLA kesme/geciktirme; acil cerrahide IV Metilprednizolon/Hidrokortizon, MAP ≥ bazal, Hb ≥ 9 ve post-op acil görme muayenesi!',
      },
      {
        stage: 'Büyük Damar Fenotipi (Subklavyen Darlık > 15 mmHg Fark veya Bilinen Torasik Aort Dilatasyonu/Anevrizması)',
        criteria:
          'BT/MR/PET-BT’de aortit, torasik aort anevrizması veya bilateral/unilateral subklavyen/aksiller stenoz.',
        anestheticImplication:
          'Sağlam (yüksek basınçlı) koldan NIBP/arter hattı (bilateralde bacaktan!), aort duvar stresini (dP/dt) sınırlayan dar MAP penceresi (ne hipotansiyon ne HT piki!), stres doz steroid!',
      },
      {
        stage: 'Remisyondaki GCA (Düşük/İdame Steroid ± Tosilizumab · Stabil Görme & Aort)',
        criteria:
          'Kraniyal semptom yok, görme stabil, torasik aort taraması yapılmış; idame Prednizolon (< 10–15 mg/gün) veya Tosilizumab altında.',
        anestheticImplication:
          'Elektif cerrahiye alınır. İki kol ölçümü, optik sinir koruması (MAP ≥ bazal, göz basısı ✕), HPA aks için stres doz IV Hidrokortizon, glukoz kontrolü ve cilt/kemik koruması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Perioperatif Körlük (AION / POVL) Koruması: MAP ≥ Bazal + Hb ≥ 8–9 g/dL + Sıfır Göz Basısı!',
      content:
        'Optik sinir başı perfüzyonu (MAP − GİB) GCA’da kritik derecede dardır. İntraoperatif MAP uyanık bazalin %95–110’unda tutulur, akut kanamada erken transfüzyonla Hb ≥ 8–9 g/dL korunur, yüzüstü (prone) veya baş-aşağı cerrahilerden mümkünse kaçınılır (zorunluysa baş 10–15° yukarıda, köpük/aynalı başlıkla göz küresine sıfır bası ve 15–20 dk’da bir göz kontrolü!).',
    },
    {
      number: 2,
      title: 'Kortikosteroid ASLA Kesilmez — Aktif Fazda Pulse Devam, Kronik Kullanımda IV Hidrokortizon Stres Dozu!',
      content:
        'Temporal arter biyopsisi için dahi steroid başlangıcı geciktirilmez (biyopsi ilk 1–2 haftada tanısal kalır!). Kronik Prednizolon (> 5 mg/gün ≥ 3 hafta) alan tüm hastalarda ameliyat sabahı oral doz verilir ve orta-majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg (ardından 24–48 saat 8 saatte bir 25–50 mg) uygulanır.',
    },
    {
      number: 3,
      title: 'Her İki Koldan Tansiyon Ölç & Gizli Torasik Aort Anevrizmasını (17x Risk!) Unutma!',
      content:
        'GCA hastalarının %15–30’unda subklavyen darlık ve %15–20’sinde torasik aort anevrizması vardır → iki koldan tansiyon ölçülüp yüksek basıncı veren sağlam kol seçilir; güncel akciğer grafisi/TTE/BT’de aort genişlemesi varsa entübasyon ve ekstübasyon hipertansif pikleri Remifentanil/Esmolol ile kesinlikle bastırılır.',
    },
    {
      number: 4,
      title: 'Çene Klodikasyonu Hava Yolu Kontrolü & Yaşlı Steroid Hastasında Cilt / Kemik / Glukoz Koruması',
      content:
        'Aktif çene klodikasyonu ve temporal bölge hassasiyeti maske oturmasını ve ağız açıklığını ağrılı/kısıtlı kılabilir (nazik maske + video laringoskop!). Kronik steroid kullanan yaşlı hastada osteoporotik kırık ve kağıt inceliğindeki ciltte yırtılma riski çok yüksektir → silikon/nazik göz ve ETT bantları, bol jel pedleme, kan şekeri takibi (140–180 mg/dL) ve IV PPI!',
    },
    {
      number: 5,
      title: 'Tosilizumab (Anti-IL-6) Kullanan Hastada Post-Op Enfeksiyonda CRP ve Ateş Yalancı Normaldir!',
      content:
        'Tosilizumab IL-6 yolağını kapattığı için ağır bakteriyel sepsis, peritonit veya yara enfeksiyonunda bile CRP normal (< 5 mg/L) ve ateş düşük kalabilir! Postoperatif değerlendirmede CRP’ye güvenmeyip lökosit, prokalsitonin, laktat, taşikardi ve klinik muayeneye dayanılır.',
    },
    {
      number: 6,
      title: 'Uyanma Dakikasında Görme Muayenesi Yap — Yeni Görme Kaybı Acil Oftalmoloji & Pulse Steroiddir!',
      content:
        'PACU’da hasta uyanır uyanmaz her iki gözle parmak sayma/görme alanı kontrolü yapılır; yeni görme bulanıklığı, görme alanı defekti veya çift görme saptanırsa derhal MAP ≥ bazalin %110’una çıkarılır, anemi düzeltilir ve acil Göz Hastalıkları + Romatoloji ile IV Metilprednizolon (500–1000 mg) başlatılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (Optik Sinir & Serebral Perfüzyon!)',
      direction: 'up',
      target: 'Uyanık bazalin %95–110’u (Hipotansiyon > %15–20 düşüş MUTLAK ✕!)',
      rationale: 'Daralmış posterior siliyer arterlerde hafif hipotansiyon bile kalıcı arteritik iskemik optik nöropati (körlük) yapar.',
    },
    {
      parameter: 'Aortik Duvar Stresi (Torasik Aort Dilatasyonu Varsa)',
      direction: 'avoid_swing',
      target: 'SKB pikleri > 160–170 mmHg ✕ · Kalp hızı 60–80/dk',
      rationale: 'GCA’da torasik aort anevrizması ve diseksiyon riski 17 kat artmıştır; entübasyon/ekstübasyon HT pikleri önlenir.',
    },
    {
      parameter: 'Hemoglobin & Oksijen Sunumu (Optik Sinir Koruması)',
      direction: 'up',
      target: 'Hb ≥ 8–9 g/dL · SpO₂ ≥ %95 · PaCO₂ 35–42 mmHg',
      rationale: 'Akut kanama ve anemi, hipotansiyonla birleştiğinde perioperatif görme kaybı (POVL) riskini dramatik artırır.',
    },
    {
      parameter: 'Kan Glukozu (Yüksek Doz Steroid!)',
      direction: 'stable',
      target: '110–180 mg/dL (Gerekirse insülin infüzyonu)',
      rationale: 'Yüksek doz Prednizolon + cerrahi stres hiperglisemiyi şiddetlendirerek enfeksiyon ve yara açılmasını artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kontrollü Hipotansiyon Teknikleri & Uzun Süreli Baş-Aşağı / Yüzüstü (Prone) Göz Basısı',
        detail: 'Posterior siliyer arter perfüzyonunu kritik eşiğin altına düşürerek geri dönüşsüz bilateral körlük (AION/POVL) oluşturur!',
        alternative: 'Normotansif (MAP ≥ bazal) anestezi, mümkünse sırtüstü/lateral pozisyon (prone zorunluysa baş 10–15° yukarıda, göz kontrolü!)',
      },
      {
        agent: 'Yüksek Doz Kortikosteroidin Kesilmesi veya Geciktirilmesi',
        detail: 'Hem akut GCA alevlenmesi/ani körlük hem de HPA aks yetmezliğine bağlı ölümcül adrenal kriz yapar.',
        alternative: 'Oral sabah dozu + orta-majör cerrahide IV Hidrokortizon 50–100 mg stres dozu',
      },
      {
        agent: 'NSAİİ’ler (Yüksek Doz Steroid + Yaşlı Hasta Kombinasyonunda!)',
        detail: 'Steroidle birlikte masif peptik ülser/GİS kanama ve yaşlıda akut böbrek hasarı riskini katlar.',
        alternative: 'Parasetamol + rejyonal blok + dikkatli titre opioid + IV Pantoprazol profilaksisi',
      },
    ],
    caution: [
      {
        agent: 'Agresif Flaster / Yapışkan Bantlar & Sert Pozisyonlama (Steroid Cilt Atrofisi & Osteoporoz)',
        detail: 'Kağıt inceliğindeki ciltte geniş deri yırtıkları (skin tears) ve osteoporotik kırıklar oluşabilir.',
        alternative: 'Silikon bazlı nazik göz/ETT bantları, yumuşak pamuklu NIBP altı koruma ve dikkatli ekip transferi',
      },
      {
        agent: 'Süksinilkolin (İleri Steroid Miyopatisi + Uzun İmmobilizasyon Varsa)',
        detail: 'Ağır proksimal miyopati/yatak bağımlılığında hiperkalemi riski göz önünde bulundurulur.',
        alternative: 'Rokuronyum + Sugammadeks',
      },
    ],
    preferred: [
      {
        agent: 'Lokal / Rejyonal Anestezi (Temporal Arter Biyopsisi & Uygun Ekstremite Cerrahileri)',
        detail: 'Hipotansiyon yaratmadan (dikkatli titre!) ve uyanık görme izlemiyle güvenli anestezi sağlar.',
      },
      {
        agent: 'Kardiyostabil Dengeli Genel Anestezi (Sevofluran/TIVA + Remifentanil/Fentanil + Hazır Fenilefrin/Noradrenalin)',
        detail: 'Hem optik sinir için MAP ≥ bazal korumasını hem torasik aort için HT piki kontrolünü aynı anda sağlar.',
      },
      {
        agent: 'IV Hidrokortizon (Stres Dozu) + IV Pantoprazol + Parasetamol',
        detail: 'Adrenal kriz, GİS kanama ve NSAİİ ihtiyacını güvenle önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon 40–60 mg veya İdame Doz)',
        action: 'stress_dose',
        actionLabel: 'ASLA KESME! + STRES DOZ IV HİDROKORTİZON',
        timing: 'Sabah oral doz + orta-majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale: 'Hem görme kaybını (AION) hem adrenal krizi önler.',
      },
      {
        drugClass: 'Tosilizumab (Anti-IL-6) / Metotreksat',
        action: 'individualize',
        actionLabel: 'ROMATOLOJİ PLANIYLA · ENFEKSİYONDA CRP MASKELENİR!',
        timing: 'Büyük elektif cerrahide Tosilizumab doz aralığı sonuna planlanır',
        rationale: 'Yara enfeksiyonu riski ve normal CRP ile gizlenen sepsis tehlikesi.',
      },
      {
        drugClass: 'Aspirin (Eşlik Eden KAH/İnme veya Büyük Damar Stenozu İçin Alıyorsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Kesilmeden devam',
        rationale: 'Kraniyal ve kardiyovasküler trombotik olayları azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Görme Tehditli GCA (Amaurosis Fugax, Diplopi, Yeni Görme Kaybı) veya Yeni Tanı Tedavisiz Aktif GCA',
      decision: 'defer',
      decisionLabel: 'TEMPORAL BİYOPSİ & ACİLLER DIŞINDA TÜM ELEKTİF CERRAHİLERİ ERTELE!',
      detail: 'Önce yüksek doz/pulse kortikosteroidle inflamasyon baskılanıp görme stabilize edilmelidir.',
    },
    {
      condition: 'Değerlendirilmemiş Geniş Torasik Aort Anevrizması veya Semptomatik Subklavyen/Karotis Stenozu',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Torasik BT Anjiyo / KVC Değerlendirmesi',
      detail: 'Rüptür eşiğindeki aort anevrizması öncelikli yönetilmelidir.',
    },
    {
      condition: 'Remisyondaki Stabil GCA (Temporal Biyopsi veya Non-Vasküler Elektif Cerrahi)',
      decision: 'proceed',
      decisionLabel: 'OPTİK SİNİR KORUMASI (MAP ≥ BAZAL) & STRES DOZ STEROİDLE DEVAM',
      detail: 'İki kol ölçümü, stres doz steroid, göz/cilt koruması ve glukoz kontrolüyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Aktif görme semptomları (amaurosis fugax, bulanıklık, diplopi), baş ağrısı, çene klodikasyonu (ağız açıklığı!) ve polimiyalji romatika (omuz/kalça sertliği!) sorgulanır.',
        'Her iki koldan kan basıncı ölçülür (> 15 mmHg fark = subklavyen tutulumu!), bazal görme keskinliği ve kronik steroid doz/süresi kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'ESR/CRP (aktiflik kontrolü — Tosilizumab kullananlarda güvenilmez!), tam kan sayımı (anemi!), glukoz/HbA1c, elektrolitler ve böbrek fonksiyonları.',
        'Yaşlı/büyük damar GCA hastasında güncel akciğer grafisi, EKG ve mümkünse torasik aort genişlemesi açısından TTE/BT kaydı kontrol edilir.',
      ],
      optimizationAndConsults: [
        'Görme tehdidi veya aktif alevlenmede acil Romatoloji + Göz Hastalıkları konsültasyonu; perioperatif stres doz steroid ve kan şekeri protokolü belirlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Temporal arter biyopsisi neredeyse her zaman lokal anestezi + hafif sedasyonla yapılır. Non-vasküler cerrahide MAP’ı bazalde tutan rejyonal veya dengeli genel anestezi seçilir.',
      ],
      monitoringAndAccess: [
        'Sağlam (yüksek basınçlı) koldan NIBP + majör/prone/kanamalı cerrahide invaziv arter hattı! 5-derivasyon EKG, saatlik kan şekeri ve Hb kontrolü.',
      ],
      airwayManagement: [
        'Çene klodikasyonu ve yaşlı/osteoporotik servikal omurga nedeniyle nazik video laringoskopi; temporal bölge hassasiyetinde maske/kafa bandı basısı önlenir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda IV Hidrokortizon 50–100 mg + IV Pantoprazol; hazır Fenilefrin/Noradrenalin ile MAP ≥ bazalin %95–110’u korunur, aort tutulumu varsa HT pikleri Esmolol/Remifentanil ile engellenir.',
      ],
      ventilationFluidPosition: [
        'Gözler silikon bantla özenle kapatılır; prone/omurga cerrahisinde baş 10–15° yukarıda, göz küresine sıfır bası, 15–20 dk’da bir göz kontrolü ve aşırı kristalloidle venöz ödemden kaçınma! Osteoporotik kemikler ve steroid cildi bol jel pedle korunur.',
      ],
      emergenceAndExtubation: [
        'Sakin, HT piksiz ekstübasyon; uyanır uyanmaz her iki gözle görme kontrolü yapılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da görme keskinliği, kan basıncı, kan şekeri ve Hb takip edilir; yeni görme bulanıklığı/kaybında acil oftalmoloji + pulse steroid protokolü işletilir.',
      ],
      analgesiaStrategy: [
        'Parasetamol + lokal/rejyonal analjezi + düşük doz opioid (NSAİİ’lerden GİS kanama/böbrek riski nedeniyle kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Stres doz steroid kademeli olarak bazal oral Prednizolon dozuna dönülür; Tosilizumab kullanan hastada yara enfeksiyonu/sepsis belirtileri CRP normal olsa bile klinik olarak yakından izlenir.',
      ],
    },
  },
  crisisProtocol: {
    title: 'Postoperatif Akut Görme Kaybı (AION / POVL) veya Steroid Yoksunluğu Adrenal Krizi',
    subtitle: 'Uyanma Sonrası Bulanık Görme / Körlükte Acil Optik Sinir Kurtarma',
    triggers: [
      'İntraoperatif hipotansiyon, akut kanama/anemi (Hb < 8 g/dL) veya prone pozisyonda göz basısı/venöz konjesyon',
      'Kortikosteroidin atlanması (GCA alevlenmesi veya refrakter hipotansif adrenal kriz)',
    ],
    recognition: [
      'PACU’da tek veya çift gözde ani görme kaybı, karanlık alan, belirgin bulanıklık veya rölatif afferent pupiller defekt (RAPD)',
      'Sıvıya ve vazopresöre dirençli açıklanamayan hipotansiyon + hipoglisemi/hiponatremi (adrenal kriz!)',
    ],
    immediateSteps: [
      '1. OPTİK SİNİR PERFÜZYONUNU SANİYELER İÇİNDE YÜKSELT: Baş 15–30° yukarı, FiO₂ 1,0 ver, Fenilefrin/Noradrenalin ile MAP’ı bazalin %110’una çıkar ve Hb < 9–10 g/dL ise acil eritrosit süspansiyonu transfüze et!',
      '2. ACİL PULSE STEROİD & OFTALMOLOJİ / ROMATOLOJİ: Aktif GCA / AION şüphesinde vakit kaybetmeden IV Metilprednizolon 500–1000 mg (diğer gözü kurtarmak için!) ve acil Göz Hastalıkları muayenesi (fundoskopi / GİB ölçümü!) başlat!',
      '3. ADRENAL KRİZ İSE: Derhal IV Hidrokortizon 100 mg bolus + %0,9 NaCl/dengeli sıvı + dekstroz (hipoglisemi varsa) ver!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Refrakter Hipotansiyon Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Aktif görme tehdidi (amaurosis fugax/diplopi) dışlandı; yüksek doz kortikosteroid ASLA kesilmedi ve IV Hidrokortizon stres dozu hazırlandı',
    'Her iki koldan tansiyon ölçüldü (> 15 mmHg fark?); sağlam kol seçildi ve gizli torasik aort anevrizması (17x risk!) tarandı',
    'Optik sinir koruması (MAP ≥ bazal, Hb ≥ 8–9 g/dL, prone/göz basısı ✕!) ve uyanma dakikasında görme kontrolü planlandı',
    'Çene klodikasyonu (ağız açıklığı), kırılgan steroid cildi (silikon bant!), osteoporoz pedlemesi, kan şekeri takibi ve IV PPI sağlandı',
    'NSAİİ’ler dışlandı; Tosilizumab kullanan hastada CRP’nin post-op enfeksiyonu maskeleyeceği ekibe bildirildi',
  ],
  contextualLinks: [
    {
      label: 'Takayasu Arteriti (Diğer Büyük Damar Vasküliti & 2 Kol Farkı)',
      href: '#arac=comorbidities&sub=takayasu-arteritis',
      badge: 'Vaskülit',
    },
    {
      label: 'Aort Anevrizması (GCA’da 17 Kat Artmış Torasik Aort Anevrizması)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Subklavyen Çalma Sendromu (Büyük Damar Vasküliti & Sağlam Kol Kuralı)',
      href: '#arac=comorbidities&sub=subclavian-steal-syndrome',
      badge: 'Vasküler',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral & Oftalmik Perfüzyon)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif Stres Dozu & Adrenal Kriz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Pantoprazol Protokolü (Yüksek Doz Steroidde GİS Ülser Koruması)',
      href: '#tedavi=pantoprazole',
      badge: 'İlaç',
    },
    {
      label: 'Perioperatif Görme Kaybı (POVL) & Nöro-Oftalmolojik Koruma (AION / PION · CRAO · Venöz · Kortikal Körlük)',
      href: '#arac=comorbidities&sub=perioperative-visual-loss',
      badge: 'Nöro-Oftalmoloji',
    },
    {
      label: 'Norepinefrin Protokolü (Optik Sinir Perfüzyon Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis & Dejaco C, et al. EULAR 2023/2024 LVV Recommendations.',
      type: 'guideline',
      note: 'Yüksek doz/pulse glukokortikoid sürekliliği, Tosilizumab kullanımı (CRP baskılanması) ve torasik aort anevrizması taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (ASA Task Force, Anesthesiology 2019).',
      type: 'textbook',
      note: 'AION/POVL önlemleri (MAP ≥ bazal, Hb koruması, göz basısı ✕), subklavyen darlık, çene klodikasyonu ve stres doz steroid yönetimi.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Giant cell arteritis (ORPHA:397).',
      type: 'orphan',
      note: 'ORPHA:397 kraniyal ve büyük damar fenotipleri, geç aortik anevrizma komplikasyonları ve görme kaybı profilaksisi.',
    },
  ],
};
