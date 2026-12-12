import { ComorbidityDefinition } from '../../types/comorbidities';

export const prematureVentricularComplexes: ComorbidityDefinition = {
  id: 'premature-ventricular-complexes',
  name: 'Prematüre Ventriküler Kompleksler (PVC / VES — Ventriküler Ekstrasistol)',
  englishName:
    'Premature Ventricular Complexes (PVC / VPC / VES) — Benign vs High-Risk Stratification, R-on-T & Intraoperative 6-Cause Checklist',
  shortCode: 'PVC / VES',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Prematüre Ventriküler Kompleks',
    'Prematüre Ventriküler Kontraksiyon',
    'Premature Ventricular Complexes',
    'PVC',
    'VPC',
    'VES',
    'Ventriküler Ekstrasistol',
    'Bigemini',
    'R-on-T',
    'NSVT',
    'CAST',
    'Aritmi',
  ],
  tags: [
    { label: 'İzole PVC Benigndir — Profilaktik Antiaritmik VERME!', tone: 'emerald' },
    { label: 'İntra-Op Ani Sık PVC → SVK Teli / Hipoksi / K⁺ / İskemi!', tone: 'amber' },
    { label: 'R-on-T · Polimorfik · NSVT + İskemi = YÜKSEK RİSK!', tone: 'rose' },
    { label: 'Geniş QRS (> 120 ms) · Diskordan T · Tam Kompansatuar', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC VA/SCD 2022 · AHA/ACC/HRS 2017 · CAST RCT · Stoelting’s 8. Baskı',
  summary:
    'Prematüre ventriküler kompleksler (PVC / VES), His demeti bifurkasyonu altındaki ektopik bir ventriküler odaktan erken çıkan **geniş (> 120 ms), garip morfolojili**, önünde sinüs P dalgası olmayan ve **diskordan ST–T** ile seyreden erken vurulardır; ardından tipik olarak **tam kompansatuar duraklama** (`R₂–R₄ = 2 × R–R`) izlenir. Yapısal olarak normal kalpte izole asemptomatik PVC’ler benigndir — elektif cerrahiyi ertelemez ve **profilaktik antiaritmik (Lidokain / Sınıf IC) VERİLMEZ** (*CAST çalışması: iskemik zeminde asemptomatik PVC’yi Flekainid ile baskılamak mortaliteyi artırmıştır!*). Perioperatif dönemde asıl tehlike: (1) intraoperatif ani sık PVC’nin **hipoksi/hiperkapni, sağ ventriküle giren SVK/PAC teli, miyokard iskemisi, hipokalemi/hipomagnezemi veya LAST/Digoksin toksisitesi** alarmı olması, (2) **R-on-T**, **polimorfik PVC** veya **NSVT**’nin akut iskemi/uzun QT/HFrEF zemininde hızla **VT/VF**’ye ilerleyebilmesidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) İSKEMİK / YAPISAL KALP HASTALIĞINDA ASEMPTOMATİK PVC’LERİ SINIF IC ANTİARİTMİKLE (FLEKAİNİD / PROPAFENON) BASKILAMAYA ÇALIŞMA — MORTALİTEYİ 2,5–3 KAT ARTIRIR (CAST ÇALIŞMASI · ESC 2022 SINIF III)! 2) İNTRAOPERATİF ANİ SIK PVC BAŞLADIĞINDA KÖRLEMESİNE LİDOKAİN PUŞELEMEDEN ÖNCE 60 SANİYEDE HİPOKSİ/EtCO₂, SVK/PAC KILAVUZ TELİ, MİYOKARD İSKEMİSİ (V5 ST!) VE K⁺/Mg²⁺’Yİ KONTROL ET! 3) R-on-T FENOMENİ, POLİMORFİK PVC VEYA NSVT + İSKEMİ/UZUN QT = ANİ VF HABERCİSİDİR — DEFİBRİLATÖRÜ DERHAL HAZIRLA!',
  },
  ecgStrip: {
    patternId: 'premature-ventricular-complexes',
    title: 'Kalibreli EKG Ritim Şeridi — Prematüre Ventriküler Kompleks (PVC / VES)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Bazal Sinüs: 75/dk + 3. Vuru Erken PVC',
    keyFinding: 'Önde Sinüs P Yok · Geniş Garip QRS (160 ms) · Derin Diskordan T · Tam Kompansatuar Duraklama',
    metrics: [
      { label: 'QRS Morfolojisi', value: 'Geniş (160 ms > 120 ms) · Çentikli Garip · Önde P Yok', highlight: true },
      { label: 'ST–T Yönü', value: 'Diskordan (Pozitif QRS’e Karşı Derin Negatif T!)' },
      { label: 'Duraklama (Pause)', value: 'Tam Kompansatuar (R₂–R₄ = 1600 ms = Tam 2 × R–R!)', highlight: true },
      { label: 'PAC’den Farkı', value: 'PVC = Tam Kompansatuar · PAC = Non-Kompansatuar (< 2×)' },
    ],
    caption:
      '3. vuruda önünde sinüs P dalgası olmadan zamanından önce çıkan geniş, çentikli QRS (160 ms) ve ona zıt yönlü derin negatif (diskordan) T dalgası görülüyor. PVC retrograd olarak SA düğümü sıfırlamadığı için bir sonraki sinüs vurusu tam beklenen döngüde gelir (R₂–R₄ = 1600 ms = tam 2 × 800 ms — Tam Kompansatuar Duraklama).',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Cerrahi & İzole PVC',
      value: 'ERTELENMEZ · PROFİLAKTİK İLAÇ YOK',
      detail: 'Normal yapısal kalpte izole asemptomatik monomorfik PVC benigndir; rutin Lidokain/antiaritmik verilmez',
      tone: 'emerald',
    },
    {
      label: 'İntra-Op Ani Sık PVC (İlk 60 sn)',
      value: 'SVK TELİ · SpO₂/EtCO₂ · K⁺/Mg²⁺ · İSKEMİ',
      detail: 'Sağ ventriküle değen SVK/Swan-Ganz teli derhal geri çek; AKG + V5 ST + anestezi derinliğini düzelt!',
      tone: 'amber',
    },
    {
      label: 'Kırmızı Alarm PVC Paternleri',
      value: 'R-on-T · POLİMORFİK · NSVT · HFrEF',
      detail: 'Akut iskemi, uzun QTc veya LVEF < %35 zemininde VT/VF öncüsüdür → Defibrilatör + K⁺/Mg²⁺ + Esmolol/Lidokain!',
      tone: 'rose',
    },
    {
      label: 'Yüksek Kronik PVC Yükü',
      value: '> %10–15 YÜK = PVC KARDİYOMİYOPATİSİ?',
      detail: 'Pre-op sık (> %10/24 sa) PVC veya bigeminide TTE ile LVEF değerlendir (geri döndürülebilir LV disfonksiyonu!)',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Mekanizma & Tam Kompansatuar Duraklama: Ventriküler miyokard veya Purkinje liflerindeki bir odaktan (artmış otomatizm, tetiklenmiş aktivite/EAD-DAD veya skar çevresi mikro-reentry) çıkan erken uyarı, His-Purkinje sistemini kullanmadan kas hücrelerinden yavaş yayıldığı için **geniş (> 120 ms) ve garip QRS + diskordan ST–T** oluşturur. Çoğunlukla AV düğümden retrograd geçip SA düğümü sıfırlamadığı için bir sonraki sinüs vurusu tam zamanında gelir (**Tam Kompansatuar Duraklama: `R₂–R₄ = 2 × R–R`**).',
    'Neden Bigemine PVC Hemodinamiyi Bozabilir?: Çok erken gelen PVC’lerde ventrikül henüz yeterince dolmadığı için atım hacmi çok düşüktür ve periferik nabız oluşturmaz (**nabız açığı / pulse deficit**!). Örneğin sinüs + PVC bigeminisinde EKG 90/dk gösterirken efektif arteriyel nabız aslında **45/dk**’ya düşerek belirgin hipotansiyon ve organ hipoperfüzyonu yapabilir!',
    'Yapısal Kalp Hastalığı = Prognostik Ayrım Çizgisi: Normal kalpte PVC’ler (sıklıkla sağ ventrikül çıkış yolu — **RVOT** kökenli, LBBB morfolojili + inferior eksenli!) benign seyreder (yalnızca > %10–15 kronik yükte geri döndürülebilir **PVC-indüklü kardiyomiyopati** yapabilir). Buna karşılık **akut koroner iskemi, geçirilmiş MI skarı, HFrEF (LVEF < %35) veya uzun QTc** zeminindeki polimorfik PVC, R-on-T ve NSVT, ani **VT/VF** habercisidir!',
  ],
  severityClassification: {
    title: 'PVC Risk Sınıflaması & Perioperatif Anestezi Yaklaşımı (ESC VA/SCD 2022 · Stoelting’s)',
    rows: [
      {
        stage: 'İzole / Nadir Monomorfik Asemptomatik PVC (Yapısal Kalp Normal)',
        criteria: 'Tek morfoloji (örn. RVOT) · Semptom, iskemi, uzun QTc veya LV disfonksiyonu yok',
        anestheticImplication:
          'Tamamen benigndir. Elektif cerrahi ertelenmez, profilaktik antiaritmik başlanmaz; yalnızca hipoksi, hipokalemi ve aşırı katekolaminden kaçınmak yeterlidir.',
      },
      {
        stage: 'Sık Kronik PVC (> %10–15 Yük / Sürekli Bigemini) veya Semptomatik PVC',
        criteria: 'Yüksek ektopi yükü, nabız açığı/çarpıntı veya olası PVC-indüklü LV disfonksiyonu',
        anestheticImplication:
          'Pre-op **TTE (LVEF kontrolü!)**, K⁺/Mg²⁺ ve TSH değerlendirilir; kronik β-bloker sabah devam edilir. İntraoperatif arteriyel dalga formu / pletismografi ile efektif perfüzyon izlenir.',
      },
      {
        stage: 'Yüksek Riskli / Malign PVC Paternleri (R-on-T · Polimorfik · Couplet · NSVT + İskemi / HFrEF / Uzun QT)',
        criteria: 'Önceki T dalgasına düşen R-on-T, ≥ 2 farklı morfoloji (polimorfik), ≥ 3 ardışık PVC (NSVT) veya aktif ST değişikliği/LVEF < %35',
        anestheticImplication:
          'Elektif cerrahi ertelenir (kardiyoloji/iskemi/ICD değerlendirmesi)! İntraoperatif gelişirse: defibrilatör hazırla + 60 sn’de iskemi/SVK teli/hipoksi/K⁺/Mg²⁺ düzelt + **IV Esmolol / Lidokain / Amiodaron** + **IV MgSO₄ 2 g**!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İzole Asemptomatik PVC İçin ASLA Profilaktik Antiaritmik Verme (CAST Dersi!)',
      content:
        'Rutin profilaktik Lidokain infüzyonu veya Sınıf IC (Flekainid/Propafenon) uygulaması perioperatif mortaliteyi azaltmaz, aksine proaritmi, bradikardi ve nörotoksisiteyi artırır. İskemik/yapısal kalp hastalığında Sınıf IC antiaritmikler **KESİNLİKLE KONTRENDİKEDİR (ESC 2022 Sınıf III)**.',
    },
    {
      number: 2,
      title: 'İntraoperatif Ani Sık PVC = 60 Saniyelik “6-Neden” Taraması (İlaçtan Önce!)',
      content:
        'Ameliyathanede aniden sık PVC/bigemini/NSVT başladığında sırayla kontrol et: (1) **SpO₂ & EtCO₂** (hipoksi/hiperkapni!), (2) **SVK / Swan-Ganz kılavuz teli veya ucu** (sağ ventriküle girdiyse 2–3 cm geri çek!), (3) **V5/DII ST segmenti** (akut miyokard iskemisi!), (4) **K⁺ & Mg²⁺** (hiperventilasyon alkalozu K⁺’yı düşürür!), (5) **Anestezi derinliği / ağrı / adrenalinli LA / Efedrin**, (6) **Digoksin / LAST (Bupivakain!) / Uzun QTc**.',
    },
    {
      number: 3,
      title: 'Monitörde Bigemine PVC Varken Kalp Hızına Değil SpO₂ Pletismografisine / Arteriyel Dalga Formuna Bak!',
      content:
        'EKG monitörü hem sinüs vurularını hem PVC’leri sayarak “KH 86/dk” gösterebilir; oysa erken PVC’ler mekanik atım üretmediğinden gerçek efektif nabız **43/dk** olabilir! Pletismografi veya invaziv arter trasesinde her iki vurudan biri boş çıkıyorsa acilen tetikleyiciyi çöz ve hemodinamiyi destekle.',
    },
    {
      number: 4,
      title: 'Hemodinamiyi Bozan / R-on-T / İskemik Sık PVC’de Hedefe Yönelik Tedavi: K⁺/Mg²⁺ + Esmolol / Lidokain / Amiodaron',
      content:
        'Tetikleyiciler düzeltilirken yüksek riskli PVC/NSVT sürüyorsa: **IV MgSO₄ (2 g)** + **K⁺ ≥ 4,0–4,5 mEq/L**; sempatik/iskemik zeminde **IV Esmolol / Metoprolol** veya akut iskemik ventriküler ektopide **IV Lidokain** (1–1,5 mg/kg bolus); yapısal/HFrEF ve dirençli NSVT’de **IV Amiodaron** (150 mg / 10 dk) tercih edilir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler (veya Semptomatik PVC / Yapısal Kalp İçin Verilen Amiodaron / KKB)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kronik β-bloker kesilmesi rebound katekolamin artışıyla sık PVC’leri NSVT veya sürdürülen VT’ye ilerletebilir.',
      },
    ],
    avoid: [
      {
        agent: 'Yapısal / İskemik Kalp Hastalığında Sınıf IC Antiaritmikler (Flekainid, Propafenon) — CAST Çalışması / ESC 2022 Sınıf III!',
        detail:
          'Geçirilmiş MI veya KAH zemininde PVC baskılaması için Sınıf IC kullanımı proaritmi ve ani kardiyak ölümü 2,5–3 kat artırır!',
        alternative: 'β-Bloker (Esmolol / Metoprolol) · Yapısal/dirençli olguda IV Amiodaron · Akut iskemide IV Lidokain',
      },
      {
        agent: 'Asemptomatik İzole PVC’de Rutin Profilaktik Antiaritmik (Lidokain / Amiodaron)',
        detail:
          'Klinik fayda sağlamaz; nörotoksisite, bradikardi/AV blok ve proaritmi riski ekler.',
        alternative: 'Yalnızca düzeltilebilir tetikleyicilerin (O₂, K⁺/Mg²⁺, derinlik, SVK) kontrolü',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler & Miyokardı Katekolamine Duyarlılaştıran Ajanlar (Adrenalinli LA, Efedrin, Ketamin, Hızlı Desfluran, Yüksek Doz Dopamin/Dobutamin)',
        detail:
          'Ventriküler ektopi eşiğini düşürerek izole PVC’leri bigemini, polimorfik PVC veya NSVT’ye çevirebilir.',
      },
      {
        agent: 'Digoksin + Hipokalemi / Hiperventilasyon Alkalozu',
        detail:
          'Ventriküler bigemini, Digoksin toksisitesinin en klasik erken belirtilerindendir; intraoperatif agresif hiperventilasyon serum K⁺’yı düşürerek toksisiteyi anında açığa çıkarır!',
      },
      {
        agent: 'Bupivakain (Yüksek Doz Rejyonal Blok — LAST!) & QT Uzatan İlaçlar (Ondansetron, Droperidol, Haloperidol)',
        detail:
          'Rejyonal blok sonrası yeni sık PVC/geniş QRS gelişimi **Lokal Anestezik Sistemik Toksisitesi (LAST)** erken alarmı olabilir (%20 Lipid Emülsiyonu hazır!); uzun QTc’de R-on-T → Torsades riski doğar.',
      },
    ],
    preferred: [
      {
        agent: 'Tetikleyici Düzeltimi + Elektrolit Optimizasyonu: K⁺ ≥ 4,0–4,5 mEq/L · IV MgSO₄ (2 g) · Normoksi / Normokapni',
        detail: 'İntraoperatif yeni gelişen PVC’lerin büyük çoğunluğunu antiaritmik gerekmeden sonlandırır (IV MgSO₄ sonrası TOF izle!).',
      },
      {
        agent: 'Yüksek Riskli / İskemik / Hemodinami Bozan Sık PVC: IV Esmolol / Metoprolol · Akut İskemide IV Lidokain (1–1,5 mg/kg) · HFrEF’te IV Amiodaron',
        detail: 'Altta yatan mekanizmaya (sempatik/iskemi vs yapısal skar) göre en güvenli kanıta dayalı farmakolojik seçimdir.',
      },
      {
        agent: 'Dengeli Anestezi: Propofol / Sevofluran + Opioid · Hipotansiyonda Fenilefrin · Sugammadeks',
        detail: 'Katekolamin piklerini ve miyokard ektopi irritabilitesini en aza indirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İzole veya Sık Olmayan Asemptomatik Monomorfik PVC (Normal Yapısal Kalp, İskemi/Uzun QTc Yok, Elektrolit Normal)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Benign bulgudur; rutin kardiyoloji ertelemesi, ileri test veya profilaktik antiaritmik gerektirmez.',
    },
    {
      condition: 'Yeni Saptanan Sık Polimorfik PVC, R-on-T, Semptomatik NSVT, Şüpheli Akut İskemi veya Bilinmeyen LVEF’li Çok Sık PVC (> %10–15 / Bigemini)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · TTE / İSKEMİ & KARDİYOLOJİ',
      detail:
        'Altta yatan KAH/iskemi, PVC-indüklü kardiyomiyopati (LVEF), kanalopati (uzun QT) veya ağır elektrolit bozukluğu dışlanmadan elektif vakaya girilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Çarpıntı, presenkop/senkop, anjina, efor dispnesi, bilinen KAH/MI/KKY öyküsü, ailede ani ölüm, diüretik/Digoksin/QT uzatan ilaç kullanımı ve kafein/uyarıcı tüketimi sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Monomorfik vs polimorfik PVC, bazal ST–T iskemisi, geçirilmiş MI Q dalgaları ve **QTc aralığı**.',
        'Serum **K⁺**, **Mg²⁺**, kreatinin; sık kronik PVC/bigemini (> %10 yük) veya yapısal kalp şüphesinde **TTE (LVEF değerlendirmesi!)**.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'İzole PVC anestezi tekniğini kısıtlamaz; temel prensip derin/dengeli anestezi, normoksi, normokapni ve aşırı katekolamin uyarımından kaçınmaktır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII** ritim + **V5** miyokard iskemisi!), **SpO₂ pletismografi dalgası** (bigeminide mekanik nabız açığı takibi!) ve yüksek riskli yapısal kalp/NSVT hastasında defibrilatör hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'SVK veya pulmoner arter kateteri yerleştirilirken monitörde ani PVC/ventriküler koşu çıkarsa **kılavuz teli/kateteri anında 2–3 cm geri çek!**',
        'Aşırı hiperventilasyondan kaçın (respiratuar alkaloz serum K⁺’yı hızla düşürüp ventriküler ektopiyi alevlendirir!).',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksemi, hiperkapni ve titreme kaynaklı sempatik deşarjı önlemek için multimodal analjezi, normotermi ve sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İzole benign PVC rutin PACU izlemiyle yönetilir. İntraoperatif yeni sık polimorfik PVC, R-on-T veya NSVT gelişen hastalarda post-op **12-derivasyon EKG, troponin (iskemi dışlama!), K⁺/Mg²⁺** kontrolü ve telemetri planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pvc-r-on-t-cvc-and-last-pearls',
      title: 'Yatak Başı 4 Kritik Uyarı: R-on-T · SVK Sağ Ventrikül İrritasyonu · Bigemini Nabız Açığı · LAST',
      badge: 'Anestezi İncileri',
      tone: 'rose',
      items: [
        '1) R-on-T Fenomeni: Çok erken bir PVC önceki T dalgasının tepesine/inen koluna (rölatif refrakter dönem — “savunmasız pencere”!) düştüğünde özellikle akut iskemi veya uzun QTc’de saniyeler içinde **Polimorfik VT / VF** başlatabilir — hemen defibrilatör + IV MgSO₄ 2 g + K⁺ + iskemi düzeltimi!',
        '2) SVK / Swan-Ganz Kılavuz Teli: Santral kateterizasyon sırasında kılavuz telin > 18–20 cm ilerletilmesi sağ ventrikül endokardını uyararak anında PVC/NSVT (ve nadir olarak RBBB + LBBB hastasında tam kalp bloğu!) tetikler → teli anında birkaç santimetre geri çek!',
        '3) Bigemini Nabız Açığı (Pulse Deficit): Ventriküler bigeminide EKG hızı 80–90/dk görünürken periferik nabız/pletismografi 40–45/dk’ya düşüp hipotansiyon yapabilir — her zaman arter/SpO₂ dalga formunu EKG ile eşleştir!',
        '4) Rejyonal Blok Sonrası Yeni Sık PVC = LAST Alarmı!: Bupivakain/Ropivakain bloğu sonrası dakikalar içinde yeni sık PVC, geniş QRS veya bradikardi gelişirse **Lokal Anestezik Sistemik Toksisitesi (LAST)** düşün ve **%20 Lipid Emülsiyonu** protokolünü derhal hazırla!',
      ],
    },
  ],
  quickChecklist: [
    'İzole asemptomatik monomorfik PVC’nin benign olduğu doğrulandı — elektif cerrahi ertelenmedi ve profilaktik antiaritmik (özellikle yapısal kalpte Sınıf IC!) verilmedi.',
    'Sık kronik PVC / bigemini (> %10 yük) veya yapısal kalp şüphesinde pre-op TTE (LVEF), QTc ve K⁺/Mg²⁺ kontrol edildi.',
    'İntraoperatif ani sık PVC gelişiminde ilaçtan önce 60 sn’de SpO₂/EtCO₂, SVK/PAC kılavuz teli, V5 ST iskemisi, K⁺/Mg²⁺, anestezi derinliği ve LAST/Digoksin tarandı.',
    'Ventriküler bigeminide nabız açığını saptamak için SpO₂ pletismografi/arteriyel dalga formu takip edildi.',
    'R-on-T, polimorfik PVC, NSVT veya hemodinamik bozulmada defibrilatör hazırlandı; K⁺/Mg²⁺ + Esmolol / Lidokain / Amiodaron (mekanizmaya göre) uygulandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & VT / VF Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Lokal Anestezik Sistemik Toksisitesi (LAST) Protokolü', href: '#arac=emergencies&sub=last', badge: 'Acil' },
    { label: 'Koroner Arter Hastalığı (İskemik PVC / VT Riski!)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
    { label: 'Prematüre Atriyal Kontraksiyonlar (PAC vs PVC Ayırıcı Tanı)', href: '#arac=comorbidities&sub=premature-atrial-contractions', badge: 'Komorbidite' },
    { label: 'Esmolol Protokolü (Sempatik / İskemik PVC Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997–4126.',
      note: 'PVC risk sınıflaması, PVC-indüklü kardiyomiyopati (> %10 yükte TTE/ablasyon), yapısal kalpte Sınıf IC yasağı (Sınıf III) ve β-bloker/Amiodaron/Lidokain seçimi.',
    },
    {
      type: 'guideline',
      citation:
        'Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS Guideline for Management of Patients With Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death. Circulation. 2018;138(13):e272–e391.',
      note: 'Asemptomatik izole PVC’lerde profilaktik antiaritmikten kaçınma ve yüksek riskli ventriküler ektopinin yönetimi.',
    },
    {
      type: 'trial',
      citation:
        'Echt DS, Liebson PR, Mitchell LB, et al. Mortality and morbidity in patients receiving encainide, flecainide, or placebo. The Cardiac Arrhythmia Suppression Trial (CAST). N Engl J Med. 1991;324(12):781–788.',
      note: 'MI sonrası asemptomatik PVC’leri Sınıf IC ilaçlarla baskılamanın aritmik ölüm ve toplam mortaliteyi belirgin artırdığını gösteren dönüm noktası çalışma.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'İntraoperatif PVC’nin 6 temel düzeltilebilir nedeni, santral kateter irritasyonu, hiperventilasyon hipokalemisi ve anestezi yaklaşımı.',
    },
  ],
};
