import { ComorbidityDefinition } from '../../types/comorbidities';

export const primaryHyperaldosteronism: ComorbidityDefinition = {
  id: 'primary-hyperaldosteronism',
  name: 'Primer Hiperaldosteronizm — Conn Sendromu (↓K⁺ Alkaloz · Hiperventilasyon ✕ · “Connshing” Kortizol · Post-Op ↑K⁺ & LVH/AF)',
  englishName: 'Primary Hyperaldosteronism (Conn Syndrome)',
  shortCode: 'Hiperaldosteronizm · Conn',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'renal_elektrolit'],
  aliases: [
    'Primary Hyperaldosteronism',
    'Primary Aldosteronism',
    'Primer Hiperaldosteronizm',
    'Primer Aldosteronizm',
    'Conn Syndrome',
    'Conn Sendromu',
    'Aldosteronoma',
    'Bilateral Adrenal Hiperplazi',
    'Connshing',
    'Spironolakton',
    'Eplerenon',
    'Hipokalemik Hipertansiyon',
    'Adrenalektomi',
  ],
  tags: [
    {
      label: 'Dirençli HT + ↓K⁺ + ↓Mg²⁺ + Metabolik Alkaloz → Pre-Op Spironolakton & K⁺ ≥ 3,5–4,0 (Hiperventilasyon KESİN ✕!)',
      tone: 'rose',
    },
    {
      label: 'Adrenalektomi Sonrası Spironolakton & KCl DERHAL KES! (Baskılı Karşı Bez → Geçici Hipoaldosteronizm / ↑K⁺ & Tip 4 RTA!)',
      tone: 'amber',
    },
    {
      label: '“Connshing” Tuzağı (%10–25 Kortizol Eş-Salınımı!): 1 mg DST Pozitifse Post-Op Akut Adrenal Yetmezlik (HPA Hidrokortizon!)',
      tone: 'indigo',
    },
    {
      label: 'Ağır Hedef Organ Hasarı (LVH · AF · İnme · Maskeli KBH!) · Uzamış NMB (TOF ≥ 0,95) · Laparoskopik Adrenalektomi!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Endocrine Society PA Guideline · Stoelting’s 8e · Miller’s Anesthesia',
  summary:
    'Adrenal korteksten renin-bağımsız aşırı aldosteron salınımıyla (unilateral aldosteronoma [~%35–40] veya bilateral adrenal hiperplazi [~%60]) gelişen primer hiperaldosteronizm (Conn sendromu); dirençli hipertansiyon, ağır LVH/atriyal fibrilasyon, hipokalemi, hipomagnezemi ve metabolik alkaloza yol açar. Anestezi güvenliği; elektif cerrahi öncesi Spironolakton/Eplerenon ile K⁺ (≥ 3,5–4,0) ve KB optimizasyonuna, intraoperatif hiperventilasyon yasağıyla (ani ↓K⁺/TdP!) normokapni ve TOF takibine, %10–25 olguda eşlik eden kortizol salınımının (“Connshing”) taranmasına ve adrenalektomi sonrası Spironolakton/KCl kesilerek postoperatif hiperkalemi/maskeli KBH’nin izlenmesine dayanır.',
  redFlagBanner: {
    title: 'Primer Hiperaldosteronizmde (Conn Sendromu) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Elektif cerrahi öncesi K⁺, Mg²⁺ ve KB optimizasyonu (4–6 hafta Spironolakton / Eplerenon!): Kontrolsüz dirençli hipertansiyon ve derin hipokalemi (K⁺ < 3,0–3,2) ile ameliyata girmek malign aritmi (QTc uzaması/TdP) ve miyokard iskemisi riskini fırlatır — Spironolakton/Eplerenon + tuz kısıtlaması + KCl/Mg²⁺ ile K⁺ ≥ 3,5–4,0 mEq/L, Mg²⁺ ≥ 1,8–2,0 mg/dL ve KB < 150–160/95 sağlanmadan elektif cerrahiye alınmaz! 2) İatrojenik hiperventilasyon KESİN YASAK ve uzamış NMB tuzağı: Hipokalemi + hipomagnezemi + metabolik alkaloz zemininde mekanik ventilasyonla PaCO₂’yi düşürmek pH’ı yükselterek plazma K⁺’unu dakikalar içinde hücre içine sokar ve ani Torsades de Pointes/VF tetikler (bazal normokapni 35–42 mmHg koru, QTc uzatan ajanlardan kaçın!). Ayrıca hipokalemi/alkaloz non-depolarizan kas gevşeticileri belirgin uzatır (kantitatif TOF ≥ 0,95 + Sugammadeks!). 3) Adrenalektomi sonrası Spironolakton ve KCl DERHAL KESİLİR (rebound hiperkalemi!): Unilateral aldosteronoma çıkarıldığında uzun süre baskılanmış olan karşı adrenal bez hemen yeterli aldosteron üretemez — Spironolakton/Eplerenon veya KCl ameliyat sonrası sürdürülürse günler içinde şiddetli hipoaldosteronemik hiperkalemi (Tip 4 RTA!) gelişir! 4) “Connshing” tuzağı (%10–25 kortizol eş-salınımı!): Aldosteron üreten adenomların %10–25’i eş zamanlı otonom kortizol de salgılar — preoperatif 1 mg deksametazon supresyon testi (DST) pozitifse karşı adrenal bezin kortizol üretimi baskılı olduğundan adrenalektomi sonrası beklenmedik akut adrenal yetmezlik gelişebilir (post-op HPA Hidrokortizon planla!). 5) Ağır hedef organ hasarı ve maskeli KBH’nin ortaya çıkışı: Aldosteron doğrudan miyokardiyal fibrozis yaptığı için aynı tansiyondaki esansiyel HT’ye göre çok daha fazla LVH, atriyal fibrilasyon (3–4 kat!), KAH ve inme görülür; ayrıca kronik hiperfiltrasyonun maskelediği altta yatan KBH adrenalektomi sonrası kreatinin yükselişiyle ortaya çıkar (NSAİİ ve HES kesin yasak!).',
  },
  cockpitHighlights: [
    {
      label: 'Pre-Op Optimizasyon',
      value: 'Spironolakton · K⁺ ≥ 3,5–4,0',
      detail: '4–6 hf MRA + Mg²⁺ + KCl! Hipokalemik alkalozda hiperventilasyon KESİN ✕ (ani ↓K⁺ / TdP!) · QTc izle!',
      tone: 'rose',
    },
    {
      label: 'Post-Adrenalektomi Tuzağı',
      value: 'Spironolakton & KCl KES!',
      detail: 'Tümör çıkınca baskılı karşı bez geçici hipoaldosteronizm yapar → devam edersen ölümcül ↑K⁺ (Tip 4 RTA)!',
      tone: 'amber',
    },
    {
      label: '“Connshing” (%10–25)',
      value: '1 mg DST Bak → HPA Steroid!',
      detail: 'Kortizol eş-salınımı varsa adrenalektomi sonrası beklenmedik akut adrenal kriz gelişir → Hidrokortizon!',
      tone: 'indigo',
    },
    {
      label: 'Kalp & Maskeli KBH',
      value: 'LVH · AF (3–4×) · NSAİİ ✕',
      detail: 'Doğrudan aldosteron kardiyotoksisitesi! Adrenalektomi sonrası hiperfiltrasyon kalkınca SCr yükselir (NSAİİ ✕)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji & “Aldosteron Kaçışı (Escape)” Fizyolojisi: Sekonder hipertansiyonun en sık nedenidir (dirençli HT’lerin ~%10–20’si!). Başlıca iki formu vardır: bilateral idiyopatik adrenal hiperplazi (~%60 — ömür boyu medikal MRA tedavisi!) ve unilateral aldosteron üreten adenom (~%35–40 — Conn sendromu, küratif laparoskopik/retroperitoneoskopik adrenalektomi!). Aşırı aldosteron distal nefrondan (ENaC) Na⁺ emip K⁺ ve H⁺ atarak hipertansiyon, genişlemiş ekstraselüler hacim, hipokalemi, hipomagnezemi ve metabolik alkaloz oluşturur; ANP artışı ve basınç natriürezi (“aldosteron escape”) nedeniyle belirgin periferik ödem genellikle görülmez.',
    'Klasik Mit Düzeltmesi — Hipokalemi Her Hastada Yoktur!: Eski kitapların aksine primer hiperaldosteronizm hastalarının yalnızca ~%30–40’ında bazal hipokalemi bulunur; ancak hipokalemi varsa (özellikle tiazid/loop diüretik eklenirse!) çok derin olabilir (< 2,5 mEq/L → rabdomiyoliz, kas güçsüzlüğü, nefrojenik DI/poliüri, uzun QTc ve Torsades de Pointes!).',
    'Doğrudan Aldosteron Kardiyorenal Toksisitesi & Maskeli KBH: Mineralokortikoid reseptörlerin miyokard ve damar duvarında kronik uyarılması kan basıncından bağımsız olarak belirgin LVH, miyokardiyal fibrozis, diyastolik disfonksiyon, atriyal fibrilasyon, KAH, inme ve OUA/OSAS sıklığını artırır. Böbrekte ise kronik sodyum yükü ve yüksek intraglomerüler basınç hiperfiltrasyon yaratarak altta yatan nefrosklerozu (KBH) gizler — tümör çıkarıldıktan sonra eGFR’nin %15–25 düşmesi gerçek böbrek fonksiyonunun ortaya çıkışıdır.',
    '“Connshing” (Kortizol Eş-Salınımı) & Postoperatif Hipoaldosteronizm: Aldosteronomaların %10–25’i otonom hafif kortizol de üretir (1 mg DST > 1,8 µg/dL); bu hastalarda postoperatif adrenal yetmezlik ve Cushing benzeri VTE/glisemi riski bulunur. Tersine, aldosteronoma çıkarıldıktan sonra uzun süre baskılanmış karşı adrenal bezin zona glomerulozasının toparlanması haftalar sürebildiğinden geçici hipoaldosteronizm (hiperkalemi + NAGMA + hipotansiyon!) sık görülür.',
  ],
  severityClassification: {
    title: 'Primer Hiperaldosteronizm Klinik Profilleri ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Profil 1 — MRA ile Optimize Bilateral Hiperplazi veya Non-Adrenal Cerrahi',
        criteria:
          'Spironolakton/Eplerenon ile KB < 150/90, K⁺ ≥ 3,5–4,0, Mg²⁺ normal, EKG stabil, aktif kalp yetersizliği yok.',
        anestheticImplication:
          'İLERLENEBİLİR! Non-adrenal cerrahide MRA’yı sürdür (post-op K⁺ izle!), normokapni + TOF ≥ 0,95 koru, NSAİİ/HES ✕.',
      },
      {
        stage: 'Profil 2 — Küratif Unilateral Adrenalektomi (Conn Adenomu — Laparoskopik / Retroperitoneoskopik)',
        criteria:
          'Adrenal venöz örnekleme (AVS) ile lateralize adenom; 4–6 hf Spironolakton hazırlığı tamamlanmış; 1 mg DST bakılmış.',
        anestheticImplication:
          'ARTERİYEL HAT + LATERAL/PRONE POZİSYON + POST-OP MRA/KCl KES! DST pozitifse (“Connshing”) post-op IV Hidrokortizon başla; ilk 1–4 hf K⁺ (↑K⁺!) ve SCr izle!',
      },
      {
        stage: 'Profil 3 — Kontrolsüz Ağır Hipokalemi (K⁺ < 3,0) · QTc > 500 ms · Dirençli HT (≥ 180/110)',
        criteria:
          'Henüz MRA başlanmamış veya derin hipokalemi/hipomagnezemi, sık PVC, metabolik alkaloz, şiddetli hipertansif kriz.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Önce Spironolakton/Eplerenon + IV/PO Mg²⁺ ve KCl + antihipertansif optimizasyonu (K⁺ ≥ 3,5–4,0 & QTc < 470 ms)!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Elektif Cerrahi Öncesi Spironolakton/Eplerenon ile K⁺, Mg²⁺ ve Kan Basıncını Mutlaka Optimize Et',
      content:
        'Derin hipokalemi (K⁺ < 3,0–3,2) ve dirençli hipertansiyonla ameliyata alınan Conn hastasında indüksiyonda malign ventriküler aritmi ve miyokard iskemisi riski çok yüksektir. Elektif cerrahi öncesi Spironolakton (veya Eplerenon/Amilorid) + tuz kısıtlaması + oral KCl/Mg²⁺ ile K⁺ ≥ 3,5–4,0 mEq/L, Mg²⁺ ≥ 1,8–2,0 mg/dL ve KB < 150–160/95 hedeflenir; ayrıca tüm hastalarda preoperatif feokromositoma (metanefrin) ve kortizol eş-salınımı (1 mg DST) mutlaka kontrol edilmiş olmalıdır!',
    },
    {
      number: 2,
      title: 'İntraoperatif Hiperventilasyonu ve QTc Uzatan Ajanları Yasakla; Kantitatif TOF ≥ 0,95 Doğrula',
      content:
        'Kronik metabolik alkaloz + sınırda K⁺/Mg²⁺ zemininde mekanik ventilasyonla PaCO₂’yi < 32–35 mmHg’ye düşürmek akut alkalemi oluşturarak K⁺’u hızla hücre içine sokar ve ani Torsades de Pointes/VF tetikler — bazal normokapni (EtCO₂ 35–42 mmHg) korunur, dekstroz/insülin boluslarından ve QTc uzatan ajanlardan (Ondansetron/Droperidol/Haloperidol/yüksek MAC Sevofluran) kaçınılır. Hipokalemi non-depolarizan kas gevşeticilerin etkisini belirgin uzattığından düşük titre doz + kantitatif TOF ≥ 0,95 + Sugammadeks zorunludur.',
    },
    {
      number: 3,
      title: 'Adrenalektomide Post-Op Spironolakton & KCl’yi Kes; “Connshing” Varsa Hidrokortizon Başla!',
      content:
        'Non-adrenal cerrahilerde hastanın kronik Spironolakton/Eplerenon tedavisi sürdürülürken, küratif UNİLATERAL ADRENALEKTOMİDE ameliyat günü veya bitiminde Spironolakton/Eplerenon, Amilorid ve KCl replasmanı DERHAL KESİLİR (aksi halde baskılı karşı bez nedeniyle şiddetli postoperatif hiperkalemi + Tip 4 RTA gelişir!). Eş zamanlı olarak preoperatif 1 mg DST pozitifse (“Connshing” — %10–25!) karşı adrenal bezin kortizol üretimi baskılı olduğundan postoperatif HPA stres doz IV Hidrokortizon başlanır.',
    },
    {
      number: 4,
      title: 'Laparoskopik / Retroperitoneoskopik Adrenalektomide Pozisyon, CO₂ Basıncı ve Büyük Damar Kanamasını Yönet',
      content:
        'Sağ adrenal bez doğrudan inferior vena kava’ya (IVC), sol adrenal bez sol renal vene komşudur — 2 geniş IV erişim, kan hazırlığı ve invaziv arteriyel kateter (hem dirençli HT/LVH kontrolü hem seri ABG/K⁺ için!) önerilir. Posterior retroperitoneoskopik yaklaşımda prone/jackknife pozisyonda yüksek CO₂ insuflasyon basıncı (20–25 mmHg!) kullanıldığından şiddetli hiperkapni, subkutan amfizem, pnömotoraks/kapnotoraks ve IVC basısına bağlı ani venöz dönüş azalmasına karşı yüksek uyanıklık gerekir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Kalp Hızı (Dirençli HT / LVH / AF)',
      direction: 'avoid_swing',
      target: 'OAB Bazalin ± %15–20 (SKB < 160 mmHg) · KH 60–80 (Taşikardi & AF ✕)',
      rationale:
        'Ağır LVH ve miyokardiyal fibrozis nedeniyle hipertansif pik subendokardiyal iskemi/inme, derin hipotansiyon ise maskeli KBH’de ABH yapar.',
    },
    {
      parameter: 'Serum K⁺, Mg²⁺ & Asit-Baz Dengesi (Aritmi & NMB Koruması)',
      direction: 'stable',
      target: 'Pre/İntra-Op K⁺ ≥ 3,5–4,0 · Mg²⁺ ≥ 1,8 · Normokapni (EtCO₂ 35–42 mmHg)',
      rationale:
        'Hiperventilasyon ve hipokalemi TdP/VF ve uzamış nöromusküler blok tetikler; post-adrenalektomide ise hiperkalemi izlenir!',
    },
    {
      parameter: 'Sıvı & Renal Koruma (Maskeli KBH / Hiperfiltrasyon)',
      direction: 'stable',
      target: 'Dengeli Kristaloid (Aşırı Tuzsuz/K⁺ Kontrollü) · NSAİİ & HES KESİN ✕!',
      rationale:
        'Geniş ekstraselüler hacim/LVH nedeniyle fazla sıvı ödem yapar; adrenalektomi sonrası maskeli KBH açığa çıktığında NSAİİ akut ABH tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İatrojenik Hiperventilasyon, Tiazid / Kıvrım Diüretikler (Pre-Op) & Dekstroz / İnsülin Bolusları',
        detail:
          'Hepsi serum K⁺ düzeyini hızla düşürerek kronik hipokalemik alkaloz zemininde ani Torsades de Pointes/VF tetikler.',
        alternative: 'Normokapnik ventilasyon, Spironolakton/Eplerenon (MRA) ve dekstrozsuz dengeli/klorürlü kristaloidler.',
      },
      {
        agent: 'Adrenalektomi Sonrası Spironolakton / Eplerenon / KCl’nin Sürdürülmesi & NSAİİ / HES',
        detail:
          'Tümör çıkarıldıktan sonra MRA/KCl devamı ölümcül postoperatif hiperkalemi (hipoaldosteronizm) yapar; NSAİİ maskeli KBH’de ABH ve dirençli HT’yi alevlendirir.',
        alternative: 'Adrenalektomide MRA ve KCl’yi derhal kes (seri K⁺ izle!), analjezide Parasetamol + rejyonal blok/Fentanil seç.',
      },
      {
        agent: 'QTc Uzatan Ajanlar (Hipokalemide Ondansetron, Droperidol, Haloperidol) & Ağır Hipokalemide Süksinilkolin',
        detail:
          'Uzamış QTc zemininde polimorfik VT riskini artırır; Süksinilkolin kronik hipokalemide aritmi tetikleyebilir.',
        alternative: 'Propofol TIVA + Remifentanil, Roküronyum/Sisatrakuryum + kantitatif TOF ≥ 0,95.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Veküronyum, Sisatrakuryum) & Yüksek MAC Sevofluran',
        detail:
          'Hipokalemi ve hipomagnezemi nöromusküler bloğu belirgin uzatır; yüksek MAC Sevofluran hipokalemide QTc’yi uzatabilir.',
        alternative: 'Düşük titre NMB + kantitatif TOF ≥ 0,95 + Sugammadeks; uzun QTc’de Propofol TIVA.',
      },
      {
        agent: 'Etomidat (Adrenalektomi / Connshing Şüphesinde)',
        detail:
          'Adrenal steroidogenezi 24–72 saat baskılayarak postoperatif kortizol değerlendirmesini ve Connshing hastasında adrenal krizi karmaşıklaştırır.',
        alternative: 'Propofol + Remifentanil/Fentanil indüksiyonu.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil / Fentanil + Sevofluran (veya TIVA) + Roküronyum / Sugammadeks',
        detail:
          'Pürüzsüz hemodinamik kontrol, QTc güvenliği ve garantili kas gücü dönüşü sağlar.',
      },
      {
        agent: 'Esmolol / Nikardipin (İntraop Dirençli HT Kontrolü) + IV MgSO₄ (Gerekirse Aritmi Koruması)',
        detail:
          'Laringoskopi ve pnömoperitonyum sırasındaki hipertansif pikleri LVH/AF hastasında güvenle bastırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Mineralokortikoid Reseptör Antagonistleri (Spironolakton, Eplerenon) & Oral KCl',
        action: 'individualize',
        actionLabel: 'Non-Adrenal Cerrahide DEVAM · Küratif ADRENALEKTOMİDE Ameliyat Günü/Sonrası DERHAL KES!',
        timing: 'Adrenalektomide ameliyat sabahına kadar optimize eder, tümör çıkınca hemen kesilir (post-op hiperkalemi koruması!)',
        rationale:
          'Baskılı karşı adrenal bez nedeniyle adrenalektomi sonrası geçici hipoaldosteronizm ve ani hiperkalemi gelişir.',
      },
      {
        drugClass: 'Diğer Antihipertansifler (KKB, β-Bloker, Klonidin, ACEi/ARB)',
        action: 'individualize',
        actionLabel: 'β-Bloker / KKB / Klonidin Devam · Adrenalektomi Sonrası Dozları Yeniden Titre Et!',
        timing: 'ACEi/ARB majör cerrahi sabahı değerlendirilir; adrenalektomi sonrası KB belirgin düşebileceğinden antihipertansifler azaltılır',
        rationale:
          'Rebound HT/AF’yi önlerken postoperatif hipotansiyon ve hiperkalemi (ACEi/ARB!) riskini dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Şiddetli Hipokalemi (K⁺ < 3,0–3,2 mEq/L), Uzamış QTc (> 500 ms) / Sık PVC, Kontrolsüz Şiddetli HT (≥ 180/110) veya Dışlanmamış Feokromositoma / Kortizol Eş-Salınımı',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce MRA + K⁺ / Mg²⁺ & KB Optimizasyonu',
      detail:
        '4–6 haftalık Spironolakton/Eplerenon + K⁺/Mg²⁺ düzeltmesi ve KB kontrolü sağlanmadan elektif adrenalektomi veya majör cerrahi yapılmaz.',
    },
    {
      condition: 'MRA ile Optimize Conn Sendromu (K⁺ ≥ 3,5–4,0 · Mg²⁺ ≥ 1,8 · KB < 150–160/95 · DST & Metanefrin Sonuçları Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Normokapni · TOF ≥ 0,95 · Post-Op MRA Kes & K⁺/Kortizol İzle)',
      detail:
        'Elektrolit, ritim ve adrenalektomi sonrası hiperkalemi/kortizol planıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hedef Organ & Eş-Salınım Taraması: Dirençli HT süresi, çarpıntı/AF, efor dispnesi/LVH/KAH, inme öyküsü, OUA/OSAS bulguları, kas güçsüzlüğü/kramp/poliüri (hipokalemi!), 1 mg DST sonucu (“Connshing” kortizol eş-salınımı!) ve feokromositoma dışlaması (metanefrinler!) mutlaka teyit edilir.',
      ],
      diagnosticsAndLabs: [
        'Ameliyat Sabahı Taze Panel: K⁺, Mg²⁺, Na⁺, HCO₃⁻/venöz kan gazı (metabolik alkaloz!), kreatinin/eGFR (bazal hiperfiltrasyon — post-op karşılaştırma için!), KŞ, tam kan, 12-derivasyon EKG (LVH, AF, U dalgası, QTc ölçümü!). Dirençli HT/AF/dispne veya uzun süreli Conn hastasında TTE (LVH, diyastolik fonksiyon, EF!) ve adrenalektomide cross-match + BT/AVS raporu incelenir.',
      ],
      optimizationAndConsults: [
        'K⁺ ≥ 3,5–4,0 ve Mg²⁺ ≥ 1,8–2,0 doğrulanır; küratif adrenalektomide endokrinoloji/cerrahi ile post-op Spironolakton/KCl kesim emri ve (1 mg DST pozitifse!) HPA Hidrokortizon planı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kontrollü Genel Anestezi (Adrenalektomide Standart): Propofol + Remifentanil/Fentanil + Sevofluran (uzun QTc varsa Propofol TIVA!) + düşük titre Roküronyum/Sisatrakuryum kullanılır.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter (Adrenalektomi & Majör Cerrahi — Dirençli HT + Seri ABG/K⁺!), 5-Derivasyon EKG (QTc/ST/AF!), Kantitatif TOF ve Adrenalektomide 2 Geniş IV Erişim (IVC/Renal Ven Kanama Hazırlığı!).',
      ],
      airwayManagement: [
        'Ağrısız/Hipertansiyonsuz Entübasyon & OUA Hazırlığı: Laringoskopi yanıtı Remifentanil/Lidokain/Esmolol ile bastırılır; ağır hipokalemide Süksinilkolinden kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Dirençli HT & Pnömoperitonyum Kontrolü: CO₂ insuflasyonu ve adrenal manipülasyonda SKB pikleri Nikardipin/Esmolol ile bastırılır (beklenmedik > 220 mmHg fırtınada dışlanmamış feokromositomayı hatırla!); intraoperatif seri ABG ile K⁺ ve pH izlenir.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni (Hiperventilasyon ✕!) & Pozisyon Güvenliği: Standart laparoskopide bazal EtCO₂ 35–42 mmHg korunur; posterior retroperitoneoskopik (prone/jackknife) adrenalektomide ise yüksek CO₂ basıncına (20–25 mmHg) bağlı ani hiperkapni, kapnotoraks ve IVC kompresyonu yakından izlenir. Dengeli/klorürlü kristaloid (alkalozu ve ödemi artırmadan!) verilir.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Sakin Ekstübasyon: Sugammadeks ile tam kas gücü dönüşü doğrulanıp hipertansif pik olmadan yumuşak ekstübasyon yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Post-Adrenalektomi 3’lü İzlem (Hiperkalemi · Maskeli KBH · Connshing Adrenal Kriz!): Spironolakton/Eplerenon/KCl’nin kesildiği doğrulanır; post-op 1. gün ve ilk 1–4 haftada serum K⁺ (↑K⁺ / hipoaldosteronizm!), kreatinin/eGFR (hiperfiltrasyonun kalkmasıyla SCr artışı!), KB (antihipertansif ihtiyacı hızla azalabilir!) ve 1 mg DST pozitif olanlarda sabah kortizolü/hipotansiyon izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz Multimodal Analjezi: Postoperatif dönemde maskeli KBH’nin açığa çıkması ve hipoaldosteronizm hiperkalemisi riski nedeniyle NSAİİ’lerden kesinlikle kaçınılır — Parasetamol, USG kılavuzlu TAP/QLB/ESP bloğu ve titre Fentanil/Oksikodon kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Hipoaldosteronizm (Fludrokortizon İhtiyacı!) & KB Kür Oranı: Adrenalektomi sonrası hastaların ~%5–15’inde birkaç hafta süren belirgin hiperkalemi (K⁺ > 5,5) + hafif hipotansiyon/asidoz gelişir (geçici düşük doz oral Fludrokortizon 0,05–0,1 mg/gün + tuz desteği gerekebilir!); kronik HT’si olanların bir kısmında antihipertansifler azalsa da tamamen kesilemeyebilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'conn-syndrome-clinical-pearls',
      title: 'Conn Sendromunda 4 Kritik Ameliyathane İncisi (Hiperventilasyon · Post-Op ↑K⁺ · Connshing · Maskeli KBH)',
      badge: 'Endokrin & KVS',
      tone: 'indigo',
      items: [
        '1. “Adrenalektomi Bittikten Sonra Neden K⁺ 6,1 Oldu?”: Unilateral aldosteronoma çıkarıldığında baskılanmış karşı bez haftalarca yeterli aldosteron salgılayamaz — Spironolakton, Eplerenon, KCl ve ACEi/ARB/NSAİİ’yi ameliyatta DERHAL kes!',
        '2. “Connshing Sendromu” (%10–25): Aldosteronoma sanılan her 4–5 tümörden 1’i aynı zamanda kortizol de salgılar (1 mg DST > 1,8) — bunu bilmeden ameliyat edilen hastada post-op 24. saatte açıklanamayan refrakter şok = akut adrenal kriz (IV Hidrokortizon 100 mg)!',
        '3. Hiperfiltrasyon Maskesi Kalkıyor: Adrenalektomi sonrası kreatininin 0,9’dan 1,4’e çıkması genellikle cerrahi komplikasyon değil, yıllarca aldosteron hiperfiltrasyonunun gizlediği gerçek KBH’nin ortaya çıkmasıdır — bu yüzden NSAİİ ve nefrotoksiklerden kesin kaçın!',
        '4. Hipokalemide Hiperventilasyon Yasağı: Ameliyat öncesi K⁺ 3,3 ve HCO₃⁻ 31 olan bir Conn hastasında EtCO₂’yi 28 mmHg’ye düşürmek saniyeler içinde K⁺’u < 2,7’ye indirip Torsades de Pointes tetikleyebilir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Hipokalemik Torsades de Pointes (TdP) veya Post-Adrenalektomi Akut Adrenal Kriz (“Connshing”) / Hiperkalemi',
    subtitle: 'İlk 60 Saniyede IV MgSO₄ + Normokapni veya IV Hidrokortizon 100 mg Kurtarma',
    triggers: [
      'Optimize edilmemiş hipokalemi + hipomagnezemi + hiperventilasyon veya QTc uzatan ilaçla polimorfik VT (TdP)',
      'Kortizol eş-salınımlı (“Connshing”) adenom rezeksiyonu sonrası baskılı karşı bezle akut adrenal şok',
      'Adrenalektomi sonrası MRA/KCl’nin kesilmemesiyle gelişen hipoaldosteronemik hiperkalemi (K⁺ > 6,0)',
    ],
    recognition: [
      'TORSADES DE POINTES: Uzamış QTc sonrası R-on-T ekstrasistol ve dönen eksenli polimorfik VT.',
      'CONNSHİNG ADRENAL KRİZİ: Adrenalektomi sonrası sıvı/vazopresöre dirençli şok, ateş, bulantı, hipoglisemi ve hiponatremi.',
      'POST-OP HİPOALDOSTERONİZM ↑K⁺: Ameliyat sonrası günler içinde K⁺ > 5,5–6,0 + NAGMA (Tip 4 RTA).',
    ],
    immediateSteps: [
      '1. TORSADES DE POINTES (TdP) İSE: İnstabil/nabızsızsa DERHAL defibrilasyon! Eş zamanlı 1. basamak tedavi IV Magnezyum Sülfat 2 g (1–2 dk’da → infüzyon), hiperventilasyonu derhal durdur (normokapni!), QTc uzatan ajanları kes ve santral hattan kontrollü IV KCl başlat!',
      '2. POST-OP “CONNSHİNG” ADRENAL KRİZİNDE: Derhal IV Hidrokortizon 100 mg bolus (ardından 50 mg/6 sa) + dengeli kristaloid/%0,9 SF bolusu + hipoglisemi varsa IV Dekstroz ve geçici Noradrenalin uygula!',
      '3. POST-OP HİPOALDOSTERONİZM HİPERKALEMİSİNDE: Tüm MRA (Spironolakton/Eplerenon), KCl, ACEi/ARB ve NSAİİ’leri derhal kes; K⁺ ≥ 6,0/EKG değişikliğinde acil hiperkalemi protokolü (IV Kalsiyum + İnsülin/Dekstroz + Furosemid) ve dirençli hipoaldosteronizmde geçici oral Fludrokortizon (0,05–0,1 mg/gün) başla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / Torsades de Pointes Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op 4–6 haftalık Spironolakton/Eplerenon ile K⁺ ≥ 3,5–4,0, Mg²⁺ ≥ 1,8 ve KB < 150–160/95 optimize edildi; EKG QTc/LVH/AF doğrulandı',
    '1 mg deksametazon supresyon testi (“Connshing” kortizol eş-salınımı!) ve feokromositoma dışlaması (metanefrin) kontrol edildi',
    'İntraoperatif hiperventilasyon, QTc uzatan ajanlar ve NSAİİ/HES kesinlikle yasaklandı; kantitatif TOF ≥ 0,95 + Sugammadeks hazırlandı',
    'Adrenalektomi için invaziv arteriyel kateter, 2 geniş IV erişim ve lateral/prone pozisyon + CO₂ basınç (kapnotoraks/IVC!) izlemi sağlandı',
    'Küratif adrenalektomi bitiminde Spironolakton/Eplerenon ve KCl’nin DERHAL kesilmesi, post-op K⁺/SCr ve (DST+ ise) HPA Hidrokortizon planı order edildi',
  ],
  contextualLinks: [
    {
      label: 'Cushing Sendromu (“Connshing” Kortizol Eş-Salınımı · VTE & Adrenalektomi HPA Planı)',
      href: '#arac=comorbidities&sub=cushing-syndrome',
      badge: 'Endokrin',
    },
    {
      label: 'Feokromositoma & Paraganglioma (Adrenal Kitlede Zorunlu Pre-Op Metanefrin Dışlaması)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Hipertansiyon (Dirençli HT · LVH & Perioperatif Antihipertansif Yönetimi)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'KVS',
    },
    {
      label: 'Atriyal Fibrilasyon (Aldosteron Fibrozisine Bağlı 3–4× Artmış AF Riski)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'KVS',
    },
    {
      label: 'Hipokalemi (Pre-Op Conn Hipokalemisi · QTc/TdP & Hiperventilasyon Yasağı)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiperkalemi (Post-Adrenalektomi Hipoaldosteronizm & Tip 4 RTA Yönetimi)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Metabolik Alkaloz (Conn Klor-Dirençli Alkaloz & Asit-Baz Dengesi)',
      href: '#arac=comorbidities&sub=metabolic-alkalosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Malign Aritmiler / Torsades de Pointes Acil Protokolü',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Acil Protokolü (“Connshing” Rezeksiyon Sonrası HPA Şok Kurtarma)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Yetmezlik, Addison & HPA Stres Steroidi (Post-Adrenalektomi HPA & Hipoaldosteronizm)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Hipokalemi / TdP 1. Basamak Koruması)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Adrenalektomide Dirençli HT & Pnömoperitonyum KB Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (“Connshing” Eş-Salınımda Post-Op HPA Desteği)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Funder JW, Carey RM, Mantero F, et al. The Management of Primary Aldosteronism: Case Detection, Diagnosis, and Treatment: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(5):1889–1916 & Arlt W et al. Steroid Metabolomics & Cortisol Co-Secretion (“Connshing”). JCI Insight. 2017.',
      type: 'guideline',
      note: 'Preoperatif MRA optimizasyonu, kortizol eş-salınımı (1 mg DST / Connshing), post-adrenalektomi MRA/KCl kesimi, geçici hipoaldosteronizm hiperkalemisi ve maskeli KBH.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Primary Hyperaldosteronism (Conn Syndrome).',
      type: 'textbook',
      note: 'Hipokalemik metabolik alkalozda hiperventilasyon yasağı, QTc/TdP koruması, uzamış NMB (TOF), aldosteron kardiyotoksisitesi (LVH/AF) ve laparoskopik/retroperitoneoskopik adrenalektomi anestezisi.',
    },
  ],
};
