import { ComorbidityDefinition } from '../../types/comorbidities';

export const renalTubularAcidosisAndFanconi: ComorbidityDefinition = {
  id: 'renal-tubular-acidosis-and-fanconi',
  name: 'Renal Tübüler Asidoz (Tip 1, 2, 4 RTA) & Fanconi Sendromu (NAGMA · K⁺ Zıtlıkları, Hipofosfatemi & %0,9 SF Yasağı)',
  englishName: 'Renal Tubular Acidosis (Types 1, 2, 4) & Fanconi Syndrome',
  shortCode: 'RTA (Tip 1–2–4) & Fanconi',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['endokrin_metabolik'],
  aliases: [
    'Renal Tubular Acidosis',
    'Renal Tübüler Asidoz',
    'RTA',
    'Tip 1 RTA',
    'Distal RTA',
    'Tip 2 RTA',
    'Proksimal RTA',
    'Tip 4 RTA',
    'Hiperkalemik RTA',
    'Fanconi Syndrome',
    'Fanconi Sendromu',
    'ORPHA:3337',
    'Hipofosfatemi',
    'NAGMA',
    'Sistinozis',
    'Tenofovir Nefrotoksisitesi',
  ],
  tags: [
    {
      label: 'Tip 1 & Tip 2 / Fanconi RTA: ÖNCE K⁺ Düzelt, SONRA NaHCO₃ Ver! (Aksi Halde Ölümcül ↓K⁺ Aritmisi!)',
      tone: 'rose',
    },
    {
      label: 'Fanconi Sendromu (Global Proksimal Tübül): Ağır Hipofosfatemi → Diyafram Güçsüzlüğü / Ekstübasyon Başarısızlığı & Osteomalazi!',
      tone: 'amber',
    },
    {
      label: 'Tip 4 RTA (Hipoaldosteronizm): Hiperkalemi + NAGMA → Süksinilkolin ✕ · K⁺’lu Sıvı / NSAİİ ✕!',
      tone: 'indigo',
    },
    {
      label: 'Tüm RTA Tiplerinde %0,9 SF (↑Cl⁻) Asidozu Derinleştirir · Tip 1’de Asetazolamid KESİN YASAK · Hipoventilasyon ✕!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Stoelting’s 8e · Miller’s Anesthesia · NEJM / CJASN RTA & Fanconi · Orphanet ORPHA:3337',
  summary:
    'Renal tübüler asidoz (RTA), korunmuş veya orta düzey GFR’ye rağmen böbreğin asit atılımında (Tip 1 distal, Tip 4 hiperkalemik) veya bikarbonat geri emiliminde (Tip 2 proksimal) yetersizliğiyle normal anyon açıklı hiperkloremik metabolik asidoz (NAGMA) oluşturan tübülopatiler grubudur; Fanconi sendromu ise Tip 2 RTA’ya normoglisemik glikozüri, fosfatüri (hipofosfatemi/osteomalazi), aminoasidüri ve ürikozürinin eklendiği global proksimal tübül disfonksiyonudur. Anestezi güvenliği; Tip 1/2-Fanconi’de hipokalemiyi düzeltmeden bikarbonat vermekten kaçınmaya, Fanconi’de hipofosfatemiye bağlı solunum kası güçsüzlüğü ve osteomalazi kırık riskini yönetmeye, Tip 4’te hiperkalemi/Süksinilkolin yasağına ve tüm tiplerde %0,9 SF ile hipoventilasyondan kaçınmaya dayanır.',
  redFlagBanner: {
    title: 'Renal Tübüler Asidoz (Tip 1, 2, 4) ve Fanconi Sendromunda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Tip 1 (Distal) ve Tip 2 (Proksimal/Fanconi) RTA’da “ÖNCE K⁺, SONRA NaHCO₃” altın kuralı: Bu iki tipte metabolik asidoza rağmen belirgin hipokalemi (bazen < 2,5 mEq/L!) bulunur — K⁺ < 3,0–3,5 iken IV Sodyum Bikarbonat vermek pH’ı yükseltip K⁺’u hızla hücre içine sokarak (Tip 2’de ayrıca distal bikarbonatüriyle K⁺ atılımını artırarak!) ani ventriküler aritmi ve solunum kası paralizisi tetikler! Ayrıca Tip 1 RTA’da Asetazolamid asidozu felakete sürüklediği için KESİNLİKLE yasaktır. 2) Fanconi Sendromunda hipofosfatemi ve osteomalazi tehlikesi: Proksimal tübülden masif fosfat kaybı (< 1,5–2,0 mg/dL) hücre içi ATP’yi tüketerek diyafram güçsüzlüğüne, mekanik ventilatörden ayrılamamaya (ekstübasyon başarısızlığı!), miyokard kontraktilite düşüşüne ve hemoliz/2,3-DPG kaybına yol açar; eşlik eden osteomalazi/rikets nedeniyle hasta pozisyonlanırken patolojik kırık riski yüksektir! 3) Tip 4 (Hiperkalemik) RTA’da tam tersi potasyum tuzağı: Diyabetik nefropati, kronik interstisyel nefrit, ACEi/ARB, KNI veya TMP-SMX kaynaklı hiporeninemik hipoaldosteronizmde orta GFR’de bile ağır hiperkalemi + NAGMA görülür — Süksinilkolin, potasyumlu sıvılar, NSAİİ ve K⁺-tutucu ajanlar KESİNLİKLE yasaktır! 4) Tüm RTA tiplerinde %0,9 SF (hiperkloremik asidoz!) ve hipoventilasyon yasağı: %0,9 SF (154 mEq/L Cl⁻) mevcut hiperkloremik NAGMA’yı hızla derinleştirir (dengeli tamponlu kristaloid veya gerekirse NaHCO₃ destekli solüsyon seç!). Solunumsal kompansasyon (düşük PaCO₂) kaybolduğunda (opioid/sedasyon/yetersiz MV ile hipoventilasyon!) pH dakikalar içinde < 7,15’e düşüp kardiyak depresyon ve katekolamin direnci yaratır — ancak Tip 1–2’de aşırı hiperventilasyon da K⁺’u daha fazla düşürür! 5) Altta yatan sistemik nedenin taranması: Tip 1’de Sjögren/SLE/nefrokalsinozis, Fanconi’de multipl miyelom, HIV/tenofovir, ifosfamid, Wilson hastalığı veya sistinozis (hipotiroidi, kornea kristalleri, disfaji ve distal miyopati!) eşlikçi riskleri mutlaka değerlendirilir.',
  },
  cockpitHighlights: [
    {
      label: 'Tip 1 & Tip 2 / Fanconi',
      value: 'ÖNCE K⁺ · SONRA NaHCO₃!',
      detail: 'K⁺ < 3,0–3,5 iken bikarbonat vermek K⁺’u çökertir (VF/paralizi)! Tip 1’de Asetazolamid KESİN ✕!',
      tone: 'rose',
    },
    {
      label: 'Fanconi Hipofosfatemisi',
      value: 'PO₄³⁻ Bak! · Diyafram / Kırık',
      detail: '↓PO₄³⁻ (< 1,5–2,0) ekstübasyon başarısızlığı & miyokard depresyonu yapar! Osteomalazi → nazik pozisyon!',
      tone: 'amber',
    },
    {
      label: 'Tip 4 RTA (Hiperkalemik)',
      value: '↑K⁺ + NAGMA · Süksinilkolin ✕',
      detail: 'DM / CIN / ACEi / KNI! Orta GFR’de bile ölümcül K⁺ yüksekliği — K⁺’lu sıvı & NSAİİ ✕!',
      tone: 'indigo',
    },
    {
      label: 'Sıvı & Ventilasyon',
      value: '%0,9 SF ✕ · Kompansasyonu Koru',
      detail: '%0,9 SF (Cl⁻ 154) hiperkloremik asidozu derinleştirir! Hipoventilasyon pH’ı çökertir (bazal PaCO₂ koru)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tip 1 (Distal / Klasik) RTA — H⁺ Sekresyon Defekti: Toplayıcı kanalda alfa-interkale hücreler H⁺ salgılayamadığı için ağır asidemiye rağmen idrar pH’ı asla < 5,5’e inemez. Kemik tamponlaması hiperkalsiüriye, alkali idrar ve düşük sitrat ise nefrokalsinozis ve tekrarlayan kalsiyum fosfat taşlarına yol açar. Sıklıkla derin hipokalemi (kas felci/QTc uzaması!) eşlik eder; erişkinde en sık nedenler Sjögren sendromu, SLE, romatoid artrit, amfoterisin B ve lityumdur.',
    'Tip 2 (Proksimal) RTA & Fanconi Sendromu — HCO₃⁻ ve Global Proksimal Geri Emilim Defekti: Proksimal tübülün bikarbonat eşiği düşer (serum HCO₃⁻ genelde 12–18 mEq/L’de dengelenir; asidozda idrar pH’ı < 5,5 olabilir). İzole olabileceği gibi sıklıkla Fanconi sendromunun parçasıdır: proksimal tübülden bikarbonat yanında glikoz (normal kan şekerinde glikozüri!), fosfat (hipofosfatemi → osteomalazi/rikets, diyafram ve kas güçsüzlüğü!), aminoasitler ve ürik asit (hipoürisemi) kaybedilir. Çocukta sistinozis (ORPHA:213), Lowe/Dent, galaktozemi, Wilson; erişkinde multipl miyelom (hafif zincir), tenofovir, ifosfamid, sisplatin ve aminoglikozidler başlıca nedenlerdir.',
    'Tip 4 (Hiperkalemik) RTA — Hipoaldosteronizm / Aldosteron Direnci: En sık görülen erişkin RTA formudur; diyabetik nefropati, kronik interstisyel nefrit (CIN), obstrüktif üropati, ACEi/ARB, takrolimus/siklosporin, NSAİİ, heparin veya TMP-SMX kaynaklıdır. Hiperkalemi doğrudan proksimal amonyagenezi baskılayarak asit atılımını bozar ve NAGMA geliştirir; hafif-orta asidoza (HCO₃⁻ 15–20) rağmen belirgin hiperkalemi ana anestezi tehdididir.',
    'Perioperatif Asit-Baz Kırılganlığı: Kronik NAGMA hastaları arteriyel pH’ı kabul edilebilir sınırlarda tutmak için düşük PaCO₂ (ör. 26–32 mmHg) ile sürekli solunumsal kompansasyon yürütür. Anestezi indüksiyonu veya postoperatif opioidlerle spontan dakika ventilasyonunun azalması, bu tampon mekanizmayı bir anda ortadan kaldırarak ciddi kombine asidemiye (pH < 7,15), vazopresör direncine ve aritmilere neden olur.',
  ],
  severityClassification: {
    title: 'Tip 1, Tip 2 / Fanconi ve Tip 4 RTA Karşılaştırmalı Perioperatif Matrisi',
    rows: [
      {
        stage: 'Tip 1 — Distal RTA (İdrar pH > 5,5 · ↓K⁺ · Taş / Nefrokalsinozis)',
        criteria:
          'Ağır NAGMA (HCO₃⁻ bazen < 10–14), belirgin hipokalemi, idrar pH > 5,5, nefrokalsinozis; Sjögren/SLE/otoimmün eşlikçiler.',
        anestheticImplication:
          'ÖNCE K⁺ DÜZELT → SONRA DÜŞÜK DOZ NaHCO₃ (1–2 mEq/kg/gün)! Asetazolamid ✕! %0,9 SF ✕! QTc izle, solunum kompansasyonunu koru!',
      },
      {
        stage: 'Tip 2 — Proksimal RTA & Fanconi Sendromu (↓K⁺ · ↓PO₄³⁻ · Glikozüri · Osteomalazi)',
        criteria:
          'Orta NAGMA (HCO₃⁻ 12–18), hipokalemi, ağır hipofosfatemi, normoglisemik glikozüri, kemik ağrısı/osteomalazi; miyelom/tenofovir/ifosfamid/sistinozis.',
        anestheticImplication:
          'PO₄³⁻ + K⁺ + HCO₃⁻ REPLASMANI! ↓PO₄³⁻ < 1,5–2,0 ise ekstübasyon başarısızlığı riski → IV fosfat düzelt! Pozisyonda kırık koruması; yüksek doz HCO₃⁻ verirken K⁺’u yakın izle!',
      },
      {
        stage: 'Tip 4 — Hiperkalemik RTA (İdrar pH < 5,5 · ↑K⁺ · DM / CIN / ACEi / KNI)',
        criteria:
          'Hafif-orta NAGMA (HCO₃⁻ 15–20) + belirgin hiperkalemi (K⁺ > 5,0–5,5); sıklıkla DM, yaşlı, CIN veya nakil/KNI hastası.',
        anestheticImplication:
          'HİPERKALEMİ PROTOKOLÜ! Süksinilkolin ✕, potasyumlu sıvı & NSAİİ ✕; gerekirse pre-op Furosemid / Fludrokortizon / K⁺-bağlayıcı + %0,9 SF yerine dengeli/NaHCO₃ planı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tip 1 ve Tip 2/Fanconi RTA’da K⁺’u Düzeltmeden Asla IV Bikarbonat Verme',
      content:
        'Asidozlu bir Tip 1 veya Tip 2/Fanconi hastasında pH’ı hızla düzeltmek amacıyla K⁺ < 3,0–3,5 mEq/L iken IV NaHCO₃ uygulamak, potasyumun hızla hücre içine kaymasına ve (özellikle Tip 2’de) idrarla bikarbonat atılırken distal nefrondan masif K⁺ kaybına yol açarak ani ventriküler fibrilasyon ve solunum arresti oluşturur. Önce K⁺ (ve varsa Mg²⁺) replase edilir, ardından kontrollü NaHCO₃ veya potasyum sitrat/bikarbonat verilir.',
    },
    {
      number: 2,
      title: 'Fanconi Sendromunda Serum Fosfatını (PO₄³⁻) Mutlaka Ölç ve Düzelt; Kırık Koruması Uygula',
      content:
        'Rutin preoperatif biyokimyada fosfat (PO₄³⁻) genellikle istenmez — Fanconi sendromunda bu büyük bir tuzaktır! Şiddetli hipofosfatemi (< 1,5 mg/dL) diyafram ve interkostal kaslarda ATP tükenmesiyle ekstübasyon başarısızlığına, miyokard kontraktilite kaybına ve nöromusküler güçsüzlüğe neden olur; ameliyat öncesi IV/oral fosfat düzeltilmelidir. Ayrıca kronik fosfatüri/D vitamini aktivasyon bozukluğu ağır osteomalazi/rikets yaptığından hasta transferi ve pozisyonlaması travmasız olmalıdır.',
    },
    {
      number: 3,
      title: '%0,9 SF (Hiperkloremik Asidoz!) ve Tip 1’de Asetazolamidi Kesinlikle Yasakla',
      content:
        'Tüm RTA tipleri zaten hiperkloremik (normal anyon açıklı) metabolik asidozdur; yüksek klorürlü %0,9 SF (154 mEq/L Cl⁻) infüzyonu baz açığını hızla derinleştirir. Tip 1 ve Tip 2’de dengeli tamponlu kristaloidler (Plasmalyte / İsolyte-S / Laktatlı Ringer) + K⁺/PO₄³⁻/HCO₃⁻ desteği seçilir; Tip 4’te ise K⁺ düzeyi yüksekse potasyumsuz izotonik sodyum bikarbonat solüsyonu (150 mEq NaHCO₃ / 1 L %5 Dekstroz veya %0,45 NaCl) güvenli alternatiftir. Tip 1 RTA’da Asetazolamid asidozu ölümcül biçimde ağırlaştırır — kesin yasaktır!',
    },
    {
      number: 4,
      title: 'Solunumsal Kompansasyonu (Bazal PaCO₂) Koru ve Tip 4’te Süksinilkolinden Kaçın',
      content:
        'Kronik RTA hastası düşük bazal PaCO₂ ile pH’ını dengeler; mekanik ventilasyonda standart düşük dakika ventilasyonu uygulamak veya postoperatif opioidlerle hipoventilasyona izin vermek akut kombine asidemi (pH < 7,15), pulmoner vazokonstriksiyon ve inotrop direnci doğurur — preoperatif bazal PaCO₂ değerine yakın dakika ventilasyonu sürdür (Tip 1–2’de aşırı hiperventilasyonla K⁺’u çökertmeden!). Tip 4 RTA’da K⁺ > 5,0–5,5 ise Süksinilkolin kesinlikle yasaktır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteriyel pH, HCO₃⁻ & Solunum Kompansasyonu (PaCO₂)',
      direction: 'stable',
      target: 'pH ≥ 7,25–7,30 · HCO₃⁻ ≥ 18–20 · Bazal Kompansatuvar PaCO₂ Koru',
      rationale:
        'Hipoventilasyon pH’ı hızla < 7,15’e düşürür; aşırı hiperventilasyon ise Tip 1–2’de K⁺’u hücre içine çekerek aritmi yapar.',
    },
    {
      parameter: 'Serum K⁺ & Fosfat (PO₄³⁻ — Tip Spesifik!)',
      direction: 'stable',
      target: 'Tip 1/2: K⁺ ≥ 3,3–3,5 · Fanconi: PO₄³⁻ ≥ 2,0–2,5 mg/dL · Tip 4: K⁺ ≤ 5,0–5,2',
      rationale:
        'Tip 1–2’de hipokalemi + hipofosfatemi aritmi ve ekstübasyon başarısızlığı; Tip 4’te hiperkalemi arrest yapar.',
    },
    {
      parameter: 'Klorür Yükü & Organ Perfüzyonu (OAB)',
      direction: 'stable',
      target: 'Düşük Cl⁻ Tamponlu Sıvı (%0,9 SF ✕!) · OAB ≥ 65–70 mmHg',
      rationale:
        'Klorür yükü NAGMA’yı derinleştirir; asidemi katekolamin yanıtını azalttığı için pH korunmadan vazopresör etkisi düşer.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: '%0,9 İzotonik NaCl (Yüksek Hacimli Salin — 154 mEq/L Cl⁻)',
        detail:
          'Hiperkloremik normal anyon açıklı metabolik asidozu (NAGMA) doğrudan ve hızla derinleştirir.',
        alternative: 'Tip 1/2’de dengeli tamponlu kristaloidler; Tip 4 hiperkalemide izotonik NaHCO₃ solüsyonu.',
      },
      {
        agent: 'Asetazolamid (Tip 1 RTA’da Kesin Yasak!) & K⁺ Düzeltilmeden Hızlı IV NaHCO₃ (Tip 1 & Tip 2)',
        detail:
          'Asetazolamid karbonik anhidrazı inhibe ederek ağır asidemiye yol açar; K⁺ < 3,0–3,5 iken verilen bikarbonat ölümcül hipokalemik aritmi tetikler.',
        alternative: 'Önce K⁺/Mg²⁺ düzelt, ardından titre NaHCO₃ veya potasyum sitrat uygula.',
      },
      {
        agent: 'Tip 4 RTA’da Süksinilkolin, Potasyumlu Sıvılar, NSAİİ’ler ve K⁺-Tutucu İlaçlar',
        detail:
          'Orta GFR’de bile ağır hiperkalemik kardiyak arrest ve ABH tetikler.',
        alternative: 'Roküronyum/Sisatrakuryum, Parasetamol ve potasyumsuz/tamponlu sıvı stratejisi.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Hipokalemi / Hipofosfatemi / Asidozda)',
        detail:
          'Hem hipokalemi/hipofosfatemi (Fanconi) hem de ağır asidemi nöromusküler blok etkisini ve rezidüel kürarizasyonu belirgin artırır.',
        alternative: 'Düşük titre dozlar (Sisatrakuryum/Roküronyum) ve kantitatif TOF ≥ 0,95 doğrulaması.',
      },
      {
        agent: 'Nefrotoksik Kemoterapötikler / Antiviraller / Antibiyotikler (Tenofovir, İfosfamid, Sisplatin, Aminoglikozid)',
        detail:
          'Sekonder Fanconi sendromunu tetikler veya mevcut proksimal tübül hasarını ağırlaştırır.',
        alternative: 'Cerrahi profilakside Sefazolin; nefrotoksik ajanlardan kesin kaçınma.',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli Tamponlu Kristaloidler (Tip 1–2) veya İzotonik NaHCO₃ (Tip 4 Hiperkalemide)',
        detail:
          'Hiperkloremik asidozu artırmadan güvenli volüm ve asit-baz tamponlaması sağlar.',
      },
      {
        agent: 'Remifentanil / Fentanil + Sisatrakuryum / Titre Roküronyum + Propofol / Sevofluran',
        detail:
          'Böbrek tübül fonksiyonundan bağımsız derlenme ve postoperatif solunum depresyonu (hipoventilasyon!) riskinde minimum yük sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Alkali Tedavisi (Sodyum Bikarbonat, Potasyum Sitrat — Tip 1 & Tip 2/Fanconi)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahına Kadar Devam · NPO Uzarsa IV NaHCO₃ / K⁺ Eşdeğeri Ver',
        timing: 'Sabah dozu alınır; uzun cerrahide/NPO’da ABG’ye göre IV replasmanla sürdürülür',
        rationale:
          'Alkali kesilmesi 12–24 saat içinde ağır NAGMA ve hiperkalsiüri/hipokalemi nüksüne yol açar.',
      },
      {
        drugClass: 'Oral Fosfat & Aktif D Vitamini (Kalsitriol — Fanconi Sendromu)',
        action: 'continue',
        actionLabel: 'Devam · Pre-Op PO₄³⁻ < 2,0 İse IV Fosfat Düzeltmesi Yap',
        timing: 'Ameliyat öncesi PO₄³⁻ ve Ca²⁺ doğrulanır; uzun NPO’da IV sodyum/potasyum fosfat planlanır',
        rationale:
          'Akut hipofosfatemi diyafram güçsüzlüğü ve ekstübasyon başarısızlığı yaratır.',
      },
      {
        drugClass: 'Fludrokortizon / Furosemid / K⁺-Bağlayıcılar (Tip 4 RTA)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam (Hiperkalemi Koruması)',
        timing: 'Sabah K⁺ kontrolüyle sürdürülür; eşlik eden ACEi/ARB/TMP-SMX gözden geçirilir',
        rationale:
          'Tip 4 RTA’da perioperatif K⁺ yükselmesini önleyen temel tedavidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Asidemi (pH < 7,25 veya HCO₃⁻ < 14–16), Ağır Hipokalemi (Tip 1/2: K⁺ < 3,0), Ağır Hipofosfatemi (Fanconi: PO₄³⁻ < 1,5 mg/dL) veya Ağır Hiperkalemi (Tip 4: K⁺ > 5,5)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Elektrolit & Asit-Baz Optimizasyonu',
      detail:
        'Tip 1–2’de önce K⁺/PO₄³⁻ sonra alkali replasmanı, Tip 4’te K⁺ düşürülmesi sağlanmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Kompanse RTA / Fanconi (pH ≥ 7,28–7,30 · HCO₃⁻ ≥ 18 · K⁺ ve PO₄³⁻ Güvenli Aralıkta · Altta Yatan Neden Stabil)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (%0,9 SF ✕ · Bazal PaCO₂ Koru · Seri ABG)',
      detail:
        'Tamponlu sıvılar, kontrollü ventilasyon ve seri kan gazı izlemiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'RTA Tipinin Netleştirilmesi & Altta Yatan Hastalık Taraması: Tip 1 (böbrek taşı/nefrokalsinozis, Sjögren/SLE), Tip 2/Fanconi (kemik ağrısı/kırık/osteomalazi, kas güçsüzlüğü, multipl miyelom, HIV-tenofovir, ifosfamid, Wilson veya sistinozis [hipotiroidi, kornea kristalleri, disfaji/miyopati!]) veya Tip 4 (diyabetik nefropati, CIN, ACEi/KNI) mutlaka ayrıştırılır.',
      ],
      diagnosticsAndLabs: [
        'Tam RTA/Fanconi Biyokimya Paneli: Arteriyel/venöz kan gazı (pH, HCO₃⁻, bazal PaCO₂!), Na⁺, K⁺, Cl⁻ (anyon açığı hesapla!), serum Fosfat (PO₄³⁻ — Fanconi’de kritik!), Ca²⁺, Mg²⁺, kreatinin/eGFR, glikoz (Fanconi’de normoglisemik glikozüri diyabetle karıştırılmamalı!), ürik asit ve 12-derivasyon EKG.',
      ],
      optimizationAndConsults: [
        'Tip-Spesifik Preoperatif Optimizasyon: Tip 1–2’de K⁺ ≥ 3,3–3,5 ve Fanconi’de PO₄³⁻ ≥ 2,0–2,5 sağlandıktan sonra HCO₃⁻ ≥ 18–20 hedeflenir; Tip 4’te K⁺ ≤ 5,0–5,2 doğrulandıktan sonra ameliyata alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Asit-Baz & Solunum Kontrolü Sağlayan Genel Anestezi (veya Seçilmiş Vakada Rejyonal): Uzun/majör vakalarda kontrollü mekanik ventilasyon bazal kompansatuvar PaCO₂’yi korumayı kolaylaştırır; kısa ekstremite cerrahisinde sedasyonsuz/hafif sedasyonlu rejyonal blok hipoventilasyonu önler (Fanconi osteomalazisinde nöroaksiyel anatomi/kırık riskine dikkat!).',
      ],
      monitoringAndAccess: [
        'Seri Kan Gazı (Arteriyel Hat — Majör / Ağır RTA Vakalarında), 5-Derivasyon EKG & Kantitatif TOF: Her 1–2 saatte bir pH, PaCO₂, HCO₃⁻, K⁺ ve iyonize Ca²⁺ izlenir; Fanconi’de uzamış vakada PO₄³⁻ kontrol edilir.',
      ],
      airwayManagement: [
        'Tip 4’te Süksinilkolinsiz Entübasyon & Sistinozis/Osteomalazi Koruması: Tip 4 RTA’da hiperkalemi nedeniyle Süksinilkolin yerine Roküronyum/Sisatrakuryum kullanılır; Fanconi/osteomalazi hastasında boyun ekstansiyonu nazik tutulur; sistinoziste disfaji/aspirasyon ve küçük hava yolu gözetilir.',
      ],
      inductionAndMaintenance: [
        'Hiperkloremik Olmayan Sıvı & Kontrollü Alkali Desteği: %0,9 SF yerine dengeli tamponlu kristaloid (Tip 1–2) veya izotonik NaHCO₃ (Tip 4 hiperkalemi) verilir; Tip 1–2’de pH < 7,20–7,25 için IV NaHCO₃ verilecekse K⁺’un ≥ 3,5 olduğu doğrulanır!',
      ],
      ventilationFluidPosition: [
        'Kompansatuvar Dakika Ventilasyonu & Travmasız Pozisyon: Preoperatif bazal PaCO₂ korunur (hipoventilasyon kesinlikle önlenir; Tip 1–2’de aşırı hiperventilasyon da yapılmaz!). Fanconi osteomalazisi olan hastada kemik/eklem destekleri bol pedlenir, ekstremiteler zorlanmaz.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 + Solunum Gücü & PO₄³⁻ Doğrulaması: Ekstübasyon öncesi yeterli tidal volüm/negatif inspiratuvar güç, pH ≥ 7,25–7,30 ve Fanconi’de normal PO₄³⁻ doğrulanır; hipoventilasyon yapacak aşırı opioidlerden kaçınılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da Solunum & Kan Gazı İzlemi: Opioid kaynaklı hafif hipoventilasyon bile RTA hastasında hızla ağır asidemiye dönüşebilir — SpO₂, solunum sayısı/EtCO₂ ve erken postoperatif kan gazı (pH, HCO₃⁻, K⁺, PO₄³⁻) izlenir.',
      ],
      analgesiaStrategy: [
        'Solunum Depresyonu Minimal Multimodal Analjezi: Parasetamol ve rejyonal bloklar ön plandadır; Tip 4 RTA ve tüm renal tübülopatilerde NSAİİ’lerden kaçınılır; opioidler düşük titre dozlarda uygulanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Alkali, K⁺, PO₄³⁻ ve Fludrokortizonun Erken Devamı: Oral alım başlayana kadar tübüler kayıplar IV olarak karşılanır, oral alımla birlikte kronik alkali/potasyum sitrat/fosfat/Fludrokortizon tedavisine dönülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'rta-fanconi-clinical-pearls',
      title: 'RTA & Fanconi Sendromunda 4 Kritik Ameliyathane İncisi',
      badge: 'Tübülopati',
      tone: 'indigo',
      items: [
        '1. “Normoglisemik Glikozüri” Diyabet Değildir: Fanconi hastasının idrarında +++ glikoz görülüp kan şekeri normalse bu proksimal tübül defektidir — yanlışlıkla insülin vermek hem ağır hipoglisemi hem ölümcül hipokalemi yapar!',
        '2. Ekstübasyon Başarısızlığının Gizli Nedeni = Hipofosfatemi: Fanconi sendromunda TOF normal görünse bile serum PO₄³⁻ < 1,5 mg/dL ise diyafram ATP eksikliğinden yorulup postoperatif solunum yetmezliğine girer!',
        '3. %0,9 SF Asidozu Derinleştirir: Hiperkloremik NAGMA zemininde litrelerce %0,9 SF vermek baz açığını hızla artırır; dengeli tamponlu kristaloid (veya Tip 4 hiperkalemide izotonik NaHCO₃) tercih et.',
        '4. Tip 1’de Asetazolamid / Tip 4’te Süksinilkolin Yasağı: Aynı “RTA” şemsiyesi altında Tip 1–2 hipokalemik (bikarbonat öncesi K⁺ düzelt!), Tip 4 ise hiperkalemiktir (Süksinilkolin ✕!) — tipi doğrulamadan tek bir ampul ilaç verme!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ağır Kombine Asidemi (pH < 7,15) veya Bikarbonat Sonrası Akut Hipokalemik Aritmi',
    subtitle: 'Hipoventilasyon/%0,9 SF kaynaklı derin asidemi-vazopleji veya Tip 1–2’de K⁺ düzeltmeden alkali verilmesi',
    triggers: [
      'RTA hastasında yetersiz dakika ventilasyonu (kompansatuvar PaCO₂’nin yükselmesi) + yüksek hacimli %0,9 SF',
      'K⁺ < 3,0–3,5 iken hızlı IV NaHCO₃ veya yanlışlıkla insülin uygulanması (Tip 1 / Tip 2-Fanconi)',
    ],
    recognition: [
      'AĞIR ASİDEMİ: ABG’de pH < 7,15, HCO₃⁻ < 12, artmış PaCO₂, vazopresörlere yanıtsız hipotansiyon ve miyokard depresyonu.',
      'AKUT HİPOKALEMİK ARİTMİ: IV NaHCO₃ sonrası ani ST depresyonu, dev U dalgası, sık PVC veya polimorfik VT/VF.',
    ],
    immediateSteps: [
      '1. AĞIR KOMBİNE ASİDEMİDE: Dakika ventilasyonunu derhal artırarak PaCO₂’yi hastanın kompansatuvar düzeyine (ör. 28–34 mmHg) indir, %0,9 SF’yi kes ve K⁺ düzeyini kontrol ettikten sonra (Tip 1–2’de K⁺ ≥ 3,5 ise!) titre IV NaHCO₃ (0,5–1 mEq/kg) uygula; iyonize Ca²⁺ ve K⁺’u 15–30 dk’da bir tekrarla.',
      '2. BİKARBONAT SONRASI AKUT HİPOKALEMİK ARİTMİDE: NaHCO₃ infüzyonunu derhal durdur, hiperventilasyonu kes, santral hattan kontrollü IV KCl ve eş zamanlı IV MgSO₄ 2 g uygula; VF/TdP gelişirse derhal defibrilasyon/ACLS başlat.',
      '3. POST-OP EKSTÜBASYON BAŞARISIZLIĞINDA (FANCONİ): Solunum desteği sağla, acil serum PO₄³⁻, K⁺, Mg²⁺ ve ABG bak; PO₄³⁻ < 1,5 mg/dL ise kontrollü IV fosfat replasmanı başlat.',
    ],
    portalEmergencyHref: '#arac=abg',
    portalEmergencyLabel: 'Kan Gazı (ABG) & Anyon Açığı / RTA Analizörü',
  },
  quickChecklist: [
    'RTA tipi kesinleştirildi: Tip 1 (↓K⁺ · Asetazolamid ✕), Tip 2 / Fanconi (↓K⁺ + ↓PO₄³⁻ + osteomalazi) veya Tip 4 (↑K⁺ · Süksinilkolin ✕)',
    'Ameliyat sabahı ABG (pH, HCO₃⁻, bazal PaCO₂!), K⁺, Cl⁻, Ca²⁺, Mg²⁺ ve Fanconi’de mutlaka serum Fosfat (PO₄³⁻) kontrol edildi',
    'Tip 1–2’de K⁺ ≥ 3,3–3,5 (ve Fanconi’de PO₄³⁻ ≥ 2,0–2,5) sağlanmadan IV NaHCO₃ verilmemesi kuralı teyit edildi',
    '%0,9 SF yasaklandı; Tip 1–2’de dengeli tamponlu kristaloid, Tip 4 hiperkalemide izotonik NaHCO₃ solüsyonu hazırlandı',
    'Bazal kompansatuvar PaCO₂’yi koruyan ventilasyon, kantitatif TOF ≥ 0,95 ve osteomalazi için travmasız pozisyonlama sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Metabolik Asidoz (NAGMA · Anyon Açığı · %0,9 SF Yasağı & Ventilasyon Dengesi)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Hipokalemi (Tip 1 & Tip 2 / Fanconi RTA’da Önce K⁺ Kuralı)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiperkalemi (Tip 4 RTA’da Süksinilkolin Yasağı & Acil Stabilizasyon)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'İnterstisyel Nefrit — AIN / CIN (Tip 4 RTA & Tübüler Tuz Kaybı)',
      href: '#arac=comorbidities&sub=interstitial-nephritis',
      badge: 'Renal',
    },
    {
      label: 'Wilson Hastalığı (Sekonder Fanconi Sendromu & Proksimal Tübülopati)',
      href: '#arac=comorbidities&sub=wilson-disease',
      badge: 'Öksüz',
    },
    {
      label: 'Kan Gazı (ABG) & Anyon Açığı / Delta-Delta Yatak Başı Analizörü',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü (RTA’da K⁺ Kontrollü Güvenli Alkali Desteği)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'İlaç',
    },
    {
      label: 'Asetazolamid Protokolü (Tip 1 RTA’da Kesin Kontrendikasyon!)',
      href: '#tedavi=acetazolamide',
      badge: 'İlaç',
    },
    {
      label: 'Potasyum Klorür Protokolü (Tip 1–2 RTA’da Alkali Öncesi K⁺ Replasmanı)',
      href: '#tedavi=potassium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Palmer BF, Kelepouris E, Clegg DJ. Renal Tubular Acidosis and Management Strategies: A Narrative Review. Adv Ther. 2021;38(2):949–968 & Foreman JW. Fanconi Syndrome. Pediatr Clin North Am. 2019;66(1):159–167.',
      type: 'guideline',
      note: 'Tip 1, Tip 2/Fanconi ve Tip 4 RTA patofizyolojisi, K⁺-öncelikli alkali replasmanı, hipofosfatemi/osteomalazi ve sistemik nedenler.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Renal Tubular Acidosis & Fanconi Syndrome.',
      type: 'textbook',
      note: 'Perioperatif hiperkloremik asidoz (%0,9 SF yasağı), kompansatuvar ventilasyonun korunması, Fanconi hipofosfatemisine bağlı ekstübasyon başarısızlığı ve Tip 4 hiperkalemi kuralları.',
    },
  ],
};
