import { ComorbidityDefinition } from '../../types/comorbidities';

export const nephrolithiasis: ComorbidityDefinition = {
  id: 'nephrolithiasis',
  name: 'Nefrolitiazis & Ürolojik Taş Cerrahisi (Obstrüktif Ürosepsis · PCNL Hidrotoraks/Prone · URS · ESWL)',
  englishName: 'Nephrolithiasis & Urologic Stone Surgery (PCNL, URS, ESWL)',
  shortCode: 'Nefrolitiazis · PCNL / URS / ESWL',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['ozel_populasyon'],
  aliases: [
    'Nephrolithiasis',
    'Nefrolitiazis',
    'Urolithiasis',
    'Ürolitiazis',
    'Böbrek Taşı',
    'Renal Kolik',
    'Obstrüktif Ürosepsis',
    'PCNL',
    'PNL',
    'Perkütan Nefrolitotomi',
    'URS',
    'RIRS',
    'ESWL',
    'Şok Dalga Litotripsi',
    'Hidrotoraks',
  ],
  tags: [
    {
      label: 'Obstrüktif Ürosepsis (Taş + Ateş/Hidronefroz): Taş Kırma (URS/PCNL/ESWL) KESİN YASAK → Önce Acil DJ / Nefrostomi!',
      tone: 'rose',
    },
    {
      label: 'PCNL (Prone / Suprakostal Giriş): Hidrotoraks / Pnömotoraks (%2–10!) · Masif Kanama · Soğuk İrrigasyon Hipotermisi!',
      tone: 'amber',
    },
    {
      label: 'ESWL: EKG-Senkronize Şok (PVC/Aritmi · Pacemaker/ICD!) · Gebelik / Koagülopati / Aort Anevrizması KESİN ✕!',
      tone: 'indigo',
    },
    {
      label: 'URS / RIRS: Ani Öksürük / Hareket Üreter Perforasyonu Yapar · Altta ↑Ca²⁺ / Tip 1 RTA / Gut / NSAİİ-ABH Tara!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'EAU / AUA Urolithiasis Guidelines · Stoelting’s 8e · Miller’s Anesthesia',
  summary:
    'Böbrek ve üreter taşları (nefrolitiazis), tek başına sistemik metabolik bozuklukların (primer hiperparatiroidi/hiperkalsemi, Tip 1 RTA, gut, sistinüri) veya sık NSAİİ kullanımına bağlı ABH’nin habercisi olabildiği gibi; anestezi pratiğinde özellikle acil obstrüktif ürosepsis (fulminan septik şok!), perkütan nefrolitotomi (PCNL: prone pozisyon, suprakostal hidrotoraks/pnömotoraks, masif kanama ve hipotermi), üreterorenoskopi (URS/RIRS: üreter perforasyonu/pyelovenöz sepsis) ve ESWL (aritmiler, kalp pili/ICD, solunum hareketi kontrolü) süreçleriyle yüksek perioperatif risk taşır. Anestezi güvenliği; enfekte obstrüksiyonda kesin taş kırmadan yalnızca acil drenaj yapılmasına, PCNL’de plevral yaralanma ve aktif ısıtma hazırlığına ve altta yatan böbrek/elektrolit durumunun optimizasyonuna dayanır.',
  redFlagBanner: {
    title: 'Nefrolitiazis ve Taş Cerrahisinde (PCNL / URS / ESWL) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Obstrüktif ürosepsis altın kuralı — Enfekte taşta taş kırma KESİN YASAK: Obstrüktif hidronefroz + ateş, titreme, lökositoz/CRP yüksekliği veya hipotansiyon varsa bu bir ürolojik acildir; yüksek basınçlı irrigasyonla URS, RIRS veya PCNL yapmak bakterileri pyelovenöz/pyelolenfatik yolla kana basarak dakikalar içinde ölümcül gram-negatif septik şok tetikler — önce geniş spektrumlu IV antibiyotik + en düşük basınçla YALNIZCA acil DJ stent veya perkütan nefrostomi ile drenaj yapılır! 2) PCNL’de suprakostal hidrotoraks / pnömotoraks (%2–10) ve prone pozisyon güvenliği: Üst kaliks / 11–12. kosta üstü girişlerde plevra yaralanarak irrigasyon sıvısı plevral boşluğa dolar (ani hava yolu pik basınç artışı, desatürasyon, tek taraflı solunum sesi kaybı veya PACU’da ani dispne — skopi/USG + tüp torakostomi!); prone pozisyonda ETT güvenliği, göz/yüz basısızlığı (POVL!), brakiyal pleksus koruması ve serbest karın şarttır. 3) PCNL’de masif kanama, hipotermi ve sıvı emilimi: Renal parankim/arteriyovenöz fistül yaralanması hızla hemorajik şoka gidebilir (geniş IV erişim + kan grubu/hazırlık!); saatlerce süren litrelerce soğuk irrigasyon derin hipotermi (< 35 °C → koagülopati!) ve ekstravazasyon/dilüsyonel sıvı yükü yapar (mutlaka ısıtılmış %0,9 SF irrigasyonu + aktif hasta ısıtıcı + giriş-çıkış takibi!). 4) ESWL’de aritmiler, CIED (pacemaker/ICD) ve mutlak kontrendikasyonlar: Şok dalgaları R-dalgasıyla senkronize edilmezse PVC/VT tetikleyebilir; gebelik, düzeltilmemiş koagülopati/antikoagülan (renal hematom!), tedavi edilmemiş ÜSE ve şok dalgası hattındaki büyük abdominal aort/renal arter anevrizması ESWL için mutlak kontrendikasyondur! 5) URS/RIRS immobilite kuralı ve gizli komorbidite taraması: İnce üreter içinde rijit/fleksibl alet varken hastanın öksürmesi veya kıpırdaması üreter perforasyonu/avülsiyonuna yol açar (tam immobilite + kontrollü küçük tidal volüm!); ayrıca tekrarlayan taş hastasında hiperkalsemi (hiperparatiroidi!), Tip 1 RTA (hipokalemi + NAGMA!), gut ve kronik NSAİİ kolik analjezisine bağlı gizli ABH mutlaka taranır.',
  },
  cockpitHighlights: [
    {
      label: 'Obstrüktif Ürosepsis',
      value: 'Taş Kırma ✕ → Acil DJ / PNT',
      detail: 'Enfekte hidronefrozda URS/PCNL irrigasyonu dakikalar içinde septik şok yapar! Önce IV antibiyotik + drenaj!',
      tone: 'rose',
    },
    {
      label: 'PCNL (Prone / Suprakostal)',
      value: 'Hidrotoraks · Kanama · Isıt!',
      detail: 'Pik basınç ↑ / SpO₂ ↓ = plevral yaralanma (%2–10)! Isıtılmış %0,9 SF, zorunlu ısıtıcı, geniş IV + cross!',
      tone: 'amber',
    },
    {
      label: 'ESWL & URS / RIRS',
      value: 'R-Senkron · İmmobilite · CIED',
      detail: 'ESWL’de PVC/ICD/aort anevrizması/antikoagülan kontrolü · URS’de öksürük = üreter perforasyonu!',
      tone: 'indigo',
    },
    {
      label: 'Gizli Metabolik / ABH',
      value: '↑Ca²⁺ · Tip 1 RTA · NSAİİ-ABH',
      detail: 'Tekrarlayan taş = hiperparatiroidi, Tip 1 RTA (↓K⁺), gut veya kolik NSAİİ’sine bağlı ABH taraması!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Taş Tipleri & Altta Yatan Sistemik Komorbidite İpuçları: Böbrek taşlarının ~%75–80’i kalsiyum oksalat/fosfat (primer hiperparatiroidi/hiperkalsemi, Tip 1 distal RTA, enterik hiperoksalüri/Crohn/bariatrik cerrahi), ~%10–15’i struvit (üreaz pozitif Proteus/Klebsiella enfeksiyonu → geyik boynuzu/staghorn taşlar = yüksek PCNL ürosepsis riski!), ~%5–10’u ürik asit (gut, metabolik sendrom/DM, Lesch-Nyhan) ve ~%1’i sistin (sistinüri, ORPHA:214) kaynaklıdır. Bu nedenle tekrarlayan taş hastasında preoperatif Ca²⁺, K⁺, HCO₃⁻ ve eGFR taraması kritik sürprizleri önler.',
    'Obstrüktif Üropati & Pyelovenöz Ürosepsis Mekanizması: Üreteri tıkayan taş toplayıcı sistem içi basıncı hızla > 30–40 cmH₂O’ya çıkarır; böbrek pelvik venöz ve lenfatik pleksusları üzerinden bakteriler ve endotoksinler doğrudan sistemik dolaşıma geçer (pyelovenöz/pyelolenfatik geri kaçış). Özellikle struvit/staghorn taşların içinde antibiyotiğin ulaşamadığı yoğun bakteri kolonileri saklandığından, preoperatif idrar kültürü steril görünse bile taş kırılırken intraoperatif ani septik şok gelişebilir!',
    'PCNL Fizyolojisi (Suprakostal Plevral Yaralanma, Kanama & İrrigasyon Emilimi): Böbreğin üst polü 11. ve 12. kostalar hizasında plevra ile doğrudan komşudur; suprakostal girişte plevra delinirse basınçlı irrigasyon sıvısı hızla hemitoraksa dolar (hidrotoraks/pnömotoraks!). Ayrıca PCNL’de %0,9 SF kullanılsa dahi uzun süreli yüksek basınçlı irrigasyon retroperitoneal/intraperitoneal ekstravazasyon, hiperkloremik asidoz, volüm yüklenmesi ve derin hipotermiye yol açar.',
    'ESWL Biyofiziği & Solunum Hareketi: Akustik şok dalgaları doku-taş arayüzündeki empedans farkıyla taşı parçalar; ancak hava-sıvı arayüzleri (akciğer tabanı, bağırsak gazı) ve kalsifiye/anevrizmal aort duvarı da yüksek enerjili hasar görebilir. Normal solunumla böbrek 2–4 cm yukarı-aşağı hareket ettiğinden taş odaktan kaçar; düşük tidal volüm + yüksek solunum hızı (veya HFJV) şok sayısını ve parankimal hematom riskini azaltır.',
  ],
  severityClassification: {
    title: 'Ürolojik Taş Cerrahisi Modalite ve Klinik Risk Matrisi',
    rows: [
      {
        stage: 'Acil Senaryo — Obstrüktif Ürosepsis veya Bilateral / Soliter Böbrek Obstrüksiyonu (Post-Renal ABH)',
        criteria:
          'Taş + hidronefroz ile birlikte ateş > 38 °C, titreme, taşikardi/hipotansiyon, lökositoz/CRP ↑ VEYA anüri / K⁺ > 5,5.',
        anestheticImplication:
          'ACİL DEKOMPRESYON (DJ STENT / PNT) — TAŞ KIRMA KESİN ✕! Önce IV geniş spektrumlu antibiyotik (Seftriakson / Pip-Tazo / Meropenem), sıvı + erken Noradrenalin, düşük irrigasyon basıncı!',
      },
      {
        stage: 'Yüksek Riskli Prosedür — PCNL (Staghorn / Büyük Böbrek Taşı · Prone / Suprakostal)',
        criteria:
          '≥ 2 cm veya geyik boynuzu taş; prone veya supin Valdivia pozisyonu, suprakostal giriş olasılığı, yüksek kanama/sepsis/hipotermi riski.',
        anestheticImplication:
          'GENEL ANESTEZİ + 2 GENİŞ IV + KAN HAZIRLIĞI + ZORUNLU ISITMA! Pik basınç/SpO₂ artışı = hidrotoraks/pnömotoraks! Isıtılmış %0,9 SF, pozisyon/göz koruması, post-op akciğer grafisi/USG!',
      },
      {
        stage: 'Orta Riskli Prosedür — URS / RIRS (Üreter veya Böbrek Taşı Lazer Litotripsi)',
        criteria:
          'Litotomi pozisyonu; ince üreter/pelvis içinde lazer/sepet manipülasyonu; pozitif taş kültürü riski.',
        anestheticImplication:
          'TAM İMMOBİLİTE (GA VEYA T10 SPİNAL)! GA’da öksürüksüz derin blok + küçük TV/yüksek RR (böbrek hareketini azalt!); antibiyotik profilaksisi + intrarenal basınç/süre (< 60–90 dk) izlemi!',
      },
      {
        stage: 'Günübirlik Prosedür — ESWL (Ekstrakorporeal Şok Dalga Litotripsi)',
        criteria:
          'Non-invaziv şok dalgası; analjezi/sedasyon veya GA; EKG-senkronizasyonu, CIED/antikoagülan/gebelik taraması.',
        anestheticImplication:
          'KOAGÜLOPATİ / GEBELİK / AORT ANEVRİZMASI ✕! R-dalgası senkronizasyonu (PVC izle!), CIED’de rate-responsive sensör kapat, GA’da küçük TV ile taş hareketini sınırla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Enfekte Obstrüktif Taşta (Ürosepsis) Asla Taş Kırma; Önce Antibiyotik + Acil Drenaj Uygula',
      content:
        'Ateş, titreme, piyüri/nitrit pozitifliği, lökositoz veya hipotansiyonla gelen obstrüktif taş hastasında acil hedef yalnızca enfekte toplayıcı sistemin basıncını düşürmektir (DJ stent veya perkütan nefrostomi). Taş kırmaya çalışmak veya yüksek basınçlı irrigasyon vermek hızla gram-negatif septik şok ve DIC oluşturur; kan/idrar kültürleri alındıktan hemen sonra geniş spektrumlu IV antibiyotik (yerel dirence göre Piperasilin-Tazobaktam, Meropenem veya Seftriakson) başlanır ve vazopresör (Noradrenalin) hazır tutulur.',
    },
    {
      number: 2,
      title: 'PCNL’de Suprakostal Hidrotoraks / Pnömotoraks ve Prone Pozisyon Güvenliğini Yönet',
      content:
        'PCNL sırasında suprakostal ponksiyon yapıldığında veya ekstübasyon öncesi hava yolu pik basıncı aniden artar, kompliyans düşer, SpO₂ azalır veya tek taraflı solunum sesleri kaybolursa aksi kanıtlanana kadar hidrotoraks/pnömotoraks kabul edilir (C-kollu skopide anında toraks görüntüsü veya yatak başı USG ile doğrula ve tüp torakostomi hazırla!). Prone çevirmede ETT’yi çift sabitle (zırhlı/spiral ETT avantajlıdır!), gözleri tamamen basısız tut, göğüs/pelvis yastıklarıyla batını serbest bırak ve kolları ≤ 90° abduksiyonda pedle.',
    },
    {
      number: 3,
      title: 'PCNL’de Masif Kanama, Hipotermi ve İrrigasyon Sıvı Dengesine Hazır Ol',
      content:
        'Büyük staghorn taşlarda 2 geniş IV erişim (≥ 16–18G), kan grubu/antikor taraması ve aktif zorunlu sıcak hava battaniyesi + sıvı ısıtıcı şarttır; cerrahi irrigasyon mutlaka ısıtılmış %0,9 SF ile yapılmalıdır (steril su veya hipotonik glisin PCNL’de kesinlikle kullanılmaz — hemoliz/hiponatremi!). Ameliyat sonunda toplam giren ve çıkan irrigasyon sıvısı farkı (ekstravazasyon / retroperitoneal koleksiyon / plevral kaçak!) mutlaka hesaplanır.',
    },
    {
      number: 4,
      title: 'URS/RIRS’de Tam İmmobilite Sağla; ESWL’de Kontrendikasyonları ve Altta Yatan ABH/Elektroliti Kontrol Et',
      content:
        'URS/RIRS sırasında öksürme veya derin diyafram hareketi üreter duvarının delinmesine/kopmasına yol açar — genel anestezide nöromusküler blok + düşük tidal volüm (5–6 mL/kg) / yüksek frekans (16–18/dk) veya kısa apne aralıkları cerrahiyi hem güvenli hem hızlı kılar. ESWL öncesi gebelik, aktif antikoagülan/antiagregan (renal hematom!), tedavi edilmemiş ÜSE ve aort anevrizması dışlanır; ayrıca şiddetli renal kolik için günlerdir NSAİİ alan hastalarda ameliyat öncesi kreatinin/eGFR ve K⁺ (NSAİİ-ABH + post-renal obstrüksiyon!) mutlaka görülür.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Perfüzyon & Sepsis Koruması (OAB — Özellikle Ürosepsis / PCNL)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg (Ürosepsiste Erken Noradrenalin + Kültür/Antibiyotik)',
      rationale:
        'Pyelovenöz bakteri geçişi dakikalar içinde vazoplejik septik şoka ilerleyebilir.',
    },
    {
      parameter: 'Hava Yolu Basıncı & Oksijenasyon (PCNL Suprakostal Alarmı!)',
      direction: 'stable',
      target: 'Ppeak Stabil (< 30 cmH₂O) · Ani Ppeak ↑ / SpO₂ ↓ = Hidrotoraks / PTX!',
      rationale:
        'Prone pozisyonda plevral yaralanmanın ilk ve en hızlı göstergesi hava yolu basıncı artışı ve desatürasyondur.',
    },
    {
      parameter: 'Vücut Sıcaklığı & İrrigasyon Dengesi (PCNL)',
      direction: 'stable',
      target: 'Kor Sıcaklığı ≥ 36,0 °C · Isıtılmış %0,9 SF · Giren/Çıkan Farkı İzle',
      rationale:
        'Litrelerce soğuk irrigasyon hipotermik koagülopatiye, açıklanamayan sıvı kaybı ise hidrotoraks veya retroperitoneal ekstravazasyona işaret eder.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Post-Renal Obstrüksiyon / ABH’de NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen) & HES',
        detail:
          'Böbrek fonksiyonu normal akut renal kolikte NSAİİ etkili olsa da, bilateral obstrüksiyon, tek böbrek, yükselen SCr veya ürosepsis varlığında ABH ve kanamayı ağırlaştırır.',
        alternative: 'Parasetamol, titre Fentanil/Remifentanil ve (spazm için) cerrahi drenaj.',
      },
      {
        agent: 'PCNL’de Hipotonik / Steril Su İrrigasyonu & Enfekte Taşta Kültürsüz / Eksik Antibiyotik',
        detail:
          'Hipotonik irrigasyon masif intravasküler hemoliz ve hiponatremi; yetersiz antibiyotik kapsamı ise fulminan gram-negatif septik şok yapar.',
        alternative: 'Isıtılmış izotonik %0,9 SF irrigasyonu ve idrar kültürüne yönelik / geniş spektrumlu IV profilaksi.',
      },
      {
        agent: 'ESWL’de Aktif Antikoagülan / Koagülopati & Gebelikte Elektif Girişim',
        detail:
          'Şok dalgaları antikoagüle hastada hayatı tehdit eden subkapsüler/perinefrik renal hematom oluşturur.',
        alternative: 'Antikoagülan kesilemeyen hastada ESWL yerine fleksibl URS/lazer (düşük kanama riskli!) tercih edilir.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Basınçlı İrrigasyon & Uzun Süreli RIRS/PCNL (> 60–90 dk)',
        detail:
          'Süre ve intrarenal basınç arttıkça pyelovenöz sepsis, retroperitoneal sıvı birikimi ve hiperkloremik asidoz riski katlanır.',
        alternative: 'İrrigasyon basıncını/süresini cerrahla izle; ateş/taşikardi/hipotansiyonda işlemi sonlandırıp drenaj sağla.',
      },
      {
        agent: 'Nöroaksiyel Anestezi (PCNL’de)',
        detail:
          'Prone PCNL’de üst kaliks girişi T6–T8 duyu seviyesi gerektirir; uzun vakada solunum sıkıntısı, plevral yaralanma yönetimi ve hasta konforu açısından prone’da hava yolu güvencesi zorlaşır.',
        alternative: 'Prone/suprakostal PCNL’de güvenli ETT ile genel anestezi; seçilmiş kısa supin PCNL veya URS’de T8–T10 spinal anestezi uygundur.',
      },
    ],
    preferred: [
      {
        agent: 'Genel Anestezi (Zırhlı/Güvenli ETT + Sevofluran/Propofol + Remifentanil/Fentanil + Roküronyum/Sisatrakuryum)',
        detail:
          'Prone PCNL’de plevral/kanama komplikasyonlarında tam hava yolu kontrolü, URS/ESWL’de ise kontrollü düşük tidal volümle böbrek immobilitesi sağlar.',
      },
      {
        agent: 'Kültüre Uygun IV Antibiyotik Profilaksisi (Sefazolin / Seftriakson / Ürosepsiste Pip-Tazo veya Meropenem)',
        detail:
          'Taş manipülasyonu sırasında gelişebilecek bakteriyemi ve septik şoku önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikoagülanlar & Antiagreganlar (Warfarin, DOAC, Klopidogrel)',
        action: 'hold',
        actionLabel: 'PCNL ve ESWL Öncesi Kılavuz Süresince Kes (Fleksibl URS’de Bireyselleştir!)',
        timing: 'PCNL ve ESWL yüksek kanama risklidir; antikoagülan kesilemiyorsa üroloji ile fleksibl URS alternatifi değerlendirilir',
        rationale:
          'Renal parankim kanaması ve masif subkapsüler hematomu önler.',
      },
      {
        drugClass: 'α1-Blokerler (Tamsulosin — Medikal Ekspulsif Taş Tedavisi)',
        action: 'continue',
        actionLabel: 'Devam Edilebilir · İndüksiyonda Ortostatik Hipotansiyona Dikkat!',
        timing: 'Üreter gevşemesine yardımcı olur; katarakt cerrahisinde IFIS öyküsü olarak kaydedilir',
        rationale:
          'Hafif vazodilatasyon dışında ürolojik taş cerrahisinde kesilmesi gerekmez.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tedavi Edilmemiş Aktif İdrar Yolu Enfeksiyonu / Ateş / Pozitif Kültürde Elektif Taş Kırma (PCNL / URS / ESWL) veya ESWL Öncesi Düzeltilmemiş Koagülopati / Gebelik',
      decision: 'defer',
      decisionLabel: 'Elektif Taş Kırmayı Ertele (Obstrüktif Ürosepsiste YALNIZCA Acil DJ / Nefrostomi!)',
      detail:
        'Enfekte taş kırılmaz; önce kültür + antibiyotik tedavisi (veya obstrüksiyon/sepsiste acil drenaj) tamamlanır.',
    },
    {
      condition: 'Steril İdrar Kültürü (veya Uygun Antibiyotik Kapsamı), Düzeltilmiş Koagülasyon, Stabil Kreatinin/K⁺ ve Pozisyon/Kan Hazırlığı Tamamlanmış Hasta',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Antibiyotik Profilaksisi · Isıtma · Plevra/Sepsis Uyanıklığı)',
      detail:
        'Prosedüre özgü (PCNL, URS veya ESWL) güvenlik önlemleriyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Taş Lokalizasyonu, Enfeksiyon & Sistemik Tarama: Ateş/titreme/dizüri (ürosepsis!), kolik için son günlerde alınan NSAİİ miktarı, antikoagülan/antiagregan, pacemaker/ICD (ESWL!), tekrarlayan taş öyküsü (hiperparatiroidi, Tip 1 RTA, gut, Crohn), obezite/boyun-omurga kısıtlılığı (prone PCNL!) ve aort anevrizması sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Panel: Taze idrar kültürü ve tam idrar tetkiki (en kritik tetkik!), kreatinin/eGFR, K⁺, Na⁺, Ca²⁺ (hiperparatiroidi taraması!), HCO₃⁻ (Tip 1 RTA!), tam kan (Hb, WBC, trombosit), koagülasyon (INR/aPTT — PCNL/ESWL’de şart!) ve PCNL’de kan grubu/cross-match + bazal akciğer grafisi/BT (kosta-plevra ilişkisi!).',
      ],
      optimizationAndConsults: [
        'Pozitif idrar kültürü varsa ameliyat öncesi uygun antibiyotik başlanır; staghorn taşlarda preoperatif en az 5–7 gün antibiyotik veya indüksiyonda geniş spektrumlu IV kapsam planlanır; bilateral obstrüksiyona bağlı K⁺ > 5,5 varsa önce hiperkalemi stabilize edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Prosedüre Göre Seçim: Prone/suprakostal PCNL’de genel anestezi (zırhlı/iyi sabitlenmiş ETT); URS/RIRS’de genel anestezi (düşük TV ile böbrek immobilitesi) veya T10 spinal; ESWL’de Remifentanil/Fentanil ± Propofol sedasyon-analjezi veya (çocuk/hareketli/ağır taşta) GA/LMA.',
      ],
      monitoringAndAccess: [
        'PCNL: 2 geniş IV erişim (16–18G), sürekli kor sıcaklığı probu, saatlik idrar/irrigasyon takibi, yüksek riskli/sepsis hastada arteriyel hat. ESWL: Sürekli R-dalgası senkronize EKG (PVC/aritmi!).',
      ],
      airwayManagement: [
        'Prone PCNL’de ETT Sabitleme & Yüz/Göz Koruması: ETT derinliği çevirmeden önce ve sonra dinlenerek doğrulanır, salya/terle kaymayacak şekilde sabitlenir, gözler tamamen serbest yastıkla korunur ve ekstremite sinirleri (brakiyal/ulnar) pedlenir.',
      ],
      inductionAndMaintenance: [
        'Sepsis & Kanama Hazırlığı: Taş parçalanması sırasında ani ateş, taşikardi, hipotansiyon veya EtCO₂ düşüşü gelişirse derhal intraoperatif ürosepsis veya masif kanama düşünülür — cerraha haber verilir, irrigasyon durdurulur, geniş antibiyotik + sıvı/Noradrenalin başlatılır.',
      ],
      ventilationFluidPosition: [
        'URS/ESWL’de Küçük TV / Yüksek RR · PCNL’de Plevra İzlemi & Isıtma: URS ve ESWL’de 5–6 mL/kg TV + 16–18/dk RR böbrek salınımını azaltır. PCNL’de zorunlu sıcak hava ısıtıcısı + ısıtılmış IV ve irrigasyon sıvısı (%0,9 SF) kullanılır; suprakostal girişte hava yolu basıncı, kompliyans ve SpO₂ anlık izlenir; litotomide peroneal sinir ve bacak indirirken hipotansiyon gözetilir.',
      ],
      emergenceAndExtubation: [
        'PCNL Ekstübasyon Öncesi Akciğer Kontrolü: Prone’dan supin’e çevrildikten sonra (ekstübasyondan hemen önce!) her iki hemitoraks özenle dinlenir, suprakostal giriş yapıldıysa C-kollu skopi/USG ile plevral efüzyon/pnömotoraks dışlanır; normotermi (≥ 36 °C) ve TOF ≥ 0,95 sağlanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 6 Saat Ürosepsis, Kanama & Solunum Gözlemi: PACU’da ani titreme/ateş/hipotansiyon (post-op ürosepsis en sık ilk 2–6 saatte çıkar!), nefrostomi/Foley’de parlak kırmızı pıhtılı kanama (arteriyovenöz fistül/psödoanevrizma!), dispne/plöretik ağrı (gecikmiş hidrotoraks/PTX!) ve PCNL sonrası Hb/Hct + kreatinin izlenir.',
      ],
      analgesiaStrategy: [
        'Böbrek Durumuna Göre Multimodal Analjezi: eGFR normal ve kanama riski düşükse Parasetamol ± kısa süreli NSAİİ (ancak PCNL’de aktif kanama riski veya ABH/tek böbrekte NSAİİ ✕!); nefrostomi ağrısında paravertebral/ESP/interkostal blok veya titre opioid etkilidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-Obstrüktif Diürez (Bilateral / Soliter Böbrek Açıldığında!): Obstrüksiyon açıldıktan sonra saatte > 200 mL (günde > 4–6 L) masif poliüri gelişebilir — hipovolemi, hipokalemi, hipomagnezemi ve hiponatremi/hipernatremi açısından saatlik idrar ve elektrolit takibi yapılır (çıkan idrarın ~%50–75’i dengeli/hipotonik sıvıyla yerine konur!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'nephrolithiasis-or-pearls',
      title: 'Taş Cerrahisinde 4 Hayati Ameliyathane İncisi (Ürosepsis · PCNL · ESWL · Diürez)',
      badge: 'Üroloji Pratiği',
      tone: 'indigo',
      items: [
        '1. “Steril Kültür” Staghorn Taşta Yanıltıcıdır: Geyik boynuzu taşın çekirdeğinde antibiyotiğin erişemediği bakteriler saklanır; PCNL/RIRS sırasında ani hipotansiyon + ateş + taşikardi = acil pyelovenöz ürosepsis → irrigasyonu durdur, Noradrenalin + geniş spektrumlu antibiyotik başla!',
        '2. Suprakostal PCNL’de Altın Kural: Ekstübasyon öncesi C-kollu floroskopiyle 3 saniyelik toraks bakısı (veya yatak başı USG) gözden kaçabilecek bir hidrotoraks/pnömotoraksı ameliyathanede yakalar!',
        '3. ESWL’de 4 Mutlak Kırmızı Çizgi: Gebelik, düzeltilmemiş antikoagülan/koagülopati, aktif ÜSE ve şok dalgası hattındaki büyük aort/renal arter anevrizması!',
        '4. Bilateral Taş Açılınca Post-Obstrüktif Diürez: Soliter böbrek veya bilateral obstrüksiyon DJ stent/PNT ile açıldığında saatte 300–500 mL idrar çıkışı başlayabilir — elektrolitleri (K⁺, Mg²⁺, Na⁺) ve volümü yakın izle!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PCNL’de Suprakostal Hidrotoraks / Tansiyon Pnömotoraks veya İntraoperatif Fulminan Ürosepsis',
    subtitle: 'Ani hava yolu basınç artışı/desatürasyon veya taş manipülasyonu sırasında hızla derinleşen septik şok',
    triggers: [
      'Suprakostal (11–12. kosta üstü) PCNL ponksiyonu ve basınçlı irrigasyonun plevral boşluğa dolması',
      'Enfekte/staghorn taşın yüksek basınçlı irrigasyonla kırılması sırasında pyelovenöz bakteri/endotoksin boşalımı',
    ],
    recognition: [
      'HİDROTORAKS / PNÖMOTORAKS: Ani Ppeak artışı, düşen SpO₂ ve EtCO₂, tek taraflı solunum sesi kaybı, hipotansiyon ve skopi/USG’de hemitoraksta sıvı/hava.',
      'FULMİNAN ÜROSEPSİS: Ani taşikardi, hızla düşen OAB (< 55–60 mmHg), ateş/titreme, yükselen laktat ve yaygın vazopleji.',
    ],
    immediateSteps: [
      '1. HİDROTORAKS / TANSİYON PTX İSE: Cerrahı derhal uyar, irrigasyonu KES, FiO₂ %100 yap, N₂O’yu kapat ve skopi/USG ile plevrayı doğrula; hemodinamik çöküş/tansiyon varsa derhal iğne/parmak dekompresyonu ve ardından göğüs tüpü (tüp torakostomi) yerleştir!',
      '2. FULMİNAN ÜROSEPSİS İSE: Taş kırmayı ve irrigasyonu DERHAL durdur (yalnızca pasif drenaj: DJ stent veya nefrostomi ile bitir!), kan kültürü alıp hemen geniş spektrumlu IV antibiyotik (Piperasilin-Tazobaktam veya Meropenem + gerekirse tek doz Amikasin — eGFR uygunsa!), dengeli kristaloid bolusu ve erken Noradrenalin infüzyonu başlat!',
      '3. MASİF PCNL KANAMASINDA: Nefrostomi tüpünü klempleme/tamponad (cerrahla koordine), masif transfüzyon hazırlığı, normotermi/Ca²⁺/ROTEM düzeltmesi ve durmayan arteriyel kanamada acil girişimsel radyoloji (selektif renal arter embolizasyonu) aktivasyonu!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks / Akut Plevral Kriz Acil Protokolü',
  },
  quickChecklist: [
    'Taze idrar kültürü, ateş/lökositoz ve obstrüktif ürosepsis dışlandı (enfekte taşta taş kırma ✕ → yalnızca acil DJ/PNT!)',
    'PCNL ve ESWL öncesi antikoagülan/koagülasyon, gebelik, aort anevrizması ve CIED/pacemaker durumu doğrulandı',
    'Altta yatan metabolik nedenler (Ca²⁺, K⁺, HCO₃⁻) ve kolik NSAİİ kullanımına bağlı ABH (kreatinin/eGFR) tarandı',
    'PCNL için 2 geniş IV, kan hazırlığı, ısıtılmış %0,9 SF irrigasyonu, zorunlu hasta ısıtıcı ve prone göz/sinir/ETT güvenliği sağlandı',
    'Suprakostal PCNL’de ekstübasyon öncesi toraks/plevra kontrolü ve bilateral obstrüksiyonda post-obstrüktif diürez izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Böbrek Hasarı — ABH (Post-Renal Obstrüksiyon, NSAİİ-ABH & Post-Obstrüktif Diürez)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalsemi (Tekrarlayan Kalsiyum Taşında Primer Hiperparatiroidi Taraması)',
      href: '#arac=comorbidities&sub=hypercalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Renal Tübüler Asidoz (Tip 1 Distal RTA — Nefrokalsinozis & Kalsiyum Fosfat Taşları)',
      href: '#arac=comorbidities&sub=renal-tubular-acidosis-and-fanconi',
      badge: 'Renal',
    },
    {
      label: 'Gut & Hiperürisemi (Ürik Asit Nefrolitiazisi & İdrar Alkalinizasyonu)',
      href: '#arac=comorbidities&sub=gout',
      badge: 'Metabolik',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (PCNL Suprakostal Plevral Yaralanma)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Acil Protokolü (ESWL R-on-T / PVC Aritmi Yönetimi)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Piperasilin-Tazobaktam Protokolü (Obstrüktif Ürosepsiste Geniş Spektrumlu Kapsam)',
      href: '#tedavi=piperacillin-tazobactam',
      badge: 'Antibiyotik',
    },
    {
      label: 'Seftriakson Protokolü (Ürolojik Taş Cerrahisi & Ürosepsis Antibiyoterapisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'Antibiyotik',
    },
    {
      label: 'Noradrenalin Protokolü (Pyelovenöz Ürosepsis & Septik Şok 1. Basamak Vazopresör)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Skolarikos A, Jung H, Neisius A, et al. EAU Guidelines on Urolithiasis (2024/2025 Update) & Assimos D et al. AUA/Endourological Society Surgical Management of Stones Guideline.',
      type: 'guideline',
      note: 'Obstrüktif ürosepsiste taş kırma kontrendikasyonu ve acil drenaj, PCNL plevral/kanama/antibiyotik önlemleri ve antikoagüle hastada fleksibl URS stratejisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Nephrolithiasis, PCNL, URS & ESWL.',
      type: 'textbook',
      note: 'Prone PCNL plevral hidrotoraks/hipotermi, ESWL R-dalgası senkronizasyonu/CIED/solunum kontrolü ve post-obstrüktif diürez yönetimi.',
    },
  ],
};
