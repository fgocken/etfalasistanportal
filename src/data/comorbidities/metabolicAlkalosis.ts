import { ComorbidityDefinition } from '../../types/comorbidities';

export const metabolicAlkalosis: ComorbidityDefinition = {
  id: 'metabolic-alkalosis',
  name: 'Metabolik Alkaloz (Klor-Duyarlı / Dirençli, Pilor Stenozu, Sitrat Alkalozu & Hipoventilasyon)',
  englishName: 'Metabolic Alkalosis',
  shortCode: 'Met. Alkaloz · İdrar Cl⁻',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'hepatobilier_gis'],
  aliases: [
    'Metabolic Alkalosis',
    'Metabolik Alkaloz',
    'Hipokloremik Alkaloz',
    'Hipokalemik Alkaloz',
    'Klor-Duyarlı Alkaloz',
    'Klor-Dirençli Alkaloz',
    'İdrar Klorür',
    'Pilor Stenozu',
    'NG Drenaj Alkalozu',
    'Post-Hiperkapnik Alkaloz',
    'Sitrat Alkalozu',
    'Asetazolamid',
    'Kontraksiyon Alkalozu',
    'Hiperaldosteronizm',
    'Bartter',
    'Gitelman',
  ],
  tags: [
    {
      label: 'İdrar Cl⁻ < 20 (Klor-Duyarlı: Kusma/NG/Pilor) → %0,9 NaCl + KCl · ≥ 20 (Klor-Dirençli: Aldosteron/Aktif Diüretik)',
      tone: 'rose',
    },
    {
      label: 'pH > 7,55 Yüksek Mortalite: ODC Sola Kayar (Doku Hipoksisi!) · ↓K⁺ & ↓iCa²⁺ (Torsades · Tetani · Laringospazm)',
      tone: 'amber',
    },
    {
      label: 'Kompansatuvar Hipoventilasyon: Ekstübasyon Sonrası Apne / Hiperkapni · İntraop Hiperventilasyon YASAK!',
      tone: 'indigo',
    },
    {
      label: 'Masif Transfüzyon Geç Sitrat Alkalozu · Ödemli/KKY’de Asetazolamid · Pilor Stenozunda Önce Resüsitasyon & RSI!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Rose & Post · Emmett CJASN 2020 · Marino ICU · Stoelting’s 8e',
  summary:
    'Primer plazma HCO₃⁻ artışı ve pH > 7,45 ile tanımlanan metabolik alkaloz, hastanede yatan ve cerrahi hastalarda en sık görülen asit-baz bozukluklarındandır; pH > 7,55 üzerine çıktığında oksihemoglobin eğrisinin sola kaymasıyla doku hipoksisi, serebral/koroner vazokonstriksiyon, hipokalemi ve iyonize hipokalsemi üzerinden Torsades de Pointes/tetani/laringospazm ve ekstübasyon sonrası ağır hipoventilasyon yaratır. Anestezi güvenliği; spot İdrar Cl⁻ (< 20 klor-duyarlı vs ≥ 20 klor-dirençli) ile nedene yönelik tedaviye (%0,9 NaCl + KCl), ağır alkaloza bağlı elektif/pilor stenozu olgularının önce resüsite edilmesine, intraoperatif hiperventilasyon yasağına ve K⁺/iCa²⁺/Mg²⁺ düzeltmesine dayanır.',
  redFlagBanner: {
    title: 'Metabolik Alkalozda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İdrar Cl⁻ ile 2 gruba ayır ve klor olmadan alkalozun düzelmeyeceğini unutma: Spot İdrar Cl⁻ < 20 mEq/L (klor-duyarlı — kusma, NG drenaj, pilor stenozu, eski diüretik, post-hiperkapnik alkaloz) böbreğin klor açığı nedeniyle HCO₃⁻’yı atamamasıdır; tedavisi mutlaka %0,9 NaCl + KCl’dir (Ringer Laktat düşük Cl⁻ ve laktat→HCO₃⁻ dönüşümü nedeniyle alkalozu KÖTÜLEŞTİRİR!). Spot İdrar Cl⁻ ≥ 20 mEq/L ise klor-dirençlidir (primer hiperaldosteronizm, Cushing, aktif diüretik, Bartter/Gitelman, ağır K⁺ < 2,0). 2) pH > 7,55 tehlikesi (ODC sola kayması · ↓K⁺ · ↓iCa²⁺): Ağır alkalemi hemoglobinin oksijene afinitesini artırarak dokuya O₂ salınımını bozar (sola kayma), serebral ve koroner vazokonstriksiyon yapar, potasyumu hücre içine iter ve her +0,1 pH artışında iCa²⁺’yı ~0,04–0,05 mmol/L düşürerek Torsades de Pointes, tetani, nöbet ve ekstübasyon laringospazmı tetikler. 3) İntraoperatif hiperventilasyon YASAK — ekstübasyon sonrası apne riski: Metabolik alkalozlu hastada kazara hiperventilasyon (PaCO₂ < 35 mmHg) pH’yı aniden > 7,60’a fırlatıp malign aritmi ve nöbet başlatır! Buna karşın spontan soluyan hastada kompansatuvar hipoventilasyon (beklenen PaCO₂ ≈ 40 + 0,7 × [HCO₃⁻ − 24]) ve opioid duyarlılığı ekstübasyon sonrası derin hipoksemi/apne yapar — normokapni/hafif bazal hiperkapni korunur ve ekstübasyon sonrası yakın SpO₂/EtCO₂ izlemi şarttır. 4) Pilor stenozu ve GİS obstrüksiyonu tıbbi acildir, cerrahi acil değil: Bebekte veya erişkinde kusma/pilor stenozuna bağlı ağır hipokloremik hipokalemik metabolik alkalozda (pH > 7,50, Cl⁻ < 90, K⁺ < 3,0) ameliyat ASLA acil değildir — önce %0,9 NaCl + KCl ile Cl⁻ ≥ 100, HCO₃⁻ < 28–30 ve K⁺ ≥ 3,5 sağlanır; ameliyatta ise mide dekompresyonu + modifiye RSI uygulanır. 5) Ödemli hastada Asetazolamid ve geç masif transfüzyon sitrat alkalozu: %0,9 SF verilemeyen hipervolemik/KKY veya post-hiperkapnik KOAH hastasında Asetazolamid (250–500 mg IV/PO) renal bikarbonat atılımını sağlar (K⁺’yı düşürür, izle!). Masif transfüzyon veya RCA-CRRT’den 24–72 saat sonra karaciğerin sitratı bikarbonata çevirmesiyle gelişen geç metabolik alkaloz unutulmamalıdır.',
  },
  cockpitHighlights: [
    {
      label: 'İdrar Cl⁻ Ayrımı',
      value: '< 20 SF + KCl · ≥ 20 Dirençli',
      detail: 'İdrar Cl⁻ < 20 (Kusma/NG/Pilor/Post-hiperkapni): %0,9 NaCl + KCl şart! Ringer Laktat ✕ (laktat → HCO₃⁻!)',
      tone: 'rose',
    },
    {
      label: 'pH > 7,55 Üçlü Tehlike',
      value: 'ODC Sola · ↓K⁺ · ↓iCa²⁺',
      detail: 'Doku hipoksisi + koroner/serebral vazokonstriksiyon + Torsades + tetani/laringospazm! +0,1 pH = −0,04–0,05 iCa²⁺',
      tone: 'amber',
    },
    {
      label: 'Ventilasyon İkilemi',
      value: 'Hiperventilasyon ✕ · Post-Op Apne',
      detail: 'İntraop hiperventilasyon pH’yı > 7,60’a fırlatır! Kompansatuvar PaCO₂’yi koru · Ekstübasyon sonrası hipoventilasyon!',
      tone: 'indigo',
    },
    {
      label: 'Pilor Stenozu & Ödemli Hasta',
      value: 'Önce Resüsite · Asetazolamid',
      detail: 'Pilor stenozu cerrahi acil değil (önce Cl⁻/K⁺/volüm + RSI!) · KKY/KOAH’ta Asetazolamid 250–500 mg IV (↓K⁺ izle!)',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Oluşum (Generation) vs Süreğenlik (Maintenance) — Klorür Neden Kilit Taşıdır?: Sağlıklı bir böbrek fazla bikarbonatı hızla atabildiğinden, kalıcı metabolik alkaloz için hem bir başlatıcı mekanizma (mide HCl kaybı, diüretik, sitrat/bikarbonat yükü, mineralokortikoid fazlalığı) hem de böbreğin bikarbonatı atmasını engelleyen bir sürdürücü faktör (klorür eksikliği, hipovolemi/azalmış GFR, hipokalemi veya yüksek aldosteron) gereklidir. Klor-duyarlı alkalozda (İdrar Cl⁻ < 20 mEq/L) böbrekteki pendrin (Cl⁻/HCO₃⁻ değiştiricisi) klor olmadan bikarbonat salgılayamadığı için yalnızca %0,9 NaCl + KCl verilmesiyle alkaloz kırılır.',
    'Oksihemoglobin Eğrisinin Sola Kayması, Vazokonstriksiyon & Elektrolit Çöküşü: Alkalemi hemoglobinin oksijene bağlanma afinitesini artırır (ODC sola kayar → P50 düşer), dolayısıyla normal SpO₂ değerine rağmen dokulara oksijen salınımı azalır; eşlik eden serebral ve koroner arteriyoler vazokonstriksiyon miyokard/serebral iskemi riskini yükseltir. Aynı anda H⁺–K⁺ değişimiyle K⁺ hücre içine girer, H⁺ albüminden ayrılıp yerine Ca²⁺ bağlandığı için iCa²⁺ düşer (+0,1 pH = −0,04–0,05 mmol/L) ve hipofosfatemi derinleşir — sonuçta refrakter ventriküler aritmi (Torsades), nöbet, tetani ve ekstübasyon laringospazmı gelişir.',
    'Kompansatuvar Hipoventilasyon & Post-Hiperkapnik Alkaloz: Metabolik alkaloza beklenen solunum yanıtı hipoventilasyondur (beklenen PaCO₂ ≈ 40 + 0,7 × [HCO₃⁻ − 24], genellikle 50–55 mmHg ile sınırlı). Bu durum özellikle opioid ve rezidüel anestezik alan postoperatif hastada ve bebek pilor stenozunda derin apne ve hipoksemi eğilimi yaratır. KOAH/OHS gibi kronik hiperkapnik hastada mekanik ventilasyonla PaCO₂ hızla 40 mmHg’ye düşürülürse, böbreğin önceden tuttuğu yüksek HCO₃⁻ geride kalarak ağır "post-hiperkapnik metabolik alkaloz" (nöbet, aritmi ve ventilatörden ayrılamama!) oluşturur.',
    'Geç Masif Transfüzyon / RCA-CRRT Sitrat Alkalozu & Pilor Stenozu: Masif kan transfüzyonu veya sitratlı CRRT (RCA-CRRT) sırasında verilen her 1 mmol sitrat, karaciğer perfüzyonu düzeldiğinde 24–72 saat içinde 3 mmol HCO₃⁻’ya metabolize olur ve geç başlangıçlı metabolik alkaloz yaratır. İnfantil hipertrofik pilor stenozu veya erişkin gastrik çıkış obstrüksiyonunda ise inatçı kusma ağır hipovolemi, hipokloremik hipokalemik metabolik alkaloz ve dolu mide aspirasyon riski oluşturur — cerrahi mutlaka biyokimyasal resüsitasyon sonrasına bırakılır.',
  ],
  severityClassification: {
    title: 'Metabolik Alkaloz Şiddeti, İdrar Cl⁻ Profili ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif (pH 7,46–7,50 · HCO₃⁻ 27–31 mEq/L)',
        criteria:
          'Çoğunlukla asemptomatik; hafif diüretik kullanımı, hafif NG drenajı veya geç transfüzyon sitrat metabolizması.',
        anestheticImplication:
          'K⁺ VE iCa²⁺ NORMAL İSE İLERLENEBİLİR. Elektif cerrahide K⁺ ≥ 3,5 ve iCa²⁺ ≥ 1,0 doğrulanır, intraoperatif hiperventilasyondan ve Ringer Laktattan kaçınılır.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (pH 7,51–7,54 · HCO₃⁻ 32–39 mEq/L)',
        criteria:
          'Eşlik eden hipokalemi, hipokalsemi, hipokloremi, hipoventilasyon (PaCO₂ 45–52 mmHg), pilor stenozu/GİS kaybı veya diüretik yükü.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! İdrar Cl⁻ < 20 ise %0,9 NaCl + KCl (ödemlide Asetazolamid), ≥ 20 ise altta yatan endokrin/diüretik neden düzeltilerek pH < 7,50 ve K⁺ ≥ 3,5 hedeflenir.',
      },
      {
        stage: 'Evre 3 — Şiddetli / Yüksek Mortalite (pH ≥ 7,55 · HCO₃⁻ ≥ 40 mEq/L)',
        criteria:
          'Yüksek mortalite (pH > 7,55–7,60’ta %45–80!), tetani, nöbet, deliryum, Torsades de Pointes, belirgin hipoksemi/hiperkapni.',
        anestheticImplication:
          'ELEKTİF CERRAHİ KESİN KONTRENDİKE! Sürekli EKG, %0,9 NaCl + KCl + Mg²⁺, hipervolemik/anürik refrakter krizde Asetazolamid veya düşük bikarbonatlı HD/CRRT (nadir santral 0,1 N HCl).',
      },
      {
        stage: 'Evre 4 — Pilor Stenozu / Gastrik Çıkış Obstrüksiyonu & Post-Hiperkapnik KOAH',
        criteria:
          'İnatçı kusma + hipokloremik hipokalemik alkaloz + dolu mide VEYA KOAH’ta hızlı mekanik ventilasyon sonrası pH > 7,50 + weaning başarısızlığı.',
        anestheticImplication:
          'PİLOR STENOZU TIBBİ ACİLDİR (Önce Cl⁻ ≥ 100, HCO₃⁻ < 28–30, K⁺ ≥ 3,5 + NG dekompresyon + RSI!). KOAH’ta dakika ventilasyonunu azaltarak bazal PaCO₂’ye dön + Asetazolamid değerlendir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Spot İdrar Cl⁻ (< 20 vs ≥ 20 mEq/L) ile Tedaviyi Seç — Klor-Duyarlıda %0,9 NaCl + KCl Şart!',
      content:
        'Kusma, NG drenaj, pilor stenozu, eski diüretik ve post-hiperkapnik alkalozda spot İdrar Cl⁻ < 20 mEq/L’dir (klor-duyarlı). Bu hastada böbrek klorür olmadan HCO₃⁻ atamaz — tedavisi mutlaka %0,9 NaCl + KCl (+ gerekirse MgSO₄) ve devam eden mide asit kaybını azaltmak için IV PPI’dır (Pantoprazol/Esomeprazol). Ringer Laktat düşük klorürü (109 mEq/L) ve karaciğerde HCO₃⁻’ya dönüşen laktatı nedeniyle metabolik alkalozu KÖTÜLEŞTİRİR! İdrar Cl⁻ ≥ 20 mEq/L ise (klor-dirençli) primer hiperaldosteronizm/Cushing (spironolakton/eplerenon!), aktif diüretik, Bartter/Gitelman veya ağır K⁺ < 2,0 araştırılır.',
    },
    {
      number: 2,
      title: 'İntraoperatif Hiperventilasyondan Kesinlikle Kaçın; Kompansatuvar PaCO₂’yi Koru!',
      content:
        'Metabolik alkalozlu hastada entübasyon sonrası rutin hızlı ventilasyonla PaCO₂’yi 30–35 mmHg’ye düşürmek, kompanse pH 7,48’i saniyeler-dakikalar içinde pH > 7,60’a fırlatarak akut hipokalemi, iyonize hipokalsemi, koroner/serebral vazokonstriksiyon, nöbet ve Torsades de Pointes tetikler! Mekanik ventilasyonda hastanın bazal kompansatuvar PaCO₂’si (genellikle 42–48 mmHg; kronik KOAH’ta bazal yüksek değer!) korunur ve 30–60 dk içinde AKG pH doğrulanır.',
    },
    {
      number: 3,
      title: 'Pilor Stenozu ve Gastrik Çıkış Obstrüksiyonu Cerrahi Acil Değildir: Önce Resüsite Et!',
      content:
        'İnfantil pilor stenozu veya erişkin gastrik çıkış obstrüksiyonunda ağır hipokloremik hipokalemik alkaloz (Cl⁻ < 90, HCO₃⁻ > 32, K⁺ < 3,0) varken hasta acilen ameliyata alınırsa indüksiyon şoku, malign aritmi ve postoperatif apne gelişir! Cerrahi ertelenip 24–48 saat içinde %0,9 NaCl + KCl ile Cl⁻ ≥ 100 mEq/L, HCO₃⁻ < 28–30 mEq/L, K⁺ ≥ 3,5 mEq/L ve yeterli idrar çıkışı sağlandıktan sonra ameliyata alınır; indüksiyon öncesi NG ile mide kapsamlıca boşaltılır ve modifiye RSI uygulanır.',
    },
    {
      number: 4,
      title: 'Ödemli / KKY / Post-Hiperkapnik Hastada Asetazolamid; Refrakter Krizde Diyaliz',
      content:
        'Kalp yetersizliği, siroz veya ağır ödem nedeniyle %0,9 NaCl yüklenemeyen (veya KOAH’ta post-hiperkapnik alkaloz yüzünden ventilatörden ayrılamayan) hastada karbonik anhidraz inhibitörü Asetazolamid (250–500 mg IV/PO, 1–2 doz) proksimal tübülden HCO₃⁻ atılımını hızlandırır (uyarı: K⁺ ve PO₄³⁻ düşüşünü izle, ağır sirozda amonyak artışı/ensefalopati riskine dikkat!). pH > 7,55–7,60 ile giden refrakter anürik/şiddetli krizde düşük bikarbonatlı Hemodiyaliz / CRRT (nadir YBÜ kurtarmasında santral 0,1 N HCl) kesin çözümdür.',
    },
    {
      number: 5,
      title: 'Üçlü Elektrolit Koruması (K⁺ · iCa²⁺ · Mg²⁺) ve Ekstübasyon Sonrası Apne İzlemi',
      content:
        'Alkalemi hem hipokalemiyi hem iyonize hipokalsemiyi derinleştirir; bu ikili hem NDNMB etkisini uzatır (kantitatif TOF ≥ 0,95 şart!) hem de Torsades/laringospazm tetikler. Ekstübasyon sonrasında ise yüksek BOS bikarbonatı santral kemoreseptör dürtüsünü körelttiğinden (özellikle bebek pilor stenozunda ve opioid alan erişkinde) ciddi hipoventilasyon ve apne gelişebilir — opioid-koruyucu analjezi (rejyonal/parasetamol) ve ekstübasyon sonrası yakın SpO₂/kapnografi takibi zorunludur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteriyel pH & HCO₃⁻ (Elektif Hedef)',
      direction: 'down',
      target: 'pH < 7,50 · HCO₃⁻ < 28–30 mEq/L · Cl⁻ ≥ 100 mEq/L',
      rationale:
        'pH > 7,55 belirgin mortalite, ODC sola kayması (doku hipoksisi), aritmi ve postoperatif apne riski taşır.',
    },
    {
      parameter: 'Ventilasyon (EtCO₂ / PaCO₂)',
      direction: 'stable',
      target: 'Bazal Kompansatuvar PaCO₂’yi Koru (42–48 mmHg · Hiperventilasyon ✕!)',
      rationale:
        'İntraoperatif kazara hiperventilasyon pH’yı hızla > 7,60’a çıkararak serebral/koroner vazokonstriksiyon, nöbet ve Torsades tetikler.',
    },
    {
      parameter: 'Elektrolit Üçlüsü (K⁺ · iCa²⁺ · Mg²⁺)',
      direction: 'up',
      target: 'K⁺ ≥ 3,5–4,0 mEq/L · iCa²⁺ ≥ 1,10 mmol/L · Mg²⁺ ≥ 2,0 mg/dL',
      rationale:
        'Alkalemi K⁺’yı hücre içine çeker ve iCa²⁺’yı albümine bağlar; üçlü optimizasyon Torsades, tetani ve laringospazmı önler.',
    },
    {
      parameter: 'Doku Oksijenasyonu & İntravasküler Volüm',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · Övolemi (%0,9 NaCl ile — RL ✕) · OAB ≥ 65 mmHg',
      rationale:
        'ODC sola kayması normal SpO₂’de bile doku hipoksisine zemin hazırlar; klor-duyarlı alkalozda hipovolemi indüksiyon hipotansiyonu yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ringer Laktat ve Laktat/Asetat/Sitrat İçeren Baz-Öncülü Sıvılar (Klor-Duyarlı Alkalozda)',
        detail:
          'Ringer Laktat düşük klorür (109 mEq/L) içerir ve laktat karaciğerde bikarbonata dönüşerek metabolik alkalozu doğrudan ağırlaştırır.',
        alternative: 'Klor-duyarlı metabolik alkalozda (İdrar Cl⁻ < 20) daima %0,9 NaCl + KCl kullan.',
      },
      {
        agent: 'İntraoperatif Hiperventilasyon & Gereksiz NaHCO₃ Uygulaması',
        detail:
          'PaCO₂’nin hızla düşürülmesi mikst metabolik + respiratuvar alkaloz yaratarak pH’yı > 7,60’a sıçratır ve akut hipokalsemi/hipokalemi/nöbet/Torsades tetikler.',
        alternative: 'Hastanın kompansatuvar PaCO₂’sini koru (42–48 mmHg) ve seri AKG ile doğrula.',
      },
      {
        agent: 'Klor-Duyarlı Hipovolemik Alkalozda Ek Loop / Tiyazid Diüretikler',
        detail:
          'Volüm açığını, klorür ve potasyum kaybını daha da derinleştirerek "kontraksiyon alkalozunu" kilitler.',
        alternative: 'Önce diüretiği kesip %0,9 NaCl + KCl ver; yalnızca hipervolemik/KKY hastada gerekirse Asetazolamid kullan.',
      },
      {
        agent: 'Ağır Alkalemi + Hipokalemi Zemininde QT Uzatan İlaçlar (Droperidol, Haloperidol, Yüksek Doz Ondansetron)',
        detail:
          'Alkaloz kaynaklı ↓K⁺ ve ↓iCa²⁺ zaten QTc’yi uzattığından ek QT uzatan ajanlar Torsades de Pointes riskini katlar.',
        alternative: 'Deksametazon + Propofol TIVA ve agresif K⁺/iCa²⁺/Mg²⁺ düzeltmesi.',
      },
    ],
    caution: [
      {
        agent: 'Opioidler ve Uzun Etkili Sedatifler (Postoperatif Solunum Depresyonu)',
        detail:
          'Yüksek BOS bikarbonatı santral solunum dürtüsünü zaten körelttiğinden opioidler ekstübasyon sonrası derin apne ve hipoksemiye yol açar.',
        alternative: 'Kısa etkili titre opioid (Remifentanil), rejyonal/yara yeri bloğu, parasetamol ve yakın post-op EtCO₂/SpO₂ izlemi.',
      },
      {
        agent: 'Asetazolamid (Ödemli / Post-Hiperkapnik Hastada)',
        detail:
          'Renal bikarbonat atılımını hızlandırırken belirgin hipokalemi yapabilir; ileri sirozda ise amonyak geri emilimini artırıp hepatik ensefalopatiyi tetikleyebilir.',
        alternative: 'Asetazolamid verirken K⁺’yı yakından izle/replase et; dekompanse sirozda kaçın.',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Eşlik Eden ↓K⁺ ve ↓iCa²⁺ Nedeniyle)',
        detail:
          'Alkalozun derinleştirdiği hipokalemi ve hipokalsemi NDNMB etki süresini uzatır ve postoperatif solunum yetersizliği riskini artırır.',
        alternative: 'Kantitatif TOF monitörizasyonu kullan ve TOF ≥ 0,95 (gerekirse Sugammadeks) doğrula.',
      },
    ],
    preferred: [
      {
        agent: '%0,9 NaCl + KCl (Klor-Duyarlı Alkalozda — İdrar Cl⁻ < 20 mEq/L)',
        detail:
          'Hem intravasküler hacmi hem de böbreğin bikarbonat atması için zorunlu olan klorür ve potasyum açığını birlikte kapatır.',
      },
      {
        agent: 'İntravenöz Proton Pompa İnhibitörleri (Pantoprazol / Esomeprazol — NG / Kusma Kaybında)',
        detail:
          'Devam eden nazogastrik drenajda mide HCl salgısını baskılayarak alkaloza yeni asit kaybı eklenmesini önler.',
      },
      {
        agent: 'Asetazolamid (250–500 mg IV/PO — Hipervolemik/KKY veya Post-Hiperkapnik KOAH’ta)',
        detail:
          'Sıvı yükü nedeniyle %0,9 NaCl verilemeyen hastalarda karbonik anhidraz inhibisyonuyla güvenli bikarbonatüri sağlar.',
      },
      {
        agent: 'Spironolakton / Eplerenon (Primer Hiperaldosteronizm — Klor-Dirençli Alkalozda)',
        detail:
          'Mineralokortikoid fazlalığında hem hipertansiyonu hem de hipokalemik metabolik alkalozu preoperatif dönemde normalize eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Loop / Tiyazid Diüretikler ve Laksatifler (Bulimiya / Kötüye Kullanım Dahil)',
        action: 'hold',
        actionLabel: 'Alkaloz ve K⁺/Cl⁻ Düzeltilene Dek Kes',
        timing: 'Preoperatif dönemde (dekompanse KKY dışında) geçici olarak durdurulur',
        rationale:
          'Devam eden renal Cl⁻ ve K⁺ kaybı alkalozu kilitler.',
      },
      {
        drugClass: 'Emilebilir Antasitler (Sodyum Bikarbonat / Kalsiyum Karbonat — Süt-Alkali)',
        action: 'hold',
        actionLabel: 'Derhal Kes',
        timing: 'Preoperatif değerlendirmede hemen durdurulur',
        rationale:
          'Eksojen alkali yükü özellikle ABH/hiperkalsemi zemininde ağır metabolik alkaloz oluşturur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır / Orta Metabolik Alkaloz (pH > 7,50 · HCO₃⁻ > 30–32 mEq/L · K⁺ < 3,0 veya Cl⁻ < 90–95 mEq/L)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele (Pilor Stenozu Dahil!)',
      detail:
        'Doku hipoksisi, malign aritmi, tetani/laringospazm ve postoperatif apne riski yüksektir; %0,9 NaCl + KCl (veya ödemlide Asetazolamid) ile pH < 7,50, HCO₃⁻ < 28–30, Cl⁻ ≥ 100 ve K⁺ ≥ 3,5 sağlanır.',
    },
    {
      condition: 'Hafif Kompanse Metabolik Alkaloz (pH 7,46–7,50 · K⁺ ≥ 3,5 · iCa²⁺ ≥ 1,0 · Normal EKG)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (Hiperventilasyon & RL ✕ · TOF)',
      detail:
        'Altta yatan neden stabil ve elektrolitler düzeltilmişse ilerlenebilir; intraoperatif kompansatuvar PaCO₂ korunur ve %0,9 NaCl kullanılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji & Aspirasyon Taraması: İnatçı kusma, NG drenaj, pilor stenozu/gastrik çıkış obstrüksiyonu (dolu mide!), bulimiya nervoza, yoğun loop/tiyazid diüretik, son 24–72 saatte masif transfüzyon/RCA-CRRT (sitrat!), KOAH’ta yeni mekanik ventilasyon ve dirençli hipertansiyon (hiperaldosteronizm/Cushing!) öyküsünü sorgula.',
      ],
      diagnosticsAndLabs: [
        'AKG, Elektrolit Üçlüsü & Spot İdrar Cl⁻: Arteriyel pH, PaCO₂ (beklenen ≈ 40 + 0,7 × [HCO₃⁻ − 24]), HCO₃⁻, Na⁺, K⁺, Cl⁻, doğrudan kan gazı iCa²⁺, Mg²⁺, kreatinin ve spot İdrar Cl⁻ (< 20 klor-duyarlı vs ≥ 20 klor-dirençli!). 12-derivasyon EKG (QTc/U dalgası/ektopi!).',
      ],
      optimizationAndConsults: [
        'Preoperatif Biyokimyasal Resüsitasyon: Klor-duyarlı alkalozda (pilor stenozu/kusma/NG) cerrahi öncesi %0,9 NaCl + KCl (+ Mg²⁺ + IV PPI) ile Cl⁻ ≥ 100, HCO₃⁻ < 28–30, K⁺ ≥ 3,5 ve övolemi sağlanır. Ödemli/KKY veya post-hiperkapnik hastada Asetazolamid 250–500 mg IV değerlendirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Aspirasyon & Solunum-Dostu Strateji: GİS obstrüksiyonu/pilor stenozunda kapsamlı NG aspirasyonu sonrası modifiye RSI uygulanır; postoperatif apne riskini azaltmak için mümkün olan vakalarda kısa etkili ajanlar ve rejyonal/yara yeri bloğu (opioid-koruyucu) tercih edilir.',
      ],
      monitoringAndAccess: [
        'Sürekli EKG, EtCO₂, Seri AKG & Kantitatif TOF: QTc/ektopi izlemi, EtCO₂ takibiyle kazara hiperventilasyonun önlenmesi, majör vakada seri AKG (pH, PaCO₂, K⁺, iCa²⁺) ve NDNMB için kantitatif TOF ≥ 0,95 zorunludur.',
      ],
      airwayManagement: [
        'Laringospazm & Dolu Mide Koruması: Alkalozun düşürdüğü iCa²⁺ ekstübasyonda laringospazm eğilimi yaratır; ekstübasyon öncesi iCa²⁺ doğrulanır, pilor stenozu/kusma öyküsünde ise entübasyonda tam aspirasyon koruması (RSI) uygulanır.',
      ],
      inductionAndMaintenance: [
        'Volüm & QT Güvenliği: Klor-duyarlı alkalozda indüksiyon öncesi hipovolemi %0,9 NaCl ile kapatılır; QT uzatan antiemetikler yerine Deksametazon/Propofol TIVA seçilir.',
      ],
      ventilationFluidPosition: [
        'Kompansatuvar PaCO₂’yi Koru & %0,9 NaCl Seç: İntraoperatif hiperventilasyondan kesinlikle kaçınılır (PaCO₂ 42–48 mmHg / bazal kompansatuvar düzeyde tutulur). İntraoperatif sıvı olarak Ringer Laktat yerine %0,9 NaCl (ve K⁺ gerekirse dekstrozsuz %0,9 NaCl içinde KCl) kullanılır.',
      ],
      emergenceAndExtubation: [
        'Tam Uyanıklık & Apne Koruması: Yüksek BOS bikarbonatı santral solunum dürtüsünü baskıladığından, ekstübasyon öncesi kantitatif TOF ≥ 0,95, tam uyanıklık, yeterli spontan dakika ventilasyonu ve normal iCa²⁺/K⁺ doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yakın Solunum & Apne İzlemi: Özellikle bebek pilor stenozunda (24 saat apne monitörizasyonu!) ve pH > 7,50 seyreden erişkinlerde PACU/YBÜ’de sürekli SpO₂, solunum sayısı/EtCO₂ ve EKG telemetrisi uygulanır.',
      ],
      analgesiaStrategy: [
        'Opioid-Koruyucu Analjezi: Postoperatif hipoventilasyonu/apneyi derinleştirmemek için parasetamol, yara yeri infiltrasyonu ve rejyonal bloklar ön planda tutulur; opioidler en düşük etkin dozda titre edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Sitrat Alkalozu & Devam Eden Kayıplar: Masif transfüzyon veya RCA-CRRT sonrası 24–72 saatte ortaya çıkan metabolik alkalozda karaciğer sitrat metabolizması hatırlanır; NG drenajı süren hastada IV PPI ve %0,9 NaCl + KCl kayıp replasmanı sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'metabolic-alkalosis-urine-cl',
      title: 'İdrar Cl⁻ (< 20 vs ≥ 20 mEq/L) Ayırıcı Tanı & Hedef Tedavi Matrisi',
      badge: 'Tanı & Tedavi',
      tone: 'indigo',
      items: [
        'Klor-Duyarlı (Spot İdrar Cl⁻ < 20 mEq/L): Kusma, NG drenaj, pilor stenozu, eski (kesilmiş) diüretik, post-hiperkapnik alkaloz, kistik fibrozis, villöz adenom → Tedavi: %0,9 NaCl + KCl (+ IV PPI; Ringer Laktat YASAK!).',
        'Klor-Dirençli + Hipertansiyon (Spot İdrar Cl⁻ ≥ 20 mEq/L): Primer hiperaldosteronizm (Conn), Cushing sendromu, renovasküler HT, Liddle sendromu, meyan kökü → Tedavi: Spironolakton/Eplerenon/Amilorid + K⁺ düzeltmesi ve nedene yönelik cerrahi/medikal tedavi.',
        'Klor-Dirençli + Normotansif (Spot İdrar Cl⁻ ≥ 20 mEq/L): Aktif loop/tiyazid diüretik, Bartter/Gitelman sendromları, ağır hipokalemi (< 2,0 mEq/L), ağır hipomagnezemi, geç masif transfüzyon/RCA-CRRT sitrat alkalozu → Tedavi: Diüretik kesimi, K⁺ + Mg²⁺ replasmanı.',
        'Beklenen Solunum Kompansasyonu: Beklenen PaCO₂ ≈ 40 + 0,7 × (HCO₃⁻ − 24) mmHg (pratik üst sınır ~50–55 mmHg).',
      ],
      note: 'Canlı İdrar Cl⁻ (< 20 Klor-Duyarlı / ≥ 20 Klor-Dirençli) değerlendirmesi için aşağıdaki Yatak Başı AKG Analizi aracını açabilirsiniz.',
    },
  ],
  crisisProtocol: {
    title: 'Ağır Alkalemi Krizi (pH ≥ 7,55): Torsades, Tetani / Laringospazm & Post-Op Apne',
    subtitle:
      'İntraoperatif hiperventilasyon veya düzeltilmemiş pilor stenozu/GİS kaybıyla tetiklenen malign aritmi, nöbet ve solunum durması yönetimi',
    triggers: [
      'Metabolik alkalozlu hastada intraoperatif kazara hiperventilasyon (PaCO₂ < 35 mmHg → pH > 7,60!)',
      'Düzeltilmemiş ağır hipokloremik hipokalemik alkalozda (pH > 7,55, K⁺ < 2,8, iCa²⁺ < 0,85) anestezi veya ekstübasyon',
      'KOAH hastasında mekanik ventilasyonla PaCO₂’nin hızla normalleştirilmesi (post-hiperkapnik alkaloz)',
    ],
    recognition: [
      'Kardiyak / Nöromusküler: Uzayan QTc/QU, polimorfik VT (Torsades de Pointes), koroner vazospazm, jeneralize nöbet, karpopedal spazm veya ekstübasyon sonrası ani laringospazm',
      'Solunumsal: Ekstübasyon sonrası derin hipoventilasyon, uzun apne duraklamaları, ilerleyici hipoksemi ve arteriyel pH ≥ 7,55',
    ],
    immediateSteps: [
      '1. HİPERVENTİLASYONU DERHAL KES + %100 O₂ HAVA YOLU KORUMASI: İntraoperatif ventilatör hızını düşürerek PaCO₂’yi bazal kompansatuvar aralığa (42–48 mmHg; KOAH’ta bazal yüksek değere) çek! Ekstübasyon sonrası apne veya laringospazmda %100 O₂ CPAP/ventilasyon desteği başlat ve gerekirse güvenli re-entübasyon uygula!',
      '2. ACİL ELEKTROLİT KURTARMASI (AYRI HATLARDAN!): Laringospazm/tetani/nöbette derhal 1–2 ampul TR %10 Kalsiyum IV (10 dk, EKG altında); Torsades’te defibrilasyon + 2 g IV MgSO₄ (1–2 dk) + dekstrozsuz %0,9 NaCl içinde pompa kontrollü KCl başlat!',
      '3. ALKALOZUN KESİN TEDAVİSİ: Ringer Laktatı durdur; klor-duyarlı hastada (İdrar Cl⁻ < 20) %0,9 NaCl + KCl uygula; hipervolemik/KKY/KOAH hastasında Asetazolamid 250–500 mg IV ver; anürik/refrakter pH > 7,60 krizinde düşük bikarbonatlı Acil Hemodiyaliz / CRRT (veya YBÜ’de santral dilüe 0,1 N HCl) devreye al!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Torsades Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'AKG (pH, PaCO₂, HCO₃⁻), K⁺, Cl⁻, doğrudan iCa²⁺, Mg²⁺, 12-derivasyon EKG ve spot İdrar Cl⁻ (< 20 vs ≥ 20 mEq/L) değerlendirildi',
    'Elektif erteleme eşiği kontrol edildi (pH > 7,50, HCO₃⁻ > 30–32, Cl⁻ < 90–95 veya K⁺ < 3,0 = ertele; pilor stenozunda önce biyokimyasal resüsitasyon!)',
    'Klor-duyarlı alkalozda %0,9 NaCl + KCl (+ IV PPI) seçildi; Ringer Laktat kesinlikle dışlandı (ödemli/KKY’de Asetazolamid değerlendirildi)',
    'İntraoperatif hiperventilasyon yasaklandı ve bazal kompansatuvar PaCO₂ (42–48 mmHg) korundu',
    'GİS obstrüksiyonu/pilor stenozunda kapsamlı NG dekompresyon + modifiye RSI; ekstübasyon öncesi kantitatif TOF ≥ 0,95 ve normal iCa²⁺ doğrulandı',
    'Opioid-koruyucu analjezi ve ekstübasyon sonrası yakın apne/SpO₂/EtCO₂ monitörizasyonu (bebek pilor stenozunda 24 sa!) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Yatak Başı AKG Analizi (Metabolik Alkaloz · İdrar Cl⁻ < 20 Klor-Duyarlı vs ≥ 20 Klor-Dirençli)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Metabolik Asidoz (Zıt Metabolik Spektrum · Winters & BICAR-ICU)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Hipokalemi (Kusma/NG Hipokloremik Alkaloz & ROMK Kilidi)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Renal',
    },
    {
      label: 'Hipokalsemi (Alkalozun iCa²⁺’yı Düşürmesi: +0,1 pH = −0,04–0,05 mmol/L & Laringospazm)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Bulimiya Hipokloremik Alkalozu & Modifiye RSI)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Alkalemi + ↓K⁺ / ↓iCa²⁺ Torsades de Pointes)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Potasyum Replasman Hesaplayıcısı (%0,9 NaCl İçinde KCl Güvenli Hız & Derişim)',
      href: '#tedavi=potassium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Eşlik Eden Hipomagnezemi & Torsades İlk Basamak)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Alkaloz + ↓K⁺/↓iCa²⁺ Zemininde TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Emmett M. Metabolic Alkalosis: A Brief Pathophysiologic Review. Clin J Am Soc Nephrol. 2020;15(12):1848–1856.',
      type: 'textbook',
      note: 'Klor-duyarlı (İdrar Cl⁻ < 20) vs klor-dirençli (≥ 20) mekanizması, pendrin fizyolojisi, %0,9 NaCl + KCl tedavisi ve Asetazolamid endikasyonları.',
    },
    {
      citation:
        'Galla JH. Metabolic alkalosis. J Am Soc Nephrol. 2000;11(2):369–375 & Rose BD, Post TW. Clinical Physiology of Acid-Base and Electrolyte Disorders (5th Ed.).',
      type: 'textbook',
      note: 'pH > 7,55 yüksek mortalite verileri, ODC sola kayması, kompansatuvar hipoventilasyon (PaCO₂ ≈ 40 + 0,7 × ΔHCO₃⁻) ve post-hiperkapnik alkaloz.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Coté CJ, Lerman J. A Practice of Anesthesia for Infants and Children (Pyloric Stenosis).',
      type: 'textbook',
      note: 'Pilor stenozunda preoperatif Cl⁻ ≥ 100 / HCO₃⁻ < 28–30 resüsitasyonu, NG dekompresyon/RSI, intraoperatif hiperventilasyon yasağı ve postoperatif 24 saat apne izlemi.',
    },
  ],
};
