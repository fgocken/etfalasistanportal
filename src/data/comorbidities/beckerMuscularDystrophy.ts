import { ComorbidityDefinition } from '../../types/comorbidities';

export const beckerMuscularDystrophy: ComorbidityDefinition = {
  id: 'becker-muscular-dystrophy',
  name: 'Becker Musküler Distrofi (BMD · ORPHA:98895)',
  englishName:
    'Becker Muscular Dystrophy (BMD · ORPHA:98895) — Zero-Volatile / Zero-Succinylcholine TIVA (AIR), Disproportionately Severe Dilated Cardiomyopathy, ICD / Heart Transplant & Regional Advantage',
  shortCode: 'Becker MD (BMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:98895',
  aliases: [
    'Becker Musküler Distrofi',
    'Becker Muscular Dystrophy',
    'BMD',
    'ORPHA:98895',
    'Distrofinopati',
    'Anestezi İlişkili Rabdomiyoliz',
    'AIR',
    'Volatilsiz Anestezi',
    'Dilate Kardiyomiyopati',
    'HiperCKemi',
    'Taşıyıcı Kadın Kardiyomiyopati',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:98895) · Kısmi Distrofin · Sıfır Volatil + Sıfır Süksinilkolin = SAF TIVA!', tone: 'rose' },
    { label: 'Kardiyak Paradoks: Hafif Kas Güçsüzlüğüne Rağmen Orantısız Ağır Dilate KMP & Malign Aritmi!', tone: 'amber' },
    { label: 'Subklinik Erişkin Cerrahi Tuzağı (AIR!) · Kalp Nakilli BMD’de Bile Volatil / Süks Ömür Boyu ✕!', tone: 'indigo' },
    { label: 'Uygun Vakada Rejyonal / Nöraksiyel 1. Tercih · OrphanAnesthesia · AHA · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · OrphanAnesthesia (ORPHA:98895) · AHA Neuromuscular Cardiomyopathy · Gurnaney et al. · Stoelting’s 8e',
  summary:
    'Becker Musküler Distrofi (BMD; ORPHA:98895), DMD genindeki çerçeve içi (in-frame) mutasyonlar sonucu kısmen işlevsel veya azalmış distrofin üretimiyle seyreden X’e bağlı resesif bir distrofinopatidir. DMD’nin aksine hastaların çoğu erişkin yaşa (30–50+ yaş) dek yürüyebilir ve bazıları neredeyse sağlıklı/atletik görünebilir (yalnızca baldır psödohipertrofisi, egzersiz krampları veya hiperCKemi). Ancak BMD anestezi açısından iki son derece tehlikeli özgün tuzak taşır: (1) Erişkin yaşta rutin bir ameliyata geldiğinde "hafif hastalık" sanılarak Süksinilkolin veya volatil ajan (Sevofluran/Desfluran/İzofluran) verilmesi DMD ile birebir aynı ölümcül Anestezi İlişkili Rabdomiyoliz (AIR) ve hiperkalemik kardiyak arresti tetikler → anestezi cihazı volatilsiz hazırlanır ve saf TIVA uygulanır; (2) Ambulatuvar fiziksel aktivite miyokarda yüksek mekanik yük bindirdiğinden iskelet kası görece iyiyken ORANTISIZ AĞIR DİLATE KARDİYOMİYOPATİ (DKMP), malign ventriküler aritmiler, ICD/CRT-D ve kalp nakli gereksinimi gelişebilir (BMD’de 1 numaralı ölüm nedeni!). Uygun erişkin vakalarda (antikoagülan/LVEF uygunsa) rejyonal/nöraksiyel anestezi hem AIR’yi hem de kardiyomiyopati indüksiyon riskini sıfırlayan mükemmel bir birinci seçenektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — HAFİF GÖRÜNÜM TUZAĞI, SIFIR VOLATİL / SÜKSİNİLKOLİN (AIR!) VE ORANTISIZ AĞIR KARDİYOMİYOPATİ',
    message:
      '1) “HAFİF / YÜRÜYEBİLEN HASTA” YANILGISINA DÜŞME! SÜKSİNİLKOLİN VE TÜM VOLATİL AJANLAR (SEVOFLURAN, DESFLURAN, İZOFLURAN, HALOTAN) BMD’DE DE KESİNLİKLE YASAKTIR — ANİ ANESTEZİ İLİŞKİLİ RABDOMİYOLİZ (AIR) VE ÖLÜMCÜL HİPERKALEMİK ARREST YAPARLAR! VOLATİLSİZ CİHAZ (AKTİF KARBON FİLTRESİ) + SAF TIVA UYGULA! 2) İSKELET KASI HAFİF OLSA BİLE ORANTISIZ AĞIR DİLATE KARDİYOMİYOPATİ (LVEF < %35–40), MALİGN VT/VF VE İLETİM BLOĞU OLABİLİR → HER AMELİYAT ÖNCESİ GÜNCEL EKO + 12 DERİVASYONLU EKG ZORUNLUDUR! 3) KALP NAKLİ YAPILMIŞ BMD HASTASINDA BİLE İSKELET KASINDAKİ AIR RİSKİ ÖMÜR BOYU SÜRER — VOLATİL VE SÜKSİNİLKOLİN ÖMÜR BOYU YASAKTIR! 4) TİTREME (SHİVERİNG), HİPOTERMİ VE UZUN EKSTREMİTE TURNİKESİ RABDOMİYOLİZ TETİKLER → AKTİF ISITMA + TURNİKE KISITLAMASI + POST-OP İDRAR RENGİ / K⁺ / CK İZLEMİ! 5) AIR KRİZİNDE BİRİNCİL TEDAVİ DANTROLEN DEĞİL, ACİL IV KALSİYUM KLORÜR + HİPERKALEMİ RESÜSİTASYONUDUR!',
  },
  cockpitHighlights: [
    {
      label: 'AIR Yasağı (%100 DMD ile Aynı)',
      value: 'Volatil ✕ · Süks ✕ · SAF TIVA',
      detail: 'Subklinik erişkinde bile ani hiperkalemik arrest! Vaporizatörler çıkarılır, aktif karbon filtresi takılır.',
      tone: 'rose',
    },
    {
      label: 'Kardiyak Paradoks (#1 Ölüm)',
      value: 'Orantısız Ağır Dilate KMP!',
      detail: 'Yürüyebilen hastada LVEF < %35, VT/VF, ICD/CRT-D veya kalp nakli olabilir! Pre-op EKO + EKG şart!',
      tone: 'amber',
    },
    {
      label: 'Erişkin Rejyonal Avantajı',
      value: 'Rejyonal / Nöraksiyel 1. Tercih',
      detail: 'Ağır skolyoz genelde yok! Antikoagülan ve LVEF uygunsa rejyonal/nöraksiyel AIR ve GA riskini sıfırlar.',
      tone: 'indigo',
    },
    {
      label: 'Titreme · Turnike · NMB',
      value: 'Normotermi · Turnike Kısıtla',
      detail: 'Titreme/turnike rabdomiyoliz tetikler! NMB gerekirse düşük doz Roküronyum + TOF + Sugammadeks.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Çerçeve İçi (In-Frame) Distrofin Mutasyonu ve Kısmi Protein: DMD’de distrofin tamamen yokken BMD’de kısaltılmış veya miktarı azalmış ama kısmen işlevsel distrofin üretilir. Bu nedenle iskelet kası yıkımı daha yavaştır; hastaların büyük kısmı 20’li–50’li yaşlara dek bağımsız yürür, hatta bazıları yalnızca egzersiz sonrası miyalji/miyoglobinüri veya rastlantısal hiperCKemi (500–10.000 U/L) ile tanı alır.',
    'Kardiyak Paradoks — Neden Kalp İskelet Kasından Daha Ağır Tutulur?: BMD hastaları uzun yıllar yürüyüp aktif efor yapabildikleri için distrofin eksikliği taşıyan miyokart yüksek hemodinamik ve mekanik duvar stresine maruz kalır. Sonuç olarak inferolateral miyokart fibrozisi, ilerleyici dilate kardiyomiyopati (DKMP), sol ventrikül trombüsü, iletim blokları ve malign ventriküler aritmiler (VT/VF) iskelet kası gücü ve FVC henüz normalken bile ağır düzeyde ortaya çıkabilir.',
    'Sarkolemma Kırılganlığı ve AIR (Anestezi İlişkili Rabdomiyoliz): Kısmi distrofin varlığı kas zarını Süksinilkolin ve volatil inhalasyon ajanlarından (Sevofluran, Desfluran, İzofluran, Halotan) KORUMAZ! Gerçek RYR1 Malign Hipertermisi olmamasına rağmen bu ajanlar akut miyonekroz, miyoglobinüri ve ani hiperkalemik kardiyak arrest (AIR) oluşturur. Ayrıca cerrahi stres, hipotermi kaynaklı titreme ve uzamış ekstremite turnikesi de gecikmiş postoperatif rabdomiyoliz tetikleyebilir.',
    'Geç Dönem Solunum Tutulumu ve Taşıyıcı Kadınlar: İleri yaş non-ambulatuvar BMD hastalarında geç başlangıçlı restriktif solunum yetmezliği (uyku hipoventilasyonu / FVC düşüşü) ve yutma güçlüğü gelişir. BMD taşıyıcısı olan kadınlarda da %10–20 oranında subklinik dilate kardiyomiyopati görülebilir.',
  ],
  severityClassification: {
    title: 'Becker Musküler Distrofi 4 Klinik Fenotipi ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Subklinik / Egzersiz İntoleransı – HiperCKemi Fenotipi',
        criteria:
          'Normal veya normale yakın yürüyüş, baldır psödohipertrofisi, efor krampları/miyoglobinüri veya yüksek CK; normal EKO ve normal FVC',
        anestheticImplication:
          'EN SİNSİ TUZAK! Rutin erişkin ameliyatında (apendektomi, fıtık, ortopedi) sağlıklı sanılıp volatil/Süksinilkolin verilirse ani AIR/hiperkalemik arrest gelişir! %100 volatilsiz cihaz + saf TIVA veya rejyonal anestezi!',
      },
      {
        stage: '2. Klasik Ambulatuvar Erişkin BMD (Proksimal Güçsüzlük · Hafif–Orta KMP)',
        criteria:
          'Merdiven çıkmada zorluk, proksimal güçsüzlük, FVC genellikle > %60–70, EKO’da hafif–orta LV dilatasyonu veya LVEF %40–55',
        anestheticImplication:
          'Uygun cerrahilerde rejyonal/nöraksiyel anestezi mükemmel 1. tercihtir! Genel anestezi gerekirse volatilsiz saf TIVA (miyokart depresan yüksek Propofol bolusundan kaçın!), normotermi ve kısa turnike süresi.',
      },
      {
        stage: '3. Kardiyak Baskın BMD (Ağır Dilate KMP · LVEF < %35–40 · ICD / CRT-D · Kalp Nakli)',
        criteria:
          'İskelet kası görece iyiyken ağır kalp yetmezliği, geç gadolinyum fibrozisi, VT/VF öyküsü, ICD/CRT-D cihazı, LV trombüsü (antikoagülan!) veya kalp nakli',
        anestheticImplication:
          'EKSTREM KARDİYAK RİSK! İnvaziv arter, CIED/mıknatıs protokolü, kardiyostabil saf TIVA (Etomidat/Ketamin + düşük doz Remifentanil), inotrop/vazopresör hazırlığı ve post-op YBÜ! Kalp nakilli BMD’de bile volatil/Süks ömür boyu YASAKTIR!',
      },
      {
        stage: '4. İleri / Non-Ambulatuvar Geç BMD (İleri KMP + Restriktif Solunum Yetmezliği)',
        criteria:
          'Tekerlekli sandalye, FVC < %50 / gece NIV ihtiyacı, zayıf öksürük (PCF < 270 L/dk), disfaji ve dilate KMP',
        anestheticImplication:
          'DMD ileri evresiyle benzer çoklu sistem yönetimi: Volatilsiz kardiyostabil saf TIVA, NMB’siz veya düşük doz Roküronyum + TOF + Sugammadeks, doğrudan NIV’e ekstübasyon + CoughAssist ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hafif Kas Tutulumu AIR’den Korumaz — Süksinilkolin ve Tüm Volatiller %100 Yasaktır!',
      content:
        'BMD’nin en ölümcül hatası, yürüyebilen erişkin hastada "hafif form" düşüncesiyle Sevofluran/Desfluran/İzofluran veya Süksinilkolin kullanmaktır. Vaporizatörleri fiziksel olarak çıkar, temiz solunum devresi ve aktif karbon filtresi tak (volatilsiz cihaz) ve genel anestezi gerekiyorsa saf TIVA uygula. Kalp nakli yapılmış BMD hastasında nakledilen kalp normal olsa bile hastanın tüm iskelet kasları hâlâ distrofin-eksiktir → volatil ve Süksinilkolin yasağı ÖMÜR BOYU sürer!',
    },
    {
      number: 2,
      title: 'Kardiyak Paradoks: İskelet Kası İyiyken Bile Ağır Dilate KMP ve Malign Aritmiyi Tara!',
      content:
        'BMD’de 1 numaralı mortalite nedeni kalp yetmezliği ve ani aritmik ölümdür. Her cerrahi öncesinde güncel Transtorasik EKO (LVEF, LV dilatasyonu, trombüs, RV) ve 12 derivasyonlu EKG (V1 uzun R, inferolateral Q, LBBB/AV blok, VT/PVK) görülmelidir. LVEF < %40, ICD/CRT-D veya fibrozis varsa invaziv arter, CIED protokolü, kardiyostabil indüksiyon (Etomidat / Ketamin + düşük doz Remifentanil) ve hazır defibrilatör/inotrop şarttır.',
    },
    {
      number: 3,
      title: 'Uygun Erişkin Cerrahilerde Rejyonal veya Nöraksiyel Anestezeyi 1. Tercih Olarak Değerlendir',
      content:
        'DMD’den farklı olarak erişkin BMD hastalarında ağır kifoskolyoz çoğunlukla yoktur. Antikoagülan (LV trombüsü / AF nedeniyle!) ve ileri düşük LVEF (spinalde ani SVR düşüşü!) uygunluğu doğrulandıktan sonra periferik sinir blokları veya kontrollü/kademeli epidural anestezi, hem AIR tetikleyicilerini hem de kardiyodepresan genel anestezi indüksiyonunu tamamen baypas eden en güvenli seçenektir.',
    },
    {
      number: 4,
      title: 'Titreme (Shivering), Hipotermi ve Uzun Ekstremite Turnikesini Önle — Rabdomiyoliz İzle!',
      content:
        'BMD hastaları farmakolojik tetikleyici olmadan dahi uzamış ekstremite turnikesi, postoperatif şiddetli titreme veya dehidratasyonla rabdomiyoliz atağı geçirebilir. Aktif ısıtmayla normotermiyi (> 36,5 °C) koru, titremeyi önle (Deksmedetomidin / düşük doz Meperidin-Tramadol yerine ısıtma + Deksmedetomidin/Magnezyum — dikkat, nöromusküler gevşeme varsa Mg²⁺ izle!), turnike süresini mümkün olan en kısa sürede tut ve post-op idrar rengi ile K⁺/CK izle.',
    },
    {
      number: 5,
      title: 'Non-Depolarizan NMB’yi Mümkünse Verme — Zorunluysa Düşük Doz Roküronyum + TOF + Sugammadeks',
      content:
        'Kısmi distrofin eksikliğinde de non-depolarizan NMB’lere uzamış yanıt görülebilir. Mümkünse NMB’siz saf TIVA uygula; zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) kullan. Uzun cerrahilerde (> 4 saat) Propofol dozunu Remifentanil + Deksmedetomidin ile düşük tutarak PRIS (Propofol İnfüzyon Sendromu) riskini önle!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Anestezi Cihazı ve AIR Koruması',
      direction: 'stable',
      target: 'Süksinilkolin ✕ · Volatil ✕ (0 ppm / aktif karbon filtresi) · Saf TIVA veya Rejyonal',
      rationale:
        'Hafif/subklinik BMD’de dahi volatil veya Süksinilkolin maruziyeti ani hiperkalemik arrest ve rabdomiyoliz yapar.',
    },
    {
      parameter: 'Dilate Kardiyomiyopati Perfüzyonu (Kardiyak Baskın BMD’de)',
      direction: 'avoid_swing',
      target: 'OAB ≥ 65 mmHg · Sinüs ritmi · Övolemi (aşırı ön yük ve ani SVR düşüşü ✕!)',
      rationale:
        'Dilate fibrotik sol ventrikül hem hızlı Propofol/spinal kaynaklı SVR çöküşünü hem de aşırı sıvı yükünü tolere edemez.',
    },
    {
      parameter: 'Rabdomiyoliz ve PRIS Koruması',
      direction: 'stable',
      target: 'Vücut ısısı > 36,5 °C (titreme ✕!) · K⁺ < 5,0 · Laktat < 2 · Turnike süresi minimal',
      rationale:
        'Hipotermi, titreme, turnike iskemisi ve uzun yüksek doz Propofol kas yıkımını ve hiperkalemiyi tetikler.',
    },
    {
      parameter: 'İleri BMD’de Solunum ve Ekstübasyon (FVC < %50 Varsa)',
      direction: 'up',
      target: 'TOFR ≥ 0,95 (Sugammadeks) · SpO₂ ≥ %95 · Gerekirse doğrudan NIV’e ekstübasyon',
      rationale:
        'Geç evre non-ambulatuvar BMD’de zayıf öksürük ve uyku hipoventilasyonu post-op solunum yetmezliği oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Mutlak Kontrendikasyon (Subklinik ve Kalp Nakilli BMD Dahil!)',
        detail:
          'Kırılgan distrofin-eksik sarkolemmada ani masif potasyum salınımı (K⁺ > 8 mEq/L) ile refrakter hiperkalemik VF/asistoli yapar.',
        alternative: 'NMB’siz saf TIVA veya RSI gerekirse Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Tüm Volatil İnhalasyon Ajanları (Sevofluran, Desfluran, İzofluran, Halotan) — Mutlak Kontrendikasyon',
        detail:
          'Hafif/ambulatuvar BMD’de bile Anestezi İlişkili Rabdomiyoliz (AIR), miyoglobinüri ve hiperkalemik kardiyak arrest tetikler.',
        alternative: 'Volatilsiz hazırlanmış cihaz (aktif karbon filtresi) + kardiyostabil saf TIVA veya rejyonal anestezi.',
      },
      {
        agent: 'Hızlı Yüksek Doz Propofol Bolusu (Ağır Dilate KMP — LVEF < %40 Varsa)',
        detail:
          'Hem miyokart kontraktilitesini hem de SVR’yi aniden düşürerek kardiyojenik şok ve ventriküler aritmi oluşturur.',
        alternative: 'Etomidat veya düşük doz Ketamin + yavaş titre Remifentanil / düşük doz Propofol (hazır Noradrenalin/Dobutamin).',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz / Uzun Süreli Propofol İnfüzyonu (> 4 mg/kg/sa veya > 4–6 saat)',
        detail:
          'Propofol İnfüzyon Sendromu (PRIS — laktik asidoz, rabdomiyoliz, kalp yetmezliği) riski! Remifentanil + Deksmedetomidin ile Propofol dozunu düşür ve seri AKG/laktat/K⁺ izle.',
      },
      {
        agent: 'Tek Doz Yüksek Bloklu Spinal Anestezi (Ağır Dilate KMP — LVEF < %35–40 veya Antikoagülan Varsa)',
        detail:
          'Hızlı sempatik blokaj ağır dilate KMP’de ani hipotansiyon yaratabilir; ayrıca LV trombüsü/AF nedeniyle antikoagülan alanlarda nöraksiyel hematom riski vardır → kademeli düşük doz epidural veya periferik sinir bloğu daha güvenlidir!',
      },
      {
        agent: 'Non-Depolarizan NMB’ler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Gecikmiş etki başlangıcı ve uzamış derlenme olasılığı → mümkünse NMB’siz; zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks!',
      },
      {
        agent: 'Kalp Nakilli (Denerve Kalp!) BMD Hastasında Atropin / Glikopirolat / Neostigmin',
        detail:
          'Denerve nakil kalbinde Atropin kalp hızını ARTIRMAZ (bradikardide doğrudan İzoproterenol / Adrenalin / pacing gerekir!); Neostigmin ise nakil kalbinde paradoksal asistoli yapabileceğinden NMB döndürmede mutlaka Sugammadeks seçilir!',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları veya (Kardiyak/Koagülasyon Uygunsa) Kademeli Epidural Anestezi',
        detail:
          'Erişkin BMD’de AIR riskini, volatil ihtiyacını ve genel anestezi kardiyak depresyonunu tamamen ortadan kaldıran ideal 1. seçenek.',
      },
      {
        agent: 'Kardiyostabil Saf TIVA (Etomidat / Tasarruflu Propofol + Remifentanil ± Deksmedetomidin)',
        detail:
          'Sıfır volatil, sıfır AIR riski, düşük PRIS riski ve dilate KMP’de stabil hemodinami sağlar.',
      },
      {
        agent: 'Sugammadeks (Roküronyum Kullanıldıysa — Özellikle Kalp Nakilli BMD’de!)',
        detail:
          'Uzamış blok ve Neostigmin kaynaklı denerve kalp asistolisi riski olmadan tam derlenme (TOFR ≥ 0,95) sunar.',
      },
      {
        agent: 'Traneksamik Asit (TXA — Majör Ortopedik / Vasküler Cerrahilerde)',
        detail:
          'Distrofin eksikliğine bağlı düz kas kanama eğilimini azaltmaya yardımcı olur (aktif tromboemboli / LV trombüsü yoksa bireyselleştirilerek!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalp Yetmezliği & KMP İlaçları (Beta-Bloker, ACEi / ARB / ARNI, MRA, SGLT2i)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · SGLT2i 3–4 GÜN ÖNCE KES · ACEi/ARNI’Yİ LVEF’YE GÖRE AYARLA',
        timing: 'Beta-bloker ameliyat sabahı kesilmez; SGLT2 inhibitörleri (Dapagliflozin/Empagliflozin) öglisemik DKA riski nedeniyle 3–4 gün önce kesilir; ileri HFrEF’te ACEi/ARNI kardiyolojiyle bireyselleştirilir.',
        rationale: 'Aritmi, kalp yetmezliği dekompansasyonu ve perioperatif ketoasidozu önler.',
      },
      {
        drugClass: 'Antikoagülanlar (Varfarin / DOAK — LV Trombüsü veya Atriyal Fibrilasyon Varsa)',
        action: 'individualize',
        actionLabel: 'NÖRAKSİYEL VE CERRAHİ KANAMA RİSKİNE GÖRE KÖPRÜLE / KES',
        timing: 'Yüksek tromboembolik riskli LV trombüsünde kardiyolojiyle köprüleme planlanır.',
        rationale: 'Dilate KMP’de inme/sistemik emboli ile cerrahi kanama dengesini korur.',
      },
      {
        drugClass: 'İmmünosüpresifler (Kalp Nakilli BMD Hastasında) veya Kronik Steroid (Kullanılıyorsa)',
        action: 'continue',
        actionLabel: 'İMMÜNOSÜPRESİFLERİ KESME · KRONİK STEROİDDE STRES DOZ HİDROKORTİZON VER',
        timing: 'Nakil ilaçları ameliyat sabahı kesintisiz sürdürülür; BMD’de steroid DMD kadar sık değildir ama kullanıyorsa stres doz gerekir.',
        rationale: 'Greft reddini ve sekonder adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel Transtorasik EKO (Son 6–12 Ay) ve 12 Derivasyonlu EKG’nin Bulunmaması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYAK TARAMAYI TAMAMLA',
      detail:
        'BMD’de hafif kas güçsüzlüğüne rağmen orantısız ağır dilate KMP ve malign aritmi riski yüksektir; güncel EKO olmadan elektif indüksiyon yapılmaz.',
    },
    {
      condition: 'Dekompanse Kalp Yetmezliği, Yeni Saptanan LVEF < %35 / LV Trombüsü veya Sık Ventriküler Aritmi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYOLOJİ OPTİMİZASYONU',
      detail:
        'Kalp yetmezliği tedavisi, aritmi kontrolü ve gereğinde ICD/CRT-D değerlendirmesi tamamlanmalıdır.',
    },
    {
      condition: 'ICD / CRT-D Taşıyan BMD Hastasında Cihaz İnterogasyonunun ve Mıknatıs / Yeniden Programlama Planının Olmaması',
      decision: 'defer',
      decisionLabel: 'CIED PLANI TAMAMLANANA DEK ERTELE',
      detail:
        'Bipolar koter, uygunsuz şok önleme ve hız yanıtı planı ameliyat öncesi doğrulanmalıdır.',
    },
    {
      condition: 'Volatilsiz Cihaz, Güncel EKO/EKG, Kardiyak/CIED Planı Hazır Stabil BMD Hastası',
      decision: 'proceed',
      decisionLabel: 'REJYONAL VEYA KARDİYOSTABİL SAF TIVA İLE DEVAM',
      detail:
        'Sıfır volatil, sıfır Süksinilkolin, normotermi ve kısa turnike protokolüyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'BMD tanısını, kas güçsüzlüğü derecesini, efor sonrası kramp/koyu idrar (rabdomiyoliz!) öyküsünü, ailedeki kardiyomiyopati/ani ölüm öyküsünü ve taşıyıcı kadın akrabaları sorgula.',
        'Kardiyak belirtileri ayrıntılı ara: Efor dispnesi, ortopne, çarpıntı, presenkop/senkop, ayak bileği ödemi, mevcut ICD/CRT-D cihazı veya geçirilmiş kalp nakli.',
        'Geç evre non-ambulatuvar BMD’de uyku hipoventilasyonu (sabah baş ağrısı, gündüz uykululuğu), ev NIV kullanımı, öksürük gücü ve disfajiyi değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Kardiyak Panel (HER BMD HASTASINDA!): Güncel Transtorasik EKO (LVEF, LV çapı, LV trombüsü, RV, kapaklar), 12 Derivasyonlu EKG (V1 uzun R, inferolateral Q, AV blok/LBBB, PVK) ve çarpıntı/düşük EF varsa 24 saat Holter + BNP/NT-proBNP.',
        'Kardiyak MR Öyküsü Varsa İncele: Geç gadolinyum tutulumu (LGE — miyokart fibrozisi) LVEF normal olsa bile malign ventriküler aritmi riskini gösterir!',
        'Solunum Değerlendirmesi: İleri/non-ambulatuvar BMD veya dispne varsa SFT (FVC, PCF) ve oda havası SpO₂ (+ sınırda olguda AKG).',
        'Laboratuvar: Bazal serum K⁺, bazal CK (referans!), kreatinin (düşük kas kütlesi olan ileri BMD’de yalancı düşük çıkabilir → şüphede Cystatin C!), hemogram, koagülasyon (antikoagülan!) ve kan grubu.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji Konsültasyonu: LVEF < %45, aritmi, LV trombüsü, ICD/CRT-D (mıknatıs / programlama!) veya kalp nakli olan tüm olgularda zorunludur.',
        'Anestezi Cihazı Hazırlığı: Vaporizatörleri fiziksel olarak çıkar, yeni solunum devresi ve taze CO₂ absorbanı tak, aktif karbon filtresi yerleştir (0 ppm volatil hazırlığı!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Ekstremite / Alt Batın / Üroloji / Ortopedi Vakaları): USG eşliğinde periferik sinir bloğu veya (antikoagülan ve LVEF uygunsa!) kademeli düşük doz epidural anestezi + hafif TIVA sedasyonu.',
        'Genel Anestezi Gerektiğinde: Volatilsiz makinede kardiyostabil SAF TIVA — Etomidat veya yavaş titre tasarruflu Propofol + Remifentanil ± Deksmedetomidin (NMB’siz veya düşük doz Roküronyum + TOF + Sugammadeks).',
      ],
      monitoringAndAccess: [
        'LVEF < %45, majör cerrahi, ICD/CRT-D veya kalp nakli varsa indüksiyon öncesi invaziv arteriyel kateterizasyon + 5 derivasyonlu EKG + yapışık defibrilasyon/pacing pedleri (CIED varsa pedler jeneratörden ≥ 8 cm uzak, AP!).',
        'Aktif ısıtma (ısıtıcı battaniye + sıvı ısıtıcı) ve sürekli kor vücut ısısı takibi (titremeyi ve rabdomiyolizi önlemek için!).',
        'Uzun/büyük vakalarda idrar sondası (idrar rengi — miyoglobinüri alarmı!), seri AKG (K⁺, laktat, pH — PRIS & AIR izlemi) ve NMB kullanıldıysa kantitatif TOF.',
      ],
      airwayManagement: [
        'Erişkin BMD’de hava yolu çoğu zaman normaldir; ileri evrede dil büyümesi/kısıtlı boyun varsa video laringoskopi hazır tutulur.',
        'RSI gerekirse KESİNLİKLE Süksinilkolin KULLANMA → düşük–orta doz Roküronyum (+ el altında Sugammadeks) veya derin Remifentanil + Etomidat/Propofol ile entübe et!',
      ],
      inductionAndMaintenance: [
        'Dilate KMP’de yavaş titre, kardiyostabil indüksiyon (Etomidat veya düşük doz Ketamin + Remifentanil); düşük doz Noradrenalin / Dobutamin / Milrinon infüzyonları el altında hazır.',
        'Turnike Kullanılacaksa: Mümkünse turnikesiz cerrahi; şartsa en düşük etkin basınç ve en kısa süre (< 60 dk), turnike açılırken K⁺, laktat ve EKG yakından izlenir!',
        'Uzun TIVA (> 3–4 saat) sırasında Propofol < 4 mg/kg/sa tutulur ve 1–2 saatte bir K⁺/laktat/pH kontrol edilir.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni — asidoz/hiperkapni aritmi ve hiperkalemi eşiğini düşürür!).',
        'Sıvı Yönetimi: Dilate KMP’de hedefe yönelik övolemi (aşırı kristalloid yüklemesi akciğer ödemi yapar; tersine hipovolemi rabdomiyolizde böbrek hasarını artırır!).',
        'Pozisyonlama: Kontraktür ve sinir bası noktaları özenle yastıklanır.',
      ],
      emergenceAndExtubation: [
        'Normotermik (> 36,5 °C), titremesiz (gereğinde düşük doz Deksmedetomidin), kantitatif TOFR ≥ 0,95 (Sugammadeks ile — kalp nakilli BMD’de Neostigmin ✕!) ve hemodinamik olarak stabil iken ekstübe et.',
        'İleri non-ambulatuvar BMD’de (FVC < %50) doğrudan NIV’e ekstübasyon + YBÜ planla.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Dilate KMP (LVEF < %45), ICD/CRT-D, kalp nakli, uzun TIVA/turnike veya ileri solunum tutulumu olan tüm BMD hastaları en az 24 saat yakın telemetri / ara YBÜ / YBÜ izleminde tutulur.',
        'İlk 24–48 saatte gecikmiş rabdomiyoliz taraması: İdrar rengi (koyu kahverengi/kola rengi!), kas ağrısı/şişliği, serum K⁺ ve CK takibi yapılır.',
        'ICD/CRT-D kapatıldıysa derlenme odasında kardiyoloji/teknisyen tarafından yeniden aktive edilmeden monitör ayrılmaz!',
      ],
      analgesiaStrategy: [
        'Multimodal, opioid koruyucu analjezi (Parasetamol + uygun rejyonal blok/infiltrasyon + kalp yetmezliği/böbrek uygunsa dikkatle NSAİİ — ileri HFrEF ve KBY’de NSAİİ’den kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kalp yetmezliği ilaçları (Beta-bloker, ACEi/ARNI, MRA), antikoagülanlar ve nakil immünosüpresifleri en erken güvenli zamanda yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'bmd-vs-dmd-table',
      title: 'BMD vs DMD Hızlı Karşılaştırması (Nöbet Özeti)',
      badge: 'Ayırıcı Özellikler',
      tone: 'indigo',
      items: [
        'Genetik & Seyir: DMD’de distrofin %0 (çocuklukta tekerlekli sandalye); BMD’de kısmi distrofin (erişkin yaşa kadar yürüyebilir — hatta subklinik/atletik görünebilir!).',
        'AIR (Volatil & Süksinilkolin) Yasağı: HER İKİSİNDE %100 AYNI VE MUTLAK! BMD’nin "hafif" olması AIR ve hiperkalemik arrest riskini azaltmaz!',
        'Kardiyomiyopati Paradoksu: DMD’de solunum ve kalp birlikte ilerlerken; BMD’de iskelet kası görece iyiyken ORANTISIZ AĞIR DİLATE KMP, malign VT/VF ve kalp nakli gereksinimi gelişebilir!',
        'Cerrahi & Anestezi Avantajı: BMD’de ağır skolyoz ve kronik yüksek doz steroid kullanımı DMD’ye göre çok daha azdır → erişkin BMD’de uygun cerrahilerde rejyonal/nöraksiyel anestezi genellikle çok daha kolay ve güvenle uygulanabilir!',
      ],
    },
    {
      id: 'bmd-cardiac-icd-transplant',
      title: 'Kardiyak Baskın BMD: Dilate KMP, ICD/CRT-D ve Kalp Nakilli BMD Hastası',
      badge: 'Kardiyoloji Odağı',
      tone: 'amber',
      items: [
        'Kardiyak MR ve Aritmi: EKO’da LVEF sınırda (%45–50) olsa bile kardiyak MR’da inferolateral fibrozis (LGE) varsa intraoperatif malign VT/VF riski yüksektir → 5 derivasyonlu EKG + hazır defibrilatör + normal K⁺/Mg²⁺!',
        'ICD / CRT-D Yönetimi: Unipolar koterden kaçın (bipolar tercih), ameliyat öncesi cihaz kontrolü ve mıknatıs/antitaşikardi kapatma + sürekli defibrilatör pedleri hazır bulundur.',
        'Kalp Nakli Sonrası BMD Hastası (Altın İnci!): Nakledilen donör kalbi distrofin açısından normal olsa da hastanın tüm iskelet kasları hâlâ BMD’dir → Süksinilkolin ve volatil ajan yasağı ÖMÜR BOYU SÜRER! Ayrıca nakil kalbi denervedir: Atropin kalp hızını artırmaz (İzoproterenol/Adrenalin gerekir) ve Neostigmin paradoksal asistoli yapabilir → NMB döndürmede mutlaka Sugammadeks!',
      ],
    },
    {
      id: 'bmd-rhabdo-tourniquet-shivering',
      title: 'Egzersiz, Turnike ve Titreme (Shivering) Kaynaklı Rabdomiyoliz Koruması',
      badge: 'Kas Koruması',
      tone: 'rose',
      items: [
        'Non-Farmakolojik Tetikleyiciler: BMD hastalarında volatil/Süksinilkolin verilmese bile uzun süreli ekstremite turnikesi, postoperatif şiddetli titreme veya hipovolemi akut rabdomiyoliz ve miyoglobinürik ABH tetikleyebilir.',
        'Koruma Paketi: Aktif ısıtma (> 36,5 °C), titreme önleme (Deksmedetomidin), turnike süresini en aza indirme, yeterli hidrasyon ve post-op ilk 24–48 saat idrar rengi + K⁺/CK takibi.',
        'Yalancı Düşük Kreatinin: İleri BMD’de düşük kas kütlesi nedeniyle serum kreatinin böbrek hasarını gizleyebilir (şüphede Cystatin C ve idrar çıkışı/CK izle!).',
      ],
    },
    {
      id: 'bmd-regional-tiva-nmb',
      title: 'Rejyonal Önceliği, Kardiyostabil Saf TIVA ve Non-Depolarizan NMB',
      badge: 'Anestezi Stratejisi',
      tone: 'sky',
      items: [
        'Rejyonal / Nöraksiyel: Uygun erişkin cerrahilerde (antikoagülan ve ileri düşük LVEF dışlandıysa) periferik sinir bloğu veya kademeli epidural en güvenli 1. seçenektir.',
        'Kardiyostabil Saf TIVA: Volatilsiz makinede Etomidat (veya yavaş titre Propofol < 4 mg/kg/sa) + Remifentanil ± Deksmedetomidin; uzun vakalarda seri laktat/pH/K⁺ ile PRIS izlemi.',
        'NMB Yönetimi: Mümkünse NMB’siz; zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut AIR / Hiperkalemik Arrest veya Dilate KMP Malign Aritmi / Kardiyojenik Şok',
    subtitle: 'Ani Geniş QRS / VF / Asistoli · Koyu İdrar (AIR) veya Refrakter VT/VF ve Düşük Debi Şoku (DKMP)',
    triggers: [
      'Subklinik/tanısız veya bilinen BMD hastasında yanlışlıkla Süksinilkolin / volatil maruziyeti veya uzun turnike/PRIS (AIR)',
      'Dilate KMP (LVEF < %35–40) zemininde hızlı Propofol bolusu, hipoksi, elektrolit bozukluğu veya cerrahi stresle malign VT/VF',
    ],
    recognition: [
      'AIR / Hiperkalemik Arrest: Sivri T, geniş QRS, sinüzoidal EKG, şoka dirençli VF/asistoli, acil AKG’de ani K⁺ > 6,5–8,0 mEq/L, metabolik asidoz ve koyu kola rengi idrar!',
      'DKMP Kardiyojenik Şok / VT-VF: Normal K⁺ ile birlikte ani polimorfik/monomorfik VT/VF, derin hipotansiyon, yükselen CVP/akciğer ödemi (POCUS’ta ağır hipokinetik LV!).',
    ],
    immediateSteps: [
      '1. KPR + DEFİBRİLASYON VE TÜM TETİKLEYİCİLERİ KES: Volatil varsa DERHAL kapat, FiO₂ %100 temiz devre/AMBU’ya geç, Propofol PRIS şüphesindeyse Propofol’ü durdur; şoklanabilir ritimde (VT/VF) gecikmeden defibrilasyon uygula!',
      '2. ACİL KAN GAZINDA K⁺ > 6,0 VEYA GENİŞ QRS (AIR HİPERKALEMİ) İSE — DANTROLEN DEĞİL ÖNCE KALSİYUM!: IV Kalsiyum Klorür %10 1–2 g (veya Kalsiyum Glukonat %10 30 mL) yavaş puşe + 10 Ü Regüler İnsülin + %50 Dekstroz 50 mL IV + Sodyum Bikarbonat 50–100 mEq IV + nebülize Salbutamol + hiperventilasyon!',
      '3. DKMP ARİTMİ / KARDİYOJENİK ŞOK İSE (K⁺ Normal): İntravenöz Amiodaron 300 mg (VT/VF’de) + Noradrenalin / Adrenalin / Dobutamin / Milrinon inotropik destek; ICD/CRT-D varsa koter kapatılıp cihaz/harici defibrilatör koordine edilir.',
      '4. REFRAKTER ARRESTTE ERKEN ECPR (V-A ECMO): Hem AIR hiperkalemik arresti hem de ağır DKMP kardiyojenik şoku için ilk dakikalarda KVC/ECMO ekibini aktive et; ROSC sonrası yüksek hacimli potasyumsuz sıvı/diürez (miyoglobinüri!) ve YBÜ transferi yap.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / VF Arrest Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Süksinilkolin ve TÜM volatil ajanlar kesinlikle yasaklandı (hafif/ambulatuvar ve kalp nakilli BMD dahil!); vaporizatörler çıkarıldı, temiz devre + aktif karbon filtresi takıldı.',
    'Güncel Transtorasik EKO (orantısız ağır dilate KMP / LVEF / LV trombüsü!) ve 12 derivasyonlu EKG kontrol edildi.',
    'ICD / CRT-D varsa cihaz kontrolü, bipolar koter ve yapışık AP defibrilasyon pedleri hazırlandı; antikoagülan / SGLT2i / Beta-bloker planı yapıldı.',
    'Uygun erişkin vakada rejyonal / kademeli epidural anestezi 1. seçenek olarak değerlendirildi; genel anestezide kardiyostabil saf TIVA planlandı.',
    'Aktif ısıtma (> 36,5 °C), titreme önleme ve kısa turnike süresi (< 60 dk) ayarlandı; uzun TIVA’da seri K⁺/laktat/pH takibi planlandı.',
    'NMB’siz teknik veya zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks hazırlandı (kalp nakilli BMD’de Neostigmin ve Atropin uyarısı!).',
    'Post-op ilk 24–48 saat idrar rengi (miyoglobinüri!), K⁺, CK ve (LVEF < %45 veya FVC < %50 ise) telemetri / YBÜ izlemi organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Duchenne Musküler Distrofi — DMD (ORPHA:98896 · AIR & Karşılaştırma)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Miyotonik Distrofi — DM1 / DM2 (ORPHA:273 · Miyotoni & İletim Bloğu)',
      href: '#arac=comorbidities&sub=myotonic-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Limb-Girdle Musküler Distrofi — LGMD (ORPHA:263 · Sarkoglikan / FKRP / LMNA)',
      href: '#arac=comorbidities&sub=limb-girdle-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD / CRT-D (Perioperatif Yönetim)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (AIR vs MH Ayırıcı Tanı)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Kardiyak Risk Değerlendirmesi',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Tam NMB Döndürme & Nakil Kalbinde Güvenlik)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA — Majör Kanama Koruması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet (ORPHA:98895) & OrphanAnesthesia — Anaesthesia recommendations for Becker muscular dystrophy (and Duchenne muscular dystrophy).',
      type: 'orphan',
      note: 'Hafif/subklinik BMD’de mutlak Süksinilkolin ve volatil yasağı, volatilsiz cihaz hazırlığı, saf TIVA, rejyonal önceliği ve kalp nakli sonrası AIR riski.',
    },
    {
      citation:
        'Feingold B, Mahle WT, Auerbach S, et al. Management of Cardiac Involvement Associated With Neuromuscular Diseases: A Scientific Statement From the American Heart Association. Circulation. 2017;136(13):e200-e231.',
      type: 'guideline',
      note: 'BMD’de orantısız dilate kardiyomiyopati, kardiyak MR (LGE fibrozis), malign aritmiler, ICD/CRT-D, kalp nakli ve taşıyıcı kadın taraması.',
    },
    {
      citation:
        'Gurnaney H, Brown A, Litman RS. Malignant hyperthermia and muscular dystrophies. Anesth Analg. 2009;109(4):1043-1048 & Segura LG, et al. Anesthesia and perioperative management of patients with Becker muscular dystrophy.',
      type: 'trial',
      note: 'BMD’de Anestezi İlişkili Rabdomiyoliz (AIR) ile gerçek MH farkı, hiperkalemik arrest tedavisi ve egzersiz/turnike rabdomiyolizi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Muscular Dystrophies & Cardiomyopathy.',
      type: 'textbook',
      note: 'Distrofinopatilerde kardiyostabil TIVA, denerve nakil kalbi farmakolojisi ve non-depolarizan NMB yönetimi.',
    },
  ],
};
