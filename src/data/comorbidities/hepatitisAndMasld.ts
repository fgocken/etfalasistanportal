import { ComorbidityDefinition } from '../../types/comorbidities';

export const hepatitisAndMasld: ComorbidityDefinition = {
  id: 'hepatitis-and-masld',
  name: 'Viral Hepatitler (HBV/HCV/HAV), Otoimmün Hepatit (AIH) & MASLD / MASH (Akut Hepatitte Erteleme · İmmünosüpresyon · Biyogüvenlik)',
  englishName: 'Viral Hepatitis, Autoimmune Hepatitis & MASLD/MASH',
  shortCode: 'Viral · AIH · MASLD',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['endokrin_metabolik', 'romatolojik_immunolojik'],
  aliases: [
    'Viral Hepatitis',
    'Viral Hepatit',
    'Hepatit B',
    'HBV',
    'Hepatit C',
    'HCV',
    'Hepatit A',
    'HAV',
    'Otoimmün Hepatit',
    'Autoimmune Hepatitis',
    'AIH',
    'MASLD',
    'MASH',
    'NAFLD',
    'NASH',
    'Metabolic Dysfunction-Associated Steatotic Liver Disease',
    'Karaciğer Yağlanması',
    'Kriyoglobülinemi',
    'HBV Reaktivasyonu',
  ],
  tags: [
    {
      label: 'AKUT Viral / Otoimmün Hepatit (AST/ALT > 5–10× · Sarılık): Elektif Cerrahi MUTLAK ✕ (1–3 Ay Ertele!)',
      tone: 'rose',
    },
    {
      label: 'HBV Antiviralleri (Tenofovir/Entekavir) & AIH Steroid/Azatioprin KESİLMEZ! (Stres Doz Hidrokortizon!)',
      tone: 'amber',
    },
    {
      label: 'MASLD / MASH: Gizli Fibrozis (FIB-4!) + Kardiyovasküler Risk (KAH/HFpEF) · Statin GÜVENLİ & DEVAM!',
      tone: 'indigo',
    },
    {
      label: 'HCV Kriyoglobülinemi (Sıkı Normotermi!) · Biyogüvenlik (Çift Eldiven / PEP) · Sevofluran / Sisatrakuryum',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'AASLD / EASL 2023–2024 MASLD · Viral & Autoimmune Hepatitis · Stoelting’s 8e',
  summary:
    'Akut viral veya otoimmün hepatit, genel anestezi ve cerrahi stres altında fulminan karaciğer yetmezliği riski nedeniyle elektif cerrahi için kesin erteleme nedenidir; buna karşılık kompanse kronik HBV/HCV, stabil otoimmün hepatit (AIH) ve MASLD/MASH uygun fibrozis taramasıyla güvenle yönetilebilir. Perioperatif başarının temel direkleri gizli sirozu (FIB-4 / trombosit / elastografi) atlamamak, HBV antiviralleri ile AIH immünosüpresyonunu (stres doz steroidle!) kesmemek, MASLD’de kardiyometabolik/steatotik rezeksiyon riskini yönetmek ve kesici-delici biyogüvenliğini eksiksiz uygulamaktır.',
  redFlagBanner: {
    title: 'Viral Hepatit, Otoimmün Hepatit ve MASLD/MASH’te 5 Kritik Anestezi Tuzağı',
    message:
      '1) Akut hepatitte elektif cerrahi yasağı: Akut viral (HAV, HBV, HCV, HEV) veya akut otoimmün hepatit atağında (AST/ALT > 5–10× üst sınır, sarılık, uzamış INR) elektif cerrahi %10–50’ye varan akut karaciğer yetmezliği ve perioperatif mortalite riski taşır; transaminazlar ve sentez fonksiyonu normalize/stabil olana dek (1–3 ay) kesinlikle ertelenir. 2) Kronik HBV antiviralinin kesilmesi ve immünosüpresif reaktivasyon: Tenofovir veya Entekavir kullanan kronik HBV hastasında ilacın perioperatif kesilmesi ya da HBsAg(+)/anti-HBc(+) hastaya profilaksisiz yüksek doz steroid/immünosüpresyon verilmesi ölümcül HBV reaktivasyonunu tetikleyebilir; antiviral tedavi ameliyat sabahı kesinlikle sürdürülür. 3) Otoimmün hepatitte (AIH) HPA aks süpresyonu ve relaps: Kronik Prednizolon/Budesonid ve Azatioprin/MMF tedavisi kesilmez; ≥ 5 mg/gün Prednizolon ≥ 3 hafta kullananlarda perioperatif stres doz IV Hidrokortizon verilmezse refrakter adrenal kriz gelişir. 4) MASLD/MASH’te gizli siroz, kardiyovasküler olay ve statin miti: MASLD hastalarının birincil perioperatif ölüm nedeni karaciğerden çok sessiz KAH ve HFpEF’tir; FIB-4 > 2,67 veya trombosit < 150.000 varsa gizli siroz dışlanmalı, hafif transaminaz yüksekliği nedeniyle statinler ASLA kesilmemelidir. 5) HCV kriyoglobülinemisi ve biyogüvenlik: HCV ilişkili mikst kriyoglobülinemide soğuk maruziyeti mikrovasküler tromboz/vaskülit tetikler (sıkı normotermi ≥ 36,5 °C + ısıtılmış sıvı!); tüm HBV/HCV vakalarında çift eldiven, göz koruması, iğnesiz sistem ve yaralanma sonrası acil PEP (HBIG/aşı) protokolü esastır.',
  },
  cockpitHighlights: [
    {
      label: 'Akut Hepatit Kuralı',
      value: 'Akut Atak → ELEKTİF ✕',
      detail: 'AST/ALT > 5–10× + sarılık/INR ↑ → 1–3 ay ertele! Kronik kompanse HBV/HCV/MASLD’de önce FIB-4/siroz tara!',
      tone: 'rose',
    },
    {
      label: 'HBV & AIH İlaçları',
      value: 'Antiviral & İmmünosüpresif DEVAM',
      detail: 'Tenofovir/Entekavir kesilirse HBV reaktivasyonu! AIH steroidinde (≥ 5 mg ≥ 3 hf) stres doz IV Hidrokortizon!',
      tone: 'amber',
    },
    {
      label: 'MASLD / MASH Odağı',
      value: 'KAH / HFpEF · Statin DEVAM!',
      detail: 'En sık mortalite KVS olayları! Karaciğer rezeksiyonunda ağır steatoz iskemi-reperfüzyon ve PHLF riskini artırır!',
      tone: 'indigo',
    },
    {
      label: 'Kriyoglobülinemi & Güvenlik',
      value: 'Normotermi ≥ 36,5 °C · PEP',
      detail: 'HCV kriyoglobülinemide soğuk = tromboz! Çift eldiven, göz koruması, Sevofluran/Desfluran + Sisatrakuryum!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut vs Kronik Hepatit Fizyolojik Sınırı: Akut hepatitte yaygın hepatosellüler nekroz ve aktif enflamasyon nedeniyle karaciğerin fonksiyonel rezervi tükenmiştir; anestezi ve pnömoperitonyum/hipotansiyon kaynaklı %20–30 hepatik kan akımı azalması bile fulminan yetmezliğe (ALF) yol açar. Kompanse kronik hepatitte (siroz yok, INR ve albümin normal) hepatik rezerv genellikle korunmuştur, ancak altta yatan ileri fibrozis/sessiz siroz mutlaka FIB-4 skoru, trombosit sayısı ve gerekirse elastografiyle taranmalıdır.',
    'HBV / HCV Ekstrahepatik Tutulumları & Reaktivasyon: Kronik HCV, tip II/III esansiyel mikst kriyoglobülinemi (soğukta immün kompleks çökmesi → kutanöz vaskülit, periferik nöropati, membranoproliferatif glomerülonefrit ve mikrovasküler tromboz) yapabilir. Kronik HBV ise poliarteritis nodosa (PAN), glomerülonefrit ve immünosüpresyon (yüksek doz steroid, rituksimab, kemoterapi) ya da antiviral kesilmesiyle ağır viral reaktivasyon riski taşır.',
    'Otoimmün Hepatit (AIH) & Çoklu Otoimmünite: AIH, kronik kortikosteroid (Prednizolon/Budesonid) ve immünomodülatör (Azatioprin, MMF, Takrolimus) ile remisyonda tutulan kronik hepatittir; hastaların %20–40’ında otoimmün tiroidit, Tip 1 DM, romatoid artrit, SLE, Sjögren veya çölyak hastalığı eşlik eder. Azatioprin miyelosüpresyon (lökopeni/trombositopeni) ve pankreatit yapabilir.',
    'MASLD / MASH (Metabolik Disfonksiyon İlişkili Steatotik Karaciğer Hastalığı): Obezite, insülin direnci, Tip 2 DM ve metabolik sendromun karaciğer yansımasıdır. Basit steatozdan MASH (steatohepatit) ve siroz/HCC’ye ilerler. Anestezi açısından iki benzersiz özelliği vardır: (1) Kardiyovasküler morbidite (sessiz KAH, HFpEF, AF, ABH) karaciğer komplikasyonlarından daha baskındır; (2) Majör hepatektomi/nakilde > %30 makroveziküler steatoz iskemi-reperfüzyon hasarını ve post-hepatektomi karaciğer yetmezliğini (PHLF) dramatik artırır.',
  ],
  severityClassification: {
    title: 'Viral Hepatit, Otoimmün Hepatit ve MASLD/MASH Perioperatif Risk Sınıflaması',
    rows: [
      {
        stage: 'Akut Viral Hepatit (HAV/HBV/HCV/HEV) veya Akut AIH Alevlenmesi',
        criteria:
          'AST/ALT > 5–10× üst sınır, akut sarılık, halsizlik/bulantı, uzamış PT/INR veya yeni tanı tedavi edilmemiş aktif hepatit.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR (%10–50+ akut yetmezlik/mortalite!). Yalnızca hayat kurtarıcı acillerde ALF/siroz korumasıyla, hepatotoksik olmayan ajanlarla ve YBÜ hazırlığıyla ilerlenir.',
      },
      {
        stage: 'Kompanse Kronik HBV / HCV veya Remisyonda AIH (Siroz Yok · FIB-4 < 1,3)',
        criteria:
          'Normal INR, albümin, bilirubin ve trombosit (≥ 150.000/µL); düzenli antiviral veya stabil immünosüpresif tedavi.',
        anestheticImplication:
          'ELEKTİF CERRAHİ GÜVENLİ. HBV antiviralleri ve AIH immünosüpresifleri devam edilir; kronik steroidde stres doz Hidrokortizon, HCV kriyoglobülinemide sıkı normotermi ve biyogüvenlik uygulanır.',
      },
      {
        stage: 'MASLD / MASH (Basit Steatoz vs İleri Fibrozis FIB-4 > 2,67)',
        criteria:
          'Görüntülemede karaciğer yağlanması + ≥ 1 kardiyometabolik kriter (BKİ/bel çevresi, DM, HT, ↑ TG, ↓ HDL); FIB-4 > 2,67 ise ileri fibrozis/MASH riski yüksek.',
        anestheticImplication:
          'KVS/mMetS ve obezite/OSA odağı! Statinler KESİNLİKLE devam edilir; ileri fibroziste (FIB-4 > 2,67) siroz taraması, majör karaciğer rezeksiyonunda ise steatoz derecesi (PHLF riski!) mutlaka değerlendirilir.',
      },
      {
        stage: 'İlerlemiş Fibrozis / Gizli Siroz (HBV · HCV · AIH · MASH Zemini)',
        criteria:
          'Trombosit < 150.000/µL, FIB-4 > 2,67, elastografi > 12–15 kPa, radyolojik nodüler karaciğer/splenomegali veya Child-Pugh B–C.',
        anestheticImplication:
          'YÜKSEK RİSK! Tam Siroz & Portal Hipertansiyon (Child-Pugh · MELD · VOCAL-Penn · ROTEM · NSAİİ/BZD yasağı) protokolüne geçilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut Hepatitte Elektif Cerrahiyi Ertele — Kronik Hepatitte Sessiz Sirozu (FIB-4) Tara',
      content:
        'Akut viral veya otoimmün hepatitte elektif cerrahi transaminazlar ve sentez fonksiyonları (INR, bilirubin) stabilize olana kadar (genellikle 1–3 ay) ertelenir. Kronik HBV, HCV, AIH veya MASLD hastasında ise normal görünen AST/ALT’ye aldanmadan trombosit sayısı, INR, albümin ve FIB-4 skoru (Yaş × AST / [Trombosit × √ALT]) ile gizli siroz mutlaka dışlanır.',
    },
    {
      number: 2,
      title: 'HBV Antiviralleri & AIH İmmünosüpresifleri ASLA Kesilmez (+ Stres Doz Steroid!)',
      content:
        'Kronik HBV hastasında Tenofovir veya Entekavir’in kesilmesi ölümcül viral reaktivasyon ve fulminan hepatit alevlenmesi yapabilir; oral alım yoksa hepatoloji ile geçici planlama yapılır. AIH hastasında Prednizolon, Budesonid, Azatioprin, MMF veya Takrolimus sürdürülür ve kronik steroid (≥ 5 mg/gün Prednizolon ≥ 3 hafta) kullananlarda cerrahi strese uygun IV Hidrokortizon stres dozu verilir.',
    },
    {
      number: 3,
      title: 'MASLD / MASH’te Kardiyovasküler Korumaya Odaklan & Statinleri KESİNLİKLE Sürdür',
      content:
        'MASLD/MASH hastalarında en sık perioperatif komplikasyonlar karaciğer yetmezliği değil, eşlik eden metabolik sendroma bağlı MACE/MINS, HFpEF, ABH, VTE ve obezite/OSA kaynaklı solunum olaylarıdır. Hafif-orta AST/ALT yüksekliği (< 3× üst sınır) statin kontrendikasyonu değildir; statinler MASLD’de hem güvenli hem de kardiyoprotektiftir ve ameliyat sabahı devam edilir.',
    },
    {
      number: 4,
      title: 'Hepatik Kan Akımını Koruyan Güvenli Ajanlar (Sevofluran / Desfluran · Remifentanil · Sisatrakuryum)',
      content:
        'OAB ≥ 65–70 mmHg korunarak hepatik arteriyel hipoperfüzyon önlenir. Sevofluran ve Desfluran (eski Halotan’ın aksine immün hepatit riski neredeyse sıfır ve hepatik kan akımını en iyi koruyan volatiller!), Remifentanil ve Sisatrakuryum (veya RSI’da Rokuronyum + Sugammadeks) güvenlidir. MASLD/obezitede ilaçlar doğru skalerlerle (LBW/IBW/AdjBW) hesaplanır; siroz eşlik etmiyorsa kısa süreli Parasetamol (2–3 g/gün) güvenlidir.',
    },
    {
      number: 5,
      title: 'HCV Kriyoglobülinemisinde Sıkı Normotermi & Tüm Viral Hepatitlerde Biyogüvenlik (PEP)',
      content:
        'HCV pozitif kriyoglobülinemili hastalarda vücut ısısının < 36,0 °C’ye düşmesi damar içi immün kompleks çökmesiyle iskemi ve organ yetmezliği tetikler → aktif ısıtma (≥ 36,5 °C), ısıtılmış IV sıvılar/kan ürünleri ve soğuk turnike/ortamdan kaçınma zorunludur. HBV/HCV vakalarında çift eldiven, göz koruması, iğnesiz valf, tek elle kapak kapatmama kuralı uygulanır; perkütan temasta (HBV bulaş ~%6–30, HCV ~%1,8) derhal iş sağlığı PEP protokolü (HBV aşısız/yanıtsızda HBIG + aşı; HCV’de erken HCV RNA takibi + küratif DAA!) başlatılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hepatik Perfüzyon & Kardiyometabolik İstikrar',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Glukoz 140–180 mg/dL (MASLD/AIH Steroid!) · İdrar ≥ 0,5 mL/kg/saat',
      rationale: 'Hipoperfüzyon akut/kronik hepatitte transaminaz alevlenmesine ve steatotik karaciğerde iskemi-reperfüzyon hasarına yol açar.',
    },
    {
      parameter: 'Sıcaklık Yönetimi (Özellikle HCV Kriyoglobülinemi!)',
      direction: 'stable',
      target: 'Çekirdek Isı ≥ 36,5–37,0 °C · Tüm IV Sıvılar & Kan Ürünleri Isıtılmış',
      rationale: 'Hipotermi HCV kriyoglobülinemide mikrovasküler tromboz/vaskülit tetikler ve koagülasyonu bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Akut Viral / Otoimmün Hepatitte Elektif Cerrahi & Hepatotoksik / İskemik Stres',
        detail: 'Aktif enflamasyon zemininde cerrahi ve anestezi kaynaklı hepatik kan akımı düşüşü fulminan yetmezliğe ilerleyebilir.',
        alternative: 'Elektif cerrahiyi 1–3 ay ertele; acilde OAB ≥ 65–70, Sevofluran/Desfluran + Remifentanil + Sisatrakuryum kullan',
      },
      {
        agent: 'HBV Antiviralinin (Tenofovir/Entekavir) veya AIH İmmünosüpresifinin Ani Kesilmesi',
        detail: 'Ölümcül HBV viral reaktivasyonu veya ağır otoimmün hepatit relapsı/adrenal kriz tetikler.',
        alternative: 'Ameliyat sabahı devam et; kronik AIH steroidinde stres doz IV Hidrokortizon uygula',
      },
      {
        agent: 'HCV Kriyoglobülinemide Soğuk IV Sıvı / Hipotermi & İleri Fibrozis/Sirozda NSAİİ',
        detail: 'Soğuk ortam kriyoglobülin presipitasyonu yapar; ileri fibrozis/siroz ve HCV nefropatisinde NSAİİ akut böbrek hasarı tetikler.',
        alternative: 'Aktif ısıtma (≥ 36,5 °C), ısıtılmış dengeli kristalloid ve renal güvenli multimodal analjezi',
      },
    ],
    caution: [
      {
        agent: 'HBsAg(+) veya Anti-HBc(+) Hastada Yüksek Doz Steroid / İmmünosüpresyon (Deksametazon vs Kronik Steroid)',
        detail: 'Tek doz PONV profilaksisi (4 mg Deksametazon) genelde güvenlidir; ancak uzun süreli/yüksek doz kortikosteroid veya kemoterapi HBV reaktivasyonu tetikleyebilir.',
        alternative: 'Çoklu doz/yüksek doz steroid gerekecekse hepatoloji ile profilaktik Tenofovir/Entekavir planla',
      },
      {
        agent: 'HCV Direkt Etkili Antiviralleri (DAA — Glekaprevir/Pibrentasvir, Sofosbuvir/Velpatasvir) İlaç Etkileşimleri',
        detail: 'Bazı DAA’lar CYP3A4 / P-gp inhibisyonu yaparak Midazolam, Fentanil, Amiodaron (Sofosbuvir + Amiodaron = AĞIR BRADİKARDİ / ARREST!) ve statin düzeylerini yükseltebilir.',
        alternative: 'Sofosbuvir alan hastada Amiodaron KESİNLİKLE kaçınılır; Midazolam/opioid dozları titre edilir (Liverpool HEP etkileşim kontrolü!)',
      },
      {
        agent: 'Azatioprin (AIH Tedavisi) & Kemik İliği / NMB Etkileşimi',
        detail: 'Lökopeni/trombositopeni yapabilir (nöraksiyel öncesi tam kan!) ve teorik olarak non-depolarizan NMB gereksinimini hafifçe değiştirebilir.',
        alternative: 'Preop tam kan ve kantitatif TOF monitörizasyonu',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil + Sisatrakuryum',
        detail: 'Hepatik arteriyel kan akımını korur ve hepatik metabolizmaya yük bindirmez.',
      },
      {
        agent: 'MASLD’de Statin Devamı + Obezite/mMetS Skalerleri (LBW/IBW/AdjBW) + USG Rejyonal Bloklar',
        detail: 'Kardiyometabolik olayları azaltırken güvenli ve hızlı derlenme sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'HBV Antiviralleri (Tenofovir, Entekavir) & HCV DAA Tedavisi',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla alınır; postoperatif ilk fırsatta sürdürülür (Sofosbuvir alıyorsa Amiodaron yasağı işaretlenir!)',
        rationale: 'HBV reaktivasyonunu ve HCV tedavi başarısızlığını önler.',
      },
      {
        drugClass: 'AIH Kortikosteroidleri (Prednizolon / Budesonid) & Azatioprin / MMF',
        action: 'stress_dose',
        actionLabel: 'DEVAM + KRONİK STEROİDDE STRES DOZ IV HİDROKORTİZON',
        timing: '≥ 5 mg/gün Prednizolon ≥ 3 hafta alıyorsa indüksiyonda IV Hidrokortizon 50–100 mg (majör cerrahide 50 mg q6–8h × 24–48 sa)',
        rationale: 'Hem adrenal krizi hem de otoimmün hepatit relapsını önler.',
      },
      {
        drugClass: 'Statinler (MASLD / MASH & Metabolik Sendrom)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Hafif-orta AST/ALT yüksekliğinde (< 3×) statin kesilmez; perioperatif sürdürülür',
        rationale: 'MASLD’de başlıca mortalite nedeni olan perioperatif MACE/MI riskini azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Viral Hepatit (HAV, HBV, HCV, HEV) veya Akut Otoimmün Hepatit Alevlenmesi (AST/ALT > 5–10× · Sarılık · Uzamış INR)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele (1–3 Ay — Biyokimyasal Stabilizasyon & Hepatoloji Onayı)',
      detail: 'Aktif akut hepatitte elektif anestezi ve cerrahi %10–50+ akut karaciğer yetmezliği ve mortalite riski taşır.',
    },
    {
      condition: 'Kompanse Kronik HBV / HCV, Remisyonda AIH veya Kompanse MASLD (Siroz Yok · FIB-4 Düşük)',
      decision: 'proceed',
      decisionLabel: 'Antiviral / İmmünosüpresif / Statin Devamı ve Biyogüvenlikle Güvenle Devam',
      detail: 'Normal hepatik sentez fonksiyonu olan kompanse kronik hastalarda perioperatif risk temel olarak eşlik eden KVS/metabolik faktörlere bağlıdır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hepatit tipi (akut vs kronik!), antiviral/DAA ve immünosüpresif (steroid dozu/süresi, Azatioprin/MMF) rejimi, ekstrahepatik belirtiler (HCV kriyoglobülinemi/Raynaud/nöropati, AIH eşlik eden tiroidit/SLE, MASLD/obezite/OSA/KAH) ve alkol kullanımı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'AST, ALT, ALP, GGT, bilirubin, albümin, PT/INR, tam kan (trombosit — FIB-4 hesabı!), kreatinin/eGFR, açlık KŞ/HbA1c, EKG (MASLD’de KAH/HFpEF, HCV’de DAA etkileşimleri!). İleri fibrozis/siroz şüphesinde elastografi/USG ve TTE eklenir.',
      ],
      optimizationAndConsults: [
        'Akut hepatitte erteleme; HBV/AIH’de ilaç devamı ve stres doz steroid planı; MASLD’de majör karaciğer rezeksiyonu yapılacaksa cerrahi/hepatoloji ile steatoz düzeyi ve kalan karaciğer hacmi (FLR) değerlendirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil + Sisatrakuryum (veya RSI’da Rokuronyum + Sugammadeks). Koagülasyon ve trombosit normalse (Azatioprin miyelosüpresyonu ve gizli siroz dışlandıktan sonra!) USG rejyonal/nöraksiyel bloklar güvenle kullanılabilir.',
      ],
      monitoringAndAccess: [
        'Viral hepatitte biyogüvenlik (çift eldiven, göz koruması, iğnesiz erişim, kesici atık kutusu yakında). HCV kriyoglobülinemide sürekli çekirdek ısı izlemi; MASLD/AIH steroidinde 1–2 saatlik KŞ takibi.',
      ],
      inductionAndMaintenance: [
        'OAB ≥ 65–70 mmHg ile hepatik arteriyel perfüzyonu koru; AIH kronik steroidinde stres doz IV Hidrokortizon uygula; Sofosbuvir kullanan HCV hastasında Amiodaron’dan kesinlikle kaçın!',
      ],
      ventilationFluidPosition: [
        'MASLD/obezitede RAMP pozisyonu ve PROBESE akciğer koruyucu ventilasyon (PBW 6–8 mL/kg); HCV kriyoglobülinemide sıkı normotermi (≥ 36,5 °C) ve ısıtılmış sıvılar.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 ve normotermi doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Kompanse kronik olgularda rutin PACU; majör cerrahi, ileri fibrozis veya AIH yüksek doz steroidde postoperatif KCFT, INR, KŞ ve böbrek fonksiyonu izlenir.',
      ],
      analgesiaStrategy: [
        'Kompanse kronik hepatit/MASLD’de kısa süreli Parasetamol (2–3 g/gün) ve USG rejyonal bloklar güvenlidir; ileri fibrozis/siroz veya HCV/HBV nefropatisi varsa NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'HBV antiviralleri, HCV DAA, AIH immünosüpresifleri ve MASLD statinleri en erken dönemde kesintisiz sürdürülür; postoperatif açıklanamayan sarılık/transaminaz artışında HBV reaktivasyonu, AIH alevlenmesi, ilaç hepatotoksisitesi veya iskemik hepatit dışlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'viral-hep-biosafety-and-pep',
      title: 'Ameliyathanede HBV / HCV Kesici-Delici Yaralanma & Biyogüvenlik Protokolü',
      badge: 'Biyogüvenlik · PEP',
      tone: 'amber',
      items: [
        'Bulaş Riskleri (İçi Boş İğne Batması): HBsAg(+)/HBeAg(+) kaynakta aşısız sağlık çalışanında %22–31 (HBeAg negatifte %1–6); anti-HCV(+) / HCV RNA(+) kaynakta ~%1,8 (HIV’de ~%0,3). HAV ise fekal-oral bulaşır (temas önlemleri!).',
        'İlk 5 Dakika Müdahalesi: Yara derhal bol su ve sabunla yıkanır (sıkma/çamaşır suyu ✕!), mukoza sıçramasında bol serum fizyolojikle irrige edilir; kaynak hastanın ve çalışanın serolojisi (HBsAg, anti-HBs titresi, anti-HCV, anti-HIV) derhal kontrol edilir.',
        'Profilaksi (PEP): Çalışan anti-HBs ≥ 10 mIU/mL ise ek HBV işlemi gerekmez; aşısız veya yanıtsızsa ilk 24 saatte HBIG + HBV aşısı başlatılır. HCV için profilaktik ilaç/aşı yoktur; 4–6. haftada HCV RNA taranır ve serokonversiyon saptanırsa modern DAA tedavisiyle > %95–98 tam kür sağlanır!',
      ],
    },
    {
      id: 'masld-vs-cirrhosis-fib4',
      title: 'MASLD / MASH’te Gizli Siroz Taraması (FIB-4) & Karaciğer Rezeksiyonu (PHLF) Riski',
      badge: 'MASLD · FIB-4',
      tone: 'indigo',
      items: [
        'FIB-4 Skoru = (Yaş × AST) / (Trombosit [10⁹/L] × √ALT): < 1,3 (< 65 yaş; ≥ 65 yaşta < 2,0) ileri fibrozisi yüksek negatif öngörüyle dışlar; > 2,67 ileri fibrozis/sessiz siroz olasılığını gösterir ve tam siroz perioperatif protokolü (elastografi, trombosit, VOCAL-Penn, NSAİİ/BZD yasağı) gerektirir.',
        'Majör Hepatektomi & Donör Güvenliği: > %30 makroveziküler steatozlu MASLD/MASH karaciğeri Pringle manevrası ve iskemi-reperfüzyona çok hassastır; düşük CVP yönetimi (kanamayı azaltır) ile yeterli hepatik arteriyel OAB (≥ 65–70 mmHg) arasındaki hassas denge post-hepatektomi karaciğer yetmezliğini (PHLF) önler.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Hepatit Alevlenmesi / HBV Reaktivasyonu & AIH Adrenal Krizi',
    subtitle: 'İlk 60 Saniyede Adrenal Kurtarma, Perfüzyon Koruması ve ALF Triyajı',
    triggers: [
      'AIH’de kronik steroid kullanan hastaya stres doz Hidrokortizon verilmemesi (refrakter şok!)',
      'Sofosbuvir alan HCV hastasına yanlışlıkla IV Amiodaron verilmesi (ağır sinüs bradikardisi / asistoli!)',
      'Akut/kronik hepatitte derin intraoperatif hipotansiyon veya HBV antiviral kesilmesiyle postoperatif akut karaciğer yetmezliği',
    ],
    recognition: [
      'ADRENAL KRİZ (AIH): Sıvı ve vazopresöre dirençli hipotansiyon, hipoglisemi, hiponatremi/hiperkalemi.',
      'SOFOSBUVİR + AMİODARON ARİTMİSİ: Ani derin sinüs bradikardisi, AV blok veya kardiyak arrest.',
      'AKUT HEPATİK DEKOMPANSASYON: Postoperatif hızla yükselen AST/ALT/bilirubin, INR ≥ 1,5, hipoglisemi ve ensefalopati.',
    ],
    immediateSteps: [
      '1. AIH STEROİD HASTASINDA DİRENÇLİ HİPOTANSİYON İSE: Derhal IV Hidrokortizon 100 mg bolus (+ ardından 50 mg q6h) + dengeli kristalloid + Noradrenalin uygula!',
      '2. SOFOSBUVİR + AMİODARON BRADİKARDİSİ İSE: Amiodaron’u derhal kes, ACLS bradikardi algoritmasını (Atropin, geçici transkütan/transvenöz pacing, İzoproterenol/Adrenalin) başlat!',
      '3. POSTOPERATİF FULMİNAN ALEVLENME / HBV REAKTİVASYONU İSE: Hepatotoksik ilaçları kes, OAB ≥ 65–70 mmHg ve KŞ 110–180 mg/dL koru, acil hepatoloji ile ALF protokolüne (gerekirse IV NAC, HBV için acil Entekavir/Tenofovir ve YBÜ) geç!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=adrenal-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Adrenal Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Akut viral/otoimmün hepatit (AST/ALT > 5–10× · sarılık · INR ↑) dışlandı; kronik olguda FIB-4 ve trombosit ile gizli siroz tarandı',
    'HBV antiviralleri (Tenofovir/Entekavir), HCV DAA (Amiodaron yasağı!), AIH immünosüpresifleri ve MASLD statinleri kesilmeden devam edildi',
    'AIH kronik steroid (≥ 5 mg Prednizolon ≥ 3 hf) için stres doz IV Hidrokortizon hazırlandı',
    'HCV kriyoglobülinemisinde sıkı normotermi (≥ 36,5 °C + ısıtılmış sıvı); tüm viral hepatitlerde çift eldiven/göz koruması ve PEP hazır',
    'Hepatik kan akımını koruyan Sevofluran/Desfluran + Remifentanil + Sisatrakuryum ve OAB ≥ 65–70 mmHg planlandı',
  ],
  contextualLinks: [
    {
      label: 'Obezite & Metabolik Sendrom (MASLD/MASH · Statin · LBW/IBW/AdjBW)',
      href: '#arac=comorbidities&sub=obesity',
      badge: 'Endokrin',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (İleri Fibrozis / Gizli Siroz Yönetimi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Fulminan Hepatit & KİBAS)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Kritik',
    },
    {
      label: 'Adrenal Kriz Protokolü (AIH Kronik Steroid HPA Aks Koruması)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif Stres Doz Şeması)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Rinella ME, Neuschwander-Tetri BA, Siddiqui MS, et al. AASLD Practice Guidance on the clinical assessment and management of nonalcoholic fatty liver disease (MASLD/MASH). Hepatology. 2023;77(5):1797–1835 & EASL-EASD-EASO Clinical Practice Guidelines on MASLD. J Hepatol. 2024.',
      type: 'guideline',
      note: 'FIB-4 fibrozis taraması, MASLD’de statin güvenliği, kardiyometabolik risk hakimiyeti ve steatotik rezeksiyon riski.',
    },
    {
      citation:
        'Mack CL, Adams D, Assis DN, et al. AASLD Practice Guidance on Diagnosis and Management of Autoimmune Hepatitis. Hepatology. 2020 & Terrault NA et al. AASLD Hepatitis B Guidance. Hepatology. 2018.',
      type: 'guideline',
      note: 'AIH immünosüpresyon devamı, HPA aks koruması, HBV antiviral kesilmesinin reaktivasyon riski ve Sofosbuvir-Amiodaron uyarısı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Viral Hepatitis, Autoimmune Hepatitis & Steatotic Liver Disease.',
      type: 'textbook',
      note: 'Akut hepatitte elektif cerrahi erteleme standardı, HCV kriyoglobülinemide normotermi ve ameliyathane biyogüvenlik/PEP ilkeleri.',
    },
  ],
};
