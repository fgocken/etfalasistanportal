import { ComorbidityDefinition } from '../../types/comorbidities';

export const tricuspidStenosis: ComorbidityDefinition = {
  id: 'tricuspid-stenosis',
  name: 'Triküspit Stenozu (Triküspit Darlığı — TS)',
  englishName: 'Tricuspid Stenosis (TS) — Perioperative Right-Sided Inflow & Venous Return Management',
  shortCode: 'TS',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'TS',
    'Triküspit Stenozu',
    'Triküspit Darlığı',
    'Triküspit Darlık',
    'Tricuspid Stenosis',
    'TVA',
    'Romatizmal Kapak',
    'Karsinoid Kalp Hastalığı',
    'Sağ Kalp Kapak',
    'Dev a Dalgası',
    'Konjestif Hepatopati',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'Ön Yük / CVP Koru (1. Öncelik!)', tone: 'rose' },
    { label: 'HR 60–75 · Sinüs Koru', tone: 'sky' },
    { label: '>%90 Romatizmal (+MS!) · Karsinoid', tone: 'amber' },
    { label: 'Mekanik TV: PAC / Pace Teli YASAK', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & Kapak Kılavuzları · ACC/AHA 2020 · ESC/EACTS 2021/2025 · Stoelting’s 8. Baskı',
  summary:
    'Triküspit stenozu nadir görülür ve izole olması son derece istisnaidir: olguların >%90’ı romatizmal kökenlidir ve neredeyse her zaman Mitral Stenoz (MS) (± Aort kapak hastalığı) ile birliktedir; ikinci önemli neden karsinoid kalp hastalığıdır. Daralmış triküspit kapak sağ ventriküle diyastolik doluşu kısıtlayarak kronik sistemik venöz konjesyon (yüksek CVP, hepatomegali, asit) ve ön yüke aşırı bağımlı sabit düşük kalp debisi oluşturur. Anestezi yönetiminin temeli; venöz dönüşü ve yüksek–normal sağ atriyal doluş basıncını korumak, taşikardiden kaçınmak (HR 60–75/dk), eşlik eden sol kapak hastalığını veya karsinoid etiyolojiyi gözden kaçırmamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) YÜKSEK CVP’YE ALDANIP KÖRLEMESİNE DİÜRETİK / VENODİLATÖR VERME — yüksek CVP dar triküspit kapağın gerisindeki sağ atriyum basıncını gösterir; sol ventrikül aynı anda BOŞ (underfilled) olabilir! 2) Venöz dönüşü aniden düşüren hipovolemi, nitrogliserin, yüksek PEEP, ters Trendelenburg ve tek-doz yüksek spinalden kaçın! 3) Mekanik triküspit protez varsa sağ kalpten PAC (Swan-Ganz) veya transvenöz pacemaker teli KESİNLİKLE geçirme! 4) Eşlik eden Mitral Stenoz ve Karsinoid Sendrom olasılığını mutlaka dışla!',
  },
  cockpitHighlights: [
    {
      label: 'Ön Yük / Venöz Dönüş (1. Öncelik)',
      value: 'Yüksek–Normal CVP Koru',
      detail: 'Dar kapaktan RV’ye geçiş için yüksek RA basıncı şarttır; hipovolemi, venodilatör ve yüksek PEEP debiyi çökertir',
      tone: 'rose',
    },
    {
      label: 'Kalp Hızı & Ritim',
      value: '60 – 75 atım/dk · SİNÜS KORU',
      detail: 'Diyastolik RV doluş süresi ve sağ atriyal kick kritiktir; taşikardi ve hızlı AF düşük debi yapar',
      tone: 'sky',
    },
    {
      label: 'Etiyoloji Kuralı (İzole Nadir!)',
      value: '>%90 Romatizmal (+MS!) · 2. Karsinoid',
      detail: 'TS, eşlik eden MS’nin pulmoner ödemini maskeleyebilir; karsinoidde ise TS+TY ve kriz riski araştırılır',
      tone: 'amber',
    },
    {
      label: 'Ciddi TS Eko Eşiği (ASE / ESC)',
      value: 'Ort. Gradyent ≥ 5 mmHg · TVA ≤ 1,0 cm²',
      detail: 'PHT ≥ 190 ms (TVA = 190/PHT) ve inflow VTI > 60 cm — MS’den çok daha düşük gradyentte ciddidir!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Sağ Kalp Giriş Obstrüksiyonu (MS’nin Sağ Kalpteki Aynası — Çok Daha Düşük Basınç Eşiğiyle!): Normal triküspit kapak alanı 4–6 cm²’dir. Kapak alanı ≤ 1,0 cm²’ye indiğinde yalnızca ≥ 5 mmHg’lık ortalama diyastolik gradyent bile sağ atriyum basıncını belirgin yükseltip sistemik venöz konjesyon (dev “a” dalgalı yüksek JVP/CVP, hepatomegali, asit, periferik ödem) ve sabit düşük kardiyak debi oluşturur.',
    'Neredeyse Hiçbir Zaman İzole Değildir (>%90 Romatizmal + Eşlik Eden MS): Romatizmal TS olgularının büyük çoğunluğunda Mitral Stenoz (MS) (sıkça Aort kapak hastalığı ile birlikte) bulunur. TS, sağ ventrikülden akciğer yatağına geçen kan akımını kısıtladığı için eşlik eden ciddi MS’nin dispne ve pulmoner ödem bulgularını MASKELEYEBİLİR; yönetim daima sol taraflı lezyonla birlikte planlanmalıdır.',
    'Karsinoid Kalp Hastalığı ve Diğer Nedenler: İkinci önemli edinsel neden karsinoid sendromdur (serotonin/vazoaktif mediyatörlerin sağ kalp endokardında fibrotik plak oluşturması → klasik olarak TS + TY birlikteliği; perioperatif karsinoid kriz ve Oktreotid hazırlığı hayatidir!). Ayrıca protez kapak trombozu/pannusu, pacemaker/ICD lead fibrozisi ve sağ atriyal miksoma fonksiyonel TS tablosu yaratabilir.',
    'Konjestif Hepatopati & Farmakokinetik Etki: Kronik yüksek hepatik venöz basınç karaciğer konjesyonu, kardiyak siroz, hipoalbüminemi, pıhtılaşma faktörü sentezinde azalma (INR uzaması) ve hepatik klirensli anesteziklerin etkisinde uzamaya neden olur.',
  ],
  severityClassification: {
    title: 'Ekokardiyografik Triküspit Stenozu Şiddeti (ASE · ACC/AHA 2020 · ESC/EACTS 2021/2025)',
    rows: [
      {
        stage: 'Hafif – Orta (Ciddi Olmayan) TS',
        criteria: 'Ort. Gradyent < 5 mmHg · TVA > 1,0 cm² · PHT < 190 ms · İnflow VTI ≤ 60 cm',
        anestheticImplication:
          'İzole ise genellikle iyi tolere edilir; ancak eşlik eden sol taraflı kapak hastalığının (özellikle MS!) şiddeti mutlaka kontrol edilmelidir.',
      },
      {
        stage: 'Ciddi Triküspit Stenozu (Hemodinamik Eşik)',
        criteria:
          'Ort. Gradyent ≥ 5 mmHg (HR 60–80/dk’da) · TVA ≤ 1,0 cm² · PHT ≥ 190 ms (TVA = 190 / PHT) · İnflow VTI > 60 cm · Dilate RA & IVC',
        anestheticImplication:
          'Venöz dönüşe ve diyastolik doluş süresine yüksek bağımlılık! Hipovolemi, venodilatörler, yüksek PEEP ve taşikardi hızla düşük debiye yol açar; elektif majör cerrahi öncesi Kalp Takımı değerlendirmesi gerekir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Venöz Dönüş ve Yüksek–Normal CVP 1. Önceliktir (Hipovolemi & Yüksek PEEP’ten Kaçın)',
      content:
        'Kanın dar triküspit kapaktan sağ ventriküle geçebilmesi için normalin üzerinde bir sağ atriyum doluş basıncı (CVP) gerekir. Uzun pre-op açlık, kanama, Nitrogliserin gibi venodilatörler, ani tek-doz spinal sempatik blok, ters Trendelenburg pozisyonu veya yüksek havayolu basıncı/PEEP (intrathorasik basınç artışı) venöz dönüşü anında düşürerek kardiyak debiyi çökertir.',
    },
    {
      number: 2,
      title: '“Yüksek CVP = Dolu Hasta” Tuzağına Düşme (Sağ Atriyum Dolu, Sol Ventrikül Aç Olabilir!)',
      content:
        'TS’de kronik yüksek CVP (sinüs ritminde dev “a” dalgası ve yavaş “y” inişi) sağ atriyumdaki tıkanıklığı yansıtır; sol ventrikül doluşunu (LVEDV) GÖSTERMEZ! Yalnızca CVP yüksekliğine bakılarak yapılan agresif diürez veya sıvı kısıtlaması şiddetli hipotansiyona yol açar. Öte yandan kontrolsüz aşırı sıvı yükü de hepatik konjesyonu/asiti ve eşlik eden MS varsa pulmoner ödemi artırır — sıvı küçük boluslarla (100–200 mL) ve mümkünse TEE rehberliğinde titre edilmelidir.',
    },
    {
      number: 3,
      title: 'Yavaş–Normal Kalp Hızı (60–75/dk) ve Sinüs Ritmini Koru',
      content:
        'MS’ye benzer şekilde taşikardi diyastolik RV doluş süresini kısaltır ve transtriksüpit gradyenti artırır. Sinüs ritmindeki hastada sağ atriyal kasılma (atrial kick) RV doluşu için çok değerlidir; yeni başlayan hızlı AF kardiyak debiyi hızla düşürür.',
    },
    {
      number: 4,
      title: 'Daima Eşlik Eden Sol Kapağı (MS / AS) ve Karsinoid Sendromunu Araştır',
      content:
        'İzole TS son derece nadirdir. Romatizmal zeminde eşlik eden Mitral Stenozun ciddiyeti (MVA, SPAP) ve antikoagülasyon gereksinimi (Varfarin!) mutlaka netleştirilmelidir. Etiyoloji karsinoid kalp hastalığı ise histamin salan ilaçlar ve katekolaminler karsinoid krizi tetikleyebileceğinden Oktreotid profilaksisi/tedavisi planlanmalıdır.',
    },
    {
      number: 5,
      title: 'Mekanik Triküspit Protezden PAC veya Transvenöz Pace Teli KESİNLİKLE Geçirme!',
      content:
        'Daralmış/kalsifik doğal kapaktan pulmoner arter kateteri (PAC) geçirmek teknik olarak zor, travmatik ve trombojeniktir; mekanik triküspit protez kapağın üzerinden kateter veya transvenöz pace teli geçirilmesi ise disk sıkışması ve akut kapak obstrüksiyonu nedeniyle KESİN KONTRENDİKEDİR! İntraoperatif hemodinamik değerlendirme için TEE güvenlidir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ön Yük / Venöz Dönüş (CVP — 1. Öncelik!)',
      direction: 'up',
      target: 'Yüksek – Normal (Bazal yüksek CVP’yi koru · Hipovolemiden kesin kaçın)',
      rationale:
        'Dar triküspit kapak boyunca ileri akımı sürdürmek için yeterli RA–RV basınç farkı şarttır; ancak aşırı sıvının hepatik konjesyon ve eşlik eden MS’de pulmoner ödem yapabileceği unutulmamalıdır.',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'down',
      target: '60 – 75 atım/dk (Taşikardiden kaçın)',
      rationale:
        'Taşikardi diyastolik RV doluş süresini kısaltarak transtriksüpit gradyenti artırır ve atım hacmini düşürür.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi korunmalı (AF varsa sıkı hız kontrolü)',
      rationale:
        'Sağ atriyal kasılma (kick) dar kapaktan RV doluşuna anlamlı katkı sağlar; hızlı AF düşük debiye yol açar.',
    },
    {
      parameter: 'Ard Yük (SVR)',
      direction: 'up',
      target: 'Normal – Korunmuş (Ani vazodilatasyondan kaçın)',
      rationale:
        'Sabit kısıtlı ileri atım hacmi nedeniyle SVR’nin ani düşüşü kompanze edilemez ve refleks taşikardi tetikler.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (SpO₂ ≥ %95 · Normokapni · Asidoz / N₂O / aşırı PEEP yok)',
      rationale:
        'PVR artışı zaten doluşu kısıtlı olan sağ ventrikülün ileri atımını daha da azaltır ve sistemik debiyi düşürür.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Loop / Aldosteron Antagonisti Diüretikler (Furosemid, Spironolakton)',
        action: 'individualize',
        actionLabel: 'AŞIRI DİÜREZDEN KAÇIN (ÖN YÜK RİSKİ!)',
        timing: 'Belirgin sistemik konjesyon/asit yoksa ameliyat sabahı agresif diürez yapma; elektrolitleri (K⁺, Mg²⁺) kontrol et',
        rationale:
          'Ciddi TS’de aşırı intravasküler hacim azaltılması düşük kardiyak debi ve indüksiyon hipotansiyonunun en sık nedenidir.',
      },
      {
        drugClass: 'Hız Kontrol Ajanları (β-Bloker, Diltiazem/Verapamil, Digoksin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (özellikle eşlik eden AF veya MS varsa!)',
        rationale: 'Perioperatif taşikardi ve hızlı AF’yi önleyerek diyastolik doluş süresini korur.',
      },
      {
        drugClass: 'Varfarin (Eşlik Eden Romatizmal MS+AF veya Mekanik Kapak)',
        action: 'individualize',
        actionLabel: 'INR & KÖPRÜLEME PLANLA (ASRA 2025)',
        timing: 'Yüksek kanama riskli cerrahide 5 gün önce kes + yüksek tromboemboli riskinde DMAH/UFH köprülemesi Kardiyoloji ile planlanır',
        rationale:
          'Konjestif hepatopati nedeniyle bazal INR antikoagülan almayan hastalarda dahi uzamış olabilir — nöraksiyel blok öncesi INR ve trombosit mutlaka görülmelidir.',
      },
    ],
    avoid: [
      {
        agent: 'Venodilatörler (Nitrogliserin, Sodyum Nitroprussid)',
        detail:
          'Sistemik venöz kapasitansı artırarak sağ atriyal doluş basıncını (ön yükü) hızla düşürür ve sabit düşük kardiyak debiye / şoka yol açar.',
        alternative: 'Kan basıncı kontrolü gerekirse venöz dönüşü bozmadan anestezi/analjezi derinleştirilir veya kısa etkili β-bloker (Esmolol) kullanılır.',
      },
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi (Hızlı Sempatoliz)',
        detail:
          'Alt ekstremite ve splanknik yatakta ani venöz göllenme yaparak kritik sağ kalp ön yükünü aniden çökertir.',
        alternative: 'Genel anestezi, periferik sinir bloğu veya (INR/koagülasyon uygunsa) yavaş ve küçük dozlarda titre edilen epidural anestezi.',
      },
      {
        agent: 'Taşikardi Yapan Ajanlar (Efedrin, Ketamin, Pankuronyum, Rutin Atropin)',
        detail: 'Diyastolik RV doluş süresini kısaltarak debiyi düşürür (ve eşlik eden MS varsa flash pulmoner ödemi tetikler).',
        alternative: 'İndüksiyonda Etomidat/Opioid; NMB’de Roküronyum/Sisatrakuryum + Sugammadeks; vazopressörde Fenilefrin/Noradrenalin.',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basınçları',
        detail:
          'Yüksek intrathorasik basınç venöz dönüşü doğrudan bloke eder; N₂O ise PVR’yi artırarak sağ ventrikül ileri atımını kısıtlar.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük plato basıncı ve düşük PEEP (0–5 cmH₂O) ile kontrollü ventilasyon.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu',
        detail: 'Belirgin venodilatasyon ve SVR düşüşü ile ön yükü hızla azaltır; kullanılacaksa çok yavaş titre edilmeli veya Etomidat tercih edilmelidir.',
      },
      {
        agent: 'Karsinoid Etiyoloji Şüphesi: Histamin Salıcılar (Morfin, Atrakuryum, Mivakuryum) & Katekolaminler',
        detail:
          'TS karsinoid kalp hastalığına bağlıysa histamin salıcılar, Süksinilkolin ve direkt katekolaminler şiddetli karsinoid krizi (flushing, bronkospazm, refrakter hipotansiyon) tetikleyebilir → Oktreotid hazır bulundurulmalıdır!',
      },
      {
        agent: 'Hepatik Klirensli İlaçlar (Konjestif Hepatopati Varlığında)',
        detail: 'Kardiyak siroz/hepatomegali ve hipoalbüminemi varlığında opioidler, benzodiazepinler ve hepatik metabolizmalı NMB’lerin (Veküronyum/Roküronyum) etki süresi uzayabilir; Sisatrakuryum ve Remifentanil güvenli seçeneklerdir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon: Etomidat + Opioid (Fentanil / Remifentanil) + Roküronyum (veya hepatopatide Sisatrakuryum)',
        detail: 'Venöz tonusu, SVR’yi ve kalp hızını en stabil tutan kombinasyondur; NMB reversalinde antikolinerjik taşikardi yapmayan Sugammadeks (Roküronyum kullanıldıysa) avantajlıdır.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Kontrollü Sıvı Bolusu (100–200 mL) + Fenilefrin (veya düşük doz Noradrenalin)',
        detail: 'Venöz dönüşü ve SVR’yi kalp hızını artırmadan toparlar (karsinoid krizde ise katekolamin yerine Oktreotid + Fenilefrin/Vazopressin önceliklidir!).',
      },
      {
        agent: 'İntraoperatif Taşikardi Kontrolü: Esmolol',
        detail: 'Kısa etkili β₁-selektif blokaj ile diyastolik doluş süresini hızla geri kazandırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Ciddi TS (TVA ≤ 1,0 cm² / Ort. Gradyent ≥ 5 mmHg) + Orta–Yüksek Riskli Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'KALP TAKIMI / KAPAK MÜDAHALESİ DEĞERLENDİR',
      detail:
        'ACC/AHA 2020 & ESC/EACTS 2021–2025: Şiddetli semptomatik TS (refrakter sistemik konjesyon/asit/düşük debi) veya eşlik eden cerrahi endikasyonlu sol kapak hastalığı (MS/AS) varsa elektif majör non-kardiyak cerrahi öncesi kapak müdahalesi (cerrahi kapak replasmanı/tamiri veya seçilmiş izole uygun anatomide balon valvotomi) değerlendirilmelidir.',
    },
    {
      condition: 'Eşlik Eden Ciddi Sol Taraflı Kapak Hastalığı (Özellikle Ciddi MS / SPAP > 50 mmHg)',
      decision: 'defer',
      decisionLabel: 'SOL KAPAK KILAVUZUNA GÖRE ÖNCE MÜDAHALE',
      detail:
        'TS’nin >%90’ı romatizmal olup eşlik eden MS veya AS ile birliktedir; perioperatif riski ve elektif erteleme kararını çoğu zaman eşlik eden sol taraflı kapak hastalığının ciddiyeti belirler.',
    },
    {
      condition: 'Hafif–Orta TS veya Asemptomatik TS (Eşlik Eden Ciddi Sol Kapak Patolojisi Yok)',
      decision: 'proceed',
      decisionLabel: 'VENÖZ DÖNÜŞ & HIZ KONTROLÜYLE İLERLENEBİLİR',
      detail:
        'Pre-op açlık hipovolemisini önleyerek, yüksek–normal CVP ve 60–75/dk kalp hızı hedefiyle non-kardiyak cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Sistemik venöz konjesyon bulguları (boyun ven dolgunluğu ve sinüs ritminde dev “a” dalgası, sağ üst kadran ağrısı/hepatomegali, asit, periferik ödem) ve efor yorgunluğu (düşük debi!) değerlendirilmelidir.',
        'Etiyoloji sorgusu zorunludur: Akut romatizmal ateş/eşlik eden MS-AS öyküsü, karsinoid sendrom belirtileri (flushing, sulu ishal, bronkospazm), daha önce kalp kapak protezi veya pacemaker/ICD implantasyonu.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): Ortalama transtriksüpit gradyent (≥ 5 mmHg?), TVA (≤ 1,0 cm²?), PHT (≥ 190 ms?), inflow VTI (> 60 cm?), eşlik eden TY derecesi, RA/IVC dilatasyonu ve MUTLAKA eşlik eden Mitral/Aort kapakları + SPAP + LV/RV fonksiyonu!',
        '12-Derivasyonlu EKG: Sinüs ritmi (dev sivri P pulmonale dalgaları!) vs Atriyal Fibrilasyon ve ventrikül hızı.',
        'Karaciğer Fonksiyon Testleri, Albümin, Koagülasyon (PT/INR, aPTT) ve Trombosit: Konjestif hepatopati/kardiyak siroz ve Varfarin etkisini saptamak için şarttır. Serum K⁺/Mg²⁺ (diüretik hipokalemisi) ve böbrek fonksiyonları kontrol edilmelidir.',
      ],
      optimizationAndConsults: [
        'Uzun pre-op açlık süresinden kaçınılmalı; ciddi TS hastasında indüksiyon öncesi hafif hipovolemiyi önlemek için kontrollü idame IV sıvı planlanmalıdır.',
        'Karsinoid etiyoloji biliniyor veya şüpheleniliyorsa Endokrinoloji/Onkoloji ile pre-op ve intra-op IV Oktreotid protokolü hazırlanmalıdır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid ile hemodinamik olarak stabil indüksiyon, düşük-orta MAC Sevofluran (N₂O YOK!) veya titre TIVA. Mümkün olan durumlarda spontan solunumun negatif intrathorasik basıncı venöz dönüşü destekler; pozitif basınçlı ventilasyon (IPPV) gerekiyorsa havayolu basınçları en düşük düzeyde tutulmalıdır.',
        'Rejyonal Anestezi: Periferik sinir blokları venöz dönüşü etkilemediği için mükemmeldir. Nöraksiyel blok planlanacaksa önce INR/trombosit (hepatopati & Varfarin!) doğrulanmalı ve tek-doz spinal yerine yavaş titre edilen epidural tercih edilmelidir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + Ciddi TS veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'SVK (CVP) ve TEE: SVK, bazal yüksek CVP trendini izlemek ve vazopressör vermek için yararlıdır ama CVP mutlak değeri LV doluşunu yansıtmaz! Majör sıvı şiftli cerrahide gerçek zamanlı LV/RV doluşu ve eşlik eden kapak değerlendirmesi için TEE altın standarttır. *Mekanik triküspit protezde PAC kesin kontrendikedir!*',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi bazal venöz dönüşü korumak için aşırı baş-yukarı pozisyondan kaçın; Fenilefrin/Noradrenalin ve Esmolol hazır olmalıdır.',
        'Cerrahi boyunca HR 60–75/dk, sinüs ritmi, korunmuş SVR ve kontrollü yüksek–normal ön yük sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon (Kritik!): Pozitif basınçlı ventilasyon ve yüksek PEEP intrathorasik basıncı artırarak sağ atriyuma venöz dönüşü doğrudan azaltır → düşük tidal volüm (6–8 mL/kg), düşük PEEP (0–5 cmH₂O), kısa inspiryum / uzun ekspiryum (düşük ortalama havayolu basıncı), normokapni ve SpO₂ ≥ %95 hedeflenir.',
        'Pozisyon & Pnömoperitonyum: Ters Trendelenburg ve yüksek basınçlı laparoskopik pnömoperitonyum (> 12 mmHg — IVC basısı!) venöz dönüşü sertçe düşürerek ani hipotansiyon yapar; insuflasyon basıncı düşük tutulmalı ve pozisyon değişiklikleri kademeli verilmelidir.',
        'Sıvı Yönetimi: Kanama ve üçüncü boşluk kayıpları gecikmeden yerine konmalı (hipovolemi intoleransı!); ancak eşlik eden MS veya ileri hepatik konjesyon/asit varsa bol yüklemeden kaçınılıp 100–200 mL boluslarla yanıt izlenmelidir.',
      ],
      emergenceAndExtubation: [
        'Ağrı, ajitasyon, hipoksemi ve öksürüğe bağlı taşikardi ve intrathorasik basınç sıçramasını önleyerek yumuşak ekstübasyon sağlanır; ekstübasyonla spontan negatif basınçlı solunuma dönüş venöz dönüşü olumlu yönde destekler.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi TS veya eşlik eden ciddi sol kapak hastalığı bulunan olgular post-op ilk 24 saat telemetrili HDU/YBÜ’de sıvı dengesi, ritim ve oksijenasyon açısından yakından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Ağrı kaynaklı taşikardiyi önlemek için multimodal analjezi (rejiyonal blok + parasetamol — ağır konjestif hepatopatide parasetamol toplam dozu 2 g/gün ile sınırlandırılır!); böbrek/sıvı retansiyonu ve koagülopati riski nedeniyle NSAİİ’lerden kaçınılmalıdır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op oligüri geliştiğinde “CVP yüksek” diye hemen Furosemid yapma — önce düşük debi / hipovolemi (LV doluşu) dışlanmalıdır!',
        'Kronik hız kontrol ilaçları ve (cerrahi hemostaz sağlandığında) antikoagülasyon (Varfarin/köprüleme) gecikmeden yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ts-monitoring-and-cvp-trap',
      title: 'Yüksek CVP = Boş Sol Ventrikül Tuzağı, Mekanik Kapak PAC Yasağı & Hepatopati',
      badge: 'Yatak Başı Kritik Tuzaklar',
      tone: 'rose',
      items: [
        'Yüksek CVP Yanılgısı: TS’de yüksek CVP (ve sinüs ritminde dev “a” dalgası) dar triküspit kapağın arkasında hapsolmuş sağ atriyum basıncını yansıtır; gerçek sol ventrikül ön yükünü (LVEDV) göstermez. Bu hastada CVP 16–20 mmHg iken bile sol ventrikül “aç” olabilir — CVP’ye bakarak verilen diüretik veya Nitrogliserin ani şoka yol açar!',
        'PAC & Transvenöz Pace Teli Yasağı: Doğal ciddi TS’de Swan-Ganz geçişi zordur ve kapağı travmatize/obstrükte edebilir; MEKANİK TRİKÜSPİT PROTEZDE ise kapak üzerinden herhangi bir kateter veya transvenöz pacemaker teli geçirilmesi kesinlikle kontrendikedir (akut disk kilitlenmesi!). Hemodinamik rehberlik için TEE tercih edilir.',
        'Konjestif Hepatopati & Koagülopati: Kronik yüksek venöz basınç hepatomegali, asit, hipoalbüminemi ve INR uzaması yapabilir; nöraksiyel blok öncesi INR/trombosit mutlaka görülmeli, hepatik klirensli ilaçlar dikkatle titre edilmelidir.',
      ],
    },
    {
      id: 'ts-etiology-ms-carcinoid',
      title: 'Eşlik Eden Mitral Stenoz Maskelemesi & Karsinoid Kalp Hastalığı Uyarısı',
      badge: 'Etiyoloji & Ayırıcı Yönetim',
      tone: 'amber',
      items: [
        'Romatizmal TS + MS Birlikteliği (>%90): TS, pulmoner dolaşıma ulaşan akımı kısıtladığı için eşlik eden ciddi Mitral Stenozun ortopne, PND ve akciğer ödemi semptomlarını maskeleyebilir! Pre-op TTE’de mitral kapak alanı (MVA), aort kapağı ve SPAP mutlaka birlikte okunmalıdır.',
        'Karsinoid Kalp Hastalığı (Hedinger Sendromu): Karsinoid sendromlu hastaların sağ kalp kapaklarında fibrotik plaklar gelişerek tipik TS + TY kombinasyonu oluşturur (akciğerler serotonini inaktive ettiği için sol kalp çoğunlukla korunur). Bu grupta cerrahi stres, histamin salıcılar (Morfin, Atrakuryum), Süksinilkolin ve katekolaminler hayatı tehdit eden KARSİNOİD KRİZİ tetikleyebilir → perioperatif IV Oktreotid (bolus + infüzyon) mutlaka hazır olmalıdır!',
      ],
    },
  ],
  quickChecklist: [
    'Pre-op TTE incelendi: Ort. gradyent (≥ 5 mmHg?), TVA (≤ 1,0 cm²?), PHT (≥ 190 ms?), TY derecesi ve EŞLİK EDEN Mitral/Aort kapakları (MS!).',
    'Etiyoloji doğrulandı: Romatizmal (+MS/Varfarin) vs Karsinoid Sendrom (Oktreotid hazırlığı!) vs Protez kapak / Lead fibrozisi.',
    'Karaciğer fonksiyonları, albümin, INR, trombosit ve serum K⁺/Mg²⁺ kontrol edildi (konjestif hepatopati + aşırı diürez kontrolü!).',
    'Mekanik triküspit protez varsa PAC / transvenöz tel kesinlikle plan dışı bırakıldı; majör cerrahide arteriyel hat ve gerekirse TEE hazır.',
    'Nitrogliserin, tek-doz yüksek spinal, N₂O, yüksek PEEP ve taşikardi yapan ajanlar (Efedrin, Ketamin) plandan çıkarıldı.',
    'Pre-op uzun açlık hipovolemisi önlendi; Fenilefrin/Noradrenalin, Esmolol ve küçük kontrollü sıvı bolus stratejisi hazır.',
  ],
  contextualLinks: [
    { label: 'Mitral Stenoz (>%90 Eşlik Eden Kapak!)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Varfarin' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72–e227.',
      note: 'Ciddi TS ekokardiyografik eşikleri (ort. gradyent ≥ 5 mmHg, TVA ≤ 1,0 cm², PHT ≥ 190 ms, VTI > 60 cm) ve cerrahi/girişimsel müdahale ilkeleri.',
    },
    {
      type: 'guideline',
      citation:
        'Vahanian A, Beyersdorf F, Praz F, et al. ESC/EACTS Guidelines for the management of valvular heart disease (2021 / 2025 Update). Eur Heart J.',
      note: 'Triküspit stenozunun eşlik eden sol taraflı kapak hastalıklarıyla (MS/AS) birlikte değerlendirilmesi ve Kalp Takımı yaklaşımı.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Kapak hastalarında non-kardiyak cerrahi öncesi risk değerlendirmesi, hemodinamik monitörizasyon ve antikoagülasyon yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Tricuspid Stenosis) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Yüksek–normal CVP/venöz dönüş bağımlılığı, yüksek CVP–boş LV tuzağı, pozitif basınçlı ventilasyon etkisi, mekanik triküspit protezde PAC yasağı ve karsinoid kalp hastalığı.',
    },
  ],
};
