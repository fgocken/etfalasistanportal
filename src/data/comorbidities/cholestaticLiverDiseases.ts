import { ComorbidityDefinition } from '../../types/comorbidities';

export const cholestaticLiverDiseases: ComorbidityDefinition = {
  id: 'cholestatic-liver-diseases',
  name: 'Primer Biliyer Kolanjit (PBC · ORPHA:186) & Primer Sklerozan Kolanjit (PSC · ORPHA:171) (Kronik Kolestaz · Vitamin K · İBH · Naltrekson)',
  englishName: 'Primary Biliary Cholangitis & Primary Sclerosing Cholangitis',
  shortCode: 'PBC & PSC (Kolestaz)',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['romatolojik_immunolojik', 'hematolojik_onkolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:186 · ORPHA:171',
  aliases: [
    'Primary Biliary Cholangitis',
    'Primary Biliary Cirrhosis',
    'PBC',
    'ORPHA:186',
    'Primer Biliyer Kolanjit',
    'Primer Biliyer Siroz',
    'Primary Sclerosing Cholangitis',
    'PSC',
    'ORPHA:171',
    'Primer Sklerozan Kolanjit',
    'Kronik Kolestaz',
    'Kolemik Nefropati',
    'UDCA',
    'Ülseratif Kolit',
    'Kolanjiyokarsinom',
  ],
  tags: [
    {
      label: 'Kronik Kolestaz: IV K₁ Vitamini (INR!) · Sisatrakuryum (Rokuronyum Biliyer Birikim!) · Kolemik Nefropati (NSAİİ ✕)',
      tone: 'rose',
    },
    {
      label: 'Kaşıntı İlacı Tuzağı: Naltrekson (Opioid Blokajı → 48–72 sa Kes!) · Rifampisin (CYP450 ↑) · Kolestiramin (Vit K ↓)',
      tone: 'amber',
    },
    {
      label: 'PBC (ORPHA:186): Sjögren / CREST (Kornea & Mikrostomi!) + Ağır Osteoporoz (Pozisyon Kırığı!)',
      tone: 'indigo',
    },
    {
      label: 'PSC (ORPHA:171): %70–80 İBH/ÜK (Steroid Stres Doz + VTE!) · Tekrarlayan Kolanjit (Antibiyotik!) · Kolanjiyokarsinom',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'EASL 2022 PSC · EASL/AASLD PBC · OrphanAnesthesia · Stoelting’s 8e',
  summary:
    'Primer Biliyer Kolanjit (PBC · ORPHA:186) ve Primer Sklerozan Kolanjit (PSC · ORPHA:171), kronik safra akımı obstrüksiyonu nedeniyle K vitamini malabsorpsiyonu, biliyer atılımlı kas gevşeticilerde uzamış blok, kolemik nefropati ve yıllar içinde biliyer siroz oluşturan nadir otoimmün kolestatik hastalıklardır. Anestezi yönetimi; preoperatif IV K₁ vitamini ve hidrasyon, Hoffman eliminasyonlu Sisatrakuryum seçimi, kaşıntı tedavisindeki Naltrekson/Rifampisin etkileşimlerinin yönetilmesi ve PBC (Sjögren, CREST, osteoporoz) ile PSC (%70–80 İBH, kolanjit, VTE) ekstrahepatik bulgularına odaklanır.',
  redFlagBanner: {
    title: 'PBC ve PSC’de 5 Kritik Anestezi Tuzağı',
    message:
      '1) Yağda eriyen K vitamini eksikliği ve koagülopati: Kronik kolestazda yüksek INR çoğu kez gerçek sentez yetmezliğinden değil K vitamini emilim bozukluğundandır; elektif cerrahi ve nöraksiyel blok öncesinde mutlaka IV K₁ Vitamini (10 mg, 24–48 saat önce) uygulanarak INR yanıtı doğrulanır (yanıtsızsa altta yatan biliyer siroz/ROTEM gerekir!). 2) Biliyer atılımlı NMB birikimi: Rokuronyum ve Vekuronyum ağırlıklı olarak safra yoluyla elimine edildiği için kolestazda etki süreleri öngörülemez biçimde uzar; 1. basamak kas gevşetici Hoffman eliminasyonlu Sisatrakuryumdur (RSI için Rokuronyum verildiyse mutlaka kantitatif TOF ve Sugammadeks kullanılır). 3) Kaşıntı ilaçlarının gizli anestezi etkileşimleri: Kolestatik kaşıntıda kullanılan Naltrekson (μ-opioid antagonisti) perioperatif opioid analjezisini tamamen bloke eder (elektif cerrahiden 48–72 saat önce kesilir veya opioid-free/rejyonal uygulanır!); Rifampisin güçlü CYP450 indüktörüdür; Kolestiramin K vitamini ve oral ilaç emilimini bozar. 4) Kolemik nefropati ve “sarılıklı kalp”: Yüksek bilirubin (> 10–15 mg/dL) ve safra asitleri renal tübüler hasar (kolemik nefropati) ile kardiyak β-reseptör duyarsızlaşması/bradikardi oluşturur; preoperatif hidrasyon ve OAB ≥ 65–70 mmHg şarttır, NSAİİ ve aminoglikozitler kontrendikedir. 5) PBC vs PSC ekstrahepatik tuzakları: PBC’de Sjögren (kornea kuruluğu!), CREST/sistemik skleroz (zor hava yolu/Raynaud!) ve ağır osteoporoz (pozisyonlama kırığı!); PSC’de ise %70–80 İBH/Ülseratif Kolit (kronik steroid stres dozu + yüksek VTE riski!) ve ERCP/biliyer cerrahide gram-negatif kolanjit/biliyer sepsis riski gözden kaçırılmamalıdır.',
  },
  cockpitHighlights: [
    {
      label: 'Kolestaz & Hemostaz',
      value: 'Pre-Op IV K₁ Vitamini 10 mg',
      detail: 'Yüksek INR çoğu kez Vit K eksikliği (24–48 sa önce IV K₁)! Yanıtsızsa biliyer siroz → ROTEM kılavuzlu hemostaz!',
      tone: 'rose',
    },
    {
      label: 'Kas Gevşetici & Kaşıntı',
      value: 'Sisatrakuryum · Naltrekson ✕!',
      detail: 'Rokuronyum/Vekuronyum safrada birikir! Kaşıntıdaki Naltrekson opioidleri bloke eder (48–72 sa kes!); Rifampisin CYP ↑!',
      tone: 'amber',
    },
    {
      label: 'PBC (ORPHA:186)',
      value: 'Sjögren · CREST · Osteoporoz',
      detail: 'Göz jeli/bantlama (kuru kornea!), mikrostomi/Raynaud taraması ve nazik pozisyonlama (patolojik kırık koruması)!',
      tone: 'indigo',
    },
    {
      label: 'PSC (ORPHA:171)',
      value: 'İBH (%70–80) · Kolanjit · VTE',
      detail: 'ÜK steroidinde stres doz Hidrokortizon, aktif İBH’de güçlü VTE profilaksisi ve biliyer girişimde geniş spektrumlu antibiyotik!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'PBC (ORPHA:186) Patofizyolojisi & Ekstrahepatik Spektrum: Çoğunlukla orta yaşlı kadınlarda (%90), anti-mitokondriyal antikor (AMA +%95) pozitifliğiyle küçük intrahepatik safra kanallarının kronik granülomatöz yıkımıdır. İleri kolestaz, şiddetli kaşıntı, ksantelazma/hiperkolesterolemi ve D vitamini eksikliğine bağlı ağır osteoporoz/osteomalazi gelişir; hastaların önemli kısmında Sjögren (keratokonjonktivitis sikka), CREST / sınırlı sistemik skleroz (mikrostomi, özofageal dismotilite/reflü, Raynaud, PAH!) ve otoimmün tiroidit eşlik eder.',
    'PSC (ORPHA:171) Patofizyolojisi, İBH & Kolanjit: Çoğunlukla genç-orta yaşlı erkeklerde (%60–70), intra ve ekstrahepatik safra yollarında enflamatuar fibrozis ve multifokal darlıklarla (“tespih dizisi”) gider. Hastaların %70–80’inde İnflamatuar Bağırsak Hastalığı (başlıca Ülseratif Kolit) vardır → kronik steroid/immünosüpresyon, kronik anemi, yüksek VTE riski ve geçirilmiş kolektomi/ileal poş sıktır. Biliyer staz nedeniyle tekrarlayan bakteriyel kolanjit ve %10–20 kolanjiyokarsinom (hayat boyu çok yüksek!) gelişir.',
    'Kronik Kolestazın Sistemik Anestezi Etkileri: Bağırsağa safra tuzu akışının azalması yağda eriyen vitaminlerin (A, D, E, K) emilimini bozar (K vitamini bağımlı Faktör II, VII, IX, X eksikliği → PT/INR uzaması; D vitamini → hipokalsemi ve osteoporoz). Yüksek dolaşan safra asitleri ve bilirubin renal tübüllere toksiktir (kolemik nefropati / ABH), endotoksemi duyarlılığını artırır ve kardiyak β-adrenoreseptör yoğunluğunu azaltarak bradikardi ve katekolamin yanıtında körelme (“sarılıklı kalp”) oluşturur.',
  ],
  severityClassification: {
    title: 'PBC (ORPHA:186) ve PSC (ORPHA:171) Perioperatif Evreleme',
    rows: [
      {
        stage: 'Erken / Kompanse Kolestatik Evre (Bilirubin < 2–3 mg/dL · Siroz Yok)',
        criteria:
          'ALP/GGT yüksekliği baskın, bilirubin ve albümin normal/sınırda, portal hipertansiyon veya aktif kolanjit yok.',
        anestheticImplication:
          'Elektif cerrahi düşük-orta risklidir. UDCA devam edilir; kaşıntı ilaçları (Naltrekson/Rifampisin), Vit K/INR, PBC’de Sjögren/CREST/osteoporoz ve PSC’de İBH steroid/VTE durumu kontrol edilir.',
      },
      {
        stage: 'Belirgin Sarılık / İleri Kolestaz (Bilirubin > 5–10 mg/dL) veya PSC Dominant Darlık',
        criteria:
          'Şiddetli ikter, uzamış INR (Vit K eksikliği!), yoğun kaşıntı, biliyer staz veya tekrarlayan kolanjit atakları.',
        anestheticImplication:
          'YÜKSEK RENAL & SEPSİS RİSKİ! Preoperatif IV K₁ Vitamini (10 mg), agresif normovolemik hidrasyon (kolemik nefropati!), NSAİİ ✕, Sisatrakuryum seçimi ve biliyer/ERCP girişimlerinde geniş spektrumlu antibiyotik (Piperasilin-Tazobaktam / Seftriakson) şarttır.',
      },
      {
        stage: 'Sekonder Biliyer Siroz & Portal Hipertansiyon (Child-Pugh B–C / MELD > 15)',
        criteria:
          'Asit, özofagus varisi, splenomegali/trombositopeni, Vit K’ya yanıtsız INR yüksekliği, hipoalbüminemi veya hepatik ensefalopati.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! Tam Siroz & Portal Hipertansiyon (VOCAL-Penn, ROTEM, PoPH/TTE, BZD/NSAİİ yasağı) protokolü uygulanır; Child-Pugh C / MELD > 15–20’de elektif majör cerrahi ertelenir.',
      },
      {
        stage: 'PSC’de Akut Bakteriyel Kolanjit (Charcot / Reynolds) veya Kolanjiyokarsinom Tıkanıklığı',
        criteria:
          'Ateş, üşüme, sarılık artışı, sağ üst kadran ağrısı, lökositoz, hipotansiyon/biliyer sepsis.',
        anestheticImplication:
          'ACİL BİLİYER DRENAJ (ERCP / PTK) + İLK 1 SAATTE GENİŞ SPEKTRUMLU ANTİBİYOTİK + SEPSİS RESÜSİTASYONU! Elektif cerrahi kesin ertelenir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Preoperatif IV K₁ Vitamini (10 mg, 24–48 sa Önce) ile Yalancı vs Gerçek Koagülopatiyi Ayır',
      content:
        'PBC ve PSC’de uzamış PT/INR sıklıkla safra tuzu eksikliğine bağlı K vitamini malabsorpsiyonudur (Kolestiramin kullanımı bunu daha da derinleştirir!). Elektif cerrahiden 24–48 saat önce IV 10 mg K₁ Vitamini verilerek INR’nin düzelip düzelmediği kontrol edilir; düzelmiyorsa gerçek hepatosellüler yetmezlik/biliyer siroz kabul edilerek ROTEM/TEG kılavuzlu hemostaza geçilir.',
    },
    {
      number: 2,
      title: 'Kas Gevşeticide 1. Basamak Sisatrakuryum — Biliyer Atılımlı Rokuronyum/Vekuronyuma Dikkat!',
      content:
        'Rokuronyum ve Vekuronyumun ana eliminasyon yolu biliyer atılımdır; kronik kolestazda etki süreleri belirgin uzar ve rezidüel kürarizasyon riski artar. Organ bağımsız Hoffman eliminasyonlu Sisatrakuryum ideal kas gevşeticidir; RSI nedeniyle Rokuronyum kullanılırsa mutlaka kantitatif TOF ≥ 0,95 ve Sugammadeks hazır bulundurulur.',
    },
    {
      number: 3,
      title: 'Kaşıntı Tedavisi İlaçlarını Mutlaka Sorgula (Naltrekson · Rifampisin · Kolestiramin · UDCA)',
      content:
        'UDCA (Ursodeoksikolik asit) ve Obetikolik asit/Fibratlar ameliyat sabahı devam edilir. Ancak dirençli kolestatik kaşıntıda kullanılan Naltrekson bir μ-opioid antagonistidir ve opioid analjezisini bloke eder (elektif cerrahiden 48–72 saat önce kesilmeli veya opioid-free/rejyonal analjezi planlanmalıdır!). Rifampisin güçlü CYP450 indüktörüdür (opioid/sedatif/varfarin metabolizmasını hızlandırır); Kolestiramin diğer oral ilaçlarla en az 4 saat aralıklı alınmalıdır.',
    },
    {
      number: 4,
      title: 'Kolemik Nefropati Koruması: Hidrasyon + OAB ≥ 65–70 mmHg + NSAİİ / Aminoglikozit ✕',
      content:
        'Bilirubini yüksek (> 5–10 mg/dL) kolestatik hastalarda safra asidi nefropatisi ve endotoksemi nedeniyle postoperatif ABH riski yüksektir. Preoperatif açlık süresi kısaltılır, övolemik dengeli kristalloid ve OAB ≥ 65–70 mmHg (gerekirse Noradrenalin — sarılıklı kalpte β-yanıt körelmiştir!) sağlanır; NSAİİ’ler, aminoglikozitler ve gereksiz nefrotoksik kontrasttan kesinlikle kaçınılır.',
    },
    {
      number: 5,
      title: 'PBC’de Sjögren / CREST / Osteoporoz & PSC’de İBH (Steroid + VTE) + Biliyer Sepsis Profilaksisi',
      content:
        'PBC’de Sjögren nedeniyle agresif kornea koruması (jel + nazik bantlama), CREST/sistemik skleroz varsa mikrostomi/zor hava yolu/reflü (RSI)/Raynaud (sıcak ortam!) ve ağır osteoporoz nedeniyle kemik kırığını önleyen özenli pozisyonlama uygulanır. PSC’de %70–80 eşlik eden Ülseratif Kolit için kronik steroid stres dozu (IV Hidrokortizon), aktif İBH’de yüksek VTE riskine karşı güçlü tromboprofilaksi (IPC + DMAH) ve ERCP/biliyer cerrahide gram-negatif/enterokok kapsamlı profilaktik antibiyotik zorunludur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Renal & Hepatik Perfüzyon (Kolemik Nefropati & Sarılıklı Kalp)',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · İdrar ≥ 0,5–1,0 mL/kg/saat · Noradrenalin Hazır · Övolemi',
      rationale: 'Safra asitleri renal tübüler hasar ve β-reseptör duyarsızlaşması yapar; kısa süreli hipotansiyon hızla ABH tetikler.',
    },
    {
      parameter: 'Hemostaz, Elektrolit (Ca²⁺) & Sıcaklık',
      direction: 'stable',
      target: 'Pre-Op IV K₁ Vitamini (INR Kontrolü) · İyonize Ca²⁺ Normal (Vit D ↓!) · Normotermi ≥ 36,5 °C',
      rationale: 'D vitamini eksikliği hipokalsemi/osteoporoz, K vitamini eksikliği kanama, hipotermi ise CREST/Raynaud ve koagülopatiyi kötüleştirir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen) & Aminoglikozitler',
        detail: 'Kolemik nefropati zemininde hızla akut böbrek hasarı (ABH), PSC’de eşlik eden İBH alevlenmesi ve biliyer sirozda HRS/GİS kanaması tetikler.',
        alternative: 'Kısa süreli düşük-orta doz Parasetamol (ileri siroz yoksa ≤ 2–3 g/gün) + USG rejyonal blok + dikkatli titre kısa etkili opioid',
      },
      {
        agent: 'Tekrarlayan Dozlarda Rokuronyum / Vekuronyum (İleri Kolestazda)',
        detail: 'Biliyer atılım bozulduğu için blok süresi öngörülemez biçimde uzar ve postoperatif rezidüel kürarizasyon gelişir.',
        alternative: 'Hoffman eliminasyonlu Sisatrakuryum (RSI’da tek doz Rokuronyum kullanılırsa kantitatif TOF ≥ 0,95 + Sugammadeks!)',
      },
      {
        agent: 'Naltrekson Kesilmeden Standart Opioid Bazlı Analjezi Planlamak',
        detail: 'Naltrekson μ-opioid reseptörlerini bloke ederek kontrolsüz ağrıya, aşırı yüksek opioid denendiğinde ise ani solunum depresyonuna yol açar.',
        alternative: 'Oral Naltreksonu 48–72 saat önce kes; kesilemediyse USG rejyonal blok + Ketamin + Deksmedetomidin + Lidokain + Parasetamol',
      },
    ],
    caution: [
      {
        agent: 'Rifampisin (Kolestatik Kaşıntı Tedavisi — Güçlü CYP450 İndüktörü)',
        detail: 'Fentanil, Midazolam, Alfentanil, Varfarin ve kortikosteroidlerin klirensini belirgin artırarak etki süresini kısaltır.',
        alternative: 'İlaçları etkiye göre (BIS/analjezi) titre et; kortikosteroid stres dozunda metabolizma artışını hesaba kat',
      },
      {
        agent: 'Nöraksiyel Anestezi (Spinal / Epidural Blok)',
        detail: 'K vitamini eksikliği, biliyer siroz trombositopenisi veya PSC/İBH’de kullanılan antikoagülanlar epidural hematom riski taşır.',
        alternative: 'Preoperatif IV K₁ sonrası normal INR + yeterli trombosit + ASRA antikoagülan süreleri doğrulanmadan uygulama',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil + Sisatrakuryum',
        detail: 'Biliyer eliminasyona bağımlı olmadan hepatik kan akımını korur ve hızlı, güvenli derlenme sağlar.',
      },
      {
        agent: 'IV K₁ Vitamini (Pre-Op) + Dengeli Kristalloid + USG Rejyonal Bloklar + Piperasilin-Tazobaktam (PSC Biliyer Girişim)',
        detail: 'Hemostazı düzeltir, kolemik nefropatiyi ve biliyer sepsisi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ursodeoksikolik Asit (UDCA) & Obetikolik Asit / Bezafibrat',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az suyla alınır ve oral alım başlar başlamaz sürdürülür',
        rationale: 'Safra akımını ve hepatosit korumasını sürdürür.',
      },
      {
        drugClass: 'Naltrekson (Kolestatik Kaşıntı İçin μ-Opioid Antagonisti)',
        action: 'hold',
        actionLabel: 'ELEKTİF CERRAHİDEN 48–72 SAAT ÖNCE KES',
        timing: '48–72 saat önce kesilir; acil cerrahide opioid-free / rejyonal analjezi stratejisi uygulanır',
        rationale: 'Perioperatif opioid analjezisinin bloke olmasını önler.',
      },
      {
        drugClass: 'PSC + İBH (Ülseratif Kolit) Kortikosteroidleri & İmmünosüpresifler',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STEROİD KULLANIMINDA STRES DOZ IV HİDROKORTİZON',
        timing: '≥ 5 mg/gün Prednizolon ≥ 3 hafta alıyorsa stres doz IV Hidrokortizon; 5-ASA/tiyopürin/biyolojikler cerrahi enfeksiyon riskine göre bireyselleştirilir',
        rationale: 'Adrenal krizi ve postoperatif İBH alevlenmesini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'PSC’de Akut Bakteriyel Kolanjit (Ateş, Sarılık Artışı, Biliyer Sepsis) veya Düzeltilmemiş Ağır Koagülopati (IV K₁ Verilmemiş Yüksek INR)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Acil Antibiyotik + ERCP/PTK Drenaj veya Pre-Op IV K₁ Optimizasyonu',
      detail: 'Aktif kolanjit veya düzeltilebilir K vitamini eksikliğiyle elektif cerrahiye girmek yüksek sepsis ve kanama morbiditesi doğurur.',
    },
    {
      condition: 'Kompanse PBC / PSC (IV K₁ Sonrası Hemostaz Uygun · Aktif Kolanjit Yok · Siroz Yok / Child-Pugh A)',
      decision: 'proceed',
      decisionLabel: 'Sisatrakuryum, Kolemik Nefropati Koruması ve Ekstrahepatik Önlemlerle Güvenle Devam',
      detail: 'EASL ve OrphanAnesthesia ilkeleriyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'PBC’de Sjögren (kuru göz/ağız), CREST/sistemik skleroz (ağız açıklığı, reflü, Raynaud, efor dispnesi/PAH!), osteoporoz/kırık öyküsü ve tiroid hastalığı; PSC’de eşlik eden Ülseratif Kolit/Crohn aktivitesi, kronik steroid/biyolojik kullanımı, geçirilmiş ERCP/kolanjit ve kolanjiyokarsinom taraması sorgulanır.',
        'Tüm kaşıntı ilaçları (Naltrekson, Rifampisin, Kolestiramin, Sertralin, Fibratlar) mutlaka ilaç listesinde taranır.',
      ],
      diagnosticsAndLabs: [
        'ALP, GGT, bilirubin (total/direkt), AST/ALT, albümin, PT/INR (yüksekse 10 mg IV K₁ sonrası kontrol!), tam kan (İBH anemisi, hipersplenizm trombositopenisi!), kreatinin/eGFR, Ca²⁺/Vit D/elektrolitler, EKG ve ileri hastalık/CREST şüphesinde TTE (PAH/PoPH!).',
      ],
      optimizationAndConsults: [
        'Yüksek INR’de 24–48 saat önce IV K₁ Vitamini (10 mg); ağır sarılıkta preoperatif IV hidrasyon; PSC biliyer/ERCP girişimlerinde profilaktik Piperasilin-Tazobaktam veya Seftriakson + Metronidazol; İBH’de VTE ve stres doz steroid planı hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil + Sisatrakuryum (biliyer atılımdan bağımsız!). Hemostaz ve trombosit uygunsa USG rejyonal bloklar (özellikle Naltrekson kullananlarda mükemmel opioid-free seçenek!).',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (sarılıklı kalp bradikardisi!), SpO₂ (CREST/Raynaud varsa ısıtılmış parmak veya alın/kulak probu!), kantitatif TOF, çekirdek ısı (≥ 36,5 °C), saatlik idrar çıkışı (kolemik nefropati!) ve majör vakada/ileri sirozda invaziv arter hattı.',
      ],
      airwayManagement: [
        'PBC + CREST/sistemik skleroz eşlik ediyorsa mikrostomi ve özofageal dismotilite/reflü açısından 1. basamak videolaringoskopi ve RSI hazırlığı; Sjögren’de nemlendirilmiş gazlar ve agresif kornea koruması (lubrikan jel + nazik bantlama!).',
      ],
      inductionAndMaintenance: [
        'OAB ≥ 65–70 mmHg (Noradrenalin erken hazır!); PSC + İBH steroidinde stres doz IV Hidrokortizon; biliyer girişimde indüksiyon öncesi antibiyotik profilaksisi.',
      ],
      ventilationFluidPosition: [
        'PBC’de ağır osteoporoz nedeniyle transfer ve pozisyonlamada aşırı eklem zorlamasından kaçınılır, tüm kemik çıkıntıları jel pedlerle desteklenir; övolemik dengeli sıvı ve aktif ısıtma sürdürülür.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 ve normotermi doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24–48 saatte idrar çıkışı, kreatinin (kolemik nefropati!), ateş/lökositoz (PSC post-ERCP/post-op kolanjit!), bilirubin/INR ve kanama izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ ✕! USG rejyonal blok + kısa süreli Parasetamol (ileri siroz yoksa ≤ 2–3 g/gün) + (Naltrekson yoksa) dikkatli titre kısa etkili opioid; Naltrekson maruziyetinde Ketamin/Lidokain/Deksmedetomidin multimodal rejimi.',
      ],
      delayedComplicationsAndResumeMeds: [
        'PSC + İBH hastalarında erken mobilizasyon, IPC ve DMAH ile agresif VTE profilaksisi; UDCA ve İBH tedavileri erken dönemde sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pbc-vs-psc-comparison',
      title: 'Yatak Başı Karşılaştırma: PBC (ORPHA:186) vs PSC (ORPHA:171)',
      badge: 'PBC vs PSC',
      tone: 'indigo',
      items: [
        'PBC (ORPHA:186): %90 kadın, AMA (+%95), küçük safra kanalları. Anestezide öne çıkan ekstrahepatik riskler: Sjögren (kornea/ağız kuruluğu), CREST / sistemik skleroz (mikrostomi, özofagus reflüsü, Raynaud, pulmoner hipertansiyon), otoimmün tiroidit ve D vitamini eksikliğiyle ağır osteoporoz (pozisyonlama kırığı!).',
        'PSC (ORPHA:171): %60–70 erkek, MRCP’de multifokal darlıklar (“tespih dizisi”). Anestezide öne çıkan ekstrahepatik riskler: %70–80 Ülseratif Kolit / İBH (kronik steroid/biyolojik, anemi, 2–3× artmış VTE riski!), tekrarlayan gram-negatif bakteriyel kolanjit (biliyer sepsis!) ve %10–20 kolanjiyokarsinom.',
        'Ortak Kolestaz Kuralları: Pre-op IV K₁ Vitamini (INR testi), Sisatrakuryum (Rokuronyum biliyer birikimi!), kaşıntıdaki Naltrekson/Rifampisin kontrolü, kolemik nefropati (hidrasyon + NSAİİ ✕) ve ileri evrede tam Siroz/Portal HT protokolü!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PSC Biliyer Sepsis (Akut Süpüratif Kolanjit) & Sarılıklı Hastada Refrakter Vazopleji / Koagülopati Krizi',
    subtitle: 'İlk 60 Saniyede Sepsis Resüsitasyonu, Geniş Spektrumlu Antibiyotik ve Biliyer Dekompresyon',
    triggers: [
      'PSC’de ERCP, biliyer manipülasyon veya tıkanıklık sonrası gram-negatif/enterokok bakteriyemi (biliyer sepsis)',
      'Kolemik nefropati ve “sarılıklı kalp” (β-duyarsızlaşma) zemininde indüksiyon/sepsis hipotansiyonu',
      'Düzeltilmemiş K vitamini eksikliği veya biliyer siroz zemininde intraoperatif diffüz kanama',
    ],
    recognition: [
      'BİLİYER SEPSİS: Ani ateş/titreme, derin vazoplejik hipotansiyon (OAB < 60), taşikardi, laktat artışı ve hızla bozulan oligüri/bilinç (Reynolds pentadı).',
      'KOAGÜLOPATİK KANAMA: Cerrahi sahada pıhtılaşmayan sızıntı, uzamış PT/INR veya ROTEM EXTEM/FIBTEM bozukluğu.',
    ],
    immediateSteps: [
      '1. BİLİYER SEPSİS / ŞOK İSE: Hemen kan kültürü al ve ilk dakikalar içinde geniş spektrumlu IV antibiyotik (Piperasilin-Tazobaktam 4,5 g veya Meropenem 1 g) uygula! Dengeli kristalloid + erken Noradrenalin (dirençliyse Vazopressin 0,01–0,04 Ü/dk) + İBH steroid öyküsü varsa IV Hidrokortizon 100 mg ile OAB ≥ 65–70 mmHg sağla; acil biliyer dekompresyon (ERCP/PTK) organize et!',
      '2. K VİTAMİNİ EKSİKLİĞİ / KOAGÜLOPATİK KANAMA İSE: Acil yaşamı tehdit eden kanamada K₁ Vitamininin etkisi 6–12 saat sürdüğünden derhal IV 4-Faktör PCC (25–50 Ü/kg) + IV K₁ Vitamini 10 mg uygula; biliyer siroz eşlik ediyorsa ROTEM/TEG kılavuzlu Fibrinojen/Kriyopresipitat ve trombosit ver!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=cholelithiasis',
    portalEmergencyLabel: 'Kolelitiazis, Tıkanma Sarılığı & Akut Kolanjit (TG18) Modülünü Aç',
  },
  quickChecklist: [
    'PBC (Sjögren, CREST, osteoporoz, tiroid) vs PSC (İBH/ÜK, steroid, VTE, kolanjit) ekstrahepatik taraması tamamlandı',
    'PT/INR yüksekse cerrahiden 24–48 saat önce IV K₁ Vitamini (10 mg) verilip yanıt kontrol edildi (yanıtsızsa siroz/ROTEM!)',
    'Kaşıntı ilaçları (Naltrekson 48–72 sa önce kesildi mi?, Rifampisin CYP450, Kolestiramin) ve UDCA devamı doğrulandı',
    'Sisatrakuryum seçildi (Rokuronyum kullanıldıysa TOF + Sugammadeks); NSAİİ ve aminoglikozit dışlandı; kolemik nefropati için hidrasyon + OAB ≥ 65–70 planlandı',
    'PSC biliyer girişimde geniş spektrumlu antibiyotik (Piperasilin-Tazobaktam / Seftriakson), İBH’de stres doz steroid ve VTE profilaksisi hazır',
  ],
  contextualLinks: [
    {
      label: 'Kolelitiazis, Koledokolitiazis & Akut Kolanjit (TG18 · Tıkanma Sarılığı)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Sekonder Biliyer Siroz Yönetimi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'ERCP Anestezi Protokolü (PSC Biliyer Girişimler & Kolanjit)',
      href: '#arac=procedures&sub=ercp',
      badge: 'Prosedür',
    },
    {
      label: 'Piperasilin-Tazobaktam Protokolü (PSC Biliyer Sepsis & Kolanjit)',
      href: '#tedavi=piperacillin-tazobactam',
      badge: 'Antibiyotik',
    },
    {
      label: 'Hidrokortizon Protokolü (PSC + İBH Kronik Steroid Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'European Association for the Study of the Liver (EASL). EASL Clinical Practice Guidelines on Sclerosing Cholangitis. J Hepatol. 2022;77(3):761–806 & EASL Clinical Practice Guidelines: The diagnosis and management of patients with primary biliary cholangitis. J Hepatol. 2017;67(1):145–172.',
      type: 'guideline',
      note: 'PBC ve PSC tanısı, UDCA, kaşıntı tedavileri (Kolestiramin, Rifampisin, Naltrekson), osteoporoz, İBH ve kolanjiyokarsinom/kolanjit yönetimi.',
    },
    {
      citation:
        'OrphanAnesthesia / Orphanet Registry: Primary Biliary Cholangitis (ORPHA:186) & Primary Sclerosing Cholangitis (ORPHA:171) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'orphan',
      note: 'Kronik kolestazda IV K₁ vitamini, biliyer atılımlı NMB birikimi (Sisatrakuryum), kolemik nefropati ve PBC/PSC ekstrahepatik anestezi önlemleri.',
    },
  ],
};
