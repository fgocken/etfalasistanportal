import { ComorbidityDefinition } from '../../types/comorbidities';

export const perioperativeAnemiaAndPbm: ComorbidityDefinition = {
  id: 'perioperative-anemia-and-pbm',
  name: 'Perioperatif Anemi, Demir Eksikliği, Kronik Hastalık Anemisi & Hasta Kan Yönetimi — PBM (IV Demir · EPO · AABB 2023 · TXA · Cell Saver & Kansız Cerrahi)',
  englishName: 'Perioperative Anemia, Iron Deficiency & Patient Blood Management (PBM)',
  shortCode: 'Anemi & PBM',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'ozel_populasyon'],
  aliases: [
    'Anemia',
    'Anemi',
    'Perioperatif Anemi',
    'Demir Eksikliği Anemisi',
    'Iron Deficiency Anemia',
    'Kronik Hastalık Anemisi',
    'PBM',
    'Patient Blood Management',
    'Hasta Kan Yönetimi',
    'IV Demir',
    'Ferrik Karboksimaltoz',
    'Eritropoietin',
    'EPO',
    'Yehova Şahidi',
    'Kansız Cerrahi',
    'Cell Saver',
    'Transfüzyon Eşiği',
  ],
  tags: [
    {
      label: 'Majör Cerrahide Pre-Op Hedef Hb ≥ 13,0 g/dL (Kadın & Erkek!) · 3–4 Hafta Önce Ferritin / TSAT / CRP Tara!',
      tone: 'rose',
    },
    {
      label: 'Kısıtlayıcı Transfüzyon (AABB 2023): Stabil Hb < 7 · Ortopedi/Kardiyak/KVS Hb < 7,5–8 · AKS/MI (MINT): 9–10 · Tek Ünite Kuralı!',
      tone: 'amber',
    },
    {
      label: 'IV Demir (İnflamasyon/Kısa Sürede Oral ✕!) → FCM’de ↓PO₄³⁻ & Fishbane vs Anafilaksi · EPO’da VTE Riski!',
      tone: 'indigo',
    },
    {
      label: 'PBM 2. Sütun (TXA · Normotermi ≥ 36 °C · iCa²⁺ · Cell Saver · ANH) & Kan Reddeden (Yehova Şahidi) Kişisel Onam!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'AABB 2023 Transfusion · ESAIC 2023 Bleeding/PBM · EACTS/EACTAIC 2024 · MINT 2023 · Muñoz Consensus',
  summary:
    'Cerrahi hastaların %30–40’ında görülen preoperatif anemi (en sık mutlak veya inflamasyona bağlı fonksiyonel demir eksikliği), transfüzyon gereksinimi, ABH, enfeksiyon ve perioperatif mortalite için bağımsız ve düzeltilebilir bir risk faktörüdür. Hasta Kan Yönetimi (PBM) üç sütuna dayanır: (1) elektif majör cerrahiden 3–4 hafta önce ferritin/TSAT/CRP taraması ve IV demir ± EPO ile Hb optimizasyonu (≥ 13 g/dL), (2) intraoperatif TXA, normotermi, Cell Saver/ANH ve mikro-örnekleme ile kan kaybının azaltılması, (3) fizyolojik DO₂ koruması ve AABB 2023 / MINT 2023 kanıtına dayalı kısıtlayıcı tek-ünite transfüzyon eşikleri (kan reddeden hastalarda yazılı bireysel fraksiyon onamı).',
  redFlagBanner: {
    title: 'Perioperatif Anemi ve Hasta Kan Yönetiminde (PBM) 5 Kritik Anestezi Kuralı',
    message:
      '1) Preoperatif anemi (Hb < 13 g/dL) elektif majör cerrahide “normal” kabul edilip transfüzyona bırakılamaz: Kan kaybı > 500 mL beklenen majör elektif cerrahilerde kadın ve erkek ayrımı yapılmaksızın hedef Hb ≥ 13,0 g/dL’dir — ameliyattan 3–4 hafta önce tam kan + Ferritin + TSAT + CRP + B12/folat tara! Ferritin < 30 µg/L (inflamasyon/KBH/KY varsa < 100 µg/L veya TSAT < %20!) saptandığında ve cerrahiye < 4–6 hafta kaldıysa oral demir yerine tek/iki doz IV Demir (Ferrik Karboksimaltoz veya Ferrik Derizomaltoz) uygula! 2) AABB 2023 ve MINT 2023 kanıta dayalı transfüzyon eşikleri (ve aktif kanama istisnası!): Hemodinamik stabil hastada kısıtlayıcı eşik Hb < 7,0 g/dL, ortopedik/kardiyak cerrahi veya kronik stabil KVS hastalığında Hb < 7,5–8,0 g/dL’dir; ancak AKUT MİYOKARD İSKEMİSİ / AKS’de (MINT 2023!) daha liberal hedef (Hb 9–10 g/dL) gözetilir! Aktif masif kanamada Hb henüz düşmemiş görünse bile asla laboratuvar beklemeden klinik/laktat/MTP ile transfüzyon yap; kanamayan hastada ise daima “tek ünite ver → yeniden değerlendir” kuralını uygula! 3) İntraoperatif DO₂ telafisi anestezi altında kırılır (β-bloker / hipotansiyon / hipotermi tuzağı!): Uyanık sağlıklı bireyde anemiye karşı kalp debisi (CO) ve O₂ ekstraksiyonu artar; ancak derin anestezi, β-blokerler, hipovolemi ve hipotermi bu telafiyi bloke ederek kritik Hb eşiğini yükseltir — ağır akut anemide (Hb < 5–6 g/dL veya kan reddi) FiO₂ 1,0 çözünmüş O₂ (0,003 × PaO₂) köprüsü sağlar, normovolemi ve düşük VO₂ (derin analjezi/normotermi/kas gevşemesi!) hayat kurtarır! 4) IV Demir ve EPO güvenlik tuzakları (Hipofosfatemi · Fishbane · Sepsis · VTE): Ferrik Karboksimaltoz (FCM) özellikle tekrarlayan dozlarda FGF-23 aracılı ağır HİPOFOSFATEMİ (kas güçsüzlüğü/solunum yetmezliği!) yapabilir; infüzyon sırasında oluşan hafif kızarma/göğüs sıkışması çoğu kez kendi kendini sınırlayan Fishbane reaksiyonudur (gerçek anafilaksiyle karıştırıp gereksiz adrenalin/antihistaminik yükleme — infüzyonu durdurup yavaş başlat!). Aktif bakteriyemide IV demir verilmez; EPO eklenirken mutlaka IV demir eşlik etmeli ve artan VTE riski için tromboprofilaksi sağlanmalıdır! 5) Kan transfüzyonunu reddeden hasta (Yehova Şahidi / Kansız Cerrahi): Ameliyat öncesi hastayla yalnız, baskısız ortamda hangi kan bileşen ve tekniklerini kabul ettiği TEK TEK yazılı belgelenmelidir (tam kan/ES/TDP/trombosit genellikle reddedilir; Albümin, PCC, Fibrinojen konsantresi, Kriyopresipitat, rFVIIa, kesintisiz devreli Cell Saver ve ANH kişisel karara bağlıdır!). Elektif vaka mutlaka IV demir ± EPO ile optimize edilir ve TXA + normotermi + mikro-örnekleme tavizsiz uygulanır!',
  },
  cockpitHighlights: [
    {
      label: 'PBM 1. Sütun (Pre-Op)',
      value: 'Hb ≥ 13 · Ferritin / TSAT',
      detail: 'Majör cerrahide 3–4 hf önce tara! Ferritin < 30 (CRP↑ ise < 100) veya TSAT < %20 → IV Demir (± EPO + VTE koruması)!',
      tone: 'rose',
    },
    {
      label: 'Transfüzyon Eşikleri (AABB)',
      value: '7 · 7,5–8 (KVS) · 9–10 (AKS)',
      detail: 'Stabil: < 7 · Ortopedi/Kardiyak/KVS: < 7,5–8 · Akut MI (MINT): 9–10! Kanamayan hastada 1 ünite ver → tekrar ölç!',
      tone: 'amber',
    },
    {
      label: 'PBM 2. Sütun (İntra-Op)',
      value: 'TXA · ≥ 36 °C · Cell Saver',
      detail: 'POISE-3 TXA (1 g IV), normotermi (≥ 36 °C), iCa²⁺ ≥ 1,10, pH ≥ 7,30, kapalı/pediatrik tüp mikro-örnekleme!',
      tone: 'indigo',
    },
    {
      label: 'Kritik Anemi & Kansız Cerrahi',
      value: 'FiO₂ 1,0 · Normovolemi · Onam',
      detail: 'Hb < 5–6’da FiO₂ 1,0 çözünmüş O₂ + VO₂ ↓! Yehova Şahidinde fraksiyonlar (PCC/Fibrinojen/Cell Saver) tek tek yazılı!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Mutlak Demir Eksikliği vs İnflamasyon / Kronik Hastalık Anemisi (Hepsidin Mekanizması): Mutlak demir eksikliğinde (kronik GİS/jinekolojik kanama, malabsorpsiyon) depolar tükenmiştir (Ferritin < 30 µg/L, TSAT < %20). Kronik inflamasyon, kanser, KBH, KKY veya majör cerrahi sonrası dönemde ise IL-6 artışı karaciğerden HEPSİDİN salımını fırlatır → hepsidin ferroportin kanallarını yıkarak hem bağırsaktan oral demir emilimini hem de makrofajlardaki depo demirin salımını kilitler (Ferritin normal/yüksek 30–100+ ama TSAT < %20 = fonksiyonel demir eksikliği!). Bu nedenle inflamatuvar anemide oral demir etkisizdir; doğrudan IV demir gerekir.',
    'Oksijen Sunumu (DO₂) ve Anemi Telafisinin Anestezi Altındaki Sınırları: DO₂ = CO × (1,34 × Hb × SaO₂ + 0,003 × PaO₂). Normovolemik anemide kan viskozitesi düştüğü için ard yük azalır, venöz dönüş ve atım hacmi artar (CO ↑), dokular O₂ ekstraksiyon oranını (%25 → %50+) yükseltir ve 2,3-DPG artışıyla Hb-O₂ eğrisi sağa kayar. Ancak genel anestezi, derin volatiller, β-blokerler, KAH/sabit koroner darlık, hipovolemi ve hipotermi bu kardiyak debi telafisini bozar — koroner arter zaten istirahatte maksimal ekstraksiyon yaptığından KAH hastaları akut anemiyi (Hb < 8–9 g/dL) ve taşikardiyi çok kötü tolere eder!',
    'Preoperatif Anemi + Transfüzyonun Çift Zararı: Hem düzeltilmemiş preoperatif anemi hem de allojenik eritrosit transfüzyonu (TRIM immünmodülasyon, enfeksiyon, TRALI/TACO, artmış ABH ve onkolojik nüks) bağımsız morbidite artırıcılarıdır. PBM’nin temel felsefesi transfüzyonu “tedavi” olarak görmek yerine preoperatif eritropoezi güçlendirip intraoperatif kan kaybını en aza indirerek allojenik maruziyeti önlemektir.',
    'Pıhtılaşma Triadı ve İyatrojenik Flebotomi: Hipotermi (< 35,5–36 °C; her 1 °C düşüş pıhtılaşma/trombosit aktivitesini ~%10 azaltır), asidoz (pH < 7,20–7,30) ve hipokalsemi (iCa²⁺ < 1,0–1,1 mmol/L) cerrahi kanamayı dramatik artırır. Ayrıca YBÜ ve cerrahi servislerinde gereksiz tekrarlayan büyük tüp kan alımları (iyatrojenik flebotomi) haftada 1–2 ünite ES’ye eşdeğer kan kaybına yol açar.',
  ],
  severityClassification: {
    title: 'Perioperatif Anemi Şiddeti, Demir Profili ve PBM Müdahale Matrisi',
    rows: [
      {
        stage: 'Profil 1 — Hafif Anemi veya Anemisiz Demir Eksikliği (Hb 11–12,9 g/dL · Ferritin < 30–100 · TSAT < %20)',
        criteria:
          'Majör elektif cerrahi (> 500 mL kan kaybı beklentisi); özellikle kadınlarda düşük bazal eritrosit rezervi.',
        anestheticImplication:
          'CERRAHİDEN 2–4 HAFTA ÖNCE IV DEMİR (FCM / FDI 1.000 mg)! Süre ≥ 6–8 hafta ve CRP normalse gün aşırı oral demir; TXA + kısıtlayıcı transfüzyon planla.',
      },
      {
        stage: 'Profil 2 — Orta Anemi (Hb 8,0–10,9 g/dL · Kronik Hastalık / KBH / Kanser / GİS Kanaması)',
        criteria:
          'Hepsidin yüksekliğiyle fonksiyonel demir eksikliği, kronik böbrek hastalığı veya okült GİS malignitesi olasılığı.',
        anestheticImplication:
          'ELEKTİF MAJÖR CERRAHİYİ OPTİMİZASYON İÇİN 2–4 HAFTA ERTELEMEYİ DEĞERLENDİR! Etiyolojiyi araştır + IV Demir ± EPO (VTE profilaksisi!) + B12/Folat düzelt.',
      },
      {
        stage: 'Profil 3 — Ağır Anemi (Hb < 7,0–8,0 g/dL · Aktif İskemi / Şok / Acil Cerrahi)',
        criteria:
          'Taşikardi, ST depresyonu, yükselen laktat/düşük ScvO₂, ortostaz veya devam eden akut kanama.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Acil vakada AABB/MINT eşiğine göre tek-ünite ES (masif kanamada MTP!), TXA, normotermi, OAB ≥ 65–75 ve FiO₂ yüksek O₂ desteği!',
      },
      {
        stage: 'Profil 4 — Kan Transfüzyonunu Reddeden Hasta (Yehova Şahidi / Kansız Cerrahi Protokolü)',
        criteria:
          'Özerk yetişkin yazılı ret kararı; hemoglobin < 12–13 veya yüksek kanama riskli majör cerrahi.',
        anestheticImplication:
          'YAZILI BİREYSEL FRAKSİYON ONAMI (PCC/Fibrinojen/Cell Saver/ANH)! Pre-op agresif IV Demir + EPO + B12/Folat → Hb ≥ 13–14; intra-op TXA, kesintisiz Cell Saver, mikro-tüp, FiO₂ 1,0!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Majör Elektif Cerrahide 3–4 Hafta Önce Anemi + Demir Paneli Tara ve IV Demirle Optimize Et',
      content:
        'Kan kaybı > 500 mL beklenen her elektif ameliyat öncesi kadın-erkek ayrımı yapmadan Hb < 13,0 g/dL ise mutlaka Ferritin, TSAT, CRP, B12, folat ve kreatinin bak! İnflamasyon/KBH/KY varsa (CRP > 5) Ferritin < 100 µg/L veya TSAT < %20 demir eksikliğini gösterir — ameliyata < 4–6 hafta kaldıysa oral demir yetersizdir; 1.000 mg IV Demir (Ferrik Karboksimaltoz [FCM] veya Ferrik Derizomaltoz [FDI]) uygula (FCM tekrar dozlarda PO₄³⁻ izle!).',
    },
    {
      number: 2,
      title: 'AABB 2023 ve MINT 2023 Transfüzyon Eşikleriyle “Tek Ünite Ver – Yeniden Değerlendir” Kuralını Uygula',
      content:
        'Aktif kanaması olmayan stabil hastada Hb < 7,0 g/dL, ortopedik/kardiyak cerrahi veya kronik KVS hastalığında Hb < 7,5–8,0 g/dL eşik kabul edilir; akut miyokard infarktüsü/aktif koroner iskemide (MINT 2023) ise Hb 9–10 g/dL hedeflenebilir. Kanamayan hastada refleksle 2 ünite isteme — 1 ünite ES (~+1 g/dL Hb) verip kliniği/Hb’yi yeniden değerlendir. Masif aktif kanamada ise Hb değerinin düşmesini ASLA bekleme; klinik şok, laktat ve viskoelastik testle (ROTEM/TEG) erken MTP uygula!',
    },
    {
      number: 3,
      title: 'PBM 2. Sütunu (TXA · Normotermi · iCa²⁺ · Cell Saver · Mikro-Örnekleme) Her Vakada Standartlaştır',
      content:
        'Kanama riski olan tüm majör ortopedik, kardiyak, obstetrik, travma ve non-kardiyak cerrahilerde (POISE-3!) kontrendikasyon yoksa 1 g IV Traneksamik Asit (TXA) uygula. Çekirdek sıcaklığı ≥ 36,0 °C, pH ≥ 7,30 ve iCa²⁺ ≥ 1,10 mmol/L tut; > 500–1.000 mL kan kaybı beklenen vakalarda Cell Saver hazırla; gereksiz antikoagülan/antiagreganları kılavuza göre zamanında kes ve pediatrik/kapalı sistem tüplerle iyatrojenik kan alımını en aza indir!',
    },
    {
      number: 4,
      title: 'Ağır Anemide DO₂/VO₂ Dengesini Koru ve Kan Reddeden Hastada Hukuki-Tıbbi Çerçeveyi Eksiksiz Kur',
      content:
        'Ağır anemide (Hb < 6–7 g/dL) normovolemiyi mutlak koru, β-bloker/derin volatille kompansatuvar CO artışını boğma, taşikardi ve hipotansiyondan kaçın, titreme/ateşi önleyerek VO₂’yi düşür ve akut kritik anemide FiO₂ 1,0 ventilasyonla çözünmüş plazma O₂’sini maksimize et! Kan reddeden (Yehova Şahidi) hastada pre-op hangi fraksiyonların (Albümin, PCC, Fibrinojen, kesintisiz devreli Cell Saver/ANH) kabul edildiğini hastanın kendi imzasıyla ayrı ayrı belgele.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hemoglobin & Oksijen Sunumu (DO₂ / VO₂)',
      direction: 'stable',
      target: 'Pre-Op Hedef Hb ≥ 13 · Stabil Eşik ≥ 7 · KVS ≥ 7,5–8 · AKS (MINT) 9–10 · Ağır Anemide FiO₂ 1,0!',
      rationale:
        'Anestezi CO telafisini azalttığından KAH/yaşlı hastalarda erken miyokard iskemisi gelişir; kritik anemide FiO₂ 1,0 çözünmüş O₂’yi artırır.',
    },
    {
      parameter: 'Hemodinami & İntravasküler Volüm (Normovolemi)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · KAH’ta KH 60–80/dk · Hipovolemi & Aşırı Hemodilüsyon ✕!',
      rationale:
        'Anemik hastada hipovolemi CO telafisini anında çökertir; gereksiz aşırı kristaloid ise Hb’yi daha da dilüe eder (hemodilüsyon!).',
    },
    {
      parameter: 'Hemostaz Üçlüsü & Doku Perfüzyonu',
      direction: 'stable',
      target: 'Isı ≥ 36,0 °C · pH ≥ 7,30 · iCa²⁺ ≥ 1,10 mmol/L · Laktat < 2,0 & ScvO₂ ≥ %70',
      rationale:
        'Hipotermi, asidoz ve hipokalsemi cerrahi kanamayı büyütür; yükselen laktat/ST depresyonu fizyolojik transfüzyon tetikleyicisidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İnflamatuvar / Kısa Süreli Pre-Op Anemide Yalnızca Oral Demire Güvenmek & Aktif Sepsiste IV Demir',
        detail:
          'Hepsidin yüksekliğinde oral demir bağırsaktan emilmez ve cerrahiye yetişmez; aktif bakteriyemide IV demir bakteriyel büyümeyi teorik olarak artırabilir.',
        alternative: 'Enfeksiyon dışı pre-op anemide IV Demir (FCM/FDI); aktif bakteriyemi kontrol altına alındıktan sonra IV demir.',
      },
      {
        agent: 'Ağır Anemide Kontrolsüz Aşırı Kristaloid Yüklemesi (Dilüsyonel Anemi!) & Derin Hipotansiyon / Taşikardi',
        detail:
          'Gereksiz litrelerce kristaloid Hb ve pıhtılaşma faktörlerini hızla seyreltip doku hipoksisi ve kanama yapar.',
        alternative: 'Hedefe yönelik dengeli sıvı, erken Noradrenalin titrasyonu ve kanama kontrolü (TXA / Cell Saver).',
      },
      {
        agent: 'Kanama Riskli Anemik Hastada NSAİİ’ler & Kanamayan Hastada Otomatik “2 Ünite” Transfüzyon Alışkanlığı',
        detail:
          'NSAİİ’ler GİS kanaması ve trombosit disfonksiyonunu artırır; gereksiz 2. ünite ES TACO, enfeksiyon ve mortalite riskini büyütür.',
        alternative: 'Parasetamol/rejyonal analjezi; kanamayan hastada tek-ünite transfüzyon + yeniden Hb/klinik ölçümü.',
      },
    ],
    caution: [
      {
        agent: 'Ferrik Karboksimaltoz — FCM (Hipofosfatemi!) & IV Demir Fishbane Reaksiyonu',
        detail:
          'FCM tekrarlayan dozlarda FGF-23 artışıyla ciddi hipofosfatemi (PO₄³⁻ < 2,0 mg/dL, kas güçsüzlüğü!) yapabilir; Fishbane kızarması gerçek anafilaksi değildir (gereksiz adrenalin/difenhidramin hemodinamiyi bozar!).',
        alternative: 'Tekrar FCM gerekiyorsa PO₄³⁻ izle veya Ferrik Derizomaltoz (FDI) seç; hafif Fishbane’de infüzyonu 15 dk durdurup yarı hızda devam et.',
      },
      {
        agent: 'Eritropoietin (EPO — VTE Riski!) & Yüksek Doz Traneksamik Asit (Nöbet Riski!)',
        detail:
          'EPO kan viskozitesini ve DVT/PE riskini artırır; böbrek yetmezliğinde veya > 50–100 mg/kg yüksek doz TXA GABA-A/glisin blokajıyla postoperatif nöbet tetikleyebilir.',
        alternative: 'EPO ile birlikte mutlaka IV demir + mekanik/farmakolojik VTE profilaksisi; non-kardiyak cerrahide standart 1 g IV TXA (KBH’de doz azalt!).',
      },
    ],
    preferred: [
      {
        agent: 'IV Demir (Ferrik Derizomaltoz / Ferrik Karboksimaltoz) + Traneksamik Asit (1 g IV) + Cell Saver',
        detail:
          'Allojenik transfüzyon ihtiyacını %30–50 oranında azaltan kanıta dayalı PBM çekirdeğidir.',
      },
      {
        agent: 'Kısa Etkili Titre Anestezi (Propofol / Sevofluran + Remifentanil) + Rejyonal Bloklar (VO₂ ↓)',
        detail:
          'Cerrahi stres ve post-op titreme/taşikardiyi önleyerek doku O₂ tüketimini (VO₂) en aza indirir ve hipotansif epidurallerde dikkatle titre edildiğinde kan kaybını azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral / IV Demir, B12, Folat & EPO Tedavisi',
        action: 'continue',
        actionLabel: 'Preoperatif Dönemde Kesintisiz Tamamla · Postoperatif Kanama Sonrası IV Demir Desteğini Sürdür',
        timing: 'Elektif majör cerrahiden 2–4 hafta önce IV demir yüklemesi idealdir (ameliyat gününde bile post-op toparlanmaya katkı sağlar!)',
        rationale:
          'Postoperatif inflamasyon oral demiri haftalarca bloke ettiğinden, cerrahi öncesi veya hemen sonrası IV demir taburculuk Hb’sini anlamlı yükseltir.',
      },
      {
        drugClass: 'Antikoagülanlar (DOAK / Varfarin) & Antiagreganlar (Klopidogrel / Tikagrelor / Aspirin)',
        action: 'individualize',
        actionLabel: 'ESAIC / PAUSE Kılavuzuna Göre Zamanında Kes (Kardiyak Stentte Aspirini Koru!)',
        timing: 'DOAK 24–72 sa (eGFR’ye göre), Klopidogrel/Tikagrelor 5 gün (stent riski değerlendirilerek!)',
        rationale:
          'Gereksiz uzamış antikoagülasyon cerrahi kanamayı ve transfüzyon gereksinimini katlar.',
      },
      {
        drugClass: 'Kronik β-Blokerler (KAH / HT)',
        action: 'continue',
        actionLabel: 'Devam Et · Ancak Akut Kanamada Kalp Hızı Telafisini Maskeleyeceğini Unutma!',
        timing: 'Sabah dozu alınır; intraoperatif akut anemide taşikardi görülmeden ST depresyonu/hipotansiyon gelişebilir',
        rationale:
          'Ani β-bloker kesilmesi rebound iskemi yapar, fakat akut kanamada CO artışını sınırladığından erken Hb/laktat takibi şarttır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Elektif Majör Kanamalı Cerrahide Araştırılmamış veya Düzeltilebilir Anemi (Hb < 11–12 g/dL, Özellikle Hb < 10 g/dL veya Aktif İskemi / Semptomatik Ağır Anemi < 8 g/dL)',
      decision: 'defer',
      decisionLabel: 'Elektif Majör Cerrahiyi 2–4 Hafta Ertele · Etiyoloji + IV Demir (± EPO / B12) ile Optimize Et',
      detail:
        'Kısa erteleme onkolojik/acil olmayan vakalarda allojenik transfüzyonu, ABH’yi ve enfeksiyonu belirgin azaltır.',
    },
    {
      condition: 'Optimize Edilmiş Anemi (Hb ≥ 12–13 g/dL veya PBM Protokolü Tamamlanmış) ya da Acil / Onkolojik Zaman-Kritik Cerrahi (TXA + Cell Saver + Uygun Transfüzyon / Kansız Cerrahi Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (PBM 2. & 3. Sütun · TXA · Normotermi · AABB/MINT Eşiği)',
      detail:
        'Aktif kan koruma önlemleri ve fizyolojik DO₂ izlemiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Anemi Etiyolojisi & Kanama/Transfüzyon Öyküsü: GİS/jinekolojik kanama, kilo kaybı, KBH, KKY, inflamatuvar hastalıklar, beslenme/B12, antikoagülan/antiagregan/NSAİİ kullanımı, önceki transfüzyon reaksiyonları/alloantikorlar, efor dispnesi/anjina (KAH!) ve kan transfüzyonu reddi (Yehova Şahidi!) mutlaka sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (Hb, Hct, MCV, RDW, retikülosit, trombosit), demir paneli (Ferritin, serum demiri, TDBK, TSAT), CRP, B12, folat, kreatinin/eGFR, KCFT, koagülasyon (PT/aPTT/fibrinojen), kan grubu + antikor tarama (Type & Screen!) ve Hb < 10 veya KVS riskli hastada 12-derivasyon EKG.',
      ],
      optimizationAndConsults: [
        'PBM 1. Sütun: Demir eksikliğinde IV Demir (1.000 mg FCM veya FDI), B12/folat eksikliğinde replasman, seçilmiş KBH/ortopedi/kansız cerrahi vakalarında EPO + IV demir (VTE profilaksisiyle!). Transfüzyon reddi varsa cerrah, anesteziyolog ve hasta birlikte imzalı bireysel fraksiyon onam formunu tamamlar.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kan Kaybını ve VO₂’yi Azaltan Dengeli Anestezi / Rejyonal Teknik: Rejyonal/nöraksiyel bloklar sempatik tonusu ve venöz kanamayı azaltarak pelvik/ortopedik cerrahide kan kaybını düşürür (ancak derin hipovolemik anemide kontrollü titre et!). Genel anestezide aşırı volatil depresyonundan kaçınılarak OAB korunur.',
      ],
      monitoringAndAccess: [
        '2 Geniş Periferik IV, Majör Kanamalı Cerrahi veya Ağır Anemide İnvaziv Arteriyel Hat (seri HemoCue/AKG Hb, laktat, iCa²⁺, baz açığı; kapalı sistemle kan israfını önle!), 5-Derivasyon ST-Segment Analizli EKG (anemik iskemi!), Çekirdek Isı Probu ve (masif kanama riskinde) ROTEM/TEG.',
      ],
      airwayManagement: [
        'Standart Hava Yolu + Yüksek O₂ Rezervi: Ağır anemide (Hb < 7–8 g/dL) desatürasyon anında zaten düşük olan arteriyel O₂ içeriği (CaO₂) hızla kritik eşiğe çöker — tam preoksijenasyon (EtO₂ > %85–90) ve apnesiz yumuşak entübasyon şarttır.',
      ],
      inductionAndMaintenance: [
        'TXA + Normotermi + Hemodinamik Denge + Fizyolojik Transfüzyon Tetikleyicileri: İnsizyon öncesi 1 g IV TXA uygulanır. Transfüzyon kararı yalnızca tek bir Hb sayısına değil, eşlik eden ST depresyonu, yükselen laktat (> 2–3 mmol/L), düşen ScvO₂ (< %65–70) ve devam eden kanama hızına göre verilir. Akut ağır anemide (Hb < 5–6 veya kan reddi) FiO₂ 1,0 çözünmüş O₂ desteği sağlar!',
      ],
      ventilationFluidPosition: [
        'Aktif Isıtma (≥ 36,0 °C) · Kontrollü Dengeli Sıvı · Cell Saver / ANH: Zorunlu hava ısıtıcısı + sıvı ısıtıcısı indüksiyondan itibaren çalıştırılır. Dilüsyonel anemiyi önlemek için aşırı kristaloid yüklenmez; > 500–1.000 mL kan kaybında Cell Saver aktive edilir ve cerrahi saha venöz konjesyonunu azaltan pozisyon/PEEP optimizasyonu yapılır.',
      ],
      emergenceAndExtubation: [
        'Titremesiz, Ağrısız ve Normotermik Ekstübasyon: Postoperatif titreme O₂ tüketimini (VO₂) %200–400 artırarak anemik hastada miyokard iskemisi tetikler — normotermi, etkili analjezi ve gerekirse düşük doz Meperidin/Deksmedetomidin/Magnezyum ile titreme derhal durdurulur.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Mikro-Örnekleme, Seri Hb / Laktat / ST İzlemi & Erken Post-Op IV Demir: Ağır anemi (Hb < 7–8), KAH/AKS veya kansız cerrahi hastaları ilk 24–48 saat HDU/YBÜ’de telemetri ve seri Hb/laktatla izlenir; kan alımları pediatrik tüplerle en aza indirilir. Post-op 1–3. günde demir eksikliği/kan kaybı varsa IV Demir (oral değil — hepsidin yüksek!) uygulanır.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & Taşikardi/Titreme Önleyici Multimodal Analjezi: Parasetamol, rejyonal bloklar ve titre opioidlerle ağrı kaynaklı taşikardi/VO₂ artışı önlenir; kanama ve GİS ülser riski nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Transfüzyon Reaksiyonları (TACO / TRALI) & FCM Hipofosfatemi Taraması: ES verildiyse ilk 6–12 saatte dispne/hipokside TACO (diüretik/oturtma!) ve TRALI (destek/bildirim!) taranır; tekrarlayan Ferrik Karboksimaltoz (FCM) alanlarda 1–2. haftada serum fosfat (PO₄³⁻) kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pbm-anesthesia-pearls',
      title: 'Perioperatif Anemi & PBM’de 4 Kritik Ameliyathane İncisi',
      badge: 'PBM · AABB 2023 · ESAIC',
      tone: 'indigo',
      items: [
        '1. “Kadınlarda Hb 12,0 Normaldir” Yanılgısı: Majör kanamalı cerrahide 12,0 g/dL ile giren 55 kg bir kadın hastanın toplam eritrosit kütlesi, 13,5 g/dL ile giren 80 kg bir erkekten çok daha düşüktür — aynı 800 mL kanamayla kadın hasta çok daha hızlı transfüzyon eşiğine düşer; bu nedenle PBM kılavuzları her iki cinsiyette de pre-op Hb ≥ 13,0 g/dL hedefler!',
        '2. Akut Kanamada “Hb 11,5, Kan Gerekmez” Tuzağı: Masif akut kanamada hasta tam kan (hem eritrosit hem plazma) kaybettiği için ilk dakikalarda Hb/Hct sabit kalır; Hb ancak kristaloid verilince veya interstisyel sıvı çekilince düşer — akut şokta Hb’ye değil, kanama hacmine, laktata, baz açığına ve hemodinamiye göre MTP başlat!',
        '3. FiO₂ 1,0 Hayat Kurtaran Köprüdür (Hb 4–5 g/dL / Yehova Şahidi): Normalde çözünmüş O₂ (0,003 × PaO₂) ihmal edilebilir düzeydedir; ancak Hb 4 g/dL’ye indiğinde PaO₂’yi 100’den 500 mmHg’ye çıkarmak çözünmüş O₂’yi 0,3’ten 1,5 mL/dL’ye yükseltir — bu, dokuya sunulan toplam O₂’nin yaklaşık %20–25’ine ve kritik hayatta kalma farkına karşılık gelir!',
        '4. Fishbane Reaksiyonu ≠ Anafilaksi: IV demir infüzyonunun ilk dakikalarında gelişen geçici yüz kızarması, sırt/göğüs sıkışması (hipotansiyon/hışıltı/ürtiker YOKSA!) kompleman aracılı Fishbane reaksiyonudur — infüzyonu 15 dk durdur, belirtiler geçince yarı hızda tamamla; gereksiz IV difenhidramin/adrenalin verme!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Ağır Hemorajik Anemi / Anemik Miyokard İskemisi veya IV Demir Anafilaksisi',
    subtitle: 'Aktif Kanamada Hb Beklemeden MTP + TXA · Kan Reddeden Ağır Anemide FiO₂ 1,0 + VO₂ ↓ + Hemostaz · Gerçek Anafilakside Adrenalin!',
    triggers: [
      'Preoperatif anemi zemininde hızlı cerrahi kanama, dilüsyonel koagülopati veya KAH hastasında akut anemik ST depresyonu (Tip 2 MI)',
      'Kan transfüzyonunu reddeden hastada kritik hemoglobin (< 5–6 g/dL) ve laktik asidoz veya IV demir sırasında gerçek anafilaksi (hipotansiyon + bronkospazm)',
    ],
    recognition: [
      'KRİTİK ANEMİK HİPOKSİ / İSKEMİ: Artan taşikardi, yaygın ST depresyonu (> 1–2 mm), yükselen arteriyel laktat (> 2–4 mmol/L), artan baz açığı, düşen ScvO₂ (< %65) ve refrakter hipotansiyon.',
      'GERÇEK IV DEMİR ANAFİLAKSİSİ (Fishbane’den Farklı!): Yaygın ürtiker/anjiyoödem, şiddetli bronkospazm/stridor ve derin hipotansiyon/şok.',
    ],
    immediateSteps: [
      '1. KANAMA KONTROLÜ + %100 O₂ + TXA + HEMOSTAZ ÜÇLÜSÜ: Cerrahla acil mekanik hemostaz/tamponad sağla; derhal %100 O₂ (FiO₂ 1,0!), 1 g IV TXA (verilmediyse), aktif ısıtma (≥ 36 °C), iCa²⁺ ≥ 1,10 (IV Kalsiyum) ve pH ≥ 7,30 düzeltmesi uygula.',
      '2. TRANSFÜZYON KABUL EDEN HASTADA: Aktif kanamada Hb sonucunu beklemeden MTP (dengeli ES:TDP:Trombosit + ROTEM/TEG rehberliğinde Fibrinojen/PCC!) başlat; kanamayan fakat ST depresyonu/AKS/laktat artışı olan hastada hemen 1 ünite ES verip yeniden değerlendir!',
      '3. KAN REDDEDEN HASTADA (KRİTİK Hb < 5–6 g/dL): Yazılı onama tam sadık kal! FiO₂ 1,0 + derin anestezi/kas gevşemesi/normotermi (VO₂’yi en aza indir!), normovolemiyi koru (aşırı hemodilüsyondan kaçınarak Noradrenalinle OAB ≥ 65–70!), kesintisiz devreli Cell Saver ve hastanın onayladığı faktör konsantrelerini (Fibrinojen, PCC, rFVIIa) + post-op acil yüksek doz IV Demir + EPO uygula!',
      '4. GERÇEK IV DEMİR ANAFİLAKSİSİNDE: İnfüzyonu derhal durdur, %100 O₂ + hızlı kristaloid + IV/IM Adrenalin (anafilaksi algoritması!) uygula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon Protokolünü (MTP) Aç',
  },
  quickChecklist: [
    'Elektif majör cerrahiden 3–4 hafta önce Hb (< 13 g/dL!), Ferritin, TSAT, CRP, B12/folat ve kreatinin tarandı; endikasyon varsa IV Demir (± EPO + VTE koruması) uygulandı',
    'Kan transfüzyonu reddi (Yehova Şahidi) varsa kabul edilen fraksiyonlar (PCC, Fibrinojen, Albümin, kesintisiz Cell Saver/ANH) hastayla tek tek yazılı belgelendi',
    'PBM 2. sütun hazırlandı: 1 g IV TXA, aktif ısıtıcılar (≥ 36 °C), Cell Saver, kapalı/pediatrik örnekleme ve Type & Screen',
    'AABB 2023 / MINT 2023 transfüzyon eşikleri (stabil < 7, KVS/ortopedi/kardiyak < 7,5–8, AKS 9–10) ve tek-ünite kuralı netleştirildi',
    'İntraoperatif ST segment, seri Hb/laktat/iCa²⁺ izlemi ve post-op titreme/NSAİİ önlemi ile gerekirse post-op IV demir planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Aktif Kanama · 1:1:1 · Ölümcül Elmas & ROTEM)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Anafilaksi Acil Protokolü (IV Demir Gerçek Anafilaksi vs Fishbane Ayrımı)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil',
    },
    {
      label: 'Orak Hücreli Anemi — SCD (Özel Transfüzyon Eşikleri · Hb 9–10 · Eksçeynj & Cell Saver ✕)',
      href: '#arac=comorbidities&sub=sickle-cell-disease',
      badge: 'Hematoloji',
    },
    {
      label: 'Talasemiler (β/α Talasemi · TDT Hb ≥ 10 · Kardiyak T2* Demir Yükü & Rh/Kell Kan)',
      href: '#arac=comorbidities&sub=thalassemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemolitik Anemiler — G6PD · CAD · Sıcak AİHA · Sferositoz (Metilen Mavisi ✕ · ≥ 37 °C & En Az Uyumsuz ES)',
      href: '#arac=comorbidities&sub=hemolytic-anemias',
      badge: 'Hematoloji',
    },
    {
      label: 'Paroksismal Noktürnal Hemoglobinüri — PNH (ORPHA:447 · Kompleman Blokajı · Tromboz & Lökodeplete ES)',
      href: '#arac=comorbidities&sub=paroxysmal-nocturnal-hemoglobinuria',
      badge: 'Hematoloji',
    },
    {
      label: 'Megaloblastik Anemi (B12/Folat) & Aplastik Anemi / MDS (N₂O ✕ · Işınlanmış Kan & Trombosit Eşikleri)',
      href: '#arac=comorbidities&sub=megaloblastic-and-aplastic-anemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Methemoglobinemi (Fonksiyonel Anemi · SpO₂ %85 Saturation Gap & Metilen Mavisi)',
      href: '#arac=comorbidities&sub=methemoglobinemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Polisitemi Vera & Eritrositoz (ORPHA:729 · Zıt Flebotomi Eşikleri · AvWS & İzovolemik ANH)',
      href: '#arac=comorbidities&sub=polycythemia-vera-and-erythrocytosis',
      badge: 'Hematoloji',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (MINT 2023 · Anemik Tip 2 MI & Liberal Eşik)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'KVS',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (Demir Eksikliği · IV Demir & TACO Transfüzyon Riski)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'KVS',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (EPO / IV Demir Yönetimi & Üremik Kanama)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Kronik Anemi · Yeniden Dengelenmiş Hemostaz & ROTEM)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Yatak Başı AKG & Laktat Analizi (Hb · Laktat · Baz Açığı · iCa²⁺ Fizyolojik Tetikleyiciler)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (POISE-3 · Kan Koruyucu 1. Basamak Antifibrinolitik)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Dilüsyonel Anemiden Kaçınarak OAB & Koroner Perfüzyon Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (EPO Kullanan Hastada Zorunlu VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Carson JL, Stanworth SJ, Guyatt G, et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA. 2023;330(19):1892–1902 & Carson JL et al; MINT Investigators. Restrictive or Liberal Transfusion Strategy in Myocardial Infarction and Anemia. N Engl J Med. 2023;389(26):2446–2456.',
      type: 'guideline',
      note: 'Kısıtlayıcı transfüzyon eşikleri (stabil Hb < 7, ortopedik/kardiyak/KVS Hb < 7,5–8), tek-ünite kuralı ve akut MI hastalarında liberal strateji (MINT) bulguları.',
    },
    {
      citation:
        'Kietaibl S, Ahmed A, Afshari A, et al. Management of severe peri-operative bleeding: Guidelines from the European Society of Anaesthesiology and Intensive Care (Second update 2022). Eur J Anaesthesiol. 2023;40(4):226–304 & Casselman FP et al; EACTS/EACTAIC 2024 Patient Blood Management Guidelines.',
      type: 'guideline',
      note: 'Üç sütunlu PBM, preoperatif demir/EPO optimizasyonu, POISE-3 TXA kanıtı, Cell Saver, normotermi ve viskoelastik hemostaz entegrasyonu.',
    },
    {
      citation:
        'Muñoz M, Acheson AG, Auerbach M, et al. International consensus statement on the peri-operative management of anaemia and iron deficiency. Anaesthesia. 2017;72(2):233–247 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Anemia & Bloodless Surgery.',
      type: 'guideline',
      note: 'Kadın ve erkekte majör cerrahi öncesi Hb ≥ 13,0 g/dL hedefi, ferritin/TSAT/CRP algoritması, FCM hipofosfatemisi, Fishbane reaksiyonu ve Yehova Şahidi kansız cerrahi yönetimi.',
    },
  ],
};
