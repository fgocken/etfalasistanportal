import { ComorbidityDefinition } from '../../types/comorbidities';

export const subduralHematoma: ComorbidityDefinition = {
  id: 'subdural-hematoma',
  name: 'Subdural Hematom — Akut & Kronik SDH (aSDH / cSDH — Travmatik & Geriatrik Yönetimi)',
  englishName:
    'Subdural Hematoma (Acute & Chronic SDH — aSDH / cSDH) — Strict Neuraxial Contraindication, DEX-CSDH & CRASH-1 Steroid Ban, Urgent Anticoagulant Reversal, BTF 4e Targets, Tension Pneumocephalus (N₂O Ban) & Geriatric Delirium / MMA Embolization Era',
  shortCode: 'Subdural Hematom (SDH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Subdural Hematom',
    'Subdural Hematoma',
    'SDH',
    'Akut Subdural Hematom',
    'aSDH',
    'Kronik Subdural Hematom',
    'cSDH',
    'Köprü Ven Kanaması',
    'Tansiyon Pnömosefali',
    'Mount Fuji İşareti',
    'MMA Embolizasyonu',
  ],
  tags: [
    { label: 'Akut & Kronik SDH’de SPİNAL / EPİDURAL MUTLAK ✕! (Akut Herniasyon & Masif Kanama!)', tone: 'rose' },
    { label: 'DEX-CSDH (NEJM 2020) & CRASH-1: Hem Kronik Hem Akut SDH’de Rutin Steroid ZARARLI (MUTLAK ✕!)', tone: 'amber' },
    { label: 'N₂O MUTLAK ✕ (Tansiyon Pnömosefali — Mount Fuji!) · Acil 4F-PCC/DOAC Reversal · %0,9 NaCl!', tone: 'indigo' },
    { label: 'aSDH: BTF SKB ≥ 100–110 & Dekompresyon Şoku · cSDH: Yaşlı Deliryum Koruması (Midazolam ✕) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'BTF 4e · DEX-CSDH (NEJM 2020) · EMBOLISE / STEM (NEJM 2024) · CRASH-1 · Stoelting’s 8e',
  summary:
    'Subdural Hematom (SDH), dura mater ile araknoid arasındaki köprü venlerin yırtılmasıyla gelişen ve BT’de sütür hatlarını geçen hilal (kresentik) biçimli kanamadır. Anestezi yönetiminde birbirinden tamamen farklı iki klinik tablo ayrılmalıdır: (1) Akut SDH (aSDH · < 72 saat): çoğunlukla yüksek enerjili travma veya yaşlı düşmesi + eşlik eden ağır beyin parankim kontüzyonu/ödemi (EDH’den çok daha yüksek mortalite: %40–60!); (2) Kronik SDH (cSDH · > 3 hafta): yaşlı (> 65–75 yaş), serebral atrofili, alkolizm, antikoagülan/antiplatelet, BOS şantı (NPH) veya SIH zemininde sinsi büyüyen vaskülarize neomembranlı hematom! Hem acil boşaltmada hem de konservatif/rezidüel SDH hastasının non-nöroşirürjik cerrahilerinde altı kural hayat kurtarır: (1) Akut veya kronik aktif SDH’de SPİNAL / EPİDURAL anestezi akut herniasyon ve masif kanama nedeniyle MUTLAK ✕ (ayrıca spinal sonrası sürekli/uykuya meyilli baş ağrısı iyatrojenik SDH kırmızı bayrağıdır!); (2) DEX-CSDH (NEJM 2020) ve CRASH-1 uyarınca ne kronik ne akut SDH’de rutin Deksametazon verilmez (sonuçları kötüleştirir!); (3) Antikoagülan alanlarda acil 4F-PCC + IV Vit K / İdarusizumab / Andeksanet uygulanır; (4) N₂O MUTLAK ✕ (burr-hole/kraniyotomi sonrası ölümcül tansiyon pnömosefali — “Mount Fuji” işareti!); (5) aSDH’de BTF 4e hedefleri (SKB ≥ 100–110, CPP 60–70, MILS + Rokuronyum RSI, nazal yol ✕, %0,9 NaCl, dekompresyon şoku hazırlığı!) uygulanır; (6) cSDH’de geriatrik kırılganlık ve yüksek deliryum (Midazolam/antikolinerjik ✕, BIS 40–60, mümkünse lokal + minimal titre sedasyon!) ile MMA embolizasyonu sonrası BT rezolüsyonu beklenir.',
  redFlagBanner: {
    title: 'SUBDURAL HEMATOM (aSDH & cSDH) 5 MUTLAK ANESTEZİ TUZAĞI — NÖROAKSİYEL HERNİASYON, DEX-CSDH / CRASH-1 STEROİD YASAĞI, N₂O TANSİYON PNÖMOSEFALİSİ, REVERSAL VE DEKOMPRESYON ŞOKU',
    message:
      '1) AKTİF AKUT VEYA KRONİK SDH’DE SPİNAL / EPİDURAL ANESTEZİ MUTLAK ✕! LOMBER BOS KAYBI TRANSTENTORYAL / TONSİLLER HERNİASYON VE KÖPRÜ VENLERDEN ANİ MASİF KANAMA TETİKLER! (SPİNAL SONRASI ORTOSTATİK ÖZELLİĞİNİ KAYBEDEN BAŞ AĞRISI / LETARJİ = İYATROJENİK SDH!) 2) DEX-CSDH (NEJM 2020) & CRASH-1: KRONİK SDH’DE DEKSAMETAZON FONKSİYONEL SONUCU KÖTÜLEŞTİRİR, AKUT SDH’DE MORTALİTEYİ ARTIRIR → RUTİN STEROİD MUTLAK ✕! 3) AZOT PROTOKSİT (N₂O) MUTLAK ✕! BURR-HOLE VEYA KRANİYOTOMİ SONRASI SUBDURAL HAVAYI GENİŞLETİP ÖLÜMCÜL TANSİYON PNÖMOSEFALİ (“MOUNT FUJİ İŞARETİ”) YAPAR! 4) ANTİKOAGÜLAN ALAN YAŞLI SDH HASTASINDA ACİL 4F-PCC + IV VİT K / İDARUSİZUMAB / ANDEKSANET VER; HEMİPAREZİDE (> 72 SA) SÜKSİNİLKOLİN ✕ (SAĞLAM KOLDAN TOF)! 5) AKUT SDH’DE BTF SKB ≥ 100–110 + DEKOMPRESYON HİPOTANSİYONU HAZIRLIĞI; KRONİK SDH’DE BENZODİAZEPİN / ANTİKOLİNERJİK ✕ (DELİRYUM!) VE YALNIZCA İZOTONİK %0,9 NaCl!',
  },
  cockpitHighlights: [
    {
      label: 'Nöroaksiyel & İyatrojenik SDH',
      value: 'Spinal / Epidural MUTLAK ✕!',
      detail: 'Küçük kronik SDH’de bile spinal herniasyon/kanama yapar! Ayrıca spinal sonrası uykuya meyil/sürekli ağrıda SDH için acil BT!',
      tone: 'rose',
    },
    {
      label: 'Kanıtlı Yasaklar (NEJM / Lancet)',
      value: 'Steroid ✕ · N₂O ✕ · Hipotonik ✕',
      detail: 'DEX-CSDH (cSDH) & CRASH-1 (aSDH): steroid zararlı! N₂O tansiyon pnömosefali yapar! %5 Dekstroz & büyük hacimli RL ✕!',
      tone: 'amber',
    },
    {
      label: 'Akut SDH (aSDH — Travma)',
      value: 'SKB ≥ 100–110 · MILS · Şok Hazır',
      detail: 'Parankim kontüzyonu eşlik eder (%40–60 mortalite)! Dekompresyon anında Cushing sönmesi şoku + %3 NaCl + Rokuronyum RSI!',
      tone: 'indigo',
    },
    {
      label: 'Kronik SDH (cSDH — Yaşlı)',
      value: '4F-PCC · Deliryum ✕ · MMA Era',
      detail: 'AF/antikoagülan reversal, Midazolam/antikolinerjik ✕, BIS 40–60; konservatif/MMA sonrası elektif cerrahi BT rezolüsyonuna ertelenir!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut SDH (aSDH) — Neden EDH’den Çok Daha Ölümcüldür?: Akut SDH’de köprü ven yırtığına neredeyse her zaman şiddetli akselerasyon-deselerasyon kaynaklı yaygın beyin parankim kontüzyonu, diffüz aksonal hasar ve ağır beyin ödemi eşlik eder. Bu nedenle hematom boşaltılsa bile postoperatif refrakter KİBAS, beyin şişmesi ve mortalite (%40–60) EDH’ye göre çok daha yüksektir.',
    'Kronik SDH (cSDH) — Yaşlı Beyin, Atrofi & Neomembran Döngüsü: İleri yaşta beyin parankimi küçülürken köprü venler gerilir; minör bir çarpma, antikoagülan/antiplatelet kullanımı, aşırı drene olan BOS şantı (NPH) veya spontan BOS kaçağı (SIH) sessiz subdural kanama başlatır. Haftalar içinde oluşan kırılgan vaskülarize neomembranlardan (Orta Meningeal Arter — MMA beslemeli!) tekrarlayan mikrosızıntılar hematomu büyütür; 2024 NEJM çalışmaları (EMBOLISE, MAGIC-MT, STEM) MMA embolizasyonunun nüksü yarıdan fazla azalttığını kanıtlamıştır.',
    'DEX-CSDH (NEJM 2020) & CRASH-1 Steroid Yasağı: Hem kronik SDH’de (DEX-CSDH: Deksametazon 6 aylık iyi nörolojik sonucu azaltıp advers olayları artırmıştır!) hem akut travmatik SDH’de (CRASH-1: mortalite artışı!) kortikosteroidlerin rutin kullanımı terk edilmiştir.',
    'Tansiyon Pnömosefali (“Mount Fuji İşareti”): Kronik veya akut SDH boşaltması (burr-hole/kraniyotomi) sonrası subdural boşlukta kalan hava, Azot Protoksit (N₂O) verildiğinde veya yüksek akımlı oksijen/pozisyon değişimiyle hızla genişleyerek frontal lobları sıkıştırır ve akut herniasyon kliniği oluşturur!',
  ],
  severityClassification: {
    title: 'Subdural Hematom Fenotipleri ve Cerrahi / Non-Nöroşirürjik Triyaj',
    rows: [
      {
        stage: 'Akut SDH — aSDH (Kalınlık > 10 mm · Şift > 5 mm · GKS Düşüşü ≥ 2 veya Anizokori)',
        criteria:
          'Acil nöroşirürjik kraniyotomi / dekompresif hemikraniektomi endikasyonu; yaygın parankim kontüzyonu ve KİBAS riski.',
        anestheticImplication:
          'MUTLAK ACİL! MILS + VL + Rokuronyum RSI, nazal ETT/NG ✕, BTF SKB ≥ 100–110, %3 NaCl/Mannitol, acil antikoagülan reversal, geniş IV/kan/Noradrenalin (dekompresyon şoku!) ve post-op entübe Nöro-YBÜ!',
      },
      {
        stage: 'Semptomatik Kronik SDH — cSDH (Konfüzyon, Hemiparezi, Baş Ağrısı, Şift)',
        criteria:
          'Yaşlı, antikoagülan/antiplatelet alan veya şantlı hastada burr-hole drenajı (± MMA embolizasyonu) gerektiren kitle.',
        anestheticImplication:
          'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ ERTELE! Önce cSDH boşaltılır! Drenaj için mümkünse lokal + minimal titre sedasyon (Deksmedetomidin/Remifentanil; Midazolam ✕!); GA gerekirse N₂O ✕, BIS 40–60, %0,9 NaCl ve antikoagülan reversal!',
      },
      {
        stage: 'Konservatif İzlenen Küçük SDH (< 10 mm, Şiftsiz, Asemptomatik) veya Yakın Opere / MMA Embolizasyonu Sonrası (< 4–8 Hafta)',
        criteria:
          'Seri BT ile küçülmesi izlenen rezidüel subdural koleksiyon + eşzamanlı non-nöroşirürjik cerrahi (ör. kalça kırığı, batın!).',
        anestheticImplication:
          'Elektif cerrahiyi BT rezolüsyonuna (≥ 4–8 hafta) ERTELE! Acil/zaman-duyarlı ortopedi/batın cerrahisinde: SPİNAL/EPİDURAL MUTLAK ✕ (genel anestezi veya periferik sinir bloğu!), N₂O ✕, SKB piklerinden kaçın, NSAİİ/antikoagülan ✕, mekanik IPC ve post-op kontrol BT!',
      },
      {
        stage: 'Tam Rezorbe Olmuş Eski SDH (> 2–3 Ay · Normal Kontrol BT · Rezidüel Koleksiyon & Şift Yok)',
        criteria:
          'Hematom ve pnömosefali tamamen kaybolmuş, altta yatan SIH/şant aşırı drenajı düzeltilmiş.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır. Yaşlı/antikoagülanlı hastada düşme/deliryum önlemleri ve ASRA 2025 kontrolü uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif Akut veya Kronik SDH’de Nöroaksiyel Anestezi (Spinal / Epidural) MUTLAK ✕!',
      content:
        'Asemptomatik küçük kronik SDH’de dahi lomber dural ponksiyonla gelişen BOS basıncı düşüşü köprü venleri gererek akut masif subdural kanama ve transtentoryal/tonsiller herniasyon yapar! Eşzamanlı kalça kırığı veya alt ekstremite cerrahisinde spinal yerine KİB korumalı genel anestezi veya (uygunsa) USG kılavuzlu periferik sinir bloğu seçilir. Ayrıca spinal/epidural anestezi sonrası ortostatik özelliğini kaybeden sürekli baş ağrısı, kusma veya uykuya meyilde “basit PDPH” sanmayıp iyatrojenik SDH için acil Beyin BT çek!',
    },
    {
      number: 2,
      title: 'DEX-CSDH (NEJM 2020) & CRASH-1: Hem Kronik Hem Akut SDH’de Rutin Steroid Kullanma!',
      content:
        'DEX-CSDH çalışması kronik SDH’de Deksametazon’un fonksiyonel iyileşmeyi bozduğunu ve enfeksiyon/hiperglisemi/komplikasyonları artırdığını; CRASH-1 ise akut travmatik beyin hasarında steroidlerin mortaliteyi yükselttiğini kanıtlamıştır → rutin kortikosteroid verilmez!',
    },
    {
      number: 3,
      title: 'Azot Protoksit (N₂O) MUTLAK YASAK — Tansiyon Pnömosefali (“Mount Fuji İşareti”) Koruması!',
      content:
        'SDH boşaltması (burr-hole veya kraniyotomi) sırasında ve sonrasında subdural aralıkta kalan rezidüel hava N₂O varlığında hızla genişleyerek tansiyon pnömosefali ve akut herniasyon yapar! Cerrahi boyunca ve takip eden en az 3–4 hafta boyunca (hava BT’de tamamen rezorbe olana kadar) N₂O KESİNLİKLE kullanılmaz!',
    },
    {
      number: 4,
      title: 'Antikoagülan Reversal, Süksinilkolin Yasağı (> 72 sa Hemiparezi!) & Sağlam Koldan TOF',
      content:
        'Yaşlı cSDH ve aSDH hastalarının çoğu Warfarin/DOAC/antiplatelet kullanır → büyüyen veya cerrahi gerektiren SDH’de acil 4F-PCC + IV Vitamin K / İdarusizumab / Andeksanet uygulanır (cerrahisiz antiplatelet izlemde rutin trombosit verilmez). Subakut/kronik hemiparezide (> 72 saat!) Süksinilkolin ölümcül hiperkalemi yapar → Rokuronyum kullan ve TOF monitörünü daima SAĞLAM kola tak!',
    },
    {
      number: 5,
      title: 'aSDH (BTF 4e + Dekompresyon Şoku) vs cSDH (Geriatrik Deliryum & Minimal Sedasyon) Farkını Uygula!',
      content:
        'Akut SDH’de travma kuralları geçerlidir: MILS + VL + Rokuronyum RSI, nazal ETT/NG ✕, SKB ≥ 100–110, CPP 60–70, hipovolemik herniasyonda %3 Hipertonik Salin, %0,9 NaCl ve dura açılışında ani Cushing sönmesi şokuna karşı hazır kan + Noradrenalin! Kronik SDH’de ise yaşlı hastada deliryumu (POD) önlemek için Midazolam/antikolinerjik/Meperidin ✕, BIS 40–60, lokal + düşük doz Deksmedetomidin/Remifentanil ve normovolemi (aşırı dehidrasyon beyin re-ekspansiyonunu geciktirir!) esastır.',
    },
    {
      number: 6,
      title: 'Post-Op Düz Yatış / Subdural Dren Koruması, Nöbet & İlk Gün Mekanik IPC (VTE)',
      content:
        'cSDH burr-hole drenajı sonrası subdural boşluğun beyin re-ekspansiyonuyla kapanması için hastalar genellikle 24–48 saat düz/hafif yükseltilmiş (0–15°) yatırılır ve subdural drenin negatif basınç/seviye ayarı korunur. Antikoagülan ve NSAİİ’lerden kaçınılır; mekanik IPC ilk günden takılır ve nöbet gelişirse (veya ağır aSDH’de ilk 7 gün profilakside) Levetirasetam seçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — aSDH (BTF 4e) vs cSDH (Yaşlı Serebral Perfüzyon)',
      direction: 'stable',
      target: 'aSDH: SKB ≥ 100–110 · CPP 60–70 | cSDH: Bazalin ± %15’i (SKB 110–150 · HT piki > 160 ✕!)',
      rationale: 'aSDH’de hipotansiyon mortaliteyi ikiye katlar; cSDH’de ise aşırı HT piki kırılgan neomembranlardan yeniden kanama, hipotansiyon ise yaşlı beyinde iskemi/deliryum yapar.',
    },
    {
      parameter: 'Ventilasyon & Gaz Seçimi',
      direction: 'stable',
      target: 'PaCO₂ 35–40 mmHg (Aktif herniasyonda geçici 28–32) · SpO₂ ≥ %95 · N₂O MUTLAK ✕!',
      rationale: 'N₂O subdural havayı genişletip tansiyon pnömosefali yapar; hiperkapni KİB’i ve kanamayı artırır.',
    },
    {
      parameter: 'Sıvı Dengesi & Ozmolalite',
      direction: 'stable',
      target: 'Yalnızca izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕) · cSDH’de Övolemi!',
      rationale: 'Hipotonik sıvılar beyin ödemini artırır; cSDH’de övolemi beyin parankiminin yeniden genişleyip subdural boşluğu kapatmasına yardım eder.',
    },
    {
      parameter: 'Sıcaklık, Glukoz & Anestezi Derinliği (Yaşlı cSDH)',
      direction: 'stable',
      target: 'Sıcaklık 36,0–37,2 °C (Ateş ✕) · Glukoz 110–180 mg/dL · BIS 40–60 (Burst Suppression ✕!)',
      rationale: 'Ateş ve hiperglisemi nöron hasarını, burst suppression ise geriatrik deliryumu artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O — Cerrahide ve Sonraki 3–4 Haftada!)',
        detail: 'Subdural boşluktaki havaya hızla difüze olarak ölümcül tansiyon pnömosefali (“Mount Fuji işareti”) ve akut herniasyon oluşturur!',
        alternative: 'O₂/Hava ile Propofol TIVA veya ≤ 0,8 MAC Sevofluran',
      },
      {
        agent: 'Kortikosteroidler (Deksametazon — DEX-CSDH NEJM 2020 & CRASH-1!)',
        detail: 'Hem kronik SDH’de hem akut travmatik SDH’de nörolojik sonuçları kötüleştirir, enfeksiyon/hiperglisemi ve mortaliteyi artırır!',
        alternative: 'Cerrahi boşaltma / MMA embolizasyonu ve (akut herniasyonda) %3 Hipertonik Salin / Mannitol',
      },
      {
        agent: 'Spinal / Epidural Anestezi (Aktif Akut veya Kronik SDH’de!)',
        detail: 'Lomber BOS kaybıyla köprü ven yırtığını/kanamasını büyütür ve akut unkal/tonsiller herniasyon yapar!',
        alternative: 'KİB korumalı genel anestezi veya ekstremite cerrahisinde USG kılavuzlu periferik sinir bloğu',
      },
      {
        agent: 'Süksinilkolin (> 72 sa Hemiparezi / Akut KİBAS), Benzodiazepinler (Yaşlı cSDH!) & NSAİİ / Hipotonik Sıvılar',
        detail: 'Süksinilkolin hiperkalemi/KİB artışı; Midazolam ağır yaşlı deliryumu; NSAİİ yeniden kanama; %5 Dekstroz/RL ise beyin ödemi yapar.',
        alternative: 'Rokuronyum (sağlam koldan TOF!), Deksmedetomidin/Remifentanil, Parasetamol ve %0,9 NaCl',
      },
    ],
    caution: [
      {
        agent: 'Derin Sedasyon (Lokal Anestezi Altında cSDH Burr-Hole Drenajında!)',
        detail: 'Yaşlı hastada aşırı sedasyon hava yolu obstrüksiyonu ve hiperkapniye (PaCO₂ ↑ → KİB artışı ve beyin şişmesi!) yol açar.',
        alternative: 'Minimal titre Remifentanil veya düşük doz Deksmedetomidin + kapnografi izlemi (tolere edemezse güvenli genel anestezi!)',
      },
      {
        agent: 'Mannitol (Hipovolemik aSDH veya Yaşlı KKY/KBH’li cSDH’de)',
        detail: 'Hipovolemik şoku derinleştirir veya yaşlıda geçici volüm yüklenmesi/elektrolit bozukluğu yapar.',
        alternative: 'Hipovolemik aSDH herniasyonunda %3 Hipertonik Salin (3–5 mL/kg)',
      },
    ],
    preferred: [
      {
        agent: 'cSDH Burr-Hole İçin Lokal Anestezi + Minimal Titre Sedasyon (Deksmedetomidin / Remifentanil) — veya BIS Kılavuzlu Propofol TIVA',
        detail: 'Yaşlı çoklu komorbiditeli hastada deliryum ve hemodinamik dalgalanmayı en aza indirir.',
      },
      {
        agent: 'aSDH İçin Etomidat / Vazopresör Destekli Propofol TIVA + Rokuronyum 1,2 mg/kg + %3 Hipertonik Salin + %0,9 NaCl',
        detail: 'BTF 4e hedeflerini (SKB ≥ 100–110, CPP 60–70) korurken KİB’i düşürür.',
      },
      {
        agent: '4-Faktör PCC + IV Vitamin K / İdarusizumab / Andeksanet Alfa (Antikoagülan Reversal)',
        detail: 'Yaşlı AF/kapak hastasında volüm yüklemeden dakikalar içinde hemostaz sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Warfarin & DOAC’lar (Apiksaban, Rivaroksaban, Dabigatran)',
        action: 'hold',
        actionLabel: 'DERHAL KES + ACİL REVERSAL! · NÖROŞİRÜRJİ ONAYIYLA GEÇ YENİDEN BAŞLA',
        timing: 'Akut/cerrahi SDH’de acil 4F-PCC/antidot; yeniden başlama genellikle tam rezolüsyon sonrası 2–4+ hafta (mekanik kapakta bireysel erken tartışma!)',
        rationale: 'Aktif neomembran zemininde erken antikoagülasyon yüksek nüks subdural kanama yapar.',
      },
      {
        drugClass: 'Antiplateletler (Aspirin, Klopidogrel — Koroner Stent / İkincil Koruma)',
        action: 'hold',
        actionLabel: 'AKTİF SDH’DE KES (STENT VARSA KARDİYOLOJİ + NÖROŞİRÜRJİ KONSEYİ!)',
        timing: 'Cerrahi sonrası BT stabilitesiyle (genellikle 1–4 hafta) Kardiyoloji/Nöroşirürji ortak kararında geri dönülür',
        rationale: 'Nüks subdural hematom ile koroner stent trombozu riskini dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik / Büyüyen Akut veya Kronik SDH — Non-Nöroşirürjik Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE — Önce SDH Tedavisi!',
      detail: 'Kitle etkili SDH boşaltılmadan veya stabilize edilmeden elektif cerrahiye girilmez.',
    },
    {
      condition: 'Konservatif İzlenen veya Yakın Opere / MMA Embolizasyonu Yapılmış Rezidüel SDH (< 4–8 Hafta)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ BT REZOLÜSYONUNA (≥ 4–8 Hafta) ERTELE',
      detail: 'Subdural neomembran nüksü ve rezidüel pnömosefali (ilk 3–4 hafta N₂O riski!) geçene kadar beklenir.',
    },
    {
      condition: 'Tam Rezorbe Eski SDH (> 2–3 Ay · Normal BT) veya Acil Cerrahi Gereksinimi',
      decision: 'proceed',
      decisionLabel: 'SPİNAL & N₂O YASAĞI, DELİRYUM KORUMASI & REVERSAL İLE DEVAM',
      detail: 'Aktif SDH acilinde nöroaksiyel ve N₂O kesinlikle dışlanır; genel anestezi/periferik blok ve mekanik IPC ile ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Akut (aSDH — travma, servikal omurga, çoklu travma!) vs Kronik (cSDH — yaşlı, düşme, alkol, antikoagülan, BOS şantı/NPH, SIH!) ayrımı yapılır.',
        'Bazal GKS, kognitif skor (yaşlı cSDH’de 4AT!), pupil simetrisi, hemiparezi, afazi ve son antikoagülan/antiplatelet doz saati belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin BT (hilal biçimli hematom kalınlığı, orta hat şifti, akut-üzerine-kronik taze kanama, rezidüel pnömosefali!).',
        'Tam kan (Hb, trombosit), INR/aPTT/fibrinojen, anti-Xa (DOAC), elektrolitler (Na⁺!), böbrek/karaciğer fonksiyonları, glukoz, EKG ve (aSDH/majör cerrahide) kan grubu/cross-match.',
      ],
      optimizationAndConsults: [
        'Antikoagülan ilişkili SDH’de 4F-PCC + IV Vit K / İdarusizumab / Andeksanet indüksiyon öncesi uygulanır; koroner stent/mekanik kapak varsa Kardiyoloji + Nöroşirürji ortak planı alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Aktif SDH’de SPİNAL VE EPİDURAL MUTLAK ✕! cSDH burr-hole drenajında lokal anestezi + minimal titre sedasyon (Deksmedetomidin/Remifentanil) mükemmeldir; aSDH veya non-nöroşirürjik acillerde N₂O’suz Propofol TIVA (veya ≤ 0,8 MAC Sevofluran) + Rokuronyum seçilir.',
      ],
      monitoringAndAccess: [
        'aSDH’de geniş 2 IV hat + İnvaziv Arter Hattı (dekompresyon hipotansiyonu & BTF SKB ≥ 100–110!), cSDH’de yaşlı komorbiditeye göre arter hattı + işlenmiş EEG (BIS 40–60 — deliryum önleme!) + SAĞLAM KOLDAN TOF monitörü!',
      ],
      airwayManagement: [
        'aSDH’de MILS + video laringoskopi + Rokuronyum 1,2 mg/kg RSI (nazal ETT/NG ✕!); cSDH genel anestezisinde öksürüksüz, hipertansif piksiz (neomembran kanama koruması!) nazik video laringoskopi.',
      ],
      inductionAndMaintenance: [
        'Midazolam ve antikolinerjikler (yaşlı cSDH’de deliryum!) kullanılmaz; Etomidat veya yavaş titre Propofol + Remifentanil/Fentanil + Rokuronyum; aSDH’de dura açılmadan hemen önce hazır Noradrenalin + kan ürünleri!',
      ],
      ventilationFluidPosition: [
        'N₂O MUTLAK ✕! PaCO₂ 35–40 mmHg (yalnızca aktif herniasyonda geçici 28–32!), PEEP ≤ 5–8 cmH₂O, yalnızca izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕!), normotermi (< 37,5 °C), glukoz 110–180 ve ilk günden mekanik IPC!',
      ],
      emergenceAndExtubation: [
        'Hipertansif piksiz, öksürüksüz ekstübasyon + sağlam koldan TOF > 0,9 (Sugammadeks!). cSDH’de uyanır uyanmaz gözlük/işitme cihazı iadesi ve nörolojik kontrol; ağır aSDH’de (pre-op GKS < 9, yaygın beyin şişmesi) entübe Nöro-YBÜ transferi!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Nöro-YBÜ / HDU’da saatlik GKS, pupil, motor güç, 4AT deliryum taraması, ateş (< 37,5 °C) ve kontrol Beyin BT (nüks kanama veya tansiyon pnömosefali!).',
        'cSDH drenajı sonrası cerrahın önerdiği baş pozisyonu (genellikle 0–15° düz yatış — beyin re-ekspansiyonu için!) ve subdural dren bakımı korunur.',
      ],
      analgesiaStrategy: [
        'Parasetamol + düşük doz kısa etkili opioid (NSAİİ’ler yeniden kanama riski nedeniyle MUTLAK ✕; Meperidin/benzodiazepin POD nedeniyle ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Uyanma gecikmesi, yeni anizokori veya ani nörolojik kötüleşmede derhal TANSİYON PNÖMOSEFALİ veya akut yeniden kanama düşünülüp %100 O₂ + acil Beyin BT istenir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'asdh-vs-csdh-side-by-side',
      title: 'İki Farklı Dünya: Akut SDH (aSDH) vs Kronik SDH (cSDH) Anestezi Farkları',
      badge: 'aSDH vs cSDH',
      tone: 'indigo',
      items: [
        'Akut SDH (aSDH · < 72 sa): Travmatik parankim kontüzyonu + yüksek mortalite (%40–60)! Yönetim = BTF 4e (SKB ≥ 100–110, CPP 60–70, MILS + Rokuronyum RSI, nazal yol ✕, %3 NaCl, dekompresyon şokuna hazır kan + Noradrenalin, CRASH-1 steroid ✕, çoğunlukla entübe YBÜ!).',
        'Kronik SDH (cSDH · > 3 hafta): Yaşlı (> 65–75), antikoagülan/şant/SIH zemininde neomembran kanaması! Yönetim = Acil 4F-PCC/DOAC reversal, DEX-CSDH gereği steroid ✕, lokal + minimal sedasyon (veya BIS 40–60 GA), Midazolam/antikolinerjik ✕ (POD!), N₂O ✕ (Mount Fuji tansiyon pnömosefali!), post-op 0–15° düz yatış + övolemi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Post-Op / İntraoperatif Tansiyon Pnömosefali (“Mount Fuji İşareti”), Akut Yeniden Kanama veya Dekompresyon Şoku',
    subtitle: 'Uyanmama, Ani Midriyazis veya Dura Açılışında Çöken Tansiyon İçin İlk 60 Saniye',
    triggers: [
      'Yanlışlıkla N₂O kullanımı veya burr-hole/kraniyotomi sonrası subdural boşluğa hava dolması (tansiyon pnömosefali!)',
      'aSDH dura açılışında Cushing sempatik tonusunun aniden çökmesi (dekompresyon hipotansiyonu)',
      'Yetersiz antikoagülan reversal veya ekstübasyon HT pikiyle akut yeniden kanama',
    ],
    recognition: [
      'TANSİYON PNÖMOSEFALİ / YENİDEN KANAMA: Beklenmedik uyanmama, hızlı GKS düşüşü, yeni anizokori, hemiparezi, nöbet veya Cushing yanıtı!',
      'DEKOMPRESYON ŞOKU: Dura açılışından saniyeler sonra SKB’nin hızla < 70–80 mmHg’ye çökmesi!',
    ],
    immediateSteps: [
      '1. TANSİYON PNÖMOSEFALİ ŞÜPHESİNDE: N₂O kullanılıyorsa DERHAL KAPAT, FiO₂ 1,0 (%100 O₂ — subdural azotu hızla yıkar!) ver, başı düz/hafif yükselt (0–15°), hava yolunu güvenceye al, ACİL BEYİN BT (“Mount Fuji işareti”!) çek ve acil yatak başı burr-hole iğne aspirasyonu / cerrahi dekompresyon için Beyin Cerrahisini çağır!',
      '2. DEKOMPRESYON ŞOKUNDA: Anestezik derinliği azalt, %0,9 NaCl + kan ürünleri (MTP!) bas ve Noradrenalin infüzyonuyla SKB’yi hemen ≥ 100–110 mmHg’ye yükselt (erişkinde dirençli şokta batın/toraks FAST USG!).',
      '3. AKUT YENİDEN KANAMA / HERNİASYONDA: Baş 30° yukarı, geçici PaCO₂ 28–32, IV %3 Hipertonik Salin (3–5 mL/kg), acil 4F-PCC/antidot + acil re-eksplorasyon!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon (MTP) & Travma Resüsitasyon Protokolünü Aç',
  },
  quickChecklist: [
    'aSDH vs cSDH ayrımı yapıldı; aktif akut veya kronik SDH’de SPİNAL ve EPİDURAL anestezi kesinlikle dışlandı',
    'DEX-CSDH (NEJM 2020) & CRASH-1 gereği rutin steroid (Deksametazon) ve tansiyon pnömosefali riski nedeniyle N₂O kesinlikle yasaklandı',
    'Antikoagülan (Warfarin/DOAC) alıyorsa acil 4F-PCC + IV Vit K / İdarusizumab / Andeksanet tamamlandı; hemiparezide (> 72 sa) Süksinilkolin dışlanıp sağlam koldan TOF kuruldu',
    'aSDH’de BTF SKB ≥ 100–110 + MILS + nazal yol ✕ + dekompresyon şoku hazırlığı; cSDH’de Midazolam/antikolinerjik ✕ + BIS 40–60 + övolemi sağlandı',
    'Yalnızca izotonik %0,9 NaCl (%5 Dekstroz/RL ✕), ateş < 37,5 °C, glukoz 110–180, mekanik IPC ve post-op pnömosefali/re-kanama nörolojik takibi planlandı',
  ],
  contextualLinks: [
    {
      label: 'İntrakraniyal Epidural Hematom — EDH (EDH vs SDH Farkları & BTF 4e)',
      href: '#arac=comorbidities&sub=epidural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'Travmatik Beyin Hasarı — TBH / TBI (SIBICC KİBAS, DCO, TRAIN 2024 & PSH)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Acil 4F-PCC/DOAC Reversal & PATCH)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Subaraknoid Kanama — aSAH (Anevrizma, Nimodipin, Vazospazm & CSW)',
      href: '#arac=comorbidities&sub=subarachnoid-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (Şant Aşırı Drenajı SDH & Geriatrik Deliryum)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Spontan İntrakraniyal Hipotansiyon — SIH (%20–40 Bilateral Subdural Hematom!)',
      href: '#arac=comorbidities&sub=spontaneous-intracranial-hypotension',
      badge: 'Nöroloji',
    },
    {
      label: 'Atriyal Fibrilasyon (Yaşlı SDH’de Antikoagülan Kesme & Yeniden Başlama İkilemi)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Akut SDH Çoklu Travma & Dekompresyon Şoku)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Deksmedetomidin Protokolü (cSDH Burr-Hole Sedasyonu & Geriatrik Deliryum Koruması)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum & Hipertonik Salin Protokolü (%3 NaCl & İzotonik %0,9 NaCl)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (Acil 4F-PCC + IV Vitamin K Reversal)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (MILS + Süksinilkolinsiz RSI & Sağlam Koldan TOF)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hutchinson PJ, Edlmann E, Bulters D, et al. (DEX-CSDH Trial). Trial of Dexamethasone for Chronic Subdural Hematoma. N Engl J Med. 2020;383(27):2616-2627.',
      type: 'trial',
      note: 'Kronik SDH’de Deksametazon kullanımının 6 aylık fonksiyonel iyileşmeyi kötüleştirdiği ve advers olayları artırdığını kanıtlayan dönüm noktası RKÇ.',
    },
    {
      citation:
        'Davies JM, Knopman J, Mokin M, et al. (EMBOLISE) & Fiorella D, et al. (STEM) & Liu J, et al. (MAGIC-MT). Middle Meningeal Artery Embolization for Subacute or Chronic Subdural Hematoma. N Engl J Med. 2024;391(20).',
      type: 'trial',
      note: 'Subakut/kronik SDH’de Orta Meningeal Arter (MMA) embolizasyonunun nüks ve re-operasyon oranını anlamlı azalttığını gösteren 2024 NEJM RKÇ’leri.',
    },
    {
      citation:
        'Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury (BTF 4th Ed.) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Subdural Hematoma.',
      type: 'textbook',
      note: 'aSDH SKB ≥ 100–110 / CPP 60–70, CRASH-1 steroid yasağı, N₂O kaynaklı tansiyon pnömosefali (“Mount Fuji”), nöroaksiyel kontrendikasyonu ve geriatrik deliryum yönetimi.',
    },
  ],
};
