import { ComorbidityDefinition } from '../../types/comorbidities';

export const ebsteinAnomaly: ComorbidityDefinition = {
  id: 'ebstein-anomaly',
  name: 'Ebstein Anomalisi',
  englishName: 'Ebstein Anomaly (ORPHA:1880) — Perioperative Tricuspid Malformation, WPW Arrhythmia & R→L Shunt Management',
  shortCode: 'Ebstein',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:1880',
  aliases: [
    'Ebstein',
    'Ebstein Anomalisi',
    'Ebstein Anomaly',
    'ORPHA:1880',
    'WPW',
    'Wolff-Parkinson-White',
    'Pre-eksite AF',
    'Atriyalize RV',
    'Cone Prosedürü',
    'Glenn Şantı',
    'Himalaya P Dalgası',
    'ACHD',
    'Konjenital Kalp Hastalığı',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:1880 · Öksüz Hastalık', tone: 'indigo' },
    { label: '%15–25 WPW · Pre-Eksite AF’de AV Bloker YASAK!', tone: 'rose' },
    { label: '>%80 PFO/ASD · SIFIR Hava & PVR Düşük', tone: 'amber' },
    { label: 'SVK / PAC Aritmi & Perforasyon Riski', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'Nadir Hastalık & ACHD Kılavuzu · ORPHA:1880 · ESC ACHD 2020 · AHA/ACC ACHD 2018 · Stoelting’s 8. Baskı',
  summary:
    'Ebstein anomalisi (prevalans 1–9/100.000; tüm konjenital kalp hastalıklarının <%1’i), triküspit kapağın septal ve posterior yaprakçıklarının sağ ventrikül apeksine doğru yer değiştirmesi (≥ 8 mm/m²) ile karakterize nadir bir konjenital anomalidir. Dev sağ atriyum, incelmiş “atriyalize” RV, küçük fonksiyonel RV, ileri triküspit yetmezliği (TY), >%80 olguda PFO/ASD üzerinden sağdan-sola (R → L) şant ve %15–25 olguda Wolff-Parkinson-White (WPW) aksesuar yolları bir aradadır. Anestezi yönetiminin dört kırmızı çizgisi: pre-eksite AF’de AV düğüm blokerlerinden kesin kaçınma, katı sıfır hava kabarcığı, düşük PVR/korunmuş SVR ve gereksiz SVK/PAC’den kaçınmaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) WPW + PRE-EKSİTE ATRİYAL FİBRİLASYONDA (GENİŞ DÜZENSİZ TAŞİKARDİ) ADENOZİN, VERAPAMİL, DİLTİAZEM, DİGOKSİN, β-BLOKER VE AMİODARON KESİNLİKLE VERME — aksesuar yoldan kontrolsüz iletimle saniyeler içinde VENTRİKÜLER FİBRİLASYON (VF) yapar! Derhal SENKRONİZE DC KARDİYOVERSİYON (veya stabilse IV Prokainamid) uygula! 2) >%80 PFO/ASD NEDENİYLE TÜM IV HATLARDA SIFIR HAVA KABARCIĞI & N₂O YASAĞI! 3) GEREKSİZ SVK/PAC TAKMA — atriyalize RV teması malign aritmi tetikler, kateter PFO’dan sol kalbe geçebilir ve termodilüsyon debi YANLIŞ ölçer! 4) PVR’yi artıran hipoksi, hiperkapni, asidoz ve yüksek PEEP’ten kaçın!',
  },
  cockpitHighlights: [
    {
      label: 'Aritmi Alarmı (%15–25 WPW!)',
      value: 'Göğüste Hazır Defibrilatör Pedi',
      detail: 'Sağ taraflı/çoklu aksesuar yollar çok sıktır; pre-eksite AF’de AV bloker YASAK → Acil DC Şok / Prokainamid',
      tone: 'rose',
    },
    {
      label: 'Şant & Paradoksal Emboli',
      value: '>%80 PFO / ASD · SIFIR Hava',
      detail: 'R → L şant ve paradoksal inme riski çok yüksektir; N₂O kullanma, tüm IV hatlara 0,2 µm hava filtresi tak',
      tone: 'amber',
    },
    {
      label: 'Küçük Fonksiyonel RV Yönetimi',
      value: 'PVR Düşük · SVR Korunmuş · Övolemi',
      detail: 'Yüksek PEEP/hipoksi/hiperkapni hem TY’yi hem R → L şantı fırlatır; aşırı sıvı LV’yi sıkıştırır!',
      tone: 'sky',
    },
    {
      label: 'İndüksiyon & Kateter Tuzağı',
      value: 'Dev RA = Gecikmiş IV Etki · PAC Yok',
      detail: 'Dev sağ atriyumda IV ilaç göllenebilir (erken ek doz verme!); zorunluysa SVK teli kısa tutulur, TEE tercih edilir',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Apikal Yer Değiştirme & “Atriyalize” Sağ Ventrikül: Triküspit septal/posterior yaprakçıkların RV içine doğru ≥ 8 mm/m² kaymasıyla sağ ventrikülün giriş kısmı fonksiyonel olarak dev sağ atriyuma katılır (“atriyalize RV”). Geriye küçük, zayıf bir fonksiyonel RV ve ağır triküspit yetmezliği (TY) kalır; şişen sağ kalp interventriküler septumu sola iterek sol ventrikül doluşunu da (ventriküler interdependans) bozar.',
    'Yüksek Oranlı PFO / ASD & Sağdan-Sola Şant (>%80): Yüksek sağ atriyum basıncı PFO/ASD üzerinden sağdan-sola şant oluşturur → eforla veya anestezi altında (SVR ↓ veya PVR ↑) ani desatürasyon (siyanoz) ve venöz hava/DVT pıhtısının beyne geçmesiyle paradoksal inme riski doğar.',
    'WPW & Çoklu Sağ Aksesuar Yollar (%15–25): Ebstein anomalisi aksesuar yolların (WPW) en sık eşlik ettiği yapısal kalp hastalığıdır. Genişlemiş sağ atriyum aynı zamanda atriyal fibrilasyon/flutter ürettiğinden, aksesuar yol + AF birleşimi (“pre-eksite AF”) hızla ventriküler fibrilasyona (VF) ve ani ölüme dönüşebilir!',
    'İndüksiyon Farmakokinetiğinde Çift Etki: (1) Dev sağ atriyumda kan göllenmesi nedeniyle IV ilaçların kalpten çıkış/dolaşım süresi uzayıp ETKİ BAŞLANGICI GECİKEBİLİR (erken ek doz verilirse derin aşırı doz/hipotansiyon olur!). (2) Belirgin R → L şant varsa inhalasyon indüksiyonu YAVAŞLAR, akciğeri atlayan IV ilaçlar ise şant oranında hızlı pik yapabilir → yavaş, sabırlı titre et!',
  ],
  severityClassification: {
    title: 'Ebstein Anomalisi Klinik Spektrumu (Carpentier / Celermajer · ESC ACHD 2020)',
    rows: [
      {
        stage: 'Hafif – Orta Ebstein (Carpentier Tip A–B)',
        criteria: 'Sınırlı apikal yer değiştirme · İyi korunmuş fonksiyonel RV · Hafif–orta TY · İstirahatte normal SpO₂',
        anestheticImplication:
          'Hemodinamik olarak genellikle iyi tolere edilir; ancak WPW/SVT taraması, göğüste hazır defibrilatör pedi ve sıfır hava kabarcığı kuralı yine de ZORUNLUDUR!',
      },
      {
        stage: 'Ciddi Ebstein (Carpentier Tip C–D · Siyanotik / İleri RV Disfonksiyonu)',
        criteria: 'Ağır yaprakçık tutulumu / “tethering” · Çok küçük fonksiyonel RV · Ciddi TY · İstirahatte R → L şant (siyanoz) · Sık SVT/AF/WPW · Dev “kutu” kardiyomegali',
        anestheticImplication:
          'Çok yüksek perioperatif aritmi, akut RV yetmezliği ve derin R → L desatürasyon riski! Elektif majör cerrahi öncesi ACHD/Kardiyoloji (gerekirse WPW ablasyonu / Cone onarımı) değerlendirmesi ve post-op YBÜ şarttır.',
      },
      {
        stage: 'Cerrahi Onarım Sonrası Ebstein (Cone Onarımı · Biyoprotez · 1,5-Ventrikül Glenn)',
        criteria: 'Triküspit rekonstrüksiyonu veya biyoprotez ± Çift Yönlü Glenn (SVC → PA anastomozu) ± geçirilmiş ablasyon/pacemaker',
        anestheticImplication:
          'Biyoprotez varsa ESC 2023 İE profilaksisi ve PAC yasağı geçerlidir. Glenn şantı varsa SVC basıncı doğrudan PA basıncıdır → düşük PEEP / spontan solunum hayatidir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'WPW & Aritmi Hazırlığı: Göğüste Defibrilatör Pedi · Pre-Eksite AF’de AV Düğüm Blokerleri YASAK!',
      content:
        'Pre-op 12-derivasyonlu EKG’de kısa PR / delta dalgası (WPW) ve geçirilmiş ablasyon öyküsü mutlaka kontrol edilir (gizli/intermitan aksesuar yollar bazal EKG’de normal görünebilir!). Geniş düzensiz taşikardi (pre-eksite AF) gelişirse Adenozin, Verapamil, Diltiazem, Digoksin, β-bloker veya Amiodaron VERME — derhal senkronize DC şok veya (stabilse) IV Prokainamid uygula!',
    },
    {
      number: 2,
      title: 'PVR’yi Düşük, SVR’yi Korunmuş Tut (Küçük Fonksiyonel RV + R → L Şant Dengesi)',
      content:
        'Hipoksi, hiperkapni, asidoz, N₂O ve yüksek PEEP PVR’yi artırarak hem TY’yi hem PFO/ASD üzerinden R → L şantı fırlatır. Aynı şekilde tek-doz yüksek spinal veya derin vazodilatasyonla SVR’nin düşmesi de R → L desatürasyonu ve RV koroner iskemisini tetikler → Noradrenalin veya PVR’yi artırmayan Vazopressin ile OAB’yi koru.',
    },
    {
      number: 3,
      title: 'TÜM IV Hatlarda Katı “Sıfır Hava Kabarcığı” & N₂O Yasağı (>%80 PFO/ASD!)',
      content:
        'Yüksek sağ atriyum basıncı nedeniyle venöz hava kabarcıkları ve DVT pıhtıları doğrudan sistemik/serebral dolaşıma geçer. 0,2 mikron hava filtresi, titiz hava tahliyesi, oturur pozisyon yasağı ve erken post-op DVT profilaksisi şarttır.',
    },
    {
      number: 4,
      title: 'Gereksiz SVK ve PAC’den Kaçın — Atriyalize RV Mekanik Aritmi & Yanlış Yerleşim Tuzağı!',
      content:
        'İncelmiş atriyalize RV ventriküler miyokard içerdiği için kılavuz tel temasında kolayca SVT/VT/VF ve hatta perforasyon gelişebilir; ayrıca kateter PFO/ASD’den sol atriyuma geçebilir ve ileri TY’de PAC termodilüsyon debi tamamen hatalı çıkar. Zorunlu SVK’da teli SVC–RA bileşkesinde kısa tut; hemodinamik izlemde TEE kullan.',
    },
    {
      number: 5,
      title: 'IV İndüksiyonda Sabırlı Titre Et (Dev Sağ Atriyum Gecikmesi) & Sempatik Aritmi Tetikleyicilerini Dışla',
      content:
        'Dev sağ atriyumda IV ilaçların göllenmesi nedeniyle indüksiyon yanıtı gecikebilir — acele ek bolus yapıp ani hipotansiyon yaratma! Aksesuar yoldan taşiaritmiyi tetikleyen Ketamin, Efedrin, Pankuronyum, rutin Atropin ve yüzeyel anestezi ağrısından kaçın.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kardiyak Ritim & Hız (1. Öncelik!)',
      direction: 'stable',
      target: 'Sinüs Ritmi · 70 – 90 atım/dk (Taşikardi/SVT ve < 60/dk bradikardiden kaçın)',
      rationale:
        'Sempatik taşikardi WPW/SVT/AF tetikler; bradikardi ise ağır TY’de diyastolik hacim yükünü artırır.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (SpO₂ bazalde/≥ %95 · EtCO₂ 30–35 · pH normal · N₂O ve yüksek PEEP yok)',
      rationale:
        'Küçük fonksiyonel RV ard yük artışını hiç tolere edemez; PVR yükseldiğinde TY ve R → L şant hızla artar.',
    },
    {
      parameter: 'Ard Yük (SVR / OAB)',
      direction: 'up',
      target: 'Korunmuş (OAB ≥ 65–70 mmHg · Vazopressin veya Noradrenalin)',
      rationale:
        'SVR düşüşü PFO/ASD üzerinden sağdan-sola şantı artırıp derin hipoksemi ve RV koroner iskemisi yapar.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'avoid_swing',
      target: 'Dar Övolemi (Hipovolemi = Düşük Debi · Aşırı Sıvı = Dev RA/RV Şişmesi + R → L ↑ + LV Sıkışması)',
      rationale:
        'Küçük fonksiyonel RV yeterli doluş ister ama aşırı sıvı septumu sola iterek sol ventrikül doluşunu bozar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Antiaritmikler (WPW / SVT / AF Kontrolü — Propafenon, Flekainid, Sotalol, Amiodaron vb.)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale: 'Perioperatif malign SVT / pre-eksite AF nüksünü önler (Sotalol/Amiodaron varsa QT takibi!).',
      },
      {
        drugClass: 'Antikoagülanlar (Geçirilmiş Paradoksal İnme, AF veya Biyoprotez İlk 3–6 Ay)',
        action: 'individualize',
        actionLabel: 'ASRA 2025’E GÖRE YÖNET',
        timing: 'Cerrahi kanama riskine göre kesme/yeniden başlama planlanır; post-op DVT/paradoksal inme riski nedeniyle gereksiz uzun ara verilmez',
        rationale: 'Dev sağ atriyum + AF + PFO üçlüsü çok yüksek paradoksal tromboemboli riski taşır.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023)',
        action: 'individualize',
        actionLabel: 'SİYANOTİK EBSTEİN · BİYOPROTEZ · ÖNCEKİ İE’DE ZORUNLU',
        timing: 'Asiyanotik doğal Ebstein’da rutin profilaksi önerilmez; ancak siyanotik (R → L şantlı) onarılmamış Ebstein, triküspit biyoprotezi, cerrahi protez halkası (ilk 6 ay) veya geçirilmiş İE varsa yüksek riskli dental işlemlerde ZORUNLUDUR!',
        rationale: 'ESC 2023 yüksek riskli konjenital/protez sınıflamasına uygundur.',
      },
    ],
    avoid: [
      {
        agent: 'WPW + Pre-Eksite AF’de AV Düğüm Blokerleri (Adenozin, Verapamil, Diltiazem, Digoksin, β-Blokerler, Amiodaron)',
        detail:
          'AV düğüm iletimini bloke edip tüm atriyal impulsları hızlı aksesuar yola yönlendirerek ani VENTRİKÜLER FİBRİLASYON (VF) ve kardiyak arrest tetikler!',
        alternative: 'Unstabilse DERHAL Senkronize DC Kardiyoversiyon; stabilse IV Prokainamid (veya İbutilid).',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basıncı',
        detail: 'PVR’yi artırarak TY ve R → L şantı fırlatır; N₂O ayrıca paradoksal hava embolisi durumunda gaz kabarcığını hızla büyütür.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük plato basıncı ve düşük-orta PEEP (0–5 cmH₂O).',
      },
      {
        agent: 'Sempatomimetik / Aritmojenik İlaçlar (Ketamin, Efedrin, Pankuronyum, Rutin Atropin, Yüksek Doz Desfluran Artışı)',
        detail: 'Katekolamin artışı ve taşikardi WPW/aksesuar yol üzerinden dirençli SVT veya pre-eksite AF başlatabilir.',
        alternative: 'İndüksiyonda Etomidat/Opioid + Roküronyum/Sisatrakuryum + Sugammadeks; vazopressörde Vazopressin veya Noradrenalin.',
      },
      {
        agent: 'Ciddi / Siyanotik Ebstein’da Tek-Doz Yüksek Spinal Anestezi',
        detail: 'Ani SVR ve venöz dönüş çöküşü R → L şantı derinleştirir ve küçük fonksiyonel RV’nin doluşunu/perfüzyonunu bozar.',
        alternative: 'Genel anestezi, periferik sinir bloğu veya (obstetride!) çok yavaş titre edilen düşük doz epidural analjezi.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu (Dev Sağ Atriyum Gecikmesi + SVR Düşüşü!)',
        detail: 'Dev sağ atriyumda göllenme nedeniyle geciken etkiyi “yetersiz doz” sanıp hızla ek bolus yapmak şiddetli SVR düşüşü ve R → L desatürasyona yol açar → Etomidat veya çok yavaş sabırlı titrasyon tercih edilir.',
      },
      {
        agent: 'Neostigmin + Atropin/Glikopirolat Reversali',
        detail: 'Antikolinerjik bileşen taşikardi/SVT tetikleyebilir → Roküronyum + Sugammadeks çok daha güvenlidir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon & İdame: Etomidat + Opioid (Fentanil / Remifentanil) + Roküronyum + Sugammadeks · O₂/Hava ile Sevofluran veya Yavaş Titre TIVA',
        detail: 'Aksesuar yol refrakterliğini bozmadan, SVR ve kalp hızını en stabil tutan yaklaşımdır.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Vazopressin (0,01–0,04 Ü/dk) veya Noradrenalin',
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselttiği için hem R → L şantı azaltır hem RV koroner perfüzyonunu korur.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum + SVR Korunması!)',
        detail: 'Özellikle 1,5-ventrikül Glenn şantı olan onarılmış Ebstein hastalarında pozitif basınçlı ventilasyonun zararlı etkisinden tamamen kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tedavi Edilmemiş Semptomatik WPW / Tekrarlayan Pre-Eksite AF veya Dekompanse Sağ Kalp Yetmezliği / İleri Siyanoz — Elektif Orta/Yüksek Riskli Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE EPS/ABLASYON & ACHD DEĞERLENDİRMESİ',
      detail:
        'ESC ACHD 2020 & AHA/ACC ACHD 2018: Semptomatik aksesuar yol/SVT varsa elektif cerrahi öncesi kateter ablasyonu (ve gerekirse Cone kapak onarımı) değerlendirilmelidir.',
    },
    {
      condition: 'Stabil Hafif–Orta veya Başarılı Onarılmış / Ablasyon Yapılmış Ebstein (Kompanse RV, Aritmi Kontrol Altında)',
      decision: 'proceed',
      decisionLabel: 'WPW & SIFIR HAVA PROTOKOLÜYLE İLERLENEBİLİR',
      detail: 'Göğüste hazır defibrilatör pedi, sıfır hava kabarcığı, N₂O’suz anestezi ve düşük PVR ile elektif cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Çarpıntı/SVT/senkop öyküsü (WPW!), geçirilmiş kateter ablasyonu, efor dispnesi/siyanoz (R → L şant!), geçirilmiş paradoksal inme/TIA ve cerrahi öykü (Cone onarımı, biyoprotez, 1,5-ventrikül Glenn şantı) ayrıntılı sorgulanmalıdır.',
        'Bazal oda havası SpO₂ ve sağ kalp yetmezliği bulguları (hepatomegali, ödem) kaydedilmelidir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG (KRİTİK!): Kısa PR + delta dalgası (WPW — sağ aksesuar yollar!), dev sivri “Himalaya” P dalgaları, geniş/atipik RBBB, 1. derece AV blok ve bazal ritim (sinüs vs AF/flutter).',
        'Transtorasik Ekokardiyografi (TTE) / CMR: Apikal yer değiştirme (≥ 8 mm/m²), fonksiyonel RV boyutu ve sistolik fonksiyonu, TY şiddeti, PFO/ASD şant yönü (renkli/kontrast) ve LV boyutu/fonksiyonu (sol ventrikül non-kompaksiyonu %15–20 olguda eşlik edebilir!).',
        'Laboratuvar: Serum K⁺ ve Mg²⁺ (hipokalemi/hipomagnezemi aksesuar yol taşiaritmisini tetikler → K⁺ > 4,0 mEq/L hedefle!), hemogram/Hct (siyanotikse sekonder eritrositoz!), KCFT ve INR (hepatik konjesyon!).',
      ],
      optimizationAndConsults: [
        'Ciddi Ebstein, aktif WPW veya 1,5-ventrikül Glenn onarımı varsa ACHD/Elektrofizyoloji konsültasyonu ve post-op telemetrili HDU/YBÜ planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid ile sabırlı/yavaş titre indüksiyon (dev RA gecikmesi!), O₂/Hava ile Sevofluran/TIVA (N₂O YOK!), Roküronyum + Sugammadeks.',
        'Rejyonal Anestezi: Periferik sinir blokları (özellikle Glenn şantında!) idealdir; obstetrikte yavaş titre epidural analjezi iyi tolere edilirken tek-doz yüksek spinalden kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + **İNDÜKSİYON ÖNCESİ GÖĞÜSTE HAZIR DEFİBRİLATÖR/KARDİYOVERSİYON PEDLERİ** (mutlaka!).',
        'Orta–ciddi Ebstein veya majör cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter + TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ (sıfır hava!).',
        'SVK / PAC / TEE: Gereksiz SVK’dan kaçın (atriyalize RV aritmi/perforasyon riski!); şartsa teli kısa tut. **PAC (Swan-Ganz) önerilmez** (TY nedeniyle termodilüsyon hatalı + aritmi/PFO geçiş riski!). Majör cerrahide **TEE** en güvenli monitördür.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Vazopressin/Noradrenalin ve antiaritmik (IV Prokainamid erişimi + DC defibrilatör) hazır olmalıdır; dev sağ atriyum nedeniyle IV indüksiyon ilacının etki süresi beklenmeden erken tekrar bolus yapılmaz.',
        'Cerrahi boyunca sinüs ritmi (HR 70–90/dk), düşük PVR, korunmuş OAB, normotermi ve dar övolemi sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Düşük tidal volüm (6–8 mL/kg), düşük plato basıncı, düşük-orta PEEP (0–5 cmH₂O), normokapni/hafif hipokapni ve uygun oksijenasyonla PVR en düşük düzeyde tutulur (Glenn şantı varsa en düşük havayolu basıncı ve erken spontan solunum hayati önem taşır!).',
        'Oturur pozisyon kesinlikle dışlanır; laparoskopide düşük CO₂ insuflasyon basıncı (≤ 10–12 mmHg) ve sık PaCO₂ takibi uygulanır.',
      ],
      emergenceAndExtubation: [
        'Ağrı, öksürük/Valsalva (ani R → L şant!) ve sempatik taşikardiyi (WPW/SVT tetikleyici!) önleyerek tam NMB geri dönüşü (Sugammadeks) ile sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ciddi Ebstein veya WPW öykülü hastalar post-op 24–48 saat sürekli EKG telemetrisi olan HDU/YBÜ’de SVT/AF, SpO₂, nörolojik durum ve sıvı dengesi açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Ağrıya bağlı katekolamin taşikardisini (SVT tetikleyici!) önleyen multimodal analjezi (rejiyonal blok + parasetamol + titre opioid; aşırı sedasyon/hiperkapniden kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken mekanik + farmakolojik DVT profilaksisi (paradoksal inme önlemi!), serum K⁺/Mg²⁺ takibi ve kronik antiaritmiklerin kesintisiz sürdürülmesi sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ebstein-glenn-lvnc-and-pregnancy',
      title: '1,5-Ventrikül (Glenn) Şantı, LV Non-Kompaksiyonu & Gebelikte Ebstein İncileri',
      badge: 'Öksüz Hastalık Özel Notları',
      tone: 'indigo',
      items: [
        '1,5-Ventrikül Onarımı (Çift Yönlü Glenn Şantı): Ağır RV disfonksiyonlu onarılmış Ebstein hastalarında SVC doğrudan pulmoner artere bağlanmıştır (üst vücut venöz kanı pasif olarak akciğere akar!). Bu hastalarda yüksek PEEP, hiperkapni, hipoksi veya hipovolemi pasif pulmoner akımı keser; üst ekstremite SVK basıncı doğrudan PA basıncını yansıtır ve erken ekstübasyon/spontan solunum altın standarttır.',
        'Sol Ventrikül Non-Kompaksiyonu (%15–20 Eşlikçi!): Ebstein hastalarının belirgin bir kısmında sol ventrikül miyokardında da non-kompaksiyon (LVNC) bulunabilir → pre-op TTE’de yalnızca sağ kalbe değil, sol ventrikül sistolik/diyastolik fonksiyonuna da mutlaka bakılmalıdır.',
        'Gebelikte Ebstein & Lityum Öyküsü: Gebelikteki +%40–50 plazma hacim artışı TY, R → L şant ve SVT/WPW ataklarını belirgin artırır. Yavaş titre edilen düşük doz epidural analjezi, sol lateral yatış, sıfır hava kabarcığı, göğüste hazır defibrilatör pedi ve hızlı IV oksitosin bolusundan kaçınma (SVR ↓ → R → L şant ↑!) standart yaklaşımdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ebstein Anomalisinde Pre-Eksite AF (WPW) & Akut RV Yetmezliği / R → L Desatürasyon Krizi',
    subtitle: 'Geniş düzensiz hızlı taşikardi (VF riski!) VEYA ani O₂’ye dirençli SpO₂ çöküşü + hipotansiyon',
    triggers: [
      'Ağrı, yüzeyel anestezi, hipokalemi, sempatomimetik ilaçlar veya SVK kılavuz tel temasıyla tetiklenen WPW / SVT / pre-eksite AF',
      'Hipoksi, hiperkapni, N₂O, yüksek PEEP veya ani SVR düşüşüyle (spinal/propofol) tetiklenen akut RV yetmezliği ve R → L şant',
    ],
    recognition: [
      'Pre-Eksite AF (WPW): Çok hızlı (> 180–220/dk), DÜZENSİZ, geniş ve değişken morfolojili QRS kompleksleri + hızlı hipotansiyon/şok (saniyeler içinde VF’ye dönebilir!).',
      'Akut RV Yetmezliği / R → L Krizi: Ani O₂’ye dirençli SpO₂ düşüşü, EtCO₂ düşüşü, hipotansiyon; TEE’de aşırı şişmiş sağ kalp ve sola kaymış septum.',
    ],
    immediateSteps: [
      '1. PRE-EKSİTE AF (WPW) — HEMODİNAMİK UNSTABİLSE DERHAL SENKRONİZE DC KARDİYOVERSİYON (100–200 J BİFAZİK)! AV düğüm blokerlerini (Adenozin, Verapamil, Diltiazem, Digoksin, β-bloker, Amiodaron) ASLA VERME! Hasta hemodinamik olarak stabilse IV Prokainamid (20–50 mg/dk infüzyon; QRS > %50 uzarsa veya hipotansiyonda dur) kullan.',
      '2. DAR-KOMPLEKS DÜZENLİ SVT (ORTODROMİK AVRT) İSE: Vagal manevra veya (yalnızca kesin dar düzenli QRS’te + defibrilatör şarjda hazırken!) IV Adenozin 6 mg → 12 mg; unstabilse doğrudan senkronize DC şok.',
      '3. AKUT R → L DESATÜRASYON / RV YETMEZLİĞİ: %100 O₂ ver, N₂O’yu kapat, PEEP’i düşür, hiperkapni/asidozu hızla düzelt ve derhal Vazopressin (0,01–0,04 Ü/dk) veya Noradrenalin ile SVR/OAB’yi yükselterek R → L şantı geri çevir!',
      '4. ŞİDDETLİ RV DEKOMPANSASYONU: Aşırı sıvı yükünü durdur, inhale Nitrik Oksit (iNO) ve yüksek OAB eşliğinde dikkatli inotrop (Milrinon / Dobutamin — aritmi takibiyle!) değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Acil Kardiyoversiyon Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyonlu EKG incelendi: WPW (kısa PR / delta dalgası?), Himalaya P, RBBB, AF/flutter ve serum K⁺ (> 4,0) / Mg²⁺ optimize edildi.',
    'Pre-op TTE/CMR görüldü: Fonksiyonel RV boyutu, TY şiddeti, PFO/ASD şant yönü, bazal SpO₂, LV non-kompaksiyonu ve geçirilmiş onarım (Cone / Biyoprotez / Glenn).',
    'İndüksiyon öncesi göğüste hazır defibrilatör/kardiyoversiyon pedleri yerleştirildi; pre-eksite AF’de AV bloker yasağı ekiple teyit edildi.',
    'TÜM IV hatlarda 0,2 µm hava filtresi / katı “sıfır hava kabarcığı” sağlandı; N₂O, Ketamin, Efedrin ve gereksiz SVK/PAC plandan çıkarıldı.',
    'Dev sağ atriyum nedeniyle IV indüksiyon ilaçlarının sabırlı titre edilmesi, düşük PEEP (0–5 cmH₂O) ve Vazopressin/Noradrenalin hazır.',
    'Post-op 24–48 saat sürekli EKG telemetrisi (HDU/YBÜ), erken DVT profilaksisi ve kronik antiaritmiklerin devamı planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon (WPW / Pre-Eksite AF)', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Kritik' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Triküspit Yetmezliği (PVR & RV Yönetimi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
    { label: 'Atriyal Septal Defekt (Paradoksal Emboli & Şant)', href: '#arac=comorbidities&sub=atrial-septal-defect', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'Orphanet: Ebstein malformation of the tricuspid valve (ORPHA:1880 · ICD-10: Q22.5 · OMIM: 224700). Prevalence 1–9 / 100,000.',
      note: 'Nadir konjenital triküspit malformasyonu tanımı, Cone rekonstrüksiyonu, 1,5-ventrikül onarımı ve supraventriküler aritmi/ani ölüm profili.',
    },
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'Ebstein anomalisinde cerrahi/ablasyon endikasyonları, PFO kapatma değerlendirmesi, LV non-kompaksiyonu ve gebelik/perioperatif risk.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease & Brugada J et al. 2019 ESC SVT Guidelines.',
      note: 'WPW ve pre-eksite atriyal fibrilasyonda AV düğüm blokerlerinin kesin kontrendikasyonu (DC kardiyoversiyon / Prokainamid) ve ACHD yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Ebstein Anomaly) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Dev sağ atriyumda gecikmiş IV indüksiyon kinetiği, atriyalize RV SVK aritmi/perforasyon riski, PAC termodilüsyon hatası ve 1,5-ventrikül Glenn fizyolojisi.',
    },
  ],
};
