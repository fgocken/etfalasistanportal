import { ComorbidityDefinition } from '../../types/comorbidities';

export const ventricularTachycardia: ComorbidityDefinition = {
  id: 'ventricular-tachycardia',
  name: 'Ventriküler Taşikardi (VT — Monomorfik · Polimorfik · Elektriksel Fırtına)',
  englishName:
    'Ventricular Tachycardia (Monomorphic VT, Polymorphic VT, Pulseless VT & Electrical Storm) — Defibrillation, Cardioversion & ICD Management',
  shortCode: 'Ventriküler Taşikardi',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Ventriküler Taşikardi',
    'Ventricular Tachycardia',
    'VT',
    'VTach',
    'Monomorfik VT',
    'Polimorfik VT',
    'NSVT',
    'Nabızsız VT',
    'Elektriksel Fırtına',
    'ICD',
    'Geniş QRS Taşikardi',
    'Aritmi',
  ],
  tags: [
    { label: 'Nabızsız / Polimorfik VT = ANINDA 200 J Defibrilasyon!', tone: 'rose' },
    { label: 'Geniş QRS (> 120 ms) = Aksi Kanıtlanana Kadar VT!', tone: 'amber' },
    { label: 'ICD Mıknatıs / Koter Yönetimi & Eksternal Pedler', tone: 'indigo' },
    { label: 'Verapamil / Diltiazem KESİNLİKLE YASAK!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC VA/SCD 2022 · AHA/ACC/HRS VA/SCD 2017 · PROCAMIO RCT · ACLS · Stoelting’s 8. Baskı',
  summary:
    'Ventriküler taşikardi (VT), His demeti bifurkasyonunun altından kaynaklanan ≥ 3 ardışık geniş QRS’li (> 120 ms), > 100 atım/dk (tipik 150–250/dk) hayatı tehdit eden taşiaritmidir; > 30 saniye sürerse veya hemodinamik kollaps yaparsa **sürdürülen (sustained) VT** adını alır. Geniş QRS’li taşikardilerin ~%80’i (KAH/MI skarı veya yapısal kalp hastalığında > %90’ı!) VT’dir — **aksi kesin kanıtlanana kadar her geniş QRS taşikardi VT gibi tedavi edilmelidir!** Yönetimin mutlak omurgası: **Nabızsız VT veya Polimorfik VT’de anında asenkron 200 J Defibrilasyon + KPR**; **nabızlı instabil monomorfik VT’de anında 100 J Senkronize Kardiyoversiyon**; stabil monomorfik VT’de dahi anestezide en güvenli yol **Senkronize Kardiyoversiyon** veya **IV Prokainamid (PROCAMIO / ESC IIa) · IV Amiodaron · IV Lidokain**dir. VT öykülü hastaların çoğunda **ICD** bulunduğundan perioperatif elektrokoter/mıknatıs yönetimi ve eksternal defibrilatör pedleri hayati önemdedir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) NABIZSIZ VT VEYA POLİMORFİK VT = ANINDA ASENKRON DEFİBRİLASYON (200 J BIFAZİK) + KESİNTİSİZ KPR (SYNC TUŞUNU KAPAT, POLİMORFİK VT’DE ŞOK GECİKEBİLİR)! 2) NABIZLI İNSTABİL MONOMORFİK VT = ANINDA SENKRONİZE KARDİYOVERSİYON (100 J BIFAZİK — SYNC AÇIK)! 3) GENİŞ QRS TAŞİKARDİYİ “ABERAN SVT” SANIP ASLA VERAPAMİL VEYA DİLTİAZEM VERME — ANİ HİPOTANSİYON, VF VE ARREST YAPAR! 4) UZUN QTc ZEMİNİNDEKİ POLİMORFİK VT’DE (TORSADES DE POINTES) IV AMİODARON VERME — QT’Yİ DAHA DA UZATIR (IV MgSO₄ 2 g + OVERDRIVE PACING / DEFİBRİLASYON)!',
  },
  ecgStrips: [
    {
      patternId: 'vt-monomorphic',
      tabLabel: 'Monomorfik VT (Düzenli Geniş QRS)',
      title: 'Kalibreli EKG — Monomorfik Ventriküler Taşikardi (Düzenli Geniş QRS + AV Disosiasyonu)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'KH: 188 atım/dk (Düzenli Geniş QRS)',
      keyFinding: 'Tek Tip Geniş QRS = 160 ms (> 120) · R–R = 320 ms · AV Disosiasyonu (Bağımsız P Çentiği)',
      metrics: [
        { label: 'QRS Genişliği', value: '160 ms (> 120 ms) · Tüm Vurular Tek Tip Morfoloji', highlight: true },
        { label: 'Kalp Hızı', value: '188 atım/dk (Düzenli R–R = 320 ms)' },
        { label: 'Patognomonik Bulgu', value: 'AV Disosiasyonu (Bağımsız P) · Capture / Fusion Vuru', highlight: true },
        { label: 'Acil Tedavi', value: 'Nabızsız: 200 J Defib · İnstabil: 100 J Senkronize Şok' },
      ],
      caption:
        'Monomorfik VT en sık geçirilmiş MI skarı çevresindeki makro-reentry devresinden kaynaklanır. Tüm QRS kompleksleri geniş (> 120 ms) ve tek tiptir; 5. vuru ardındaki bağımsız P dalgası (AV disosiasyonu) SVT’yi kesin olarak dışlar. İntraoperatif geniş QRS taşikardi aksi kanıtlanana kadar VT kabul edilir.',
    },
    {
      patternId: 'vt-polymorphic',
      tabLabel: 'Polimorfik VT (İskemi vs Uzun QT!)',
      title: 'Kalibreli EKG — Polimorfik Ventriküler Taşikardi (Değişken Geniş QRS · Yüksek VF Riski!)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'KH: ~220–260 atım/dk (Düzensiz Değişken Aks)',
      keyFinding: 'Atımdan Atıma Değişen Geniş QRS & Aks Dönüşü · Saniyeler İçinde VF’ye Dejenere Olur!',
      metrics: [
        { label: 'QRS & Aks', value: 'Geniş, Düzensiz, Sürekli Değişen Amplitüd & Aks', highlight: true },
        { label: 'Acil Şok Kuralı', value: 'ANINDA 200 J ASENKRON DEFİBRİLASYON (SYNC Geciktirir!)', highlight: true },
        { label: 'Normal QTc → Neden', value: 'AKUT MİYOKARD İSKEMİSİ! (β-Bloker · Lidokain · Anjiyo)' },
        { label: 'Uzun QTc → Neden', value: 'TORSADES DE POINTES! (IV MgSO₄ 2 g · Overdrive Pacing)' },
      ],
      caption:
        'Polimorfik VT’de QRS ekseni ve amplitüdü atımdan atıma sürekli değişir ve saniyeler içinde Ventriküler Fibrilasyona (VF) dejenere olur. Sinüse döndükten hemen sonra bazal QTc’yi ölç: normal QTc ise en sık neden AKUT MİYOKARD İSKEMİSİ, uzun QTc (> 480–500 ms) ise TORSADES DE POINTES’tir (Amiodaron verme, IV MgSO₄ ver!).',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Nabızsız / Polimorfik VT',
      value: 'ANINDA 200 J DEFİBRİLASYON + KPR',
      detail: 'Polimorfik VT’de cihaz R dalgasını yakalayamadığı için asenkron 200 J defibrilasyon uygula!',
      tone: 'rose',
    },
    {
      label: 'Nabızlı Monomorfik VT',
      value: '100 J SENKRONİZE ŞOK · PROKAİNAMİD / AMİODARON',
      detail: 'İnstabilse anında 100 J senkronize şok; genel anestezide stabil olsa dahi 100 J şok en hızlı & güvenli seçenektir!',
      tone: 'amber',
    },
    {
      label: 'ICD & Elektrokoter Planı',
      value: 'MIKNATIS / PROGRAMLAMA + EKSTERNAL PEDLER',
      detail: 'Göbek üstü monopoler koterde ICD şoklamayı kapat (bipolar seç!) + eksternal defibrilatör pedlerini önceden yapıştır!',
      tone: 'indigo',
    },
    {
      label: 'Elektriksel Fırtına (ESC 2022)',
      value: 'DERİN ANESTEZİ · IV β-BLOKER · AMİODARON · STELLAT BLOK',
      detail: '24 sa ≥ 3 VT/VF atağında sempatik fırtınayı kes: derin sedasyon/entübasyon + IV β-bloker + K⁺ ≥ 4,5 / Mg²⁺ ≥ 2,2!',
      tone: 'sky',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Miyokard O₂ Dengesi & Koroner Perfüzyon',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (DBP ≥ 60) · KH 55–80/dk · Anemi & Hipoksiden Mutlak Kaçın',
      rationale:
        'Yapısal kalp/MI skarı olan VT hastasında taşikardi, hipotansiyon veya anemi skar sınırındaki iskemik miyokardda anında re-entry VT/VF tetikler!',
    },
    {
      parameter: 'Elektrolit Optimizasyonu (Kritik!)',
      direction: 'up',
      target: 'K⁺ ≥ 4,2–4,5 mEq/L · Mg²⁺ ≥ 2,0–2,2 mg/dL · İyonize Ca²⁺ Normal',
      rationale:
        'Hafif hipokalemi (3,3–3,5) veya hipomagnezemi dahi ventriküler fibrilasyon eşiğini keskin biçimde düşürür; agresif hiperventilasyon alkalozundan (K⁺ düşüşü!) kaçınılır.',
    },
    {
      parameter: 'Sempatik Tonus & Anestezi Derinliği',
      direction: 'down',
      target: 'Derin, pürüzsüz anestezi · Katekolamin piklerini (laringoskopi/ağrı) bastır',
      rationale:
        'Endojen ve ekzojen katekolaminler (Efedrin, Ketamin, yüksek doz Adrenalin/Dobutamin) skar-ilişkili ve katekolaminerjik VT’nin birincil ateşleyicisidir.',
    },
    {
      parameter: 'Vazopresör & Sıvı Dengesi',
      direction: 'avoid_swing',
      target: 'Övolemi · Hipotansiyonda Fenilefrin / Noradrenalin (β₁-Agonistlerden Kaçın)',
      rationale:
        'Sol ventrikül aşırı gerilmesi (volüm yükü) veya koroner hipoperfüzyon (hipovolemi) ventriküler aritmileri doğrudan tetikler.',
    },
  ],
  pathophysiologyPoints: [
    'Monomorfik VT Mekanizması (~%90 Yapısal Kalp / MI Skarı): En sık neden geçirilmiş miyokard enfarktüsü sonrası fibrotik skar dokusu içindeki canlı miyokard adacıkları etrafında dönen **sabit bir makro-reentry halkasıdır** (tüm QRS’ler tek tip ve düzenlidir). Daha az sıklıkla idiyopatik çıkış yolu (RVOT/LVOT) veya fasiküler VT normal kalpte görülür.',
    'Polimorfik VT — Kritik İki Yol Ayrımı (Normal QTc vs Uzun QTc): (1) **Normal bazal QTc + Polimorfik VT** neredeyse her zaman **AKUT MİYOKARD İSKEMİSİ** (koroner oklüzyon/spazm), akut miyokardit veya **CPVT / Brugada** kaynaklıdır → tedavi acil defibrilasyon + koroner revaskülarizasyon + IV β-bloker / Lidokain / Amiodaron! (2) **Uzun bazal QTc (> 480–500 ms) + Polimorfik VT** = **Torsades de Pointes** → tedavi IV MgSO₄ 2 g + K⁺ ≥ 4,5 + kalp hızını artırma (overdrive pacing / İzoproterenol) ve **QT uzatan ilaçların (Amiodaron dahil!) kesilmesi**!',
    'ICD (İmplante Kardiyoverter-Defibrilatör) & Elektromanyetik İnterferans (EMI): Monopoler elektrokoter sinyali ICD tarafından yüksek frekanslı VT/VF gibi algılanarak **uygunsuz şok (inappropriate shock)** verilebilir veya geçici pacing baskılanabilir. Bu yüzden göbek üstü monopoler koter planlanıyorsa ameliyat öncesi ICD antitaşikardi tedavisi geçici kapatılır, **bipolar koter** tercih edilir, **eksternal defibrilatör pedleri (anteroposterior — ICD jeneratöründen ≥ 10 cm uzakta!)** önceden yapıştırılır.',
  ],
  severityClassification: {
    title: 'VT Klinik Profilleri, Risk Sınıflaması & Anestezi Stratejisi (ESC VA/SCD 2022)',
    rows: [
      {
        stage: 'İdiyopatik VT (Yapısal Kalp Normal — örn. RVOT / Fasiküler VT · Kontrollü veya Ablate)',
        criteria: 'Normal LVEF ve koronerler · İlaçla veya başarılı kateter ablasyonuyla stabil',
        anestheticImplication:
          'İyi prognozludur; kronik β-bloker devam edilerek, sempatik tetikleyicilerden kaçınarak ve elektrolitler optimize edilerek elektif cerrahi güvenle yapılır.',
      },
      {
        stage: 'Yapısal Kalp Hastalığı / MI Skarı / HFrEF (LVEF < %35) + Sürdürülen VT Öyküsü (Çoğunlukla ICD’li)',
        criteria: 'İskemik veya non-iskemik KMP · İmplante ICD · Amiodaron / β-bloker / Meksiletin kullanımı',
        anestheticImplication:
          'Yüksek kardiyak risk! Pre-op güncel **ICD sorgulaması (< 6 ay)**, LVEF/KAH değerlendirmesi, **eksternal defibrilatör pedleri** (jeneratörden ≥ 10 cm uzağa), **invaziv arter**, bipolar koter ve K⁺ ≥ 4,2 / Mg²⁺ ≥ 2,0 şarttır.',
      },
      {
        stage: 'Akut Sürdürülen VT / Nabızsız VT / Polimorfik VT veya Elektriksel Fırtına (24 sa ≥ 3 Atak)',
        criteria: 'Aktif geniş QRS taşikardi, hemodinamik kollaps veya son günlerde tekrarlayan ICD şokları',
        anestheticImplication:
          'Tüm elektif cerrahiler MUTLAKA iptal/ertelenir! Acil defibrilasyon/kardiyoversiyon, derin sedasyon/entübasyon, IV β-bloker + Amiodaron/Lidokain, acil anjiyo ve dirençli fırtınada sol stellat gangliyon bloğu uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Altın Kural: Geniş QRS (> 120 ms) Taşikardi Aksi Kesin Kanıtlanana Kadar VT’dir — ASLA Verapamil/Diltiazem Verme!',
      content:
        'Özellikle yaşı > 35 olan veya KAH/KKY/MI öyküsü bulunan hastada geniş QRS taşikardinin VT olma olasılığı > %90’dır. “Aberan SVT olabilir” varsayımıyla Verapamil/Diltiazem vermek şiddetli vazodilatasyon + negatif inotropiyle **ani kardiyak arrest / VF** yapar!',
    },
    {
      number: 2,
      title: 'Genel Anestezi Altında Nabızlı Monomorfik VT Gelişirse İlk & En Güvenli Seçenek 100 J Senkronize Kardiyoversiyondur!',
      content:
        'Hasta zaten genel anestezi altındayken (ek sedasyon gerektirmez!) antiaritmiklerin hipotansiyon ve geç etki riskiyle vakit kaybetmek yerine **100 J bifazik senkronize kardiyoversiyon** en hızlı, en temiz sinüs dönüşünü sağlar (ESC 2022 Sınıf I). Nabızsız VT veya Polimorfik VT’de ise SYNC kapalı **200 J Defibrilasyon + KPR**!',
    },
    {
      number: 3,
      title: 'Stabil Monomorfik VT’de İlaç Seçimi (ESC 2022 & PROCAMIO): IV Prokainamid · IV Amiodaron · IV Lidokain',
      content:
        'Hemodinamik stabil monomorfik VT’de: ciddi KKY/akut MI yoksa **IV Prokainamid** (`10 mg/kg`, 20 dk’da — *PROCAMIO: Amiodarondan daha yüksek dönüş & daha az hipotansiyon!*); yapısal kalp/HFrEF’te **IV Amiodaron** (`150 mg` 10 dk’da → `1 mg/dk`); **akut miyokard iskemisi** kaynaklı VT’de **IV Lidokain** (`1–1,5 mg/kg` bolus → `1–4 mg/dk`) güçlü seçenektir.',
    },
    {
      number: 4,
      title: 'ICD’li Hastada Mıknatıs Kuralını Unutma: Mıknatıs ICD Şokunu Kapatır Ama Bradikardi Pacing’ini Asenkrona Çevirmez!',
      content:
        'Pacemaker’dan farklı olarak, bir **ICD üzerine mıknatıs konduğunda** yalnızca antitaşikardi/şok tedavisi geçici durur — **pacemaker bağımlı ICD hastasında** koter inhibisyonundan korunmak için mutlaka cihaz programlayıcıyla (DOO/VOO) ayar yapılmalıdır! Ameliyat bitiminde ICD şoklaması **mutlaka yeniden aktive edilir**.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler, Amiodaron, Meksiletin, Sotalol (VT Profilaksisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Antiaritmik veya β-bloker kesilmesi perioperatif VT nüksü ve Elektriksel Fırtına riskini dramatik artırır (Amiodaron/Sotalol hastasında QTc ve bradikardi yakından izlenir!).',
      },
    ],
    avoid: [
      {
        agent: 'Geniş QRS Taşikardide (VT veya Olası VT) IV Verapamil / Diltiazem',
        detail:
          'Belirgin hipotansiyon, negatif inotropi ve hızla Ventriküler Fibrilasyona (VF) / asistolik arreste ilerleme yapar (ESC 2022 Sınıf III!).',
        alternative: 'Senkronize Kardiyoversiyon (100 J) · IV Prokainamid / IV Amiodaron / IV Lidokain',
      },
      {
        agent: 'Uzun QTc Zeminindeki Polimorfik VT’de (Torsades de Pointes) IV Amiodaron / Prokainamid / Sotalol',
        detail:
          'QTc aralığını daha da uzatarak refrakter Torsades ve VF fırtınasına yol açar!',
        alternative: 'IV Magnezyum Sülfat (2 g) · K⁺ ≥ 4,5 · Overdrive Pacing / İzoproterenol · Defibrilasyon (200 J)',
      },
      {
        agent: 'Yapısal / İskemik Kalp Hastalığında Sınıf IC Antiaritmikler (Flekainid, Propafenon)',
        detail:
          'Skar dokusunda proaritmik etkiyle ölümcül kesintisiz (incessant) VT ve ani kardiyak ölüm tetikler (CAST / ESC Sınıf III!).',
        alternative: 'β-Bloker · Amiodaron · Lidokain · Kateter Ablasyonu',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler & Katekolaminler (Ketamin, Efedrin, Yüksek Doz Adrenalin / Dobutamin / Dopamin, Adrenalinli Lokal Anestezik)',
        detail:
          'Miyokard O₂ tüketimini ve skar çevresi ektopiyi artırarak VT/VF eşiğini düşürür; hipotansiyonda Fenilefrin/Noradrenalin tercih edilir.',
      },
      {
        agent: 'Kronik Amiodaron Kullanımı (Anestezi Etkileşimi!)',
        detail:
          'Kronik Amiodaron dirençli **α/β-reseptör blokajına bağlı vazoplejik hipotansiyon**, **Atropine dirençli bradikardi** (geçici pacing veya İzoproterenol gerekebilir!) ve nadir **pulmoner fibrozis** (yüksek FiO₂’den kaçın!) yapabilir.',
      },
      {
        agent: 'QT Uzatan İlaçlar (Ondansetron, Droperidol, Haloperidol, Metoklopramid, Sevofluran Yüksek MAC)',
        detail:
          'Özellikle Sotalol/Amiodaron kullanan veya bazal QTc’si uzun VT hastalarında Polimorfik VT / Torsades riskini artırır (PONV’de Deksametazon / Propofol TIVA seç!).',
      },
    ],
    preferred: [
      {
        agent: 'Akut VT Müdahalesi: Nabızsız/Polimorfik = 200 J Defibrilasyon · Nabızlı Monomorfik = 100 J Senkronize Şok · İlaç: IV Prokainamid / IV Amiodaron / IV Lidokain',
        detail: 'ESC VA/SCD 2022 ve ACLS kılavuzlarının birincil kanıta dayalı algoritmasıdır.',
      },
      {
        agent: 'Elektriksel Fırtına & İskemik/Sempatik VT: IV β-Bloker (Esmolol / Metoprolol / Propranolol) + Derin Anestezi + K⁺ ≥ 4,5 & Mg²⁺ ≥ 2,2',
        detail: 'Sempatik deşarjı kırarak tekrarlayan VT/ICD şoklarını durdurur (dirençli olguda sol stellat gangliyon bloğu!).',
      },
      {
        agent: 'Dengeli Kardiyostabil Anestezi: Etomidat / Dikkatli Propofol + Fentanil / Remifentanil + Sevofluran veya TIVA + Roküronyum / Sugammadeks',
        detail: 'İndüksiyon hipotansiyonunu ve sempatik laringoskopi pikini en aza indirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Stabil, İyi Kontrollü Kronik VT Öyküsü (Güncel ICD Sorgulaması < 6 Ay, Son Aylarda Şok/Atak Yok, KAH/KKY Optimize)',
      decision: 'proceed',
      decisionLabel: 'ICD PLANI & PEDLERLE İLERLENEBİLİR',
      detail:
        'Kronik antiaritmikler/β-bloker sabah devam edilir; elektrokoter/ICD planı, eksternal defibrilatör pedleri ve elektrolit optimizasyonuyla vakaya girilir.',
    },
    {
      condition: 'Yakın Dönemde Sürdürülen VT / Uygun ICD Şoku (< 1–3 Ay), Elektriksel Fırtına, Semptomatik NSVT + Aktif İskemi veya Dekompanse KKY (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ / EP / REVASKÜLARİZASYON',
      detail:
        'Aktif miyokard iskemisi, KKY dekompansasyonu veya kararsız aritmi odağı (ablasyon/ilaç/ICD optimizasyonu) kontrol altına alınmadan elektif cerrahi yapılmaz.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'VT tipi (monomorfik vs polimorfik, idiyopatik vs MI skarı/HFrEF), son atak/ICD şok tarihi, senkop, anjina, KKY fonksiyonel kapasitesi ve kullanılan antiaritmikler (özellikle Amiodaron pulmoner/tiroid öyküsü!) sorgulanır.',
        '**ICD Kartı & Sorgulama:** Üretici firma, pil ömrü, pacing bağımlılığı (var mı/yok mu?) ve son 6 ay içi cihaz kontrol raporu mutlaka temin edilir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Bazal ritim, QRS genişliği, patolojik Q / iskemi ve **bazal QTc**.',
        'Serum **K⁺** (hedef ≥ 4,2–4,5), **Mg²⁺** (hedef ≥ 2,0), kreatinin, Hb; güncel **TTE (LVEF)**; kronik Amiodaron hastasında TSH, KCFT ve solunum semptomu varsa AC grafisi.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinamik dalgalanma ve katekolamin piklerinden kaçınan kardiyostabil genel anestezi (Etomidat veya titre Propofol + yüksek opioid/Remifentanil + Sevofluran/TIVA) veya dikkatli titre rejyonal teknik.',
        'Mümkün olan her cerrahide **bipolar elektrokoter** kullanılır; monopoler koter zorunluysa geri dönüş plağı ICD jeneratöründen mümkün olduğunca uzağa yerleştirilir ve kısa (< 5 sn) aralıklarla kullanılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII + V5**), **invaziv arteriyel kateter** (yapısal kalp/HFrEF ve anlık mekanik nabız doğrulaması için — koter EMI sırasında EKG bozulsa dahi arter trasesi gerçek nabzı gösterir!!), **indüksiyon öncesi yapıştırılmış eksternal defibrilatör/pacing pedleri** (anteroposterior — ICD jeneratöründen ≥ 10 cm uzak!).',
      ],
      inductionAndMaintenance: [
        'K⁺ ≥ 4,2–4,5 mEq/L ve Mg²⁺ ≥ 2,0 mg/dL’yi koru; hipoksi, hiperkapni, hipotermi ve hiperventilasyon alkalozundan (K⁺ düşüşü!) kaçın.',
        'ICD şoklaması devre dışı bırakıldıysa (programlayıcı veya mıknatısla!) tüm ameliyat boyunca eksternal defibrilatör anında kullanıma hazır tutulur.',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksi, titreme ve hipertansiyon/taşikardi uyanmada VT tetikleyicisidir → multimodal analjezi, normotermi ve **Sugammadeks** ile pürüzsüz uyanma sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**KRİTİK:** Ameliyat bitiminde kapatılan ICD antitaşikardi tedavisi **PACU’da sürekli EKG monitörizasyonu altında MUTLAKA yeniden aktive edilir** (cihaz tekrar açılana kadar hasta eksternal defibrilatörlü monitörden ayrılmaz!).',
        'Sürdürülen VT/ICD şoku öykülü yüksek riskli hastalar post-op en az 24 saat telemetri / YBÜ’de izlenir; troponin, K⁺/Mg²⁺ ve kronik antiaritmiklerin kesintisiz devamı sağlanır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut Ventriküler Taşikardi (VT) Acil Protokolü (ESC 2022 · ACLS)',
    subtitle: 'Nabızsız / Polimorfik = 200 J Defib + KPR · Nabızlı Monomorfik = 100 J Senkronize Şok · Verapamil YASAK!',
    triggers: [
      'Akut miyokard iskemisi, hipotansiyon veya koroner vazospazm',
      'Hipokalemi (< 3,5), hipomagnezemi, hipoksi, hiperkapni veya derin asidoz',
      'SVK / Swan-Ganz kılavuz teli sağ ventrikül irritasyonu veya cerrahi kardiyak manipülasyon',
      'Katekolamin piki (yüzeyel anestezi, adrenalin/efedrin), QT uzaması veya LAST (Bupivakain)',
    ],
    recognition: [
      'Ani başlayan geniş QRS’li (> 120 ms) hızlı (> 150/dk) taşikardi + arteriyel dalga formunda ani düşüş veya düz çizgi!',
      'İlk 5 saniyede **ARTERİYEL TRASESİNE / NABZA** bak: **Nabız yok = Nabızsız VT (Kardiyak Arrest!)** · **Nabız var + KB < 90 / ST değişikliği = İnstabil VT!**',
    ],
    immediateSteps: [
      '1) **NABIZSIZ VT VEYA POLİMORFİK VT:** Cerrahiyi durdur, yardım çağır, %100 O₂ ver ve **ANINDA 200 J BIFAZİK ASENKRON DEFİBRİLASYON** uygula → hemen **2 dk kesintisiz KPR** başlat! 2. şok sonrası **Adrenalin 1 mg IV** (3–5 dk’da bir); 3. şok sonrası dirençli VT/VF’de **IV Amiodaron 300 mg** (2. doz 150 mg) veya **IV Lidokain 1–1,5 mg/kg** (+ normal QTc dışı uzun QTc/TdP ise **IV MgSO₄ 2 g**!).',
      '2) **NABIZLI İNSTABİL MONOMORFİK VT** (veya genel anestezi altındaki stabil monomorfik VT!): **ANINDA 100 J BIFAZİK SENKRONİZE KARDİYOVERSİYON (SYNC tuşu AÇIK!)** uygula (dönmezse 150 → 200 J’ye çık; hasta uyanıksa kısa sedasyon ver, şoku geciktirme!).',
      '3) **NABIZLI STABİL MONOMORFİK VT (Farmakolojik Seçenek — ESC 2022):** Ciddi KKY/MI yoksa **IV Prokainamid** (10 mg/kg 20 dk’da — *PROCAMIO*) veya yapısal kalp/HFrEF’te **IV Amiodaron** (150 mg 10 dk’da → 1 mg/dk) ya da akut iskemide **IV Lidokain** (1–1,5 mg/kg bolus → 1–4 mg/dk); yanıt yoksa 100 J senkronize kardiyoversiyon!',
      '4) **ALTTA YATAN NEDENİ ANINDA DÜZELT (5H / 5T):** SVK/PAC teli varsa geri çek, AKG’de **K⁺ (hedef ≥ 4,5) & Mg²⁺ (IV 2 g MgSO₄)**, pH, PaO₂/EtCO₂ ve **miyokard iskemisini** (12-derivasyon EKG + acil kardiyoloji/kateter lab!) düzelt; Bupivakain bloğu sonrasıysa **%20 Lipid Emülsiyonu (LAST!)** başlat!',
      '5) **ELEKTRİKSEL FIRTINA (Tekrarlayan Dirençli VT/VF):** Anesteziyi derinleştir, **IV β-bloker (Esmolol/Propranolol)** + **IV Amiodaron** yükle, K⁺/Mg²⁺ yükselt; dirençli fırtınada USG eşliğinde **sol stellat gangliyon bloğu** (anestezist girişimi!) ve acil mekanik dolaşım/ablasyon ekibini çağır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyak Arrest Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'vt-electrical-storm-and-icd-pearls',
      title: 'Anestezistin Hayat Kurtaran 2 Özel Rolü: Elektriksel Fırtınada Stellat Blok & ICD Koter Güvenliği',
      badge: 'ESC 2022 · Anestezi & YBÜ',
      tone: 'indigo',
      items: [
        'Elektriksel Fırtınada Sol Stellat Gangliyon Bloğu (ESC 2022 Sınıf IIb): Derin sedasyon + IV β-bloker + IV Amiodarona dirençli tekrarlayan VT/VF fırtınasında, anestezistin yatak başında USG eşliğinde uyguladığı **sol stellat gangliyon bloğu** (örn. 8–10 mL %0,25–0,5 Bupivakain veya Ropivakain) kardiyak sempatik efferent fırtınayı dakikalar içinde keserek şok yükünü dramatik biçimde azaltır!',
        'Koter EMI Sırasında Gerçek Nabız Takibi: Monopoler koter çalışırken EKG monitörü tamamen parazitlenir — VT/VF geliştiğini saniyeler içinde anlamanın tek güvenilir yolu **invaziv arteriyel basınç trasesi** veya **SpO₂ pletismografi dalgasıdır**!',
        'ICD Mıknatısı vs Pacemaker Mıknatısı: ICD’ye mıknatıs koymak şoklamayı kapatır (bazen bip sesi verir), ancak **pacemaker fonksiyonunu asenkrona (DOO/VOO) çevirmez**! Hasta aynı zamanda pacemaker bağımlıysa mutlaka ameliyat öncesi kardiyoloji/cihaz teknisyeni ile programlama yapılmalıdır.',
      ],
    },
  ],
  quickChecklist: [
    'Geniş QRS (> 120 ms) taşikardi aksi kanıtlanana kadar VT kabul edildi; Verapamil/Diltiazem kesinlikle dışlandı.',
    'ICD’li hastada güncel (< 6 ay) sorgulama, pacing bağımlılığı, koter/mıknatıs planı ve anteroposterior eksternal defibrilatör pedleri (jeneratörden ≥ 10 cm uzakta!) hazırlandı.',
    'Kronik β-bloker / Amiodaron / Meksiletin ameliyat sabahı verildi; K⁺ ≥ 4,2–4,5 mEq/L ve Mg²⁺ ≥ 2,0 mg/dL optimize edildi.',
    'Nabızsız veya Polimorfik VT’de 200 J asenkron defibrilasyon + KPR; nabızlı monomorfik VT’de 100 J senkronize şok (stabil ilaçta Prokainamid / Amiodaron / Lidokain) hazırlandı.',
    'Polimorfik VT sinüse döndüğünde bazal QTc ölçüldü (normal QTc = akut iskemi; uzun QTc = Torsades → IV MgSO₄ 2 g, Amiodaron VERME!). Post-op kapatılan ICD mutlaka yeniden aktive edildi.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & VT / VF Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Lokal Anestezik Sistemik Toksisitesi (LAST) Protokolü', href: '#arac=emergencies&sub=last', badge: 'Acil' },
    { label: 'Prematüre Ventriküler Kompleksler (PVC / R-on-T)', href: '#arac=comorbidities&sub=premature-ventricular-complexes', badge: 'Komorbidite' },
    { label: 'Koroner Arter Hastalığı (İskemik VT / Skar Re-Entry)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
    { label: 'Wolff-Parkinson-White (Geniş QRS Ayırıcı Tanı: Antidromik/FBI)', href: '#arac=comorbidities&sub=wolff-parkinson-white', badge: 'Komorbidite' },
    { label: 'Esmolol Protokolü (Sempatik VT / Elektriksel Fırtına)', href: '#tedavi=esmolol', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997–4126.',
      note: 'Monomorfik/polimorfik VT akut yönetimi, senkronize kardiyoversiyon (Sınıf I), IV Prokainamid (Sınıf IIa), Elektriksel Fırtınada derin sedasyon/β-bloker/stellat gangliyon bloğu.',
    },
    {
      type: 'trial',
      citation:
        'Ortiz M, Martín A, Arribas F, et al. Randomized comparison of intravenous procainamide vs. intravenous amiodarone for the acute treatment of tolerated wide QRS tachycardia: the PROCAMIO study. Eur Heart J. 2017;38(17):1329–1335.',
      note: 'Hemodinamik stabil monomorfik VT’de IV Prokainamid’in IV Amiodarona kıyasla daha yüksek sonlandırma oranı ve daha az majör kardiyak yan etki göstermesi.',
    },
    {
      type: 'guideline',
      citation:
        'Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS Guideline for Management of Patients With Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death. Circulation. 2018;138(13):e272–e391.',
      note: 'Geniş QRS taşikardi yaklaşımı, Verapamil kontrendikasyonu, iskemik vs uzun QT polimorfik VT ayrımı ve ICD yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Perioperatif VT tetikleyicileri, kronik Amiodaron anestezik etkileşimleri ve ICD/elektrokoter güvenlik protokolleri.',
    },
  ],
};
