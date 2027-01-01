import { ComorbidityDefinition } from '../../types/comorbidities';

export const acuteKidneyInjury: ComorbidityDefinition = {
  id: 'acute-kidney-injury',
  name: 'Akut Böbrek Hasarı — ABH (KDIGO Evre 1–3, Perioperatif Koruma, İlaç Dozları & Acil RRT / CRRT)',
  englishName: 'Acute Kidney Injury (AKI)',
  shortCode: 'ABH · KDIGO & CRRT',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik'],
  aliases: [
    'Acute Kidney Injury',
    'AKI',
    'Akut Böbrek Hasarı',
    'ABH',
    'Akut Böbrek Yetmezliği',
    'ABY',
    'PO-AKI',
    'Postoperatif ABH',
    'KDIGO',
    'ATN',
    'Akut Tübüler Nekroz',
    'Prerenal Azotemi',
    'Furosemid Stres Testi',
    'FST',
    'AEIOU',
    'CRRT',
    'STARRT-AKI',
    'PrevAKI',
    'Hepatorenal Sendrom',
    'Kontrast Nefropatisi',
    'Üremik Kanama',
  ],
  tags: [
    {
      label: 'OAB ≥ 65 (Kronik HT 70–75+) · Noradrenalin 1. Tercih · Profilaktik Dopamin / Furosemid / Mannitol / HES ✕!',
      tone: 'rose',
    },
    {
      label: 'Organ-Bağımsız Ajanlar: Remifentanil / Fentanil (Morfin & Meperidin ✕) · Sisatrakuryum (Hofmann) · NSAİİ ✕',
      tone: 'amber',
    },
    {
      label: 'İlk Adım: Mesane USG (Post-Renal) & İAH Dışla · FST (1–1,5 mg/kg → < 200 mL/2 sa = RRT Riski!) · Dengeli Sıvı',
      tone: 'indigo',
    },
    {
      label: 'Acil RRT = AEIOU (STARRT-AKI: Erken Profilaktik RRT ✕) · BICAR-ICU (%4,2 NaHCO₃) · Üremik Kanama dDAVP 0,3',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO · ADQI/POQI-7 2021 · SMART · PrevAKI · STARRT-AKI · BICAR-ICU · Stoelting’s 8e',
  summary:
    'Serum kreatininde 48 saatte ≥ 0,3 mg/dL (veya 7 günde ≥ 1,5×) artış ya da ≥ 6 saat < 0,5 mL/kg/sa oligüriyle tanımlanan akut böbrek hasarı (ABH); perioperatif hiperkalemi, ağır metabolik asidoz, akciğer ödemi, üremik trombosit disfonksiyonu ve aktif ilaç metaboliti birikimiyle 30 günlük mortaliteyi 4–8 kat artırır. Anestezi güvenliği; OAB ≥ 65 mmHg (kronik hipertansiflerde 70–75+) korunmasına, HES ve NSAİİ/nefrotoksik yasağına, Remifentanil/Fentanil ve Sisatrakuryum gibi organ-bağımsız ajan seçimine, KDIGO koruma paketine ve yalnızca kesin AEIOU endikasyonlarında zamanında acil RRT/CRRT başlatılmasına dayanır.',
  redFlagBanner: {
    title: 'Akut Böbrek Hasarında 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) OAB ≥ 65 mmHg (kronik HT’de 70–75+) ve profilaktik diüretik/dopamin yasağı: İntraoperatif OAB < 60–65 mmHg düzeyinde yalnızca dakikalar süren hipotansiyon bile postoperatif ABH (PO-AKI) riskini katlar; 1. basamak vazopresör Noradrenalindir. Rutin profilaktik "renal doz" Dopamin, Furosemid, Mannitol veya Fenoldopam ABH’yi ÖNLEMEZ ve hipovolemi/aritmiyle zarar verebilir! 2) Sıvı ve nefrotoksik disiplini (SMART · 6S/CHEST · KDIGO paketi): Sentetik nişasta (HES) KESİN YASAKTIR; büyük hacimli %0,9 NaCl hiperkloremik asidoz ve renal vazokonstriksiyon yaptığından majör cerrahide dengeli kristaloidler tercih edilir. NSAİİ’ler kesinlikle yasaktır; ACEi/ARB (hipotansif/ABH’de), aminoglikozid, amfoterisin B ve Vankomisin + Piperasilin-Tazobaktam kombinasyonu kesilir veya değiştirilir. 3) Organ-bağımsız anestezik farmakoloji: Morfin (M6G birikimi → uzamış solunum depresyonu!) ve Meperidin/Petidin (normeperidin → nöbet!) KESİNLİKLE kaçınılır; Remifentanil (esteraz — 1. tercih) veya Fentanil seçilir. Kas gevşeticide Sisatrakuryum/Atrakuryum (Hofmann eliminasyonu) altın standarttır; akut hiperkalemi (> 5,5/EKG) veya rabdomiyolizde Süksinilkolin yasaktır; Sugammadeks CrCl < 30’da kompleks retansiyonu açısından dikkatle değerlendirilir (kantitatif TOF ≥ 0,95 şart!). 4) Post-renal / İAH dışlaması ve Furosemid Stres Testi (FST): Oligüri geliştiğinde ilk adım Foley açıklığı/yatak başı mesane USG (post-renal obstrüksiyon!) ve karın içi basınç (İAH > 12–20 mmHg) kontrolüdür; övolemik Evre 1–2 ABH’de FST (1,0–1,5 mg/kg IV Furosemid → 2 saatte < 200 mL idrar) Evre 3 ve RRT progresyonunu güçlü biçimde öngörür. 5) Acil RRT (AEIOU · STARRT-AKI), BICAR-ICU ve üremik kanama: Kesin AEIOU endikasyonu (Refrakter Asidoz pH < 7,15–7,20, Elektrolit K⁺ ≥ 6,5/EKG, İntoksikasyon, Overload/akciğer ödemi, Üremik perikardit/ensefalopati/kanama) yoksa erken profilaktik RRT mortaliteyi azaltmaz (STARRT-AKI). pH ≤ 7,20 + Evre 2–3 ABH’de BICAR-ICU %4,2 NaHCO₃ faydalıdır; normal trombosit sayısına rağmen üremik kanamada dDAVP 0,3 mcg/kg IV uygulanır.',
  },
  cockpitHighlights: [
    {
      label: 'Perfüzyon & KDIGO Paketi',
      value: 'OAB ≥ 65 (HT: 70–75+)',
      detail: '1. tercih Noradrenalin · Dengeli kristaloid (SMART) · HES, NSAİİ, "renal doz" Dopamin & profilaktik Furosemid ✕!',
      tone: 'rose',
    },
    {
      label: 'Organ-Bağımsız Anestezi',
      value: 'Remifentanil · Sisatrakuryum',
      detail: 'Morfin (M6G!) & Meperidin (nöbet!) ✕ · Fentanil güvenli · K⁺ > 5,5’te Süksinilkolin ✕ · TOF ≥ 0,95!',
      tone: 'amber',
    },
    {
      label: 'Tanı, Post-Renal & FST',
      value: 'Mesane USG · İAH · FST',
      detail: 'Önce Foley/USG + İAH (> 12–20) dışla · FST (1–1,5 mg/kg Furosemid → < 200 mL/2 sa = Evre 3 / RRT riski!)',
      tone: 'indigo',
    },
    {
      label: 'Acil RRT & BICAR-ICU',
      value: 'AEIOU · STARRT-AKI · dDAVP',
      detail: 'Erken profilaktik RRT ✕ · pH ≤ 7,20 + Evre 2–3: %4,2 NaHCO₃ · Üremik kanama: dDAVP 0,3 mcg/kg IV!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Prerenal vs İntrinsik (ATN) vs Post-Renal & İntra-Abdominal Hipertansiyon (İAH): Perioperatif ABH’nin ~%70–80’i renal hipoperfüzyon (hipovolemi, hipotansiyon, düşük kalp debisi, sepsis) ile iskemi-reperfüzyon kaynaklı Akut Tübüler Nekroz (ATN) spektrumundadır. Ancak her oligüride öncelikle geri döndürülebilir iki mekanik neden — post-renal obstrüksiyon (tıkanmış Foley, üreter yaralanması/bası) ve yüksek karın içi basıncına bağlı renal venöz konjesyon (İAH > 12–20 mmHg, laparoskopik pnömoperitonyum, abdominal kompartman sendromu!) — mutlaka dışlanmalıdır. Ayrıca artmış santral venöz basınç (CVP > 12–15 mmHg — sağ kalp yetmezliği/aşırı sıvı yükü) renal perfüzyon basıncını (OAB − CVP veya OAB − İAB) düşürerek "konjestif ABH" yaratır.',
    'Oligüri vs Gerçek ABH & Kreatinin Gecikmesi: Cerrahi stres, ağrı ve pozitif basınçlı ventilasyonun yarattığı fizyolojik ADH artışı intraoperatif geçici oligüri (< 0,5 mL/kg/sa) yapabilir — tek başına düşük idrar çıkışı körlemesine agresif sıvı bolusu veya Furosemid endikasyonu değildir! Öte yandan serum kreatinini ancak GFR > %50 düştükten 24–48 saat sonra yükselir; özellikle sarkopenik/yaşlı veya hemodilüe hastada "normal" kreatinin ciddi ABH’yi gizleyebilir.',
    'Ağır ABH’nin Sistemik Etkileri (Hiperkalemi · Asidoz · Akciğer Ödemi · Üremik Kanama): Azalmış GFR ve tübüler fonksiyon saatler-günler içinde ölümcül hiperkalemi, yüksek/normal anyon açıklı metabolik asidoz, tuz-su tutulumuyla akut akciğer ödemi ve üremik toksinlerin (guanidinosüksinik asit vb.) trombosit adezyon/agregasyonunu bozmasıyla "normal trombosit sayılı üremik kanama diyatezi" (vWF salınım bozukluğu → dDAVP’ye yanıtlı!) oluşturur. Hipermagnezemi ve hipokalsemi/hiperfosfatemi (özellikle rabdomiyoliz ve tümör liziste) eşlik edebilir.',
    'Dönüm Noktası Kanıtlar (SMART · PrevAKI · STARRT-AKI · BICAR-ICU · PRESERVE): SMART/SALT-ED (NEJM 2018) dengeli kristaloidlerin %0,9 SF’ye göre MAKE30’u azalttığını; 6S/CHEST HES’in ABH ve RRT’yi artırdığını; PrevAKI/BigpAK KDIGO bakım paketinin yüksek riskli cerrahide Evre 2–3 PO-AKI’yi anlamlı düşürdüğünü; STARRT-AKI (NEJM 2020) kesin AEIOU endikasyonu olmadan erken RRT başlamanın mortaliteyi azaltmayıp 90. gün RRT bağımlılığını artırdığını; BICAR-ICU (Lancet 2018) pH ≤ 7,20 + Evre 2–3 ABH’de %4,2 NaHCO₃’nin sağkalımı iyileştirdiğini; PRESERVE (NEJM 2018) ise kontrast ABH’de oral NAC veya IV bikarbonatın %0,9 SF’ye üstün olmadığını kanıtlamıştır.',
  ],
  severityClassification: {
    title: 'KDIGO Akut Böbrek Hasarı (ABH) Evrelemesi ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'KDIGO Evre 1 (Erken Hasar)',
        criteria:
          'SCr 48 sa’de ≥ 0,3 mg/dL artış veya bazalin 1,5–1,9×’i VEYA idrar çıkışı < 0,5 mL/kg/sa (6–12 sa).',
        anestheticImplication:
          'MAJÖR ELEKTİF CERRAHİYİ ERTELE! Post-renal/İAH dışla, tüm nefrotoksikleri (NSAİİ, ACEi/ARB, vanko+pip-tazo) kes, OAB ≥ 65–75 ve dengeli sıvı ile KDIGO koruma paketini uygula.',
      },
      {
        stage: 'KDIGO Evre 2 (Orta Şiddetli Hasar)',
        criteria:
          'SCr bazalin 2,0–2,9×’i VEYA idrar çıkışı < 0,5 mL/kg/sa (≥ 12 sa).',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Yalnızca acil cerrahide Remifentanil/Fentanil + Sisatrakuryum, arteriyel kateter, seri K⁺/AKG ve övolemikse FST (1–1,5 mg/kg) ile RRT öngörüsü.',
      },
      {
        stage: 'KDIGO Evre 3 (Ağır Hasar / RRT Aşaması)',
        criteria:
          'SCr ≥ 3,0× bazal veya SCr ≥ 4,0 mg/dL veya RRT başlanması VEYA idrar < 0,3 mL/kg/sa (≥ 24 sa) / anüri (≥ 12 sa).',
        anestheticImplication:
          'YÜKSEK HİPERKALEMİ, ASİDOZ, AKCİĞER ÖDEMİ & ÜREMİK KANAMA RİSKİ! Acil cerrahi öncesi/sırasında AEIOU taraması + Prismaflex CRRT / Hemodiyaliz koordinasyonu şart.',
      },
      {
        stage: 'Özel ABH Fenotipleri (Rabdomiyoliz · HRS · Kontrast · İAH)',
        criteria:
          'CK > 5.000–10.000 (rabdomiyoliz), siroz+asitte HRS-AKI, kontrast maruziyeti veya İAB > 20 mmHg (abdominal kompartman).',
        anestheticImplication:
          'ÖZGÜL TEDAVİ: Rabdomiyolizde erken izotonik hidrasyon (idrar 200–300 mL/sa) + ↑K⁺; HRS’de Albümin + Terlipressin/Noradrenalin; İAH’de acil dekompresyon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İntraoperatif Renal Perfüzyon (OAB ≥ 65 · HT’de 70–75+) & "Konjestif ABH" Koruması',
      content:
        'Renal otoregülasyon alt sınırının altına inen yalnızca 5–10 dakikalık OAB < 60–65 mmHg hipotansiyonu bile PO-AKI riskini belirgin artırır (kronik hipertansiflerde otoregülasyon sağa kaydığından bazalin %10–20 içinde, genellikle ≥ 70–75 mmHg hedeflenir — INPRESS/POQI-7). Hipotansiyonda 1. basamak vazopresör Noradrenalindir. Öte yandan körlemesine aşırı sıvı yüklemek CVP’yi yükseltip böbrek içi venöz konjesyonla (OAB − CVP düşüşü!) ABH’yi ağırlaştırır — dinamik sıvı yanıtlılığı (PPV/SVV/POCUS) ile hedefe yönelik övolemi sağlanır.',
    },
    {
      number: 2,
      title: 'KDIGO Bakım Paketi (PrevAKI): HES, NSAİİ, "Renal Doz" Dopamin ve Profilaktik Diüretik Yasak!',
      content:
        'Sentetik nişasta (HES — 6S/CHEST) ABH ve RRT riskini doğrudan artırdığından KESİN YASAKTIR; büyük hacimli %0,9 SF yerine dengeli kristaloidler (SMART/SALT-ED) seçilir. NSAİİ’ler afferent arteriyol vazokonstriksiyonuyla ABH’yi derinleştirir (kesin yasak!). Rutin profilaktik "renal doz" Dopamin, Furosemid, Mannitol veya Fenoldopam ABH’yi önlemez; Furosemid yalnızca kanıtlanmış volüm fazlalığı/akciğer ödeminde veya övolemik Evre 1–2 ABH’de RRT progresyonunu öngörmek için Furosemid Stres Testi (FST: diüretik-naif 1,0 mg/kg, önceki kullanımda 1,5 mg/kg IV → 2 saatte < 200 mL idrar = yüksek Evre 3/RRT riski!) amacıyla uygulanır.',
    },
    {
      number: 3,
      title: 'Organ-Bağımsız Anestezik Farmakoloji (Remifentanil/Fentanil & Sisatrakuryum)',
      content:
        'ABH’de Morfinin aktif metaboliti Morfin-6-glukuronid (M6G) birikerek günlerce süren derin solunum depresyonu, Meperidinin (Petidin) metaboliti normeperidin ise miyoklonus ve nöbet yapar — ikisi de KESİNLİKLE kaçınılır; Remifentanil (plazma esterazı — 1. tercih) veya Fentanil/Sufentanil seçilir. Non-depolarizan NMB’de Sisatrakuryum veya Atrakuryum (Hofmann eliminasyonu — organ bağımsız!) altın standarttır; Roküronyum RSI’da (1,2 mg/kg) güvenlidir ancak etki süresi hafif uzar. CrCl < 30 mL/dk’da Sugammadeks–roküronyum kompleksi böbrekten atıldığı için FDA uyarısı bulunsa da güncel klinik veriler/ESAIC güvenli tersine çevirmeyi destekler (kompleks yüksek-akımlı HD ile temizlenir; mutlaka kantitatif TOF ≥ 0,95 doğrulanır!).',
    },
    {
      number: 4,
      title: 'Süksinilkolin, Sevofluran & Üremik Kanama (dDAVP 0,3 mcg/kg) Nüansları',
      content:
        'Akut hiperkalemi (K⁺ > 5,5 veya EKG değişikliği) ya da rabdomiyoliz eşlik eden ABH’de Süksinilkolin KESİNLİKLE kullanılmaz (RSI’da Roküronyum 1,2 mg/kg!). Sevofluranda düşük akımda Bileşik A teorik kaygısı olsa da modern insan verilerinde ≥ 1–2 L/dk taze gaz akımıyla klinik nefrotoksisite gösterilmemiştir (Desfluran/İzofluran da güvenlidir). Ağır Evre 3 ABH’de normal trombosit sayısına ve normal INR/aPTT’ye rağmen üremik trombosit disfonksiyonu kanama yapar — nöroaksiyel blok öncesi değerlendirilir, aktif üremik kanamada dDAVP 0,3 mcg/kg IV (30 dk’da; etki 1 saatte başlar) uygulanır.',
    },
    {
      number: 5,
      title: 'Acil RRT Endikasyonları (AEIOU · STARRT-AKI 2020) & BICAR-ICU (Lancet 2018)',
      content:
        'STARRT-AKI (NEJM 2020) uyarınca acil hayatı tehdit eden endikasyon yoksa sırf kreatinin/üre yüksekliği için "erken profilaktik" RRT başlatmak mortaliteyi azaltmaz, aksine hipotansiyon ve 90. gün diyaliz bağımlılığını artırır. Kesin acil RRT endikasyonları (AEIOU): (A) Medikal tedaviye dirençli ağır metabolik asidoz (pH < 7,15–7,20), (E) Refrakter hiperkalemi (K⁺ ≥ 6,5 veya EKG değişikliği), (İ) Diyaliz edilebilir intoksikasyon (metanol, etilen glikol, lityum, salisilat, metformin/MALA), (O) Diüretiğe dirençli volüm yükü / akciğer ödemi, (Ü) Üremik perikardit, ensefalopati veya kanama. Hemodinamisi instabil/vazopresör alan hastada CRRT tercih edilir; pH ≤ 7,20 + Evre 2–3 ABH’de BICAR-ICU %4,2 NaHCO₃ (125–250 mL/30 dk, hedef pH ≥ 7,30) köprü/tedavi sağlar.',
    },
    {
      number: 6,
      title: 'Nefrotoksik İlaç Taraması, Kontrast (PRESERVE) & Antibiyotik Doz Ayarı',
      content:
        'Vankomisin + Piperasilin-Tazobaktam kombinasyonu tek başına vankomisine göre ABH riskini 2–3 kat artırır (mümkünse Vankomisin + Sefepim/Meropenem tercih et!). Aminoglikozid, kolistin ve amfoterisin B’den kaçın; tüm renal atılımlı antibiyotiklerin (β-laktamlar, vankomisin) ve LMWH’nin (enoksaparin → eGFR < 30’da UFH’ye geç!) dozlarını ABH/CRRT’ye göre ayarla. İyotlu kontrast gerekliyse en düşük hacimde izoozmolar/düşük ozmolar ajan + %0,9 SF veya dengeli kristaloid hidrasyonu yeterlidir (PRESERVE Trial: oral NAC ve IV bikarbonat üstün değildir!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (OAB — Renal Perfüzyon)',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg · Kronik HT’de 70–75+ mmHg (Bazalin %10–20 İçi)',
      rationale:
        'OAB < 60–65 mmHg’ye dakikalar süren düşüşler bile PO-AKI insidansını katlar; 1. tercih vazopresör Noradrenalindir.',
    },
    {
      parameter: 'Sıvı Dengesi & Venöz Konjesyon (CVP / İAB)',
      direction: 'stable',
      target: 'Övolemi (Dinamik PPV/SVV) · CVP < 12 mmHg · İAB < 12–15 mmHg',
      rationale:
        'Hem hipovolemi hem de aşırı sıvı/venöz konjesyon (OAB − CVP düşüşü) veya yüksek karın içi basıncı ABH’yi hızla ağırlaştırır.',
    },
    {
      parameter: 'Glisemi & Elektrolit / Asit-Baz Güvenliği',
      direction: 'stable',
      target: 'KŞ 110–180 mg/dL · K⁺ < 5,5 mEq/L · pH ≥ 7,30 (BICAR-ICU)',
      rationale:
        'Hiperglisemi (> 180 mg/dL) PO-AKI riskini artırır (KDIGO paketi); ABH’de hiperkalemi ve asidemi hızlı RRT tetikleyicileridir.',
    },
    {
      parameter: 'Oksijen Sunumu (DO₂) & Hemoglobin',
      direction: 'stable',
      target: 'Hb ≥ 7–8 g/dL (Kardiyak/Aktif İskemide ≥ 8–9) · SpO₂ ≥ %94',
      rationale:
        'Renal medulla zaten fizyolojik olarak düşük PO₂’de çalıştığından şiddetli anemi ve hipoksemi ATN’yi hızla derinleştirir.',
    },
    {
      parameter: 'İdrar Çıkışı & FST Yanıtı',
      direction: 'up',
      target: '≥ 0,5 mL/kg/sa (Rabdomiyolizde 200–300 mL/sa) · FST ≥ 200 mL/2 sa',
      rationale:
        'İntraoperatif geçici oligüri tek başına sıvı/diüretik bolusu nedeni değildir; önce post-renal/İAH/perfüzyon değerlendirilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, Deksketoprofen, COX-2 İnhibitörleri)',
        detail:
          'Renal prostaglandin sentezini bloke ederek afferent arteriyol vazokonstriksiyonu yapar; hipovolemi/ACEi/ABH zemininde GFR’yi anında çökertir ("üçlü darbe").',
        alternative: 'Parasetamol (normal doz güvenli), rejyonal bloklar ve Remifentanil/Fentanil.',
      },
      {
        agent: 'Sentetik Hidroksietil Nişasta (HES / Voluven) Kolloidleri',
        detail:
          '6S ve CHEST RKÇ’lerinde ozmotik nefroz yoluyla ABH, RRT ihtiyacı ve 90 günlük mortaliteyi artırdığı kanıtlandığından ABH ve kritik hastada kesin kontrendikedir.',
        alternative: 'Dengeli tamponlu kristaloidler (İsolyte-S / Plasma-Lyte) ve seçili hipoalbüminemi/HRS’de insan Albümini.',
      },
      {
        agent: 'Morfin ve Meperidin (Petidin)',
        detail:
          'Morfin-6-glukuronid (M6G) böbrekten atılamayıp gecikmiş ağır solunum depresyonu ve koma; normeperidin ise santral nörotoksisite ve nöbet yapar.',
        alternative: 'Remifentanil (organ-bağımsız esteraz) veya Fentanil / Sufentanil (aktif metabolitsiz).',
      },
      {
        agent: 'Rutin Profilaktik "Renal Doz" Dopamin, Furosemid veya Mannitol',
        detail:
          'ABH’yi önlemez; düşük doz dopamin taşiaritmi ve mezenter iskemi, hipovolemide Furosemid ise tübüler hasarı daha da ağırlaştırır.',
        alternative: 'KDIGO bakım paketi (OAB ≥ 65–75, övolemi, nefrotoksik kesimi); Furosemid yalnız volüm yükü veya FST için.',
      },
      {
        agent: 'Akut Hiperkalemi (> 5,5 / EKG) veya Rabdomiyolizde Süksinilkolin · LMWH (eGFR < 30’da)',
        detail:
          'Süksinilkolin fatal hiperkalemik arrest, renal biriken LMWH (enoksaparin) ise üremik trombosit disfonksiyonuyla birleşip ağır kanama yapar.',
        alternative: 'RSI’da Roküronyum 1,2 mg/kg veya idamede Sisatrakuryum; antikoagülasyonda UFH (aPTT takibiyle).',
      },
    ],
    caution: [
      {
        agent: 'Sugammadeks (eGFR / CrCl < 30 mL/dk veya Anüride)',
        detail:
          'Sugammadeks–roküronyum kompleksi böbrekten atıldığı için anüride kanda uzun süre kalır (FDA uyarısı); ancak klinik çalışmalarda ve ESAIC kılavuzunda acil/etkin tersine çevirme güvenlidir ve yüksek-akımlı hemodiyalizle temizlenir.',
        alternative: 'İdamede öncelikle Sisatrakuryum/Atrakuryum seç; Roküronyum kullanıldıysa kantitatif TOF ≥ 0,95 doğrulamasıyla Sugammadeks değerlendir.',
      },
      {
        agent: 'Vankomisin + Piperasilin-Tazobaktam Kombinasyonu, Aminoglikozidler & İyotlu Kontrast',
        detail:
          'Vanko + Pip-Tazo sinerjik tübüler toksisiteyle ABH riskini 2–3 kat artırır.',
        alternative: 'Mümkünse Vankomisin + Sefepim/Meropenem (veya Teikoplanin/Linezolid), düzeye göre dozaj ve izotonik hidrasyon.',
      },
      {
        agent: 'Yüksek Doz Magnezyum Sülfat & Büyük Hacimli %0,9 NaCl',
        detail:
          'ABH/oligüride MgSO₄ hızla toksik hipermagnezemiye (%50 doz azalt!), büyük hacimli %0,9 SF ise hiperkloremik asidoz ve renal vazokonstriksiyona yol açar.',
        alternative: 'Dengeli kristaloid seç; MgSO₄’ı eGFR < 30’da yarı doz ve DTR takibiyle uygula.',
      },
      {
        agent: 'Nöroaksiyel Blokaj (Evre 3 Ağır ABH / Üremi Zemininde)',
        detail:
          'Normal trombosit sayısına rağmen üremik trombosit disfonksiyonu, olası heparin/RRT antikoagülasyonu ve vazoplejik hipotansiyon epidural hematom/şok riskini artırır.',
        alternative: 'Koagülasyon, heparin zamanlaması ve üremi düzeyi değerlendirilmeden nöroaksiyel blok yapma.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil & Fentanil (Organ-Bağımsız / Güvenli Analjezi)',
        detail:
          'Remifentanil non-spesifik plazma esterazlarıyla saniyeler-dakikalar içinde tamamen yıkılır; Fentanil ise karaciğerde inaktif metabolitlere dönüşür.',
      },
      {
        agent: 'Sisatrakuryum & Atrakuryum (Hofmann Eliminasyonu)',
        detail:
          'Böbrek ve karaciğer fonksiyonundan tamamen bağımsız yıkıldıkları için ağır ABH/anüride en öngörülebilir nöromusküler blokerlerdir (Sisatrakuryum histamin salmaz).',
      },
      {
        agent: 'Noradrenalin & Dengeli Tamponlu Kristaloidler (İsolyte-S · Plasma-Lyte)',
        detail:
          'Renal perfüzyon basıncını (OAB ≥ 65–75 mmHg) hiperkloremik asidoz oluşturmadan en güvenli biçimde korur.',
      },
      {
        agent: 'Desmopressin (dDAVP — 0,3 mcg/kg IV 30 dk’da, Üremik Kanamada)',
        detail:
          'Endotelden vWF ve Faktör VIII salınımını artırarak üremik trombosit disfonksiyonuna bağlı cerrahi kanamayı 1 saat içinde belirgin azaltır (etki 4–8 sa).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'ACEi, ARB, ARNI, NSAİİ, SGLT-2 İnhibitörleri ve Metformin ("Sick Day Rules")',
        action: 'hold',
        actionLabel: 'ABH ve Perioperatif Hipotansiyonda Kes',
        timing: 'ABH tanısı veya majör cerrahi öncesi hemen durdurulur',
        rationale:
          'ACEi/ARB efferent arteriyolü dilate ederek hipotansiyonda GFR’yi çökertir; Metformin ölümcül MALA, SGLT-2 ise öglisemik DKA ve volüm kaybı yapar.',
      },
      {
        drugClass: 'Kalsinörin İnhibitörleri (Takrolimus / Siklosporin — Transplant Hastası)',
        action: 'individualize',
        actionLabel: 'Nefrolog/Transplant Ekibiyle Kan Düzeyi Bazlı Yönet',
        timing: 'Asla tek taraflı kesilmez (rejeksiyon!), çukur düzeyi ve toksisite kontrol edilir',
        rationale:
          'Afferent arteriyoler vazokonstriksiyonla ABH yapabilir ancak greft koruması için transplant ekibiyle birlikte titre edilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif KDIGO Evre 1–3 Akut Böbrek Hasarı (Yükselen Kreatinin, Oligüri/Anüri veya Yeni Nefrotoksik Hasar)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Aktif ABH zemininde elektif cerrahi mortaliteyi ve kalıcı SDBY riskini dramatik artırır; neden (post-renal, sepsis, hipoperfüzyon, ilaç) düzeltilip böbrek fonksiyonları stabilize olmadan elektif vakaya alınmaz.',
    },
    {
      condition: 'Yaşam / Organ Kurtarıcı Acil Cerrahi (İskemi, Sepsis Kaynak Kontrolü, Kanama, Post-Renal Üreter Obstrüksiyonu)',
      decision: 'proceed',
      decisionLabel: 'Acil Cerrahide İlerle (AEIOU Kontrolü · Organ-Bağımsız Ajanlar · CRRT Hazır)',
      detail:
        'Kaynak kontrolü geciktirilmez; öncesinde hayati hiperkalemi/akciğer ödemi/pH < 7,15 stabilize edilir, OAB ≥ 65–75 korunur ve gerekirse post-op/intra-op CRRT planlanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji & Evre Taraması: Son 48 saat–7 günlük bazal kreatinin trendi, saatlik idrar çıkışı, volüm durumu (kuru/övolemik/akciğer ödemi), sepsis, karın distansiyonu (İAH!), rabdomiyoliz/ezilme, kontrast ve nefrotoksik ilaç listesini (NSAİİ, ACEi/ARB, vanko+pip-tazo, aminoglikozid, metformin, SGLT-2) eksiksiz sorgula.',
        'AEIOU & Üremi Muayenesi: Akciğerde raller/ortopne (volüm yükü), perikardiyal frotman (üremik perikardit!), asteriksis/ensefalopati ve kanama eğilimini değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Panel & Yatak Başı USG: Kreatinin/eGFR trendi, BUN, direkt ISE kan gazı (K⁺, pH, HCO₃⁻, laktat, iCa²⁺), Mg²⁺, PO₄³⁻, tam kan sayımı (anemi/trombosit), koagülasyon, 12-derivasyon EKG (hiperkalemi!) ve oligüride derhal yatak başı mesane/böbrek USG (post-renal obstrüksiyon dışlama!).',
        'Riskli Olguda Ek Testler: Travma/iskemide CK & miyoglobin, idrar mikroskopisi (çamurlu kahverengi silendir = ATN) ve övolemik Evre 1–2 ABH’de nefrolog/YBÜ ile Furosemid Stres Testi (FST).',
      ],
      optimizationAndConsults: [
        'Acil Öncesi Stabilizasyon & RRT Koordinasyonu: Acil cerrahi öncesinde K⁺ > 5,5–6,0 (IV Kalsiyum + 5 Ü İnsülin-Dekstroz!), pH ≤ 7,20 (BICAR-ICU %4,2 NaHCO₃!) ve akciğer ödemi kontrol altına alınır; Evre 3 / AEIOU varsa nefrolog/YBÜ ile acil hemodiyaliz veya Prismaflex CRRT kateteri ve seansı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Organ-Bağımsız Genel Anestezi: Remifentanil veya Fentanil + Sisatrakuryum/Atrakuryum + dengeli volatil (Sevofluran ≥ 1–2 L/dk, Desfluran veya İzofluran) ya da titre Propofol kullanılır. Nöroaksiyel blokaj yapılacaksa üremik trombosit disfonksiyonu, heparin/RRT zamanlaması ve sempatik blokaj hipotansiyonu dikkatle dışlanır.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter, Saatlik Foley & Dinamik Volüm İzlemi: OAB ≥ 65–75 mmHg’nin saniye saniye korunması, 1–2 saatte bir AKG (K⁺, pH, iCa²⁺, laktat, Hb) alınması ve dinamik sıvı yanıtlılığı (PPV/SVV) için arteriyel kateter şarttır. Foley sonda ile saatlik idrar takibi (tıkanıklık kontrolü!) ve gerekirse mesane içi basınç (İAB) ölçümü yapılır. Ağır ABH’de santral venöz erişim (Noradrenalin + olası CRRT) planlanır.',
      ],
      airwayManagement: [
        'RSI Seçimi & Üremik Gastroparezi: Üremi mide boşalmasını geciktirebildiğinden aspirasyon koruması (modifiye RSI) düşünülür; K⁺ > 5,5, EKG değişikliği veya rabdomiyoliz varsa Süksinilkolin kesinlikle kullanılmaz → Roküronyum 1,2 mg/kg!',
      ],
      inductionAndMaintenance: [
        'Hipotansiyonsuz İndüksiyon & Üremik Kanama Desteği: İndüksiyon ajanları titre edilip Noradrenalin infüzyonu hazır/erken başlatılarak OAB düşüşü önlenir. Aktif üremik mikrovasküler sızıntıda dDAVP 0,3 mcg/kg IV (30 dk’da) uygulanır; KŞ 110–180 mg/dL bandında tutulur.',
      ],
      ventilationFluidPosition: [
        'Sıvı & Pozisyon Koruması: HES kesinlikle kullanılmaz; dengeli kristaloidlerle (İsolyte-S/Plasma-Lyte) hedefe yönelik övolemi sağlanır (anürik/volüm yüklü hastada sıkı sıvı kısıtlaması!). Laparoskopide yüksek insuflasyon basıncı (> 12–15 mmHg) renal venöz dönüşü azalttığından en düşük etkin basınç seçilir; normokapniyle hiperkalemi ve asidoz derinleşmesi önlenir.',
      ],
      emergenceAndExtubation: [
        'Tam NMB Derlenmesi & Volüm/Asit-Baz Doğrulaması: Kantitatif TOF ≥ 0,95 (Sisatrakuryumda spontan/neostigmin; Roküronyumda TOF kontrollü Sugammadeks), stabil K⁺/pH ve akciğer ödemi yokluğu doğrulanmadan ekstübasyon yapılmaz.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Yakın İzlem & KDIGO Paketi Devamı: Evre 2–3 ABH, oligüri/anüri, yüksek vazopresör ihtiyacı veya RRT/CRRT adayı hastalar YBÜ’de izlenir; saatlik idrar, günlük/12 saatlik kreatinin, K⁺, Mg²⁺, PO₄³⁻ ve pH takibi sürdürülür.',
      ],
      analgesiaStrategy: [
        'NSAİİ Kesin Yasak · Morfin/Meperidin Yasak: Postoperatif analjezi Parasetamol, rejyonal/fasyal plan blokları (TAP, ESP, paravertebral) ve gerekirse titre Fentanil/Hidromorfon (dikkatli!) ile sağlanır — NSAİİ’ler, Morfin ve Meperidin kesinlikle order edilmez!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Acil CRRT / Hemodiyaliz & İlaç Doz Yenilemesi: AEIOU kriteri gelişirse gecikmeden Prismaflex CRRT (hemodinami instabilse) veya intermittan HD başlatılır (CRRT sırasında antibiyotik ve fosfat/magnezyum/potasyum klirensi nedeniyle yakın elektrolit ve doz ayarı şarttır!). ACEi/ARB, Metformin ve SGLT-2 ancak ABH tamamen gerilediğinde yeniden değerlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'aki-kdigo-bundle-and-trials',
      title: 'KDIGO Perioperatif Koruma Paketi (PrevAKI) & Dönüm Noktası Kanıtlar Özeti',
      badge: 'Kanıta Dayalı',
      tone: 'indigo',
      items: [
        'KDIGO Perioperatif Bakım Paketi (PrevAKI / BigpAK): (1) Tüm nefrotoksikleri kes (NSAİİ, ACEi/ARB, aminoglikozid, vanko+pip-tazo), (2) OAB ≥ 65 (kronik HT’de 70–75+) ve dinamik sıvı yanıtlılığıyla CO/perfüzyonu optimize et, (3) Dengeli kristaloid kullan (HES kesin yasak!), (4) KŞ 110–180 mg/dL, (5) Kontrastı minimize et.',
        'Furosemid Stres Testi (FST — Chawla 2013): Övolemik KDIGO Evre 1–2 ABH’de tek doz IV Furosemid (diüretik-naif 1,0 mg/kg; son 7 günde diüretik aldıysa 1,5 mg/kg) → 2 saatte < 200 mL idrar çıkışı Evre 3 ve RRT ihtiyacını %80+ doğrulukla öngörür (hipovolemik hastada yapma!).',
        'STARRT-AKI (NEJM 2020): Kesin AEIOU endikasyonu yokken erken RRT başlatmak 90 günlük mortaliteyi azaltmaz, aksine RRT bağımlılığını (%10,4 vs %6,0) ve advers olayları artırır.',
        'SMART / SALT-ED (2018) · BICAR-ICU (2018) · PRESERVE (2018): Dengeli kristaloid > %0,9 SF (MAKE30 ↓); pH ≤ 7,20 + Evre 2–3 ABH’de %4,2 NaHCO₃ mortaliteyi azaltır; kontrastta oral NAC veya bikarbonatın %0,9 SF’ye üstünlüğü yoktur.',
        'Hepatorenal Sendrom (HRS-AKI — ICA/ADQI 2024 & CONFIRM): Dekompanse sirozda NSAİİ/hipovolemi/SBP ile tetiklenir; tedavi %20 Albümin + Terlipressin (sürekli infüzyon) veya YBÜ/ameliyathanede Noradrenalin (OAB +10–15 mmHg) ile sağlanır — ancak CONFIRM’da Terlipressin + Albümin ile pulmoner ödem/solunum yetmezliği (%14!) arttığından hipoksemik/volüm yüklü veya ACLF Evre 3 hastada Terlipressin’den kaçınılır.',
      ],
    },
    {
      id: 'aki-anesthetic-pharmacology-matrix',
      title: 'ABH’de Anestezik İlaç Güvenliği & AEIOU Acil RRT Kriterleri',
      badge: 'Farmakoloji & RRT',
      tone: 'amber',
      items: [
        'Opioidler: Remifentanil (esteraz — 1. tercih) ve Fentanil (inaktif metabolit) GÜVENLİ · Morfin (M6G birikimi → apne!) ve Meperidin (normeperidin → nöbet!) YASAK.',
        'Nöromusküler Blokerler: Sisatrakuryum / Atrakuryum (Hofmann — 1. tercih) · Roküronyum RSI’da güvenli (Sugammadeks CrCl < 30’da yüksek-akımlı HD ile atılır, kantitatif TOF ≥ 0,95 şart!) · Süksinilkolin K⁺ > 5,5 veya rabdomiyolizde YASAK.',
        'AEIOU Acil RRT Endikasyonları: A = Refrakter Asidoz (pH < 7,15–7,20), E = Refrakter Elektrolit / Hiperkalemi (K⁺ ≥ 6,5 veya EKG), İ = İntoksikasyon (metanol, etilen glikol, lityum, salisilat, MALA), O = Diüretiğe dirençli Overload (akciğer ödemi), Ü = Üremik perikardit, ensefalopati veya kanama.',
        'Üremik Kanama & Antikoagülasyon: Normal trombosit sayısında dahi kanama olur → dDAVP 0,3 mcg/kg IV (30 dk’da). eGFR < 30’da LMWH yerine UFH tercih edilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'ABH’de Perioperatif AEIOU Acil Krizi (Hiperkalemi · Akciğer Ödemi · pH < 7,15 · Üremik Kanama)',
    subtitle:
      'Oligürik/anürik ABH hastasında medikal tedaviye dirençli hayatı tehdit eden komplikasyonların hızlı stabilizasyonu ve acil CRRT/HD’ye köprülenmesi',
    triggers: [
      'Evre 2–3 oligürik/anürik ABH’de intraoperatif sıvı yüklenmesi, kan transfüzyonu, sepsis veya rabdomiyoliz',
      'İyatrojenik NSAİİ, %0,9 SF yüklemesi, Morfin/LMWH birikimi veya hipoventilasyon',
    ],
    recognition: [
      'Elektrolit / Asidoz: Direkt ISE K⁺ ≥ 6,5 mEq/L veya sivri T / geniş QRS; arteriyel pH < 7,15–7,20 ve vazopresör direnci',
      'Volüm / Üremi: Pembe köpüklü sekresyon, yaygın bilateral B-çizgileri/desatürasyon (akciğer ödemi), cerrahi sahada yaygın üremik sızıntı veya üremik perikardit/ensefalopati',
    ],
    immediateSteps: [
      '1. HİPERKALEMİ VEYA AĞIR ASİDEMİDE ANINDA STABİLİZASYON: K⁺ ≥ 6,5 / EKG değişikliğinde derhal %10 Kalsiyum Glukonat 10–30 mL (veya SVK %10 CaCl₂ 10 mL) + 5 Ü Regüler İnsülin (ABH’de 5 Ü!) + 25–50 g Dekstroz + 10–20 mg Salbutamol nebül uygula! pH ≤ 7,20 ise yeterli dakika ventilasyonu altında BICAR-ICU %4,2 NaHCO₃ 125–250 mL (30 dk, Kalsiyumla ayrı hat!) başlat!',
      '2. AKUT AKCİĞER ÖDEMİ VEYA ÜREMİK KANAMADA: Akciğer ödeminde tüm IV sıvıları kes, başı yükselt, yüksek PEEP/NIV (%100 O₂) + yüksek doz IV Furosemid (80–160 mg — idrar yanıtı yoksa zaman kaybetme!) ve hipertansifse IV Nitrogliserin uygula! Aktif üremik cerrahi kanamada dDAVP 0,3 mcg/kg IV (30 dk’da) + gerektiğinde kriyopresipitat ver!',
      '3. ACİL RRT / CRRT BAŞLAT: Medikal köprüye yanıtsız AEIOU krizinde vakit kaybetmeden diyaliz kateteri yerleştirip hemodinami stabilse Acil Hemodiyaliz, vazopresör gereksinimi/şok varsa Prismaflex CRRT (Kalmar sitratlı CVVHDF veya heparinsiz/düşük-doz mod!) başlat!',
    ],
    portalEmergencyHref: '#arac=icu&sub=crrt',
    portalEmergencyLabel: 'YBÜ: Prismaflex CRRT Takip Rehberi & Hesaplayıcısını Aç',
  },
  quickChecklist: [
    'KDIGO evresi (SCr trendi + saatlik idrar), yatak başı mesane USG (post-renal!) ve karın içi basınç (İAH!) değerlendirildi',
    'Elektif cerrahi eşiği kontrol edildi (aktif KDIGO Evre 1–3 ABH = elektif ertele; acil kaynak kontrolünde organ-bağımsız ajanlarla ilerle)',
    'Tüm nefrotoksikler kesildi (NSAİİ, HES, ACEi/ARB, aminoglikozid, vanko+pip-tazo, Metformin, SGLT-2); LMWH yerine UFH planlandı',
    'OAB ≥ 65 mmHg (kronik HT’de 70–75+) için arteriyel kateter + Noradrenalin ve dengeli kristaloid (SMART) hazırlandı; profilaktik dopamin/diüretik dışlandı',
    'Organ-bağımsız anestezikler seçildi: Remifentanil/Fentanil (Morfin & Meperidin ✕!) + Sisatrakuryum/Atrakuryum (K⁺ > 5,5’te Süksinilkolin ✕!) + kantitatif TOF ≥ 0,95',
    'AEIOU acil RRT kriterleri, BICAR-ICU (%4,2 NaHCO₃), üremik kanama için dDAVP (0,3 mcg/kg) ve gerekirse Prismaflex CRRT planı doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Prismaflex CRRT Takip Rehberi & Hesaplayıcı (Kalmar Sitratlı CVVHDF · Dialisan · Eflüent)',
      href: '#arac=icu&sub=crrt',
      badge: 'YBÜ · CRRT',
    },
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (AVF Koruma & Diyaliz Penceresi)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Renal Transplantasyon (Greft ABH Koruması · BEST-Fluids & CNI/NSAİİ Yasağı)',
      href: '#arac=comorbidities&sub=renal-transplant',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalemi (ABH’de 5 Ü İnsülin Kuralı · IV Kalsiyum · Acil Hemodiyaliz)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Metabolik Asidoz (BICAR-ICU pH ≤ 7,20 + AKIN 2–3 ABH & Winters Kuralı)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Hipermagnezemi (eGFR < 30’da Laksatif/MgSO₄ Toksisitesi & Acil Diyaliz)',
      href: '#arac=comorbidities&sub=hypermagnesemia',
      badge: 'Renal',
    },
    {
      label: 'Akut Akciğer Ödemi (Anürik ABH Volüm Yükü & PEEP/Ultrafiltrasyon)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Hepatorenal Sendrom — HRS-AKI · Albümin + Terlipressin)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (pH · K⁺ · iCa²⁺ · Laktat · SID)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Noradrenalin Protokolü (ABH’de Renal Perfüzyon OAB ≥ 65–75 İçin 1. Tercih)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Furosemid Stres Testi — FST & Volüm Yükü · Profilaktik ✕!)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü (BICAR-ICU %4,2 Rejimi & Oligüri Na⁺ Uyarısı)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (ABH’de Organ-Bağımsız 1. Tercih Opioid)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Fentanil Protokolü (ABH’de Aktif Metabolitsiz Güvenli Opioid)',
      href: '#tedavi=fentanyl',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (CrCl < 30 Kompleks Nüansı · Yüksek-Akımlı HD & TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (ABH’de Kesin Kontrendikasyon & Üçlü Darbe Uyarısı)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1–138 & Prowle JR, Forni LG, Bell M, et al. (ADQI-24 / POQI-7 Consensus). Postoperative acute kidney injury in adult non-cardiac surgery. Nat Rev Nephrol. 2021;17(9):605–618.',
      type: 'guideline',
      note: 'KDIGO Evre 1–3 tanı kriterleri, perioperatif ABH (PO-AKI) risk azaltımı, OAB ≥ 65–75 hedefi ve KDIGO koruma paketi.',
    },
    {
      citation:
        'Bagshaw SM, Wald R, Adhikari NKJ, et al. (STARRT-AKI Investigators). Timing of Initiation of Renal-Replacement Therapy in Acute Kidney Injury. N Engl J Med. 2020;383(3):240–251.',
      type: 'trial',
      note: 'Kesin AEIOU endikasyonu yokken erken profilaktik RRT’nin 90 günlük mortaliteyi azaltmadığı ve RRT bağımlılığını artırdığını gösteren dönüm noktası RKÇ.',
    },
    {
      citation:
        'Semler MW, et al. (SMART Trial). N Engl J Med. 2018;378(9):829–839 · Meersch M, et al. (PrevAKI). Intensive Care Med. 2017;43(11):1551–1561 · Jaber S, et al. (BICAR-ICU). Lancet. 2018;392(10141):31–40 · Weisbord SD, et al. (PRESERVE). N Engl J Med. 2018;378(7):603–614.',
      type: 'trial',
      note: 'Dengeli kristaloid (SMART), KDIGO paketi (PrevAKI), Evre 2–3 ABH + pH ≤ 7,20’de %4,2 NaHCO₃ (BICAR-ICU) ve kontrast ABH’de NAC/bikarbonatın üstün olmaması (PRESERVE).',
    },
    {
      citation:
        'Chawla LS, Davison DL, Brasha-Mitchell E, et al. Development and standardization of a furosemide stress test with the prediction of severity in acute kidney injury. Crit Care. 2013;17(5):R207 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease.',
      type: 'textbook',
      note: 'Furosemid Stres Testi (1,0–1,5 mg/kg → < 200 mL/2 sa), organ-bağımsız anestezik farmakoloji (Remifentanil, Sisatrakuryum), Sugammadeks CrCl < 30 ve üremik kanamada dDAVP.',
    },
  ],
};
