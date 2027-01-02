import { ComorbidityDefinition } from '../../types/comorbidities';

export const corPulmonale: ComorbidityDefinition = {
  id: 'cor-pulmonale',
  name: 'Kor Pulmonale — Akut ve Kronik (Akciğer Kaynaklı Sağ Kalp Hastalığı)',
  englishName:
    'Cor Pulmonale (Acute & Chronic Pulmonary Heart Disease) — Chronic Hypercapnia & pH Strategy, SpO₂ 88–92% vs HPV, Secondary Polycythemia, Diuretic-Alkalosis Trap, Acute Cor Pulmonale (PE / ARDS) & Group 3 PH',
  shortCode: 'Kor Pulmonale',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: false,
  aliases: [
    'Kor Pulmonale',
    'Cor Pulmonale',
    'Pulmoner Kalp Hastalığı',
    'Pulmonary Heart Disease',
    'Akut Kor Pulmonale',
    'Kronik Kor Pulmonale',
    'Acute Cor Pulmonale',
    'Chronic Cor Pulmonale',
    'ACP',
    'Grup 3 PH',
    'KOAH Kor Pulmonale',
    'Sekonder Polisitemi',
    'Hiperviskozite',
    'Post-Hiperkapnik Alkaloz',
    'O2 İndükte Hiperkapni',
    'Asetazolamid',
    'P Pulmonale',
    'S1Q3T3',
    'McConnell Bulgusu',
    'Mekontso Dessap',
    'INCREASE Treprostinil',
    'Masif Pulmoner Emboli RV',
  ],
  tags: [
    { label: 'Kronik Hiperkapnide Bazal PaCO₂ + pH 7,35–7,42! (Hızlı 35’e İndirme = Alkaloz & Nöbet!)', tone: 'rose' },
    { label: 'SpO₂ %88–92 (Haldane & HPV) · Aşırı Furosemid = Alkaloz → Hipoventilasyon!', tone: 'amber' },
    { label: 'Grup 3’te Sistemik PAH İlacı ✕ (V/Q Şant!) · Sekonder Polisitemi (Htc > %55–60)', tone: 'indigo' },
    { label: 'Akut Kor Pulmonale (PE / ARDS): Mekontso Dessap Skoru · Stoelting’s 8e · ESC/ERS 2022', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Stoelting’s 8e · Miller’s 10e · ESC/ERS 2022 PH · GOLD 2026 · ATS/BTS O₂ · INCREASE (NEJM 2021) · Mekontso Dessap ACP',
  summary:
    'Kor Pulmonale (Pulmoner Kalp Hastalığı), sol kalp hastalığı (WHO Grup 2) veya konjenital kalp hastalığı DIŞINDAKİ nedenlerle — akciğer parankimi, hava yolları, göğüs duvarı, solunum kontrol merkezi veya pulmoner vasküler yatak hastalıklarına sekonder gelişen pulmoner hipertansiyona bağlı sağ ventrikül (RV) yapı (hipertrofi/dilatasyon) ve/veya fonksiyon bozukluğudur. İki tamamen farklı klinik yüzü vardır: (1) Akut Kor Pulmonale (ACP) — en sık masif/submasif pulmoner emboli (PE) ve ağır ARDS’de ince duvarlı RV’nin ani afterload artışına dayanamayıp dakikalar içinde dilate olması ve indüksiyonla kardiyak arrest geliştirmesi; (2) Kronik Kor Pulmonale — en sık (%80–85) KOAH, ardından İLD, obezite hipoventilasyon sendromu (OHS)/OSA overlap, kifoskolyoz, nöromusküler göğüs duvarı yetmezliği ve CTEPH’te kronik hipoksemi + hiperkapni + vasküler yatak kaybına bağlı hipertrofik ama kırılgan RV tablosudur. Anestezi yönetimi genel Sağ Kalp Yetmezliği (RHF) ve Pulmoner Hipertansiyon (PH) ilkelerine ek olarak 6 kritik Kor Pulmonale tuzağına odaklanır: kronik hiperkapnik hastada PaCO₂’yi hızla 35 mmHg’ye düşürmemek (post-hiperkapnik alkaloz!), aşırı loop diüretikle metabolik alkaloz-hipoventilasyon kısır döngüsü yaratmamak (Asetazolamid rolü), stabil/post-op dönemde SpO₂ %88–92 ile O₂-indükte hiperkapniyi önlerken akut RV krizinde FiO₂ 1,0’dan kaçınmamak, sekonder polisitemi (Htc > %55–60) hiperviskozite-tromboz yönetimini bilmek, Grup 3 PH’de sistemik PAH ilaçlarından (V/Q şant!) uzak durmak ve ARDS/PE’de RV-koruyucu ventilasyon (Pplato < 27 cmH₂O, driving pressure < 15 cmH₂O) uygulamaktır.',
  redFlagBanner: {
    title: 'KOR PULMONALE 5 MUTLAK TUZAĞI — HIZLI NORMOKAPNİ, O₂-İNDÜKTE HİPERKAPNİ, DİÜRETİK ALKALOZ, GRUP 3 VAZODİLATÖR VE AKUT PE İNDÜKSİYON ARRESTİ',
    message:
      '1) KRONİK HİPERKAPNİK KOR PULMONALE’DE (BAZAL PaCO₂ 55–65 mmHg, HCO₃⁻ > 30) PVR DÜŞSÜN DİYE PaCO₂’Yİ HIZLA 35 mmHg’YE ÇEKME — AKUT POST-HİPERKAPNİK METABOLİK ALKALOZ, SEREBRAL/KORONER VAZOKONSTRİKSİYON, NÖBET VE EKSTÜBASYON BAŞARISIZLIĞI GELİŞİR! HEDEF: BAZAL PaCO₂ + pH 7,35–7,42! 2) AŞIRI FUROSEMİD HİPOKLOREMİK METABOLİK ALKALOZLA SOLUNUM DÜRTÜSÜNÜ BASKILAR → PaCO₂ VE PVR DAHA DA ARTAR! 3) STABİL/POST-OP KOAH-OHS KOR PULMONALE’DE KONTROLSÜZ %100 O₂ (SpO₂ > %92) HPV’Yİ BOZUP HALDANE ETKİSİYLE CO₂ NARKOZU YAPAR (HEDEF SpO₂ %88–92); ANCAK AKUT HİPOKSEMİK RV KRİZİNDE O₂ ASLA KISILMAZ! 4) WHO GRUP 3 (KOAH/İLD) KOR PULMONALE’DE SİSTEMİK PAH İLAÇLARI (BOSENTAN, RİOSİGUAT, RUTİN SİLDENAFİL) HPV’Yİ KIRIP AĞIR HİPOKSEMİ VE MORTALİTE ARTIŞI YAPAR! 5) AKUT KOR PULMONALE’DE (MASİF PE / AĞIR ARDS) RUTİN PROPOFOL İNDÜKSİYONU + YÜKSEK POZİTİF BASINÇLI VENTİLASYON SANİYELER İÇİNDE PEA ARRESTİ TETİKLER — ÖNCE ARTER HATTI + NORADRENALİN/VAZOPRESİN HAZIRLIĞI!',
  },
  cockpitHighlights: [
    {
      label: 'PaCO₂ & pH Hedefi (Kronik)',
      value: 'Bazal PaCO₂ · pH 7,35–7,42',
      detail: 'Akut asidoz (pH < 7,32) PVR’yi fırlatır; ancak kronik hiperkapniyi 35’e zorlamak post-hiperkapnik alkaloz & nöbet yapar!',
      tone: 'rose',
    },
    {
      label: 'Oksijen Dengesi',
      value: 'Stabil %88–92 · Krizde FiO₂ 1,0',
      detail: 'Post-op KOAH/OHS’de kontrolsüz O₂ → HPV kaybı + Haldane hiperkapnisi. İndüksiyon & akut RV krizinde asla hipoksiye izin verme!',
      tone: 'amber',
    },
    {
      label: 'Polisitemi & Diüretik',
      value: 'Htc > %60 Semptom → Flebotomi',
      detail: 'Htc > %55 viskozite & PVR’yi artırır. Aşırı Furosemid → metabolik alkaloz → hipoventilasyon (Asetazolamid düşün!).',
      tone: 'indigo',
    },
    {
      label: 'Grup 3 & Akut ACP',
      value: 'Sistemik PAH ✕ · Pplato < 27',
      detail: 'Grup 3’te sistemik vazodilatör V/Q’yu bozar (İLD istisnası: inhale Treprostinil). ARDS/PE’de ΔP < 15 + MAP > PAB!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kesin Tanım Sınırı (Kor Pulmonale vs Sol Kalp RHF): Kor pulmonale, primer olarak sol kalp hastalığı (HFrEF/HFpEF, mitral/aort kapak — WHO Grup 2) veya konjenital şant hastalığı OLMAKSIZIN, akciğer parankimi, hava yolu, göğüs duvarı, solunum kontrolü veya pulmoner damar yatağı patolojisine bağlı pulmoner hipertansiyonun oluşturduğu RV hipertrofisi, dilatasyonu ve yetmezliğidir. (Grup 2 PH’ye sekonder RV yetmezliği "sağ kalp yetmezliği"dir, klasik tanımla Kor Pulmonale değildir — çünkü tedavi mantığı tamamen farklıdır!)',
    'Kronik Hipoksemi → Alveoler Hipoksik Pulmoner Vazokonstriksiyon (HPV) & Vasküler Yeniden Şekillenme: Kronik PaO₂ < 55–60 mmHg (SpO₂ < %88–90) pulmoner arteriyol düz kasında sürekli HPV, musküler hipertrofi ve intimal fibrozis başlatır. Eşlik eden kronik hiperkapni/asidoz (H⁺ iyonu HPV’yi katlar!) ve amfizem/fibroziste kapiller yatak kaybı PVR’yi sabit biçimde yükseltir. Uzun süreli oksijen tedavisi (LTOT ≥ 15 sa/gün) kronik Kor Pulmonale’de mortaliteyi azalttığı kanıtlanmış en temel tedavidir.',
    'Kronik Hiperkapnik Hastada "Post-Hiperkapnik Metabolik Alkaloz" Fizyolojisi: Bazal PaCO₂ 60 mmHg olan bir KOAH/OHS Kor Pulmonale hastasının böbrekleri günler içinde HCO₃⁻’ü 34 mEq/L’ye yükselterek pH’yi ~7,37’de dengeler. Ameliyathanede standart "normokapni" alışkanlığıyla hasta hızla PaCO₂ 36 mmHg’ye hiperventile edilirse pH bir anda 7,58’e fırlar! Sonuç: oksijen-hemoglobin eğrisi sola kayar (doku hipoksisi), serebral ve koroner arterler kasılır (iskemi/nöbet), K⁺ hücre içine girer (aritmi) ve ekstübasyon sonrası hasta kendi hiperkapnik solunum dürtüsünü kaybedip apneye girer.',
    'O₂-İndükte Hiperkapninin Gerçek Mekanizması (%75 HPV Kaybı + Haldane Etkisi): Kronik hiperkapnik Kor Pulmonale’de gereksiz yüksek FiO₂ (> %92 SpO₂), iyi ventile olmayan alveollerdeki koruyucu HPV’yi bozarak perfüzyonu kötü alanlara yönlendirir (fizyolojik ölü boşluk VD/VT artar!) ve oksihemoglobinin CO₂ bağlama kapasitesi azalır (Haldane etkisi); solunum dürtüsünün azalması yalnızca küçük bir paya sahiptir. Bu nedenle stabil post-op dönemde hedef kesinlikle SpO₂ %88–92’dir.',
    'Sekonder Polisitemi & Kan Viskozitesi — PVR Çarpanı: Kronik hipoksemiye yanıt olarak eritropoietin (EPO) artar ve hematokrit %55–65’e çıkabilir. Htc > %55 üzerinde kan viskozitesi logaritmik artar; Poiseuille yasasına göre direnç viskoziteyle doğru orantılı olduğundan PVR ve RV iş yükü doğrudan yükselir, ayrıca perioperatif DVT/PE, inme ve miyokart iskemisi riski katlanır.',
    'Akut Kor Pulmonale (ACP) — Masif PE ve Ağır ARDS: Kronik Kor Pulmonale’de RV duvarı aylarca hipertrofiye olup 60–80 mmHg sistolik basıncı üretebilirken, sağlıklı ince duvarlı bir RV akut olayda (masif PE ile pulmoner yatak > %50 tıkandığında veya ağır ARDS’de yüksek Pplato + hiperkapni eklendiğinde) ortalama PAB’ı 40 mmHg’nin üzerine çıkaramaz! RV anında dilate olur, septal diskinezi (D-şekilli LV) ve "RV ölüm sarmalı" gelişir; genel anestezi indüksiyonu bu hastada sıkça ani PEA arrestiyle sonuçlanır.',
  ],
  severityClassification: {
    title: 'Kor Pulmonale Klinik Sınıflaması, Etiyolojik Spektrum ve Anestezi Stratejisi',
    rows: [
      {
        stage: 'Akut Kor Pulmonale (ACP) — Masif / Submasif PE & Ağır ARDS',
        criteria:
          'İnce duvarlı RV’de ani afterload artışı (mPAP aniden > 35–40 mmHg); EKO’da RV/LV > 1,0, septal düzleşme/paradoksal hareket, McConnell bulgusu (apeks hiperkinetik, serbest duvar akinetik); EKG’de sinüs taşikardisi ± S1Q3T3, yeni RBBB veya V1–V4 T negatifliği.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK KONTRENDİKE! Hayat kurtarıcı girişimde (trombektomi/acil cerrahi): indüksiyon öncesi arter hattı + Noradrenalin/Vazopresin infüzyonu, aşırı sıvı bolusundan kaçınma, Pplato < 27 cmH₂O / driving pressure < 15 cmH₂O, ARDS’de erken pron pozisyon ve erken PERT / VA-ECMO hazır!',
      },
      {
        stage: 'Kompanse Kronik Kor Pulmonale (Hafif-Orta Grup 3 PH · Stabil KOAH/İLD/OHS)',
        criteria:
          'RV hipertrofisi var (EKG’de P-pulmonale/sağ aks, EKO’da sPAP 35–50 mmHg, TAPSE ≥ 17 mm), belirgin sistemik venöz konjesyon yok, oda havası veya LTOT ile SpO₂ ≥ %88–90, son 4 haftada alevlenme yok.',
        anestheticImplication:
          'Mümkünse periferik sinir bloğu veya titre epidural tercih et; GA gerekiyorsa bazal PaCO₂ + pH ≥ 7,35 hedefle, N₂O/Desfluran/oto-PEEP’ten kaçın, Sugammadeks ile tam derlenme (TOFR ≥ 0,95) ve post-op SpO₂ %88–92 + gerekirse BiPAP uygula.',
      },
      {
        stage: 'Dekompanse Kronik Kor Pulmonale (Ağır Grup 3 PH / Grup 4 CTEPH · RV Yetmezliği)',
        criteria:
          'mPAP > 35 mmHg veya sPAP > 55–60 mmHg, TAPSE < 16 mm, ağır TY, JVD, hepatomegali/asit, pretibial ödem, kronik hiperkapnik asidoz (pH < 7,32) veya sekonder polisitemi (Htc > %60).',
        anestheticImplication:
          'Elektif cerrahiyi ERTELE! Önce pulmoner optimizasyon (LTOT, bronkodilatasyon, BiPAP, enfeksiyon tedavisi), nazik dekonjesyon (alkaloz yaratmadan ± Asetazolamid) ve gerekiyorsa semptomatik Htc > %60’ta izovolemik flebotomi. Cerrahi şartsa kardiyak/PH deneyimli merkez + YBÜ yatışı zorunlu!',
      },
      {
        stage: 'Göğüs Duvarı / Nöromusküler Kronik Kor Pulmonale (Kifoskolyoz · OHS · FOP · DMD)',
        criteria:
          'Cobb > 70–100° kifoskolyoz, BMI > 40 OHS (gündüz PaCO₂ ≥ 45 mmHg) veya ileri restriktif göğüs duvarı yetmezliğine bağlı kronik nokturnal hipoventilasyon ve sekonder PH.',
        anestheticImplication:
          'Temel tedavi pulmoner vazodilatör DEĞİL, gece/post-op BiPAP (NIV) ve düşük tidal hacimli (5–6 mL/kg PBW) akciğer koruyucu ventilasyondur! Opioid duyarlılığı aşırıdır → opioid-sparing rejyonal analjezi + ekstübasyondan hemen sonra profilaktik BiPAP.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kronik Hiperkapnik Hastada "Bazal PaCO₂ + pH 7,35–7,42" Kuralı (Asla 35’e Zorlama!)',
      content:
        'Akut hiperkapni ve respiratuar asidoz (pH < 7,32) PVR’yi şiddetle yükseltir ve önlenmelidir; ancak kronik KOAH/OHS Kor Pulmonale hastasının bazal PaCO₂’si 55–65 mmHg (HCO₃⁻ 32–36 mEq/L) ise intraoperatif PaCO₂’yi hızla 35 mmHg’ye indirmek akut post-hiperkapnik alkaloz, serebral/koroner vazokonstriksiyon, hipokalemi, nöbet ve post-op apne yaratır. Pre-op AKG bazaline göre ventile et; hedef pH 7,35–7,42!',
    },
    {
      number: 2,
      title: 'Oksijen Paradoksu: Stabil/Post-Op’ta SpO₂ %88–92, Akut RV Krizinde FiO₂ 1,0!',
      content:
        'Stabil kronik hiperkapnik Kor Pulmonale hastasında (özellikle uyanma/serviste) kontrolsüz yüksek akımlı O₂ (SpO₂ > %92–94), HPV’yi bozup ölü boşluğu artırır ve Haldane etkisiyle akut hiperkapnik asidoz + CO₂ narkozu tetikler → hedef SpO₂ %88–92 (PaO₂ 60–65 mmHg). Buna karşılık indüksiyon preoksijenasyonunda ve akut hipoksemik RV krizinde / ACP’de yüksek FiO₂’den ASLA kaçınılmaz — akut hipoksemi PVR’yi anında patlatır!',
    },
    {
      number: 3,
      title: 'Aşırı Diüretik → Metabolik Alkaloz → Hipoventilasyon Kısır Döngüsünü Kır (Asetazolamid)',
      content:
        'Dekompanse Kor Pulmonale’de venöz konjesyonu azaltmak için diürez gerekir; ancak agresif Furosemid hipokloremi + hipokalemi + kontraksiyon metabolik alkalozu oluşturarak santral solunum dürtüsünü baskılar, PaCO₂’yi daha da yükseltir ve PVR’yi kötüleştirir! Yavaş dekonjesyon + KCl replasmanı uygula; pH > 7,48 ve HCO₃⁻ > 32–34 mEq/L olan şiddetli alkalozda Asetazolamid (250–500 mg IV/PO) hem hafif diürez sağlar hem metabolik alkalozu düzelterek solunum dürtüsünü geri kazandırır.',
    },
    {
      number: 4,
      title: 'Sekonder Polisitemi (Htc > %55–60): Viskoziteyi ve Trombozu Yönet, Demir Eksikliği Yaratma!',
      content:
        'Htc > %55’in üzerinde kan viskozitesi ve PVR keskin artar, perioperatif tromboz (DVT/PE/inme) riski yükselir. Ancak rutin agresif flebotomi O₂ taşıma kapasitesini düşürür ve mikrositik demir eksikliği yaratır (demir eksikliği eritrosit deformabilitesini bozup viskoziteyi daha da kötüleştirir!). İzovolemik flebotomi (250–500 mL kan alımı + eş hacim izotonik/albümin) yalnızca semptomatik hiperviskozite veya LTOT’a rağmen Htc > %60–65 düzeyinde endikedir.',
    },
    {
      number: 5,
      title: 'WHO Grup 3 Kor Pulmonale’de Sistemik PAH İlaçları YASAK (V/Q Şant!) — Tek İstisna İnhale Treprostinil',
      content:
        'KOAH, İLD veya OHS kaynaklı Grup 3 Kor Pulmonale’de sistemik pulmoner vazodilatörler (Bosentan, Ambrisentan, Riosiguat, rutin oral Sildenafil veya IV nitrogliserin/sodyum nitroprussid) kötü ventile alveollerdeki koruyucu HPV’yi ortadan kaldırarak intrapulmoner şantı ve hipoksemiyi derinleştirir (RISE-IIP ve ARTEMIS-IPF çalışmalarında artmış mortalite!). Yalnızca İLD-PH’de inhale Treprostinil (INCREASE) seçici olarak ventile alveolleri dilate ederek kanıtlanmış fayda sunar; akut refrakter RV krizinde ise kısa süreli seçici inhale iNO / İloprost / inhale Milrinon düşünülebilir.',
    },
    {
      number: 6,
      title: 'MAP > PAB, Düşük Pplato (< 27 cmH₂O) & Oto-PEEP Koruması — RV Ölüm Sarmalını Engelle',
      content:
        'Basınç yüklü RV’nin sağ koroner perfüzyonu sistemik MAP’a bağımlıdır → MAP mutlaka PAB’ın üzerinde tutulur (1. seçenek Noradrenalin + PVR’yi artırmayan Vazopresin!). Mekanik ventilasyonda yüksek tidal hacim, aşırı PEEP, oto-PEEP (hava hapsi!) ve laparoskopik yüksek karın içi basıncı alveoler kapillerleri sıkıştırıp PVR’yi katlar → VT 6–7 mL/kg PBW, uzun ekspirasyon (I:E 1:3–1:4), Pplato < 27 cmH₂O, driving pressure < 15 cmH₂O ve N₂O kesinlikle YASAK!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (vs PAB)',
      direction: 'up',
      target: 'MAP ≥ 65–75 mmHg ve mutlaka MAP > PAB (bazalin ± %10’u)',
      rationale: 'Hipertrofik/dilate RV’nin sağ koroner arter perfüzyonu (MAP − RVEDP) yüksek aortik basınca bağımlıdır; indüksiyon hipotansiyonu dakikalar içinde RV iskemisi ve arrest başlatır.',
    },
    {
      parameter: 'PaCO₂ ve Arteryel pH',
      direction: 'stable',
      target: 'Kronik hiperkapnikte BAZAL PaCO₂ · pH 7,35–7,42 (Akut ACP’de PaCO₂ < 45–48 mmHg)',
      rationale: 'Akut asidoz (pH < 7,32) PVR’yi patlatır; kronik hiperkapniyi hızla 35’e düşürmek ise post-hiperkapnik alkaloz, serebral/koroner vazokonstriksiyon ve ekstübasyon yetmezliği yapar.',
    },
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'stable',
      target: 'Stabil/post-op KOAH-OHS’de SpO₂ %88–92 (PaO₂ 60–65 mmHg) · İndüksiyon & Akut Krizde FiO₂ 1,0',
      rationale: 'PaO₂ < 55–60 mmHg şiddetli HPV ile PVR’yi yükseltir; öte yandan stabil hiperkapnik hastada SpO₂ > %92–94 HPV kaybı ve Haldane etkisiyle CO₂ retansiyonu yapar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR) & Ventilasyon',
      direction: 'down',
      target: 'Pplato < 27 cmH₂O · Driving Pressure < 15 cmH₂O · Sıfır Oto-PEEP · Normotermi',
      rationale: 'PVR fonksiyonel rezidüel kapasitede (FRC) en düşüktür; hem atelektazi hem aşırı PEEP/oto-PEEP alveoler kapillerleri sıkıştırıp akut RV yetmezliğini tetikler.',
    },
    {
      parameter: 'Preload (CVP / Sıvı Dengesi)',
      direction: 'avoid_swing',
      target: 'Dar övolemi penceresi (CVP 8–12 mmHg; dilate RV’de CVP > 15’te sıvı ✕)',
      rationale: 'Hipovolemi RV doluşunu bozar; ancak aşırı sıvı bolusu septumu sola iterek (D-şekilli LV) sol ventrikülü ezer ve şoku derinleştirir.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 65–90/dk (Atriyal kick zorunlu!)',
      rationale: 'Sertleşmiş hipertrofik RV doluşunun %30–40’ı atriyal kontraksiyona bağımlıdır; ani AF/MAT veya ağır bradikardi kardiyak debiyi anında çökertir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail: 'Pulmoner vasküler direnci doğrudan artırır, KOAH’ta amfizematöz bülleri genişletip tansiyon pnömotoraksa yol açar ve difüzyon hipoksisi yaratır.',
        alternative: 'Hava + O₂ (titre FiO₂) ile Sevofluran veya TIVA',
      },
      {
        agent: 'Sistemik PAH Vazodilatörleri (Bosentan, Ambrisentan, Riosiguat — WHO Grup 3 KOAH/İLD’de)',
        detail: 'Kötü ventile akciğer alanlarındaki koruyucu HPV’yi bozarak V/Q şantını ve hipoksemiyi ağırlaştırır; RISE-IIP ve ARTEMIS-IPF çalışmalarında artmış mortalite/hastaneye yatış nedeniyle erken durdurulmuştur.',
        alternative: 'Altta yatan akciğer hastalığının tedavisi + LTOT; İLD-PH’de yalnızca onaylı inhale Treprostinil (INCREASE); akut refrakter RV krizinde kısa süreli seçici inhale iNO / İloprost',
      },
      {
        agent: 'Yüksek Doz Bolus Propofol veya Tek-Doz Yüksek Spinal Anestezi',
        detail: 'Ani sempatoliz + SVR çöküşü (MAP < PAB) saniyeler içinde RV koroner iskemisi ve refrakter kardiyak arrest ("RV ölüm sarmalı") tetikler; özellikle Akut Kor Pulmonale (PE/ARDS) ve ağır kronik Kor Pulmonale’de ölümcüldür.',
        alternative: 'Etomidat veya Ketamin + düşük doz Fentanil + önceden hazır Noradrenalin/Vazopresin infüzyonu; rejyonalde periferik sinir bloğu veya yavaş titre epidural',
      },
      {
        agent: 'Desfluran & Histamin Salan Ajanlar (Morfin, Atrakuryum, Mivakuryum)',
        detail: 'KOAH/reaktif hava yolu zeminindeki Kor Pulmonale’de ağır bronkospazm, oto-PEEP, hipoksemi ve ani PVR sıçraması tetikler.',
        alternative: 'Sevofluran (bronkodilatör!) + Rokuronyum (+ Sugammadeks) + Fentanil/Remifentanil',
      },
      {
        agent: 'Non-Selektif Beta-Blokerler (Propranolol, Nadolol) & Yüksek Doz Uzun Etkili Opioidler',
        detail: 'Non-selektif β-blokerler KOAH’ta bronkospazm yapar ve RV inotropisini baskılar; uzun etkili sistemik opioidler kronik hiperkapnik hastada post-op solunum depresyonu ve CO₂ narkozu tetikler.',
        alternative: 'Gerekliyse kardiyoselektif β₁-bloker (Bisoprolol/Metoprolol, düşük doz) ve multimodal opioid-sparing rejyonal analjezi',
      },
    ],
    caution: [
      {
        agent: 'Loop Diüretikler (Furosemid — Agresif Kullanım)',
        detail: 'Hızlı yüksek doz Furosemid hipokloremi + hipokalemi + metabolik alkaloz oluşturarak santral solunum dürtüsünü baskılar, PaCO₂’yi yükseltir ve hemokonsantrasyonla sekonder polisitemide tromboz riskini artırır.',
        alternative: 'Kademeli diürez + KCl replasmanı + şiddetli alkalozda (pH > 7,48, HCO₃⁻ > 32) Asetazolamid 250–500 mg eklenmesi',
      },
      {
        agent: 'İnterskalen / Supraklaviküler Brakiyal Pleksus Bloğu (Ağır KOAH / İLD / Kifoskolyoz Kor Pulmonale’de)',
        detail: 'İpsilateral frenik sinir bloğu fonksiyonel rezidüel kapasiteyi %25–30 düşürerek akut hiperkapnik solunum yetmezliği ve RV dekompansasyonu tetikleyebilir.',
        alternative: 'İnfraklaviküler veya aksiller blok (frenik siniri korur!)',
      },
      {
        agent: 'Ketamin (Tek Başına Yüksek Doz)',
        detail: 'Düşük dozda sistemik MAP’ı koruduğu için faydalıdır; ancak yüksek doz sempatik uyarı şiddetli taşikardi ve PVR artışı yapabilir.',
        alternative: 'Etomidat 0,2–0,3 mg/kg veya düşük doz Ketamin (0,5–1 mg/kg) + Fentanil + eş zamanlı Noradrenalin/Vazopresin desteği',
      },
      {
        agent: 'Milrinon / Dobutamin (Sistemik Vazodilatasyon & HPV Etkisi)',
        detail: 'IV inodilatörler RV kontraktilitesini artırır ancak sistemik SVR’yi düşürerek MAP < PAB tuzağı yaratabilir ve Grup 3 akciğer hastalığında HPV’yi hafifçe azaltabilir.',
        alternative: 'Mutlaka eş zamanlı Noradrenalin veya Vazopresin ile kombine et; mümkünse inhale Milrinon / iNO tercih et',
      },
    ],
    preferred: [
      {
        agent: 'Vazopresin (0,01–0,04 Ü/dk) + Noradrenalin (0,02–0,2 mcg/kg/dk)',
        detail: 'Vazopresin sistemik SVR ve MAP’ı yükseltirken pulmoner yatakta V1/NO mekanizmasıyla PVR’yi artırmaz (MAP/PAB oranını en ideal yükselten ajan!); Noradrenalin ayrıca β₁ ile RV inotropisini destekler.',
      },
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) + Sevofluran (≤ 1 MAC)',
        detail: 'Etomidat SVR ve MAP’ı bozmadan güvenli indüksiyon sağlar; Sevofluran güçlü bronkodilatasyonla KOAH Kor Pulmonale’de hava yolu direncini ve oto-PEEP’i azaltır (≤ 1 MAC’ta HPV’yi belirgin bozmaz).',
      },
      {
        agent: 'İnhale Bronkodilatörler (Salbutamol + İpratropyum) & Sugammadeks',
        detail: 'Pre-op ve intra-op bronkodilatasyon oto-PEEP’i önler; Sugammadeks (kantitatif TOFR ≥ 0,95) rezidüel kürarizasyon kaynaklı post-op hipoksemi/hiperkapni ve akut RV yetmezliğini engeller (STRONGER).',
      },
      {
        agent: 'Asetazolamid (250–500 mg IV/PO — Diüretik / Post-Hiperkapnik Alkalozda)',
        detail: 'Karbonik anhidraz inhibisyonuyla bikarbonat atılımını artırarak hipokloremik metabolik alkalozu düzeltir, santral solunum dürtüsünü uyarır ve ekstübasyon/weaning başarısını artırır.',
      },
      {
        agent: 'Seçici İnhale Pulmoner Vazodilatörler (iNO 10–20 ppm / İnhale İloprost / İnhale Milrinon — Yalnızca Akut Krizde)',
        detail: 'Yalnızca ventile olan alveollere ulaştığı için Grup 3 akciğer hastalığında bile sistemik hipotansiyon veya ağır V/Q şantı oluşturmadan PVR’yi hızla düşürür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Uzun Süreli Oksijen Tedavisi (LTOT) & İnhale Bronkodilatörler (LAMA/LABA/ICS)',
        action: 'continue',
        actionLabel: 'KESİNTİSİZ DEVAM',
        timing: 'Ameliyat sabahı dahil, indüksiyona kadar',
        rationale: 'O₂ kesintisi dakikalar içinde HPV ile PVR’yi fırlatır; bronkodilatörlerin kesilmesi bronkospazm ve oto-PEEP yaratır.',
      },
      {
        drugClass: 'Gece BiPAP / CPAP (OHS, OSA Overlap, Kifoskolyoz, Nöromusküler)',
        action: 'continue',
        actionLabel: 'CİHAZI HASTANEYE GETİR',
        timing: 'Pre-op gece ve ekstübasyon sonrası derhal PACU/YBÜ’de',
        rationale: 'Nokturnal hipoventilasyon ve hiperkapnik asidoz post-op 24–72 saatte akut RV dekompansasyonunun bir numaralı nedenidir.',
      },
      {
        drugClass: 'Grup 4 CTEPH veya PE Antikoagülanları (Warfarin, DOAK) & İLD-PH İnhale Treprostinil',
        action: 'individualize',
        actionLabel: 'KESİNTİSİZ / BRIDGING PLANI',
        timing: 'İnhale Treprostinil kesinlikle devam; CTEPH/PE antikoagülasyonu kılavuza göre kesintisiz veya DMAH köprülemeli',
        rationale: 'CTEPH’te antikoagülasyonun plansız kesilmesi tekrarlayan pulmoner emboli ve ölümcül akut-kronik RV çöküşüne yol açar.',
      },
      {
        drugClass: 'Kronik Loop Diüretikler (Furosemid / Torasemid)',
        action: 'individualize',
        actionLabel: 'KURU-ÖVOLEMİK & pH KONTROLLÜ AYARLA',
        timing: 'Ameliyat sabahı bazal konjesyon, K⁺, Cl⁻ ve HCO₃⁻ düzeyine göre bireyselleştir',
        rationale: 'Aşırı diürez hipovolemi + hipokloremik alkaloz + polisitemide hiperviskozite trombozu yapar; yetersiz diürez ise dilate RV konjesyonunu ağırlaştırır.',
      },
      {
        drugClass: 'Digoksin (Eşlik Eden AF / Hız Kontrolünde Kullanılıyorsa)',
        action: 'continue',
        actionLabel: 'DÜZEY & K⁺ KONTROLÜYLE DEVAM',
        timing: 'Ameliyat sabahı serum K⁺, Mg²⁺ ve böbrek fonksiyonu kontrol edilerek',
        rationale: 'İzole sinüs ritimli Kor Pulmonale’de yararı yoktur; hipoksemi ve hipokalemi Digoksin toksisitesi eşiğini ciddi biçimde düşürür (MAT/VT riski!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Kor Pulmonale (Akut Masif/Submasif PE, Ağır ARDS veya Akut Dekompanse RV Şoku)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE',
      detail: 'İnce duvarlı akut dilate RV genel anesteziyi tolere edemez (mortalite > %30–50). Önce antikoagülasyon/reperfüzyon/ARDS rezolüsyonu ve EKO’da RV toparlanması (genellikle PE sonrası en az 4–12 hafta) beklenir.',
    },
    {
      condition: 'Akut KOAH/İLD Alevlenmesi, Pürülan Balgam, Pnömoni veya Akut Respiratuar Asidoz (pH < 7,32)',
      decision: 'defer',
      decisionLabel: 'EN AZ 4 HAFTA ERTELE & OPTİMİZE ET',
      detail: 'Aktif bronkospazm, enfeksiyon ve akut hiperkapnik asidoz PVR’yi maksimuma çıkarır ve post-op mekanik ventilasyon/RV arrest riskini katlar.',
    },
    {
      condition: 'Dekompanse Kronik Kor Pulmonale (JVD, Ağır Ödem/Asit, TAPSE < 15 mm, İstirahat SpO₂ < %85–88)',
      decision: 'defer',
      decisionLabel: 'ERTELE — PULMONER & KARDİYAK OPTİMİZASYON',
      detail: 'LTOT, bronkodilatasyon, gece BiPAP, dikkatli dekonjesyon (± Asetazolamid) ve göğüs hastalıkları/kardiyoloji konsültasyonuyla stabil kompanse evreye çekilmeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Semptomatik Sekonder Polisitemi (Htc > %60–65 + Baş Ağrısı, Görme Bulanıklığı, Tromboz Öyküsü)',
      decision: 'individualize',
      decisionLabel: 'PRE-OP DEĞERLENDİR / İZOVOLEMİK FLEBOTOMİ DÜŞÜN',
      detail: 'Önce oksijenasyon ve hidrasyon optimize edilir; semptomatik aşırı hiperviskozite (Htc > %60–65) sürüyorsa yüksek riskli majör cerrahi öncesi kontrollü izovolemik flebotomi (hedef Htc ~%55) ve agresif VTE profilaksisi planlanır.',
    },
    {
      condition: 'Stabil Kompanse Kronik Kor Pulmonale (Hafif-Orta PH, Son 4 Hafta Stabil, Bazal SpO₂ ≥ %88–90)',
      decision: 'proceed',
      decisionLabel: 'ÖNLEMLERLE DEVAM (REJYONAL ÖNCELİKLİ)',
      detail: 'Mümkünse periferik blok/rejyonal anestezi, bazal AKG rehberliği, post-op SpO₂ %88–92 izlemi ve orta-ağır PH/majör cerrahide YBÜ/HDU yatağı garantisiyle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Altta yatan akciğer/göğüs duvarı nedenini netleştir (KOAH GOLD evresi, İLD, OHS/OSA overlap, kifoskolyoz Cobb açısı, geçirilmiş PE/CTEPH) ve sol kalp hastalığı (WHO Grup 2) eşlik edip etmediğini mutlaka ayır.',
        'Evde LTOT kullanımı (L/dk ve saat/gün), gece BiPAP ayarları (IPAP/EPAP), son 4 hafta alevlenme/steroid/antibiyotik öyküsü ve fonksiyonel kapasite (6 dk yürüme testi / METs) sorgulanır.',
        'Sağ kalp konjesyon ve hipoksemi bulguları: santral siyanoz, çomak parmak, boyun venöz dolgunluğu (JVD), hepatojuguler reflü, parasternal RV heave, belirgin P2, hepatomegali, asit, pretibial ödem ve pletorik yüz (sekonder polisitemi!).',
        'Hiperviskozite semptomları (baş ağrısı, baş dönmesi, kulak çınlaması, görme bulanıklığı, parestezi) ve DVT/PE belirtileri özellikle taranır.',
      ],
      diagnosticsAndLabs: [
        'Bazal Arteryel Kan Gazı (AKG — KRİTİK!): Oda havasında veya hastanın bazal LTOT akımında PaO₂, PaCO₂, HCO₃⁻ ve pH değerleri kaydedilir — ameliyathanedeki ventilasyon hedefini (bazal PaCO₂!) bu bazal AKG belirler.',
        '12-Derivasyon EKG: P-pulmonale (DII/III/aVF’de sivri P > 2,5 mm), sağ aks deviasyonu (> +110°), V1’de baskın R (R/S > 1) veya sağ dal bloğu (RBBB), V1–V3’te RV strain (ST-T negatifliği), kronik KOAH’ta MAT/AF; akut PE’de sinüs taşikardisi ve S1Q3T3 paterni.',
        'Transtorasik Ekokardiyografi (TTE): RV boyutu (RV/LV > 1,0?), RV duvar kalınlığı (> 5 mm = kronik hipertrofi; ince dilate duvar = Akut Kor Pulmonale!), TAPSE (< 17 mm), RV S’ (< 9,5 cm/sn), tahmini sPAP (TRV > 2,8 m/sn), septal düzleşme (D-şekilli LV) ve sol kalp diyastolik/kapak fonksiyonu (Grup 2 dışlaması!).',
        'Laboratuvar: Tam kan sayımı (sekonder polisitemi Htc > %55–60? Demir/ferritin eksikliği var mı? Trombositopeni?), elektrolitler (diüretiğe bağlı hipokalemi & hipokloremi!), böbrek/karaciğer paneli (kardiyorenal & konjestif hepatopati: kreatinin, bilirubin, INR) ve NT-proBNP / Troponin.',
        'Akciğer Grafisi / Toraks BT (varsa): Genişlemiş santral pulmoner arterler (hiler budanma), amfizematöz büller (N₂O/barotravma uyarısı!), İLD fibrozisi veya BT pulmoner anjiyografide trombüs.',
      ],
      optimizationAndConsults: [
        'Pulmoner optimizasyon (elektif vakada): LTOT optimizasyonu, maksimum bronkodilatasyon (LAMA/LABA + pre-op nebül Salbutamol/İpratropyum), solunum fizyoterapisi, sigaranın bırakılması ve OHS/kifoskolyozda pre-op BiPAP uyumu.',
        'Asit-baz & volüm dengesi: Aşırı diüretik kaynaklı hipokloremik/hipokalemik metabolik alkaloz (HCO₃⁻ > 32, pH > 7,48) varsa KCl replasmanı ve Asetazolamid ile pre-op düzeltilir.',
        'Sekonder polisitemi yönetimi: Htc > %60–65 + semptomatik hiperviskozite varsa göğüs/hematoloji ile izovolemik flebotomi ve mekanik + farmakolojik VTE profilaksisi planlanır.',
        'Multidisipliner konsey: Orta-ağır Kor Pulmonale’de göğüs hastalıkları + kardiyoloji + yoğun bakım ön görüşmesi yapılır; post-op YBÜ/HDU yatağı ve gerekirse non-invaziv ventilasyon cihazı önceden ayırtılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik Sinir Bloğu / Lokal + Minimal Sedasyon (1. Seçenek!): Pozitif basınçlı ventilasyonun PVR üzerindeki yıkıcı etkisini ve ekstübasyon riskini tamamen bertaraf eder. Sedasyonda derin hipoventilasyon ve hiperkapniden kesinlikle kaçınılır (SpO₂ %88–92 ve kapnografi izlemiyle!).',
        'Nöroaksiyel Anestezi: Tek-doz yüksek spinal (ani sempatoliz → MAP < PAB → RV arresti!) YASAKTIR. Alt ekstremite/alt batın cerrahisinde yavaş titre epidural veya kombine düşük-doz spinal-epidural (CSE) ile vazopresör infüzyonu eşliğinde uygulanabilir; torasik epidural (TEA) üst batın/toraks cerrahisinde opioid ihtiyacını ve post-op hipoventilasyonu azaltır.',
        'Genel Anestezi (Majör/Toraks/Üst Batın veya Akut ACP): İndüksiyon öncesi vazopresör hazır (Noradrenalin ± Vazopresin), bronkodilatör (Sevofluran ≤ 1 MAC), kısa etkili ajanlar ve mutlak kantitatif NMB derlenmesi (Sugammadeks) ile yürütülür.',
        'Laparoskopi Uyarısı: CO₂ pnömoperitonyumu hem hiperkapni/asidoz hem de yüksek diyafram/Pplato yoluyla PVR’yi iki koldan patlatır! Ağır Kor Pulmonale’de mümkünse açık cerrahi veya düşük basınçlı pnömoperitonyum (< 10–12 mmHg) + düşük eğim + sık AKG takibi tercih edilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arter Hattı (Orta-Ağır Kronik Kor Pulmonale ve Tüm Akut Kor Pulmonale Vakalarında ZORUNLU): Saniyelik MAP > PAB takibi ve seri AKG (bazal PaCO₂, pH 7,35–7,42, laktat, K⁺, Htc) için vazgeçilmezdir.',
        '5-Derivasyon EKG (DII + V5; P-pulmonale, sağ strain, AF/MAT/iskemi), pletismografi + kapnografi (ETCO₂ ile PaCO₂ arasındaki fark KOAH/PE ölü boşluğu nedeniyle 10–25 mmHg’ye çıkabilir — ETCO₂’ye körü körüne güvenme, AKG ile kalibre et!).',
        'Santral Venöz Kateter (CVP + Noradrenalin/Vazopresin yolu): Yüksek CVP’deki ani artış (> 15–18 mmHg) RV dilatasyonu ve triküspit yetersizliğinin erken habercisidir; ancak tek başına sıvı yanıtını göstermez.',
        'İntraoperatif TEE / Yatak Başı TTE (Yüksek Riskli veya Akut ACP’de Altın Standart): RV boyutu, septal düzleşme (D-şekilli LV), TAPSE ve sıvı yüklenme sınırını gerçek zamanlı gösterir.',
        'Sıcaklık Monitörizasyonu & Aktif Isıtma (Hipotermi ve post-op titreme O₂ tüketimini %300–400 ve PVR’yi dramatik artırır!) + Kantitatif TOF (akseleromiyografi).',
      ],
      airwayManagement: [
        'İndüksiyonda Preoksijenasyon (%100 O₂, 3–5 dk, baş 20–30° yukarıda): Kronik KOAH/OHS hastasında bile indüksiyon sırasında desatürasyon = ani PVR sıçraması olduğundan tam preoksijenasyon zorunludur!',
        'Apne süresini ve laringoskopi sempatik yanıtını minimumda tut (yeterli analjezi/lidokain, video laringoskop ile ilk geçişte entübasyon); laringoskopide hipertansiyon/taşikardi ve hipoksemi/hiperkapni aynı anda PVR krizi tetikler.',
        'Büyük çaplı endotrakeal tüp (hava yolu direncini azaltmak için) ve derin hava yolu aspirasyonu sırasında hipoksi/bronkospazmdan kaçınma.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon: Önceden başlatılmış düşük doz Noradrenalin (0,02–0,05 mcg/kg/dk) veya Vazopresin (0,01–0,03 Ü/dk) hazır iken Etomidat (0,2–0,3 mg/kg) + titre Fentanil (1–2 mcg/kg) + Rokuronyum (0,6–1,2 mg/kg). Akut Kor Pulmonale’de (PE/ARDS) bolus Propofol’den KESİNLİKLE kaçın!',
        'İdame: Sevofluran (≤ 1 MAC — güçlü bronkodilatasyon ve düşük dozda HPV korunması!) + Remifentanil veya kısa etkili opioid; N₂O ve Desfluran KESİNLİKLE KULLANILMAZ.',
        'İntraoperatif bronkodilatasyon gerekirse devre içi nebül Salbutamol + İpratropyum ve derinleştirilmiş Sevofluran kullanılır.',
      ],
      ventilationFluidPosition: [
        'RV- ve Akciğer-Koruyucu Ventilasyon (Altın Parametreler): VT 6–7 mL/kg PBW, Pplato < 27 cmH₂O, driving pressure (Pplato − PEEP) < 15 cmH₂O, düşük-orta PEEP (KOAH’ta 4–6 cmH₂O; ARDS ACP’de en iyi RV kompliyansı sağlayan titre PEEP).',
        'Oto-PEEP’i Sıfırla (KOAH Kor Pulmonale): Düşük solunum hızı (8–12/dk), uzun ekspirasyon süresi (I:E 1:3–1:4), akım-zaman eğrisinde ekspiratuar akımın sıfıra döndüğünü gözle! Oto-PEEP hem venöz dönüşü hem alveoler kapiller akımı boğar.',
        'Bazal PaCO₂ & pH Kalibrasyonu: İntraoperatif 30–60 dakikada bir AKG ile PaCO₂–ETCO₂ farkını kontrol et; kronik hiperkapnik hastada PaCO₂’yi bazal düzeyinde (pH 7,35–7,42) tut, asla 35 mmHg’ye düşürme!',
        'Sıvı & Kan Yönetimi: Aşırı sıvı bolusları YASAK (dilate RV’de D-şekilli LV!). İzotonik dengeli kristalloidle dar övolemi koru; sekonder polisitemili hastada (Htc > %55) gereksiz kan transfüzyonundan kaçın, kanama varsa izovolemik replasmanla Htc’yi %45–50 bandında dengeli tut.',
        'Pozisyon: Ani Trendelenburg (RV aşırı doluş + diyafram sıkışması + Pplato artışı!) ve derin ters Trendelenburg (ani preload kaybı!) hareketlerinden kaçın; ağır ARDS kaynaklı Akut Kor Pulmonale’de pron pozisyon RV afterload’unu dramatik biçimde azaltır.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile tam derlenme) doğrulanmadan ekstübe etme — minimal rezidüel kas güçsüzlüğü bile hiperkapnik hastada post-op akut RV krizini başlatır.',
        'Ekstübasyon öncesi öksürük/ıkınma/bronkospazmı önle (IV Lidokain, düşük doz Remifentanil/Deksmedetomidin köprüsü, nebül bronkodilatör), normotermiyi (> 36 °C) ve ağrı kontrolünü sağla.',
        'Ağır KOAH/OHS/kifoskolyoz Kor Pulmonale’de ekstübasyonun hemen ardından profilaktik BiPAP (NIV) hazır bulundurulur; ekstübasyon sonrası O₂ hemen SpO₂ %88–92 hedefine titre edilir!',
        'Akut Kor Pulmonale (PE/ARDS) veya ağır dekompanse Kronik Kor Pulmonale hastaları ameliyathanede acele ekstübe edilmez — entübe olarak YBÜ’ye devredilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ağır Kor Pulmonale veya majör cerrahi sonrası en az 24–72 saat YBÜ / HDU izlemi (en yüksek mortalite penceresi ekstübasyon sonrası ilk 48–72 saattir: atelektazi, ağrı, sıvı mobilizasyonu, nokturnal hipoksi/hiperkapni → akut RV yetmezliği!).',
        'Sürekli SpO₂ (stabil kronik hiperkapnikte kesin hedef %88–92 — alarm limitlerini buna göre ayarla!), EKG, arteriyel kan basıncı ve 4–6 saatlik AKG (pH, PaCO₂, HCO₃⁻, laktat, K⁺) takibi.',
        'Erken mobilizasyon, solunum fizyoterapisi, mekanik + farmakolojik VTE profilaksisi (sekonder polisitemi ve venöz staz nedeniyle VTE riski çok yüksektir!).',
      ],
      analgesiaStrategy: [
        'Multimodal Opioid-Sparing Analjezi: Parasetamol + rejyonal kateter/blok (TEA, TAP, ESP, periferik blok) temel direklerdir. Hem kontrolsüz ağrı (katekolamin → PVR ↑) hem aşırı opioid (hipoventilasyon → hiperkapnik asidoz → PVR ↑) RV için ölümcüldür!',
        'PCA (Hasta Kontrollü Analjezi) gerekiyorsa bazal/arka plan infüzyonu KESİNLİKLE KONULMAZ; düşük bolus dozları, kapnografi ve sedasyon skoruyla yakından izlenir.',
        'NSAID’lerden kardiyorenal sendrom, sıvı tutulumu ve peptik/kanama riski nedeniyle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op 24–72. saatte üçüncü boşluk sıvısının damar içine dönmesi (reabsorpsiyon fazı) dilate RV’yi aniden dekompanse edebilir → günlük kilo, CVP/IVC USG ve kontrollü diürez (± metabolik alkaloz gelişirse Asetazolamid) uygulanır.',
        'Kronik LTOT, inhaler bronkodilatörler, gece BiPAP ve CTEPH antikoagülasyonu cerrahi hemostaz sağlanır sağlanmaz (genellikle 12–24 saat içinde) yeniden başlatılır.',
        'Post-op yeni gelişen somnolans/konfüzyon karşısında önce "O₂-indükte hiperkapni / CO₂ narkozu" ve "opioid/sedatif birikimi" düşünülüp derhal AKG görülür (SpO₂ %96 olsa bile pH 7,20 olabilir!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cor-pulmonale-acp-score',
      title: 'Akut Kor Pulmonale (ACP) Risk Skoru (Mekontso Dessap) & RV-Koruyucu Ventilasyon (ARDS / PE)',
      badge: 'Mekontso Dessap · ACP',
      tone: 'rose',
      items: [
        '4 Risk Faktörü (Her biri 1 puan): (1) ARDS nedeni olarak Pnömoni, (2) Driving Pressure (Pplato − PEEP) ≥ 18 cmH₂O, (3) PaO₂/FiO₂ < 150 mmHg, (4) PaCO₂ ≥ 48 mmHg.',
        'Skor Yorumu: 0–1 puan (< %10 ACP) · 2 puan (~%20 ACP — EKO taraması önerilir) · 3 puan (~%35–40 ACP) · 4 puan (> %70 ACP — ACİL TEE/TTE ve RV-koruyucu strateji zorunlu!).',
        'ARDS’de RV-Koruyucu Ventilasyon 5 Kuralı: Pplato < 27 cmH₂O · Driving pressure < 15 cmH₂O · PaCO₂ < 48 mmHg (pH ≥ 7,30) · Aşırı PEEP’ten kaçınma · PaO₂/FiO₂ < 150’de erken PRON POZİSYON (pron pozisyon alveolleri açıp PVR’yi ve RV dilatasyonunu doğrudan azaltır!).',
        'Akut Masif PE’de Ekstra İpucu: EKO’da McConnell bulgusu (RV serbest duvarı akinetik, apeks hiperkinetik) + septal düzleşme görülürse büyük sıvı bolusu VERME! Noradrenalin + Vazopresin ile MAP ≥ 70–75 mmHg tut, sistemik tromboliz / kateter trombektomi / VA-ECMO için PERT ekibini saniyeler içinde aktive et.',
      ],
    },
    {
      id: 'cor-pulmonale-polycythemia-alkalosis',
      title: 'Kronik Kor Pulmonale İki Gizli Laboratuvar Tuzağı: Sekonder Polisitemi & Diüretik Alkalozu',
      badge: 'Pratik Kılavuz',
      tone: 'indigo',
      items: [
        'Sekonder Polisitemi (Htc > %55–60): Viskozite artışı doğrudan PVR’yi yükseltir ve perioperatif DVT/PE/inme riskini katlar. Htc < %55–60’ta flebotomi YAPMA (O₂ taşıma kapasitesi düşer). Yalnızca semptomatik hiperviskozite veya LTOT’a rağmen Htc > %60–65’te 250–500 mL izovolemik flebotomi (eş hacim SF/albümin ile) uygulanır; demir eksikliği varsa mutlaka tedavi edilir.',
        'Diüretik / Post-Hiperkapnik Metabolik Alkaloz (pH > 7,48 · HCO₃⁻ > 32–34 mEq/L): Aşırı Furosemid Cl⁻ ve K⁺ kaybettirerek solunum dürtüsünü köreltir, PaCO₂’yi yükseltir ve weaning/ekstübasyonu imkansızlaştırır. Çözüm: (1) IV/PO KCl replasmanı, (2) Asetazolamid 250–500 mg IV/PO (günde 1–2 doz, 1–2 gün; serum pH ve K⁺ takibiyle!), (3) Furosemid dozunu azaltma.',
        'Grup 3 PH’de İlaç Kanıt Özeti (ESC/ERS 2022): KOAH-PH ve İLD-PH’de oral Endotelin reseptör antagonistleri (Bosentan/Ambrisentan/Masitentan) ve Riosiguat KONTRENDİKEDİR (hipoksemi + mortalite ↑). Tek onaylı istisna: İLD-PH hastalarında inhale Treprostinil (INCREASE RKÇ, NEJM 2021 — 6 dk yürüme mesafesinde anlamlı artış ve klinik kötüleşmede azalma).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Kor Pulmonale Krizi (İndüksiyon / Laparoskopi / PE / Oto-PEEP Kaynaklı RV Çöküşü)',
    subtitle: 'İlk 60 Saniyede MAP > PAB, PVR Düşürme ve RV Ölüm Sarmalını Kırma Protokolü',
    triggers: [
      'İndüksiyon hipotansiyonu (Propofol / yüksek spinal) + apne/hipoksemi/hiperkapni',
      'KOAH’ta şiddetli dinamik hiperinflasyon (Oto-PEEP), bronkospazm veya bül rüptürü (tansiyon pnömotoraks)',
      'Masif pulmoner emboli (trombüs, kemik çimentosu, yağ, hava veya CO₂ embolisi)',
      'Post-op kontrolsüz yüksek O₂ (CO₂ narkozu) veya opioid/rezidüel NMB kaynaklı akut respiratuar asidoz (pH < 7,25)',
    ],
    recognition: [
      'Ani derin refrakter hipotansiyon (MAP < 55–60 mmHg) + hızla yükselen CVP (> 15–20 mmHg) + ani ETCO₂ düşüşü (düşük pulmoner akım / PE işareti!)',
      'Hızla derinleşen desatürasyon (SpO₂ düşüşü), yükselen Ppeak/Pplato (oto-PEEP/bronkospazm) ve yeni sağ dal bloğu / ST depresyonu / AF / bradikardi',
      'Yatak başı EKO/TEE’de dev dilate RV (RV/LV > 1,0), interventriküler septumun sola itilmesi (D-şekilli LV) ve boş/hiperdinamik sol ventrikül',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · CERRAHİYİ DURDUR (PNÖMOPERİTONYUMU BOŞALT!) · FiO₂ 1,0 VER: Akut RV krizinde O₂ ASLA kısılmaz! N₂O açıksa kapat, Sevofluran’ı azalt. KOAH hastasında ani hipotansiyon varsa ilk 10–15 sn ETT’yi devreden ayırıp OTO-PEEP dekompresyonu test et ve tansiyon pnömotoraksı dışla!',
      '2. ANINDA MAP > PAB SAĞLA (SIVI BOLUSU VERME!): Noradrenalin (0,05–0,3 mcg/kg/dk; gerekirse 10–20 mcg titre bolus) + VAZOPRESİN (0,03–0,04 Ü/dk; acilde 0,5–2 Ü dikkatli bolus) başlat — hedef MAP ≥ 70–75 mmHg (sağ koroner perfüzyonunu anında kurtar!). Dilate/yüksek CVP’li RV’ye büyük sıvı bolusu KESİNLİKLE VERME!',
      '3. PVR TETİKLEYİCİLERİNİ SANİYELER İÇİNDE DÜZELT: Ventilatörü Pplato < 27 cmH₂O, düşük PEEP, sıfır oto-PEEP olacak şekilde ayarla; akut pH < 7,25 ise ventilasyonu optimize et (gerekirse kontrollü IV Sodyum Bikarbonat yalnızca pH < 7,20 + yeterli dakika ventilasyonu varsa), bronkospazmı tedavi et, ani AF/taşiaritmi varsa derhal senkronize kardiyoversiyonla sinüs ritmine döndür.',
      '4. SEÇİCİ İNHALE PULMONER VAZODİLATÖR + İNODİLATÖR EKLE: Varsa derhal inhale Nitrik Oksit (iNO 20 ppm) veya nebülize İloprost (10–20 mcg) / inhale Milrinon (2–5 mg) başlat (sistemik hipotansiyon ve V/Q şantı yapmadan PVR’yi düşürür!). Persistan düşük debide MAP korunurken IV Milrinon veya Dobutamin/Epinefrin ekle.',
      '5. ETİYOLOJİK TEDAVİ & ERKEN VA-ECMO: Masif PE şüphesinde acil TEE + heparin/tromboliz/kateter trombektomi (PERT); refrakter şok veya arrest gelişirse vakit kaybetmeden VA-ECMO (ECPR) ekibini aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Akut Pulmoner Emboli & RV Çöküşü Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Sol kalp hastalığı (WHO Grup 2) dışlandı; akut (PE/ARDS) vs kronik (KOAH/İLD/OHS/kifoskolyoz/CTEPH) Kor Pulmonale ayrımı yapıldı',
    'Pre-op bazal AKG (kronik PaCO₂ & HCO₃⁻), EKG (P-pulmonale/sağ aks/MAT/S1Q3T3), EKO (TAPSE/RV duvar kalınlığı/sPAP) ve Htc (> %55–60?) kontrol edildi',
    'Kronik hiperkapnik hastada intra-op hedef bazal PaCO₂ + pH 7,35–7,42 olarak belirlendi (hızlı 35’e indirme yasağı!)',
    'Stabil/post-op hedef SpO₂ %88–92 (akut RV krizinde FiO₂ 1,0); N₂O, Desfluran, yüksek tek-doz spinal ve Grup 3 sistemik PAH ilaçları dışlandı',
    'Orta-ağır vakada indüksiyon öncesi arter hattı + Noradrenalin / Vazopresin infüzyonu hazır; Pplato < 27, ΔP < 15 ve sıfır oto-PEEP planlandı',
    'Sugammadeks (TOFR ≥ 0,95), opioid-sparing rejyonal analjezi, diüretik alkaloz takibi (± Asetazolamid), post-op BiPAP ve YBÜ/HDU yatağı hazır',
  ],
  contextualLinks: [
    {
      label: 'Sağ Kalp Yetmezliği (RHF — RV Ölüm Sarmalı & MAP > PAB)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 1–5 & CTEPH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'KOAH (GOLD 2026 · Oto-PEEP & SpO₂ %88–92)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Komorbidite',
    },
    {
      label: 'Obezite Hipoventilasyon Sendromu (OHS · Kronik Hiperkapni)',
      href: '#arac=comorbidities&sub=obesity-hypoventilation-syndrome',
      badge: 'Komorbidite',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı (İLD · INCREASE İnhale Treprostinil)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'ARDS (Akut Kor Pulmonale & Pron Pozisyon)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Komorbidite',
    },
    {
      label: 'Kifoskolyoz (Göğüs Duvarı Kaynaklı Kor Pulmonale)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Polisitemi Vera & Sekonder Eritrositoz (Hipoksik Htc > %60–65 İzovolemik Flebotomi Eşiği)',
      href: '#arac=comorbidities&sub=polycythemia-vera-and-erythrocytosis',
      badge: 'Hematoloji',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (Post-Op BiPAP / Hiperkapni)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Ventilasyon',
    },
    {
      label: 'Yatak Başı AKG Analizi (Kronik Respiratuar Asidoz & Alkaloz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Vazopresin Protokolü (PVR-Nötr MAP > PAB · 0,01–0,04 Ü/dk)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (MAP > PAB + RV İnotropi)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon Protokolü (IV & İnhale Kurtarma İnodilatör)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Alkaloz Kontrollü Dekonjesyon)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.). Chapter: Cor Pulmonale & Pulmonary Hypertension. Elsevier; 2022.',
      type: 'textbook',
      note: 'Kor Pulmonale kesin tanımı, akut vs kronik ayrımı, kronik hiperkapnide bazal PaCO₂/pH yönetimi, sekonder polisitemi flebotomi eşiği ve anestezi stratejisi.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-3731.',
      type: 'guideline',
      note: 'WHO Grup 3 (akciğer hastalığı kaynaklı PH) yönetimi, sistemik PAH ilaçlarının (Ambrisentan/Riosiguat) kontrendikasyonu ve Grup 4 CTEPH antikoagülasyonu.',
    },
    {
      citation:
        'Mekontso Dessap A, Boissier F, Charron C, et al. Acute cor pulmonale during protective ventilation for acute respiratory distress syndrome: prevalence, predictors, and clinical impact. Intensive Care Med. 2016;42(5):862-870.',
      type: 'trial',
      note: 'ARDS’de 4-parametreli Akut Kor Pulmonale risk skoru (pnömoni, driving pressure ≥ 18 cmH₂O, PaO₂/FiO₂ < 150, PaCO₂ ≥ 48 mmHg) ve RV-koruyucu ventilasyon.',
    },
    {
      citation:
        'Waxman A, Restrepo-Jaramillo R, Thenappan T, et al. (INCREASE Investigators). Inhaled Treprostinil in Pulmonary Hypertension Due to Interstitial Lung Disease. N Engl J Med. 2021;384(4):325-334.',
      type: 'trial',
      note: 'WHO Grup 3 İLD-PH’de seçici inhale Treprostinil’in V/Q uyumsuzluğu yaratmadan 6 dk yürüme mesafesini artırdığını gösteren dönüm noktası RKÇ.',
    },
    {
      citation:
        'O’Driscoll BR, Howard LS, Earis J, Mak V. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1-ii90 & GOLD 2026 Report.',
      type: 'guideline',
      note: 'Kronik hiperkapnik solunum yetmezliği / Kor Pulmonale’de hedef SpO₂ %88–92, O₂-indükte hiperkapni (HPV + Haldane) ve LTOT sağkalım kanıtları.',
    },
    {
      citation:
        'Konstam MA, Kiernan MS, Bernstein D, et al. AHA Scientific Statement: Evaluation and Management of Right-Sided Heart Failure. Circulation. 2018;137(20):e578-e622 & Konstantinides SV, et al. 2019 ESC Guidelines on Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
      type: 'guideline',
      note: 'Akut masif/submasif PE kaynaklı Akut Kor Pulmonale’de sıvı kısıtlaması, Noradrenalin/Vazopresin, PERT ve erken VA-ECMO stratejileri.',
    },
  ],
};
