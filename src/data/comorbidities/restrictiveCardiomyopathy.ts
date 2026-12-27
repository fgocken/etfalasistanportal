import { ComorbidityDefinition } from '../../types/comorbidities';

export const restrictiveCardiomyopathy: ComorbidityDefinition = {
  id: 'restrictive-cardiomyopathy',
  name: 'Restriktif Kardiyomiyopati (RCM) ve Kardiyak Amiloidoz (ATTR / AL · ORPHA:217635)',
  englishName:
    'Restrictive Cardiomyopathy (RCM) & Cardiac Amyloidosis (ATTR / AL · ORPHA:217635) — Fixed Stroke Volume, Heart-Rate Dependent Output, Digoxin/CCB Toxicity, Autonomic Neuropathy & Macroglossia Airway',
  shortCode: 'Restriktif KMP & Amiloidoz',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:217635',
  aliases: [
    'Restriktif Kardiyomiyopati',
    'Restrictive Cardiomyopathy',
    'RCM',
    'RKMP',
    'Kardiyak Amiloidoz',
    'Cardiac Amyloidosis',
    'Amiloidoz',
    'ATTR',
    'ATTRwt',
    'ATTRv',
    'AL Amiloidoz',
    'Transtiretin',
    'Tafamidis',
    'Hemokromatoz',
    'Endomiyokardiyal Fibrozis',
    'Makroglossi',
    'Faktör X Eksikliği',
    'ORPHA:217635',
    'ORPHA:85447',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:217635) · “Taşlaşmış Ventrikül” → Sabit Atım Hacmi & Hız Bağımlı Debi!', tone: 'indigo' },
    { label: 'Bradikardi (< 65/dk) = Ani Kollaps! · Amiloidozda Digoksin, Verapamil/Diltiazem & Agresif BB ✕!', tone: 'rose' },
    { label: 'AL Amiloidoz: Makroglossi (Zor Hava Yolu!) + Faktör X Kanaması + Otonom Nöropati + AV Blok!', tone: 'amber' },
    { label: 'ESC 2023 Kardiyomiyopati · AHA Amiloidoz Konsensüsü · Orphanet · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'ESC 2023 Kardiyomiyopati Kılavuzu · AHA 2020/2023 Kardiyak Amiloidoz Bildirisi · Orphanet (ORPHA:217635) · Stoelting’s 8e',
  summary:
    'Restriktif Kardiyomiyopati (RCM; ORPHA:217635), ventrikül duvarlarının aşırı sertleşerek diyastolde genişleyemediği, biventriküler doluş basıncının çok yüksek olduğu ve atım hacminin (SV) küçük bir aralıkta SABİT kaldığı en yüksek riskli kardiyomiyopati fenotipidir. Erişkinlerde en sık nedeni Kardiyak Amiloidozdur (ATTR: yaşa bağlı "wild-type" veya kalıtsal transtiretin; AL: plazma hücre diskrazisi/hafif zincir); diğer başlıca nedenler kardiyak sarkoidoz, hemokromatoz, radyoterapi fibrozisi, Fabry/endokardiyal fibroelastozis ve idiyopatik RCM’dir. Perioperatif yönetimin beş ayırt edici gerçeği vardır: (1) SABİT ATIM HACMİ → KALP DEBİSİ KALP HIZINA BAĞIMLIDIR (CO = SV × HR): Bradikardi (< 60–65/dk) ani şok/arrest, aşırı taşikardi (> 110/dk) ise doluş kaybı yapar (dar hedef: 70–95/dk + sinüs ritmi!); (2) ÇOK DAR PRELOAD PENCERESİ: Küçük kanama/spinal vazodilatasyon ani kollaps, aşırı sıvı ise hızla pulmoner ödem ve biventriküler konjesyon yapar; (3) KARDİYAK AMİLOİDOZ İLAÇ TUZAĞI: Amiloid fibrilleri Digoksin ve Kalsiyum Kanal Blokerlerini (Verapamil/Diltiazem) doğrudan bağlayarak ölümcül toksisite, tam AV blok ve derin hipotansiyon oluşturur; agresif Beta-bloker ve ACEi/ARB de sabit atım hacmi ve otonom nöropati nedeniyle çok kötü tolere edilir!; (4) SİSTEMİK AMİLOİDOZ (ÖZELLİKLE AL): Makroglossi ve laringeal amiloid nodülleri (zor entübasyon + frajil mukoza kanaması!), edinilmiş Faktör X eksikliği/koagülopati, nefrotik sendrom/KBH ve derin otonom nöropati; (5) YÜKSEK TAM AV BLOK / ANİ ASİSTOLİ RİSKİ nedeniyle indüksiyon öncesi yapışık pacing/defibrilatör pedleri ve arter hattı zorunludur.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — SABİT ATIM HACMİ (BRADİKARDİ = KOLLAPS!), AMİLOİDOZDA DİGOKSİN/CCB YASAĞI VE MAKROGLOSSİ / FAKTÖR X',
    message:
      '1) TAŞLAŞMIŞ VENTRİKÜLDE ATIM HACMİ SABİT VE KÜÇÜKTÜR → BRADİKARDİ (< 60–65/DK) ANİ KARDİYAK KOLLAPS YAPAR (HEDEF KH: 70–95/DK, SİNÜS RİTMİ)! 2) KARDİYAK AMİLOİDOZDA DİGOKSİN VE VERAPAMİL / DİLTİAZEM KESİNLİKLE YASAKTIR (AMİLOİD FİBRİLLERİNE BAĞLANARAK NORMAL DOZDA ÖLÜMCÜL TOKSİSİTE, TAM AV BLOK VE REFRAKTER ŞOK YAPAR!); AGRESİF BETA-BLOKER DE SABİT DEBİYİ ÇÖKERTİR! 3) İLETİM SİSTEMİ İNFİLTRASYONU NEDENİYLE ANİ TAM AV BLOK VE ASİSTOLİ RİSKİ ÇOK YÜKSEKTİR → İNDÜKSİYON ÖNCESİ YAPIŞIK TRANSKUTANÖZ PACİNG / DEFİBRİLATÖR PEDLERİ! 4) AL AMİLOİDOZDA MAKROGLOSSİ + LARİNGEAL NODÜLLER (ZOR HAVA YOLU + FRAJİL KANAMA → VL / UYANIK FOB!) VE EDİNİLMİŞ FAKTÖR X EKSİKLİĞİ (NÖRAKSİYEL ÖNCESİ KOAGÜLASYON ŞART!) UNUTULMAMALIDIR! 5) OTONOM NÖROPATİ + SABİT SV NEDENİYLE İNDÜKSİYON ÖNCESİ ARTER HATTI VE HAZIR NORADRENALİN / FENİLEFRİN ZORUNLUDUR!',
  },
  cockpitHighlights: [
    {
      label: 'Sabit Atım Hacmi (SV)',
      value: 'KH 70–95/dk · Bradikardi ✕!',
      detail: 'CO = SV × HR! Bradikardi ani şok, aşırı taşikardi (> 110) doluş kaybı yapar. Sinüs ritmi + dar preload!',
      tone: 'rose',
    },
    {
      label: 'Amiloidoz İlaç Yasağı',
      value: 'Digoksin ✕ · Verapamil/Dilt ✕!',
      detail: 'Amiloid fibriline bağlanıp toksisite/AV blok yapar! Agresif Beta-bloker & ACEi/ARB kötü tolere edilir.',
      tone: 'amber',
    },
    {
      label: 'AL Amiloidoz: Hava Yolu & Kanama',
      value: 'Makroglossi · Faktör X · Otonom',
      detail: 'Büyük sert dil + laringeal nodül (VL/FOB!) · FX eksikliği/damar frajilitesi · Derin ortostatik hipotansiyon!',
      tone: 'indigo',
    },
    {
      label: 'İletim & Monitör',
      value: 'Yapışık Pacing Pedi · Arter + TEE',
      detail: 'Yüksek AV blok/asistoli riski! Neostigmin ✕ (Sugammadeks!) · Yüksek spinal ✕ · Etomidat + Noradrenalin.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    '“Taşlaşmış Ventrikül” ve Sabit Düşük Atım Hacmi: Miyokardın amiloid fibrilleri (ATTR/AL), fibrozis, demir (hemokromatoz) veya granülomla (sarkoidoz) infiltrasyonu ventrikülleri sert ve genişleyemez hale getirir. Doluş yalnızca erken diyastolde ani ve kısa gerçekleşir ("dip-and-plateau" / karekök işareti), sol ve sağ ventrikül diyastol sonu basınçları çok yüksektir (sıklıkla LVEDP > RVEDP > 5 mmHg). Atım hacmi artırılamadığından kalp debisi doğrudan kalp hızına (70–95/dk) ve yüksek-normal preload’a bağımlıdır.',
    'Kardiyak Amiloidoz (ATTR vs AL) Kırmızı Bayrakları: EKO’da "kalın duvarlı LV (≥ 12–15 mm) + korunmuş LVEF" görünmesine rağmen EKG’de DÜŞÜK QRS VOLTAJI ("voltaj-kütle uyumsuzluğu"), apikal koruma ("cherry-on-top" strain paterni), bilateral karpal tünel sendromu, lomber spinal stenoz, biseps tendon rüptürü (ATTR) veya nefrotik proteinüri/makroglossi/periorbital purpura (AL) amiloidozun imzasıdır — HCM veya sıradan HFpEF ile karıştırılması ölümcül ilaç hatalarına (Digoksin, Verapamil, agresif BB) yol açar!',
    'Amiloidozda Benzersiz Farmakolojik Toksisite: Amiloid fibrilleri Digoksin ve non-dihidropiridin kalsiyum kanal blokerlerini (Verapamil, Diltiazem) miyokard içinde doğrudan bağlayarak aşırı lokal konsantrasyon, ölümcül bradiaritmi, tam AV blok ve refrakter kardiyojenik şok oluşturur. Ayrıca otonom nöropati ve sabit atım hacmi nedeniyle standart HFrEF ilaçları (ACEi/ARB/ARNI, agresif Beta-bloker) şiddetli hipotansiyon ve düşük debiye yol açar.',
    'Sistemik AL Amiloidozun Çoklu Organ Yükü: Dil ve farinks/larinks infiltrasyonu (makroglossi + subglottik nodüller) zor maske ventilasyonu, zor entübasyon ve en ufak travmada frajil mukoza kanaması yaratır. Amiloid fibrillerinin pıhtılaşma faktörü X’u (FX) adsorbe etmesi ve damar duvarı amiloid birikimi nedeniyle normal trombosite rağmen ciddi cerrahi ve nöraksiyel kanama gelişebilir; böbrek tutulumu (nefrotik sendrom, hipoalbüminemi — serbest ilaç fraksiyonu artar!) ve ağır otonom nöropati (gastroparezi + vazopleji!) sıktır.',
    'Yüksek İletim Bloğu ve Atriyal Trombüs Riski: İletim sistemi infiltrasyonu ani ileri AV blok ve asistoliye neden olur; ayrıca sol atriyum duvarı amiloidle infiltre olup mekanik olarak kasılamadığından ("atriyal mekanik standstill"), sinüs ritminde dahi sol atriyal apendikste trombüs ve sistemik inme riski yüksektir!',
  ],
  severityClassification: {
    title: 'RCM / Kardiyak Amiloidoz Etiyolojik ve Klinik Risk Profili',
    rows: [
      {
        stage: 'ATTR Kardiyak Amiloidoz (Wild-Type Yaşlı Erkek veya Kalıtsal ATTRv)',
        criteria: 'Yavaş seyirli; sıklıkla > 65 yaş, karpal tünel/spinal stenoz öyküsü, kalın duvar + düşük voltaj, AF ve AV blok sık; Tafamidis (veya Patisiran/Vutrisiran) tedavisi.',
        anestheticImplication:
          'Yüksek AV blok/asistoli ve ortostatik hipotansiyon riski! Yapışık pacing pedi, Digoksin/CCB/yüksek spinal ✕, KH 70–95/dk, arter hattı ve post-op telemetri.',
      },
      {
        stage: 'AL (Hafif Zincir) Sistemik Kardiyak Amiloidoz',
        criteria: 'Plazma hücre diskrazisi/miyelom ilişkili; hızlı ilerleyen toksik kardiyomiyopati + makroglossi, Faktör X eksikliği, nefrotik sendrom, gastroparezi ve ağır otonom nöropati.',
        anestheticImplication:
          'EN YÜKSEK PERİOPERATİF MORTALİTE! Zor hava yolu (VL/uyanık FOB + kanama önlemi), tam koagülasyon/FX kontrolü, hipoalbüminemiye göre düşük doz ilaç titrasyonu, arter hattı + yapışık pedler + YBÜ!',
      },
      {
        stage: 'Kardiyak Sarkoidoz / Hemokromatoz / Radyoterapi RCM',
        criteria: 'Sarkoidoz: genç-orta yaşta tam AV blok + VT/VF; Hemokromatoz: demir yükü + diyabet/siroz; Radyoterapi: eşlik eden KAH + konstriktif perikardit + kapak kalsifikasyonu.',
        anestheticImplication:
          'Etiyolojiye özgü ek hazırlık: Sarkoidozda steroid HPA stres dozu + yüksek aritmi/pacing hazırlığı; Hemokromatozda karaciğer/glisemi; Radyoterapide KAH/perikardit taraması.',
      },
      {
        stage: 'İleri Dekompanse RCM (NYHA III–IV, Biventriküler Konjesyon, Düşük SKB < 90–100)',
        criteria: 'Refrakter asit/ödem, plevral efüzyon, kardiyorenal/kardiyohepatik sendrom, yüksek NT-proBNP ve troponin.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK KONTRENDİKE! Hayatı tehdit eden acilde yalnızca arter + santral hat, Noradrenalin + düşük doz inotrop, TEE ve YBÜ desteğiyle en kısa girişim.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Bradikardiden Ölümüne Kaçın — Dar Kalp Hızı Penceresini (70–95/dk) ve Sinüs Ritmini Koru',
      content:
        'RCM’de atım hacmi küçük ve sabit olduğundan kalp hızının 55/dk’nın altına inmesi kalp debisini anında çökertir; > 110/dk ise zaten kısa olan doluş süresini sıfırlar. Yüksek doz Beta-bloker, Deksmedetomidin, Remifentanil bolusu ve Neostigmin (vagal bradikardi/AV blok!) kullanılmaz; bradikardide acil pacing (yapışık pedler!) veya düşük doz İzoproterenol/Dobutamin hazır tutulur.',
    },
    {
      number: 2,
      title: 'Kardiyak Amiloidozda Digoksin ve Verapamil / Diltiazem KESİNLİKLE YASAKTIR',
      content:
        'Amiloid fibrilleri Digoksin ve CCB’yi bağlayarak normal dozlarda dahi ölümcül AV blok, asistoli ve refrakter hipotansiyon oluşturur (ESC 2023 / AHA uyarısı!). Hızlı AF geliştiğinde hız/ritim kontrolünde 1. seçenek Amiodaron veya hemodinami bozuksa acil senkronize kardiyoversiyondur.',
    },
    {
      number: 3,
      title: 'İndüksiyon Öncesi Yapışık Pacing / Defibrilatör Pedleri ve İnvaziv Arter Hattı',
      content:
        'Amiloidoz ve kardiyak sarkoidozda iletim sistemi infiltrasyonu nedeniyle ani tam AV blok ve elektromekanik ayrışma (PEA) riski çok yüksektir. Pacemaker/ICD’si olmayan tüm orta-ileri RCM/amiloidoz hastalarında indüksiyon öncesi yapışık pacing/defibrilatör pedleri ve arter hattı yerleştirilir.',
    },
    {
      number: 4,
      title: 'Otonom Nöropati & Sabit SV İçin Yüksek Spinal Yasak — Etomidat + Hazır Noradrenalin',
      content:
        'Otonom nöropati baroreseptör refleksini yok ettiğinden tek doz spinal anestezi veya hızlı Propofol bolusu telafisiz derin vazopleji ve kardiyak arrest yapar! Periferik sinir bloğu mükemmeldir; genel anestezide indüksiyon öncesi düşük doz Noradrenalin/Fenilefrin hazır tutularak Etomidat + Fentanil ile yavaş indüksiyon uygulanır (AL amiloidozda hipoalbüminemi nedeniyle ilaç dozları %30–50 azaltılır!).',
    },
    {
      number: 5,
      title: 'AL Amiloidozda Hava Yolunu (Makroglossi) ve Koagülasyonu (Faktör X) Ayrı Değerlendir',
      content:
        'Büyük sert dil (makroglossi), subglottik amiloid nodülleri ve kırılgan damarlar nedeniyle zor entübasyon + nazal/faringeal kanama riski yüksektir → video laringoskopi / uyanık FOB hazır, nazal entübasyondan kaçın! Nöraksiyel veya majör cerrahi öncesi PT/INR, aPTT, fibrinojen ve şüphede Faktör X düzeyi mutlaka kontrol edilir.',
    },
    {
      number: 6,
      title: 'Dar Preload Penceresi ve Düşük PEEP — Venöz Dönüşü Korurken Ödemden Kaçın',
      content:
        'Yüksek doluş basıncına alışkın sert ventriküllerde küçük bir kanama veya yüksek PEEP (> 5–8 cmH₂O) venöz dönüşü kesip ani şok yapar; tersine aşırı kristaloid anında pulmoner ödem ve biventriküler konjesyon oluşturur. Dinamik arter/TEE kılavuzluğunda küçük 150–250 mL sıvı testleri uygulanır.',
    },
    {
      number: 7,
      title: 'RCM mi, Konstriktif Perikardit (CP) mi? — Ayrım Ameliyat ve Prognozu Değiştirir',
      content:
        'Her ikisi de yüksek JVD, ödem/asit ve sabit SV ile gelir; ancak Konstriktif Perikardit cerrahi perikardiyektomiyle tamamen tedavi edilebilirken RCM miyokardiyal bir hastalıktır. EKO’da mediyal e’ > lateral e’ ("annulus reversus") ve belirgin solunumsal septal sıçrama (ventricular interdependence) Konstriktif Perikardit’i; düşük e’ + kalın duvar + apikal koruma + düşük EKG voltajı ise Kardiyak Amiloidoz/RCM’yi gösterir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 70–95/dk (bradikardi < 65/dk KESİNLİKLE önlenir! · taşikardi > 110/dk ✕)',
      rationale:
        'Sabit düşük atım hacmi nedeniyle kalp debisi doğrudan kalp hızına bağımlıdır; bradikardi şok, aşırı taşikardi ise doluş kaybı yapar.',
    },
    {
      parameter: 'Preload (Önyük)',
      direction: 'avoid_swing',
      target: 'Yüksek-normal ama çok dar pencere (150–250 mL küçük testler; hipovolemi ✕, aşırı sıvı ✕)',
      rationale:
        'Sert ventrikül dolmak için yüksek-normal doluş basıncı ister ama küçük fazlalıkta hemen pulmoner ödem geliştirir.',
    },
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'stable',
      target: 'MAP ≥ 70 mmHg (bazalin ±%15’i; otonom vazoplejiye karşı erken Noradrenalin/Fenilefrin!)',
      rationale:
        'Otonom nöropati ve sabit SV nedeniyle vazodilatasyon telafi edilemez; ani MAP düşüşü biventriküler koroner iskemisi ve PEA yaratır.',
    },
    {
      parameter: 'Kontraktilite & PVR',
      direction: 'stable',
      target: 'Bazali koru (miyokard depresanı minimal) · PVR tetikleyicilerinden ve yüksek PEEP’ten kaçın',
      rationale:
        'Biventriküler sertlik ve eşlik eden PH nedeniyle yüksek intratorasik basınç sağ ventrikül doluşunu hızla keser.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Digoksin ve Non-Dihidropiridin CCB’ler (Verapamil, Diltiazem) — Kardiyak Amiloidozda!',
        detail:
          'Amiloid fibrillerine doğrudan bağlanarak normal dozlarda dahi ölümcül AV blok, asistoli, refrakter hipotansiyon ve toksisite oluşturur (ESC 2023 / AHA kesin uyarısı!).',
        alternative: 'Hızlı AF’de Amiodaron veya acil senkronize kardiyoversiyon.',
      },
      {
        agent: 'Tek Doz Spinal Anestezi ve Yüksek Doz Propofol Bolusu',
        detail:
          'Otonom nöropati + sabit atım hacmi zemininde ani sempatoliz geri dönüşsüz hipotansiyon ve PEA kardiyak arresti tetikler.',
        alternative: 'Periferik sinir bloğu (koagülasyon normalse!) veya Etomidat + Fentanil + hazır Noradrenalin.',
      },
      {
        agent: 'Neostigmin ve Deksmedetomidin',
        detail:
          'İletim sistemi infiltre ve hız bağımlı kalpte ani bradikardi, tam AV blok ve asistoli tetikler.',
        alternative: 'Roküronyum + Sugammadeks (kantitatif TOF ≥ 0,95).',
      },
      {
        agent: 'Agresif Beta-Blokerler ve ACEi / ARB / Vazodilatörler (Kardiyak Amiloidozda)',
        detail:
          'Kalp hızını yavaşlatıp sabit atım hacimli hastada debiyi çökertir; vazodilatörler ise otonom nöropatiyle ağır ortostatik/perioperatif şok yaratır.',
        alternative: 'MAP desteği için Noradrenalin/Fenilefrin (gerekirse Midodrin kronik dönemde); ritimde Amiodaron.',
      },
      {
        agent: 'NSAİİ’ler ve Nazal Entübasyon (AL Amiloidozda)',
        detail:
          'NSAİİ’ler nefrotik sendrom/KBH’de akut böbrek yetmezliği ve konjesyon; nazal entübasyon ise frajil amiloid mukozada durdurulamayan kanama yapar.',
        alternative: 'Parasetamol + titre opioid/blok; oral video laringoskopi / uyanık oral FOB.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Protein Bağlanan İlaçlar (Propofol, Fentanil, Midazolam, Lokal Anestezikler) — Nefrotik AL Amiloidozda',
        detail:
          'Ciddi hipoalbüminemi (< 2,5 g/dL) serbest ilaç fraksiyonunu artırarak aşırı sedasyon, derin hipotansiyon ve LAST riskini yükseltir.',
        alternative: 'Tüm dozları %30–50 azaltarak yavaş titre et.',
      },
      {
        agent: 'İnotroplar (Dobutamin / Epinefrin)',
        detail:
          'Taşiaritmi (> 110/dk) ve miyokard iskemisi riski taşır; ancak düşük debi veya bradikardide düşük doz Dobutamin/İzoproterenol dikkatle titre edilebilir.',
        alternative: 'Önce hızı 70–95/dk (pacing/düşük doz kronotrop) ve MAP’ı Noradrenalin ile optimize et.',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat + Düşük Doz Fentanil + Roküronyum / Sugammadeks',
        detail:
          'Kalp hızını düşürmeden ve otonom vazoplejiyi derinleştirmeden en güvenli genel anestezi indüksiyonunu sağlar.',
      },
      {
        agent: 'Noradrenalin (veya Fenilefrin — Kalp Hızı İyiyse) + Hazır Geçici Pacing',
        detail:
          'Otonom nöropati vazoplejisini hızla düzeltir; bradikardi eşlik ediyorsa saf Fenilefrin yerine hafif beta-1 etkili Noradrenalin veya pacing tercih edilir!',
      },
      {
        agent: 'Amiodaron ve Senkronize Kardiyoversiyon (Hızlı AF / VT’de)',
        detail:
          'Kardiyak amiloidozda ritim/hız kontrolünde en güvenli antiaritmik seçenektir.',
      },
      {
        agent: 'Periferik Sinir Blokları (Koagülasyon / Faktör X Doğrulandıktan Sonra!)',
        detail:
          'Hava yolu travmasından (makroglossi!) ve genel anestezi vazoplejisinden kaçınmayı sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tafamidis / Patisiran / Vutrisiran (ATTR Hastalığı Değiştiren Tedaviler)',
        action: 'continue',
        actionLabel: 'DEVAM — ANESTEZİYLE BİLİNEN KRİTİK ETKİLEŞİM YOK',
        timing: 'Ameliyat sabahı oral Tafamidis devam ettirilebilir',
        rationale: 'Transtiretin tetramer stabilizasyonu sürdürülür.',
      },
      {
        drugClass: 'Loop Diüretikler (Torsemid, Furosemid) ve Midodrin (Otonom Hipotansiyon İçin)',
        action: 'individualize',
        actionLabel: 'MİDODRİN DEVAM · DİÜRETİK VOLÜME GÖRE AYARLA',
        timing: 'Midodrin ameliyat sabahı devam (ortostatik/indüksiyon şokunu önler!); diüretik aşırı kuruluktan kaçınılarak titre edilir',
        rationale:
          'Amiloidozda hem ağır konjesyon hem derin hipovolemi hızla kollaps yapar.',
      },
      {
        drugClass: 'Antikoagülanlar (AF veya Atriyal Mekanik Standstill Nedeniyle Çok Sık!)',
        action: 'individualize',
        actionLabel: 'YÜKSEK İNME RİSKİ + AL’DE FAKTÖR X KANAMASI — DENGELİ PLAN',
        timing: 'ASRA 2025 süreleri + hematoloji/kardiyoloji koordinasyonu',
        rationale:
          'Amiloidozlu atriyumda CHA₂DS₂-VASc’tan bağımsız olarak trombüs riski çok yüksektir.',
      },
      {
        drugClass: 'Kortikosteroidler (Kardiyak Sarkoidoz veya AL Miyelom Kemoterapisi İçin)',
        action: 'stress_dose',
        actionLabel: 'HPA STRES DOZU HİDROKORTİZON UNUTULMAZ',
        timing: 'Kronik Prednizolon ≥ 5 mg/gün > 3 hafta ise cerrahi büyüklüğüne göre IV Hidrokortizon',
        rationale: 'Perioperatif adrenal kriz koruması.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse RCM / İleri AL Kardiyak Amiloidoz (NYHA III–IV, İstirahat Hipotansiyonu SKB < 90, Refrakter Konjesyon)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Yüksek Mortalite',
      detail:
        'Kardiyak amiloidozda (özellikle tedavi edilmemiş AL) non-kardiyak cerrahi mortalitesi çok yüksektir; önce hematoloji/kardiyoloji optimizasyonu ve övolemi gerekir.',
    },
    {
      condition: 'Yeni Saptanmış İleri AV Blok / Semptomatik Bradikardi veya Düzeltilmemiş Faktör X Koagülopatisi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Pacemaker & Hemostaz Hazırlığı',
      detail:
        'Kalıcı/geçici pacing ve hematoloji ile Faktör X / PCC / TDP hemostaz planı kurulmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil Kompanse ATTR / RCM (Övolemik, Pace/İletim Değerlendirilmiş, Koagülasyon Normal)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — RCM & Amiloidoz Koruma Protokolüyle',
      detail:
        'İndüksiyon öncesi arter hattı, yapışık pacing pedi, Digoksin/CCB yasağı, KH 70–95/dk ve post-op YBÜ planıyla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'RCM alt tipini kesinleştir: ATTR vs AL amiloidoz, kardiyak sarkoidoz, hemokromatoz, radyoterapi veya idiyopatik.',
        'AL amiloidoz hava yolu ve sistemik muayenesi: Makroglossi (diş izli büyük sert dil), boyun hareketi, ses kısıklığı (laringeal amiloid!), periorbital purpura, ortostatik kan basıncı düşüşü (otonom nöropati!) ve gastroparezi semptomları.',
      ],
      diagnosticsAndLabs: [
        'Güncel 12 derivasyonlu EKG (düşük QRS voltajı, psödo-infarkt Q dalgaları, PR/QRS uzaması, AV blok, AF) ve güncel Transtorasik EKO (duvar kalınlığı, LVEF, Evre III restriktif doluş, biatriyal dilatasyon, RV fonksiyonu, atriyal trombüs).',
        'Tam kan sayımı, PT/INR, aPTT, fibrinojen (ve AL amiloidozda Faktör X düzeyi!), albümin (hipoalbüminemi!), kreatinin/eGFR, proteinüri, KCFT, K⁺/Mg²⁺, bazal NT-proBNP ve hs-cTn.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji (ve AL amiloidozda hematoloji) ile ortak karar; AV blok riskinde kalıcı/geçici pacing planı, FX eksikliğinde PCC/TDP hazırlığı ve post-op YBÜ yatağı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Koagülasyon ve nöropati durumu uygunsa periferik sinir bloğu en güvenlidir; tek doz spinal KESİNLİKLE YASAKTIR.',
        'Genel anestezide Etomidat + düşük doz Fentanil + düşük MAK Sevofluran (hipoalbüminemi varsa doz %30–50 azalt!).',
      ],
      monitoringAndAccess: [
        'Zorunlu indüksiyon öncesi invaziv arter hattı, 5 derivasyonlu EKG, yapışık transkutanöz pacing/defibrilatör pedleri, ısı probu, Foley sonda ve majör vakada santral hat + TEE.',
      ],
      airwayManagement: [
        'AL amiloidozda makroglossi ve laringeal nodüller nedeniyle zor hava yolu arabası, video laringoskopi ve uyanık oral FOB hazır bulundurulur; nazal girişim ve sert travmatik laringoskopiden kaçınılır (frajil mukoza kanaması!).',
        'Gastroparezi varsa aspirasyon önlemi (IV PPI, baş elevasyonu, modifiye RSI).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi düşük doz Noradrenalin infüzyonu hazır/açık; Etomidat + Fentanil + Roküronyum ile kademeli indüksiyon.',
        'Kalp hızı 70–95/dk arasında tutulur; bradikardi (< 65/dk) gelişirse saf Fenilefrin VERME (refleks bradikardiyi derinleştirir!) → Noradrenalin / düşük doz Dobutamin veya anında transkutanöz pacing!',
      ],
      ventilationFluidPosition: [
        'Düşük PEEP (0–5 cmH₂O) ve düşük plato basıncı (biventriküler venöz dönüşü koru!), normokapni, normoksi, aktif ısıtma ve 150–250 mL küçük kontrollü sıvı testleri.',
      ],
      emergenceAndExtubation: [
        'Roküronyum sonrası mutlaka Sugammadeks (Neostigmin bradikardi/AV blok riski nedeniyle ✕!); makroglossi/ödem varsa ekstübasyon öncesi kaf kaçak testi ve tam uyanık dik ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ileri RCM ve tüm kardiyak amiloidoz olgularında en az 24–48 saat YBÜ / koroner yoğun bakım izlemi (gecikmiş tam AV blok, ani PEA, otonom hipotansiyon ve sıvı mobilizasyonu!).',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz multimodal analjezi (Parasetamol + düşük doz titre opioid / uygun vakada periferik blok); böbrek/albümin durumuna göre doz ayarı.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Digoksin, Verapamil ve Diltiazem’in postoperatif serviste de kesinlikle yazılmaması için kırmızı alerji/uyarı notu düşülür; antikoagülasyon ve Midodrin/Tafamidis erken sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'rcm-vs-constrictive-pericarditis',
      title: 'Klinik Ayrım: Restriktif Kardiyomiyopati (RCM) vs Konstriktif Perikardit (CP)',
      badge: 'Ayırıcı Tanı',
      tone: 'teal',
      items: [
        'Temel Fark: RCM miyokardın sertliğidir (ilaç/transplant); Konstriktif Perikardit ise kireçlenmiş/kalınlaşmış perikard kesesinin dıştan sıkıştırmasıdır (perikardiyektomi ile kür!).',
        'EKO İmzaları: RCM’de her iki doku Doppler e’ düşüktür (medial < 7, lateral < 10) ve LVEDP > RVEDP > 5 mmHg’dir; Konstriktif Perikardit’te ise mediyal e’ korunmuş/yüksek olup lateralden büyüktür ("annulus reversus"), belirgin solunumsal septal sıçrama (septal bounce) vardır ve tüm diyastolik basınçlar eşitlenir (LVEDP ≈ RVEDP).',
        'Anestezi Ortak Paydası: Her ikisinde de atım hacmi küçüktür ve sabittir → bradikardiden kaçın (KH 70–95/dk), dar preload penceresini koru, yüksek PEEP ve tek doz spinalden uzak dur!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ani Tam AV Blok / Bradikardik Kollaps ve Otonom Vazoplejik PEA Krizi',
    subtitle: 'RCM / Kardiyak Amiloidoz hastasında ani KH < 55/dk, tam AV blok, derin vazopleji veya elektromekanik ayrışma (PEA)',
    triggers: [
      'İletim sistemi infiltrasyonu (ani tam AV blok) veya Neostigmin / Beta-bloker / Digoksin / Verapamil uygulanması',
      'Otonom nöropati zemininde indüksiyon vazoplejisi, kanama veya yüksek PEEP ile venöz dönüş kesilmesi',
    ],
    recognition: [
      'Ani bradikardi (< 55–60/dk), tam AV blok veya hızlı AF eşliğinde derin hipotansiyon (MAP < 55 mmHg)',
      'Hızla düşen ETCO₂ ve standart tekli vazopresöre dirençli otonom vazopleji / PEA',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, volatil/Propofol’ü derhal kes, PEEP’i sıfıra indir, cerrahiyi durdur ve yardım çağır.',
      'KALP HIZINI SANİYELER İÇİNDE KURTAR (Sabit SV!): Bradikardi / AV blok varsa yapışık pedlerle ANINDA transkutanöz pacing (75–85/dk) başlat (Atropin amiloidoz/infranodal blokta sıklıkla etkisizdir!); eşzamanlı düşük doz Epinefrin/İzoproterenol hazırla.',
      'Otonom vazoplejiye müdahale: Noradrenalin infüzyonunu artır, dirençli vazoplejide Vazopresin (0,02–0,04 Ü/dk) ekle ve 250 mL dikkatli kristaloid ver (aşırı yüklemeden!).',
      'Hemodinamiyi bozan hızlı AF geliştiyse anında senkronize kardiyoversiyon uygula (Digoksin / Verapamil / Diltiazem ASLA VERME!).',
      'Acil TEE ile biventriküler doluşu ve perikardiyal tamponadı dışla; PEA/arrest gelişirse standart ACLS + erken transvenöz pacing / KVC değerlendirmesi başlat.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Pacing Protokolüne Git',
  },
  quickChecklist: [
    'RCM alt tipi (ATTR vs AL amiloidoz, sarkoidoz, hemokromatoz) ve Konstriktif Perikardit ayrımı netleştirildi.',
    'Kardiyak amiloidozda Digoksin, Verapamil, Diltiazem, Neostigmin, Deksmedetomidin, NSAİİ ve tek doz spinal KESİNLİKLE yasaklandı.',
    'AL amiloidozda makroglossi/larinks zor hava yolu (VL/uyanık oral FOB, nazal ✕!), Faktör X / PT-aPTT koagülasyonu ve hipoalbüminemi (%30–50 doz azaltımı!) kontrol edildi.',
    'İndüksiyon öncesi yapışık transkutanöz pacing/defibrilatör pedleri ve invaziv arter hattı yerleştirildi.',
    'Hedefler kuruldu: Sinüs ritmi, KH 70–95/dk (bradikardi ✕!), MAP ≥ 70 mmHg (hazır Noradrenalin), düşük PEEP (0–5 cmH₂O) ve 150–250 mL küçük sıvı testleri.',
    'Roküronyum sonrası Sugammadeks ve post-op 24–48 saat YBÜ / koroner yoğun bakım telemetri yatağı organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Kardiyak Tamponad & Konstriktif Perikardit (RCM vs CP Ayrımı & Perikardiyektomi)',
      href: '#arac=comorbidities&sub=cardiac-tamponade-pericarditis',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Korunmuş EF’li KY (HFpEF) & Diyastolik Disfonksiyon (Evre III Amiloidoz Kırmızı Bayrağı)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Hipertrofik Kardiyomiyopati — HCM / HOCM (Amiloidoz Fenokopisi Ayrımı)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Dilate Kardiyomiyopati — DCM (Sistolik vs Restriktif KMP)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Sarkoidoz (Kardiyak Sarkoidoz & Tam AV Blok Bağlamı)',
      href: '#arac=comorbidities&sub=sarcoidosis',
      badge: 'Solunum · Sistemik',
    },
    {
      label: 'CIED — Kalp Pili / ICD (Amiloidoz & Sarkoidoz Pacing Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İntraoperatif Bradikardi & AV Blok — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Zor Hava Yolu Krizi — Acil Protokol (AL Amiloidoz Makroglossi)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin (Otonom Nöropati Vazoplejisi)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Amiodaron (Amiloidozda Güvenli AF Kontrolü)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Neostigminsiz Tam Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.',
      type: 'guideline',
      note: 'RCM tanı, kardiyak amiloidoz kırmızı bayrakları, Digoksin/CCB/agresif BB uyarıları ve pacing/antikoagülasyon kriterleri.',
    },
    {
      citation:
        'Kittleson MM, Ruberg FL, Ambardekar AV, et al. 2023 ACC Expert Consensus Decision Pathway on Comprehensive Multidisciplinary Care for the Patient With Cardiac Amyloidosis. J Am Coll Cardiol. 2023;81(11):1076-1126.',
      type: 'guideline',
      note: 'ATTR vs AL yönetimi, Tafamidis, otonom nöropati (Midodrin), atriyal trombüs ve Faktör X kanama profili.',
    },
    {
      citation:
        'Orphanet (ORPHA:217635 Restrictive Cardiomyopathy · ORPHA:85447 Cardiac Amyloidosis) & Fleming HAM, et al. Perioperative management of patients with cardiac amyloidosis. BJA Education / J Cardiothorac Vasc Anesth.',
      type: 'orphan',
      note: 'Makroglossi zor hava yolu, hipoalbüminemi doz ayarı, sabit SV / hız bağımlı debi ve yapışık pacing pedi zorunluluğu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Restrictive Cardiomyopathy & Constrictive Pericarditis.',
      type: 'textbook',
      note: 'RCM vs Konstriktif Perikardit ayrımı (annulus reversus) ve perioperatif hemodinamik yönetim.',
    },
  ],
};
