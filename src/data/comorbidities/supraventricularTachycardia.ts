import { ComorbidityDefinition } from '../../types/comorbidities';

export const supraventricularTachycardia: ComorbidityDefinition = {
  id: 'supraventricular-tachycardia',
  name: 'Supraventriküler Taşikardi (SVT / PSVT — AVNRT · AVRT · AT)',
  englishName:
    'Paroxysmal Supraventricular Tachycardia (AVNRT, AVRT, Focal Atrial Tachycardia) — Vagal Maneuver, Adenosine & Cardioversion',
  shortCode: 'SVT / PSVT',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Supraventriküler Taşikardi',
    'Supraventricular Tachycardia',
    'SVT',
    'PSVT',
    'AVNRT',
    'AVRT',
    'Atriyal Taşikardi',
    'Fokal Atriyal Taşikardi',
    'Adenozin',
    'Modifiye Valsalva',
    'Aritmi',
  ],
  tags: [
    { label: 'İnstabil = ANINDA Senkronize Kardiyoversiyon (50–100 J)', tone: 'rose' },
    { label: 'Stabil Dar QRS: Vagal → IV Adenozin (6 → 12 mg)', tone: 'amber' },
    { label: 'Geniş/Düzensiz QRS → AV Bloker YASAK (VF Riski!)', tone: 'indigo' },
    { label: 'Astım & Kalp Naklinde Adenozin Uyarısı', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC SVT 2019 · ACC/AHA/HRS SVT 2015 · REVERT RCT · Stoelting’s 8. Baskı',
  summary:
    'Paroksismal supraventriküler taşikardi (PSVT), His demeti veya üzerindeki dokulardan kaynaklanan, tipik olarak **ani başlayıp ani sonlanan**, cetvelle çizilmiş gibi **düzenli dar QRS’li (< 120 ms)** ve **150–220 atım/dk** hızlı taşiaritmidir. En sık mekanizma **AVNRT (~%60)**, ardından aksesuar yollu **AVRT (~%30)** ve **Fokal Atriyal Taşikardi (~%10)** gelir. Perioperatif dönemde anestezi indüksiyonu, laringoskopi, SVK teli irritasyonu, hipoksi, hipokalemi veya sempatomimetikler bir PAC/PVC ile re-entry halkasını aniden başlatabilir. Yönetimin değişmez kuralı: hemodinami bozulduysa vakit kaybetmeden **Senkronize Kardiyoversiyon**; stabil ve düzenli dar QRS ise **Vagal Manevra → hızlı IV Adenozin (6 → 12 mg) → IV Esmolol / Diltiazem / Verapamil** basamaklı protokolüdür.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) HEMODİNAMİK İNSTABİLİTE (hipotansiyon, şok, akut iskemi/ST depresyonu, pulmoner ödem, bilinç bulanıklığı) VARSA İLAÇLA VAKİT KAYBETME — ANINDA SENKRONİZE KARDİYOVERSİYON (50–100 J BIFAZİK)! 2) GENİŞ QRS’Lİ (> 120 ms) VEYA DÜZENSİZ TAŞİKARDİDE (Pre-eksite AF / Antidromik AVRT / VT!) ASLA VERAPAMİL, DİLTİAZEM, β-BLOKER VEYA DİGOKSİN VERME — AKSESUAR YOL İLETİMİNİ HIZLANDIRIP VENTRİKÜLER FİBRİLASYON (VF) YAPAR! 3) AĞIR ASTIM / AKTİF BRONKOSPAZMDA VE KALP NAKLİ HASTASINDA (DENERVASYON HİPERSENSİTİVİTESİ → UZUN ASİSTOL!) STANDART ADENOZİN VERME!',
  },
  ecgStrip: {
    patternId: 'svt-avnrt',
    title: 'Kalibreli EKG Ritim Şeridi — Supraventriküler Taşikardi (Tipik AVNRT)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'KH: 188 atım/dk (Düzenli Dar QRS)',
    keyFinding: 'Düzenli R–R = 320 ms · Önde Sinüs P Yok · Dar QRS (80 ms) + Retrograd Pseudo-S',
    metrics: [
      { label: 'Kalp Hızı & Düzen', value: '188 atım/dk (R–R = 320 ms · Tamamen Düzenli)', highlight: true },
      { label: 'P Dalgası', value: 'QRS Önünde Sinüs P Yok · Retrograd Pseudo-S (DII)', highlight: true },
      { label: 'QRS Genişliği', value: '80 ms (< 120 ms Dar; Aberasyon/Antidromik Hariç)' },
      { label: '1. Basamak Tedavi', value: 'Stabilse Vagal → Adenozin 6→12 mg · İnstabilse 50–100 J' },
    ],
    caption:
      'Tipik yavaş-hızlı AVNRT’de atriyum ve ventrikül neredeyse eşzamanlı uyarıldığından QRS önünde sinüs P dalgası izlenmez; retrograd atriyal aktivasyon QRS içinde gizlenir veya DII/III/aVF’de terminal “pseudo-S” (V1’de “pseudo-r’”) çentiği oluşturur. Sinüs taşikardisinin aksine ani başlar ve ani sonlanır.',
  },
  cockpitHighlights: [
    {
      label: 'İnstabil Hasta (Hemen!)',
      value: 'SENKRONİZE KARDİYOVERSİYON 50–100 J',
      detail: 'Hipotansiyon, iskemi, pulmoner ödem veya şokta vagal/adenozinle zaman kaybetmeden senkronize şok!',
      tone: 'rose',
    },
    {
      label: 'Stabil Dar QRS 1. İlaç',
      value: 'ADENOZİN 6 mg → 12 mg (HIZLI PUŞE!)',
      detail: 'Proksimal geniş venden + anında 20 mL SF flush (SVK/dipiridamol/kalp naklinde ≤ 3 mg!); defibrilatör açık!',
      tone: 'amber',
    },
    {
      label: 'Anestezide Tekrarlarsa',
      value: 'IV ESMOLOL + TETİKLEYİCİYİ DÜZELT',
      detail: 'Adenozin sonrası hemen nüksederse: derinlik, SpO₂/EtCO₂, SVK teli, K⁺/Mg²⁺ düzelt + titre IV Esmolol',
      tone: 'sky',
    },
    {
      label: 'Geniş QRS Altın Kuralı',
      value: 'AKSİ KANITLANANA KADAR VT GİBİ DAVRAN',
      detail: 'Pre-eksite AF (düzensiz geniş QRS) veya antidromik AVRT’de Verapamil/Diltiazem/β-bloker/Digoksin ÖLÜMCÜLDÜR!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'down',
      target: 'Sinüs ritmini koru; akut SVT (> 150/dk) hızlı sonlandır',
      rationale:
        '180–220/dk hızda diyastolik doluş süresi ve koroner perfüzyon keskin biçimde düşer; KAH, AS, MS veya HFrEF’li hastada dakikalar içinde hipotansiyon ve Tip 2 MI gelişir.',
    },
    {
      parameter: 'Preload & Sıvı Durumu',
      direction: 'stable',
      target: 'Övolemi (Hipovolemi ve aşırı atriyal gerilmeden kaçın)',
      rationale:
        'Hem hipovolemi (refleks sempatik deşarj!) hem de aşırı volüm yüklenmesi (atriyal gerilme → PAC!) re-entry halkasını tetikler.',
    },
    {
      parameter: 'Elektrolit Dengesi',
      direction: 'stable',
      target: 'K⁺ ≥ 4,0 mEq/L · Mg²⁺ ≥ 2,0 mg/dL',
      rationale:
        'Hipokalemi ve hipomagnezemi ektopik PAC/PVC sayısını artırarak PSVT nüksüne ve adenozin sonrası erken tekrarlamaya zemin hazırlar.',
    },
    {
      parameter: 'Vazopresör Tercihi (Hipotansiyon)',
      direction: 'avoid_swing',
      target: 'Saf α₁-Agonist (Fenilefrin) > β-Agonist (Efedrin)',
      rationale:
        'Fenilefrin β₁ uyarısı vermeden kan basıncını düzeltir ve baroreseptör refleks vagal tonusu artırarak bazı SVT ataklarını kendiliğinden bile sonlandırabilir!',
    },
  ],
  pathophysiologyPoints: [
    'Üç Ana Mekanizma (ESC SVT 2019): (1) **AVNRT (~%60):** AV düğüm içinde farklı iletim hızı ve refrakter periyoda sahip iki yolak (yavaş & hızlı yolak) arasında mikro-reentry; tipik yavaş-hızlı AVNRT’de retrograd P’ QRS içine gömülüdür (DII’de pseudo-S, V1’de pseudo-r’). (2) **AVRT (~%30):** AV düğüm ile bir aksesuar yolak (WPW/gizli bypass traktı) arasında makro-reentry; ortodromik AVRT dar QRS’li, antidromik AVRT geniş QRS’lidir! (3) **Fokal Atriyal Taşikardi (AT, ~%10):** Atriyumdaki ektopik odağın hızlı deşarjı (Adenozin ile genellikle sadece geçici AV blok gelişip alttaki P’ dalgaları görünür hale gelir, %10–20’sinde sonlanır).',
    'Perioperatif Tetikleyiciler: Re-entry devresi tek bir erken PAC veya PVC ile “ateşlenir”. Ameliyathanede en sık tetikleyiciler: **yüzeyel anestezi / laringoskopi / ağrı**, **hipoksi / hiperkapni**, **hipokalemi / hipomagnezemi**, **SVK / PAC kılavuz teli**, **sempatomimetikler** (Efedrin, Ketamin, adrenalinli lokal anestezik, hızlı Desfluran) ve kronik antiaritmiklerin ameliyat sabahı kesilmesidir.',
    'Adenozinin Tanısal + Tedavi Edici Gücü: Yarı ömrü < 10 sn olan endojen pürin nükleozidi, AV düğümde geçici tam blok yaparak AV düğümü devrenin zorunlu parçası olan **AVNRT ve ortodromik AVRT’nin > %90’ını saniyeler içinde sonlandırır**; sonlandırmasa bile geçici AV blokla alttaki **Atriyal Flutter testere dişi dalgalarını veya Fokal AT P’ dalgalarını** açığa çıkarır (bu yüzden mutlaka sürekli EKG kağıdı/monitör kaydı alınarak verilir!).',
  ],
  severityClassification: {
    title: 'SVT Alt Tipleri & Yatak Başı Ayırıcı Tanı (ESC SVT 2019 · ACC/AHA/HRS)',
    rows: [
      {
        stage: 'Tipik AVNRT (~%60) — Düzenli Dar QRS',
        criteria: 'KH 150–220/dk · Ani başlangıç/bitiş · P dalgası QRS içinde gizli (RP < 70 ms; DII pseudo-S, V1 pseudo-r’)',
        anestheticImplication:
          'Vagal manevra ve IV Adenozin (6 → 12 mg) ile > %90 hızla sonlanır. Kateter ablasyonu sonrası kür oranı > %95’tir.',
      },
      {
        stage: 'AVRT — Ortodromik (Dar QRS) vs Antidromik (Geniş QRS!)',
        criteria: 'Aksesuar yolak (WPW veya gizli yolak) · Ortodromik: dar QRS, kısa RP (> 70 ms) · Antidromik: düzenli geniş QRS',
        anestheticImplication:
          'Ortodromik AVRT Adenozinle sonlanır (ancak AF tetikleme riskine karşı defibrilatör mutlaka hazır olmalı!). Antidromik AVRT veya **Pre-eksite AF (düzensiz geniş QRS)** durumunda AV blokerler (Verapamil/Diltiazem/β-bloker/Digoksin) **YASAKTIR** → Senkronize Kardiyoversiyon!',
      },
      {
        stage: 'Fokal Atriyal Taşikardi (AT) & Multifokal AT (MAT — Ağır KOAH!)',
        criteria: 'Fokal AT: Düzenli, anormal P’ morfolojisi · MAT: ≥ 3 farklı P’ morfolojisi, düzensiz (KOAH/hipoksi/teofilin)',
        anestheticImplication:
          'Fokal AT’de Adenozin çoğunlukla sonlandırmaz, geçici AV blokla P’ dalgalarını açığa çıkarır (β-bloker / Diltiazem / Amiodaron). MAT’ta kardiyoversiyon etkisizdir — hipoksiyi, KOAH’ı, K⁺ ve Mg²⁺’yi düzelt + gerekirse Metoprolol/Verapamil!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İlk Soru Her Zaman “Stabil mi, İnstabil mi?” — İnstabilse 50–100 J Senkronize Şok!',
      content:
        'Sistolik KB < 90 mmHg / şok, akut göğüs ağrısı / belirgin ST depresyonu, akut pulmoner ödem veya bilinç bozukluğu varsa vagal manevra ya da ilaçla vakit kaybetmeden **Senkronize Kardiyoversiyon (50–100 J bifazik; SYNC tuşunu mutlaka aç!)** uygula.',
    },
    {
      number: 2,
      title: 'IV Adenozini “Doğru Teknikle” Ver — Yarı Ömrü < 10 Saniyedir!',
      content:
        'Küçük el sırtı damarından yavaş verilen Adenozin kalbe ulaşmadan yıkılır! **Proksimal geniş venden (antekübital/SVK) 3 yollu muslukla 6 mg hızlı puşe + anında 20 mL SF hızlı flush + kolu kaldır**; 1–2 dk’da dönmezse **12 mg** (gerekirse 2. kez **12 mg**). Hasta uyanıksa birkaç saniyelik göğüs sıkışması/sıcak basması/kısa duraklama hissedeceğini önceden söyle; **her zaman defibrilatör pedleri ve sürekli EKG kaydı açık olsun!**',
    },
    {
      number: 3,
      title: 'Adenozin Doz İstisnaları & Kontrendikasyonları: SVK / Dipiridamol / Kalp Nakli (≤ 3 mg) · Ağır Astım (VERME!)',
      content:
        'Santral venden verilirken, Dipiridamol veya Karbamazepin kullananlarda başlangıç dozu **3 mg**’dır. **Kalp nakli (denerve kalp)** hastasında denervasyon hipersensitivitesi nedeniyle 6 mg uzun asistol yapabilir (alternatif veya 1–3 mg!). **Aktif bronkospazm / ağır astımda** Adenozin şiddetli bronkospazm tetikler → yerine kısa etkili β₁-bloker (dikkatle) / IV Diltiazem / Verapamil veya Kardiyoversiyon seçilir.',
    },
    {
      number: 4,
      title: 'Geniş QRS Taşikardide “Belki Aberan SVT’dir” Diyerek Verapamil / Diltiazem Verme!',
      content:
        'Geniş QRS (> 120 ms) taşikardilerin ~%80’i (yapısal kalp hastalığında > %90’ı) Ventriküler Taşikardidir (VT); kalan kısmı ise pre-eksite AF/antidromik AVRT olabilir. Her ikisinde de Verapamil/Diltiazem ani **hipotansiyon, kollaps ve VF** yapar! Şüphede **VT gibi davran** (instabilse senkronize kardiyoversiyon; stabilse Amiodaron/Prokainamid).',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler, Verapamil, Diltiazem, Flekainid / Propafenon (PSVT Profilaksisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kronik AV düğüm veya antiaritmik tedavisinin ameliyat sabahı kesilmesi rebound sempatik artışla indüksiyonda dirençli PSVT ataklarını tetikler.',
      },
    ],
    avoid: [
      {
        agent: 'Geniş veya Düzensiz Geniş QRS Taşikardide (Pre-eksite AF / Antidromik AVRT / Olası VT) Verapamil, Diltiazem, β-Bloker, Digoksin',
        detail:
          'AV düğümü baskılayıp aksesuar yoldan 1:1 iletime yol açarak ani Ventriküler Fibrilasyon (VF) veya VT’de dolaşım kollapsı yapar!',
      },
      {
        agent: 'Aktif Bronkospazm / Ağır Astımda IV Adenozin',
        detail:
          'A₂B/A₁ reseptörleri üzerinden şiddetli, dirençli bronkospazm tetikler (alternatif: IV Diltiazem / Verapamil / Kardiyoversiyon).',
      },
      {
        agent: 'Kalp Nakli Hastasında Standart 6–12 mg IV Adenozin',
        detail:
          'Denervasyon hipersensitivitesi nedeniyle uzamış asistol ve tam AV blok riski taşır (zorunluysa 1–3 mg veya alternatif!).',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler & Vagolitikler (Ketamin, Efedrin, Desfluran Hızlı Artış, Pankuronyum, Adrenalinli Lokal Anestezik, Rutin Atropin)',
        detail:
          'Atriyal/ventriküler ekstrasistolleri artırarak re-entry halkasını tetikler; hipotansiyonda Fenilefrin, NMB reversalinde Sugammadeks tercih edilir.',
      },
      {
        agent: 'IV Verapamil / Diltiazem + Volatil Anestezikler, HFrEF veya Eşzamanlı IV β-Bloker',
        detail:
          'Sinerjistik vazodilatasyon, miyokard depresyonu, şiddetli hipotansiyon ve tam AV blok riski! İntraoperatif dönemde ultra-kısa etkili IV Esmolol genellikle çok daha güvenli titre edilir.',
      },
      {
        agent: 'Adenozin İlaç Etkileşimleri (Dipiridamol / Karbamazepin ↑↑ · Teofilin / Kafein ↓↓)',
        detail:
          'Dipiridamol/karbamazepinde 3 mg ile başla; teofilin/yüksek kafeinde adenozin bloğu zayıflayabilir (daha yüksek doz veya alternatif gerekebilir).',
      },
    ],
    preferred: [
      {
        agent: 'Akut Stabil Düzenli Dar QRS SVT (1. Basamak İlaç): IV Adenozin (6 mg → 12 mg hızlı puşe + 20 mL SF flush)',
        detail: 'AVNRT ve ortodromik AVRT’de > %90 ani sinüs dönüşü; yarı ömrü < 10 sn olduğundan hemodinamik kalıcı depresyon bırakmaz.',
      },
      {
        agent: 'İntraoperatif Tekrarlayan SVT / Hız Kontrolü (2. Basamak): IV Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk)',
        detail: 'Ultra-kısa etkilidir (~9 dk), genel anestezi altında Verapamil’e kıyasla hipotansiyonu hızla geri döndürülebilir.',
      },
      {
        agent: 'İndüksiyon & Hemodinamik Destek: Propofol / Sevofluran + Remifentanil/Fentanil · Fenilefrin (Efedrin Yerine!) · Sugammadeks',
        detail: 'Sempatik dalgalanmayı önler; Fenilefrin refleks vagal tonusu artırarak PSVT’ye karşı koruyucudur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Bilinen Stabil PSVT Öyküsü (Asemptomatik Sinüs Ritminde, İlaçla Kontrollü veya Başarılı Ablasyon Sonrası)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Kronik antiaritmikler sabah devam edilerek ve 12-derivasyon EKG’de bazal pre-eksitasyon (WPW delta dalgası!) dışlanarak güvenle ilerlenir.',
    },
    {
      condition: 'Pre-Op Aktif / Kontrolsüz Sık PSVT Atakları, Senkop Eşlik Eden SVT veya Yeni Saptanan Semptomatik Pre-Eksitasyon (WPW)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ / EP',
      detail:
        'Öncelikle ritim stabilizasyonu, elektrolit/tiroid düzeltimi ve gerekirse elektrofizyolojik çalışma/kateter ablasyonu planlanmalıdır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Atakların sıklığı, süresi, senkop/baş dönmesi/göğüs ağrısı eşlik edip etmediği, önceki atakları neyin sonlandırdığı (vagal manevra, Adenozin, kardiyoversiyon), geçirilmiş kateter ablasyonu ve astım/KOAH/kalp nakli öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Bazal sinüs ritminde **kısa PR (< 120 ms) + delta dalgası (WPW pre-eksitasyonu!)**, QTc ve yapısal kalp bulguları mutlaka taranır.',
        'Serum elektrolitleri (K⁺, Mg²⁺) ve sık yeni başlangıçlı ataklarda TSH kontrol edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel ve rejyonal anestezi güvenle uygulanabilir; temel hedef indüksiyon/laringoskopi ve cerrahi uyarıda katekolamin piklerini (yeterli opioid + anestezi derinliği!) önlemektir.',
        'Rejyonal anestezide adrenalinli test dozu ve yüksek spinal blok sonrası gelişebilecek ani hipotansiyon/Efedrin gereksinimine dikkat edilir (Fenilefrin tercih edilir!).',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII** + **V5**; ritim değişiminde anında 12-derivasyon/şerit kaydı!), güvenilir proksimal geniş IV damar yolu (Adenozin için!) ve sık atak öyküsünde defibrilatör/kardiyoversiyon cihazı odada hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda Propofol + Fentanil/Remifentanil + Roküronyum (Ketamin, Pankuronyum ve hızlı Desfluran artışından kaçın).',
        'SVK/PAC yerleştirirken kılavuz tel derinliğini sınırlı tut (< 18 cm) — sağ atriyal mekanik irritasyon anında PSVT başlatabilir!',
        'İntraoperatif hipotansiyonda Efedrin yerine saf α₁-agonist **Fenilefrin** kullan.',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksemi, hiperkapni ve Atropin/Neostigmin kombinasyonu uyanmada PSVT’yi sık tetikler — multimodal analjezi ve **Sugammadeks** ile sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İntraoperatif SVT atağı geçiren hastalarda PACU’da sürekli EKG telemetrisi, 12-derivasyon EKG (WPW/iskemi dışlama), K⁺/Mg²⁺ kontrolü ve kronik antiaritmiklerin kesintisiz devamı sağlanır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut SVT (PSVT) Yönetim Protokolü (ESC 2019 · ACLS)',
    subtitle: 'Düzenli Dar QRS (> 150/dk) — İnstabilse Şok, Stabilse Vagal → Adenozin → Esmolol',
    triggers: [
      'Yüzeyel anestezi, laringoskopi/entübasyon veya yoğun cerrahi ağrı (katekolamin piki)',
      'SVK / PAC kılavuz teli veya kateter ucunun sağ atriyuma dokunması',
      'Hipoksi, hiperkapni, hipovolemi, hipokalemi / hipomagnezemi',
      'Efedrin, Ketamin, adrenalinli lokal anestezik, Desfluran hızlı artışı veya Atropin',
    ],
    recognition: [
      'Ani başlayan, cetvelle çizilmiş gibi düzenli, dar QRS’li (< 120 ms) taşikardi (tipik 150–220/dk) ve önünde görülebilir sinüs P dalgasının olmaması.',
      'İlk 10 saniyede HEMODİNAMİ ve QRS GENİŞLİĞİNİ değerlendir: KB < 90 mmHg / ST depresyonu / akciğer ödemi = İNSTABİL! Geniş QRS (> 120 ms) = VT / Pre-eksite ritim gibi yaklaş!',
    ],
    immediateSteps: [
      '1) Oksijenasyonu (%100 O₂), ventilasyonu (EtCO₂), anestezi derinliğini kontrol et; SVK teli/kateteri varsa 1–2 cm geri çek; cerraha haber ver ve DEFİBRİLATÖRÜ hazırla (pedleri yapıştır, sürekli EKG kaydını aç!).',
      '2) HEMODİNAMİK İNSTABİLİTE VARSA: Vakit kaybetmeden **SENKRONİZE KARDİYOVERSİYON (50–100 J bifazik; SYNC tuşu AÇIK!)** uygula (hasta uyanıksa kısa sedasyon ver, şoku geciktirme!).',
      '3) STABİL + DÜZENLİ DAR QRS — Vagal Manevra: Uyanık/rejyonal hastada **Modifiye Valsalva Manevrası** (REVERT: 40 mmHg 15 sn ıkınma → hemen sırtüstü + 45° bacak kaldırma). Genel anestezi altında kısa yüksek PEEP/inspiratuar hold veya (karotis üfürümü/plak öyküsü yoksa!) tek taraflı 5–10 sn nazik karotis sinüs masajı dene.',
      '4) STABİL + VAGAL BAŞARISIZ — **IV ADENOZİN** (Astım/kalp nakli yoksa!): Proksimal geniş venden **6 mg hızlı IV puşe + anında 20 mL SF flush** (SVK/dipiridamolda 3 mg!). 1–2 dk’da sinüse dönmezse **12 mg IV** (+ gerekirse 2. kez **12 mg**). Monitörde geçici AV blokla altta 2:1 Flutter çıkıp çıkmadığını kaydet!',
      '5) ADENOZİN BAŞARISIZ / HEMEN NÜKSEDİYORSA (veya astım varsa): Tetikleyiciyi (K⁺/Mg²⁺, derinlik, kanama) düzelt + **IV Esmolol** (0,5 mg/kg yavaş bolus + 50–200 mcg/kg/dk infüzyon) veya (HFrEF/pre-eksitasyon yoksa) **IV Diltiazem** (0,25 mg/kg 2 dk’da) / **IV Verapamil** (2,5–5 mg 2–3 dk’da) uygula; dirençliyse elektif **Senkronize Kardiyoversiyon** yap!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyoversiyon Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'svt-revert-and-adenosine-pearls',
      title: 'Klinik Kanıt & Pratik İnciler: Modifiye Valsalva (REVERT) · Adenozin Yanıtının Okunması',
      badge: 'REVERT RCT & ESC 2019',
      tone: 'amber',
      items: [
        'Modifiye Valsalva (REVERT Çalışması — Lancet 2015): Standart Valsalva’da sinüse dönüş yalnızca %17 iken, 15 sn 40 mmHg ıkınma sonrası hastayı hemen sırtüstü yatırıp bacakları 45° pasif kaldırmak (venöz dönüş + baroreseptör vagal pik!) başarıyı **%43’e** çıkarır — uyanık/rejyonal/PACU hastasında ilaçsız ilk seçimdir!',
        'Adenozin Sonrası 3 Olası Ritim Yanıtı: (1) **Ani sinüse dönüş** = AVNRT veya Ortodromik AVRT (AV düğüm devrenin parçasıydı!); (2) **Geçici AV blokla hız yavaşlar, altta düzenli testere dişi/P’ dalgaları açığa çıkar ve ilaç bitince taşikardi devam eder** = 2:1 Atriyal Flutter veya Fokal Atriyal Taşikardi!; (3) **Hiç etki yok** = yetersiz doz / çok yavaş periferik puşe / teofilin kullanımı veya VT!',
        'İntraoperatif Fenilefrin Avantajı: Hafif hipotansiyon eşlik eden dar QRS SVT’de 50–100 mcg IV Fenilefrin hem koroner perfüzyon basıncını kurtarır hem de refleks baroreseptör vagal deşarjla SVT’yi farmakolojik olarak sonlandırabilir!',
      ],
    },
  ],
  quickChecklist: [
    'Pre-op 12-derivasyon EKG’de bazal pre-eksitasyon (WPW kısa PR + delta dalgası) tarandı; kronik antiaritmikler/β-bloker sabah verildi.',
    'Serum K⁺ (≥ 4,0 mEq/L) ve Mg²⁺ (≥ 2,0 mg/dL) optimize edildi; astım/KOAH veya kalp nakli öyküsü (Adenozin kısıtlaması!) not edildi.',
    'Proksimal geniş IV damar yolu ve defibrilatör hazırlandı; Ketamin, Efedrin, Pankuronyum ve hızlı Desfluran artışından kaçınıldı.',
    'Akut SVT’de ilk 10 saniyede hemodinami (instabil = 50–100 J senkronize şok!) ve QRS genişliği (geniş/düzensiz = AV bloker YASAK!) doğrulandı.',
    'Stabil dar QRS SVT’de basamaklı Vagal Manevra → IV Adenozin (6 → 12 mg hızlı puşe + 20 mL SF flush) → IV Esmolol/Diltiazem uygulandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (İntra-Op SVT Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Sinüs Taşikardisi (KH ≈ 150/dk Ayırıcı Tanı)', href: '#arac=comorbidities&sub=sinus-tachycardia', badge: 'Komorbidite' },
    { label: 'Prematüre Atriyal Kontraksiyonlar (SVT Tetikleyicisi)', href: '#arac=comorbidities&sub=premature-atrial-contractions', badge: 'Komorbidite' },
    { label: 'Ebstein Anomalisi (Yüksek Aksesuar Yolak / AVRT Riski)', href: '#arac=comorbidities&sub=ebstein-anomaly', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'AVNRT, AVRT ve fokal AT akut algoritması (vagal manevra, Adenozin, Esmolol/Diltiazem/Verapamil, senkronize kardiyoversiyon) ve pre-eksite AF’de AV bloker yasağı.',
    },
    {
      type: 'guideline',
      citation:
        'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506–e574.',
      note: 'Dar ve geniş QRS SVT ayırıcı tanısı, Adenozin doz protokolü (6→12 mg; SVK/dipiridamol/kalp nakli uyarısı) ve acil kardiyoversiyon endikasyonları.',
    },
    {
      type: 'trial',
      citation:
        'Appelboam A, Reuben A, Mann C, et al. Postural modification to the standard Valsalva manoeuvre for emergency treatment of supraventricular tachycardias (REVERT): a randomised controlled trial. Lancet. 2015;386(10005):1747–1753.',
      note: 'Modifiye Valsalva manevrasının standart Valsalva’ya karşı %43 vs %17 sinüs ritmine dönüş üstünlüğü.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Perioperatif PSVT tetikleyicileri, anestezik ajan seçimi, Fenilefrin ve IV Esmolol avantajı.',
    },
  ],
};
