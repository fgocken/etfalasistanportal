import { ComorbidityDefinition } from '../../types/comorbidities';

export const ventricularSeptalDefect: ComorbidityDefinition = {
  id: 'ventricular-septal-defect',
  name: 'Ventriküler Septal Defekt (VSD)',
  englishName: 'Ventricular Septal Defect (VSD) — Perioperative Shunt Physiology, PVR/SVR Balance & Eisenmenger Management',
  shortCode: 'VSD',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'VSD',
    'Ventriküler Septal Defekt',
    'Ventricular Septal Defect',
    'Perimembranöz VSD',
    'Suprakristal VSD',
    'Müsküler VSD',
    'Maladie de Roger',
    'Eisenmenger',
    'Non-Restriktif VSD',
    'Paradoksal Hava Embolisi',
    'Qp/Qs',
    'ACHD',
    'Konjenital Kalp Hastalığı',
  ],
  tags: [
    { label: 'PVR / SVR Oranı Şantı Belirler!', tone: 'sky' },
    { label: 'TÜM IV Hatlarda SIFIR Hava!', tone: 'rose' },
    { label: 'ASD’den Farkı: SOL Kalp Hacim Yükü', tone: 'indigo' },
    { label: 'Eisenmenger = En Yüksek Risk', tone: 'amber' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · ESC 2022/2023 · Stoelting’s 8. Baskı',
  summary:
    'Ventriküler septal defekt (VSD), çocuklukta en sık görülen konjenital kalp anomalisidir (en sık perimembranöz %75–80); erişkinde çoğunlukla küçük restriktif defekt, onarılmış VSD veya büyük defekt zemininde gelişmiş Eisenmenger sendromu şeklinde karşımıza çıkar. ASD’den farklı olarak sol kalpte (LA + LV) hacim yükü oluşturur ve büyük non-restriktif defektlerde sistemik basıncı doğrudan pulmoner artere ilettiği için çok daha hızlı pulmoner vasküler hastalık (Eisenmenger) geliştirir. Anestezi yönetiminin esası; restriktif vs non-restriktif / Eisenmenger fenotipine göre PVR/SVR oranını yönetmek, katı “sıfır hava kabarcığı” kuralına uymak ve (Eisenmenger’de) sistemik SVR’yi mutlak korumaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) KÜÇÜK RESTRİKTİF VSD’DE BİLE TÜM IV HATLARDA SIFIR HAVA KABARCIĞI KURALI — geçici sağdan-sola akım anlarında en küçük hava kabarcığı veya DVT pıhtısı paradoksal inme/koroner emboli yapar! 2) EİSENMENGER / PHT VSD’DE TEK-DOZ SPİNAL, ANİ SVR ÇÖKÜŞÜ, N₂O VE HİPOKSİ/HİPERKAPNİDEN KESİN KAÇIN — saniyeler içinde ölümcül R → L desatürasyon ve arrest gelişir! 3) BÜYÜK L → R NON-RESTRİKTİF VSD’DE AŞIRI SVR ARTIŞI VE GEREKSİZ HİPEROKSİ (%100 O₂ + HİPERVENTİLASYON) PULMONER AŞIRI AKIM VE AKCİĞER ÖDEMİNİ ARTIRIR!',
  },
  cockpitHighlights: [
    {
      label: 'Şant Matematiği (PVR / SVR)',
      value: 'L → R: SVR ↓ / PVR Stabil · R → L: SVR ↑↑ / PVR ↓',
      detail: 'Non-restriktif VSD’de şant yönünü doğrudan PVR/SVR oranı belirler; fenotipi bilmeden vazopressör/FiO₂ yönetme!',
      tone: 'sky',
    },
    {
      label: 'Evrensel Kural (Tüm VSD’ler)',
      value: 'SIFIR HAVA KABARCIĞI · N₂O YASAK',
      detail: 'Tüm IV hatlar havasız + DVT koruması; N₂O hem PVR’yi artırır hem paradoksal hava kabarcığını büyütür',
      tone: 'rose',
    },
    {
      label: 'ASD’den Kritik Farkı',
      value: 'SOL Kalp (LA/LV) Hacim Yükü + AY',
      detail: 'Suprakristal/perimembranöz VSD’de aort yaprakçık prolapsusu (AY) ve onarım sonrası AV blok taranmalıdır',
      tone: 'indigo',
    },
    {
      label: 'İE Profilaksisi (ESC 2023)',
      value: 'Doğal VSD: YOK · Eisenmenger / Yama İlk 6 Ay: EVET',
      detail: 'Önceki İE, siyanotik Eisenmenger veya yama/cihaz ilk 6 ay (veya rezidüel şant) varsa Class I zorunludur',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    'Anatomik Alt Tipler & Özgül Komplikasyonlar: (1) Perimembranöz (%75–80; en sık — His demetine yakınlığı nedeniyle onarım sonrası tam AV blok/RBBB riski!), (2) Müsküler (%10–15; çocuklukta sık spontan kapanır), (3) Suprakristal / Subarteriyel (%5–7; aort yaprakçığı defekte prolabe olup progresif Aort Yetmezliğine yol açar!), (4) İnlet / AV Kanal (%5; Down sendromu ilişkili). Ayrıca akut MI sonrası edinsel VSD acil kardiyojenik şok tablosudur.',
    'Restriktif vs Non-Restriktif VSD & SOL Kalp Hacim Yükü: Küçük restriktif VSD’de (LV–RV basınç gradyenti > 64 mmHg) şant miktarı defektin küçük çapıyla sınırlıdır. Büyük non-restriktif VSD’de ise LV ve RV basınçları eşitlenir; yüksek akım doğrudan sol atriyum ve sol ventriküle dönerek SOL kalp hacim yükü/pulmoner ödem doğurur ve yüksek basınç pulmoner damarlara iletildiği için ASD’ye kıyasla çok daha hızlı Eisenmenger sendromu gelişir.',
    'PVR / SVR Oranına Çift Yönlü Hassasiyet: Büyük L → R VSD’de aşırı SVR yükselmesi (ağrı, yüzeyel anestezi, Fenilefrin) veya PVR’yi gereksiz yere düşüren yüksek FiO₂ + hiperventilasyon soldan-sağa şantı artırıp sistemik debiyi çalar. Buna karşılık Eisenmenger / PHT (R → L) VSD’de SVR düşüşü veya PVR artışı sağdan-sola şantı fırlatarak derin siyanoza yol açar.',
    'İndüksiyon Farmakokinetiği (R → L Şant / Eisenmenger): Saf L → R şantta indüksiyon hızı pratikte değişmez. Ancak Eisenmenger / R → L şantta inhalasyon indüksiyonu YAVAŞLAR, IV ajanlar ise akciğeri baypas edip doğrudan beyne/kalbe ulaştığından IV İNDÜKSİYON HIZLANIR (küçük, yavaş titre boluslarla ver!).',
  ],
  severityClassification: {
    title: 'VSD Klinik Fenotipleri & Perioperatif Risk Sınıflaması (ESC ACHD 2020 · AHA/ACC ACHD 2018)',
    rows: [
      {
        stage: 'Küçük Restriktif VSD (“Maladie de Roger”)',
        criteria: 'LV–RV pik gradyent > 64 mmHg · Qp/Qs < 1,5 · Normal LA/LV boyutu · Normal SPAP (< 35 mmHg)',
        anestheticImplication:
          'Hemodinamik olarak benign (SVR/PVR değişikliklerine dirençli); ancak sıfır hava kabarcığı kuralı, DVT koruması ve (önceki İE varsa!) endokardit profilaksisi şarttır.',
      },
      {
        stage: 'Orta–Büyük Komplike Olmayan VSD (L → R Şant · PVR < 3–5 WU)',
        criteria: 'Qp/Qs ≥ 1,5 · LA ve LV hacim yükü / dilatasyonu · PVR < 3–5 WU (Kapatılabilir eşik) · İstirahatte normal SpO₂',
        anestheticImplication:
          'Aşırı SVR yükseltmeden (ağrı/fenilefrin → L → R ↑) ve aşırı hiperoksi/hiperventilasyondan kaçınarak ileri sistemik akım desteklenir; KKY/pulmoner konjesyon ve eşlik eden AY izlenir.',
      },
      {
        stage: 'Eisenmenger VSD (Non-Restriktif + PVR ≥ 5 WU · R → L Şant — En Yüksek Risk!)',
        criteria: 'PVR ≥ 5 WU · LV–RV basınç eşitlemesi · Kalıcı R → L şant, siyanoz (SpO₂ < %90), çomak parmak, sekonder eritrositoz',
        anestheticImplication:
          'VSD kapatılması KESİN KONTRENDİKEDİR! Non-kardiyak cerrahi mortalitesi çok yüksektir (%7–20+); elektif cerrahiden kaçınılır, zorunluysa ACHD/PHT merkezinde YÜKSEK SVR + DÜŞÜK PVR ile yönetilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce Fenotipi Netleştir: Küçük Restriktif vs Büyük L → R vs Eisenmenger (PVR / SVR Yönü Tersine Döner!)',
      content:
        'Büyük L → R VSD’de yüksek SVR ve gereksiz hiperoksi/hiperventilasyon pulmoner aşırı akımı (Qp/Qs) ve sol kalp yükünü artırır; hafif vazodilatasyon ve normokapni sistemik debiyi korur. Eisenmenger / PHT (R → L) VSD’de ise TAM TERSİ: SVR’yi YÜKSEK–NORMAL (Noradrenalin / Vazopressin), PVR’yi DÜŞÜK tutmak hayati zorunluluktur!',
    },
    {
      number: 2,
      title: 'HER VSD’de (Küçük Bile Olsa!) Katı “Sıfır Hava Kabarcığı” & N₂O Yasağı Uygula',
      content:
        'İnspiryum, öksürük, hipotansiyon veya pozitif basınçlı ventilasyon anlarında geçici sağdan-sola akım gelişebilir. Tüm IV hatlarda hava filtresi / titiz hava tahliyesi şarttır; N₂O hem PVR’yi artırır hem giren hava kabarcığının hacmini katlar — kesinlikle kullanılmaz.',
    },
    {
      number: 3,
      title: 'Eisenmenger VSD’de Tek-Doz Spinal Yasak, Dehidratasyon Yasak, Bazal SpO₂’yi Koru!',
      content:
        'Eisenmenger’de tek-doz spinalin yaptığı ani SVR çöküşü %100 O₂’ye dirençli ölümcül R → L desatürasyon yaratır. Uzun pre-op açlık hiperviskozite ve trombozu tetikler (pre-op IV hidrasyon şart!). Hedef SpO₂ %100 değil, hastanın kendi BAZAL SpO₂ değeridir (%75–88).',
    },
    {
      number: 4,
      title: 'Suprakristal / Perimembranöz VSD’de Aort Yetmezliğini (AY) & Onarım Sonrası AV Bloğu Tara',
      content:
        'Aort yaprakçığı VSD içine sarkarak ilerleyici Aort Yetmezliği oluşturabilir (pre-op TTE’de mutlaka kontrol et!). Perimembranöz VSD cerrahi/perkütan onarımı geçiren erişkinlerde RBBB, bifasiküler blok ve geç tam AV blok riski nedeniyle EKG ve (varsa) pacemaker sorgulanmalıdır.',
    },
    {
      number: 5,
      title: 'ESC 2023 İE Profilaksisi: Doğal VSD’de Yok; Siyanotik Eisenmenger, Önceki İE ve İlk 6 Ay Yama/Cihazda Zorunlu!',
      content:
        'İzole doğal restriktif VSD’de gürültülü üfürüm olmasına rağmen güncel ESC 2023 kılavuzu rutin İE profilaksisi önermez; ancak geçirilmiş endokardit, tamir edilmemiş siyanotik Eisenmenger VSD, yama/cihaz sonrası ilk 6 ay veya yama kenarında rezidüel şant varsa yüksek riskli dental işlemlerde antibiyotik profilaksisi Class I zorunludur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'PVR / SVR Dengesi (Fenotipe Göre — 1. Öncelik!)',
      direction: 'avoid_swing',
      target: 'Büyük L → R: SVR Hafif Düşük–Normal · PHT / Eisenmenger: SVR YÜKSEK, PVR DÜŞÜK!',
      rationale:
        'Non-restriktif VSD’de şant yönü doğrudan PVR/SVR oranıyla belirlenir; yanlış yönde itilen vasküler direnç ya pulmoner ödeme ya refrakter siyanoza yol açar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR) & Ventilasyon',
      direction: 'stable',
      target: 'Büyük L → R: Normokapni + Gereksiz Hiperoksi Yok · Eisenmenger: PVR DÜŞÜK TUT (SpO₂ bazal, pH normal)',
      rationale:
        'L → R VSD’de aşırı hiperventilasyon/%100 O₂ pulmoner aşırı akımı artırır; Eisenmenger’de ise hipoksi/hiperkapni/asidoz ölümcül PVR krizi yapar.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'stable',
      target: 'Övolemi (Eisenmenger’de hipovolemi/dehidratasyondan kesin kaçın · L → R’de aşırı yükleme yapma)',
      rationale:
        'Eisenmenger’de hipovolemi hem hiperviskozite trombozunu hem SVR düşüşüne bağlı R → L şantı tetikler; L → R VSD’de aşırı sıvı LV hacim yükünü artırır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs Ritmi · 65 – 85 atım/dk (Onarılmış VSD’de AV blok/bradikardiyi izle)',
      rationale:
        'Eşlik eden Aort Yetmezliği varsa bradikardiden kaçınılır; perimembranöz onarım sonrası iletim bloğu riski akılda tutulmalıdır.',
    },
    {
      parameter: 'Miyokard Kontraktilitesi',
      direction: 'stable',
      target: 'Korunmuş (Negatif inotroplardan kaçın; RV ve LV fonksiyonunu koru)',
      rationale:
        'Kronik LV hacim yükü (L → R) veya kronik RV basınç yükü (Eisenmenger) nedeniyle miyokard rezervi sınırlı olabilir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Pulmoner Vazodilatörler (Eisenmenger / PHT VSD: Bosentan, Masitentan, Sildenafil, Prostasiklin)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; oral alınamıyorsa inhale/IV eşdeğer köprüleme planla',
        rationale: 'Ani kesilme rebound pulmoner hipertansif kriz ve ölümcül R → L şant artışı yapar.',
      },
      {
        drugClass: 'Antiagreganlar (Perkütan VSD Kapatma Cihazı Sonrası İlk 6 Ay: Aspirin)',
        action: 'continue',
        actionLabel: 'İLK 6 AYDA KESME — ELEKTİFİ ERTELE!',
        timing: 'Endotelizasyon tamamlanana dek (6 ay) cihaz trombozunu önlemek için sürdürülür',
        rationale: 'Erken kesilme cihaz trombozu ve sistemik emboli riskini artırır.',
      },
      {
        drugClass: 'KKY İlaçları (Büyük L → R VSD’de ACEi/ARB, Diüretik, β-Bloker)',
        action: 'individualize',
        actionLabel: 'FENOTİPE & HİPOTANSİYON RİSKİNE GÖRE',
        timing: 'İndüksiyon hipotansiyonu riski yüksekse ACEi/ARB ameliyat sabahı bireyselleştirilir; Eisenmenger’de agresif diürezden (dehidratasyon/hiperviskozite!) kaçınılır',
        rationale: 'L → R’de hafif ard yük azaltımı faydalı, Eisenmenger’de ise SVR düşüşü ve hipovolemi tehlikelidir.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail: 'Hem PVR’yi artırarak R → L şantı tetikler hem paradoksal hava embolisi durumunda hava kabarcığını hızla genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı ile Sevofluran veya dengeli TIVA.',
      },
      {
        agent: 'Eisenmenger / PHT VSD’de Tek-Doz Yüksek Spinal Anestezi & Venodilatörler',
        detail: 'Ani SVR düşüşü sağdan-sola şantı saniyeler içinde fırlatarak %100 O₂’ye dirençli hipoksemi ve kardiyak arrest yapar.',
        alternative: 'Genel anestezi (Etomidat + Noradrenalin/Vazopressin hazır!) veya periferik sinir bloğu.',
      },
      {
        agent: 'Yüksek PEEP, Yüksek Havayolu Basınçları ve Oturur Pozisyon',
        detail: 'Yüksek intrathorasik basınç PVR’yi ve R → L şantı artırır; oturur pozisyon paradoksal venöz hava embolisi riskini katlar.',
        alternative: 'Düşük-orta PEEP (0–5 cmH₂O), düşük plato basıncı, supin/yan pozisyon.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu (Eisenmenger / R → L Şantta)',
        detail: 'Akciğeri atlayarak beyne/kalbe hızlı pik konsantrasyonda ulaşır ve SVR’yi düşürerek R → L şantı ağırlaştırır → Etomidat veya çok yavaş titre doz tercih edilir.',
      },
      {
        agent: 'Büyük L → R VSD’de Saf α₁-Agonist (Yüksek Doz Fenilefrin) & Gereksiz %100 O₂ + Hiperventilasyon',
        detail: 'SVR’yi aşırı yükseltmek ve PVR’yi aşırı düşürmek soldan-sağa şantı (Qp/Qs) ve pulmoner konjesyonu artırabilir; normokapni ve hedefli FiO₂ tercih edilir.',
      },
      {
        agent: 'Eisenmenger’de Rutin Terapötik Flebotomi & Demir Eksikliği',
        detail: 'Kompansatuar eritrositozda gereksiz flebotomi demir eksikliği, mikrositik sert eritrositler ve İNME riskini artırır! Flebotomi YALNIZCA demir eksikliği dışlanmış semptomatik hiperviskozite (Hct > %65) olgularında, eşit hacimde izotonik sıvı replasmanıyla yapılır.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon (PHT / Büyük VSD): Etomidat + Opioid + Roküronyum/Sugammadeks · O₂/Hava ile Sevofluran/TIVA',
        detail: 'SVR/PVR oranını en öngörülebilir şekilde korur (küçük restriktif VSD’de standart dengeli anestezi uygundur).',
      },
      {
        agent: 'Eisenmenger / R → L Hipotansiyonu: Vazopressin (0,01–0,04 Ü/dk) veya Noradrenalin',
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselterek sağdan-sola şantı azaltır ve sistemik oksijenasyonu düzeltir.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum + SVR Korunması!)',
        detail: 'Pozitif basınçlı ventilasyonun PVR artışından ve nöraksiyel sempatolizden kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Eisenmenger Sendromu (PVR ≥ 5 WU · Kalıcı R → L Şant · Siyanoz) — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİDEN KAÇIN · ZORUNLUYSA ACHD MERKEZİNDE!',
      detail:
        'ESC ACHD 2020 & ESC 2022: Eisenmenger VSD’de perioperatif mortalite çok yüksektir; elektif cerrahilerden kaçınılır, zorunlu operasyonlar ACHD/PHT merkezinde YBÜ desteğiyle yapılır. VSD kapatılması kesin kontrendikedir!',
    },
    {
      condition: 'Yeni Tanı Büyük L → R VSD + Dekompanse Sol Kalp Yetersizliği / Ciddi Aort Yetmezliği veya İlk 6 Ay İçi Perkütan Cihaz',
      decision: 'defer',
      decisionLabel: 'ACHD / KARDİYOLOJİ OPTİMİZASYONU',
      detail:
        'Dekompanse KKY/ciddi AY varsa elektif cerrahi öncesi kapatma/kapak değerlendirmesi; yeni perkütan cihaz varsa antiagregan güvenliği için 6. aydan sonraya erteleme önerilir.',
    },
    {
      condition: 'Küçük Restriktif VSD (Normal SPAP, Normal LV, Semptomsuz) veya Başarılı Onarılmış Rezidüelsiz VSD',
      decision: 'proceed',
      decisionLabel: 'SIFIR HAVA PROTOKOLÜYLE İLERLENEBİLİR',
      detail: 'Katı IV hava kabarcığı önlemi ve N₂O’suz anesteziyle elektif cerrahi güvenle gerçekleştirilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'VSD’nin tipi, boyutu, geçirilmiş cerrahi/perkütan onarım tarihi, efor dispnesi, siyanoz/çomak parmak, hemoptizi (Eisenmenger!), senkop (AV blok/aritmi!) ve geçirilmiş endokardit öyküsü sorgulanmalıdır.',
        'İnlet VSD / AV kanal öyküsü varsa Down sendromu (atlantoaksiyel instabilite, zor havayolu) kontrol edilmelidir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): Defekt tipi ve boyutu, LV–RV pik gradyent (restriktif > 64 mmHg vs non-restriktif!), şant yönü (L → R vs bidireksiyonel vs R → L), Qp/Qs, LA/LV dilatasyonu, SPAP, RV fonksiyonu ve MUTLAKA Aort Kapağı (prolapsus / AY!) + Çift Odacıklı RV (DCRV).',
        '12-Derivasyonlu EKG: LVH/biventriküler hipertrofi; onarılmış perimembranöz VSD’de RBBB, sol anterior hemiblok ve AV blok taraması.',
        'Oda Havası Bazal SpO₂ (Eisenmenger hedefi!) + Hemogram/Hct, ferritin/demir, trombosit ve koagülasyon (Eisenmenger’de sekonder eritrositoz + trombositopeni/koagülopati; kan gazı/koagülasyon tüpünde Hct > %55 ise sitrat hacmi ayarlanmalıdır!).',
      ],
      optimizationAndConsults: [
        'Eisenmenger veya PHT varsa ACHD/Kardiyoloji konsültasyonu, uzun açlıkta pre-op IV izotonik hidrasyon ve post-op YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Küçük restriktif veya tam onarılmış VSD’de standart genel/rejyonal anestezi (N₂O YOK, sıfır hava!).',
        'Büyük non-restriktif veya Eisenmenger VSD’de genel anestezi (Etomidat/opioid, N₂O YOK!) veya periferik sinir bloğu; Eisenmenger’de tek-doz yüksek spinalden kesinlikle kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + SpO₂ + Büyük VSD / PHT / Eisenmenger veya majör cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'SIFIR HAVA KABARCIĞI PROTOKOLÜ: Tüm IV hatlarda 0,2 mikron hava filtresi / titiz hava tahliyesi zorunludur.',
        'TEE vs PAC: Majör cerrahide şant yönü, LV/RV doluşu ve hava embolisi tespiti için **TEE** altın standarttır. *VSD’de PAC termodilüsyon debi ölçümü şant nedeniyle HATALIDIR ve Eisenmenger’de pulmoner arter rüptürü riski taşır!*',
      ],
      inductionAndMaintenance: [
        'Eisenmenger / R → L şantta IV ilaçlar hızlı etki eder → küçük, yavaş titre boluslarla indüksiyon yap; indüksiyon öncesi Vazopressin/Noradrenalin hazır bulundur.',
        'Cerrahi boyunca fenotipe uygun PVR/SVR dengesi, normotermi ve N₂O’suz anestezi sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Büyük L → R VSD’de normokapni ve gereksiz hiperoksiden kaçınma (FiO₂’yi SpO₂ %95–98 tutacak kadar titre et!); Eisenmenger’de ise düşük PEEP (0–5 cmH₂O), düşük plato basıncı, normokapni/hafif hipokapni ve bazal SpO₂ koruması esastır.',
        'Laparoskopi & Pozisyon: Oturur pozisyondan kaçın; laparoskopide düşük CO₂ insuflasyon basıncı (≤ 10–12 mmHg) ve sık PaCO₂ takibi gerekir (Eisenmenger’de açık cerrahi tercih edilir).',
        'Sıvı Yönetimi: Eisenmenger’de hipovolemi ve hiperviskozite kesinlikle önlenir; L → R VSD’de aşırı sıvı yükünden (pulmoner ödem!) kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Öksürük/Valsalva (geçici R → L şant!) ve hipoventilasyon/hiperkapniyi (PVR ↑!) önleyerek tam NMB geri dönüşü (Sugammadeks) ve normotermiyle sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Büyük VSD, PHT/Eisenmenger, eşlik eden AY veya majör cerrahi geçiren hastalar post-op 24–48 saat HDU/YBÜ’de SpO₂, ritim, kanama/koagülasyon ve nörolojik durum açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (rejiyonal blok + parasetamol + titre opioid; aşırı sedasyon/hiperkapni ve Eisenmenger’de NSAİİ kanama/böbrek riskinden kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken mekanik + farmakolojik DVT profilaksisi (paradoksal inme önlemi!), PHT ilaçlarının kesintisiz devamı ve (varsa) yeni perkütan cihazda antiagreganların sürdürülmesi sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'vsd-post-mi-and-eisenmenger-citrate',
      title: 'Eisenmenger Koagülasyon Tuzağı (Hct > %55) & Post-MI Edinsel VSD Farkı',
      badge: 'Yatak Başı Kritik İnciler',
      tone: 'amber',
      items: [
        'Sekonder Eritrositozda Sitrat Tüpü Hatası (Hct > %55): Eisenmenger VSD’li siyanotik hastalarda plazma hacmi azaldığından standart sitratlı koagülasyon tüpleri yalancı uzamış PT/INR ve aPTT verir! Doğru sonuç için laboratuvarla tüp içi sitrat hacmi ayarlanmalıdır; ayrıca gerçek trombosit disfonksiyonu ve kanama eğilimi de sık görülür.',
        'Rutin Flebotomi Tuzağı: Eisenmenger’de yüksek Hct doku oksijenasyonu için fizyolojik kompansasyondur — rutin flebotomi demir eksikliği yapıp inme riskini artırır (yalnızca demir eksikliği yok + Hct > %65 + hiperviskozite semptomları varsa, izotonik sıvı replasmanıyla yapılır).',
        'Edinsel (Post-MI) VSD: Akut miyokard enfarktüsü sonrası 1–7. günlerde ani yeni holosistolik üfürüm + refrakter kardiyojenik şok ile ortaya çıkar; acil ard yük azaltımı (IABP / mekanik dolaşım desteği) ve acil kalp cerrahisi/girişim gerektirir — konjenital kronik VSD’den tamamen farklı bir acil tablodur!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Non-Restriktif / Eisenmenger VSD’de Akut R → L Şant Krizi (Refrakter Desatürasyon) & Paradoksal Hava Embolisi',
    subtitle: 'Ani O₂’ye yanıtsız SpO₂ çöküşü, hipotansiyon, EtCO₂ düşüşü veya koroner/serebral hava embolisi',
    triggers: [
      'Ani SVR düşüşü (indüksiyon, tek-doz spinal, venodilatasyon, kanama) → R → L şant patlaması',
      'Ani PVR artışı (hipoksi, hiperkapni, asidoz, N₂O, yüksek PEEP, pnömoperitonyum, öksürük)',
      'IV hattan hava kaçması veya yüksek riskli cerrahide venöz hava/CO₂ embolisi',
    ],
    recognition: [
      'R → L Şant Krizi: %100 O₂’ye rağmen bazal SpO₂’nin > %10 altına hızla düşüş, derin hipotansiyon, EtCO₂’de sert düşüş ve bradikardi.',
      'Paradoksal Hava Embolisi: Ani EtCO₂ düşüşü + ani ST elevasyonu / malign aritmi / şok; TEE’de sol ventrikülde/aortta parlak hava kabarcıkları.',
    ],
    immediateSteps: [
      '1. N₂O’YU DERHAL KAPAT · %100 O₂ VER · CERRAHİ/HAVA KAYNAĞINI DURDUR: Pnömoperitonyumu indir; venöz hava girişi şüphesinde cerrahi sahayı salinle kaplat ve sol yan/baş aşağı pozisyona al.',
      '2. SVR’Yİ SANİYELER İÇİNDE YÜKSELT (R → L ŞANTI DURDUR!): Derhal Noradrenalin veya PVR’yi artırmayan Vazopressin (0,01–0,04 Ü/dk) (acil bolusta Fenilefrin 50–100 mcg) ile sistemik OAB’yi bazalin üzerine çıkar — SVR arttıkça R → L şant hızla azalır ve SpO₂ yükselir!',
      '3. PVR’Yİ DÜŞÜR & ÖN YÜKÜ DESTEKLE: PEEP’i ve havayolu basınçlarını azalt, hiperkapniyi düzelt, metabolik asidozu (NaHCO₃) düzelt, hava kabarcıksız kontrollü IV sıvı ver; ağır PHT’de inhale Nitrik Oksit (iNO) başlat.',
      '4. PARADOKSAL HAVA EMBOLİSİNDE: Yüksek OAB ile koroner/serebral perfüzyonu koru, varsa SVK’dan sağ kalp havasını aspire et ve post-op acil Hiperbarik Oksijen Tedavisi (HBOT) değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op TTE & EKG görüldü: VSD tipi (perimembranöz/suprakristal/müsküler), LV–RV gradyent, şant yönü, Qp/Qs, LA/LV boyutu, SPAP, Aort Yetmezliği ve AV blok/RBBB.',
    'Fenotipe göre şant planı netleştirildi: Küçük restriktif vs Büyük L → R (aşırı SVR ↑ & hiperoksi yok!) vs Eisenmenger (SVR YÜKSEK, PVR DÜŞÜK, bazal SpO₂ hedefi!).',
    'Eisenmenger’de PHT ilaçları kesilmedi, pre-op IV hidrasyon planlandı, Hct > %55 ise sitrat tüp ayarı doğrulandı; tek-doz spinal dışlandı.',
    'TÜM IV hatlarda katı “sıfır hava kabarcığı” protokolü hazır; N₂O ve oturur pozisyon plandan çıkarıldı.',
    'ESC 2023 İE profilaksisi (siyanotik Eisenmenger, önceki İE veya ilk 6 ay yama/cihaz varsa) ve gerekirse pre-indüksiyon arteriyel hat + Vazopressin/Noradrenalin hazır.',
    'Post-op erken DVT profilaksisi (paradoksal inme önlemi!) ve (büyük VSD/Eisenmenger’de) 24–48 saat HDU/YBÜ izlemi planlandı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Atriyal Septal Defekt (ASD — Karşılaştırma)', href: '#arac=comorbidities&sub=atrial-septal-defect', badge: 'Komorbidite' },
    { label: 'Aort Yetmezliği (Suprakristal VSD Eşlikçisi)', href: '#arac=comorbidities&sub=aortic-regurgitation', badge: 'Komorbidite' },
    { label: 'Triküspit Yetmezliği (PVR & Akut RV Krizi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'Restriktif vs non-restriktif VSD, PVR < 3–5 WU kapatma eşikleri, Eisenmenger kontrendikasyonu, aort yaprakçık prolapsusu ve non-kardiyak cerrahi riski.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'VSD anatomik sınıflaması, onarım sonrası AV blok/DCRV takibi ve Eisenmenger sendromunda flebotomi/perioperatif yönetim.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis & Halvorsen S, et al. 2022 ESC Non-Cardiac Surgery Guidelines. Eur Heart J.',
      note: 'İzole doğal VSD’de İE profilaksisi gerekmemesi; siyanotik Eisenmenger, önceki İE ve ilk 6 ay yama/cihazda Class I profilaksi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Ventricular Septal Defect) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'PVR/SVR şant fiziği, paradoksal hava embolisi koruması, R → L şant indüksiyon kinetiği, Hct > %55 sitrat tüp ayarı ve PAC hatası.',
    },
  ],
};
