import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypertension: ComorbidityDefinition = {
  id: 'hypertension',
  name: 'Hipertansiyon (Kronik & Perioperatif Kan Basıncı Yönetimi)',
  englishName: 'Chronic Hypertension & Perioperative Blood Pressure Management',
  shortCode: 'HT',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'HT',
    'Hipertansiyon',
    'Esansiyel Hipertansiyon',
    'Yüksek Tansiyon',
    'Evre 3 Hipertansiyon',
    'Perioperatif Hipertansiyon',
    'Hypertension',
    'ACEi ARB',
    'STOP-or-NOT',
    'POISE-3',
  ],
  tags: [
    { label: 'Erteleme ≥ 180/110', tone: 'amber' },
    { label: 'OAB ≥ 65 / Bazal ±%20', tone: 'sky' },
    { label: 'Beta-Bloker Devam', tone: 'rose' },
    { label: 'STOP-or-NOT 2024', tone: 'teal' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC 2024 · ESC/ESAIC 2022 · STOP-or-NOT · POISE-3',
  summary:
    'Anestezide kronik hipertansiyonun temel sorunu yüksek bazal tansiyonun kendisinden çok, eşlik eden hedef organ hasarı (LVH, KAH, KBH, serebrovasküler hastalık), sağa kaymış serebral/renal otoregülasyon eğrisi ve görece volüm kontraksiyonuna bağlı şiddetli perioperatif kan basıncı dalgalanmalarıdır (indüksiyon hipotansiyonu ↔ laringoskopi hipertansiyonu).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI',
    message:
      'Cerrahi günü YENİ beta-bloker BAŞLAMA (POISE-1: hipotansiyon, inme ve mortalite artışı). Kronik beta-bloker ve klonidini ANİ KESME (rebound hipertansiyon/taşikardi ve iskemi). Kronik HT’de kısa süreli derin hipotansiyon (OAB < 60–65 mmHg veya bazalden >%20–30 düşüş), orta düzey hipertansiyondan çok daha tehlikelidir (MINS, AKI, inme).',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Erteleme Eşiği',
      value: '≥ 180 / 110 mmHg',
      detail: 'Evre 1–2 (<180/110) tek başına iptal nedeni değildir (AHA/ACC 2024 · ESC 2022)',
      tone: 'amber',
    },
    {
      label: 'İntra-op OAB Hedefi',
      value: '≥ 65 mmHg · Bazal ±%20',
      detail: 'Kontrolsüz kronik HT’de otoregülasyon alt sınırı sağa kaymıştır',
      tone: 'sky',
    },
    {
      label: 'Beta-Bloker & Klonidin',
      value: 'Ameliyat Sabahı DEVAM',
      detail: 'Ani kesme rebound krize yol açar; cerrahi günü yeni BB başlanmaz',
      tone: 'rose',
    },
    {
      label: 'ACEi / ARB (RAS İnh.)',
      value: 'Bireyselleştir (STOP-or-NOT)',
      detail: '2024 RKÇ: 48 sa kesme vs devamda majör sonlanım eşit (%22 vs %22)',
      tone: 'teal',
    },
  ],
  pathophysiologyPoints: [
    'Sağa Kaymış Otoregülasyon: Kronik kontrolsüz hipertansiyonda serebral (ve renal) otoregülasyon eğrisi sağa kayar (normalde ~50–150 mmHg olan alt sınır örn. 70–80 mmHg’ye yükselebilir). Bu nedenle normotansif hastada tolere edilen OAB 60 mmHg, ağır kronik HT hastasında serebral veya renal hipoperfüzyona neden olabilir (Stoelting 8. Baskı).',
    'Görece İntravasküler Volüm Kontraksiyonu & Hemodinamik Labilite: Artmış sempatik tonus ve kronik arteriyoler vazokonstriksiyon nedeniyle efektif intravasküler hacim görece azalmıştır. Anestezi indüksiyonuyla sempatik tonus aniden kalktığında belirgin hipotansiyon, laringoskopi veya ağrılı uyaranla ise abartılı hipertansif sıçrama görülür.',
    'Konsantrik Sol Ventrikül Hipertrofisi (LVH) & Diyastolik Disfonksiyon: Katılaşmış sol ventrikül diyastolik doluş için yeterli ön yüke ve atriyal katkıya (sinüs ritmi) bağımlıdır. Taşikardi hem diyastolik doluş süresini kısaltır hem de hipertrofik miyokardda subendokardiyal oksijen sunum/tüketim dengesini bozarak Tip 2 MI / MINS riskini artırır.',
    'Sekonder Hipertansiyon Taraması: Genç yaş (<40), ani başlangıçlı/dirençli HT, hipokalemi (primer hiperaldosteronizm), paroksismal baş ağrısı-terleme-çarpıntı (feokromositoma), üst-alt ekstremite KB farkı (aort koarktasyonu) veya ağır OUA bulguları varsa elektif cerrahi öncesi altta yatan neden mutlaka dışlanmalıdır.',
  ],
  severityClassification: {
    title: 'ESC/ESH Evrelemesi ve Perioperatif Karar Karşılığı',
    rows: [
      {
        stage: 'Evre 1 HT',
        criteria: 'SKB 140–159 ve/veya DKB 90–99 mmHg',
        anestheticImplication: 'Tek başına perioperatif kardiyovasküler riski belirgin artırmaz; elektif cerrahi ERTELENMEZ.',
      },
      {
        stage: 'Evre 2 HT',
        criteria: 'SKB 160–179 ve/veya DKB 100–109 mmHg',
        anestheticImplication: 'Hedef organ hasarı yoksa elektif cerrahi ERTELENMEZ; indüksiyon/laringoskopi labilitesine hazırlıklı olunur.',
      },
      {
        stage: 'Evre 3 HT (Şiddetli)',
        criteria: 'SKB ≥ 180 ve/veya DKB ≥ 110 mmHg',
        anestheticImplication: 'Elektif cerrahinin ertelenmesi, hedef organ hasarı (HMOD) taraması ve ayaktan KB optimizasyonu değerlendirilir.',
      },
      {
        stage: 'Hipertansif Acil (Emergency)',
        criteria: 'Ciddi KB yüksekliği + akut hedef organ hasarı (göğüs ağrısı, AC ödemi, inme, diseksiyon, AKI)',
        anestheticImplication: 'Yaşam kurtarıcı acil cerrahi hariç elektif/yarı-acil girişim KESİN ERTELENİR; acil IV titrasyon ve yoğun bakım yönetimi gerekir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Evre 1–2 Hipertansiyonda Elektif Vakayı Erteleme; Evre 3’ü (≥ 180/110) Sorgula',
      content:
        'Evre 1–2 HT (< 180/110 mmHg) tek başına elektif cerrahi iptal nedeni değildir (ESC 2022 Class III, AAGBI/BHS 2016). Birinci basamakta belgelenmiş KB < 160/100 mmHg ise ameliyat günü beyaz önlük yüksekliği nedeniyle iptal yapılmamalıdır. Poliklinikte sürekli ≥ 180/110 mmHg (Evre 3) saptanırsa hedef organ hasarı taranır ve elektif cerrahiyi erteleyip optimize etmek değerlendirilir.',
    },
    {
      number: 2,
      title: 'Ölçüm Tekniğini ve Beyaz Önlük Etkisini Doğrula',
      content:
        'Karar vermeden önce hasta 5 dk sakin ortamda dinlendirilmeli, kol kalp hizasında desteklenmeli, üst kol çevresine uygun manşon seçilmeli (dar manşon 10–30 mmHg yalancı yüksek ölçer) ve en az 2–3 ölçümün ortalaması alınmalıdır.',
    },
    {
      number: 3,
      title: 'Kronik Beta-Bloker ve Klonidini Asla Ani Kesme; Cerrahi Günü Yeni Beta-Bloker Başlama',
      content:
        'Kronik beta-blokerler ameliyat sabahı mutlaka verilir (ESC 2022 Class I). Klonidinin ani kesilmesi 12–48 saat içinde ağır rebound hipertansif krize yol açar. Öte yandan cerrahi günü yüksek doz yeni beta-bloker başlanması inme ve mortaliteyi artırdığı için kontrendikedir (POISE-1, ESC Class III).',
    },
    {
      number: 4,
      title: 'ACEi / ARB Yönetimini STOP-or-NOT (2024) ve Hasta Profiline Göre Bireyselleştir',
      content:
        'STOP-or-NOT RKÇ (JAMA 2024, n=2.222) majör non-kardiyak cerrahi öncesi RAS inhibitörlerini 48 saat kesme ile devam ettirme arasında 28 günlük mortalite + majör komplikasyonda fark olmadığını gösterdi (%22 vs %22). Kalp yetersizliği/düşük EF’de devam önceliklidir; izole HT’de majör sıvı şifti veya nöraksiyel blok planlanıyorsa cerrahi sabahı ara vermek intraoperatif hipotansiyon epizodlarını azaltmak için makul bir seçenektir.',
    },
    {
      number: 5,
      title: 'Hipotansiyondan Korunmak, Hafif Hipertansiyonu Bastırmaktan Daha Önceliklidir',
      content:
        'İntraoperatif OAB < 60–65 mmHg (veya hastanın dinlenme bazalinden >%20–30 düşüş) miyokard hasarı (MINS), akut böbrek hasarı (AKI) ve inme ile doğrudan ilişkilidir. Kronik ağır HT hastalarında sağa kaymış otoregülasyon nedeniyle bazal değerin ±%10–20 bandında kalmak ve özellikle indüksiyon sonrası derin düşüşleri önlemek esastır.',
    },
    {
      number: 6,
      title: 'Akut Perioperatif Hipertansiyonda Önce Sebebi Tedavi Et, Sonra Yavaş Titre Et',
      content:
        'İntraoperatif veya PACU’da ani KB yükselmesinde antihipertansife uzanmadan önce mutlaka geri döndürülebilir nedenleri (yüzeyel anestezi, ağrı, mesane distansiyonu, hipoksi/hiperkapni, titreme/hipotermi, ilaç hatası) düzelt. İlaç gerektiğinde sublingual nifedipin gibi kontrolsüz ajanlar yerine kısa etkili titre edilebilir IV ajanlar (esmolol, nikardipin, labetalol, nitrogliserin) kullan.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (OAB)',
      direction: 'avoid_swing',
      target: '≥ 65 mmHg (veya dinlenme bazalinin ±%10–20’si)',
      rationale:
        'AHA/ACC 2024 en az OAB ≥ 60–65 mmHg (SKB ≥ 90 mmHg) önerir. Kontrolsüz kronik HT’de sağa kaymış otoregülasyon nedeniyle bazalden >%20–30 düşüşten kaçınılmalıdır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: '60–80 atım/dk · Sinüs ritmi korunmalı',
      rationale:
        'LVH ve diyastolik disfonksiyonlu kalpte taşikardi subendokardiyal perfüzyonu bozar ve miyokard O₂ tüketimini (MVO₂) hızla artırır.',
    },
    {
      parameter: 'Ön Yük (Preload / Volüm)',
      direction: 'stable',
      target: 'Övolemi (açlık açığı dikkatli yerine konmalı)',
      rationale:
        'Kronik HT hastaları görece volüm kontraktedir; açlık + indüksiyon vazodilatasyonu derin hipotansiyona neden olur, ancak LVH’de aşırı yükleme hızla pulmoner ödeme dönebilir.',
    },
    {
      parameter: 'Ard Yük (SVR) & Labilite',
      direction: 'avoid_swing',
      target: 'Ani yükseliş ve çöküşleri tamponla',
      rationale:
        'Laringoskopi/cerrahi insizyonda ani SVR artışı miyokard iskemisi ve kanamayı, aşırı vazodilatasyon ise koroner/serebral hipoperfüzyonu tetikler.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler (Metoprolol, Bisoprolol, Nebivolol vb.)',
        action: 'continue',
        actionLabel: 'DEVAM ET',
        timing: 'Ameliyat sabahı az su ile al',
        rationale:
          'ESC 2022 Class I & AHA/ACC 2024: Ani kesme rebound taşikardi, hipertansiyon ve perioperatif MI riskini artırır. Cerrahi günü yeni beta-bloker başlanmaz (POISE-1).',
      },
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Amlodipin, Nifedipin, Diltiazem)',
        action: 'continue',
        actionLabel: 'DEVAM ET',
        timing: 'Ameliyat sabahı al',
        rationale:
          'Genellikle iyi tolere edilir ve perioperatif hipertansiyon/iskemi kontrolüne katkı sağlar. Non-dihidropiridinlerde (diltiazem/verapamil) volatil ajanlarla birlikte AV iletim depresyonuna dikkat.',
      },
      {
        drugClass: 'Santral α₂-Agonistler (Klonidin, Metildopa)',
        action: 'continue',
        actionLabel: 'DEVAM ET (ASLA KESME)',
        timing: 'Ameliyat sabahı al / oral alamıyorsa transdermal yama',
        rationale:
          'Klonidinin ani kesilmesi 12–48 saat içinde şiddetli rebound hipertansiyon, ajitasyon ve taşikardiye yol açar.',
      },
      {
        drugClass: 'ACE İnhibitörleri & ARB’ler (Ramipril, Perindopril, Valsartan vb.)',
        action: 'individualize',
        actionLabel: 'BİREYSELLEŞTİR',
        timing: 'Devam veya cerrahi sabahı / 24 sa ara',
        rationale:
          'STOP-or-NOT (JAMA 2024) ve POISE-3 (2023): Kesme ile devam arasında majör vasküler/post-op komplikasyon farkı yok. KKY’de devam tercih edilir; izole HT + yüksek hipotansiyon/nöraksiyel blok riskinde sabah ara verilebilir. Devam edilmişse dirençli vazoplejide vazopressin etkilidir.',
      },
      {
        drugClass: 'Diüretikler (Hidroklorotiazid, İndapamid, Furosemid)',
        action: 'hold',
        actionLabel: 'GENELLİKLE ARA VER',
        timing: 'Ameliyat sabahı atla (dekompanse KKY hariç)',
        rationale:
          'Ameliyat sabahı alım intravasküler volüm açığını, indüksiyon hipotansiyonunu ve hipokalemiye bağlı aritmi riskini artırır. Belirgin volüm yükü/KKY’de bireyselleştirilir.',
      },
      {
        drugClass: 'SGLT2 İnhibitörleri (Eşlik eden DM / KKY / KBH varsa)',
        action: 'hold',
        actionLabel: '3–4 GÜN ÖNCE KES',
        timing: 'Empagliflozin/Dapagliflozin: 3 gün · Ertugliflozin: 4 gün önce',
        rationale:
          'AHA/ACC 2024: Perioperatif öglisemik diyabetik ketoasidoz (eDKA) riskini azaltmak için elektif cerrahi öncesi 3–4 gün ara verilmelidir.',
      },
    ],
    avoid: [
      {
        agent: 'Cerrahi günü yüksek doz yeni β-bloker başlanması',
        detail:
          'POISE-1 çalışmasında cerrahi günü başlanan yüksek doz metoprolol, MI’ı azaltmasına karşın şiddetli hipotansiyon, bradikardi, inme ve tüm nedenlere bağlı mortaliteyi anlamlı artırmıştır.',
        alternative: 'Akut taşikardi/HT kontrolü için intraoperatif titre edilebilir kısa etkili Esmolol kullanın.',
      },
      {
        agent: 'Sublingual / kapsül ısırma Nifedipin',
        detail:
          'Öngörülemez hız ve derinlikte kan basıncı çöküşüne, refleks taşikardiye, serebral ve miyokardiyal iskemiye yol açar.',
        alternative: 'Titre edilebilir IV Nikardipin, Esmolol veya Labetalol.',
      },
      {
        agent: 'Ameliyat öncesi masada “kozmetik” agresif IV KB düşürme',
        detail:
          'Cerrahi öncesi dakikalar içinde KB’yi hızla düşürmek otoregülasyonu bozar, indüksiyon sırasında derin hipotansiyona zemin hazırlar ve perioperatif sonucu iyileştirmez.',
        alternative: 'Anksiyoliz + yeniden ölçüm; gerçek Evre 3 / HMOD varsa elektif erteleme.',
      },
    ],
    caution: [
      {
        agent: 'Propofol (hızlı tam doz bolus)',
        detail:
          'Kronik HT + volüm kontraksiyonu + ACEi/ARB alan hastada belirgin vazodilatasyon ve derin post-indüksiyon hipotansiyonu yapar.',
        alternative: 'Yavaş titre indüksiyon, ko-indüksiyon (opioid/lidokain) veya kırılgan hastada Etomidat; proaktif düşük doz vazopressör hazırlığı.',
      },
      {
        agent: 'Ketamin & Desfluran (hızlı konsantrasyon artışı)',
        detail:
          'Sempatik deşarj ile ani kan basıncı yükselmesi ve taşikardi tetikleyebilir; LVH/KAH eşlik ediyorsa miyokard iskemisi riski doğurur.',
      },
      {
        agent: 'NSAİİ’ler (özellikle ACEi/ARB + Diüretik kullananlarda)',
        detail:
          '“Triple whammy” mekanizmasıyla perioperatif AKI riskini artırır ve antihipertansif etkinliği azaltır. KBH/yaşlı/hipovolemik hastada kaçının.',
      },
      {
        agent: 'Epinefrinli lokal anestezikler / topikal vazokonstriktörler',
        detail:
          'Non-selektif β-bloker kullanan hastalarda epinefrin emilimi karşılanmamış α-stimülasyon ile şiddetli hipertansif krize ve refleks bradikardiye yol açabilir.',
      },
    ],
    preferred: [
      {
        agent: 'Laringoskopi yanıtını baskılama: Fentanil / Remifentanil · IV Lidokain (1–1,5 mg/kg) · Esmolol (0,5–1 mg/kg)',
        detail: 'Entübasyon sırasındaki sempatik sıçramayı ve miyokard O₂ tüketim artışını güvenle sınırlar.',
      },
      {
        agent: 'Akut intra-op / post-op HT tedavisi: Esmolol, Nikardipin, Labetalol, Nitrogliserin',
        detail:
          'Taşikardi baskınsa Esmolol; saf vazodilatasyon/nöro-vasküler hassasiyette Nikardipin; α+β dengesinde Labetalol; koroner iskemi/pulmoner ödem eşlik ediyorsa Nitrogliserin tercih edilir.',
      },
      {
        agent: 'İntra-op hipotansiyon tedavisi: Noradrenalin (düşük doz infüzyon), Fenilefrin, Efedrin, Vazopressin',
        detail:
          'INPRESS protokolünde bireyselleştirilmiş düşük doz Noradrenalin infüzyonu organ disfonksiyonunu azaltmıştır. ACEi/ARB kaynaklı dirençli vazoplejide düşük doz Vazopressin (0,5–2 Ü bolus) etkilidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Evre 1–2 HT (< 180/110 mmHg) veya birinci basamakta belgelenmiş KB < 160/100 mmHg (HMOD yok)',
      decision: 'proceed',
      decisionLabel: 'ERTELEME · DEVAM ET',
      detail:
        'AHA/ACC 2024, ESC 2022 ve AAGBI/BHS 2016: Evre 1–2 HT tek başına elektif cerrahiyi erteleme endikasyonu değildir. Beyaz önlük yükselmesi olan kontrollü hastada cerrahi iptal edilmez.',
    },
    {
      condition: 'Poliklinik / pre-op değerlendirmede tekrarlanan ölçümlerde KB ≥ 180/110 mmHg (Evre 3 HT)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELEMEYİ DEĞERLENDİR',
      detail:
        'AHA/ACC 2024 (Class 2b) & ESC 2022: Elektif cerrahinin ertelenmesi, hedef organ hasarının (EKG, böbrek fonksiyonu, semptomlar) araştırılması ve ayaktan kademeli KB kontrolü sağlanması değerlendirilir.',
    },
    {
      condition: 'Hipertansif Acil (Akut hedef organ hasarı: göğüs ağrısı/AKS, akciğer ödemi, nörolojik defisit, aort diseksiyonu, AKI)',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE (ACİL HARİÇ)',
      detail:
        'Yaşam kurtarıcı acil girişim dışında tüm cerrahiler kesin olarak ertelenir; acil IV antihipertansif titrasyon ve organ koruması başlatılır.',
    },
    {
      condition: 'Zaman-duyarlı onkolojik / yarı-acil cerrahi + asemptomatik Evre 3 HT',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER BİREYSELLEŞTİR',
      detail:
        'Cerrahiyi haftalarca geciktirmenin onkolojik/klinik riski yüksekse, akut hedef organ hasarı dışlanarak invaziv arteriyel monitörizasyon ve titre edilebilir IV ajanlarla kontrollü ilerleme tartışılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tanı süresi, ev/poliklinik KB günlüğü (hastanın gerçek dinlenme bazal KB’sini öğrenmek intra-op hedef belirlemede kritiktir) ve ilaç uyumu sorgulanmalıdır.',
        'Hedef Organ Hasarı (HMOD) taraması: Efor dispnesi/ortopne (LVH/KKY), anjina (KAH), geçici iskemik atak/inme öyküsü, klodikasyo (PAH) ve kronik böbrek hastalığı mutlaka araştırılmalıdır.',
        'Sekonder HT ipuçları (paroksismal çarpıntı-terleme, dirençli hipokalemi, ağır horlama/OUA, genç yaşta dirençli HT) gözden geçirilmelidir.',
        'Eşlik eden kardiyovasküler risk skorlaması (RCRI / fonksiyonel kapasite ≥ 4 MET) yapılmalıdır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: LVH (voltaj/strain paterni), geçirilmiş iskemi/Q dalgası, iletim bloğu veya atriyal fibrilasyon açısından (özellikle orta-yüksek riskli cerrahide ve bilinen HMOD varsa).',
        'Temel Biyokimya: Kreatinin/eGFR (hipertansif nefropati), serum K⁺ ve Na⁺ (diüretik hipokalemisi, ACEi/ARB hiperkalemisi veya hiperaldosteronizm taraması).',
        'Transtorasik Ekokardiyografi (EKO): İzole asemptomatik HT’de rutin değildir; dispne, üfürüm, KKY şüphesi veya açıklanamayan düşük fonksiyonel kapasitede istenir.',
      ],
      optimizationAndConsults: [
        'İlaç talimatı yazılı ve net verilmelidir: Beta-bloker, KKB ve klonidine ameliyat sabahı devam; diüretikler genellikle sabah atlanır; ACEi/ARB hasta profiline göre bireyselleştirilir; SGLT2i varsa 3–4 gün önce kesilir.',
        'Pre-op poliklinikte Evre 3 (≥ 180/110 mmHg) nedeniyle ertelenen hastalarda kontrolün oturtulması genellikle birkaç hafta gerektirir; aynı gün acil düşürüp ertesi gün ameliyat etmek otoregülasyon adaptasyonu sağlamaz.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Tek başına hipertansiyon için üstün tek bir anestezi tekniği (genel vs. rejyonal) kanıtlanmamıştır; amaç hemodinamik dalgalanmayı en aza indirmektir.',
        'Nöraksiyel bloklarda (spinal/epidural) kronik HT + görece volüm kontraksiyonu ve ACEi/ARB kullanımı derin sempatik blokaj hipotansiyonuna yol açabilir; titre edilebilir epidural/CSE veya proaktif vazopressör (fenilefrin/noradrenalin) stratejisi avantajlıdır.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonuna ek olarak 5-derivasyonlu EKG (DII + V5 ile ST segment ve ritim/iskemi izlemi) önerilir.',
        'İnvaziv Arteriyel Kateterizasyon (Arteriyel Line): İzole kontrollü Evre 1–2 HT’de rutin değildir; ancak kontrolsüz/Evre 3 HT, belirgin LVH/KAH, yüksek riskli majör cerrahi veya şiddetli kan basıncı labilitesi beklenen vakalarda indüksiyon öncesi (pre-indüksiyon) arteriyel monitörizasyon altın standarttır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi uygun anksiyoliz, volüm açığının dengeli yerine konması ve vazopressör (efedrin/fenilefrin veya hazır düşük doz noradrenalin) ile kısa etkili antihipertansifin (esmolol) masa başında hazır tutulması esastır.',
        'Laringoskopi öncesi derin anestezi + opioid (fentanil/remifentanil) ve/veya IV lidokain / esmolol ile sempatik sıçrama küntleştirilmelidir.',
        'İntraoperatif kan basıncı hedefi: OAB ≥ 65 mmHg (minimum ≥ 60 mmHg) ve hastanın dinlenme bazalinin ±%10–20’si içinde tutulmalıdır; derin hipotansiyon epizodları saniyeler-dakikalar içinde tedavi edilmelidir.',
      ],
      emergenceAndExtubation: [
        'Uyandırma ve ekstübasyon dönemi, entübasyon kadar şiddetli hipertansiyon ve taşikardi (tüp irritasyonu, ağrı, hiperkapni, anksiyete) riski taşır.',
        'Yumuşak ekstübasyon stratejileri (etkin multimodal analjezi, düşük doz remifentanil veya deksmedetomidin, gerektiğinde IV lidokain veya esmolol) LVH/KAH eşlik eden ve vasküler/kraniyal cerrahi geçiren hastalarda özellikle değerlidir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hem postoperatif hipotansiyon (OAB < 60 mmHg / SKB < 90 mmHg — AHA/ACC 2024) hem de şiddetli hipertansiyon (kanama, anastomoz/sütür gerginliği, miyokard iskemisi) yakından izlenmelidir.',
        'Yüksek kardiyovasküler riskli (RCRI ≥ 2 veya bilinen KAH/LVH) majör cerrahi hastalarında post-op sessiz miyokard hasarı (MINS) açısından kılavuzlara göre seri troponin izlemi (ESC 2022) değerlendirilir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (parasetamol, uygun hastalarda rejyonal blok/kateter, titre opioid) postoperatif sempatik hipertansiyonun en etkili tedavisidir.',
        'KBH, yaşlılık, hipovolemi veya ACEi/ARB + diüretik kombinasyonu varsa nefrotoksisite ve KB artışı nedeniyle NSAİİ’lerden kaçının.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Ameliyat öncesi geçici olarak ara verilen antihipertansifler (özellikle ACEi/ARB ve diüretikler), hasta hemodinamik olarak stabil, övolemik ve oral alıma uygun hale geldiğinde (genellikle 24–48 saat içinde) yeniden başlanmalıdır; uzun süre kesik bırakmak 30 günlük mortalite artışıyla ilişkilidir.',
        'Oral alımı geciken kronik beta-bloker veya klonidin kullanıcılarında rebound HT/taşikardiyi önlemek için parenteral/transdermal köprüleme planlanmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ht-landmark-trials',
      title: 'Dönüm Noktası Klinik Çalışmalar — Kanıt Özeti',
      badge: 'RKÇ Kanıtları',
      tone: 'indigo',
      items: [
        'STOP-or-NOT (Legrand et al., JAMA 2024; n=2.222, 40 merkez): Majör non-kardiyak cerrahi öncesi RAS inhibitörlerinin (ACEi/ARB) 48 saat kesilmesi vs devam ettirilmesi arasında 28 günlük tüm nedenlere bağlı mortalite + majör post-op komplikasyonda fark bulunmadı (%22 vs %22). Devam grubunda kısa süreli intra-op hipotansiyon daha sıktı ancak klinik sonlanımı kötüleştirmedi.',
        'POISE-3 (Marcucci et al., Ann Intern Med 2023; n=7.490): Hipotansiyondan kaçınma stratejisi (intra-op OAB ≥ 80 mmHg + bazı kronik antihipertansiflere ara) ile hipertansiyondan kaçınma stratejisi (OAB ≥ 60 mmHg + ilaçlara devam) arasında 30 günlük majör vasküler komplikasyonda (ölüm, MINS, inme, arrest) fark yoktu (%13,9 vs %14,0; HR 0,99; p=0,92).',
        'INPRESS (Futier et al., JAMA 2017; n=292): Yüksek riskli majör abdominal cerrahide SKB’yi dinlenme bazalinin ±%10’u içinde tutan bireyselleştirilmiş noradrenalin stratejisi, standart tedaviye kıyasla post-op organ disfonksiyonunu anlamlı azalttı (%38,1 vs %51,7).',
        'POISE-1 (Devereaux et al., Lancet 2008; n=8.351): Cerrahi günü başlanan yüksek doz uzatılmış salımlı metoprolol, perioperatif MI’ı azaltmasına karşın şiddetli hipotansiyon, bradikardi, inme ve total mortaliteyi anlamlı artırdı → Cerrahi günü yeni β-bloker başlama yasağının temel kanıtı.',
      ],
      note: 'Özet çıkarım: Katı tek bir sayı yerine hastanın dinlenme bazalini, hedef organ durumunu ve hipotansiyondan kaçınmayı merkeze alan bireyselleştirilmiş yönetim güncel kanıtla en uyumlu yaklaşımdır.',
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Şiddetli Hipertansiyon & Hipertansif Kriz Yönetimi',
    subtitle: 'SKB ≥ 180 / DKB ≥ 110 mmHg veya bazalden >%20–30 ani yükseliş',
    triggers: [
      'Yüzeyel anestezi, cerrahi ağrı, turnike ağrısı veya yetersiz post-op analjezi',
      'Mesane distansiyonu (PACU’da çok sık ve gözden kaçan neden!)',
      'Hipoksi, hiperkapni, hava yolu obstrüksiyonu veya endotrakeal tüp irritasyonu',
      'Hipotermi / titreme, anksiyete, sıvı yüklenmesi veya yanlış ilaç (vazopressör) uygulaması',
      'Kronik klonidin / beta-blokerin atlanmasına bağlı rebound hipertansiyon',
      'Altta yatan özel nedenler: KİBAS (Cushing refleksi), feokromositoma, preeklampsi, otonomik disrefleksi, aort klempi',
    ],
    recognition: [
      'Ölçümü doğrula: Uygun manşon boyutu, arteriyel transdüser seviyesi (flebostatik eksen) ve underdamped (aşırı salınımlı) dalga artefaktını dışla.',
      'Akut hedef organ hasarını tara: EKG’de yeni ST değişikliği/aritmi, göğüs ağrısı, desatürasyon/pulmoner ödem bulgusu, nörolojik değişiklik veya cerrahi sahada ani kanama artışı.',
    ],
    immediateSteps: [
      '1. Önce Geri Döndürülebilir Sebepleri Düzelt: Anestezi derinliğini artır, analjezi sağla (opioid/blok), oksijenasyon ve EtCO₂’yi kontrol et, mesane globunu/kateter tıkanıklığını kontrol et, hastayı ısıt.',
      '2. KİBAS (Cushing) veya İskemiye Kompansatuvar HT’yi Dışla: KİBAS şüphesinde tansiyonu agresif düşürmek serebral perfüzyon basıncını (CPP = OAB − ICP) çökertir!',
      '3. Kontrollü Düşüş Hedefi Belirle: Aort diseksiyonu hariç ilk 1 saatte OAB’yi bazalden en fazla %20–25 azalt; ani normotansiyona çekme (watershed serebral iskemi riski).',
      '4. Kliniğe Göre Kısa Etkili, Titre Edilebilir IV Ajan Seç: Taşikardi + HT → Esmolol (0,5 mg/kg IV bolus, gerekirse 50–200 mcg/kg/dk infüzyon); vazodilatasyon/nöro-vasküler hassasiyet → Nikardipin (5 mg/sa başla, 5–15 dk’da 2,5 mg/sa artır, maks 15 mg/sa); α+β kombinasyon → Labetalol (5–20 mg IV titre); miyokard iskemisi/akciğer ödemi → Nitrogliserin infüzyonu.',
      '5. Yanıt ve Organ Perfüzyonunu Yakından İzle: Sürekli EKG + sık NIBP (2–3 dk) veya invaziv arteriyel basınç; dirençli vakada sekonder nedenleri (feokromositoma vb.) yeniden sorgula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypertension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipertansiyon & Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Hastanın ev/poliklinik dinlenme bazal KB’si öğrenildi (intra-op ±%20 hedefi için).',
    'Ölçüm tekniği ve manşon boyutu doğrulandı; ≥ 180/110 mmHg ise hedef organ hasarı (HMOD) tarandı.',
    'Kronik beta-bloker, KKB ve klonidin ameliyat sabahı verildi; cerrahi günü yeni BB başlanmadı.',
    'ACEi/ARB (devam vs. sabah ara — STOP-or-NOT) ve diüretik/SGLT2i (3–4 gün) talimatı netleştirildi.',
    'İndüksiyon öncesi vazopressör (fenilefrin/efedrin/noradrenalin) ve kısa etkili antihipertansif (esmolol) hazır.',
    'Post-op ara verilen antihipertansiflerin 24–48 saat içinde yeniden başlanma planı not edildi.',
  ],
  contextualLinks: [
    { label: 'Aort Diseksiyonu (Anti-İmpuls: Önce KH < 60, Sonra SKB)', href: '#arac=comorbidities&sub=aortic-dissection', badge: 'Aort' },
    { label: 'Aort Anevrizması (Laplace Duvar Gerilimi & TEVAR MAP ≥ 75)', href: '#arac=comorbidities&sub=aortic-aneurysm', badge: 'Aort' },
    { label: 'İntraoperatif Hipertansiyon & Kriz', href: '#arac=emergencies&sub=hypertension', badge: 'Acil' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Pre-op Erteleme Karar Matrisi', href: '#arac=preop&sub=cancellation-matrix', badge: 'Pre-op' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Nikardipin Protokolü', href: '#tedavi=nicardipine', badge: 'İlaç' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: '≥180/110 mmHg elektif erteleme değerlendirmesi, intra-op OAB ≥ 60–65 mmHg / SKB ≥ 90 mmHg ve post-op hipotansiyon tedavisi.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Evre 1–2 HT’de erteleme yapılmaması (Class III), kronik β-bloker devamı (Class I) ve yeni β-bloker yasağı.',
    },
    {
      type: 'guideline',
      citation:
        'Hartle A, McCormack T, Carlisle J, et al. The measurement of adult blood pressure and management of hypertension before elective surgery: Joint Guidelines from the AAGBI and BHS. Anaesthesia. 2016;71(3):326–337.',
      note: 'Birinci basamak (<160/100) ve poliklinik (<180/110) ölçüm eşikleri ve beyaz önlük yaklaşımı.',
    },
    {
      type: 'trial',
      citation:
        'Legrand M, Falcone J, Cholley B, et al.; STOP-or-NOT Trial Group. Continuation vs Discontinuation of Renin-Angiotensin System Inhibitors Before Major Noncardiac Surgery. JAMA. 2024;332(12):970–978.',
      note: 'n=2.222 RKÇ: 48 sa kesme vs devam arasında 28 günlük birleşik sonlanımda fark yok (%22 vs %22).',
    },
    {
      type: 'trial',
      citation:
        'Marcucci M, Painter TW, Conen D, et al.; POISE-3 Trial Investigators. Hypotension-Avoidance Versus Hypertension-Avoidance Strategies in Noncardiac Surgery. Ann Intern Med. 2023;176(5):605–614.',
      note: 'n=7.490 RKÇ: İntra-op OAB ≥80 vs ≥60 mmHg stratejileri arasında 30 günlük majör vasküler olay eşit (%13,9 vs %14,0).',
    },
    {
      type: 'trial',
      citation:
        'Futier E, Lefrant JY, Guinot PG, et al.; INPRESS Study Group. Effect of Individualized vs Standard Blood Pressure Management Strategies on Postoperative Organ Dysfunction Among High-Risk Patients Undergoing Major Surgery. JAMA. 2017;318(14):1346–1357.',
      note: 'Dinlenme SKB’sinin ±%10’u hedefiyle post-op organ disfonksiyonunda azalma (%38,1 vs %51,7).',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Systemic Hypertension.',
      note: 'Serebral/renal otoregülasyon sağa kayması, LVH/diyastolik disfonksiyon ve perioperatif hemodinamik labilite fizyolojisi.',
    },
  ],
};
