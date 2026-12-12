import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonicRegurgitation: ComorbidityDefinition = {
  id: 'pulmonic-regurgitation',
  name: 'Pulmoner Yetmezlik (PY / PR)',
  englishName: 'Pulmonic Regurgitation (PR) — Perioperative PVR & Right Ventricular Volume Load Management',
  shortCode: 'PY / PR',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'PY',
    'PR',
    'Pulmoner Yetmezlik',
    'Pulmoner Regürjitasyon',
    'Pulmonic Regurgitation',
    'Pulmonary Regurgitation',
    'Fallot Tetralojisi',
    'rTOF',
    'TOF',
    'Graham Steell',
    'TPVR',
    'Melody Kapak',
    'QRS 180 ms',
    'ACHD',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'PVR DÜŞÜK TUT (1. Öncelik!)', tone: 'rose' },
    { label: 'HR 75–95 (Bradikardiden Kaçın!)', tone: 'sky' },
    { label: 'En Sık Ciddi Neden: Onarılmış TOF (rTOF)', tone: 'indigo' },
    { label: 'QRS ≥ 180 ms = VT / ICD Alarmı', tone: 'amber' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · ASE · Stoelting’s 8. Baskı',
  summary:
    'Hafif fizyolojik pulmoner yetmezlik (PY) sağlıklı bireylerde sıktır ve klinik önemsizdir; ancak klinik olarak ciddi PY neredeyse daima iki ana zeminde görülür: (1) Onarılmış Fallot Tetralojisi (rTOF) veya geçirilmiş PS balon valvüloplasti/valvotomi sonrası kronik primer PY ve (2) ağır pulmoner hipertansiyona (PHT) ikincil anüler dilatasyon (sekonder PY). Fizyolojik olarak Aort Yetmezliğinin sağ kalpteki aynasıdır: anestezi yönetiminin temeli PVR’yi mümkün olduğunca düşük tutmak (N₂O ve aşırı PEEP yok!), diyastolik kaçak süresini uzatan bradikardiden kaçınmak (HR 75–95/dk), aşırı sıvı yüklemeden övolemiyi korumak ve rTOF’ta ventriküler aritmi/ICD hazırlığı yapmaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) PVR’Yİ ARTIRAN HİPOKSİ, HİPERKAPNİ, ASİDOZ, N₂O, HİPOTERMİ VE YÜKSEK PEEP’TEN KESİN KAÇIN — PVR yükseldiği anda diyastolik geri kaçak katlanarak artar ve kronik hacim yüklü sağ ventrikülü (RV) akut yetmezliğe sokar! 2) BRADİKARDİYE (< 60/dk) İZİN VERME — uzayan diyastol süresi pulmoner arterden RV’ye kaçak hacmini artırır! 3) ONARILMIŞ FALLOT (rTOF) HASTASINDA QRS ≥ 180 ms VE ICD VARLIĞINI MUTLAKA KONTROL ET (malign VT / ani ölüm riski!)! 4) İleri PY’de PAC termodilüsyon debi YANLIŞ ölçer; biyoprotez/TPVR kapaktan PAC KESİNLİKLE geçirme!',
  },
  cockpitHighlights: [
    {
      label: 'PVR Yönetimi (Mutlak 1. Öncelik!)',
      value: 'PVR DÜŞÜK TUT · N₂O YASAK',
      detail: 'SpO₂ ≥ %95, EtCO₂ 30–35 mmHg, pH normal ve düşük-orta PEEP (0–5 cmH₂O) ileri pulmoner akımı korur',
      tone: 'rose',
    },
    {
      label: 'Kalp Hızı & Ritim',
      value: '75 – 95 atım/dk (Bradikardi Yok!)',
      detail: 'Yavaş HR diyastolik kaçak hacmini artırır; rTOF’ta VT ve atriyal flutter (IART) için pedler hazır olmalı',
      tone: 'sky',
    },
    {
      label: 'Ciddi PY & CMR Eşikleri (ESC ACHD)',
      value: 'PHT < 100 ms · PRF > %40',
      detail: 'Pulmoner arterde diyastolik ters akım; CMR’de RVEDVi ≥ 160 veya RVESVi ≥ 80 mL/m² müdahale eşiğidir',
      tone: 'indigo',
    },
    {
      label: 'Altta Yatan Fenotip',
      value: 'rTOF (Primer) vs Ağır PHT (Sekonder)',
      detail: 'rTOF’ta QRS ≥ 180 ms / ICD / 22q11.2 sorgula; sekonder PY’de esas risk pulmoner hipertansiyondur!',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    '“Sağ Kalbin Aort Yetmezliği” (Kronik RV Hacim Yükü & PVR Duyarlılığı): Pulmoner arterin diyastolik basıncı normalde düşük olduğundan izole primer PY (ör. rTOF sonrası) uzun yıllar asemptomatik tolere edilir. Ancak PVR yükseldiği anda (hipoksi, hiperkapni, asidoz, N₂O, aşırı PEEP) diyastolik pulmoner arter basıncı artar ve RV’ye geri kaçan regürjitan hacim katlanarak akut RV dilatasyonu ve düşük debi doğurur.',
    'İki Farklı Klinik Fenotip: (1) Onarılmış Fallot Tetralojisi (rTOF) / PS Valvüloplasti Sonrası Primer PY — yıllar süren serbest PY, progresif RV dilatasyonu, sekonder TY, sağ dal bloğu/QRS genişlemesi ve geç ventriküler aritmilere (VT/ani ölüm) yol açar. (2) Sekonder PY — ağır pulmoner hipertansiyonun pulmoner anülüsü genişletmesiyle oluşur (Graham Steell üfürümü) ve perioperatif riski tamamen altta yatan PHT belirler.',
    'Bradikardi İntoleransı: Tıpkı Aort Yetmezliğinde olduğu gibi yavaş kalp hızı diyastol süresini uzatarak pulmoner arterden RV’ye geri kaçan kan hacmini ve RV diyastolik gerilimini artırır; normal–hafif hızlı kalp hızı (75–95/dk) ileri atımı kolaylaştırır.',
    'Pozitif Basınçlı Ventilasyon Etkisi: Negatif basınçlı spontan solunum sağ kalbe venöz dönüşü ve ileri pulmoner akımı desteklerken, yüksek ortalama havayolu basıncı ve yüksek PEEP pulmoner damar direncini artırarak PY regürjitan fraksiyonunu doğrudan büyütür.',
  ],
  severityClassification: {
    title: 'Ekokardiyografi & Kardiyak MR (CMR) ile PY Şiddeti (ASE · ESC ACHD 2020)',
    rows: [
      {
        stage: 'Hafif – Orta PY',
        criteria: 'İnce/orta renkli Doppler jet · PHT > 100 ms · Pulmoner arterde diyastolik ters akım yok · Normal/hafif dilate RV · CMR PRF < %20–40',
        anestheticImplication:
          'İzole ise benign seyirlidir; eşlik eden PHT veya rezidüel konjenital lezyon yoksa standart yönetimle güvenle ilerlenir.',
      },
      {
        stage: 'Ciddi PY (Severe PR — Müdahale / Yüksek Risk Eşiği)',
        criteria:
          'Geniş diyastolik jet (> %50–65 RVOT genişliği) · Yoğun erken kesilen CW Doppler sinyali (PHT < 100 ms) · Ana/dal pulmoner arterlerde diyastolik akım tersine dönmesi · CMR PRF > %40 (Müdahale eşiği: RVEDVi ≥ 160 veya RVESVi ≥ 80 mL/m²)',
        anestheticImplication:
          'İleri RV dilatasyonu, gizli RV disfonksiyonu, sekonder TY ve (rTOF’ta) malign aritmi riski! Sıkı PVR kontrolü, bradikardiden kaçınma, dar sıvı dengesi ve elektif majör cerrahi öncesi ACHD değerlendirmesi gerekir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'PVR’yi Düşük Tutmak 1. Önceliktir (Hipoksi, Hiperkapni, Asidoz, N₂O ve Aşırı PEEP Yok!)',
      content:
        'Pulmoner arter direncindeki en küçük artış diyastolik geri kaçağı katlar. SpO₂ ≥ %95, normokapni/hafif hipokapni (EtCO₂ 30–35 mmHg), normal arteriyel pH, normotermi, derin analjezi, düşük-orta PEEP (0–5 cmH₂O) ve N₂O’suz anestezi temel kuraldır.',
    },
    {
      number: 2,
      title: 'Kalp Hızını Normal–Hafif Hızlı (75–95/dk) Tut; Bradikardiden (< 60/dk) Kaçın',
      content:
        'Yavaş kalp hızı diyastol süresini uzatarak pulmoner arterden sağ ventriküle regürjitan hacmi büyütür. Yüksek doz opioid, deksmedetomidin veya agresif β-bloker kaynaklı bradikardiden kaçınılmalı; sinüs ritmi korunmalıdır.',
    },
    {
      number: 3,
      title: 'Dar Övolemi Koru: Aşırı Sıvı Kronik Dilate RV’yi Aşırı Gerer (Sekonder TY & LV Sıkışması!)',
      content:
        'Kronik ciddi PY’de RV zaten hacim yüklü ve dilatedir. Kontrolsüz hızlı sıvı yüklemesi RV’yi daha da gererek triküspit yetmezliğini artırır ve interventriküler septumu sola iterek sol ventrikül doluşunu bozar; öte yandan hipovolemi de ileri debiyi düşürür.',
    },
    {
      number: 4,
      title: 'Onarılmış Fallot (rTOF) Hastasında QRS ≥ 180 ms, Aritmi ve ICD/CIED Protokolünü Hazırla',
      content:
        'Erişkin ciddi PY hastalarının çoğu çocuklukta TOF onarımı geçirmiştir. EKG’de QRS ≥ 180 ms ventriküler taşikardi (VT) ve ani ölüm için kritik risk göstergesidir; göğüste defibrilatör pedleri hazır olmalı, mevcut ICD/pacemaker cihazı ameliyat öncesi Kardiyoloji ile programlanmalıdır.',
    },
    {
      number: 5,
      title: 'Sistemik OAB’yi Koru (Noradrenalin / Vazopressin); PAC Termodilüsyon Hatasını Unutma',
      content:
        'Dilate ve disfonksiyone RV’nin koroner perfüzyonu için OAB ≥ 65 mmHg korunmalıdır (PVR’yi artırmayan Vazopressin veya düşük doz Noradrenalin idealdir). İleri PY’de PAC termodilüsyon kardiyak debi güvenilmezdir; biyoprotez veya transkateter pulmoner kapak (TPVR — Melody/Sapien) varsa PAC geçirilmesi kesinlikle kontrendikedir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR — Mutlak 1. Öncelik!)',
      direction: 'down',
      target: 'Mümkün Olduğunca Düşük (SpO₂ ≥ %95 · EtCO₂ 30–35 · pH normal · N₂O yok · PEEP 0–5)',
      rationale:
        'Düşük PVR diyastolik pulmoner arter basıncını düşürerek RV’ye geri kaçak hacmini en aza indirir.',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'up',
      target: '75 – 95 atım/dk (Bradikardi < 60/dk’dan kaçın!)',
      rationale:
        'Normal–hafif hızlı kalp hızı diyastol süresini kısaltarak regürjitan hacmi ve RV diyastolik aşırı doluşunu sınırlar.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi koru (rTOF’ta VT ve atriyal flutter’a karşı tetikte ol)',
      rationale:
        'rTOF cerrahi skarları re-entrant atriyal (IART) ve ventriküler taşiaritmilere (VT) yatkınlık yaratır.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'avoid_swing',
      target: 'Dar Övolemi (Aşırı yükleme = RV aşırı dilatasyonu + TY ↑ · Hipovolemi = Düşük Debi)',
      rationale:
        'Kronik hacim yüklü RV’ye aşırı sıvı verilmesi anüler TY’yi artırır ve septal kaymayla LV doluşunu bozar.',
    },
    {
      parameter: 'Ard Yük (SVR / OAB) & RV Kontraktilitesi',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg · Negatif İnotroplardan Kaçın (Vazopressin / Noradrenalin)',
      rationale:
        'RV koroner perfüzyonunu sürdürmek ve gizli RV sistolik disfonksiyonunun dekompansasyonunu önlemek için esastır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Pulmoner Vazodilatörler (Sekonder PHT Kaynaklı PY Varsa!)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; oral alınamıyorsa inhale/IV eşdeğer köprüleme planla',
        rationale: 'Ani kesilme rebound PHT, PY patlaması ve akut RV yetmezliği tetikler.',
      },
      {
        drugClass: 'Antiaritmikler & Kalp Yetersizliği İlaçları (rTOF’ta Amiodaron / Sotalol / β-Bloker)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (BRADİKARDİ İZLE!)',
        timing: 'Sabah dozunu al; ancak anestezi sırasında bradikardi (< 60/dk) ve QT uzaması (Sotalol/Amiodaron) açısından yakın izle',
        rationale: 'rTOF hastalarında malign ventriküler aritmi ve IART nüksünü önler.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023 / AHA)',
        action: 'individualize',
        actionLabel: 'PROTEZ / TPVR / YAMA / SİYANOTİKTE ZORUNLU',
        timing: 'İzole doğal PY’de önerilmez; ancak protez pulmoner kapak (Melody/Sapien TPVR dahil!), prostetik kondüit, geçirilmiş İE veya rezidüel şantlı yama bulunan rTOF hastalarında yüksek riskli dental işlemlerde ZORUNLUDUR!',
        rationale: 'Transkateter pulmoner kapaklar (özellikle Melody) yıllık endokardit riski taşıdığından profilaksi kritiktir.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basınçları',
        detail:
          'PVR’yi ve ortalama intrathorasik basıncı artırarak diyastolik pulmoner regürjitasyonu doğrudan büyütür ve RV ileri atımını baskılar.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük plato basıncı (< 25 cmH₂O) ve düşük-orta PEEP (0–5 cmH₂O); uygunsa spontan solunum / periferik blok.',
      },
      {
        agent: 'Belirgin Bradikardi Yapan İlaç Kombinasyonları (Yüksek Doz Deksmedetomidin, Remifentanil Bolusu, Agresif β-Bloker)',
        detail: 'Kalp hızını < 55–60/dk’ya düşürerek diyastolik kaçak süresini ve RV diyastolik hacim yükünü artırır.',
        alternative: 'Kalp hızını 75–95/dk bandında koruyan dengeli anestezi; semptomatik bradikardide düşük doz Atropin/Glikopirolat veya geçici pacing.',
      },
      {
        agent: 'Kontrolsüz Bol IV Sıvı Yüklemesi & Yüksek Doz Saf Fenilefrin',
        detail:
          'Aşırı sıvı kronik dilate RV’yi aşırı gerer; yüksek doz Fenilefrin ise hem refleks bradikardi hem PVR artışı yaparak PY’yi iki koldan kötüleştirebilir.',
        alternative: 'Hipotansiyonda PVR’yi artırmayan Vazopressin veya düşük-orta doz Noradrenalin; sıvıyı hedefe yönelik (100–200 mL boluslarla) titre et.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek MAC Volatil Ajanlar & Hızlı Propofol Bolusu',
        detail: 'RV kontraktilitesini ve sistemik OAB’yi baskılayabilir; Etomidat veya yavaş titre indüksiyon ile düşük-orta MAC volatil/TIVA daha güvenlidir.',
      },
      {
        agent: 'QT Uzatan Ajanlar (Ondansetron Yüksek Doz, Droperidol, Haloperidol — rTOF’ta!)',
        detail: 'Geniş QRS (≥ 180 ms) veya Sotalol/Amiodaron kullanan rTOF hastalarında ventriküler taşikardi / Torsades riskini artırabilir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon & İdame: Etomidat (veya yavaş titre Propofol) + Dengeli Opioid + Roküronyum/Sugammadeks · O₂/Hava ile Sevofluran/TIVA',
        detail: 'RV kontraktilitesini, OAB’yi ve 75–95/dk kalp hızı bandını korur.',
      },
      {
        agent: 'Vazopressör & İnotrop: Vazopressin (0,01–0,04 Ü/dk) · Noradrenalin · RV Yetmezliğinde Dobutamin / Milrinon + İnhale iNO',
        detail: 'PVR/SVR oranını düşürerek hem RV koroner perfüzyonunu korur hem pulmoner regürjitan fraksiyonu azaltır.',
      },
      {
        agent: 'Uygun Cerrahide Periferik Sinir Bloğu (Spontan Solunumu Korur!)',
        detail: 'Pozitif basınçlı ventilasyonun RV ard yüküne olumsuz etkisinden tamamen kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ciddi Semptomatik PY veya Asemptomatik Ciddi PY + İleri RV Dilatasyonu/Disfonksiyonu (CMR: RVEDVi ≥ 160 veya RVESVi ≥ 80 mL/m² · İlerleyici TY · QRS ≥ 180 ms)',
      decision: 'defer',
      decisionLabel: 'ACHD / KALP TAKIMI — ÖNCE PULMONER KAPAK REPLASMANI (PVR / TPVR) DEĞERLENDİR',
      detail:
        'ESC ACHD 2020 & AHA/ACC ACHD 2018: Elektif orta-yüksek riskli non-kardiyak cerrahi öncesi cerrahi veya transkateter pulmoner kapak replasmanı (PVR / TPVR) ve (rTOF’ta) aritmi/ICD değerlendirmesi Kalp Takımı ile yapılmalıdır.',
    },
    {
      condition: 'Ağır Pulmoner Hipertansiyona Bağlı Sekonder PY + Dekompanse RV Yetmezliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE PHT & RV OPTİMİZASYONU',
      detail: 'Sekonder PY’de perioperatif mortaliteyi altta yatan PHT ve RV yetmezliği belirler; elektif cerrahi öncesi tam kardiyopulmoner optimizasyon gerekir.',
    },
    {
      condition: 'Hafif–Orta PY veya Kompanse Ciddi PY (Korunmuş RV Fonksiyonu, Semptom/Aritmi Yok)',
      decision: 'proceed',
      decisionLabel: 'PVR & HIZ KONTROLÜYLE İLERLENEBİLİR',
      detail: 'Düşük PVR, bradikardiden kaçınma (HR 75–95/dk) ve dar sıvı dengesiyle non-kardiyak cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efor intoleransı, çarpıntı/senkop (rTOF’ta VT veya IART alarmı!), periferik ödem/asit (sağ kalp yetmezliği) ve geçirilmiş tüm konjenital kalp ameliyatları/kateter girişimleri (transanüler yama, Blalock-Taussig şantı, TPVR, ICD/pacemaker!) ayrıntılı belgelenmelidir.',
        '22q11.2 (DiGeorge) Sendromu & BT Şantı Kontrolü: rTOF hastalarının ~%15’inde 22q11.2 delesyonu bulunur (hipokalsemi, yarık damak/zor havayolu, immün yetmezlik → ışınlanmış kan ürünü gerekebilir!). Klasik Blalock-Taussig (BT) şantı öyküsü varsa ipsilateral kolda tansiyon/arteriyel hat YALANCI DÜŞÜK ölçer → kontralateral kol kullan!',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE) + (Varsa) Güncel Kardiyak MR (CMR): PY şiddeti (PHT < 100 ms, diyastolik ters akım), RV hacimleri (RVEDVi/RVESVi) ve RV EF, eşlik eden rezidüel PS/VSD/TY, aort kökü dilatasyonu (rTOF’ta sıktır!) ve tahmini SPAP.',
        '12-Derivasyonlu EKG: Sağ dal bloğu (RBBB) ve **QRS süresi** (< 180 ms vs ≥ 180 ms!), PR/QT aralığı ve bazal ritim (sinüs vs atriyal flutter/AF).',
        'Laboratuvar: Kreatinin/eGFR, KCFT/INR (ileri RV konjesyonu varsa), serum K⁺/Mg²⁺/Ca²⁺ (aritmi önleme ve 22q11.2 hipokalsemisi!).',
      ],
      optimizationAndConsults: [
        'ICD/Pacemaker varsa pre-op cihaz sorgusu ve intra-op koter/mıknatıs planı Kardiyoloji ile netleştirilir; yüksek riskli olgularda post-op telemetrili HDU/YBÜ planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat veya yavaş titre indüksiyon, N₂O’suz Sevofluran/TIVA, Sugammadeks ile tam NMB geri dönüşü. Bradikardi yapan yüksek doz deksmedetomidin/remifentanil boluslarından kaçınılır.',
        'Rejyonal Anestezi: Periferik sinir blokları spontan solunumu koruyarak PVR ve venöz dönüşü en ideal düzeyde tutar; nöraksiyel blokta ani SVR düşüşü ve bradikardi (yüksek blok!) önlenmelidir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + Ciddi PY / RV disfonksiyonu / orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter (geçirilmiş klasik BT şantı olan kol DEĞİL, karşı kol!) + rTOF/QRS ≥ 180 ms hastalarında göğüste hazır defibrilatör pedleri.',
        'Majör cerrahide RV hacmi, septal hareket ve TY değerlendirmesi için TEE altın standarttır. *İleri PY’de PAC termodilüsyon debi hatalıdır; biyoprotez veya TPVR (Melody/Sapien) kapaktan PAC geçirilmez!*',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Vazopressin/Noradrenalin ve (bradikardi için) Atropin/Glikopirolat hazır olmalıdır.',
        'Cerrahi boyunca SpO₂ ≥ %95, EtCO₂ 30–35 mmHg, pH normal, HR 75–95/dk, OAB ≥ 65 mmHg ve dar övolemi korunur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon (RV & PY Dostu): Spontan solunum uygunsa tercih edilir; IPPV gerekiyorsa düşük tidal volüm (6–8 mL/kg), düşük plato basıncı, düşük-orta PEEP (0–5 cmH₂O) ve normokapni/hafif hipokapni ile PVR en düşük düzeyde tutulur.',
        'Laparoskopi: Yüksek CO₂ pnömoperitonyumu hem hiperkapni hem intrathorasik basınç artışı ile PVR’yi ve PY kaçağını artırır — düşük insuflasyon basıncı (≤ 10–12 mmHg) ve sık arteriyel PaCO₂ takibi gerekir.',
        'Sıvı Yönetimi: Aşırı sıvı yüklemeden kaçın; kanama ve kayıpları küçük boluslarla (100–200 mL) hedefe yönelik yerine koy.',
      ],
      emergenceAndExtubation: [
        'Hipoventilasyon/hiperkapni, hipoksemi, ajitasyon ve üşüme/titreme PVR’yi fırlatacağından tam NMB geri dönüşü (TOF ≥ 0,90), normotermi ve etkin analjezi ile sakin ekstübasyon sağlanır — spontan solunuma dönüş PY hemodinamisini hemen rahatlatır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi PY, RV disfonksiyonu, ağır PHT veya rTOF + QRS ≥ 180 ms hastaları post-op ilk 24 saat telemetrili HDU/YBÜ’de aritmi (VT/IART), oksijenasyon ve sıvı dengesi açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (rejiyonal blok + parasetamol + titre opioid) ile hem ağrı/sempatik PVR artışı hem aşırı opioid kaynaklı solunum depresyonu/hiperkapni önlenir; ileri RV konjesyonu varsa NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'ICD/pacemaker intra-op yeniden programlandıysa PACU’da mutlaka eski ayarlarına döndürülür ve kontrol edilir; kronik antiaritmik ve (varsa) PHT ilaçları aksatılmadan sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pr-rtof-cmr-tpvr-pearls',
      title: 'Onarılmış Fallot (rTOF), QRS ≥ 180 ms Alarmı, BT Şantı & TPVR Kuralları',
      badge: 'ACHD & Yatak Başı İncileri',
      tone: 'indigo',
      items: [
        'rTOF’ta QRS ≥ 180 ms & Aritmi Riski: Çocuklukta Fallot Tetralojisi onarımı geçirmiş erişkinlerde serbest PY nedeniyle RV yıllar içinde genişler; EKG’de RBBB ile birlikte QRS ≥ 180 ms olması malign ventriküler taşikardi (VT) ve ani ölümün en güçlü klinik göstergesidir → göğüste defibrilatör pedleri hazır bulundurulmalı, mevcut ICD’nin perioperatif koter yönetimi planlanmalıdır.',
        'Klasik Blalock-Taussig (BT) Şantı & 22q11.2 (DiGeorge) Kontrolü: Çocuklukta klasik BT şantı (subklavyen-pulmoner anastomoz) uygulanmış kolda nabız/tansiyon ve arteriyel kan basıncı YALANCI DÜŞÜK çıkar → mutlaka karşı kolu kullan! 22q11.2 eşlik ediyorsa hipokalsemi, zor havayolu ve ışınlanmış kan ürünü gereksinimini unutma.',
        'TPVR (Melody / Sapien) & PAC Yasağı: Transkateter veya cerrahi biyoprotez pulmoner kapak takılmış hastalarda (1) yüksek riskli dental işlemlerde endokardit profilaksisi ZORUNLUDUR (ESC 2023), (2) kapak üzerinden PAC (Swan-Ganz) geçirilmesi kesinlikle kontrendikedir; doğal ciddi PY’de de termodilüsyon debi ölçümü geri kaçak nedeniyle hatalıdır!',
      ],
    },
  ],
  quickChecklist: [
    'Altta yatan PY fenotipi netleştirildi: rTOF/konjenital (primer) vs ağır PHT (sekonder) + TTE/CMR (PHT < 100 ms, PRF > %40, RVEDVi/RVESVi).',
    'rTOF varsa EKG QRS süresi (≥ 180 ms?), ICD/pacemaker programı, klasik BT şantı (doğru kol seçimi!) ve 22q11.2 (Ca²⁺/havayolu) kontrol edildi.',
    'Protez/TPVR kapak veya geçirilmiş İE varsa endokardit profilaksisi ve PAC yasağı not edildi.',
    'N₂O, yüksek PEEP, bradikardi yapan yüksek doz ajanlar ve kontrolsüz bol sıvı yüklemesi plandan çıkarıldı.',
    'Pre-indüksiyon arteriyel hat, rTOF’ta göğüste hazır defibrilatör pedleri, Vazopressin/Noradrenalin ve Atropin hazır.',
    'RV-koruyucu ventilasyon (SpO₂ ≥ %95, EtCO₂ 30–35, PEEP 0–5), HR 75–95/dk hedefi ve post-op telemetri/HDU izlemi planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon (rTOF VT / IART)', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Dobutamin Protokolü', href: '#tedavi=dobutamine', badge: 'İlaç' },
    { label: 'Triküspit Yetmezliği (Akut RV & PVR Krizi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
    { label: 'Pulmoner Stenoz (Karşılaştırma)', href: '#arac=comorbidities&sub=pulmonic-stenosis', badge: 'Komorbidite' },
    { label: 'Aort Yetmezliği (Sol Kalpteki Aynası)', href: '#arac=comorbidities&sub=aortic-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'Onarılmış Fallot (rTOF) sonrası ciddi PY’de CMR eşikleri (RVEDVi ≥ 160, RVESVi ≥ 80 mL/m², PRF > %40), QRS ≥ 180 ms aritmi riski ve PVR/TPVR endikasyonları.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'Erişkin konjenital kalp hastalığında pulmoner yetmezlik, ICD/aritmi değerlendirmesi ve perioperatif risk stratifikasyonu.',
    },
    {
      type: 'guideline',
      citation:
        'Zoghbi WA, Adams D, Bonow RO, et al. Recommendations for Noninvasive Evaluation of Native Valvular Regurgitation (ASE). J Am Soc Echocardiogr. 2017;30(4):303–371 & Delgado V, et al. 2023 ESC Endocarditis Guidelines.',
      note: 'Ciddi PY ekokardiyografik eşikleri (PHT < 100 ms, diyastolik pulmoner arter ters akımı) ve TPVR/protez kapakta endokardit profilaksisi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease & Congenital Heart Disease & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'PVR yönetimi, bradikardiden kaçınma, pozitif basınçlı ventilasyon etkisi, BT şantı arteriyel hat kuralı ve PAC termodilüsyon hatası.',
    },
  ],
};
