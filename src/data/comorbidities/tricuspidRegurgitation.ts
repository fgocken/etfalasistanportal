import { ComorbidityDefinition } from '../../types/comorbidities';

export const tricuspidRegurgitation: ComorbidityDefinition = {
  id: 'tricuspid-regurgitation',
  name: 'Triküspit Yetmezliği (TY / TR)',
  englishName: 'Tricuspid Regurgitation (TR) — Perioperative Right Ventricular & PVR Management',
  shortCode: 'TY / TR',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'TY',
    'TR',
    'Triküspit Yetmezliği',
    'Triküspit Yetmezlik',
    'Triküspit Regürjitasyonu',
    'Tricuspid Regurgitation',
    'Fonksiyonel TY',
    'Sağ Ventrikül Yetmezliği',
    'Pulmoner Hipertansiyon',
    'TRILUMINATE',
    'T-TEER',
    'TriClip',
    'Dev v Dalgası',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'PVR DÜŞÜK TUT (1. Öncelik!)', tone: 'rose' },
    { label: 'RV Perfüzyonu: OAB − RVEDP', tone: 'amber' },
    { label: 'Aşırı Sıvı = RV Şişmesi + TY ↑', tone: 'sky' },
    { label: '>%90 Sekonder (PHT / Sol Kalp / AF)', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC/EACTS 2021/2025 · ACC/AHA 2020 · ESC/AHA 2022–2024 · TRILUMINATE',
  summary:
    'Triküspit yetmezliği (TY) olgularının >%90’ı sol kalp hastalığı, pulmoner hipertansiyon (PHT) veya kronik atriyal fibrilasyon (AF) zemininde gelişen sekonder (fonksiyonel) TY’dir; primer TY’de endokardit, pacemaker/ICD lead basısı ve karsinoid kalp hastalığı öne çıkar. Perioperatif mortaliteyi belirleyen temel unsur, sağ ventrikülün (RV) basınç/hacim yükü ve PVR’ye aşırı duyarlılığıdır: PVR’deki en küçük artış (hipoksi, hiperkapni, asidoz, N₂O, aşırı PEEP) regürjitan fraksiyonu ve RV dilatasyonunu katlayarak septal kayma ve akut RV yetmezliği ölüm spiralini tetikler.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) PVR’Yİ FIRLATAN HİPOKSİ, HİPERKAPNİ, ASİDOZ, N₂O, HİPOTERMİ VE YÜKSEK PEEP’TEN KESİN KAÇIN — saniyeler içinde akut RV yetmezliği ölüm spiralini başlatır! 2) AŞIRI SIVI YÜKLEMESİ YAPMA — RV aşırı gerildiği anda triküspit anülüsü daha da genişler, TY artar, septum sola kayar (LV doluşu çöker) ve böbrek/karaciğer konjesyonu derinleşir! 3) SİSTEMİK HİPOTANSİYONA İZİN VERME — OAB düştüğünde sağ ventrikül koroner perfüzyonu (OAB − RVEDP) çöker → Noradrenalin veya Vazopressin ile OAB’yi hızla koru! 4) İleri TY’de PAC termodilüsyon kardiyak debi ölçümü YANLIŞ (düşük) okur!',
  },
  cockpitHighlights: [
    {
      label: 'PVR Yönetimi (Mutlak 1. Öncelik!)',
      value: 'PVR DÜŞÜK TUT · N₂O YASAK',
      detail: 'SpO₂ ≥ %95, EtCO₂ 30–35 mmHg, pH normal, normotermi ve düşük-orta PEEP (RV ard yükünü koru)',
      tone: 'rose',
    },
    {
      label: 'RV Koroner Perfüzyonu',
      value: 'OAB ≥ 65–75 mmHg (SVR Koru)',
      detail: 'RV perfüzyonu = OAB − RVEDP; hipotansiyonda 1. basamak: Noradrenalin veya Vazopressin (PVR dostu!)',
      tone: 'amber',
    },
    {
      label: 'Ön Yük & Kalp Hızı',
      value: 'Dar Övolemi · HR 75–90/dk',
      detail: 'Ne aşırı sıvı (anüler dilatasyon → TY ↑!) ne hipovolemi; bradikardi RV doluşunu ve kaçak hacmini artırır',
      tone: 'sky',
    },
    {
      label: 'Etiyoloji & 5-Evre Eko',
      value: 'VC ≥ 7 mm · Hepatik Ven Ters Akım',
      detail: '>%90 sekonder (sol kapak/PHT/AF); Masif (VC ≥ 14) ve Torrential (VC ≥ 21 mm) en yüksek risktir',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Sekonder (Fonksiyonel) TY (>%90) vs Primer TY (<%10): Olguların büyük çoğunluğunda kapak yaprakçıkları yapısal olarak normaldir; sol kalp hastalığı/PHT kaynaklı RV dilatasyonu (ventriküler fonksiyonel TY — V-FTR) veya uzun süreli AF kaynaklı sağ atriyal/anüler genişleme (atriyal fonksiyonel TY — A-FTR) kaçağa yol açar. Primer nedenler arasında enfektif endokardit, pacemaker/ICD lead sıkışması, karsinoid sendrom, romatizmal tutulum ve Ebstein anomalisi bulunur.',
    'PVR Duyarlılığı & “Akut RV Yetmezliği Ölüm Spirali” (Ventriküler İnterdependans): İnce duvarlı sağ ventrikül ard yük (PVR) artışını hiç tolere edemez. Hipoksi/hiperkapni/asidoz/N₂O ile PVR yükseldiğinde TY fraksiyonu artar → RV hızla şişer → interventriküler septum sola itilir (“D-şekilli LV”) → LV doluşu ve sistemik OAB düşer → RV koroner perfüzyon basıncı (OAB − RVEDP) çöker → RV iskemisi ve refrakter şok gelişir.',
    '“TY Daha Fazla TY Doğurur” (Aşırı Sıvı Tuzağı): Aşırı IV sıvı yüklemesi sağ ventrikülü ve triküspit anülüsünü daha fazla gererek kaçağı paradoksal biçimde ağırlaştırır; bu nedenle izole hipovolemi yoksa “sıvı vererek tansiyon yükseltme” refleksi ileri TY’de son derece tehlikelidir.',
    'Kardiyorenal Sendrom & Konjestif Hepatopati: Kronik yüksek santral venöz basınç (CVP) böbrek venöz çıkışını bloke ederek renal perfüzyon basıncını (OAB − CVP) düşürür ve post-op akut böbrek hasarını (ABH) sıklaştırır; eşzamanlı hepatik konjesyon INR uzaması, hipoalbüminemi ve karaciğer fonksiyon bozukluğu oluşturur.',
  ],
  severityClassification: {
    title: '5-Basamaklı Ekokardiyografik TY Evrelemesi (Hahn & Zamorano · ESC/EACTS 2025 · ASE)',
    rows: [
      {
        stage: 'Hafif – Orta TY (Grade 1–2)',
        criteria: 'Vena Contracta < 7 mm · EROA < 0,40 cm² · Regürjitan hacim < 45 mL · Hepatik ven sistolik akımı normal/künt',
        anestheticImplication:
          'İzole ise genellikle iyi tolere edilir; altta yatan sol kalp hastalığı veya pulmoner HT şiddetine göre yönetilir.',
      },
      {
        stage: 'Ciddi TY (Severe — Grade 3)',
        criteria: 'Vena Contracta 7–13 mm · EROA 0,40–0,59 cm² · Regürjitan hacim ≥ 45 mL · Hepatik vende sistolik akım tersine dönmesi',
        anestheticImplication:
          'Belirgin RV hacim yükü ve PVR duyarlılığı! Pre-indüksiyon arteriyel hat, sıkı PVR kontrolü, dar sıvı dengesi ve OAB koruması şarttır.',
      },
      {
        stage: 'Masif (Grade 4) & Torrential (Grade 5) TY',
        criteria: 'Masif: VC 14–20 mm, EROA 0,60–0,79 cm² · Torrential: VC ≥ 21 mm, EROA ≥ 0,80 cm² · Geniş koaptasyon açığı & ileri RV/RA dilatasyonu',
        anestheticImplication:
          'En yüksek perioperatif RV yetmezliği, kardiyorenal ABH ve hepatopati riski! Elektif majör cerrahi öncesi Kalp Takımı / pre-op dekonjesyon ve YBÜ planlaması zorunludur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'PVR’yi Düşük Tutmak Mutlak 1. Önceliktir (Hipoksi, Hiperkapni, Asidoz, N₂O ve Aşırı PEEP Yok!)',
      content:
        'Sağ ventrikül ard yükündeki her artış TY kaçağını doğrudan katlar. Yüksek FiO₂ ile SpO₂ ≥ %95, normokapni/hafif hipokapni (EtCO₂ 30–35 mmHg), normal arteriyel pH, normotermi, derin analjezi ve N₂O’suz anestezi standarttır.',
    },
    {
      number: 2,
      title: 'Aşırı Sıvı Yüklemesinden Kaçın — RV Aşırı Gerilirse TY Artar ve Sol Ventrikül Sıkışır!',
      content:
        'Hipotansif ileri TY hastasında refleks olarak litrelerce sıvı verilmez! RV’nin aşırı gerilmesi triküspit anülüsünü genişleterek kaçağı büyütür ve interventriküler septumu sola itip LV doluşunu bozar. Sıvı yalnızca gerçek hipovolemi kanıtıyla (tercihen TEE eşliğinde 100–200 mL testlerle) verilir.',
    },
    {
      number: 3,
      title: 'RV Koroner Perfüzyonu İçin Sistemik OAB’yi Koru: 1. Basamak Noradrenalin veya Vazopressin',
      content:
        'Kronik basınç/hacim yükü altındaki sağ ventrikül sistemik hipotansiyonda hızla iskemiye girer (RV perfüzyonu = OAB − RVEDP). Noradrenalin (düşük-orta doz) veya pulmoner damarlarda V₁ reseptörü minimal olduğu için PVR’yi artırmadan SVR’yi yükselten VAZOPRESSİN mükemmel vazopressörlerdir; yüksek doz saf Fenilefrin PVR’yi artırabileceğinden dikkatli olunmalıdır.',
    },
    {
      number: 4,
      title: 'Kalp Hızını Normal–Hafif Hızlı (75–90/dk) Tut; Bradikardiden Kaçın',
      content:
        'Belirgin bradikardi diyastol süresini uzatarak RV aşırı hacim yükünü ve anüler dilatasyonu artırır. Öte yandan > 110/dk taşikardi veya kontrolsüz hızlı AF de RV doluşunu ve koroner perfüzyonu bozar — optimal hedef 75–90/dk’dır.',
    },
    {
      number: 5,
      title: 'İleri TY’de PAC Termodilüsyon Debi Yanıltıcıdır; CVP’de Dev “c–v” Dalgalarını Tanı',
      content:
        'Soğuk salin indikatörü kaçak yapan kapaktan sağ atriyuma geri döndüğü için PAC termodilüsyon kalp debisi sistematik olarak yanlış (çoğunlukla düşük) hesaplanır. CVP trasesinde dev “c–v” dalgaları (ventrikülarizasyon) görülür; hemodinamik rehberlikte TEE en güvenilir araçtır.',
    },
    {
      number: 6,
      title: 'Altta Yatan Nedeni (Sol Kapak / PHT / Endokardit / CIED Lead / Karsinoid) Asla Gözden Kaçırma',
      content:
        'Sekonder TY’de yönetim eşlik eden sol kalp hastalığı (MS/MY/Düşük EF) veya PHT protokolüyle bütünleşmelidir. Pacemaker/ICD lead’i veya transkateter klip (T-TEER / TriClip) / biyoprotez varlığında sağ kalp kateterizasyonundan kaçınılmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR — Mutlak 1. Öncelik!)',
      direction: 'down',
      target: 'Mümkün Olduğunca Düşük (SpO₂ ≥ %95 · EtCO₂ 30–35 · pH normal · N₂O yok)',
      rationale:
        'PVR artışı regürjitan fraksiyonu aniden büyütür ve sağ ventrikülün ileri atımını bloke ederek akut RV yetmezliğini başlatır.',
    },
    {
      parameter: 'Ard Yük (SVR / OAB — RV Koroner Perfüzyonu)',
      direction: 'up',
      target: 'OAB ≥ 65–75 mmHg (Bazal OAB’yi koru · Noradrenalin / Vazopressin)',
      rationale:
        'Yüksek RVEDP nedeniyle sağ ventrikül koroner perfüzyonu (OAB − RVEDP) sistemik arteriyel basınca kritik düzeyde bağımlıdır.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı Dengesi)',
      direction: 'avoid_swing',
      target: 'Dar Övolemi (Aşırı yükleme = RV dilatasyonu + TY ↑ + ABH · Açık = Düşük Debi)',
      rationale:
        'RV aşırı gerilmesi anülüsü genişletip kaçağı artırır ve septal kaymayla LV’yi sıkıştırır; yüksek CVP böbrek perfüzyonunu bozar.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: '75 – 90 atım/dk (Bradikardiden ve > 110/dk hızlı AF’den kaçın)',
      rationale:
        'Bradikardi RV diyastolik hacim yükünü artırır; sinüs ritminin veya kontrollü ventrikül yanıtının korunması ileri debiyi destekler.',
    },
    {
      parameter: 'RV Kontraktilitesi',
      direction: 'up',
      target: 'Korunmuş / Gerekirse İnodi̇latör Desteği (Dobutamin / Milrinon + Vazopressör)',
      rationale:
        'İleri TY’de gizli RV sistolik disfonksiyonu sıktır; miyokard depresanlarından kaçınılmalı, dekompansasyonda inotrop erken başlanmalıdır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Diüretikler (Furosemid, Torsemid, Spironolakton)',
        action: 'individualize',
        actionLabel: 'DEKONJESYON DENGESİNE GÖRE',
        timing: 'Pre-op belirgin periferik ödem/asit/juguler dolgunluk varsa elektif cerrahi öncesi optimize et; aşırı kuru hastada sabah dozunu bireyselleştir ve K⁺/kreatinin kontrol et',
        rationale:
          'İleri venöz konjesyon kardiyorenal ABH ve RV aşırı gerilimini artırır; öte yandan aşırı diürez indüksiyon hipotansiyonu yapar.',
      },
      {
        drugClass: 'Pulmoner Vazodilatörler (Sildenafil, Bosentan, Masitentan, Riociguat, Prostasiklinler — PHT varsa!)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; oral alınamıyorsa inhale/IV eşdeğer köprüleme (iNO / inhale iloprost) planla',
        rationale:
          'Pulmoner vazodilatörlerin ani kesilmesi rebound pulmoner hipertansiyon ve ölümcül akut RV yetmezliği tetikler!',
      },
      {
        drugClass: 'Antikoagülanlar (Varfarin / DOAC — Eşlik Eden AF veya Protez Kapak)',
        action: 'individualize',
        actionLabel: 'ASRA 2025 & HEPATOPATİ KONTROLÜ',
        timing: 'Cerrahi kanama riskine göre kesme/köprüleme planla; konjestif hepatopati ve düşük GFR (kardiyorenal sendrom!) nedeniyle DOAC birikimi ve bazal INR uzamasını kontrol et',
        rationale:
          'Kardiyorenal sendromda renal klirensli DOAC’ların (özellikle Dabigatran) eliminasyon süresi uzar.',
      },
    ],
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail: 'Pulmoner vasküler direnci (PVR) artırarak TY kaçağını büyütür ve akut RV yetmezliğini tetikler.',
        alternative: 'O₂ / Medikal Hava karışımı ile düşük-orta MAC Sevofluran veya dengeli TIVA.',
      },
      {
        agent: 'Yüksek PEEP, Yüksek Plato Basıncı ve Permisif Hiperkapni / Hipoksemi',
        detail:
          'Yüksek intrathorasik basınç ve hiperkapnik/hipoksik pulmoner vazokonstriksiyon RV ard yükünü hızla artırarak dekompansasyona yol açar.',
        alternative: 'Düşük tidal volüm (6–8 mL/kg), düşük-orta PEEP (4–6 cmH₂O), normokapni/hafif hipokapni ve SpO₂ ≥ %95.',
      },
      {
        agent: 'Kontrolsüz Bol IV Kristalloid Yüklemesi & Yüksek Doz Saf Fenilefrin',
        detail:
          'Aşırı sıvı RV’yi şişirip anüler TY’yi artırır; yüksek doz Fenilefrin ise pulmoner arteriyollerde α₁-vazokonstriksiyon ile PVR’yi yükseltip RV’yi zorlayabilir.',
        alternative: 'Sıvıyı TEE/nabız basıncı rehberliğinde titre et; vazopressör olarak Noradrenalin veya PVR’yi artırmayan Vazopressin tercih et.',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak vb.)',
        detail:
          'Yüksek CVP nedeniyle zaten renal perfüzyon basıncı (OAB − CVP) azalmış hastalarda post-op akut böbrek hasarı (ABH) ve sıvı retansiyonu riskini ciddi biçimde artırır.',
        alternative: 'Rejyonal analjezi + parasetamol (ileri hepatopatide ≤ 2 g/gün) + titre opioid.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu & Yüksek MAC Volatil Ajanlar (> 1 MAC)',
        detail: 'Hem sistemik SVR’yi düşürerek RV koroner perfüzyonunu bozar hem de yüksek dozda RV kontraktilitesini baskılar; Etomidat veya yavaş titre indüksiyon daha güvenlidir.',
      },
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi',
        detail: 'Ani SVR ve venöz dönüş kaybı RV koroner perfüzyonunu hızla düşürebilir; seçilmiş olgularda periferik blok veya yavaş titre epidural tercih edilir.',
      },
      {
        agent: 'Ketamin (İleri Pulmoner HT / Ağır RV Disfonksiyonu Varlığında)',
        detail: 'Sempatik stimülasyon ve olası PVR artışı nedeniyle ileri PHT zeminindeki sekonder TY’de dikkatli olunmalıdır (Etomidat + opioid daha öngörülebilirdir).',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon: Etomidat + Opioid (Fentanil / Sufentanil / Remifentanil) + Roküronyum / Sisatrakuryum',
        detail: 'RV kontraktilitesini ve sistemik SVR’yi en iyi koruyan indüksiyon stratejisidir.',
      },
      {
        agent: 'Vazopressör: Noradrenalin (düşük–orta doz) ve Vazopressin (0,01–0,04 Ü/dk)',
        detail: 'Vazopressin PVR’yi artırmadan (PVR/SVR oranını düşürerek!) sistemik OAB’yi ve RV koroner perfüzyonunu yükseltir — ileri PHT + TY’de altın değerindedir.',
      },
      {
        agent: 'RV İnotrop & Pulmoner Vazodilatör Desteği: Dobutamin · Milrinon (vazopressör eşliğinde!) · İnhale Nitrik Oksit (iNO) / İnhale İloprost',
        detail: 'İnodi̇latörler ve selektif inhale pulmoner vazodilatörler RV ard yükünü (PVR) düşürüp ileri atımı artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Sağ Kalp Yetmezliği (Refrakter Ödem/Asit, Akut Böbrek/Karaciğer Bozulması) veya Tedavi Edilmemiş Ağır Sol Kapak Hastalığı',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE DEKONJESYON & KALP TAKIMI',
      detail:
        'ESC/EACTS 2021–2025 & ESC 2022: Elektif orta-yüksek riskli cerrahi öncesi agresif diüretik dekonjesyon, ritim/hız optimizasyonu ve eşlik eden ciddi sol kapak/PHT değerlendirmesi yapılmalıdır; dekompanse RV yetmezliği perioperatif mortaliteyi katlar.',
    },
    {
      condition: 'İzole Ciddi / Masif / Torrential Semptomatik TY — Elektif Majör Cerrahi',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER KALP TAKIMI & YBÜ PLANI',
      detail:
        'RV fonksiyonu (TAPSE, FAC, RV S’), SPAP ve hepatorenal rezerv (TRI-SCORE / MELD-XI) değerlendirilir; uygun yüksek riskli semptomatik olgularda cerrahi/transkateter (T-TEER) zamanlaması Kardiyoloji ile bireyselleştirilir.',
    },
    {
      condition: 'Hafif–Orta TY veya Kompanse Ciddi TY (Korunmuş RV Fonksiyonu, Dekompansasyon Yok)',
      decision: 'proceed',
      decisionLabel: 'PVR & RV KORUMASIYLA İLERLENEBİLİR',
      detail:
        'Sıkı PVR kontrolü, OAB ≥ 65–75 mmHg korunması, dar sıvı dengesi ve böbrek/karaciğer korumasıyla non-kardiyak cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Sağ kalp yetmezliği ve venöz konjesyon bulguları (JVP’de dev sistolik “c–v” dalgaları, pulsatil hepatomegali, asit, pretibial ödem, efor dispnesi/yorgunluk) ile fonksiyonel kapasite kaydedilmelidir.',
        'Etiyoloji mutlaka netleştirilmelidir: Sol kapak hastalığı/PHT, kronik AF, enfektif endokardit öyküsü, CIED (pacemaker/ICD lead’i), karsinoid sendrom veya geçirilmiş transkateter triküspit işlemi (T-TEER / TriClip / protez kapak).',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): 5-basamaklı TY şiddeti (VC, EROA, hepatik ven sistolik ters akım), RV boyutu ve sistolik fonksiyonu (TAPSE < 17 mm, RV S’ < 9,5 cm/sn, FAC < %35 = RV disfonksiyonu!), tahmini SPAP (Not: Torrential TY’de RA–RV basınç eşitlemesi nedeniyle Doppler SPAP gerçek PHT’yi DÜŞÜK gösterebilir!) ve sol kalp/kapaklar.',
        'Laboratuvar (Hepatorenal Rezerv!): Serum kreatinin/eGFR (kardiyorenal sendrom!), AST/ALT, bilirubin, albümin, PT/INR, trombosit, serum K⁺/Mg²⁺ ve BNP/NT-proBNP.',
        '12-Derivasyonlu EKG: Sinüs vs AF ve ventrikül hızı, sağ dal bloğu, sağ aks / RV hipertrofisi.',
      ],
      optimizationAndConsults: [
        'Aşırı venöz konjesyonu (ödem, asit, yüksek CVP) olan hastalarda elektif cerrahi öncesi diüretik optimizasyonu post-op ABH ve RV yetmezliği riskini belirgin azaltır.',
        'Ağır PHT varsa pulmoner vazodilatörlerin perioperatif kesintisiz devamı ve ileri olgularda post-op YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid ile stabil indüksiyon, düşük-orta MAC Sevofluran (N₂O YOK!) veya TIVA; ventilasyon parametreleri PVR’yi en düşük tutacak şekilde ayarlanır.',
        'Rejyonal Anestezi: Periferik sinir blokları spontan solunumu koruyup pozitif basınçlı ventilasyonun RV ard yükünü önlediği için mükemmeldir (nöraksiyel blok öncesi mutlaka hepatopati/antikoagülan INR ve trombosit kontrol edilmelidir).',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + Ciddi/Masif/Torrential TY veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter (OAB ve ABG/pH/PaCO₂ anlık takibi!).',
        'SVK & TEE: SVK vazopressör/inotrop infüzyonu ve CVP trendi için değerlidir (ancak CVP’de dev “c–v” dalgalarına dikkat!). Majör cerrahide RV boyutu, septal hareket ve sıvı yanıtı için TEE altın standarttır. *İleri TY’de PAC termodilüsyon debi hatalıdır; T-TEER (TriClip), mekanik protez veya endokardit vejetasyonu varsa sağ kalpten kateter geçirilmez!*',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Noradrenalin (ve ileri PHT varsa Vazopressin) hazır olmalıdır; entübasyon sırasında hipoksi, hiperkapni ve yüzeyel anesteziye bağlı sempatik PVR sıçraması kesinlikle önlenir.',
        'Cerrahi boyunca SpO₂ ≥ %95, EtCO₂ 30–35 mmHg, normotermi, normal pH, OAB ≥ 65–75 mmHg ve HR 75–90/dk korunur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon (RV Koruyucu): Düşük tidal volüm (6–8 mL/kg), düşük plato basıncı (< 25–28 cmH₂O), düşük-orta PEEP (4–6 cmH₂O — hem atelektazik hipoksik vazokonstriksiyondan hem aşırı PEEP’ten kaçınan “en iyi PEEP”!), yüksek FiO₂ ve derin hiperkapni yasağı.',
        'Laparoskopi / Pnömoperitonyum Uyarısı: CO₂ insuflasyonu hem hiperkapni/asidoz (PVR ↑↑) hem intrathorasik basınç artışı yoluyla ciddi TY + PHT hastasında akut RV yetmezliği tetikleyebilir — insuflasyon basıncı düşük tutulmalı (≤ 10–12 mmHg) ve dakika ventilasyonu artırılıp arteriyel PaCO₂ yakından izlenmelidir!',
        'Sıvı Yönetimi: Aşırı sıvı yüklemesinden kaçın; kanama/kayıpları hedefe yönelik yerine koy ve idrar çıkışı/laktat/TEE ile izle.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon sırasında hipoventilasyon/hiperkapni, hipoksemi, ajitasyon, ağrı ve üşüme/titreme akut PVR sıçraması ve RV yetmezliği yaratır — tam NMB geri dönüşü (TOF ≥ 0,90; Sugammadeks tercih edilir), normotermi, etkin analjezi ve yüksek O₂ ile sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi/Masif/Torrential TY, RV disfonksiyonu (TAPSE < 17 mm) veya belirgin PHT bulunan hastalar post-op en az 24–48 saat YBÜ/HDU’da oksijenasyon, ritim, saatlik idrar çıkışı ve sıvı dengesi açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (rejiyonal blok + parasetamol; ağır hepatopatide ≤ 2 g/gün) ile aşırı opioid solunum depresyonundan (hiperkapni → PVR ↑!) ve NSAİİ’lerden (kardiyorenal ABH!) kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op Akut Böbrek Hasarı (ABH) & Konjesyon Takibi: Yüksek CVP nedeniyle renal perfüzyon basıncı (OAB − CVP) hassastır; günlük kreatinin, elektrolitler, kilo ve sıvı dengesi izlenmeli, kronik diüretikler ve PHT ilaçları aksatılmadan sürdürülmelidir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tr-triluminate-and-monitoring-traps',
      title: 'İleri TY’de Yatak Başı Tuzaklar (PAC Hatası, Dev “c–v” Dalgaları) & TRILUMINATE (NEJM 2023)',
      badge: 'Klinik Kanıt & Monitörizasyon',
      tone: 'indigo',
      items: [
        'PAC Termodilüsyon Yanılgısı & Doppler SPAP Tuzağı: İleri TY’de soğuk indikatör sağ atriyuma geri kaçtığı için termodilüsyon kardiyak debi ölçümü sistematik olarak DÜŞÜK ve güvenilmez çıkar. Benzer şekilde “Torrential” TY’de sağ atriyum ile sağ ventrikül basınçları hızla eşitlendiğinden (laminer kaçak) ekokardiyografik Doppler SPAP gerçek pulmoner arter basıncını olduğundan DÜŞÜK gösterebilir!',
        'CVP Trasesinde Dev “c–v” Dalgaları (Ventrikülarizasyon): İleri TY’de CVP dalga formu sağ ventrikül basınç eğrisine dönüşür; santral kateter yerleştirilirken pulsatil geri akım arter ponksiyonuyla karıştırılabilir (mutlaka USG + basınç trasesi/kan gazı ile doğrula).',
        'TRILUMINATE Pivotal RKÇ (Sorajja et al., NEJM 2023; n=350): Yüksek cerrahi riskli ciddi semptomatik TY hastalarında transkateter uçtan-uca onarım (T-TEER / TriClip), tek başına medikal tedaviye kıyasla 1 yılda TY şiddetini ve yaşam kalitesini (KCCQ) anlamlı biçimde iyileştirmiş ve yüksek güvenlik göstermiştir (mortalite ve KKY yatışında 1 yılda anlamlı fark olmadan). Bu işlemi geçirmiş hastalarda sağ kalp içi kateter/PAC kesinlikle geçirilmez!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İleri TY & Pulmoner Hipertansiyonda Akut Sağ Ventrikül (RV) Yetmezliği Ölüm Spirali',
    subtitle: 'PVR sıçraması → TY artışı → RV aşırı dilatasyonu → septal kayma (LV sıkışması) → sistemik hipotansiyon & RV iskemisi',
    triggers: [
      'Hipoksi, hiperkapni, solunumsal/metabolik asidoz veya N₂O kullanımı',
      'Yüksek PEEP, yüksek havayolu basınçları veya yüksek basınçlı pnömoperitonyum',
      'Aşırı IV sıvı yüklemesi (RV aşırı gerilimi → anüler dilatasyon → TY ↑)',
      'Ani sistemik hipotansiyon (OAB düşüşü → RV koroner iskemisi) veya PHT ilaçlarının kesilmesi',
    ],
    recognition: [
      'Ani sistemik hipotansiyon (OAB < 60 mmHg), yükselmiş CVP (dev “c–v” dalgaları!), EtCO₂’de sert düşüş (düşük pulmoner kan akımı), hipoksemi ve bradikardi/hızlı AF.',
      'TEE’de ileri derecede dilate ve hipokinetik RV, artmış TY jeti, interventriküler septumun sola itilmesi (“D-şekilli LV”) ve küçük, az dolmuş sol ventrikül.',
    ],
    immediateSteps: [
      '1. PVR’Yİ SANİYELER İÇİNDE DÜŞÜR: %100 O₂ ver, N₂O’yu derhal kapat, pnömoperitonyumu indir/cerrahiyi durdur, PEEP’i düşür, kontrollü hiperventilasyonla hiperkapniyi düzelt (EtCO₂ 30–32 mmHg), metabolik asidozu (gerekirse IV NaHCO₃) düzelt ve anestezi/analjeziyi optimize et.',
      '2. RV KORONER PERFÜZYONUNU HEMEN KURTAR (OAB’Yİ YÜKSELT!): Derhal Noradrenalin (0,05–0,2 mcg/kg/dk) ve/veya PVR’yi artırmayan Vazopressin (0,01–0,04 Ü/dk) infüzyonu başlatarak OAB’yi ≥ 65–75 mmHg’nin üzerine çıkar (sistemik basıncı PA basıncının üzerinde tut!).',
      '3. SIVIYI KES — RV AŞIRI YÜKLÜYSE BOŞALTMAYA YÖNEL: Hipovolemi kanıtı yoksa tüm hızlı IV sıvıları durdur! TEE’de dilate RV + sola kaymış septum varsa sıvı vermek hastayı daha da kötüleştirir (gerekirse diüretik/inodilatör).',
      '4. İNOTROP & SELEKTİF PULMONER VAZODİLATÖR BAŞLA: İnhale Nitrik Oksit (iNO 20–40 ppm) veya inhale iloprost/epoprostenol başlat; RV kontraktilitesini desteklemek için Dobutamin (2,5–10 mcg/kg/dk) veya Milrinon (vazopressör eşliğinde!) ekle; refrakter şokta erken VA-ECMO ekibini çağır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op TTE görüldü: 5-basamaklı TY evresi (Ciddi/Masif/Torrential), RV fonksiyonu (TAPSE/FAC/RV S’), SPAP ve altta yatan sol kapak/PHT nedeni.',
    'Hepatorenal rezerv (kreatinin/eGFR, KCFT, albümin, PT/INR, trombosit) ve elektrolitler (K⁺/Mg²⁺) kontrol edildi.',
    'Pulmoner vazodilatörler (varsa) kesinlikle kesilmedi; konjestif hastada pre-op dekonjesyon optimize edildi.',
    'CIED lead’i, mekanik protez veya T-TEER (TriClip) varlığı sorgulandı — sağ kalp kateteri/PAC kontrendikasyonu ve termodilüsyon hatası not edildi.',
    'N₂O, yüksek PEEP, NSAİİ’ler ve kontrolsüz sıvı yüklemesi plandan çıkarıldı; Noradrenalin + Vazopressin + inotrop hazır.',
    'Pre-indüksiyon arteriyel hat, RV-koruyucu ventilasyon (SpO₂ ≥ %95, EtCO₂ 30–35) ve post-op YBÜ/HDU + ABH takibi planlandı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Dobutamin Protokolü', href: '#tedavi=dobutamine', badge: 'İlaç' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Antikoagülan' },
    { label: 'Mitral Stenoz (Sekonder TY Nedeni)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'Triküspit Stenozu (Karşılaştırma)', href: '#arac=comorbidities&sub=tricuspid-stenosis', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Vahanian A, Beyersdorf F, Praz F, et al. ESC/EACTS Guidelines for the management of valvular heart disease (2021 / 2025 Update) & Hahn RT, Zamorano JL. The need for a new tricuspid regurgitation grading scheme. Eur Heart J Cardiovasc Imaging. 2017;18:1342–1343.',
      note: '5-basamaklı TY şiddet sınıflaması (Hafif–Orta–Ciddi–Masif–Torrential), sekonder vs primer TY ayrımı ve Kalp Takımı yaklaşımı.',
    },
    {
      type: 'guideline',
      citation:
        'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72–e227.',
      note: 'Triküspit yetmezliğinde ekokardiyografik ciddiyet kriterleri, RV disfonksiyonu değerlendirmesi ve cerrahi/girişimsel ilkeler.',
    },
    {
      type: 'trial',
      citation:
        'Sorajja P, Whisenant B, Hamid N, et al.; TRILUMINATE Pivotal Investigators. Transcatheter Repair for Patients with Tricuspid Regurgitation. N Engl J Med. 2023;388(20):1833–1842.',
      note: 'n=350 RKÇ: Ciddi semptomatik TY’de T-TEER (TriClip) güvenliliği ve yaşam kalitesinde (KCCQ) anlamlı iyileşme.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines (endorsed by ESAIC) & Thompson A, Fleischmann KE, et al. 2024 AHA/ACC Perioperative Cardiovascular Management Guideline.',
      note: 'Kapak hastalığı, pulmoner hipertansiyon ve sağ ventrikül yetmezliğinde non-kardiyak cerrahi risk ve hemodinamik yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Tricuspid Regurgitation) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'PVR yönetimi, akut RV yetmezliği ölüm spirali, Vazopressin avantajı, PAC termodilüsyon hatası ve kardiyorenal/hepatik konjesyon.',
    },
  ],
};
