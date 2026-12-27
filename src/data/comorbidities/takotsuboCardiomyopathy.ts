import { ComorbidityDefinition } from '../../types/comorbidities';

export const takotsuboCardiomyopathy: ComorbidityDefinition = {
  id: 'takotsubo-cardiomyopathy',
  name: 'Takotsubo (Stres) Kardiyomiyopatisi',
  englishName:
    'Takotsubo (Stress) Cardiomyopathy (Broken Heart Syndrome · Apical Ballooning) — Catecholamine Surge Ban, Dynamic LVOT/SAM Trap (15–20%), Severe QTc Prolongation & Non-Catecholamine Rescue',
  shortCode: 'Takotsubo (Stres) KMP',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Takotsubo',
    'Takotsubo Kardiyomiyopatisi',
    'Takotsubo Sendromu',
    'Stres Kardiyomiyopatisi',
    'Kırık Kalp Sendromu',
    'Apikal Balonlaşma',
    'Takotsubo Cardiomyopathy',
    'Stress Cardiomyopathy',
    'Broken Heart Syndrome',
    'InterTAK',
    'Katekolamin Kardiyomiyopatisi',
  ],
  tags: [
    { label: 'Katekolamin Fırtınası Tetikler! · %15–20 LVOT/SAM Obstrüksiyonu → EKO Görmeden İnotrop KESİNLİKLE ✕!', tone: 'rose' },
    { label: 'LVOT Varsa: Sıvı + Fenilefrin + Esmolol · LVOT Yoksa: Levosimendan / MCS (Katekolamin Kaçın!)', tone: 'amber' },
    { label: 'Ağır QTc Uzaması (> 500 msn → Torsades!) · Apikal Trombüs · Epinefrinli Lokal Anestezik ✕!', tone: 'indigo' },
    { label: 'InterTAK Uluslararası Konsensüsü · ESC HF · Akut Fazda 4–8 Hafta Elektif ERTELE', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'International Expert Consensus Document on Takotsubo Syndrome (InterTAK · Eur Heart J 2018) · ESC HF · Stoelting’s 8e',
  summary:
    'Takotsubo (Stres) Kardiyomiyopatisi, obstrüktif koroner arter hastalığı olmadan yoğun emosyonel, fiziksel veya PERİOPERATİF KATEKOLAMİN DEŞARJI (ağrı, yüzeyel anestezi, zor entübasyon, anafilakside/lokal infiltrasyonda Epinefrin, feokromositoma, subaraknoid kanama) sonucu gelişen akut, tipik olarak 4–8 haftada geri dönen sol ventrikül apikal (veya mid-ventriküler/bazal) balonlaşmasıdır. Olguların %85–90’ı postmenopozal kadınlardır ve hastane içi mortalitesi akut STEMI’ye yakındır (%4–5!). Anesteziyolog için en kritik beş kural şunlardır: (1) ÖLÜMCÜL LVOT/SAM TUZAĞI (%15–20): Hiperkontraktil bazal segment + akinetik apeks dinamiği nedeniyle hastaların %15–20’sinde akut LVOT obstrüksiyonu ve SAM bulunur — EKO/TEE ile LVOT gradienti dışlanmadan KESİNLİKLE Epinefrin, Dobutamin, Dopamin veya Milrinon VERİLMEZ (katekolaminler hem primer toksisiteyi hem SAM’i katlayıp hastayı öldürür!); (2) İki Kollu Şok Tedavisi — LVOT obstrüksiyonu VARSA HOCM gibi (sıvı + Fenilefrin/Vazopresin + Esmolol), LVOT YOKSA katekolamin dışı inotrop Levosimendan veya erken Impella/VA-ECMO!; (3) AĞIR QTc UZAMASI (> 500 msn → Torsades de Pointes!) nedeniyle tüm QT uzatan ilaçlar yasaktır; (4) Perioperatif rekürrens (%5–10) riski taşıyan öykülü hastalarda derin stres/katekolamin blokajı (anksiyoliz, rejyonal analjezi, Epinefrinli lokal anestezikten kaçınma, pürüzsüz entübasyon/ekstübasyon) esastır; (5) Akut Takotsubo atağında elektif cerrahi LVEF ve QTc tamamen normale dönene kadar (4–8 hafta) ertelenir.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — EKO GÖRMEDEN KATEKOLAMİN İNOTROP YASAĞI (LVOT/SAM!), AĞIR QTc / TORSADES VE EPİNEFRİNSİZ ANESTEZİ',
    message:
      '1) TAKOTSUBO HASTASINDA HİPOTANSİYON GELİŞTİĞİNDE EKO / TEE İLE LVOT OBSTRÜKSİYONUNU (%15–20!) DIŞLAMADAN ASLA EPİNEFRİN, DOBUTAMİN, DOPAMİN VEYA EFEDRİN VERME! KATEKOLAMİN İNOTROPLARI HEM MİYOKARD TOKSİSİTESİNİ DERİNLEŞTİRİR HEM SAM OBSTRÜKSİYONUNU TAM TIKANMAYA GÖTÜRÜR! 2) LVOT OBSTRÜKSİYONU VARSA: SIVI + FENİLEFRİN / VAZOPRESİN + ESMOLOL! LVOT YOKSA: KATEKOLAMİN DIŞI LEVOSİMENDAN VEYA ERKEN MEKANİK DESTEK (IMPELLA / VA-ECMO)! 3) AKUT TAKOTSUBO’DA AĞIR QTc UZAMASI (> 500 msn) VE TORSADES DE POİNTES RİSKİ ÇOK YÜKSEKTİR → ONDANSETRON, HALOPERİDOL, DROPERİDOL, MAKROLİD VE SEVOFLURAN/QT UZATAN KOMBINASYONLARA AZAMİ DİKKAT + IV MAGNEZYUM! 4) CERRAHİNİN EPİNEFRİNLİ LOKAL ANESTEZİK İNFİLTRASYONU VE YETERSİZ ANALJEZİ TAKOTSUBO ATAĞINI DOĞRUDAN TETİKLER → EPİNEFRİNSİZ LOKAL + GÜÇLÜ REJYONAL / OPİOİD STRES BLOKAJI!',
  },
  cockpitHighlights: [
    {
      label: 'LVOT / SAM Tuzağı (%15–20)',
      value: 'EKO Önce · Katekolamin ✕!',
      detail: 'LVOT varsa: Sıvı + Fenilefrin + Esmolol! LVOT yoksa: Levosimendan / MCS (Epinefrin/Dobutamin toksik!).',
      tone: 'rose',
    },
    {
      label: 'Ağır QTc & Torsades',
      value: 'QTc > 500 msn · Mg²⁺ & K⁺!',
      detail: 'Torsades de Pointes riski zirvede! Ondansetron/Haloperidol ✕ · K⁺ ≥ 4,2 · Mg²⁺ > 2,2 · Yapışık pedler!',
      tone: 'amber',
    },
    {
      label: 'Stres & Katekolamin Blokajı',
      value: 'Epinefrinli Lokal ✕ · Rejyonal ✓',
      detail: 'Anksiyoliz + rejyonal blok + pürüzsüz entübasyon/ekstübasyon (nüks riski %5–10!). Feokromositomayı dışla!',
      tone: 'indigo',
    },
    {
      label: 'Erteleme & Trombüs',
      value: 'Akut Faz: 4–8 Hf ERTELE!',
      detail: 'LVEF ve QTc normale dönene kadar bekle! Akinetik apekste mural trombüs (antikoagülan!) kontrol et.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Katekolamin Aracılı Miyokard Sersemlemesi (Beta-2 Reseptör Anahtar Değişimi): Ani aşırı katekolamin fırtınasında, özellikle sol ventrikül apeksinde yoğun bulunan beta-2 adrenerjik reseptörler uyarıcı Gs yolağından inhibitör Gi yolağına geçer ("biased agonism"). Sonuç olarak apeks ve mid-ventrikül akinetik/balonlaşmış hale gelirken bazal segment hiperkontraktil kalır — bu nedenle eksojen Epinefrin/Dobutamin vermek patogenezi doğrudan körükler!',
    'İki Zıt Hemodinamik Şok Fenotipi (%15–20 LVOT/SAM vs Primer Pompa Yetmezliği): Hiperkontraktil bazal segmentin daralttığı çıkış yolunda mitral yaprakçık septuma çekilirse (SAM) ağır LVOT obstrüksiyonu ve MY oluşur (HOCM gibi: sıvı + Fenilefrin + Esmolol ile düzelir, inotrop öldürür!). LVOT obstrüksiyonu olmayan kardiyojenik şokta ise katekolamin yükünü artırmamak için kalsiyum duyarlaştırıcı Levosimendan veya erken Impella/VA-ECMO tercih edilir (InterTAK Konsensüsü).',
    'İntraoperatif / Perioperatif Tetikleyiciler: Ameliyathanede Takotsubo en sık zor entübasyon, yüzeyel anestezi/ağrı, cerrahın mukozaya/cilde yüksek doz Epinefrinli lokal anestezik enjeksiyonu, anafilaksi tedavisinde tekrarlayan yüksek doz Epinefrin, feokromositoma krizi veya akut subaraknoid kanama sırasında ortaya çıkar.',
    'Ağır Repolarizasyon Bozukluğu (QTc > 500 msn) ve Apikal Trombüs: Akut ataktan sonraki ilk 24–72 saatte derin dev simetrik T negatiflikleri ve aşırı QTc uzaması gelişerek Torsades de Pointes/VF’ye yol açabilir; ayrıca akinetik apekste %3–5 oranında mural trombüs ve sistemik inme görülür.',
  ],
  severityClassification: {
    title: 'Takotsubo Sendromu Klinik Fazı ve Hemodinamik Fenotipine Göre Yönetim',
    rows: [
      {
        stage: 'Akut Faz (İlk 48–72 Saat · LVEF Düşük, QTc > 500 msn) — LVOT Obstrüksiyonu YOK',
        criteria: 'Apikal balonlaşma, yeni ST elevasyonu/T negatifliği, hafif-orta hs-cTn yüksekliği, yüksek NT-proBNP; EKO’da LVOT gradienti < 25 mmHg.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK ERTELENİR! Acil şokta katekolamin inotroplardan kaçın → Levosimendan (yüklemesiz) veya erken Impella/VA-ECMO; sıkı QT koruması + IV Magnezyum!',
      },
      {
        stage: 'Akut Faz + Dinamik LVOT Obstrüksiyonu / SAM (%15–20!)',
        criteria: 'EKO/TEE’de hiperkontraktil bazal segment + SAM + LVOT gradienti ≥ 30–40 mmHg + ağır eksantrik MY + refrakter şok.',
        anestheticImplication:
          'İNOTROP KESİNLİKLE YASAK! HOCM gibi yönet: 250–500 mL sıvı + Fenilefrin/Vazopresin + kısa etkili Esmolol; şok sürerse mekanik destek!',
      },
      {
        stage: 'Subakut İyileşme Fazı (1.–6. Hafta · Kısmi Toparlanma)',
        criteria: 'LVEF düzelmekte ancak tam normale dönmemiş veya QTc hâlâ > 460–480 msn ya da apikal mural trombüs takibi sürüyor.',
        anestheticImplication:
          'Elektif cerrahi LVEF ≥ %50, duvar hareketi normal, trombüs yok ve QTc normale dönene kadar (genellikle 4–8 hafta) ertelenir.',
      },
      {
        stage: 'Geçirilmiş / Tam İyileşmiş Takotsubo Öyküsü (LVEF & QTc Normal)',
        criteria: 'EKO normale dönmüş, ancak %5–10 yıllık/stresle nüks riski mevcut.',
        anestheticImplication:
          'Elektif cerrahiye uygun — ancak tam "katekolamin-koruyucu" protokol şart: güçlü pre-op anksiyoliz, rejyonal blok, Epinefrinli lokal ✕, pürüzsüz entübasyon/ekstübasyon ve post-op ağrı kontrolü!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut Takotsubo’da Elektif Cerrahiyi LVEF ve QTc Tamamen Normale Dönene Kadar (4–8 Hafta) Ertele',
      content:
        'Akut fazda komplikasyon oranı (kardiyojenik şok, Torsades/VF, LVOT/SAM, serbest duvar rüptürü, apikal trombüs) akut STEMI ile eşdeğerdir. Güncel EKO’da LVEF ve duvar hareketleri normale dönüp QTc düzelmeden elektif girişim yapılmaz.',
    },
    {
      number: 2,
      title: 'Hipotansiyonda EKO / TEE ile LVOT Görmeden ASLA Epinefrin / Dobutamin / Efedrin Verme',
      content:
        'Takotsubo’da eksojen katekolamin inotropları hem primer beta-2 miyokard toksisitesini ağırlaştırır hem de %15–20 hastada bulunan LVOT/SAM obstrüksiyonunu ölümcül tıkanmaya sürükler. Önce acil TEE/FOZUS ile LVOT gradientini gör!',
    },
    {
      number: 3,
      title: 'İki Farklı Kurtarma Yolu: LVOT Varsa Fenilefrin + Esmolol · LVOT Yoksa Levosimendan / MCS',
      content:
        'LVOT obstrüksiyonu ve SAM saptanırsa sıvı bolusu + saf alfa-agonist Fenilefrin/Vazopresin + kısa etkili Esmolol uygula (diüretik ve Nitrogliserin YASAK!). LVOT yoksa ve ağır şok geliştiyse katekolamin tırmandırmak yerine Levosimendan veya erken Impella/VA-ECMO kullan (InterTAK Konsensüsü).',
    },
    {
      number: 4,
      title: 'Torsades de Pointes Koruması — QTc > 500 msn İçin Sıfır QT Uzatan İlaç + IV Magnezyum',
      content:
        'Akut ve subakut Takotsubo’da QTc sıklıkla 500–600 msn’ye uzar. Ondansetron, Haloperidol, Droperidol, Amiodaron (zorunlu değilse), makrolidler ve florokinolonlardan kaçın; K⁺ ≥ 4,2 mEq/L, Mg²⁺ > 2,2 mg/dL koru ve yapışık defibrilatör pedleri hazır tut!',
    },
    {
      number: 5,
      title: 'Nüksü Önlemek İçin Mutlak Stres & Katekolamin Blokajı — Cerrahın Epinefrinli Lokalini Durdur!',
      content:
        'Geçirilmiş Takotsubo öykülü her hastada pre-op anksiyoliz (düşük doz Midazolam), uygun vakada rejyonal/epidural analjezi, cerraha Epinefrinli lokal anestezik/nazal vazokonstriktör kullanmaması uyarısı, derin opioidli entübasyon ve pürüzsüz normotermik ekstübasyon standarttır.',
    },
    {
      number: 6,
      title: 'İntraoperatif Akut Mİ ve Feokromositomayı Mutlaka Dışla',
      content:
        'Ameliyathanede yeni ST elevasyonu ve apikal balonlaşma görüldüğünde koroner anjiyografi ile akut LAD tıkanıklığı dışlanmadan kesin "Takotsubo" tanısı konulamaz! Ayrıca tekrarlayan veya açıklanamayan perioperatif hipertansif Takotsubo’da gizli feokromositoma mutlaka taranmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Katekolamin & Sempatik Tonus',
      direction: 'down',
      target: 'Endojen ve eksojen katekolamin sıçramasını sıfırla (ağrı ✕, anksiyete ✕, Epinefrin ✕)',
      rationale:
        'Aşırı adrenerjik uyarı hem hastalığın primer tetikleyicisi hem de akut fazda mortalite ve nüks nedenidir.',
    },
    {
      parameter: 'Preload & Afterload (LVOT Durumuna Göre!)',
      direction: 'avoid_swing',
      target: 'LVOT Varsa: Dolu Preload + Yüksek SVR (Fenilefrin) · LVOT Yoksa: Övolemik + MAP ≥ 65 mmHg',
      rationale:
        'Tek bir reçete yoktur; acil EKO/TEE ile LVOT/SAM varlığına göre hemodinamik yön seçilir.',
    },
    {
      parameter: 'Kalp Hızı & QTc / Ritim',
      direction: 'down',
      target: 'Sinüs ritmi · 60–80/dk · K⁺ ≥ 4,2 mEq/L · Mg²⁺ > 2,2 mg/dL · QT uzatan ilaç ✕',
      rationale:
        'Bradikardi + uzun QTc Torsades de Pointes’i, taşikardi ise LVOT/SAM ve miyokard O₂ açığını tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Eksojen Katekolamin İnotroplar (Epinefrin, Dobutamin, Dopamin, İzoproterenol, Efedrin)',
        detail:
          'Hem primer beta-2 miyokard sersemlemesini ağırlaştırır hem %15–20 hastadaki LVOT/SAM obstrüksiyonunu ölümcül düzeyde şiddetlendirir (InterTAK Class III — Kaçın!).',
        alternative: 'LVOT’ta Fenilefrin/Vazopresin + Esmolol; LVOT’suz şokta Levosimendan veya erken MCS.',
      },
      {
        agent: 'Cerrahi Epinefrinli Lokal Anestezik İnfiltrasyonu / Topikal Kokain-Epinefrin',
        detail:
          'Perioperatif Takotsubo atağının ve nüksünün en iyi belgelenmiş iyatrojenik tetikleyicisidir.',
        alternative: 'Epinefrinsiz düz Lidokain / Ropivakain / Bupivakain.',
      },
      {
        agent: 'QT Uzatan İlaçlar (Ondansetron, Droperidol, Haloperidol, Makrolidler, Florokinolonlar)',
        detail:
          'Akut/subakut Takotsubo’da (QTc > 500 msn) ani Torsades de Pointes ve VF tetikler.',
        alternative: 'PONV’da Deksametazon + Propofol TIVA (QT-nötr!).',
      },
      {
        agent: 'Ketamin, Desfluran (Hızlı Artış) ve Panküronyum',
        detail:
          'Endojen sempatik aktivasyon ve katekolamin deşarjıyla akut atak veya nüks tetikler.',
        alternative: 'Propofol TIVA (veya Etomidat) + Remifentanil/Fentanil + Roküronyum/Sugammadeks.',
      },
      {
        agent: 'Nitrogliserin ve Diüretikler — LVOT Obstrüksiyonu Varsa!',
        detail:
          'Preload ve afterload’ı düşürerek dinamik SAM obstrüksiyonunu şiddetlendirir.',
        alternative: 'Yalnızca EKO ile LVOT obstrüksiyonu dışlanmış ve pulmoner ödem varsa dikkatle kullanılır.',
      },
    ],
    caution: [
      {
        agent: 'Sevofluran (Akut Uzun QTc Varlığında)',
        detail:
          'Klinik dozlarda hafif QTc uzaması yapabilir; QTc > 500 msn olan akut/subakut vakada Propofol TIVA QTc açısından daha güvenlidir.',
        alternative: 'Propofol + Remifentanil TIVA (QT-nötr + düşük PONV!).',
      },
      {
        agent: 'Noradrenalin',
        detail:
          'Hafif beta-1 etkisi nedeniyle izole LVOT obstrüksiyonunda Fenilefrin ve Vazopresin daha önceliklidir; ancak LVOT dışlanmış vazoplejik şokta düşük doz kullanılabilir.',
        alternative: 'LVOT varsa Fenilefrin / Vazopresin.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil / Fentanil TIVA (Özellikle QTc Uzaması ve Nüks Önlemede)',
        detail:
          'QTc’yi uzatmaz, sempatik/stres yanıtını kusursuz baskılar ve PONV (ek QT uzatan antiemetik ihtiyacı!) riskini düşürür.',
      },
      {
        agent: 'Periferik Sinir Blokları / Epidural Analjezi (Epinefrinsiz Solüsyonla!)',
        detail:
          'Cerrahi stres ve postoperatif ağrı kaynaklı katekolamin deşarjını en etkin biçimde keser.',
      },
      {
        agent: 'Fenilefrin / Vazopresin + Esmolol (LVOT Obstrüksiyonlu Şokta)',
        detail:
          'Afterload’ı artırıp kalp hızını ve bazal hiperkontraktiliteyi sakinleştirerek SAM’i hızla çözer.',
      },
      {
        agent: 'Levosimendan (LVOT Obstrüksiyonu Dışlanmış Kardiyojenik Şokta) + IV Magnezyum Sülfat',
        detail:
          'Katekolamin reseptörlerini uyarmadan inotropi sağlar (yüklemesiz!); IV Magnezyum (2 g) Torsades de Pointes’i önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler ve ACEi / ARB (İyileşme ve Nüks Koruması İçin)',
        action: 'continue',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi/ARB CERRAHİ RİSKE GÖRE',
        timing: 'Beta-bloker ameliyat sabahı kesinlikle devam (katekolamin koruması!); ACEi/ARB yüksek hipotansiyon riskinde bireyselleştirilir',
        rationale:
          'Sempatik sıçramayı ve perioperatif nüksü baskılar.',
      },
      {
        drugClass: 'Antikoagülanlar (LV Apikal Mural Trombüs Saptananlarda)',
        action: 'individualize',
        actionLabel: 'TROMBÜS ÇÖZÜLENE KADAR ELEKTİF ERTELE — ASRA 2025',
        timing: 'Aktif apikal trombüs (< 3 ay) varsa elektif ertelenir; acilde kesim süresi minimumda tutulur',
        rationale: 'Akinetik apekste tromboembolik inme riski yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut veya Subakut Takotsubo Atağı (LVEF Hâlâ < %50, Duvar Hareket Kusuru, QTc > 480–500 msn veya Apikal Trombüs)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (4–8 Hafta)',
      detail:
        'EKO’da LVEF ve duvar hareketleri normale dönüp QTc düzelene kadar elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Tam İyileşmiş Geçirilmiş Takotsubo Öyküsü (LVEF Normal, QTc Normal, Trombüs Yok)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Katekolamin-Bloke Stres Korumalı Protokolle',
      detail:
        'Anksiyoliz, Epinefrinsiz lokal, rejyonal/TIVA stres blokajı ve pürüzsüz ekstübasyonla güvenle yürütülür.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Önceki Takotsubo atağının tetikleyicisini (stres, önceki ameliyat, Epinefrinli lokal, anafilaksi, feokromositoma?) ve tarihini sorgula.',
        'Atak sonrası kontrol EKO’sunda LVEF’nin tam normale döndüğünü ve apikal trombüs kalmadığını doğrula.',
      ],
      diagnosticsAndLabs: [
        'Güncel 12 derivasyonlu EKG (QTc ölçümü — < 460 msn olmalı! — rezidüel T negatifliği), güncel Transtorasik EKO (LVEF, duvar hareketi, LVOT gradienti, apikal trombüs) ve K⁺/Mg²⁺.',
      ],
      optimizationAndConsults: [
        'Ameliyat sabahı etkin anksiyoliz (düşük doz Midazolam + sakin iletişim), cerrahla Epinefrinsiz lokal anestezik kullanımı teyidi ve kronik Beta-bloker devamı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal anestezi (Epinefrinsiz solüsyonla!) veya QT-nötr Propofol + Remifentanil TIVA ile tam stres/katekolamin blokajı.',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG (ST ve QTc/aritmi izlemi), akut/subakut acil vakada indüksiyon öncesi arter hattı, yapışık defibrilatör pedleri ve hazır TEE.',
      ],
      airwayManagement: [
        'Laringoskopi katekolamin sıçramasını sıfırlayan derin opioid + IV Lidokain ile pürüzsüz entübasyon.',
      ],
      inductionAndMaintenance: [
        'Propofol + Remifentanil/Fentanil (akut şokta Etomidat); tüm QT uzatan ilaçlar ve eksojen Epinefrin/Efedrin yasak; hipotansiyonda önce TEE ile LVOT bak!',
      ],
      ventilationFluidPosition: [
        'Normoksi, normokapni, aktif ısıtma (> 36,5 °C — soğuk titremesi güçlü katekolamin tetikleyicisidir!) ve övolemik sıvı dengesi.',
      ],
      emergenceAndExtubation: [
        'Öksürük, ağrı ve hipertansiyon sıçraması olmadan (düşük doz Remifentanil veya Lidokain + etkin rejyonal analjezi + Sugammadeks) sakin ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Akut/subakut vakada zorunlu 24–48 saat YBÜ / koroner yoğun bakım (Torsades/QTc ve geç şok takibi); iyileşmiş öykülü majör cerrahide 24 saat telemetri ve hs-cTn/EKG kontrolü.',
      ],
      analgesiaStrategy: [
        'Agresif multimodal/rejyonal analjezi (ağrı = katekolamin = nüks!); QT uzatan antiemetiklerden kaçın.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni göğüs ağrısı, açıklanamayan hipotansiyon, desatürasyon veya yeni T negatifliği/QT uzamasında acil 12 derivasyonlu EKG, hs-cTn ve yatak başı EKO ile nüks Takotsubo vs Mİ taranır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'takotsubo-shock-two-pathways',
      title: 'Ameliyathanede Takotsubo Şoku: EKO’ya Göre İki Farklı Yol',
      badge: 'InterTAK Algoritması',
      tone: 'rose',
      items: [
        'YOL A — LVOT Obstrüksiyonu / SAM VAR (%15–20): Katekolaminleri (Epinefrin/Dobutamin/Dopamin) ve Nitrat/Diüretiği DERHAL DURDUR → 250–500 mL sıvı + Fenilefrin veya Vazopresin + kısa etkili Esmolol! Yanıt yoksa erken mekanik destek (Impella / VA-ECMO).',
        'YOL B — LVOT Obstrüksiyonu YOK (Primer Apikal Pompa Yetmezliği): Eksojen katekolamin yükünü artırmaktan kaçın → katekolamin dışı inotrop Levosimendan (yüklemesiz 0,05–0,2 mcg/kg/dk) + gereğinde düşük doz Noradrenalin/Vazopresin; laktat düşmüyorsa erken Impella veya VA-ECMO (geri dönüşlü hastalık olduğu için MCS köprülemesi mükemmel sağkalım verir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Takotsubo Şoku, LVOT/SAM veya Uzun QT Torsades de Pointes Krizi',
    subtitle: 'Stres/Epinefrin sonrası ani ST elevasyonu, apikal balonlaşma, refrakter şok veya polimorfik VT (Torsades)',
    triggers: [
      'Cerrahi Epinefrin infiltrasyonu, anafilaksi Epinefrini, zor entübasyon/ağrı veya gizli feokromositoma',
      'QTc > 500 msn + Ondansetron/Haloperidol veya hipokalemi/hipomagnezemi',
    ],
    recognition: [
      'Yeni ST elevasyonu/derin T negatifliği, QTc > 500 msn, ani refrakter hipotansiyon veya polimorfik VT (Torsades)',
      'Acil TEE’de apikal akinezi/balonlaşma + hiperkontraktil bazal segment (± SAM / LVOT gradienti)',
    ],
    immediateSteps: [
      'Torsades de Pointes varsa: Nabızsız/instabilse derhal defibrilasyon + anında 2 g IV Magnezyum Sülfat (1–2 dk’da!) + K⁺ ≥ 4,2 mEq/L + bradikardiye bağlıysa geçici overdrive pacing (90–100/dk)!',
      'Şokta TÜM Epinefrin/Dobutamin/Efedrin infüzyonlarını DURDUR ve acil TEE/FOZUS ile 60 saniyede LVOT obstrüksiyonunu kontrol et.',
      'LVOT/SAM VARSA: 500 mL sıvı + Fenilefrin/Vazopresin + Esmolol; LVOT YOKSA: Levosimendan (yüklemesiz) + erken Impella / VA-ECMO şok ekibi!',
      'Akut LAD tıkanıklığını dışlamak için stabilizasyonla birlikte acil kardiyoloji / koroner anjiyografi konsültasyonu başlat.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ & AKS Acil Protokolüne Git',
  },
  quickChecklist: [
    'Akut Takotsubo atağından bu yana ≥ 4–8 hafta geçtiği, güncel EKO’da LVEF’nin normale döndüğü, apikal trombüs olmadığı ve QTc < 460 msn olduğu doğrulandı.',
    'Cerrahla Epinefrinsiz lokal anestezik kullanımı teyit edildi.',
    'Epinefrin/Dobutamin/Efedrin, Ketamin ve tüm QT uzatan ilaçlar (Ondansetron, Haloperidol, Droperidol) yasaklandı.',
    'Etkin anksiyoliz, rejyonal blok (Epinefrinsiz) veya QT-nötr Propofol + Remifentanil TIVA + Deksametazon PONV planlandı.',
    'K⁺ ≥ 4,2 mEq/L, Mg²⁺ > 2,2 mg/dL, aktif ısıtma (> 36,5 °C) ve akut/yüksek riskli vakada arter hattı + yapışık pedler + hazır TEE kuruldu.',
  ],
  contextualLinks: [
    {
      label: 'Hipertrofik Kardiyomiyopati — HCM / HOCM (LVOT / SAM Kurtarma Protokolü)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Uzun QT Sendromu — LQTS (Torsades de Pointes & QT-Nötr Anestezi)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi · Kanalopati',
    },
    {
      label: 'Feokromositoma (Sekonder Katekolamin Takotsubo Dışlanması!)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (Erken MCS Köprülemesi)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İntraoperatif Mİ & AKS Krizi — Acil Protokol (Akut Ayırıcı Tanı)',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Esmolol (LVOT/SAM & Stres Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Levosimendan (LVOT’suz Takotsubo Şoku 1. Seçenek İnotrop)',
      href: '#tedavi=levosimendan',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (LVOT/SAM Saf Afterload Desteği)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Propofol (QT-Nötr TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Ghadri JR, Wittstein IS, Prasad A, et al. International Expert Consensus Document on Takotsubo Syndrome (Part I & II). Eur Heart J. 2018;39(22):2032-2062.',
      type: 'guideline',
      note: 'InterTAK tanı/risk kriterleri, LVOT/SAM vs primer şok algoritması, katekolamin inotrop yasağı, Levosimendan ve MCS.',
    },
    {
      citation:
        'Hessel EA. Takotsubo cardiomyopathy and its relevance to anesthesiology: a narrative review. Can J Anaesth. 2016;63(9):1059-1074.',
      type: 'guideline',
      note: 'Perioperatif Takotsubo tetikleyicileri (Epinefrinli lokal, zor entübasyon, anafilaksi), QT koruması ve nüks önleme.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Stress (Takotsubo) Cardiomyopathy.',
      type: 'textbook',
      note: 'Stres blokajı, TIVA/rejyonal önceliği ve perioperatif TEE ile LVOT ayrımı.',
    },
  ],
};
