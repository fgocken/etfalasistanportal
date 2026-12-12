import { ComorbidityDefinition } from '../../types/comorbidities';

export const patentDuctusArteriosus: ComorbidityDefinition = {
  id: 'patent-ductus-arteriosus',
  name: 'Patent Duktus Arteriozus (PDA)',
  englishName: 'Patent Ductus Arteriosus (PDA) — Perioperative Ductal Shunt, Differential Cyanosis & PVR/SVR Management',
  shortCode: 'PDA',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'PDA',
    'Patent Duktus Arteriozus',
    'Patent Ductus Arteriosus',
    'Duktus',
    'Diferansiyel Siyanoz',
    'Pre-duktal',
    'Post-duktal',
    'Diyastolik Çalma',
    'Diastolic Runoff',
    'Eisenmenger',
    'Makine Üfürümü',
    'ACHD',
    'Konjenital Kalp Hastalığı',
  ],
  tags: [
    { label: 'Çift SpO₂: Sağ El + Ayak!', tone: 'indigo' },
    { label: 'Diyastolik Çalma (Geniş Nabız Basıncı)', tone: 'amber' },
    { label: 'PVR / SVR Dengesi · N₂O YASAK', tone: 'rose' },
    { label: 'Eisenmenger = Diferansiyel Siyanoz', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · ESC 2023 · Stoelting’s 8. Baskı',
  summary:
    'Patent duktus arteriozus (PDA), sol pulmoner arter ile inen aortanın proksimali (sol subklavyen arterin hemen distali) arasındaki fetal bağlantının açık kalmasıdır. VSD’den farklı olarak şant hem sistolde hem diyastolde süreklidir; büyük L → R PDA’da “diyastolik çalma” (diastolic runoff) diyastolik kan basıncını düşürerek koroner/mezenterik hipoperfüzyon ve sol kalp hacim yükü doğurur. Pulmoner vasküler hastalık (Eisenmenger) geliştiğinde ise PDA’ya patognomonik olan “diferansiyel siyanoz” (Sağ el pembe, ayaklar siyanotik!) ortaya çıkar. Anestezi yönetiminin temel taşları; sağ el (pre-duktal) + ayak (post-duktal) çift SpO₂ takibi, fenotipe uygun PVR/SVR dengesi, N₂O yasağı ve katı sıfır hava kabarcığı kuralıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) EİSENMENGER PDA’DA (DİFERANSİYEL SİYANOZ) TEK-DOZ SPİNAL, ANİ SVR DÜŞÜŞÜ, N₂O VE HİPOKSİ/HİPERKAPNİDEN KESİN KAÇIN — R → L şantı fırlatarak derin alt ekstremite/viseral hipoksemi, asidoz ve kardiyak arrest yapar! 2) BÜYÜK L → R PDA’DA AŞIRI SVR YÜKSELTME VE GEREKSİZ %100 O₂ + HİPERVENTİLASYONDAN KAÇIN — diyastolik çalmayı (runoff) ve akciğer ödemini büyütüp diyastolik koroner perfüzyonu çökertir! 3) MONİTÖRİZASYONDA YALNIZCA TEK PULSE OKSİMETREYE GÜVENME — Sağ El (pre-duktal) + Ayak (post-duktal) ÇİFT SpO₂ KULLAN! 4) TÜM IV HATLARDA SIFIR HAVA KABARCIĞI!',
  },
  cockpitHighlights: [
    {
      label: 'PDA Monitörizasyon Altın Kuralı',
      value: 'ÇİFT SpO₂ (Sağ El + Ayak)',
      detail: 'Duktus sol subklavyen distalindedir: Sağ el pre-duktal, ayak post-duktal şantı ve R → L dönüşümünü anlık yakalar',
      tone: 'indigo',
    },
    {
      label: 'Şant Dengesi (PVR / SVR)',
      value: 'L → R: SVR ↓ / Hiperoksi Yok · R → L: SVR ↑↑ / PVR ↓',
      detail: 'Fenotipi bilmeden FiO₂ ve vazopressör yönetme; büyük L → R’de diyastolik KB’yi (koroner perfüzyon) yakından izle',
      tone: 'sky',
    },
    {
      label: 'VSD’den Kritik Farkı',
      value: 'Sürekli Diyastolik Çalma (Runoff)',
      detail: 'Geniş nabız basıncı, düşük diyastolik KB (koroner/renal/NEK riski) ve Eisenmenger’de alt ekstremite siyanozu!',
      tone: 'amber',
    },
    {
      label: 'Kapatma & İE Profilaksisi (ESC 2023)',
      value: 'Eisenmenger’de Kapatma YASAK · İlk 6 Ay Cihazda İE',
      detail: 'Doğal küçük/orta PDA’da rutin İE profilaksisi yok; Eisenmenger, önceki İE veya cihaz sonrası ilk 6 ayda ZORUNLU',
      tone: 'rose',
    },
  ],
  pathophysiologyPoints: [
    'Anatomik Konum & Diferansiyel Siyanoz (PDA’ya Özgü İmza!): Duktus, inen aortaya sol subklavyen arterin hemen distalinden bağlanır. Eisenmenger PDA geliştiğinde (R → L şant) oksijensiz kan alt vücuda giderken beyin ve sağ kola oksijenli kan gitmeye devam eder → Sağ el pembe/normal SpO₂, ayaklar siyanotik/çomak parmaklı ve düşük SpO₂ (“diferansiyel siyanoz”)!',
    'Sürekli Şant & Diyastolik Çalma (Diastolic Runoff): Aort basıncı hem sistolde hem diyastolde pulmoner arter basıncından yüksek olduğundan L → R şant kesintisizdir (makine üfürümü). Büyük PDA’da diyastolde aortadan pulmoner yatağa kaçan kan, sistemik diyastolik kan basıncını düşürerek (geniş nabız basıncı!) subendokardiyal koroner iskemiye, böbrek/mezenterik hipoperfüzyona (prematürelerde NEK!) ve sol kalp (LA/LV) hacim yüküne yol açar.',
    'Erişkin (ACHD) vs Prematüre Yenidoğan Farkı: Prematüre yenidoğanda duktus oksijene ve prostaglandinlere duyarlıdır (medikal kapama: İbuprofen/İndometazin/Parasetamol; yüksek FiO₂ pulmoner aşırı akım + ROP riski!). Erişkinde ise duktus fibrotik/kalsifiyedir, ilaçlara yanıt vermez ve PVR < 3–5 WU ise perkütan cihazla kapatılır.',
    'Paradoksal Emboli & N₂O Yasağı: R → L veya bidireksiyonel PDA’da venöz hava/pıhtı doğrudan inen aortaya geçerek böbrek, mezenter, medulla spinalis ve alt ekstremite embolisine yol açar; N₂O hem PVR’yi yükseltir hem hava kabarcıklarını genişletir.',
  ],
  severityClassification: {
    title: 'PDA Klinik Fenotipleri & Perioperatif Risk Sınıflaması (ESC ACHD 2020 · AHA/ACC ACHD 2018)',
    rows: [
      {
        stage: 'Küçük (Restriktif / Sessiz) PDA',
        criteria: 'Normal LA/LV boyutu · Normal SPAP (< 35 mmHg) · Qp/Qs < 1,5 · Normal diyastolik KB',
        anestheticImplication:
          'Hemodinamik olarak benign seyirlidir; standart anestezi uygulanır ancak N₂O’suz ve sıfır hava kabarcığı özeni korunur.',
      },
      {
        stage: 'Orta–Büyük Komplike Olmayan PDA (L → R Şant · PVR < 3–5 WU)',
        criteria: 'LA ve LV hacim yükü / dilatasyonu · Geniş nabız basıncı & düşük diyastolik KB (diyastolik çalma) · Qp/Qs ≥ 1,5 · PVR < 3–5 WU',
        anestheticImplication:
          'Aşırı SVR artışından ve gereksiz %100 O₂ + hiperventilasyondan (L → R ↑ → pulmoner ödem & koroner çalma!) kaçınılır; diyastolik KB ve sol kalp konjesyonu yakından izlenir. Perkütan kapatma adayıdır.',
      },
      {
        stage: 'Eisenmenger PDA (PVR ≥ 5 WU · Kalıcı R → L Şant — En Yüksek Risk!)',
        criteria: 'PVR ≥ 5 WU · Diferansiyel siyanoz (Ayak SpO₂ << Sağ El SpO₂) · Alt ekstremitede çomak parmak · Sekonder eritrositoz',
        anestheticImplication:
          'PDA kapatılması KESİN KONTRENDİKEDİR! Non-kardiyak cerrahi mortalitesi çok yüksektir; elektif cerrahiden kaçınılır, zorunluysa ACHD/PHT merkezinde ÇİFT SpO₂ + YÜKSEK SVR + DÜŞÜK PVR ile yönetilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Sağ El (Pre-Duktal) + Ayak (Post-Duktal) ÇİFT Pulse Oksimetre Kullan!',
      content:
        'Yalnızca sağ ele takılan prob, Eisenmenger veya akut R → L şant dönüşümünü tamamen kaçırabilir! Sağ el (pre-duktal) ve ayak (post-duktal) arasındaki SpO₂ farkının açılması, inen aortaya sağdan-sola şantın arttığını (SVR ↓ veya PVR ↑) saniyeler içinde haber verir.',
    },
    {
      number: 2,
      title: 'Büyük L → R PDA’da Diyastolik Çalmayı & Pulmoner Aşırı Akımı Büyütme (Aşırı SVR ↑ ve Hiperoksi Yok!)',
      content:
        'Büyük L → R PDA’da ağrı/Fenilefrin ile SVR’yi fırlatmak veya gereksiz %100 O₂ + aşırı hiperventilasyon ile PVR’yi aşırı düşürmek diyastolik kaçağı büyütür → diyastolik kan basıncı daha da düşer (koroner iskemi!) ve akciğer ödemi gelişir. Normokapni, hedefli FiO₂ (SpO₂ %94–97; prematürede %90–95!) ve hafif-orta SVR korunması esastır.',
    },
    {
      number: 3,
      title: 'Eisenmenger PDA’da Tam Tersi Kural: SVR YÜKSEK (Vazopressin / Noradrenalin), PVR DÜŞÜK, Tek-Doz Spinal YASAK!',
      content:
        'Diferansiyel siyanozlu Eisenmenger PDA’da SVR düşüşü (tek-doz spinal, hızlı propofol, venodilatör) alt vücuda ve böbreklere giden oksijensiz şantı fırlatıp ciddi laktik asidoz ve arrest yapar. Pre-op IV hidrasyon, düşük PVR ve yüksek–normal SVR hayati zorunluluktur.',
    },
    {
      number: 4,
      title: 'N₂O Kullanma & Tüm IV Hatlarda Sıfır Hava Kabarcığı Uygula',
      content:
        'N₂O hem PVR’yi artırıp R → L şantı tetikler hem olası paradoksal hava embolisini genişletir; tüm IV hatlarda hava filtresi / titiz hava tahliyesi ve erken DVT profilaksisi uygulanmalıdır.',
    },
    {
      number: 5,
      title: 'Geçirilmiş PDA Cerrahisi (Sol Torakotomi) Varsa Sol Rekürren Laringeal Sinir / Ses Kısıklığını Sorgula',
      content:
        'Duktus ligasyonu sırasında sol rekürren laringeal sinir yaralanması (sol vokal kord paralizisi) gelişmiş olabilir — pre-op ses kısıklığı/aspirasyon öyküsü mutlaka sorgulanmalıdır. PDA ligasyonu yapılan vakalarda ise klemp/ligasyon anında ani SVR sıçraması (rebound hipertansiyon) beklenir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'PVR / SVR Dengesi (Fenotipe Göre — 1. Öncelik!)',
      direction: 'avoid_swing',
      target: 'Büyük L → R: SVR Hafif Düşük–Normal · Eisenmenger (R → L): SVR YÜKSEK, PVR DÜŞÜK!',
      rationale:
        'Büyük L → R PDA’da yüksek SVR diyastolik çalmayı ve akciğer ödemini artırır; Eisenmenger’de ise SVR düşüşü post-duktal hipoksemiyi ve asidozu derinleştirir.',
    },
    {
      parameter: 'Diyastolik Kan Basıncı (Koroner & Organ Perfüzyonu)',
      direction: 'stable',
      target: 'Korunmalı (Büyük L → R’de aşırı diyastolik çalma / ST depresyonunu izle)',
      rationale:
        'Sürekli diyastolik kaçak (runoff) diyastolik basıncı düşürerek subendokardiyal koroner iskemi ve renal/mezenterik hipoperfüzyona zemin hazırlar.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (FiO₂ / PaCO₂)',
      direction: 'stable',
      target: 'L → R: Normokapni + Gereksiz Hiperoksi Yok · Eisenmenger: Pre/Post-Duktal Bazal SpO₂ Koru + PVR Düşük',
      rationale:
        'L → R PDA’da gereksiz %100 O₂ + hiperventilasyon PVR’yi düşürüp pulmoner aşırı akımı artırır; Eisenmenger’de ise hipoksi/hiperkapni ölümcül PVR krizi yapar.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'stable',
      target: 'Övolemi (Eisenmenger’de hipovolemi/dehidratasyon yasak · L → R’de aşırı sıvı yükleme!)',
      rationale:
        'Eisenmenger’de dehidratasyon hiperviskozite trombozu ve SVR çöküşü yapar; L → R PDA’da aşırı sıvı sol kalp hacim yükünü ve pulmoner ödemi ağırlaştırır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Normal – Hafif Hızlı (70–90/dk · Büyük L → R’de bradikardiden kaçın!)',
      rationale:
        'Tıpkı Aort Yetmezliğinde olduğu gibi bradikardi diyastol süresini uzatarak diyastolik duktal çalmayı (runoff) ve LV hacim yükünü artırır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Pulmoner Vazodilatörler (Eisenmenger / PHT PDA: Bosentan, Masitentan, Sildenafil, Prostasiklin)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; oral alınamıyorsa inhale/IV eşdeğer köprüleme planla',
        rationale: 'Ani kesilme rebound pulmoner hipertansiyon ve akut R → L şant patlaması yapar.',
      },
      {
        drugClass: 'Antiagreganlar (Perkütan PDA Kapatma Cihazı Sonrası İlk 6 Ay — Varsa)',
        action: 'individualize',
        actionLabel: 'KARDİYOLOJİ PROTOKOLÜNE UY (İLK 6 AY İE ZORUNLU!)',
        timing: 'Cihaz endotelizasyonu 6 ayda tamamlanır; bu süreçte yüksek riskli dental işlemlerde İE profilaksisi zorunludur',
        rationale: 'Cihaz trombozu ve endarterit riskini önler.',
      },
      {
        drugClass: 'Prematüre / Duktus-Bağımlı Yenidoğan Özel Notu (PGE₁ vs NSAİİ)',
        action: 'individualize',
        actionLabel: 'DUKTUS BAĞIMLILIĞINI MUTLAKA AYIR!',
        timing: 'Duktus-bağımlı konjenital kalp hastalığında (HLHS, kritik koarktasyon, pulmoner atrezi) PGE₁ (Alprostadil) KESİNLİKLE KESİLMEZ (apne/entübasyon hazırlığı!) ve NSAİİ VERİLMEZ!',
        rationale: 'Yanlışlıkla duktusun kapanması duktus-bağımlı yenidoğanda ani ölümcül şok veya derin siyanoza yol açar.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail: 'PVR’yi artırarak R → L şantı tetikler ve olası paradoksal hava embolisinde gaz kabarcığını genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı ile Sevofluran veya dengeli TIVA.',
      },
      {
        agent: 'Eisenmenger PDA’da Tek-Doz Yüksek Spinal Anestezi & Venodilatörler',
        detail: 'Ani SVR düşüşü post-duktal R → L şantı fırlatarak ciddi viseral/alt ekstremite hipoksemisi, laktik asidoz ve kardiyak arrest oluşturur.',
        alternative: 'Genel anestezi (Etomidat + Vazopressin/Noradrenalin hazır!) veya periferik sinir bloğu.',
      },
      {
        agent: 'Büyük L → R PDA’da Gereksiz %100 O₂ + Aşırı Hiperventilasyon ve Yüksek Doz Fenilefrin',
        detail: 'PVR’yi aşırı düşürüp SVR’yi yükseltmek diyastolik duktal çalmayı (runoff) ve sol kalp/akciğer konjesyonunu ağırlaştırır.',
        alternative: 'Normokapni, hedefli FiO₂ (SpO₂ %94–97; prematürede %90–95) ve dengeli hemodinami.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu (Eisenmenger / R → L PDA’da)',
        detail: 'Ani SVR düşüşü ile post-duktal SpO₂’yi hızla düşürür → Etomidat veya çok yavaş titre doz tercih edilir.',
      },
      {
        agent: 'Yüksek PEEP & Yüksek Havayolu Basıncı',
        detail: 'Eisenmenger’de PVR’yi artırıp R → L şantı büyütür; düşük-orta PEEP (0–5 cmH₂O) tercih edilir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon (Büyük / Eisenmenger PDA): Etomidat + Opioid + Roküronyum/Sugammadeks · O₂/Hava ile Sevofluran/TIVA',
        detail: 'SVR ve PVR dengesini en stabil biçimde korur.',
      },
      {
        agent: 'Eisenmenger Hipotansiyonu: Vazopressin (0,01–0,04 Ü/dk) veya Noradrenalin',
        detail: 'Vazopressin PVR’yi artırmadan SVR’yi yükselterek post-duktal oksijenasyonu hızla toparlar.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum + SVR Korunması!)',
        detail: 'Pozitif basınçlı ventilasyon ve nöraksiyel sempatoliz riskinden kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Eisenmenger PDA (PVR ≥ 5 WU · Diferansiyel Siyanoz) — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİDEN KAÇIN · ZORUNLUYSA ACHD MERKEZİNDE!',
      detail:
        'ESC ACHD 2020 & ESC 2022: Eisenmenger PDA’da perioperatif mortalite çok yüksektir; elektif cerrahilerden kaçınılır, zorunlu cerrahiler ACHD/PHT merkezinde YBÜ desteğiyle yapılır. PDA kapatılması kesin kontrendikedir!',
    },
    {
      condition: 'Büyük L → R PDA + Dekompanse Sol Kalp Yetersizliği (PVR < 3–5 WU)',
      decision: 'defer',
      decisionLabel: 'ÖNCE PERKÜTAN KAPATMA / ACHD OPTİMİZASYONU',
      detail:
        'Kapatılabilir eşikte (PVR < 3–5 WU) semptomatik büyük PDA varsa elektif majör cerrahi öncesi perkütan cihazla kapatma değerlendirilmelidir.',
    },
    {
      condition: 'Küçük Restriktif PDA (Normal SPAP, Normal LV) veya Başarılı Kapatılmış (> 6 Ay, Rezidüelsiz) PDA',
      decision: 'proceed',
      decisionLabel: 'STANDART GÜVENLİKLE İLERLENEBİLİR',
      detail: 'Normal hemodinamik rezervle elektif non-kardiyak cerrahi güvenle gerçekleştirilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efor dispnesi, çarpıntı, sol alt/üst ekstremite siyanoz farkı (ayak tırnaklarında çomak parmak ve morarma = diferansiyel siyanoz!), geçirilmiş perkütan kapatma veya sol torakotomi öyküsü (ses kısıklığı = sol rekürren laringeal sinir hasarı!) sorgulanmalıdır.',
        'Muayenede hem sağ elden hem ayaktan oda havası SpO₂ ölçülmeli ve nabız basıncı (geniş nabız basıncı = büyük L → R diyastolik çalma!) kaydedilmelidir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): PDA çapı ve şant yönü (L → R vs bidireksiyonel vs R → L), LA/LV dilatasyonu ve LVEF, SPAP/PVR tahmini, aortik ark/koarktasyon ve (varsa) duktus anevrizması/kalsifikasyonu.',
        '12-Derivasyonlu EKG: Büyük L → R PDA’da LVH / sol atriyal genişleme; Eisenmenger’de RVH ve sağ aks sapması.',
        'Laboratuvar: Eisenmenger’de hemogram/Hct (Hct > %55 ise sitrat tüp ayarı!), ferritin/demir, trombosit, koagülasyon ve böbrek fonksiyonları (post-duktal kronik hipoksemi/hiperviskozite).',
      ],
      optimizationAndConsults: [
        'Eisenmenger veya ileri PHT varsa ACHD/Kardiyoloji konsültasyonu, uzun açlıkta pre-op IV hidrasyon ve post-op YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Küçük restriktif veya tam kapatılmış PDA’da standart genel/rejyonal anestezi (N₂O YOK, sıfır hava!).',
        'Büyük L → R veya Eisenmenger PDA’da genel anestezi (Etomidat/opioid, N₂O YOK!) veya periferik sinir bloğu; Eisenmenger’de tek-doz yüksek spinalden kesinlikle kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + ÇİFT PULSE OKSİMETRE (Sağ El = Pre-duktal + Ayak = Post-duktal!) + Büyük/Eisenmenger PDA veya majör cerrahide Sağ Koldan (pre-duktal!) Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'SIFIR HAVA KABARCIĞI PROTOKOLÜ: Tüm IV hatlarda hava filtresi/titiz hava tahliyesi şarttır.',
        'Majör vakalarda LV/RV doluşu ve şant takibi için **TEE** tercih edilir (PDA’da PAC termodilüsyon debi ölçümü şant nedeniyle HATALIDIR!).',
      ],
      inductionAndMaintenance: [
        'Eisenmenger’de indüksiyon öncesi Vazopressin/Noradrenalin hazır olmalıdır; büyük L → R PDA’da ise diyastolik KB ve V5 ST segmenti (diyastolik koroner çalma!) yakından izlenir.',
        'Cerrahi boyunca N₂O kullanmadan, fenotipe uygun SVR/PVR dengesi ve normotermi sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Büyük L → R PDA’da normokapni ve gereksiz hiperoksiden kaçınma (FiO₂’yi SpO₂ %94–97 tutacak kadar titre et!); Eisenmenger’de düşük-orta PEEP (0–5 cmH₂O), düşük plato basıncı ve normokapni/hafif hipokapniyle PVR düşük tutulur.',
        'Laparoskopi: Yüksek CO₂ pnömoperitonyumu hiperkapni (PVR ↑) ve paradoksal CO₂ embolisi riski taşır → düşük basınç (≤ 10–12 mmHg) ve Eisenmenger’de mümkünse açık cerrahi tercih edilir.',
        'Sıvı Yönetimi: Eisenmenger’de hipovolemi asla tolere edilmez; büyük L → R PDA’da aşırı sıvı yükünden (pulmoner ödem!) kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Öksürük/Valsalva ve hiperkapniyi önleyerek tam NMB geri dönüşü (Sugammadeks) ile sakin ekstübasyon sağlanır; PACU’da pre- ve post-duktal SpO₂ birlikte izlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Büyük PDA, Eisenmenger veya majör cerrahi geçiren hastalar post-op 24–48 saat HDU/YBÜ’de çift SpO₂, ritim, laktat/idrar çıkışı (post-duktal böbrek/mezenter perfüzyonu!) ve sıvı dengesi açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (rejiyonal blok + parasetamol + titre opioid); solunum depresyonu/hiperkapni ve (Eisenmenger’de) NSAİİ kanama/böbrek riskinden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken mekanik + farmakolojik DVT profilaksisi ve Eisenmenger’de PHT ilaçlarının kesintisiz devamı sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pda-differential-cyanosis-and-ligation-pearls',
      title: 'Diferansiyel Siyanoz Fizyolojisi, ESC 2023 İE Kuralı & Cerrahi Ligasyon İncileri',
      badge: 'PDA’ya Özgü Klinik İnciler',
      tone: 'indigo',
      items: [
        'Diferansiyel Siyanoz (Sağ El Pembe · Ayaklar Mavi): Eisenmenger PDA’da R → L şant sol subklavyen arterin distalinden inen aortaya dökülür; bu nedenle sağ el SpO₂ %95+ iken ayak SpO₂ %75 olabilir! Çift pulse oksimetre takılmazsa ciddi post-duktal hipoksemi ve laktik asidoz fark edilmeden ilerler.',
        'ESC 2023 Endokardit (Endarterit) Profilaksisi: Doğal küçük/orta PDA’da rutin profilaksi ÖNERİLMEZ; ancak geçirilmiş endokardit/endarterit, siyanotik Eisenmenger PDA veya perkütan kapatma cihazı sonrası İLK 6 AY (veya rezidüel şant) varsa yüksek riskli dental işlemlerde antibiyotik profilaksisi Class I ZORUNLUDUR!',
        'PDA Cerrahi Ligasyonu & Prematüre Notu: Ligasyon/klemp anında diyastolik kaçak aniden kapandığı için ani rebound hipertansiyon gelişir (kısa etkili antihipertansif hazır!); ayrıca sol rekürren laringeal sinir ve duktus torasikus (şilotoraks) komşuluğu bilinmelidir. Prematüre yenidoğanlarda yüksek FiO₂ (> %95 SpO₂) hem pulmoner aşırı akımı hem prematüre retinopatisini (ROP) artırır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Eisenmenger PDA’da Akut R → L Şant Krizi (Post-Duktal Desatürasyon) & Büyük L → R PDA’da Akut Diyastolik Çalma / Pulmoner Ödem',
    subtitle: 'İki zıt acil: Ayak SpO₂’de ani çöküş + şok (Eisenmenger) VEYA derin diyastolik hipotansiyon + ST depresyonu + akciğer ödemi (L → R)',
    triggers: [
      'Eisenmenger’de ani SVR düşüşü (indüksiyon, spinal, kanama) veya PVR sıçraması (hipoksi, hiperkapni, N₂O, yüksek PEEP)',
      'Büyük L → R PDA’da aşırı SVR yükselmesi (ağrı, yüzeyel anestezi, Fenilefrin) + gereksiz %100 O₂ / hiperventilasyon',
      'IV hattan hava kaçması (post-duktal viseral/spinal paradoksal hava embolisi)',
    ],
    recognition: [
      'Eisenmenger R → L Krizi: Ayak (post-duktal) SpO₂’de sert düşüş (Sağ el ile farkın açılması!), sistemik hipotansiyon, EtCO₂ düşüşü ve progresif laktik asidoz.',
      'Büyük L → R Diyastolik Çalma / Ödem: Çok düşük diyastolik KB (< 35–40 mmHg), yaygın raller/pembe köpük, artmış havayolu basınçları ve EKG’de subendokardiyal ST depresyonu.',
    ],
    immediateSteps: [
      '1. FENOTİPİ ANINDA AYIR (SAĞ EL + AYAK SpO₂ VE DİYASTOLİK KB!): Önce N₂O’yu kapat ve cerrahi tetikleyiciyi (pnömoperitonyum/kanama) durdur.',
      '2. EİSENMENGER R → L KRİZİYSE (SVR ↑ · PVR ↓): %100 O₂ ver, derhal Vazopressin (0,01–0,04 Ü/dk) veya Noradrenalin (acil bolusta Fenilefrin 50–100 mcg) ile SVR/OAB’yi yükselt; PEEP’i düşür, hiperkapni ve asidozu düzelt, hava kabarcıksız kontrollü sıvı ver ve ağır PHT’de inhale iNO başlat.',
      '3. BÜYÜK L → R DİYASTOLİK ÇALMA / PULMONER ÖDEMSE (SVR ↓ · PVR’Yİ AŞIRI DÜŞÜRME!): Ağrıyı/anesteziyi derinleştirerek aşırı yüksek SVR’yi düşür, gereksiz hiperventilasyonu durdurup normokapniye dön, FiO₂’yi hedefli banda (SpO₂ %94–97) indir, IV sıvıyı durdur ve Furosemid + kontrollü PEEP (5–8 cmH₂O) ile akciğer ödemini yönet.',
      '4. ŞÜPHELİ PARADOKSAL HAVA EMBOLİSİ: Yüksek OAB ile organ/spinal perfüzyonu koru, hava girişini durdur ve post-op Hiperbarik Oksijen Tedavisi (HBOT) değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op TTE & muayene görüldü: PDA çapı/şant yönü, LA/LV dilatasyonu, SPAP, nabız basıncı ve Sağ El + Ayak bazal SpO₂ (diferansiyel siyanoz?).',
    'Geçirilmiş sol torakotomi (ses kısıklığı / sol rekürren laringeal sinir!) veya perkütan kapatma (< 6 ay: İE profilaksisi!) sorgulandı.',
    'Çift pulse oksimetre (Sağ El = pre-duktal + Ayak = post-duktal) ve gerekirse Sağ Koldan invaziv arteriyel hat hazırlandı.',
    'Fenotipe göre plan netleştirildi: Büyük L → R (aşırı SVR ↑, bradikardi ve gereksiz hiperoksi yok!) vs Eisenmenger (SVR YÜKSEK, PVR DÜŞÜK, tek-doz spinal YASAK!).',
    'TÜM IV hatlarda katı “sıfır hava kabarcığı” protokolü hazır; N₂O plandan çıkarıldı; Eisenmenger’de PHT ilaçları ve pre-op IV hidrasyon sağlandı.',
    'Post-op çift SpO₂, laktat/idrar çıkışı (post-duktal perfüzyon!) ve erken DVT profilaksisi planlandı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Ventriküler Septal Defekt (VSD — Karşılaştırma)', href: '#arac=comorbidities&sub=ventricular-septal-defect', badge: 'Komorbidite' },
    { label: 'Atriyal Septal Defekt (ASD — Karşılaştırma)', href: '#arac=comorbidities&sub=atrial-septal-defect', badge: 'Komorbidite' },
    { label: 'Aort Yetmezliği (Diyastolik Çalma Benzerliği)', href: '#arac=comorbidities&sub=aortic-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'PDA kapatma eşikleri (LV hacim yükü + PVR < 3–5 WU), Eisenmenger PDA’da kapatma kontrendikasyonu ve diferansiyel siyanoz yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'Erişkin PDA fenotipleri, perkütan cihaz kapatması, Eisenmenger non-kardiyak cerrahi riski ve pre/post-duktal değerlendirme.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis & Halvorsen S, et al. 2022 ESC Non-Cardiac Surgery Guidelines. Eur Heart J.',
      note: 'Doğal küçük/orta PDA’da rutin İE profilaksisinin önerilmemesi; siyanotik Eisenmenger, önceki İE ve ilk 6 ay cihazda Class I profilaksi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Patent Ductus Arteriosus) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Diyastolik duktal çalma (runoff), sağ el + ayak çift SpO₂ monitörizasyonu, PVR/SVR şant dengesi, sol rekürren laringeal sinir ve ligasyon hipertansiyonu.',
    },
  ],
};
