export type PotassiumPathwayId = 'hipokalemi' | 'hiperkalemi';
export type PotassiumStepCategory = 'dx' | 'rx' | 'anesthesia' | 'safety';

export interface PotassiumStep {
  id: string;
  order: number;
  category: PotassiumStepCategory;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  keyMetric: string;
  summary: string;
  clinicalActions: string[];
  criticalPearl: string;
  pitfall: string;
}

export interface PotassiumEtiologyRow {
  id: string;
  groupKey: string;
  groupLabel: string;
  cause: string;
  mechanism: string;
  urineAndAcidBase: string;
  anesthesiaIcuPearl: string;
}

export interface PotassiumClinicalProfile {
  title: string;
  subtitle: string;
  thresholdBanner: string;
  awakeVsAnesthetizedNote: string;
  systems: {
    system: string;
    awake: string;
    anesthetized: string;
    criticalMechanism: string;
  }[];
}

export interface PotassiumAgentItem {
  id: string;
  name: string;
  category: 'stabilizer' | 'shift' | 'elimination' | 'replacement';
  categoryLabel: string;
  trStock: string;
  dose: string;
  onset: string;
  duration: string;
  expectedDeltaK: string;
  routeAndSafety: string;
  anesthesiaWarning: string;
}

export interface PerioperativePotassiumRule {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'info';
  rule: string;
  action: string;
}

export interface PotassiumClinicalCase {
  id: string;
  shortTag: string;
  title: string;
  setting: string;
  vitals: string;
  labs: string;
  ecgOrMonitor: string;
  stem: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  takeaway: string;
}

export const POTASSIUM_PATHWAYS: Record<PotassiumPathwayId, PotassiumStep[]> = {
  hipokalemi: [
    {
      id: 'hypok-1',
      order: 1,
      category: 'dx',
      categoryLabel: 'TANI & ACİLİYET',
      shortTitle: 'Şiddet, EKG & Psödohipokalemi',
      title: '1. Klinik Şiddeti Sınıfla, Acil EKG Çek & Psödohipokalemiyi Dışla',
      keyMetric: 'Hafif 3,0–3,4 · Orta 2,5–2,9 · Şiddetli < 2,5',
      summary:
        'Normal serum K⁺ 3,5–5,0 mEq/L’dir. K⁺ < 3,0 mEq/L, semptomatik (paralizi/ileus) veya EKG değişikliği (ST çökmesi, T düzleşmesi, belirgin U dalgası, psödo-QT/QU uzaması, PVC/TdP) varsa acil monitörizasyon ve IV replasman gerekir.',
      clinicalActions: [
        'Hafif (3,0–3,4), Orta (2,5–2,9) ve Şiddetli (< 2,5 mEq/L veya EKG/paralizi) olarak 3 basamakta sınıfla.',
        'Acil 12-derivasyon EKG çek: DII ve V2–V4’te T düzleşmesi/inversiyonu, ST depresyonu, belirgin U dalgası (> 1 mm) ve QU uzaması (Torsades riski) ara.',
        'Psödohipokalemiyi dışla: Aşırı lökositoz (> 100.000/mm³, AML/KML) oda ısısında bekleyen tüpte hücrelerin K⁺’yı içine çekmesine yol açar; heparinize kan gazı veya hızla soğutulmuş plazma ile doğrula.'
      ],
      criticalPearl:
        'Hipokalemi kalp kasında IKr ve Kir2.1 kanallarını inhibe ederek faz 3 repolarizasyonu uzatır (EAD → Torsades de Pointes). Digoksin kullanan veya akut MI/iskemili hastalarda K⁺ 3,2 mEq/L bile fatal ventriküler aritmi tetikleyebilir!',
      pitfall:
        'Aşırı lökositozlu hastada oda ısısında beklemiş örnekten çıkan psödohipokalemiye agresif IV KCl vermek iyatrojenik hiperkalemi ve arreste yol açabilir.'
    },
    {
      id: 'hypok-2',
      order: 2,
      category: 'dx',
      categoryLabel: 'ŞİFT vs GERÇEK AÇIK',
      shortTitle: 'Transselüler Şift & Rebound Riski',
      title: '2. Hücre İçi Şifti Gerçek Total Vücut Kaybından Ayır',
      keyMetric: 'Şiftte Rebound Hiperkalemi Riski!',
      summary:
        'Vücut K⁺’sının %98’i hücre içindedir (~3.500 mEq). Serum K⁺ düşüklüğü her zaman total açık anlamına gelmez; insülin, β₂-agonist, alkaloz, hipotermi veya tirotoksik periyodik paralizide K⁺ sadece hücre içine kaymıştır.',
      clinicalActions: [
        'Yakın zamanda verilen insülin, salbutamol/adrenalin infüzyonu, NaHCO₃, agresif hiperventilasyon (akut alkaloz) veya terapötik hipotermi varlığını sorgula.',
        'Tirotoksik veya ailesel periyodik paralizide total K⁺ deposu normaldir: agresif KCl yerine düşük doz kontrollü KCl + non-selektif β-bloker (Propranolol) tercih et.',
        'Gerçek açık varsa non-lineer dinamiği hatırla: 4,0 → 3,0 arası ~200–400 mEq, < 3,0 altında her 1 mEq/L düşüş ~400–600 mEq total kayba karşılık gelir.'
      ],
      criticalPearl:
        'Şift kaynaklı hipokalemide (ör. tirotoksik periyodik paralizi veya hipotermi) tetikleyici düzeldiğinde K⁺ hızla hücre dışına geri döner; öncesinde yüksek doz KCl verildiyse saatler içinde şiddetli rebound hiperkalemi gelişir!',
      pitfall:
        'Refeeding sendromu ve DKA tedavisinde hem gerçek total açık hem de insülinle akut şift bir aradadır; bu iki tabloda sık (2–4 saatte bir) K⁺ ve Mg²⁺/PO₄³⁻ kontrolü şarttır.'
    },
    {
      id: 'hypok-3',
      order: 3,
      category: 'dx',
      categoryLabel: 'ETİYOLOJİ AYIRIMI',
      shortTitle: 'İdrar K/Cr Oranı & Asit-Baz',
      title: '3. Renal vs Ekstrarenal Kaybı Spot İdrar K/Cr ile Ayır',
      keyMetric: 'İdrar K/Cr < 13 vs ≥ 13 mEq/g',
      summary:
        'Spot idrar potasyum/kreatinin oranı (veya 24 saatlik idrar K⁺), böbreğin potasyumu koruyup korumadığını gösterir. Modern nefrologlar TTKG yerine İdrar K/Cr oranını kullanır.',
      clinicalActions: [
        'İdrar K/Cr < 13 mEq/g (< 1,5 mEq/mmol Cr) veya spot idrar K⁺ < 20 mEq/L: Böbrek K⁺’yı koruyor → GİS kaybı (diyare, laksatif), düşük alım veya transselüler şift.',
        'İdrar K/Cr ≥ 13 mEq/g (≥ 1,5 mEq/mmol Cr): Uygunsuz renal kayıp → Kan basıncı ve asit-baz durumuna bak.',
        'Metabolik asidoz + renal kayıp → Tip 1 veya Tip 2 RTA, karbonik anhidraz inhibitörü (asetazolamid), DKA; Metabolik alkaloz + normotansif → Kusma/NG (idrar Cl⁻ < 20), diüretik, Bartter/Gitelman; Metabolik alkaloz + hipertansiyon → Primer hiperaldosteronizm, Cushing, renovasküler HT, Liddle.'
      ],
      criticalPearl:
        'Kusma/NG drenajında mide sıvısındaki K⁺ aslında düşüktür (~5–10 mEq/L); hipokaleminin asıl nedeni volüm kaybına bağlı ikincil hiperaldosteronizm ve distale gelen HCO₃⁻’nın (emilemeyen anyon) renal K⁺ atılımını artırmasıdır! İdrar Cl⁻ < 20 mEq/L olması tanıyı koydurur.',
      pitfall:
        'TTKG (Transtübüler K⁺ Gradiyenti) üre geri emilimi ve ozmolalite varsayımları nedeniyle geçerliliğini yitirmiştir; tanısal ayrımda spot İdrar K/Cr oranı daha güvenilirdir.'
    },
    {
      id: 'hypok-4',
      order: 4,
      category: 'safety',
      categoryLabel: 'MAGNEZYUM & DKA KİLİDİ',
      shortTitle: 'ROMK (Mg²⁺) & DKA K < 3,3 Kuralı',
      title: '4. Eşlik Eden Hipomagnezemiyi ve DKA İnsülin Eşiğini Kontrol Et',
      keyMetric: 'Hedef Mg ≥ 2,0 mg/dL · DKA K ≥ 3,3',
      summary:
        'Hipokalemili hastaların %40–50’sinde eşlik eden hipomagnezemi vardır. Hücre içi Mg²⁺ olmadan distal nefrondaki ROMK kanalları kilitlenemez ve verilen KCl idrarla boşa atılır.',
      clinicalActions: [
        'Her orta-şiddetli veya dirençli hipokalemide serum Mg²⁺ bak; < 2,0 mg/dL ise K⁺ ile birlikte (veya öncesinde) 1–2 ampul %15 MgSO₄ (1,5–3 g) IV uygula.',
        'DKA / HHS’de serum K⁺ < 3,3 mEq/L ise İNSÜLİN BAŞLAMA! Önce %0,9 SF + 20–40 mEq/saat KCl verip K⁺ ≥ 3,3–3,5 olunca insüline geç.',
        'K⁺ 3,3–5,2 mEq/L olan DKA hastasında insülin başlarken her litre sıvıya 20–30 mEq KCl ekle; yalnızca K⁺ > 5,2–5,3 ise potasyumsuz başla ve 2 saatte bir kontrol et.'
      ],
      criticalPearl:
        'DKA hastası başvurduğunda asidemi ve insülin eksikliği nedeniyle serum K⁺ 4,2 mEq/L (normal) görünse bile ortalama 3–5 mEq/kg (200–350 mEq) gerçek total K⁺ açığı vardır; insülin + sıvı başlandığı anda serum K⁺ hızla çöker!',
      pitfall:
        'Hipokalemi düzeltilmeden verilen insülin veya %5 Dekstroz taşıyıcı sıvı, endojen/eksojen insülinle K⁺’yı hücre içine çekerek dakika/saatler içinde VF/Torsades tetikler.'
    },
    {
      id: 'hypok-5',
      order: 5,
      category: 'rx',
      categoryLabel: 'REPLASMAN PROTOKOLÜ',
      shortTitle: 'Oral vs Periferik vs SVK Hız/Derişim',
      title: '5. Güvenli Yol, Taşıyıcı Sıvı, Derişim ve İnfüzyon Hızını Seç',
      keyMetric: 'Periferik ≤ 40 mEq/L & ≤ 10 mEq/sa',
      summary:
        'Oral/enteral yol mümkünse en güvenli seçenektir. IV replasmanda taşıyıcı ilk tercih %0,9 SF’dir (dekstrozdan kaçın); potasyum ASLA IV puşe/bolus yapılmaz!',
      clinicalActions: [
        'Hafif-orta asemptomatik ve GİS çalışan hastada oral/enteral tercih et: TR’de Kalinor® efervesan (40 mEq K⁺) veya KCl solüsyonu (günde bölünmüş 40–80 mEq).',
        'Periferik IV: Maks derişim ≤ 40 mEq/L (60 mEq/L üzeri kimyasal flebit/nekroz!), maks hız ≤ 10 mEq/saat; taşıyıcı %0,9 NaCl (SF).',
        'Santral Venöz Kateter (SVK): Standart ≤ 80–100 mEq/L, sıvı kısıtlı YBÜ perfüzörde ≤ 400 mEq/L (ör. 50 mL’de 20 mEq KCl), rutin hız ≤ 20 mEq/saat (yaşamı tehdit eden aritmi/paralizi durumunda sürekli EKG + SVK ile 40 mEq/saat’e çıkılabilir).',
        'Ağır KBY (eGFR < 30) veya oligüride ilk seansı 20–30 mEq ile sınırla ve her 20–40 mEq sonrası kontrol K⁺ bak.'
      ],
      criticalPearl:
        'KCl ve Kaliphos® yüksek riskli (ISMP High-Alert) ilaçlardır; konsantre ampul doğrudan puşe edildiğinde ani diyastolik asistoli/VF yapar. Daima elektronik infüzyon pompası veya perfüzörle uygula ve iki kişi çapraz doğrula.',
      pitfall:
        '50 mL enjektör perfüzörüne 4 ampul (40 mL) KCl çekip üzerine 50 mL SF eklemeye çalışmak fiziksel olarak imkansızdır; perfüzörde toplam hacim 50 mL’ye tamamlanmalıdır (örn. 20 mL KCl + 30 mL SF = 50 mL, 400 mEq/L).'
    },
    {
      id: 'hypok-6',
      order: 6,
      category: 'anesthesia',
      categoryLabel: 'ANESTEZİ & PERİOPERATİF',
      shortTitle: 'Elektif Eşik, Ventilasyon & NMB',
      title: '6. Perioperatif Anestezi, Ventilasyon ve NMB Güvenliğini Yönet',
      keyMetric: 'Akut K < 3,0 → Elektif Ertele',
      summary:
        'Hipokalemi non-depolarizan kas gevşeticilerin (NDNMB) etkisini uzatır ve agresif hiperventilasyonla (respiratuvar alkaloz) saniyeler-dakikalar içinde ağırlaşıp malign aritmiye dönebilir.',
      clinicalActions: [
        'Akut hipokalemi < 3,0 mEq/L (veya EKG değişikliği/digoksin/semptom varsa < 3,5 mEq/L) elektif cerrahiyi ertele ve kontrollü düzelt.',
        'Kronik asemptomatik 3,0–3,4 mEq/L hastada EKG tamamen normalse acil/kısa düşük riskli vaka bireyselleştirilebilir; ancak kardiyak/majör cerrahide ≥ 3,5–4,0 mEq/L hedeflenir.',
        'İntraoperatif HİPERVENTİLASYONDAN KAÇIN: PaCO₂’yi her 10 mmHg düşürmek (pH +0,08–0,10) serum K⁺’yı ~0,4–0,5 mEq/L daha aşağı çeker! Normokapni (EtCO₂ 35–40 mmHg) koru.',
        'Non-depolarizan kas gevşetici (roküronyum/vekuronyum) etkisinde uzama ve yetersiz nöromüsküler derlenme riski nedeniyle kantitatif TOF monitörizasyonu kullan; glukozsuz izotonik sıvılar seç.'
      ],
      criticalPearl:
        'Ameliyat öncesi anksiyete ve indüksiyon sırasındaki katekolamin (adrenalin) artışı β₂-reseptörler üzerinden K⁺’yı ek 0,4–0,8 mEq/L daha düşürür; sınırda 3,2 mEq/L ile alınan hasta indüksiyonda 2,6 mEq/L’ye inebilir!',
      pitfall:
        'Sadece "kronik K 3,1 tolere edilir" deyip intraoperatif hiperventilasyon + yüksek doz efedrin/adrenalin uygulamak, özellikle QT uzatan ajanlarla (ondansetron, sevofluran, droperidol) birleştiğinde Torsades de Pointes’i tetikler.'
    }
  ],

  hiperkalemi: [
    {
      id: 'hyperk-1',
      order: 1,
      category: 'dx',
      categoryLabel: 'ACİL EKG & PSÖDO DIŞLAMA',
      shortTitle: '12-Derivasyon EKG & Psödohiperkalemi',
      title: '1. Saniyeler İçinde EKG Çek & Psödohiperkalemiyi Hızla Ayırt Et',
      keyMetric: 'EKG Değişikliği veya K ≥ 6,5 = ACİL!',
      summary:
        'Hiperkalemi anestezi ve YBÜ’nün en ölümcül elektrolit acilidir. Klinik risk yalnızca sayıya değil, yükselme hızına ve EKG bulgularına bağlıdır; ancak EKG normal olması ağır hiperkalemiyi dışlamaz!',
      clinicalActions: [
        'Hafif (5,1–5,9), Orta (6,0–6,4) ve Şiddetli (≥ 6,5 mEq/L veya herhangi bir EKG değişikliği) şeklinde sınıfla; sürekli 5-derivasyon EKG + defibrilatörü hazır tut.',
        'Klasik EKG progresyonunu izle: Sivri dar tabanlı çadır T → PR uzaması / P dalgası düzleşmesi-kaybı → QRS genişlemesi (> 120 ms) → Sine-Wave (sinüs dalgası) → VF / asistoli. (Uyarı: %50’ye varan ağır vakada klasik sıra atlanıp ani bradikardi/blok gelişebilir!)',
        'Psödohiperkalemiyi düşün: Hemolizli örnek, uzun turnike/yumruk sıkma, trombositoz (> 500.000/mm³) veya ağır lökositoz (> 50–100.000/mm³, KLL). EKG tamamen normalse ve klinik uyumsuzsa derhal heparinize tam kan gazı K⁺ ile doğrula (fakat EKG değişikliği varsa doğrulamayı beklemeden tedaviye başla!).'
      ],
      criticalPearl:
        'Biyokimya tüpündeki serum pıhtılaşırken trombositlerden K⁺ salınır; heparinize kan gazı enjektöründe (plazma) pıhtılaşma olmadığı için trombositoz kaynaklı psödohiperkalemi anında ekarte edilir. KLL’de ise pnömatik tüp taşıması lökositleri parçalayıp kan gazında bile yalancı yükseklik yapabilir (elden taşı!).',
      pitfall:
        'EKG’de sivri T veya geniş QRS varken "hemolizdir, tekrar kan gönderelim" diye beklemek dakikalar içinde fatal sine-wave ve kardiyak arreste yol açar.'
    },
    {
      id: 'hyperk-2',
      order: 2,
      category: 'rx',
      categoryLabel: 'ADIM 1 · MEMBRAN STABİLİZASYONU',
      shortTitle: 'IV Kalsiyum (1–3 dk Etki!)',
      title: '2. Membran Stabilizasyonu: Derhal IV Kalsiyum Uygula',
      keyMetric: 'Etki 1–3 dk · Süre 30–60 dk · ΔK = 0',
      summary:
        'IV Kalsiyum, serum K⁺ düzeyini DÜŞÜRMEZ; kardiyak aksiyon potansiyeli eşik potansiyelini daha az negatif (pozitife yakın) hale getirerek membran uyarılabilirliğini 1–3 dakikada stabilize eder ve şift/diyaliz için zaman kazandırır.',
      clinicalActions: [
        'Endikasyon: Herhangi bir hiperkalemik EKG değişikliği (sivri T dahil KDIGO/ERC eşiği — özellikle P kaybı/QRS genişlemesi mutlak!) veya EKG beklenmeden K⁺ ≥ 6,5–7,0 mEq/L.',
        'Periferik güvenli ilk seçenek: %10 Kalsiyum Glukonat 10–30 mL (1–3 g; 10 mL = 93 mg elementel Ca²⁺) IV 2–5 dk yavaş puşe/infüzyon.',
        'Santral ven (SVK) veya arrest/peri-arrest: %10 Kalsiyum Klorür (CaCl₂) 10 mL (1 g = 272 mg elementel Ca²⁺ — Glukonattan 3× güçlü!) 2–5 dk IV. (Periferik ekstravazasyonda ağır doku nekrozu yapar!)',
        '5–10 dk içinde EKG düzelmezse (veya 30–60 dk sonra bulgular geri dönerse) dozu tekrarla. NaHCO₃ ile AYNI HATTAN ASLA VERME!'
      ],
      criticalPearl:
        'Digoksin toksisitesi + hiperkalemide "stone heart" endişesiyle kalsiyumdan tamamen kaçınmak yerine: ilk ve kesin tedavi Digoksin-Fab antikorudur; yaşamı tehdit eden QRS genişlemesi/sine-wave varsa IV Ca Glukonat 20–30 dk yavaş infüzyonla verilebilir.',
      pitfall:
        'Kalsiyum verdikten sonra EKG’nin düzelmesine güvenip şift ve eliminasyon tedavilerini geciktirmek! Kalsiyumun koruyucu etkisi 30–60 dakikada biter ve K⁺ aynı yüksek düzeyde kaldığı için arrest tekrarlar.'
    },
    {
      id: 'hyperk-3',
      order: 3,
      category: 'rx',
      categoryLabel: 'ADIM 2 · HÜCRE İÇİ ŞİFT',
      shortTitle: 'İnsülin-Dekstroz, Salbutamol & NaHCO₃',
      title: '3. Hızlı İntraselüler Şift Başlat (15–30 dk, ΔK −0,8 ila −1,5)',
      keyMetric: '5–10 Ü İnsülin + 25 g Dekstroz + 10–20 mg Salbutamol',
      summary:
        'Na⁺/K⁺-ATPaz pompasını uyararak K⁺’yı geçici olarak (2–4 saat) hücre içine taşır. İnsülin + Salbutamol kombinasyonu additiftir ve en hızlı serum K⁺ düşüşünü sağlar.',
      clinicalActions: [
        'Regüler (Kristalize) İnsülin + TR Dekstroz: Standart 10 Ü IV + 25 g dekstroz. Ağır KBY (eGFR < 30), ABH, düşük kilo (< 60 kg) veya bazal KŞ < 120 mg/dL ise gecikmiş hipoglisemiyi önlemek için 5 Ü Regüler İnsülin + 25–50 g dekstroz seç! (TR stok: %10 250 mL, %20 125 mL [geniş/SVK], %30 85 mL [SVK]).',
        'Bazal KŞ ≥ 250 mg/dL ise ek dekstroz gerekmez; ancak tüm hastalarda insülin sonrası 1., 2., 3., 4. ve 6. saatlerde kapiller KŞ kontrolü zorunludur!',
        'Salbutamol Nebül: 10–20 mg nebül (4–8 adet 2,5 mg flakon!) 10–15 dk’da. ΔK −0,5 ila −1,0 mEq/L, insülinle additiftir. Akut koroner iskemi/taşiaritmide dikkatli ol; β-bloker alanların %20–40’ında yanıt sınırlıdır.',
        'Sodyum Bikarbonat (%8,4 NaHCO₃): Yalnızca eşlik eden ağır metabolik asidemi (pH < 7,20 veya HCO₃⁻ < 15–18) varsa 50–100 mEq yavaş IV (asidemisiz hastada akut etkisi yoktur!).'
      ],
      criticalPearl:
        'KBY hastalarında insülinin renal yıkımı bozulduğu için insülin etkisi 4–6 saat sürerken 25 g dekstrozun etkisi 60–90 dakikada biter; bu nedenle hipoglisemilerin çoğu 2.–4. saatte sessizce gelişir!',
      pitfall:
        'Astım dozu olan tek 2,5 mg salbutamol nebül vermek hiperkalemide etkili değildir; hiperkalemi şift dozu 10–20 mg (4–8 kat) nebüldür.'
    },
    {
      id: 'hyperk-4',
      order: 4,
      category: 'rx',
      categoryLabel: 'ADIM 3 · ELİMİNASYON',
      shortTitle: 'Diüretik, GI Bağlayıcılar & Hemodiyaliz',
      title: '4. Potasyumu Vücuttan Kalıcı Olarak Uzaklaştır',
      keyMetric: 'HD: İlk 1 Saatte −1,0 ila −1,5 mEq/L',
      summary:
        'Kalsiyum ve insülin/salbutamol toplam vücut K⁺’sını azaltmaz; kalıcı çözüm idrar, GİS veya ekstrakorporeal (hemodiyaliz/CRRT) yolla K⁺ eliminasyonudur.',
      clinicalActions: [
        'Loop Diüretik (Furosemid 40–80 mg IV; KBY’de daha yüksek): Yalnızca idrar çıkışı olan övolemik/hipervolemik hastalarda etkilidir. Hipovolemik hastada önce %0,9 SF (potasyumsuz!) ile renal perfüzyonu sağla.',
        'GI K⁺ Bağlayıcılar (TR stok: Kalsiyum Polistiren Sülfonat [Anti-Potasyum® 15 g] veya SPS): Etki 2–6+ saatte başlar (akut kurtarmada etkisiz!). Postoperatif cerrahi, ileus, obstrüksiyon, şok/iskemi veya sorbitol eşliğinde KESİNLİKLE KULLANMA (fatal kolon nekrozu riski!).',
        'Yeni nesil bağlayıcılar: Sodyum Zirkonyum Siklosilikat (SZC / Lokelma® — 1 saatte etki başlar) ve Patiromer (kronik RAASi idamesi) GI nekroz riski çok düşük alternatiflerdir (TR’de sınırlı/özel temin).',
        'Acil Hemodiyaliz (HD) / CRRT: Anüri/oligüri, refrakter K⁺ > 6,5, EKG instabilitesi, rabdomiyoliz veya tümör liziste en hızlı ve kesin çözümdür (saatte 25–50 mEq klirens).'
      ],
      criticalPearl:
        'Diyalizde "0 mEq/L K⁺" banyosu ani transmembran gradient yaratıp ventriküler aritmi ve ani kardiyak ölüm riskini artırır; pratikte 2,0 mEq/L (çok ağır vakada 1,0–1,5) diyalizat kullanılır ve HD bitiminden 1–3 saat sonra hücre içi geri çıkışla rebound artış beklenir.',
      pitfall:
        'Batın cerrahisi sonrası veya yoğun bakımda vazopressör alan hipoperfüze hastaya Anti-Potasyum® / Kayexalate® (özellikle lavman veya sorbitol ile) vermek transmural kolonik nekroz ve perforasyona yol açabilir.'
    },
    {
      id: 'hyperk-5',
      order: 5,
      category: 'safety',
      categoryLabel: 'ANESTEZİ · SÜKSİNİLKOLİN YASAĞI',
      shortTitle: 'Süksinilkolin & İlaç Etkileşimleri',
      title: '5. Süksinilkolin Kontrendikasyonlarını ve Tetikleyici İlaçları Durdur',
      keyMetric: 'Up-Regülasyon = +3–5 mEq/L Ani Pik!',
      summary:
        'Süksinilkolin sağlıklı bireyde K⁺’yı ~0,5 mEq/L artırır; ancak ekstrajunksiyonel nikotinik ACh reseptör (nAChR) up-regülasyonu gelişen hastalarda saniyeler içinde masif K⁺ boşalması ve dirençli VF/asistoli yapar!',
      clinicalActions: [
        'Süksinilkolin MUTLAK YASAK listesi: Majör yanık (> 24–48 saat), spinal kord yaralanması/inme/GBS/ALS (> 24–72 saat), uzun YBÜ immobilizasyonu ve kritik hastalık nöromiyopatisi, rabdomiyoliz/ezilme (crush) travması, musküler distrofiler (Duchenne/Becker), malign hipertermi öyküsü ve akut hiperkalemi (> 5,5 veya EKG değişikliği).',
        'RSI (Hızlı Seri İndüksiyon) alternatifi: Roküronyum 1,2 mg/kg (+ gerekirse Sugammadeks 16 mg/kg kurtarma) potasyumu artırmaz!',
        'Tüm potasyum kaynaklarını ve tutucu ilaçları kes: KCl, Kaliphos, RL/İsolyte (potasyumsuz %0,9 SF’ye geç), ACEi/ARB, spironolakton, TMP-SMX, NSAİİ, takrolimus ve heparin/LMWH (aldosteron baskılar!).'
      ],
      criticalPearl:
        'Malign Hipertermi (MH) krizinde yükselen EtCO₂, rijidite ve ateşle birlikte dakikalar içinde ölümcül hiperkalemi gelişir; Dantrolen + IV Kalsiyum + insülin-dekstroz eşzamanlı yürütülür (kalsiyum kanal blokeri Verapamil/Diltiazem Dantrolen ile KESİNLİKLE KULLANILMAZ — ağır hiperkalemi ve kardiyak kollaps yapar!).',
      pitfall:
        'Kronik stabil diyaliz hastasında K⁺ 5,1 mEq/L iken süksinilkolin teknik olarak tartışmalı olsa da, yüksek riskli anestezi ortamında Roküronyum 1,2 mg/kg varken süksinilkolin riskini almak gereksizdir.'
    },
    {
      id: 'hyperk-6',
      order: 6,
      category: 'anesthesia',
      categoryLabel: 'PERİOPERATİF & TRANSFÜZYON',
      shortTitle: 'Elektif Eşik, Ventilasyon & Banka Kanı',
      title: '6. Elektif Cerrahi Eşikleri, Ventilasyon ve Transfüzyon K⁺ Güvenliği',
      keyMetric: 'Akut K > 5,5 → Ertele · Hipoventilasyon YASAK',
      summary:
        'Perioperatif dönemde hiperkapni, metabolik asidoz, eski/ışınlanmış eritrosit süspansiyonu (ES) hızlı transfüzyonu ve reperfüzyon (turnike/aort klemp açılması) saniyeler içinde hiperkalemik arrest tetikleyebilir.',
      clinicalActions: [
        'Akut hiperkalemi > 5,5 mEq/L veya herhangi bir EKG değişikliği varsa elektif cerrahiyi ertele; kronik SDBY/diyaliz hastasında EKG normalse 5,1–5,5 aralığı bireyselleştirilebilir (diyaliz zamanlamasını optimize et).',
        'İntraoperatif HİPOVENTİLASYONDAN KAÇIN: Hiperkapnik asidoz K⁺’yı hücre dışına iter; acil hiperkalemide hafif kontrollü hiperventilasyon (PaCO₂ 30–35 mmHg) geçici şift desteği sağlar.',
        'Masif transfüzyonda (özellikle infant/pediatride veya santral hattan hızlı ES infüzyonunda!) < 7 günlük taze veya yıkanmış ES kullan; ışınlanmış ES’yi ışınlamadan hemen sonra transfüze et (24 saat sonra süpernatant K⁺ 40–60 mEq/L’ye çıkar!).',
        'Aort/karaciğer reperfüzyonu veya ekstremite turnike çözülmesi öncesi AKG/K⁺ kontrol et, IV Kalsiyum ve insülin-dekstrozu çekili hazır bulundur.'
      ],
      criticalPearl:
        'Pediatrik masif transfüzyonda hızlı santral venöz (atriyuma yakın) soğuk ve eski ES puşesi, koroner arterlere doğrudan > 30–50 mEq/L K⁺ ulaştırarak "kardiyopleji etkisiyle" saniyeler içinde asistoli yapar!',
      pitfall:
        'Hiperkalemik hastada resüsitasyonda "dengeli sıvı iyidir" diye Ringer Laktat/İsolyte-S yerine %0,9 SF vermeyi unutup tartışmak: Gerçekte RL’nin 4 mEq/L K⁺’sı yüksek serum K⁺’dan düşüktür ve SF’nin hiperkloremik asidozu K⁺’yı hafif artırabilir; ancak PRATİKTE ağır hiperkalemide potasyumsuz izotonik/dengeli seçiminde asidoz (BE/Cl⁻) ve böbrek fonksiyonu birlikte değerlendirilmelidir (KDIGO/RCT’ler dengeli sıvıların SF’den daha fazla hiperkalemi yapmadığını göstermiştir!).'
    }
  ]
};

export const HYPOKALEMIA_ETIOLOGIES: PotassiumEtiologyRow[] = [
  {
    id: 'hypok-et-1',
    groupKey: 'pseudo',
    groupLabel: 'Psödo & Şift',
    cause: 'Psödohipokalemi (Ağır Lökositoz > 100.000/mm³)',
    mechanism: 'AML/KML’de oda ısısında bekleyen tüpte metabolik aktif lökositler in vitro K⁺’yı hücre içine çeker.',
    urineAndAcidBase: 'Gerçek in vivo K⁺ normal · EKG normal',
    anesthesiaIcuPearl: 'Hızla soğutulmuş plazma veya yatakbaşı heparinize kan gazı ile doğrula; gereksiz KCl verme.'
  },
  {
    id: 'hypok-et-2',
    groupKey: 'pseudo',
    groupLabel: 'Psödo & Şift',
    cause: 'Transselüler Şift (İnsülin, β₂-Agonist, Alkaloz, Hipotermi, Periyodik Paralizi)',
    mechanism: 'Na⁺/K⁺-ATPaz aktivasyonu veya H⁺/K⁺ değişimiyle K⁺ hızla hücre içine girer; total vücut K⁺ deposu genellikle normaldir.',
    urineAndAcidBase: 'İdrar K/Cr < 13 mEq/g · Sıklıkla alkaloz veya tirotoksikoz',
    anesthesiaIcuPearl: 'Tirotoksik periyodik paralizi ve hipotermide agresif KCl şiddetli REBOUND HİPERKALEMİ yapar; Propranolol + düşük doz KCl tercih et.'
  },
  {
    id: 'hypok-et-3',
    groupKey: 'gi',
    groupLabel: 'GİS Kayıpları',
    cause: 'Kusma, NG Drenaj, Diyare, Villöz Adenom, Laksatif Suistimali',
    mechanism: 'Diyarede doğrudan dışkıdan K⁺/HCO₃⁻ kaybı; kusma/NG’de ise hipovolemi → hiperaldosteronizm + bikarbonatüri nedeniyle RENAL K⁺ kaybı!',
    urineAndAcidBase: 'Diyare: Asidoz + İdrar K/Cr < 13 · Kusma: Alkaloz + İdrar Cl⁻ < 20',
    anesthesiaIcuPearl: 'Kusma/NG drenajında %0,9 SF + KCl birlikte verilmeden (Cl⁻ açığı kapanmadan) metabolik alkaloz ve hipokalemi düzelmez.'
  },
  {
    id: 'hypok-et-4',
    groupKey: 'drugs',
    groupLabel: 'Diüretik & İlaçlar',
    cause: 'Loop / Tiyazid Diüretikler, Amfoterisin B, Aminoglikozid, Sisplatin, Yüksek Doz Pip-Tazo / Penisilin',
    mechanism: 'Distal nefrona artmış Na⁺/akım sunumu, tübüler toksisite veya emilemeyen anyon (penisilin/piperasilin) etkisiyle K⁺ sekresyonu artar.',
    urineAndAcidBase: 'İdrar K/Cr ≥ 13 mEq/g · Sıklıkla metabolik alkaloz & hipomagnezemi',
    anesthesiaIcuPearl: 'YBÜ’de yüksek doz Piperasilin-Tazobaktam veya Amfoterisin B alan hastada açıklanamayan inatçı hipokalemi + hipomagnezemiyi hatırla!'
  },
  {
    id: 'hypok-et-5',
    groupKey: 'mg',
    groupLabel: 'Hipomagnezemi',
    cause: 'Hipomagnezemi (Mg²⁺ < 1,7–2,0 mg/dL — ROMK Kaçağı)',
    mechanism: 'Hücre içi Mg²⁺ azalınca distal nefrondaki ROMK kanallarının fizyolojik blokajı kalkar; K⁺ kontrolsüz biçimde idrara kaçar.',
    urineAndAcidBase: 'İdrar K/Cr ≥ 13 mEq/g · KCl replasmanına DİRENÇLİ',
    anesthesiaIcuPearl: 'Hipokalemilerin ~%40–50’sine eşlik eder. MgSO₄ verilmeden K⁺ normalleşmez; eşzamanlı Torsades riski katlanır.'
  },
  {
    id: 'hypok-et-6',
    groupKey: 'endocrine',
    groupLabel: 'Mineralokortikoid / HT',
    cause: 'Primer Hiperaldosteronizm (Conn), Cushing, Renovasküler HT, Liddle, Meyan Kökü',
    mechanism: 'Toplama kanalında ENaC aktivasyonu → Na⁺ geri emilimi, lümen negatifliği artışı ve zorunlu K⁺ + H⁺ sekresyonu.',
    urineAndAcidBase: 'İdrar K/Cr ≥ 13 mEq/g · Hipertansiyon + Metabolik Alkaloz',
    anesthesiaIcuPearl: 'Perioperatif dirençli hipertansiyon + hipokalemi triadında Conn/Cushing düşün; spironolakton ile preop optimizasyon gerekebilir.'
  },
  {
    id: 'hypok-et-7',
    groupKey: 'tubular',
    groupLabel: 'Renal Tübüler',
    cause: 'Tip 1 (Distal) & Tip 2 (Proksimal) RTA, Bartter & Gitelman Sendromları',
    mechanism: 'RTA’da H⁺ sekresyonu veya HCO₃⁻ geri emilimi bozulur; Bartter (NKCC2) ve Gitelman (NCC) genetik diüretik taklitçileridir.',
    urineAndAcidBase: 'RTA: Normal AG Metabolik Asidoz · Bartter/Gitelman: Alkaloz + Normotansif',
    anesthesiaIcuPearl: 'Tip 1 RTA’da NaHCO₃ vermeden önce K⁺’yı düzelt; alkali verilmesi K⁺’yı daha da düşürür!'
  },
  {
    id: 'hypok-et-8',
    groupKey: 'intake',
    groupLabel: 'Alım & CRRT / Refeeding',
    cause: 'Düşük Alım, Refeeding Sendromu, Yüksek Doz CRRT / Düşük K⁺ Diyalizat',
    mechanism: 'Malnütrisyonda karbonhidrat yüklemesiyle ani insülin piki (K⁺, Mg²⁺, PO₄³⁻ çöküşü); CRRT’de sürekli klirens.',
    urineAndAcidBase: 'İdrar K/Cr < 13 mEq/g · Eşlik eden hipofosfatemi & hipomagnezemi',
    anesthesiaIcuPearl: 'YBÜ’de enteral/TPN başlarken veya sürekli CRRT altında K⁺/Mg²⁺/PO₄³⁻ üçlüsünü 6–12 saatte bir takip et (gerekirse Kaliphos®).'
  }
];

export const HYPERKALEMIA_ETIOLOGIES: PotassiumEtiologyRow[] = [
  {
    id: 'hyperk-et-1',
    groupKey: 'pseudo',
    groupLabel: 'Psödohiperkalemi',
    cause: 'Hemoliz, Uzun Turnike / Yumruk Sıkma, Trombositoz (> 500k), Ağır Lökositoz (KLL)',
    mechanism: 'Kan alma travması veya pıhtılaşma sırasında hücre içi K⁺’nın in vitro seruma sızması; in vivo K⁺ normaldir.',
    urineAndAcidBase: 'EKG tamamen normal · Heparinize plazma K⁺ normal',
    anesthesiaIcuPearl: 'EKG normalse tedaviye başlamadan heparinize tam kan gazı (elden taşıyarak) ile doğrula; gereksiz insülin hipoglisemiye sokar!'
  },
  {
    id: 'hyperk-et-2',
    groupKey: 'shift',
    groupLabel: 'Şift & Doku Yıkımı',
    cause: 'Rabdomiyoliz, Tümör Lizis (TLS), Yanık, Malign Hipertermi, Süksinilkolin, İskemi/Reperfüzyon',
    mechanism: 'Masif hücre nekrozu veya ekstrajunksiyonel nAChR kanal açılmasıyla hücre içi (~145 mEq/L) K⁺ saniyeler-saatler içinde dolaşıma boşalır.',
    urineAndAcidBase: 'Yüksek CK, LDH, ürik asit, fosfat, hipokalsemi, metabolik asidoz',
    anesthesiaIcuPearl: 'Yanık (>24–48 sa), ezilme, denervasyon, uzun YBÜ immobilizasyonu ve MH riskinde SÜKSİNİLKOLİN KESİNLİKLE YASAKTIR!'
  },
  {
    id: 'hyperk-et-3',
    groupKey: 'acidosis',
    groupLabel: 'Asidoz & İlaç Şifti',
    cause: 'Mineral (Hiperkloremik) Asidoz, DKA/Hipertonisite, Non-selektif β-Bloker, Digoksin Toksisitesi',
    mechanism: 'Mineral asidozda (HCl) H⁺ hücre içine girerken K⁺ çıkar (~0,6 mEq/L / 0,1 pH); DKA’da asıl mekanizma insülin eksikliği + hipertonisitedir. Digoksin Na⁺/K⁺-ATPaz’ı doğrudan bloke eder.',
    urineAndAcidBase: 'Organik asidozda (laktat/keton) doğrudan pH şifti düşüktür',
    anesthesiaIcuPearl: 'Digoksin zehirlenmesinde hiperkalemi mortalitenin en güçlü göstergesidir (K > 5,5 → acil Digoksin-Fab endikasyonu!).'
  },
  {
    id: 'hyperk-et-4',
    groupKey: 'renal',
    groupLabel: 'ABH / KBY / Oligüri',
    cause: 'Akut Böbrek Hasarı (ABH), Evre 4–5 KBY, SDBY / Atlanan Diyaliz, Üriner Obstrüksiyon',
    mechanism: 'GFR < 15–20 mL/dk ve distal tübül akımı/idrar çıkışı azaldığında böbreğin K⁺ sekresyon kapasitesi çöker.',
    urineAndAcidBase: 'Oligüri/anüri · Eşlik eden yüksek AG/hiperkloremik asidoz',
    anesthesiaIcuPearl: 'Ağır KBY’de insülin klirensi bozulduğu için hiperkalemi tedavisinde 5 Ü insülin + sık 6 saatlik KŞ takibi hipoglisemiyi azaltır.'
  },
  {
    id: 'hyperk-et-5',
    groupKey: 'drugs',
    groupLabel: 'RAAS & İlaçlar',
    cause: 'ACEi/ARB, Spironolakton/Eplerenon, Amilorid, TMP-SMX, Takrolimus/Siklosporin, NSAİİ, Heparin/LMWH',
    mechanism: 'Aldosteron sentezi/reseptörü veya ENaC blokajı (TMP-SMX amilorid gibi ENaC’ı bloke eder; heparin aldosteron sentezini baskılar!).',
    urineAndAcidBase: 'Uygunsuz düşük renal K⁺ atılımı · Sıklıkla Tip 4 RTA paterni',
    anesthesiaIcuPearl: 'YBÜ’de yüksek doz TMP-SMX (PJP/Stenotrophomonas) veya uzun süreli Heparin/LMWH altındaki hastalarda sessiz hiperkalemi gelişebilir.'
  },
  {
    id: 'hyperk-et-6',
    groupKey: 'endocrine',
    groupLabel: 'Hipoaldosteronizm',
    cause: 'Tip 4 RTA (Diyabetik Nefropati) & Primer Adrenal Kriz (Addison / Bilateral Adrenalektomi)',
    mechanism: 'Aldosteron eksikliği/direnci nedeniyle kortikal toplama kanalında K⁺ ve H⁺ atılamaz.',
    urineAndAcidBase: 'Normal AG Metabolik Asidoz · Primer krizde: HipoNa + HiperK + Hipoglisemi',
    anesthesiaIcuPearl: 'Kritik sınav/klinik tuzağı: Hiperkalemi YALNIZCA primer adrenal yetmezlikte görülür; kronik steroid kesilmesine bağlı sekonder krizde K⁺ NORMALDİR!'
  },
  {
    id: 'hyperk-et-7',
    groupKey: 'transfusion',
    groupLabel: 'Transfüzyon & İyatrojenik',
    cause: 'Masif Transfüzyon (Eski / Işınlanmış ES), Hızlı KCl/Kaliphos/TPN, Kardiyopleji',
    mechanism: 'Saklama ve gama ışınlama sırasında eritrositlerden süpernatanta K⁺ sızar (21. gün ~25–30, ışınlanmış 35. gün 40–60 mEq/L!).',
    urineAndAcidBase: 'Akut intraoperatif pik · Eşlik eden sitrat hipokalsemisi aritmiyi katlar!',
    anesthesiaIcuPearl: 'İnfant/pediatrik ve santral hızlı masif transfüzyonda < 7 günlük taze veya yıkanmış ES kullan; hipokalsemiyi (iCa²⁺) eşzamanlı düzelt.'
  },
  {
    id: 'hyperk-et-8',
    groupKey: 'rebound',
    groupLabel: 'Rebound Hiperkalemi',
    cause: 'Hipotermi Sonrası Isıtma, Periyodik Paralizi Düzelmesi, İnsülin/β-Agonist Kesilmesi',
    mechanism: 'Daha önce hücre içine kaymış K⁺ + üzerine verilen eksojen KCl’nin geri çıkmasıyla ani pik.',
    urineAndAcidBase: 'Ani yükselme (EKG değişiklikleri yüksek riskli)',
    anesthesiaIcuPearl: 'Kardiyak arrest sonrası hedef sıcaklık yönetiminde (TTM) yeniden ısıtma fazında K⁺’yı 2–4 saatte bir izle ve KCl infüzyonunu erkenden kes.'
  }
];

export const POTASSIUM_CLINICAL_PROFILES: Record<PotassiumPathwayId, PotassiumClinicalProfile> = {
  hipokalemi: {
    title: 'Hipokalemi: Uyanık Hasta vs Anestezili / Sedatize Hasta',
    subtitle: 'Genel anestezi ve kas gevşeticiler hipokaleminin nöromüsküler bulgularını tamamen maskeler; ameliyathanede erken uyarı sinyali EKG ve TOF’tur.',
    thresholdBanner: 'Hafif: 3,0–3,4 · Orta: 2,5–2,9 · Şiddetli: < 2,5 mEq/L veya EKG/Paralizi',
    awakeVsAnesthetizedNote:
      'Uyanık hastada baldır krampı, proksimal güçsüzlük, kabızlık ve çarpıntı erken ipucu verir; entübe/sedatize hastada ise paralizi fark edilmez, ilk bulgu açıklanamayan PVC/Torsades, ekstübasyon başarısızlığı veya paralitik ileus olabilir.',
    systems: [
      {
        system: 'Kardiyovasküler & EKG',
        awake: 'Çarpıntı, presenkop; EKG’de T düzleşmesi, ST çökmesi, U dalgası, PVC, Torsades de Pointes (TdP).',
        anesthetized: 'Tek erken monitör ipucu: ST depresyonu, belirgin U dalgası, sık PVC/VT, volatil/ondansetron ile ani TdP veya VF!',
        criticalMechanism: 'IKr ve Kir2.1 inhibisyonu → faz 3 repolarizasyon uzaması → EAD ve reentry ventriküler aritmiler.'
      },
      {
        system: 'Nöromüsküler & Kas Gevşeticiler',
        awake: 'Baldır krampları, yorgunluk, DTR azalması; < 2,5’te asendan flask paralizi, diyafram felci ve rabdomiyoliz.',
        anesthetized: 'Kas güçsüzlüğü ve paralizi tamamen MASKELENİR! İlk bulgu: NDNMB (roküronyum/vekuronyum) etkisinde uzama, düşük TOF ve ekstübasyon/weaning başarısızlığı.',
        criticalMechanism: 'İskelet kasında aşırı hiperpolarizasyon (E_K ≈ −110 mV) aksiyon potansiyeli eşiğine ulaşmayı engeller.'
      },
      {
        system: 'Solunum & Asit-Baz',
        awake: 'Efor dispnesi, ağır vakada hipoventilasyon ve solunum kas yorgunluğu.',
        anesthetized: 'Kontrollü ventilasyonda solunum yorgunluğu gizlenir; ancak agresif hiperventilasyon (hipokapni) K⁺’yı daha da çökertir!',
        criticalMechanism: 'Her 0,1 pH yükselmesi K⁺’yı ~0,4–0,6 mEq/L hücre içine iter.'
      },
      {
        system: 'Gastrointestinal (GİS)',
        awake: 'Kabızlık, bulantı, karın şişkinliği, ağır vakada paralitik ileus ve Ogilvie sendromu.',
        anesthetized: 'YBÜ’de yüksek gastrik rezidü, enteral beslenme intoleransı, sessiz batın ve postop uzamış ileus.',
        criticalMechanism: 'Düz kas hiperpolarizasyonu ve peristaltik uyarılabilirlik kaybı.'
      },
      {
        system: 'Renal & Metabolik',
        awake: 'Poliüri, noktüri (nefrojenik DI), hiperglisemi, metabolik alkaloz.',
        anesthetized: 'Dirençli metabolik alkaloz, idrar konsantrasyon kaybı, insülin direnci/hiperglisemi ve dirençli hipokalemi (hipomagnezemiyle).',
        criticalMechanism: 'Proksimal HCO₃⁻ geri emilimi + amonyogenez artışı; AQP2 baskılanması; pankreas β-hücre insülin salınım inhibisyonu.'
      }
    ]
  },
  hiperkalemi: {
    title: 'Hiperkalemi: Uyanık Hasta vs Anestezili / Sedatize Hasta',
    subtitle: 'Hiperkalemi "sessiz katildir"; hasta çoğunlukla asemptomatikken saniyeler içinde sine-wave ve asistoli/VF gelişebilir.',
    thresholdBanner: 'Hafif: 5,1–5,9 · Orta: 6,0–6,4 · Şiddetli/Acil: ≥ 6,5 mEq/L veya EKG Değişikliği',
    awakeVsAnesthetizedNote:
      'Anestezide hasta parestezi veya kas güçsüzlüğünü bildiremez; süksinilkolin, masif eski ES transfüzyonu, turnike çözülmesi veya malign hipertermi sırasında ilk ve tek belirti EKG’de ani sivri T, geniş QRS veya bradiaritmidir.',
    systems: [
      {
        system: 'Kardiyovasküler & EKG',
        awake: 'Çarpıntı, senkop, göğüs rahatsızlığı; sıklıkla ani arrest öncesi hiç semptom vermez.',
        anesthetized: 'Sivri dar tabanlı çadır T → PR uzaması/P kaybı → geniş QRS → sine-wave → ani VF, tam AV blok veya asistoli! (Atropine yanıtsız bradikardi!)',
        criticalMechanism: 'Parsiyel membran depolarizasyonu (E_K ≈ −75 mV) voltaj-kapılı Na⁺ kanallarını inaktive eder → faz 0 iletim çöküşü.'
      },
      {
        system: 'Nöromüsküler & Havayolu',
        awake: 'Paresteziler, asendan kas güçsüzlüğü, DTR kaybı, nadiren hiperkalemik periyodik flask paralizi.',
        anesthetized: 'Tamamen MASKELENİR. Süksinilkolin verildiğinde denervasyon/yanık/YBÜ immobilizasyonunda masif K⁺ çıkışı ile saniyeler içinde arrest!',
        criticalMechanism: 'Kalıcı depolarizasyon Na⁺ kanallarını inaktif kilitler (depolarizasyon bloğu).'
      },
      {
        system: 'Solunum & Asit-Baz',
        awake: 'Eşlik eden metabolik asidozda Kussmaul takipnesi; ağır paralizide hipoventilasyon.',
        anesthetized: 'İntraoperatif hipoventilasyon (yükselen EtCO₂/PaCO₂) K⁺’yı hücre dışına iterek EKG’yi anında bozar!',
        criticalMechanism: 'Asidemi ve hiperkapni hücre içi K⁺ çıkışını ve renal amonyogenez baskılanmasını artırır.'
      },
      {
        system: 'Hemodinami & Vazopressör Yanıtı',
        awake: 'Bradiaritmiye veya primer adrenal krize bağlı hipotansiyon.',
        anesthetized: 'Vazopressör ve atropine dirençli bradikardi/hipotansiyon; hipokalsemi (masif transfüzyon!) eşlik ediyorsa miyokard depresyonu ve aritmi çok daha düşük K⁺’da başlar!',
        criticalMechanism: 'Yüksek K⁺ ile düşük Ca²⁺ kardiyak membran potansiyelinde sinerjistik toksisite gösterir.'
      },
      {
        system: 'Renal & Metabolik',
        awake: 'Oligüri/anüri, üremi bulguları, primer Addison’da hiperpigmentasyon ve hipoglisemi.',
        anesthetized: 'Oligüri/anüri, masif rabdomiyolizde koyu çay rengi idrar (miyoglobinüri), malign hipertermide hızla artan EtCO₂ + ateş + laktat.',
        criticalMechanism: 'Distal tübül akım kaybı ve aldosteron eksikliği/direnci K⁺ atılımını durdurur.'
      }
    ]
  }
};

export const POTASSIUM_AGENTS_MATRIX: PotassiumAgentItem[] = [
  {
    id: 'ca-gluconate',
    name: '%10 Kalsiyum Glukonat',
    category: 'stabilizer',
    categoryLabel: 'Membran Stabilizasyonu',
    trStock: '10 mL ampul = 1 g (93 mg / 2,3 mmol Ca²⁺)',
    dose: '10–30 mL (1–3 g) IV 2–5 dk yavaş',
    onset: '1–3 dk',
    duration: '30–60 dk',
    expectedDeltaK: '0 mEq/L (K⁺ düşürmez!)',
    routeAndSafety: 'Periferik ven güvenli · EKG düzelmezse 5–10 dk’da tekrarla',
    anesthesiaWarning: 'NaHCO₃, fosfat (Kaliphos) ve seftriakson ile aynı hattan ASLA verme (çökelti!). Digoksin toksisitesinde 20–30 dk yavaş.'
  },
  {
    id: 'ca-chloride',
    name: '%10 Kalsiyum Klorür (CaCl₂)',
    category: 'stabilizer',
    categoryLabel: 'Membran Stabilizasyonu',
    trStock: '10 mL ampul = 1 g (272 mg / 6,8 mmol Ca²⁺ — 3× güçlü!)',
    dose: '10 mL (1 g) IV 2–5 dk',
    onset: '1–2 dk',
    duration: '30–60 dk',
    expectedDeltaK: '0 mEq/L (K⁺ düşürmez!)',
    routeAndSafety: 'SVK zorunlu (veya arrestte geniş proksimal ven); ekstravazasyon doku nekrozu yapar!',
    anesthesiaWarning: 'Arrest/sine-wave veya masif transfüzyon kaynaklı hiperkalemi + hipokalsemide en hızlı etki.'
  },
  {
    id: 'insulin-dextrose',
    name: 'Regüler (Kristalize) İnsülin + Dekstroz',
    category: 'shift',
    categoryLabel: 'İntraselüler Şift',
    trStock: 'Actrapid®/Humulin R® + TR %10 (250 mL) / %20 (125 mL) / %30 (85 mL) Dekstroz',
    dose: 'Standart: 10 Ü IV + 25 g Dekstroz · KBY/ABH/KŞ<120: 5 Ü IV + 25–50 g Dekstroz',
    onset: '15–30 dk',
    duration: '2–4 saat',
    expectedDeltaK: '−0,5 ila −1,2 mEq/L',
    routeAndSafety: 'Bazal KŞ ≥ 250 ise dekstrozsuz verilebilir; 1–6 saat saatlik KŞ takibi ŞART!',
    anesthesiaWarning: 'KBY’de insülin yarı ömrü uzar; 2.–4. saatte sessiz hipoglisemi (anestezide fark edilmez!) en sık iyatrojenik komplikasyondur.'
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol (Albuterol) Nebül',
    category: 'shift',
    categoryLabel: 'İntraselüler Şift',
    trStock: 'Ventolin® / Ronkotol® 2,5 mg / 2,5 mL nebül (4–8 flakon!)',
    dose: '10–20 mg nebül (10–15 dk’da)',
    onset: '15–30 dk',
    duration: '2–4 saat',
    expectedDeltaK: '−0,5 ila −1,0 mEq/L',
    routeAndSafety: 'İnsülin ile additiftir (~−1,5 mEq/L kombine); taşikardi ve tremor yapar',
    anesthesiaWarning: 'Akut koroner iskemi/taşiaritmide dikkat! Non-selektif β-bloker alanların %20–40’ında yanıt zayıftır.'
  },
  {
    id: 'nahco3',
    name: '%8,4 Sodyum Bikarbonat (NaHCO₃)',
    category: 'shift',
    categoryLabel: 'İntraselüler Şift (Seçilmiş)',
    trStock: '10 mL ampul = 10 mEq (1 mEq/mL, ~2.000 mOsm/L)',
    dose: '50–100 mEq (5–10 ampul) yavaş IV infüzyon',
    onset: '30–60 dk',
    duration: '2–4 saat',
    expectedDeltaK: 'Değişken (−0,3 ila −0,6 yalnız asidemide)',
    routeAndSafety: 'Yalnızca eşlik eden ağır metabolik asidemide (pH < 7,20 / HCO₃⁻ < 15–18) önerilir',
    anesthesiaWarning: 'Asidemisiz hastada akut etkisi yoktur! Volüm/Na⁺ yükü yapar, iCa²⁺’yı düşürür; IV Ca ile aynı hattan ASLA verme.'
  },
  {
    id: 'furosemide',
    name: 'Furosemid IV (Loop Diüretik)',
    category: 'elimination',
    categoryLabel: 'Renal Eliminasyon',
    trStock: 'Lasix® / Desal® 20 mg / 2 mL ampul (veya 250 mg flakon)',
    dose: '40–80 mg IV (KBY’de 80–160 mg; gerekirse + SF)',
    onset: '15–30 dk (diürez)',
    duration: '2–6 saat',
    expectedDeltaK: 'İdrar çıkışına bağlı değişken',
    routeAndSafety: 'Yalnızca idrar çıkışı olan hastada etkili; anüride işe yaramaz',
    anesthesiaWarning: 'Hipovolemide tek başına furosemid GFR’yi daha da düşürür; hipovolemikse önce potasyumsuz %0,9 SF ile volüm ver.'
  },
  {
    id: 'cps-sps',
    name: 'Kalsiyum / Sodyum Polistiren Sülfonat',
    category: 'elimination',
    categoryLabel: 'GİS Eliminasyon (TR Stok)',
    trStock: 'TR’de yaygın: Anti-Potasyum® (Kalsiyum Polistiren Sülfonat 15 g saşe) · Kayexalate® (SPS)',
    dose: '15–30 g oral (su ile, sorbitolsüz!) veya 30–50 g rektal lavman',
    onset: '2–6+ saat (yavaş!)',
    duration: '6–24 saat',
    expectedDeltaK: '−0,5 ila −1,0 mEq/L (geç)',
    routeAndSafety: 'Akut arrest/EKG acilinde ETKİSİZDİR; diğer oral ilaçlarla en az 3 saat ara bırak',
    anesthesiaWarning: 'KRİTİK UYARI: Postop cerrahi, ileus, obstrüksiyon, hipoperfüzyon/şok ve sorbitol kombinasyonunda FATAL KOLON NEKROZU riski — anestezi/YBÜ’de kaçın!'
  },
  {
    id: 'szc-patiromer',
    name: 'SZC (Lokelma®) & Patiromer (Veltassa®)',
    category: 'elimination',
    categoryLabel: 'Yeni Nesil GİS Bağlayıcı',
    trStock: 'TR hastane rutin stoğu kısıtlı (özel temin / güncel KDIGO referansı)',
    dose: 'SZC: 10 g × 3/gün (48 sa) → 5–10 g/gün · Patiromer: 8,4 g/gün',
    onset: 'SZC: 1 saat · Patiromer: 7 saat',
    duration: '24 saat',
    expectedDeltaK: '−0,7 ila −1,1 mEq/L',
    routeAndSafety: 'Yüksek K⁺ seçiciliği; polistiren sülfonata kıyasla kolon nekrozu riski çok düşük',
    anesthesiaWarning: 'SZC her 10 g’da ~400–800 mg Na⁺ içerir (ödem/KY izle); Patiromer Mg²⁺’yı bağlayıp hipomagnezemi yapabilir.'
  },
  {
    id: 'hemodialysis',
    name: 'Acil Hemodiyaliz (HD) / CRRT',
    category: 'elimination',
    categoryLabel: 'Ekstrakorporeal Eliminasyon',
    trStock: 'YBÜ / Nefroloji acil diyaliz kateteri + 2,0 mEq/L K⁺ diyalizat',
    dose: '3–4 saatlik IHD (en hızlı) veya sürekli yüksek akımlı CRRT (hemodinamik instabilse)',
    onset: 'Dakikalar içinde',
    duration: 'Seans süresince (1–3 sa sonra rebound!)',
    expectedDeltaK: 'İlk 1 saatte −1,0 ila −1,5 mEq/L (25–50 mEq/saat)',
    routeAndSafety: 'Anüri, refrakter K⁺ > 6,5, rabdomiyoliz ve tümör liziste kesin tedavi',
    anesthesiaWarning: '"0 K⁺" banyodan kaçın (ani düşüş aritmisi!); HD sonrası 1–3 saatte hücre içinden geri çıkışla rebound yükselme için K⁺ kontrol et.'
  },
  {
    id: 'kcl-kaliphos-oral',
    name: '%7,5 KCl IV · Kaliphos® IV · Kalinor® Oral',
    category: 'replacement',
    categoryLabel: 'Hipokalemi Replasmanı',
    trStock: '%7,5 KCl (10 mL = 10 mEq) · Kaliphos® (10 mL = 30 mEq K⁺ + 60 mEq P) · Kalinor® (40 mEq oral)',
    dose: 'Periferik ≤ 10 mEq/sa (≤ 40 mEq/L) · SVK ≤ 20 mEq/sa (acil 40) · Oral 40–80 mEq/gün',
    onset: 'IV: 15–30 dk · Oral: 1–2 saat',
    duration: 'Total açığa bağlı',
    expectedDeltaK: 'Her 10 mEq KCl ~+0,1 mEq/L (yaklaşık, non-lineer)',
    routeAndSafety: 'ASLA IV BOLUS/PUŞE YAPILMAZ! Taşıyıcı %0,9 SF; Mg²⁺ ≥ 2,0 mg/dL eşzamanlı düzelt',
    anesthesiaWarning: 'DKA’da K < 3,3 iken insülin başlama! Kaliphos® kalsiyumlu sıvılarla (RL, Ca glukonat) çöker.'
  }
];

export const PERIOPERATIVE_POTASSIUM_RULES: PerioperativePotassiumRule[] = [
  {
    id: 'periop-k-1',
    title: 'Süksinilkolin Mutlak Yasak Listesi (nAChR Up-Regülasyonu)',
    severity: 'critical',
    rule: 'Majör yanık (>24–48 sa), spinal kord yaralanması/inme/GBS (>24–72 sa), uzun YBÜ immobilizasyonu, rabdomiyoliz/ezilme, musküler distrofi, MH riski ve akut hiperkalemi (>5,5 veya EKG değişikliği).',
    action: 'RSI gerekiyorsa Roküronyum 1,2 mg/kg (+ gerekirse Sugammadeks) kullan; süksinilkolini kesinlikle çekme!'
  },
  {
    id: 'periop-k-2',
    title: 'Elektif Cerrahi Erteleme Eşikleri (Akut vs Kronik Ayrımı)',
    severity: 'critical',
    rule: 'Akut K⁺ < 3,0 mEq/L veya akut K⁺ > 5,5 mEq/L ya da herhangi bir EKG değişikliği varsa elektif cerrahi ertelenir.',
    action: 'Kronik asemptomatik KBY hastasında EKG tamamen normalse 5,1–5,5 aralığı bireyselleştirilebilir; ancak diyaliz günü/zamanlaması optimize edilir. Kardiyak/majör cerrahide 3,5–5,0 hedeflenir.'
  },
  {
    id: 'periop-k-3',
    title: 'Ventilasyon & EtCO₂ Kontrolü (İki Yönlü Tuzak!)',
    severity: 'warning',
    rule: 'Hipokalemide hiperventilasyon (alkaloz) K⁺’yı daha da çökertip TdP tetikler; hiperkalemide hipoventilasyon (hiperkapni/asidoz) K⁺’yı yükseltip QRS’i genişletir.',
    action: 'Hipokalemide normokapni (EtCO₂ 35–40 mmHg) koru; acil hiperkalemide hafif kontrollü hiperventilasyon (PaCO₂ 30–35 mmHg) geçici şift desteği olarak kullanılabilir.'
  },
  {
    id: 'periop-k-4',
    title: 'Masif Transfüzyon & Pediatrik Banka Kanı Hiperkalemisi',
    severity: 'critical',
    rule: 'Eski (>14–21 gün) veya önceden ışınlanmış ES süpernatantında K⁺ 30–60 mEq/L’ye ulaşır; eşlik eden sitrat hipokalsemisi aritmi eşiğini dramatik düşürür.',
    action: 'İnfant/pediatrik veya hızlı santral masif transfüzyonda <7 günlük taze / yıkanmış ES iste; iCa²⁺ ve K⁺’yı sık kontrol edip IV Kalsiyumu hazır tut.'
  },
  {
    id: 'periop-k-5',
    title: 'Nöromüsküler Bloker (NDNMB) & QT Uzatan İlaç Etkileşimi',
    severity: 'warning',
    rule: 'Hipokalemi non-depolarizan kas gevşeticilerin etkisini uzatır ve sevofluran, ondansetron, droperidol, amiodaron gibi QT uzatan ilaçlarla Torsades de Pointes riskini katlar.',
    action: 'Kantitatif TOF monitörizasyonu olmadan ekstübe etme; Mg²⁺ ≥ 2,0 mg/dL hedefle ve QT uzatan ek ajanlardan kaçın.'
  },
  {
    id: 'periop-k-6',
    title: 'Sıvı Seçimi Nüansı (%0,9 SF vs Dengeli Kristalloid)',
    severity: 'info',
    rule: 'Böbrek nakli ve hiperkalemi RKÇ’leri (SMART, SALT-ED, BEST-Fluids), dengeli kristalloidlerin (K⁺ 4–5 mEq/L) %0,9 SF’ye göre daha fazla hiperkalemi yapmadığını — tersine SF’nin hiperkloremik asidozla K⁺’yı hafif artırabildiğini göstermiştir.',
    action: 'Yine de akut ağır hiperkalemi krizinde (K⁺ > 6,5) veya primer adrenal krizde ilk resüsitasyonda potasyumsuz izotonik/asit-baz dengesi birlikte değerlendirilir; hipokalemi replasmanında ise taşıyıcı daima dekstrozsuz %0,9 SF’dir.'
  }
];

export const POTASSIUM_CLINICAL_CASES: PotassiumClinicalCase[] = [
  {
    id: 'case-k-ckd-sinewave',
    shortTag: 'V1 · Sine-Wave / KBY',
    title: 'Vaka 1: Diyaliz Atlamış KBY Hastasında Geniş QRS & Sine-Wave',
    setting: 'Acil Servis / YBÜ · 66 yaş erkek · 74 kg · SDBY (2 seans HD atlamış)',
    vitals: 'KB 92/54 mmHg · NB 46/dk (atropine yanıtsız) · SpO₂ %95 · GKS 13',
    labs: 'K⁺ 7,8 mEq/L · Kreatinin 9,4 mg/dL · eGFR 6 · pH 7,26 · HCO₃⁻ 16 · KŞ 112 mg/dL',
    ecgOrMonitor: 'P dalgası seçilemiyor, QRS 180 ms, T dalgasıyla birleşerek sine-wave paternine dönüyor',
    stem: 'İki diyaliz seansını atlayan hasta şiddetli halsizlik ve bradikardiyle getiriliyor. Geniş periferik damar yolu açık, SVK henüz yok. İlk anda en doğru ardışık yönetim hangisidir?',
    question: 'Öncelikli müdahale ve insülin dozu nasıl olmalıdır?',
    options: [
      {
        id: 'a',
        label: 'Derhal %10 Ca Glukonat 20 mL IV (2–5 dk) → ardından 5 Ü Regüler İnsülin IV + %10 Dekstroz 250 mL + 10–20 mg Salbutamol nebül + Acil Hemodiyaliz',
        isCorrect: true,
        feedback:
          'Mükemmel! Sine-wave/geniş QRS’de ilk saniyelerde periferik güvenli %10 Ca Glukonat (10–30 mL) ile membran stabilize edilir. Ardından KBY + bazal KŞ 112 mg/dL nedeniyle gecikmiş hipoglisemiyi azaltmak için 5 Ü insülin + 25 g (%10 250 mL) dekstroz, additif 10–20 mg salbutamol nebül ve kesin çözüm olan acil hemodiyaliz başlatılır.'
      },
      {
        id: 'b',
        label: 'Önce 100 mEq NaHCO₃ IV puşe + 30 g Anti-Potasyum® (polistiren sülfonat) oral verip 1 saat sonra kontrol K⁺ bak',
        isCorrect: false,
        feedback:
          'Tehlikeli! Sine-wave’de saniyeler içinde VF/asistoli gelişir; membran stabilizasyonu (IV Kalsiyum) olmadan beklemek fataldir. Polistiren sülfonatın etkisi 2–6+ saatte başlar ve akut kurtarmada yeri yoktur.'
      },
      {
        id: 'c',
        label: 'Periferik damar yolundan %10 CaCl₂ 20 mL hızlı puşe + 80 mg Furosemid IV + 10 Ü İnsülin dekstrozsuz',
        isCorrect: false,
        feedback:
          'Üç hata bir arada: (1) %10 CaCl₂ periferikte ağır doku nekrozu yapar (periferikte Ca Glukonat seçilir), (2) anürik SDBY’de furosemid etkisizdir, (3) KŞ 112 iken dekstrozsuz 10 Ü insülin derin hipoglisemik koma yapar.'
      }
    ],
    takeaway:
      'Geniş QRS/sine-wave’de ilk hamle daima IV Kalsiyumdur (periferikte Ca Glukonat, SVK/arrestte CaCl₂). KBY + düşük-normal KŞ’de 5 Ü insülin + 25 g TR dekstroz + 6 saatlik KŞ takibi hipoglisemiyi önler; kalıcı tedavi acil hemodiyalizdir.'
  },
  {
    id: 'case-k-dka-trap',
    shortTag: 'V2 · DKA K < 3,3 Tuzağı',
    title: 'Vaka 2: Diyabetik Ketoasidozda "Sınırda" K⁺ 3,1 mEq/L',
    setting: 'YBÜ · 28 yaş kadın · 60 kg · Tip 1 DM, 2 gündür kusma ve ateş',
    vitals: 'KB 98/60 mmHg · NB 124/dk · SS 28/dk (Kussmaul) · SpO₂ %99',
    labs: 'Glukoz 540 mg/dL · pH 7,12 · HCO₃⁻ 9 · K⁺ 3,1 mEq/L · Na⁺ 130 · Keton +++',
    ecgOrMonitor: 'Sinüs taşikardisi, V3’te T düzleşmesi ve küçük U dalgası',
    stem: 'İlk 1 L %0,9 SF gidiyor. Asistan arkadaş "Glukoz 540 ve pH 7,12, hemen 0,1 Ü/kg/saat insülin infüzyonu başlayalım" diyor. En doğru klinik karar nedir?',
    question: 'Bu DKA hastasında insülin ve potasyum sıralaması nasıl olmalıdır?',
    options: [
      {
        id: 'a',
        label: 'İnsülini HEMEN BAŞLAMA! Önce %0,9 SF içinde 20–40 mEq/saat KCl (SVK veya geniş periferik + EKG) ile K⁺ ≥ 3,3–3,5 mEq/L’ye çıkar, sonra insüline başla',
        isCorrect: true,
        feedback:
          'Doğru! pH 7,12’ye rağmen K⁺ 3,1 mEq/L olması çok derin (300–500 mEq) total vücut K⁺ açığı demektir. K⁺ < 3,3 mEq/L iken insülin başlamak potasyumu hızla hücre içine çekip ölümcül ventriküler aritmi/solunum felci tetikler.'
      },
      {
        id: 'b',
        label: 'Hemen 0,1 Ü/kg IV insülin bolusu + infüzyon başla; 1 saat sonra kontrol K⁺’ya göre KCl ekle',
        isCorrect: false,
        feedback:
          'Ölümcül hata! İnsülin bolusu + infüzyon K⁺’yı 30–60 dakika içinde 2,0 mEq/L altına düşürüp Torsades de Pointes veya VF’ye neden olabilir.'
      },
      {
        id: 'c',
        label: 'pH 7,12 olduğu için önce 100 mEq %8,4 NaHCO₃ puşe yap, sonra insülin başla',
        isCorrect: false,
        feedback:
          'Yanlış! DKA’da pH ≥ 6,9–7,0 iken NaHCO₃ önerilmez; ayrıca alkali verilmesi K⁺’yı hücre içine daha da iterek hipokalemiyi derinleştirir.'
      }
    ],
    takeaway:
      'DKA’nın altın kuralı: Serum K⁺ < 3,3 mEq/L ise İNSÜLİN ERTELENİR, önce KCl replasmanı yapılır! 3,3–5,2 arasında ise insülinle birlikte her litre sıvıya 20–30 mEq KCl eklenir.'
  },
  {
    id: 'case-k-succinylcholine-burn',
    shortTag: 'V3 · Yanık + Süksinilkolin',
    title: 'Vaka 3: 10 Günlük Majör Yanıkta Acil Debridman & RSI Seçimi',
    setting: 'Ameliyathane · 42 yaş erkek · %40 TBSA 3. derece yanık · Post-yanık 10. gün · Dolu mide',
    vitals: 'KB 115/70 mmHg · NB 110/dk · SpO₂ %97 · Ateş 38,1 °C',
    labs: 'K⁺ 4,6 mEq/L (NORMAL!) · Na⁺ 138 · Kreatinin 1,1 mg/dL · Albümin 2,4',
    ecgOrMonitor: 'Sinüs taşikardisi, T dalgaları ve QRS tamamen normal',
    stem: 'Hasta enfekte yanık debridmanı için acil alınacak; 2 saat önce oral beslenmiş (dolu mide) ve RSI planlanıyor. Serum K⁺ 4,6 mEq/L (normal aralıkta). İndüksiyonda kas gevşetici seçiminiz ne olmalıdır?',
    question: 'K⁺ normal (4,6 mEq/L) iken RSI için hangi kas gevşetici seçilmelidir?',
    options: [
      {
        id: 'a',
        label: 'Roküronyum 1,2 mg/kg IV (gerekirse Sugammadeks hazır) — Süksinilkolin KESİNLİKLE YASAKTIR!',
        isCorrect: true,
        feedback:
          'Kesinlikle doğru! Majör yanıkta 24–48 saat sonra iskelet kasında ekstrajunksiyonel nAChR up-regülasyonu gelişir. Bazal K⁺ tamamen normal (4,6) olsa bile süksinilkolin saniyeler içinde K⁺’yı 8–10 mEq/L’ye fırlatıp resüsitasyona dirençli hiperkalemik VF/asistoli yapar!'
      },
      {
        id: 'b',
        label: 'Bazal K⁺ 4,6 (normal) olduğu için Süksinilkolin 1,5 mg/kg güvenle kullanılabilir',
        isCorrect: false,
        feedback:
          'Ölümcül tuzak! Yanık (>24–48 sa), spinal kord travması, uzun YBÜ immobilizasyonu ve ezilmede bazal K⁺ normal olsa bile süksinilkolin masif K⁺ boşalması ve fatal arrest yapar.'
      },
      {
        id: 'c',
        label: 'Süksinilkolin öncesi 10 mL Ca Glukonat profilaktik yapıp ardından Süksinilkolin 1 mg/kg ver',
        isCorrect: false,
        feedback:
          'Güvensiz! Profilaktik kalsiyum veya defasikülasyon dozu nAChR up-regülasyonuna bağlı masif K⁺ salınımını önlemez; Roküronyum 1,2 mg/kg tek doğru RSI seçeneğidir.'
      }
    ],
    takeaway:
      'Süksinilkolin kontrendikasyonu yalnızca yüksek bazal K⁺ değildir: >24–48 saatlik yanık, denervasyon/inme/spinal travma, uzun YBÜ immobilizasyonu ve miyopatide bazal K⁺ NORMAL olsa bile süksinilkolin ölümcüldür!'
  },
  {
    id: 'case-k-refractory-mg-tdp',
    shortTag: 'V4 · Refrakter K + Mg + TdP',
    title: 'Vaka 4: 80 mEq KCl’ye Yanıtsız Hipokalemi & Polimorfik VT (Torsades)',
    setting: 'YBÜ · 58 yaş kadın · Kronik alkol kullanımı + yüksek doz furosemid + PPI',
    vitals: 'KB 86/50 mmHg · NB 155/dk (kısa süreli kendiliğinden dönen polimorfik VT atakları)',
    labs: 'K⁺ 2,3 mEq/L (6 saat önce 80 mEq KCl verilmesine rağmen!) · Mg²⁺ 1,0 mg/dL · iCa²⁺ 1,08 mmol/L',
    ecgOrMonitor: 'Sinüs ritminde QTc 580 ms, dev U dalgaları ve "R-on-T" sonrası kısa Torsades de Pointes koşuları',
    stem: 'Hasta 6 saatte 80 mEq KCl almasına rağmen serum K⁺ 2,4’ten 2,3’e düşmüş ve monitörde tekrarlayan polimorfik VT (Torsades) atakları görülüyor. Hangi yaklaşım hayati önem taşır?',
    question: 'Refrakter hipokalemi ve Torsades ataklarının temel nedeni ve acil tedavisi nedir?',
    options: [
      {
        id: 'a',
        label: 'Derhal IV MgSO₄ 2 g (1–2 ampul %15) 5–15 dk’da (TdP acil dozu) + ardından idame MgSO₄ + SVK’dan sürekli EKG altında kontrollü KCl replasmanı (hedef Mg ≥ 2,0, K ≥ 4,0)',
        isCorrect: true,
        feedback:
          'Mükemmel! Hipomagnezemi (1,0 mg/dL) distal nefrondaki ROMK kanallarının kilidini açarak verilen KCl’nin idrara kaçmasına yol açar. Ayrıca IV MgSO₄ Torsades de Pointes’in 1. basamak ilacıdır (EAD’leri baskılar). Nabızsız/instabil TdP olursa derhal senkronize olmayan defibrilasyon uygulanır.'
      },
      {
        id: 'b',
        label: 'Amiodaron 300 mg IV puşe yap ve KCl’yi %5 Dekstroz içinde 40 mEq/saat periferik venden ver',
        isCorrect: false,
        feedback:
          'Üç kritik hata: (1) Amiodaron QT’yi daha da uzatıp Torsades’i kötüleştirebilir, (2) %5 Dekstroz insülin salgılatıp K⁺’yı daha da düşürür, (3) periferik venden 40 mEq/saat KCl kontrendikedir.'
      },
      {
        id: 'c',
        label: 'MgSO₄ beklemeden yalnızca KCl hızını 60 mEq/saat’e çıkar; K⁺ yükselince Mg kendiliğinden düzelir',
        isCorrect: false,
        feedback:
          'Yanlış! Mg²⁺ düzeltilmeden ROMK kaçağı durmaz ve Torsades baskılanmaz; ayrıca 60 mEq/saat KCl fatal hiperkalemik asistoli riski taşır.'
      }
    ],
    takeaway:
      'Dirençli hipokaleminin en sık gizli nedeni hipomagnezemidir (ROMK kanalı). Torsades de Pointes + hipokalemide 1. basamak tedavi IV MgSO₄ + kontrollü KCl (SF içinde) + QT uzatan ilaçları kesmektir.'
  },
  {
    id: 'case-k-pseudohyperkalemia',
    shortTag: 'V5 · Psödohiperkalemi (KLL)',
    title: 'Vaka 5: KLL Hastasında Biyokimya K⁺ 6,9 mEq/L, EKG Tamamen Normal',
    setting: 'Preoperatif Poliklinik / Servis · 71 yaş erkek · Kronik Lenfositik Lösemi (KLL), inguinal herni operasyonu planlı',
    vitals: 'KB 128/76 mmHg · NB 72/dk · SpO₂ %98 · Tamamen asemptomatik, yürüyerek gelmiş',
    labs: 'Biyokimya (pnömatik tüple gönderilmiş): K⁺ 6,9 mEq/L · WBC 185.000/mm³ · Plt 420.000 · Kreatinin 0,9 mg/dL',
    ecgOrMonitor: '12-derivasyon EKG: Normal sinüs ritmi, normal T dalgaları, PR 160 ms, QRS 84 ms',
    stem: 'Böbrek fonksiyonu normal ve tamamen asemptomatik KLL hastasında rutin preop biyokimyada K⁺ 6,9 mEq/L bildirildi. EKG tamamen normal. İlk adımınız ne olmalıdır?',
    question: 'Bu hastada agresif potasyum düşürücü tedavi başlamadan önce ne yapılmalıdır?',
    options: [
      {
        id: 'a',
        label: 'Psödohiperkalemi şüphesiyle kanı elden taşıyarak (pnömatik tüp ve turnikesiz!) yatakbaşı heparinize tam kan gazında K⁺’yı hemen doğrula',
        isCorrect: true,
        feedback:
          'Harika! KLL’de frajil lökositler (WBC 185.000) pıhtılaşma ve pnömatik tüp sarsıntısıyla parçalanıp in vitro K⁺’yı 6,9’a yükseltir (gerçek plazma K⁺ örn. 4,1 çıkar). Gereksiz 10 Ü insülin + salbutamol + diyaliz vermek hastayı ciddi iyatrojenik hipokalemi ve hipoglisemiye sokardı!'
      },
      {
        id: 'b',
        label: 'Doğrulama beklemeden 10 Ü insülin + 20 mg salbutamol + 80 mg furosemid ver ve acil nefrolog çağır',
        isCorrect: false,
        feedback:
          'İyatrojenik tehlike! Gerçek K⁺’sı 4,1 olan bir hastaya agresif şift ve diüretik uygulamak serum K⁺’yı 2,5 altına indirip hipokalemik aritmi ve hipoglisemiye yol açar.'
      },
      {
        id: 'c',
        label: 'EKG normal olduğu için K⁺ 6,9’u hiç doğrulamadan hastayı doğrudan ameliyata al',
        isCorrect: false,
        feedback:
          'Güvensiz! Gerçek ağır hiperkalemide bile bazen EKG başlangıçta normal kalabilir; mutlaka hızlı yatakbaşı heparinize kan gazı ile gerçek K⁺’yı belgelemek gerekir.'
      }
    ],
    takeaway:
      'Ağır lökositoz (>50–100k), trombositoz (>500k) veya zorlu kan alımı + normal böbrek + tamamen normal EKG’de psödohiperkalemiyi mutlaka elden taşınan heparinize tam kan gazı ile doğrula.'
  },
  {
    id: 'case-k-pediatric-transfusion',
    shortTag: 'V6 · Masif Transfüzyon (ES)',
    title: 'Vaka 6: İnfant Kraniyosinostozda Hızlı Eski ES Transfüzyonu & Sivri T',
    setting: 'Pediatrik Ameliyathane · 7 aylık infant · 8 kg · Kraniyal vault rekonstrüksiyonu',
    vitals: 'Ani kanama sonrası santral hattan 25 mL/kg (200 mL) 26 günlük ışınlanmış ES hızlı veriliyor · KB 54/30 mmHg',
    labs: 'Acil arteriyel kan gazı: K⁺ 7,4 mEq/L · iCa²⁺ 0,76 mmol/L · pH 7,28 · Hb 9,1 g/dL',
    ecgOrMonitor: 'Monitörde aniden yüksek sivri çadır T dalgaları ve genişleyen QRS (130 ms) + bradikardi (72/dk)',
    stem: 'Hızlı santral ES transfüzyonu sırasında infantta ani hiperkalemi (7,4) + ağır sitrat hipokalsemisi (iCa²⁺ 0,76) ve geniş QRS gelişti. İlk saniyelerde ne yapmalısınız?',
    question: 'Bu intraoperatif hiperkalemik krizi nasıl yönetirsiniz?',
    options: [
      {
        id: 'a',
        label: 'ES infüzyonunu durdur → SVK’dan derhal IV Kalsiyum (%10 CaCl₂ 10–20 mg/kg veya %10 Ca Glukonat 60–100 mg/kg yavaş) → kontrollü hiperventilasyon + pediatrik İnsülin (0,1 Ü/kg) + %10 Dekstroz (5 mL/kg) → sonraki ES’leri < 7 günlük taze/yıkanmış iste',
        isCorrect: true,
        feedback:
          'Hayat kurtarıcı yönetim! Hem hiperkalemi (7,4) hem ağır hipokalsemi (0,76) bir arada olduğu için IV Kalsiyum çifte etkiyle saniyeler içinde miyokardı kurtarır. Ardından infüzyonu kesmek, ılımlı hiperventilasyon, kilo bazlı insülin-dekstroz ve taze/yıkanmış ES’ye geçmek gerekir.'
      },
      {
        id: 'b',
        label: 'Transfüzyonu hızlandırıp 1 mg/kg Süksinilkolin ile kas gevşemesini derinleştir',
        isCorrect: false,
        feedback:
          'Fatal hata! Eski ışınlanmış ES süpernatantında K⁺ 40–60 mEq/L’dir; devam etmek + süksinilkolin saniyeler içinde geri dönüşsüz asistoli yapar.'
      },
      {
        id: 'c',
        label: 'Yalnızca Furosemid 2 mg/kg IV yap ve 30 dk sonra kontrol kan gazı al',
        isCorrect: false,
        feedback:
          'Çok geç! Geniş QRS + bradikardi + iCa²⁺ 0,76 tablosunda IV Kalsiyum verilmezse infant dakikalar içinde kardiyak arreste girer.'
      }
    ],
    takeaway:
      'İnfant/pediatrik masif transfüzyonda eski veya önceden ışınlanmış ES santral hattan hızlı verildiğinde hiperkalemi + sitrat hipokalsemisi birlikte kardiyak arrest yapar: <7 günlük taze veya yıkanmış ES kullan, IV Kalsiyumu hazır tut!'
  }
];
