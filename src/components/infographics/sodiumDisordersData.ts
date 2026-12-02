export type SodiumPathwayId = 'hiponatremi' | 'hipernatremi';

export type SodiumStepCategory = 'dx' | 'decision' | 'tx' | 'danger';

export interface SodiumPathwayStep {
  id: string;
  stepNo: string;
  shortTitle: string;
  title: string;
  category: SodiumStepCategory;
  categoryLabel: string;
  summary: string;
  threshold: string;
  keyPoints: string[];
  anesthesiaNote: string;
  icuNote: string;
  pearl: string;
  warning?: string;
}

export interface SiadhVsCswRow {
  parameter: string;
  siadh: string;
  csw: string;
  hypovolemic: string;
}

export interface SodiumFluidOption {
  id: string;
  name: string;
  category: 'hipertonik' | 'izotonik' | 'hipotonik' | 'ozel';
  categoryLabel: string;
  na: number;
  k: number;
  cl: number;
  osm: number;
  effectiveTonicity: string;
  primaryUse: string;
  caution: string;
  trAvailability: string;
}

export interface DdavpProtocolCard {
  id: string;
  title: string;
  timing: string;
  indication: string;
  regimen: string[];
  monitoring: string;
  pitfall: string;
}

export interface PerioperativeSodiumRule {
  id: string;
  range: string;
  status: 'safe' | 'caution' | 'defer';
  statusLabel: string;
  electiveDecision: string;
  anesthesiaImpact: string;
  action: string;
}

export interface SodiumEtiologyRow {
  id: string;
  groupKey: string;
  groupLabel: string;
  categoryTitle: string;
  mechanism: string;
  specificCauses: string[];
  labProfile: string;
  perioperativeIcuNote: string;
}

export interface SodiumAwakeVsSedatedRow {
  system: string;
  awakePresentation: string;
  sedatedAnesthetizedPresentation: string;
}

export interface SodiumDisorderClinicalProfile {
  name: string;
  pathophysiologyNote: string;
  awakeTitle: string;
  awakeSubtitle: string;
  sedatedTitle: string;
  sedatedSubtitle: string;
  findings: SodiumAwakeVsSedatedRow[];
}

export interface SodiumClinicalCase {
  id: string;
  shortTag: string;
  title: string;
  setting: string;
  vignette: string;
  labs: { label: string; value: string }[];
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    rationale: string;
  }[];
  takeaway: string;
  recommendedTab?: 'pathway' | 'calculator' | 'protocols';
}

export const SODIUM_PATHWAYS: Record<SodiumPathwayId, SodiumPathwayStep[]> = {
  hiponatremi: [
    {
      id: 'hypo-1',
      stepNo: '01',
      shortTitle: 'Doğrulama & Plazma Ozmolalitesi',
      title: 'Gerçek Hipotonik Hiponatremiyi Ayırt Et',
      category: 'dx',
      categoryLabel: 'Tanı & Doğrulama',
      summary:
        'Her düşük Na⁺ gerçek hipotonisite değildir. İlk adım ölçülen plazma ozmolalitesi, ozmolar açık (osmolar gap) ve eş zamanlı kan şekerini değerlendirerek psödohiponatremi ile translokasyonel hiponatremiyi dışlamaktır.',
      threshold: 'Gerçek Hipotonik: Posm < 275 mOsm/kg',
      keyPoints: [
        'Hipertonik Translokasyonel (Posm > 295): Hiperglisemi (Katz: glukoz ≤400 için her +100 mg/dL → +1,6 mEq/L; >400 mg/dL ise Hillier +2,4) veya hipertonik mannitol infüzyonu — su hücre dışına çıkar.',
        'Yüksek Ozmolar Açıklı (TURP / Histeroskopi): %1,5 glisin (~200 mOsm/L) ve %3 sorbitol (~165 mOsm/L) HİPOTONİKTİR; başlangıçta hipo-/izo-ozmolar hiponatremi + yüksek ozmolar açık (>10 mOsm/kg) oluşturur, glisin metabolize oldukça gerçek hipotonik beyin ödemine ilerler.',
        'İzotonik Psödohiponatremi (Posm 275–295): Şiddetli hipertrigliseridemi, hiperproteinemi (multipl miyelom, IVIG) — direkt iyon-selektif elektrot (kan gazı cihazı) gerçek Na⁺ değerini gösterir.',
        'Hipotonik (Posm < 275): Gerçek serbest su fazlalığıdır; sonraki tanı ve tedavi adımlarına bu grupta geçilir.'
      ],
      anesthesiaNote:
        'Kan gazı cihazları (direkt ISE) lipemi/hiperproteinemiden etkilenmez; laboratuvar biyokimyası ile çelişki varsa kan gazı Na⁺ değerine güvenin. TURP’ta ölçülen − hesaplanan ozmolalite farkı (osmolar gap) glisin emilimini yakalar.',
      icuNote:
        'DKA/HHS olgularında insülinle glukoz düştükçe su hücre içine döner ve ölçülen Na⁺ kendiliğinden yükselir; düzeltilmiş Na⁺ yüksekse veya yükselmiyorsa hipotonik sıvı gereklidir.',
      pearl:
        'Hiperglisemide ölçülen düşük Na⁺ nedeniyle gereksiz %3 NaCl vermek beyin hücrelerini daha da büzüştürür; mutlaka Katz/Hillier düzeltmesi yapın.'
    },
    {
      id: 'hypo-2',
      stepNo: '02',
      shortTitle: 'Semptom Şiddeti & Süre Triyajı',
      title: 'Ağır / Orta SSS Semptomlarını ve Süreyi (<48 sa / ≥48 sa) Belirle',
      category: 'danger',
      categoryLabel: 'Acil Triyaj',
      summary:
        'Nöbet, koma, derin somnolans, kusma veya herniasyon bulgusu varsa etyoloji ve süre beklenmeden derhal %3 NaCl bolus tedavisi başlatılır. Süre bilinmiyorsa hasta daima kronik (≥48 sa) kabul edilir.',
      threshold: 'Acil Bolus: 100–150 mL (veya 2 mL/kg) %3 NaCl / 10–20 dk',
      keyPoints: [
        'Ağır semptomlar (nöbet, koma, kusma, kardiyorespiratuvar distres, Cushing triadı): 100–150 mL (düşük kilolu/yaşlıda 2 mL/kg) %3 NaCl IV 10–20 dk içinde verilir; 20 dk sonra semptom sürüyorsa en fazla 2–3 kez tekrarlanabilir (ilk hedef +4–6 mEq/L). SALSA Trial (2021) hızlı aralıklı bolusun sürekli infüzyondan daha düşük geri-indirme ihtiyacı sağladığını göstermiştir.',
        'Orta şiddetli semptomlar (bulantı, konfüzyon, belirgin baş ağrısı — ESE 2014): Tek doz 150 mL (veya 2 mL/kg) %3 NaCl 20 dk IV değerlendirilebilir (+4–5 mEq/L hedefi), ardından altta yatan nedene yönelik kontrollü takip yapılır.',
        'Akut (<48 sa — TURP sendromu, maraton, MDMA, post-op hipotonik sıvı, oksitosin): Beyin henüz ozmolit atmamıştır; primer tehlike akut beyin ödemi ve herniasyondur, ODS riski düşüktür.',
        'Kronik (≥48 sa veya belirsiz süre — olguların >%90’ı): Beyin organik ozmolitlerini atmıştır; hızlı düzeltme ölümcül Osmotik Demiyelinizasyon Sendromu (ODS) tetikler.'
      ],
      anesthesiaNote:
        'Spinal anestezi altındaki TURP/histeroskopi hastasında ani huzursuzluk, görme bulanıklığı veya bradikardi gelişirse cerrahiyi hemen durdurun ve direkt Na⁺/ozmolalite kontrol edin.',
      icuNote:
        'Ağır semptomda +4–6 mEq/L’lik ilk yükseliş intrakraniyal basıncı %50’ye yakın azaltır; semptomlar geriledikten sonra agresif bolusu durdurup kontrollü takibe geçin.',
      pearl:
        'Akut semptomatik beyin ödeminde gecikmek öldürür; kronik asemptomatik hiponatremide acele etmek ODS ile sakat bırakır.',
      warning:
        'Asemptomatik veya çok hafif kronik hiponatremide rutin %3 NaCl bolus endikasyonu yoktur; orta şiddetli semptomlarda (konfüzyon/bulantı/belirgin baş ağrısı) ESE 2014 tek doz 150 mL (2 mL/kg) %3 NaCl seçeneğini tanır.'
    },
    {
      id: 'hypo-3',
      stepNo: '03',
      shortTitle: 'İdrar Ozmolalitesi & ADH',
      title: 'İdrar Ozmolalitesiyle ADH Baskılanmasını Test Et',
      category: 'decision',
      categoryLabel: 'Karar Noktası',
      summary:
        'Gerçek hipotonik hiponatremide böbreğin normal yanıtı ADH’yi tamamen kapatıp maksimal dilüe idrar (≤100 mOsm/kg) çıkarmaktır. İdrar ozmolalitesi tedavi stratejisini ikiye ayırır.',
      threshold: 'Uosm ≤ 100 mOsm/kg → ADH Baskılı | > 100 → ADH Aktif',
      keyPoints: [
        'Uosm ≤ 100 mOsm/kg (İdrar dansitesi ≤1,003): Böbrek serbest suyu atabilmektedir. Nedenler: Primer polidipsi, bira potomani, "tea-and-toast" düşük solüt alımı.',
        'Uosm > 100 mOsm/kg: ADH uygunsuz veya hipovolemiye sekonder olarak aktiftir; bir sonraki adımda idrar Na⁺ ve ekstraselüler volüm değerlendirilir.',
        'Düşük solüt alımı / bira potomanisinde normal beslenme veya %0,9 SF başlandığında aniden masif su diürezi (akuarez) patlayabilir.'
      ],
      anesthesiaNote:
        'Ağrı, bulantı, stres, pozitif basınçlı ventilasyon ve opioidler perioperatif dönemde güçlü non-ozmotik ADH uyarısı yaratır; bu nedenle post-op dönemde hipotonik sıvılar kesinlikle kaçınılmalıdır.',
      icuNote:
        'İdrar örneği mutlaka diüretik veya IV sıvı yüklemesinden önce (veya eş zamanlı) alınmalıdır; furosemid sonrası idrar Na⁺ ve ozmolalite yanıltıcı olur.',
      pearl:
        'Bira potomanisi hastasında sadece 1 L %0,9 SF vermek bile ADH’yi kapatıp Na⁺ değerini 12 saatte +15 mEq/L fırlatabilir!'
    },
    {
      id: 'hypo-4',
      stepNo: '04',
      shortTitle: 'İdrar Na⁺ & Volüm (SIADH vs CSW)',
      title: 'İdrar Na⁺ (>30 / <30) ve Volüm Durumuyla Etyolojiyi Netleştir',
      category: 'decision',
      categoryLabel: 'Ayırıcı Tanı',
      summary:
        'İdrar sodyumu ve hastanın volüm durumu (CVP, POCUS IVC, ortostaz, ürik asit, BUN/Kr) zıt tedaviler gerektiren hipovolemi, SIADH ve Serebral Tuz Kaybı (CSW) tablolarını ayırır.',
      threshold: 'UNa < 30 mEq/L (RAAS Aktif) vs UNa > 30 mEq/L (Renal Kayıp / SIADH)',
      keyPoints: [
        'UNa < 30 mEq/L + Hipovolemik: Ekstrarenal kayıp (kusma, diyare, 3. boşluk, yanık) → Tedavi %0,9 SF veya dengeli kristaloid.',
        'UNa < 30 mEq/L + Hipervolemik: Kalp yetmezliği, siroz, nefrotik sendrom → Sıvı/tuz kısıtlaması + kıvrım diüretiği.',
        'UNa > 30 mEq/L + Övolemik: SIADH (en sık), sekonder adrenal yetmezlik, ağır hipotiroidi (SIADH öncesi TSH & sabah kortizolü dışla!) → Sıvı kısıtlaması (Furst <0,5), oral üre (0,25–0,50 g/kg/gün) veya kontrollü %3 NaCl; %0,9 SF SIADH’yi KÖTÜLEŞTİREBİLİR (desalinasyon)!',
        'UNa > 30 mEq/L + Hipovolemik: Tiazid diüretik, Serebral Tuz Kaybı (CSW), primer adrenal yetmezlik → Volüm ve tuz replasmanı (%0,9 SF / %3 NaCl + fludrokortizon).'
      ],
      anesthesiaNote:
        'Nörocerrahi (SAK, beyin tümörü, kafa travması) hastasında SIADH ile CSW’yi karıştırmak felakettir: CSW hastasına sıvı kısıtlamak serebral vazospazm ve iskemiyi tetikler!',
      icuNote:
        'Furst oranı = (İdrar Na⁺ + İdrar K⁺) / Plazma Na⁺ > 1 ise hastada net elektrolitsiz su tutulumu vardır ve tek başına sıvı kısıtlaması başarısız olur.',
      pearl:
        'Yüksek idrar ozmolaliteli SIADH’de (Uosm > 500) %0,9 SF (308 mOsm/L) verirseniz böbrek tuzu az suda atar, kalan serbest su serum Na⁺’yı daha da DÜŞÜRÜR!'
    },
    {
      id: 'hypo-5',
      stepNo: '05',
      shortTitle: 'Güvenli Hız & Edelman K⁺ Tuzağı',
      title: 'ODS Sınırlarını ve Potasyumun Gizli Etkisini Yönet',
      category: 'tx',
      categoryLabel: 'Kontrollü Tedavi',
      summary:
        'Kronik hiponatremide düzeltme hızı Adrogué-Madias kütle dengesiyle planlanır; ancak formül kapalı sistemdir. Eşlik eden hipokaleminin düzeltilmesi serum Na⁺’yı ek olarak yükseltir.',
      threshold: 'Standart ≤ 6–8 mEq/L/24 sa | Yüksek Risk ≤ 4–6 (Sert Tavan 8)',
      keyPoints: [
        'Yüksek ODS risk faktörleri: Başlangıç Na⁺ ≤ 105 mEq/L, kronik alkolizm, malnütrisyon, siroz/karaciğer yetmezliği ve hipokalemi.',
        'Edelman İlkesi [Na⁺ ≈ (Nae + Ke) / TBW]: Hipokalemik hastaya verilen her KCl molekülü hücre içine girerken Na⁺’yı dışarı çıkarır ve %3 NaCl verilmiş gibi serum Na⁺’yı fırlatır.',
        'İzlem: İlk 24 saatte her 2–4 saatte bir serum Na⁺ + saatlik idrar çıkışı (mL/sa) + idrar dansitesi/ozmolalitesi takip edilmelidir.'
      ],
      anesthesiaNote:
        'Kronik hiponatremik hastada intraoperatif kanama veya hipotansiyon için yüksek hacimli dengeli/izotonik sıvı verilirken 2 saatte bir arteriyel kan gazında Na⁺ izlenmelidir.',
      icuNote:
        'Yüksek ODS riskli ve başlangıç Na⁺ <120 mEq/L olan hastalarda öngörülemez akuaresi engellemek için proaktif "DDAVP Clamp" stratejisi (6–8 saatte bir 1–2 mcg dDAVP + titrasyonla %3 NaCl) altın standarttır.',
      pearl:
        'Hipokalemi + derin hiponatremi kombinasyonunda KCl verirken sodyum infüzyonunu mutlaka azaltın veya Adrogué-Madias hesabına eklenen K⁺’yı dahil edin!'
    },
    {
      id: 'hypo-6',
      stepNo: '06',
      shortTitle: 'Overcorrection & Kurtarma',
      title: 'Aşırı Düzeltme (Overcorrection) ve Akuaresis Kurtarma Protokolü',
      category: 'danger',
      categoryLabel: 'Kurtarma (Rescue)',
      summary:
        'Hipovolemi düzeldiğinde, kortizol/tiroid replasmanı yapıldığında veya tiazid kesildiğinde ADH aniden kapanır ve bol sulu idrar (akuarez) başlayarak Na⁺’yı hızla tavanın üzerine taşır.',
      threshold: 'Alarm: İdrar > 100 mL/sa (dilüe) veya ΔNa > 8 mEq/L/24 sa',
      keyPoints: [
        '1. Adım: Tüm aktif sodyum içeren infüzyonları (%3 NaCl, %0,9 SF) derhal durdurun.',
        '2. Adım: Serbest su kaybını frenlemek için Desmopressin (dDAVP) 1–2 mcg IV veya SC uygulayın (etki 6–8 saat; gerekirse tekrarlayın).',
        '3. Adım: 24 saatlik sınır aşıldıysa serum Na⁺’yı güvenli hedefin altına geri indirmek (re-lowering) için %5 Dekstroz (D5W) 3–5 mL/kg/saat infüzyonu (veya oral su) başlayın.',
        '4. Adım: Saatlik serum Na⁺ kontrolüyle yükselişin durduğunu ve hedeflenen geri düşüşün sağlandığını doğrulayın.'
      ],
      anesthesiaNote:
        'Adrenal kriz şüphesiyle IV Hidrokortizon başlanan kronik hiponatremik hastada 2–4 saat içinde ani poliüri gelişebilir; idrar çıkışı >100 mL/sa olduğunda derhal dDAVP hazırlayın.',
      icuNote:
        'ODS belirtileri (disartri, disfaji, spastik kuadriparezi, locked-in) genellikle hızlı düzeltmeden 2–6 gün sonra ortaya çıkar; geri indirme (re-lowering) erken saatlerde yapıldığında miyelin hasarını önleyebilir.',
      pearl:
        'Aşırı düzeltmeyi yakalamanın en erken göstergesi laboratuvar sonucu değil, saatlik idrar torbasında aniden 150–300 mL/sa berrak idrar görülmesidir!',
      warning:
        'Na⁺ güvenli sınırı aştıysa "zaten oldu" deyip beklemeyin; ilk 24–48 saatte aktif geri indirme (dDAVP + D5W) kılavuz önerisidir.'
    }
  ],
  hipernatremi: [
    {
      id: 'hyper-1',
      stepNo: '01',
      shortTitle: 'Hipertonisite & Mekanik Kanama Riski',
      title: 'İntraselüler Dehidratasyon ve Beyin Büzüşmesi Tehlikesini Tanı',
      category: 'dx',
      categoryLabel: 'Tanı & Risk',
      summary:
        'Hipernatremi istisnasız olarak hipertonisiteyi ve hücresel dehidratasyonu gösterir. Genellikle susama mekanizması bozulmuş veya suya erişemeyen (entübe, yaşlı, bebek) hastalarda gelişir.',
      threshold: 'Na⁺ > 145 mEq/L (Ağır SSS tablosu > 160 mEq/L)',
      keyPoints: [
        'Erken bulgular: Şiddetli susuzluk, kuru mukozalar, halsizlik, huzursuzluk, kas seğirmeleri ve hiperrefleksi.',
        'Ağır nörolojik bulgular (>160 mEq/L): Konfüzyon, deliryum, ataksi, konvülziyon, stupor ve koma.',
        'Mekanik vasküler tehlike: Ozmotik su çıkışıyla beyin parankimi büzüşür; kalvaryumdan uzaklaşırken dural köprü venleri gerilip yırtılabilir → subdural/subaraknoid kanama ve dural sinüs trombozu.'
      ],
      anesthesiaNote:
        'Preoperatif Na⁺ > 150 mEq/L olan elektif vakalar hipovolemi, MAC değişikliği ve hemodinamik kollaps riski nedeniyle ertelenip düzeltilmelidir.',
      icuNote:
        'Yoğun bakımda hipernatreminin en sık nedeni iyatrojeniktir: yetersiz serbest su verilmesi, aşırı %0,9 SF/NaHCO₃ yükü, ateş/insensible kayıp ve ozmotik diürez (yüksek proteinli enteral beslenme/üre, mannitol).',
      pearl:
        'Bilinci açık ve suya erişimi olan sağlıklı bir erişkinde kalıcı hipernatremi gelişmesi neredeyse imkânsızdır; susama refleksi koruyucudur.'
    },
    {
      id: 'hyper-2',
      stepNo: '02',
      shortTitle: 'Süre & İdiogenik Osmolitler',
      title: 'Akut (<48 sa) vs Kronik (≥48 sa) Adaptasyonu Ayırt Et',
      category: 'danger',
      categoryLabel: 'Beyin Ödemi Riski',
      summary:
        'Kronik hipernatremide beyin hücreleri hacmini korumak için hücre içi organik ozmolitler (glutamat, miyo-inozitol, taurin) biriktirir. Bu adaptasyon hızlı düşüşte ölümcül beyin ödemine zemin hazırlar.',
      threshold: 'Kronik Tavan: ≤ 10–12 mEq/L/24 sa (~0,5 mEq/L/sa)',
      keyPoints: [
        'Akut hipernatremi (<24–48 sa — örn. iyatrojenik %3 NaCl / NaHCO₃ yükü veya ani santral DI): İdiogenik ozmolitler henüz birikmemiştir; ilk saatlerde 1–2 mEq/L/sa hızla daha seri düzeltme güvenlidir.',
        'Kronik hipernatremi (≥48 sa veya süresi belirsiz): Organik ozmolitlerin hücre dışına atılması 48+ saat sürer. Na⁺ hızla düşürülürse su beyin içine hücum eder → fatal serebral ödem, nöbet ve herniasyon!',
        'Süre belirsizse hasta daima kronik kabul edilir ve düzeltme en az 48–72 saate yayılır.'
      ],
      anesthesiaNote:
        'Kronik hipernatremik hasta acil ameliyata alınıyorsa intraoperatif agresif hipotonik sıvı yüklemesinden kaçının; Na⁺ düşüşünü saatte 0,5 mEq/L altında tutun.',
      icuNote:
        'İlk 24 saatte toplam serbest su açığının en fazla yarısı yerine konmalı; 4–6 saatte bir serum Na⁺ kontrolüyle hız titre edilmelidir.',
      pearl:
        'Hiponatremide hızlı düzeltme ODS (büzüşme), kronik hipernatremide hızlı düzeltme ise akut beyin ödemi (şişme) yapar!',
      warning:
        'Kronik hipernatremide 24 saatte 12 mEq/L’den hızlı düşüş özellikle çocuklarda ve yaşlılarda fatal serebral ödem riski taşır.'
    },
    {
      id: 'hyper-3',
      stepNo: '03',
      shortTitle: 'Volüm & İdrar Ozmolalitesi',
      title: 'Volüm Durumu ve İdrar Yanıtıyla Etyolojiyi Sınıfla',
      category: 'decision',
      categoryLabel: 'Ayırıcı Tanı',
      summary:
        'Hipernatremi üç temel mekanizmayla oluşur: hipotonik kayıp (hipovolemik), saf serbest su kaybı (övolemik) veya aşırı tuz yükü (hipervolemik). İdrar ozmolalitesi DI’yi böbrek dışı kayıptan ayırır.',
      threshold: 'Uosm < 300 (DI) | 300–600 (Kısmi DI / Ozmotik) | > 600 (Ekstrarenal)',
      keyPoints: [
        'Hipovolemik (Su kaybı > Na⁺ kaybı): Terleme, yanık, diyare, ozmotik diürez (glukozüri, mannitol, üre). İdrar ozmolalitesi ekstrarenal kayıpta >600 mOsm/kg’dır.',
        'Övolemik (Saf serbest su kaybı): Santral veya Nefrojenik Diabetes Insipidus (Uosm <300 mOsm/kg), insensible solunum/deri kaybı, hipodipsi.',
        'Hipervolemik (Tuz kazancı > Su kazancı): Yoğun bakımda %3 NaCl, %8,4 NaHCO₃, yüksek sodyumlu IV antibiyotikler, tuzlu beslenme, primer hiperaldosteronizm veya Cushing sendromu.'
      ],
      anesthesiaNote:
        'Transsfenoidal hipofiz cerrahisi, suprasellar tümör rezeksiyonu veya ağır kafa travmasında saatlik idrar aniden >250–300 mL/sa olup dansite <1,005’e düşerse Santral DI gelişmiştir.',
      icuNote:
        'Hipernatremi + yüksek üre/proteinli enteral beslenme kombinasyonunda idrar ozmolalitesi üre kaynaklı yüksek çıkabilir (ozmotik diürez); protein yükünü ayarlayıp serbest su flush ekleyin.',
      pearl:
        'Hipernatremide idrar ozmolalitesi >800 mOsm/kg ise ADH aksı sağlamdır; sorun ekstra-renal su kaybı veya yetersiz su alımıdır.'
    },
    {
      id: 'hyper-4',
      stepNo: '04',
      shortTitle: 'Önce Hemodinamik Stabilizasyon',
      title: 'Şok Varsa Önce İzotonik Kristaloid, Sonra Hipotonik Sıvıya Geç',
      category: 'tx',
      categoryLabel: 'İlk Müdahale',
      summary:
        'Hipovolemik hipernatremide hasta hipotansif veya perfüzyonu bozuksa ilk öncelik serbest su değil, intravasküler hacmi doldurarak organ perfüzyonunu kurtarmaktır.',
      threshold: 'Hipotansiyon/Şok → Önce İzotonik Kristaloid (%0,9 SF veya Dengeli)',
      keyPoints: [
        '%0,9 SF (154 mEq/L) ağır hipernatremide (örn. Na⁺ >158) göreceli hipotoniktir ve dolaşımı güvenle toparlar; Na⁺ 146–155 bandındaki şokta ise İsolyte-S (140) veya Ringer Laktat (130) hem hiperkloremik asidozu önler hem de Na⁺’yı yukarı itmez.',
        'D5W (0 mEq/L) intravasküler alanda çok az kalır (~1/12’si); şoktaki hastada resüsitasyon sıvısı olarak ASLA kullanılmaz.',
        'Hemodinami ve organ perfüzyonu sağlandıktan sonra serbest su açığını kapatmak için %5 Dekstroz, %0,45 NaCl veya enteral/NG suya geçilir.'
      ],
      anesthesiaNote:
        'Hipovolemik hipernatremik hastada anestezi indüksiyonu derin hipotansiyona yol açar; indüksiyon öncesi izotonik hacim resüsitasyonu ve arteriyel monitörizasyon şarttır.',
      icuNote:
        'Hipervolemik hipernatremide (tuz yüklenmesi) izotonik sıvı verilmez; Furosemid ile tuz atılımı sağlanırken kaybedilen su hacmi D5W ile karşılanır.',
      pearl:
        'Şoktaki Na⁺ 168 hastaya önce izotonik kristaloid (%0,9 SF veya İsolyte-S) vermek hem tansiyonu kurtarır hem de Na⁺’yı yavaşça aşağı çeker — çelişki değil, doğru fizyolojidir.'
    },
    {
      id: 'hyper-5',
      stepNo: '05',
      shortTitle: 'Serbest Su Açığı & Sürekli Kayıplar',
      title: 'Serbest Su Açığını + Devam Eden Kayıpları Birlikte Planla',
      category: 'tx',
      categoryLabel: 'Sıvı Reçetesi',
      summary:
        'Serbest su açığı (FWD) yalnız mevcut açığı verir; tedavi süresince devam eden insensible (ateş, ventilatör) ve renal serbest su kayıpları (EWC) eklenmezse serum Na⁺ düşmez.',
      threshold: 'FWD = TBW × [(Na⁺ / 140) − 1] (+ Devam Eden Kayıplar)',
      keyPoints: [
        'Bilinç açık ve GİS fonksiyonel ise oral veya nazogastrik (NG) serbest su en güvenli, fizyolojik ve hiperglisemi yaratmayan yoldur.',
        'IV seçenekler: %5 Dekstroz (D5W — saf serbest su, kan şekerini izle; hiperglisemi ozmotik diürezle hipernatremiyi kötüleştirir!) veya %0,45 NaCl (yarım SF — yarı serbest su).',
        'Adrogué-Madias kütle dengesiyle 24 saatlik hedef düşüşü ≤10 mEq/L olacak şekilde saatlik hızı hesaplayın ve 4–6 saatte bir serum Na⁺ ile doğrulayın.'
      ],
      anesthesiaNote:
        'Yüksek hacimli D5W infüzyonunda kan şekeri >180–200 mg/dL’ye çıkarsa glukozüri ozmotik diürez başlatır ve verilen su idrarla geri kaybedilir — gerekirse insülin ekleyin veya %0,45 NaCl tercih edin.',
      icuNote:
        'Ateşli hastada her +1°C yükseliş insensible serbest su kaybını günlük ~300–500 mL artırır; ayrıca poliürik hastada EWC hesabıyla devam eden renal serbest su kaybı eklenmelidir.',
      pearl:
        'Enteral/NG serbest su flush (örn. 4–6 saatte bir 150–250 mL) yoğun bakımda hiperglisemi yapmadan hipernatremiyi düzeltmenin en pratik yoludur.'
    },
    {
      id: 'hyper-6',
      stepNo: '06',
      shortTitle: 'Santral DI & Trifazik Yanıt',
      title: 'Santral Diabetes Insipidus ve Perioperatif dDAVP Yönetimi',
      category: 'tx',
      categoryLabel: 'Endokrin & Nöro-YBÜ',
      summary:
        'Hipofiz cerrahisi, ağır kafa travması veya beyin ölümü donör bakımında gelişen ani santral DI, saatler içinde yaşamı tehdit eden hipernatremi ve şoka ilerleyebilir.',
      threshold: 'İdrar > 300 mL/sa (2 ardışık sa) + Dansite < 1,005 + Uosm < 200',
      keyPoints: [
        'Akut Santral DI tedavisi: Desmopressin (dDAVP) 1–2 mcg IV veya SC (etki 6–12 sa); yeni doz idrar çıkışı yeniden >200–250 mL/sa olunca (breakthrough polyuria) tekrarlanır — sabit saatlik doz su zehirlenmesi yapabilir!',
        'Sıvı yerine koyma: İdrar çıkışı kontrol altına alınana dek saatlik idrar hacmine birebir (%5 Dekstroz veya %0,45 NaCl) + bazal idame verilir.',
        'Trifazik Hipofiz Yanıtı: 1. Faz (1–5. gün) Santral DI → 2. Faz (5–10. gün) hasarlı nöronlardan ani ADH boşalımıyla SIADH/Hiponatremi → 3. Faz kalıcı DI.'
      ],
      anesthesiaNote:
        'Beyin ölümü gelişmiş organ donöründe Santral DI neredeyse kuraldır; dDAVP (1–4 mcg IV) veya Vazopressin infüzyonu (0,01–0,04 IU/dk) hem hemodinamiyi hem de greft kalitesi için Na⁺ < 150–155 mEq/L hedefini korur.',
      icuNote:
        'Nefrojenik DI (lityum, hiperkalsemi, hipokalemi, obstrüksiyon) dDAVP’ye yanıt vermez; altta yatan nedenin kesilmesi + tiazid/amilorid + düşük solütlü diyet gerekir.',
      pearl:
        'Hipofiz cerrahisi sonrası 6. günde hasta aniden hiponatremiye girerse "fazla dDAVP" yanında trifazik yanıtın 2. fazı (SIADH) aklınızda olsun!'
    }
  ]
};

export const SIADH_VS_CSW_COMPARISON: SiadhVsCswRow[] = [
  {
    parameter: 'Ekstraselüler Volüm (ECV)',
    siadh: 'Övolemik / Hafif artmış',
    csw: 'Belirgin HİPOVOLEMİK (dehidrate)',
    hypovolemic: 'Belirgin HİPOVOLEMİK'
  },
  {
    parameter: 'CVP / POCUS IVC / Tansiyon',
    siadh: 'Normal (CVP 6–10 mmHg)',
    csw: 'Düşük CVP (<5), kollabe IVC, ortostaz',
    hypovolemic: 'Düşük CVP, taşikardi, hipotansiyon'
  },
  {
    parameter: 'İdrar Çıkışı (Saatlik)',
    siadh: 'Normal veya düşük (konsantre)',
    csw: 'Yüksek (poliüri + natriürez)',
    hypovolemic: 'Düşük (oligüri)'
  },
  {
    parameter: 'İdrar Sodyumu (UNa)',
    siadh: '> 30–40 mEq/L',
    csw: 'Çok yüksek (> 40–100 mEq/L)',
    hypovolemic: '< 20–30 mEq/L (ekstrarenal kayıp)'
  },
  {
    parameter: 'Ürik Asit, FEurate & BUN',
    siadh: 'Başlangıçta düşük ürik asit (<4) & FEurate >%11; Na⁺ düzelince FEurate <%10 normale döner. BUN düşük.',
    csw: 'Başlangıçta düşük ürik asit & FEurate >%11; Na⁺ düzelse bile FEurate >%11 YÜKSEK KALIR! BUN/Kr yüksek.',
    hypovolemic: 'Yüksek ürik asit (FEurate düşük), yüksek BUN/Kr'
  },
  {
    parameter: '%0,9 SF Yanıtı',
    siadh: 'Düzelmez veya Na⁺ DAHA DA DÜŞER (desalinasyon)',
    csw: 'Volüm ve Na⁺ kademeli düzelir',
    hypovolemic: 'ADH kapanır → hızlı düzelme (akuarez!)'
  },
  {
    parameter: 'Temel Tedavi',
    siadh: 'Sıvı kısıtlaması · Oral Üre (0,25–0,50 g/kg/gün — ESE 2014) · %3 NaCl · (Vaptan: FDA hepatotoksisite/ODS uyarısı nedeniyle rutin önerilmez)',
    csw: 'Agresif %0,9 SF / %3 NaCl + Fludrokortizon (sıvı kısıtlaması YASAK!)',
    hypovolemic: '%0,9 SF / Dengeli kristaloid + akuarez takibi'
  }
];

export const SODIUM_FLUID_MATRIX: SodiumFluidOption[] = [
  {
    id: 'nacl-3',
    name: '%3 NaCl (Hipertonik Salin)',
    category: 'hipertonik',
    categoryLabel: 'Hipertonik',
    na: 513,
    k: 0,
    cl: 513,
    osm: 1026,
    effectiveTonicity: 'Çok Hipertonik (3,6× plazma)',
    primaryUse: 'Ağır semptomatik hiponatremi bolusu (100–150 mL veya 2 mL/kg), KİBAS/herniasyon, DDAVP clamp ile kontrollü yükseltme',
    caution: 'Kronik hiponatremide aşırı düzeltme (ODS) riski; periferik damardan kısa süreli/acil bolus verilebilir (santral şartı tedaviyi geciktirmemeli!).',
    trAvailability: 'Hazır 150 / 500 mL şişe veya %20 NaCl ampul ile yatak başı hazırlama'
  },
  {
    id: 'nahco3-84',
    name: '%8,4 Sodyum Bikarbonat (Molar)',
    category: 'ozel',
    categoryLabel: 'Aşırı Hipertonik',
    na: 1000,
    k: 0,
    cl: 0,
    osm: 2000,
    effectiveTonicity: 'Ekstrem Hipertonik (~7× plazma)',
    primaryUse: 'TCA/lokal anestezik toksisitesi, ciddi metabolik asidoz; acilde %3 NaCl hiç yoksa son çare köprü olarak 50 mL (50 mEq) ≈ 100 mL %3 NaCl eşdeğeridir',
    caution: 'Tekrarlayan ampuller yoğun bakımda iyatrojenik hipernatremi, metabolik alkaloz ve hipokalemiye (Edelman K⁺ kayması) yol açar.',
    trAvailability: 'TR standart: 10 mL ampul (10 mEq Na⁺) veya 100 mL şişe (100 mEq)'
  },
  {
    id: 'nacl-09',
    name: '%0,9 NaCl (İzotonik SF)',
    category: 'izotonik',
    categoryLabel: 'İzotonik',
    na: 154,
    k: 0,
    cl: 154,
    osm: 308,
    effectiveTonicity: 'Hafif Hipertonik (1,06× plazma)',
    primaryUse: 'Hipovolemik hiponatremi, CSW, şoktaki hipernatremik hastanın ilk hemodinamik resüsitasyonu',
    caution: 'Yüksek Uosm (>500) SIADH’de desalinasyonla Na⁺’yı düşürebilir; yüksek hacimde hiperkloremik asidoz yapar.',
    trAvailability: '100 / 250 / 500 / 1000 mL tüm hastanelerde standart'
  },
  {
    id: 'balanced',
    name: 'İsolyte-S / Plasma-Lyte (Dengeli)',
    category: 'izotonik',
    categoryLabel: 'İzotonik',
    na: 140,
    k: 5,
    cl: 98,
    osm: 295,
    effectiveTonicity: 'Gerçek İzotonik (Plazmaya en yakın)',
    primaryUse: 'Perioperatif idame ve replasman; hiperkloremik asidozdan kaçınılan majör cerrahiler',
    caution: 'Hafif hiperkalemide K⁺ içeriği (5 mEq/L) göz önünde bulundurulsa da asidozu düzeltmesi nedeniyle genellikle güvenlidir.',
    trAvailability: 'TR’de İsolyte-S / Polifleks İsolyte-S 500–1000 mL yaygın'
  },
  {
    id: 'rl',
    name: 'Ringer Laktat (RL)',
    category: 'izotonik',
    categoryLabel: 'Hafif Hipotonik',
    na: 130,
    k: 4,
    cl: 109,
    osm: 273,
    effectiveTonicity: 'Hafif Hipotonik (~0,95× plazma)',
    primaryUse: 'Genel cerrahi/travma resüsitasyonu; hafif hipovolemik hiponatremide (Na <125 iken) dengeli seçenek',
    caution: 'Ağır kafa travması ve beyin ödeminde yüksek hacimde kullanılmamalıdır (%0,9 SF veya dengeli izotonik tercih edilir).',
    trAvailability: '500 / 1000 mL tüm ameliyathanelerde standart'
  },
  {
    id: 'nacl-045',
    name: '%0,45 NaCl (Yarım SF)',
    category: 'hipotonik',
    categoryLabel: 'Hipotonik',
    na: 77,
    k: 0,
    cl: 77,
    osm: 154,
    effectiveTonicity: 'Yarı Hipotonik (%50 serbest su)',
    primaryUse: 'Hemodinamisi stabil hipernatremi (hipovolemik/karma) ve HHS/DKA ileri faz serbest su replasmanı',
    caution: 'Perioperatif dönemde özellikle çocuklarda rutin idame olarak KULLANILMAZ (iyatrojenik akut hiponatremi ve ölümcül beyin ödemi!).',
    trAvailability: '500 / 1000 mL veya 1:1 SF + Steril Su / D5W eşdeğeri'
  },
  {
    id: 'nacl-02-d5',
    name: '%0,2 NaCl + %5 Dekstroz (1/5 SF)',
    category: 'hipotonik',
    categoryLabel: 'Hipotonik',
    na: 34,
    k: 0,
    cl: 34,
    osm: 321,
    effectiveTonicity: 'Güçlü Hipotonik (~%78 serbest su — glukoz metabolize olur)',
    primaryUse: 'Kademeli hipernatremi serbest su replasmanı',
    caution: 'Şişedeki ozmolalite 321 görünse de dekstroz hücre içine girince geriye yalnızca 34 mEq/L Na⁺ kalır; post-op rutin kullanımda tehlikelidir!',
    trAvailability: 'TR’de 1/5 İzodeks / %0,2 NaCl + %5 Dekstroz 500 mL'
  },
  {
    id: 'd5w',
    name: '%5 Dekstroz (D5W)',
    category: 'hipotonik',
    categoryLabel: 'Saf Serbest Su',
    na: 0,
    k: 0,
    cl: 0,
    osm: 252,
    effectiveTonicity: '%100 Saf Serbest Su (glukoz hızla tüketilir)',
    primaryUse: 'Övolemik hipernatremi (Santral DI), hiponatremi overcorrection kurtarma (3–5 mL/kg/sa + dDAVP)',
    caution: 'Şok resüsitasyonunda ASLA kullanılmaz; yüksek hızda hiperglisemi → glukozüri → ozmotik diürezle paradoksal hipernatremi yaratabilir.',
    trAvailability: '100 / 250 / 500 / 1000 mL tüm birimlerde standart'
  }
];

export const DDAVP_PROTOCOLS: DdavpProtocolCard[] = [
  {
    id: 'proactive-clamp',
    title: 'Proaktif "DDAVP Clamp" Stratejisi',
    timing: 'Tedavi Başlangıcında (Na⁺ ≤ 120 ve Yüksek ODS Riski)',
    indication:
      'Kronik derin hiponatremi + hipovolemi/tiazid/adrenal yetmezlik/alkolizm gibi spontan su diürezi (akuarez) riski yüksek hastalar.',
    regimen: [
      'Desmopressin (dDAVP) 1–2 mcg IV veya SC her 6–8 saatte bir düzenli başlanır (TR Minirin 4 mcg/1 mL ampul + 3 mL SF = 4 mL → 1 mcg/mL hazırlayıp 1–2 mL uygulayın!).',
      'Eş zamanlı olarak kontrollü %3 NaCl infüzyonu (Adrogué-Madias hızıyla) başlanır — spontan akuarez riski ortadan kalktığı için Na⁺ yükselişi öngörülebilir hale gelir.',
      'Serbest su alımı sıkı kısıtlanır; 4 saatte bir serum Na⁺ izlenerek hedef 4–6 mEq/L/24 sa bandında tutulur.'
    ],
    monitoring: 'Her 4 saatte bir serum Na⁺ + saatlik idrar çıkışı (idrar >100 mL/sa olursa ara dDAVP).',
    pitfall:
      'dDAVP verirken serbest su kısıtlaması unutulursa hasta su içmeye veya hipotonik sıvı almaya devam edip hiponatremiyi derinleştirebilir!'
  },
  {
    id: 'reactive-rescue',
    title: 'Reaktif Overcorrection Kurtarma (Re-Lowering)',
    timing: 'Akuaresis Başladığında veya 24sa Sınırı Aşıldığında',
    indication:
      'Kronik hiponatremide saatlik dilüe idrar >100–150 mL/sa olduysa veya serum Na⁺ 24 saatlik hedefin (>8 mEq/L; yüksek riskte >6) üzerine çıktıysa.',
    regimen: [
      'Tüm sodyum içeren infüzyonları (%3 NaCl, %0,9 SF) anında durdurun.',
      'Desmopressin (dDAVP) 1–2 mcg IV/SC (1 mcg/mL dilüsyonundan 1–2 mL) uygulayarak serbest su kaybını derhal durdurun.',
      'Hedeflenen güvenli seviyenin üzerine çıkan her 1 mEq/L fazlalığı geri çekmek için %5 Dekstroz (D5W) 3 mL/kg/saat (veya oral su) başlatın.',
      'Serum Na⁺ saatlik ölçülerek güvenli tavanın altına indiğinde D5W’yi kesin.'
    ],
    monitoring: 'Saatlik serum Na⁺ ve saatlik idrar dansitesi/hacmi.',
    pitfall:
      'Yalnızca %3 NaCl’yi kapatmak yetmez; ADH baskılandığı için hasta kendi idrarıyla serbest su atıp Na⁺’yı yükseltmeye devam eder!'
  },
  {
    id: 'central-di-perioperatif',
    title: 'Akut Santral DI & Donör Yönetimi',
    timing: 'Hipofiz Cerrahisi / Kafa Travması / Beyin Ölümü',
    indication:
      '2 ardışık saat >300 mL/sa (veya >4 mL/kg/sa) dilüe idrar (dansite <1,005, Uosm <200) ve yükselen serum Na⁺ (>145).',
    regimen: [
      'Desmopressin (dDAVP) 1–2 mcg IV/SC tek doz uygula; yeni dozu sabit saatle değil idrar çıkışı yeniden >200–250 mL/sa olduğunda (prn) tekrarla.',
      'İdrar çıkışı yavaşlayana dek saatlik idrar kaybını D5W veya %0,45 NaCl ile birebir karşıla.',
      'Donör yönetiminde hemodinamik instabilite de eşlik ediyorsa Vazopressin 0,01–0,04 IU/dk IV infüzyonu hem tansiyonu hem DI’yi eş zamanlı kontrol eder.'
    ],
    monitoring: 'Saatlik idrar çıkışı + dansite + 2–4 saatte bir serum Na⁺ ve K⁺.',
    pitfall:
      'Post-op hipofiz hastasında körlemesine düzenli dDAVP verilmesi, 5–7. günde gelişebilen trifazik SIADH fazıyla birleşip ağır hiponatremiye yol açar!'
  }
];

export const PERIOPERATIVE_SODIUM_RULES: PerioperativeSodiumRule[] = [
  {
    id: 'periop-normal-mild',
    range: '130 – 150 mEq/L (Kronik, Asemptomatik)',
    status: 'safe',
    statusLabel: 'Genellikle İlerlenebilir',
    electiveDecision:
      'Asemptomatik kronik hafif hiponatremi (130–134) veya sınır hipernatremi (146–149) tek başına elektif cerrahi erteleme nedeni değildir; ancak altta yatan neden (KKY, siroz, dehidratasyon) değerlendirilmelidir.',
    anesthesiaImpact:
      'Perioperatif non-ozmotik ADH salınımı yüksek olduğundan hipotonik idame sıvısı verilirse intraoperatif hızla ağır hiponatremiye kayabilir.',
    action: 'İzotonik dengeli kristaloid kullanın; majör cerrahide 2–4 saatte bir kan gazı Na⁺ izleyin.'
  },
  {
    id: 'periop-moderate-hypo',
    range: '125 – 129 mEq/L (Orta Hiponatremi)',
    status: 'caution',
    statusLabel: 'Bireyselleştir / Çoğu Elektifte Ertele',
    electiveDecision:
      'Elektif majör cerrahilerde artmış postoperatif mortalite, deliryum ve yoğun bakım yatışı ile ilişkilidir; altta yatan neden araştırılıp mümkünse ≥130 mEq/L hedeflenerek ertelenmelidir.',
    anesthesiaImpact:
      'İnhalasyon anesteziklerinin MAC değeri azalabilir; gecikmiş uyanma, postoperatif ajitasyon/deliryum ve nöbet eşiğinde düşme görülür.',
    action: 'Acil cerrahi şartsa izotonik/kontrollü sıvı stratejisi kurun ve 24 saatlik Na⁺ yükselişini ≤6–8 mEq/L içinde tutun.'
  },
  {
    id: 'periop-severe-hypo',
    range: '< 125 mEq/L veya Akut Semptomatik',
    status: 'defer',
    statusLabel: 'Elektif Cerrahiyi ERTELE',
    electiveDecision:
      'Elektif cerrahi kesinlikle ertelenir! Yalnızca yaşamı/organı tehdit eden acil ameliyatlarda eş zamanlı %3 NaCl ve yakın kan gazı takibiyle ilerlenir.',
    anesthesiaImpact:
      'Yüksek beyin ödemi, herniasyon, nöbet, derin sedasyon duyarlılığı ve hızlı resüsitasyonda ODS riski mevcuttur.',
    action: 'Semptomatikse 100–150 mL (2 mL/kg) %3 NaCl bolus; asemptomatik kronikse kontrollü düzeltme (≤6–8 mEq/L/24 sa) ile stabilize et.'
  },
  {
    id: 'periop-severe-hyper',
    range: '> 150 mEq/L (Orta-Ağır Hipernatremi)',
    status: 'defer',
    statusLabel: 'Elektif Cerrahiyi ERTELE',
    electiveDecision:
      'Elektif cerrahi ertelenmelidir; Na⁺ >150 mEq/L ciddi serbest su açığı, gizli hipovolemi ve yüksek perioperatif kardiyovasküler/nörolojik mortalite göstergesidir.',
    anesthesiaImpact:
      'İndüksiyonda derin hipotansiyon, akut hipertonisitede artmış MAC (ağır >160 ensefalopati/komada klinik anestezik ihtiyacı düşer), intrakraniyal kanama riski ve doku hipoperfüzyonu.',
    action: 'Önce hemodinamik stabilizasyon (izotonik kristaloid), ardından 48–72 saate yayılı kontrollü serbest su replasmanı (≤10 mEq/L/24 sa).'
  }
];

export const HYPONATREMIA_ETIOLOGIES: SodiumEtiologyRow[] = [
  {
    id: 'hypo-et-pseudo',
    groupKey: 'non-hypotonic',
    groupLabel: 'Psödo / Translokasyonel',
    categoryTitle: '1. Psödohiponatremi (İzo-ozmolar)',
    mechanism: 'Lipid veya protein fraksiyonu plazma su yüzdesini azalttığından indirekt ISE biyokimya cihazı Na⁺’yı yapay düşük ölçer; gerçek tonisite normaldir.',
    specificCauses: [
      'Ağır hipertrigliseridemi / lipemi (pankreatit, TPN lipit infüzyonu)',
      'Hiperproteinemi (Multipl miyelom, Waldenström makroglobulinemisi)',
      'Yüksek doz IV immünoglobulin (IVIG) infüzyonu'
    ],
    labProfile: 'Ölçülen Posm: 275–295 (Normal) · Kan gazı Direkt ISE Na⁺: NORMAL',
    perioperativeIcuNote: 'Gerçek hiponatremi değildir; %3 NaCl veya sıvı kısıtlaması VERİLMEZ. Kan gazı cihazı (direkt ISE) gerçek Na⁺’yı anında doğrular.'
  },
  {
    id: 'hypo-et-translocational',
    groupKey: 'non-hypotonic',
    groupLabel: 'Psödo / Translokasyonel',
    categoryTitle: '2. Translokasyonel & Yüksek Ozmolar Açıklı (TURP)',
    mechanism: 'Glukoz/mannitol suyu hücre dışına çekerek hipertonik hiponatremi yapar; TURP’ta %1,5 glisin (~200 mOsm/L) hipotonik + yüksek ozmolar açıklı tablo oluşturur.',
    specificCauses: [
      'Hiperglisemi: DKA / HHS (Katz +1,6; Glukoz >400 için Hillier +2,4)',
      'Hipertonik mannitol, maltoz/sukroz içeren IV solüsyonlar',
      'TURP / Histeroskopi sendromu (%1,5 glisin, %3 sorbitol irrigasyonu)'
    ],
    labProfile: 'Hiperglisemi: Posm >295 · TURP: Posm ~260–280 + Osmolar Açık >10 mOsm/kg',
    perioperativeIcuNote: 'Hiperglisemide insülin+izotonik sıvı verilir (%3 NaCl YASAK). TURP’ta glisin metabolize oldukça gerçek beyin ödemi gelişir — ağır nörolojik bulguda %3 NaCl bolusu gerekir.'
  },
  {
    id: 'hypo-et-low-solute',
    groupKey: 'low-solute',
    groupLabel: 'ADH Baskılı',
    categoryTitle: '3. Düşük Solüt Alımı & Primer Polidipsi',
    mechanism: 'ADH fizyolojik olarak tamamen baskılıdır; ancak diyetteki solüt (tuz/protein) çok düşükse veya su alımı >15–20 L/gün ise böbreğin su atım kapasitesi aşılır.',
    specificCauses: [
      'Bira potomanisi (yüksek sıvı + neredeyse sıfır protein/tuz)',
      'Yaşlılarda "tea-and-toast" (çay-tost) düşük solütlü beslenme',
      'Psikojenik polidipsi (şizofreni, anksiyete)'
    ],
    labProfile: 'Uosm ≤ 100 mOsm/kg · Dansite ≤ 1,003 · UNa < 20 mEq/L',
    perioperativeIcuNote: 'EN YÜKSEK OVERCORRECTION & ODS RİSKİ! Normal beslenme veya tek 1 L %0,9 SF bile masif akuarez (>200 mL/sa) patlatır — proaktif dDAVP clamp düşünün.'
  },
  {
    id: 'hypo-et-hypovol-extrarenal',
    groupKey: 'hypovolemic',
    groupLabel: 'Hipovolemik',
    categoryTitle: '4. Hipovolemik — Ekstrarenal Kayıplar',
    mechanism: 'Hacim kaybı baroreseptörlerle güçlü non-ozmotik ADH salınımını tetikler; hasta su veya hipotonik sıvı içtikçe hiponatremi derinleşir.',
    specificCauses: [
      'GİS kayıpları: Şiddetli kusma, diyare, yüksek debili ileostomi/fistül',
      'Üçüncü boşluk: Akut pankreatit, ileus, peritonit, rabdomiyoliz',
      'Cilt kayıpları: Geniş yanık, aşırı terleme (maraton)'
    ],
    labProfile: 'Uosm > 300 · UNa < 20–30 mEq/L · Yüksek BUN/Kr & Ürik Asit',
    perioperativeIcuNote: 'Tedavi %0,9 SF / dengeli kristaloiddir. İntravasküler hacim dolduğu anda ADH aniden kapanıp akuarez başlar — saatlik idrar >100 mL/sa olursa dDAVP ile frenleyin.'
  },
  {
    id: 'hypo-et-hypovol-renal',
    groupKey: 'hypovolemic',
    groupLabel: 'Hipovolemik',
    categoryTitle: '5. Hipovolemik — Renal Tuz Kaybı (Tiazid & CSW)',
    mechanism: 'Böbrek volüm açığına rağmen idrarla Na⁺ kaybetmeye devam eder (diüretik bloğu, natriüretik peptidler veya mineralokortikoid eksikliği).',
    specificCauses: [
      'Tiazid ve tiazid-benzeri diüretikler (hidroklorotiazid, indapamid — EN SIK ilaç nedeni!)',
      'Serebral Tuz Kaybı (CSW): Subaraknoid kanama (SAK), beyin tümörü, TBH',
      'Primer adrenal yetmezlik (Addison: hiponatremi + HİPERKALEMİ + hipotansiyon)',
      'Tuz kaybettiren nefropatiler, bicarbonatüri (kusma / metabolik alkaloz)'
    ],
    labProfile: 'Uosm > 300 · UNa > 30–40 mEq/L · Düşük CVP / Kollabe IVC',
    perioperativeIcuNote: 'Nöro-YBÜ’de CSW’yi SIADH sanıp sıvı kısıtlamak serebral vazospazm ve inme yapar! Tiazid kesildiğinde veya steroid başlandığında hızlı akuarez/ODS gelişebilir.'
  },
  {
    id: 'hypo-et-siadh-drugs',
    groupKey: 'euvolemic',
    groupLabel: 'Övolemik / SIADH',
    categoryTitle: '6. Övolemik SIADH & İlaç İndüklü Hiponatremi',
    mechanism: 'Ozmolalite düşük ve volüm normal olmasına rağmen uygunsuz ADH salınımı veya böbrek toplayıcı kanalında artmış V2 duyarlılığı serbest su tutar.',
    specificCauses: [
      'Perioperatif stres: Ağrı, bulantı, opioidler, pozitif basınçlı ventilasyon (PEEP)',
      'İlaçlar: SSRI/SNRI, karbamazepin/okskarbazepin, siklofosfamid, vinkristin, desmopressin, OKSİTOSİN (doğumhane!), MDMA, amiodaron, NSAİİ',
      'Malignite (özellikle SCLC), SSS (menenjit, inme, kitle), Akciğer (pnömoni, ARDS)'
    ],
    labProfile: 'Posm <275 · Uosm >100 · UNa >30 · Ürik Asit <4 · Normal K⁺/TSH/Kortizol',
    perioperativeIcuNote: 'Yüksek Uosm (>500) SIADH’de %0,9 SF desalinasyonla Na⁺’yı düşürür! Doğumhanede yüksek doz oksitosin + D5W akut semptomatik hiponatremi/nöbet yapabilir.'
  },
  {
    id: 'hypo-et-endocrine',
    groupKey: 'euvolemic',
    groupLabel: 'Övolemik / SIADH',
    categoryTitle: '7. Endokrin Taklitçiler (SIADH Öncesi Dışlanmalı!)',
    mechanism: 'Kortizol eksikliği CRH/ADH üzerindeki fizyolojik freni kaldırır; ağır hipotiroidi ise kalp debisi ve GFR düşüşüyle non-ozmotik ADH uyarır.',
    specificCauses: [
      'Sekonder adrenal yetmezlik (hipopitüitarizm, kronik steroidin ani kesilmesi, hipofiz cerrahisi)',
      'Ağır hipotiroidi / miksödem koması (hafif hipotiroidi nadiren ciddi hiponatremi yapar)'
    ],
    labProfile: 'Övolemik · UNa > 30 · Uosm > 100 (SIADH’den laboratuvarla AYRILMAZ!) · Düşük Kortizol / Yüksek TSH',
    perioperativeIcuNote: 'SIADH tanısı koymadan önce sabah kortizolü ve TSH mutlaka bakılmalıdır! IV Hidrokortizon başlandıktan 2–4 saat sonra ADH kapanıp ani akuarez/ODS tetiklenebilir.'
  },
  {
    id: 'hypo-et-hypervolemic',
    groupKey: 'hypervolemic',
    groupLabel: 'Hipervolemik',
    categoryTitle: '8. Hipervolemik / Ödemli Durumlar',
    mechanism: 'Toplam vücut tuzu ve suyu artmıştır; ancak efektif arteriyel kan hacmi (EABV) düşük olduğundan baroreseptörler ADH ve RAAS’ı sürekli aktif tutar.',
    specificCauses: [
      'Dekompanse kalp yetmezliği (düşük EF / yüksek venöz basınç)',
      'Siroz ve portal hipertansiyon (splanik vazodilatasyon)',
      'Nefrotik sendrom (hipoalbüminemi) ve ileri böbrek yetmezliği (KBY/ABH)'
    ],
    labProfile: 'Ödem/Asit (+) · UNa < 20–30 (diüretik yoksa) · İleri KBY’de UNa > 30',
    perioperativeIcuNote: 'Sirozlu hastalar ODS açısından EN YÜKSEK RİSK grubundadır (hedef ≤4–6 mEq/L/24 sa). Karaciğer nakli intraoperatif hızlı Na⁺ sıçraması ODS’ye yol açabilir — CVVH veya kontrollü sıvı şarttır.'
  }
];

export const HYPERNATREMIA_ETIOLOGIES: SodiumEtiologyRow[] = [
  {
    id: 'hyper-et-access',
    groupKey: 'water-loss',
    groupLabel: 'Su Erişimi / Kayıp',
    categoryTitle: '1. Yetersiz Su Alımı & Hipodipsi',
    mechanism: 'Susama refleksi hipernatremiye karşı ana savunmadır; suya erişemeyen veya susama merkezi hasarlı hastalarda zorunlu günlük kayıplar hızla hipernatremi yaratır.',
    specificCauses: [
      'YBÜ’de entübe, sedatize veya nörolojik bilinci kapalı hastalar',
      'Demanslı / yatağa bağımlı yaşlılar ve yenidoğan/bebekler',
      'Hipotalamik lezyonlar (kraniofarengioma, sarkoidoz, vasküler — adipsik hipernatremi)'
    ],
    labProfile: 'Uosm > 600–800 mOsm/kg (ADH sağlam, böbrek suyu tutmaya çalışır) · Düşük idrar hacmi',
    perioperativeIcuNote: 'YBÜ’de en sık önlenebilir sebeptir. Sedatize hastalarda günlük bazal serbest su gereksinimi (enteral flush / hipotonik idame) order edilmezse 3–5 günde Na⁺ >150’ye çıkar.'
  },
  {
    id: 'hyper-et-extrarenal',
    groupKey: 'water-loss',
    groupLabel: 'Su Erişimi / Kayıp',
    categoryTitle: '2. Ekstrarenal Hipotonik Sıvı Kayıpları',
    mechanism: 'Ter, solunum buharı ve diyare sıvısı plazmadan daha düşük Na⁺ içerir; yerine izotonik sıvı veya yetersiz su konduğunda net serbest su açığı gelişir.',
    specificCauses: [
      'İnsensible kayıplar: Yüksek ateş (+1°C ≈ +300–500 mL/gün), taşipne, geniş yanıklar, nemlendirilmemiş ventilasyon',
      'GİS kayıpları: Ozmotik diyare (HE için LAKTULOZ!), enfeksiyöz diyare, NG drenaj/kusma'
    ],
    labProfile: 'Uosm > 600 mOsm/kg · UNa < 20 mEq/L · Hipovolemi + Yüksek BUN/Kr',
    perioperativeIcuNote: 'Sirozda laktuloz kaynaklı diyare saatler içinde Na⁺’yı >155’e çıkarabilir. Şok/hipotansiyon varsa önce izotonik kristaloidle perfüzyonu kurtarın, sonra serbest suya geçin.'
  },
  {
    id: 'hyper-et-central-di',
    groupKey: 'di',
    groupLabel: 'Diabetes Insipidus',
    categoryTitle: '3. Santral Diabetes Insipidus (AVP Eksikliği)',
    mechanism: 'Hipotalamus-arka hipofiz aksında ADH (arjinin vazopressin) sentezi veya salınımı durur; böbrek suyu konsantre edemez ve masif su diürezi başlar.',
    specificCauses: [
      'Transsfenoidal hipofiz cerrahisi ve suprasellar tümör rezeksiyonu',
      'Ağır travmatik beyin hasarı (TBH), anevrizmal SAK, hipoksik-iskemik ensefalopati',
      'Beyin ölümü (organ donörlerinin >%70–80’inde görülür!)',
      'Hipofizit, Sheehan sendromu, santral enfeksiyon/infiltrasyon'
    ],
    labProfile: 'İdrar >300 mL/sa (2 sa) · Dansite <1,005 · Uosm <200 · dDAVP’ye dramatik yanıt',
    perioperativeIcuNote: 'dDAVP 1–2 mcg IV/SC (prn — breakthrough polyuria ile) verin. Post-hipofiz 5–10. günde trifazik SIADH fazına dönebileceğinden sabit saatlik dDAVP order etmeyin!'
  },
  {
    id: 'hyper-et-nephrogenic-di',
    groupKey: 'di',
    groupLabel: 'Diabetes Insipidus',
    categoryTitle: '4. Nefrojenik Diabetes Insipidus (AVP Direnci)',
    mechanism: 'ADH düzeyleri yüksek olmasına rağmen böbrek toplayıcı kanalında Aquaporin-2 yanıtı bozulmuştur; eksojen dDAVP’ye yanıt alınmaz.',
    specificCauses: [
      'İlaçlar: LİTYUM (en sık!), amfoterisin B, foskarnet, demoklosiklin, sisplatin, ifosfamid',
      'Elektrolit bozuklukları: HİPERKALSEMİ (>11 mg/dL) ve AĞIR HİPOKALEMİ (<3,0 mEq/L)',
      'Post-obstrüktif diürez, ATN poliürik iyileşme fazı, orak hücreli anemi'
    ],
    labProfile: 'Uosm < 300 mOsm/kg · Poliüri · dDAVP sonrası Uosm artışı minimal (<%10–50)',
    perioperativeIcuNote: 'Hiperkalsemi ve hipokalemiyi düzeltin, lityumu gözden geçirin. Lityum ilişkili NDI’de amilorid (ENaC blokajıyla lityum girişini azaltır) + tiazid + düşük tuz/protein diyet etkilidir.'
  },
  {
    id: 'hyper-et-osmotic',
    groupKey: 'osmotic',
    groupLabel: 'Ozmotik Diürez',
    categoryTitle: '5. Ozmotik Diürez (Üre, Glukoz, Mannitol)',
    mechanism: 'Tübülde geri emilemeyen yüksek solüt yükü suyu beraberinde sürükler; idrardaki Na⁺+K⁺ toplamı plazmadan düşük olduğu için net elektrolitsiz su (EWC) kaybedilir.',
    specificCauses: [
      'YBÜ’de yüksek proteinli enteral/parenteral beslenme veya katabolizma/GİS kanama → ÜRE DİÜREZİ (çok sık gözden kaçar!)',
      'Kontrolsüz hiperglisemi / glukozüri (HHS, DKA, yüksek hızlı D5W infüzyonu)',
      'KİBAS tedavisinde tekrarlayan mannitol infüzyonları'
    ],
    labProfile: 'Uosm: 300–600 mOsm/kg (düşük değil!) · EWC pozitif · Yüksek İdrar Üresi / Glukozüri',
    perioperativeIcuNote: 'YBÜ’de Uosm 450 çıkıp DI dışlanan hipernatremide ilk olarak yüksek proteinli beslenmeye bağlı ÜRE DİÜREZİ düşünün: protein yükünü azaltıp NG serbest su flush ekleyin.'
  },
  {
    id: 'hyper-et-iatrogenic-na',
    groupKey: 'salt-load',
    groupLabel: 'Tuz Yükü / İyatrojenik',
    categoryTitle: '6. İyatrojenik Sodyum Yükü (Hipervolemik)',
    mechanism: 'Ekstraselüler alana hipertonik veya yüksek miktarda Na⁺ verilmesiyle su kazancını aşan net tuz birikimi gelişir; hasta ödemli ve hipervolemiktir.',
    specificCauses: [
      'Yoğun %8,4 NaHCO₃ (resüsitasyon / asidoz) ve %3 NaCl (KİBAS / travma)',
      'Aşırı %0,9 SF (154 mEq/L) resüsitasyonu + devam eden hipotonik idrar kaybı',
      'Yüksek sodyumlu IV antibiyotikler (Fosfomisin ~14,5 mEq/g!, Piperasilin-Tazobaktam, Meropenem, Ampisilin-Sulbaktam)'
    ],
    labProfile: 'Hipervolemik (Ödem / Yüksek CVP) · UNa > 40–100 mEq/L · Pozitif Sıvı Dengesi',
    perioperativeIcuNote: 'Gizli antibiyotik sodyum yükünü gözden geçirin! Hipervolemik hipernatremide %0,9 SF verilmez; Furosemid ile natriürez + kaybedilen volümün D5W ile karşılanması gerekir.'
  },
  {
    id: 'hyper-et-endocrine',
    groupKey: 'salt-load',
    groupLabel: 'Tuz Yükü / İyatrojenik',
    categoryTitle: '7. Mineralokortikoid Fazlalığı',
    mechanism: 'Aldosteron/kortizol artışı distal nefronda ENaC üzerinden Na⁺ tutulumunu ve ozmostat eşiğini hafifçe yukarı kaydırır.',
    specificCauses: [
      'Primer hiperaldosteronizm (Conn sendromu)',
      'Cushing sendromu veya yüksek doz eksojen kortikosteroid (özellikle hidrokortizon/fludrokortizon)'
    ],
    labProfile: 'Hafif Hipernatremi (146–150 mEq/L) · Hipokalemi · Metabolik Alkaloz · Hipertansiyon',
    perioperativeIcuNote: 'Genellikle kronik ve hafiftir; perioperatif asıl risk eşlik eden hipertansiyon ve hipokalemidir (K⁺ optimizasyonu ve kan basıncı kontrolü önceliklidir).'
  },
  {
    id: 'hyper-et-shift',
    groupKey: 'osmotic',
    groupLabel: 'Ozmotik Diürez',
    categoryTitle: '8. Akut İntraselüler Su Şifti (Geçici)',
    mechanism: 'Ağır kas kasılması glikojeni laktat gibi küçük ozmotik partiküllere parçalar; hücre içi ozmolalite artınca su geçici olarak kas içine çekilir.',
    specificCauses: [
      'Status epileptikus / uzamış jeneralize tonik-klonik nöbet',
      'Aşırı efor, malign hipertermi veya akut masif rabdomiyoliz'
    ],
    labProfile: 'Geçici 5–15 mEq/L Na⁺ yükselişi + Ağır Laktik Asidoz + Yüksek CK',
    perioperativeIcuNote: 'Nöbet/kas aktivitesi durduktan 15–30 dakika içinde laktat temizlendikçe su damar içine geri döner ve Na⁺ kendiliğinden bazale iner — agresif D5W yüklemeyin!'
  }
];

export const SODIUM_CLINICAL_PROFILES: Record<SodiumPathwayId, SodiumDisorderClinicalProfile> = {
  hiponatremi: {
    name: 'Hiponatremi (Na⁺ < 135 mEq/L)',
    pathophysiologyNote:
      'Hipotonisite suyu beyin hücrelerine çekerek serebral ödem ve KİBAS yaratır. Genel anestezi, sedasyon ve nöromüsküler blokaj erken uyarıcı SSS semptomlarını (bulantı, baş ağrısı, görme bulanıklığı, konfüzyon) tamamen maskeler.',
    awakeTitle: 'Uyanık / Kooperatif Hasta',
    awakeSubtitle: 'Erken SSS & Nörolojik Bulgular Görülür',
    sedatedTitle: 'Anestezili / Sedatize Hasta',
    sedatedSubtitle: 'Maskelenmiş Tablo · Monitör & Derlenme Alarmları',
    findings: [
      {
        system: 'SSS & Bilinç',
        awakePresentation:
          'Baş ağrısı, bulantı, halsizlik, konsantrasyon güçlüğü, yürüyüş dengesizliği; ağır evrede konfüzyon, görsel bulanıklık (TURP), kusma, nöbet ve koma.',
        sedatedAnesthetizedPresentation:
          'Tüm erken uyarı bulguları tamamen maskelenir! Yalnızca pupiller anizokori/midriyazis, ani nöbet (NMB yoksa) veya ameliyat sonunda UYANMAMA (gecikmiş derlenme / koma) ile ortaya çıkar.'
      },
      {
        system: 'Kardiyovasküler & Hemodinami',
        awakePresentation:
          'Hipovolemide ortostatik hipotansiyon ve taşikardi; TURP sendromunda başlangıçta volüm yüklenmesiyle hipertansiyon ve refleks bradikardi.',
        sedatedAnesthetizedPresentation:
          'Açıklanamayan hipertansiyon + bradikardi (Cushing refleksi = KİBAS/herniasyon alarmı!), refrakter hemodinamik instabilite veya TURP’ta ani pulmoner ödem + desatürasyon.'
      },
      {
        system: 'Anestezik İhtiyacı (MAC) & Derlenme',
        awakePresentation:
          'Sedatiflere, opioidlere ve benzodiazepinlere karşı belirgin aşırı duyarlılık; postoperatif deliryum ve düşme riskinde ciddi artış.',
        sedatedAnesthetizedPresentation:
          'İnhalasyon anesteziklerinin MAC gereksinimi AZALIR; standart dozlarda beklenmedik derin anestezi, uzamış derlenme ve ekstübasyon sonrası şiddetli ajitasyon/deliryum.'
      },
      {
        system: 'Solunum & Havayolu',
        awakePresentation:
          'Ağır serebral ödemde düzensiz solunum, Cheyne-Stokes paterni ve ani santral solunum arresti.',
        sedatedAnesthetizedPresentation:
          'Kontrollü mekanik ventilasyonda santral apne maskelenir; ekstübasyon sonrası ani hipoventilasyon, aspirasyon veya nörojenik pulmoner ödem (SpO₂ düşüşü, köpüklü sekresyon).'
      },
      {
        system: 'İdrar & Kan Gazı İpuçları',
        awakePresentation:
          'Şiddetli halsizlik/kramp yanında polidipsi (bira potomani) veya konsantre az idrar (SIADH).',
        sedatedAnesthetizedPresentation:
          'En erken yatak başı alarmı kan gazı Na⁺ trendi + saatlik idrar torbasıdır: ani >100–150 mL/sa berrak idrar (dansite <1,005) = AKUAREZ & ODS TEHLİKESİ!'
      }
    ]
  },
  hipernatremi: {
    name: 'Hipernatremi (Na⁺ > 145 mEq/L)',
    pathophysiologyNote:
      'Hipertonisite suyu beyin parankiminden dışarı çekerek hücresel dehidratasyon ve dural köprü veni gerilmesi (subdural/SAK) oluşturur. Anestezi ve sedasyon koruyucu susama refleksini ortadan kaldırır.',
    awakeTitle: 'Uyanık / Kooperatif Hasta',
    awakeSubtitle: 'Susama Refleksi & İrritabilite Belirgindir',
    sedatedTitle: 'Anestezili / Sedatize Hasta',
    sedatedSubtitle: 'Susama Yok · Şok, Poliüri & Gecikmiş Uyanma',
    findings: [
      {
        system: 'SSS & Susama Mekanizması',
        awakePresentation:
          'Şiddetli susuzluk (koruyucu refleks), huzursuzluk, irritabilite, letarji, hiperrefleksi, kas seğirmeleri, ataksi; >160 mEq/L’de konfüzyon, nöbet ve koma.',
        sedatedAnesthetizedPresentation:
          'Susama refleksi tamamen kaybolmuştur (su isteyemez!). Post-op dönemde açıklanamayan uyanmama/koma, yeni fokal nörolojik defisit veya pupiller asimetri (köprü veni yırtılması → subdural hematom!).'
      },
      {
        system: 'Kardiyovasküler & Hemodinami',
        awakePresentation:
          'Kuru mukozalar, azalmış cilt turgoru, ortostatik hipotansiyon, taşikardi ve oligüri (hipovolemik tipte).',
        sedatedAnesthetizedPresentation:
          'Anestezi indüksiyonuyla (propofol/vazodilatasyon + PEEP) DERİN, BEKLENMEDİK HİPOTANSİYON ve vazopresör ihtiyacı! Hipervolemik tipte ise yüksek CVP ve akciğer konjesyonu.'
      },
      {
        system: 'Anestezik İhtiyacı (MAC) & Derlenme',
        awakePresentation:
          'Hafif-orta düzeyde ajitasyon ve artmış sempatik tonus; ağır düzeyde (>160) ilerleyici bilinç bulanıklığı.',
        sedatedAnesthetizedPresentation:
          'Akut hipernatremide BOS Na⁺ artışı nedeniyle MAC gereksinimi ARTABİLİR; buna karşın ağır (>160) hipernatremik ensefalopati/komada klinik anestezik ihtiyacı belirgin düşer ve derlenme gecikir.'
      },
      {
        system: 'Renal & Saatlik İdrar İzlemi',
        awakePresentation:
          'Santral/Nefrojenik DI’de durdurulamayan poliüri ve noktüri; ekstrarenal kayıpta koyu az idrar.',
        sedatedAnesthetizedPresentation:
          'Hipofiz cerrahisi, TBH veya donör bakımında saatlik idrarın aniden >250–300 mL/sa olması + su gibi berrak görünüm (dansite <1,005) = AKUT SANTRAL DI alarmı!'
      },
      {
        system: 'Doku Perfüzyonu & Metabolizma',
        awakePresentation:
          'Halsizlik, rabdomiyoliz eğilimi ve hipertermi (dehidratasyon ateşi).',
        sedatedAnesthetizedPresentation:
          'Artan laktat, metabolik asidoz, yüksek hematokrit/BUN ve yüksek hızlı D5W infüzyonu altında dirençli hiperglisemi (glukozüri → ozmotik diürezle paradoksal Na⁺ artışı).'
      }
    ]
  }
};

export const SODIUM_CLINICAL_CASES: SodiumClinicalCase[] = [
  {
    id: 'case-turp',
    shortTag: 'TURP',
    title: 'Vaka 1: Spinal Anestezi Altında TURP Sendromu',
    setting: 'Ameliyathane · Üroloji · 72 yaş Erkek',
    vignette:
      'Monopolar TURP ameliyatının 55. dakikasında (%1,5 glisin irrigasyonu) uyanık spinal anestezili hasta aniden "etrafı sisli görüyorum" diyor, huzursuzlanıyor ve kan basıncı 175/95 mmHg, nabız 46/dk oluyor. Hemen ardından jeneralize tonik-klonik nöbet başlıyor.',
    labs: [
      { label: 'Kan Gazı Na⁺', value: '115 mEq/L (Preop 139)' },
      { label: 'Ölçülen Posm', value: '274 mOsm/kg' },
      { label: 'Hesaplanan / Gap', value: '~240 / +34 mOsm/kg' },
      { label: 'Süre', value: '< 1 saat (Akut)' }
    ],
    question: 'Bu hastada en doğru ve öncelikli müdahale kombinasyonu nedir?',
    options: [
      {
        id: 'a',
        label: 'Yalnızca Furosemid 40 mg IV verip Na⁺’nın 24 saatte en fazla 6 mEq/L yükselmesini beklemek',
        isCorrect: false,
        rationale:
          'Yanlış. Furosemid tek başına sodyumu daha da düşürebilir ve hasta akut (<1 saat) gelişen ağır nöbet/beyin ödemi tablosundadır; kronik 6 mEq/L sınırı akut nöbette %3 NaCl bolusunu geciktirmez.'
      },
      {
        id: 'b',
        label: 'Cerrahiyi derhal durdur, havayolu/nöbet kontrolü sağla ve 100–150 mL (2 mL/kg) %3 NaCl IV bolus (10–20 dk) başla',
        isCorrect: true,
        rationale:
          'Doğru! %1,5 glisin (~200 mOsm/L) hipotonik + yüksek ozmolar açıklı (+34 mOsm/kg) akut hiponatremi ve glisin nörotoksisitesi yapar. İlk adım irrigasyonu/cerrahiyi derhal sonlandırmak, oksijenasyon/nöbeti (midazolam/propofol) kontrol etmek ve beklemeden 100–150 mL %3 NaCl IV bolus vererek Na⁺’yı +4–6 mEq/L yükseltmektir. Akut olguda ODS riski çok düşüktür.'
      },
      {
        id: 'c',
        label: '1000 mL Ringer Laktat hızlı yükleyip nöbetin kendiliğinden geçmesini izlemek',
        isCorrect: false,
        rationale:
          'Yanlış. Ringer Laktat (Na 130, 273 mOsm/L) hafif hipotoniktir ve zaten intravasküler volüm yüklenmesi yaşayan TURP hastasında akciğer ve beyin ödemini ağırlaştırır.'
      }
    ],
    takeaway:
      'Spinal anestezi TURP sendromunun erken nörolojik bulgularını (görme bulanıklığı, ajitasyon) yakalamada avantajlıdır. %1,5 glisin yüksek ozmolar açıklı hipotonik hiponatremi yapar; akut ağır semptomda %3 NaCl bolusu hayat kurtarır.',
    recommendedTab: 'calculator'
  },
  {
    id: 'case-ods-trap',
    shortTag: 'ODS',
    title: 'Vaka 2: Kronik Alkolizmde Derin Hiponatremi & Ani Poliüri',
    setting: 'Yoğun Bakım · 54 yaş Erkek · 65 kg',
    vignette:
      'Kronik alkol kullanımı ve malnütrisyonu olan hasta genel durum bozukluğuyla yatıyor (nöbet/koma yok). Başlangıç Na⁺ 104 mEq/L, K⁺ 2,5 mEq/L. Gece nöbetinde %0,9 SF + 40 mEq/L KCl başlanıyor. 6 saat sonra idrar torbasında saatlik 280 mL berrak idrar (dansite 1,002) görülüyor ve kontrol Na⁺ 113 mEq/L (+9 mEq/L!) geliyor.',
    labs: [
      { label: 'Başlangıç Na⁺', value: '104 mEq/L' },
      { label: '6. Saat Na⁺', value: '113 mEq/L (+9!)' },
      { label: 'Başlangıç K⁺', value: '2,5 mEq/L' },
      { label: 'İdrar Çıkışı', value: '280 mL/sa (Dansite 1,002)' }
    ],
    question: 'Bu kritik aşırı düzeltme (overcorrection) tablosunda acil eyleminiz nedir?',
    options: [
      {
        id: 'a',
        label: 'SF’yi kapatıp hastayı 18 saat boyunca sıvısız izleyerek Na⁺’nın sabit kalmasını beklemek',
        isCorrect: false,
        rationale:
          'Yanlış! Hasta şu an aktif su diürezinde (akuarez — 280 mL/sa dilüe idrar). Sadece SF’yi kapatırsanız serbest su kaybetmeye devam ederek Na⁺ 120’nin üzerine fırlayacak ve fatal ODS gelişecektir.'
      },
      {
        id: 'b',
        label: 'Tüm Na⁺ sıvılarını durdur, hemen dDAVP 1–2 mcg IV/SC ver ve D5W 3–5 mL/kg/sa ile Na⁺’yı ~110 mEq/L’ye geri indir',
        isCorrect: true,
        rationale:
          'Doğru! Na ≤105 + alkolizm + hipokalemi en yüksek ODS risk grubudur (hedef ≤4–6, sert tavan 8 mEq/L/24 sa). KCl eklenmesi ve ADH kapanmasıyla gelişen akuarezde derhal dDAVP ile su kaybı kilitlenir ve D5W ile kontrollü geri indirme (re-lowering) yapılır.'
      },
      {
        id: 'c',
        label: 'Hipokalemi olduğu için %3 NaCl + KCl’ye geçip 120 mEq/L’ye tamamlamak',
        isCorrect: false,
        rationale:
          'Tehlikeli hata! Hem %3 NaCl hem KCl (Edelman ilkesi) serum Na⁺’yı daha da hızla yükselterek geri dönüşsüz Santral Pontin Miyelinozis (ODS) oluşturur.'
      }
    ],
    takeaway:
      'Hipovolemik/potomani hastada %0,9 SF + KCl bile Na⁺’yı beklenenden 2–3 kat hızlı fırlatabilir. Saatlik idrar >100 mL/sa olduğunda dDAVP + D5W kurtarma refleks olmalıdır.',
    recommendedTab: 'protocols'
  },
  {
    id: 'case-csw-vs-siadh',
    shortTag: 'CSW',
    title: 'Vaka 3: Subaraknoid Kanama Sonrası 5. Gün — SIADH mı, CSW mi?',
    setting: 'Nöro-YBÜ · 49 yaş Kadın · Anevrizma Klipleme Post-Op 5. Gün',
    vignette:
      'Anevrizmal SAK sonrası izlenen hastada serum Na⁺ 138’den 124 mEq/L’ye düşüyor. Hasta son 24 saatte 4,2 litre idrar çıkarmış; santral venöz basıncı (CVP) 2 mmHg, IVC solunumla tamamen kollabe oluyor ve taşikardik (112/dk).',
    labs: [
      { label: 'Serum Na⁺', value: '124 mEq/L' },
      { label: 'İdrar Na⁺ (UNa)', value: '118 mEq/L' },
      { label: 'İdrar Ozm', value: '480 mOsm/kg' },
      { label: 'CVP / Sıvı Dengesi', value: '2 mmHg / −2,4 L' }
    ],
    question: 'En olası tanı ve vazospazmı önleyecek doğru tedavi hangisidir?',
    options: [
      {
        id: 'a',
        label: 'SIADH — Günlük 800 mL sıvı kısıtlaması uygula',
        isCorrect: false,
        rationale:
          'Kritik hata! Her iki tabloda da UNa >40 ve Uosm yüksektir; ancak bu hasta belirgin HİPOVOLEMİK (CVP 2, −2,4 L negatif denge, taşikardi). SAK hastasında sıvı kısıtlaması serebral vazospazm ve ağır inmeye yol açar!'
      },
      {
        id: 'b',
        label: 'Serebral Tuz Kaybı (CSW) — İntravasküler volümü %0,9 SF / kontrollü %3 NaCl ile yerine koy, gerekirse Fludrokortizon ekle',
        isCorrect: true,
        rationale:
          'Doğru! Yüksek idrar Na⁺ (>100), poliüri ve belirgin hipovolemi (düşük CVP, negatif denge) klasik CSW tablosudur. Tedavi SIADH’nin tam tersidir: sıvı kısıtlaması YASAKTIR; agresif volüm ve tuz replasmanı yapılır.'
      },
      {
        id: 'c',
        label: 'Santral Diabetes Insipidus — Hemen dDAVP 2 mcg IV ve D5W başla',
        isCorrect: false,
        rationale:
          'Yanlış. Santral DI’de hipernatremi ve dilüe idrar (Uosm <200) görülür; burada ise hiponatremi ve konsantre/tuzdan zengin idrar (Uosm 480, UNa 118) mevcuttur.'
      }
    ],
    takeaway:
      'Nöro-YBÜ’de UNa >30 tek başına SIADH tanısı koydurmaz; volüm durumunu (CVP, IVC, sıvı dengesi) kontrol etmeden asla sıvı kısıtlamayın!',
    recommendedTab: 'pathway'
  },
  {
    id: 'case-central-di',
    shortTag: 'Santral DI',
    title: 'Vaka 4: Hipofiz Cerrahisi Sonrası Masif Poliüri',
    setting: 'PACU / YBÜ · 38 yaş Erkek · Transsfenoidal Makroadenom',
    vignette:
      'Transsfenoidal hipofiz adenomu rezeksiyonundan 6 saat sonra hastanın saatlik idrar çıkışı iki saat üst üste 480 mL/sa ve 520 mL/sa ölçülüyor. İdrar su gibi berrak, dansitesi 1,002. Serum Na⁺ ameliyat sonundaki 141’den 152 mEq/L’ye yükselmiş.',
    labs: [
      { label: 'Serum Na⁺', value: '152 mEq/L (↑11 / 6 sa)' },
      { label: 'İdrar Çıkışı', value: '500 mL/sa (2 sa üst üste)' },
      { label: 'İdrar Dansitesi', value: '1,002' },
      { label: 'İdrar Ozm', value: '115 mOsm/kg' }
    ],
    question: 'Bu aşamada en uygun yönetim yaklaşımı nedir?',
    options: [
      {
        id: 'a',
        label: 'Desmopressin (dDAVP) 1–2 mcg IV/SC tek doz uygula, kaybedilen serbest suyu D5W/oral su ile karşıla ve sonraki dozu tekrar poliüri gelişirse ver',
        isCorrect: true,
        rationale:
          'Doğru! Akut post-op Santral DI tanı kriterleri (2 ardışık saat >300 mL/sa, dansite <1,005, Uosm <200, yükselen Na⁺) tam karşılanıyor. Tek doz (prn) dDAVP + serbest su replasmanı esastır; sabit saatlik dDAVP, 5–7. günde gelebilecek trifazik SIADH fazında ağır hiponatremi yaratabilir.'
      },
      {
        id: 'b',
        label: 'İdrar çıkışını karşılamak için saatte 500 mL %0,9 SF ver ve dDAVP kullanma',
        isCorrect: false,
        rationale:
          'Yanlış. Hasta saf serbest su kaybederken %0,9 SF (154 mEq/L Na⁺) vermek hipernatremiyi daha da kötüleştirir ve idrar hacmini azaltmaz.'
      },
      {
        id: 'c',
        label: '7 gün boyunca düzenli 8 saatte bir 4 mcg IV dDAVP order et',
        isCorrect: false,
        rationale:
          'Yanlış. Post-op DI çoğunlukla geçicidir veya trifazik yanıtla SIADH’ye döner; yüksek ve sabit doz dDAVP su zehirlenmesi ve ağır hiponatremiye neden olur.'
      }
    ],
    takeaway:
      'Post-hipofiz Santral DI’de dDAVP her zaman "idrar çıkışı yeniden >200–250 mL/sa olunca" (breakthrough polyuria) titre edilerek tekrarlanır.',
    recommendedTab: 'protocols'
  },
  {
    id: 'case-hyper-shock',
    shortTag: 'Hiper Şok',
    title: 'Vaka 5: Hipotansif Yaşlı Hastada Kronik Ağır Hipernatremi',
    setting: 'Acil / Yoğun Bakım · 81 yaş Kadın · 58 kg',
    vignette:
      'Bakımevinden 4 gündür ateş ve beslenme bozukluğu ile getirilen demanslı hasta konfüze. Kan basıncı 78/46 mmHg, nabız 124/dk, kapiller dolum 5 sn, dil kupkuru. Laboratuvarda serum Na⁺ 164 mEq/L, laktat 4,4 mmol/L geliyor.',
    labs: [
      { label: 'Serum Na⁺', value: '164 mEq/L (Kronik)' },
      { label: 'KB / Nabız', value: '78/46 mmHg · 124/dk' },
      { label: 'Laktat', value: '4,4 mmol/L' },
      { label: 'TBW (0,45×58)', value: '26,1 Litre' }
    ],
    question: 'İlk 1 saatlik sıvı tercihi ve ardından 48–72 saatlik düzeltme hızı nasıl olmalıdır?',
    options: [
      {
        id: 'a',
        label: 'Derhal 1000 mL %5 Dekstroz (D5W) hızlı bolus vererek Na⁺’yı 24 saatte 144’e düşür',
        isCorrect: false,
        rationale:
          'Çifte ölümcül hata! 1) D5W şok resüsitasyonu yapamaz (intravaskülerde kalmaz). 2) Kronik hipernatremide 24 saatte −20 mEq/L düşüş (tavan ≤10–12) idiogenik ozmolitler yüzünden fatal beyin ödemine yol açar!'
      },
      {
        id: 'b',
        label: 'Önce izotonik kristaloid (%0,9 SF veya İsolyte-S) ile hemodinamiyi toparla; şok düzelince D5W / NG su ile Na⁺’yı ≤10 mEq/L/24 sa hızla (en az 48–72 saatte) düşür',
        isCorrect: true,
        rationale:
          'Doğru! Hipovolemik şokta birinci öncelik izotonik kristaloidle organ perfüzyonunu kurtarmaktır (%0,9 SF, Na 164 hastaya göre zaten göreceli hipotoniktir). Perfüzyon oturduktan sonra ~4,5 L serbest su açığı en az 48–72 saate yayılıp ≤10 mEq/L/24 sa (≤0,5 mEq/L/sa) hızla kapatılır.'
      },
      {
        id: 'c',
        label: 'Furosemid 40 mg IV + %0,45 NaCl 250 mL/sa başla',
        isCorrect: false,
        rationale:
          'Yanlış. Hipotansif hipovolemik şoktaki hastaya furosemid vermek kardiyovasküler kollapsı derinleştirir; furosemid yalnızca hipervolemik (tuz yüklü) hipernatremide kullanılır.'
      }
    ],
    takeaway:
      'Hipovolemik hipernatremide önce izotonik kristaloidle şoku tedavi et, ardından serbest su açığını ≤10–12 mEq/L/24 sa tavanıyla en az 48–72 saatte kapat.',
    recommendedTab: 'calculator'
  },
  {
    id: 'case-dka-translocational',
    shortTag: 'DKA / HHS',
    title: 'Vaka 6: Hiperglisemide Translokasyonel Hiponatremi Tuzağı',
    setting: 'Acil / Yoğun Bakım · 62 yaş Erkek · Tip 2 DM (HHS / DKA)',
    vignette:
      '3 gündür poliüri ve halsizlikle başvuran diyabetik hasta letarjik ve dehidrate (KB 92/58 mmHg, nabız 116/dk). İlk kan gazında Na⁺ 123 mEq/L okunuyor ve nöbet ekibi acil "%3 NaCl bolusu" hazırlıyor. Ancak eş zamanlı kan glukozu 720 mg/dL, BUN 42 mg/dL ölçülüyor.',
    labs: [
      { label: 'Ham Ölçülen Na⁺', value: '123 mEq/L' },
      { label: 'Kan Glukozu', value: '720 mg/dL' },
      { label: 'Hesaplanan Posm', value: '301 mOsm/kg (Hipertonik!)' },
      { label: 'Hillier Düzeltilmiş Na⁺', value: '≈ 137,9 mEq/L' }
    ],
    question: 'Bu hastada "%3 NaCl" vermek yerine en doğru ilk yaklaşım nedir?',
    options: [
      {
        id: 'a',
        label: 'Na⁺ 123 ve hasta letarjik olduğu için hemen 150 mL %3 NaCl IV bolus ver',
        isCorrect: false,
        rationale:
          'Tehlikeli hata! Bu hasta hipotonik değil, HİPERTONİKTİR (Posm 301 mOsm/kg). Yüksek glukoz suyu hücre dışına çekerek sodyumu seyreltmiştir; %3 NaCl vermek beyin hücrelerini daha da büzüştürüp ağır nörolojik hasar yapar!'
      },
      {
        id: 'b',
        label: '%3 NaCl’yi durdur; Hillier (+2,4) ile düzeltilmiş Na⁺ (~138) normal/sınırda olduğundan izotonik sıvı resüsitasyonu + IV insülin + K⁺ takibiyle tedavi et',
        isCorrect: true,
        rationale:
          'Doğru! Glukoz >400 mg/dL iken Hillier formülü [123 + 0,024 × (720 − 100) = 137,9 mEq/L] gerçek sodyumun aslında normal (~138) olduğunu gösterir (Katz ile ~133). İnsülinle glukoz düştükçe su hücre içine dönecek ve ölçülen Na⁺ kendiliğinden yükselecektir; şok düzeldikten sonra düzeltilmiş Na⁺ durumuna göre %0,45 NaCl değerlendirilir.'
      },
      {
        id: 'c',
        label: 'SIADH düşünüp 800 mL/gün sıvı kısıtlaması uygula',
        isCorrect: false,
        rationale:
          'Yanlış! HHS/DKA hastası glukozüriye bağlı ağır ozmotik diürez ve ciddi hipovolemi içindedir; sıvı kısıtlaması dolaşım kollapsı ve akut böbrek hasarını ağırlaştırır.'
      }
    ],
    takeaway:
      'Ölçülen düşük Na⁺ + yüksek glukozda mutlaka Katz (≤400: +1,6) / Hillier (>400: +2,4) düzeltmesi yapın; translokasyonel hipertonik hiponatremide %3 NaCl KONTRENDİKEDİR!',
    recommendedTab: 'calculator'
  }
];
