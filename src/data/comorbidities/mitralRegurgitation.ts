import { ComorbidityDefinition } from '../../types/comorbidities';

export const mitralRegurgitation: ComorbidityDefinition = {
  id: 'mitral-regurgitation',
  name: 'Mitral Yetmezlik (Mitral Regürjitasyon — MY / MR)',
  englishName: 'Mitral Regurgitation (MR) — Primary, Secondary & Acute Perioperative Management',
  shortCode: 'MY / MR',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'MY',
    'MR',
    'Mitral Yetmezlik',
    'Mitral Yetersizlik',
    'Mitral Regürjitasyon',
    'Mitral Regurgitation',
    'Mitral Valve Prolapse',
    'MVP',
    'TEER',
    'MitraClip',
    'COAPT',
    'Papiller Kas Rüptürü',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'SVR Düşük · Forward!', tone: 'teal' },
    { label: 'HR 80–100 (İskemikse 70–90)', tone: 'sky' },
    { label: 'Primer MY: EF ≤ %60 = Disfonksiyon!', tone: 'amber' },
    { label: 'Akut MY’de IABP FAYDALI', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC/ESAIC 2022 · AHA/ACC 2024 · ESC/EACTS 2025 · COAPT',
  summary:
    'Mitral yetmezlikte sistol sırasında sol ventrikül hacminin bir kısmı düşük dirençli sol atriyuma geri kaçar. Hemodinamik yönetimin ana ekseni “Forward & Low SVR” (ard yükü düşük-normal tutarak ileri akımı kolaylaştırmak, bradikardiden kaçınmak, PVR’yi düşük tutmak ve LV’yi aşırı dilate edecek sıvı yüklemesinden sakınmak) ve Primer (kapak hastalığı) ile Sekonder (ventrikül/iskemi hastalığı) MY arasındaki kritik farkı gözetmektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI',
    message:
      '1) Ani SVR YÜKSELMESİ (hipertansiyon, ağrı, yüksek doz saf Fenilefrin bolusu) ve AŞIRI SIVI YÜKLEMESİ (LV dilatasyonu → mitral anülüs genişlemesi!) regürjitan fraksiyonu anında büyüterek akut flash pulmoner ödem ve düşük debiye yol açar! 2) Primer MY’de LVEF yalancı yüksektir — LVEF ≤ %60 veya LVESD ≥ 40 mm şimdiden gizli sol ventrikül disfonksiyonudur! 3) Akut ciddi MY’de (papiller kas rüptürü/endokardit) Aort Yetmezliğinin aksine IABP HAYAT KURTARICI KÖPRÜDÜR!',
  },
  cockpitHighlights: [
    {
      label: 'Ard Yük (SVR — 1. Öncelik)',
      value: 'Düşük – Normal (Forward!)',
      detail: 'SVR arttıkça kan aort yerine düşük dirençli sol atriyuma kaçar; hipertansiyondan kesinlikle kaçın',
      tone: 'teal',
    },
    {
      label: 'Kalp Hızı & Ön Yük',
      value: 'HR 80–100 · Övolemi (Aşırı Yükleme!)',
      detail: 'Bradikardi LV’yi genişletip MY’yi artırır; iskemik sekonder MY’de ise aşırı taşikardiden (>90) kaçın',
      tone: 'sky',
    },
    {
      label: 'PVR & Sağ Ventrikül',
      value: 'PVR DÜŞÜK TUT (N₂O Kullanma)',
      detail: 'Kronik MY pulmoner HT ve RV yükü oluşturur; hipoksi, hiperkapni, asidoz ve yüksek PEEP’ten kaçın',
      tone: 'amber',
    },
    {
      label: 'Erteleme & LVEF Tuzağı',
      value: 'Primer: EF ≤ %60 / LVESD ≥ 40 mm',
      detail: 'Semptomatik ciddi primer/sekonder MY veya LV disfonksiyonunda elektif cerrahi öncesi tamir/TEER değerlendirilir',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Ard Yük (SVR) Bağımlı İki Yönlü Boşalma: Sol ventrikül sistolde iki paralel yola boşalır: yüksek dirençli aort (ileri akım) ve düşük basınçlı sol atriyum (regürjitan akım). SVR yükseldikçe aortik çıkış zorlaşır ve sol atriyuma kaçan regürjitan fraksiyon hızla artar; aksine SVR’nin kontrollü düşürülmesi ileri atım hacmini artırır ve LAP’ı azaltır.',
    'LVEF “Yalancı Normallik” Tuzağı (Primer MY): Sol ventrikül düşük dirençli sol atriyuma kolayca boşaldığı için ölçülen LVEF gerçek miyokard kontraktilitesini olduğundan yüksek gösterir. Bu nedenle ciddi primer MY’de LVEF ≤ %60 (veya LVESD ≥ 40 mm) normal değil, ilerlemiş gizli LV sistolik disfonksiyonudur!',
    'Primer vs. Sekonder (Fonksiyonel) MY & Dinamik Anestezi Tuzağı: Primer MY’de sorun kapaktadır (MVP, flail/korda rüptürü, romatizmal). Sekonder MY’de kapak yapısal olarak normaldir; dilate/iskemik LV papiller kasları çekerek (tethering) ve anülüsü genişleterek kaçak oluşturur. Sekonder MY son derece DİNAMİKTİR — genel anestezinin vazodilatör etkisi altında TEE’de yapay olarak hafif görünür, ancak uyanmada hipertansiyon, miyokard iskemisi veya sıvı yüklenmesinde aniden 4+ ağır MY ve flash pulmoner ödeme dönebilir!',
    'Akut Ciddi MY (Cerrahi Acil!): Akut MI sonrası papiller kas rüptürü, korda kopması veya endokarditte küçük, kompliyansı düşük sol atriyuma ani yüksek basınçlı sistolik kaçış olur → pulmoner arter kama trasesinde “dev V dalgaları”, ani fulminan pulmoner ödem ve kardiyojenik şok gelişir.',
  ],
  severityClassification: {
    title: 'Mitral Yetmezlik Tipleri, Ciddiyet Kriterleri ve Perioperatif Karar (ESC 2022 · ESC/EACTS 2025)',
    rows: [
      {
        stage: 'Hafif – Orta Kronik MY',
        criteria: 'VC < 0,7 cm · EROA < 0,40 cm² · Regürjitan hacim < 60 mL · RF < %50',
        anestheticImplication: 'LV fonksiyonu korunmuşsa perioperatif risk düşüktür; elektif cerrahi ertelenmez.',
      },
      {
        stage: 'Ciddi Primer MY (Organik: MVP / Flail / Romatizmal)',
        criteria: 'VC ≥ 0,7 cm · EROA ≥ 0,40 cm² · Reg. hacim ≥ 60 mL · RF ≥ %50 · Pulmoner vende sistolik ters akım',
        anestheticImplication: 'Asemptomatik + LVEF > %60 & LVESD < 40 mm ise düşük-orta riskli cerrahi yapılabilir. Semptomatik veya LVEF ≤ %60 / LVESD ≥ 40 mm ise elektif orta-yüksek riskli cerrahi öncesi kapak tamiri/TEER değerlendirilir.',
      },
      {
        stage: 'Ciddi Sekonder (Fonksiyonel / İskemik) MY',
        criteria: 'EROA ≥ 0,40 cm² (eliptik orifiste ≥ 0,30 cm²) · Reg. hacim ≥ 60 mL (düşük akımda ≥ 45 mL) · RF ≥ %50 + LV/LA dilatasyonu',
        anestheticImplication: 'Altta yatan KKY/iskemi (GDMT ± CRT) optimize edilir; GDMT’ye rağmen semptomatikse elektif cerrahi öncesi m-TEER (MitraClip — COAPT kriterleri) değerlendirilir.',
      },
      {
        stage: 'Akut Ciddi MY (Papiller Kas / Korda Rüptürü · Endokardit)',
        criteria: 'Ani fulminan pulmoner ödem, kardiyojenik şok, dev V dalgaları (üfürüm kısa/sessiz bile olabilir!)',
        anestheticImplication: 'Non-kardiyak elektif cerrahi KESİN ERTELENİR; IV vazodilatör (SNP) + inotrop + IABP köprüsü ile acil kardiyak kapak cerrahisi gerekir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1. Öncelik Ard Yük (SVR) Kontrolü: “Forward Flow” İçin Ani Hipertansiyondan ve Yüksek SVR’den Kaçın',
      content:
        'Laringoskopi, cerrahi insizyon, turnike ağrısı veya aşırı vazokonstriktör (Fenilefrin bolusu) ile SVR yükseldiğinde regürjitan hacim anında artar ve ileri kalp debisi çöker. Derin analjezi ve gerektiğinde kısa etkili arteriyoler vazodilatörle (Nikardipin / Nitroprussid) SVR’yi düşük-normal tut.',
    },
    {
      number: 2,
      title: 'Kalp Hızını Etiyolojiye Göre Ayarla: Kronik Primer MY’de 80–100/dk · İskemik Sekonder MY’de 70–90/dk',
      content:
        'Bradikardi (< 65/dk) diyastol süresini ve LV diyastol sonu hacmini artırarak mitral anülüsü gerer ve regürjitasyonu büyütür. Ancak iskemik sekonder MY’de aşırı taşikardi (> 95–100/dk) miyokard iskemisini tetikleyip papiller kas disfonksiyonunu kötüleştirebileceğinden orta-hızlı (70–90/dk) dengeli bant seçilir.',
    },
    {
      number: 3,
      title: 'Sıvı Yönetiminde Aşırı Yüklemeden Kaçın (LV Dilatasyonu = Mitral Anülüs Genişlemesi = Daha Fazla MY!)',
      content:
        'Aşırı sıvı yüklemesi yalnızca pulmoner ödeme yol açmakla kalmaz; sol ventrikülü ve mitral anülüsü mekanik olarak genişleterek regürjitan orifisi (EROA) fiziksel olarak büyütür! Övolemik kal, küçük kontrollü boluslarla titre et.',
    },
    {
      number: 4,
      title: 'PVR’yi Düşük Tut; Hipoksi, Hiperkapni, Asidoz ve N₂O’dan Kaçın',
      content:
        'Ciddi kronik MY sıklıkla pulmoner hipertansiyon ve sağ ventrikül yüklenmesiyle birliktedir. Yeterli oksijenasyon, normokapni, normotermi ve N₂O’suz dengeli anestezi RV yetmezliğini önler.',
    },
    {
      number: 5,
      title: 'Kronik Kompanse MY’de Nöraksiyel Anestezi Genellikle İyi Tolere Edilir (Bradikardi Önlenerek)',
      content:
        'Kontrollü sempatik blokajla sağlanan ılımlı SVR azalması ileri atım hacmini iyileştirir. Ancak yüksek blok kaynaklı bradikardiye, hipovolemiye ve (AF nedeniyle antikoagülan kullanılıyorsa!) ASRA 2025 antitrombotik sürelerine mutlaka dikkat edilmelidir.',
    },
    {
      number: 6,
      title: 'Akut Ciddi MY’de Şok Yönetimi: İnodilatör + Arteriyel Vazodilatör + Hayat Kurtarıcı IABP!',
      content:
        'Aort yetmezliğinin tam aksine, akut ciddi MY’de İntra-Aortik Balon Pompası (IABP) sistolik ard yükü düşürerek regürjitan fraksiyonu azaltır, koroner perfüzyonu artırır ve acil kapak cerrahisine kadar en güçlü mekanik köprüdür.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik Vasküler Direnç (SVR — 1. Öncelik)',
      direction: 'down',
      target: 'Düşük – Normal (OAB ≥ 65 mmHg korunarak yüksek SVR’den kaçın)',
      rationale:
        'SVR düşürülmesi aortik ileri akımı artırır ve düşük dirençli sol atriyuma kaçan regürjitan hacmi doğrudan azaltır.',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'up',
      target: '80 – 100 atım/dk (İskemik sekonder MY’de 70 – 90/dk)',
      rationale:
        'Bradikardi LV aşırı doluşu ve anüler dilatasyonla MY’yi artırır; iskemik zeminde ise aşırı taşikardiden kaçınılır.',
    },
    {
      parameter: 'Ön Yük (Preload / Volüm)',
      direction: 'stable',
      target: 'Övolemi (Aşırı sıvı yükünden kesinlikle kaçın!)',
      rationale:
        'Aşırı ön yük LV’yi genişletip mitral anülüsü açarak regürjitasyonu ve pulmoner konjesyonu hızla büyütür.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Korunmalı / İnodilatör Desteği (Dobutamin / Milrinon)',
      rationale:
        'Primer MY’de LVEF ≤ %60 bile gizli kontraktilite kaybıdır; inodilatörler hem kontraktiliteyi destekler hem SVR/PVR’yi düşürür.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (SpO₂ ≥ %95 · Normokapni · pH normal · N₂O yok)',
      rationale:
        'Yüksek LAP’a ikincil pulmoner HT ve sağ ventrikül disfonksiyonunu tetikleyen PVR sıçramalarını önler.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'KKY / GDMT İlaçları (ACEi/ARB/ARNI, β-Bloker, MRA — Sekonder MY’de)',
        action: 'individualize',
        actionLabel: 'β-BLOKER DEVAM · ACEi/ARB BİREYSELLEŞTİR',
        timing: 'β-bloker devam; KKY/düşük EF’de ACEi/ARB/ARNI genellikle sürdürülür (ancak indüksiyon hipotansiyonuna hazırlıklı ol)',
        rationale: 'Sekonder MY’de ventriküler ard yük ve nörohormonal kontrolün bozulmaması esastır.',
      },
      {
        drugClass: 'SGLT2 İnhibitörleri (KKY/DM nedeniyle alınıyorsa)',
        action: 'hold',
        actionLabel: '3–4 GÜN ÖNCE KES',
        timing: 'Empagliflozin/Dapagliflozin 3 gün · Ertugliflozin 4 gün önce kes (AHA/ACC 2024)',
        rationale: 'Perioperatif öglisemik DKA (eDKA) riskini önler.',
      },
      {
        drugClass: 'Antikoagülanlar (Eşlik eden AF varsa — DOAC veya Varfarin)',
        action: 'individualize',
        actionLabel: 'ASRA 2025 / PAUSE SÜRELERİNE UY',
        timing: 'Cerrahi kanama riski ve nöraksiyel blok planına göre kesme/yeniden başlama planla',
        rationale: 'Dejeneratif/sekonder MY+AF’de DOAC’lar kullanılabilir (romatizmal MS’den farklı olarak!).',
      },
    ],
    avoid: [
      {
        agent: 'Yüksek Doz Saf α₁-Agonistler (Fenilefrin tekrarlayan bolusları)',
        detail:
          'SVR’yi aniden yükseltir ve refleks bradikardi yapar → hem ard yük artışı hem LV genişlemesiyle regürjitan fraksiyonu ve pulmoner ödemi hızla artırır.',
        alternative: 'Efedrin (hafif hipotansiyonda), Dobutamin / Milrinon (inodilatör) veya düşük doz Adrenalin / Noradrenalin (Dobutamin eşliğinde).',
      },
      {
        agent: 'Bradikardi Yapıcı Ajanlar & Azot Protoksit (N₂O)',
        detail:
          'Ağır bradikardi LV diyastolik hacmini ve MY’yi büyütür; N₂O ise PVR’yi yükselterek eşlik eden pulmoner HT/RV yükünü ağırlaştırır.',
        alternative: 'O₂/Hava + Sevofluran/İzofluran; bradikardide erken Glikopirolat/Atropin veya Efedrin.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Propofol Bolusu & Derin Volatil Anestezi (Düşük EF / Gizli LV Disfonksiyonunda)',
        detail:
          'Primer MY’de EF %55–60 bile gizli sistolik zayıflık olabileceğinden negatif inotropik ajanlar yavaş titre edilmeli; düşük EF’de Etomidat/opioid indüksiyonu tercih edilmelidir.',
      },
      {
        agent: 'Mitral Kapak Prolapsusu (MVP) + Küçük Hiperdinamik LV + SAM (Özel İstisna!)',
        detail:
          'Ciddi kronik MY’den farklı olarak, hafif MVP veya obstrüktif HKMP’ye bağlı SAM (sistolik anterior hareket) kaynaklı MY’de hipovolemi ve taşikardi kaçağı ARTIRIR — bu özel fenotipte (SAM) tam tersi olarak ön yük doldurulur, hız yavaşlatılır ve Fenilefrin verilir!',
      },
    ],
    preferred: [
      {
        agent: 'İnhalasyon İdamesi: İzofluran / Sevofluran (ılımlı SVR düşüşü + HR korunumu)',
        detail: 'Ard yükü hafif azaltarak ileri atım hacmini destekler (yüksek MAC miyokard depresyonundan kaçınılarak).',
      },
      {
        agent: 'İnodilatör Desteği: Dobutamin (2–10 mcg/kg/dk) veya Milrinon (0,25–0,5 mcg/kg/dk — güçlü PVR + SVR düşüşü!)',
        detail:
          'Hem LV/RV kontraktilitesini artırır hem de SVR ve PVR’yi düşürerek regürjitan fraksiyonu en fizyolojik biçimde azaltır (gerekirse düşük doz Noradrenalin ile OAB ≥ 65 tutulur).',
      },
      {
        agent: 'Akut Hipertansiyon / Yüksek SVR: Nikardipin, Sodyum Nitroprussid veya Nitrogliserin',
        detail: 'Özellikle akut MY veya iskemik MY atağında ard yükü hızla azaltarak pulmoner ödemi geriletir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Ciddi Mitral Yetmezlik (Papiller Kas / Korda Rüptürü · İnfektif Endokardit)',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ACİL KARDİYAK CERRAHİ',
      detail: 'Non-kardiyak elektif işlemler ertelenir; vazodilatör + inotrop + IABP köprüsüyle acil mitral cerrahi planlanır.',
    },
    {
      condition: 'Semptomatik Ciddi Primer MY VEYA Asemptomatik Ciddi Primer MY + LV Disfonksiyonu (LVEF ≤ %60 veya LVESD ≥ 40 mm)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE TAMİR / TEER DEĞERLENDİR',
      detail:
        'ESC 2022 (Class IIa) & AHA/ACC 2024: Zaman elveriyorsa orta-yüksek riskli elektif non-kardiyak cerrahi öncesi cerrahi mitral tamir (veya yüksek cerrahi riskte m-TEER) değerlendirilir.',
    },
    {
      condition: 'Ciddi Sekonder MY + Optimal GDMT (± CRT)’ye Rağmen Devam Eden Semptomlar',
      decision: 'defer',
      decisionLabel: 'KALP TAKIMI · ÖNCE GDMT / m-TEER (COAPT) DEĞERLENDİR',
      detail:
        'ESC 2022 (Class IIa): Önce KKY medikal tedavisi optimize edilir; uygun COAPT anatomisi varsa elektif majör cerrahi öncesi m-TEER (MitraClip) değerlendirilir.',
    },
    {
      condition: 'Asemptomatik Ciddi Primer MY + Korunmuş LV (LVEF > %60, LVESD < 40 mm, SPAP < 50 mmHg)',
      decision: 'proceed',
      decisionLabel: 'YAKIN İZLEMLE İLERLENEBİLİR',
      detail: 'Düşük-orta riskli cerrahi düşük SVR, normovolemi ve dikkatli monitörizasyonla güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Primer (MVP, romatizmal, endokardit) vs Sekonder (iskemik KAH, dilate KMP, kronik AF atriyal fonksiyonel MY) etiyoloji ayrımı mutlaka yapılmalıdır.',
        'Efor dispnesi, ortopne, PND, çarpıntı/AF ve anjina (iskemik MY tetikleyicisi!) sorgulanmalıdır.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE — son 12 ay içinde): MY etiyolojisi, VC/EROA/RF, LVEF (≤ %60 tuzağı!), LVESD (≥ 40 mm!), LA boyutu, SPAP ve RV fonksiyonu.',
        '12-Derivasyonlu EKG (AF, LVH, geçirilmiş MI/iskemi — sekonder MY’de kritik!), BNP/NT-proBNP, Böbrek Fonksiyonları ve Elektrolitler (K⁺/Mg²⁺).',
      ],
      optimizationAndConsults: [
        'Sekonder MY’de cerrahi öncesi KKY medikal tedavisinin (GDMT) ve volüm dengesinin (kuru ağırlık!) optimize edilmesi perioperatif pulmoner ödemi dramatik azaltır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Sevofluran/İzofluran dengeli anestezi (düşük-orta MAC, N₂O yok) veya düşük EF’de Etomidat + opioid bazlı indüksiyon.',
        'Rejyonal Anestezi: Kronik kompanse MY’de (antitrombotik güvenlik uygunsa) periferik sinir blokları ve bradikardiden kaçınılarak uygulanan epidural/spinal anestezi genellikle iyi tolere edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5: iskemik sekonder MY’de ST takibi şart!) + Ciddi MY, düşük EF veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'Ağır MY / düşük EF / majör sıvı şiftli vakalarda SVK (inodilatör/vazodilatör hattı) ve TEE (MY şiddetinin dinamik değişimi, LV doluluğu, SAM dışlanması ve RV fonksiyonu!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Dobutamin (veya Milrinon), Efedrin, Nikardipin/Nitroprussid ve düşük doz Noradrenalin hazır bulundurulmalıdır.',
        'Laringoskopi ve cerrahi uyaran sırasında SVR sıçramasını derin analjezi + gerekirse kısa etkili vazodilatörle önle; HR 80–100/dk (iskemik MY’de 70–90/dk), OAB ≥ 65 mmHg, normokapni ve övolemi koru.',
      ],
      ventilationFluidPosition: [
        'Pozitif basınçlı ventilasyonun ılımlı intratorasik basınç artışı sol ventrikül transmural ard yükünü hafifçe azaltarak MY’de fayda sağlayabilir; ancak aşırı PEEP PVR’yi artırıp RV’yi zorlayabileceğinden dengeli (5–8 cmH₂O) tutulmalıdır.',
        'Dik Trendelenburg veya hızlı sıvı bolusları LV dilatasyonu ve MY artışına yol açabilir — sıvıyı küçük boluslarla titre et.',
      ],
      emergenceAndExtubation: [
        'Uyandırmada ağrı, soğuk titreme ve hipertansiyon (SVR ↑↑) genel anestezi altında hafif görünen sekonder MY’yi saniyeler içinde 4+ ağır MY’ye ve flash pulmoner ödeme çevirebilir! Etkin analjezi, normotermi ve gerekirse IV Nitrogliserin/Nikardipin desteğiyle yumuşak ekstübasyon şarttır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi MY + LV disfonksiyonu (primer EF ≤ %60 veya sekonder düşük EF) hastaları post-op ilk 24–48 saat telemetrili HDU/YBÜ’de sıvı dengesi ve solunum takibiyle izlenmelidir.',
        'İskemik sekonder MY hastalarında post-op 24 & 48. saat seri hs-cTn (MINS sürveyansı) önerilir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal/rejyonal analjezi (SVR sıçramasını önler); KKY/volüm tutulumu riski nedeniyle NSAİİ’lerden kaçının.',
      ],
      delayedComplicationsAndResumeMeds: [
        'GDMT / arteriyoler vazodilatörler ve (AF varsa) antikoagülasyon hemodinamik stabilite ve hemostaz sağlanınca gecikmeden yeniden başlatılmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mr-coapt-and-iabp-pearl',
      title: 'COAPT (m-TEER) Kanıtı & Akut MY’de IABP Farkı',
      badge: 'Klinik İnci & Kanıt',
      tone: 'indigo',
      items: [
        'COAPT RKÇ (Stone et al., NEJM 2018; n=614): Optimal GDMT’ye rağmen semptomatik kalan seçilmiş ciddi sekonder MY + KKY hastalarında transkateter uçtan-uca tamir (m-TEER / MitraClip), tek başına medikal tedaviye kıyasla 2 yıllık KKY yatışlarını (%35,8 vs %67,9/hasta-yılı; HR 0,53) ve tüm nedenlere bağlı mortaliteyi (%29,1 vs %46,1) dramatik şekilde azaltmıştır.',
        'Akut MY vs. Akut AY — IABP Kuralı: Aort Yetmezliğinde IABP kesin kontrendike iken, Akut Ciddi Mitral Yetmezlikte (özellikle akut MI sonrası papiller kas rüptüründe) IABP sistolik ard yükü azaltarak sol atriyuma kaçan hacmi düşürür, ileri debiyi ve koroner perfüzyonu artırır → acil kapak cerrahisine kadar en değerli mekanik köprüdür.',
        'Anestezi Altında Sekonder MY’nin “Maskelenmesi”: İntraoperatif TEE’de genel anestezinin vazodilatasyonu nedeniyle sekonder MY gerçek şiddetinden 1–2 derece daha hafif ölçülür; uyanma sırasındaki SVR artışında ani pulmoner ödem gelişmesine hazırlıklı olunmalıdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut / Dinamik Ciddi Mitral Yetmezlik Krizi & Flash Pulmoner Ödem',
    subtitle: 'Ani SVR yükselmesi, miyokard iskemisi veya papiller kas rüptürü sonrası dev V dalgaları, hipoksemi ve şok',
    triggers: [
      'Uyanma, ağrı, yüzeyel anestezi veya Fenilefrin bolusu sonrası ani SVR yükselmesi',
      'İntraoperatif miyokard iskemisi (akut papiller kas disfonksiyonu/rüptürü → dinamik 4+ iskemik MY)',
      'Aşırı IV sıvı yüklemesi (LV ve mitral anülüs dilatasyonu) veya ağır bradikardi',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, havayolu basınçlarında sert artış, pembe köpüklü sekresyon (pulmoner ödem), hipotansiyon ve düşük EtCO₂.',
      'İskemik MY’de EKG’de yeni ST değişiklikleri; TEE’de aniden 4+ şiddetlenen mitral regürjitan jeti (pulmoner venlerde sistolik ters akım) ve (papiller kas rüptüründe) flail mitral yaprakçık.',
    ],
    immediateSteps: [
      '1. OKSİJENASYON & PEEP: %100 O₂ ver, N₂O’yu kapat, 5–10 cmH₂O PEEP ile hem oksijenasyonu hem LV transmural ard yük azalmasını destekle; tüm IV sıvıları durdur.',
      '2. SVR’Yİ HIZLA DÜŞÜR (KB İzin Veriyorsa!): IV Nitrogliserin (özellikle iskemik MY + pulmoner ödemde 1. seçenek!) veya Sodyum Nitroprussid / Nikardipin ile ard yükü azalt; saf Fenilefrin verme!',
      '3. İNODİLATÖR DESTEĞİ (Hipotansif / Düşük Debili Şokta): Dobutamin (2–10 mcg/kg/dk) veya Milrinon (PVR + SVR ↓) başlat; OAB < 65 mmHg kalıyorsa düşük doz Noradrenalin veya Adrenalin ekle (HR 85–100/dk koru!).',
      '4. ÖN YÜKÜ AZALT & İSKEMİYİ TEDAVİ ET: Volüm yükü varsa IV Furosemid (20–40 mg) ver; akut MI / papiller kas rüptürü şüphesinde acil TEE + Kardiyoloji/KVC çağır ve mekanik köprü olarak IABP hazırla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif MI & İskemik Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Primer vs Sekonder MY ayrımı ve son 12 ay içi TTE (VC, EROA, RF, LVEF ≤ %60?, LVESD ≥ 40 mm?, SPAP) görüldü.',
    'Semptomatik ciddi MY veya LV disfonksiyonu varsa elektif orta-yüksek riskli cerrahi öncesi Kalp Takımı / TEER değerlendirildi.',
    'Hemodinamik hedef (SVR düşük-normal, HR 80–100 [iskemikte 70–90], övolemi, PVR düşük) ekiple paylaşıldı.',
    'Yüksek doz Fenilefrin bolusu ve N₂O plandan çıkarıldı; Dobutamin/Milrinon, Efedrin ve Nitrogliserin/Nikardipin hazır.',
    'Ciddi MY / düşük EF / majör cerrahide pre-indüksiyon arteriyel hat kuruldu; aşırı sıvı yükünden kaçınıldı.',
    'Uyanma döneminde dinamik SVR artışına bağlı flash pulmoner ödem için etkin analjezi ve normotermi planlandı.',
  ],
  contextualLinks: [
    { label: 'Mitral Stenoz (Karşılaştırmalı Modül)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'Aort Yetmezliği (Karşılaştırmalı Modül)', href: '#arac=comorbidities&sub=aortic-regurgitation', badge: 'Komorbidite' },
    { label: 'İntraoperatif MI / İskemik Kriz', href: '#arac=emergencies&sub=intraop-mi', badge: 'Acil' },
    { label: 'Dobutamin Protokolü', href: '#tedavi=dobutamine', badge: 'İlaç' },
    { label: 'Nitrogliserin Protokolü', href: '#tedavi=glyceryl-trinitrate', badge: 'İlaç' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'AF / OAC' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Ciddi primer MY (LVESD ≥ 40 mm ve/veya LVEF ≤ %60) ve GDMT’ye rağmen semptomatik ciddi sekonder MY’de elektif cerrahi öncesi cerrahi/TEER değerlendirmesi (Class IIa).',
    },
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'Orta-ciddi MY’de pre-op TTE, Kalp Takımı yaklaşımı ve TEER sonrası erken non-kardiyak cerrahi zamanlaması.',
    },
    {
      type: 'guideline',
      citation:
        'Vahanian A, Beyersdorf F, Praz F, et al. ESC/EACTS Guidelines for the management of valvular heart disease (2021 / 2025 Update) & Otto CM et al. 2020 ACC/AHA Valvular Heart Disease Guideline.',
      note: 'Primer ve sekonder ciddi MY ekokardiyografik eşikleri (VC ≥ 0,7 cm, EROA ≥ 0,40 cm², regürjitan hacim ≥ 60 mL, RF ≥ %50).',
    },
    {
      type: 'trial',
      citation:
        'Stone GW, Lindenfeld J, Abraham WT, et al.; COAPT Investigators. Transcatheter Mitral-Valve Repair in Patients with Heart Failure. N Engl J Med. 2018;379(24):2307–2318.',
      note: 'n=614 RKÇ: Seçilmiş ciddi sekonder MY’de m-TEER (MitraClip) ile KKY yatışı (%35,8 vs %67,9) ve mortalitede (%29,1 vs %46,1) belirgin azalma.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Mitral Regurgitation).',
      note: 'SVR bağımlı regürjitan fraksiyon, primer MY’de yalancı yüksek LVEF, dinamik anestezi maskelemesi ve akut MY’de IABP desteği.',
    },
  ],
};
