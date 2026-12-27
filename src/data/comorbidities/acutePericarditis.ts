import { ComorbidityDefinition } from '../../types/comorbidities';

export const acutePericarditis: ComorbidityDefinition = {
  id: 'acute-pericarditis',
  name: 'Akut Perikardit (İdiyopatik, Rekürren, Üremik, Dressler & Miyoperikardit)',
  englishName:
    'Acute Pericarditis (Idiopathic/Viral, Recurrent, Uremic, Post-Cardiac Injury/Dressler & Myopericarditis) — ESC Diagnostic Criteria, STEMI Differentiation, High-Risk Triage, Colchicine/NSAID/Steroid/IL-1 Management & Anticoagulation Hemopericardium Trap',
  shortCode: 'Akut Perikardit',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik', 'renal_elektrolit'],
  isOrphan: false,
  aliases: [
    'Akut Perikardit',
    'Acute Pericarditis',
    'Rekürren Perikardit',
    'Recurrent Pericarditis',
    'Miyoperikardit',
    'Perimiyokardit',
    'Myopericarditis',
    'Dressler Sendromu',
    'Dressler Syndrome',
    'Post-Perikardiyotomi Sendromu',
    'Post-Cardiac Injury Syndrome',
    'PCIS',
    'Üremik Perikardit',
    'Uremic Pericarditis',
    'Perikardiyal Frotman',
    'Spodick İşareti',
    'Yaygın ST Elevasyonu',
    'PR Depresyonu',
    'Kolşisin',
    'Anakinra',
    'Rilonacept',
    'Hemoperikardiyum',
  ],
  tags: [
    { label: 'Troponin ↑ = Miyoperikardit! Elektif Cerrahiyi 3–6 Ay ERTELE (Ani VT/VF & Şok Riski!)', tone: 'rose' },
    { label: 'STEMI & Tip A Diseksiyonu Dışla! · Antikoagülasyon = Hemoperikardiyum / Tamponad Tuzağı!', tone: 'amber' },
    { label: 'İndüksiyon Öncesi Yatak Başı TTE Şart (Gizli Efüzyon → Tamponad?) · Kolşisin Devam!', tone: 'indigo' },
    { label: 'Post-Mİ’de NSAİİ ✕ (Yalnızca Aspirin!) · Üremik’te Heparinsiz Diyaliz · ESC Perikardit', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardit & Miyokardit Kılavuzları (2015 / 2025) · ICAP & CORP-2 (Kolşisin) · AIRTRIP / RHAPSODY (IL-1) · Stoelting’s 8e',
  summary:
    'Akut Perikardit, perikard yapraklarının akut inflamatuvar sendromudur (idiyopatik/viral %80–85; bunun dışında tüberküloz/pürülan enfeksiyon, post-kardiyak hasar / Dressler sendromu, üremi, otoimmün hastalık veya malignite). Tamponad ve konstriktif perikardit gibi mekanik sıkıştırma tablolarından farklı olarak, Akut Perikarditte perioperatif anestezi güvenliğini belirleyen beş kritik karar noktası vardır: (1) EKG’deki yaygın konkav ST elevasyonu ve PR depresyonunu mutlaka akut STEMI ve Tip A aort diseksiyonundan ayırt etmek; (2) Troponin yüksekliği veya yeni LV duvar hareket kusuru ile seyreden Miyoperikardit/Perimiyokardit varlığını taramak (miyokardit bileşeni varsa elektif cerrahi ani VT/VF ve şok riski nedeniyle en az 3–6 ay MUTLAK ertelenir!); (3) Ameliyat öncesi yatak başı TTE ile hızla büyüyebilen perikardiyal efüzyon veya gizli (subklinik) tamponad gelişimini dışlamak (efüzyon/bası varsa protokol derhal Kardiyak Tamponad yönetimine döner!); (4) Antikoagülan ve trombolitiklerin hemoperikardiyum ile ani tamponad tetikleyebileceğini bilmek; (5) Hastanın antiinflamatuvar tedavisini (Kolşisin devam + CYP3A4/KBH toksisite kontrolü, post-Mİ perikarditte NSAİİ yasağı / Aspirin zorunluluğu, üremik perikarditte heparinsiz yoğun diyaliz, kronik steroidde stres doz Hidrokortizon) perioperatif sürece güvenle entegre etmektir.',
  redFlagBanner: {
    title: 'AKUT PERİKARDİT 5 MUTLAK GÜVENLİK KURALI — MİYOPERİKARDİT, STEMI AYRIMI, GİZLİ TAMPONAD, HEMOPERİKARDİYUM VE POST-Mİ NSAİİ YASAĞI',
    message:
      '1) TROPONİN YÜKSEKLİĞİ VEYA YENİ LV DİSFONKSİYONU = MİYOPERİKARDİT / PERİMİYOKARDİT! ELEKTİF CERRAHİ EN AZ 3–6 AY MUTLAK ERTELENİR (İNDÜKSİYONDA ANİ VT/VF VE FULMİNAN KARDİYOJENİK ŞOK RİSKİ!). 2) HER AKUT PERİKARDİT HASTASINDA ACİL CERRAHİ ÖNCESİ YATAK BAŞI EKO (TTE) YAP — HIZLA BÜYÜYEN EFÜZYON GİZLİ TAMPONADA DÖNMÜŞ OLABİLİR (BÜYÜK EFÜZYON / RA-RV BASISI VARSA PROPOFOL & PPV YASAK → TAMPONAD PROTOKOLÜ!). 3) YAYGIN ST ELEVASYONUNU KÖRLEMESİNE PERİKARDİT SANIP STEMI’Yİ VEYA TİP A DİSEKSİYONU ATLAMA; TERSİNE PERİKARDİTE YANLIŞLIKLA TROMBOLİTİK / AGRESİF ANTİKOAGÜLAN VERMEK ÖLÜMCÜL HEMOPERİKARDİYUM VE TAMPONAD YAPAR! 4) POST-Mİ (DRESSLER / ERKEN POST-Mİ) PERİKARDİTTE İBUPROFEN/KETOROLAK GİBİ NSAİİ’LER VE ERKEN STEROİD Mİ SKAR İYİLEŞMESİNİ BOZUP SERBEST DUVAR RÜPTÜRÜ YAPAR — YALNIZCA YÜKSEK DOZ ASPİRİN + KOLŞİSİN! 5) ÜREMİK PERİKARDİTTE TİPİK ST ELEVASYONU ÇOĞUNLUKLA YOKTUR VE TEDAVİSİ NSAİİ DEĞİL HEPARİNSİZ YOĞUN HEMODİYALİZDİR!',
  },
  cockpitHighlights: [
    {
      label: 'Miyoperikardit Tarama',
      value: 'Troponin ↑ → 3–6 Ay ERTELE!',
      detail: 'Troponin ↑ veya yeni LVEF düşüşü = miyokard tutulumu → ani VT/VF ve indüksiyon şoku riski! KMR/EKO normale dönmeden elektif ✕.',
      tone: 'rose',
    },
    {
      label: 'Pre-Op Yatak Başı TTE',
      value: 'Efüzyon > 10–20 mm? Bası?',
      detail: 'Akut perikardit saatler içinde tamponada ilerleyebilir! RA/RV basısı varsa derhal "Dolu-Hızlı-Sıkı" + Ketamin protokolüne geç.',
      tone: 'amber',
    },
    {
      label: 'Antikoagülasyon Tuzağı',
      value: 'Hemoperikardiyum Riski!',
      detail: 'Heparin/DOAK/trombolitik perikard içine kanatıp tamponad yapar! Üremik, malign ve efüzyonlu olguda tam antikoagülasyondan kaçın.',
      tone: 'indigo',
    },
    {
      label: 'İlaç & Etiyoloji Kuralı',
      value: 'Kolşisin Devam · Post-Mİ Aspirin',
      detail: 'Post-Mİ’de NSAİİ ✕ (rüptür!). Kronik steroidde stres doz Hidrokortizon. Kolşisin + Klaritromisin/Amiodaron/KBH toksisite!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ESC Tanı Kriterleri (4 Klinik Kriterden En Az 2’si + İnflamasyon Görüntülemesi): (1) Keskin, plöritik, sırtüstü ve derin inspiryumda şiddetlenip öne eğilmekle azalan göğüs ağrısı (trapezius sırtına yayılım frenik sinir irritasyonuyla çok spesifiktir); (2) Perikardiyal sürtünme sesi (frotman — üç fazlı, gelip geçici); (3) EKG’de yaygın (tek bir koroner alana uymayan) yukarı bakan konkav ST elevasyonu ve PR segment depresyonu (aVR’de PR elevasyonu + ST depresyonu); (4) Yeni gelişen veya artan perikardiyal efüzyon. Yüksek CRP/ESH ve Kardiyak MR’da (KMR) geç gadolinyum tutulumu (LGE) tanıyı doğrular ve aktif inflamasyonun süresini gösterir.',
    'EKG Evreleri ve STEMI / Erken Repolarizasyon Ayrımı: Evre I (ilk günler): yaygın konkav ST elevasyonu + PR depresyonu + Spodick işareti (TP segmentinde aşağı eğim); Evre II: ST izoelektrik hatta döner, T düzleşir; Evre III: yaygın T negatifliği; Evre IV: normalleşme. STEMI’den 4 net farkı: (1) aVR/V1 dışında resiprokal ST depresyonu YOKTUR, (2) ST yükselmesi kubbe/konveks değil konkav/eyer şeklindedir, (3) Patolojik Q dalgası oluşmaz, (4) V6’da ST/T yükseklik oranı > 0,25 olması benign erken repolarizasyondan ayırır (ancak şüphede mutlaka acil EKO/koroner anjiyografi ile STEMI dışlanır!).',
    'Miyoperikardit & Perimiyokardit Spektrumu: Visseral perikard ile subepikardiyal miyokard komşudur. Perikardit bulgularına Troponin yüksekliği eşlik edip LV sistolik fonksiyonu normalse "miyoperikardit"; yeni bölgesel/global LV disfonksiyonu (LVEF düşüşü) eşlik ediyorsa "perimiyokardit" adını alır. İnflamasyonlu miyokard genel anestezi ajanlarının miyokard depresyonuna, katekolamin deşarjına ve hipoksiye karşı aşırı hassastır → ani polimorfik VT/VF ve kardiyojenik şok gelişebilir.',
    'Üremik ve Diyaliz İlişkili Perikardit Farkı: İleri KBH’de (BUN genellikle > 60 mg/dL) toksin birikimi fibrinohemorajik perikardit yapar. Epikardiyal inflamasyon minimal olduğundan klasik yaygın ST elevasyonu hastaların > %80’inde GÖRÜLMEZ! Ayrıca üremik trombosit disfonksiyonu nedeniyle perikard içi kanama ve ani tamponad riski son derece yüksektir — tedavisi NSAİİ/steroid değil, heparinsiz yoğun hemodiyalizdir.',
    'Post-Kardiyak Hasar Sendromu (PCIS / Dressler Sendromu): Miyokart enfarktüsü, kalp cerrahisi, kateter ablasyonu veya kalp pili implantasyonu sonrası 2–6 hafta içinde gelişen otoimmün perikardit + plevral efüzyon + ateş + yüksek CRP tablosudur. Erken post-Mİ dönemde NSAİİ (İbuprofen/İndometazin) ve kortikosteroid kullanımı enfarkt skarını inceltip ventriküler serbest duvar rüptürü ve anevrizma riskini artırdığından KESİNLİKLE yüksek doz Aspirin + Kolşisin tercih edilir.',
  ],
  severityClassification: {
    title: 'ESC Yüksek Risk Triyajı & Klinik Fenotiplere Göre Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Düşük Riskli Komplike Olmayan Akut İdiyopatik/Viral Perikardit',
        criteria:
          'Ateş ≤ 38 °C, akut başlangıç, efüzyon yok veya hafif (< 10 mm), Troponin negatif, normal LVEF, antikoagülan yok, NSAİİ + Kolşisin’e 1 haftada tam yanıt.',
        anestheticImplication:
          'Aktif ağrılı/yüksek CRP fazında elektif cerrahiyi 2–4 hafta ertele (CRP normal + ağrısız + EKO stabil olunca devam). Acil cerrahi gerekiyorsa pre-op TTE ile tamponadı dışla, Kolşisin’e devam et, multimodal analjezi + normal hemodinami ile yönet.',
      },
      {
        stage: 'Yüksek Riskli Akut Perikardit (ESC Kötü Prognoz Kriterli · Hastaneye Yatış)',
        criteria:
          'Majör (ateş > 38 °C, subakut başlangıç, büyük efüzyon > 20 mm, tamponad bulgusu, 1 haftada NSAİİ yanıtsızlığı) veya Minör (immünsüpresyon, travma, oral antikoagülan kullanımı).',
        anestheticImplication:
          'Elektif cerrahi ERTELENİR! Etiyolojik araştırma (tüberküloz, pürülan, malignite, otoimmün) şarttır. Acil cerrahi gerekiyorsa indüksiyon öncesi TTE + arter hattı + efüzyon basısı varsa doğrudan Kardiyak Tamponad protokolü uygulanır.',
      },
      {
        stage: 'Miyoperikardit / Perimiyokardit (Troponin Pozitif ± Yeni LV Disfonksiyonu)',
        criteria:
          'Perikardit kriterleri + yüksek hs-cTn ± EKO’da yeni duvar hareket kusuru / düşük LVEF veya KMR’de miyokardiyal ödem/LGE.',
        anestheticImplication:
          'ELEKTİF CERRAHİ EN AZ 3–6 AY MUTLAK ERTELENİR! Acil hayat kurtarıcı cerrahide: yüksek ani VT/VF + kardiyojenik şok riski → defibrilatör pedleri yapışık, arter hattı, kardiyostabil indüksiyon (Etomidat), düşük katekolamin yükü ve post-op YBÜ/telemetri zorunlu!',
      },
      {
        stage: 'Özel Etiyolojiler: Üremik · Post-Mİ (Dressler) · Pürülan / Tüberküloz / Malign',
        criteria:
          'Üremik: KBH/diyaliz + ST elevasyonsuz hemorajik risk · Post-Mİ: 2–6 hf sonra PCIS · Pürülan/TB/Malign: yüksek ateş, hızlı tamponad ve %20–40 konstriksiyon riski.',
        anestheticImplication:
          'Üremik: acil heparinsiz hemodiyaliz + koagülasyon/desmopressin hazırlığı! Post-Mİ: NSAİİ ✕, Aspirin + Kolşisin! Pürülan/TB/Malign: acil perikardiyosentez/cerrahi pencere ("prep & drape awake" + Tamponad protokolü).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Akut Perikardit Hastasında Önce Troponin + Yatak Başı TTE Gör (Miyoperikardit & Gizli Tamponad!)',
      content:
        'Akut perikarditte iki ölümcül sürpriz ameliyathanede indüksiyon sırasında yakalanır: (1) Gözden kaçmış miyokard tutulumu (Troponin ↑ / düşük LVEF → ani VT/VF ve şok) ve (2) Saatler içinde büyüyüp subklinik tamponada ilerlemiş perikardiyal efüzyon! Pre-op TTE’de > 10–15 mm efüzyon veya RA/RV basısı varsa genel anestezi stratejisi derhal Kardiyak Tamponad protokolüne ("Dolu-Hızlı-Sıkı", spontan solunum, Ketamin) geçirilir.',
    },
    {
      number: 2,
      title: 'EKG’de Yaygın ST Elevasyonu: STEMI ve Tip A Aort Diseksiyonunu Dışlamadan Karar Verme',
      content:
        'Yaygın konkav ST elevasyonu + PR depresyonu + aVR PR elevasyonu perikarditi destekler; ancak bölgesel ST elevasyonu, resiprokal depresyon, yeni duvar hareket kusuru veya göğüs-sırt yırtıcı ağrısı varsa önce akut STEMI ve Tip A aort diseksiyonu dışlanmalıdır. Öte yandan kesin akut perikarditte yanlışlıkla trombolitik veya agresif antikoagülan uygulanması perikard içine masif kanamaya (hemoperikardiyum → fatal tamponad) yol açar!',
    },
    {
      number: 3,
      title: 'Elektif Cerrahi Zamanlaması: Komplike Olmayanda 2–4 Hafta, Miyoperikarditte 3–6 Ay Erteleme',
      content:
        'Aktif göğüs ağrısı, yüksek CRP/ESH veya büyüyen efüzyonu olan hastada elektif cerrahi ertelenir. İdiyopatik/viral komplike olmayan vakada CRP normale dönüp semptomlar ve efüzyon stabilize olduktan sonra (genellikle 2–4 hafta) cerrahi güvenle yapılabilir. Miyoperikardit/perimiyokarditte ise miyokard inflamasyonu tamamen sönmeden (en az 3–6 ay, normal Troponin/EKO/KMR) elektif cerrahi KESİNLİKLE yapılmaz.',
    },
    {
      number: 4,
      title: 'Antikoagülasyon & Nöroaksiyel Blok Güvenliği (Hemoperikardiyum + ASRA Kuralları)',
      content:
        'Akut perikardit (özellikle üremik, malign, travmatik veya orta-büyük efüzyonlu) tam doz antikoagülasyon (Heparin/DMAH/Warfarin/DOAK) için rölatif kontrendikasyondur — zorunlu endikasyon (mekanik kapak, akut PE) yoksa başlanmaz veya yakın EKO kontrolüyle dikkatle yönetilir. Yüksek doz Aspirin veya NSAİİ alan hastada nöroaksiyel blok öncesi eşlik eden diğer antitrombotikler (P2Y₁₂/antikoagülan) ve üremik trombosit disfonksiyonu ASRA kurallarına göre mutlaka kontrol edilir.',
    },
    {
      number: 5,
      title: 'Kolşisin’i Kesme ama CYP3A4 / KBH Toksisitesine ve NMB Duyarlılığına Dikkat Et!',
      content:
        'Kolşisin (ICAP ve CORP-2 çalışmalarında nüksü yarıya indiren 1. basamak ajan) ameliyat sabahı kesilmez (kesilmesi rebound rekürren perikardit alevlenmesine yol açar). Ancak Amiodaron, Klaritromisin, Diltiazem, Verapamil veya Siklosporin ile birlikte kullanımında ve eGFR < 30 mL/dk’da ağır rabdomiyoliz, miyopati ve pansitopeni gelişir! Kronik Kolşisin kullanan hastada subklinik miyopati nedeniyle nöromusküler blokerler kantitatif TOF ile titre edilir.',
    },
    {
      number: 6,
      title: 'Etiyolojiye Göre İlaç Tuzağı: Post-Mİ’de NSAİİ Yasak, Üremik’te Heparinsiz Diyaliz, Steroidde Stres Doz!',
      content:
        'Post-Mİ / erken Dressler perikarditinde İbuprofen/Ketorolak gibi NSAİİ’ler ve erken kortikosteroidler enfarkt skar iyileşmesini bozup serbest duvar rüptürünü artırdığından YASAKTIR (yalnızca Yüksek Doz Aspirin + Kolşisin + PPI!). Üremik perikardit NSAİİ/steroid ile değil heparinsiz yoğun hemodiyalizle düzelir. Rekürren/otoimmün perikardit için kronik kortikosteroid (> 5 mg/gün Prednizon, > 3 hafta) kullanan hastaya perioperatif HPA aksı için stres doz IV Hidrokortizon verilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Perikardiyal Efüzyon & Preload (Efüzyonlu Olguda)',
      direction: 'stable',
      target: 'Övolemi (Orta-büyük efüzyon varsa hafif yüksek preload — hipovolemiden kesin kaçın!)',
      rationale: 'Efüzyonlu perikard kesesinde hipovolemi veya venodilatasyon (Propofol/spinal) gizli tamponadı aniden aşikar şoka çevirir.',
    },
    {
      parameter: 'Kalp Hızı & Sempatik Tonus',
      direction: 'avoid_swing',
      target: 'Tamponadsız / miyoperikarditte 60–85/dk (aşırı taşikardiden kaçın!) · Efüzyon basısı varsa 80–100/dk koru!',
      rationale: 'Tamponadsız akut perikardit/miyoperikarditte ağrı kaynaklı şiddetli taşikardi miyokard O₂ ihtiyacını ve aritmiyi artırır; ancak tamponad fizyolojisi gelişmişse kalp hızı kardiyak debiyi koruyan tek mekanizmadır (hedefi pre-op TTE belirler!).',
    },
    {
      parameter: 'Sistemik Kan Basıncı (MAP)',
      direction: 'stable',
      target: 'Bazalin ± %15’i (MAP ≥ 65–70 mmHg)',
      rationale: 'Özellikle miyoperikardit veya subklinik efüzyon basısında ani hipotansiyon koroner perfüzyonu bozarak ventriküler aritmi veya kollaps tetikler.',
    },
    {
      parameter: 'İntratorasik Basınç (Ventilasyon)',
      direction: 'down',
      target: 'Düşük-normal PEEP (≤ 5 cmH₂O; belirgin efüzyon varsa PEEP 0–3 cmH₂O) · Düşük Pplato',
      rationale: 'Yüksek PEEP ve pozitif basınçlı ventilasyon belirgin efüzyon varlığında venöz dönüşü azaltarak gizli tamponadı açığa çıkarır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Non-Aspirin NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak, İndometazin) — Post-Mİ / Dressler Perikarditinde!',
        detail: 'Miyokart enfarktüsü sonrası ilk haftalarda/aylarda NSAİİ kullanımı enfarkt skar iyileşmesini bozar, skar incelmesine ve ölümcül sol ventrikül serbest duvar rüptürüne yol açar.',
        alternative: 'Post-Mİ perikarditte Yüksek Doz Aspirin (750–1000 mg 3×1) + Kolşisin + PPI; analjezide Parasetamol + rejyonal blok',
      },
      {
        agent: 'Trombolitikler & Endikasyonsuz Tam Doz Antikoagülasyon (Heparin, DMAH, Warfarin, DOAK)',
        detail: 'İnflamasyonlu vaskülarize perikard içine masif kanamaya (hemoperikardiyum) ve ani ölümcül kardiyak tamponada yol açar — özellikle üremik, malign, travmatik ve orta-büyük efüzyonlu perikarditte yüksek risklidir.',
        alternative: 'Kesin zorunlu endikasyon (mekanik kapak, akut PE) yoksa tam antikoagülasyondan kaçın; üremik perikarditte heparinsiz hemodiyaliz uygula',
      },
      {
        agent: 'Erken / 1. Basamak Yüksek Doz Kortikosteroid (Komplike Olmayan İdiyopatik/Viral Perikarditte)',
        detail: 'Virüs replikasyonunu uzatır ve kronik rekürren perikardit gelişme riskini anlamlı biçimde artırır (COPE/ICAP verileri); ayrıca enfeksiyonlu/tüberküloz perikarditi maskeler.',
        alternative: '1. basamak: NSAİİ + Kolşisin (+ PPI). Steroid yalnızca NSAİİ/Kolşisin kontrendike/yanıtsızsa veya otoimmün/gebelik > 20. hf gibi özel durumlarda düşük doz (0,2–0,5 mg/kg) kullanılır',
      },
      {
        agent: 'Güçlü CYP3A4 / P-gp İnhibitörleri (Klaritromisin, Ketokonazol, Siklosporin, yüksek doz Amiodaron/Verapamil) — Kolşisin Altındaki Hastada!',
        detail: 'Kolşisin plazma düzeyini 3–10 kat artırarak ölümcül akut rabdomiyoliz, nöromiyopati, kemik iliği baskılanması ve çoklu organ yetmezliği tetikler (özellikle KBH’de!).',
        alternative: 'Makrolid gerekiyorsa Azitromisin; aritmi kontrolünde etkileşimsiz ajanlar + KBH’de Kolşisin doz azaltımı (0,5 mg gün aşırı veya kes)',
      },
      {
        agent: 'Yüksek Doz Sempatomimetikler & Yüksek Doz Propofol Bolusu (Miyoperikardit veya Belirgin Efüzyon Varlığında)',
        detail: 'Miyoperikarditte katekolaminler inflamasyonlu miyokartta ölümcül VT/VF tetikler; belirgin efüzyonda bolus Propofol veya yüksek spinal ani tamponad kollapsı yapar.',
        alternative: 'Etomidat veya düşük doz Ketamin/Fentanil; vazopresör gerekirse dikkatle titre düşük doz Noradrenalin',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz NSAİİ (İbuprofen 600 mg 3×1 / İndometazin) — Perioperatif Kanama & ABH Riski',
        detail: 'İdiyopatik perikarditte 1. basamak tedavidir ancak majör cerrahide cerrahi kanama, peptik ülser ve özellikle hipovolemik/yaşlı/KBH hastada akut böbrek hasarı (ABH) riskini artırır.',
        alternative: 'Mutlaka PPI (Pantoprazol) mide koruması ekle; majör kanama riskli cerrahide geçici ara verip Parasetamol/rejyonal analjezi + Kolşisin’i sürdür',
      },
      {
        agent: 'Nöromusküler Blokerler (Kolşisin Kullanan Hastada)',
        detail: 'Uzun süreli Kolşisin (özellikle KBH veya statin eşliğinde) subklinik proksimal miyopati ve uzamış nöromusküler blok yapabilir.',
        alternative: 'Rokuronyum + zorunlu kantitatif TOF monitörizasyonu + Sugammadeks ile tam derlenme (TOFR ≥ 0,95)',
      },
      {
        agent: 'Kortikosteroidler (Rekürren / Otoimmün Perikardit Nedeniyle Kronik Kullanım)',
        detail: 'HPA aks baskılanması (perioperatif adrenal kriz riski!), hiperglisemi, yara iyileşmesinde gecikme ve gastrointestinal kanama.',
        alternative: 'Son 3–12 ayda > 5 mg/gün Prednizon (> 3 hafta) kullanan hastada cerrahi strese göre IV Hidrokortizon 50–100 mg stres dozu uygula',
      },
      {
        agent: 'IL-1 İnhibitörleri (Anakinra / Rilonacept — Rekürren Kolşisin-Dirençli Perikardit)',
        detail: 'Biyolojik immünmodülasyon nedeniyle perioperatif cerrahi alan enfeksiyonu riski hafif artabilir; ancak ani kesilmesi şiddetli rebound perikardit alevlenmesi yapabilir.',
        alternative: 'Kardiyoloji/romatoloji ile bireyselleştir (Anakinra t½ ~4–6 sa olduğu için kısa geçici ara mümkün; Rilonacept uzun yarı ömürlüdür → enfeksiyon izlemi sıkılaştırılır)',
      },
    ],
    preferred: [
      {
        agent: 'Kolşisin (0,5 mg 1×1 [< 70 kg] veya 2×1 [≥ 70 kg] — Kronik Devam)',
        detail: 'İdiyopatik (3 ay) ve rekürren (6+ ay) perikarditte nüksü %50 azaltan temel ilaçtır; trombosit fonksiyonunu ve kanamayı bozmaz, ameliyat sabahı güvenle devam edilir (KBH/CYP3A4 kontrolüyle).',
      },
      {
        agent: 'Parasetamol + Rejyonal / Fasyal Plan Blokları (ESP, PECS, TAP, Periferik Bloklar)',
        detail: 'Plöritik/cerrahi ağrıyı ve katekolamin deşarjını NSAİİ kanama riski veya miyokard depresyonu yaratmadan güvenle kontrol eder.',
      },
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) veya Ketamin (0,5–1 mg/kg — Belirgin Efüzyon Varsa)',
        detail: 'Kardiyovasküler stabiliteyi korur; özellikle pre-op TTE’de belirgin efüzyon saptanan acil vakalarda Ketamin spontan solunumu ve sempatik tonusu koruyarak gizli tamponadı yönetir.',
      },
      {
        agent: 'Pantoprazol (IV/PO Mide Koruması — Yüksek Doz NSAİİ / Aspirin / Steroid Altında)',
        detail: 'Perioperatif stres ülseri ve üst GİS kanamasını önlemek için yüksek doz antiinflamatuvar alan tüm perikardit hastalarında zorunludur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kolşisin (0,5 mg 1×1 veya 2×1)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Kesilmeden devam (eGFR < 30 mL/dk veya CYP3A4 inhibitörü eklenirse doz azalt/danış)',
        rationale: 'Trombosit fonksiyonunu etkilemez; kesilmesi şiddetli rebound perikardit alevlenmesine yol açar.',
      },
      {
        drugClass: 'Yüksek Doz Aspirin (Post-Mİ / Dressler) veya NSAİİ (İbuprofen / İndometazin)',
        action: 'individualize',
        actionLabel: 'CERRAHİ KANAMA & ABH RİSKİNE GÖRE AYARLA',
        timing: 'Düşük kanama riskli vakada devam; yüksek kanama riskli/intrakraniyal/omurga cerrahisinde cerrah + kardiyolojiyle 3–5 gün (İbuprofen 24–48 sa) ara',
        rationale: 'Antiinflamatuvar koruma ile perioperatif kanama/ABH dengesi cerrahi türe göre kurulur; mutlaka PPI ile birlikte yönetilir.',
      },
      {
        drugClass: 'Kortikosteroidler (Prednizon / Metilprednizolon — 2. Basamak Rekürren Perikardit)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ HİDROKORTİZON',
        timing: 'Sabah oral dozu + orta-majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg (sonrası 24–48 sa taper)',
        rationale: 'HPA aks baskılanması nedeniyle ani kesilmesi hem adrenal krize hem ağır rebound perikardite yol açar.',
      },
      {
        drugClass: 'IL-1 İnhibitörleri (Anakinra / Rilonacept)',
        action: 'individualize',
        actionLabel: 'KARDİYOLOJİ / ROMATOLOJİ İLE PLANLA',
        timing: 'Düşük enfeksiyon riskinde devam; protez/majör kontamine cerrahide enfeksiyon vs rebound alevlenme dengesiyle bireyselleştir',
        rationale: 'Rekürren steroid-bağımlı perikarditte ani kesilme günler içinde şiddetli alevlenme yapabilir (RHAPSODY).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Miyoperikardit / Perimiyokardit (Troponin Yüksekliği ± Yeni LV Disfonksiyonu veya KMR Miyokardiyal Ödem)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ EN AZ 3–6 AY MUTLAK ERTELE',
      detail: 'Aktif miyokard inflamasyonu perioperatif ölümcül ventriküler aritmi (VT/VF) ve fulminan kardiyojenik şok riskini dramatik artırır; Troponin, EKO (LVEF) ve KMR normale dönmeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Büyük Perikardiyal Efüzyon (> 20 mm), Tamponad Bulguları veya ESC Yüksek Risk Kriterleri (Ateş > 38 °C, Pürülan/TB/Malign Şüphe)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — ACİL EKO & ETİYOLOJİK TEDAVİ',
      detail: 'İndüksiyonda ani tamponad arresti ve sepsis riski yüksektir; önce kardiyoloji değerlendirmesi, gerekirse perikardiyosentez/drenaj ve etiyolojik tedavi tamamlanır.',
    },
    {
      condition: 'Aktif Semptomatik Akut İdiyopatik Perikardit (Devam Eden Göğüs Ağrısı, Yüksek CRP/ESH, Yeni EKG Evre I Değişikliği)',
      decision: 'defer',
      decisionLabel: '2–4 HAFTA ERTELE (CRP NORMAL & AĞRISIZ OLANA DEK)',
      detail: 'Aktif inflamasyon fazında efüzyon hızla büyüyebilir, perioperatif stres/cerrahi travma nüksü ve konstriksiyonu tetikleyebilir. NSAİİ + Kolşisin ile CRP normalize olup klinik stabilleştikten sonra ilerlenir.',
    },
    {
      condition: 'Üremik Perikardit (Aktif Diyaliz İhtiyacı / Yüksek BUN)',
      decision: 'defer',
      decisionLabel: 'ERTELE — YOĞUN HEPARİNSİZ HEMODİYALİZ',
      detail: 'Üremik trombosit disfonksiyonu ve fibrinohemorajik efüzyon nedeniyle tamponad ve masif kanama riski yüksektir; 1–2 hafta yoğun heparinsiz diyalizle perikardit gerilemeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Tamamen Düzelmiş / İdame Kolşisin Altındaki Stabil Komplike Olmayan Perikardit (Normal CRP, Efüzyon Yok/Minimal, Normal Troponin)',
      decision: 'proceed',
      decisionLabel: 'KOLŞİSİN DEVAMIYLA GÜVENLE DEVAM',
      detail: 'Pre-op güncel EKG ve EKO normalse, Kolşisin kesilmeden ve yüksek doz NSAİİ/steroid yönetimi planlanarak elektif cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Göğüs ağrısının niteliği (plöritik, sırtüstü artan, öne eğilmekle azalan), ateş (> 38 °C?), son viral enfeksiyon, yakın dönem Mİ/kalp cerrahisi/ablasyon (PCIS/Dressler), diyaliz/KBH (üremik), otoimmün hastalık veya malignite öyküsü sorgulanır.',
        'Perikardiyal frotman oskültasyonu + tamponad kırmızı bayrakları (JVD, pulsus paradoksus > 10 mmHg, açıklanamayan taşikardi, hipotansiyon, dispne) mutlaka değerlendirilir.',
        'Kullandığı tüm antiinflamatuvarlar (Kolşisin dozu, NSAİİ/Aspirin, kronik steroid süresi/dozu, Anakinra/Rilonacept) ve antikoagülanlar kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Yatak Başı Transtorasik Ekokardiyografi (TTE — Acil veya Yakın Dönem Vakalarda ZORUNLU): Efüzyon varlığı/çapı (< 10 mm hafif, 10–20 mm orta, > 20 mm büyük), RA/RV basısı, VCI pletorası ve LV duvar hareketi/LVEF (miyoperikardit ve STEMI dışlaması!).',
        '12-Derivasyon EKG: Yaygın konkav ST elevasyonu + PR depresyonu + aVR’de PR elevasyonu / Spodick işareti vs bölgesel ST elevasyonu + resiprokal depresyon (STEMI!). Düşük QRS voltajı veya elektriksel alternans varsa büyük efüzyon/tamponad düşün!',
        'Kardiyak Biyobelirteçler & İnflamasyon Paneli: Yüksek duyarlıklı Troponin (hs-cTn — miyoperikardit taraması!), CRP, ESH, tam kan sayımı (lökositoz / Kolşisin sitopenisi?), böbrek fonksiyonu (eGFR/BUN — üremik perikardit & Kolşisin/NSAİİ güvenliği!), karaciğer enzimleri ve koagülasyon (INR/aPTT/trombosit).',
        'Akciğer Grafisi (veya şüphede Toraks BT): Büyük efüzyonda "su şişesi / çadır kalp" görünümü, eşlik eden plevral efüzyon (Dressler/TB) veya Tip A aort diseksiyonu şüphesinde acil BT anjiyografi.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji konsültasyonu: Yüksek risk kriteri, orta-büyük efüzyon, Troponin yüksekliği veya STEMI şüphesinde zorunludur.',
        'Üremik perikarditte nefroloji ile ameliyat öncesi yoğun heparinsiz hemodiyaliz ve gerekiyorsa kanama için Desmopressin (DDAVP 0,3 mcg/kg) planlanır.',
        'Kronik steroid kullanan rekürren perikardit hastasında perioperatif stres doz IV Hidrokortizon protokole yazılır; tüm NSAİİ/Aspirin/steroid hastalarında PPI profilaksisi doğrulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Pre-Op TTE Rehberliğinde İki Ayrı Yol: (A) Efüzyon yok / hafif (< 10 mm) ve bası yoksa standart dengeli genel veya rejyonal anestezi (ASRA antikoagülan/üremik trombosit kurallarına uyarak) uygulanabilir; (B) Orta-büyük efüzyon (> 10–15 mm) veya sınırda RA/RV basısı varsa protokol DERHAL Kardiyak Tamponad yönetimine ("prep & drape awake", spontan solunum, Ketamin, sıfır PEEP) geçer!',
        'Periferik Sinir Blokları & Fasyal Plan Blokları: Tamponadsız akut perikarditte mükemmel opioid-sparing analjezi sağlar ve NSAİİ gereksinimini/kanama riskini azaltır.',
        'Nöroaksiyel Blok (Spinal/Epidural): Belirgin perikardiyal efüzyonu olan hastada ani sempatoliz gizli tamponadı açığa çıkaracağından YASAKTIR! Efüzyonsuz hastada yalnızca tam koagülasyon + üremik kanama dışlamasıyla dikkatle değerlendirilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (DII + V5; ST-T dinamikleri ve özellikle miyoperikarditte ventriküler ektopi/VT izlemi — bazal yaygın ST elevasyonunun monitörde iskemi alarmını tetikleyebileceğini not et!).',
        'Yüksek riskli, orta-büyük efüzyonlu veya miyoperikarditli acil vakalarda indüksiyon öncesi invaziv arter hattı, defibrilatör pedlerinin önceden yapıştırılması ve yatak başı TTE/TEE erişilebilirliği.',
        'Kantitatif TOF monitörizasyonu (kronik Kolşisin miyopatisi şüphesinde özellikle zorunlu!).',
      ],
      airwayManagement: [
        'Laringoskopi sempatik yanıtını iyi baskıla (yeterli Fentanil/Lidokain): ani hipertansiyon ve taşikardi miyoperikarditte aritmi/iskemi, aort diseksiyonu dışlanmamışsa rüptür riskini artırır.',
        'Belirgin efüzyon varsa indüksiyon sırasında pozitif basınçlı ventilasyon basınçlarını en düşük düzeyde tut.',
      ],
      inductionAndMaintenance: [
        'Efüzyonsuz / Hafif Efüzyonlu Akut Perikardit: Yavaş titre Propofol veya Etomidat + Fentanil + Rokuronyum; idamede Sevofluran veya TIVA + kısa etkili opioid.',
        'Miyoperikarditli Acil Vaka: Miyokard depresyonunu ve aritmojeniteyi en aza indiren Etomidat + Fentanil/Remifentanil; yüksek doz katekolamin ve yüksek konsantrasyon Desfluran/İzofluran taşikardisinden kaçın!',
        'Belirgin Efüzyonlu Acil Vaka: Ketamin (0,5–1 mg/kg) + spontan solunumun korunması ve cerrahi drenaj ekibinin haberdar edilmesi.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Normokapni, normoksi, düşük-orta PEEP (≤ 5 cmH₂O; orta-büyük efüzyonda 0–3 cmH₂O) ve düşük plato basıncı.',
        'Sıvı Yönetimi: Dengeli kristalloid ile övolemi; hipovolemiden kaçın (efüzyon varsa preload kaybı tamponad oluşturur!), miyoperikardit/düşük LVEF varsa aşırı sıvı yükünden kaçın.',
        'Pozisyon: Ağır plöritik ağrılı uyanık/rejyonal hastada tam düz sırtüstü yatmak ağrıyı şiddetlendirir — baş 20–30° yükseltilmiş yarı oturur pozisyon konforu ve solunumu ciddi biçimde iyileştirir.',
      ],
      emergenceAndExtubation: [
        'Yumuşak, ağrısız ve taşikardisiz ekstübasyon; Sugammadeks ile tam NMB derlenmesi (TOFR ≥ 0,95).',
        'Uyanma sırasında yeni gelişen açıklanamayan hipotansiyon, taşikardi veya dispne varsa derhal yatak başı TTE ile akut efüzyon artışı / tamponad dışlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Miyoperikarditli, orta-büyük efüzyonlu veya yüksek riskli acil vakalarda en az 24–48 saat YBÜ/telemetri izlemi (gecikmiş ventriküler aritmi ve tamponada ilerleme takibi!).',
        'Komplike olmayan stabil perikarditte standart PACU izlemi + yeni göğüs ağrısı, dispne veya hipotansiyon gelişirse derhal EKG, Troponin ve TTE kontrolü.',
      ],
      analgesiaStrategy: [
        'Multimodal Analjezi: Parasetamol + rejyonal bloklar temel direklerdir. İdiyopatik perikardit hastası zaten yüksek doz NSAİİ alıyorsa çift NSAİİ doz aşımına (ör. İbuprofen + Ketorolak/Tenoksikam!) ASLA düşme!',
        'Post-Mİ / Dressler hastasında analjezi için NSAİİ KESİNLİKLE EKLEME — Parasetamol, düşük doz opioid ve rejyonal teknikleri kullan.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kolşisin post-op ağızdan alım başlar başlamaz kesintisiz sürdürülür; cerrahi travmanın kendisi rekürren perikardit atağını (veya post-perikardiyotomi sendromunu) 1–4 hafta içinde tetikleyebileceğinden taburculukta CRP ve semptom uyarısı verilir.',
        'Post-op tam doz antikoagülasyon (DVT/PE/AF nedeniyle) başlanacaksa perikardiyal efüzyon durumu mutlaka TTE ile doğrulanır ve hemoperikardiyum belirtileri yakından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'acute-pericarditis-stemi-diff',
      title: 'Ameliyathanede 30 Saniyede EKG Ayrımı: Akut Perikardit vs STEMI vs Erken Repolarizasyon',
      badge: 'EKG Karar Tablosu',
      tone: 'amber',
      items: [
        'ST Segment Şekli & Dağılımı: Akut Perikarditte yaygın (birçok derivasyonda, tek koroner alana uymayan) yukarı bakan KONKAV ("eyer") ST elevasyonu · STEMI’de anatomik koroner bölgeye sınırlı KONVEKS ("kubbe") ST elevasyonu.',
        'Resiprokal ST Depresyonu: Akut Perikarditte aVR ve V1 dışında YOKTUR · STEMI’de karşıt derivasyonlarda tipik olarak VARDIR (en güçlü STEMI lehine ipucu!).',
        'PR Segmenti & Spodick İşareti: Akut Perikarditte yaygın PR depresyonu + aVR’de PR elevasyonu + TP segmentinde aşağı eğim (Spodick işareti) çok spesifiktir · STEMI’de nadir (yalnızca atriyal enfarktta).',
        'Erken Repolarizasyondan Ayrım: V6 derivasyonunda ST yükselmesinin T dalga yüksekliğine oranı (ST/T oranı) > 0,25 ise Akut Perikardit lehine, < 0,25 ise benign erken repolarizasyon lehinedir. Şüpheli her olguda yatak başı TTE ile duvar hareket kusuru bakılır!',
      ],
    },
    {
      id: 'acute-pericarditis-therapy-ladder',
      title: 'ESC 2015 / 2025 Tedavi Basamakları & Anestezi İlaç Etkileşimleri',
      badge: 'ESC Kılavuzu',
      tone: 'indigo',
      items: [
        '1. Basamak (İdiyopatik/Viral): Yüksek doz NSAİİ (İbuprofen 600 mg 3×1 veya Aspirin 750–1000 mg 3×1; CRP normale dönene dek 1–2 hf sonra kademeli azaltma) + KOLŞİSİN (0,5 mg 1×1 [< 70 kg] veya 2×1 [≥ 70 kg]; ilk atakta 3 ay, rekürrende ≥ 6 ay) + PPI mide koruması.',
        '2. Basamak (Kontrendikasyon / Yanıtsızlık / Otoimmün): Düşük-orta doz Kortikosteroid (Prednizon 0,2–0,5 mg/kg/gün; çok yavaş azaltılır) + Kolşisin → perioperatif HPA aksı için STRES DOZ HİDROKORTİZON unutulmaz!',
        '3. Basamak (Kolşisin-Dirençli & Steroid-Bağımlı Rekürren Perikardit — 2025 ESC): IL-1 antagonistleri (Anakinra 100 mg SC/gün — AIRTRIP; Rilonacept — RHAPSODY) ile steroid hızla kesilebilir; perioperatif enfeksiyon izlemi sıkılaştırılır.',
        'Fiziksel Aktivite & Spor Kısıtlaması: Komplike olmayan perikarditte CRP/EKG/EKO normale dönene dek; miyoperikarditte ise (tıpkı elektif cerrahi gibi!) en az 3–6 ay kısıtlama uygulanır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Perikardit Komplikasyonu: Gizli Tamponad Kollapsı veya Miyoperikardit VT/VF Şoku',
    subtitle: 'İlk 60 Saniyede Yatak Başı TTE ile İki Kritik Senaryoyu Ayırma ve Kurtarma',
    triggers: [
      'Pre-op gözden kaçmış orta-büyük efüzyonun indüksiyon (Propofol + PPV + PEEP) ile ani tamponada dönüşmesi',
      'İntraoperatif heparin/antikoagülan sonrası inflamasyonlu perikard içine kanama (akut hemoperikardiyum)',
      'Miyoperikardit zemininde katekolamin/hipoksi/elektrolit bozukluğuyla tetiklenen ani polimorfik VT/VF veya kardiyojenik şok',
    ],
    recognition: [
      'Ani refrakter hipotansiyon, hızla yükselen CVP, dar nabız basıncı, taşikardi ve düşük ETCO₂ → acil TTE/TEE’de perikardiyal sıvı + RV diyastolik kollapsı = AKUT TAMPONAD / HEMOPERİKARDİYUM!',
      'Monitörde ani sık PVC / polimorfik VT / VF veya TTE’de efüzyonsuz ağır global hipokinezi = MİYOPERİKARDİT ARİTMİSİ / KARDİYOJENİK ŞOK!',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · FiO₂ 1,0 VER · ACİL YATAK BAŞI TTE/TEE İLE AYIR: Efüzyon + RV kollapsı mı (Tamponad), yoksa efüzyonsuz bozuk LV/malign aritmi mi (Miyoperikardit)?',
      '2. TAMPONAD / HEMOPERİKARDİYUM İSE ("DOLU, HIZLI, SIKI"): Tüm vazodilatör/anestezikleri KES, PEEP’i 0 cmH₂O yap, hızlı 500 mL sıvı + Noradrenalin/Epinefrin başlat, Heparin verildiyse Protamin ile nötralize et ve SANİYELER İÇİNDE ACİL PERİKARDİYOSENTEZ / PERİKARDİYOTOMİ yap!',
      '3. MİYOPERİKARDİT VT/VF İSE: Derhal senkronize kardiyoversiyon / defibrilasyon (ACLS), IV Amiodaron (150–300 mg) veya Lidokain, IV Magnezyum 2 g, K⁺ > 4,0 mEq/L düzeltmesi; yüksek doz Epinefrin yükünden kaçınarak Noradrenalin + gereğinde erken mekanik destek (VA-ECMO) planla!',
      '4. ST ELEVASYONU YENİ & BÖLGESEL DUVAR HAREKET KUSURU VARSA: Akut koroner oklüzyon (STEMI) veya Tip A aort diseksiyonunu acil TEE/kardiyoloji ile dışla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / Malign Aritmi & PEA Arrest Protokolünü Aç',
  },
  quickChecklist: [
    'ESC tanı kriterleri doğrulandı; EKG + TTE ile akut STEMI ve Tip A aort diseksiyonu kesin dışlandı',
    'Troponin (hs-cTn) ve TTE (LVEF) kontrol edildi — Miyoperikardit varsa elektif cerrahi 3–6 ay ertelendi',
    'Acil cerrahi öncesi yatak başı TTE ile perikardiyal efüzyon çapı ve RA/RV basısı değerlendirildi (bası varsa Tamponad protokolü!)',
    'Antikoagülasyon / trombolitik hemoperikardiyum riski değerlendirildi; üremik perikarditte heparinsiz diyaliz planlandı',
    'Kolşisin ameliyat sabahı devam etti (KBH ve CYP3A4/Amiodaron/Klaritromisin toksisitesi + TOF kontrolü!); post-Mİ’de NSAİİ dışlandı',
    'Kronik kortikosteroid kullanımında perioperatif stres doz IV Hidrokortizon ve tüm NSAİİ/Aspirin/steroid hastalarında PPI hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Kardiyak Tamponad (Akut, Düşük Basınçlı, Loküle & “Full-Fast-Tight”)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Perikard',
    },
    {
      label: 'Konstriktif Perikardit & Efüzif-Konstriktif (Geçici CP & Perikardiyektomi)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Dressler Sendromu & PCIS (Post-Mİ NSAİİ Yasağı, DAPT & Plevral Efüzyon)',
      href: '#arac=comorbidities&sub=dressler-syndrome',
      badge: 'Perikard',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (STEMI Ayrımı & Post-Mİ Dressler)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Ayırıcı Tanı',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (Fulminan Miyoperikardit Şoku)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Restriktif Kardiyomiyopati & Amiloidoz (Konstriksiyon Ayrımı)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Komorbidite',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA · Aspirin/Antikoagülan)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Pre-Op',
    },
    {
      label: 'İbuprofen Protokolü (1. Basamak Perikardit & Çift NSAİİ Uyarısı)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
    {
      label: 'Aspirin Protokolü (Post-Mİ / Dressler Zorunlu Seçenek)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Kronik Steroidde Perioperatif Stres Doz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin Protokolü (Belirgin Efüzyon / Gizli Tamponad İndüksiyonu)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Pantoprazol Protokolü (Yüksek Doz NSAİİ/Steroid Mide Koruması)',
      href: '#tedavi=pantoprazole',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964 & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Akut perikardit tanı kriterleri, yüksek risk triyajı, miyoperikardit aktivite/cerrahi kısıtlaması, 1–3. basamak tedavi (NSAİİ + Kolşisin, düşük doz steroid, IL-1 antagonistleri) ve antikoagülasyon güvenliği.',
    },
    {
      citation:
        'Imazio M, Brucato A, Cemin R, et al. (ICAP Investigators). A Randomized Trial of Colchicine for Acute Pericarditis. N Engl J Med. 2013;369(16):1522-1528 & CORP-2 (Lancet 2014).',
      type: 'trial',
      note: 'Akut ve rekürren perikarditte standart tedaviye Kolşisin eklenmesinin nüksü yarıya indirdiğini kanıtlayan dönüm noktası RKÇ’ler.',
    },
    {
      citation:
        'Klein AL, Imazio M, Cremer P, et al. (RHAPSODY Investigators). Phase 3 Trial of Interleukin-1 Trap Rilonacept in Recurrent Pericarditis. N Engl J Med. 2021;384(1):31-41 & Brucato A, et al. (AIRTRIP — Anakinra). JAMA. 2016.',
      type: 'trial',
      note: 'Kolşisin-dirençli ve steroid-bağımlı rekürren perikarditte IL-1 inhibisyonunun etkinliği ve ani kesilmede rebound nüks riski.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pericardial Diseases (Acute Pericarditis, Myopericarditis & Uremic Pericarditis).',
      type: 'textbook',
      note: 'Akut perikardit vs STEMI EKG ayrımı, üremik perikarditte heparinsiz diyaliz, post-Mİ Dressler’de NSAİİ kontrendikasyonu ve gizli tamponad taranması.',
    },
  ],
};
