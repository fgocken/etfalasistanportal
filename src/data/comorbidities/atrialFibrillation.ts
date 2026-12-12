import { ComorbidityDefinition } from '../../types/comorbidities';

export const atrialFibrillation: ComorbidityDefinition = {
  id: 'atrial-fibrillation',
  name: 'Atriyal Fibrilasyon (AF — Kronik & Postoperatif AF / POAF)',
  englishName:
    'Atrial Fibrillation (AF & POAF) — Rate/Rhythm Control, Anticoagulation/Neuraxial Windows (PAUSE/BRIDGE) & RVR Crisis',
  shortCode: 'Atriyal Fibrilasyon',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Atriyal Fibrilasyon',
    'Atrial Fibrillation',
    'AF',
    'AFib',
    'POAF',
    'Postoperatif AF',
    'Hızlı Ventrikül Yanıtlı AF',
    'AF-RVR',
    'DOAC',
    'Varfarin',
    'CHA2DS2-VA',
    'Aritmi',
  ],
  tags: [
    { label: 'İnstabil = ANINDA Senkronize Şok (120–200 J)', tone: 'rose' },
    { label: 'DOAC / Varfarin & Nöroaksiyel Kesinti (PAUSE/ASRA)', tone: 'amber' },
    { label: 'Rutin Heparin Köprüleme YAPMA (BRIDGE)', tone: 'indigo' },
    { label: 'Atriyal Kick Kaybı · Hız Kontrolü (< 110/dk)', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC AF 2024 · ACC/AHA AF 2023 · PAUSE & BRIDGE & RACE II RCT · Stoelting’s 8. Baskı',
  summary:
    'Atriyal fibrilasyon (AF), ameliyathanede en sık karşılaşılan sürdürülen aritmidir; EKG’de **P dalgası yokluğu**, sürekli **kaotik fibrilasyon (`f`) dalgaları** (350–600/dk) ve **düzensiz düzensiz R–R** aralıklarıyla tanınır. Perioperatif anestezi yönetimi 4 kritik eksende yürür: (1) **Antikoagülasyon & Nöroaksiyel Güvenlik** (PAUSE protokolüne göre standart DOAC kesintisi, non-valvüler AF’de rutin köprüleme **yapılmaması** [BRIDGE] ve spinal/epidural için 72–96 saat DOAC / INR ≤ 1,4 kuralı), (2) **Atriyal Kick Kaybı (%15–25) & Övolemi** (özellikle LVH, AS, MS ve HFpEF’te hipovolemi + taşikardi hızla kollaps yapar), (3) **İntraoperatif Hızlı Ventrikül Yanıtı (AF-RVR)** kontrolü (instabilse 120–200 J senkronize şok; stabilse önce tetikleyici düzelt → LVEF ≥ %40’ta **Esmolol/Metoprolol/Diltiazem**, HFrEF’te **IV Amiodaron/Digoksin**), (4) **Tromboemboli Güvenliği** (ESC 2024: süresi > 24 saat veya belirsiz stabil AF’de TEE/3 hafta OAC olmadan elektif kardiyoversiyon yapılmaz!).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) HEMODİNAMİK İNSTABİLİTE (KB < 90, şok, akut iskemi, pulmoner ödem) = ANTİKOAGÜLASYONU BEKLEMEDEN ANINDA SENKRONİZE KARDİYOVERSİYON (120–200 J BIFAZİK + EŞZAMANLI UFH/LMWH)! 2) SÜRESİ > 24 SAAT (ESC AF 2024!) VEYA BİLİNMEYEN STABİL AF’DE TEE İLE SOL ATRİYAL TROMBÜS DIŞLANMADAN YA DA ≥ 3 HAFTA ETKİN OAC OLMADAN ELEKTİF KARDİYOVERSİYON YAPMA — İNME RİSKİ! 3) HFrEF / DEKOMPANSE KKY’DE VERAPAMİL/DİLTİAZEM VERME, PRE-EKSİTE (WPW) AF’DE TÜM AV BLOKERLERDEN KAÇIN VE DOAC/VARFARİNDE NÖROAKSİYEL KESİNTİ SÜRESİNİ ASLA İHLAL ETME!',
  },
  ecgStrip: {
    patternId: 'atrial-fibrillation',
    title: 'Kalibreli EKG Ritim Şeridi — Atriyal Fibrilasyon (AF · Hızlı Ventrikül Yanıtlı / RVR)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Ortalama KH: ~115 atım/dk (Düzensiz Düzensiz)',
    keyFinding: 'P Dalgası Yok · Sürekli Kaotik Fibrilasyon (f) Dalgaları · Düzensiz Düzensiz R–R · Dar QRS',
    metrics: [
      { label: 'Atriyal Aktivite', value: 'P Dalgası YOK · Sürekli Kaotik f-Dalgaları (350–600/dk)', highlight: true },
      { label: 'R–R Aralığı', value: 'Tamamen Düzensiz Düzensiz (380 · 590 · 430 · 720 ms)', highlight: true },
      { label: 'QRS & Ayırıcı Tanı', value: 'Dar (80 ms) · Geniş + Çok Hızlıysa Pre-Eksite AF (WPW) Dışla!' },
      { label: 'MAT’tan Farkı', value: 'Düz İzoelektrik Çizgi ve Net P’ Dalgaları YOK!' },
    ],
    caption:
      'Sinüs P dalgalarının yerini sürekli, düzensiz küçük fibrilasyon (f) dalgaları almış ve AV düğümden rastgele iletilen uyarılar “düzensiz düzensiz” R–R aralıkları oluşturmuştur. Hızlı, geniş ve düzensiz bir AF görülürse aksi kanıtlanana kadar Pre-Eksite (WPW) AF düşünülür ve tüm AV blokerlerden kaçınılır.',
  },
  cockpitHighlights: [
    {
      label: 'İnstabil AF-RVR',
      value: 'SENKRONİZE ŞOK 120–200 J (HEMEN!)',
      detail: 'Hipotansiyon, akut iskemi veya pulmoner ödemde antikoagülasyonu beklemeden senkronize kardiyoversiyon!',
      tone: 'rose',
    },
    {
      label: 'Stabil AF-RVR İlacı',
      value: 'LVEF ≥ %40: ESMOLOL / DİLTİAZEM · HFrEF: AMİODARON',
      detail: 'Önce kanama/hipovolemi, hipoksi, ağrı, sepsis ve K⁺/Mg²⁺ düzelt; HFrEF’te Diltiazem/Verapamil YASAK!',
      tone: 'amber',
    },
    {
      label: 'DOAC & Köprüleme (PAUSE/BRIDGE)',
      value: 'RUTİN HEPARİN KÖPRÜLEME YAPMA!',
      detail: 'Nöroaksiyel blok için Apiksaban/Rivaroksaban ≥ 72 sa, Dabigatran ≥ 72–96 sa, Varfarin INR ≤ 1,4!',
      tone: 'indigo',
    },
    {
      label: 'Elektif Kardiyoversiyon Eşiği',
      value: 'ESC 2024: < 24 SAAT (ESKİ 48 SAAT DEĞİL!)',
      detail: 'Süresi > 24 saat veya belirsiz stabil AF’de TEE ile trombüs dışlanmadan veya 3 hafta OAC olmadan şoklama!',
      tone: 'sky',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventrikül Hızı (Hız Kontrolü — RACE II)',
      direction: 'down',
      target: 'İstirahat < 110/dk (KAH, ciddi AS/MS veya semptomatikte < 80–90/dk!)',
      rationale:
        'RACE II çalışması asemptomatik kronik AF’de < 110/dk’nın < 80/dk’ya eşit olduğunu göstermiştir; ancak KAH, ciddi MS/AS veya aktif iskemide diyastolik doluş ve koroner perfüzyon için hızı < 80–90/dk tutmak kritik önemdedir.',
    },
    {
      parameter: 'Preload (Atriyal Kick Kaybı: %15–25!)',
      direction: 'stable',
      target: 'Övolemi (Hipovolemiye aşırı duyarlı — aşırı volüm de AF-RVR’yi tetikler!)',
      rationale:
        'Koordine atriyal kontraksiyon kaybolduğundan ventrikül doluşu pasif diyastolik gradyente ve diyastol süresine bağımlıdır; hipovolemi + taşikardi birleştiğinde kardiyak debi hızla çöker.',
    },
    {
      parameter: 'Vazopresör Tercihi',
      direction: 'avoid_swing',
      target: 'Saf α₁-Agonist (Fenilefrin) veya Noradrenalin > Efedrin',
      rationale:
        'Efedrin/β₁-agonistler AV düğüm iletimini hızlandırarak kontrolsüz AF-RVR’ye yol açar; Fenilefrin hızı artırmadan OAB’yi ve koroner perfüzyonu kurtarır.',
    },
    {
      parameter: 'Elektrolit Dengesi',
      direction: 'up',
      target: 'K⁺ ≥ 4,0 mEq/L · Mg²⁺ ≥ 2,0 mg/dL',
      rationale:
        'Hipokalemi ve hipomagnezemi hem intraoperatif AF-RVR hem de postoperatif AF (POAF) için en kolay düzeltilebilir tetikleyicilerdir.',
    },
  ],
  pathophysiologyPoints: [
    'Mekanizma & Atriyal Kick Kaybı: Pulmoner ven ağızlarından çıkan hızlı ektopik odaklar ve fibrotik/dilate atriyumda dönen çoklu mikro-reentry dalgacıkları koordine atriyal kasılmayı (atriyal kick: ventrikül doluşunun %15–25’i!) ortadan kaldırır. Sağlıklı genç kalp bunu tolere ederken; LVH, ciddi Aort/Mitral Stenoz, HCM veya HFpEF’li hasta yeni AF geliştiğinde dakikalar içinde **akut pulmoner ödem ve hipotansiyona** girer!',
    'Tromboembolizm & Sol Atriyal Apendiks (LAA) Stazı: Atriyal kasılmanın durması LAA içinde kan stazına ve trombüs oluşumuna yol açar. **ESC AF 2024**, cinsiyet faktörünü çıkararak inme risk skorunu **CHA₂DS₂-VA** olarak güncellemiştir (**≥ 2: OAC Sınıf I**, **1: OAC Sınıf IIa**). Ayrıca sinüs ritmine dönüş sonrası atriyum mekanik olarak günler-haftalarca sersem kalır (**atriyal stunning**); bu nedenle kardiyoversiyon sonrası **en az 4 hafta kesintisiz antikoagülasyon** şarttır!',
    'Postoperatif Atriyal Fibrilasyon (POAF): Kardiyak cerrahide %20–50, toraks cerrahisinde %10–25 ve majör non-kardiyak cerrahide %2–5 oranında (pik: **post-op 2–4. gün**) gelişir. İnflamasyon, sempatik deşarj, hipoksi, sıvı yükü, K⁺/Mg²⁺ düşüklüğü ve kronik β-blokerin kesilmesi en büyük tetikleyicilerdir; eskiden “masum geçici” sanılan POAF’ın uzun dönemde 4–5 kat artmış tekrarlayan AF ve inme riski taşıdığı artık kanıtlanmıştır (ESC AF 2024)!',
  ],
  severityClassification: {
    title: 'AF Klinik Tipleri & Perioperatif Yaklaşım (ESC AF 2024 · ACC/AHA 2023)',
    rows: [
      {
        stage: 'İyi Kontrollü Kronik / Kalıcı AF (KH < 100–110/dk · Stabil Hemodinami)',
        criteria: 'Bilinen AF · Hız kontrollü · Dekompanse KKY veya aktif iskemi yok · Planlı OAC kesinti şeması',
        anestheticImplication:
          'Elektif cerrahi ertelenmez! Kronik hız kontrol ajanları (β-bloker, Diltiazem, Digoksin) sabah devam edilir; DOAC/Varfarin PAUSE/ASRA protokolüne göre kesilir ve rutin köprüleme YAPILMAZ.',
      },
      {
        stage: 'Kontrolsüz Hızlı Ventrikül Yanıtlı AF (Pre-Op İstirahat KH > 110–120/dk) veya Yeni Tanı AF',
        criteria: 'Pre-op EKG’de yeni saptanan AF veya istirahatte > 110–120/dk kontrolsüz hız',
        anestheticImplication:
          'Elektif cerrahi ertelenir! Altta yatan nedenler (tirotoksikoz, KKY, kapak hastalığı, enfeksiyon, anemi, elektrolit), TTE, hız kontrolü ve CHA₂DS₂-VA bazlı antikoagülasyon planı tamamlanır.',
      },
      {
        stage: 'Hemodinamik İnstabil AF-RVR / Yeni İntraoperatif Akut AF (< 24 Saat) veya POAF',
        criteria: 'Sistolik KB < 90 mmHg, akut iskemi, akciğer ödemi veya yeni başlangıçlı hızlı intra/post-op AF',
        anestheticImplication:
          'İnstabilse anında **120–200 J Senkronize Kardiyoversiyon**; stabilse önce tetikleyici düzelt + LVEF’e göre **Esmolol/Metoprolol/Diltiazem** veya HFrEF’te **IV Amiodaron** + **IV MgSO₄ 2 g**.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kronik Hız Kontrol İlaçlarını (β-Bloker / Diltiazem / Digoksin) Sabah MUTLAKA Ver — Kesersen RVR Patlar!',
      content:
        'Kronik β-bloker veya nondihidropiridin KKB’nin ameliyat sabahı atlanması indüksiyon ve uyanmada şiddetli rebound AF-RVR ve POAF tetikler. Aksine **DOAC ve Varfarin** cerrahi kanama riski + nöroaksiyel blok planına göre zamanında kesilir.',
    },
    {
      number: 2,
      title: 'Non-Valvüler AF’de Rutin Heparin (LMWH/UFH) Köprüleme YAPMA (BRIDGE & PAUSE)!',
      content:
        'BRIDGE çalışmasında Varfarin kesintisinde rutin LMWH köprüleme majör kanamayı **%1,3 → %3,2** artırırken inme/emboli riskini hiç azaltmamıştır! DOAC’larda kısa yarı ömür nedeniyle köprüleme **hiç** yapılmaz. Köprüleme yalnızca mekanik kalp kapağı, romatizmal ciddi MS veya son < 3 ay inme/TİA gibi yüksek tromboembolik riskli seçilmiş Varfarin hastalarına saklanır.',
    },
    {
      number: 3,
      title: 'İntraoperatif AF-RVR’de İlacı LVEF’e Göre Seç — HFrEF’te Diltiazem/Verapamil YASAK!',
      content:
        'Kanama, hipovolemi, hipoksi, ağrı ve K⁺/Mg²⁺ düzeltilirken: **LVEF ≥ %40** ise intraoperatif en güvenli ilk ajan kısa etkili **IV Esmolol** (veya Metoprolol / bronkospazmda Diltiazem); **LVEF < %40 (HFrEF) veya dekompanse KKY** varsa Verapamil/Diltiazem ani kardiyojenik şok yapar → **IV Amiodaron** (150 mg / 10 dk) veya **IV Digoksin** seçilir!',
    },
    {
      number: 4,
      title: 'Nöroaksiyel Blok (Spinal / Epidural) İçin ASRA / ESAIC DOAC Kesinti Saatlerini Asla Esnetme!',
      content:
        'Spinal/epidural hematom kalıcı parapleji yapar! Normal böbrek fonksiyonunda dahi nöroaksiyel blok öncesi **Apiksaban, Rivaroksaban, Edoksaban için ≥ 72 saat (3 gün)**, **Dabigatran için ≥ 72 saat (CrCl 50–79 ise ≥ 96 saat, < 50’de nöroaksiyel YAPMA!)** ve **Varfarin için INR ≤ 1,4** doğrulanmadan iğne girilmez!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Hız Kontrol Ajanları (β-Blokerler, Diltiazem, Verapamil, Digoksin) & Antiaritmikler (Amiodaron, Flekainid, Sotalol)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kesilmesi indüksiyonda ve post-op dönemde kontrolsüz AF-RVR ve miyokard iskemisini tetikler (Sotalol/Amiodaron kullananlarda QTc izlenir!).',
      },
      {
        drugClass: 'DOAC’lar (Apiksaban, Rivaroksaban, Edoksaban, Dabigatran) — PAUSE & ASRA/ESAIC',
        action: 'hold',
        actionLabel: 'KANAMA RİSKİNE & NÖROAKSİYEL BLOKA GÖRE KES (KÖPRÜLEME YOK!)',
        timing:
          'Düşük/orta cerrahi: 1 gün (24 sa) · Yüksek kanama riski: 2 gün (48 sa) · NÖROAKSİYEL BLOK: ≥ 72 sa (Dabigatran CrCl’ye göre 72–96+ sa!)',
        rationale:
          'PAUSE çalışması köprülemesiz standart kesintiyle düşük kanama (< %1–2) ve çok düşük tromboemboli (< %0,5) güvenliğini kanıtlamıştır; nöroaksiyel hematom için daha uzun pencere (≥ 72 sa) zorunludur.',
      },
      {
        drugClass: 'Varfarin (VKA)',
        action: 'hold',
        actionLabel: '5 GÜN ÖNCE KES · INR ≤ 1,4 DOĞRULA (RUTİN KÖPRÜLEME YOK)',
        timing: 'Ameliyattan 5 gün önce kes; pre-op gün/sabah INR kontrol et',
        rationale:
          'BRIDGE çalışması non-valvüler AF’de rutin LMWH köprülemesinin zararlı olduğunu göstermiştir (sadece mekanik kapak / romatizmal MS / son < 3 ay inmede köprüle!).',
      },
    ],
    avoid: [
      {
        agent: 'HFrEF (LVEF < %40) veya Dekompanse KKY’de IV Verapamil / Diltiazem',
        detail:
          'Güçlü negatif inotropi ile akut kardiyojenik şok ve pulmoner ödem tetikler (ESC AF 2024 Sınıf III!).',
        alternative: 'IV Amiodaron (150 mg / 10 dk) veya IV Digoksin + vazopresör desteği',
      },
      {
        agent: 'Pre-Eksite (WPW) AF’de Verapamil, Diltiazem, β-Bloker, Digoksin, Adenozin ve IV Amiodaron',
        detail:
          'Aksesuar yoldan 1:1 iletimi hızlandırarak ani Ventriküler Fibrilasyon (VF) yapar!',
        alternative: 'Senkronize Kardiyoversiyon (120–200 J) · Stabilse IV Prokainamid / İbutilid',
      },
      {
        agent: 'Süresi > 24 Saat (ESC 2024) veya Belirsiz Stabil AF’de TEE / 3 Hafta OAC Olmadan Elektif Kardiyoversiyon',
        detail:
          'Sol atriyal apendiksteki trombüsü mobilize ederek majör kardiyoembolik inme yapar!',
        alternative: 'Hız kontrolü + antikoagülasyon (veya TEE ile trombüs dışlanarak kardiyoversiyon)',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler & Vagolitikler (Ketamin, Efedrin, Pankuronyum, Hızlı Desfluran Artışı, Rutin Atropin, Adrenalinli LA)',
        detail:
          'AV düğüm iletimini hızlandırarak sakin AF’yi aniden > 150/dk AF-RVR’ye çevirir; hipotansiyonda Fenilefrin/Noradrenalin, reversalde Sugammadeks seçilir.',
      },
      {
        agent: 'Digoksin + Hipokalemi / Hipomagnezemi / Hiperkalsemi / Renal Yetmezlik',
        detail:
          'İntraoperatif hiperventilasyon (alkaloz → K⁺ düşüşü!) veya diüretikle K⁺ düştüğünde kronik Digoksin kullanan hastada hızla Digoksin toksisitesi ve ventriküler aritmi gelişir!',
      },
      {
        agent: 'Amiodaron / Sotalol + QT Uzatan İlaçlar (Ondansetron, Droperidol, Haloperidol, Sevofluran)',
        detail:
          'Özellikle Sotalol/Dofetilid/Amiodaron kullanan ritim kontrol hastalarında QTc uzaması ve Torsades de Pointes riski izlenir; K⁺ ve Mg²⁺ yüksek-normal tutulur.',
      },
    ],
    preferred: [
      {
        agent: 'İntraoperatif Akut AF-RVR (LVEF ≥ %40): IV Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk) veya IV Metoprolol / Diltiazem',
        detail: 'Esmolol ultra-kısa etkili (~9 dk) olduğundan genel anestezi altında hipotansiyon gelişirse hızla geri döner.',
      },
      {
        agent: 'İntraoperatif Akut AF-RVR (HFrEF / LVEF < %40 veya Ritim Kontrolü): IV Amiodaron (150 mg / 10 dk → 1 mg/dk) + Adjuvan IV MgSO₄ (2 g)',
        detail: 'HFrEF’te hemodinamik olarak en iyi tolere edilen ajandır (ancak WPW pre-eksitasyonunda kullanılmaz!).',
      },
      {
        agent: 'Anestezi & Vazopresör: Propofol / Sevofluran + Opioid · Fenilefrin / Noradrenalin · Roküronyum / Sugammadeks',
        detail: 'AV düğümü hızlandırmadan ve sempatik pik yaratmadan övolemik, sakin hemodinami sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İyi Kontrollü Kronik AF (İstirahat KH < 110/dk, Semptomsuz, Uygun Antikoagülasyon Kesintisi Yapılmış)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Kronik hız kontrol ilaçları sabah verilerek ve PAUSE/ASRA antikoagülasyon zamanlaması doğrulanarak güvenle ilerlenir.',
    },
    {
      condition: 'Yeni Saptanan AF veya Kontrolsüz Hızlı Ventrikül Yanıtı (İstirahat KH > 110–120/dk) ya da Dekompanse KKY / İskemi (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ & HIZ KONTROLÜ',
      detail:
        'Altta yatan neden (tirotoksikoz, kapak/KKY, enfeksiyon), TTE, hız kontrolü ve inme profilaksisi (CHA₂DS₂-VA) tamamlanmadan elektif vakaya girilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'AF süresi/tipi (paroksismal, persistan, kalıcı), hız kontrolü, efor kapasitesi, KKY/iskemi semptomları, **CHA₂DS₂-VA** inme riski, kanama öyküsü ve **son DOAC / Varfarin dozunun tam gün ve saati** belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Ventrikül hızı, QRS genişliği (WPW/BBB dışlama), QTc (Amiodaron/Sotalol!) ve iskemi bulguları.',
        'Serum **K⁺**, **Mg²⁺**, **kreatinin / CrCl** (DOAC klirensi için şart!), hemogram, Varfarin kullananlarda **INR** (nöroaksiyel/cerrahi için ≤ 1,4), yeni tanı/hızlı AF’de **TSH** ve **TTE**.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem genel hem rejyonal anestezi uygulanabilir; ancak **nöroaksiyel blok öncesi DOAC (≥ 72–96 sa) ve Varfarin (INR ≤ 1,4) zamanlaması yazılı doğrulanmadan asla blok yapılmaz!**',
        'Genel anestezide katekolamin piklerinden (yüzeyel anestezi, Ketamin, hızlı Desfluran, Efedrin, rutin Atropin) kaçınan dengeli teknik tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5; **not:** düzensiz AF’de osilometrik NİKB bazen hatalı okuyabilir — büyük vakada veya RVR’de **invaziv arteriyel kateter** paha biçilmezdir!).',
        '⚠️ **Nabız Basıncı Varyasyonu (PPV / SVV) Kısıtlılığı:** Düzensiz R–R aralıkları nedeniyle **PPV / SVV dinamik sıvı yanıtlılık indeksleri AF’de GEÇERSİZDİR** — sıvı yönetimini pasif bacak kaldırma, EKO/POCUS, laktat ve klinik yanıtla yap!',
      ],
      inductionAndMaintenance: [
        'Övolemiyi koru; indüksiyon hipotansiyonunu Efedrin yerine **Fenilefrin / Noradrenalin** ile tedavi et.',
        'Hafif hiperkapni veya derin hipokapniden kaçın (hiperventilasyon alkalozu K⁺’yı düşürerek özellikle Digoksin kullananlarda aritmiyi tetikler!).',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksi, hipotermi/titreme ve Atropin/Neostigmin uyanmada AF-RVR ve erken POAF’ı tetikler → multimodal analjezi, normotermi ve **Sugammadeks** kullan.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Kronik AF’de hız kontrol ilaçlarına en erken dönemde dönülür; **DOAC yeniden başlangıcı** cerrahi hemostaz sağlandıktan sonra düşük/orta kanama riskinde **24 saatte**, yüksek kanama riskinde **48–72 saatte** (epidural kateter varsa çekildikten ≥ 6 saat sonra!) planlanır.',
        'Yeni gelişen **POAF** (pik 2–4. gün) hastalarında K⁺/Mg²⁺ düzeltimi, hız kontrolü, > 24–48 saat sürerse veya yüksek CHA₂DS₂-VA (≥ 2) varsa kanama kontrolü sonrası antikoagülasyon ve uzun dönem kardiyoloji takibi düzenlenir.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut AF-RVR (> 120–150/dk) Yönetim Protokolü (ESC AF 2024)',
    subtitle: 'Önce Hemodinami & QRS Genişliği (WPW Dışla!) → İnstabilse Şok · Stabilse Tetikleyici + LVEF’e Göre İlaç',
    triggers: [
      'Hipovolemi / gizli cerrahi kanama, hipotansiyon veya sepsis',
      'Hipoksi, hiperkapni, ağrı / yüzeyel anestezi, dolu mesane veya SVK teli irritasyonu',
      'Hipokalemi / hipomagnezemi, kronik β-blokerin atlanması veya Efedrin/Atropin/Ketamin',
    ],
    recognition: [
      'Ani başlayan veya hızlanan (> 120–150/dk), düzensiz düzensiz, P dalgasız ritim + KB düşüşü / ST depresyonu / akciğer ödemi.',
      'İlk 10 saniyede kontrol et: (1) **İnstabil mi?** (2) **Geniş düzensiz QRS (“FBI” / Pre-Eksite WPW AF) mi?** (3) **Bilinen LVEF düşük (HFrEF) mü?**',
    ],
    immediateSteps: [
      '1) %100 O₂ ver, ventilasyonu ve anestezi derinliğini kontrol et, cerrahi kanama/hipovolemiyi sorgula, SVK teli varsa geri çek ve DEFİBRİLATÖRÜ hazırla!',
      '2) HEMODİNAMİK İNSTABİLİTE (KB < 90 mmHg, şok, akut iskemi, pulmoner ödem) VARSA: Süre veya antikoagülasyon durumunu beklemeden **ANINDA SENKRONİZE KARDİYOVERSİYON (120–200 J bifazik; SYNC tuşu AÇIK!)** uygula (cerrahi hemostaz izin verdiğinde antikoagülasyon değerlendir!).',
      '3) STABİL + GENİŞ DÜZENSİZ QRS (“FBI” — Pre-Eksite WPW AF Şüphesi): Tüm AV blokerler & IV Amiodaron **YASAK** → **Senkronize Kardiyoversiyon** veya IV Prokainamid / İbutilid!',
      '4) STABİL + DAR QRS + **LVEF ≥ %40**: Önce hipovolemi/ağrı/K⁺/Mg²⁺ düzelt + **IV Esmolol** (0,5 mg/kg yavaş bolus + 50–200 mcg/kg/dk infüzyon) veya **IV Metoprolol** (2,5–5 mg) ya da ağır bronkospazmda **IV Diltiazem** (0,25 mg/kg 2 dk’da) + adjuvan **IV MgSO₄ 2 g** (TOF izle!).',
      '5) STABİL + DAR QRS + **HFrEF (LVEF < %40) veya Hipotansiyon/KKY**: Diltiazem/Verapamil **YASAK** → **IV Amiodaron** (150 mg 10 dk’da, ardından 1 mg/dk infüzyon) + gerekirse düşük doz **Fenilefrin / Noradrenalin** desteği! (Süresi > 24 sa veya belirsizse elektif kardiyoversiyon yapma!)',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyoversiyon Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'af-pause-bridge-and-ppv-pearls',
      title: 'Anestezide 4 Altın Kural: PAUSE / BRIDGE · ESC 2024 (< 24 Saat) · PPV Geçersizliği',
      badge: 'PAUSE · BRIDGE · ESC 2024',
      tone: 'indigo',
      items: [
        'PAUSE & ASRA/ESAIC DOAC Özeti: Düşük/orta kanama riskli cerrahide DOAC 1 gün önce, yüksek kanama riskli cerrahide 2 gün önce kesilir (rutin köprüleme YOK!). Ancak **Spinal / Epidural blok** yapılacaksa kanama toleransı sıfırdır → **Apiksaban / Rivaroksaban / Edoksaban ≥ 72 saat**, **Dabigatran ≥ 72–96+ saat** (CrCl’ye göre) kesilmeden nöroaksiyel girişim YAPILMAZ!',
        'ESC AF 2024 Güncellemesi (24 Saat & CHA₂DS₂-VA): Stabil yeni AF’de elektif kardiyoversiyon için güvenli tromboemboli süresi **< 48 saatten < 24 saate** indirilmiştir; inme riski artık cinsiyetsiz **CHA₂DS₂-VA** skoruyla (≥ 2 Sınıf I OAC) hesaplanır.',
        'Monitörizasyon Tuzağı — PPV / SVV Geçersizdir!: Düzensiz atım-atım doluş süresi nedeniyle arteriyel dalga formundan hesaplanan **PPV ve SVV** indeksleri AF hastasında sıvı yanıtlılığını doğru göstermez (yanlış pozitif/negatif!) — yerine pasif bacak kaldırma, mini sıvı bolusu (250 mL) yanıtı veya yatak başı POCUS/EKO kullan!',
        'NİKB Ölçüm Hatası: Hızlı veya çok düzensiz AF’de osilometrik manşon tansiyonu sıkça hatalı veya ölçülemez çıkar; majör cerrahide veya RVR’de erken **invaziv arteriyel kateter** takılması hemodinamik güvenliği dramatik artırır.',
      ],
    },
  ],
  quickChecklist: [
    'Son DOAC / Varfarin dozunun tam tarihi ve saati doğrulandı; PAUSE/ASRA kesinti penceresine (nöroaksiyel blok için DOAC ≥ 72–96 sa, INR ≤ 1,4) uyuldu ve non-valvüler AF’de gereksiz heparin köprülemesi yapılmadı.',
    'Kronik hız kontrol ajanları (β-bloker / Diltiazem / Digoksin) ameliyat sabahı verildi; K⁺ ≥ 4,0 mEq/L, Mg²⁺ ≥ 2,0 mg/dL ve CrCl kontrol edildi.',
    'Atriyal kick kaybı nedeniyle övolemi korundu; AF’de PPV/SVV’nin geçersiz olduğu ve NİKB’nin yanılabileceği gözetildi.',
    'Hipotansiyonda Efedrin yerine Fenilefrin/Noradrenalin, NMB reversalinde Atropin/Neostigmin yerine Sugammadeks tercih edildi.',
    'Akut AF-RVR’de instabilse anında 120–200 J senkronize şok; stabilse tetikleyici düzeltimi + LVEF ≥ %40’ta Esmolol/Diltiazem, HFrEF’te IV Amiodaron uygulandı (> 24 sa stabil AF’de TEE/OAC olmadan elektif şok yapılmadı).',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (İntra-Op AF-RVR Hız Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Wolff-Parkinson-White (Pre-Eksite AF / “FBI” Tuzağı!)', href: '#arac=comorbidities&sub=wolff-parkinson-white', badge: 'Komorbidite' },
    { label: 'Multifokal Atriyal Taşikardi (AF Ayırıcı Tanısı!)', href: '#arac=comorbidities&sub=multifocal-atrial-tachycardia', badge: 'Komorbidite' },
    { label: 'Mitral Stenoz (AF’de Flash Pulmoner Ödem!)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'Protez Kalp Kapakları (Mekanik Kapak Köprüleme İstisnası)', href: '#arac=comorbidities&sub=prosthetic-heart-valves', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS. Eur Heart J. 2024;45(36):3314–3414.',
      note: 'AF-CARE yaklaşımı, CHA₂DS₂-VA skoru, < 24 saat kardiyoversiyon tromboemboli penceresi, HFrEF’te Diltiazem/Verapamil yasağı ve POAF yönetimi.',
    },
    {
      type: 'trial',
      citation:
        'Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative Management of Patients With Atrial Fibrillation Receiving a Direct Oral Anticoagulant (PAUSE Study). JAMA Intern Med. 2019;179(11):1469–1478.',
      note: 'DOAC kullanan AF hastalarında heparin köprülemesi olmadan standart perioperatif kesinti ve yeniden başlama güvenliği.',
    },
    {
      type: 'trial',
      citation:
        'Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative Bridging Anticoagulation in Patients with Atrial Fibrillation (BRIDGE Trial). N Engl J Med. 2015;373(9):823–833.',
      note: 'Non-valvüler AF’de Varfarin kesintisinde rutin LMWH köprülemesinin tromboemboliyi azaltmadan majör kanamayı artırması.',
    },
    {
      type: 'trial',
      citation:
        'Van Gelder IC, Groenveld HF, Crijns HJ, et al. Lenient versus Strict Rate Control in Patients with Atrial Fibrillation (RACE II). N Engl J Med. 2010;362(15):1363–1373.',
      note: 'Asemptomatik kalıcı AF’de istirahat < 110/dk esnek hız kontrolünün < 80/dk sıkı kontrole eşdeğerliği.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'AF’de atriyal kick kaybı, perioperatif hız kontrol ajanları, PPV/NİKB kısıtlılıkları ve anestezi yönetimi.',
    },
  ],
};
