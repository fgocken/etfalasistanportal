import { ComorbidityDefinition } from '../../types/comorbidities';

export const multifocalAtrialTachycardia: ComorbidityDefinition = {
  id: 'multifocal-atrial-tachycardia',
  name: 'Multifokal Atriyal Taşikardi (MAT)',
  englishName:
    'Multifocal Atrial Tachycardia (MAT / Chaotic Atrial Tachycardia) — COPD/Hypoxia Trigger, Cardioversion Futility & MgSO₄/Rate Control',
  shortCode: 'MAT',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  aliases: [
    'Multifokal Atriyal Taşikardi',
    'Multifocal Atrial Tachycardia',
    'MAT',
    'Kaotik Atriyal Taşikardi',
    'Chaotic Atrial Tachycardia',
    'KOAH Aritmisi',
    'Gezici Atriyal Pacemaker',
    'WAP',
    'Magnezyum',
    'Aritmi',
  ],
  tags: [
    { label: 'DC Kardiyoversiyon ETKİSİZDİR!', tone: 'rose' },
    { label: '≥ 3 Farklı P’ · Değişken PR · Düzensiz R–R (≠ AF)', tone: 'amber' },
    { label: '1. Tedavi: KOAH / Hipoksi / K⁺ & IV MgSO₄!', tone: 'emerald' },
    { label: 'Digoksin & Non-Selektif β-Blokerden Kaçın', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC SVT 2019 · ACC/AHA/HRS SVT 2015 · Stoelting’s 8. Baskı',
  summary:
    'Multifokal atriyal taşikardi (MAT), aynı EKG derivasyonunda **≥ 3 farklı morfolojide P’ dalgası**, değişken **PR** aralıkları, P’ dalgaları arasında **düz izoelektrik çizgi** ve **> 100 atım/dk düzensiz düzensiz** ventrikül hızı ile karakterizedir. Monitörde sıklıkla **Atriyal Fibrilasyon (AF)** ile karıştırılır; ancak altta yatan mekanizma re-entry değil, ağır **KOAH / akut solunum yetmezliği (%60 olgu!)**, hipoksi/hiperkapni, sağ atriyal gerilme (pulmoner HT), sepsis, KKY, teofilin/β₂-agonist fazlalığı veya hipokalemi/hipomagnezemiye bağlı **artmış otomatizm**dir. Bu nedenle **elektriksel kardiyoversiyon ve Digoksin ETKİSİZDİR** — temel tedavi altta yatan kardiyopulmoner/metabolik bozukluğun düzeltilmesi, **IV Magnezyum Sülfat (2 g)** ve gerekirse **kardiyoselektif β₁-bloker (Metoprolol/Esmolol)** veya bronkospazm varsa **IV Verapamil / Diltiazem**dir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) MAT’TA ELEKTRİKSEL KARDİYOVERSİYON (DC ŞOK) YAPMA — MAT bir re-entry aritmi değil artmış otomatizmdir; şok aritmiyi sonlandırmaz, yalnızca ağır KOAH’lı hastaya gereksiz sedasyon/solunum depresyonu ve peri-şok risk yükler! 2) MAT’I ATRİYAL FİBRİLASYON SANIP DİGOKSİN VERME — etkisizdir ve hipoksik/hipokalemik KOAH hastasında ölümcül DİGOKSİN TOKSİSİTESİ / VENTRİKÜLER ARİTMİ yapar! 3) AKTİF BRONKOSPAZM / AĞIR KOAH’TA NON-SELEKTİF β-BLOKER (PROPRANOLOL VB.) VERME — şiddetli bronkospazm tetikler!',
  },
  ecgStrip: {
    patternId: 'multifocal-atrial-tachycardia',
    title: 'Kalibreli EKG Ritim Şeridi — Multifokal Atriyal Taşikardi (MAT)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Ortalama KH: ~125 atım/dk (Düzensiz > 100/dk)',
    keyFinding: '≥ 3 Farklı P’ Morfolojisi (P₁ Sivri · P₂ Kubbe · P₃ Negatif) · Değişken PR · Düz İzoelektrik Çizgi',
    metrics: [
      { label: 'P’ Dalgaları', value: '≥ 3 Farklı Şekil (Aynı Derivasyonda) · Net İzoelektrik Hat', highlight: true },
      { label: 'PR & R–R Aralığı', value: 'Değişken PR (110–180 ms) · Düzensiz R–R (420–530 ms)', highlight: true },
      { label: 'AF’den Farkı', value: 'Fibrilasyon (f) Dalgası YOK — Her QRS Önünde Net P’ Var!' },
      { label: 'Tedavi Kuralı', value: 'DC Şok & Digoksin Etkisiz → O₂ / KOAH / K⁺ / IV MgSO₄!' },
    ],
    caption:
      'Aynı derivasyonda (DII) üç farklı atriyal odaktan çıkan P₁ (sivri), P₂ (geniş kubbe) ve P₃ (negatif) dalgaları, değişen PR aralıkları ve düzensiz R–R mesafeleri izleniyor. Ritim düzensiz olduğu için monitörde kolayca Atriyal Fibrilasyon sanılır; ancak P’ dalgaları arasındaki düz izoelektrik hat MAT’ı AF’den kesin ayırır. (Kalp hızı < 100/dk ise aynı EKG görünümü “Gezici Atriyal Pacemaker — WAP” adını alır.)',
  },
  cockpitHighlights: [
    {
      label: '1. Basamak Tedavi (ESC I)',
      value: 'ALTTA YATAN KOAH / HİPOKSİYİ DÜZELT',
      detail: 'O₂, bronkodilatör dengesi (teofilin/aşırı β₂ kes!), ventilasyon (PaCO₂/pH), sepsis ve KKY tedavisi',
      tone: 'emerald',
    },
    {
      label: 'Elektrolit & Membran Stabilizasyonu',
      value: 'IV MgSO₄ (2 g) + K⁺ ≥ 4,0 mEq/L',
      detail: 'IV Magnezyum, serum Mg²⁺ normal olsa dahi atriyal ektopik odakları baskılayarak MAT’ı sıkça sinüse çevirir!',
      tone: 'sky',
    },
    {
      label: 'Hız Kontrolü (ESC IIa)',
      value: 'METOPROLOL / ESMOLOL · VERAPAMİL / DİLTİAZEM',
      detail: 'Bronkospazm yoksa kardiyoselektif β₁-bloker; aktif ağır bronkospazm varsa IV Verapamil / Diltiazem!',
      tone: 'amber',
    },
    {
      label: 'Etkisiz / Zararlı Müdahaleler',
      value: 'DC KARDİYOVERSİYON · DİGOKSİN · ADENOZİN',
      detail: 'Re-entry olmadığı için şok ve Adenozin sonlandırmaz; Digoksin hipoksik KOAH’ta yüksek toksisite risklidir!',
      tone: 'rose',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon & Ventilasyon (PaCO₂ / pH)',
      direction: 'stable',
      target: 'SpO₂ %90–94 (KOAH’ta hiperoksiden kaçın!) · Asidoz/Hiperkapniyi düzelt',
      rationale:
        'Hipoksi, respiratuar asidoz ve artmış pulmoner vasküler direnç (sağ atriyal gerilme) MAT’ın birincil fizyolojik motorudur; gaz değişimi düzelmeden hız kontrolü kalıcı olmaz.',
    },
    {
      parameter: 'Elektrolitler (K⁺ & Mg²⁺)',
      direction: 'up',
      target: 'K⁺ ≥ 4,0 mEq/L · Mg²⁺ ≥ 2,2 mg/dL (Ampirik IV 2 g MgSO₄!)',
      rationale:
        'KOAH hastalarında kronik diüretik, steroid ve β₂-agonist kullanımı derin hücre içi K⁺/Mg²⁺ tüketimine yol açar; IV MgSO₄ hücre içi Ca²⁺ yüklenmesini azaltarak MAT’ı doğrudan bastırır.',
    },
    {
      parameter: 'Kalp Hızı Hedefi',
      direction: 'down',
      target: '< 100–110 atım/dk (Ağır bronkospazmı veya hipotansiyonu tetiklemeden)',
      rationale:
        'MAT tek başına nadiren ani kollaps yapar; ancak KAH veya ciddi RV/LV disfonksiyonunda > 130/dk hız iskemiyi ve dekompansasyonu hızlandırır.',
    },
  ],
  pathophysiologyPoints: [
    'Mekanizma — Neden Şokla Düzelmez?: Atriyal miyokardda hipoksi, asidoz, sağ atriyal gerilme (kor pulmonale / pulmoner HT), hipomagnezemi/hipokalemi veya teofilin/katekolamin fazlalığı nedeniyle hücre içi Ca²⁺ yüklenmesi gelişir ve **≥ 3 farklı ektopik atriyal odak** artmış otomatizm/tetiklenmiş aktivite (DAD) ile düzensiz ateşlenir. Re-entry devresi olmadığı için **DC kardiyoversiyon ve Adenozin etkisizdir**!',
    'Yüksek Hastane Mortalitesi = Altta Yatan Ağır Hastalık İşaretçisi: MAT’lı hastanede yatan hastalarda mortalite yüksektir (%30–50 serilerde), ancak ölüm nedeni aritminin kendisi değil altta yatan **akut KOAH alevlenmesi, solunum yetmezliği, sepsis, KKY veya pulmoner embolidir**. Bu nedenle pre-op yeni MAT saptandığında asıl odak kardiyopulmoner optimizasyondur!',
    'Atriyal Fibrilasyon & Gezici Atriyal Pacemaker (WAP) ile İlişkisi: Aynı EKG paterninde kalp hızı < 100/dk ise **Gezici Atriyal Pacemaker (WAP)** adını alır ve benigndir. Öte yandan persistan MAT hastalarının önemli bir kısmı zamanla gerçek **Atriyal Fibrilasyona** ilerler; bu yüzden 12-derivasyon EKG ile net ayrım şarttır (MAT’ta tek başına sistemik antikoagülasyon endikasyonu AF’deki gibi standart değildir!).',
  ],
  severityClassification: {
    title: 'Atriyal Çoklu Odak Spektrumu & Perioperatif Anlamı (ESC SVT 2019)',
    rows: [
      {
        stage: 'Gezici Atriyal Pacemaker (WAP — KH < 100/dk)',
        criteria: '≥ 3 farklı P’ morfolojisi · Değişken PR · Kalp hızı < 100/dk · Genellikle asemptomatik (yüksek vagal tonus / sağlıklı veya hafif KOAH)',
        anestheticImplication:
          'Benign varyanttır; elektif cerrahi ertelenmez ve özel antiaritmik tedavi gerektirmez.',
      },
      {
        stage: 'Stabil Kompanse MAT (KH 100–130/dk · Kronik KOAH)',
        criteria: '≥ 3 farklı P’ · KH > 100/dk · Normotansif, akut solunum sıkıntısı veya iskemi yok',
        anestheticImplication:
          'Elektif cerrahide altta yatan KOAH, hipoksi, teofilin düzeyi ve K⁺/Mg²⁺ optimize edilir; acil/ertelenemez cerrahide IV MgSO₄ + nazik hız kontrolü (kardiyoselektif β₁-bloker veya Verapamil/Diltiazem) ile ilerlenir.',
      },
      {
        stage: 'Akut Dekompanse / Hızlı MAT (KH > 130–150/dk · Akut Solunum Yetmezliği / Sepsis / İskemi)',
        criteria: 'Hipoksemi, hiperkapni, akut KOAH alevlenmesi, KKY, sepsis veya miyokard iskemisi eşlik eden hızlı MAT',
        anestheticImplication:
          'Elektif cerrahi MUTLAKA ertelenir! Öncelik havayolu/ventilasyon/O₂, bronkodilatör optimizasyonu, sepsis/KKY tedavisi ve IV MgSO₄ + titre IV Esmolol/Diltiazem’dir (DC kardiyoversiyon uygulanmaz!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '12-Derivasyon EKG Çekmeden “Düzensiz Taşikardi = AF” Deme!',
      content:
        'Monitör tek derivasyonunda MAT ile AF birbirine neredeyse tıpatıp benzer. 12-derivasyon EKG’de (özellikle **DII, DIII, aVF ve V1**) her QRS öncesinde **≥ 3 farklı P’ dalgası** ve aralarında **düz izoelektrik çizgi** görülüyorsa tanı MAT’tır — yanlışlıkla DC kardiyoversiyon veya Digoksin yüklemesi yapmaktan kurtarır!',
    },
    {
      number: 2,
      title: '1. Basamak Her Zaman Nedeni Tedavi + IV Magnezyum Sülfat (2 g) + K⁺ Replasmanıdır',
      content:
        'Hipoksi, hiperkapni/asidoz, sepsis, hipovolemi ve teofilin/β₂-agonist toksisitesi çözülmeden hiçbir antiaritmik kalıcı başarı sağlamaz. **IV MgSO₄ (2 g, 15–20 dk’da infüzyon)** serum Mg²⁺ normal olsa bile (böbrek yetmezliği yoksa!) MAT’ta en güvenli ve en yüksek yanıtlı farmakolojik ilk adımdır.',
    },
    {
      number: 3,
      title: 'Hız Kontrolü Gerekiyorsa Seçim Bronkospazma Göre Yapılır (ESC SVT 2019 Sınıf IIa)',
      content:
        'Akut bronkospazm veya dekompanse KKY **YOKSA**: kardiyoselektif β₁-bloker (**IV Esmolol** veya **IV Metoprolol** — intraoperatif dönemde Esmolol çok güvenli titre edilir!). Aktif **ağır bronkospazm / şiddetli astım-KOAH** VARSA: **IV Verapamil** veya **IV Diltiazem** tercih edilir (HFrEF ve belirgin hipotansiyon yoksa!).',
    },
    {
      number: 4,
      title: 'Teofilin & Aşırı Nebülize β₂-Agonistleri Sorgula — Anestezide Bronkodilatör Volatil (Sevofluran) Kullan!',
      content:
        'MAT hastalarının çoğu ağır KOAH’lıdır; pre-op teofilin veya sık salbutamol nebülizasyonu MAT’ı doğrudan körükler. Genel anestezi gerekiyorsa **Sevofluran** (güçlü bronkodilatör + sempatik nötr!) ve mümkünse **rejyonal/nöroaksiyel anestezi** (entübasyon/bronkospazmdan kaçınma!) en konforlu yaklaşımdır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'İnhaler Bronkodilatörler (Antikolinerjik İpratropium/Tiotropium + İKS) & Kardiyoselektif β₁-Bloker / Verapamil',
        action: 'continue',
        actionLabel: 'DEVAM (Teofilin / Aşırı β₂-Agonisti Gözden Geçir!)',
        timing: 'Sabah inhaler antikolinerjik/steroid devam; toksik teofilin veya gereksiz yüksek doz β₂-agonist azaltılır',
        rationale:
          'KOAH hava yolu açıklığı korunurken, atriyal otomatizmi körükleyen teofilin ve sistemik/yüksek doz β₂-agonist yükü sınırlandırılır.',
      },
    ],
    avoid: [
      {
        agent: 'Elektriksel Kardiyoversiyon (DC Şok) & Rutin IV Adenozin',
        detail:
          'MAT re-entry aritmi değildir — DC şok ve Adenozin aritmiyi sonlandırmaz; ağır KOAH/hipoksik hastada gereksiz komplikasyon doğurur.',
        alternative: 'Altta yatan hipoksi/KOAH tedavisi + IV MgSO₄ (2 g) + Esmolol/Metoprolol veya Diltiazem/Verapamil',
      },
      {
        agent: 'Digoksin (AF Sanarak Hız Kontrolü İçin!)',
        detail:
          'MAT’ta etkisizdir; hipoksi, hipokalemi ve hipomagnezemi zemininde hızla ölümcül Digoksin toksisitesi ve ventriküler taşiaritmi oluşturur!',
        alternative: 'Kardiyoselektif β₁-bloker (Esmolol/Metoprolol) veya Verapamil/Diltiazem',
      },
      {
        agent: 'Non-Selektif β-Blokerler (Propranolol, Nadolol, Sotalol) — KOAH / Bronkospazmda!',
        detail:
          'β₂ blokajı ile ağır KOAH hastasında hayatı tehdit eden bronkospazm ve solunum yetmezliğini alevlendirir.',
        alternative: 'IV Diltiazem / Verapamil (bronkospazmda) veya çok dikkatli titre β₁-selektif IV Esmolol',
      },
    ],
    caution: [
      {
        agent: 'Teofilin / Aminofilin & Yüksek Doz Sistemik / Nebülize β₂-Agonistler (Salbutamol), Efedrin, Ketamin, Desfluran',
        detail:
          'Atriyal ektopik odakların otomatizmini ve kalp hızını doğrudan artırır; Desfluran ayrıca KOAH hastasında havayolu irritasyonu/bronkospazm tetikleyebilir!',
      },
      {
        agent: 'IV Verapamil / Diltiazem (Hipoksik Pulmoner Vazokonstriksiyon & Hipotansiyon Uyarısı)',
        detail:
          'Kalsiyum kanal blokerleri hipotansiyon yapabilir ve hipoksik pulmoner vazokonstriksiyonu (HPV) hafifçe zayıflatıp PaO₂’de küçük düşüşe yol açabilir — oksijenasyon ve KB yakın izlenir.',
      },
      {
        agent: 'IV Magnezyum Sülfat (Böbrek Yetmezliği & NMB Potansiyalizasyonu!)',
        detail:
          'Ağır renal yetmezlikte (eGFR < 30) Mg²⁺ birikimi riski vardır; ayrıca IV MgSO₄ non-depolarizan kas gevşeticilerin (Roküronyum) etkisini belirgin uzatır → **TOF monitörizasyonu şarttır!**',
      },
    ],
    preferred: [
      {
        agent: '1. Basamak Farmakolojik Destek: IV Magnezyum Sülfat (2 g IV / 15–20 dk) + K⁺ Replasmanı (K⁺ ≥ 4,0 mEq/L)',
        detail: 'Serum Mg²⁺ normal olsa dahi atriyal tetiklenmiş aktiviteyi baskılar ve sinüs ritmine dönüş şansını belirgin artırır.',
      },
      {
        agent: 'Hız Kontrolü (ESC 2019 Sınıf IIa): Kardiyoselektif β₁-Bloker (IV Esmolol / Metoprolol) veya Bronkospazmda IV Verapamil / Diltiazem',
        detail: 'Kısa etkili IV Esmolol genel anestezi altında bronkospazm/hipotansiyon gelişirse dakikalar içinde geri dönebildiği için en kontrollü β₁ ajandır.',
      },
      {
        agent: 'Anestezi Seçimi: Rejyonal Anestezi (Mümkünse!) veya Sevofluran + Opioid + Roküronyum / Sugammadeks',
        detail: 'Sevofluran havayolu irritasyonu yapmadan bronkodilatasyon sağlar; Sugammadeks, Atropin/Neostigmin kaynaklı bronkospazm ve taşikardiden korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlangıçlı veya Hızlı (> 120–130/dk) MAT + Aktif KOAH Alevlenmesi, Hipoksemi, Hiperkapni, Sepsis veya Dekompanse KKY (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOPULMONER OPTİMİZASYON',
      detail:
        'MAT tek başına yüksek perioperatif mortalite taşıyan akut sistemik/pulmoner dekompansasyonun göstergesidir; solunum, enfeksiyon, KKY ve elektrolitler stabilize edilmeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Gezici Atriyal Pacemaker (WAP · KH < 100/dk) veya Kronik Stabil, İyi Optimize KOAH Zemininde Kontrollü MAT',
      decision: 'individualize',
      decisionLabel: 'OPTİMİZASYONLA BİREYSELLEŞTİRİLEREK İLERLENEBİLİR',
      detail:
        'Akut alevlenme, hipoksi, teofilin toksisitesi ve elektrolit bozukluğu dışlandıysa rejyonal/bronkodilatör anestezi ve IV MgSO₄ desteğiyle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'KOAH/astım alevlenmesi (balgam, hışıltı, efor dispnesi), ev oksijen kullanımı, teofilin/yüksek doz β₂-agonist alımı, KKY/pulmoner HT bulguları ve gizli enfeksiyon/sepsis sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: MAT kriterleri (≥ 3 farklı P’, değişken PR, düz izoelektrik hat, KH > 100/dk) ile **Atriyal Fibrilasyon** kesin ayrımı.',
        'Arteriyel Kan Gazı (PaO₂, PaCO₂, pH — hipoksi/hiperkapni/asidoz!), serum **K⁺**, **Mg²⁺**, kreatinin, hemogram ve kullanıyorsa serum teofilin düzeyi.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun cerrahilerde **rejyonal/periferik sinir bloğu** (hava yolu enstrümantasyonu, bronkospazm ve mekanik ventilasyon gereksiniminden kaçınma!) öncelikle düşünülür.',
        'Genel anestezide **Sevofluran** (bronkodilatör!) + opioid + **Roküronyum/Sugammadeks**; Desfluran (havayolu irritasyonu + sempatik pik!), Ketamin ve Efedrin’den kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5), **AKG / arteriyel kanül** (ağır KOAH ve karbondioksit/elektrolit takibi için), kapnografi (obstrüktif plato + oto-PEEP izlemi!) ve **TOF monitörü** (IV MgSO₄ kullanılıyorsa NMB potansiyalizasyonu!).',
      ],
      inductionAndMaintenance: [
        'KOAH akciğer koruyucu ventilasyon: uzun ekspiryum süresi (I:E 1:3–1:4), düşük-orta PEEP (oto-PEEP/dinamik hiperinflasyon ve sağ atriyal gerilmeyi önle!), hedef SpO₂ %90–94 ve bazal PaCO₂’ye yakın normokapni.',
        'İntraoperatif hızlanan MAT’ta: önce SpO₂/EtCO₂/bronkospazm/oto-PEEP ve AKG’yi (pH, K⁺, Mg²⁺) düzelt → **IV MgSO₄ 2 g** (15–20 dk) → devam ediyorsa titre **IV Esmolol** (bronkospazm yoksa) veya **IV Diltiazem / Verapamil** (bronkospazm varsa).',
      ],
      emergenceAndExtubation: [
        'İnhaler bronkodilatör (ipratropium tercih!), normokapni, etkin analjezi ve **Sugammadeks** (Neostigmin bronkospazm + Atropin taşikardi yapabilir!) ile pürüzsüz ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ağır KOAH/solunum yetmezliği zeminindeki MAT hastalarında post-op yakından SpO₂, solunum işi, gereğinde erken NIV (BiPAP/CPAP), telemetri (AF’ye dönüşüm izlemi!) ve K⁺/Mg²⁺ takibi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mat-vs-af-and-magnesium-pearl',
      title: 'Yatak Başı Kritik Ayırım: MAT vs Atriyal Fibrilasyon & IV Magnezyum + NMB Etkileşimi',
      badge: 'Anestezi & YBÜ İncileri',
      tone: 'teal',
      items: [
        'MAT vs Atriyal Fibrilasyon (3 Saniyelik Test): İkisi de **düzensiz düzensiz** ve **dar QRS**’lidir! Ancak AF’de P dalgası yoktur ve taban çizgisi sürekli titreşir (f-dalgaları); MAT’ta ise her QRS önünde net **≥ 3 farklı P’ dalgası** ve aralarında **düz izoelektrik çizgi** görülür.',
        'Neden IV MgSO₄ (2 g) Bu Kadar Etkilidir?: Magnezyum Na⁺/K⁺-ATPaz pompasını aktive eder ve L-tipi Ca²⁺ akımını modüle ederek hücre içi Ca²⁺ aşırı yüklenmesine bağlı geç ard-depolarizasyonları (DAD) doğrudan bastırır — küçük RCT ve klinik serilerde serum Mg²⁺ normal olsa bile MAT hızını ve ektopiyi dramatik düşürür.',
        'Anesteziye Özel Magnezyum Hatırlatması: İntraoperatif MAT için **2 g IV MgSO₄** verdiğinde, **Roküronyum/Veküronyum** gibi non-depolarizan kas gevşeticilerin etki süresi ve derinliği belirgin uzar — ekstübasyon öncesi **mutlaka kantitatif TOF (> 0,90)** doğrula!',
      ],
    },
  ],
  quickChecklist: [
    '12-derivasyon EKG ile ≥ 3 farklı P’ + düz izoelektrik çizgi doğrulanarak MAT, Atriyal Fibrilasyondan kesin ayrıldı.',
    'Altta yatan tetikleyici (KOAH alevlenmesi, hipoksi, hiperkapni/asidoz, sepsis, KKY, teofilin/β₂-agonist fazlalığı) birincil hedef olarak tedavi edildi.',
    'DC Kardiyoversiyon ve Digoksin’den kaçınıldı; serum K⁺ ≥ 4,0 mEq/L hedeflendi ve (renal yetmezlik yoksa) IV MgSO₄ (2 g) uygulandı.',
    'Hız kontrolü gerektiğinde bronkospazm yoksa kardiyoselektif β₁-bloker (Esmolol/Metoprolol), aktif bronkospazmda IV Verapamil/Diltiazem seçildi.',
    'Anestezide mümkünse rejyonal teknik veya Sevofluran + Sugammadeks tercih edildi; IV MgSO₄ verildiyse TOF monitörizasyonuyla rezidüel blok dışlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Taşiaritmi Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (Kardiyoselektif β₁ Hız Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Supraventriküler Taşikardi (SVT / Fokal AT Ayırıcı Tanı)', href: '#arac=comorbidities&sub=supraventricular-tachycardia', badge: 'Komorbidite' },
    { label: 'Prematüre Atriyal Kontraksiyonlar (Multifokal Ektopi)', href: '#arac=comorbidities&sub=premature-atrial-contractions', badge: 'Komorbidite' },
    { label: 'AKG Analizi & Respiratuar Asidoz Değerlendirmesi', href: '#arac=abg', badge: 'Araç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'MAT’ta birincil olarak altta yatan hastalığın tedavisi (Sınıf I), ardından seçilmiş olgularda IV/PO Metoprolol veya Verapamil/Diltiazem (Sınıf IIa) ve DC kardiyoversiyonun etkisizliği.',
    },
    {
      type: 'guideline',
      citation:
        'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506–e574.',
      note: 'MAT tanı kriterleri (≥ 3 farklı P’ dalgası), AF’den ayrım, Digoksin/kardiyoversiyon kaçınması ve IV Magnezyum/Metoprolol/Verapamil yaklaşımı.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'MAT’ın ağır KOAH ve solunum yetmezliği ile ilişkisi, perioperatif oksijenasyon/elektrolit optimizasyonu ve anestezik yönetim.',
    },
  ],
};
