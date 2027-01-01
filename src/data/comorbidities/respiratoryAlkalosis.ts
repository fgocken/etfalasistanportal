import { ComorbidityDefinition } from '../../types/comorbidities';

export const respiratoryAlkalosis: ComorbidityDefinition = {
  id: 'respiratory-alkalosis',
  name: 'Respiratuvar Alkaloz (İyatrojenik Hiperventilasyon, Serebral İskemi, Gebelik & Erken Sepsis / PE)',
  englishName: 'Respiratory Alkalosis',
  shortCode: 'Resp. Alkaloz · Hiperventilasyon',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['solunum', 'norolojik_noromuskuler', 'ozel_populasyon'],
  aliases: [
    'Respiratory Alkalosis',
    'Respiratuvar Alkaloz',
    'Hipokapni',
    'Hypocapnia',
    'Hiperventilasyon',
    'Düşük EtCO2',
    'Serebral Vazokonstriksiyon',
    'Gebelik Respiratuvar Alkalozu',
    'Salisilat Toksisitesi',
    'Apneik Eşik',
    'ODC Sola Kayma',
    'Hiperventilasyon Tetanisi',
  ],
  tags: [
    {
      label: 'İyatrojenik Hipokapni (EtCO₂ < 30): Her −1 mmHg PaCO₂ = %2–4 Serebral Kan Akımı ↓ (İskemi!)',
      tone: 'rose',
    },
    {
      label: 'Akut Elektrolit Çöküşü: −10 PaCO₂ → −0,4–0,5 K⁺ (TdP!) · +0,1 pH → −0,04–0,05 iCa²⁺ (Tetani/Laringospazm!)',
      tone: 'amber',
    },
    {
      label: 'Gebelikte Kronik PaCO₂ ~28–32 Fizyolojiktir · Gebede Aşırı Hiperventilasyon = Uterin Vazokonstriksiyon (Fetal Hipoksi!)',
      tone: 'indigo',
    },
    {
      label: 'Spontan Takipnede Erken Sepsis · Pulmoner Emboli · Salisilat · Ağrı/Yüzeyel Anesteziyi Dışla!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Brain Trauma Foundation TBI · ESC PE · Stoelting’s 8e · Miller’s Anesthesia 9e',
  summary:
    'Alveoler hiperventilasyonla PaCO₂ < 35 mmHg ve pH > 7,45 gelişen respiratuvar alkaloz, ameliyathanede en sık iyatrojenik aşırı mekanik ventilasyon veya yetersiz anestezi/ağrı nedeniyle, klinikte ise erken sepsis, pulmoner emboli, gebelik (fizyolojik PaCO₂ ~28–32 mmHg), siroz ve salisilat toksisitesinde görülür. Anestezi güvenliği; profilaktik/uzamış hiperventilasyondan kaçınarak serebral ve koroner vazokonstriksiyonu, akut hipokalemi/iyonize hipokalsemiyi, oksihemoglobin eğrisinin sola kaymasını, gebede fetal hipoksiyi ve ekstübasyonda apneik eşik nedeniyle gecikmiş spontan solunumu önlemeye dayanır.',
  redFlagBanner: {
    title: 'Respiratuvar Alkalozda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Serebral vazokonstriksiyon ve TBI / inme iskemisi yasağı: PaCO₂ 20–80 mmHg aralığında her −1 mmHg düşüş serebral kan akımını ~%2–4 azaltır; TBI, akut inme veya karotis cerrahisinde profilaktik/uzamış hiperventilasyon (PaCO₂ < 30–35 mmHg) sekonder serebral iskemiyi ve mortaliteyi artırır! Derin hiperventilasyon (PaCO₂ 30–32 mmHg) YALNIZCA akut transtentoryal herniasyon (anizokori/Cushing) sırasında kesin tedaviye kadar kısa süreli köprü olarak kullanılır. 2) Akut elektrolit çöküşü (↓K⁺, ↓iCa²⁺, ↓PO₄³⁻) ve ODC sola kayması: PaCO₂’yi 10 mmHg düşürmek (pH +0,08–0,10) serum K⁺’yı ~0,4–0,5 mEq/L (Torsades riski!), iCa²⁺’yı ~0,04–0,05 mmol/L (tetani, karpopedal spazm, QTc uzaması, ekstübasyon laringospazmı!) ve serum fosfatını keskin düşürür; ayrıca oksihemoglobin eğrisi sola kayarak dokuya O₂ salınımını azaltır ve koroner vazospazmı tetikler. 3) Spontan takipnede hayati tanıların erken habercisi: Preoperatif veya uyanık hastada açıklanamayan akut respiratuvar alkaloz (hipokapni + takipne) "yalnızca anksiyete" sanılıp geçiştirilmemelidir — erken gram-negatif sepsis, akut pulmoner emboli (PE), pnömotoraks, erken akciğer ödemi, salisilat toksisitesi (mikst HAGMA!) ve karaciğer yetmezliğinin ilk bulgusu olabilir! 4) Gebelik fizyolojisi ve fetal hipoksi tuzağı: Progesteronun solunum merkezini uyarması nedeniyle gebelikte kronik kompanse respiratuvar alkaloz (PaCO₂ ~28–32 mmHg, HCO₃⁻ ~18–21 mEq/L, pH 7,40–7,44) tamamen fizyolojiktir; ancak genel anestezi altında gebenin aşırı hiperventile edilmesi (PaCO₂ < 25 mmHg) uterin arter vazokonstriksiyonu + maternal ODC sola kaymasıyla akut fetal hipoksi ve asidoza yol açar (gebede hedef PaCO₂ 30–32 mmHg!). 5) Apneik eşik ve ekstübasyon sonrası gecikmiş spontan solunum: İntraoperatif düşük EtCO₂ (< 28–30 mmHg) ile sürdürülen hastada ameliyat sonunda PaCO₂ apneik eşiğin altında kaldığı için spontan solunum geç başlar ve gereksiz uzamış entübasyon/hipoksi döngüsü oluşur — ameliyat kapanışında normokapniye (EtCO₂ 35–40 mmHg) kademeli dönülür.',
  },
  cockpitHighlights: [
    {
      label: 'Akut vs Kronik Kompansasyon',
      value: '−2 vs −4–5 HCO₃⁻ / −10 CO₂',
      detail: 'Akut (−2 mEq/L · pH +0,08) · Kronik (−4–5 mEq/L · pH +0,03) · Gebelik fizyolojik: PaCO₂ 28–32!',
      tone: 'indigo',
    },
    {
      label: 'Serebral & Koroner Risk',
      value: '−1 CO₂ = %2–4 SKA ↓',
      detail: 'Profilaktik hiperventilasyon (TBI/inme) ✕! Yalnız akut herniasyonda kısa köprü · Koroner vazospazm + ODC sola!',
      tone: 'rose',
    },
    {
      label: 'Akut Elektrolit Çöküşü',
      value: '↓K⁺ · ↓iCa²⁺ · ↓PO₄³⁻',
      detail: '−10 PaCO₂ = −0,4–0,5 K⁺ (Torsades!) · +0,1 pH = −0,04–0,05 iCa²⁺ (Tetani/Laringospazm!) · Diyafram ↓PO₄³⁻!',
      tone: 'amber',
    },
    {
      label: 'Erken Uyarı & Obstetrik',
      value: 'Sepsis · PE · Gebe > 28–32',
      detail: 'Açıklanamayan takipnede PE/sepsis/salisilat dışla! Gebede PaCO₂ < 25 = fetal hipoksi! Kapanışta apneik eşik!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut vs Kronik Renal Kompansasyon & Gebelik / Siroz Fizyolojisi: Akut hipokapnide hücresel tamponlama −10 mmHg PaCO₂ başına HCO₃⁻’yı ~2 mEq/L azaltır ve pH ~0,08 yükselir. Kronik hipokapnide (gebelik, siroz/karaciğer yetmezliği, yüksek irtifa, kronik hipoksemi) böbrek 2–5 günde bikarbonat atılımını artırarak −10 mmHg PaCO₂ başına HCO₃⁻’yı ~4–5 mEq/L düşürür ve pH’yı normale çok yaklaştırır (asit-baz bozuklukları içinde pH’yı tam normale yaklaştırabilen tek kronik kompansasyondur!). Gebelikte progesteron kaynaklı kronik PaCO₂ ~28–32 mmHg ve HCO₃⁻ ~18–21 mEq/L normaldir.',
    'Serebral, Koroner & Uteroplasental Vazokonstriksiyon + ODC Sola Kayması: Hipokapni BOS pH’sını yükselterek serebral arteriyollerde güçlü vazokonstriksiyon yapar (her −1 mmHg PaCO₂ düşüşü serebral kan akımını ~%2–4 azaltır); yüksek pozitif basınçlı hiperventilasyon ayrıca venöz dönüşü ve kalp debisini düşürür. Eş zamanlı oksihemoglobin dissosiyasyon eğrisinin sola kayması (Bohr etkisi tersine döner) dokuya O₂ bırakılmasını zorlaştırır; koroner vazospazm (özellikle varyant anjina/KAH’ta) ve gebede uterin arter vazokonstriksiyonuyla fetal hipoksi/asidoz gelişir.',
    'Akut Elektrolit & Metabolik Kaymalar: Respiratuvar alkaloz dakikalar içinde üç hayati elektroliti aşağı çeker: (1) H⁺–K⁺ değişimiyle serum K⁺ (−0,4–0,5 mEq/L per −10 PaCO₂ → sınırda hipokalemik hastada ani Torsades de Pointes!), (2) H⁺’nın albüminden ayrılmasıyla iCa²⁺ (−0,04–0,05 mmol/L per +0,1 pH → perioral parestezi, karpopedal spazm, nöbet, ekstübasyon laringospazmı!), (3) Glikoliz aktivasyonuyla (fosfofruktokinaz uyarımı) serum fosfatı (PO₄³⁻) belirgin düşer ve laktat hafif (1–2 mmol/L) yükselebilir.',
    'Spontan Takipne Ayırıcı Tanısı & Apneik Eşik: Uyanık/preoperatif hastada akut respiratuvar alkaloz yalnızca ağrı veya anksiyete değil, akut pulmoner emboli (PE — yüksek A–a gradiyenti!), erken gram-negatif sepsis (ateş ve hipotansiyondan önce bile!), pnömotoraks, erken akciğer ödemi, salisilat intoksikasyonu (medüller solunum merkezi uyarımı + eşlik eden HAGMA!), SSS lezyonu (pontin/talamik) veya hepatik ensefalopati habercisi olabilir. Ameliyatta uzun süre hiperventile edilen hastada ise BOS/plazma PaCO₂’si apneik eşiğin çok altına indiğinden ekstübasyon fazında spontan solunumun geri dönmesi gecikir.',
  ],
  severityClassification: {
    title: 'Respiratuvar Alkaloz Profilleri (Fizyolojik · İyatrojenik · Patolojik) ve Anestezi Kararı',
    rows: [
      {
        stage: 'Evre 1 — Fizyolojik / Kronik Kompanse (Gebelik PaCO₂ 28–32 · Siroz · Yüksek İrtifa)',
        criteria:
          'pH 7,40–7,44, uygun renal HCO₃⁻ düşüşü (−4–5 / −10 PaCO₂), hipoksemi veya akut kardiyopulmoner tehlike yok.',
        anestheticImplication:
          'NORMAL KABUL ET & BAZAL PaCO₂’Yİ KORU! Gebede ameliyat sırasında PaCO₂ 30–32 mmHg tutulur (ne < 25 aşırı hiperventilasyon ne > 40 fetal asidoz!).',
      },
      {
        stage: 'Evre 2 — İyatrojenik İntraoperatif Hiperventilasyon / Yüzeyel Anestezi (EtCO₂ < 30 mmHg)',
        criteria:
          'Yüksek dakika ventilasyonu ayarı veya yetersiz analjezi/anestezi kaynaklı spontan takipne; pH 7,46–7,55.',
        anestheticImplication:
          'VENTİLATÖRÜ DERHAL DÜZELT! Dakika ventilasyonunu azalt (EtCO₂ 35–40 mmHg), analjezi/anestezi derinliğini doğrula; K⁺ ve iCa²⁺ düşüşünü kontrol et.',
      },
      {
        stage: 'Evre 3 — Açıklanamayan Akut Preoperatif Takipne / Hipokapni (Sepsis · PE · Hipoksemi · Salisilat)',
        criteria:
          'Yeni başlangıçlı takipne, PaCO₂ < 32 mmHg, artmış A–a O₂ gradiyenti, taşikardi, ateş, göğüs ağrısı veya eşlik eden HAGMA.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE & ACİL TANI KOY! "Anksiyete" demeden önce akut PE, erken sepsis, pnömotoraks, akciğer ödemi ve salisilat toksisitesini dışla!',
      },
      {
        stage: 'Evre 4 — Ağır Akut Alkalemi Krizi (PaCO₂ < 20–25 mmHg · pH > 7,55–7,60)',
        criteria:
          'Baş dönmesi, senkop, nöbet, karpopedal tetani, laringospazm, koroner vazospazm (ST değişikliği), Torsades de Pointes.',
        anestheticImplication:
          'ACİL DÜZELTME! Mekanik hiperventilasyonu hemen azalt (veya kontrollü anksiyoliz/analjezi); K⁺ ve iCa²⁺’yı kan gazında kontrol edip aritmi/tetaniyi tedavi et.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Profilaktik / Uzamış Hiperventilasyon Yasak (BTF TBI & İnme Kılavuzu) — Yalnız Herniasyonda Kısa Köprü!',
      content:
        'Travmatik beyin hasarı (TBI), akut iskemik inme, subaraknoid kanama veya karotis endarterektomisinde rutin/profilaktik hiperventilasyon (PaCO₂ < 35 mmHg) serebral kan akımını azaltarak (her −1 mmHg PaCO₂ = %2–4 düşüş!) sekonder beyin iskemisini ve mortaliteyi artırır. Kısa süreli hafif hiperventilasyon (PaCO₂ 30–32 mmHg) YALNIZCA akut transtentoryal herniasyon (anizokori, dekortike/deserebre postür, Cushing triadı) anında mannitol/%3 NaCl veya acil kraniyotomiye kadar geçici köprü olarak kullanılır.',
    },
    {
      number: 2,
      title: 'Açıklanamayan Akut Hipokapniyi "Anksiyete" Diye Geçme: PE, Erken Sepsis ve Salisilatı Dışla!',
      content:
        'Preoperatif veya postoperatif uyanık hastada yeni gelişen takipne ve respiratuvar alkaloz en tehlikeli erken uyarı işaretlerinden biridir: A–a O₂ gradiyenti yüksekse akut pulmoner emboli (PE), pnömotoraks, pnömoni veya erken akciğer ödemini; ateş/taşikardi/laktat varsa erken gram-negatif sepsisi; eşlik eden yüksek anyon açıklı metabolik asidoz (HAGMA) ve kulak çınlaması varsa salisilat (aspirin) intoksikasyonunu mutlaka dışla!',
    },
    {
      number: 3,
      title: 'Gebelikte PaCO₂ 28–32 mmHg Fizyolojiktir — Aşırı Hiperventilasyon Fetal Hipoksi Yapar!',
      content:
        'Gebede kronik kompanse respiratuvar alkaloz normaldir; sezaryen veya non-obstetrik cerrahide mekanik ventilasyon EtCO₂/PaCO₂ 30–32 mmHg bandında tutulur. Gebeyi aşırı hiperventile etmek (PaCO₂ < 25 mmHg) hem uterin arter vazokonstriksiyonu hem de maternal ODC sola kayması (plasentada fetüse O₂ geçişinin azalması!) ile akut fetal hipoksi, bradikardi ve asidoza yol açar.',
    },
    {
      number: 4,
      title: 'İntraoperatif Normokapniyle Elektrolit (K⁺ / iCa²⁺ / PO₄³⁻) & Koroner Koruması',
      content:
        'Özellikle sınırda hipokalemik (K⁺ 3,0–3,4), hipokalsemik (post-tiroidektomi, masif transfüzyon), digoksin kullanan veya koroner arter hastalığı/varyant anjinası olan hastada kazara hiperventilasyon saniyeler-dakikalar içinde Torsades de Pointes, koroner vazospazm, tetani veya ekstübasyon laringospazmı tetikler. İntraoperatif EtCO₂ 35–40 mmHg (gebede 30–32 mmHg) titizlikle korunur.',
    },
    {
      number: 5,
      title: 'Salisilat Toksisitesi Özel Uyarısı: Entübasyondan Kaçın, Şartsa Yüksek Dakika Ventilasyonunu Koru!',
      content:
        'Salisilat zehirlenmesi mikst respiratuvar alkaloz + HAGMA yapar; hasta kendi yüksek dakika ventilasyonuyla pH’yı alkali tutarak salisilatın kan-beyin bariyerine (non-iyonize form!) geçmesini engeller. Bu hastayı gereksiz entübe etmek veya entübasyon sonrası normal PaCO₂’ye düşürmek saniyeler içinde ağır santral sinir sistemi toksisitesi, nöbet ve arreste yol açar (tedavi: NaHCO₃ ile serum/idrar alkalinizasyonu + Acil Hemodiyaliz!).',
    },
    {
      number: 6,
      title: 'Ameliyat Sonunda Apneik Eşik Koruması & Kese Kâğıdı Yasağı',
      content:
        'İntraoperatif derin hipokapniyle sürdürülen hastada kapanış fazında PaCO₂ kademeli olarak 35–42 mmHg’ye yükseltilmezse ekstübasyonda spontan solunum başlamaz. Anksiyete kaynaklı akut hiperventilasyonda geleneksel "kese kâğıdına solutma" hipoksemik hastalarda (gizli PE/pnömotoraks/kalp krizinde!) ölümcül hipoksi yaratabildiğinden KESİNLİKLE önerilmez — önce SpO₂ ve altta yatan neden doğrulanır, ardından sözlü yönlendirme/analjezi/hafif anksiyoliz uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İntraoperatif EtCO₂ / PaCO₂ Hedefi',
      direction: 'stable',
      target: 'Erişkin 35–40 mmHg · Gebelik 30–32 mmHg (Herniasyon Köprüsü Dışında < 30 ✕)',
      rationale:
        'Serebral/koroner/uterin vazokonstriksiyonu, ODC sola kaymasını ve akut elektrolit (K⁺/iCa²⁺) düşüşünü engeller.',
    },
    {
      parameter: 'Elektrolit Güvenliği (Hipokapni Gelişmişse)',
      direction: 'up',
      target: 'K⁺ ≥ 3,5–4,0 mEq/L · iCa²⁺ ≥ 1,10 mmol/L · PO₄³⁻ ≥ 2,5 mg/dL',
      rationale:
        'Akut respiratuvar alkaloz dakikalar içinde K⁺, iCa²⁺ ve PO₄³⁻’ü aşağı çekerek aritmi, tetani ve diyafram güçsüzlüğü oluşturur.',
    },
    {
      parameter: 'A–a O₂ Gradiyenti & SpO₂ (Spontan Takipnede)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · Yüksek A–a Gradiyenti → Acil PE / Pnömotoraks / Ödem Tara!',
      rationale:
        'Normal A–a gradiyenti anksiyete/ağrı/SSS/sepsis lehineyken, yüksek A–a gradiyenti akut pulmoner patolojiyi (PE!) gösterir.',
    },
    {
      parameter: 'Ekstübasyon Kapanış PaCO₂ (Apneik Eşik)',
      direction: 'up',
      target: 'Kapanışta EtCO₂ 38–42 mmHg’ye Kademeli Dönüş',
      rationale:
        'PaCO₂ apneik eşiğin üzerine çıkarılmadan spontan solunum geri dönmez ve ekstübasyon gecikir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'TBI, Akut İnme, Karotis Cerrahisi ve Gebelikte Profilaktik / Uzamış Hiperventilasyon',
        detail:
          'Serebral kan akımını (%2–4 / −1 mmHg PaCO₂) ve uteroplasental perfüzyonu keskin azaltarak sekonder beyin iskemisi ve fetal hipoksi/asidoz oluşturur.',
        alternative: 'TBI/inmede normokapni (35–40 mmHg), gebelikte 30–32 mmHg koru; hiperventilasyonu yalnızca akut herniasyonda kısa köprü olarak kullan.',
      },
      {
        agent: 'Anksiyete / Hiperventilasyon Atağında Kese Kâğıdına Solutma',
        detail:
          'Altta yatan gizli pulmoner emboli, pnömotoraks, astım veya miyokard iskemisi varsa hızla ağır hipoksemi ve kardiyak arreste yol açar.',
        alternative: 'Önce SpO₂, EKG ve A–a gradiyentiyle organik acilleri dışla; sakinleştirici yönlendirme, ağrı kontrolü veya küçük doz anksiyolitik uygula.',
      },
      {
        agent: 'Ağır Alkalemi (pH > 7,55) Zemininde QT Uzatan Ek Ajanlar & Kontrolsüz Katekolamin',
        detail:
          'Hipokapni kaynaklı akut hipokalemi ve hipokalsemiyle birleşerek Torsades de Pointes ve koroner vazospazmı tetikler.',
        alternative: 'Önce dakika ventilasyonunu azaltıp pH’yı normalize et, K⁺/iCa²⁺/Mg²⁺ kontrol et.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek PEEP ve Yüksek Dakika Ventilasyonu (Hipotansif / Hipovolemik Hastada)',
        detail:
          'Yüksek ortalama intratorasik basınç venöz dönüşü ve kalp debisini düşürürken, hipokapnik serebral/koroner vazokonstriksiyon organ hipoperfüzyonunu derinleştirir.',
        alternative: 'Akciğer koruyucu tidal hacim (6–8 mL/kg IBW), fizyolojik solunum frekansı ve normokapni.',
      },
      {
        agent: 'Salisilat Toksisitesinde Sedasyon ve Entübasyon',
        detail:
          'Kompansatuvar hiperventilasyonun kaybı pH’yı düşürerek non-iyonize salisilatın hızla beyne geçmesine ve ölüme yol açar.',
        alternative: 'Yalnızca mutlak hava yolu/tükenme endikasyonunda entübe et; entübasyonda yüksek dakika ventilasyonunu koru, IV NaHCO₃ alkalinizasyonu ve acil HD başlat.',
      },
    ],
    preferred: [
      {
        agent: 'Yeterli Analjezi, Anestezi Derinliği ve Akciğer Koruyucu Normokapnik Ventilasyon',
        detail:
          'İntraoperatif hiperventilasyonun en sık nedenleri olan ağrı, yüzeyel anestezi ve yüksek ventilatör ayarını doğrudan ortadan kaldırır.',
      },
      {
        agent: 'Hedefe Yönelik Etiyoloji Tedavisi (PE Antikoagülasyon, Sepsis Antibiyotik/Sıvı, Ağrı Kontrolü)',
        detail:
          'Spontan respiratuvar alkalozda yalnızca solunumu baskılamak değil, altta yatan hipoksemi/sepsis/emboli nedenini tedavi etmek esastır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Açıklanamayan Akut Preoperatif Takipne / Respiratuvar Alkaloz (PaCO₂ < 32 mmHg · Artmış A–a Gradiyenti · Taşikardi / Ateş)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce PE / Sepsis / Kardiyopulmoner Dışla',
      detail:
        'Akut pulmoner emboli, erken sepsis, pnömotoraks, akciğer ödemi veya salisilat toksisitesi dışlanmadan elektif anesteziye alınmaz.',
    },
    {
      condition: 'Fizyolojik / Bilinen Kronik Kompanse Respiratuvar Alkaloz (Gebelik PaCO₂ 28–32 · Stabil Siroz · Yüksek İrtifa)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Bazal PaCO₂’yi Koru!)',
      detail:
        'Altta yatan durum fizyolojik/stabil ise cerrahiye engel değildir; gebede PaCO₂ 30–32 mmHg bandı titizlikle korunur.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Organik Acil Dışlaması: Preoperatif takipne ve hipokapnide mutlaka dispne, plöretik göğüs ağrısı, hemoptizi/DVT riski (PE!), ateş/titreme (erken sepsis!), gebelik, karaciğer hastalığı, salisilat/teofilin/progesteron kullanımı ve akut ağrı/anksiyeteyi sorgula.',
      ],
      diagnosticsAndLabs: [
        'AKG (A–a O₂ Gradiyenti!), Elektrolitler & EKG: pH, PaCO₂, HCO₃⁻ (akut −2 vs kronik −4–5 ayrımı!), PaO₂ ve A–a gradiyenti, serum K⁺, doğrudan iCa²⁺, PO₄³⁻, laktat, anyon açığı (salisilat/sepsis mikst HAGMA!) ve 12-derivasyon EKG (QTc, ST değişikliği). PE şüphesinde D-dimer / BT anjiyografi!',
      ],
      optimizationAndConsults: [
        'Nedene Yönelik Yaklaşım: Anksiyete/ağrı dışı akut hipokapnide elektif cerrahi ertelenip tanı netleştirilir; sınırda hipokalemi/hipokalsemi varsa ameliyat öncesi optimize edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Yeterli Anestezi Derinliği & Analjezi: Spontan soluyan veya rejyonal anestezi altındaki hastada ağrı/anksiyete kaynaklı hiperventilasyonu önlemek için etkin blok, nazik titre sedasyon ve sakin iletişim sağlanır; genel anestezide BIS/analjezi derinliği doğrulanır.',
      ],
      monitoringAndAccess: [
        'Sürekli Dalga Formlu Kapnografi & EKG: İntraoperatif EtCO₂ sürekli izlenerek 35–40 mmHg (gebede 30–32 mmHg) aralığında tutulur; uzun vakada veya KİBAS/PE şüphesinde arteriyel kateterle PaCO₂, pH, K⁺ ve iCa²⁺ doğrulanır.',
      ],
      airwayManagement: [
        'Normokapnik İndüksiyon & Ekstübasyon: İndüksiyon sonrası balon-maske ventilasyonda aşırı hızlı sıkma (iyatrojenik hipokapni + mide şişmesi!) önlenir; ekstübasyonda hipokalsemik laringospazm riskine karşı hiperventilasyon yapılmaz.',
      ],
      inductionAndMaintenance: [
        'Ventilatör Disiplini: Tidal hacim 6–8 mL/kg IBW ve solunum frekansı 10–14/dk ile başlayıp EtCO₂’ye göre titre edilir; TBI/inme/karotis cerrahisinde EtCO₂’nin < 35 mmHg’ye inmesine izin verilmez.',
      ],
      ventilationFluidPosition: [
        'Gebelik & Nörocerrahi Hassasiyeti: Gebede PaCO₂ 30–32 mmHg (ve sol lateral uterus kaydırması!) korunarak fetal oksijenasyon güvence altına alınır; nörocerrahide yalnızca akut cerrahi beyin şişmesi/herniasyonda nöroşirürjiyle koordine kısa süreli PaCO₂ 30–32 mmHg uygulanır.',
      ],
      emergenceAndExtubation: [
        'Apneik Eşik Koruması: Ameliyat kapanışında dakika ventilasyonu kademeli azaltılarak EtCO₂ 38–42 mmHg’ye getirilir; böylece spontan solunum zamanında ve pürüzsüz başlar, ekstübasyon sonrası iCa²⁺/K⁺ dengesi korunur.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU Takipne Triyajı: Postoperatif ani takipne ve düşük EtCO₂ geliştiğinde yalnızca ağrı deyip yüksek doz opioid vermeden önce SpO₂, akciğer sesleri, hemodinami, EKG ve gerekirse AKG (gizli PE, pnömotoraks, kanama, sepsis!) değerlendirilir.',
      ],
      analgesiaStrategy: [
        'Etkin Multimodal Analjezi: Gerçek ağrı kaynaklı hiperventilasyon (özellikle hipokalsemik tiroid/paratiroid veya koroner hastada!) rejyonal blok, parasetamol ve kontrollü analjeziyle hızla yatıştırılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Elektrolit & İskemi Kontrolü: Uzun süreli intraoperatif/YBÜ hiperventilasyonuna maruz kalan hastalarda serum K⁺, iCa²⁺, PO₄³⁻ ve nörolojik durum kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'respiratory-alkalosis-5-dangers',
      title: 'İyatrojenik Hiperventilasyonun (EtCO₂ < 30 mmHg) 5 Ameliyathane Tehlikesi',
      badge: 'Fizyoloji & Risk',
      tone: 'amber',
      items: [
        '1. Serebral İskemi: Her −1 mmHg PaCO₂ düşüşü serebral kan akımını ~%2–4 azaltır (TBI/inme/karotiste sekonder enfarkt!).',
        '2. Akut Elektrolit Çöküşü: −10 mmHg PaCO₂ → K⁺ ~0,4–0,5 mEq/L düşer (Torsades!); +0,1 pH → iCa²⁺ ~0,04–0,05 mmol/L düşer (tetani/laringospazm!) ve PO₄³⁻ azalır.',
        '3. ODC Sola Kayması & Koroner Vazospazm: Normal SpO₂’ye rağmen dokuya O₂ bırakılması zorlaşır ve koroner arterlerde spazm tetiklenebilir.',
        '4. Gebede Fetal Hipoksi: PaCO₂ < 25 mmHg uterin arter vazokonstriksiyonu + maternal ODC sola kaymasıyla akut fetal bradikardi ve asidoz yapar (hedef 30–32 mmHg!).',
        '5. Apneik Eşik & Uzamış Ekstübasyon: Kapanışta düşük kalan PaCO₂ solunum merkezini uyaramadığından spontan solunum gecikir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Hiperventilasyon Krizi: Tetani / Laringospazm, Koroner Vazospazm & Gizli PE / Sepsis',
    subtitle:
      'Ağır hipokapniye (pH > 7,55) bağlı akut elektrolit/iskemi komplikasyonu veya akut pulmoner emboli/salisilat maskelenmesi yönetimi',
    triggers: [
      'İntraoperatif yüksek dakika ventilasyonu (PaCO₂ < 25 mmHg) — özellikle sınırda ↓K⁺, ↓iCa²⁺, KAH veya gebelikte',
      'Postoperatif panik/ağrı atağına bağlı ağır hiperventilasyon (tiroidektomi sonrası tetani/laringospazm!)',
      'Akut pulmoner emboli, erken sepsis veya salisilat intoksikasyonunun ilk bulgusu olarak ani takipne/hipokapni',
    ],
    recognition: [
      'Klinik / Monitör: EtCO₂ < 25–28 mmHg, pH > 7,55, perioral parestezi, karpopedal tetani, laringospazm, ST değişikliği (koroner vazospazm), QTc uzaması/Torsades, gebede fetal bradikardi',
      'Organik Acil Alarmı: Ani hipoksemi (SpO₂ ↓), yüksek A–a gradiyenti, taşikardi, hipotansiyon, sağ kalp yüklenmesi (PE!) veya eşlik eden HAGMA (sepsis/salisilat!)',
    ],
    immediateSteps: [
      '1. İNTRAOPERATİF İYATROJENİK HİPERVENTİLASYONU DERHAL KES: Ventilatör solunum frekansını/dakika ventilasyonunu azaltarak EtCO₂’yi 35–40 mmHg’ye (gebede 30–32 mmHg) getir; gebede ek olarak sol lateral pozisyon + %100 O₂ + fetal kalp hızı kontrolü yap!',
      '2. ORGANİK ACİLİ (PE / PNÖMOTORAKS / SEPSİS / SALİSİLAT) DIŞLA: Spontan takipneli hastada kese kâğıdına ASLA solutma! Önce SpO₂, akciğer sesleri, 12-derivasyon EKG ve AKG (A–a gradiyenti + laktat + AG) kontrol et — PE bulgusu varsa derhal Pulmoner Emboli kriz protokolünü başlat!',
      '3. ELEKTROLİT & İSKEMİ KURTARMASI: Hipokalsemik tetani/laringospazmda 1–2 ampul TR %10 Kalsiyum IV (10 dk), Torsades’te 2 g IV MgSO₄ + KCl, koroner vazospazmda normokapni + nitrogliserin; organik neden dışlanmış ağrı/anksiyete hiperventilasyonunda etkin analjezi ve sakinleştirici yaklaşım uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Anestezi Acilleri: Akut Pulmoner Emboli (PE) Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Akut (−2 HCO₃⁻) vs kronik (−4–5 HCO₃⁻; gebelik PaCO₂ 28–32, siroz) ayrımı ve A–a O₂ gradiyenti değerlendirildi',
    'Açıklanamayan akut takipnede "anksiyete" demeden önce PE, erken sepsis, pnömotoraks, akciğer ödemi ve salisilat dışlandı (kese kâğıdı ✕!)',
    'TBI, inme ve karotis cerrahisinde profilaktik hiperventilasyon yasaklandı (yalnız akut herniasyonda kısa köprü!)',
    'İntraoperatif EtCO₂ erişkinde 35–40 mmHg, gebelikte 30–32 mmHg (PaCO₂ < 25 fetal hipoksi ✕!) bandında korundu',
    'Hipokapni gelişen hastada akut K⁺, iCa²⁺ ve PO₄³⁻ düşüşü kontrol edildi',
    'Ameliyat kapanışında apneik eşik nedeniyle gecikmiş spontan solunumu önlemek için normokapniye kademeli dönüldü',
  ],
  contextualLinks: [
    {
      label: 'Yatak Başı AKG Analizi (Akut vs Kronik Respiratuvar Alkaloz · A–a O₂ Gradiyenti)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Respiratuvar Asidoz (Zıt Ventilasyon Spektrumu · Hiperkapni & EtCO₂ ↑ Algoritması)',
      href: '#arac=comorbidities&sub=respiratory-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Metabolik Asidoz (Salisilat & Sepsiste Mikst HAGMA + Respiratuvar Alkaloz!)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Akut Pulmoner Emboli (PE) Kriz Protokolü (Yüksek A–a Gradiyenti + Ani Hipokapni)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'KİBAS / İntrakraniyal Basınç Krizi (Kısa Köprü Hiperventilasyon Sınırları)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Hiperventilasyon Kaynaklı ↓K⁺ / ↓iCa²⁺ Torsades)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Hipokalemi (Hiperventilasyonla −10 PaCO₂ → −0,4–0,5 mEq/L K⁺ Çöküşü!)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Renal',
    },
    {
      label: 'Hipokalsemi (Hiperventilasyonla +0,1 pH → −0,04–0,05 mmol/L iCa²⁺ & Laringospazm!)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Travmatik Beyin Hasarı — TBI (Profilaktik Hiperventilasyon Yasağı & Sekonder İskemi)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöro',
    },
    {
      label: 'Akut İskemik İnme (Hipokapnik Serebral Vazokonstriksiyon & Penumbra Koruması)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöro',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Kronik Kompanse Respiratuvar Alkaloz Fizyolojisi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
  ],
  references: [
    {
      citation:
        'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury (Brain Trauma Foundation, 4th Ed.). Neurosurgery. 2017;80(1):6–15.',
      type: 'guideline',
      note: 'TBI’da profilaktik ve uzamış hiperventilasyonun (PaCO₂ ≤ 25–30 mmHg) sekonder serebral iskemi nedeniyle kontrendike olması ve yalnızca akut herniasyonda geçici köprü olarak kullanılması.',
    },
    {
      citation:
        'Laffey JG, Kavanagh BP. Hypocapnia. N Engl J Med. 2002;347(1):43–53.',
      type: 'textbook',
      note: 'Hipokapninin serebral/koroner/uteroplasental vazokonstriksiyon, ODC sola kayması, K⁺/iCa²⁺/PO₄³⁻ düşüşü ve organ iskemisi üzerine kapsamlı fizyopatolojik derlemesi.',
    },
    {
      citation:
        'Konstantinides SV, et al. 2019 ESC Guidelines for Acute Pulmonary Embolism & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Pregnancy.',
      type: 'guideline',
      note: 'Akut respiratuvar alkalozda PE/sepsis/salisilat dışlaması, gebelikte fizyolojik PaCO₂ 28–32 mmHg korunması ve ekstübasyon apneik eşik yönetimi.',
    },
  ],
};
