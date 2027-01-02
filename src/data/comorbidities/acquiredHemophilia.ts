import { ComorbidityDefinition } from '../../types/comorbidities';

export const acquiredHemophilia: ComorbidityDefinition = {
  id: 'acquired-hemophilia',
  name: 'Edinsel Hemofili — Edinsel FVIII / FIX İnhibitörleri (ORPHA:599480 / 599485 · İzole Uzun aPTT · Karışım Testi · Bypass Ajanları rFVIIa / aPCC / rpFVIII & İmmünsüpresyon Sepsisi)',
  englishName: 'Acquired Hemophilia A & B — Acquired Factor VIII / IX Inhibitors (ORPHA:599480 / 599485)',
  shortCode: 'Edinsel Hemofili',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:599480',
  aliases: [
    'Acquired Hemophilia',
    'Acquired Hemophilia A',
    'Acquired Hemophilia B',
    'AHA',
    'AHB',
    'Edinsel Hemofili',
    'Edinsel Faktör VIII İnhibitörü',
    'Edinsel Faktör IX İnhibitörü',
    'Factor VIII Inhibitor',
    'Factor IX Inhibitor',
    'rFVIIa',
    'FEIBA',
    'aPCC',
    'Susoctocog Alfa',
    'Karışım Testi',
    'ORPHA:599480',
    'ORPHA:599485',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:599480 / 599485) · Yaşlı / Postpartum Hastada Normal PT + İzole Uzun aPTT + Karışım Testinde DÜZELMEME!',
      tone: 'rose',
    },
    {
      label: 'Standart İnsan FVIII / TDP ETKİSİZ! → 1. Basamak BYPASS: rFVIIa (90 µg/kg) · aPCC/FEIBA (50–100 U/kg) veya Domuz rpFVIII!',
      tone: 'amber',
    },
    {
      label: 'Nöraksiyel · IM · Kör Nazal / Arteriyel Ponksiyon KESİN ✕! · Retrofaringeal / İliopsoas / Kompartman Hematomu Alarmı!',
      tone: 'indigo',
    },
    {
      label: 'İmmünsüpresyon (Steroid ± Siklofosfamid / Rituksimab) = Stres Doz Hidrokortizon & Başlıca Ölüm Nedeni: SEPSİS · Bypass Trombozu!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Tiede et al. International AHA Recommendations (Haematologica 2020) · EACH2 Registry · Orphanet (ORPHA:599480 / 599485)',
  summary:
    'Daha önce kanama öyküsü olmayan yaşlı erişkinlerde, postpartum kadınlarda, otoimmün hastalıklarda veya malignitelerde FVIII’e (ORPHA:599480 — AHA) ya da nadiren FIX’e (ORPHA:599485 — AHB) karşı gelişen nötralizan otoantikorlar; normal PT ve izole uzun aPTT (1:1 karışım testinde 2 saat inkübasyonda düzelmeyen!) ile ani derin kas, retroperitoneal, mukozal ve hava yolu hematomlarına yol açar. Standart insan FVIII ve TDP etkisiz olduğundan perioperatif hemostaz bypass ajanlarıyla (rFVIIa, aPCC/FEIBA veya rekombinant domuz FVIII) sağlanır; elektif cerrahi ve nöraksiyel bloklar kesin yasak olup eş zamanlı immünsüpresyon kaynaklı sepsis ve bypass trombozu yakından izlenir.',
  redFlagBanner: {
    title: 'Edinsel Hemofilide (ORPHA:599480 / 599485) 5 Kritik Anestezi Kuralı',
    message:
      '1) Açıklanamayan İzole Uzun aPTT ile ASLA Cerrahiye veya Nöraksiyel Bloğa Girme (2 Saat İnkübasyonlu Karışım Testi!): Yaşlı veya postpartum hastada heparin yokken izole aPTT uzaması (PT, trombosit ve fibrinojen normal!) aksi kanıtlanana dek Edinsel Hemofilidir! 1:1 normal plazma karışım testi hemen bakıldığında kısmen düzelmiş gibi görünebilir — FVIII otoantikorları zaman/sıcaklık bağımlı olduğundan mutlaka 37 °C’de 2 SAAT İNKÜBASYONLA tekrarlanır (düzelmemesi = inhibitör!). Aktif AHA/AHB’de elektif cerrahi, biyopsi, nöraksiyel blok, IM enjeksiyon ve gereksiz tüm invazivler KESİN ✕! 2) Standart İnsan FVIII, TDP ve Kriyopresipitat ETKİSİZDİR — İlk Basamak BYPASS Ajanları veya Domuz rpFVIII: Tip II non-lineer otoantikorlar insan FVIII’ini hızla nötralize eder! Hayati kanama veya acil cerrahide 1. basamak: rFVIIa (90 µg/kg IV, her 2–3 sa), aPCC / FEIBA (50–100 U/kg IV, her 8–12 sa; maks 200 U/kg/24 sa!) veya (anti-domuz çapraz reaktivitesi düşükse, yalnızca AHA’da!) rekombinant domuz FVIII (rpFVIII — Susoctocog alfa)! (Emisizumab köprülemesi yapılıyorsa aPTT yalancı normal çıkar ve yüksek doz aPCC = TMA ✕ → rFVIIa!) 3) Bypass Ajanı TROMBOZ & DIC Tuzağı (aPCC + rFVIIa veya aPCC + TXA Birlikte ✕!): Yaşlı, KVS riskli veya kanserli AHA hastalarında yüksek doz aPCC veya rFVIIa MI, inme, DVT/PE ve DIC tetikleyebilir! İki bypass ajanını rutin kombine etme, aPCC ile birlikte TXA verme (tromboz!) ve bypass etkinliğini aPTT ile değil klinik kanama kontrolü + seri Hb ile (rpFVIII’de FVIII aktivitesiyle!) izle! 4) Başlıca Ölüm Nedenlerinden Biri: İmmünsüpresyon Sepsisi & Stres Doz Steroid: İnhibitör eradikasyonu için yüksek doz Prednizolon (1 mg/kg/gün) ± Siklofosfamid / Rituksimab başlanır — yaşlı AHA hastalarında ölümlerin önemli bölümü kanamadan değil, nötropenik/immünsüprese SEPSİSTEN kaynaklanır! Pre-op ANC ve enfeksiyon tara, tüm girişimlerde maksimum steril bariyer uygula ve HPA baskılanması için perioperatif stres doz IV Hidrokortizon ekle! 5) Dev Subkütan / İliopsoas / Retrofaringeal Hava Yolu Hematomları & Travma Yasağı: Konjenital hemofiliden farklı olarak AHA’da hemartroz değil; yaygın yumuşak doku, kas/kompartman, retroperitoneal ve boyun/hava yolu hematomları görülür! Zorunlu acil cerrahide bypass yüklemesi tamamlanmadan entübasyon/hat açma, atravmatik oral VL kullan (kör nazal ✕!), manşon/turnike travmasından kaçın ve NSAİİ/Aspirin/antikoagülanları derhal durdur!',
  },
  cockpitHighlights: [
    {
      label: 'Tanısal Tuzak (aPTT)',
      value: 'PT Normal · aPTT Uzun · 2 sa Mix',
      detail: 'Yaşlı/postpartum hastada heparin dışı izole uzun aPTT → 37 °C 2 saat inkübasyonlu 1:1 karışım testi (düzelmez = inhibitör)!',
      tone: 'rose',
    },
    {
      label: '1. Basamak Hemostaz',
      value: 'rFVIIa · aPCC · Domuz rpFVIII',
      detail: 'İnsan FVIII ve TDP etkisiz! rFVIIa 90 µg/kg/2–3 sa · aPCC 50–100 U/kg/8–12 sa (≤ 200/gün) · rpFVIII (yalnız AHA)!',
      tone: 'amber',
    },
    {
      label: 'Kesin Yasaklar & Hava Yolu',
      value: 'Nöraksiyel · IM · Nazal ✕!',
      detail: 'Elektifi eradikasyona dek ERTELE! Retrofaringeal/iliopsoas/kompartman hematomu tara · Bypass sonrası atravmatik oral VL!',
      tone: 'indigo',
    },
    {
      label: 'İmmünsüpresyon & Tromboz',
      value: 'Sepsis · Hidrokortizon · DIC',
      detail: 'Steroid ± Siklofosfamid → stres doz Hidrokortizon + maksimum sterilite! aPCC+TXA veya aPCC+rFVIIa (tromboz/TMA!) ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tip II Non-Lineer Otoantikor Kinetiği & Laboratuvar Davranışı: Konjenital hemofilideki alloantikorlardan farklı olarak Edinsel Hemofili A’daki (AHA — ORPHA:599480) poliklonal IgG otoantikorları (en sık IgG4) FVIII’i non-lineer (Tip II) kinetikle inhibe eder: laboratuvarda ölçülebilir az miktarda FVIII kalmış gibi görünse bile hasta şiddetli kanar ve Bethesda titresi kanama şiddetiyle doğrusal korele değildir! Otoantikor bağlanması zaman ve sıcaklık bağımlı olduğu için 1:1 karışım testi mutlaka 37 °C’de 1–2 saat inkübe edilmelidir.',
    'Etiyoloji & Klinik Kanama Paterni (Konjenital Hemofiliden Farkı): Vakaların ~%50’si idiyopatiktir; geri kalanı otoimmün hastalıklar (SLE, RA, Sjögren, pemfigoid), solid/hematolojik maligniteler, gebelik/postpartum (doğum sonrası ilk 12 ay — anestezi/obstetri açısından kritik!) ve ilaçlarla ilişkilidir. Spontan hemartroz yerine dev subkütan ekimozlar, kas içi/kompartman hematomları, iliopsoas/retroperitoneal kanama, hematüri, GİS kanaması ve hayatı tehdit eden dil tabanı/retrofaringeal hava yolu hematomları tipiktir.',
    'Bypass Ajanları & Rekombinant Domuz FVIII (rpFVIII) Mekanizması: İnsan FVIII otoantikor tarafından anında yıkıldığı için hemostaz, FVIII/FIX basamağını atlayan (bypass) ajanlarla kurulur: rFVIIa trombosit yüzeyinde doğrudan FX’u aktive eder; aPCC (FEIBA) aktive faktörler (IIa, VIIa, IXa, Xa) içerir; Susoctocog alfa (rpFVIII) ise insan FVIII’e karşı antikorlarla düşük çapraz reaktivite gösterdiğinden AHA’da ölçülebilir FVIII düzeyi sağlar (ancak AHB — anti-FIX’te işe yaramaz!).',
    'İkili Mortalite Riski (Erken Kanama vs Geç İmmünsüpresyon Sepsisi & Tromboz): EACH2 ve GTH kayıtlarında erken mortalite intrakraniyal/retroperitoneal/GİS kanamadan kaynaklanırken, 1. aydan sonraki ölümlerin bir numaralı nedeni yüksek doz steroid + Siklofosfamid/Rituksimab’a bağlı nötropenik/fırsatçı enfeksiyonlar ve yaşlı hastalarda bypass ajanlarının tetiklediği arteriyel/venöz trombozlardır.',
  ],
  severityClassification: {
    title: 'Edinsel Hemofili (AHA / AHB) Klinik Durumu ve Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Aktif İnhibitör Pozitif · Asemptomatik veya Minör Cilt Ekimozları (Elektif Cerrahi Talebi)',
        criteria:
          'İzole uzun aPTT, 2 sa karışım testi düzelmiyor, düşük FVIII/FIX, pozitif Bethesda titresi, aktif organ kanaması yok.',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİ VE GİRİŞİMLERİ KESİN ERTELE! İmmünsüpresyonla tam remisyon (inhibitör negatif + FVIII > %50) sağlanana dek bekle; kanama olursa bypass!',
      },
      {
        stage: 'Evre 2 — Aktif Majör Kanama / Acil Cerrahi Zorunluluğu (Kompartman · Perforasyon · Postpartum Hemoraji)',
        criteria:
          'Hb düşüşü ≥ 2 g/dL, retroperitoneal/kas/GİS/postpartum kanama veya hayat kurtarıcı acil ameliyat gereksinimi.',
        anestheticImplication:
          'İNSİZYON ÖNCESİ 1. BASAMAK BYPASS: rFVIIa (90 µg/kg/2–3 sa) veya aPCC (50–100 U/kg/8–12 sa) veya rpFVIII! Nöraksiyel/IM/nazal ✕, stres doz Hidrokortizon!',
      },
      {
        stage: 'Evre 3 — Hayatı veya Hava Yolunu Tehdit Eden Kriz (Retrofaringeal Hematom · İKK · Refrakter Şok)',
        criteria:
          'Boyun/dil tabanı şişliği, stridor, intrakraniyal kanama veya tek bypass ajanına yanıtsız masif hemoraji.',
        anestheticImplication:
          'ACİL BYPASS YÜKLEMESİ + ERKEN ATRAVMATİK VL/FOB HAVA YOLU! Yanıtsızlıkta diğer bypass ajanına veya rpFVIII’ye geç; acil immünoadsorpsiyon/plazmaferez değerlendir!',
      },
      {
        stage: 'Evre 4 — İnhibitör Eradike Edilmiş / Tam Remisyon Sonrası Cerrahi',
        criteria:
          'Bethesda negatif, FVIII/FIX normal (> %50–70), immünsüpresyon kesilmiş veya azaltılıyor (relaps riski ilk 1–2 yılda ~%15–20!).',
        anestheticImplication:
          'Hematoloji onayıyla elektif cerrahi yapılabilir; ameliyat öncesi güncel aPTT + FVIII/FIX + Bethesda tekrarı, steroid öyküsünde stres doz Hidrokortizon ve post-op yakın izlem!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Açıklanamayan İzole Uzun aPTT’yi Asla Küçümseme — 2 Saatlik Karışım Testi ve FVIII/FIX İsteyip Elektifi Ertele',
      content:
        'Özellikle yaşlı veya postpartum bir hastada ameliyat öncesi normal PT yanında yeni izole uzun aPTT görüldüğünde heparin bulaşı dışlanıp 37 °C’de 2 saat inkübasyonlu 1:1 karışım testi ve FVIII/FIX aktivitesi istenir! İnhibitör saptandığında tüm elektif cerrahiler, biyopsiler, diş çekimleri ve nöraksiyel bloklar tam remisyon sağlanana dek ertelenir.',
    },
    {
      number: 2,
      title: 'Acil Cerrahide / Kanamada Standart İnsan FVIII veya TDP ile Vakit Kaybetme — Derhal Bypass (rFVIIa / aPCC) veya rpFVIII Başlat',
      content:
        'İnsan FVIII konsantresi ve TDP, yüksek afiniteli otoantikorlarca anında inaktive edildiğinden etkisizdir. İlk basamak rFVIIa (90 µg/kg IV, her 2–3 sa), aPCC/FEIBA (50–100 U/kg IV, her 8–12 sa; maks 200 U/kg/24 sa) veya AHA’da rekombinant domuz FVIII (rpFVIII — Susoctocog alfa, ölçülebilir FVIII düzeyiyle titre!) kullanılır; klinik yanıt ve seri Hb ile izlenir.',
    },
    {
      number: 3,
      title: 'Nöraksiyel Blok, IM Enjeksiyon, Kör Nazal Girişim ve Tüm Travmatik Manüplasyonları Kesin Yasakla',
      content:
        'Aktif Edinsel Hemofilide epidural/spinal blok, IM enjeksiyon, kör nazotrakeal entübasyon, gereksiz arteriyel/santral ponksiyon ve aşırı sık kan basıncı manşonu şişirilmesi katastrofik derin hematomlara yol açar. Hayati acil cerrahide tüm damar yolları ve atravmatik oral VL entübasyonu mutlaka bypass yüklemesi tamamlandıktan sonra, US rehberliğinde tek seferde uygulanır.',
    },
    {
      number: 4,
      title: 'İki Ölümcül İkincil Riski Yönet: İmmünsüpresyon Sepsisi (+ Stres Doz Steroid) ve Bypass Ajanı Trombozu',
      content:
        'Yüksek doz Prednizolon ± Siklofosfamid/Rituksimab alan yaşlı AHA hastasında nötropeni (ANC!), fırsatçı enfeksiyon ve HPA eksen baskılanması (stres doz IV Hidrokortizon!) mutlaka taranır. Bypass tedavisi altında tromboz/DIC riskini sınırlamak için aPCC 200 U/kg/gün üstüne çıkılmaz, aPCC ile TXA veya iki bypass ajanı rutin kombine edilmez (Emisizumab varsa aPCC KESİN ✕!) ve tam hemostaz sağlandığında hematolojiyle VTE değerlendirmesi yapılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hemostaz Monitörizasyonu (aPTT Değil, Klinik + Seri Hb!)',
      direction: 'stable',
      target: 'rFVIIa / aPCC’de Klinik Hemostaz + Seri Hb · rpFVIII’de FVIII > %50–80 · DIC (D-Dimer/Fibrinojen) İzle!',
      rationale:
        'rFVIIa ve aPCC standart aPTT’yi öngörülebilir biçimde düzeltmez; doz yetersizliği veya aşırı doz DIC/tromboz klinik ve laboratuvarla izlenmelidir.',
    },
    {
      parameter: 'Hemodinami & Mikrovasküler Koruma',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (Hipertansif Pik ✕!) · Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10',
      rationale:
        'Hipertansif pikler yumuşak doku/kraniyal kanamayı patlatır; hipotermi ve asidoz bypass ajanlarının trombin üretimini bozar.',
    },
    {
      parameter: 'Enfeksiyon & Steroid Güvenliği',
      direction: 'stable',
      target: 'ANC Takibi · Maksimum Steril Bariyer · Stres Doz IV Hidrokortizon · Normoglisemi (110–180 mg/dL)',
      rationale:
        'İmmünsüpresyon kaynaklı sepsis yaşlı AHA hastalarının başlıca ölüm nedenidir; yüksek doz steroid hiperglisemi ve adrenal supresyon yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Standart İnsan FVIII / FIX Konsantresi, TDP, Kriyopresipitat & DDAVP ile Majör Kanama Tedavisine Güvenmek',
        detail:
          'Edinsel otoantikorlar insan FVIII’ini hızla nötralize eder; etkisiz ürünlerle vakit kaybetmek intrakraniyal/retroperitoneal kanama mortalitesini katlar.',
        alternative: '1. basamak bypass ajanları (rFVIIa veya aPCC/FEIBA) ya da AHA’da rekombinant domuz FVIII (rpFVIII — Susoctocog alfa).',
      },
      {
        agent: 'Nöraksiyel Blok, IM Enjeksiyon, NSAİİ / Aspirin / Antikoagülanlar & Kör Nazal Entübasyon',
        detail:
          'Aktif inhibitör varlığında en küçük mukozal, kas içi veya nöral travma durdurulamayan derin hematom, kompartman sendromu veya hava yolu tıkanması yapar.',
        alternative: 'Bypass yüklemesi sonrası atravmatik oral VL genel anestezisi, Parasetamol + IV PCA opioidler ve tek girişli US-rehberli IV erişim.',
      },
      {
        agent: 'aPCC (FEIBA) + Traneksamik Asit (TXA) Kombinasyonu · aPCC > 200 U/kg/gün · Emisizumab Altında aPCC',
        detail:
          'Sinerjistik trombin aktivasyonu yaşlı/postpartum hastalarda akut MI, inme, PE, DIC ve TMA (Emisizumab’da!) riskini dramatik artırır.',
        alternative: 'TXA mukozal kanamada rFVIIa ile dikkatle değerlendirilebilir (aPCC ile ✕!); bypass doz sınırlarına katı uyum.',
      },
    ],
    caution: [
      {
        agent: 'Yaşlı / KAH / Maligniteli Hastalarda Yüksek Doz rFVIIa veya aPCC & Postpartum AHA’da Uterin Kanama / Embolizasyon',
        detail:
          'Bypass ajanları %2–5 oranında ciddi arteriyel/venöz tromboembolizm yapabilir; postpartum AHA’da geç (doğumdan haftalar–aylar sonra) masif vajinal/retroperitoneal kanama gelişebilir.',
        alternative: 'Hedef klinik hemostaz sağlanır sağlanmaz hematolojiyle bypass doz aralıklarını aç; mekanik kompresyon/embolizasyon bypass koruması altında yapılmalıdır.',
      },
      {
        agent: 'Siklofosfamid / Rituksimab / Yüksek Doz Steroid Altında İnvaziv Kateterler & İdrar Sondası',
        detail:
          'Hem kanama hem ağır fırsatçı sepsis/nötropeni riskini birlikte taşır (Foley sondası bile ağır üretral hematüri yapabilir!).',
        alternative: 'Gereksiz sonda ve kateterlerden kaçın; zorunluysa yalnızca bypass yüklemesi sonrası, maksimum steril bariyer ve bol kayganlaştırıcıyla uygula.',
      },
    ],
    preferred: [
      {
        agent: '1. Basamak Bypass (rFVIIa 90 µg/kg IV veya aPCC 50–100 U/kg IV) ya da AHA’da Domuz rpFVIII (Susoctocog Alfa)',
        detail:
          'Tiede 2020 uluslararası kılavuzuna göre aktif kanama ve acil cerrahi hemostazında kanıtlanmış tek etkin ilk basamak tedavidir.',
      },
      {
        agent: 'Atravmatik Genel Anestezi (Propofol / Sevofluran + Remifentanil) + Parasetamol & IV PCA + Stres Doz IV Hidrokortizon',
        detail:
          'Hemodinamik pikleri ve travmayı en aza indirir, kronik steroid alanlarda adrenal krizi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İmmünsüpresif Eradikasyon (Prednizolon 1 mg/kg/gün ± Siklofosfamid · Rituksimab · Mikofenolat)',
        action: 'continue',
        actionLabel: 'Steroidi Kesme (Stres Doz IV Hidrokortizon Ekle!) · Siklofosfamid’de Pre-Op ANC (Nötropeni) Kontrol Et!',
        timing: 'Majör acil cerrahide indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa; enfeksiyon/nötropeni varsa hematolojiyle Siklofosfamid’e ara verilir',
        rationale:
          'İmmünsüpresyon inhibitörü temizler ama perioperatif adrenal yetmezlik ve ölümcül sepsis riski yaratır.',
      },
      {
        drugClass: 'Antiagreganlar (Aspirin · Klopidogrel) & Antikoagülanlar (DOAK · Varfarin — Önceki AF / Stent İçin)',
        action: 'hold',
        actionLabel: 'Aktif İnhibitör & Kanama Döneminde DERHAL DURDUR (Tam Remisyon Sonrası Yeniden Başla!)',
        timing: 'AHA aktifken her türlü antitrombotik/antikoagülan hayatı tehdit eden kanamayı katlar; inhibitör tamamen negatifleşip FVIII > %50 olunca kardiyoloji/hematolojiyle geri başlanır',
        rationale:
          'Aktif FVIII/FIX inhibitörü varken kanama riski tromboz riskinin katbekat üzerindedir.',
      },
      {
        drugClass: 'Emisizumab (Seçilmiş / Refrakter AHA’da Off-Label veya Kılavuz Bazlı Profilaksi)',
        action: 'continue',
        actionLabel: 'Kesme — Ancak Standart aPTT’ye Güvenme ve Bypass Gerektiğinde Yalnız rFVIIa Seç (aPCC = TMA ✕!)',
        timing: 'Sığır kromojenik FVIII testiyle gerçek aktivite/inhibitör izlenir',
        rationale:
          'Emisizumab AHA’da kanama nüksünü azaltır ancak aPCC ile birlikte TMA/tromboz riski taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Pozitif FVIII / FIX İnhibitörü (2 Saat Karışım Testi Düzelmeyen İzole Uzun aPTT) — Tüm Elektif Cerrahiler, Biyopsiler, Endoskopik Polipektomiler ve Nöraksiyel Girişimler',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE! İmmünsüpresyonla Tam Remisyon (Bethesda Negatif + Normal FVIII/FIX) Sağlanana Dek Bekle',
      detail:
        'Aktif Edinsel Hemofilide en masum elektif girişim bile durdurulamayan retroperitoneal/hava yolu hematomu ve ölümle sonuçlanabilir.',
    },
    {
      condition: 'Hayatı / Uzvu Tehdit Eden Acil Cerrahi (Bypass Stoğu [rFVIIa / aPCC / rpFVIII] Ameliyathanede Hazır + Hematoloji Başında) veya Tam Remisyon Doğrulanmış Stabil Hasta',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (İnsizyon Öncesi Tam Bypass Yüklemesi · Atravmatik VL · Nöraksiyel / IM / Nazal ✕)',
      detail:
        'Acil vakalarda zaman kaybetmeden bypass yüklemesiyle cerrahi kontrol ve YBÜ takibi uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Ani başlangıçlı dev subkütan ekimozlar, derin kas/iliopsoas ağrısı (femoral sinir basısı!), boğaz/dil tabanı şişliği, hematüri veya postpartum kanama; altta yatan otoimmün hastalık/malignite, mevcut immünsüpresyon (steroid süresi, Siklofosfamid, Rituksimab), önceki bypass yanıtı ve tromboz/KAH öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'PT/INR (normal!), aPTT (uzun!), 37 °C 2 saat inkübasyonlu 1:1 karışım testi, FVIII ve FIX aktivitesi, Bethesda/Nijmegen inhibitör titresi, tam kan + ANC (Siklofosfamid nötropenisi!), trombosit, fibrinojen, D-dimer (bazal DIC!), Lupus Antikoagülanı/vWF dışlaması, böbrek/karaciğer paneli ve kan grubu + geniş ES stoğu.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonu ACİL ve ZORUNLUDUR: 1. basamak bypass ajanı (rFVIIa, aPCC veya rpFVIII) seçilir, yeterli 48–72 saatlik stok ameliyathanede fiziksel olarak doğrulanır, tüm antitrombotikler kesilir ve steroid/sepsis planı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Yalnızca Atravmatik Genel Anestezi: Aktif Edinsel Hemofilide nöraksiyel (spinal/epidural) ve derin periferik sinir blokları KESİN KONTRENDİKEDİR!',
      ],
      monitoringAndAccess: [
        'Bypass Yüklemesi Sonrası US-Rehberli Tek Girişli IV Erişim (Gereksiz Arteriyel/Santral Hat ve Sık NIBP Travmasından Kaçın!): NIBP manşonu ölçüm aralığı olabildiğince seyrek tutulur ve altına yumuşak pamuk/ped konur (cilt/kas hematomu!). Majör acil vakada invaziv arter hattı gerekiyorsa bypass yüklemesi sonrası deneyimli el tarafından US ile tek girişte açılır.',
      ],
      airwayManagement: [
        'Bypass Sonrası Tek Seferde Atravmatik Oral Video Laringoskopi (Kör Nazal & Sert Aspirasyon ✕!): Dil tabanı, tonsiller veya retrofaringeal mukozadaki en ufak travma saatler içinde hava yolunu tıkayan dev hematom oluşturur — iyi kayganlaştırılmış, yarım numara küçük tüp ve nazik VL kullanılır!',
      ],
      inductionAndMaintenance: [
        'İnsizyon Öncesi Tam Bypass Dozu + Düzenli İntraoperatif Tekrar (rFVIIa 2–3 sa / aPCC 8–12 sa) + Stres Doz Steroid: rFVIIa’nın yarı ömrü yalnızca 2–3 saat olduğundan uzun ameliyatlarda saat kurularak intraoperatif zamanında tekrarlanır! İndüksiyonda stres doz IV Hidrokortizon verilir; normotermi (≥ 36,5 °C), pH ≥ 7,35 ve iCa²⁺ ≥ 1,10 korunur.',
      ],
      ventilationFluidPosition: [
        'Yumuşak Jel Pedleme · Basınç Noktası Koruması · MTP Desteği: En hafif mekanik bası dahi derin hematom yarattığından tüm kemik çıkıntılar ve ekstremiteler kalın pedlerle korunur; masif kanamada ES + hemostatik destekle normovolemi sağlanır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Tansiyon Fırlamasız Ekstübasyon & Hava Yolu Şişliği Kontrolü: Ekstübasyon öncesi orofarenks/dil tabanı hematomu nazikçe dışlanır; hipertansiyon ve ıkınma/öksürük Remifentanil/IV Lidokain ile önlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / HDU Yakın Hematom, Kompartman, Tromboz & Sepsis İzlemi: 6–8 saatte bir seri Hb, cerrahi drenler, ekstremite kompartman basıncı, retroperitoneal/boğaz şişliği, D-dimer/fibrinojen (bypass DIC!), EKG/troponin (yaşlıda bypass MI!) ve ateş/ANC izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz ve IM Enjeksiyonsuz IV Multimodal Analjezi: IV/oral Parasetamol ve titre IV PCA opioidler (Fentanil/Morfin/Hidromorfon) kullanılır; NSAİİ, Aspirin ve tüm IM enjeksiyonlar kesinlikle yasaklanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Bypass Devamı (7–14 Gün / Yara İyileşene Dek!) · Sepsis Alarmı & Relaps İzlemi: Cerrahi sonrası yara iyileşene kadar bypass/rpFVIII hematolojiyle sürdürülür; en hafif ateş veya hipotansiyonda immünsüpresyon sepsisi varsayılarak erken geniş spektrumlu IV antibiyotik başlanır. İnhibitör tamamen temizlenip FVIII > %50’ye ulaştığında ancak o zaman antikoagülan/VTE profilaksisi geri değerlendirilir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'acquired-hemophilia-anesthesia-pearls',
      title: 'Edinsel Hemofili Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'Tiede 2020 · ORPHA:599480 · Bypass',
      tone: 'indigo',
      items: [
        '1. “1:1 Karışım Testi Başta Düzeldi, Demek ki İnhibitör Yok” Tuzağı: Anti-FVIII otoantikorları zaman ve sıcaklık bağımlı bağlanır! Kan hemen karıştırılıp ölçülürse aPTT yalancı olarak normalleşebilir — gerçek sonuç yalnızca karışım 37 °C’de 1–2 SAAT İNKÜBE EDİLDİKTEN SONRA yeniden uzadığında yakalanır!',
        '2. “aPTT Hâlâ 95 sn — rFVIIa İşe Yaramıyor, Dozu Katlayalım!” Hatası: rFVIIa ve aPCC intrinsik FVIII eksikliğini doldurmaz, doku faktörü/trombosit yüzeyinden by-pass ederek pıhtı kurar — dolayısıyla hasta tamamen pıhtılaşmışken bile standart aPTT uzun kalmaya devam eder! Doz ayarı aPTT’ye değil, klinik kanamaya ve seri Hb’ye göre yapılır (gereksiz aşırı doz ölümcül MI/inme yapar!).',
        '3. Doğumdan 3 Ay Sonra Gelen Postpartum Kanama = Edinsel Hemofili Düşün!: Postpartum AHA vakalarının çoğu doğum anında değil, doğumdan 1–6 ay sonra ani durmayan uterin/retroperitoneal/ekimoz kanamasıyla başvurur — normal PT + uzun aPTT görüldüğünde rutin “TDP ver, küretaj/histerektomi yap” refleksi hastayı kaybeder; önce bypass ajanı ver!',
        '4. Yaşlı AHA Hastasında Sepsis Kanamadan Daha Çok Öldürür: Kanamayı rFVIIa/aPCC ile durdurduktan sonra yüksek doz Prednizolon + Siklofosfamid verilen 75 yaşındaki hastada hafif bir kateter enfeksiyonu veya pnömoni hızla fatal septik şoka ilerler — gereksiz her kateteri en erken günde çek ve maksimum sterilite uygula!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Edinsel Hemofilide Hayatı Tehdit Eden Kanama · Retrofaringeal Hava Yolu Hematomu veya Bypass Trombozu',
    subtitle: 'İnsan FVIII / TDP ile Vakit Kaybetme → Derhal rFVIIa (90 µg/kg) veya aPCC (50–100 U/kg) veya rpFVIII · Hava Yolunda Erken VL/FOB!',
    triggers: [
      'Aktif AHA/AHB hastasında ani retroperitoneal/GİS/postpartum masif hemoraji, intrakraniyal kanama, kompartman sendromu veya entübasyon/spontan boyun-dil tabanı hematomu',
      '1. basamak bypass ajanına yanıtsız devam eden kanama ya da yüksek doz aPCC/rFVIIa sonrası akut MI/inme/PE/DIC gelişimi',
    ],
    recognition: [
      'HEMORAJİK / HAVA YOLU KRİZİ: Hızla düşen Hb, yaygın dikiş/kateter sızıntısı, bacakta sertlik/femoral paralizi (iliopsoas hematomu!), ses kısıklığı/disfaji/stridor (retrofaringeal hematom!) veya bilinç değişikliği (İKK!).',
      'BYPASS TROMBOZU / DIC: Göğüs ağrısı/ST yükselmesi, fokal nörolojik defisit, ani hipoksemi (PE), yükselen D-dimer + hızla düşen fibrinojen ve trombosit.',
    ],
    immediateSteps: [
      '1. ANINDA 1. BASAMAK BYPASS YÜKLEMESİ (İNSAN FVIII / TDP VERME!): Derhal rFVIIa 90 µg/kg IV (2–3 sa arayla!) VEYA aPCC/FEIBA 50–100 U/kg IV (8–12 sa, maks 200 U/kg/24 sa!) VEYA AHA’da rekombinant domuz FVIII (rpFVIII — Susoctocog alfa 200 U/kg başlangıç, ardından FVIII aktivitesine göre titre!) başlat!',
      '2. İLK AJANA YANITSIZ REFRAKTER KANAMADA: 24 saatte klinik hemostaz sağlanamıyorsa vakit kaybetmeden alternatif bypass ajanına geç (rFVIIa ↔ aPCC veya rpFVIII); kritik yaşam tehlikesinde hematolojiyle acil İMMÜNOADSORPSİYON / PLAZMAFEREZ değerlendir! (Emisizumab varsa aPCC KESİN ✕!).',
      '3. HAVA YOLU HEMATOMU & RESÜSİTASYON: Retrofaringeal/sublingual hematomda bypass bolusu verilir verilmez deneyimli el tarafından erken uyanık FOB veya atravmatik VL ile entübasyon sağla (kör nazal/tekrarlı girişim ✕!); ES + normotermi + iCa²⁺ ≥ 1,10 ve kronik steroidde 100 mg IV Hidrokortizon ekle.',
      '4. BYPASS TROMBOZU / DIC GELİŞİRSE: aPCC/rFVIIa’yı derhal durdur veya hematolojiyle en düşük doza/alternatife çek, TXA’yı kes, seri D-dimer/fibrinojen/troponin/görüntülemeyle YBÜ’de kanama-tromboz dengesini yönet.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Yaşlı/postpartum hastada izole uzun aPTT → 37 °C 2 saat inkübasyonlu 1:1 karışım testi, FVIII/FIX aktivitesi ve Bethesda titresi doğrulandı',
    'Tüm elektif cerrahiler tam remisyon sağlanana dek ertelendi; acil cerrahide 1. basamak bypass stoğu (rFVIIa / aPCC / rpFVIII) ameliyathanede fiziksel hazırlandı',
    'Standart insan FVIII/TDP, nöraksiyel blok, IM enjeksiyon, kör nazal entübasyon, NSAİİ/Aspirin ve aPCC + TXA kombinasyonu kesin yasaklandı',
    'Bypass yüklemesi insizyon, entübasyon ve US-rehberli tek girişli damar yollarından ÖNCE tamamlandı; rFVIIa 2–3 saatte bir tekrarlandı',
    'İmmünsüpresyon (Prednizolon ± Siklofosfamid/Rituksimab) için stres doz IV Hidrokortizon, ANC/sepsis koruması ve bypass trombozu/DIC izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Kontrolsüz Hemorajik Şok & Hemostaz Desteği)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Zor Hava Yolu / CICO Acil Protokolü (Dil Tabanı / Retrofaringeal Hematom Acili)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil',
    },
    {
      label: 'Hemofili A & B (Konjenital vs Edinsel Farkı · Emisizumab & Bypass Karşılaştırması)',
      href: '#arac=comorbidities&sub=hemophilia-a-and-b',
      badge: 'Hematoloji',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Seri Hb İzlemi & Hemostaz Üçlüsü)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (Yüksek Doz Prednizolon Eradikasyonunda Stres Doz Steroid)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (Yaşlı AHA Hastasında Bypass Ajanı Tromboz Riski)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Hidrokortizon Protokolü (İmmünsüpresyon Steroidi Alan AHA Hastasında Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Mukozal Kanamada Dikkat — aPCC/FEIBA ile Birlikte ✕!)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ / Aspirin Yasağında Güvenli Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Tiede A, Collins P, Knoebl P, et al. International recommendations on the diagnosis and treatment of acquired hemophilia A. Haematologica. 2020;105(7):1791–1801.',
      type: 'guideline',
      note: '2 saat inkübasyonlu karışım testi, 1. basamak bypass ajanları (rFVIIa, aPCC/FEIBA, rekombinant domuz FVIII), aPCC 200 U/kg/gün sınırı ve immünsüpresyon/sepsis yönetimi.',
    },
    {
      citation:
        'Knoebl P, Marco P, Baudo F, et al; EACH2 Registry Contributors. Demographic and clinical data in acquired hemophilia A: results from the European Acquired Haemophilia Registry (EACH2). J Thromb Haemost. 2012;10(4):622–631 & Orphanet (ORPHA:599480 Acquired hemophilia A; ORPHA:599485 Acquired hemophilia B).',
      type: 'orphan',
      note: 'Yaşlı ve postpartum AHA klinik kanama paterni (kas/retroperitoneal/hava yolu), bypass trombozu oranları ve immünsüpresyon enfeksiyon mortalitesi.',
    },
    {
      citation:
        'Shima M, Amano K, Ogawa Y, et al; AGEHA Study. A prospective, multicenter, open-label phase III study of emicizumab prophylaxis in patients with acquired hemophilia A. J Thromb Haemost. 2023;21(3):534–545 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'AHA’da Emisizumab köprülemesinin aPTT ve aPCC-TMA uyarıları, perioperatif invaziv/nöraksiyel kontrendikasyonlar ve atravmatik hava yolu yönetimi.',
    },
  ],
};
