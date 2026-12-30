import { ComorbidityDefinition } from '../../types/comorbidities';

export const ischemicAndCongestiveHepatopathy: ComorbidityDefinition = {
  id: 'ischemic-and-congestive-hepatopathy',
  name: 'Kardiyojenik İskemik Hepatit (“Shock Liver”) & Konjestif Hepatopati (“Nutmeg Liver” · Kardiyak Siroz · Fontan FALD)',
  englishName: 'Cardiogenic Ischemic Hepatitis & Congestive Hepatopathy',
  shortCode: 'İskemik & Konjestif Hepatopati',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Cardiogenic Ischemic Hepatitis',
    'Ischemic Hepatitis',
    'Shock Liver',
    'Hypoxic Hepatitis',
    'İskemik Hepatit',
    'Hipoksik Hepatit',
    'Şok Karaciğeri',
    'Congestive Hepatopathy',
    'Konjestif Hepatopati',
    'Nutmeg Liver',
    'Hindistan Cevizi Karaciğeri',
    'Kardiyak Siroz',
    'Cardiac Cirrhosis',
    'Fontan-Associated Liver Disease',
    'FALD',
    'Kardiyohepatik Sendrom',
  ],
  tags: [
    {
      label: 'Akut İskemik Hepatit (“Shock Liver” · AST/ALT > 1.000 · ALT/LDH < 1,5): Elektif Cerrahi MUTLAK ✕!',
      tone: 'rose',
    },
    {
      label: 'Karaciğer Perfüzyon Basıncı = OAB − CVP! Tedavi Karaciğere Değil, Kalp Debisi (İnotrop) & Dekonjesyona (CVP ↓)!',
      tone: 'amber',
    },
    {
      label: 'Yüksek PEEP & Aşırı Sıvı ✕ (CVP ↑ + RV Ard Yükü ↑ → Venöz Çıkış Kilitlenir!) → Düşük-Orta PEEP & Diürez',
      tone: 'indigo',
    },
    {
      label: 'Varfarin Aşırı Duyarlılığı · Yüksek Ekstraksiyon İlaçlarda Doz ↓ · Etomidat / Sevofluran / Sisatrakuryum',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ESC Heart Failure · AHA Cardiohepatic Syndrome · Stoelting’s 8e · Miller’s 9e',
  summary:
    'Kardiyojenik iskemik hepatit (“shock liver”) ve konjestif hepatopati (“nutmeg liver” / kardiyak siroz), kalp ile karaciğer arasındaki çift yönlü hemodinamik bağımlılığın (hepatik perfüzyon basıncı = OAB − CVP) akut ve kronik uçlarını oluşturur. Perioperatif başarının anahtarı; akut iskemik hepatitte elektif cerrahiyi kesin ertelemek, tedaviyi karaciğerden çok kardiyak debiyi yükseltip CVP’yi düşürmeye odaklamak, yüksek PEEP/aşırı sıvı ile sağ ventrikülü kilitlemekten kaçınmak ve varfarin aşırı duyarlılığı ile azalmış hepatik ilaç klirensini yönetmektir.',
  redFlagBanner: {
    title: 'İskemik Hepatit ve Konjestif Hepatopatide 5 Kritik Anestezi Tuzağı',
    message:
      '1) Akut iskemik hepatitte elektif cerrahi yasağı: Kardiyojenik/septik şok veya arrest sonrası 24–48 saatte AST/ALT > 1.000–10.000 Ü/L ve yüksek LDH (ALT/LDH < 1,5) ile gelişen akut iskemik hepatitte hastane mortalitesi altta yatan kardiyak yetersizliğe bağlı %30–50’yi aşar; elektif cerrahi kardiyak debi ve karaciğer fonksiyonu tamamen toparlanana dek kesinlikle ertelenir. 2) “Karaciğeri değil, OAB − CVP’yi tedavi et” ilkesi: İskemik hepatitin çoğunda pasif venöz konjesyon (yüksek CVP) + akut düşük debi (“two-hit” hipotezi) birliktedir; izole karaciğer desteği yerine inotropi (Dobutamin/Milrinon/Levosimendan), OAB desteği (Noradrenalin) ve CVP’yi düşüren dekonjesyon/diürez temeldir. 3) Yüksek PEEP ve aşırı sıvı tuzağı: Konjestif hepatopati (sağ kalp yetmezliği, ağır TY, konstriktif perikardit, PH, Fontan) zemininde aşırı kristalloid yüklemesi veya yüksek PEEP/plato basıncı CVP’yi ve RV ard yükünü yükselterek hepatik venöz drenajı kilitler ve akut şok karaciğerini tetikler. 4) Varfarin aşırı duyarlılığı ve koagülopati: Konjestif hepatopati ve kardiyak siroz hastalarının çoğu AF veya mekanik kapak nedeniyle antikoagülan kullanır; hepatik konjesyon K vitamini faktör sentezini düşürerek beklenenden çok daha yüksek INR (varfarin aşırı duyarlılığı!) ve perioperatif kanama oluşturur. 5) Yüksek hepatik ekstraksiyonlu ilaçların birikimi ve hipoglisemi/laktat: Azalmış hepatik kan akımı nedeniyle Propofol, Lidokain, Morfin ve Fentanil klirensi belirgin düşer; akut iskemik hepatitte ayrıca laktat klirensi çöker ve ani derin hipoglisemi gelişir.',
  },
  cockpitHighlights: [
    {
      label: 'Temel Hemodinamik Denklem',
      value: 'HPP = OAB − CVP',
      detail: 'İskemik hepatit = Düşük OAB/CO + Yüksek CVP (“Two-Hit”)! Önce kalp debisini artır, CVP’yi düşür!',
      tone: 'rose',
    },
    {
      label: 'Shock Liver Tanısı',
      value: 'AST/ALT > 1.000 · ALT/LDH < 1,5',
      detail: '24–48 sa hızlı sıçrama + laktat ↑ + hipoglisemi + ABH! Akut evrede elektif cerrahi MUTLAK ✕ (%30–50+ mortalite)!',
      tone: 'amber',
    },
    {
      label: 'Konjestif / Nutmeg Liver',
      value: 'Sağ KY · Ağır TY · Perikardit · Fontan',
      detail: 'Yüksek PEEP & aşırı sıvı ✕ (CVP ↑ = hepatik tıkanıklık)! Asitte yüksek SAAG + yüksek protein (≥ 2,5 g/dL)!',
      tone: 'indigo',
    },
    {
      label: 'Anestezi & Antikoagülan',
      value: 'Etomidat · Sevofluran · Sisatrak.',
      detail: 'Varfarin aşırı duyarlılığı (ROTEM!) · Yüksek ekstraksiyonlu ilaçlarda doz ↓ · Sık KŞ/laktat/TTE takibi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    '“Two-Hit” Fizyolojisi & Hepatik Perfüzyon Basıncı (HPP = OAB − CVP): Karaciğer kalp debisinin ~%25’ini alır (%75 portal ven, %25 hepatik arter); ancak portal ven düşük basınçlı olduğu için yükselmiş sağ atriyum basıncı (CVP) doğrudan hepatik venlere ve sinüzoidlere yansır. Konjestif hepatopati tek başına pasif venöz staz ve santrilobüler (Zon 3) atrofi/fibrozis (“nutmeg liver” → yıllar içinde kardiyak siroz) oluştururken, bu yüksek CVP zeminine kısa süreli bir hipotansiyon/düşük debi eklendiğinde (two-hit) Zon 3 hepatosit nekrozu patlar ve 24–48 saatte AST/ALT > 1.000–10.000 Ü/L ile akut iskemik hepatit (“shock liver”) gelişir.',
    'Konjestif Hepatopatinin 5 Klasik Kardiyak Nedeni: (1) Biventriküler veya izole sağ kalp yetmezliği (HFrEF/HFpEF), (2) Ağır triküspit yetersizliği (sistolik pulsasyonlu karaciğer!), (3) Konstriktif perikardit / kardiyak tamponad (atlanan tanı — yüksek CVP + asit!), (4) Pulmoner hipertansiyon / kor pulmonale, (5) Erişkin konjenital kalp hastalığında Fontan dolaşımı (FALD — yüksek pasif pulmoner/venöz basınç nedeniyle erişkinlerin neredeyse tamamında fibrozis/kardiyak siroz!).',
    'İskemik Hepatitte Akut Metabolik Çöküş & Kardiyorenal Eşlik: Şiddetli iskemik hepatitte hepatik laktat klirensi (Cori döngüsü) bozulur, glikojen depoları boşaldığından ağır hipoglisemi gelişir, pıhtılaşma faktörleri hızla düşer (INR ↑) ve olguların > %60’ında eşzamanlı akut böbrek hasarı (kardiyorenal sendrom) görülür. İskemik hepatitin karakteristik laboratuvar imzası çok hızlı yükselen LDH (ALT/LDH oranı < 1,5 — viral/toksik hepatitten ayırıcı!) ve hemodinami düzeldiğinde AST/ALT’nin 5–10 gün içinde hızla yarılanmasıdır.',
    'Konjestif Asit & İlaç Farmakokinetiği: Konjestif hepatopatideki asit, portal sirozdan farklı olarak sinüzoidal duvarlar sağlam kaldığı için hem yüksek SAAG (≥ 1,1 g/dL) hem de yüksek total protein (≥ 2,5 g/dL) içerir. Azalmış hepatik kan akımı nedeniyle yüksek hepatik ekstraksiyon oranlı ilaçların (Propofol, Lidokain, Morfin, Fentanil, Verapamil) klirensi belirgin düşerken hepatik konjesyon Varfarin duyarlılığını dramatik artırır.',
  ],
  severityClassification: {
    title: 'Kardiyohepatik Sendromlar: Konjestif Hepatopati vs Akut İskemik Hepatit Risk Sınıflaması',
    rows: [
      {
        stage: 'Hafif-Orta Kronik Konjestif Hepatopati (Kompanse Sağ KY / TY · Kardiyak Siroz Yok)',
        criteria:
          'Hafif ALP/GGT ve indirekt-direkt bilirubin artışı (genellikle < 3 mg/dL), hafif hepatomegali, AST/ALT normal/hafif yüksek, INR stabil.',
        anestheticImplication:
          'Esas risk altta yatan kardiyak patolojidir (sağ KY, TY, PH, perikardit). Preop dekonjesyon (diürez), düşük-orta PEEP, kalp-dostu indüksiyon (Etomidat/yavaş Propofol) ve Varfarin/DOAC köprülemesi uygulanır.',
      },
      {
        stage: 'İleri Konjestif Hepatopati / Kardiyak Siroz / Fontan-FALD',
        criteria:
          'Kronik yüksek CVP (> 12–15 mmHg), konjestif asit (SAAG ≥ 1,1 + protein ≥ 2,5 g/dL), trombositopeni, hipoalbüminemi, Varfarin aşırı duyarlılığı veya Fontan fibrozisi/sirozu.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! Hem sağ kalp/Fontan hemodinamisi (CVP ve PVR dengesi, düşük hava yolu basıncı, erken spontan solunum!) hem de siroz koagülopatisi (ROTEM!) birlikte yönetilir; post-op YBÜ zorunludur.',
      },
      {
        stage: 'Akut Kardiyojenik İskemik Hepatit (“Shock Liver” / Hipoksik Hepatit)',
        criteria:
          'Şok/düşük debi/arrest sonrası 24–48 saatte AST/ALT > 20× (> 1.000–10.000 Ü/L), ALT/LDH < 1,5, hızla uzayan INR, laktik asidoz, hipoglisemi ve sıklıkla ABH.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR (%30–50+ mortalite!). Yalnızca hayat kurtarıcı kardiyak/cerrahi acilde (örn. tamponad drenajı, mekanik destek, iskemik bağırsak): inotrop + Noradrenalin + düşük CVP + sık KŞ/ROTEM + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut İskemik Hepatitte (“Shock Liver”) Elektif Cerrahiyi Kesin Ertele — Altta Yatan Şoku & Kalbi Düzelt',
      content:
        'AST/ALT > 1.000 Ü/L ve ALT/LDH < 1,5 ile seyreden akut iskemik hepatit karaciğerin primer hastalığı değil, sistemik oksijen sunumu çöküşünün (düşük CO + yüksek CVP) alarm işaretidir. Elektif cerrahi transaminazlar, INR, laktat ve kardiyak debi toparlanana dek kesinlikle ertelenir; acil vakalarda ise tek kurtarıcı yaklaşım altta yatan kardiyak nedeni (tamponad, iskemi, aritmi, ağır kapak/KY) ve hemodinamiyi düzeltmektir.',
    },
    {
      number: 2,
      title: 'Hepatik Perfüzyon Basıncını (HPP = OAB − CVP) Optimize Et: İnotropi + Vazopresör + Dekonjesyon',
      content:
        'Karaciğer perfüzyonunu artırmanın yolu yalnızca OAB’yi yükseltmek değil, eşzamanlı olarak yüksek CVP’yi düşürmektir! Aşırı sıvı bolusları sağ ventrikülü aşırı gerip CVP’yi yükselterek karaciğer perfüzyonunu paradoks biçimde KÖTÜLEŞTİRİR. Preoperatif kontrollü diürez (CVP azaltma), intraoperatif TTE/TEE kılavuzluğunda hedefe yönelik sıvı, erken Noradrenalin (OAB ≥ 65–70 mmHg) ve düşük debide inotropi (Dobutamin, Milrinon, Levosimendan) esastır.',
    },
    {
      number: 3,
      title: 'Ventilasyon Tuzağı: Yüksek PEEP & Yüksek Plato Basıncından Kaçın (RV & Venöz Çıkış Koruması!)',
      content:
        'Yüksek intratorasik basınç (PEEP > 10–12 cmH₂O, yüksek plato basıncı, hipoksi/hiperkapni/asidoza bağlı PVR artışı) sağ ventrikül ard yükünü yükseltip hepatik venöz dönüşü bloke eder — özellikle konstriktif perikardit, ağır TY, sağ KY ve Fontan (FALD) hastalarında akut hemodinamik çöküş ve iskemik hepatit tetikler! Düşük-orta PEEP (5–8 cmH₂O), akciğer koruyucu düşük plato basıncı ve mümkün olan en erken güvenli ekstübasyon hedeflenir.',
    },
    {
      number: 4,
      title: 'Yüksek Ekstraksiyonlu İlaçlarda Doz Azaltımı & Kalp-Karaciğer Dostu Anestezi Seçimi',
      content:
        'Düşük kardiyak debi ve azalmış hepatik kan akımı nedeniyle Propofol, Lidokain, Morfin ve Fentanil klirensi belirgin azalır; yüksek bolus Propofol hem şiddetli miyokard depresyonu/vazopleji hem de uzun etki yapar. Hemodinamik stabilite için Etomidat (veya çok yavaş düşük doz titre Propofol + eşzamanlı Noradrenalin) + Sevofluran/Desfluran + Remifentanil + Hoffman eliminasyonlu Sisatrakuryum tercih edilir.',
    },
    {
      number: 5,
      title: 'Varfarin Aşırı Duyarlılığı, Ayırıcı Tanı (Parasetamol / Viral) & Hipoglisemi / Laktat İzlemi',
      content:
        'Konjestif hepatopati/kardiyak sirozda Varfarin klirensi ve K vitamini faktör sentezi azaldığından beklenmedik yüksek INR ve kanama riski sıktır → preoperatif INR, ROTEM/TEG ve kardiyolojiyle titiz antikoagülan köprülemesi gerekir. AST/ALT > 1.000 görüldüğünde iskemik hepatit yanında Parasetamol toksisitesi ve akut viral hepatit mutlaka dışlanır (şüphede erken IV NAC güvenli!); akut iskemik hepatitte 1–2 saatlik KŞ ve laktat izlemi şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hepatik Perfüzyon Basıncı (HPP = OAB − CVP) & Kardiyak Debi',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · CVP Mümkün Olduğunca Düşük (< 10–12 mmHg) · CI ≥ 2,2 L/dk/m²',
      rationale: 'Yüksek CVP + düşük OAB (“two-hit”) doğrudan Zon 3 hepatosit nekrozunu (shock liver) tetikler.',
    },
    {
      parameter: 'Sağ Ventrikül Ard Yükü & İntratorasik Basınç',
      direction: 'down',
      target: 'PEEP 5–8 cmH₂O · Plato < 25–28 cmH₂O · PaCO₂ 35–40 mmHg · SpO₂ ≥ %94 · pH 7,35–7,45',
      rationale: 'Yüksek PEEP, hipoksi, hiperkapni ve asidoz PVR ve CVP’yi artırarak sağ kalp ve hepatik venöz çıkışı kilitler.',
    },
    {
      parameter: 'Metabolik & Renal Koruma (Laktat · Glisemi · Kardiyorenal)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (Hipoglisemi ✕!) · İdrar ≥ 0,5 mL/kg/saat · Seri Laktat Trendi',
      rationale: 'İskemik hepatitte glukoneogenez ve laktat klirensi bozulur; olguların > %60’ında kardiyorenal ABH eşlik eder.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Yüksek Bolus Propofol & Aşırı Kristalloid Sıvı Yüklemesi',
        detail: 'Hem miyokard depresyonu/OAB çöküşü hem de RV aşırı gerilmesi/CVP yükselişiyle hepatik perfüzyon basıncını (OAB − CVP) anında çökertir.',
        alternative: 'Etomidat (veya düşük doz yavaş titre Propofol + eşzamanlı Noradrenalin) + TTE/TEE kılavuzlu kısıtlı sıvı + inotropi',
      },
      {
        agent: 'NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen)',
        detail: 'Kardiyorenal sendrom, sıvı retansiyonu, sağ kalp yetmezliği dekompansasyonu ve kardiyak sirozda ABH/kanama tetikler.',
        alternative: 'Kısa süreli düşük doz Parasetamol (akut iskemik hepatitte ✕ — yalnızca kompanse konjestif olguda ≤ 2 g/gün!) + USG blok + Remifentanil/titre Fentanil',
      },
      {
        agent: 'Akut İskemik Hepatitte Parasetamol & Yüksek Hepatik Ekstraksiyonlu İlaçların Yüksek Dozları',
        detail: 'Zon 3 nekrozu varken Parasetamol hepatotoksisiteyi derinleştirir; Lidokain/Morfin/Midazolam hızla toksik düzeylere birikir.',
        alternative: 'Remifentanil, Sisatrakuryum ve organ bağımsız / titre ajanlar',
      },
    ],
    caution: [
      {
        agent: 'Varfarin & DOAC Antikoagülanlar (AF / Mekanik Kapak / Fontan)',
        detail: 'Hepatik konjesyon Varfarin aşırı duyarlılığına ve DOAC (özellikle Rivaroksaban/Apiksaban Child-Pugh B–C!) birikimine yol açar.',
        alternative: 'Preop INR + ROTEM/TEG; mekanik kapakta kardiyolojiyle IV UFH köprülemesi; acil kanamada 4-Faktör PCC',
      },
      {
        agent: 'Yüksek PEEP (> 10 cmH₂O) & Laparoskopide Yüksek Pnömoperitonyum Basıncı (> 12 mmHg)',
        detail: 'İntratorasik ve intraabdominal basınç artışı IVC/hepatik ven dönüşünü azaltarak kardiyak debiyi düşürür ve şok karaciğerini alevlendirir.',
        alternative: 'Düşük-orta PEEP (5–8 cmH₂O) ve laparoskopide mümkün olan en düşük insuflasyon basıncı (8–10 mmHg)',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat (veya Yavaş Titre Propofol) + Sevofluran/Desfluran + Remifentanil + Sisatrakuryum',
        detail: 'Kardiyak debiyi ve hepatik arteriyel tampon yanıtını en iyi koruyan, hepatik klirens düşüşünden etkilenmeyen rejimdir.',
      },
      {
        agent: 'Noradrenalin (± Vazopressin) + İnotropi (Dobutamin / Milrinon / Levosimendan) + Pre-Op Dekonjesyon (Furosemid)',
        detail: 'OAB’yi korurken CVP’yi ve PVR’yi düşürerek hepatik perfüzyon basıncını (OAB − CVP) doğrudan iyileştirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalp Yetmezliği Diüretikleri (Furosemid, Torasemid, Spironolakton)',
        action: 'individualize',
        actionLabel: 'DEKONJESYON OPTİMİZASYONU (K⁺ / KREATİNİN KONTROLÜYLE)',
        timing: 'Preoperatif belirgin konjesyon/asit varsa optimize edilir; ameliyat sabahı aşırı hipovolemi yoksa bireyselleştirilir',
        rationale: 'CVP’nin düşürülmesi hepatik venöz konjesyonu ve kardiyorenal basıncı azaltır.',
      },
      {
        drugClass: 'Varfarin / DOAC (AF · Mekanik Kapak · Fontan Tromboprofilaksisi)',
        action: 'individualize',
        actionLabel: 'KARDİYOLOJİYLE KÖPRÜLEME & YAKIN INR / KARACİĞER KONTROLÜ',
        timing: 'Yüksek tromboz riskinde (mekanik kapak, Fontan) UFH köprülemesi; DOAC kesim süresi eGFR ve Child-Pugh’a göre uzatılır',
        rationale: 'Hem katastrofik kapak/Fontan trombozunu hem de konjestif koagülopati kanamasını dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Kardiyojenik İskemik Hepatit (“Shock Liver” · AST/ALT > 1.000 · Laktat ↑ · Aktif Dekompanse Kalp Yetmezliği / Kardiyojenik Şok)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — Kardiyoloji / YBÜ Hemodinamik Stabilizasyon & Dekonjesyon',
      detail: 'Akut iskemik hepatitte hastane mortalitesi %30–50+ olup elektif cerrahi stresi ölümcül kardiyojenik ve hepatik çöküş yaratır.',
    },
    {
      condition: 'Optimize Konjestif Hepatopati (Kontrollü CVP/Dekonjesyon · Stabil Sağ/Sol KY · Hemostaz & Antikoagülan Planlı)',
      decision: 'proceed',
      decisionLabel: 'Kardiyak Anestezi İlkeleri, OAB − CVP Koruması ve Düşük PEEP ile Devam',
      detail: 'Preoperatif kardiyoloji/hepatoloji optimizasyonu ve postoperatif HDU/YBÜ izlemiyle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Altta yatan kardiyak tanı (HFrEF/HFpEF, ağır TY, konstriktif perikardit, PH, kor pulmonale, Fontan/ACHD!), juguler venöz dolgunluk, hepatojuguler reflü, asit/ödem, ortopne, son şok/hipotansiyon atağı ve antikoagülan kullanımı belgelenir.',
      ],
      diagnosticsAndLabs: [
        'AST, ALT, LDH (ALT/LDH < 1,5 iskemik hepatit imzası!), ALP, GGT, bilirubin, albümin, PT/INR, aPTT, tam kan, kreatinin/eGFR (kardiyorenal sendrom!), BNP/NT-proBNP, laktat, KŞ, 12-derivasyon EKG ve mutlaka güncel TTE (LVEF, RV fonksiyonu, TY şiddeti, IVC/CVP, RVSP, perikard!).',
      ],
      optimizationAndConsults: [
        'Kardiyoloji + hepatoloji ortak optimizasyonu (diürez ile CVP azaltma, ritim kontrolü, antikoagülan köprülemesi); akut iskemik hepatitte Parasetamol düzeyi ve viral seroloji dışlaması; post-op YBÜ yatağı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinamiyi koruyan Etomidat (veya yavaş titre Propofol + erken Noradrenalin) + Sevofluran/Desfluran + Remifentanil + Sisatrakuryum. Nöraksiyel blok yüksek CVP/düşük debi ve antikoagülan/koagülopati nedeniyle genellikle uygun değildir (yüzeyel USG bloklar koagülasyon uygunsa düşünülebilir).',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi invaziv arter hattı (seri AKG, laktat, KŞ!), majör vakada/ağır konjesyonda SVK (CVP trendi — OAB − CVP hesabı! + inotrop/vazopresör infüzyonu!) ve mümkünse intraoperatif TEE / yatak başı TTE, 5-derivasyon EKG, kantitatif TOF, çekirdek ısı ve saatlik idrar.',
      ],
      inductionAndMaintenance: [
        'Hipotansiyon ve bradikardi/taşikardiye sıfır tolerans! OAB ≥ 65–70 mmHg (Noradrenalin ± Vazopressin) + düşük debide Dobutamin/Milrinon/Levosimendan; akut iskemik hepatit zemini varsa saatlik KŞ (hipoglisemi!) ve ROTEM takibi.',
      ],
      ventilationFluidPosition: [
        'Düşük-orta PEEP (5–8 cmH₂O), düşük plato basıncı, kesin normokapni ve oksijenlenme (PVR artışı = RV yetmezliği!); aşırı kristalloidden kaçınarak TEE/CVP kılavuzluğunda kısıtlı sıvı yönetimi.',
      ],
      emergenceAndExtubation: [
        'Ağır konjestif hepatopati/Fontan hastasında spontan solunuma erken dönüş intratorasik basıncı düşürerek venöz dönüşü ve hepatik drenajı iyileştirir (ancak hemodinami stabil, TOF ≥ 0,95 ve normotermik olmalıdır!). Akut iskemik hepatit acil vakaları entübe YBÜ’ye transfer edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'HDU/YBÜ’de sürekli arter basıncı, CVP, saatlik idrar, seri AST/ALT/LDH, laktat, INR, KŞ ve kardiyak debi izlemi (konjestif hastada postoperatif 24–48. saatte sıvı mobilizasyonu akut sağ/sol KY dekompansasyonu ve şok karaciğeri tetikleyebilir!).',
      ],
      analgesiaStrategy: [
        'NSAİİ ✕! Akut iskemik hepatitte Parasetamol ✕! USG yüzeyel blok + dikkatli titre kısa etkili opioid (Remifentanil/küçük Fentanil) tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif sıvı dengesi nötr/hafif negatif (diürezle CVP kontrolü!) tutulur; kardiyolojiyle antikoagülanlar zamanında yeniden başlanır ve kardiyorenal sendrom/sepsis erken tanınır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ischemic-vs-congestive-differential',
      title: 'Hızlı Ayırıcı Tanı: İskemik Hepatit (“Shock Liver”) vs Konjestif Hepatopati vs Parasetamol / Viral Hepatit',
      badge: 'Ayırıcı Tanı',
      tone: 'indigo',
      items: [
        'Kardiyojenik İskemik Hepatit (“Shock Liver”): Şok/hipotansiyon/arrest sonrası 24–48 saatte AST/ALT > 1.000–10.000 Ü/L, çok yüksek LDH (ALT/LDH < 1,5!), hızlı kreatinin ve laktat artışı; altta yatan hemodinami düzelince transaminazlar 5–10 günde dramatik düşer. Şüpheli/belirsiz olgularda Parasetamol düzeyi ve viral panel mutlaka istenir (Parasetamol dışlanana dek IV NAC vermek güvenlidir!).',
        'Konjestif Hepatopati (“Nutmeg Liver” / Kardiyak Siroz): Kronik yüksek CVP (sağ KY, ağır TY, konstriktif perikardit, PH, Fontan); hafif-orta ALP/GGT/bilirubin artışı, hepatomegali, yüksek proteinli konjestif asit (SAAG ≥ 1,1 + protein ≥ 2,5 g/dL) ve Varfarin aşırı duyarlılığı.',
        'Fontan-Associated Liver Disease (FALD): Tek ventrikül tamiri (Fontan) sonrası pasif pulmoner akım sürekli yüksek CVP (12–16 mmHg) yarattığından erişkin Fontan hastalarında ileri karaciğer fibrozisi/kardiyak siroz ve HCC neredeyse evrenseldir; pozitif basınçlı ventilasyon Fontan akımını doğrudan azalttığı için düşük hava yolu basıncı, yeterli önyük ama sıfır PVR artışı ve erken spontan solunum/ekstübasyon hayatidir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Sağ Kalp Çöküşü + Akut İskemik Hepatit (“Shock Liver”) & Kardiyorenal Kriz',
    subtitle: 'İlk 60 Saniyede HPP (OAB − CVP) Kurtarma, PVR Düşürme ve İnotropik Destek',
    triggers: [
      'Aşırı sıvı yüklemesi, yüksek PEEP veya hipoksi/hiperkapniyle sağ ventrikül dilatasyonu ve ani CVP fırlaması',
      'İndüksiyon hipotansiyonu, aritmi (hızlı AF) veya tamponad/konstriksiyonla kardiyak debi çöküşü',
    ],
    recognition: [
      'Yükselen CVP (> 15–20 mmHg), düşen OAB (< 60 mmHg), daralan HPP (OAB − CVP < 45–50 mmHg), düşen EtCO₂, yükselen laktat, oligüri ve TEE/POCUS’ta dilate RV / düşük LVEF / dolu sabit IVC.',
      '24 saat içinde hızla > 1.000 Ü/L’ye fırlayan AST/ALT + LDH, uzayan INR ve derin hipoglisemi (< 70 mg/dL).',
    ],
    immediateSteps: [
      '1. SIVIYI DURDUR & VENTİLASYONU RAHATLAT: Aşırı sıvı infüzyonunu derhal kes; PEEP’i düşür (5 cmH₂O), %100 O₂ + normokapni + asidoz düzeltmesiyle PVR’yi indir (yüksek plato basıncını ortadan kaldır!).',
      '2. OAB’Yİ VE KALP DEBİSİNİ KURTAR (HPP = OAB − CVP): Noradrenalin (± Vazopressin — PVR’yi artırmaz!) ile OAB ≥ 65–70 mmHg sağla; TEE/TTE’de düşük kontraktilite varsa erken inotropi (Dobutamin, Milrinon veya Adrenalin) ekle; hızlı AF varsa acil kardiyoversiyon uygula!',
      '3. METABOLİK & ORGAN KURTARMA: Saatlik KŞ (hipoglisemide derhal IV Dekstroz!), laktat ve ROTEM izle; oligürik konjesyonda IV Furosemid (veya dirençli şokta YBÜ’de CRRT ile ultrafiltrasyon) ve gerekirse mekanik dolaşım desteği (IABP/Impella/VA-ECMO) için kardiyoloji/KVC’yi aktive et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=right-heart-failure',
    portalEmergencyLabel: 'Sağ Kalp Yetmezliği & RV Kriz Yönetimine Geç',
  },
  quickChecklist: [
    'Akut iskemik hepatit (“shock liver”: AST/ALT > 1.000, ALT/LDH < 1,5) dışlandı; akut evrede elektif cerrahi ertelendi',
    'Güncel TTE (LVEF, RV, TY, CVP/IVC, perikard, PH/Fontan) görüldü; preoperatif dekonjesyon (diürez) ve Varfarin/DOAC köprülemesi planlandı',
    'İnvaziv arter (ve majör vakada SVK/TEE) ile HPP = OAB − CVP hedefi, düşük-orta PEEP (5–8 cmH₂O) ve kısıtlı sıvı rejimi hazırlandı',
    'Etomidat (veya yavaş titre Propofol) + Sevofluran/Desfluran + Remifentanil + Sisatrakuryum + Noradrenalin/inotrop seçildi; NSAİİ dışlandı',
    'Postoperatif HDU/YBÜ’de sıvı mobilizasyonu (CVP!), seri AST/ALT/laktat/INR, KŞ (hipoglisemi!) ve kardiyorenal takip ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Sağ Kalp Yetmezliği (RV Preload/Afterload & CVP Yönetimi)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Konstriktif Perikardit (Atlanan Konjestif Hepatopati Nedeni!)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Triküspit Yetersizliği (Ağır TY & Sistolik Hepatik Konjesyon)',
      href: '#arac=comorbidities&sub=tricuspid-regurgitation',
      badge: 'Kapak',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (Düşük Debi & İnotropik Destek)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Kardiyak Siroz & ROTEM Yönetimi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Noradrenalin Protokolü (HPP = OAB − CVP Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Vazopressin Protokolü (PVR-Nötr Sağ Kalp / Vazopleji Desteği)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Xanthopoulos A, Starling RC, Kitai T, Triposkiadis F. Heart Failure and Liver Disease: Cardiohepatic Interactions. JACC Heart Fail. 2019;7(2):87–97 & Alvarez AM, Mukherjee D. Liver Abnormalities in Cardiac Diseases and Heart Failure. Int J Angiol. 2011;20(3):135–142.',
      type: 'guideline',
      note: 'Two-hit iskemik hepatit fizyolojisi (HPP = OAB − CVP), konjestif hepatopati/kardiyak siroz ve kardiyorenal eşlik.',
    },
    {
      citation:
        'Rychik J, Atz AM, Celermajer DS, et al. Evaluation and Management of the Child and Adult With Fontan Circulation (FALD): A Scientific Statement From the American Heart Association. Circulation. 2019;140:e234–e284.',
      type: 'guideline',
      note: 'Fontan-associated liver disease (FALD), yüksek pasif CVP, düşük hava yolu basıncı ve erken spontan solunum/ekstübasyon ilkeleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Ischemic Hepatitis, Congestive Hepatopathy & Right Heart Failure.',
      type: 'textbook',
      note: 'ALT/LDH < 1,5 ayrımı, yüksek ekstraksiyonlu ilaç klirens azalması, Varfarin aşırı duyarlılığı ve kardiyak anestezi yönetimi.',
    },
  ],
};
