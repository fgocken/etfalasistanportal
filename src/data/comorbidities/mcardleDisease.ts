import { ComorbidityDefinition } from '../../types/comorbidities';

export const mcardleDisease: ComorbidityDefinition = {
  id: 'mcardle-disease',
  name: 'McArdle Hastalığı — GSD Tip V (ORPHA:368 · Turnike & Süksinilkolin Yasağı · Rabdomiyoliz · IV Glukoz Koruması)',
  englishName: 'McArdle Disease (Glycogen Storage Disease Type V)',
  shortCode: 'McArdle (GSD Tip V)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['endokrin_metabolik', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:368',
  aliases: [
    'McArdle Disease',
    'McArdle Hastalığı',
    'GSD Type V',
    'GSD 5',
    'Glikojen Depo Hastalığı Tip 5',
    'Miyofosforilaz Eksikliği',
    'Myophosphorylase Deficiency',
    'PYGM',
    'ORPHA:368',
    'İkinci Nefes Fenomeni',
    'Second Wind Phenomenon',
  ],
  tags: [
    {
      label: 'PNÖMATİK TURNİKE MUTLAK ✕ & SÜKSİNİLKOLİN MUTLAK ✕ (Lokal İskemi / Fasikülasyon → Masif Rabdomiyoliz & ABH!)',
      tone: 'rose',
    },
    {
      label: 'IV %5 Dekstroz Koruması: Kandan Serbest Glukoz Kas Glikojen Blokajını Bypass Eder (Açlık ✕ · Glukoz 100–180)!',
      tone: 'emerald',
    },
    {
      label: 'Sıkı Normotermi (Titreme = Rabdomiyoliz!) · Sık NIBP Şişirmeden Kaçın (Arter Hattı!) · Bazal & Post-Op CK!',
      tone: 'amber',
    },
    {
      label: 'Propofol TIVA (1. Basamak) veya Rejyonal (Turnikesiz!) · Kalp & Karaciğer Normal · OrphanAnesthesia ORPHA:368',
      tone: 'indigo',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia (DGAI · ORPHA:368) · Euromac Registry · Stoelting’s 8e',
  summary:
    'McArdle hastalığı (GSD Tip V · iskelet kası glikojen fosforilaz [PYGM] eksikliği), kalp ve karaciğeri tamamen koruyan ancak iskelet kasının anaerobik glikojen yıkımını bloke ederek turnike iskemisi, titreme, sık NIBP manşon basısı veya Süksinilkolin fasikülasyonlarıyla ağır kas kontraktürü, masif rabdomiyoliz ve miyoglobinürik akut böbrek hasarına (ABH) yol açan nadir bir metabolik miyopatidir. Perioperatif güvenlik; pnömatik turnike ve Süksinilkolin yasağına, kas glikojen blokajını bypass eden perioperatif IV dekstroz infüzyonuna, sıkı normotermiye (titreme önlemi!), Propofol TIVA veya turnikesiz rejyonal anesteziye ve seri CK/idrar takibine dayanır.',
  redFlagBanner: {
    title: 'McArdle Hastalığında (GSD Tip V) 5 Hayati Anestezi Tuzağı',
    message:
      '1) Pnömatik ekstremite turnikesi yasağı: İskelet kası iskemik/anaerobik koşullarda ATP üretemediği için ekstremite cerrahisinde pnömatik turnike kullanımı saatler içinde ağır kas nekrozu, kompartman sendromu, masif rabdomiyoliz ve miyoglobinürik ABH tetikler (cerrahi ekiple preoperatif turnikesiz planlama şarttır!). 2) Süksinilkolin yasağı: Depolarizan kas fasikülasyonu doğrudan kas içi ATP tüketimini ve rabdomiyoliz/hiperkalemiyi tetiklediğinden Süksinilkolin kesinlikle yasaktır; Rokuronyum (+ Sugammadeks) veya Sisatrakuryum kullanılır. 3) Perioperatif IV glukoz koruması ve açlık yasağı: İskelet kası kendi glikojenini yıkamaz ancak dolaşımdaki serbest glukozu doğrudan alıp glikolizde kullanabilir; bu nedenle uzun açlıktan kaçınılır ve perioperatif %5 Dekstroz içeren izotonik sıvı infüzyonu (KŞ 100–180 mg/dL) ile kas enerjisi desteklenir. 4) Postoperatif titreme ve sık şişen NIBP manşonu tuzağı: Hipotermiye bağlı titreme yoğun izometrik kas aktivitesiyle masif rabdomiyoliz yapar (aktif ısıtma ≥ 36,5 °C şart!); uzun vakalarda kolu tekrarlayarak sıkan NIBP manşonu da lokal kas iskemisi yaratabileceğinden ölçüm aralığı açılır (≥ 5–10 dk) veya invaziv arter hattı tercih edilir. 5) Volatil anestezik / MH tartışması ve Propofol TIVA tercihi: Eski in vitro kontraktür testlerindeki (IVCT) sınırlı pozitiflikler nedeniyle gerçek RYR1 Malign Hipertermi riski kanıtlanmamış olsa da OrphanAnesthesia 1. basamak olarak tetikleyicisiz Propofol TIVA (veya turnikesiz rejyonal anestezi) önerir; her vakada bazal ve postoperatif CK, K⁺ ve idrar rengi (miyoglobinüri!) izlenir.',
  },
  cockpitHighlights: [
    {
      label: 'İki Mutlak Yasak',
      value: 'Turnike ✕ · Süksinilkolin ✕',
      detail: 'Pnömatik turnike = lokal iskemi + rabdomiyoliz/kompartman sendromu! Süksinilkolin = fasikülasyon + hiperkalemi!',
      tone: 'rose',
    },
    {
      label: 'Özgün Koruma İncisi',
      value: 'IV %5 Dekstroz İnfüzyonu',
      detail: 'Kas kendi glikojenini yıkamaz ama kandan serbest glukoz kullanabilir! Açlık ✕ · %0,9 NaCl + %5 Dekstroz (KŞ 100–180)!',
      tone: 'emerald',
    },
    {
      label: 'Titreme & NIBP Koruması',
      value: 'Normotermi ≥ 36,5 °C · Arter Hattı',
      detail: 'Titreme = masif rabdomiyoliz! Uzun vakada sık NIBP şişirme yerine aralıklı NIBP veya invaziv arter hattı!',
      tone: 'amber',
    },
    {
      label: 'Anestezi & Organ Profili',
      value: 'Propofol TIVA · Kalp/KC Normal',
      detail: '1. basamak Propofol TIVA (veya turnikesiz rejyonal) + Rokuronyum/Sugammadeks · Bazal & post-op CK/K⁺/idrar izlemi!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Kas-Özgü Glikojen Fosforilaz (PYGM) Eksikliği: PYGM izoenzimi yalnızca iskelet kasında bulunur; kalp kası ve karaciğer izoenzimleri tamamen normaldir (bu nedenle Pompe’deki gibi kardiyomiyopati veya von Gierke’deki gibi hepatik hipoglisemi görülmez!). İskelet kası dinlenimde serbest yağ asitlerini kullanır, ancak ani izometrik efor, iskemi (turnike!), titreme veya fasikülasyonda anaerobik glikojenoliz çalışmadığından hızla ATP tükenir, sarkolemma parçalanır ve masif rabdomiyoliz (CK > 10.000–100.000 Ü/L) + miyoglobinürik ABH gelişir.',
    '“İkinci Nefes (Second-Wind)” Fenomeni & IV Glukoz Koruması: McArdle hastaları egzersizin ilk 6–8 dakikasında şiddetli kramp/yorgunluk yaşar, ardından karaciğerden kana salınan serbest glukoz ve yağ asitlerinin kasa ulaşmasıyla semptomlar aniden rahatlar (“second-wind”). Anestezi açısından bunun pratik karşılığı çok değerlidir: perioperatif eksojen IV dekstroz verilmesi glikojen fosforilaz basamağını doğrudan bypass ederek kasa hazır yakıt sağlar ve rabdomiyoliz eşiğini belirgin yükseltir!',
    'Bazal CK Yüksekliği & MH Tartışması: Hastaların neredeyse tamamında istirahatte dahi serum CK yüksektir (tipik 500–5.000 Ü/L) — bu nedenle ameliyat öncesi bazal CK değerinin bilinmesi postoperatif yeni rabdomiyolizi ayırt etmek için şarttır. Gerçek RYR1 Malign Hipertermi bağlantısı kanıtlanmamıştır; ancak birkaç hastada anestezi indüklü rabdomiyoliz ve pozitif IVCT bildirildiğinden Süksinilkolin kesin yasaktır ve birçok merkez/OrphanAnesthesia Propofol TIVA’yı güvenli 1. basamak olarak seçer.',
  ],
  severityClassification: {
    title: 'McArdle Hastalığı (GSD Tip V) Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Klasik Stabil McArdle (Egzersiz İntoleransı · Yüksek Bazal CK · Normal Böbrek)',
        criteria:
          'İstirahatte stabil yüksek CK, son haftalarda akut miyoglobinüri/rabdomiyoliz atağı yok, normal eGFR.',
        anestheticImplication:
          'Turnike ✕, Süksinilkolin ✕, Propofol TIVA (veya turnikesiz rejyonal), %5 Dekstrozlu izotonik sıvı, sıkı normotermi (titreme ✕!) ve post-op CK/idrar izlemiyle düşük riskle yönetilir.',
      },
      {
        stage: 'Ekstremite / Ortopedik Cerrahi veya Uzun Majör Cerrahi (Turnike / Pozisyon İskemisi Riski)',
        criteria:
          'Cerrahi ekibin turnike talep ettiği ortopedi/travma vakaları veya > 3 saatlik operasyonlar.',
        anestheticImplication:
          'YÜKSEK RABDOMİYOLİZ RİSKİ! Cerrahla preoperatif mutabakatla pnömatik turnike kesinlikle kullanılmaz; invaziv arter hattı (sık NIBP manşon iskemisini önlemek için!), aktif ısıtma, yüksek idrar çıkışı (≥ 1 mL/kg/saat) ve jel ped koruması şarttır.',
      },
      {
        stage: 'Yakın Dönem Akut Rabdomiyoliz / Miyoglobinüri Atağı veya Geçmiş ABH Öyküsü',
        criteria:
          'CK bazalin > 5–10 katı (> 10.000 Ü/L), koyu/çay rengi idrar, yükselen kreatinin veya K⁺.',
        anestheticImplication:
          'ELEKTİF CERRAHİ ERTELENİR! Önce agresif izotonik sıvı resüsitasyonu, renal koruma ve CK’nin bazale dönmesi beklenir; acilde NSAİİ ✕, invaziv takip ve post-op YBÜ gerekir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pnömatik Turnike MUTLAK ✕ & Sık NIBP Manşon Şişirmesinden Kaçın (Arter Hattı Düşün!)',
      content:
        'Pnömatik turnike iskelet kasında anaerobik iskemi oluşturarak saatler içinde ağır kas kontraktürü, kompartman sendromu ve masif rabdomiyoliz tetikler — ekstremite cerrahisinde kesinlikle kullanılmaz! Uzun operasyonlarda aynı kolda 3 dakikada bir şişen NIBP manşonu dahi lokal kas iskemisi yapabileceğinden ölçüm aralığı ≥ 5–10 dk tutulur (veya kollar değiştirilir) ya da orta-majör vakalarda invaziv arter hattı tercih edilir.',
    },
    {
      number: 2,
      title: 'Süksinilkolin MUTLAK ✕ · 1. Basamak Propofol TIVA (veya Turnikesiz Rejyonal) + Rokuronyum / Sugammadeks',
      content:
        'Süksinilkolin fasikülasyonu doğrudan kas yıkımı ve hiperkalemi tetikler (KESİN YASAK!). OrphanAnesthesia, IVCT/rabdomiyoliz çekinceleri nedeniyle tetikleyicisiz Propofol TIVA + Remifentanil/Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum rejimini (ya da turnikesiz USG rejyonal/nöraksiyel anesteziyi) 1. basamak önerir. Rejyonal anestezide vazokonstriktörlü (adrenalinli) lokal anesteziklerden teorik lokal iskemi nedeniyle kaçınmak prudent bir yaklaşımdır.',
    },
    {
      number: 3,
      title: 'Açlıktan Kaçın & Perioperatif IV %5 Dekstroz İnfüzyonu ile Kas Glikojen Blokajını Bypass Et',
      content:
        'İskelet kası kendi glikojenini parçalayamaz ama dolaşımdaki serbest glukozu doğrudan enerji kaynağı olarak kullanabilir! Hasta sabah erken sıraya alınır, açlık kısaltılır ve pre/intra-op %0,9 NaCl + %5 Dekstroz infüzyonu (KŞ 100–180 mg/dL, hiperlaktatemi olmadan!) ile kas içi ATP düzeyi korunur.',
    },
    {
      number: 4,
      title: 'Sıkı Normotermi (≥ 36,5 °C) & Postoperatif Titremeye Sıfır Tolerans!',
      content:
        'Postoperatif titreme, McArdle kasında yüksek yoğunluklu tekrarlayan izometrik kasılma yaratarak masif rabdomiyoliz tetikler! İndüksiyondan itibaren aktif zorlamalı hava ısıtması, ısıtılmış IV sıvılar ve sıcak ameliyathane ortamı sağlanır; titreme başlarsa derhal IV Deksmedetomidin, Meperidin (düşük doz 12,5–25 mg) veya MgSO₄ ile anında durdurulur.',
    },
    {
      number: 5,
      title: 'Bazal & Post-Op CK, Potasyum, İdrar Rengi (Miyoglobinüri) Takibi & Yüksek İdrar Çıkışı',
      content:
        'Hastaların çoğunda bazal CK zaten yüksek olduğundan ameliyat öncesi bazal CK mutlaka kaydedilir. İntraoperatif ve postoperatif 24–48 saatte iyi hidrasyon (idrar çıkışı ≥ 1 mL/kg/saat), seri CK, K⁺, kreatinin ve idrar rengi izlenir; NSAİİ gibi nefrotoksiklerden (özellikle CK yükseliyorsa!) kaçınılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kas Enerji Koruması & Sıcaklık (Titreme ✕!)',
      direction: 'stable',
      target: 'KŞ 100–180 mg/dL (%0,9 NaCl + %5 Dekstroz) · Çekirdek Isı 36,5–37,2 °C · Sıfır Titreme',
      rationale: 'Eksojen glukoz kas glikojen blokajını bypass eder; hipotermik titreme masif rabdomiyoliz tetikler.',
    },
    {
      parameter: 'Renal Koruma & Rabdomiyoliz İzlemi',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · İdrar ≥ 1,0 mL/kg/saat (Rabdomiyolizde 200–300 mL/saat!) · Seri CK & K⁺',
      rationale: 'Yüksek tübüler idrar akımı miyoglobin silendirlerinin böbrek tübüllerini tıkamasını ve ABH’yi önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Pnömatik Ekstremite Turnikesi & Süksinilkolin',
        detail: 'Lokal anaerobik iskemi ve fasikülasyon doğrudan kas kontraktürü, kompartman sendromu, masif rabdomiyoliz ve hiperkalemi yapar.',
        alternative: 'Turnikesiz cerrahi + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum',
      },
      {
        agent: 'Statinler (Yeni Başlatma) & Rabdomiyoliz Riskinde NSAİİ / Aminoglikozitler',
        detail: 'Statinler miyopati/CK yükselişini ağırlaştırabilir; NSAİİ’ler miyoglobinüri zemininde hızla akut böbrek hasarı oluşturur.',
        alternative: 'Parasetamol + (adrenalinsiz!) USG rejyonal blok + dikkatli titre kısa etkili opioid',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Sevofluran, Desfluran, İzofluran)',
        detail: 'Klasik RYR1 MH ilişkisi kanıtlanmamış olsa da eski IVCT pozitiflikleri ve anestezi ilişkili rabdomiyoliz olgu sunumları nedeniyle ihtiyatlı olunur.',
        alternative: '1. basamak olarak tetikleyicisiz Propofol TIVA + Remifentanil veya turnikesiz rejyonal anestezi tercih et',
      },
      {
        agent: 'Lokal Anesteziklere Adrenalin Eklenmesi & Sık NIBP Manşon Ölçümü',
        detail: 'Lokal vazokonstriksiyon veya sık şişen manşon kas perfüzyonunu azaltıp lokal iskemi/kramp oluşturabilir.',
        alternative: 'Adrenalinsiz lokal anestezik kullan; uzun vakada NIBP aralığını ≥ 5–10 dk tut veya invaziv arter hattı aç',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil / Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum',
        detail: 'OrphanAnesthesia’nın McArdle hastalığı için 1. basamak önerdiği tetikleyicisiz, öngörülebilir genel anestezi rejimidir.',
      },
      {
        agent: 'Turnikesiz USG Rejyonal / Nöraksiyel Anestezi (Adrenalinsiz) + %0,9 NaCl + %5 Dekstroz + Aktif Isıtma',
        detail: 'Stres ve titremeyi önlerken kasa sürekli serbest glukoz desteği sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Sükroz / Karbonhidrat Desteği & Vitamin B₆ (Piridoksin)',
        action: 'individualize',
        actionLabel: 'AMELİYAT SABAHI AÇLIK YERİNE IV %5 DEKSTROZA GEÇ',
        timing: 'Preoperatif açlık başlayınca damar yolundan %0,9 NaCl + %5 Dekstroz ile kesintisiz glukoz desteği sağlanır',
        rationale: 'Kas dokusuna serbest glukoz sunarak rabdomiyoliz eşiğini yükseltir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut Rabdomiyoliz / Miyoglobinüri (CK Bazalin > 5–10 Katı · Koyu İdrar · Yükselen Kreatinin/K⁺)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Agresif Hidrasyon, Renal Koruma & CK Normalizasyonu',
      detail: 'Aktif kas yıkımı ve miyoglobinüri varken anestezi ve cerrahi stres akut böbrek yetmezliği ve hiperkalemik arrest riskini dramatik artırır.',
    },
    {
      condition: 'Stabil McArdle Hastalığı (Bazal CK Kayıtlı · Turnikesiz Cerrahi Planlı · Propofol TIVA & IV Dekstroz Hazır)',
      decision: 'proceed',
      decisionLabel: 'OrphanAnesthesia (ORPHA:368) Protokolüyle Güvenle Devam',
      detail: 'Turnike/Süksinilkolin yasağı, normotermi ve IV dekstrozla güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Sık rabdomiyoliz/miyoglobinüri tetikleyicileri, önceki anestezi/kompartman sendromu veya ABH öyküsü, yürüme mesafesi/ikinci nefes fenomeni ve ortopedik cerrahide turnike planı cerrahla mutlaka önceden konuşulur.',
      ],
      diagnosticsAndLabs: [
        'Bazal serum CK (kritik referans değeri!), kreatinin/eGFR, K⁺, açlık KŞ, tam idrar tahlili (miyoglobin/kan) ve EKG.',
      ],
      optimizationAndConsults: [
        'Cerrahi ekibe “PNÖMATİK TURNİKE KESİN YASAK” uyarısı yapılır; hasta sabah erken listeye alınır ve açlık uzamadan IV %0,9 NaCl + %5 Dekstroz başlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. basamak Propofol TIVA + Remifentanil/Fentanil + Rokuronyum (+ Sugammadeks) veya turnikesiz adrenalinsiz USG rejyonal/nöraksiyel blok.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (hiperkalemi!), sürekli çekirdek ısı (≥ 36,5 °C!), EtCO₂, BIS, kantitatif TOF, idrar çıkışı/rengi (Foley sonda majör vakada!); uzun vakada sık NIBP yerine invaziv arter hattı (veya ≥ 5–10 dk aralıklı NIBP)!',
      ],
      inductionAndMaintenance: [
        'Süksinilkolin ✕! %0,9 NaCl + %5 Dekstroz infüzyonu (KŞ 100–180 mg/dL); yeterli idrar çıkışı (≥ 1 mL/kg/saat) korunur.',
      ],
      ventilationFluidPosition: [
        'Tüm ekstremiteler ve kas grupları kompartman/bası iskemisini önlemek için jel pedlerle özenle desteklenir; aktif ısıtma (zorlamalı hava + ısıtılmış sıvı) kesintisiz sürdürülür.',
      ],
      emergenceAndExtubation: [
        'Normotermi (≥ 36,5 °C), ağrısız ve TİTREMESİZ uyanma (gerekirse düşük doz Deksmedetomidin/Meperidin!), kantitatif TOF ≥ 0,95 doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Postoperatif 6., 12. ve 24. saatte serum CK (bazalle kıyasla!), K⁺, kreatinin ve idrar rengi (çay rengi idrar = miyoglobinüri!) kontrol edilir; titreme ve kas krampı derhal tedavi edilir.',
      ],
      analgesiaStrategy: [
        'Parasetamol + adrenalinsiz USG rejyonal blok + dikkatli titre kısa etkili opioid; CK yükseliyorsa veya miyoglobinüri varsa NSAİİ’ler ✕!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 1–3. günde geç CK piki ve miyoglobinürik ABH gelişebileceğinden bol oral/IV hidrasyon ve mobilizasyonda aşırı izometrik zorlamadan kaçınma önerilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mcardle-three-gsd-comparison',
      title: 'Hızlı Sınav & Nöbet Özeti: GSD Tip I (von Gierke) vs Tip II (Pompe) vs Tip V (McArdle)',
      badge: 'GSD Karşılaştırma',
      tone: 'indigo',
      items: [
        'GSD Tip Ia/Ib (von Gierke — Karaciğer): Açlıkta 2–4 saatte ağır hipoglisemi + laktik asidoz! Kesintisiz IV %10 Dekstroz (6–10 mg/kg/dk), Ringer Laktat ✕, Glukagon ✕, DDAVP (trombosit disfonksiyonu), Tip Ib’de nötropeni/sepsis.',
        'GSD Tip II (Pompe — Lizozomal Kalp & Diyafram): Hipoglisemi YOK! İnfantil formda (IOPD) masif HKM/LVOTO (Ketamin + Fenilefrin; Propofol/yüksek Sevo ✕!), kısa PR/WPW, makroglossi; geç formda (LOPD) diyafram yetmezliği (ev NIV) ve baziler anevrizma; Süksinilkolin ✕!',
        'GSD Tip V (McArdle — Saf İskelet Kası): Kalp ve karaciğer NORMAL, hipoglisemi YOK! Pnömatik turnike ✕, Süksinilkolin ✕, titreme/hipotermi ✕ (rabdomiyoliz/ABH!), Propofol TIVA + IV %5 Dekstroz koruması (glikojen blokajını bypass eder!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Masif Rabdomiyoliz, Miyoglobinürik ABH & Hiperkalemi / Kompartman Sendromu Krizi',
    subtitle: 'İlk 60 Saniyede Agresif Sıvı Resüsitasyonu, Hiperkalemi Koruması ve Kompartman Değerlendirmesi',
    triggers: [
      'Yanlışlıkla pnömatik turnike uygulanması, Süksinilkolin verilmesi veya şiddetli postoperatif titreme',
      'Uzun cerrahide yetersiz pozisyon koruması veya sık NIBP manşon iskemisi',
    ],
    recognition: [
      'Koyu kahverengi/çay rengi idrar (dipstick hem pozitif ama mikroskopide eritrosit yok!), hızla yükselen CK (> 5.000–10.000 Ü/L), şiddetli kas ağrısı/sert gergin kompartman, yükselen K⁺ (sivri T dalgaları!) ve azalan idrar çıkışı.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ KES & TİTREMİYİ DURDUR: Turnikeyi derhal indir, volatil kullanılıyorsa kapatıp Propofol TIVA’ya geç (MH dışla — ateş/EtCO₂/rijidite varsa Dantrolen!), titremeyi aktif ısıtma + IV Deksmedetomidin/Meperidin ile durdur!',
      '2. AGRESİF SIVI & RENAL KORUMA: Potasyumsuz izotonik sıvı (%0,9 NaCl + %5 Dekstroz) ile saatlik idrar çıkışını 200–300 mL/saat (çocukta 3–4 mL/kg/saat) hedefine çıkar; asidoz/ağır miyoglobinüride idrar pH > 6,5 için IV Sodyum Bikarbonat ekle ve NSAİİ/nefrotoksikleri kes!',
      '3. HİPERKALEMİ & KOMPARTMAN: K⁺ > 5,5–6,0 veya EKG değişikliği varsa derhal IV Kalsiyum Glukonat + IV İnsülin-Dekstroz + Salbutamol (+ dirençliyse acil diyaliz/CRRT); gergin/ağrılı ekstremitede acil ortopedi ile kompartman basıncı/fasyotomi değerlendir!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
    portalEmergencyLabel: 'Miyopati & Rabdomiyoliz Yönetimi İçin DMD Modülüne Geç',
  },
  quickChecklist: [
    'Cerrahi ekiple PNÖMATİK TURNİKE KULLANILMAMASI kesin olarak teyit edildi',
    'Süksinilkolin kesinlikle dışlandı; 1. basamak Propofol TIVA (veya turnikesiz adrenalinsiz rejyonal) + Rokuronyum/Sugammadeks planlandı',
    'Bazal CK, K⁺ ve kreatinin kaydedildi; sabah erken vaka ve perioperatif %0,9 NaCl + %5 Dekstroz infüzyonu başlatıldı',
    'Aktif ısıtma (≥ 36,5 °C — sıfır titreme!), jel pedlerle kas/bası koruması ve uzun vakada invaziv arter (veya ≥ 5–10 dk NIBP) hazırlandı',
    'Postoperatif 6–24. saatte CK, K⁺, kreatinin ve idrar rengi (miyoglobinüri!) takibi ve yüksek idrar çıkışı (≥ 1 mL/kg/saat) planlandı',
  ],
  contextualLinks: [
    {
      label: 'GSD Tip Ia/Ib — von Gierke (Hepatik Hipoglisemi & Laktik Asidoz Farkı)',
      href: '#arac=comorbidities&sub=gsd-type-1',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Pompe Hastalığı — GSD Tip II (İnfantil HKM & Diyafram Yetmezliği Farkı)',
      href: '#arac=comorbidities&sub=pompe-disease',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Duchenne Musküler Distrofi — DMD (Miyopati & Süksinilkolin Rabdomiyolizi)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Nöromusküler',
    },
    {
      label: 'Mitokondriyal Hastalıklar (Metabolik Miyopati Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=mitochondrial-diseases',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Propofol Protokolü (McArdle’da 1. Basamak Tetikleyicisiz TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Süksinilkolinsiz Güvenli TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Postoperatif Titreme & Rabdomiyoliz Önlemi)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from McArdle Disease / Glycogen Storage Disease Type V (ORPHA:368). 2016 / Updated Consensus.',
      type: 'orphan',
      note: 'Pnömatik turnike ve Süksinilkolin yasağı, Propofol TIVA tercihi, IV glukoz koruması, normotermi ve NIBP/arter hattı stratejisi.',
    },
    {
      citation:
        'Lucia A, Martinuzzi A, Nogales-Gadea G, et al. Clinical practice guidelines for glycogen storage disease V & VII (McArdle disease and Tarui disease) from an international study group (EUROMAC). Neuromuscul Disord. 2021;31(12):1296–1310.',
      type: 'guideline',
      note: 'İkinci nefes (second-wind) fizyolojisi, glukoz/karbonhidrat koruması, rabdomiyoliz ve akut böbrek hasarı yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Glycogen Storage Diseases (McArdle Disease) & Bollig G. McArdle’s disease (glycogen storage disease type V) and anesthesia: a case report and review. Paediatr Anaesth. 2013.',
      type: 'textbook',
      note: 'Bazal CK takibi, turnike/titreme kaynaklı rabdomiyoliz ve MH-IVCT tartışması.',
    },
  ],
};
