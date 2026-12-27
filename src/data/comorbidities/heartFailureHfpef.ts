import { ComorbidityDefinition } from '../../types/comorbidities';

export const heartFailureHfpef: ComorbidityDefinition = {
  id: 'heart-failure-hfpef',
  name: 'Korunmuş EF’li KY (HFpEF · HFmrEF) ve Diyastolik Disfonksiyon (Evre I–III)',
  englishName:
    'Heart Failure with Preserved (HFpEF · LVEF ≥ 50%) & Mildly Reduced Ejection Fraction (HFmrEF · 41–49%) & Diastolic Dysfunction (Grades I–III) — Narrow Preload Window, Tachycardia/AF Intolerance & Flash Pulmonary Edema',
  shortCode: 'HFpEF / Diyastolik Disfonksiyon',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'endokrin_metabolik'],
  isOrphan: false,
  aliases: [
    'HFpEF',
    'HFmrEF',
    'Diyastolik Kalp Yetmezliği',
    'Diyastolik Disfonksiyon',
    'Diyastolik Bozukluk',
    'Korunmuş EF Kalp Yetmezliği',
    'Hafif Azalmış EF Kalp Yetmezliği',
    'Diastolic Heart Failure',
    'Diastolic Dysfunction',
    'Preserved Ejection Fraction',
    'Mildly Reduced Ejection Fraction',
    'Flash Pulmoner Ödem',
    'SCAPE',
    'Atriyal Kick',
    'H2FPEF',
    'Evre 1 Diyastolik',
    'Evre 2 Diyastolik',
    'Evre 3 Diyastolik',
    'Grade 1',
    'Grade 2',
    'Grade 3',
    'Bozulmuş Gevşeme',
    'Psödonormal',
  ],
  tags: [
    { label: '“LVEF %60 Normal!” Tuzağı! · Tüm KY’lerin ~%50’si · Sert Ventrikül & Dik Basınç-Hacim Eğrisi', tone: 'rose' },
    { label: 'Dar Preload Penceresi (Ne Kuru Ne Islak!) · Taşikardi & AF = Ani Çöküş (Atriyal Kick %30–40!)', tone: 'amber' },
    { label: 'Ani Hipertansiyon → Flash Pulmoner Ödem (SCAPE)! · Gereksiz İnotrop ZARARLI Olabilir!', tone: 'indigo' },
    { label: 'SGLT2i 3–4 Gün Önce Kes · HFmrEF (%41–49) Köprü · ESC 2023 · AHA/ACC 2024', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2023 HF Güncellemesi & ESC 2022 NCS · 2024 AHA/ACC Perioperatif Kılavuzu · ASE/EACVI Diyastolik Fonksiyon · Stoelting’s 8e',
  summary:
    'Korunmuş Ejeksiyon Fraksiyonlu Kalp Yetmezliği (HFpEF; LVEF ≥ %50, klasik adıyla diyastolik kalp yetmezliği) tüm kalp yetmezliği olgularının yaklaşık yarısını oluşturur ve özellikle ileri yaş, uzun süreli hipertansiyon, obezite, diyabet, atriyal fibrilasyon, KBH ve uyku apnesi hastalarında son derece sıktır. Anestezi pratiğindeki en büyük tuzak, EKO raporunda "LVEF %60" görülerek hastanın düşük riskli sanılmasıdır — oysa semptomatik HFpEF’in perioperatif mortalitesi HFrEF’e yakındır! Temel sorun sistolik pompalama değil, kalın ve sertleşmiş sol ventrikülün diyastolde gevşeyememesi ve yüksek basınçla dolmasıdır. Bu fizyoloji HFrEF’ten farklı dört mutlak kural doğurur: (1) ÇOK DAR PRELOAD PENCERESİ — küçük hacim kaybı ani derin hipotansiyon, 500–1000 mL fazla kristaloid ise dakikalar içinde flash pulmoner ödem yapar; (2) TAŞİKARDİ VE AF İNTOLERANSI — sert ventrikül doluşunun %30–40’ı atriyal kasılmaya ve diyastolik süreye bağımlıdır (kalp hızı 60–75/dk ve sinüs ritmi altın hedeftir!); (3) ANİ HİPERTANSİYON / AFTERLOAD SIÇRAMASI — ventrikülo-arteriyel sertlik nedeniyle laringoskopi, ağrı veya uyanma hipertansiyonu hızla flash pulmoner ödem (SCAPE) tetikler; (4) GEREKSİZ İNOTROP TUZAĞI — sistolik fonksiyon korunmuş olduğundan Dobutamin/Epinefrin taşikardi ve dar hipertrofik kavitede dinamik LVOT obstrüksiyonu yaparak durumu kötüleştirebilir. Hafif Azalmış EF’li KY (HFmrEF; LVEF %41–49) ise hem hafif sistolik düşüş hem diyastolik sertlik taşıyan ara fenotiptir ve SGLT2i dahil dörtlü KY tedavisinden yararlanır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — “LVEF %60 NORMAL!” TUZAĞI, DAR PRELOAD, TAŞİKARDİ/AF İNTOLERANSI VE FLASH PULMONER ÖDEM',
    message:
      '1) EKO’DA LVEF ≥ %50 OLMASI HASTANIN DÜŞÜK RİSKLİ OLDUĞU ANLAMINA GELMEZ! EVRE II–III DİYASTOLİK DİSFONKSİYON VE SEMPTOMATİK HFpEF YÜKSEK PERİOPERATİF PULMONER ÖDEM VE MACE RİSKİ TAŞIR! 2) TAŞİKARDİ (> 90/DK) VE AKUT HIZLI ATRİYAL FİBRİLASYON DİYASTOLİK DOLUŞU VE %30–40 ATRİYAL KATKIYI SİLER → ANİ HİPOTANSİYON + AKCİĞER ÖDEMİ (HEDEFLENEN KH: 60–75/DK, SİNÜS RİTMİ)! 3) ÇOK DAR SIVI PENCERESİ: KÜÇÜK FAZLA KRİSTALOİD HIZLA FLASH PULMONER ÖDEM, HİPOVOLEMİ İSE DERİN HİPOTANSİYON YAPAR! 4) ANİ HİPERTANSİYON (LARİNGOSKOPİ, AĞRI, EKSTÜBASYON) DİYASTOLİK GEVŞEMEYİ BOZAR VE SCAPE (FLASH ÖDEM) OLUŞTURUR → ERKEN IV NİTROGLİSERİN + KISA ETKİLİ BETA-BLOKER! 5) SGLT2 İNHİBİTÖRLERİ (EMPAGLİFLOZİN / DAPAGLİFLOZİN) HFpEF VE HFmrEF’TE DE BİRİNCİ BASAMAK TEDAVİDİR → ELEKTİFTEN 3–4 GÜN ÖNCE KESMEYİ UNUTMA!',
  },
  cockpitHighlights: [
    {
      label: 'Preload Penceresi',
      value: 'Çok Dar · Ne Kuru Ne Islak!',
      detail: 'Dik EDPVR eğrisi: küçük hacim kaybı = şok, 500–1000 mL fazla kristaloid = ani flash pulmoner ödem!',
      tone: 'rose',
    },
    {
      label: 'Hız & Ritim',
      value: 'Sinüs · 60–75/dk (AF ✕!)',
      detail: 'Sert LV’de atriyal kick doluşun %30–40’ı! Taşikardi ve akut AF anında dekompanse eder → Beta-bloker devam.',
      tone: 'amber',
    },
    {
      label: 'Hipertansiyon & İnotrop',
      value: 'SKB Sıçraması ✕ · İnotrop ✕',
      detail: 'Ani SKB artışı → flash ödem (SCAPE)! Korunmuş EF’te gereksiz Dobutamin/Epinefrin taşikardi ve LVOT darlığı yapar.',
      tone: 'indigo',
    },
    {
      label: 'İlaçlar & HFmrEF',
      value: 'SGLT2i 3 Gün Kes · NSAİİ ✕',
      detail: 'Empagliflozin/Dapagliflozin (ESC 2023 Class I) 3 gün önce kes! HFmrEF (%41–49): hafif sistolik + diyastolik hibrit.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Dik Diyastolik Basınç-Hacim Eğrisi (EDPVR) ve Bozulmuş Gevşeme: Normal bir sol ventrikül düşük doluş basıncıyla (< 12 mmHg) kolayca genişler. HFpEF’te miyosit hipertrofisi, interstisyel fibrozis ve kronik sistemik inflamasyon nedeniyle ventrikül sertleşmiştir (kompliyans ↓). Bu dik eğri üzerinde küçük bir volüm artışı LVEDP’yi aniden 25–30 mmHg’ye fırlatıp pulmoner kapiller hidrostatik ödeme yol açarken, küçük bir volüm kaybı (spinal vazodilatasyon, kanama) doluş basıncını hızla düşürüp atım hacmini çökertir.',
    'Atriyal Kick (%30–40) ve Diyastolik Süre Bağımlılığı: Pasif erken diyastolik doluş (E dalgası) yavaşladığı için ventrikül doluşunun büyük kısmı geç diyastolde sol atriyumun kasılmasına (A dalgası) bağımlı hale gelir. Kalp hızı yükseldiğinde diyastol süresi orantısız biçimde kısalır; yeni başlayan veya hızlanan atriyal fibrilasyon ise hem diyastolik süreyi kısaltır hem atriyal katkıyı tamamen yok ederek aynı anda hipotansiyon ve pulmoner ödem oluşturur.',
    'Ventrikülo-Arteriyel Sertlik ve Flash Pulmoner Ödem (SCAPE): HFpEF hastalarında yalnızca sol ventrikül değil, santral aort ve arter ağacı da serttir. Ağrı, laringoskopi, soğuk veya ekstübasyon sırasındaki ani katekolamin salınımı sistemik kan basıncını hızla yükseltir; artan afterload aktif diyastolik gevşemeyi (lusitropi) yavaşlatır, LVEDP fırlayarak dakikalar içinde sempatik çöküşlü akut akciğer ödemi (SCAPE / flash pulmoner ödem) geliştirir.',
    'Subendokardiyal İskemi Kısır Döngüsü: Yüksek LVEDP + kalınlaşmış duvar + taşikardi, epikardiyal koroner arterler tamamen açık olsa bile subendokardiyal perfüzyon basıncını (DBP − LVEDP) düşürür. Gelişen subendokardiyal iskemi ATP bağımlı diyastolik gevşemeyi daha da bozar ve ventrikülü daha da sertleştirir.',
    'Gereksiz İnotrop ve Dinamik Kavite Obliterasyonu Tuzağı: Küçük, kalın duvarlı, hiperdinamik bir HFpEF ventrikülünde hipotansiyonu Dobutamin veya Epinefrin ile tedavi etmeye çalışmak kalp hızını artırır, diyastolü kısaltır ve bazal septal hipertrofi varsa dinamik LVOT obstrüksiyonunu tetikleyerek tabloyu dramatik biçimde ağırlaştırır.',
    'HFmrEF (LVEF %41–49) Ara Fenotipi: İskemik KAH prevalansı yüksektir; hem hafif azalmış sistolik rezerv hem belirgin diyastolik sertlik içerir. Perioperatif yaklaşım HFrEF ve HFpEF ilkelerinin hibritidir (SGLT2i 3 gün önce kes, BB devam, düşük-normal afterload, taşikardi ve aşırı sıvıdan kaçınma).',
  ],
  severityClassification: {
    title: 'ASE/EACVI Diyastolik Disfonksiyon Evrelemesi ve HFmrEF/HFpEF Perioperatif Riski',
    rows: [
      {
        stage: 'Evre I Diyastolik Disfonksiyon (Bozulmuş Gevşeme)',
        criteria: 'E/A ≤ 0,8 · Normal istirahat LAP/LVEDP · E/e’ normal (< 10–14) · Çoğunlukla asemptomatik yaşlı/hipertansif hasta.',
        anestheticImplication:
          'İstirahat doluş basıncı normaldir, ancak doluş atriyal kasılmaya ve diyastolik süreye bağımlıdır. Taşikardi, hipovolemi ve akut AF’den kaçınılırsa genelde iyi tolere edilir.',
      },
      {
        stage: 'Evre II Diyastolik Disfonksiyon (Psödonormal Doluş)',
        criteria: 'E/A 0,8–2,0 + artmış sol atriyum basıncı (E/e’ > 14, LAVI > 34 mL/m², TR hızı > 2,8 m/sn).',
        anestheticImplication:
          'İstirahat LVEDP’si YÜKSEKTİR! Küçük sıvı yükü veya ani hipertansiyon kolayca pulmoner ödeme ilerler → sıkı sıvı kısıtlaması, KH 60–75/dk, sinüs ritmi ve yakın post-op izlem gerekir.',
      },
      {
        stage: 'Evre III Diyastolik Disfonksiyon (Restriktif Doluş — İleri HFpEF)',
        criteria: 'E/A ≥ 2,0 · Çok yüksek LVEDP · Belirgin sol atriyal dilatasyon + sıklıkla Grup 2 PH ve AF.',
        anestheticImplication:
          'Çok yüksek perioperatif flash pulmoner ödem, post-op solunum yetmezliği ve MACE riski! İndüksiyon öncesi arter hattı, sıkı övolemik/hedefe yönelik sıvı, erken Nitrogliserin + kısa etkili beta-bloker ve post-op YBÜ/ara YBÜ planı.',
      },
      {
        stage: 'HFmrEF (Hafif Azalmış EF · LVEF %41–49)',
        criteria: 'Semptomatik KY + LVEF %41–49 + sıklıkla eşlik eden KAH ve Evre II diyastolik disfonksiyon.',
        anestheticImplication:
          'Hibrit risk profili: Hem hafif sistolik depresyon riski (yüksek doz Propofol/volatil dikkat!) hem diyastolik sıvı/hız hassasiyeti gözetilir; dörtlü GDMT kuralları (SGLT2i 3 gün kes, BB devam) geçerlidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“LVEF %60, Sorun Yok” Yanılgısına Düşme — EKO’da Diyastolik Evre, E/e’, LAVI ve PAB’a Bak',
      content:
        'Özellikle yaşlı, hipertansif, obez, diyabetik veya dispneli bir hastada normal LVEF kalp yetmezliğini dışlamaz. EKO raporunda Evre II–III diyastolik disfonksiyon, yüksek E/e’ (> 14), genişlemiş sol atriyum (LAVI > 34 mL/m²), LV hipertrofisi ve yükselmiş PAB (Grup 2 PH) mutlaka aktif olarak aranmalıdır.',
    },
    {
      number: 2,
      title: 'Kalp Hızını 60–75/dk Aralığında ve Sinüs Ritminde Tut',
      content:
        'HFpEF’te taşikardi diyastolik doluş süresini keser, subendokardiyal iskemiyi tetikler ve pulmoner venöz basıncı fırlatır. Kronik beta-bloker mutlaka devam ettirilir; intraoperatif taşikardide derin analjezi + kısa etkili Esmolol kullanılır; hemodinamiyi bozan yeni hızlı AF’de gecikmeden senkronize kardiyoversiyon yapılır.',
    },
    {
      number: 3,
      title: 'Dar Preload Penceresine Saygı Göster — Ne Kuru Bırak Ne Sıvı Yükle',
      content:
        'Uzun pre-op açlıktan kaçın (berrak sıvı 2 saate kadar!) ama intraoperatif rutin "bolus kristaloid" alışkanlığını tamamen terk et. Küçük kontrollü sıvı yanıtları (100–250 mL) ve dinamik monitörizasyon (arter hattı + PPV/SVV veya TEE/FOZUS) ile dar övolemik pencere korunur.',
    },
    {
      number: 4,
      title: 'Ani Hipertansiyon Sıçramalarını Agresif Önle — Flash Pulmoner Ödem (SCAPE) Koruması',
      content:
        'Laringoskopi, turnike ağrısı ve ekstübasyon hipertansiyonu HFpEF’te dakikalar içinde flash pulmoner ödem yapar. Yumuşak opioid-destekli entübasyon, etkin multimodal/rejyonal analjezi ve gerekirse IV Nitrogliserin / Nikardipin / Esmolol ile SKB bazalin ±%15–20’sinde sabit tutulur.',
    },
    {
      number: 5,
      title: 'Korunmuş EF’te Refleks İnotrop Verme — Hipotansiyonda Önce Preload, Ritim ve SVR’ye Bak',
      content:
        'HFrEF’in aksine, HFpEF hastasındaki hipotansiyonun nedeni genelde sistolik güçsüzlük değil vazodilatasyon, göreceli hipovolemi veya taşikardi/AF’dir. Gereksiz Dobutamin/Epinefrin taşikardi ve dinamik LVOT obstrüksiyonu yapabilir; vazodilatasyon hipotansiyonunda düşük doz Fenilefrin veya Noradrenalin (kalp hızını yükseltmeden!) çok daha güvenlidir.',
    },
    {
      number: 6,
      title: 'SGLT2 İnhibitörünü 3–4 Gün Önce Kes ve NSAİİ’lerden Kesinlikle Kaçın',
      content:
        'ESC 2023 HF güncellemesiyle Empagliflozin ve Dapagliflozin HFpEF ve HFmrEF’te Class I (birinci basamak!) tedavi haline gelmiştir — ameliyat öncesi 3 gün (Ertugliflozin 4 gün) kesilmesi artık neredeyse her HFpEF hastasında kontrol edilmesi gereken zorunlu bir adımdır. NSAİİ’ler sodyum retansiyonu ve akut flash ödem/ABY nedeniyle yasaktır.',
    },
    {
      number: 7,
      title: 'Ekstübasyon ve Postoperatif 48–72 Saat Sıvı Mobilizasyonunu En Kritik An Olarak Yönet',
      content:
        'Uyanma sırasındaki sempatik deşarj (taşikardi + SKB > 180 mmHg) ve post-op 2.–3. günde üçüncü boşluktan sıvı geri emilimi HFpEF’te akut akciğer ödeminin en sık iki tetikleyicisidir. Pürüzsüz normotansif ekstübasyon, erken NIV erişimi ve negatif/nötr sıvı bilançosu hayati önem taşır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'down',
      target: 'Sinüs ritmi · 60–75/dk (taşikardi > 90/dk ve akut AF KESİNLİKLE önlenir!)',
      rationale:
        'Uzun diyastolik doluş süresi ve %30–40 atriyal katkı sert sol ventrikülün yeterli atım hacmi üretmesi için vazgeçilmezdir.',
    },
    {
      parameter: 'Preload (Önyük)',
      direction: 'avoid_swing',
      target: 'Dar övolemik pencere (ne hipovolemi ne hipervolemi; 100–250 mL küçük testlerle titre)',
      rationale:
        'Dik basınç-hacim ilişkisi nedeniyle küçük hacim dalgalanmaları bir uçta şoka, diğer uçta akut pulmoner ödeme sürükler.',
    },
    {
      parameter: 'Kan Basıncı & Afterload (SKB / DBP)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i · SKB sıçraması (< 150–160 mmHg) önlenir · DBP ≥ 65–70 mmHg korunur',
      rationale:
        'Ani SKB artışı gevşemeyi bozup flash ödem yapar; düşük DBP ise kalın duvarlı ve yüksek LVEDP’li ventrikülde subendokardiyal iskemi oluşturur (CPP = DBP − LVEDP).',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'stable',
      target: 'HFpEF: Bazali koru, gereksiz pozitif inotrop ✕ · HFmrEF: Miyokard depresanlarını kısıtla',
      rationale:
        'HFpEF’te sistolik pompa korunmuştur; beta-agonist inotroplar taşikardi, iskemi ve dinamik kavite daralması yaratır.',
    },
    {
      parameter: 'Oksijenasyon, Isı & Analjezi',
      direction: 'stable',
      target: 'SpO₂ ≥ %94 · Normokapni · T > 36,5 °C · Etkin ağrı kontrolü',
      rationale:
        'Hipoksi, soğuk titremesi ve ağrı sempatik fırtına + taşikardi + hipertansiyon üçlüsüyle hızla SCAPE (flash ödem) tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Deksketoprofen, Ketorolak, Diklofenak)',
        detail:
          'Sodyum/su tutulumu, sistemik kan basıncı artışı, diüretik direnci ve sık eşlik eden KBH zemininde akut böbrek hasarı + flash pulmoner ödem yapar.',
        alternative: 'Parasetamol, rejyonal blok/kateter, titre opioid.',
      },
      {
        agent: 'Gereksiz Pozitif İnotroplar (Dobutamin, Epinefrin, Dopamin) — İzole HFpEF’te',
        detail:
          'Taşikardi oluşturarak diyastolik doluşu kısaltır, subendokardiyal O₂ tüketimini artırır ve kalın/küçük sol ventrikülde dinamik LVOT obstrüksiyonu tetikleyebilir.',
        alternative: 'Vazodilatasyon hipotansiyonunda Fenilefrin veya düşük doz Noradrenalin (kalp hızını artırmadan MAP ve DBP’yi korur).',
      },
      {
        agent: 'Taşikardi Yapan Ajanlar (Ketamin Yüksek Doz, Panküronyum, Gereksiz Atropin, Efedrin Tekrarları)',
        detail:
          'Kalp hızını > 95–100/dk’ya çıkararak diyastolik doluş süresini keser, ani LVEDP artışı ve subendokardiyal iskemi başlatır.',
        alternative: 'Roküronyum + Sugammadeks, Etomidat/yavaş Propofol + opioid, Fenilefrin/Noradrenalin.',
      },
      {
        agent: 'Rutin Büyük Hacimli Kristaloid Ön Yükleme ("Preloading" / Liberal Sıvı)',
        detail:
          'Örneğin spinal öncesi 1000–1500 mL hızlı kristaloid verilmesi sert ventrikülde LVEDP’yi fırlatıp intraoperatif veya blok çözülünce flash pulmoner ödem yaratır.',
        alternative: 'Sınırlı dengeli sıvı + profilaktik düşük doz vazopresör infüzyonu (co-loading yerine vazopresör öncelikli!).',
      },
    ],
    caution: [
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi',
        detail:
          'Ani venodilatasyon dar preload penceresini hızla bozup ciddi hipotansiyon yapar; agresif sıvı ile düzeltmeye çalışmak blok geçince pulmoner ödeme dönüşür.',
        alternative: 'Kademeli titre epidural, düşük doz spinal + Fenilefrin/Noradrenalin infüzyonu veya periferik sinir bloğu.',
      },
      {
        agent: 'Desfluran',
        detail:
          'Hızlı konsantrasyon artışlarında sempatik aktivasyon ve taşikardi/hipertansiyon tetikleyebilir.',
        alternative: 'Sevofluran (≤ 1 MAK; nötr-hafif olumlu lusitropik profil) veya yavaş titre Propofol TIVA.',
      },
      {
        agent: 'HFmrEF (%41–49) Hastasında Yüksek Doz Negatif İnotroplar (Verapamil/Diltiazem, Yüksek Doz Propofol)',
        detail:
          'HFmrEF’te hafif sistolik rezerv kaybı bulunduğundan aşırı negatif inotrop düşük debiye yol açabilir; hız kontrolünde titre Beta-bloker daha öngörülebilirdir.',
        alternative: 'Düşük doz Esmolol / Metoprolol veya Amiodaron; kardiyostabil indüksiyon.',
      },
    ],
    preferred: [
      {
        agent: 'Esmolol (Kısa Etkili Beta-1 Bloker) ve Nitrogliserin (GTN)',
        detail:
          'HFpEF’te perioperatif taşikardi ve ani hipertansiyon/flash ödem krizinin en güvenli, saniyeler içinde titre edilebilen iki anahtar ilacıdır.',
      },
      {
        agent: 'Fenilefrin (veya Düşük Doz Noradrenalin) — İzole HFpEF Vazodilatasyon Hipotansiyonunda',
        detail:
          'Kalp hızını yükseltmeden (hatta hafifçe düşürerek!) diyastolik kan basıncını (DBP) ve subendokardiyal koroner perfüzyonu korur; aşırı hipertansiyona kaçmadan titre edilir.',
      },
      {
        agent: 'Sevofluran + Remifentanil / Fentanil (Opioid-Ağırlıklı Dengeli Anestezi)',
        detail:
          'Taşikardi ve hipertansiyon sıçramalarını etkin baskılar, diyastolik gevşemeyi olumsuz etkilemez ve kontrollü pürüzsüz uyanma sağlar.',
      },
      {
        agent: 'Periferik Sinir Blokları ve Titre Epidural Analjezi',
        detail:
          'Postoperatif ağrı kaynaklı sempatik deşarjı ve flash pulmoner ödem riskini belirgin azaltır (ASRA 2025 antikoagülan kurallarıyla!).',
      },
      {
        agent: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP) + IV Nitrogliserin (Akut Flash Ödemde)',
        detail:
          'SCAPE/flash pulmoner ödemde temel sorun sıvı fazlalığından çok vasküler yeniden dağılım ve afterload artışıdır; yüksek doz IV GTN + CPAP/BiPAP saatler yerine dakikalar içinde tabloyu çözer.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'SGLT2 İnhibitörleri (Empagliflozin, Dapagliflozin — ESC 2023 HFpEF/HFmrEF Class I!)',
        action: 'hold',
        actionLabel: 'ELEKTİFTE 3–4 GÜN ÖNCE KES!',
        timing: 'Empagliflozin / Dapagliflozin: cerrahiden 3 gün önce kes · Ertugliflozin: 4 gün önce kes; oral alım ve keton yokluğu sağlanınca yeniden başla',
        rationale:
          'HFpEF ve HFmrEF’in temel hastalığı değiştiren ilacıdır; açlık/cerrahi stresle normal glukozda dahi öglisemik DKA (eDKA) yapabileceğinden 3–4 gün ara zorunludur.',
      },
      {
        drugClass: 'Beta-Blokerler ve Hız Kontrol Ajanları (Bisoprolol, Metoprolol, Karvedilol · HFpEF’te Diltiazem/Verapamil)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Ameliyat sabahı az suyla alınır (kronik taşikardi/AF kontrolü korunur)',
        rationale:
          'Kesilmesi rebound taşikardi ve hızlı AF’ye yol açarak sert sol ventrikülde dakikalar içinde flash pulmoner ödem tetikler.',
      },
      {
        drugClass: 'ACEi / ARB / ARNI (Hipertansiyon, HFmrEF veya Eşlik Eden KAH/DM İçin)',
        action: 'individualize',
        actionLabel: 'YÜKSEK HİPOTANSİYON RİSKİNDE SABAH KES · REBOUND HT’YE DİKKAT',
        timing: 'Majör cerrahide sabah dozu (ARNI 24 saat) kesilebilir; ancak HFpEF’te rebound hipertansiyon flash ödem yapabileceğinden intraop/post-op SKB yakından izlenir ve 24–48 saatte geri başlanır',
        rationale:
          'İntraoperatif vazopleji ile postoperatif hipertansif flash ödem arasındaki denge dikkatle yönetilmelidir.',
      },
      {
        drugClass: 'Diüretikler (Furosemid, Torsemid, Tiyazidler, MRA)',
        action: 'individualize',
        actionLabel: 'VOLÜM DURUMUNA GÖRE BİREYSELLEŞTİR',
        timing: 'Övolemik HFpEF hastasında sabah loop/tiyazid diüretiği genelde atlanır (dar preload penceresi → hipovolemi!); konjesyon varsa verilir',
        rationale:
          'Aşırı diürez HFpEF’te preload’ı kritik eşiğin altına çekip ciddi hipotansiyon ve böbrek hasarı oluşturabilir.',
      },
      {
        drugClass: 'DOAK / Varfarin (Eşlik Eden Atriyal Fibrilasyon Nedeniyle Çok Sık!)',
        action: 'individualize',
        actionLabel: 'ASRA 2025 / CERRAHİ KANAMA RİSKİNE GÖRE PLANLA',
        timing: 'İşlem kanama riski, nöraksiyel planı ve eGFR’ye göre 24–72 saat önce kesim (DOAK) veya INR kontrolü (Varfarin)',
        rationale:
          'HFpEF hastalarının %40–60’ında atriyal fibrilasyon eşlik eder; antikoagülan kesim penceresi nöraksiyel güvenlik için şarttır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Dekompanse HFpEF / Yakın Dönem Flash Pulmoner Ödem veya İstirahat Dispnesi (NYHA IV)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE',
      detail:
        'Dekompanse HFpEF’in perioperatif mortalite ve solunum yetmezliği riski HFrEF kadar yüksektir; övolemi ve SKB/hız kontrolü sağlanana kadar elektif cerrahi ertelenir.',
    },
    {
      condition: 'Kontrolsüz Ağır Hipertansiyon (SKB ≥ 180 veya DKB ≥ 110 mmHg) + Evre II–III Diyastolik Disfonksiyon',
      decision: 'defer',
      decisionLabel: 'ERTELE — Kan Basıncı Optimizasyonu',
      detail:
        'Yüksek bazal arteriyel sertlik zemininde indüksiyon/ekstübasyon dalgalanmaları yüksek olasılıkla SCAPE (flash pulmoner ödem) tetikler.',
    },
    {
      condition: 'Kontrolsüz Hızlı Atriyal Fibrilasyon (Ventrikül Hızı > 100–110/dk)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Hız / Ritim Kontrolü',
      detail:
        'Hızlı AF diyastolik doluşu ve atriyal katkıyı yok ettiği için indüksiyonda ağır hipotansiyon ve akciğer ödemi gelişir.',
    },
    {
      condition: 'Stabil Kompanse HFpEF / HFmrEF (Övolemik, SKB Kontrollü, KH 60–80/dk, SGLT2i 3 Gün Önce Kesilmiş)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Diyastolik Koruma Protokolüyle',
      detail:
        'Dar preload yönetimi, hız/SKB kontrolü ve NSAİİ’siz analjezi ile güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '“LVEF normal” ifadesine aldanmadan efor dispnesi, ortopne, gece öksürüğü, ayak bileği ödemi ve geçirilmiş "ani tansiyon yükselmesiyle akciğer ödemi" (flash ödem!) öyküsünü özellikle sorgula.',
        'HFpEF fenotip eşlikçilerini tara: İleri yaş, uzun süreli HT, obezite, tip 2 DM, atriyal fibrilasyon, KBH, OUA/OSAS (post-op hipoksi + sempatik sıçrama riski!).',
        'SGLT2 inhibitörü (Empagliflozin/Dapagliflozin) ve AF antikoagülanlarının son alım tarihini mutlaka doğrula.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik EKO detaylarını incele: LVEF yanında diyastolik disfonksiyon evresi (Evre I–III), E/e’ oranı (> 14!), LAVI (> 34 mL/m²), LV duvar kalınlığı/bazal septal hipertrofi (LVOT riski!) ve tahmini PAB (Grup 2 PH!).',
        '12 derivasyonlu EKG (sinüs vs AF, LVH/strain bulguları, iletim durumu), pre-op K⁺/Mg²⁺/kreatinin/eGFR, Hb ve orta-majör cerrahide bazal NT-proBNP + hs-cTn (not: obez HFpEF hastalarında NT-proBNP yalancı düşük çıkabilir!).',
      ],
      optimizationAndConsults: [
        'Evre III diyastolik disfonksiyon, eşlik eden Grup 2 PH veya yakın dönem flash ödem öyküsünde kardiyoloji konsültasyonu ve post-op monitörize yatak planlanır.',
        'Kardiyak amiloidoz kırmızı bayrakları varsa (kalın duvar + EKG’de düşük voltaj, karpal tünel öyküsü, otonom hipotansiyon, açıklanamayan nöropati) kardiyoloji ile amiloidoz yönünden değerlendirme istenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir blokları ve kademeli titre epidural (yüksek tek-doz spinal değil!) mükemmel ağrı/afterload kontrolü sağlar.',
        'Genel anestezide Sevofluran + Remifentanil/Fentanil gibi hız ve SKB’yi pürüzsüz kontrol eden, taşikardi yapmayan rejim tercih edilir.',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG (ST analizi + ritim), SpO₂, ETCO₂, ısı ve idrar çıkışı.',
        'Evre II–III diyastolik disfonksiyon, eşlik eden PH veya orta-majör cerrahide düşük eşikle invaziv arter hattı (anlık SKB/DBP kontrolü ve dinamik sıvı titrasyonu — AF varsa PPV/SVV güvenilmezdir, FOZUS/TEE kullanılır!).',
      ],
      airwayManagement: [
        'Laringoskopi hipertansiyonu ve taşikardisini tamamen köreltmek için yeterli opioid + IV Lidokain + hazır Esmolol/Nitrogliserin kullanılır.',
        'Eşlik eden obezite/OUA sıktır → baş elevasyonlu (ramped) pozisyonda tam preoksijenasyon.',
      ],
      inductionAndMaintenance: [
        'Kademeli indüksiyon (Etomidat veya yavaş titre Propofol + opioid); indüksiyon hipotansiyonunda aşırı sıvı yüklemek yerine düşük doz Fenilefrin veya Noradrenalin ile DBP ve kalp hızı (60–75/dk) korunur.',
        'İntraoperatif hipertansiyon/taşikardide önce anestezi/analjezi derinleştirilir; devam ederse Esmolol (10–30 mg IV bolus / infüzyon) ve Nitrogliserin (10–100 mcg/dk) titre edilir.',
      ],
      ventilationFluidPosition: [
        'Kısıtlı/hedefe yönelik dengeli kristaloid (küçük 100–250 mL testler, net pozitif balanstan kaçınma!); lüzumsuz "preloading" yapılmaz.',
        'Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 5–8 cmH₂O), normoksi, normokapni ve aktif ısıtma (> 36,5 °C).',
        'Laparoskopide kademeli düşük basınçlı pnömoperitonyum (8–12 mmHg — ani SVR yükselmesini önle!).',
      ],
      emergenceAndExtubation: [
        'HFpEF’te en yüksek flash pulmoner ödem anı ekstübasyondur! Ağrısız, normotermik, düşük doz Remifentanil/Esmolol veya GTN destekli, SKB ve kalp hızı sıçramadan pürüzsüz ekstübasyon yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Evre II–III diyastolik disfonksiyon veya majör cerrahide 24–48 saat yakın SpO₂, ritim, SKB ve katı sıvı bilançosu izlemi; post-op 24/48. saat hs-cTn.',
        'OUA eşlik ediyorsa hastanın kendi CPAP cihazı derlenme odasından itibaren takılır (hipoksi + negatif intratorasik basınç flash ödemi tetikler!).',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz multimodal analjezi (rejyonal blok/kateter + Parasetamol + dikkatle titre opioid); kontrolsüz ağrı dakikalar içinde hipertansif flash pulmoner ödem yapar.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op 24–72. saat sıvı mobilizasyon fazında solunum sıkıntısı veya kilo/balans artışı yakından izlenir; gerekirse erken IV Furosemid ve NIV uygulanır.',
        'Beta-bloker kesintisiz sürdürülür; antihipertansifler ve SGLT2i (oral alım/keton yokluğu netleşince) gecikmeden geri başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'asymptomatic-diastolic-dysfunction-guide',
      title: 'Pre-op EKO’da Asemptomatik Diyastolik Disfonksiyon Gördüm (Evre I vs II vs III) — Ne Yapmalıyım?',
      badge: 'Pre-op Karar Rehberi',
      tone: 'teal',
      items: [
        'Asemptomatik Evre I (Bozulmuş Gevşeme · E/A ≤ 0,8, normal E/e’ ve normal LAVI): Yaşlanma, HT veya DM ile çok sık görülen izole EKO bulgusudur; tek başına kalp yetmezliği değildir! Elektif cerrahiyi ERTELEME ve gereksiz kardiyoloji konsültasyonu isteme. Anestezi notu: Taşikardi (> 90–100/dk), yeni AF ve derin hipovolemiden kaçınman yeterlidir.',
        'Asemptomatik Evre II (Psödonormal · E/e’ > 14, LAVI > 34 mL/m², TR > 2,8 m/sn): Hasta nefes darlığı tarif etmese bile istirahat LVEDP’si YÜKSEKTİR (gizli konjesyon!). Perioperatif flash pulmoner ödem ve post-op AF riski anlamlı artar → fiilen HFpEF gibi yönet (dar preload, 60–75/dk sinüs ritmi, NSAİİ ✕, kontrollü ekstübasyon, orta-majör cerrahide arter hattı ve post-op 24–48 saat yakın takip).',
        'Asemptomatik veya Semptomatik Evre III (Restriktif Doluş · E/A ≥ 2,0): Çok sert sol ventrikül ve ciddi artmış doluş basıncı! Kardiyak amiloidoz / ileri restriktif kardiyomiyopati veya gizli dekompansasyon dışlanmalı; orta-yüksek riskli cerrahide mutlaka kardiyoloji değerlendirmesi, indüksiyon öncesi arter hattı ve post-op YBÜ/ara YBÜ planlanmalıdır.',
      ],
    },
    {
      id: 'diastolic-echo-doppler-10sec',
      title: '10 Saniyede Diyastolik EKO Doppler Okuma Kartı (ASE/EACVI — LVEDP Normal mi Yüksek mi?)',
      badge: 'EKO Okuma',
      tone: 'amber',
      items: [
        '4 Temel Kriter (Normal LVEF’te ≥ 3 pozitifse diyastolik disfonksiyon kesin; 2 pozitifse belirsiz): (1) Septal e’ < 7 cm/sn veya Lateral e’ < 10 cm/sn; (2) Ortalama E/e’ > 14 (LVEDP yüksekliğinin en pratik tek parametresi!); (3) Sol atriyum hacim indeksi LAVI > 34 mL/m² (kronik yüksek doluş basıncının "HbA1c"si!); (4) Triküspit regürjitasyon hızı TR > 2,8 m/sn (tahmini sPAB > 35 mmHg).',
        'E/A Oranı Tuzağı (Psödonormalizasyon!): Evre I’de E/A ≤ 0,8’dir; hastalık ağırlaşıp Evre II’ye geçince artan sol atriyum basıncı E dalgasını tekrar yükseltir ve E/A "normal gibi" (0,8–2,0) görünür! Gerçek normali Evre II’den ayıran şey düşük doku Doppler e’ ve yüksek E/e’ (> 14) + geniş LAVI’dir.',
        'Restriktif Kırmızı Bayrak (Evre III): E/A ≥ 2,0 ve kısa deselerasyon zamanı (DT < 150–160 msn) → ileri sertlik, yüksek mortalite ve ekstübasyonda çok yüksek flash pulmoner ödem riski!',
      ],
    },
    {
      id: 'hfpef-vs-hfref-comparison',
      title: 'Yatak Başı Hızlı Kıyaslama: HFpEF (LVEF ≥ %50) vs HFrEF (LVEF ≤ %40)',
      badge: 'Hemodinamik Ayrım',
      tone: 'indigo',
      items: [
        'Hipotansiyon Tedavisi: HFrEF’te düşük doz Noradrenalin + gerekirse inotrop (Dobutamin/Milrinon); saf HFpEF’te ise gereksiz inotrop ZARARLI olabilir — önce hız/ritim ve küçük preload kontrol edilir, vazodilatasyonda Fenilefrin/Noradrenalin tercih edilir.',
        'Kalp Hızı Hassasiyeti: HFrEF’te ağır bradikardi düşük debi yapar (60–85/dk hedef); HFpEF’te ise taşikardi (> 90/dk) ve yeni AF çok daha ölümcüldür (60–75/dk ve sinüs ritmi hedef!).',
        'Sıvı Penceresi: Her ikisinde de aşırı sıvı 48–72. saatte ödem yapar; ancak HFpEF’te dik diyastolik eğri nedeniyle hem kuruluk hem 500–1000 mL fazlalık çok daha keskin ve ani (dakikalar içinde!) hemodinamik uçlara savurur.',
        'Biyobelirteç Tuzağı: Obez HFpEF hastalarında artmış adipoz doku klirensi nedeniyle NT-proBNP/BNP normal veya yalnızca hafif yüksek çıkabilir — düşük BNP obez hastada HFpEF’i DIŞLAMAZ!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Ekstübasyon Dönemi Flash Pulmoner Ödem (SCAPE) ve Akut Hızlı AF Krizi',
    subtitle: 'HFpEF hastasında ani SKB > 180 mmHg veya yeni hızlı AF (> 110–130/dk) ile dakikalar içinde gelişen ağır hipoksemi ve köpüklü ödem',
    triggers: [
      'Laringoskopi, yetersiz analjezi, turnike ağrısı veya ekstübasyon sırasındaki ani hipertansiyon (SCAPE)',
      'Yeni başlayan hızlı atriyal fibrilasyon (atriyal kick kaybı + kısa diyastol)',
      '500–1000 mL hızlı kristaloid / kan ürünü yüklenmesi veya spinal blok çözülünce venöz dönüş artışı',
    ],
    recognition: [
      'Ani SKB sıçraması (> 170–180 mmHg) veya yeni hızlı AF (> 110/dk) eşliğinde dakikalar içinde düşen SpO₂',
      'Yükselen hava yolu basınçları, yaygın bilateral raller, pembe köpüklü sekresyon ve akciğer USG’de yaygın B-çizgileri',
      'EKG’de yeni ST depresyonu (subendokardiyal iskemi!) veya P dalgası kaybıyla düzensiz taşikardi',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, hasta entübe değilse derhal yüksek akımlı oksijen + baş 45° elevasyon ve erken CPAP/BiPAP (5–10 cmH₂O PEEP) başlat; entübeyse PEEP’i 8–10 cmH₂O’ya titre et ve tüm IV idame sıvılarını KES!',
      'Yüksek kan basıncı (SKB > 160 mmHg — SCAPE!) varsa 1. HAMLE HIZLI VAZODİLATASYONDUR: IV Nitrogliserin (GTN — 50–100 mcg bolus gerekirse ardından 20–150 mcg/dk infüzyon!) ile arteriyel ve venöz yükü dakikalar içinde kır.',
      'Taşikardi (> 100/dk) eşlik ediyorsa IV Esmolol (10–30 mg titre) ile diyastolik doluş süresini geri kazan; hemodinamiyi bozan yeni hızlı AF varsa gecikmeden senkronize elektriksel kardiyoversiyon uygula (sinüs ritmi/atriyal kick’i geri getir!).',
      'Gerçek volüm fazlalığı / pozitif sıvı dengesi varsa IV Furosemid (20–40 mg) ekle (not: saf hipertansif SCAPE’de agresif diürez tek başına geç kalır ve sonrasında hipovolemik şok yapabilir — önce GTN + NIV!).',
      'Gereksiz Dobutamin/Epinefrin VERME! Ağrı ve hipoksiyi gider, 12 derivasyonlu EKG + hs-cTn + AKG/K⁺ al ve hastayı YBÜ’ye al.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-edema',
    portalEmergencyLabel: 'Akciğer Ödemi (CPE & SCAPE) Monografisine Git',
  },
  quickChecklist: [
    'EKO’da yalnızca LVEF’e değil; diyastolik evre (Evre I–III), E/e’ (> 14), LAVI, bazal septal kalınlık ve PAB’a bakıldı.',
    'SGLT2 inhibitörü (Empagliflozin/Dapagliflozin) 3–4 gün önce kesildi; Beta-bloker ameliyat sabahı verildi; AF varsa antikoagülan kesim süresi doğrulandı.',
    'NSAİİ’ler, rutin büyük kristaloid ön yüklemesi, taşikardi yapan ajanlar ve gereksiz inotroplar yasaklandı.',
    'Hedefler belirlendi: Sinüs ritmi, KH 60–75/dk, dar övolemik pencere, SKB bazalin ±%15’i ve DBP ≥ 65–70 mmHg.',
    'Laringoskopi ve ekstübasyon hipertansiyonuna karşı hazır IV Nitrogliserin, Esmolol ve vazodilatasyon hipotansiyonuna karşı Fenilefrin/Noradrenalin kuruldu.',
    'Evre II–III veya orta-majör cerrahide arter hattı + aktif ısıtma (> 36,5 °C) + NSAİİ’siz rejyonal/multimodal analjezi planlandı.',
    'Post-op erken NIV/CPAP (özellikle OUA varsa!), 24–48. saat hs-cTn ve 48–72. saat sıvı mobilizasyon takibi organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (Sistolik KY & GDMT Karşılaştırması)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (ADHF · Sıcak-Islak vs Soğuk-Islak)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (Grup 2 PH İlerlemesi & RV Koruması)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Restriktif KMP & Kardiyak Amiloidoz (Evre III Kırmızı Bayrağı · Digoksin/CCB ✕)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Hipertrofik Kardiyomiyopati — HCM / HOCM (LVOT/SAM & Dolu-Yavaş-Sıkı)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Akciğer Ödemi (SCAPE / Flash Pulmoner Ödem Protokolü)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Hipertansiyon (Perioperatif SKB & Rebound HT Yönetimi)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Atriyal Fibrilasyon (Atriyal Kick & Hız/Ritim Kontrolü)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 2 Sol Kalp / HFpEF İlişkili PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OUA / OSAS (Sık HFpEF Eşlikçisi)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Non-İnvaziv Ventilasyon — NIV (SCAPE / Flash Ödemde 1. Basamak)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Ventilasyon',
    },
    {
      label: 'MACE Risk Hesaplayıcı (RCRI / Gupta)',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Skor',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin (SCAPE & Hipertansif Kriz)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol (Taşikardi & Ekstübasyon Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid (Gerçek Sıvı Yüklenmesi / Mobilizasyon Fazı)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'McDonagh TA, Metra M, Adamo M, et al. 2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2023;44(37):3627-3639.',
      type: 'guideline',
      note: 'HFpEF (LVEF ≥ %50) ve HFmrEF (%41–49) tanı kriterleri ve SGLT2 inhibitörlerinin (Empagliflozin/Dapagliflozin) Class I birinci basamak önerisi.',
    },
    {
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC Perioperative Cardiovascular Management for Noncardiac Surgery & Halvorsen S, et al. 2022 ESC NCS Guidelines.',
      type: 'guideline',
      note: 'HFpEF’in yüksek perioperatif riski, SGLT2i 3–4 gün önce kesimi, beta-bloker devamı ve biyobelirteç sürveyansı.',
    },
    {
      citation:
        'Nagueh SF, Smiseth OA, Appleton CP, et al. Recommendations for the Evaluation of Left Ventricular Diastolic Function by Echocardiography (ASE/EACVI). J Am Soc Echocardiogr. 2016;29(4):277-314.',
      type: 'guideline',
      note: 'Diyastolik disfonksiyon Evre I–III, E/e’ > 14, LAVI > 34 mL/m² ve artmış doluş basıncı kriterleri.',
    },
    {
      citation:
        'Kittleson MM, Panjrath GS, Amancherla K, et al. 2023 ACC Expert Consensus Decision Pathway on Management of Heart Failure With Preserved Ejection Fraction. J Am Coll Cardiol. 2023;81(18):1835-1878.',
      type: 'guideline',
      note: 'HFpEF fenotipleri, obezitede yalancı düşük BNP uyarısı, kardiyak amiloidoz kırmızı bayrakları ve komorbidite yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Diastolic Heart Failure & Perioperative Hemodynamics.',
      type: 'textbook',
      note: 'Dik EDPVR eğrisi, atriyal kick bağımlılığı, SCAPE/flash pulmoner ödem mekanizması ve inotrop tuzağı.',
    },
  ],
};
