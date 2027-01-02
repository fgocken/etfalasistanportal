import { ComorbidityDefinition } from '../../types/comorbidities';

export const sickleCellDisease: ComorbidityDefinition = {
  id: 'sickle-cell-disease',
  name: 'Orak Hücreli Anemi — SCD (ORPHA:232 · HbSS / HbSC · Basit vs Eksçeynj Transfüzyon · Hiperviskozite · Akut Göğüs Sendromu & Turnike Yasağı)',
  englishName: 'Sickle Cell Disease (HbSS, HbSC, HbSβ-Thalassemia · ORPHA:232)',
  shortCode: 'Orak Hücreli Anemi',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:232',
  aliases: [
    'Sickle Cell Disease',
    'Sickle Cell Anemia',
    'Orak Hücreli Anemi',
    'OHA',
    'SCD',
    'HbSS',
    'HbSC',
    'HbS Beta',
    'Akut Göğüs Sendromu',
    'Vazooklüzif Kriz',
    'Eksçeynj Transfüzyon',
    'Hidroksiüre',
    'Hiperhemoliz',
    'ORPHA:232',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:232) · 5 Kriz Tetikleyicisi KESİN ✕: Hipoksi · Hipotermi · Dehidratasyon · Asidoz · Turnike / Staz!',
      tone: 'rose',
    },
    {
      label: 'ASH 2020 / TAPS: Basit Transfüzyon (Hb 9–10) vs Eksçeynj (HbS < %30) · Hb > 10–11 HİPERVİSKOZİTE (İnme!) & Cell Saver ✕!',
      tone: 'amber',
    },
    {
      label: 'Post-Op 24–72 sa Akut Göğüs Sendromu (ACS — Başlıca Ölüm Nedeni!) · Genişletilmiş Rh/Kell Kan & Hiperhemoliz Tuzağı!',
      tone: 'indigo',
    },
    {
      label: 'Kronik Opioid Toleransı (Rejyonal · Ketamin · Meperidin ✕!) · Pulmoner HT (TTE!) · Fonksiyonel Aspleni & VTE Profilaksisi!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ASH 2020 SCD Transfusion · TAPS Trial (Lancet 2013) · BSH 2021 · OrphanAnesthesia (ORPHA:232)',
  summary:
    'β-globin genindeki tek nokta mutasyonuna (HbS) bağlı orak hücreli anemi (ORPHA:232 — HbSS, HbSC, HbSβ); hipoksi, hipotermi, dehidratasyon, asidoz ve staz/turnike varlığında eritrosit polimerizasyonuyla akut vazooklüzif kriz, postoperatif Akut Göğüs Sendromu (ACS), inme, pulmoner hipertansiyon, böbrek konsantrasyon kaybı ve fonksiyonel aspleniye yol açar. Perioperatif güvenlik; ASH 2020 / TAPS kılavuzuna uygun basit (hedef Hb 9–10) veya eksçeynj (HbS < %30, asla Hb > 10–11 hiperviskozite!) transfüzyona, Rh/Kell uyumlu HbS-negatif kana, Cell Saver ve turnikeden kaçınmaya, agresif ısıtma/hidrasyon/oksijenasyona ve rejyonal/multimodal analjeziye dayanır.',
  redFlagBanner: {
    title: 'Orak Hücreli Anemide (ORPHA:232) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Beş oraklaşma tetikleyicisine sıfır tolerans (Hipoksi · Hipotermi · Dehidratasyon · Asidoz · Turnike/Staz): SpO₂ ≥ %95–96, çekirdek sıcaklık ≥ 36,5 °C (ameliyathane ≥ 22–24 °C, aktif hava/sıvı ısıtma, titreme ✕!), pre-op açlıkta erken IV dengeli sıvı (hipostenüri nedeniyle böbrek suyu tutamaz!), normokapni/pH 7,35–7,45 ve turnike/dar kompresyondan kesin kaçınma şarttır! 2) ASH 2020 / TAPS transfüzyon stratejisi ve HİPERVİSKOZİTE tuzağı (Hb > 10–11 g/dL KESİN ✕!): Genel anestezi altında > 1 saat sürecek düşük/orta riskli cerrahide bazal Hb < 9 g/dL ise basit transfüzyonla Hb 9–10 g/dL hedeflenir (TAPS: ACS riskini dramatik düşürür!). Majör/yüksek riskli cerrahide (kardiyak, nöroşirürji, toraks, kalça protezi, önceki ACS/inme) veya bazal Hb’si zaten > 9–10 olan HbSC hastasında basit yükleme YAPMA — otomatik eksçeynj (eritroferez) ile HbS < %30 ve Hb ≤ 10–10,5 g/dL tut (Hb > 11 g/dL kan viskozitesini fırlatıp inme ve kriz tetikler!). 3) Genişletilmiş Rh/Kell uyumlu HbS-negatif kan, Cell Saver yasağı ve Hiperhemoliz Sendromu: Yüksek alloimmünizasyon nedeniyle tüm kanlar lökosit-filtreli, HbS-negatif ve en az Rh (C, c, E, e) + Kell uyumlu olmalıdır! Cell Saver mekanik/hipoksik stresle yoğun oraklaşma yaptığından rutin olarak KONTRENDİKEDİR. Post-op 3–14. günde Hb transfüzyon öncesi bazalin de altına düşüp retikülositopeni gelişirse Gecikmiş Hemolitik Reaksiyon / Hiperhemoliz Sendromu düşün (ek kan vermek hemolizi öldürücü artırır — IVIG + steroid + Ekulizumab!). 4) Akut Göğüs Sendromu (ACS — ilk 24–72 sa başlıca ölüm nedeni!): Postoperatif göğüs ağrısı, ateş, hipoksi, takipne ve yeni pulmoner infiltrasyon gelişirse derhal O₂, atipikleri kapsayan geniş antibiyotik (Seftriakson + Azitromisin), bronkodilatör, dikkatli sıvı (akciğer ödemi ✕!) ve acil basit/eksçeynj transfüzyon (HbS < %30) başlat! Önlemek için rejyonal analjezi + teşvik spirometrisi + aşırı sedasyondan kaçınma hayat kurtarır! 5) Kronik opioid toleransı (Meperidin KESİN ✕!), Pulmoner HT (TTE!) ve Moyamoya/İnme: Kronik ağrılı SCD hastaları yüksek opioid toleranslıdır — bazal opioidi kesme, rejyonal/epidural bloklar + IV Ketamin + Parasetamol kullan, Meperidin’i (normeperidin nöbeti!) kesin yasakla! Pre-op TTE’de triküspit regürjitasyon hızı (TRV ≥ 2,5–3,0 m/sn = pulmoner HT!) ve serebral vaskülopati (hiperventilasyon/hipotansiyon ✕!) mutlaka değerlendirilir!',
  },
  cockpitHighlights: [
    {
      label: '5 Tetikleyici Yasağı',
      value: 'SpO₂ ≥ 96 · ≥ 36,5 °C · pH',
      detail: 'Hipoksi, hipotermi, dehidratasyon (hipostenüri!), asidoz ve turnike/venöz staz = ani vazooklüzif kriz!',
      tone: 'rose',
    },
    {
      label: 'Transfüzyon & Viskozite',
      value: 'Hb 9–10 · HbS < %30 · >11 ✕',
      detail: 'TAPS: < 9’da basit transfüzyon · Majör/HbSC: Eksçeynj (HbS < %30)! Hb > 11 = hiperviskozite inmesi · Cell Saver ✕!',
      tone: 'amber',
    },
    {
      label: 'Post-Op ACS & Hiperhemoliz',
      value: '24–72 sa ACS · Rh/Kell Kan',
      detail: 'Ateş + hipoksi + infiltrasyon = ACS (O₂ + antibiyotik + eksçeynj)! Hiperhemolizde ek kan VERME (IVIG + steroid)!',
      tone: 'indigo',
    },
    {
      label: 'Ağrı · PHT & Aspleni',
      value: 'Rejyonal · Ketamin · TTE',
      detail: 'Opioid toleransı → bazal devam + rejyonal + Ketamin (Meperidin ✕)! Pre-op TTE (TRV!), VTE LMWH & aseptik profilaksi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'HbS Polimerizasyonu, Genotipler & Taşıyıcılık (HbAS) Farkı: β-globin 6. pozisyonunda glutamat → valin değişimi (HbS), deoksijenasyon altında çözünmez polimer lifleri oluşturarak eritrositleri rijit orak biçimine sokar → kronik hemolitik anemi (Hb 6–9 g/dL), mikrovasküler tıkanma, endotel aktivasyonu ve NO tükenmesi gelişir. En ağır formlar HbSS ve HbSβ⁰; daha yüksek bazal Hb’li (10–12 g/dL) ancak yüksek hiperviskozite/retinopati/AVN riskli form HbSC’dir. Orak hücre taşıyıcılığı (HbAS — HbS < %40–45) rutin cerrahide preoperatif transfüzyon gerektirmez; ancak ağır hipoksi, asidoz, turnike veya soğuk KPB’den yine de korunmalıdır.',
    'Kronik Çoklu Organ Hasarı: (1) Akciğer: tekrarlayan ACS atakları, kronik restriktif hastalık ve yüksek mortaliteli pulmoner hipertansiyon (TTE’de TRV ≥ 2,5 m/sn). (2) Beyin: çocukluktan itibaren serebral vaskülopati/Moyamoya ve sessiz/açık inme riski (hipotansiyon ve hiperventilasyon yasak!). (3) Böbrek: hiperozmolar hipoksik medullada erken oraklaşma → idrarı konsantre edememe (hipostenüri — açlıkta hızla dehidrate olur!), papiller nekroz, hematüri ve KBH. (4) Dalak/Karaciğer/Kemik: erken otosplenektomi (kapsüllü bakteri sepsisi!), pigment safra taşları (sık kolesistektomi!), hepatik sekestrasyon, kalça/omuz avasküler nekrozu (AVN) ve yüksek VTE riski.',
    'Hiperviskozite Fiziği & Genişletilmiş Kan Eşleştirme: HbS içeren eritrositler normal eritrositlerden çok daha az deforme olur; HbS yüzdesi yüksekken (> %50) basit transfüzyonla Hb’yi 10–11 g/dL üzerine çıkarmak kan viskozitesini katlayarak serebral/pulmoner tıkanmayı tetikler — bu yüzden yüksek bazal Hb’de (HbSC) veya majör cerrahide mutlaka eksçeynj (eritroferez) gerekir. Sık transfüzyon öyküsü alloimmünizasyon ve ölümcül Gecikmiş Hemolitik Transfüzyon Reaksiyonu (DHTR / Hiperhemoliz — hem donör hem hastanın kendi eritrositlerinin yıkımı!) riski doğurur.',
    'Akut Göğüs Sendromu (ACS) Mekaniği: Postoperatif 24–72 saatte atelektazi, ağrıya bağlı yüzeyel solunum, yağ embolisi (kemik iliği infarktı), aşırı sıvı yükü veya enfeksiyonla akciğerde lokal hipoksi → oraklaşma → pulmoner infarkt ve ağır ARDS kısır döngüsü oluşur; perioperatif ölümlerin bir numaralı nedenidir.',
  ],
  severityClassification: {
    title: 'Orak Hücreli Anemide Cerrahi Risk & Preoperatif Transfüzyon Matrisi (ASH 2020 / TAPS / BSH)',
    rows: [
      {
        stage: 'Grup 1 — Düşük Riskli Kısa Yüzeyel İşlemler (< 1 sa · Lokal/Rejyonal · Mirinjotomi · Cilt/Diş)',
        criteria:
          'Stabil HbSS/HbSC, aktif kriz/ACS yok, minimum kan kaybı, normotermi/hidrasyon kolayca korunabilir.',
        anestheticImplication:
          'RUTİN PRE-OP TRANSFÜZYON GEREKMEZ! Kısa açlık, IV hidrasyon, aktif ısıtma, SpO₂ ≥ %96 ve etkin analjezi ile ilerle.',
      },
      {
        stage: 'Grup 2 — Orta Riskli Cerrahi (> 1 sa GA · Lap. Kolesistektomi · Tonsillektomi · Splenektomi · Ortopedi)',
        criteria:
          'HbSS veya HbSβ⁰ (bazal Hb < 9 g/dL — TAPS popülasyonu); aktif kriz/enfeksiyon yok.',
        anestheticImplication:
          'BASİT TRANSFÜZYON → HEDEF Hb 9–10 g/dL (asla > 10,5–11!). Rh/Kell uyumlu, HbS-negatif, lökosit-filtreli kan! HbSC’de bazal Hb > 9–10 ise eksçeynj değerlendir!',
      },
      {
        stage: 'Grup 3 — Yüksek Riskli / Majör Cerrahi (Kardiyak/KPB · Nöroşirürji · Toraks · Kalça Protezi · Ağır Hastalık)',
        criteria:
          'Yüksek ACS/inme riski, uzun cerrahi, majör kanama veya önceki ağır ACS / inme / pulmoner HT öyküsü.',
        anestheticImplication:
          'OTOMATİK EKSÇEYNJ TRANSFÜZYON (ERİTROFEREZ) → HEDEF HbS < %30 ve Hb 9–10 g/dL! İnvaziv arter, TTE, YBÜ yatağı ve KPB’de sıcak/normotermik strateji!',
      },
      {
        stage: 'Grup 4 — Aktif Vazooklüzif Kriz, Akut Göğüs Sendromu (ACS), Akut İnme veya Sepsis',
        criteria:
          'Ateş, yeni infiltrasyon, hipoksi, şiddetli ağrı krizi, nörolojik defisit veya akut hemoliz/sekestrasyon.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Acil cerrahide derhal hematoloji ile acil eksçeynj (HbS < %30), geniş antibiyotik, O₂ ve YBÜ yönetimi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Beş Oraklaşma Tetikleyicisini (Hipoksi · Hipotermi · Dehidratasyon · Asidoz · Turnike) Ameliyat Boyunca Sıfırla',
      content:
        'Ameliyathane sıcaklığını ≥ 22–24 °C ayarla, indüksiyondan itibaren zorunlu hava ısıtıcısı ve sıvı ısıtıcısı kullan (hedef ≥ 36,5 °C; titreme kesinlikle engellenir!). Hipostenüri nedeniyle açlık süresince pre-op IV dengeli kristaloid başla (ancak aşırı sıvı yükü akciğer ödemi/ACS yapar — övolemik dengede tut!). SpO₂ ≥ %95–96, normokapni/pH ≥ 7,35 sağla; ekstremite turnikesinden mümkünse kesinlikle kaçın (ortopedide kaçınılmazsa yalnızca eksçeynj sonrası HbS < %30, tam ekzanginasyon ve en kısa süreyle!).',
    },
    {
      number: 2,
      title: 'ASH 2020 / TAPS Transfüzyon Hedeflerine Uy; Hiperviskozite (Hb > 10–11) ve Cell Saver’dan Kaçın',
      content:
        'Orta riskli genel anestezi cerrahisinde (HbSS/HbSβ⁰, Hb < 9) basit transfüzyonla Hb 9–10 g/dL, yüksek riskli cerrahide veya HbSC’de eksçeynj (eritroferez) ile HbS < %30 ve Hb ≤ 10 g/dL hedefle — asla basit transfüzyonla Hb’yi > 11 g/dL’ye çıkarma! Kan bankasından mutlaka genişletilmiş Rh (C, c, E, e) + Kell uyumlu, lökosit-filtreli, HbS-negatif ES iste ve daha önceki alloantikor/hiperhemoliz öyküsünü kontrol et. Cell Saver eritrosit oraklaşmasına yol açtığından rutin kullanılmaz.',
    },
    {
      number: 3,
      title: 'Rejyonal Analjezi + Multimodal Stratejiyle Ağrı/ACS Kısır Döngüsünü Kır; Meperidin’i Yasakla',
      content:
        'Yetersiz ağrı kontrolü vazokonstriksiyon, yüzeyel solunum, atelektazi ve Akut Göğüs Sendromu’nu (ACS) doğrudan tetikler! Koagülasyon normalse epidural/periferik sinir blokları hem mükemmel analjezi hem bloklu ekstremitede vazodilatasyon sağlar (hipotansiyondan kaçın!). Kronik opioid kullananlarda bazal dozu kesme, PCA + düşük doz IV Ketamin + Parasetamol + Deksmedetomidin ekle; Meperidin (Petidin) normeperidin nöbeti riski nedeniyle KESİN YASAKTIR!',
    },
    {
      number: 4,
      title: 'Postoperatif 24–72 Saat ACS, Hiperhemoliz, VTE ve Asplenik Sepsis İçin Aktif Takip Kur',
      content:
        'Ameliyat sonrası ilk 24–72 saatte rutin ek O₂ (SpO₂ ≥ %95), teşvik spirometrisi, erken mobilizasyon, aşırı sedasyondan kaçınma ve zorunlu VTE profilaksisi (IPC + LMWH!) uygula. Ateş/hipoksi/göğüs ağrısında vakit kaybetmeden akciğer grafisiyle ACS tara! 3–14. günde transfüzyon öncesi bazalin de altına düşen Hb + retikülositopenide Hiperhemoliz Sendromu’nu tanı ve ek ES vermeden hematolojiyle IVIG/steroid başlat!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon, Asit-Baz & Çekirdek Sıcaklık',
      direction: 'stable',
      target: 'SpO₂ ≥ %95–96 · pH 7,35–7,45 (Normokapni!) · Isı ≥ 36,5 °C (Titreme ✕!)',
      rationale:
        'Hipoksi, asidoz ve soğuk vazokonstriksiyon HbS polimerizasyonunu saniyeler içinde hızlandırır.',
    },
    {
      parameter: 'Hemoglobin, HbS % & İntravasküler Volüm',
      direction: 'stable',
      target: 'Hb 9–10 g/dL (ASLA > 11!) · Majörde HbS < %30 · Övolemi (Dehidratasyon & Yüklenme ✕!)',
      rationale:
        'Dehidratasyon/hiperviskozite oraklaşma ve inme, aşırı sıvı yükü ise pulmoner ödem ve ACS tetikler.',
    },
    {
      parameter: 'Pulmoner HT / Sağ Kalp & Serebral Perfüzyon (Moyamoya)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (Hipotansiyon ✕!) · Aşırı α-Vazokonstriksiyon & ↑PVR ✕!',
      rationale:
        'SCD’de sessiz serebral stenoz (Moyamoya) ve pulmoner HT (TRV ≥ 2,5 m/sn) hipotansiyon/hiperkapniye tahammülsüzdür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Meperidin (Petidin) & Rutin Ekstremite Turnikesi / Cell Saver',
        detail:
          'Meperidin metaboliti normeperidin (SCD nefropatisinde birikerek!) nöbet tetikler; turnike lokal hipoksi/asidoz/stazla masif oraklaşma yapar; Cell Saver eritrositleri oraklaştırır.',
        alternative: 'Fentanil/Hidromorfon/Morfin PCA + Ketamin + rejyonal blok; turnikesiz cerrahi ve Rh/Kell uyumlu allojenik ES.',
      },
      {
        agent: 'Hiperviskoziteye Yol Açan Aşırı Basit Transfüzyon (Hb > 10–11 g/dL) & Hiperhemolizde Ek Kan',
        detail:
          'Yüksek HbS varken Hct > %30–33 olması kanı çamurlaştırıp inme ve kriz yapar; hiperhemoliz sendromunda ek transfüzyon hemolizi ölümcül biçimde artırır.',
        alternative: 'HbSC ve majör cerrahide otomatik eksçeynj (HbS < %30, Hb ≤ 10); hiperhemolizde IVIG + steroid + Ekulizumab.',
      },
      {
        agent: 'Dehidratasyon, Hipotermi, Hipoventilasyon & (KBH’de) Uzun Süreli NSAİİ’ler',
        detail:
          'SCD böbreği erken papiller nekroz ve hipostenüriye yatkındır; NSAİİ’ler ABH ve gastrik kanamayı hızlandırır.',
        alternative: 'Dengeli izotonik sıvı, aktif ısıtma, Parasetamol, rejyonal blok ve Ketamin.',
      },
    ],
    caution: [
      {
        agent: 'Güçlü Vazokonstriktörler (Yüksek Doz Fenilefrin / Noradrenalin) & Nöraksiyel Hipotansiyon',
        detail:
          'Aşırı periferik vazokonstriksiyon mikrovasküler akımı yavaşlatıp oraklaşmayı kolaylaştırabilir; spinal/epidural sempatik blok hipotansiyonu da staz yaratır.',
        alternative: 'Önce övolemi + nazik titre vazopresör ve kademeli epidural titrasyon.',
      },
      {
        agent: 'Kronik Yüksek Doz Opioidler (Solunum Depresyonu → Hipoksi/Asidoz → ACS!)',
        detail:
          'Kronik tolerans nedeniyle yüksek doz gerekirken, aşırı sedasyon hipoventilasyon ve asidoz üzerinden doğrudan Akut Göğüs Sendromu’nu tetikler.',
        alternative: 'Multimodal analjezi (rejyonal + Ketamin + Parasetamol) + sürekli SpO₂/kapnografi izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Epidural Bloklar + Parasetamol + Düşük Doz IV Ketamin + Titre Fentanil / Hidromorfon',
        detail:
          'Ağrı stresini, splinting/atelektaziyi ve postoperatif ACS riskini en etkin biçimde azaltır.',
      },
      {
        agent: 'Propofol + Remifentanil/Fentanil + Sevofluran/Desfluran + Roküronyum/Sugammadeks (TOF ≥ 0,95)',
        detail:
          'Hızlı, hipoventilasyonsuz ve titremesiz uyanma sağlayarak postoperatif hipoksi/asidozu önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Hidroksiüre (HbF Artırıcı Temel Tedavi) & Folik Asit',
        action: 'continue',
        actionLabel: 'Ameliyat Döneminde Kesme! Tam Kan (Nötropeni / Trombositopeni) Kontrolü Yap',
        timing: 'Günlük oral dozlar devam eder; kemik iliği baskılanması yoksa kesilmesi gerekmez',
        rationale:
          'Hidroksiüre HbF düzeyini koruyarak vazooklüzif kriz ve ACS sıklığını belirgin azaltır.',
      },
      {
        drugClass: 'Kronik Uzun Etkili Opioidler & Profilaktik Penisilin (Fonksiyonel Aspleni)',
        action: 'continue',
        actionLabel: 'Bazal Opioidleri Asla Kesme (Yoksunluk Kriz Tetikler!) · Aspleni Antibiyotik Korumasını Sürdür',
        timing: 'Ameliyat sabahı bazal opioid alınır ve post-op multimodal ek analjezi bunun üzerine kurulur',
        rationale:
          'Opioid yoksunluğu şiddetli sempatik deşarj ve ağrı krizi başlatır; aspleni kapsüllü sepsis riski taşır.',
      },
      {
        drugClass: 'Demir Şelatörleri (Deferasiroks · Deferipron — Kronik Transfüzyon Alanlarda)',
        action: 'individualize',
        actionLabel: 'Ameliyat Günü Geçici Tut · Kreatinin / KCFT ve Nötropeni (Deferipron!) Kontrol Et',
        timing: 'Oral alım ve böbrek fonksiyonu stabil olunca yeniden başlanır',
        rationale:
          'Deferasiroks nefrotoksisite, Deferipron ise agranülositoz yapabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Vazooklüzif Ağrı Krizi, Akut Göğüs Sendromu (ACS), Akut Enfeksiyon/Ateş, Yeni Nörolojik Defisit, Ağır Dekompanse Pulmoner HT veya Preoperatif Transfüzyon / Eksçeynj Hazırlığı Tamamlanmamış Orta-Majör Cerrahi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Kriz Tedavisi ve Hematolojiyle TAPS/Eksçeynj Optimizasyonu',
      detail:
        'Aktif kriz veya hazırlıksız majör cerrahide postoperatif ACS ve mortalite oranları dramatik biçimde yükselir.',
    },
    {
      condition: 'Krizsiz Stabil SCD (Pre-Op Hedef Hb 9–10 veya Eksçeynj HbS < %30 Sağlanmış, Rh/Kell Uyumlu Kan Rezervli, TTE Değerlendirilmiş)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (5 Tetikleyici ✕ · Isıtma · Hidrasyon · Rejyonal/Multimodal · ACS İzlemi)',
      detail:
        'Titiz fizyolojik koruma ve erken postoperatif solunum/ağrı yönetimiyle elektif cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Genotip, Kriz Sıklığı & Organ Hasarı Değerlendirmesi: HbSS/HbSC/HbSβ genotipi, bazal Hb ve HbS/HbF yüzdesi, son 1 yılda ACS/vazooklüzif kriz/inme öyküsü, önceki transfüzyon alloantikorları veya hiperhemoliz, bazal günlük opioid dozu, efor dispnesi (pulmoner HT!), kalça/omuz AVN (pozisyonlama!) ve safra taşı/böbrek fonksiyonu sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + retikülosit, Hb elektroforezi (HbS%, HbF%), genişletilmiş kan grubu + antikor tarama (Rh C/c/E/e + Kell uyumlu, HbS-negatif ES rezervi!), kreatinin/eGFR, KCFT/bilirubin (kronik hemoliz/pigment taşı!), LDH, 12-derivasyon EKG, bazal SpO₂ ve erişkin/semptomatik hastalarda mutlaka TTE (TRV ≥ 2,5 m/sn pulmoner HT taraması!).',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonu ile ASH 2020 / TAPS uyarınca basit transfüzyon (Hb 9–10) veya otomatik eksçeynj (HbS < %30) ameliyattan 1–7 gün önce tamamlanır. Açlık süresi kısaltılır (günün ilk vakası!) ve gece/sabah IV dengeli sıvı başlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal Bloklar veya Dengeli Genel Anestezi (+ Multimodal Analjezi): Koagülasyon normalse nöraksiyel/periferik bloklar mükemmel ağrı kontrolü ve sempatik vazodilatasyon sunar (ancak hipotansiyona izin verme!). Genel anestezide yüksek FiO₂, normokapni ve hızlı derlenme hedeflenir.',
      ],
      monitoringAndAccess: [
        'Geniş Periferik IV (sıvı ısıtıcılı!), Orta-Majör Cerrahide İnvaziv Arteriyel Hat (seri AKG: pH, PaO₂, PaCO₂, Hb, laktat!), Çekirdek Isı Probu (zorunlu ≥ 36,5 °C!), Foley Sonda (hipostenüriye karşın volüm dengesi!), 5-Derivasyon EKG ve Kantitatif TOF.',
      ],
      airwayManagement: [
        'Tam Preoksijenasyon (EtO₂ > %90) & Hipoksisiz Entübasyon: Kısa süreli desatürasyon bile oraklaşmayı tetikleyebileceğinden 3–5 dk tam preoksijenasyon, gerekirse apneik oksijenasyon ve travmasız entübasyon uygulanır.',
      ],
      inductionAndMaintenance: [
        'Aktif Isıtma + Dengeli Övolemi + Turnikesiz Cerrahi: Ameliyathane ≥ 22–24 °C, forced-air ısıtıcı ve sıvı ısıtıcısı indüksiyondan itibaren açıktır. Hipotansiyon ve aşırı vazokonstriksiyondan kaçınılır; kronik opioid toleransına uygun multimodal analjezi (Fentanil + düşük doz Ketamin + Parasetamol + blok) sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Normokapni (EtCO₂ 35–38 mmHg · pH ≥ 7,35) & Venöz Staz / AVN Koruması: Koruyucu ventilasyon (6–8 mL/kg PBW, PEEP 5–6 cmH₂O) ile atelektazi önlenir. Kalça/omuz AVN ve periferik staz nedeniyle tüm ekstremiteler bol pedlenir, sıkı kemer/turnike/bacak kıvrılmasından kaçınılır ve IPC çorapları aktive edilir.',
      ],
      emergenceAndExtubation: [
        'Tam Derlenme (TOF ≥ 0,95), Ağrısız & Titremesiz Ekstübasyon: Postoperatif hipoventilasyon ve titreme doğrudan ACS tetiklediğinden Sugammadeks ile tam NMB dönüşü, normotermi ve yeterli analjezi teyit edilerek yüksek O₂ ile ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24–72 Saat Yakın ACS, SpO₂, Sıcaklık ve Sıvı Dengesi İzlemi: Orta-majör cerrahiler ilk 24–48 saat HDU/YBÜ’de sürekli SpO₂ (≥ %95–96 tutacak ek O₂), düzenli teşvik spirometrisi, erken mobilizasyon ve dengeli sıvı (dehidratasyon ve yüklenmeden kaçınarak!) ile izlenir.',
      ],
      analgesiaStrategy: [
        'Kişiselleştirilmiş Opioid PCA + Rejyonal + Parasetamol + Ketamin (Meperidin ✕!): Ağrı skoru agresif kontrol edilir; ancak solunum hızı ve kapnografi/sedasyon skoru yakından izlenerek hipoventilasyon önlenir (eGFR bozuksa NSAİİ ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'ACS, Hiperhemoliz (3–14. Gün) & VTE Profilaksisi: Mekanik (IPC) + farmakolojik (LMWH/Enoksaparin) tromboprofilaksi uygulanır. Post-op 3–14. günde ateş, koyu idrar ve bazalin altına düşen Hb gelişirse Gecikmiş Hemolitik Reaksiyon / Hiperhemoliz taranır; Hidroksiüre ve aspleni antibiyotik koruması kesintisiz devam eder.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'scd-anesthesia-pearls',
      title: 'Orak Hücreli Anemide 4 Kritik Ameliyathane İncisi',
      badge: 'OrphanAnesthesia · ORPHA:232',
      tone: 'indigo',
      items: [
        '1. “Hb 11,5 Yapalım Garanti Olsun” = Ölümcül Hiperviskozite Hatası! HbS oranı yüksekken basit transfüzyonla Hb’yi 10–11 g/dL üstüne çıkarmak kanı çamurlaştırarak serebral inme ve vazooklüzif krizi bizzat tetikler — özellikle bazal Hb’si 10–12 olan HbSC hastasında basit transfüzyon yerine otomatik eksçeynj (eritroferez) gerekir!',
        '2. Hiperhemoliz Sendromunda Kan Vermek Hastayı Öldürür: Transfüzyondan 3–14 gün sonra Hb hızla transfüzyon öncesi değerin de altına düşüp retikülositopeni ve koyu idrar geliştiğinde doğrudan Coombs bile negatif olabilir — bu tabloda “uyumlu” yeni ES vermek bile hemolizi alevlendirir; tedavi IVIG + yüksek doz steroid + Ekulizumab’dır!',
        '3. Kalp Cerrahisi (KPB) & Turnike Özel Kuralları: Hipotermik kardiyopulmoner baypas ve soğuk kardiyopleji masif oraklaşma yaratır — KPB öncesi mutlaka eksçeynj (HbS < %20–30!) ve mümkün olduğunca normotermik KPB + sıcak kan kardiyoplejisi tercih edilir!',
        '4. Sıkı Açlık = Gizli Dehidratasyon: SCD böbreği erken medüller hasar nedeniyle idrarı konsantre edemez (hipostenüri); hasta gece 8 saat susuz kaldığında bile idrar çıkarmaya devam edip ciddi hemokonsantrasyon ve oraklaşma geliştirir — açlık süresince gece/sabah IV dengeli sıvı şarttır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif / İntraoperatif Akut Göğüs Sendromu (ACS), Akut Vazooklüzif / İnme Krizi veya Hiperhemoliz',
    subtitle: 'ACS’de %100 O₂ + Geniş Antibiyotik + Acil Eksçeynj (HbS < %30) · Hiperhemolizde Ek Kan ✕ (IVIG + Steroid)!',
    triggers: [
      'İntraoperatif/postoperatif hipoksi, hipotermi, dehidratasyon, asidoz, yetersiz analjezi/splinting, turnike veya aşırı sıvı yükü',
      'Transfüzyon sonrası 3–14. günde alloimmün Gecikmiş Hemolitik Reaksiyon / Hiperhemoliz Sendromu',
    ],
    recognition: [
      'AKUT GÖĞÜS SENDROMU (ACS): Post-op 24–72 saatte yeni göğüs/sırt ağrısı, ateş (> 38,5 °C), takipne, hışıltı, düşen SpO₂ ve akciğer grafisinde yeni pulmoner infiltrasyon!',
      'AKUT İNME / VAZOOKLÜZİF KRİZ: Yeni fokal nörolojik defisit/nöbet, şiddetli kemik/karın ağrısı, yükselen LDH/bilirubin, düşen Hb veya priapizm.',
      'HİPERHEMOLİZ SENDROMU: Transfüzyon sonrası 3–14. günde Hb’nin pre-transfüzyon bazalin altına çökmesi, hemoglobinüri, yüksek LDH ve paradoksal retikülositopeni!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ DURDUR + OKSİJENASYON & ISITMA: SpO₂ ≥ %95–96 olacak şekilde O₂ (gerekirse HFNC/NIV veya koruyucu mekanik ventilasyon!) başla; aktif ısıtma (≥ 36,5 °C), pH/normokapni düzeltmesi ve dengeli övolemik sıvı (akciğer ödemi yapmadan!) uygula.',
      '2. AKUT GÖĞÜS SENDROMU (ACS) & İNME ACİL TEDAVİSİ: Derhal atipikleri kapsayan IV geniş spektrumlu antibiyotik (Seftriakson + Azitromisin!), nebül bronkodilatör ve hematolojiyle ACİL EKSÇEYNJ TRANSFÜZYON (hedef HbS < %30, Hb ≤ 10 g/dL; ağır hipoksi/inmede eksçeynj hazırlanırken Hb < 9 ise 1–2 Ü Rh/Kell uyumlu basit ES köprüsü!) başlat!',
      '3. ETKİN ANALJEZİ & PULMONER EMBOLİ AYIRICI TANISI: Yeterli opioid + Ketamin/rejyonal analjezi ile göğüs duvarı splintingini çöz (Meperidin ✕!); masif PE olasılığını dışla ve VTE profilaksisini/tedavisini değerlendir.',
      '4. HİPERHEMOLİZ SENDROMU ŞÜPHESİNDE: ACİL HEMATOLOJİ ÇAĞIR! Hayati tehlike olmadıkça EK ERİTROSİT TRANSFÜZYONU VERME — yüksek doz IV Metilprednizolon + IVIG + (ağırda) Ekulizumab ve EPO/folat/demir desteği uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Pulmoner Emboli / Akut Hipoksemi Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Genotip (HbSS/HbSC/HbSβ), bazal Hb/HbS%, önceki ACS/inme/hiperhemoliz öyküsü ve TTE (TRV pulmoner HT taraması!) değerlendirildi',
    'ASH 2020 / TAPS transfüzyon planı tamamlandı: Orta risk Hb < 9 → basit transfüzyon (Hb 9–10); Majör/HbSC → eksçeynj (HbS < %30, ASLA Hb > 11!)',
    'Kan bankasında genişletilmiş Rh (C, c, E, e) + Kell uyumlu, lökosit-filtreli, HbS-negatif ES rezerve edildi; Cell Saver ve turnike dışlandı',
    '5 tetikleyiciye karşı koruma kuruldu: OR ≥ 22–24 °C + aktif ısıtıcı (≥ 36,5 °C), pre-op IV dengeli sıvı, SpO₂ ≥ %96, normokapni/pH ≥ 7,35',
    'Bazal opioid + rejyonal/multimodal analjezi (Meperidin ✕!), Hidroksiüre devamı, VTE LMWH ve 24–72 sa HDU/YBÜ ACS izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Transfüzyon İlkeleri & Kan Koruma)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Talasemiler (HbSβ-Talasemi Örtüşmesi · Kardiyak Demir Yükü · EMH & Splenektomi VTE)',
      href: '#arac=comorbidities&sub=thalassemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Akut Solunum Yetmezliği & ARDS (Post-Op Akut Göğüs Sendromu — ACS Solunum Desteği)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Solunum',
    },
    {
      label: 'Sağ Kalp Yetersizliği (SCD Pulmoner Hipertansiyon · TRV ≥ 2,5 m/sn & RV Koruması)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'KVS',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (SCD Hiperkoagülabilite & ACS–PE Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (SCD Papiller Nekroz · Hipostenüri & NSAİİ Uyarısı)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Kolelitiyazis & Safra Yolu Cerrahisi (SCD Pigment Taşı Kolesistektomi · TAPS Protokolü)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Pulmoner Emboli (PE) Acil Protokolü (Post-Op Hipoksemi & ACS–PE Yönetimi)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Ketamin Protokolü (Kronik Opioid Toleranslı SCD Hastasında Multimodal Analjezi)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Seftriakson Protokolü (ACS & Fonksiyonel Aspleni Ampirik Antibiyotik Tedavisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (SCD Zorunlu Postoperatif VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Chou ST, Alsawas M, Fasano RM, et al. American Society of Hematology 2020 guidelines for sickle cell disease: transfusion support. Blood Adv. 2020;4(2):327–355 & Howard J et al; TAPS Study Collaborators. Transfusion alternatives preoperatively in sickle cell disease (TAPS): a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.',
      type: 'guideline',
      note: 'Preoperatif basit (Hb 9–10) vs eksçeynj (HbS < %30) transfüzyon endikasyonları, Hb > 10–11 hiperviskozite yasağı, Rh/Kell eşleştirme ve hiperhemoliz sendromu yönetimi.',
    },
    {
      citation:
        'Davis BA, Allard S, Qureshi A, et al; British Society for Haematology. Guidelines on red cell transfusion in sickle cell disease. Br J Haematol. 2017–2021 & OrphanAnesthesia / Orphanet (ORPHA:232 — Sickle cell disease).',
      type: 'guideline',
      note: '5 oraklaşma tetikleyicisi, Cell Saver ve turnike kontrendikasyonları, HbSC eksçeynj gereksinimi ve Akut Göğüs Sendromu (ACS) perioperatif algoritması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Hemoglobinopathies & Sickle Cell Disease.',
      type: 'textbook',
      note: 'Hipostenüri açlık dehidratasyonu, pulmoner HT (TRV), Moyamoya serebral perfüzyon koruması, kronik opioid toleransı ve Meperidin (normeperidin) yasağı.',
    },
  ],
};
