import { ComorbidityDefinition } from '../../types/comorbidities';

export const aorticRegurgitation: ComorbidityDefinition = {
  id: 'aortic-regurgitation',
  name: 'Aort Yetmezliği (Aort Regürjitasyonu — AY / AR)',
  englishName: 'Aortic Regurgitation (AR) — Perioperative Hemodynamic Management',
  shortCode: 'AY / AR',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'AY',
    'AR',
    'Aort Yetmezliği',
    'Aort Yetersizliği',
    'Aort Regürjitasyonu',
    'Aortic Regurgitation',
    'Aortic Insufficiency',
    'AI',
    'Full Fast Forward',
    'IABP Kontrendike',
    'Corrigan',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'Full, Fast & Forward', tone: 'sky' },
    { label: 'HR 80–100 · Bradikardiden Kaçın', tone: 'amber' },
    { label: 'SVR Düşük-Normal', tone: 'teal' },
    { label: 'IABP KESİN YASAK!', tone: 'rose' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC 2024 · ESC/ESAIC 2022 · ESC/EACTS 2025 Kapak Kılavuzu',
  summary:
    'Aort yetmezliğinde diyastol boyunca aorttan sol ventriküle geri kaçan kan, kronik süreçte eksantrik sol ventrikül dilatasyonu ve hacim yüklenmesine, akut tabloda ise ani LVEDP yükselmesi ve kardiyojenik şoka yol açar. Hemodinamik strateji Aort Stenozunun tam tersidir: “Full, Fast & Forward” — hafif hızlı kalp hızı (80–100/dk, diyastolik geri kaçış süresini kısaltmak için), düşük-normal ard yük (SVR) ve korunmuş ön yük.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) İntra-Aortik Balon Pompası (IABP) KESİN KONTRENDİKEDİR — diyastolde şişen balon aort diyastolik basıncını yükselterek regürjitan hacmi felaket düzeyde artırır! 2) BRADİKARDİ (< 65–70/dk) ve YÜKSEK SVR (saf α-agonist Fenilefrin bolusu / ani hipertansiyon) diyastolik geri kaçışı hızla artırır ve akut sol kalp yetmezliği/pulmoner ödemi tetikler! 3) Akut ciddi AY’de (diseksiyon, endokardit) β-bloker verilmesi kompansatuvar taşikardiyi bloke ederek kardiyak çöküşe yol açar!',
  },
  cockpitHighlights: [
    {
      label: 'Kalp Hızı (Kritik!)',
      value: '80 – 100 atım/dk (Hafif Hızlı)',
      detail: 'Bradikardi diyastol süresini uzatarak regürjitan hacmi ve LVEDP’yi artırır (AS’nin tam tersi!)',
      tone: 'amber',
    },
    {
      label: 'Ard Yük (SVR)',
      value: 'Düşük – Normal (İleri Akım!)',
      detail: 'Yüksek SVR geri kaçışı artırır; ancak düşük DKB nedeniyle koroner perfüzyon sınırına dikkat',
      tone: 'teal',
    },
    {
      label: 'Ön Yük & Kontraktilite',
      value: 'Övolemi · İnodilatör Hazır',
      detail: 'Dilate LV doluşu korunmalı; düşük EF/dekompansasyonda Dobutamin / Milrinon / Adrenalin',
      tone: 'sky',
    },
    {
      label: 'Cerrahi Erteleme',
      value: 'Akut AY veya EF ≤ %50 / LVESD > 50 mm',
      detail: 'Semptomatik ciddi AY veya LV disfonksiyonunda elektif majör cerrahi öncesi kapak cerrahisi değerlendirilir',
      tone: 'rose',
    },
  ],
  pathophysiologyPoints: [
    'Regürjitan Hacmin İki Ana Belirleyicisi: Aorttan sol ventriküle geri kaçan hacim doğrudan (1) DİYASTOL SÜRESİNE (kalp hızıyla ters orantılı) ve (2) AORT–LV DİYASTOLİK BASINÇ GRADYENTİNE (SVR ile doğru orantılı) bağlıdır. Bu nedenle bradikardi ve yüksek SVR geri kaçışı dramatik olarak artırır; hafif taşikardi (80–100/dk) ve ılımlı vazodilatasyon ileri (forward) atım hacmini iyileştirir.',
    'Kronik Kompanse vs. Dekompanse AY: Kronik hacim yüklenmesine yanıt olarak eksantrik hipertrofi ve belirgin LV dilatasyonu gelişir; genişlemiş, kompliyansı yüksek LV uzun yıllar normal LVEDP ile büyük toplam atım hacmi üretebilir. LVEF ≤ %50–55’e düştüğünde veya LVESD > 50 mm (> 25 mm/m²) olduğunda miyokard rezervi tükenmeye başlar.',
    'Akut Ciddi AY (Medikal & Cerrahi Acil!): Tip A aort diseksiyonu, infektif endokardit veya travmayla gelişen akut ciddi AY’de küçük ve kompliyansı normal (dilate olmamış) LV ani hacmi tolere edemez; LVEDP aniden fırlar, sol atriyum basıncını aşarak mitral kapağın erken kapanmasına (premature mitral valve closure) yol açar → hızlı kardiyojenik şok ve fulminan pulmoner ödem!',
    'Düşük Diyastolik Kan Basıncı & Koroner Perfüzyon Paradoksu: Geniş nabız basıncı ve düşük aort diyastolik basıncı (örn. 150/45 mmHg) nedeniyle koroner perfüzyon basıncı (CPP = DKB − LVEDP) zaten dar bir marjdadır. Ard yükü azaltırken DKB’nin aşırı çökmesine ve subendokardiyal iskemiye izin verilmemelidir.',
  ],
  severityClassification: {
    title: 'Ekokardiyografik Aort Yetmezliği Şiddeti & Klinik Evreler (ESC/EACTS · ACC/AHA)',
    rows: [
      {
        stage: 'Hafif – Orta Kronik AY',
        criteria: 'Vena contracta ≤ 0,6 cm · EROA < 0,30 cm² · Regürjitan hacim < 60 mL · RF < %50 · PHT > 200 ms',
        anestheticImplication: 'LV fonksiyonu normalse perioperatif risk düşüktür; elektif cerrahi ertelenmez.',
      },
      {
        stage: 'Ciddi Kronik Kompanse AY (Asemptomatik, Korunmuş LV)',
        criteria: 'VC > 0,6 cm · EROA ≥ 0,30 cm² · Reg. hacim ≥ 60 mL · RF ≥ %50 · PHT < 200 ms · İnen aortta holodiyastolik ters akım · LVEF > %50–55, LVESD ≤ 50 mm',
        anestheticImplication: 'Düşük-orta riskli cerrahi “Full, Fast & Forward” ilkeleriyle güvenle yapılabilir; yüksek riskli cerrahide yakın invaziv izlem gerekir.',
      },
      {
        stage: 'Ciddi Semptomatik AY veya LV Disfonksiyonlu Asemptomatik AY',
        criteria: 'Dispne/anjina/KKY semptomları VEYA LVEF ≤ %50 (ACC/AHA ≤ %55) VEYA LVESD > 50 mm (> 25 mm/m²)',
        anestheticImplication: 'Elektif orta-yüksek riskli non-kardiyak cerrahi öncesi Kalp Takımı tarafından aort kapak cerrahisi (SAVR/tamir) değerlendirilir.',
      },
      {
        stage: 'Akut Ciddi AY (Diseksiyon / Endokardit / Travma)',
        criteria: 'Hızlı dekompansasyon, taşikardi, daralmış nabız basıncı, pulmoner ödem, EKO’da PHT < 200 ms + erken mitral kapak kapanması',
        anestheticImplication: 'Tüm non-kardiyak elektif girişimler KESİN ERTELENİR; acil kardiyak kapak cerrahisi gerektirir. IABP ve β-bloker kontrendikedir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Altın Hemodinamik Kural: “Full, Fast & Forward” (AS’nin Tam Tersi!)',
      content:
        'Kalp hızını 80–100 atım/dk bandında (hafif hızlı), SVR’yi düşük-normal düzeyde (ileri akımı destekleyecek şekilde), ön yükü övolemik/korunmuş ve kontraktiliteyi destekli tut. Bradikardi (< 65–70/dk) ve ani SVR artışı (hipertansiyon/Fenilefrin bolusu) geri kaçışı anında büyütür.',
    },
    {
      number: 2,
      title: 'IABP Kesin Kontrendikedir; Akut AY’de β-Bloker Verme',
      content:
        'Kardiyojenik şokta refleks olarak IABP düşünülmemelidir — diyastolik balon şişmesi aort kök basıncını artırarak LV’ye geri kaçışı ve pulmoner ödemi felaket biçimde kötüleştirir. Akut AY’de taşikardi hayati bir kompansasyon mekanizmasıdır; β-blokerle hızı düşürmek kalp debisini çökertir (yalnızca kronik aortopati/Marfan profilaksisi ayrıdır).',
    },
    {
      number: 3,
      title: 'Hipotansiyonda Saf α-Agonist (Fenilefrin) Yerine İnokronotrop / Dengeli Ajan Seç',
      content:
        'Fenilefrin SVR’yi yükseltip refleks bradikardi yaptığı için ciddi AY’de regürjitan fraksiyonu iki koldan (SVR ↑ + HR ↓) artırır! Hafif hipotansiyonda Efedrin (hız + kontraktilite) veya düşük EF/şokta Dobutamin / Adrenalin / Noradrenalin (düşük doz, HR korunarak) çok daha fizyolojiktir.',
    },
    {
      number: 4,
      title: 'Rejyonal / Nöraksiyel Anestezi Kronik Kompanse AY’de Genellikle İyi Tolere Edilir',
      content:
        'Aort stenozunun aksine, nöraksiyel blokajın sağladığı kontrollü ard yük (SVR) azalması ileri akımı kolaylaştırır — TEK ŞART: yüksek torasik blokla kardiyoakseletör liflerin baskılanmasına bağlı BRADİKARDİ ve aşırı DKB çöküşünü önlemektir!',
    },
    {
      number: 5,
      title: 'İzole Hipertansiyon veya Aort Kökü Dilatasyonunda Aort Diseksiyonunu Unutma',
      content:
        'Biküspit aort kapağı, Marfan veya aort kökü anevrizması zeminindeki AY hastalarında laringoskopi ve ağrıya bağlı ani hipertansif sıçramalar hem geri kaçışı artırır hem de aort diseksiyonu riskini doğurur; arteriyel vazodilatörle (Nikardipin/Nitroprussid) yumuşak kontrol sağlanmalıdır.',
    },
    {
      number: 6,
      title: 'İnvaziv Arteriyel Monitörizasyonda Düşük DKB ve Sistolik Amplifikasyonu Doğru Yorumla',
      content:
        'Ciddi AY’de periferik arter (radial) dalga formunda sistolik tepe abartılı yüksek, diyastolik basınç çok düşük (örn. 155/45 mmHg) ve dikrotik çentik siliktir. Perfüzyon takibinde yalnızca SKB’ye değil OAB’ye (≥ 65 mmHg) ve koroner perfüzyon için DKB’nin aşırı düşmemesine odaklan.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı (En Kritik Parametre!)',
      direction: 'up',
      target: '80 – 100 atım/dk (Bradikardiden kesinlikle kaçın!)',
      rationale:
        'Hafif yüksek hız diyastol süresini kısaltarak regürjitan hacmi ve LVEDP’yi azaltır; bradikardi (< 65/dk) geri kaçışı dramatik artırır.',
    },
    {
      parameter: 'Sistemik Vasküler Direnç (SVR)',
      direction: 'down',
      target: 'Düşük – Normal (Aşırı SVR artışından kaçın; DKB > 45–50 mmHg gözet)',
      rationale:
        'Ilımlı vazodilatasyon ileri akımı (forward flow) artırır ve geri kaçışı azaltır; ancak aşırı hipotansiyon zaten düşük olan diyastolik koroner perfüzyonu bozar.',
    },
    {
      parameter: 'Ön Yük (Preload)',
      direction: 'stable',
      target: 'Övolemi / Yüksek-Normal (Dilate LV doluşunu koru)',
      rationale:
        'Eksantrik dilate LV yeterli doluş hacmi gerektirir; ancak LVEF düşmüş veya akut AY’de aşırı sıvı hızla pulmoner ödeme döner.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Korunmalı / Desteklenmeli (Dobutamin / Milrinon / Adrenalin)',
      rationale:
        'Miyokard depresyonu dilate LV’nin boşalmasını bozarak LVEDP’yi yükseltir; inodilatörler hem kontraktiliteyi artırır hem SVR’yi düşürür.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi tercih edilir (Hız korunması ritimden de acildir)',
      rationale:
        'Sinüs ritmi faydalıdır ancak Aort Stenozundaki kadar mutlak bağımlılık yoktur; asıl tehlike yavaş ventrikül yanıtlı ritim/bradikardidir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Arteriyoler Vazodilatörler (ACEi / ARB / Dihidropiridin KKB — Amlodipin, Nifedipin)',
        action: 'individualize',
        actionLabel: 'DEVAM / BİREYSELLEŞTİR',
        timing: 'Kronik ciddi AY + HT veya KKY’de ard yükü düşük tutmak için genellikle devam edilir; indüksiyon hipotansiyonuna karşı titre yönetim',
        rationale: 'Ard yükün düşük tutulması ileri atım hacmini destekler; aşırı DKB düşüşü gözetilir.',
      },
      {
        drugClass: 'Beta-Blokerler (Eşlik eden Marfan/aortopati veya KAH varsa)',
        action: 'individualize',
        actionLabel: 'AORTOPATİ/KAH’DA DEVAM · İZOLE CİDDİ AY’DE DİKKAT',
        timing: 'Marfan/çıkan aort anevrizması veya KAH için alıyorsa ani kesme (rebound HT/diseksiyon riski); izole ciddi AY’de bradikardi (< 65/dk) yapıyorsa Kardiyoloji ile değerlendir',
        rationale: 'Aort duvar stresini azaltma ihtiyacı ile bradikardinin geri kaçışı artırma etkisi dengelenmelidir.',
      },
      {
        drugClass: 'Diüretikler (KKY / Konjesyon varsa)',
        action: 'individualize',
        actionLabel: 'VOLÜM DURUMUNA GÖRE',
        timing: 'Aktif pulmoner konjesyonda devam; övolemik/kuru hastada ameliyat sabahı atlanabilir',
        rationale: 'Hem hipovolemiden hem de pulmoner konjesyondan kaçınılır.',
      },
    ],
    avoid: [
      {
        agent: 'İntra-Aortik Balon Pompası (IABP)',
        detail: 'Diyastolde şişen balon aort diyastolik basıncını artırarak aorttan sol ventriküle geri kaçışı şiddetle büyütür ve şoku ağırlaştırır.',
        alternative: 'Mekanik destek gerekiyorsa acil kapak cerrahisi; köprü gerekirse deneyimli merkezde VA-ECMO / sol ventrikül ventleme değerlendirilir (Impella da ciddi AY’de kontrendikedir!).',
      },
      {
        agent: 'Saf α₁-Agonistler (Fenilefrin yüksek/tekrarlayan bolusları)',
        detail: 'SVR’yi yükseltir + barorefleks bradikardi yapar → regürjitan fraksiyonu iki mekanizmayla birden artırır.',
        alternative: 'Hipotansiyonda Efedrin (5–10 mg IV), düşük doz Adrenalin veya Dobutamin/Noradrenalin kombinasyonu.',
      },
      {
        agent: 'Bradikardi Yapan Ajanlar (Yüksek doz Deksmedetomidin, yüksek doz Remifentanil bolusu, akut AY’de β-bloker)',
        detail: 'Kalp hızı < 65/dk’ya düştüğünde diyastol süresi uzar, LVEDP yükselir ve ileri kalp debisi çöker.',
        alternative: 'Bradikardi gelişirse derhal Atropin / Glikopirolat veya geçici pacing ile HR 80–100/dk’ya çıkar.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Propofol Bolusu & Derin Volatil Anestezi',
        detail: 'İkisi de miyokard kontraktilitesini baskılar ve özellikle düşük LVEF’li dekompanse AY’de ileri akımı bozabilir; yavaş titre edilmeli veya Etomidat/Ketamin (aort diseksiyonu yoksa) değerlendirilmelidir.',
      },
      {
        agent: 'Pozitif Basınçlı Ventilasyonda Yüksek PEEP + Hipovolemi',
        detail: 'Ön yükü aniden düşürerek dilate LV’de debi kaybına neden olabilir.',
      },
    ],
    preferred: [
      {
        agent: 'İnhalasyon İdamesi: İzofluran / Sevofluran (ılımlı SVR düşüşü + kalp hızını baskılamama avantajıyla)',
        detail: 'Kompanse kronik AY’de ard yükü hafifçe düşürerek ileri akımı destekler.',
      },
      {
        agent: 'İnodilatör & Vazopressör: Dobutamin (2–10 mcg/kg/dk), Milrinon, Efedrin (bolus), Düşük Doz Adrenalin',
        detail: 'Hem kontraktiliteyi ve kalp hızını destekler hem de SVR’yi artırmadan (veya düşürerek) ileri debiyi yükseltir.',
      },
      {
        agent: 'Akut Hipertansiyon / Aşırı SVR Artışı: Nikardipin, Sodyum Nitroprussid veya Nitrogliserin',
        detail: 'Ard yükü hızla azaltarak regürjitan fraksiyonu düşürür (DKB aşırı düşürülmeden titre edilir).',
      },
      {
        agent: 'Rejyonal Anestezi (Kompanse Kronik AY’de): Epidural / Spinal (bradikardi önlenerek) veya Periferik Sinir Blokları',
        detail: 'Kontrollü arteriyoler vazodilatasyon ileri akımı iyileştirir; kalp hızı < 70/dk’ya düşerse erken Glikopirolat/Atropin/Efedrin verilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Ciddi Aort Yetmezliği (Aort Diseksiyonu, İnfektif Endokardit, Travma)',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ACİL KARDİYAK CERRAHİ',
      detail: 'Tüm non-kardiyak elektif/yarı-acil işlemler kesin ertelenir; acil aort kapak replasmanı/tamiri hayat kurtarıcıdır.',
    },
    {
      condition: 'Semptomatik Ciddi Kronik AY VEYA Asemptomatik Ciddi AY + LV Disfonksiyonu (LVEF ≤ %50 veya LVESD > 50 mm / > 25 mm/m²)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE KAPAK CERRAHİSİNİ DEĞERLENDİR',
      detail:
        'ESC 2022 & AHA/ACC 2024: Elektif orta-yüksek riskli non-kardiyak cerrahi öncesi Kalp Takımı tarafından aort kapak müdahalesi değerlendirilir.',
    },
    {
      condition: 'Asemptomatik Ciddi Kronik AY + Korunmuş LV Fonksiyonu (LVEF > %50–55, LVESD ≤ 50 mm)',
      decision: 'proceed',
      decisionLabel: 'YAKIN İZLEMLE İLERLENEBİLİR',
      detail:
        'Düşük-orta riskli cerrahi “Full, Fast & Forward” ilkeleriyle güvenle yapılabilir; yüksek riskli majör cerrahide invaziv arteriyel monitörizasyon ve yakın sıvı dengesi planlanır.',
    },
    {
      condition: 'Son 12 Ay İçinde TTE Yokluğu (Bilinen/Şüphelenilen Orta-Ciddi AY)',
      decision: 'defer',
      decisionLabel: 'ÖNCE TTE YAP (ELEKTİF)',
      detail: 'AHA/ACC 2024: LVEF, LVESD, kapak şiddeti ve çıkan aort çapı (anevrizma/Marfan!) cerrahi öncesi belgelenmelidir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji mutlaka sorgulanmalıdır: Kapak kökenli (biküspit aort, romatizmal, endokardit) mi yoksa aort kökü kökenli (Marfan, bağ dokusu hastalığı, çıkan aort anevrizması, ankilozan spondilit) mi? Çıkan aort dilatasyonu varsa hipertansiyon ve diseksiyon riski ön plana çıkar.',
        'Efor dispnesi, ortopne, gece çarpıntısı, anjina (düşük DKB nedeniyle KAH olmadan da görülebilir!) ve geniş nabız basıncı / Corrigan (water-hammer) nabzı değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE — son 12 ay içinde): Vena contracta, EROA, regürjitan hacim/fraksiyon, PHT, LVEF, LVESD/LVESDi, LV dilatasyon derecesi ve Çıkan Aort / Sinüs Valsalva çapı.',
        '12-Derivasyonlu EKG: LV hacim yüklenmesi/LVH bulguları, iletim kusurları (endokarditte yeni PR uzaması/AV blok = perivalvüler apse uyarısı!) ve ritim.',
        'BNP/NT-proBNP, Hemogram, Böbrek Fonksiyonları ve Elektrolitler (K⁺/Mg²⁺).',
      ],
      optimizationAndConsults: [
        'İnfektif endokardit öyküsü veya protez kapak varsa güncel kılavuzlara göre infektif endokardit antibiyotik profilaksisi endikasyonu kontrol edilmelidir (native izole AY’de rutin profilaksi gerekmez).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Sevofluran/İzofluran dengeli anestezi (ılımlı vazodilatasyon + HR korunumu) veya Etomidat/opioid indüksiyonu (düşük EF’de). Bradikardi yapan yüksek doz saf opioid boluslarından kaçın.',
        'Rejyonal Anestezi: Kronik kompanse AY’de spinal/epidural ve periferik sinir blokları — yüksek sempatik blok bradikardisi ve derin DKB düşüşü önlenmek şartıyla — genellikle çok iyi tolere edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5: düşük DKB nedeniyle subendokardiyal iskemi takibi) + Ciddi AY, düşük EF veya majör cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'Dekompanse ciddi AY, düşük EF (< %50) veya majör sıvı şiftli cerrahide Santral Venöz Kateter (inodilatör/vazodilatör hattı) ve kurtarıcı/rehber TEE (regürjitan jet, LV dolumu ve kontraktilite takibi) önerilir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Efedrin, Glikopirolat/Atropin, Dobutamin ve (gerekirse) Nikardipin/Nitroprussid hazır olmalıdır.',
        'Kalp hızı < 75/dk’ya indiğinde erken Glikopirolat/Atropin veya Efedrin ile 80–100/dk bandına çek.',
        'Cerrahi uyaran, laringoskopi veya turnike ağrısına bağlı ani SVR/KB artışını anestezi derinliği + kısa etkili vazodilatörle (Nikardipin/SNP) hızla yumuşat.',
      ],
      ventilationFluidPosition: [
        'Aşırı sıvı yükünden ve ani hipovolemiden kaçın; düşük EF’li hastada pozitif basınçlı ventilasyonun sol ventrikül ard yükünü hafifçe azaltıcı etkisi faydalı olabilir, ancak aşırı PEEP venöz dönüşü azaltır.',
      ],
      emergenceAndExtubation: [
        'Uyandırmada şiddetli hipertansiyon, ağrı ve soğuk titreme (vazokonstriksiyon → SVR ↑!) geri kaçışı hızla artırıp akut pulmoner ödem tetikleyebilir; normotermi ve etkin analjezi şarttır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi AY + düşük EF veya majör cerrahi sonrası 24 saat telemetrili HDU/YBÜ izlemi önerilir; post-op sıvı mobilizasyonu (24–72. saat) ve ağrıya bağlı hipertansiyon pulmoner konjesyonu tetikleyebilir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal / rejyonal analjezi (SVR yükselişini önler); KKY/volüm tutulumu eğilimi varsa NSAİİ’lerden kaçının.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik arteriyoler vazodilatörler (ACEi/ARB/KKB) hemodinamik stabilite sağlanınca yeniden başlanmalı; semptomatik veya LV dilatasyonu/EF düşüşü saptanan hastalar taburculuk öncesi Kardiyoloji’ye yönlendirilmelidir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ar-vs-as-comparison',
      title: 'Yatak Başı Hızlı Karşılaştırma: Aort Yetmezliği (AY) vs. Aort Stenozu (AS)',
      badge: 'Sınav & Nöbet Özeti',
      tone: 'indigo',
      items: [
        'Kalp Hızı: AY → HIZLI (80–100/dk, bradikardi geri kaçışı artırır) | AS → YAVAŞ-NORMAL (60–75/dk, taşikardi iskemiyi artırır).',
        'Ard Yük (SVR): AY → DÜŞÜK-NORMAL (yüksek SVR geri kaçışı artırır) | AS → YÜKSEK (düşük SVR koroner perfüzyonu çökertir).',
        '1. Basamak Hipotansiyon Ajanı: AY → Efedrin / Dobutamin / Düşük Doz Adrenalin (Fenilefrin’den kaçın!) | AS → Fenilefrin / Noradrenalin (Efedrin’den kaçın!).',
        'Nöraksiyel Anestezi: AY → Kompanse kronik AY’de genellikle iyi tolere edilir (bradikardi önlenerek) | AS → Tek-doz spinal yüksek riskli / kaçınılır.',
        'Mekanik Destek Tuzağı: Ciddi AY’de hem IABP hem Impella regürjitasyonu artırdığı için KESİN KONTRENDİKEDİR.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ciddi Aort Yetmezliğinde Akut Dekompansasyon (Düşük İleri Debi & Fulminan Pulmoner Ödem)',
    subtitle: 'Bradikardi veya ani SVR yükselişi sonrası hızla artan LVEDP, hipoksemi ve kardiyojenik şok',
    triggers: [
      'İlaç veya yüksek nöraksiyel blok kaynaklı bradikardi (< 65/dk)',
      'Ani hipertansiyon / ağrı / Fenilefrin bolusu → SVR yükselmesi',
      'Akut kapak yıkımı (endokardit, aort diseksiyonu) veya aşırı sıvı yüklenmesi',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, havayolu tepe basınçlarında artış, köpüklü sekresyon (pulmoner ödem), daralmış nabız basıncı, EtCO₂ düşüşü ve hipotansiyon.',
      'TEE’de geniş aort regürjitan jeti, aşırı dilate/hipokinetik LV (akut AY’de erken mitral kapak kapanması ve yüksek LVEDP).',
    ],
    immediateSteps: [
      '1. HIZI DERHAL ARTIR (HR → 90–100/dk): Bradikardi varsa Atropin 0,5–1 mg IV veya Glikopirolat ver; yanıt yetersizse Dobutamin / Adrenalin infüzyonu veya transkutanöz/transvenöz pacing ile hızı 90–100/dk’ya çıkar!',
      '2. İLERİ AKIMI AÇ (İNODİLATÖR + KONTROLLÜ ARD YÜK AZALTMA): Dobutamin (2–10 mcg/kg/dk) veya düşük doz Adrenalin başlat; KB yüksek/yeterliyse Sodyum Nitroprussid veya Nikardipin ile SVR’yi düşür (DKB çökmemesine dikkat). Saf Fenilefrin ve β-bloker KESİNLİKLE VERME!',
      '3. PULMONER ÖDEM DESTEĞİ: %100 O₂ + uygun PEEP ile oksijenasyonu sağla, IV Furosemid (volüm yükü varsa) ve Nitrogliserin (KB izin veriyorsa) değerlendir.',
      '4. IABP TAKMA! Acil TEE ile aort diseksiyonu / kapak rüptürünü dışla; akut ciddi AY saptanırsa derhal Kalp Damar Cerrahisi (acil kapak cerrahisi) konsülte et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Bradikardi & Pacing Protokolünü Aç',
  },
  quickChecklist: [
    'Son 12 ay içi TTE görüldü: AY ciddiyeti (VC, EROA, RF, PHT), LVEF, LVESD ve Çıkan Aort çapı kontrol edildi.',
    'Akut AY (diseksiyon/endokardit) dışlandı; kronik ciddi AY’de LV disfonksiyonu (EF ≤ %50 / LVESD > 50 mm) tarandı.',
    'Hemodinamik plan “Full, Fast & Forward” (HR 80–100/dk, SVR düşük-normal) olarak ekiple paylaşıldı.',
    'Fenilefrin bolusu ve bradikardi yapıcı ajanlar yerine Efedrin, Atropin/Glikopirolat, Dobutamin ve Nikardipin/SNP hazırlandı.',
    'Ciddi AY / düşük EF / majör cerrahide pre-indüksiyon arteriyel hat kuruldu; DKB ve OAB birlikte izlendi.',
    'Ekibe IABP’nin (ve Impella’nın) ciddi AY’de KESİN KONTRENDİKE olduğu hatırlatıldı.',
  ],
  contextualLinks: [
    { label: 'Aort Stenozu (Karşılaştırmalı Modül)', href: '#arac=comorbidities&sub=aortic-stenosis', badge: 'Komorbidite' },
    { label: 'İntraoperatif Bradikardi & Pacing', href: '#arac=emergencies&sub=intraop-bradycardia', badge: 'Acil' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Dobutamin Protokolü', href: '#tedavi=dobutamine', badge: 'İlaç' },
    { label: 'Efedrin Protokolü', href: '#tedavi=ephedrine', badge: 'İlaç' },
    { label: 'Sodyum Nitroprussid Protokolü', href: '#tedavi=sodium-nitroprusside', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Semptomatik ciddi AY veya LV disfonksiyonlu (LVEF ≤ %50 / LVESD > 50 mm / > 25 mm/m²) ciddi AY’de elektif cerrahi öncesi kapak müdahalesi önerileri.',
    },
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'Orta-ciddi kapak regürjitasyonunda 12 aylık TTE kuralı ve Kalp Takımı temelli perioperatif karar akışı.',
    },
    {
      type: 'guideline',
      citation:
        'Vahanian A, Beyersdorf F, Praz F, et al. ESC/EACTS Guidelines for the management of valvular heart disease (2021 / 2025 Update) & Otto CM et al. 2020 ACC/AHA Valvular Heart Disease Guideline.',
      note: 'Ciddi AY ekokardiyografik eşikleri (VC > 0,6 cm, EROA ≥ 0,30 cm², regürjitan hacim ≥ 60 mL, RF ≥ %50, PHT < 200 ms, holodiyastolik ters akım).',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Aortic Regurgitation).',
      note: '“Full, Fast & Forward” hemodinamik ilkeleri, akut AY erken mitral kapanması, IABP kontrendikasyonu ve nöraksiyel anestezi toleransı.',
    },
  ],
};
