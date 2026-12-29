import { ComorbidityDefinition } from '../../types/comorbidities';

export const intracranialTumors: ComorbidityDefinition = {
  id: 'intracranial-tumors',
  name: 'İntrakraniyal Tümörler (Non-Nöroşirürjik Cerrahi Komorbidite Yönetimi)',
  englishName:
    'Intracranial Tumors (Non-Neurosurgical Comorbidity Management) — Mass Effect & Herniation Neuraxial Contraindication, Propofol TIVA & Osmolar Fluid Control, Succinylcholine Upper Motor Neuron Hyperkalemia Ban, Dexamethasone/AED/Bevacizumab Interactions & Posterior Fossa Bulbar Protection',
  shortCode: 'İntrakraniyal Tümörler',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'İntrakraniyal Tümör',
    'İntrakraniyal Tümörler',
    'Beyin Tümörü',
    'Intracranial Tumor',
    'Intracranial Tumors',
    'Brain Tumor',
    'Glioblastom',
    'Menenjiyom',
    'Beyin Metastazı',
    'Posterior Fossa Tümörü',
    'Hipofiz Adenomu',
    'Peritümöral Ödem',
    'KİBAS',
  ],
  tags: [
    { label: 'Kitle Etkisi / Şift / Hidrosefali / Posterior Fossa = SPİNAL & EPİDURAL MUTLAK ✕ (Herniasyon!)', tone: 'rose' },
    { label: 'Süksinilkolin MUTLAK ✕ (KİB ↑ + Hemiparezi Hiperkalemisi!) · Bevasizumab 4–6 Hafta Bekle!', tone: 'amber' },
    { label: 'Propofol TIVA · PaCO₂ 32–35 · Baş 15–30° Yukarı · İzotonik %0,9 NaCl (%5 Dekstroz & RL ✕!)', tone: 'sky' },
    { label: 'Deksametazon & Antiepileptik Kesilmez (TOF Şart!) · Posterior Fossa Bulber Aspirasyon · Stoelting’s 8e', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Stoelting’s 8e · Miller’s 10e · SNACC / ASA Nöroanestezi & Perioperatif KİB Koruması İlkeleri',
  summary:
    'Bilinen intrakraniyal tümörü (tedavi edilmemiş veya takip edilen primer benign/malign beyin tümörü, beyin metastazları, post-kraniyotomi rezidüel kitle, posterior fossa lezyonu veya sellar/hipofiz adenomu) bulunan bir hasta; ortopedik kırık, acil batın/laparoskopi, sezaryen, port takılması veya primer kanser ameliyatı gibi NON-NÖROŞİRÜRJİK cerrahilere yüksek kafa içi basınç (KİBAS), herniasyon, nöbet ve ilaç etkileşimi riskiyle gelir! (Kraniyotomi ve tümör rezeksiyonunun kendi cerrahi anestezisi portalın Prosedürler modülündedir.) Non-nöroşirürjik cerrahide altı anestezi kuralı hayat kurtarır: (1) Orta hat şifti (> 5 mm), obstrüktif hidrosefali, papilödem, bazal sistern silinmesi veya posterior fossa kitlesi varsa TÜM elektif non-nöroşirürjik cerrahiler ertelenir ve SPİNAL/EPİDURAL ANESTEZİ MUTLAK KONTRENDİKEDİR (ölümcül transtentoryal/tonsiller herniasyon!); (2) Süksinilkolin hem geçici KİB artışı hem de hemiparezi/üst motor nöron lezyonunda ölümcül hiperkalemik arrest riski nedeniyle MUTLAK ✕ (acil RSI’da Rokuronyum 1,2 mg/kg + Sugammadeks!); (3) Kronik Deksametazon (rebound ödem + adrenal kriz!) ve antiepileptikler (status epileptikus!) ASLA kesilmez — Fenitoin/Karbamazepin kas gevşetici direnci yapar (TOF zorunlu!), Bevasizumab (anti-VEGF) alanlarda yara açılması/kanama nedeniyle elektif cerrahi 4–6 hafta ertelenir; (4) Genel anestezide Propofol TIVA, baş 15–30° yukarı + nötr boyun, PaCO₂ 32–35 mmHg, MAP ≥ 75–85 mmHg (CPP ≥ 60–70) ve yalnızca izotonik/hafif hiperozmolar sıvılar (%0,9 NaCl — hipotonik %5 Dekstroz ve hipo-ozmolar Ringer Laktat ✕!) kullanılır; (5) Posterior fossa tümörlerinde bulber (9–12. KS) aspirasyon/hava yolu kollapsı, hipofiz tümörlerinde panhipopitüitarizm/DI/SIADH ve beyin tümörlerinde %20–30 VTE vs intratümöral kanama ikilemi yönetilir.',
  redFlagBanner: {
    title: 'İNTRAKRANİYAL TÜMÖRLERDE 5 MUTLAK ANESTEZİ TUZAĞI — NÖROAKSİYEL HERNİASYON, SÜKSİNİLKOLİN HİPERKALEMİSİ, BEVASİZUMAB KANAMA/YARA AÇILMASI, HİPO-OZMOLAR SIVI VE BULBER ASPİRASYON',
    message:
      '1) ORTA HAT ŞİFTİ (> 5 mm), PERİTÜMÖRAL ÖDEM, OBSTRÜKTİF HİDROSEFALİ VEYA POSTERİOR FOSSA KİTLESİ = SPİNAL / EPİDURAL ANESTEZİ MUTLAK ✕ (ÖLÜMCÜL TRANSTENTORYAL / TONSİLLER HERNİASYON!) VE ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİ MUTLAK ERTELEME! 2) SÜKSİNİLKOLİN MUTLAK ✕! HEM GEÇİCİ KİB ARTIŞI HEM DE TÜMÖRE BAĞLI HEMİPAREZİ / ÜST MOTOR NÖRON LEZYONUNDA ÖLÜMCÜL HİPERKALEMİK ARREST YAPAR (ACİL RSI’DA ROKURONYUM 1,2 mg/kg + SUGAMMADEKS!). 3) BEVASİZUMAB (ANTİ-VEGF — GLİOBLASTOM!) ALAN HASTADA ELEKTİF CERRAHİ EN AZ 4–6 HAFTA (28–42 GÜN) ERTELENİR (YARA AÇILMASI, GİS PERFORASYONU, KANAMA!); DEKSAMETAZON VE ANTİEPİLEPTİKLER (LEVETİRASETAM / FENİTOİN) ASLA KESİLMEZ! 4) HİPOTONİK SIVILAR (%5 DEKSTROZ) VE HİPO-OZMOLAR RİNGER LAKTAT (273 mOsm/L) ÖDEMLİ BEYİNDE ÖDEMİ ARTIRIR → YALNIZCA İZOTONİK %0,9 NaCl / İZOTONİK DENGELİ + PROPOFOL TIVA + PaCO₂ 32–35 + BAŞ 15–30° YUKARI! 5) POSTERİOR FOSSA TÜMÖRÜNDE 9–12. KRANİYAL SİNİR FELCİ (SESSİZ ASPİRASYON & EKSTÜBASYON KOLLAPSI!) VE HİPOFİZ TÜMÖRÜNDE ADRENAL KRİZ / DI / SIADH ASLA ATLANMAZ!',
  },
  cockpitHighlights: [
    {
      label: 'Nöroaksiyel & Herniasyon',
      value: 'Kitle / Şift = Spinal MUTLAK ✕!',
      detail: 'IIH/NPH’nin aksine basınç gradyanı vardır! Kitle etkisi/ödem/posterior fossada spinal herniasyon yapar → GA veya periferik blok!',
      tone: 'rose',
    },
    {
      label: 'İlaç & Onkoloji Tuzakları',
      value: 'Sch ✕ · Bevasizumab 4–6 Hafta!',
      detail: 'Hemiparezide Süksinilkolin arrest yapar! Deksametazon & AED kesilmez (Fenitoin kas gevşetici direnci → TOF!); Temozolomid = trombosit ↓!',
      tone: 'amber',
    },
    {
      label: 'KİB & Sıvı Koruması',
      value: 'Propofol TIVA · %0,9 NaCl · CO₂ 32–35',
      detail: 'Baş 15–30° yukarı, nötr boyun, MAP ≥ 75–85 (CPP ≥ 60–70), N₂O/yüksek volatil ve hipo-ozmolar %5 Dekstroz / RL ✕!',
      tone: 'sky',
    },
    {
      label: 'Lokalizasyon & VTE İkilemi',
      value: 'Bulber (PF) · DI/SIADH · %20–30 VTE',
      detail: 'Posterior fossada 9–12. KS aspirasyon riski; hipofizde adrenal/DI/SIADH; yüksek VTE vs intratümöral kanama (erken IPC!).',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Monro-Kellie Doktrini & Langfitt Kompliyans Eğrisi: Sabit kafatası hacmi içinde tümör ve çevresindeki vazojenik peritümöral ödem, BOS ve venöz kanı dışarı iterek kafa içi rezervi tüketir. Hasta Langfitt basınç-hacim eğrisinin DİK KOLUNA ulaştığında, anestezi sırasında gelişen küçük bir hiperkapni (PaCO₂ ↑), öksürük, entübasyon hipertansiyonu, Trendelenburg veya hipotonik sıvı yüklenmesi KİB’i saniyeler içinde kritik düzeylere fırlatır.',
    'Kompartmanlar Arası Basınç Gradyanı (Neden Spinal Yasaktır?): IIH’deki üniform BOS basıncı artışının aksine, yer kaplayan intrakraniyal tümörlerde supratentoryal, infratentoryal ve spinal kompartmanlar arasında ciddi basınç farkı vardır. Lomber dural ponksiyonla spinal BOS basıncı aniden düştüğünde beyin dokusu tentoryumdan (unkal/transtentoryal) veya foramen magnumdan (tonsiller) aşağı doğru fıtıklaşır!',
    'Nöro-Onkolojik İlaç Etkileşimleri: (1) Yüksek doz Deksametazon peritümöral ödemi azaltır ancak HPA aks baskılanması, şiddetli hiperglisemi (serebral iskemiyi kötüleştirir!), steroid miyopatisi ve GİS kanama yapar; (2) Eski kuşak enzim indükleyici antiepileptikler (Fenitoin, Karbamazepin, Fenobarbital) non-depolarizan kas gevşetici ve opioid metabolizmasını hızlandırıp belirgin direnç oluşturur; (3) Temozolomid miyelosüpresyon (trombositopeni!), Bevasizumab (anti-VEGF) ise yara açılması, GİS perforasyonu, kanama ve tromboembolizm yapar!',
    'Lokalizasyon Farkları & Hiperkoagülabilite: Posterior fossa kitleleri dar alanda erken 4. ventrikül/hidrosefali ve 9–12. kraniyal sinir (bulber) felciyle sessiz aspirasyon/hava yolu tıkanması oluşturur. Sellar/hipofiz kitleleri panhipopitüitarizm, santral DI/SIADH ve akromegalide zor hava yolu yapar. Yüksek grade gliom ve metastazlarda (melanom, RCC, tiroid, koryokarsinom) %20–30 VTE riski ile spontan tümör içi kanama riski aynı anda bulunur.',
  ],
  severityClassification: {
    title: 'İntrakraniyal Tümör Fenotipleri ve Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Küçük, Ödemsiz, Kitle Etkisi / Şifti Olmayan Tümör (Örn. Küçük Menenjiyom veya Rezidüsüz Eski Kraniyotomi)',
        criteria:
          'Güncel Beyin MRG’de peritümöral ödem, orta hat şifti, hidrosefali ve KİBAS bulgusu yok; nörolojik muayene stabil.',
        anestheticImplication:
          'Elektif non-nöroşirürjik cerrahiye güvenle alınır. Nöroaksiyel blok (MRG doğrulanmışsa ve nöroloji/beyin cerrahisi uygunsa) veya standart KİB korumalı genel anestezi/periferik blok seçilir; AED devam!',
      },
      {
        stage: 'Fenotip 2 — Peritümöral Ödemli Supratentoryal Kitle / Beyin Metastazları (Deksametazon + AED Altında · Şift < 5 mm)',
        criteria:
          'Deksametazon ve antiepileptikle kontrol altında, hafif-orta vazojenik ödem mevcut; aktif herniasyon bulgusu yok.',
        anestheticImplication:
          'SPİNAL/EPİDURAL ✕! Genel anestezi (Propofol TIVA, baş 15–30° yukarı, PaCO₂ 32–35, %0,9 NaCl, Süksinilkolin ✕) veya periferik blok; Bevasizumab/Temozolomid kontrolü ve pürüzsüz uyanma!',
      },
      {
        stage: 'Fenotip 3 — Kitle Etkisi / Orta Hat Şifti (> 5 mm) / Obstrüktif Hidrosefali / Papilödem veya Posterior Fossa Basısı',
        criteria:
          'Şiddetli baş ağrısı, fışkırır kusma, uykuya meyil, anizokori, 6. sinir veya 9–12. KS bulber felci, bazal sistern silinmesi.',
        anestheticImplication:
          'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE! Önce Beyin Cerrahisi dekompresyon/EVD/rezeksiyonu! Acil cerrahide: NÖROAKSİYEL MUTLAK ✕, invaziv arter hattı, Mannitol/%3 NaCl hazır, Propofol TIVA, bulber aspirasyon (RSI — Rokuronyum!) ve YBÜ!',
      },
      {
        stage: 'Fenotip 4 — Sellar / Hipofiz Makroadenomu (Fonksiyonel veya Non-Fonksiyonel)',
        criteria:
          'Görme alanı kaybı (bitemporal hemianopsi), panhipopitüitarizm, santral DI/SIADH, Akromegali veya Cushing hastalığı.',
        anestheticImplication:
          'Pre-op endokrin panel (kortizol, sT4, Na⁺/ozmolalite!), stres doz IV Hidrokortizon, akromegalide zor hava yolu (VL/fiberoptik!), DI/SIADH yakın Na⁺/idrar çıkışı takibi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Nöroaksiyel Anestezi Karar Kuralı: Kitle Etkisi, Ödem, Şift veya Posterior Fossada SPİNAL / EPİDURAL MUTLAK ✕!',
      content:
        'Güncel Beyin MRG’de peritümöral ödem, orta hat şifti, bazal sistern silinmesi, obstrüktif hidrosefali veya posterior fossa kitlesi varsa lomber ponksiyon/spinal/epidural ölümcül herniasyon yapar → MUTLAK KONTRENDİKEDİR! Uygun ekstremite cerrahilerinde USG kılavuzlu periferik sinir bloğu, diğer tüm vakalarda KİB korumalı genel anestezi seçilir. Yalnızca ödem/şift olmadığı MRG ile kanıtlı küçük lezyonlarda nöroşirürji görüşüyle nöroaksiyel bireyselleştirilir.',
    },
    {
      number: 2,
      title: 'Süksinilkolin Çifte Yasağı (KİB ↑ + Hemiparezi Hiperkalemisi!) & Enzim İndükleyici AED Kas Gevşetici Direnci',
      content:
        'İntrakraniyal tümöre bağlı hemiparezi/üst motor nöron hasarında (72 saatten sonra aylar boyu!) ekstrajunctional ACh reseptörleri artar ve SÜKSİNİLKOLİN ani ölümcül hiperkalemik arrest (+ geçici KİB artışı!) yapar → kesinlikle kaçın! Acil RSI’da Rokuronyum 1,2 mg/kg (+ hazır Sugammadeks) kullan. Fenitoin, Karbamazepin veya Fenobarbital alan hastalarda non-depolarizan kas gevşeticilere belirgin DİRENÇ vardır → mutlaka kantitatif TOF monitörüyle titre et!',
    },
    {
      number: 3,
      title: 'Deksametazon, Antiepileptikler & Bevasizumab (4–6 Hafta Kuralı!) — İlaçları ASLA Rastgele Kesme!',
      content:
        'Deksametazonun aniden kesilmesi şiddetli rebound beyin ödemi ve HPA aks adrenal krizi yapar → ameliyat sabahı IV eşdeğeriyle devam + kan şekeri (110–180 mg/dL) ve IV PPI! Levetirasetam/Fenitoin/Valproat gibi antiepileptikler oral alınamıyorsa mutlaka IV eşdeğeriyle sürdürülür (yoksunluk = status epileptikus!). Bevasizumab (anti-VEGF) alan hastada elektif cerrahi son dozdan en az 4–6 hafta (28–42 gün) sonrasına ertelenir; Temozolomid alıyorsa trombosit/nötrofil sayımı kontrol edilir!',
    },
    {
      number: 4,
      title: 'Genel Anestezide Altın KİB Koruması: Propofol TIVA + Baş 15–30° Yukarı + PaCO₂ 32–35 + Yalnızca %0,9 NaCl!',
      content:
        'Propofol TIVA serebral metabolizma ve kan akımını düşürerek KİB’i korur (> 1 MAC volatil, N₂O ve yüksek Ketamin KİB’i yükseltir!). Baş 15–30° yukarıda, boyun tam nötr eksende (gevşek ETT bağı!) tutulur, PaCO₂ 32–35 mmHg ve MAP ≥ 75–85 mmHg (CPP ≥ 60–70, entübasyon HT piki ✕!) korunur. Hipotonik %5 Dekstroz ve hipo-ozmolar Ringer Laktat (273 mOsm/L) hasarlı kan-beyin bariyerinden geçerek peritümöral ödemi büyütür → yalnızca izotonik %0,9 NaCl veya izotonik dengeli (Plasmalyte) kullan!',
    },
    {
      number: 5,
      title: 'Laparoskopi/Trendelenburg Sınırlaması, Pürüzsüz Ekstübasyon & Hızlı Post-Op Nörolojik Muayene',
      content:
        'Laparoskopik pnömoperitonyum ve baş-aşağı (Trendelenburg) pozisyon intratorasik/venöz basıncı ve KİB’i hızla artırır → ödemli kitlede mümkünse açık teknik veya en düşük basınç (≤ 10 mmHg) + kısa süre seçilir. Ekstübasyon öksürüksüz/ıkınmasız ve güçlü PONV profilaksisiyle yapılır; uyanır uyanmaz GKS, pupiller ve motor güç değerlendirilir (gecikmiş uyanmada acil BT!).',
    },
    {
      number: 6,
      title: 'Posterior Fossa Bulber Koruması, Hipofiz Ekseni & %20–30 VTE vs İntratümöral Kanama İkilemi',
      content:
        'Posterior fossa tümöründe 9–12. kraniyal sinir disfonksiyonu sessiz aspirasyon ve ekstübasyon sonrası üst hava yolu kollapsı yapar (uyanık tam refleksli ekstübasyon + hazır re-entübasyon!). Hipofiz kitlesinde adrenal kriz, santral DI (poliüri/hipernatremi) ve SIADH (hiponatremi/nöbet) izlenir. Yüksek grade gliom/metastazlarda VTE riski %20–30’dur; ancak hemorajik metastazlarda (melanom, RCC, tiroid, koryokarsinom) farmakolojik antikoagülasyon nöroşirürji onayıyla başlanır (mekanik IPC herkeste şart!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serebral Perfüzyon Basıncı (CPP = MAP − KİB) & MAP',
      direction: 'stable',
      target: 'MAP ≥ 75–85 mmHg (CPP ≥ 60–70 mmHg) · Ani HT piki (> %20) ✕!',
      rationale: 'Hipotansiyon ödemli beyinde iskemi yapar; laringoskopi/ekstübasyon HT piki ise peritümöral ödemi ve tümör içi kanamayı patlatır.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: '32–35 mmHg (Hiperkapni > 40 ✕ · Uzamış < 28–30 iskemi ✕!)',
      rationale: 'Hafif hipokapni serebral kan hacmini azaltarak KİB’i kontrol altında tutar; hiperkapni ani herniasyon tetikler.',
    },
    {
      parameter: 'Sıvı Ozmolalitesi, Sodyum & Glukoz',
      direction: 'stable',
      target: 'İzotonik %0,9 NaCl (Plazma Osm 285–295) · Na⁺ 135–145 · Glukoz 110–180 mg/dL',
      rationale: 'Hipotonik sıvılar/hiponatremi beyin ödemini hızla artırır; Deksametazon hiperglisemisi ise nöronal hasarı derinleştirir.',
    },
    {
      parameter: 'Pozisyon & Venöz Dönüş',
      direction: 'down',
      target: 'Baş 15–30° yukarı · Nötr boyun · Gevşek ETT bağı · PEEP ≤ 5–8 cmH₂O',
      rationale: 'Engelsiz juguler venöz drenaj kafa içi hacim artışını önlemenin en hızlı mekanik yoludur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Hemiparezi / Üst Motor Nöron Defisiti & Yüksek KİB’de)',
        detail: 'Hem fasikülasyonla geçici KİB artışı hem de denervasyon/üst motor nöron hasarında ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'Rokuronyum (acil RSI’da 1,2 mg/kg + hazır Sugammadeks!) veya Sisatrakuryum',
      },
      {
        agent: 'Spinal / Epidural Anestezi (Kitle Etkisi, Ödem, Orta Hat Şifti, Hidrosefali veya Posterior Fossa Kitlesinde)',
        detail: 'Kompartmanlar arası basınç gradyanıyla akut transtentoryal veya serebellar tonsiller herniasyon ve ölüme yol açar!',
        alternative: 'Propofol TIVA genel anestezisi veya uygun ekstremitede USG kılavuzlu periferik sinir bloğu',
      },
      {
        agent: 'Hipotonik / Hipo-Ozmolar Sıvılar (%5 Dekstroz, %0,45 NaCl ve Büyük Hacimli Ringer Laktat — 273 mOsm/L)',
        detail: 'Bozulmuş kan-beyin bariyerinden su geçişini artırarak peritümöral vazojenik ödemi ve KİB’i hızla büyütür!',
        alternative: 'İzotonik %0,9 NaCl (308 mOsm/L) veya izotonik dengeli kristalloidler (Plasmalyte ~294 mOsm/L)',
      },
      {
        agent: 'Azot Protoksit (N₂O), > 1 MAC Volatil Ajanlar (Özellikle Desfluran) & Yüksek Doz Ketamin',
        detail: 'Serebral vazodilatasyonla serebral kan hacmini ve KİB’i yükseltir; N₂O post-kraniyotomi rezidüel pnömosefaliyi (ilk 3–4 hafta!) genişletir!',
        alternative: 'Propofol TIVA + Remifentanil/Fentanil (veya ≤ 0,8 MAC Sevofluran + O₂/Hava)',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Fenitoin, Karbamazepin veya Fenobarbital Kullanan Hastada!)',
        detail: 'Hepatik CYP enzim indüksiyonu ve reseptör up-regülasyonu nedeniyle etki süresi belirgin kısalır ve doz gereksinimi artar.',
        alternative: 'Kantitatif TOF monitörizasyonu altında titre Rokuronyum veya Sisatrakuryum (organ bağımsız ama yine de TOF ile!)',
      },
      {
        agent: 'Uzun Etkili Sedatifler & Yüksek Doz Uzun Etkili Opioidler / Benzodiazepinler',
        detail: 'Postoperatif uyanmayı geciktirip akut KİBAS/tümör içi kanama tanısını maskeler ve hipoventilasyon (hiperkapni!) ile KİB’i artırır.',
        alternative: 'Kısa etkili Remifentanil/Propofol + Parasetamol + periferik sinir bloğu',
      },
      {
        agent: 'Farmakolojik VTE Profilaksisi / Antikoagülasyon (Yüksek Grade Gliom & Hemorajik Metastazlarda)',
        detail: 'Melanom, RCC, tiroid ve koryokarsinom beyin metastazlarında spontan intratümöral kanama riski yüksektir.',
        alternative: 'Başlangıçta mekanik IPC; farmakolojik LMWH/UFH zamanlamasını Nöroşirürji onayıyla belirle',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks',
        detail: 'KİB’i düşürür, nöbet eşiğini yükseltir, PONV’yi azaltır ve ekstübasyon dakikasında berrak nörolojik muayene sağlar!',
      },
      {
        agent: 'USG Kılavuzlu Periferik Sinir Blokları (Ekstremite Cerrahilerinde)',
        detail: 'Herniasyon riski olmadan, entübasyon/ekstübasyon KİB pikinden ve post-op opioid hiperkapnisinden tamamen kaçınır.',
      },
      {
        agent: 'IV Deksametazon (Devam/Stres) + IV Levetirasetam (AED Devam) + IV Pantoprazol + İkili PONV Profilaksisi',
        detail: 'Rebound ödemi, nöbeti, GİS kanamasını ve kusma kaynaklı KİB piklerini eşzamanlı önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Deksametazon (Peritümöral Ödem Tedavisi)',
        action: 'stress_dose',
        actionLabel: 'ASLA KESME! · IV EŞDEĞERİYLE DEVAM + GLUKOZ & IV PPI',
        timing: 'Mevcut yüksek doz Deksametazon IV devam eder (ek stres dozu çoğunlukla karşılar; düşük dozdaysa IV Hidrokortizon 50–100 mg!)',
        rationale: 'Ani kesilme hem masif rebound beyin ödemi hem adrenal kriz yapar.',
      },
      {
        drugClass: 'Antiepileptikler (Levetirasetam, Lakozamid, Fenitoin, Karbamazepin, Valproat)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV!)',
        timing: 'Sabah dozu atlanmaz; uzun vakalarda intraoperatif IV doz zamanında verilir',
        rationale: 'Perioperatif nöbet serebral O₂ tüketimini ve KİB’i katlayarak herniasyon tetikler.',
      },
      {
        drugClass: 'Bevasizumab (Anti-VEGF) & Temozolomid (Nöro-Onkolojik Sistemik Tedavi)',
        action: 'hold',
        actionLabel: 'BEVASİZUMAB ≥ 4–6 HAFTA BEKLE! · TEMOZOLOMİDDE TROMBOSİT KONTROLÜ',
        timing: 'Elektif cerrahi son Bevasizumab dozundan en az 28–42 gün sonra; post-op tam yara iyileşene kadar (≥ 28 gün) başlanmaz',
        rationale: 'Bevasizumab yara açılması, GİS perforasyonu ve kanama riskini dramatik artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Orta Hat Şifti (> 5 mm), Obstrüktif Hidrosefali, Bazal Sistern Silinmesi, Papilödem / KİBAS Bulguları veya Semptomatik Posterior Fossa Basısı',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE — Önce Beyin Cerrahisi!',
      detail: 'Tükenmiş kafa içi kompliyansta elektif non-nöroşirürjik cerrahi herniasyon ve ölüm riski taşır.',
    },
    {
      condition: 'Son 4–6 Hafta (28–42 Gün) İçinde Bevasizumab (Anti-VEGF) Alımı veya Temozolomid Kaynaklı Ağır Trombositopeni / Nötropeni',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE (≥ 4–6 Hafta Arınma & Kan Değerleri Toparlanması)',
      detail: 'Anti-VEGF altında majör yara açılması, anastomoz kaçağı ve kanama riski çok yüksektir.',
    },
    {
      condition: 'Ödemsiz/Stabil Küçük Kitle veya Deksametazon + AED ile Stabilize Edilmiş, Şiftsiz Tümör (Acil/Zorunlu Non-Nöroşirürjik Cerrahi)',
      decision: 'proceed',
      decisionLabel: 'PROPOFOL TIVA / PERİFERİK BLOK, KİB KORUMASI & AED/STEROİD DEVAMIYLA DEVAM',
      detail: 'Güncel MRG doğrulaması, Süksinilkolin ve hipotonik sıvı yasağı, PaCO₂ 32–35 ve hızlı nörolojik izlemle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'KİBAS bulguları (sabah artan baş ağrısı, fışkırır kusma, papilödem, uykuya meyil, 6. sinir diplopisi), nöbet öyküsü, bazal fokal motor/duyusal defisitler (hemiparezi — Süksinilkolin yasağı ve post-op karşılaştırma için!) belgelenir.',
        'Posterior fossa kitlesinde 9–12. kraniyal sinir (yutma güçlüğü, ses kısıklığı, öğürme refleksi kaybı — sessiz aspirasyon!) ve hipofiz kitlesinde görme alanı ile endokrin bulgular (Akromegali hava yolu!) muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel kontrastlı Beyin MRG / BT raporu MUTLAKA görülür (boyut, lokalizasyon, peritümöral ödem, orta hat şifti, hidrosefali, post-kraniyotomi pnömosefali!).',
        'Tam kan sayımı (Temozolomid trombositopeni/nötropenisi!), serum Na⁺ (DI/SIADH!), K⁺, glukoz (Deksametazon hiperglisemisi!), koagülasyon ve eski kuşak AED kullanıyorsa ilaç düzeyi/KCFT kontrol edilir.',
      ],
      optimizationAndConsults: [
        'Kitle etkisi, şift, hemorajik metastaz VTE kararı veya Bevasizumab zamanlaması için Nöroşirürji + Tıbbi Onkoloji konsültasyonu alınır.',
        'Gebelikte büyüyen menenjiyom/gliomda (sezaryen/doğum!) kitle etkisi varsa spinal yerine KİB korumalı genel anestezi (Rokuronyum RSI!) multidisipliner planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Ekstremite cerrahisinde USG kılavuzlu periferik sinir bloğu mükemmeldir. Diğer tüm ödemli/kitle etkili tümörlerde Propofol TIVA + Remifentanil + Rokuronyum (N₂O ve yüksek volatil ✕!) genel anestezisi altın standarttır.',
      ],
      monitoringAndAccess: [
        'Ödemli/büyük kitlelerde veya orta-majör cerrahide indüksiyon öncesi İnvaziv Arter Hattı (CPP/MAP stabilitesi + seri PaCO₂, Na⁺, glukoz!), kantitatif TOF monitörü (AED kas gevşetici direnci!), BIS/EEG ve saatlik idrar çıkışı (hipofizde DI!).',
      ],
      airwayManagement: [
        'Entübasyon hipertansif pikini önleyen derin opioid/IV Lidokain destekli, nötr boyunlu video laringoskopi; acil RSI’da (kusma/bulber disfonksiyon/gebelik) SÜKSİNİLKOLİN ✕ → Rokuronyum 1,2 mg/kg! ETT bağı juguler venleri sıkıştırmayacak şekilde sabitlenir.',
      ],
      inductionAndMaintenance: [
        'Propofol + Remifentanil/Fentanil + Rokuronyum (TOF ile titre); Deksametazon, IV antiepileptik (gerekiyorsa), IV Pantoprazol ve güçlü ikili PONV profilaksisi (Ondansetron + Propofol TIVA!) uygulanır.',
      ],
      ventilationFluidPosition: [
        'Baş 15–30° yukarı, boyun nötr; PaCO₂ 32–35 mmHg, PEEP ≤ 5–8 cmH₂O, laparoskopi zorunluysa en düşük basınç (≤ 10 mmHg) ve minimal Trendelenburg!',
        'Yalnızca izotonik %0,9 NaCl veya izotonik dengeli sıvı (%5 Dekstroz ve büyük hacimli Ringer Laktat ✕!), kan şekeri 110–180 mg/dL (insülin!) ve mekanik VTE profilaksisi (IPC).',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, hipertansif piksiz, tam geri dönüşlü (TOF > 0,9 — Sugammadeks!) ekstübasyon! Posterior fossa/bulber defisitte tam uyanıklık ve hava yolu refleksleri görülmeden ekstübe edilmez. Uyanır uyanmaz GKS, pupiller ve motor muayene yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ödemli kitle, posterior fossa/bulber tutulum veya hipofiz makroadenomunda en az 24 saat HDU/YBÜ izlemi: saatlik GKS/pupil/motor muayene, baş 30° yukarı, serum Na⁺/glukoz ve solunum (hiperkapni ✕!) takibi.',
      ],
      analgesiaStrategy: [
        'Parasetamol + periferik sinir bloğu + dikkatli titre kısa etkili opioid (sedasyon/hiperkapni nörolojik takibi bozar ve KİB’i yükseltir; NSAİİ’ler steroid + intratümöral kanama riski nedeniyle kaçınılır!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Deksametazon ve antiepileptikler kesintisiz sürdürülür. Post-op beklenmedik uyanma gecikmesi, anizokori, yeni fokal defisit veya nöbet gelişirse acil Beyin BT (tümör içi kanama / artmış ödem!) çekilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'intracranial-tumor-location-traps',
      title: 'Lokalizasyona Göre 3 Kritik Komorbidite Farkı: Supratentoryal · Posterior Fossa · Sellar/Hipofiz',
      badge: 'Lokalizasyon',
      tone: 'indigo',
      items: [
        'Supratentoryal Kitle / Metastazlar: Nöbet (%30–50 — AED kesilmez!), hemiparezi (Süksinilkolin hiperkalemisi!), yüksek grade gliom/melanom/RCC’de %20–30 VTE vs spontan tümör içi kanama ikilemi ve Bevasizumab 4–6 hafta yara açılması kuralı.',
        'Posterior Fossa Tümörleri: Küçük kompartmanda erken 4. ventrikül/obstrüktif hidrosefali, ani bradikardi/apne ve 9–12. kraniyal sinir (bulber) disfonksiyonu → sessiz aspirasyon, vokal kord paralizisi ve post-ekstübasyon üst hava yolu kollapsı!',
        'Sellar / Hipofiz Adenomu: Panhipopitüitarizm (perioperatif adrenal kriz → IV Hidrokortizon + santral hipotiroidi), santral Diabetes Insipidus (poliüri > 200 mL/sa, Na⁺ > 145 → Desmopressin!) veya SIADH (Na⁺ < 130, nöbet!), görme alanı defekti ve Akromegalide zor hava yolu!',
      ],
    },
    {
      id: 'intracranial-tumor-neuraxial-safety',
      title: 'Kitle Etkisi & Nöroaksiyel Güvenlik Matrisi (Obstetrik / Ortopedi İçin Hızlı Karar)',
      badge: 'Nöroaksiyel',
      tone: 'rose',
      items: [
        'MUTLAK KONTRENDİKE (Spinal / Epidural ✕): Orta hat şifti, geniş peritümöral ödem, bazal sistern silinmesi, obstrüktif hidrosefali, posterior fossa kitlesi veya KİBAS semptomları → ölümcül transtentoryal/tonsiller herniasyon! (Gebelikte büyüyen tümörde sezaryende KİB korumalı genel anestezi + Rokuronyum RSI!).',
        'BİREYSELLEŞTİRİLEBİLİR (Güncel MRG + Nöroşirürji Onayıyla): Küçük, ekstra-aksiyel (örn. küçük konveksite menenjiyomu), ödemi/kitle etkisi ve şifti olmayan veya tam rezeke edilmiş lezyonlar; yine de ekstremite cerrahisinde periferik sinir bloğu her zaman daha güvenlidir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Akut KİBAS / Herniasyon Krizi veya Status Epileptikus',
    subtitle: 'Anizokori, Cushing Triadı veya Perioperatif Nöbette İlk 60 Saniye Kurtarma',
    triggers: [
      'Hiperkapni, hipoksi, öksürük/entübasyon HT piki, hipotonik sıvı veya laparoskopi/Trendelenburg',
      'Antiepileptik atlanması, hiponatremi (SIADH) veya spontan intratümöral kanama',
    ],
    recognition: [
      'AKUT KİBAS / HERNİASYON: Yeni anizokori (tek taraflı dilate fikse pupil!), Cushing yanıtı (şiddetli HT + bradikardi + düzensiz solunum), beklenmedik uyanmama veya GKS’de ≥ 2 puan düşüş!',
      'NÖBET / STATUS EPİLEPTİKUS: Fokal veya jeneralize tonik-klonik kasılma, dirençli göz sapması veya açıklanamayan uyanmama (non-konvülzif status!).',
    ],
    immediateSteps: [
      '1. AKUT KİBAS / HERNİASYONDA İLK SANİYELER: Cerrahiyi/laparoskopiyi hemen durdur, başı 30° YUKARI ve boynu tam NÖTR pozisyona getir, ETT bağını gevşet, FiO₂ 1,0 ver, geçici kontrollü hiperventilasyon (PaCO₂ 28–32 mmHg) başlat ve Propofol bolusuyla (MAP ≥ 75–85 korunarak!) serebral metabolizmayı düşür!',
      '2. OSMOTERAPİ & ACİL GÖRÜNTÜLEME: Derhal IV %20 Mannitol (0,5–1 g/kg, 15–20 dk) VEYA %3 Hipertonik Salin (3–5 mL/kg, santral/geniş venden!) + IV Deksametazon 10 mg ver; acil Beyin BT (intratümöral kanama / ödem / hidrosefali!) ve ACİL BEYİN CERRAHİSİ (acil EVD / dekompresyon!) aktive et!',
      '3. PERİOPERATİF NÖBET / STATUS EPİLEPTİKUS İSE: Hava yolunu ve oksijenasyonu koru, hemen IV Midazolam (2–5 mg) veya Propofol (0,5–1 mg/kg) ile nöbeti durdur, ardından IV Levetirasetam yükleme (40–60 mg/kg, maks 3000–4500 mg) yap ve acil kan şekeri + serum Na⁺ (SIADH!) + Beyin BT kontrol et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=aspiration',
    portalEmergencyLabel: 'Aspirasyon Acil Protokolünü Aç (Posterior Fossa / KİBAS Kusması)',
  },
  quickChecklist: [
    'Güncel kontrastlı Beyin MRG (ödem, orta hat şifti, hidrosefali, lokalizasyon) incelendi; kitle etkisi/şift/posterior fossada spinal & epidural kesinlikle dışlandı',
    'Bevasizumab (son 4–6 hafta?) ve Temozolomid (trombosit/nötrofil!) sorgulandı; Deksametazon ve antiepileptikler (oral/IV!) ameliyat sabahı kesilmeden verildi',
    'Süksinilkolin (hemiparezi hiperkalemisi & KİB ↑!) ve hipo-ozmolar sıvılar (%5 Dekstroz & büyük hacimli RL!) kesinlikle yasaklandı → Rokuronyum (TOF!) + %0,9 NaCl',
    'Propofol TIVA, baş 15–30° yukarı + nötr boyun, PaCO₂ 32–35 mmHg, MAP ≥ 75–85 (CPP ≥ 60–70), güçlü PONV koruması ve kan şekeri (110–180) planlandı',
    'Posterior fossa bulber aspirasyon, hipofiz DI/SIADH/adrenal eksen, mekanik IPC ve uyanma dakikasında GKS/pupil/motor muayene + hazır Mannitol/%3 NaCl kuruldu',
  ],
  contextualLinks: [
    {
      label: 'İdiyopatik İntrakraniyal Hipertansiyon — IIH (Kitle Olmadan KİB vs Tümör Farkı)',
      href: '#arac=comorbidities&sub=idiopathic-intracranial-hypertension',
      badge: 'Nöroloji',
    },
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (BOS Şantları & Geriatrik Beyin Koruması)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Spontan İntrakraniyal Hipotansiyon — SIH (BOS Kaçağı & Herniasyon Farkı)',
      href: '#arac=comorbidities&sub=spontaneous-intracranial-hypotension',
      badge: 'Nöroloji',
    },
    {
      label: 'Epilepsi ve Nöbet Bozuklukları (ASM Kesintisizliği, CYP450/NMB Direnci & Status Epileptikus)',
      href: '#arac=comorbidities&sub=epilepsy',
      badge: 'Nöroloji',
    },
    {
      label: 'İnme / Stroke (Serebral Perfüzyon & Üst Motor Nöron Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (Beyin Tümöründe %20–30 VTE vs Kanama İkilemi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Posterior Fossa Bulber Disfonksiyon)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Deksametazon Protokolü (Peritümöral Ödem & Adrenal Aks Yönetimi)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (KİB Düşürücü TIVA & Nöbet Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz RSI & AED Direncinde TOF Titrasyonu)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bozuklukları & Hipertonik Salin Protokolü (Osmoterapi · DI / SIADH)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Intracranial Tumors & Elevated Intracranial Pressure.',
      type: 'textbook',
      note: 'Langfitt kompliyans eğrisi, kitle etkisinde nöroaksiyel kontrendikasyonu, Süksinilkolin hiperkalemisi, enzim indükleyici AED kas gevşetici direnci ve izotonik sıvı kuralları.',
    },
    {
      citation:
        'Leffert LR, Schwamm LH. Neuraxial anesthesia in parturients with intracranial pathology: a comprehensive review and reassessment of risk. Anesthesiology. 2013;119(3):703-718.',
      type: 'guideline',
      note: 'İntrakraniyal kitlelerde MRG bazlı herniasyon riski ve nöroaksiyel anestezi güvenlik karar matrisi.',
    },
    {
      citation:
        'Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021 & Gordon CR, et al. Bevacizumab and surgical wound healing complications.',
      type: 'guideline',
      note: 'Deksametazon/antiepileptik devamı, Bevasizumab için 4–6 hafta perioperatif bekleme zorunluluğu ve gliom/metastazlarda VTE–kanama dengesi.',
    },
  ],
};
