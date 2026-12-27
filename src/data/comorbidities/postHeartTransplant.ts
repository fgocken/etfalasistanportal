import { ComorbidityDefinition } from '../../types/comorbidities';

export const postHeartTransplant: ComorbidityDefinition = {
  id: 'post-heart-transplant',
  name: 'Kalp Nakli Sonrası Hasta (Non-Kardiyak Cerrahi)',
  englishName:
    'Post–Heart Transplant Patient Undergoing Non-Cardiac Surgery — Denervated Heart (Atropine/Neostigmine Failure), Preload Dependence, Silent Myocardial Ischemia (CAV), Right IJV Preservation & Immunosuppression',
  shortCode: 'Kalp Nakli Sonrası',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Kalp Nakli',
    'Kalp Nakli Sonrası',
    'Kalp Transplantasyonu',
    'Heart Transplant',
    'Post-Heart Transplant',
    'Denerve Kalp',
    'Denervated Heart',
    'Allogreft Vaskülopatisi',
    'CAV',
    'Çift P Dalgası',
    'Biatriyal Nakil',
    'Bikaval Nakil',
    'Takrolimus',
    'Siklosporin',
  ],
  tags: [
    { label: 'Denerve Kalp: Atropin / Glikopirolat / Efedrin ETKİSİZ! · Neostigmin PARADOKSAL ASİSTOLİ ✕!', tone: 'rose' },
    { label: 'Bradikardide Direkt Ajan (İzoproterenol / Epinefrin / Pacing) · Adenozin Süpersensitif (1–3 mg)!', tone: 'amber' },
    { label: 'Preload Bağımlı (Yüksek Spinal ✕) · Ağrısız Sessiz Mİ (CAV!) · Sağ IJV Biyopsi İçin Koru!', tone: 'indigo' },
    { label: 'CNI Asla Atlanmaz · NSAİİ ✕ · HPA Stres Steroidi · ISHLT 2023 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'ISHLT 2023 Kalp Nakli Bakım Kılavuzu · Stoelting’s Anesthesia and Co-Existing Disease (8e) · Miller’s Anesthesia (10e)',
  summary:
    'Kalp nakli alıcıları sağkalımın uzamasıyla birlikte kolesistektomi, kolektomi, ortopedi, üroloji ve acil batın cerrahisi gibi non-kardiyak ameliyatlara sıkça girerler. Bu hastaların perioperatif yönetimini belirleyen altı özgün fizyolojik ve farmakolojik kural vardır: (1) DENERVE KALP FİZYOLOJİSİ VE İLAÇ YANITI — otonom innervasyon kesik olduğundan bazal sinüs hızı yüksektir (90–110/dk), baroreseptör refleksi yoktur ve vagal/indirekt ajanlar (ATROPİN, GLİKOPİROLAT, EFEDRİN, DİGOKSİN) KALP HIZINI DEĞİŞTİRMEZ! Bradikardide mutlaka DİREKT ETKİLİ ajanlar (İzoproterenol, Epinefrin) veya geçici pacing kullanılır; (2) NEOSTİGMİN PARADOKSAL ASİSTOLİ & ADENOZİN SÜPERSENSİTİVİTESİ — Neostigmin muskarinik direkt uyarıyla ölümcül asistoli yapabileceğinden NMB döndürmede ROKÜRONYUM + SUGAMMADEKS altın standarttır; Adenozin’e ise aşırı duyarlılık vardır (SVT’de 1–3 mg düşük doz!); (3) PRELOAD BAĞIMLILIĞI — kalp hızı ani refleksle yükselemediğinden atım hacmi tamamen Frank-Starling preload’ına bağlıdır (hipovolemi ve tek doz yüksek spinal derin şok yapar!); (4) AĞRISIZ SESSİZ MİYOKARD İSKEMİSİ (CAV) — kardiyak allogreft vaskülopatisi (konsantrik diffüz koroner daralma) nedeniyle hasta göğüs ağrısı hissetmeden sessiz Mİ geçirir (5 derivasyonlu ST analizi + post-op 24–48 saat hs-cTn şarttır!); (5) SAĞ İNTERNAL JUGÜLER VENİN (SAĞ IJV) KORUNMASI — ömür boyu endomiyokardiyal biyopsiler için sağ IJV kullanıldığından santral kateter zorunluysa sol IJV veya femoral ven tercih edilir; (6) İMMÜNOSUPRESYON VE ENFEKSİYON — CNI (Takrolimus/Siklosporin) asla atlanmaz, NSAİİ kesinlikle yasaktır, mTOR inhibitörü (Sirolimus/Everolimus) yara iyileşmesini bozar, kronik steroidde HPA stres dozu ve lökofiltreli/CMV-güvenli kan ürünleri uygulanır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — ATROPİN ETKİSİZ, NEOSTİGMİN ASİSTOLİ RİSKİ, PRELOAD BAĞIMLILIĞI VE SAĞ IJV’Yİ KORU',
    message:
      '1) DENERVE KALPTE ATROPİN, GLİKOPİROLAT VE EFEDRİN İNDİREKT YANIT VERMEZ! BRADİKARDİDE VAKİT KAYBETMEDEN İZOPROTERENOL, EPİNEFRİN VEYA TRANSKUTANÖZ PACİNG KULLAN! 2) NEOSTİGMİN DENERVE KALPTE PARADOKSAL TAM AV BLOK / ASİSTOLİ YAPABİLİR → NMB DÖNDÜRMEDE MUTLAKA ROKÜRONYUM + SUGAMMADEKS! (ADENOZİN GEREKİRSE SÜPERSENSİTİVİTE NEDENİYLE 1–3 mg DÜŞÜK DOZLA BAŞLA!) 3) PRELOAD BAĞIMLI KALPTE HİPOVOLEMİ VE TEK DOZ YÜKSEK SPİNAL DERİN ŞOK YAPAR → ÖVOLEMİK HAZIRLIK + DİREKT VAZOPRESÖR (FENİLEFRİN / NORADRENALİN)! 4) AĞRISIZ SESSİZ Mİ (CAV!) NEDENİYLE GÖĞÜS AĞRISI OLMADAN İSKEMİ GELİŞİR → ST MONİTÖRİZASYONU + POST-OP hs-cTn! 5) SAĞ İNTERNAL JUGÜLER VENİ (SAĞ IJV) ENDOMİYOKARDİYAL BİYOPSİLER İÇİN KORU — SANTRAL KATETER GEREKİRSE SOL IJV VEYA FEMORAL VEN! 6) TAKROLİMUS / SİKLOSPORİN ASLA ATLANMAZ, NSAİİ KESİNLİKLE YASAKTIR, KRONİK STEROİDDE HPA STRES DOZU UNUTULMAZ!',
  },
  cockpitHighlights: [
    {
      label: 'Denerve Kalp İlaçları',
      value: 'Atropin ✕ · Neostigmin ✕!',
      detail: 'Bradikardide İzoproterenol / Epinefrin / pacing! NMB’de Sugammadeks! Adenozin düşük doz (1–3 mg)!',
      tone: 'rose',
    },
    {
      label: 'Preload & Sessiz Mİ (CAV)',
      value: 'Preload ↑ · Ağrısız İskemi!',
      detail: 'Refleks taşikardi yok → övolemik-dolu tut, yüksek spinal ✕! CAV anjinasız Mİ yapar → 5-lead ST + hs-cTn!',
      tone: 'amber',
    },
    {
      label: 'Sağ IJV & Çift P Dalgası',
      value: 'Sağ IJV’yi Koru · RBBB Sık',
      detail: 'Biyopsi yolu olan sağ IJV’ye girme (sol IJV/femoral)! Biatriyal EKG’de 2 P dalgası normaldir.',
      tone: 'indigo',
    },
    {
      label: 'İmmünosupresyon & Böbrek',
      value: 'CNI Devam · NSAİİ ✕ · HPA',
      detail: 'Takrolimus/Siklosporin atlanmaz (NMB uzar → TOF) · mTOR yara iyileşmesi! · Lökofiltreli/CMV-güvenli kan.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Otonom Denervasyon ve Gecikmiş Katekolamin Yanıtı: Cerrahi sırasında tüm efferent/afferent vagal ve sempatik lifler kesilir. Vagal fren kalktığı için bazal sinüs hızı 90–110/dk’dır; laringoskopi, ağrı veya akut kanamaya ani refleks kalp hızı yanıtı oluşmaz. Artmış debi ihtiyacı önce Frank-Starling preload artışıyla, birkaç dakika sonra ise adrenal medulladan salınan dolaşımdaki katekolaminlerle (yavaş yükselen kalp hızı!) karşılanır. Yıllar içinde bazı hastalarda kısmi, düzensiz sempatik/parasempatik reinnervasyon gelişebilse de anestezi her hastayı tam denerve kabul eder.',
    'Benzersiz İlaç Farmakolojisi (Direkt vs İndirekt): Direkt reseptör agonistleri (Fenilefrin, Noradrenalin, Epinefrin, İzoproterenol, Dobutamin) tam — hatta denervasyon up-regülasyonu nedeniyle normalden hafifçe daha güçlü! — etki gösterir. Buna karşılık parasempatik veya indirekt sempatomimetik yola dayanan Atropin, Glikopirolat, Efedrin ve Digoksin’in kalp hızı/AV düğüm etkisi yoktur veya zayıftır. Neostigmin ise denerve kalpte bile post-gangliyonik parasempatik nöronları/M2 reseptörlerini uyararak paradoksal ağır bradikardi ve asistoliye neden olabilir!',
    'Kardiyak Allogreft Vaskülopatisi (CAV) ve Ağrısız İskemi: Kalp nakli sonrası 5 yılda %30–50 oranında gelişen, immün aracılı diffüz ve konsantrik koroner arter hastalığıdır. Afferent ağrı lifleri kesik olduğundan hasta anjina hissetmez; ilk klinik bulgu sessiz ST değişikliği, yeni aritmi, açıklanamayan hipotansiyon, kalp yetmezliği veya ani ölüm olabilir.',
    'EKG Özellikleri (Çift P Dalgası ve RBBB): Eski biatriyal anastomozda hastanın kendi arka sol/sağ atriyum kalıntısındaki sinüs düğümü çalışmaya devam eder ve EKG’de QRS ile ilişkisiz ikinci bir P dalgası (sütür hattını geçemez!) görülür — bunu AV blokla karıştırma! Bikaval teknikte tek P dalgası vardır. Sağ dal bloğu (RBBB) hastaların %50–70’inde, kalıcı pacemaker ise ~%10–15’inde bulunur.',
    'İmmünosupresyonun Sistemik Etkileri: CNI (Takrolimus/Siklosporin) kaynaklı KBH, dirençli hipertansiyon, hiperkalemi, hipomagnezemi, diyabet (PTDM) ve NMB etki uzaması; mTOR inhibitörlerinde (Sirolimus/Everolimus) ciddi yara iyileşme bozukluğu ve anastomoz kaçağı; kronik steroidde HPA aks baskılanması ve osteoporoz/cilt kırılganlığı görülür.',
  ],
  severityClassification: {
    title: 'Kalp Nakli Sonrası Dönem ve Greft Durumuna Göre Perioperatif Risk Profili',
    rows: [
      {
        stage: 'Stabil Greft (> 6–12 Ay, Rejeksiyon Yok, CAV Hafif/Yok, LVEF ≥ %55)',
        criteria: 'İyi egzersiz kapasitesi, normal EKO, son anjiyografi/DSE temiz, stabil CNI düzeyleri ve eGFR.',
        anestheticImplication:
          'Elektif non-kardiyak cerrahiye uygun. Denerve kalp ilaç kuralları (direkt ajanlar, Sugammadeks!), övolemik preload, CNI devamı, NSAİİ yasağı, HPA stres steroidi ve post-op hs-cTn standarttır.',
      },
      {
        stage: 'Kardiyak Allogreft Vaskülopatisi (CAV) veya Hafif-Orta Diyastolik/Sistolik Greft Disfonksiyonu',
        criteria: 'Anjiyografide diffüz koroner daralma, stent öyküsü, azalmış LVEF veya restriktif diyastolik patern.',
        anestheticImplication:
          'Yüksek sessiz Mİ ve aritmi riski! İndüksiyon öncesi arter hattı, 5 derivasyonlu ST analizi, hazır İzoproterenol/Noradrenalin/Dobutamin ve zorunlu post-op 24–48 saat YBÜ + seri hs-cTn.',
      },
      {
        stage: 'Erken Dönem (< 6 Ay) veya Aktif Akut Rejeksiyon (Biyopsi ≥ 2R / Pulse Steroid)',
        criteria: 'En yoğun immünosupresyon, akut greft ödemi/sertliği, yeni aritmi veya LVEF düşüşü.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK ERTELENİR! Acil cerrahi mümkünse nakil merkezinde, kardiyak anestezi ve nakil kardiyoloğu eşliğinde yapılır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Elektif Vaka Öncesi Kalp Nakli Merkeziyle Görüş — Son Biyopsi, EKO ve CAV Durumunu Öğren',
      content:
        'Ameliyat öncesi nakil ekibinden son EKO (LVEF, diyastolik fonksiyon, TY), son endomiyokardiyal biyopsi/rejeksiyon durumu, son koroner anjiyografi/CAV taraması, pacemaker durumu, CNI vadi düzeyi ve oral alım kesilirse IV/SL immünosupresif şeması doğrulanır.',
    },
    {
      number: 2,
      title: 'Direkt Etkili Ajanları Hazırla — Atropin ve Efedrin’e Güvenme, Neostigmin Kullanma!',
      content:
        'İndüksiyon öncesi masada direkt etkili vazopresör (Fenilefrin ve Noradrenalin) ve bradikardi için direkt beta-agonist (İzoproterenol veya seyreltilmiş Epinefrin) + yapışık transkutanöz pacing pedleri hazır tutulur. Kas gevşetici döndürmede paradoksal asistoli riski nedeniyle Neostigmin yerine mutlaka Roküronyum + Sugammadeks kullanılır.',
    },
    {
      number: 3,
      title: 'Preload’ı Özenle Koru — Tek Doz Yüksek Spinal ve Ani Hipovolemiden Kaçın',
      content:
        'Denerve kalp akut kanama veya spinal sempatoliz anında kalp hızını aniden 120/dk’ya çıkarıp telafi edemez! Hasta övolemik-dolu tutulur, kan kaybı anında yerine konur; nöraksiyel yapılacaksa tek doz yüksek spinal yerine yavaş kademeli epidural + profilaktik Fenilefrin/Noradrenalin tercih edilir.',
    },
    {
      number: 4,
      title: 'Ağrısız Sessiz Mİ’yi (CAV) Unutma — 5 Derivasyonlu ST Analizi ve Post-op hs-cTn',
      content:
        'Hasta göğüs ağrısı duymayacağından intraoperatif 5 derivasyonlu ST segment monitörizasyonu ve orta-yüksek riskli cerrahilerde bazal + post-op 24 ve 48. saat hs-cTn ölçümü hayati önem taşır.',
    },
    {
      number: 5,
      title: 'Sağ İnternal Jugüler Veni (Sağ IJV) Koru ve Katı Asepsi Uygula',
      content:
        'Sağ IJV kalp nakli hastasının ömür boyu endomiyokardiyal biyopsi yoludur; tromboz/stenozdan korumak için santral kateter zorunluysa sol IJV veya femoral ven seçilir. İmmünosupresyon nedeniyle tüm invaziv girişimlerde maksimum bariyer asepsi şarttır.',
    },
    {
      number: 6,
      title: 'CNI Asla Atlanmaz, NSAİİ Kesinlikle Yasak, mTOR İçin Cerrahi Planlama & HPA Stres Dozu',
      content:
        'Takrolimus/Siklosporin ve MMF/Azatiyoprin ameliyat sabahı zamanında alınır (NPO uzayacaksa IV/SL dönüşüm + günlük vadi düzeyi!). NSAİİ ve aminoglikozidler akut böbrek hasarı nedeniyle yasaktır; Sirolimus/Everolimus (mTOR) kullananlarda yara açılması riski nedeniyle majör elektif cerrahi öncesi nakil ekibiyle geçici değişim konuşulur; kronik steroidde HPA stres dozu Hidrokortizon verilir.',
    },
    {
      number: 7,
      title: 'CNI Kaynaklı NMB Uzaması (TOF + Sugammadeks) ve Lökofiltreli / CMV-Güvenli Kan Ürünleri',
      content:
        'Siklosporin ve Takrolimus non-depolarizan NMB süresini uzatır → kantitatif TOF zorunludur. Transfüzyon gerekirse CMV bulaşını ve HLA allosensitizasyonunu önlemek için yalnızca lökositten arındırılmış / CMV-güvenli ürünler kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Preload (Önyük)',
      direction: 'up',
      target: 'Övolemik-dolu (ani hipovolemi ve yüksek spinal vazodilatasyon ✕!)',
      rationale:
        'Ani refleks taşikardi gelişemediği için denerve kalbin kalp debisi doğrudan Frank-Starling önyüküne bağımlıdır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Bazal denerve sinüs hızı 90–110/dk (bradikardi < 65–70/dk → İzoproterenol / Epinefrin / pacing!)',
      rationale:
        'Vagal fren olmadığından yüksek bazal hız normaldir; bradikardi Atropin’e yanıt vermez ve hızla debiyi düşürür.',
    },
    {
      parameter: 'Afterload (MAP / SVR)',
      direction: 'stable',
      target: 'Bazalin ±%15–20’si · MAP ≥ 65–75 mmHg (Fenilefrin / Noradrenalin — direkt etkili!)',
      rationale:
        'CNI hipertansiyonu ve CAV zemininde hem hipotansiyon (sessiz iskemi + ABY!) hem aşırı hipertansiyon önlenmelidir.',
    },
    {
      parameter: 'Elektrolit, Glisemi & Isı',
      direction: 'stable',
      target: 'K⁺ 3,8–4,8 mEq/L · Mg²⁺ > 2,0 mg/dL · Glukoz 110–180 mg/dL · T > 36,5 °C',
      rationale:
        'CNI hiperkalemi ve hipomagnezemi, steroid hiperglisemi yapar; hipotermi enfeksiyon riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Neostigmin (ve Piridostigmin / Edrofonyum)',
        detail:
          'Denerve kalpte direkt muskarinik reseptör/post-gangliyonik uyarıyla şiddetli paradoksal bradikardi, tam AV blok ve asistoli raporlanmıştır (üstelik eşlik eden Atropin/Glikopirolat koruma sağlamaz!).',
        alternative: 'Roküronyum + Sugammadeks (kantitatif TOF ≥ 0,95).',
      },
      {
        agent: 'Atropin, Glikopirolat, Efedrin ve Digoksin (Acil Hız / Ritim Kontrolü İçin)',
        detail:
          'Vagal veya indirekt sempatik yol kesik olduğundan etkisiz veya belirgin zayıftır — acilde vakit kaybettirir!',
        alternative: 'Bradikardide İzoproterenol, Epinefrin veya pacing; hipotansiyonda Fenilefrin / Noradrenalin.',
      },
      {
        agent: 'Standart Yüksek Doz Adenozin (6–12 mg — SVT’de!)',
        detail:
          'Denervasyon süpersensitivitesi nedeniyle uzun süreli asistoli ve tam AV blok yapabilir.',
        alternative: 'SVT’de zorunluysa 1–3 mg düşük dozla başla (veya kardiyoversiyon / dikkatli Esmolol) ve yapışık pacing pedleri hazır tut!',
      },
      {
        agent: 'NSAİİ’ler ve Aminoglikozidler',
        detail:
          'CNI nefrotoksisitesiyle sinerjik etki göstererek akut böbrek hasarı ve hiperkalemi yapar.',
        alternative: 'Parasetamol, rejyonal bloklar ve titre opioid.',
      },
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi ve Sağ IJV Santral Kateterizasyonu',
        detail:
          'Yüksek spinal preload bağımlı denerve kalpte derin şok; sağ IJV ise hastanın ömür boyu biyopsi yolunu tromboze edebilir.',
        alternative: 'Periferik sinir bloğu, yavaş kademeli epidural (+ Fenilefrin/Noradrenalin) veya kardiyostabil GA; santral gerekirse sol IJV / femoral.',
      },
    ],
    caution: [
      {
        agent: 'Süksinilkolin',
        detail:
          'CNI hiperkalemisi (K⁺ > 5,0 mEq/L) veya KBH varsa hiperkalemik arrest riski taşır.',
        alternative: 'Roküronyum + Sugammadeks.',
      },
      {
        agent: 'Non-Depolarizan NMB’ler ve CYP3A4 İnhibitörleri (Makrolidler, Azoller, Diltiazem/Verapamil)',
        detail:
          'CNI’ler NMB etkisini uzatır; CYP3A4 inhibitörleri Takrolimus/Siklosporin toksisitesi (ABY/PRES) yapar.',
        alternative: 'Kantitatif TOF + Sugammadeks; etkileşimsiz antibiyotik/antihipertansif seçimi.',
      },
      {
        agent: 'mTOR İnhibitörleri (Sirolimus / Everolimus)',
        detail:
          'Ciddi yara iyileşme bozukluğu ve anastomoz kaçağı riski.',
        alternative: 'Majör elektif cerrahi öncesi nakil ekibiyle geçici alternatif rejim planı.',
      },
    ],
    preferred: [
      {
        agent: 'Direkt Etkili Vazoaktifler (Fenilefrin, Noradrenalin, İzoproterenol, Epinefrin, Dobutamin)',
        detail:
          'Denerve kalpte doğrudan alfa/beta reseptörleri üzerinden tam ve öngörülebilir yanıt verir.',
      },
      {
        agent: 'Roküronyum + Sugammadeks (Kantitatif TOF Kılavuzluğunda)',
        detail:
          'CNI NMB uzamasına ve Neostigmin paradoksal asistoli riskine karşı en güvenli çözümdür.',
      },
      {
        agent: 'Etomidat veya Yavaş Titre Propofol + Opioid + Sevofluran (Kardiyostabil GA)',
        detail:
          'Övolemik hazırlıkla preload’ı ve MAP’ı koruyarak güvenli anestezi sağlar.',
      },
      {
        agent: 'Periferik Sinir Blokları ve Kademeli Titre Epidural (Asepsi & Koagülasyon Uygunsa)',
        detail:
          'İmmünosuprese hastada solunum ve ağrı kontrolünü mükemmel destekler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsinörin İnhibitörleri (Takrolimus, Siklosporin) ve Antimetabolitler (MMF, Azatiyoprin)',
        action: 'continue',
        actionLabel: 'ASLA ATLANMAZ — AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az suyla zamanında alınır; oral alım kesilecekse nakil ekibiyle IV/SL dönüşüm ve günlük vadi düzeyi',
        rationale:
          'Doz atlanması akut hücresel/antikor aracılı greft rejeksiyonunu tetikler.',
      },
      {
        drugClass: 'Sistemik Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + CERRAHİYE GÖRE HPA STRES DOZU',
        timing: 'Kronik steroid kullanıyorsa (≥ 5 mg/gün > 3 hafta) orta cerrahide 50 mg IV, majörde 100 mg IV Hidrokortizon + 24–48 saat idame',
        rationale:
          'Perioperatif adrenal kriz koruması (not: steroidden tamamen arındırılmış uzun dönem hastalarda gerekmez — nakil ekibiyle teyit edilir!).',
      },
      {
        drugClass: 'mTOR İnhibitörleri (Sirolimus, Everolimus)',
        action: 'individualize',
        actionLabel: 'MAJÖR CERRAHİDE NAKİL EKİBİYLE GEÇİCİ DEĞİŞİM PLANI',
        timing: 'Elektif majör/batın/ortopedi cerrahisinden haftalar önce nakil ekibiyle koordine edilir',
        rationale:
          'Yara açılması ve bağırsak anastomoz kaçağı riskini belirgin artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Nakil Sonrası İlk 6 Ay, Aktif Akut Rejeksiyon veya Aktif Fırsatçı Enfeksiyon',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Nakil Merkezi Optimizasyonu',
      detail:
        'En yüksek rejeksiyon/enfeksiyon/greft disfonksiyonu dönemidir; acil cerrahiler nakil merkezinde yapılmalıdır.',
    },
    {
      condition: 'Yeni Başlangıçlı Dispne, Düşen LVEF, Yeni Aritmi veya İlerleyici CAV Şüphesi',
      decision: 'defer',
      decisionLabel: 'ERTELE — EKO / Biyopsi / Anjiyografi Değerlendirmesi',
      detail:
        'Akut rejeksiyon veya sessiz CAV progresyonu dışlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil Greft (> 6 Ay, Nakil Merkezi Onaylı, Normal LVEF, Rejeksiyon/Enfeksiyon Yok)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Denerve Kalp & İmmünosupresyon Protokolüyle',
      detail:
        'Direkt vazoaktifler, Sugammadeks, övolemik preload, CNI devamı ve katı asepsiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nakil tarihini, cerrahi tekniği (biatriyal vs bikaval), son rejeksiyon biyopsisini, son CAV/koroner anjiyografi raporunu, kalıcı pacemaker varlığını ve tam immünosupresif şemayı kaydet.',
        'Steroid/CNI komplikasyonlarını (KBH, HT, PTDM, osteoporoz/cilt kırılganlığı, hiperlipidemi, periferik nöropati) tara.',
      ],
      diagnosticsAndLabs: [
        '12 derivasyonlu EKG (bazal 90–110/dk, çift P dalgası, RBBB, pacemaker, sessiz ST/T değişiklikleri!), güncel EKO (LVEF, diyastolik fonksiyon, TY!), CNI vadi düzeyi, kreatinin/eGFR, K⁺, Mg²⁺, glukoz, tam kan sayımı ve orta-majör cerrahide bazal hs-cTn.',
      ],
      optimizationAndConsults: [
        'Kalp nakli merkeziyle iletişim, oral/IV immünosupresyon köprüsü, HPA stres dozu steroid, maksimum asepsi ve kan bankasından lökositten arındırılmış / CMV-güvenli ürün hazırlığı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir bloğu, kademeli titre epidural (yüksek tek-doz spinal ✕!) veya kardiyostabil genel anestezi (Etomidat/yavaş Propofol + opioid + Sevofluran).',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG (ST segment analizi — sessiz Mİ!), orta-majör cerrahide veya CAV varlığında indüksiyon öncesi arter hattı, kantitatif TOF, ısı probu, Foley sonda ve pacemaker yoksa yapışık transkutanöz pacing pedleri.',
        'Santral kateter zorunluysa SAĞ IJV’Yİ KORU (sol IJV veya femoral ven + USG + maksimum bariyer asepsi!).',
      ],
      airwayManagement: [
        'Standart güvenli hava yolu yönetimi; laringoskopi yanıtı refleks taşikardi yapmasa da dolaşımdaki katekolaminlerle gecikmiş hipertansiyon gelişebilir.',
      ],
      inductionAndMaintenance: [
        'Övolemik-dolu preload + kademeli indüksiyon; hipotansiyonda Fenilefrin/Noradrenalin, bradikardide İzoproterenol/Epinefrin/pacing (Atropin ✕!).',
        'Yalnızca Roküronyum + TOF kılavuzluğunda doz; CNI NMB uzamasına dikkat.',
      ],
      ventilationFluidPosition: [
        'Övolemik dengeli sıvı, normoksi, normokapni, aktif ısıtma (> 36,5 °C) ve steroid cilt/kemik kırılganlığı için özenli pozisyonlama.',
      ],
      emergenceAndExtubation: [
        'Mutlaka Sugammadeks ile tam döndürme (TOFR ≥ 0,95; Neostigmin ✕!) ve pürüzsüz ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-majör cerrahide veya CAV varlığında 24–48 saat telemetri / ara YBÜ + 24. ve 48. saat hs-cTn (sessiz Mİ taraması!).',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz multimodal analjezi (rejyonal blok + Parasetamol + titre opioid).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Takrolimus/Siklosporin ve MMF/Azatiyoprin kesintisiz sürdürülür (gerekirse IV/SL + günlük vadi düzeyi); sessiz enfeksiyon (ateşsiz lökositoz/CRP) ve yara iyileşmesi (mTOR/steroid!) yakından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'denervated-heart-drug-cheat-sheet',
      title: 'Denerve Kalpte 10 Saniyede İlaç Yanıtı Tablosu',
      badge: 'Sınav & Nöbet İnci',
      tone: 'rose',
      items: [
        'ETKİSİZ (KULLANMA!): Atropin, Glikopirolat, Skopolamin (vagal blokörlerin hız artırıcı etkisi YOK!), Efedrin (indirekt etki zayıf!), Digoksin (AV düğüm vagal yavaşlatması YOK!).',
        'PARADOKSAL TEHLİKELİ: Neostigmin (direkt muskarinik uyarıyla ani tam AV blok / asistoli → Sugammadeks kullan!) ve Adenozin (denervasyon süpersensitivitesi → 6 mg uzun asistoli yapar, gerekiyorsa 1–3 mg ile başla!).',
        'TAM ETKİLİ (DİREKT AJANLAR!): İzoproterenol, Epinefrin, Dobutamin (bradikardi ve düşük debi!), Fenilefrin ve Noradrenalin (hipotansiyon!) + Geçici Pacing.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Denerve Kalpte Ani Refrakter Bradikardi / Asistoli veya Sessiz İntraoperatif Mİ (CAV) Krizi',
    subtitle: 'Atropin’e yanıtsız bradikardi/asistoli veya ağrısız ST değişikliği + ani şok',
    triggers: [
      'Yanlışlıkla Neostigmin veya standart doz Adenozin uygulanması',
      'Akut hipovolemi / yüksek spinal sempatoliz veya sessiz CAV koroner trombozu',
    ],
    recognition: [
      'Ani KH < 50–60/dk, AV blok veya asistoli (Atropin verilse de HİÇ yanıt yok!)',
      'Açıklanamayan ST elevasyonu/depresyonu, yeni duvar hareket kusuru (TEE) veya ani düşük debi',
    ],
    immediateSteps: [
      'ATROPİN İLE VAKİT KAYBETME! Bradikardi/asistolide yapışık pedlerle ANINDA transkutanöz pacing (80–90/dk) başlat ve eşzamanlı direkt beta-agonist (Epinefrin 10–20 mcg titre / infüzyon veya İzoproterenol 1–5 mcg/dk) başla!',
      'Hipotansiyon/şokta 250–500 mL hızlı dengeli sıvı (preload!) + Noradrenalin veya Epinefrin başlat; volatil/Propofol’ü kıs, FiO₂ %100 yap.',
      'ST değişikliği veya TEE’de yeni bölgesel duvar hareket kusuru varsa ağrısız CAV Mİ’si kabul et: 12 derivasyonlu EKG, hs-cTn, kardiyoloji/nakil merkezi acil anjiyografi aktivasyonu.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Pacing Protokolüne Git',
  },
  quickChecklist: [
    'Kalp nakli merkeziyle görüşüldü; nakil tarihi (> 6 ay?), son EKO, rejeksiyon biyopsisi ve CAV/anjiyografi durumu doğrulandı.',
    'Direkt etkili ajanlar (Fenilefrin, Noradrenalin, İzoproterenol/Epinefrin) ve yapışık pacing pedleri indüksiyon öncesi hazırlandı (Atropin/Efedrin etkisiz!).',
    'Neostigmin, NSAİİ’ler, tek doz yüksek spinal ve sağ IJV kateterizasyonu KESİNLİKLE yasaklandı (Roküronyum + Sugammadeks + TOF!).',
    'CNI (Takrolimus/Siklosporin) ameliyat sabahı verildi; NPO uzayacaksa IV/SL dönüşüm + günlük vadi düzeyi ve kronik steroidde HPA stres dozu planlandı.',
    'Övolemik-dolu preload, 5 derivasyonlu ST analizi, maksimum bariyer asepsi ve lökofiltreli/CMV-güvenli kan ürünü teyit edildi.',
    'Post-op 24–48 saat telemetri ve hs-cTn (ağrısız CAV Mİ taraması!) organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Akciğer Nakli Sonrası Hasta — Nakil Dışı Cerrahi (Kardeş Solid Organ Nakli Monografisi)',
      href: '#arac=comorbidities&sub=post-lung-transplant',
      badge: 'Solunum · Nakil',
    },
    {
      label: 'LVAD (Sol Ventrikül Destek Cihazı) — Non-Kardiyak Cerrahi',
      href: '#arac=comorbidities&sub=lvad-noncardiac-surgery',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH & MINS (CAV Sessiz İskemi Bağlamı)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İntraoperatif Bradikardi & Pacing — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Adrenal Kriz — Acil Protokol (Kronik Steroid HPA Stres Dozu)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks (Neostigmin Asistoli Koruması & CNI NMB Uzaması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin & Epinefrin (Denerve Kalp Direkt Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon (HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Velleca A, Shullo MA, Dhital K, et al. The International Society for Heart and Lung Transplantation (ISHLT) Guidelines for the Care of Heart Transplant Recipients. J Heart Lung Transplant. 2023;42(5):e1-e141.',
      type: 'guideline',
      note: 'Güncel ISHLT kalp nakli bakım kılavuzu: CAV taraması, immünosupresyon, mTOR yara riski ve non-kardiyak cerrahi koordinasyonu.',
    },
    {
      citation:
        'Backman SB, Ralley FE, Fox GS. Neostigmine produces bradycardia in heart transplant recipients. Can J Anaesth. 1993 & Sawasdiwipachai P, et al. Cardiac arrest after neostigmine in heart transplant.',
      type: 'guideline',
      note: 'Denerve kalpte Neostigmin kaynaklı paradoksal bradikardi/asistoli mekanizması ve Sugammadeks üstünlüğü.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Anesthesia for Patients After Heart Transplantation.',
      type: 'textbook',
      note: 'Direkt vs indirekt ilaç yanıtları, Adenozin süpersensitivitesi, preload bağımlılığı, çift P dalgası ve sağ IJV korunması.',
    },
  ],
};
