import { ComorbidityDefinition } from '../../types/comorbidities';

export const atrialSeptalDefect: ComorbidityDefinition = {
  id: 'atrial-septal-defect',
  name: 'Atriyal Septal Defekt (ASD)',
  englishName: 'Atrial Septal Defect (ASD) — Perioperative Shunt, Paradoxical Embolism & PVR Management',
  shortCode: 'ASD',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'ASD',
    'Atriyal Septal Defekt',
    'Atrial Septal Defect',
    'Ostium Sekundum',
    'Ostium Primum',
    'Sinüs Venosus',
    'PAPVR',
    'Eisenmenger',
    'Paradoksal Hava Embolisi',
    'Amplatzer',
    'Qp/Qs',
    'ACHD',
    'Konjenital Kalp Hastalığı',
  ],
  tags: [
    { label: 'TÜM IV Hatlarda SIFIR Hava!', tone: 'rose' },
    { label: 'PVR / SVR Dengesi (Şant Kontrolü)', tone: 'sky' },
    { label: 'Eisenmenger = En Yüksek Risk', tone: 'amber' },
    { label: 'Kapatma Sonrası İlk 6 Ay: İE + ASA', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · ESC 2022/2023 · Stoelting’s 8. Baskı',
  summary:
    'Atriyal septal defekt (ASD), erişkin yaşta en sık tanı konulan konjenital kalp hastalıklarından biridir (en sık Ostium Sekundum %70–75). Komplike olmayan ASD’de soldan-sağa (L → R) şant uzun yıllar iyi tolere edilir; ancak yaşla birlikte sağ ventrikül hacim yükü, atriyal fibrilasyon/flutter ve %5–10 olguda pulmoner hipertansiyon / Eisenmenger sendromu (kalıcı R → L şant) gelişir. Anestezi yönetiminin temel taşları; boyutundan bağımsız HER ASD hastasında katı “sıfır hava kabarcığı” (paradoksal emboli) kuralı, PVR/SVR şant dengesinin korunması, laparoskopide CO₂ gaz embolisi farkındalığı ve (PHT/Eisenmenger varsa) sistemik SVR’nin mutlak korunmasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) KÜÇÜK ASD’DE BİLE TÜM IV HATLARDA SIFIR HAVA KABARCIĞI KURALI — en küçük venöz hava kabarcığı veya pıhtı geçici sağdan-sola şantla doğrudan beyin (inme!) veya koroner arterlere geçer (PARADOKSAL EMBOLİ)! 2) PULMONER HT / EİSENMENGER ASD’DE TEK-DOZ SPİNAL, ANİ SVR DÜŞÜŞÜ, N₂O VE HİPOKSİ/HİPERKAPNİDEN KESİN KAÇIN — sağdan-sola şantı saniyeler içinde fırlatarak refrakter hipoksemi ve kardiyak arrest yapar! 3) OTURUR POZİSYON VE YÜKSEK BASINÇLI PNÖMOPERİTONYUMDA PARADOKSAL HAVA/CO₂ EMBOLİSİ RİSKİNİ UNUTMA!',
  },
  cockpitHighlights: [
    {
      label: 'Evrensel 1. Kural (Tüm ASD’ler!)',
      value: 'SIFIR HAVA KABARCIĞI (IV Hatlar)',
      detail: 'İnspiryum/öksürük/Valsalva anında geçici R → L akım olur; mikro hava filtresi + titiz hava tahliyesi şart',
      tone: 'rose',
    },
    {
      label: 'Şant Dengesi (PVR / SVR)',
      value: 'PVR Düşük · SVR Dengeli / Korunmuş',
      detail: 'PHT / Eisenmenger varsa SVR’yi YÜKSEK, PVR’yi DÜŞÜK tut; ani SVR düşüşü R → L desatürasyonu fırlatır',
      tone: 'sky',
    },
    {
      label: 'Kapatma & Ciddi Şant Eşiği',
      value: 'Qp/Qs ≥ 1,5 · RV Hacim Yükü',
      detail: 'PVR < 3–5 WU ise kapatılır; Eisenmenger’de (PVR ≥ 5 WU / R → L şant) kapatma KESİN KONTRENDİKEDİR!',
      tone: 'amber',
    },
    {
      label: 'İE Profilaksisi (ESC 2023)',
      value: 'Doğal ASD: YOK · Cihaz İlk 6 Ay: EVET',
      detail: 'İzole doğal ASD’de profilaksi gerekmez; perkütan cihaz/yama sonrası ilk 6 ayda (veya rezidüel şantta) ZORUNLU',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Anatomik Alt Tipler & Eşlik Eden Anomaliler: (1) Ostium Sekundum (%70–75; en sık, perkütan kapatmaya uygun), (2) Ostium Primum (%15–20; sıklıkla mitral yarık yetmezliği + EKG’de sol aks ve AV blok eşlik eder!), (3) Sinüs Venosus (%5–10; neredeyse daima Parsiyel Anormal Pulmoner Venöz Dönüş — PAPVR eşlik eder!), (4) Koroner Sinüs ASD (< %1).',
    'Şant Yönünü Belirleyen Fizyoloji: ASD’de şant yönü defekt boyutundan çok sağ ve sol ventrikülün göreli diyastolik kompliyansına ve PVR/SVR oranına bağlıdır. Normalde L → R şant baskındır (kronik RV hacim yükü); ancak PVR yükseldiğinde (hipoksi, hiperkapni, asidoz, yüksek PEEP, öksürük) veya SVR düştüğünde şant hızla SAĞDAN-SOLA (R → L) tersine döner.',
    'Paradoksal Emboli & Atriyal Aritmiler: Hemodinamik olarak önemsiz küçük ASD’de bile venöz sistemdeki hava kabarcıkları veya DVT pıhtıları sağ atriyumdan sol atriyuma geçerek serebral/koroner emboliye yol açabilir. 40 yaş üstü onarılmamış ASD’lerde kronik sağ atriyal dilatasyon nedeniyle AF ve atriyal flutter çok sıktır.',
    'Anestezik İndüksiyon Farmakokinetiği: Saf L → R şantta inhalasyon ve IV indüksiyon hızı pratikte değişmez. Ancak sağdan-sola (R → L) şant / Eisenmenger varsa inhalasyon ajanları şant kanıyla dilüe olduğundan İNHALASYON İNDÜKSİYONU YAVAŞLAR; buna karşılık IV ajanlar akciğeri baypas edip doğrudan beyne/kalbe ulaştığından IV İNDÜKSİYON HIZLANIR (yavaş ve düşük doz titre et!).',
  ],
  severityClassification: {
    title: 'ASD Klinik Fenotipleri & Perioperatif Risk Sınıflaması (ESC ACHD 2020 · AHA/ACC ACHD 2018)',
    rows: [
      {
        stage: 'Küçük / Hemodinamik Olarak Önemsiz ASD',
        criteria: 'Qp/Qs < 1,5 · Sağ ventrikül dilatasyonu yok · Normal pulmoner arter basıncı (SPAP < 35 mmHg)',
        anestheticImplication:
          'Hemodinamik risk düşüktür; ancak paradoksal hava/trombüs embolisi riski her zaman vardır → katı “sıfır hava” protokolü ve DVT profilaksisi şarttır.',
      },
      {
        stage: 'Orta–Büyük Komplike Olmayan ASD (L → R Şant)',
        criteria: 'Qp/Qs ≥ 1,5 · RV/RA hacim yükü ve dilatasyonu · PVR < 3–5 WU · İstirahatte normal SpO₂',
        anestheticImplication:
          'Genellikle iyi tolere edilir; aşırı SVR artışından (L → R ↑) ve ani PVR artışından (tersine şant) kaçınılır, AF/flutter açısından izlenir. Elektif majör cerrahi öncesi kapatma zamanlaması ACHD ile görüşülebilir.',
      },
      {
        stage: 'Pulmoner Hipertansiyonlu / Eisenmenger ASD (R → L Şant — En Yüksek Risk!)',
        criteria: 'PVR ≥ 5 WU · Kalıcı veya eforla sağdan-sola şant · Siyanoz (SpO₂ < %90), çomak parmak, sekonder eritrositoz',
        anestheticImplication:
          'Çok yüksek perioperatif mortalite! ASD kapatılması KONTRENDİKEDİR. Elektif cerrahi mümkünse yapılmaz; zorunlu cerrahi ACHD/PHT merkezinde yüksek SVR + düşük PVR + genel anestezi/periferik blok ile yönetilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'HER ASD Hastasında (Küçük Bile Olsa!) Katı “Sıfır Hava Kabarcığı” & DVT Koruması Uygula',
      content:
        'Tüm IV setler, infüzyon pompaları, ilaç puşeleri ve üç-yollu musluklar mikro hava kabarcıklarından tamamen arındırılmalı (mümkünse 0,2 mikron hava filtresi kullanılmalı!). Post-op DVT trombüsü doğrudan paradoksal inmeye yol açabileceğinden mekanik + farmakolojik tromboprofilaksi ve erken mobilizasyon hayati önem taşır.',
    },
    {
      number: 2,
      title: 'PVR / SVR Dengesini Fenotipe Göre Yönet (PHT / Eisenmenger’de SVR’yi YÜKSEK, PVR’yi DÜŞÜK Tut!)',
      content:
        'Komplike olmayan L → R ASD’de aşırı SVR yükselmesi (ağrı, yüzeyel anestezi, yoğun vazokonstriksiyon) soldan-sağa şantı artırırken, hafif-orta vazodilatasyon iyi tolere edilir. Ancak PHT veya Eisenmenger varsa bunun TAM TERSİ geçerlidir: SVR’deki en küçük düşüş sağdan-sola şantı fırlatıp ölümcül hipoksemi yaratır → Noradrenalin / Vazopressin ile bazal SVR kesin korunur!',
    },
    {
      number: 3,
      title: 'Oturur Pozisyon, Kraniyotomi, Histeroskopi ve Laparoskopide Paradoksal Gaz Embolisine Dikkat!',
      content:
        'Venöz hava embolisi (VAE) riski yüksek cerrahilerde (oturur nöroşirürji, posterior fossa, sezaryen, laparoskopi/pnömoperitonyum) ASD varlığı venöz havayı doğrudan sistemik/serebral dolaşıma geçirir! Oturur pozisyondan kesinlikle kaçınılmalı; laparoskopide düşük insuflasyon basıncı (≤ 10–12 mmHg) ve (PHT varsa) açık cerrahi alternatifi değerlendirilmelidir.',
    },
    {
      number: 4,
      title: 'R → L Şantta IV İlaçlar Hızlı Etki Eder, İnhalasyon Yavaşlar — Bolusları Yavaş Titre Et',
      content:
        'Sağdan-sola şantı olan hastada IV verilen propofol/opioid/lokal anestezik akciğerden geçmeden doğrudan beyin ve koronerlere yüksek pik konsantrasyonda ulaşır → küçük, yavaş titre boluslarla indüksiyon yap; PHT’de N₂O’dan kesin kaçın!',
    },
    {
      number: 5,
      title: 'Perkütan Kapatma Cihazı (Amplatzer vb.) İlk 6 Ay: İE Profilaksisi + Antiagregan + SVK Dikkat!',
      content:
        'Transkateter cihaz yerleştirildikten sonraki ilk 6 ayda endotelizasyon tamamlanmadığı için (1) yüksek riskli dental işlemlerde İE profilaksisi zorunludur, (2) antiagregan (Aspirin ± Klopidogrel) kesilmemelidir (elektif cerrahiyi 6 ay sonrasına ertele!), (3) SVK kılavuz teli sağ atriyuma fazla ilerletilmemelidir (cihaz embolizasyonu/dislokasyonu riski!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'PVR / SVR Dengesi (Fenotipe Özgü — 1. Öncelik!)',
      direction: 'avoid_swing',
      target: 'L → R ASD: Aşırı SVR ↑ önle · PHT / Eisenmenger: SVR YÜKSEK, PVR DÜŞÜK TUT!',
      rationale:
        'L → R ASD’de yüksek SVR şantı artırır; PHT/Eisenmenger’de ise SVR düşüşü veya PVR artışı R → L şantı fırlatıp refrakter hipoksemi yapar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (SpO₂ bazalde/≥ %95 · Normokapni · pH normal · N₂O ve aşırı PEEP yok)',
      rationale:
        'PVR artışı şantın sağdan-sola tersine dönmesini ve sağ ventrikül yetmezliğini tetikler.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'stable',
      target: 'Övolemi (PHT/Eisenmenger’de hipovolemiden kesin kaçın; L → R’de aşırı yükleme yapma)',
      rationale:
        'Hipovolemi venöz dönüşü ve sistemik debiyi düşürerek şant tersine dönmesini kolaylaştırır; aşırı sıvı dilate RV’yi gerer.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs Ritmi · 60 – 85 atım/dk (AF / Atriyal Flutter’ı hızla kontrol et)',
      rationale:
        'Kronik sağ atriyal dilatasyon > 40 yaş ASD’lerde AF/flutter sıklığını artırır; hızlı AF RV doluşunu bozar.',
    },
    {
      parameter: 'Oksijenasyon Hedefi (Eisenmenger Farkı!)',
      direction: 'stable',
      target: 'Komplike Olmayan ASD: SpO₂ ≥ %95 · Eisenmenger: Hastanın BAZAL SpO₂’sini (%75–88) Koru!',
      rationale:
        'Eisenmenger’de sabit R → L şant nedeniyle %100 O₂ SpO₂’yi %100 yapmaz; bazal SpO₂’den > %5–10 düşüş akut R → L şant artışı (SVR ↓ veya PVR ↑) alarmıdır!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Pulmoner Vazodilatörler (PHT / Eisenmenger ASD’de: Bosentan, Masitentan, Sildenafil, Prostasiklin)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; oral alınamıyorsa inhale/IV eşdeğer köprüleme planla',
        rationale: 'Ani kesilme rebound pulmoner hipertansif kriz ve ölümcül R → L şant patlaması yapar.',
      },
      {
        drugClass: 'Antiagreganlar (Perkütan ASD Kapatma Cihazı Sonrası İlk 6 Ay: Aspirin ± Klopidogrel)',
        action: 'continue',
        actionLabel: 'İLK 6 AYDA KESME — ELEKTİFİ ERTELE!',
        timing: 'Cihaz endotelizasyonu tamamlanana dek (6 ay) cihaz trombozunu önlemek için kesintisiz devam edilir',
        rationale: 'Erken kesilme cihaz trombozu ve sistemik inme riskini ciddi biçimde artırır.',
      },
      {
        drugClass: 'Antikoagülanlar (AF/Flutter veya Geçirilmiş Paradoksal İnme Varsa)',
        action: 'individualize',
        actionLabel: 'ASRA 2025’E GÖRE YÖNET',
        timing: 'Cerrahi kanama riski ve eGFR’ye göre kesme/yeniden başlama planlanır; post-op DVT/paradoksal emboli riskini önlemek için gereksiz uzun ara verilmez',
        rationale: 'ASD hastasında venöz tromboz doğrudan sistemik/serebral emboliye dönüşebilir.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'İki ölümcül mekanizma: (1) PVR’yi artırarak şantı sağdan-sola çevirir, (2) yanlışlıkla giren en küçük mikro hava kabarcığının hacmini saniyeler içinde katlayarak paradoksal hava embolisini felakete dönüştürür!',
        alternative: 'O₂ / Medikal Hava karışımı ile Sevofluran veya dengeli TIVA.',
      },
      {
        agent: 'PHT / Eisenmenger ASD’de Tek-Doz Yüksek Spinal Anestezi & Venodilatörler',
        detail:
          'Ani SVR çöküşü sağdan-sola şantı dramatik biçimde artırarak %100 O₂’ye dirençli derin hipoksemi ve kardiyak arreste yol açar.',
        alternative: 'Komplike olmayan ASD’de rejyonal anestezi dikkatle uygulanabilir; PHT/Eisenmenger’de ise genel anestezi (Etomidat + Noradrenalin/Vazopressin hazır!) veya periferik sinir bloğu tercih edilir.',
      },
      {
        agent: 'Yüksek PEEP, Yüksek Havayolu Basıncı ve Uzun Valsalva / Öksürük',
        detail: 'Sağ atriyum basıncını ve PVR’yi yükselterek geçici veya kalıcı sağdan-sola şantı ve paradoksal emboli riskini artırır.',
        alternative: 'Düşük tidal volüm (6–8 mL/kg), düşük-orta PEEP (0–5 cmH₂O), normokapni ve derin/sakin ekstübasyon.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu (Özellikle R → L Şant / PHT Varlığında)',
        detail: 'Hem akciğeri baypas edip beyne/kalbe yüksek pik dozda ulaşır hem SVR’yi hızla düşürerek R → L şantı artırır → Etomidat veya çok yavaş titre doz tercih edilir.',
      },
      {
        agent: 'Taze / Uzun Süreli Açlık & Agresif Diürez (Eisenmenger / Sekonder Eritrositozda)',
        detail: 'Dehidratasyon hiperviskoziteyi, tromboz riskini (inme!) ve hipotansiyona bağlı R → L şantı ağırlaştırır → pre-op IV hidrasyon şarttır!',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon (PHT / Büyük ASD): Etomidat + Opioid + Roküronyum/Sugammadeks · O₂/Hava ile Sevofluran/TIVA',
        detail: 'SVR ve PVR dengesini bozmadan en güvenli indüksiyonu sağlar (komplike olmayan küçük ASD’de yavaş titre Propofol de uygundur).',
      },
      {
        agent: 'PHT / Eisenmenger Hipotansiyonu: Noradrenalin veya Vazopressin (0,01–0,04 Ü/dk) · (Saf α₁-agonist Fenilefrin dikkatle: SVR ↑ ile R → L şantı azaltır ama yüksek dozda PVR’yi artırabilir)',
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselttiği için R → L şantı azaltmada en fizyolojik vazopressördür.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum + SVR Korunması!)',
        detail: 'Hem pozitif basınçlı ventilasyonun PVR artışını hem nöraksiyel sempatolizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Eisenmenger Sendromu (PVR ≥ 5 WU · Kalıcı R → L Şant · Siyanoz) — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİDEN KAÇIN · YALNIZCA ZORUNLUYSA ACHD MERKEZİNDE!',
      detail:
        'ESC ACHD 2020 & ESC 2022: Eisenmenger sendromunda non-kardiyak cerrahi perioperatif mortalitesi çok yüksektir (%7–20+); elektif işlemlerden kaçınılır, zorunlu cerrahiler mutlaka multidisipliner ACHD/PHT merkezinde ve YBÜ desteğiyle yapılır.',
    },
    {
      condition: 'Perkütan ASD Kapatma Cihazı (Amplatzer vb.) Sonrası İlk 6 Ay — Antiagregan Kesilmesi Gereken Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'MÜMKÜNSE > 6 AY SONRASINA ERTELE',
      detail:
        'Cihaz endotelizasyonu 6 ayda tamamlanır; erken dönemde antiagregan kesilmesi cihaz trombozu ve inme riski taşır.',
    },
    {
      condition: 'Komplike Olmayan Küçük–Orta ASD (Normal SPAP / PVR, Korunmuş RV, Aritmi Yok)',
      decision: 'proceed',
      decisionLabel: 'SIFIR HAVA PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Katı IV hava kabarcığı önlemi, N₂O’suz anestezi ve DVT profilaksisi ile elektif non-kardiyak cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efor dispnesi, çarpıntı (AF/atrial flutter), geçirilmiş kriptojenik inme/TIA, siyanoz/çomak parmak (Eisenmenger!) ve geçirilmiş perkütan/cerrahi kapatma öyküsü (tarih > 6 ay?) sorgulanmalıdır.',
        'Sendromik Eşlikçiler: Ostium primum ASD’de Down sendromu (atlantoaksiyel instabilite, makroglossi/zor havayolu!), sekundum ASD’de Holt-Oram sendromu (üst ekstremite anomalileri + iletim bloğu/bradikardi!) unutulmamalıdır.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): ASD tipi ve çapı, şant yönü (L → R vs bidireksiyonel vs R → L), Qp/Qs, RV boyutu/fonksiyonu, SPAP, eşlik eden mitral yarık (primum!) veya PAPVR (sinüs venosus!).',
        '12-Derivasyonlu EKG: Sekundum ASD’de inkomplet RBBB + sağ aks sapması (“crochetage” çentiği); Primum ASD’de SOL aks sapması + 1. derece AV blok; > 40 yaşta AF/flutter.',
        'İstirahat Oda Havası SpO₂ (Eisenmenger’de hastanın bazal hedefini belirler!) + Hemogram & Koagülasyon (siyanotik hastada sekonder eritrositoz / trombositopeni / koagülopati; rutin flebotomi YALNIZCA semptomatik hiperviskozite + Hct > %65’te, demir eksikliği dışlandıktan sonra yapılır!).',
      ],
      optimizationAndConsults: [
        'PHT veya Eisenmenger varsa ACHD/Kardiyoloji konsültasyonu, pre-op uzun açlıkta IV izotonik hidrasyon (hiperviskozite/tromboz önleme!) ve post-op YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Komplike olmayan ASD’de genel anestezi (N₂O YOK!) veya rejyonal anestezi güvenle uygulanabilir. PHT/Eisenmenger varsa yüksek SVR + düşük PVR korunması esastır (tek-doz spinalden kaçın!).',
        'Oturur pozisyon (nöroşirürji) venöz hava embolisi → paradoksal inme riski nedeniyle ASD’de kesinlikle tercih edilmez.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + SpO₂ (Eisenmenger’de bazal trend!) + PHT/Eisenmenger veya majör cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'SIFIR HAVA KABARCIĞI PROTOKOLÜ: Tüm periferik/santral IV hatlarda 0,2 mikron hava filtresi veya titiz hava tahliyesi, basınçlı infüzyon torbalarında hava boşaltma zorunludur.',
        'SVK / TEE: Yeni kapatılmış cihazda (Amplatzer) SVK kılavuz teli sağ atriyuma fazla ilerletilmez; majör vakalarda şant yönü ve hava embolisi tespiti için **TEE** en hassas monitördür. *Eisenmenger/büyük ASD’de PAC termodilüsyon debi ölçümü şant nedeniyle HATALIDIR ve pulmoner arter rüptürü riski taşır!*',
      ],
      inductionAndMaintenance: [
        'R → L şant varsa IV indüksiyon ilaçlarını çok yavaş ve küçük dozlarda titre et; PHT/Eisenmenger’de indüksiyon öncesi Vazopressin/Noradrenalin hazır bulundur.',
        'Cerrahi boyunca N₂O kullanmadan, normokapni, normotermi ve fenotipe uygun SVR/PVR dengesi sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Düşük-orta PEEP (0–5 cmH₂O), düşük plato basıncı, normokapni ve uygun oksijenasyon ile PVR artışı ve geçici R → L şant önlenir.',
        'Laparoskopi: CO₂ pnömoperitonyumu hem hiperkapni (PVR ↑) hem olası CO₂ gaz embolisi (paradoksal emboli!) riski taşır → düşük insuflasyon basıncı (≤ 10–12 mmHg), sık PaCO₂ kontrolü ve Eisenmenger’de mümkünse açık cerrahi tercih edilir.',
        'Sıvı Yönetimi: PHT/Eisenmenger’de hipovolemi asla tolere edilmez (kanama erken yerine konur); komplike olmayan L → R ASD’de aşırı sıvı yüklemesinden kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Şiddetli öksürük ve ıkınma (Valsalva) intrathorasik/sağ atriyal basıncı fırlatıp ani R → L şant yapacağından derin analjezi, tam NMB geri dönüşü (Sugammadeks) ve sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PHT, Eisenmenger, RV disfonksiyonu veya majör cerrahi geçiren ASD hastaları post-op ilk 24–48 saat HDU/YBÜ’de SpO₂, ritim, sıvı dengesi ve nörolojik durum (paradoksal inme taraması!) açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Ağrıya bağlı sempatik PVR/SVR sıçramalarını ve aşırı opioid solunum depresyonunu (hiperkapni → PVR ↑!) önleyen dengeli multimodal analjezi uygulanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken Mekanik + Farmakolojik DVT Profilaksisi & Erken Mobilizasyon (bacak venlerindeki pıhtı ASD’den geçip inme yapabilir!).',
        'Eisenmenger’de PHT ilaçları ve yeni kapatılmış cihazda antiagreganlar kesinlikle aksatılmadan sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'asd-ie-shunt-kinetics-and-pac',
      title: 'İE Profilaksisi (ESC 2023), İndüksiyon Kinetiği & PAC Termodilüsyon Hatası',
      badge: 'Yüksek Verimli Klinik İnciler',
      tone: 'indigo',
      items: [
        'ESC 2023 Endokardit Profilaksisi Ayrımı: İzole onarılmamış doğal ASD’de düşük hızlı akım nedeniyle İE profilaksisi ÖNERİLMEZ. Ancak perkütan kapatma cihazı (Amplatzer vb.) veya cerrahi yama sonrası İLK 6 AYDA (endotelizasyon dönemi!) veya rezidüel şant kalması durumunda yüksek riskli dental işlemlerde antibiyotik profilaksisi Class I ZORUNLUDUR!',
        'Şantlı Hastada Anestezik İndüksiyon Kinetiği: Saf L → R şantta indüksiyon hızı pratikte değişmez. R → L şant (Eisenmenger) varlığında ise inhalasyon indüksiyonu BELİRGİN YAVAŞLAR (şant kanı arteriyel konsantrasyonu seyreltir), buna karşılık IV indüksiyon HIZLANIR (ilaç akciğeri atlayıp doğrudan beyne ulaşır → düşük doz, yavaş titre et!).',
        'PAC (Swan-Ganz) Hatası: Hem L → R hem R → L şantta soğuk indikatör resirküle olduğu veya atlandığı için PAC termodilüsyon kardiyak debi ölçümü GÜVENİLMEZDİR; ayrıca kateterin ASD’den yanlışlıkla sol atriyuma/sol ventriküle geçme riski vardır → intraoperatif izlemde TEE üstündür.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Şant Tersine Dönmesi (R → L Desatürasyon) & Paradoksal Hava Embolisi Krizi',
    subtitle: 'Ani O₂’ye dirençli SpO₂ çöküşü, hipotansiyon, EtCO₂ düşüşü veya nörolojik/ST iskemi bulguları',
    triggers: [
      'Ani SVR düşüşü (indüksiyon, tek-doz spinal, venodilatasyon, kanama) → PHT/Eisenmenger’de R → L şant patlaması',
      'Ani PVR artışı (hipoksi, hiperkapni, asidoz, N₂O, yüksek PEEP, öksürük/Valsalva, pnömoperitonyum)',
      'IV hattan hava kaçması veya yüksek riskli cerrahide (oturur/laparoskopi/sezaryen) venöz hava/CO₂ embolisi',
    ],
    recognition: [
      'Şant Tersine Dönmesi: %100 O₂ verilmesine rağmen hızla düşen SpO₂ (bazalin > %10 altı), sistemik hipotansiyon, EtCO₂ düşüşü ve bradikardi/RV yetmezliği.',
      'Paradoksal Hava/Gaz Embolisi: Ani EtCO₂ düşüşü + ani ST elevasyonu (sağ koroner hava embolisi!), malign aritmi, hipotansiyon; TEE’de sol kalpte parlak mikro-hava kabarcıkları!',
    ],
    immediateSteps: [
      '1. N₂O’YU DERHAL KAPAT · %100 O₂ VER · CERRAHIYI DURDUR: Hava/CO₂ giriş kaynağı varsa (pnömoperitonyum, açık venöz sinüs) cerrahı derhal uyar, sahayı salinle kaplat/insuflasyonu indir ve başı alçak + sol yan pozisyona (Durant — sağ kalpte havayı tutmak için) al.',
      '2. SVR’Yİ SANİYELER İÇİNDE YÜKSELT (R → L ŞANTI GERİ ÇEVİR!): Derhal Noradrenalin veya PVR’yi artırmayan Vazopressin (0,01–0,04 Ü/dk) (acil bolusta Fenilefrin 50–100 mcg) ile sistemik OAB’yi yükselt — SVR arttıkça sağdan-sola şant hızla azalır ve SpO₂ toparlanır!',
      '3. PVR’Yİ DÜŞÜR & ÖN YÜKÜ DESTEKLE: PEEP’i ve havayolu basınçlarını düşür, hiperkapniyi düzelt (kontrollü hiperventilasyon), metabolik asidozu (NaHCO₃) düzelt, hipovolemi varsa hava kabarcıksız kontrollü IV sıvı ver; ağır PHT’de inhale Nitrik Oksit (iNO) başlat.',
      '4. PARADOKSAL HAVA EMBOLİSİ DOĞRULANDIYSA: SVK varsa sağ atriyumdan hava aspirasyonu dene, koroner/serebral perfüzyon için OAB’yi yüksek tut, nörolojik koruma sağla ve post-op acil Hiperbarik Oksijen Tedavisi (HBOT) değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op TTE & EKG görüldü: ASD tipi (Sekundum / Primum / Sinüs Venosus), şant yönü (L → R vs R → L), Qp/Qs, SPAP, RV boyutu ve AF/AV blok.',
    'Eisenmenger / PHT (bazal SpO₂, sekonder eritrositoz, PHT ilaçları) veya perkütan kapatma cihazı (< 6 ay: antiagregan + İE profilaksisi!) sorgulandı.',
    'TÜM IV hatlarda katı “sıfır hava kabarcığı” protokolü (hava filtresi + dikkatli hava tahliyesi) hazırlandı; N₂O plandan çıkarıldı.',
    'Oturur pozisyon kesinlikle dışlandı; laparoskopide düşük insuflasyon basıncı (≤ 10–12 mmHg) ve sık PaCO₂ takibi planlandı.',
    'PHT / Eisenmenger varsa tek-doz spinal dışlandı; pre-indüksiyon arteriyel hat, Vazopressin/Noradrenalin ve pre-op IV hidrasyon hazır.',
    'Post-op erken DVT profilaksisi (paradoksal inme önlemi!), nörolojik takip ve (riskli olguda) HDU/YBÜ izlemi planlandı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Triküspit Yetmezliği (PVR & Akut RV Krizi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
    { label: 'Pulmoner Stenoz (PFO / Paradoksal Emboli)', href: '#arac=comorbidities&sub=pulmonic-stenosis', badge: 'Komorbidite' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Antikoagülan' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'ASD anatomik tipleri, Qp/Qs ≥ 1,5 ve PVR < 3–5 WU kapatma eşikleri, Eisenmenger’de kapatma kontrendikasyonu ve non-kardiyak cerrahi riski.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'Sekundum, primum ve sinüs venosus ASD değerlendirmesi, PAPVR/mitral cleft eşlikçileri ve erişkin konjenital perioperatif yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis & Halvorsen S, et al. 2022 ESC Non-Cardiac Surgery Guidelines. Eur Heart J.',
      note: 'Doğal izole ASD’de İE profilaksisi gerekmemesi; perkütan kapatma cihazı/yama sonrası ilk 6 ayda zorunlu İE profilaksisi ve antiagregan yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Atrial Septal Defect) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Paradoksal hava embolisi önlemleri, R → L şant indüksiyon farmakokinetiği, N₂O yasağı, PVR/SVR şant dengesi ve PAC termodilüsyon hatası.',
    },
  ],
};
