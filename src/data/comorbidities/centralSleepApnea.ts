import { ComorbidityDefinition } from '../../types/comorbidities';

export const centralSleepApnea: ComorbidityDefinition = {
  id: 'central-sleep-apnea',
  name: 'Santral Uyku Apnesi (CSA) Sendromları',
  englishName:
    'Central Sleep Apnea (CSA) Syndromes — Cheyne–Stokes (HFrEF), Opioid-Induced CSA, Brainstem/Chiari & CCHS (Ondine’s Curse · ORPHA:661)',
  shortCode: 'Santral Apne (CSA)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler'],
  aliases: [
    'Santral Uyku Apnesi',
    'Central Sleep Apnea',
    'CSA',
    'CSR',
    'Cheyne-Stokes',
    'Cheyne Stokes Solunumu',
    'Opioid İndüklü Santral Apne',
    'Ataksik Solunum',
    'Biot Solunumu',
    'Treatment-Emergent CSA',
    'TECSA',
    'Kompleks Uyku Apnesi',
    'ASV',
    'Adaptif Servo-Ventilasyon',
    'BiPAP-ST',
    'TPNS',
    'Frenik Sinir Stimülatörü',
    'remede',
    'CCHS',
    'Konjenital Santral Hipoventilasyon',
    'Ondine Laneti',
    'Ondine Curse',
    'PHOX2B',
    'ORPHA:661',
  ],
  tags: [
    { label: 'Solunum Çabası YOK · Sessiz Apne (Horlama/Çırpınma Olmaz!)', tone: 'rose' },
    { label: '2 Zıt Fenotip: Non-Hiperkapnik (HFrEF/CSR) vs Hiperkapnik (Opioid/CCHS)', tone: 'indigo' },
    { label: 'Standart CPAP Yetersiz Olabilir · BiPAP-ST (Backup Rate) & EtCO₂ Şart!', tone: 'amber' },
    { label: 'AASM 2025 · SERVE-HF / ADVENT-HF · CCHS (ORPHA:661)', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · AASM CSA 2025 · SERVE-HF (NEJM 2015) · ADVENT-HF (Lancet RM 2024) · OrphanAnesthesia CCHS (ORPHA:661) · Stoelting’s 8. Baskı',
  summary:
    'Santral Uyku Apnesi (**CSA**) sendromları, üst havayolu tıkanıklığından (OSA) farklı olarak **beyin sapı solunum merkezinden diyafram ve solunum kaslarına giden santral dürtünün geçici olarak kesilmesi** (`≥ 10 sn` hava akımı yokluğu + **torakoabdominal solunum çabasının OLMAMASI**) ile karakterize heterojen bir hastalık grubudur. Anestezi yönetimi, altta yatan **2 zıt fizyolojik fenotipe** göre tamamen ayrışır: (1) **Hiperventilasyon / Yüksek Loop Gain Fenotipi (Non-hiperkapnik):** Başta **HFrEF’te Cheyne–Stokes solunumu (CSR)** (%30–50 sıklık!), inme, yüksek irtifa ve tedaviyle ortaya çıkan CSA (TECSA) — hiperventilasyon `PaCO₂`’yi apneik eşiğin altına düşürür. (2) **Hipoventilasyon / Baskılanmış Dürtü Fenotipi (Hiperkapnik):** **Kronik opioid kullanımı (ataksik/Biot solunumu!)**, beyin sapı/Chiari lezyonları ve nadir **Konjenital Santral Hipoventilasyon Sendromu (CCHS / Ondine Laneti — `ORPHA:661`, `PHOX2B`)** — hasta ağır hiperkapniye rağmen solunum çabası göstermez. Kritik perioperatif ilkeler: **opioid ve sedatiflerden azami kaçınma**, **intraoperatif aşırı hiperventilasyon yapmama**, **sürekli kapnografi (EtCO₂/TcCO₂)**, HFrEF’te ampirik ASV başlatmama ve hiperkapnik CSA’da **yedek frekanslı (backup rate) BiPAP-ST / mekanik ventilasyon** hazırlığıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SESSİZ APNE & FENOTİP TUZAKLARI',
    message:
      '1) OSA’NIN AKSİNE CSA’DA GÜRÜLTÜLÜ HORLAMA VEYA GÖĞÜS ÇIRPINMASI OLMAZ — HASTA SESSİZCE SOLUMAYI DURDURUR! EK O₂ ALTINDA SpO₂ %98 GÖRÜNÜRKEN ÖLÜMCÜL HİPERKAPNİ VE ARREST GELİŞİR (SÜREKLİ EtCO₂ / TcCO₂ ZORUNLUDUR)! 2) HİPERKAPNİK CSA’DA (OPİOİD, BEYİN SAPI, CCHS) STANDART CPAP SOLUNUM TETİKLEMEZ VE TEK BAŞINA YETERSİZDİR — MUTLAKA YEDEK FREKANSLI (BACKUP RATE) BiPAP-ST VEYA MEKANİK VENTİLASYON GEREKİR! 3) HFrEF (LVEF ≤ %45) + CSA/CSR HASTASINDA KARDİYOLOJİ/UYKU ONAYI OLMADAN AMPİRİK ASV BAŞLATMA (SERVE-HF KARDİYOVASKÜLER MORTALİTE ARTIŞI!). 4) OPİOİD + BENZODİAZEPİN / GABAPENTİNOİD SİNERJİSİ VE BAZAL PCA İNFÜZYONU KESİNLİKLE YASAKTIR! 5) TPNS (remedē®) İMPLANTLI HASTADA MRI KESİNLİKLE KONTRENDİKEDİR!',
  },
  cockpitHighlights: [
    {
      label: 'OSA’dan Temel Fark',
      value: 'ÇABA YOK · SESSİZ ARREST',
      detail: 'Torakoabdominal çaba yok! Nabız oksimetresi tek başına geç kalır → sürekli EtCO₂ / TcCO₂ + solunum hızı şart.',
      tone: 'rose',
    },
    {
      label: 'İki Zıt Fenotip',
      value: 'HFrEF/CSR vs Opioid/CCHS',
      detail: 'Non-hiperkapnik (PaCO₂ ↓): Hiperventilasyondan kaçın! Hiperkapnik (PaCO₂ ↑): Backup-rate BiPAP-ST / mekanik vent!',
      tone: 'indigo',
    },
    {
      label: 'HFrEF & ASV Kuralı',
      value: 'SERVE-HF vs ADVENT-HF',
      detail: 'LVEF ≤ %45 HFrEF’te önce GDMT optimize et; ampirik ASV başlatma (SERVE-HF uyarısı · ADVENT-HF 2024 modern cihaz nüansı).',
      tone: 'amber',
    },
    {
      label: 'Opioid & İmplante Cihaz',
      value: 'Opioid-Free/Sparing · TPNS/MRI ✕',
      detail: 'Rejyonal 1. tercih; BZD/bazal PCA ✕; remedē® TPNS’de MRI YASAK, koter/CIED etkileşimi kontrol et!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Santral Apne Mekanizması (OSA ile Temel Fark): OSA’da medüller solunum merkezi sağlamdır ve tıkalı farinkse karşı güçlü inspiratuar çaba üretir; **CSA’da ise medüller ritim jeneratörü (pre-Bötzinger kompleksi) ve kemoreseptör döngüsü durur** → `≥ 10 sn` boyunca hem hava akımı hem torakoabdominal hareket sıfırlanır. Hasta “nefes alamadığı için boğulmaz”, sessizce solumayı bırakır!',
    'Yüksek Loop Gain / Hiperventilasyon Fenotipi (Non-Hiperkapnik CSA — HFrEF Cheyne–Stokes): Kalp yetersizliğinde pulmoner venöz konjesyon (J-reseptör uyarısı) hiperventilasyon yaratır, düşük kardiyak debi akciğer–karotis cisimciği dolaşım süresini uzatır (`30–60 sn` uzun siklüs!). Artmış kemoreseptör duyarlılığı (`high loop gain`) nedeniyle `PaCO₂` **apneik eşiğin altına** düşer → santral apne → `PaCO₂` yükselir → kreşendo–dekreşendo **Cheyne–Stokes solunumu (CSR)** döngüsü kilitlenir!',
    'Deprese Solunum Dürtüsü Fenotipi (Hiperkapnik CSA — Opioid, Beyin Sapı, CCHS): Kronik opioidler (özellikle **Metadon**, yüksek doz Oksikodon/Fentanil — > 100–200 MME/gün) doğrudan beyin sapı μ-reseptörlerini inhibe ederek düzensiz **ataksik / Biot solunumu** ve uzamış santral apnelere yol açar. Benzer şekilde medüller inme, Chiari I malformasyonu, posterior fossa tümörleri ve **CCHS (`ORPHA:661`, `PHOX2B` mutasyonu)** CO₂/O₂ kemoreseptör yanıtını tamamen yok eder!',
    'İntraoperatif Hiperventilasyon & Post-Op Apneik Eşik Paradoksu: İntraoperatif agresif mekanik hiperventilasyonla `PaCO₂`’yi `25–30 mmHg` düzeyine düşürmek, yüksek loop gain’li (non-hiperkapnik) CSA hastasında ekstübasyon sonrası şiddetli santral apneleri tetikler; buna karşılık opioid/sedatif artığı hiperkapnik CSA hastasında solunum merkezini tamamen susturur!',
  ],
  severityClassification: {
    title: 'CSA Klinik Fenotip & Perioperatif Risk Sınıflaması (ICSD-3-TR & AASM 2025)',
    rows: [
      {
        stage: 'HFrEF / HFpEF İlişkili CSA + Cheyne–Stokes Solunumu (CSR)',
        criteria: 'Non-hiperkapnik (`PaCO₂` normal/düşük), uzun siklüslü (≥ 40 sn) kreşendo–dekreşendo solunum; HFrEF hastalarının %30–50’sinde görülür!',
        anestheticImplication:
          '**Çift risk (Düşük EF + CSA)!** Primer odak **HFrEF hemodinamik/GDMT optimizasyonudur**. İntraoperatif hiperventilasyondan kaçın; ampirik ASV başlatma (**SERVE-HF** uyarısı); post-op sürekli telemetri + SpO₂ + EtCO₂ + düşük akımlı O₂/CPAP.',
      },
      {
        stage: 'Opioid / İlaç İndüklü CSA (Kronik Opioid / Metadon / Baklofen / Sodyum Oksibat)',
        criteria: 'Hiperkapnik veya ataksik (**Biot**) düzensiz solunum; sıklıkla OSA ile örtüşür; kronik opioid alanların %20–30’unda mevcuttur',
        anestheticImplication:
          '**Ekstrem OIRD riski + eş zamanlı opioid toleransı (ağrı kontrolü zor)!** Rejyonal/multimodal (Ketamin, Deksmedetomidin, Lidokain) zorunlu; BZD/gabapentinoid ✕; bazal PCA ✕; post-op **BiPAP-ST (backup rate!)** veya ASV (non-HFrEF’te) + sürekli EtCO₂!',
      },
      {
        stage: 'Nörolojik / Yapısal Santral CSA (Beyin Sapı İnmesi, Chiari I, Posterior Fossa, Yüksek Servikal)',
        criteria: 'Santral kemoreseptör / solunum merkezi hasarı; yutma/öksürük refleks kaybı (bulber tutulum) eşlik edebilir',
        anestheticImplication:
          '**Aspirasyon + ani post-op santral apne riski!** Kısa etkili ajanlar, tam NMB derlenmesi (`TOFR ≥ 0,95`), yutma/öksürük doğrulaması olmadan ekstübe etme; post-op **YBÜ + BiPAP-ST / mekanik ventilasyon** hazırlığı!',
      },
      {
        stage: 'Konjenital Santral Hipoventilasyon (CCHS / Ondine Laneti — ORPHA:661 · PHOX2B)',
        criteria: 'Nadir öksüz hastalık (1/200.000); uykuda (ve ağır NPARM’da uyanıkken) otonom solunum kontrolü YOK + global disotonomi (asistoli, Hirschsprung %20, nöroblastom)',
        anestheticImplication:
          '**GÜNÜBİRLİK CERRAHİ GENELLİKLE YASAK · MUTLAK YBÜ!** Uykuya daldığı an (veya sedasyon/anesteziyle) solunum tamamen durur! **OrphanAnesthesia** uyarınca post-op kontrollü ventilasyon / ev ventilatörü (trakeostomi/NIV/diyafram pacer) + sürekli EtCO₂/TcCO₂ + **Atropin/pacing** hazır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce CSA Fenotipini Ayırt Et: Non-Hiperkapnik (HFrEF/CSR) vs Hiperkapnik (Opioid/Beyin Sapı/CCHS)!',
      content:
        'AASM 2025’in bir numaralı ilkesi: **Altta yatan nedeni tanı ve optimize et!** HFrEF’te ana risk düşük kardiyak debi ve aritmidir (EKO/BNP/GDMT); kronik opioidde ana risk ataksik solunum ve OIRD’dir; CCHS’de (`ORPHA:661`) ise disotonomi (ani sinüs duraklaması/asistoli!) ve uykuda mutlak ventilatör bağımlılığıdır!',
    },
    {
      number: 2,
      title: 'Rejyonal / Lokal Anesteziyi 1. Tercih Yap — Opioid-Free / Opioid-Sparing Strateji Kur!',
      content:
        'Santral solunum dürtüsü zaten kırılgan veya baskılanmış olan CSA hastasında periferik sinir bloğu, lokal veya nöraksiyel anestezi (hidrofilik intratekal/epidural morfin OLMADAN!) genel anesteziye üstündür. Genel anestezi şartsa **Propofol/Desfluran-Sevofluran + Remifentanil + Deksmedetomidin + düşük doz Ketamin + Parasetamol + NSAİİ** ile rezidüel opioid yükünü sıfıra yakın tut!',
    },
    {
      number: 3,
      title: 'Benzodiazepin, Gabapentinoid + Opioid Sinerjisi & Bazal PCA İnfüzyonundan Kesinlikle Kaçın!',
      content:
        'Benzodiazepinler, gabapentin/pregabalin, baklofen, kas gevşeticiler ve bazal infüzyonlu opioid PCA beyin sapı solunum merkezini doğrudan susturur. **Kronik opioid kullanan CSA hastasında** ise bazal kronik opioid (yoksunluğu önlemek için) sürdürülürken ek akut ağrı **rejyonal blok + Ketamin + Lidokain + Deksmedetomidin** ile yönetilir!',
    },
    {
      number: 4,
      title: 'İntraoperatif Aşırı Hiperventilasyon Yapma (`PaCO₂`’yi Apneik Eşiğin Altına Düşürme)!',
      content:
        'Özellikle yüksek loop gain’li non-hiperkapnik CSA’da (HFrEF/CSR, idiyopatik CSA) intraoperatif `PaCO₂ < 30–32 mmHg` düzeyine hiperventile etmek, uyanma sırasında santral solunum dürtüsünün geri dönüşünü geciktirir ve ağır santral apne siklüslerini tetikler! **Normokapni (`PaCO₂ 35–42 mmHg`; kronik hiperkapnide hastanın bazal `PaCO₂`’si)** hedefle!',
    },
    {
      number: 5,
      title: 'Doğru Post-Op Solunum Cihazını Seç: Hiperkapnik CSA’da BiPAP-ST (Backup Rate) · HFrEF’te SERVE-HF Kuralı!',
      content:
        'Standart CPAP, santral solunum çabası kesildiğinde nefes başlatamaz! **Hiperkapnik CSA** (opioid, beyin sapı, CCHS) hastalarında **yedek solunum hızı (backup rate) olan BiPAP-ST / AVAPS** veya ev ventilatörü PACU’da hazır olmalıdır. **HFrEF (`LVEF ≤ %45`)** hastasında ise kardiyoloji/uyku onayı olmadan ampirik ASV başlatma (**SERVE-HF** uyarısı); hastanın mevcut reçeteli cihazını/ayarlarını doğrula!',
    },
    {
      number: 6,
      title: 'Sürekli Kapnografi (EtCO₂ / TcCO₂) Olmadan Post-Op İzlem Yapma — Nabız Oksimetresine Güvenme!',
      content:
        'CSA’da hasta sessizce hipoventile olur; ek O₂ verilirken `SpO₂ %96–99` kalabilir ve oksimetre alarm çaldığında `PaCO₂` çoktan `80–100 mmHg`’ya ulaşıp solunum arresti başlamıştır! PACU ve serviste/YBÜ’de **sürekli EtCO₂ (veya CCHS/ağır hiperkapnide TcCO₂) + solunum hızı + telemetri + saatlik sedasyon skoru** esastır.',
    },
    {
      number: 7,
      title: 'Kantitatif TOF (`TOFR ≥ 0,95`) + Sugammadeks & İmplante Cihaz (TPNS / Diyafram Pacer) Güvenliği!',
      content:
        'Hafif rezidüel NMB dahi kırılgan solunum kontrolünü çökertir → **kantitatif `TOFR ≥ 0,95` + Sugammadeks** ile tam derlenme ve **%100 uyanık** ekstübasyon şarttır! Hastada **transvenöz frenik sinir stimülatörü (remedē® TPNS)** veya **CCHS diyafram pacer’ı** varsa pre-op koter, CIED etkileşimi ve **MRI yasağı** protokolünü uygula!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Benzodiazepin Premedikasyonu & Uzun Etkili Sedatifler (Midazolam, Diazepam, Lorazepam)',
        detail:
          'Beyin sapı solunum merkezini ve kemoreseptör yanıtını doğrudan baskılar; özellikle opioid/CSA zeminde sessiz santral apne ve solunum arresti tetikler.',
        alternative: 'Sözel anksiyoliz; gerekirse çok düşük doz Deksmedetomidin (sürekli EtCO₂ altında!)',
      },
      {
        agent: 'Opioid PCA’da Bazal (Sürekli Arka Plan) İnfüzyon & Gabapentinoid + Opioid Kombinasyonu',
        detail:
          'Uyku/sedasyon sırasında santral solunum dürtüsü düştüğünde sürekli opioid akışı ve gabapentin/pregabalin sinerjisi ölümcül OIRD ve sessiz gece arrestine yol açar.',
        alternative: 'Rejyonal blok + Parasetamol + NSAİİ + düşük doz Ketamin + IV Lidokain; zorunluysa yalnızca bolus PCA + sürekli EtCO₂',
      },
      {
        agent: 'HFrEF (LVEF ≤ %45) + Dominant CSA’da Ampirik / Eski Nesil ASV Başlatılması (SERVE-HF!)',
        detail:
          'SERVE-HF (NEJM 2015) çalışmasında HFrEF’te (`LVEF ≤ %45`) ASV kullanımı kardiyovasküler mortaliteyi anlamlı artırmıştır (`HR 1,34`). ADVENT-HF (2024) modern cihazda mortalite artışı göstermese de, HFrEF’te perioperatif ampirik ASV başlatılmamalıdır!',
        alternative: 'HFrEF GDMT optimizasyonu, düşük akımlı O₂ (hipoksemi varsa), seçilmiş vakada CPAP veya Kardiyoloji/Uyku ekibiyle onaylı cihaz',
      },
      {
        agent: 'Yedek Frekanssız BiPAP (BiPAP-S — AASM 2025 Önermez!) & Hiperkapnik CSA’da Tek Başına Standart CPAP',
        detail:
          'AASM 2025 kılavuzu CSA’da **yedek frekanssız (backup rate olmayan) BiPAP-S** kullanımına KARŞI öneride bulunur: yüksek basınç desteği CO₂’yi yıkayarak `PaCO₂`’yi apneik eşiğin altına düşürür ve santral apneleri ağırlaştırır! Hiperkapnik CSA/CCHS’de standart CPAP da nefes başlatamaz.',
        alternative: 'Yedek frekanslı BiPAP-ST (BUR) / AVAPS / kontrollü mekanik ventilasyon + sürekli EtCO₂/TcCO₂',
      },
      {
        agent: 'remedē® Transvenöz Frenik Sinir Stimülatörü (TPNS) Olan Hastada MRI & Diatermi',
        detail:
          'ZOLL remedē® TPNS sistemi MRI-uyumlu DEĞİLDİR (kalıcı sinir/doku hasarı ve cihaz arızası!); kısa dalga/mikrodalga diatermi kesinlikle kontrendikedir.',
        alternative: 'BT (cihaz KAPALI konumda!) veya USG; cerrahide bipolar koter tercih et',
      },
    ],
    caution: [
      {
        agent: 'Nöraksiyel Hidrofilik Opioidler (İntratekal / Epidural Morfin)',
        detail:
          'Rostral BOS yayılımıyla medüller solunum merkezine ulaşıp **6–24 saat sonra geç santral solunum arresti** yapabilir! CSA hastasında mümkünse lokal anestezik (opioidsiz) blok seç; morfin verildiyse 24 saat kesintisiz EtCO₂ + oksimetri + saatlik sedasyon izlemi zorunludur.',
      },
      {
        agent: 'Kronik Opioid Kullanan CSA Hastasında Akut Opioid Kesimi vs Aşırı Doz',
        detail:
          'Kronik bazal opioidin (ör. Metadon/Fentanil bant) aniden kesilmesi şiddetli yoksunluk, sempatik fırtına ve hiperaljezi yapar; buna karşılık ek yüksek doz parenteral opioid ataksik solunum/apneyi patlatır → bazal idameyi koruyup akut ağrıyı **non-opioid/rejyonal** ile çöz!',
      },
      {
        agent: 'İnhalasyon Ajanları (Özellikle Yüksek MAK Rezidü) & CCHS’de Propofol/Otonom İnstabilite',
        detail:
          'Sub-anestezik rezidüel volatil konsantrasyonları dahi (`0,1–0,2 MAK`) periferik/santral kemoreseptör yanıtını ağır biçimde köreltir! CCHS’de ayrıca global disotonomi nedeniyle indüksiyonda ani **bradikardi/asistoli ve hipotansiyon** gelişebilir — Atropin/Vazopressör hazır olsun!',
      },
      {
        agent: 'Asetazolamid (Kronik CSA Tedavisinde Kullanılan Karbonik Anhidraz İnhibitörü — AASM 2025)',
        detail:
          'Hafif metabolik asidoz oluşturarak solunum dürtüsünü uyarır; pre-op **hipokalemi**, **hiperkloremik non-anyon gap metabolik asidoz** ve **böbrek taşı/sülfonamid alerjisi** açısından elektrolit ve AKG kontrolü gerekir!',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Lokal Anestezi & Periferik Sinir Blokları (Opioidsiz / Düşük Sedasyonlu)',
        detail:
          'Santral solunum merkezini hiç baskılamadan mükemmel analjezi sağlar ve post-op santral apne/ventilatör bağımlılığı riskini en aza indirir.',
      },
      {
        agent: 'Deksmedetomidin (Solunum Dürtüsünü En İyi Koruyan Sedatif/Adjuvan)',
        detail:
          'Opioid ve benzodiazepinlerin aksine santral hiperkapnik solunum dürtüsünü büyük ölçüde korur; intraoperatif opioid-sparing infüzyonda idealdir (CCHS’de disotonomik bradikardi riskine karşı dikkatli titre et!).',
      },
      {
        agent: 'Kısa Etkili İdame & Multimodal Analjezi (Propofol / Desfluran-Sevofluran · Remifentanil · Düşük Doz Ketamin · IV Lidokain · Parasetamol)',
        detail:
          'Hızlı eliminasyonla rezidüel santral depresyon bırakmaz; Ketamin (0,25–0,5 mg/kg) solunum dürtüsünü koruyarak kronik opioidli CSA hastalarında mükemmel analjezik köprü sağlar.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOF ≥ 0,95 Doğrulamasıyla)',
        detail:
          'Solunum kaslarında ve diyaframda rezidüel nöromusküler blok kalmasını kesin biçimde önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi Pozitif Basınç Cihazı (BiPAP-ST / AVAPS / CPAP / ASV) veya Ev Ventilatörü',
        action: 'continue',
        actionLabel: 'AMELİYAT GÜNÜ GETİR · AYARLARI DOĞRULA & PACU’DA TAK!',
        timing: 'Cihaz + maske + güncel basınç/backup-rate raporu hastaneye getirilir; post-op uykuya geçmeden hemen uygulanır.',
        rationale:
          'Özellikle hiperkapnik CSA ve CCHS hastaları uyuduklarında/sedatize olduklarında cihazsız güvenli ventile olamazlar; HFrEF hastasında mevcut cihaz modu (CPAP vs ASV) kardiyoloji raporuyla doğrulanır.',
      },
      {
        drugClass: 'Oral Asetazolamid (AASM 2025 CSA Tedavisi)',
        action: 'continue',
        actionLabel: 'GENELLİKLE DEVAM · PRE-OP K⁺ VE AKG KONTROL ET',
        timing: 'Elektrolit bozukluğu/ağır asidoz yoksa sürdürülür; pre-op serum K⁺ ve HCO₃⁻ kontrol edilir.',
        rationale:
          'Hafif metabolik asidozla apneik eşiği düşürüp loop gain’i stabilize eder; ancak hipokalemi ve metabolik asidoz intraoperatif aritmi/NMB etkisini değiştirebilir.',
      },
      {
        drugClass: 'HFrEF GDMT İlaçları (β-Bloker, ARNI/ACEi, MRA, SGLT2i, Diüretik)',
        action: 'individualize',
        actionLabel: 'HFrEF PROTOKOLÜNE GÖRE DEVAM / OPTİMİZE ET',
        timing: 'β-bloker devam; ARNI/ACEi hipotansiyon riskine göre, SGLT2i eDKA riskine göre 3–4 gün önce kesilir.',
        rationale:
          'HFrEF ilişkili CSA/CSR’nin en etkili tedavisi kalp yetersizliğinin optimal medikal tedavisidir (volüm yükü azaldıkça J-reseptör uyarısı ve CSR geriler!).',
      },
      {
        drugClass: 'Kronik Opioid Tedavisi (Opioid-İndüklü CSA’da)',
        action: 'individualize',
        actionLabel: 'ANİDEN KESME (YOKSUNLUK!) — EK OPİOİDİ MİNİMİZE ET',
        timing: 'Pre-op uzun vadede ağrı kliniğiyle doz azaltımı idealdir; ameliyat günü bazal doz korunup akut ağrı rejyonal/non-opioidle çözülür.',
        rationale:
          'Akut kesim yoksunluk ve ağrı krizi yaparken, kontrolsüz ek opioid dozları fatal santral solunum arresti tetikler.',
      },
      {
        drugClass: 'İmplante Frenik Sinir Stimülatörü (remedē® TPNS) veya CCHS Diyafram Pacer’ı',
        action: 'individualize',
        actionLabel: 'KOTER / CIED / MRI PROTOKOLÜNÜ UYGULA',
        timing: 'TPNS (remedē®): RF ablasyon/BT/yakın koterde KAPAT (OFF), bipolar kullan, MRI YASAK! CCHS Diyafram Pacer’ı: genel anestezide mekanik ventilasyona geçilince kapatılır, ekstübasyon/post-op uyanık-uyku planına göre yeniden açılır.',
        rationale:
          'EMI/koter cihaz arızası, frenik sinir hasarı veya eşlik eden kalp pili/ICD’de oversensing yaratabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse HFrEF + Ağır Cheyne–Stokes Solunumu (Ortopne, Akciğer Ödemi, Yüksek BNP, Kontrolsüz Aritmi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ OPTİMİZASYONU',
      detail:
        'HFrEF ilişkili CSR’de perioperatif mortaliteyi asıl belirleyen dekompanse kalp yetersizliğidir; diürez ve GDMT optimizasyonu şarttır.',
    },
    {
      condition: 'Yeni / İlerleyici Beyin Sapı Bulgusu, Kontrolsüz Kronik Hiperkapnik Solunum Yetmezliği (PaCO₂ > 50–55 mmHg / pH < 7,35) veya CCHS’de Güncel Holter/EKO/Ventilatör Planı Yokluğu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS / NÖROLOJİ / YBÜ PLANI',
      detail:
        'Hiperkapnik CSA ve CCHS hastalarında post-op mekanik ventilasyon / BiPAP-ST ve YBÜ yatağı kesinleştirilmeden elektif cerrahiye alınmamalıdır.',
    },
    {
      condition: 'Stabil, Optimize HFrEF / Stabil İdiyopatik veya Tedavi Altındaki CSA (Ev Cihazı Mevcut, Etyoloji Biliniyor)',
      decision: 'proceed',
      decisionLabel: 'MONİTÖRİZE KOŞULLARDA İLERLENEBİLİR',
      detail:
        'Rejyonal/opioid-sparing plan, ev cihazının (BiPAP-ST/CPAP) PACU’da hazır olması ve sürekli EtCO₂/oksimetri izlemiyle güvenle yapılabilir (orta-ağır hiperkapnik CSA ve CCHS’de günübirlik taburculuk YAPILMAZ!).',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etyoloji ve fenotipi kesinleştir: **Kalp yetersizliği / AF / inme** (non-hiperkapnik CSR)? **Kronik opioid / Metadon / baklofen** (ataksik Biot solunumu)? **Beyin sapı / Chiari I / servikal patoloji**? **CCHS / `PHOX2B` / ailede ani uyku ölümü**?',
        'Ev cihazını sorgula: **CPAP mı, BiPAP-ST (backup rate!) mı, ASV mi, trakeostomi/ev ventilatörü mü, TPNS (remedē®) veya diyafram pacer mı?** Cihazın son uyum/ayar raporunu gör.',
        'CCHS veya nörolojik CSA’da **disotonomi** (senkop, uzun sinüs duraklamaları, ortostatik hipotansiyon, ısı regülasyon bozukluğu, Hirschsprung/GÖRH) ve **bulber disfonksiyon** (disfaji, zayıf öksürük) muayenesi yap.',
      ],
      diagnosticsAndLabs: [
        '**Polisomnografi (PSG) raporu:** Santral apne indeksi (CAI), Cheyne–Stokes varlığı, ortalama/en düşük SpO₂ ve titrasyon modu.',
        '**Bazal Arteriyel Kan Gazı (AKG) & Elektrolitler:** Non-hiperkapnik (`PaCO₂ ≤ 38–40`) vs hiperkapnik (`PaCO₂ > 45`, `HCO₃⁻ ↑`) ayrımı ve Asetazolamid kullananlarda `K⁺ / Cl⁻ / HCO₃⁻` kontrolü.',
        '**EKO & 12-Derivasyon EKG / Holter:** HFrEF’te LVEF (`≤ %45` vs `> %45` — ASV kuralı!), RV/sPAP (kronik hipoksemiye sekonder Grup 3 PH!), CCHS’de **72 saat Holter** (asemptomatik `> 3 sn` sinüs duraklamaları / asistoli riski — kalp pili endikasyonu!).',
      ],
      optimizationAndConsults: [
        'HFrEF’te Kardiyoloji (GDMT + volüm optimizasyonu); hiperkapnik CSA/CCHS’de Göğüs Hastalıkları / Uyku Tıbbı + **post-op YBÜ / ara YBÜ yatağı** (BiPAP-ST / invaziv ventilatör + sürekli EtCO₂/TcCO₂) ameliyat öncesi garanti altına alınır.',
        'Cihazı olan hastalar **kendi BiPAP-ST / ev ventilatörünü** ameliyat sabahı hastaneye getirmelidir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih:** Periferik sinir bloğu, lokal veya nöraksiyel anestezi (opioidsiz veya minimal lipofilik opioid + sedasyonsuz/çok hafif sedasyon + **sürekli EtCO₂**!). *CCHS notu (OrphanAnesthesia):* Otonom disfonksiyon ve olası sağ kalp yükü nedeniyle tek-doz spinal yerine **yavaş titre epidural** tercih edilir!',
        '**Genel Anestezi Gerekiyorsa:** Kısa etkili ajanlar (**Propofol veya Sevofluran/Desfluran + Remifentanil**), **multimodal opioid-sparing** zemin (Deksmedetomidin, düşük doz Ketamin, IV Lidokain, Parasetamol) ve kontrollü mekanik ventilasyon.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: **Sürekli EtCO₂** (rejyonal/sedasyon dahil!), **kantitatif TOF monitörü**, normotermi probu (CCHS’de hipotermi/hipertermi disotonomisi sık!).',
        'HFrEF + CSR, ağır hiperkapnik CSA veya CCHS’de: **İnvaziv arteriyel kateter** (seri AKG/PaCO₂ + hemodinamik stabilite) ve CCHS’de ani asistoliye karşı **eksternal pacing pedleri / Atropin** odada hazır!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu (`VT 6–8 mL/kg PBW`, PEEP 5–8 cmH₂O) ve **normokapni** (`PaCO₂ 35–42 mmHg`; kronik hiperkapnide hastanın bazal `PaCO₂`’si!). **Hiperventilasyondan kesinlikle kaçın** (`PaCO₂`’yi apneik eşiğin altına düşürme!).',
        'Sıvı Yönetimi: HFrEF + CSR hastasında **kısıtlayıcı övolemi** (pulmoner konjesyon artışı J-reseptörleri uyararak post-op CSR’yi şiddetlendirir!).',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Şartları: **Kantitatif `TOFR ≥ 0,95`** (Sugammadeks ile), rezidüel volatil ajan sıfıra yakın (`MAC < 0,1`), normotermi, **%100 uyanık**, düzenli spontan solunum + stabil `EtCO₂` ve **baş 30–45° yukarıda**.',
        '**CCHS (`ORPHA:661`) & Ağır Beyin Sapı CSA Kuralı:** Uykuya/sedasyona meyil sürerken ekstübe etme — çoğu CCHS hastası ameliyat sonrası doğrudan **YBÜ’de kendi ev ventilatörüne / trakeostomi ventilatörüne veya BiPAP-ST’ye** geçirilerek uyandırılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**Günübirlik Cerrahi:** Orta-ağır hiperkapnik CSA, opioid-indüklü CSA, HFrEF-CSR ve CCHS hastaları günübirlik gönderilmez! Yalnızca izole, hafif, lokal/rejyonal girişim geçiren ve ev ventilasyon planı kusursuz olan seçilmiş olgular bireyselleştirilir.',
        '**Sürekli Monitörizasyon:** En az **24 saat** (CCHS ve ağır vakalarda **24–72 saat YBÜ/ara YBÜ**) **sürekli kapnografi (EtCO₂ veya TcCO₂) + nabız oksimetresi + EKG telemetri + saatlik sedasyon skoru** izlenir; baş **30–45° yükseltilmiş** tutulur.',
        '**Solunum Desteği:** Hiperkapnik CSA’da **BiPAP-ST (backup rate!)** veya ev ventilatörü derhal başlatılır; HFrEF-CSR’de hipoksemi varsa düşük akımlı O₂ / onaylı CPAP (ampirik ASV ✕!).',
      ],
      analgesiaStrategy: [
        'Opioid-free / opioid-sparing multimodal protokol: Saatli **Parasetamol + NSAİİ** (HFrEF/KBY yoksa!) + **rejyonal blok/kateter** + düşük doz **Ketamin/Lidokain**.',
        'Opioid kesinlikle gerekirse: Yalnızca uyanık ve solunum hızı/EtCO₂ normal hastada, %50 azaltılmış boluslarla ve **ASLA bazal PCA infüzyonu olmadan** verilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'En yüksek risk penceresi: İlk **24 saat** (anestezik/opioid rezidüsü) ve **2.–4. gece** (uyku mimarisi/REM değişimi ve HFrEF sıvı mobilizasyonu!). Taburculuk öncesi ev cihazının (BiPAP-ST/CPAP/TPNS) sorunsuz çalıştığı ve hasta/aile eğitimi teyit edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'csa-aasm-2025-serve-advent',
      title: 'AASM 2025 CSA Tedavi Kılavuzu & SERVE-HF (2015) vs ADVENT-HF (2024) Özeti',
      badge: 'AASM 2025 · RCT',
      tone: 'indigo',
      items: [
        '**AASM 2025 Ana İlkesi:** Önce altta yatan nedeni optimize et (HFrEF GDMT, opioid azaltımı, nörolojik tedavi) ve yalnızca AHI sayısına değil **semptomlara/yaşam kalitesine** odaklan. Koşullu önerilen **6 tedavi seçeneği**: (1) **CPAP**, (2) **BiPAP-ST (backup rate — BUR)**, (3) **ASV**, (4) **Düşük akımlı O₂**, (5) **Oral Asetazolamid** ve (6) yeni eklenen **Transvenöz Frenik Sinir Stimülasyonu (TPNS — remedē®)**.',
        '**SERVE-HF (Cowie et al., NEJM 2015):** `LVEF ≤ %45` HFrEF + dominant CSA (`n=1325`) hastalarında eski nesil ASV, **kardiyovasküler mortaliteyi %34 artırdı (`HR 1,34`)** (yüksek pozitif intratorasik basıncın düşük debili kalpte preload’u azaltması ve “yararlı” telafi edici CSR’nin baskılanması hipotezi).',
        '**ADVENT-HF (Bradley et al., Lancet Respir Med 2024):** `LVEF ≤ %45` HFrEF + OSA/CSA hastalarında **modern düşük-basınçlı ASV** algoritması **mortalite artışı YAPMADI (`HR ~0,95`)** ve uyku kalitesini/yaşam kalitesini iyileştirdi. *Perioperatif Pratik Kural:* HFrEF hastasında kardiyoloji/uyku onayı olmadan **ampirik ASV başlatma**; hastanın halihazırda kullandığı reçeteli cihazı ve son EKO EF değerini mutlaka teyit et!',
      ],
    },
    {
      id: 'csa-cchs-ondine-orphan',
      title: 'Öksüz Alt Tip: Konjenital Santral Hipoventilasyon Sendromu (CCHS / Ondine Laneti · ORPHA:661)',
      badge: 'ORPHA:661 · OrphanAnesthesia',
      tone: 'rose',
      items: [
        '**Genetik & Fenotip:** Otozomal dominant **`PHOX2B`** gen mutasyonu (4p12; >%90 PARM, ~%10 ağır NPARM). İnsidans ~1/200.000 canlı doğum. **Geç Başlangıçlı CCHS (LO-CCHS)** erişkinlikte ilk kez **genel anestezi veya opioid sonrası uzamış apne/koma/siyanöz** ile tanı alabilir!',
        '**Solunum Özelliği:** Uyku sırasında (en ağır **NREM** uykuda — OSA’nın aksine!) tidal hacim ve solunum hızı düşer; ağır hiperkapni ve hipoksemiye rağmen **dispne, ajitasyon veya uyanma yanıtı OLUŞMAZ!** Yaşam boyu gece (ağır olguda 24 saat) trakeostomi ventilatörü, maske NIV veya diyafram pacer’ı gerekir.',
        '**Global Otonom Disfonksiyon (ANSD — Anestezide Hayati!):** **Ani sinüs duraklamaları / asistoli (> 3 sn — kalp pili gerekebilir!)**, **Hirschsprung hastalığı (%20–30; Haddad sendromu!)**, nöral krest tümörleri (**nöroblastom / gangliyonörom** — özellikle NPARM’da!), özofagus dismotilitesi (aspirasyon riski!), pupilla yanıt kaybı ve ısı regülasyon bozukluğu.',
        '**OrphanAnesthesia Ana Kuralı:** Sedatif premedikasyondan kaçın, **Atropin + eksternal pacing** hazır tut, tek-doz spinal yerine yavaş titre epidural/kısa etkili genel anestezi kullan ve post-op **kesintisiz EtCO₂/TcCO₂ + EKG + ev ventilatörü/YBÜ** sağla!',
      ],
    },
    {
      id: 'csa-tpns-diaphragm-pacer',
      title: 'İmplante Solunum Nörostimülatörleri: remedē® TPNS & Diyafram Pacer Yönetimi',
      badge: 'Cihaz Güvenliği',
      tone: 'sky',
      items: [
        '**remedē® TPNS (Transvenöz Frenik Sinir Stimülatörü — AASM 2025):** Erişkin orta–ağır CSA’da (HFrEF veya primer) sağ/sol pektoral cebe implante IPG + brakiyosefalik/perikardiyofrenik venden frenik sinir elektrodu. Yalnızca uyku sırasında otomatik devreye girer.',
        '**TPNS Perioperatif Kurallar:** (1) **MRI KESİNLİKLE KONTRENDİKEDİR!** (2) **Diatermi YASAK!** (3) **Elektrokoter:** Bipolar tercih et; IPG/lead yakınında monopolar/RF ablasyon veya BT çekimi yapılacaksa cihazı **KAPAT (OFF)** ve işlem sonrası kontrol ettir. (4) **Eşlik eden Kalp Pili / ICD (CIED):** TPNS uyarısı kalp pili tarafından yanlış algılanabilir (**oversensing**) → EKG monitöründe pacer inhibisyonu açısından uyanık ol!',
        '**CCHS Diyafram Pacer’ı:** Genel anestezide mekanik ventilasyona geçildiğinde kapatılır; post-op hasta uyanıp mekanik ventilatörden ayrılırken önceden belirlenmiş uyku/uyanıklık programına göre yeniden devreye alınır (uzun süreli nöromusküler blokerler pacer yanıtını engeller → Sugammadeks ile tam derlenme şart!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Sessiz Santral Apne / Ataksik Solunum & Akut Hiperkapnik Solunum Arresti',
    subtitle: 'PACU veya Serviste İlk 60 Saniye Kurtarma Protokolü',
    triggers: [
      'Opioid + benzodiazepin / gabapentinoid sinerjisi, bazal PCA veya nöraksiyel morfinin geç rostral yayılımı',
      'Hiperkapnik CSA / CCHS hastasının yedek frekanslı (backup-rate) BiPAP-ST / ev ventilatörü olmadan uykuya dalması',
      'İntraoperatif agresif hiperventilasyon sonrası apneik eşik altı santral apne veya ek O₂ altında maskelenen CO₂ narkozu',
    ],
    recognition: [
      'Gürültülü horlama veya göğüs çırpınması OLMADAN **sessiz solunum durması (`≥ 10 sn`)**, bradipne (`< 6–8/dk`) veya düzensiz **ataksik (Biot) / Cheyne–Stokes** solunum paterni',
      'Kapnografide **düz çizgi (apne)** veya hızla yükselen **EtCO₂ / TcCO₂ (> 55–65 mmHg)** (ek O₂ altında `SpO₂` hâlâ %95–99 görünebilir — aldanma!)',
      'Uyandırılamayan sedasyon/koma, miyozis (opioid), CCHS’de ani **sinüs bradikardisi / asistoli** ve ardından hızla derinleşen desatürasyon',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR & ANINDA POZİTİF BASINÇLI VENTİLASYONA BAŞLA: Sözel/taktil uyarı ver (“Nefes al!” — CCHS hastası uyanıkken istemli nefes alabilir!); yanıt yoksa **%100 O₂ ile balon-valf-maske (BVM)** ventilasyonuna derhal başla! (Standart CPAP santral apnede nefes başlatmaz!)',
      '2. BACKUP-RATE NIV (BiPAP-ST) VEYA GÜVENLİ ENTÜBASYON: Hasta uyanıyor ve havayolunu koruyorsa hemen **yedek frekanslı (12–16/dk) BiPAP-ST / AVAPS** bağla; koma, aspirasyon riski veya ağır asidoz (`pH < 7,20–7,25`) varsa vakit kaybetmeden **entübe et**!',
      '3. REVERSAL AJANLARINI TİTRE ET: Opioid maruziyeti varsa **IV Nalokson 20–40 mcg q2–3dk** titre et (yüksek doz bolusla ani ağrı/katekolamin fırtınası ve akciğer ödemi yapma; re-narkotizasyon için ≥ 2 sa izle!). Benzodiazepin varsa **Flumazenil (0,1–0,2 mg titre)**; rezidüel NMB şüphesinde **TOF kontrolü + Sugammadeks** uygula!',
      '4. AKG, RİTİM & CCHS DİSOTONOMİ KONTROLÜ: Acil **AKG** ile `PaCO₂` ve `pH` gör; CCHS hastasında sinüs duraklaması/bradikardi varsa **IV Atropin / eksternal pacing** uygula!',
      '5. POST-KRİZ GÜVENLİK: Tüm opioid/sedatif orderlarını durdur, hastayı **sürekli EtCO₂/TcCO₂ + EKG monitörlü YBÜ** yatağına al ve **BiPAP-ST / ev ventilatörünü** kesinleştir.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (BiPAP-ST / NIV) Modülünü Aç',
  },
  quickChecklist: [
    'CSA fenotipi (Non-hiperkapnik HFrEF/CSR vs Hiperkapnik Opioid/Beyin sapı/CCHS) ve bazal AKG (PaCO₂ / HCO₃⁻) teyit edildi',
    'HFrEF (LVEF ≤ %45) varsa GDMT optimize edildi ve ampirik ASV yasağı (SERVE-HF) ekipte not edildi',
    'Hastanın ev BiPAP-ST / ev ventilatörü (veya onaylı CPAP/ASV) hastaneye getirildi ve PACU’da hazır; TPNS (remedē®) / diyafram pacer varsa koter & MRI yasağı işaretlendi',
    'Rejyonal / multimodal opioid-sparing plan hazır; benzodiazepin premedikasyonu, gabapentinoid+opioid ve bazal PCA kesinlikle yok',
    'İntraoperatif normokapni (hiperventilasyondan kaçınma!), kantitatif TOFR ≥ 0,95 + Sugammadeks ve tam uyanık ekstübasyon planlandı',
    'Post-op sürekli EtCO₂ (veya TcCO₂) + oksimetri + telemetri (YBÜ/ara YBÜ) yatağı hazır',
  ],
  contextualLinks: [
    {
      label: 'Obstrüktif Uyku Apnesi (OSA / OHS — Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Komorbidite',
    },
    {
      label: 'Chiari Malformasyonu — Tip I–II & Siringomiyeli (Beyin Sapı CSA & Opioid Hassasiyeti)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Nöroloji',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (BiPAP-ST / CPAP / AVAPS)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Yatak Başı AKG Analizi (Hiperkapni / Asidoz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Solunum Koruyucu Adjuvan)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Tam NMB Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Nalokson Protokolü (Opioid-CSA / OIRD Kurtarma)',
      href: '#tedavi=naloxone',
      badge: 'Antidot',
    },
    {
      label: 'CIED / Kalp Pili Yönetimi (TPNS & CCHS Pacing Bağlamı)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Cihaz',
    },
  ],
  references: [
    {
      citation:
        'Badr MS, Khayat RN, Allam JS, et al. Treatment of central sleep apnea in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2025;21(12):2181-2191.',
      type: 'guideline',
      note: 'Güncel AASM 2025 CSA kılavuzu: altta yatan etyoloji optimizasyonu, CPAP, BiPAP-ST (BUR), ASV, düşük akımlı O₂, oral Asetazolamid, TPNS ve yedek frekanssız BiPAP-S aleyhine öneri.',
    },
    {
      citation:
        'Cowie MR, Woehrle H, Wegscheider K, et al. Adaptive Servo-Ventilation for Central Sleep Apnea in Systolic Heart Failure (SERVE-HF). N Engl J Med. 2015;373(12):1095-1105.',
      type: 'trial',
      note: 'LVEF ≤ %45 HFrEF + dominant CSA hastalarında eski nesil ASV ile kardiyovasküler mortalite artışı (HR 1,34) gösteren dönüm noktası RKÇ.',
    },
    {
      citation:
        'Bradley TD, Logan AG, Lorenzi Filho G, et al. Adaptive servo-ventilation for sleep-disordered breathing in patients with heart failure with reduced ejection fraction (ADVENT-HF). Lancet Respir Med. 2024;12(2):153-166.',
      type: 'trial',
      note: 'Modern düşük basınçlı ASV algoritmasının HFrEF’te mortalite artışı yapmadığını ve uyku/yaşam kalitesini iyileştirdiğini gösteren 2024 faz 3 RKÇ.',
    },
    {
      citation:
        'Trang H, Samuels M, Ceccherini I, et al. Guidelines for diagnosis and management of congenital central hypoventilation syndrome. Orphanet J Rare Dis. 2020;15(1):252 & OrphanAnesthesia — Congenital Central Hypoventilation Syndrome (ORPHA:661).',
      type: 'orphan',
      note: 'CCHS (Ondine Laneti, PHOX2B) tanı, geç başlangıçlı anestezi prezentasyonu, global otonom disfonksiyon (asistoli, Hirschsprung), diyafram pacer ve perioperatif ventilasyon rehberi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Central Sleep Apnea & Control of Breathing.',
      type: 'textbook',
      note: 'Yüksek loop gain/apneik eşik fizyolojisi, opioid-indüklü ataksik solunum, beyin sapı lezyonları ve perioperatif ventilasyon/analjezi ilkeleri.',
    },
  ],
};
