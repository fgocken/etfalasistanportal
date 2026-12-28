import { ComorbidityDefinition } from '../../types/comorbidities';

export const polyarteritisNodosa: ComorbidityDefinition = {
  id: 'polyarteritis-nodosa',
  name: 'Poliarteritis Nodoza — PAN (Küssmaul-Maier Hastalığı)',
  englishName:
    'Polyarteritis Nodosa (PAN — ORPHA:767) — Visceral Microaneurysm Rupture (Renal/Hepatic/Mesenteric) vs Bowel Ischemia Narrow BP Window, Severe Renovascular Hypertension & Coronary Arteritis, Mononeuritis Multiplex Succinylcholine Ban & Hepatitis B Co-Infection',
  shortCode: 'Poliarteritis Nodoza (PAN)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:767',
  aliases: [
    'Poliarteritis Nodoza',
    'Polyarteritis Nodosa',
    'PAN',
    'Periarteritis Nodoza',
    'Küssmaul-Maier Hastalığı',
    'ORPHA:767',
    'Viseral Mikroanevrizma Vasküliti',
    'Wunderlich Sendromu Vaskülit',
  ],
  tags: [
    { label: 'ORPHA:767 · Viseral Mikroanevrizmalar (Böbrek/Karaciğer/Mezenter): Ani HT Piki = Masif İç Kanama (Wunderlich!) · Hipotansiyon = Bağırsak İnfarktı!', tone: 'rose' },
    { label: 'Mononöritis Multipleks (%60–70!) → Süksinilkolin MUTLAK ✕ (Hiperkalemi!) + Rejyonal Öncesi Bazal Nörolojik Kayıt!', tone: 'amber' },
    { label: 'Renovasküler HT (%50+) · Koroner Arterit / KMP · Akciğerler TİPİK OLARAK KORUNUR (ANCA Negatif)!', tone: 'indigo' },
    { label: 'Hepatit B (%10–30!) · NSAİİ ✕ · Stres Doz Steroid · Siklofosfamid · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'ACR/VF 2021 PAN Kılavuzu · Orphanet ORPHA:767 · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Poliarteritis Nodoza (PAN — ORPHA:767), orta çaplı musküler arterleri tutan, ANCA-NEGATİF, sistemik nekrotizan vaskülittir; GPA’nın aksine AKCİĞERLERİ TİPİK OLARAK KORUR ve olguların %10–30’u Hepatit B virüsü (HBV) enfeksiyonuyla ilişkilidir. Böbrek, mezenter, karaciğer, koroner ve periferik sinir arterlerinde çoklu “tespih tanesi” mikroanevrizmalar ve segmental trombozlar oluşturur. Non-vasküler cerrahide beş kritik anestezi kuralı hayat kurtarır: (1) DAR HEMODİNAMİK PENCERE HAYATİDİR — laringoskopi/ağrı/ekstübasyon kaynaklı ani hipertansif pik renal (Wunderlich sendromu — spontan masif retroperitoneal kanama!), hepatik veya mezenterik mikroanevrizma rüptürü yaparken; derin hipotansiyon stenotik mezenterik/koroner damarlarda bağırsak infarktı/perforasyonu ve Mİ tetikler; (2) Hastaların %60–70’inde asimetrik periferik sinir iskemisi (mononöritis multipleks) vardır → denervasyon ve renal hiperkalemi riski nedeniyle SÜKSİNİLKOLİN MUTLAK ✕ ve rejyonal blok öncesi ayrıntılı nörolojik kayıt zorunludur; (3) Şiddetli renin-aracılı hipertansiyon (%50+), gizli koroner arterit/kardiyomiyopati (5-derivasyon EKG + TTE!) ve renal iskemi (NSAİİ/nefrotoksikler MUTLAK ✕!) yönetilir; (4) Hepatit B (HBsAg/HBV DNA) ve karaciğer fonksiyonları mutlaka taranır (antiviral devam + personel korunması!); (5) Kronik steroidde stres doz IV Hidrokortizon verilir ve Siklofosfamid psödokolinesteraz inhibisyonu unutulmaz.',
  redFlagBanner: {
    title: 'POLİARTERİTİS NODOZA (PAN) 5 MUTLAK ANESTEZİ TUZAĞI — VİSERAL MİKROANEVRİZMA RÜPTÜRÜ (MASİF İÇ KANAMA), BAĞIRSAK İNFARKTI, MONONÖRİTİS MULTİPLEKS SÜKSİNİLKOLİN ARRESTİ, GİZLİ KORONER ARTERİT VE HEPATİT B',
    message:
      '1) BÖBREK / KARACİĞER / MEZENTER MİKROANEVRİZMALARI = İKİ YÖNLÜ HEMODİNAMİK TUZAK! ANİ HİPERTANSİF PİK (LARİNGOSKOPİ / AĞRI / KETAMİN) SPONTAN MASİF RETROPERİTONEAL (WUNDERLİCH!) VEYA İNTRAABDOMİNAL KANAMAYA; HİPOTANSİYON İSE MEZENTERİK BAĞIRSAK İNFARKTINA / PERFORASYONUNA YOL AÇAR → BAZALİN ± %15’İ DAR PENCERE! 2) MONONÖRİTİS MULTİPLEKS (%60–70) + RENAL TUTULUM = SÜKSİNİLKOLİN MUTLAK ✕ (ÖLÜMCÜL HİPERKALEMİK ARREST + SİKLOFOSFAMİD PSÖDOKOLİNESTERAZ İNHİBİSYONU!) → SİSATRAKURYUM SEÇ! 3) HASTALARIN > %50’SİNDE ŞİDDETLİ RENOVASKÜLER HİPERTANSİYON VE GİZLİ KORONER ARTERİT / KMP VARDIR — TTE + 5-DERİVASYON EKG ŞART, NSAİİ VE NEFROTOKSİKLER MUTLAK ✕! 4) HEPATİT B (%10–30!) TARAMASI, KARACİĞER FONKSİYONU VE ANTİVİRAL DEVAMI ZORUNLUDUR! 5) AKUT KARIN / MEZENTERİK İSKEMİ ŞÜPHESİNDE MİDE DOLU (RSI!) VE KRONİK STEROİDDE STRES DOZ IV HİDROKORTİZON UNUTULMAZ!',
  },
  cockpitHighlights: [
    {
      label: 'Dar Hemodinamik Pencere',
      value: 'HT Piki = Rüptür · Hipotansiyon = İnfarkt',
      detail: 'Viseral mikroanevrizmalar ani HT pikinde (Wunderlich!) yırtılır; hipotansiyonda bağırsak/koroner infarktı gelişir → Bazal ± %15!',
      tone: 'rose',
    },
    {
      label: 'Mononöritis Multipleks',
      value: '%60–70 Nöropati · Süksinilkolin ✕!',
      detail: 'Denervasyon + renal hiperkalemi + Siklofosfamid → Süksinilkolin MUTLAK yasak! Rejyonal öncesi bazal defisitleri belgeleyerek karar ver!',
      tone: 'amber',
    },
    {
      label: 'Kalp, Böbrek & Akciğer Farkı',
      value: 'Renal HT · Koroner · Akciğer Sağlam!',
      detail: 'ANCA negatif · akciğer parankimini korur (ama LV yetmezliği ödemi olabilir!). NSAİİ ✕ · Sisatrakuryum · 5-derivasyon EKG + TTE!',
      tone: 'indigo',
    },
    {
      label: 'Hepatit B & Steroid',
      value: 'HBV (%10–30) · Stres Doz IV',
      detail: 'HBsAg/KCFT/koagülasyon kontrolü, antiviral devam, personel bariyeri ve kronik steroidde IV Hidrokortizon stres dozu!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Orta Çaplı Arter Nekrotizan Vasküliti & Viseral Mikroanevrizmalar: Damar çatallanma (bifürkasyon) noktalarında fibrinoid nekroz gelişerek duvarı zayıflatır ve böbrek, mezenter, karaciğer, dalak ile koroner arterlerde çoklu 1–5 mm mikroanevrizmalar (“tespih tanesi” anjiyografi) ve segmental trombozlar oluşturur. İntraoperatif hipertansif pik anevrizma rüptürüne (özellikle spontan renal kapsül altı/retroperitoneal kanama = Wunderlich sendromu!), hipotansiyon ise bağırsak iskemisine ve perforasyonuna yol açar.',
    'Akciğeri Koruyan Klasik Profil (GPA’dan Farkı!): PAN, ANCA-negatiftir ve pulmoner kapillerleri/parankimi neredeyse hiç tutmaz (glomerülonefrit de tipik değildir; böbrek hasarı renal arter iskemisi/infarktı ve şiddetli renin-aracılı hipertansiyona bağlıdır!). Ancak koroner arterit (%30–50 otopside!) ve hipertansif kardiyomiyopati nedeniyle sol ventrikül yetmezliği ve kardiyojenik akciğer ödemi gelişebilir.',
    'Mononöritis Multipleks (%60–70 — En Sık Klinik Bulgu!): Vaza nervorum oklüzyonu peroneal (düşük ayak), ulnar, radyal veya medyan sinirlerde asimetrik motor-duyusal felç yapar. İskelet kası denervasyonu ekstrajunctional ACh reseptörlerini artırarak Süksinilkolin sonrası ölümcül hiperkalemik arreste yol açar!',
    'Hepatit B (HBV) İlişkisi (%10–30) & İmmünosüpresyon: HBV ilişkili PAN’da karaciğer fonksiyon bozukluğu, trombositopeni/koagülopati ve aktif viral bulaş riski bulunur (antiviral tedavi kesilmez!). İdiyopatik PAN’da ise yüksek doz kortikosteroid + Siklofosfamid (psödokolinesteraz inhibisyonu, lökopeni, hemorajik sistit!) yaygın kullanılır.',
  ],
  severityClassification: {
    title: 'PAN Five-Factor Score (FFS) ve Perioperatif Risk Stratifikasyonu',
    rows: [
      {
        stage: 'Kutanöz / Remisyondaki Sınırlı PAN (FFS = 0 · Viseral Organ Tutulumu Yok)',
        criteria:
          'Yalnızca cilt (livedo retikülaris, subkutan nodül) veya stabil eski nöropati; böbrek, GİS, kalp ve MSS tutulumu yok.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Mononöritis multipleks kaydı, Süksinilkolin yasağı, NSAİİ’den kaçınma ve kronik steroid varsa stres doz IV Hidrokortizon.',
      },
      {
        stage: 'Stabil Sistemik PAN (Renovasküler HT, Bilinen Viseral Mikroanevrizma, HBV İlişkili veya Stabil Kardiyak Tutulum)',
        criteria:
          'Kontrollü hipertansiyon, bilinen renal/mezenterik/koroner tutulum veya kronik immünosüpresyon/antiviral tedavi altında stabil dönem.',
        anestheticImplication:
          'YÜKSEK RİSK! İnvaziv arter hattı (dar MAP penceresi: bazalin ± %15’i!), 5-derivasyon EKG (koroner arterit!), Sisatrakuryum, böbrek/karaciğer koruması, hazır kan/MTP ve stres doz steroid!',
      },
      {
        stage: 'Aktif Şiddetli PAN (FFS ≥ 1–2 · Kontrolsüz Malign HT, Aktif Mezenterik İskemi/Kanama, KMP veya Aktif Alevlenme)',
        criteria:
          'Karın ağrısı/GİS kanama/perforasyon, yeni kalp yetmezliği/Mİ, hızlı böbrek bozulması veya retroperitoneal kanama şüphesi.',
        anestheticImplication:
          'ELEKTİF NON-VASKÜLER CERRAHİYİ MUTLAK ERTELE! Yalnızca hayat kurtarıcı acillerde (bağırsak perforasyonu, anevrizma kanaması!) modifiye RSI (Süksinilkolin ✕ → Rokuronyum!), arter hattı, MTP hazırlığı ve YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İki Yönlü Hemodinamik Pencere (Bazalin ± %15’i): HT Piki = Anevrizma Rüptürü · Hipotansiyon = Bağırsak/Koroner İnfarktı!',
      content:
        'PAN hastasında ne kontrolsüz hipertansiyona ne de hipotansiyona yer vardır! Laringoskopi ve ekstübasyon hipertansif pikleri Remifentanil/Fentanil ve kısa etkili Esmolol/Nikardipin ile kesinlikle bastırılır (böbrek/karaciğer/mezenter mikroanevrizma rüptürünü önlemek için!), aynı anda MAP’ın bazalin > %15–20 altına düşmesine izin verilmez (mezenterik bağırsak infarktı ve koroner iskemi önlenir!).',
    },
    {
      number: 2,
      title: 'Mononöritis Multipleks (%60–70) + Renal Risk = Süksinilkolin MUTLAK YASAK!',
      content:
        'Periferik sinir denervasyonu, renal yetmezlik hiperkalemisi ve Siklofosfamid kaynaklı psödokolinesteraz inhibisyonu nedeniyle SÜKSİNİLKOLİN kesinlikle kullanılmaz! Acil RSI’da yüksek doz Rokuronyum (1,2 mg/kg + hazır Sugammadeks!), rutin vakalarda ise böbrek/karaciğerden bağımsız SİSATRAKURYUM (Hoffman eliminasyonu!) seçilir.',
    },
    {
      number: 3,
      title: 'Rejyonal / Nöroaksiyel Anestezi Öncesi Medikolegal & Hemodinamik Dikkat',
      content:
        'Hastaların %60–70’inde zaten asimetrik periferik nöropati (mononöritis multipleks) bulunduğundan, rejyonal blok yapılacaksa tüm bazal motor-duyusal defisitler preoperatif ayrıntılı kaydedilir ve progresif aktif nöropati/koagülopatide genel anestezi tercih edilir. Ayrıca nöroaksiyel bloktaki ani hipotansiyon mezenterik ve renal iskemiyi tetikleyebilir!',
    },
    {
      number: 4,
      title: 'Renovasküler HT, Gizli Koroner Arterit & Böbrek Koruması (NSAİİ MUTLAK ✕!)',
      content:
        'Preoperatif TTE ve 12-derivasyon EKG ile LVH, kardiyomiyopati, perikardit ve sessiz koroner arterit taranır; intraoperatif 5-derivasyon EKG (DII+V5) izlenir. Böbrek arterleri zaten iskemik olduğundan NSAİİ’ler, aminoglikozidler ve gereksiz kontrastlar kesinlikle kullanılmaz.',
    },
    {
      number: 5,
      title: 'Hepatit B (%10–30) & Karaciğer Fonksiyonu + Stres Doz Steroid / Siklofosfamid',
      content:
        'HBsAg, anti-HBs, karaciğer enzimleri, albümin, bilirubin ve INR mutlaka kontrol edilir; HBV pozitif hastalarda standart iğne/vücut sıvısı güvenlik önlemleri alınır ve kronik antiviral tedavi (Entekavir/Tenofovir) kesilmez. Kronik kortikosteroidde perioperatif IV Hidrokortizon stres dozu (50–100 mg) verilir.',
    },
    {
      number: 6,
      title: 'Açıklanamayan İntraoperatif/Post-Op Şokta Viseral Anevrizma Rüptürünü (Wunderlich!) ve Bağırsak İskemisini Düşün!',
      content:
        'Cerrahi alan dışı açıklanamayan ani hipotansiyon, düşen Hb ve yan/karın şişliğinde spontan renal (Wunderlich) veya hepatik/mezenterik mikroanevrizma rüptürü; açıklanamayan laktik asidoz ve şiddetli post-op karın ağrısında ise mezenterik bağırsak infarktı/perforasyonu akla gelmelidir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP & SKB (Dar Güvenlik Penceresi!)',
      direction: 'avoid_swing',
      target: 'Uyanık bazalin ± %15’i (SKB pik > 160–170 ✕ · MAP < 65–70 ✕!)',
      rationale: 'Hipertansif pik viseral mikroanevrizma rüptürüne; hipotansiyon ise bağırsak, böbrek ve koroner infarktına yol açar.',
    },
    {
      parameter: 'Kalp Hızı & Koroner İskemi',
      direction: 'down',
      target: '60–80/dk · Sinüs ritmi · 5-Derivasyon EKG (DII + V5)',
      rationale: 'Gizli koroner arterit ve LVH’de taşikardi miyokart iskemisini hızla tetikler.',
    },
    {
      parameter: 'Renal & Splanknik Perfüzyon + Laktat',
      direction: 'stable',
      target: 'İdrar çıkışı ≥ 0,5–1 mL/kg/sa · Seri laktat & Hb izlemi',
      rationale: 'Yükselen laktat gizli mezenterik iskeminin, ani Hb düşüşü ise spontan viseral anevrizma kanamasının erken işaretidir.',
    },
    {
      parameter: 'Serum Potasyum & Koagülasyon',
      direction: 'stable',
      target: 'K⁺ < 5,0 mEq/L · Normal INR/Trombosit (HBV/karaciğer kontrolü)',
      rationale: 'Renal tutulum hiperkalemisi ve HBV ilişkili karaciğer koagülopatisi yönetilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (ve Mivakuryum)',
        detail: 'Mononöritis multipleks denervasyonu (%60–70) + renal hiperkalemi ile ölümcül hiperkalemik kardiyak arrest; ayrıca Siklofosfamid ile uzamış paralizi yapar!',
        alternative: 'Sisatrakuryum (rutin — organ bağımsız!) veya acil RSI’da Rokuronyum 1,2 mg/kg + Sugammadeks',
      },
      {
        agent: 'Ketamin Yüksek Bolus, Yüksek Doz Efedrin & Kontrolsüz Sempatik Pikler',
        detail: 'Ani kan basıncı yükselişi renal (Wunderlich!), hepatik veya mezenterik mikroanevrizma rüptürü ve masif iç kanama tetikler!',
        alternative: 'Kardiyostabil Etomidat / yavaş titre Propofol + Remifentanil/Fentanil + Esmolol/Nikardipin',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak) & Nefrotoksikler',
        detail: 'İskemik böbreklerde hızla akut böbrek yetmezliği ve steroid/mezenterik iskemi zemininde GİS kanama/perforasyon yapar!',
        alternative: 'Parasetamol (HBV/karaciğer fonksiyonuna göre doz ayarla!) + Fentanil/Remifentanil',
      },
    ],
    caution: [
      {
        agent: 'Rejyonal / Nöroaksiyel Anestezi (Aktif Mononöritis Multipleks veya HBV Koagülopatisi Varsa)',
        detail: 'Progresif periferik sinir iskemisinde yeni defisitlerin bloktan ayrılması zordur; ani sempatoliz mezenterik/renal infarktı tetikler.',
        alternative: 'Genel anestezi genellikle daha öngörülebilirdir; rejyonal seçilecekse tam bazal nörolojik kayıt, normal INR/trombosit ve titre hemodinami şarttır',
      },
      {
        agent: 'Hepatik/Renal Eliminasyonlu Ajanlar (Morfin, Meperidin, Vekuronyum, Yüksek Doz Parasetamol — HBV + Böbrek Tutulumunda)',
        detail: 'HBV ilişkili hepatit/siroz ve renal iskemi ilaç klirensini yavaşlatır.',
        alternative: 'Sisatrakuryum, Remifentanil/Fentanil ve karaciğer güvenli dozda Parasetamol',
      },
    ],
    preferred: [
      {
        agent: 'Kardiyostabil Dengeli Genel Anestezi (Sevofluran / Propofol TIVA + Remifentanil/Fentanil + Sisatrakuryum)',
        detail: 'Hem böbrek/karaciğerden bağımsız kas gevşemesi hem de dar MAP penceresinde anlık titrasyon sağlar.',
      },
      {
        agent: 'Esmolol & Nikardipin (HT Piki / Anevrizma Koruması) + Düşük Doz Titre Noradrenalin (Hipotansiyon Koruması)',
        detail: 'Viseral mikroanevrizmaları yırtılmaktan, mezenter/koroner yatakları ise iskemiden eşzamanlı korur.',
      },
      {
        agent: 'IV Hidrokortizon (Stres Dozu) + IV Pantoprazol',
        detail: 'Adrenal kriz ve GİS mukozal koruma sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ IV HİDROKORTİZON',
        timing: 'Sabah oral doz + orta-majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale: 'HPA aks baskılanmasına bağlı adrenal krizi önler.',
      },
      {
        drugClass: 'Antihipertansifler (Renovasküler HT — ACEi/ARB, CCB, β-Bloker)',
        action: 'individualize',
        actionLabel: 'β-BLOKER & CCB DEVAM · ACEi/ARB BİREYSELLEŞTİR',
        timing: 'Kontrolsüz HT’de kesilmez; majör kanamalı cerrahide ACEi/ARB hipotansiyon riskine göre tartılır',
        rationale: 'Ani rebound HT piki viseral anevrizma rüptürü yapabilir.',
      },
      {
        drugClass: 'Hepatit B Antiviralleri (Entekavir / Tenofovir) & Siklofosfamid / Azatioprin',
        action: 'continue',
        actionLabel: 'ANTİVİRAL KESİNLİKLE DEVAM · SİKLOFOSFAMİDDE TAM KAN/LÖKOPENİ',
        timing: 'HBV antiviralleri kesilmez (viral alevlenme/fulminan hepatit riski!)',
        rationale: 'Antiviral kesintisi steroid altında ölümcül HBV reaktivasyonu yapar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Sistemik PAN Alevlenmesi, Kontrolsüz Malign Hipertansiyon veya Akut Mezenterik İskemi/Kanama',
      decision: 'defer',
      decisionLabel: 'ACİL BATIN / KANAMA DIŞINDA TÜM ELEKTİF CERRAHİLERİ ERTELE!',
      detail: 'Aktif nekrotizan vaskülitte viseral anevrizma rüptürü, koroner olay ve yara iyileşme yetmezliği riski çok yüksektir.',
    },
    {
      condition: 'Değerlendirilmemiş Kalp Yetmezliği / Koroner İskemi veya Dekompanse HBV Karaciğer Yetmezliği',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce TTE / Kardiyoloji ve Hepatoloji Optimizasyonu',
      detail: 'Gizli kardiyomiyopati/koroner arterit ve koagülopati stabilize edilmelidir.',
    },
    {
      condition: 'Remisyonda, Tansiyonu Kontrollü ve Organ Fonksiyonları Değerlendirilmiş Stabil PAN',
      decision: 'proceed',
      decisionLabel: 'DAR MAP PENCERESİ, SÜKSİNİLKOLİN YASAĞI & BÖBREK KORUMASIYLA DEVAM',
      detail: 'Arter hattı (orta-majör cerrahi), 5-derivasyon EKG, Sisatrakuryum, stres doz steroid ve HBV önlemleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Renovasküler hipertansiyon kontrolü, anjina/dispne (koroner arterit/KMP), yemek sonrası karın ağrısı/kilo kaybı (mezenterik anjina!), yan ağrısı/hematüri ve ayrıntılı motor-duyusal nörolojik muayene (mononöritis multipleks!) kaydedilir.',
        'HBV öyküsü, antiviral tedavi, kronik steroid ve Siklofosfamid kullanımı mutlaka sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan sayımı (anemi/gizli GİS kanama, Siklofosfamid lökopenisi!), kreatinin/eGFR, K⁺, KCFT (AST/ALT/bilirubin/albümin), INR/aPTT, HBsAg/anti-HCV ve CRP/ESR.',
        '12-Derivasyon EKG + Transtorasik EKO (LVH, EF, duvar hareket kusuru, perikardiyal efüzyon!) ve varsa geçirilmiş abdominal BT anjiyografi (bilinen mikroanevrizmalar!).',
      ],
      optimizationAndConsults: [
        'Romatoloji, Nefroloji ve (HBV pozitifse) Enfeksiyon/Hepatoloji ile ilaç devamı; orta-majör cerrahide kan grubu/cross-match ve gerekirse girişimsel radyoloji (anevrizma embolizasyonu) erişimi planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Dar hemodinamik kontrol, nöropati medikolegal güvenliği ve solunum/aspirasyon hakimiyeti nedeniyle orta-majör cerrahide dengeli genel anestezi + Sisatrakuryum genellikle en güvenli seçenektir.',
      ],
      monitoringAndAccess: [
        'Orta-majör cerrahide veya bilinen hipertansiyon/viseral anevrizmada İnvaziv Arter Hattı (indüksiyon öncesi — HT pikini ve hipotansiyonu anlık yönetmek için!), 5-derivasyon EKG (DII+V5), saatlik idrar çıkışı ve seri arter kan gazı (Hb + laktat!).',
      ],
      airwayManagement: [
        'Akut karın / mezenterik iskemi acillerinde modifiye RSI (SÜKSİNİLKOLİN ✕ → Rokuronyum 1,2 mg/kg!); laringoskopi hipertansif piki Remifentanil/Esmolol ile kesinlikle bastırılır.',
      ],
      inductionAndMaintenance: [
        'Stres doz IV Hidrokortizon + IV Pantoprazol; Etomidat veya yavaş titre Propofol + Remifentanil/Fentanil + SİSATRAKURYUM; MAP uyanık bazalin ± %15’inde tutulur.',
      ],
      ventilationFluidPosition: [
        'Normokapni, normotermi, dengeli izotonik sıvılar (böbrek ve mezenter perfüzyonu için övolemi!), HBV pozitifse çift eldiven/iğne güvenliği ve mononöritis multipleksli ekstremitelerde bası sinir hasarına karşı ekstra jel pedleme.',
      ],
      emergenceAndExtubation: [
        'Hipertansif piksiz, öksürüksüz ve ağrısız ekstübasyon (viseral anevrizma koruması!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Sistemik PAN ve majör cerrahide 24 saat HDU/YBÜ izlemi: tansiyon kontrolü, seri Hb/laktat, idrar çıkışı, karın muayenesi (gizli mezenterik iskemi veya retroperitoneal kanama!) ve bazal nörolojik kontrol.',
      ],
      analgesiaStrategy: [
        'Karaciğer güvenli dozda Parasetamol + titre Fentanil/opioid PCA + uygun yüzeyel infiltrasyon (NSAİİ’ler MUTLAK ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antihipertansifler, HBV antiviralleri ve stres doz sonrası bazal steroid kesintisiz sürdürülür.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif / Post-Op Spontan Viseral Mikroanevrizma Rüptürü (Wunderlich Sendromu) veya Akut Mezenterik İnfarkt',
    subtitle: 'Açıklanamayan Ani Şok + Düşen Hb veya Hızlı Laktik Asidozda Acil Müdahale',
    triggers: [
      'Entübasyon/ekstübasyon veya ağrı kaynaklı kontrolsüz hipertansif pik (renal/hepatik/mezenterik mikroanevrizma rüptürü!)',
      'Uzamış intraoperatif hipotansiyon veya hipovolemi (mezenterik bağırsak infarktı/perforasyonu!)',
    ],
    recognition: [
      'ANEVRİZMA RÜPTÜRÜ (WUNDERLİCH / İNTRAABDOMİNAL KANAMA): Cerrahi sahada belirgin kanama yokken açıklanamayan ani şok, hızlı Hb düşüşü, karın/yan distansiyonu ve yatak başı FAST USG’de serbest sıvı/retroperitoneal hematom!',
      'MEZENTERİK İNFARKT: İlerleyici açıklanamayan metabolik/laktik asidoz, oligüri ve uyanık hastada muayeneyle orantısız şiddetli karın ağrısı!',
    ],
    immediateSteps: [
      '1. MASİF HEMORAJİ RESÜSİTASYONU (MTP): Geniş 2 IV hat/santral erişim, 1:1:1 dengeli eritrosit/TDP/trombosit transfüzyonu, kalsiyum ve normotermi sağla; kanamayı artırmamak için permissif normotansiyon (SKB 85–100 mmHg) uygula!',
      '2. ACİL TANI & EMBOLİZASYON / CERRAHİ: Yatak başı FAST USG yap; stabilite sağlanınca acil kontrastlı Batın BT Anjiyografi + Girişimsel Radyoloji (selektif renal/hepatik/mezenterik koil embolizasyonu — ilk seçenek!) veya acil hasar kontrol laparotomisi aktive et!',
      '3. ADRENAL KRİZİ UNUTMA: Kanama dışlandıysa ve vazopresör direnci sürüyorsa IV Hidrokortizon 100 mg bolus ver ve mezenterik iskemi için acil genel cerrahi/laktat takibi başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon (MTP) Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Dar hemodinamik pencere (bazalin ± %15’i — HT pikinde viseral anevrizma rüptürü, hipotansiyonda bağırsak/koroner infarktı!) ve orta-majör cerrahide invaziv arter hattı planlandı',
    'Mononöritis multipleks (%60–70) ayrıntılı belgelendi; Süksinilkolin kesinlikle dışlanıp Sisatrakuryum (veya RSI’da Rokuronyum) seçildi',
    'Pre-op TTE + 5-derivasyon EKG (koroner arterit/KMP) kontrol edildi; NSAİİ ve nefrotoksikler yasaklandı',
    'Hepatit B (HBsAg/KCFT/INR) kontrol edildi, antiviral tedavi devam ettirildi ve personel güvenlik önlemleri alındı',
    'Stres doz IV Hidrokortizon, IV Pantoprazol, seri Hb/laktat izlemi ve acil MTP/girişimsel radyoloji farkındalığı kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Wegener / GPA (ANCA-Pozitif · Akciğer/Subglottik Tutulum Farkı)',
      href: '#arac=comorbidities&sub=granulomatosis-with-polyangiitis',
      badge: 'Vaskülit',
    },
    {
      label: 'Kawasaki Hastalığı (Diğer Orta Çaplı Arter Anevrizma Vasküliti)',
      href: '#arac=comorbidities&sub=kawasaki-disease',
      badge: 'Vaskülit',
    },
    {
      label: 'Hipertansiyon (Renovasküler HT & Perioperatif Kriz Kontrolü)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Gizli Koroner Arterit & Mİ Koruması)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Viseral Anevrizma Rüptürü)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif Stres Dozu & Adrenal Kriz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Viseral Anevrizma İçin HT Piki Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Entübasyon/Ekstübasyon HT Piki Baskılama)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Chung SA, Gorelik M, Langford CA, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Polyarteritis Nodosa. Arthritis Rheumatol. 2021;73(8):1384-1393.',
      type: 'guideline',
      note: 'PAN Five-Factor Score (FFS), HBV ilişkili vs idiyopatik PAN tedavisi, viseral anevrizmalar ve immünosüpresyon.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Polyarteritis Nodosa (ORPHA:767).',
      type: 'textbook',
      note: 'Viseral mikroanevrizma rüptürü (Wunderlich) vs mezenterik iskemi dar MAP penceresi, mononöritis multiplekste Süksinilkolin yasağı ve böbrek/HBV koruması.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Polyarteritis nodosa (ORPHA:767) & Guillevin L, et al. The Five-Factor Score revisited. Medicine (Baltimore). 2011.',
      type: 'orphan',
      note: 'ORPHA:767 orta çaplı arter vasküliti klinik profili ve prognostik organ tutulumları.',
    },
  ],
};
