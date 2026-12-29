import { ComorbidityDefinition } from '../../types/comorbidities';

export const intraparenchymalHemorrhage: ComorbidityDefinition = {
  id: 'intraparenchymal-hemorrhage',
  name: 'İntraparankimal Hemoraji — İPH (Spontan İntraserebral Hemoraji / İKH)',
  englishName:
    'Intraparenchymal Hemorrhage (IPH / Spontaneous Intracerebral Hemorrhage — ICH) — AHA/ASA 2022 & INTERACT3 Care Bundle, Smooth SBP 130–140 (ATACH-2), Urgent 4F-PCC / DOAC Reversal, PATCH Platelet Transfusion Ban, Cerebral Amyloid Angiopathy (CAA), EVD Safety & Herniation Rescue',
  shortCode: 'İntraparankimal Hemoraji (İPH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: false,
  aliases: [
    'İntraparankimal Hemoraji',
    'Intraparenchymal Hemorrhage',
    'IPH',
    'İPH',
    'İntraserebral Hemoraji',
    'Intracerebral Hemorrhage',
    'ICH',
    'İKH',
    'Beyin Kanaması',
    'Hemorajik İnme',
    'Serebral Amiloid Anjiyopati',
    'CAA',
    'Serebellar Hemoraji',
    'İntraventriküler Hemoraji',
    'IVH',
  ],
  tags: [
    { label: 'SKB 130–140 mmHg (Pürüzsüz · Dalgalanma ✕!) — ATACH-2: < 130 veya Ani > 60 mmHg Düşüş = ABY & İskemi!', tone: 'rose' },
    { label: 'Acil Reversal: 4F-PCC + Vit K · İdarusizumab · Andeksanet — PATCH: Cerrahisiz Rutin Trombosit ✕!', tone: 'amber' },
    { label: 'Yakın İPH < 3–6 Ay Elektif ✕ · Nöroaksiyel ✕ · Süksinilkolin ✕ (Sağlam Koldan TOF!) · CAA = Ömür Boyu!', tone: 'indigo' },
    { label: 'Propofol TIVA · %0,9 NaCl (RL/%5 Dekstroz ✕) · Ateş < 37,5 °C · İlk Gün IPC · AHA/ASA 2022', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA 2022 Spontan İKH · INTERACT3 (Lancet 2023) · ATACH-2 · PATCH Trial · Stoelting’s 8e',
  summary:
    'Spontan İntraparankimal Hemoraji (İPH / İKH), travma dışı beyin parankimi içine kanamadır ve tüm inmelerin %15–20’sini oluşturmasına karşın en yüksek erken mortalite ve sakatlık oranına sahiptir. İki ana primer etiyoloji vardır: (1) Derin (bazal gangliyon, talamus, pons, serebellum) hipertansif İPH (Charcot-Bouchard mikroanevrizmaları) ve (2) Yaşlılarda (> 60 yaş) lober Serebral Amiloid Anjiyopati (CAA — ömür boyu çok yüksek yeniden kanama riski!); genç/atipik olgularda AVM, kavernom, tümör, CVST veya sempatomimetikler taranır. Non-nöroşirürjik veya acil cerrahiye gelen akut/subakut/kronik İPH hastasında altı kural hayat kurtarır: (1) AHA/ASA 2022 & INTERACT3 uyarınca hedef pürüzsüz SKB 130–140 mmHg’dir (Nikardipin/Esmolol/Labetalol — Sodyum Nitroprusid & Nitrogliserin KİB’i artırdığı için ✕!), ancak ATACH-2 gereği SKB < 130 veya 1 saatte > 60–90 mmHg ani düşüş böbrek/perihematomal iskemi yapar; (2) Antikoagülan ilişkili İPH’de acil 4F-PCC + IV Vit K (Warfarin), İdarusizumab (Dabigatran) veya Andeksanet/4F-PCC (Apiksaban/Rivaroksaban) verilir; ancak PATCH çalışmasına göre acil cerrahi gerekmiyorsa antiplatelet alanlarda rutin trombosit transfüzyonu ZARARLIDIR (✕!); (3) Yakın İPH’de (< 3–6 ay) tüm elektif non-nöroşirürjik cerrahiler ertelenir ve kitle etkisi/IVH/koagülopatide nöroaksiyel (spinal/epidural) MUTLAK ✕; (4) Süksinilkolin yasaktır (KİB ↑ + hemiparezide > 72 sa hiperkalemi!) → Rokuronyum + sağlam koldan TOF!; (5) Propofol TIVA, baş 30° yukarı, PaCO₂ 35–40, izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕), glukoz 110–180 ve kesin normotermi (< 37,5 °C!) esastır; (6) İlk günden mekanik IPC (CLOTS-3), EVD tragus sıfırlama ve serebellar İPH (> 3 cm) beyin sapı basısı uyanıklığı şarttır.',
  redFlagBanner: {
    title: 'İNTRAPARANKİMAL HEMORAJİ (İPH / İKH) 5 MUTLAK ANESTEZİ TUZAĞI — SKB 130–140 PENCERESİ, PATCH TROMBOSİT YASAĞI, NÖROAKSİYEL / SÜKSİNİLKOLİN, SEREBELLAR BASI VE CAA',
    message:
      '1) KAN BASINCI HEM PİKE HEM ANİ ÇÖKÜŞE TAHAMMÜL ETMEZ! HEDEF PÜRÜZSÜZ SKB 130–140 mmHg (NİKARDİPİN / ESMOLOL / LABETALOL — SODYUM NİTROPRUSİD & NİTROGLİSERİN KİB’İ ARTIRIR ✕!) — ATACH-2 UYARINCA SKB < 130 VEYA SAATTE > 60–90 mmHg ANİ DÜŞÜŞ ABY VE İSKEMİ YAPAR! 2) ANTİKOAGÜLAN İLİŞKİLİ İPH’DE ACİL 4F-PCC / İDARUSİZUMAB / ANDEKSANET VER — ANCAK PATCH TRIAL GEREĞİ ACİL NÖROŞİRÜRJİK CERRAHİ GEREKMİYORSA ANTİPLATELET ALANLARDA RUTİN TROMBOSİT TRANSFÜZYONU MORTALİTEYİ ARTIRIR (MUTLAK ✕!)! 3) YAKIN İPH (< 3–6 AY) ELEKTİF CERRAHİ MUTLAK ERTELEME VE AKUT/SUBAKUT KİTLE ETKİSİ / KOAGÜLOPATİDE SPİNAL / EPİDURAL MUTLAK ✕! 4) SÜKSİNİLKOLİN MUTLAK ✕ (KİB ↑ + HEMİPAREZİDE > 72 SAAT ÖLÜMCÜL HİPERKALEMİ!) → ROKURONYUM + TOF DAİMA SAĞLAM KOLDAN! 5) SEREBELLAR İPH (> 3 cm) SAATLER İÇİNDE BEYİN SAPI HERNİASYONU YAPAR (ACİL DEKOMPRESYON!); LOBER CAA İSE ÖMÜR BOYU YENİDEN KANAMA RİSKİ TAŞIR (ANTİKOAGÜLAN / NSAİİ ✕)!',
  },
  cockpitHighlights: [
    {
      label: 'SKB Hedefi (ATACH-2 / INTERACT3)',
      value: 'Pürüzsüz SKB 130–140 mmHg',
      detail: 'Nikardipin / Esmolol! < 130 veya ani > 60 mmHg düşüş (ABY/iskemi) ✕; Nitroprusid/NTG (KİB ↑) ✕!',
      tone: 'rose',
    },
    {
      label: 'Koagülasyon & PATCH Kuralı',
      value: '4F-PCC · İdarusizumab · Plt ✕',
      detail: 'Warfarin → 4F-PCC + Vit K! Antiplatelet İPH’de cerrahisiz rutin trombosit transfüzyonu ZARARLI (PATCH)!',
      tone: 'amber',
    },
    {
      label: 'Zamanlama, Nöroaksiyel & NMB',
      value: '< 3–6 Ay Ertele · Sch ✕ · Sağlam TOF',
      detail: 'Akut/subakut İPH’de spinal/epidural ✕! Hemiparezide Süksinilkolin arrest yapar → Rokuronyum + sağlam koldan TOF!',
      tone: 'indigo',
    },
    {
      label: 'KİB, EVD, Ateş & VTE',
      value: 'Propofol · %0,9 NaCl · < 37,5 °C · IPC',
      detail: 'Hipotonik %5 Dekstroz & RL ✕, glukoz 110–180, ateş kesin ✕! İlk gün mekanik IPC; EVD tragus hizası sıfırla!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hematom Genişlemesi (İlk 3–24 Saat — Mortalitenin Ana Belirleyicisi): Spontan İPH hastalarının %30–40’ında ilk 24 saat içinde (özellikle ilk 3–6 saatte, antikoagülan kullanımında veya BT anjiyoda “spot sign” varlığında!) hematom büyür. İntraoperatif laringoskopi/ekstübasyon hipertansif pikleri ve düzeltilmemiş koagülopati hematom genişlemesini doğrudan tetikler.',
    'Etiyoloji & Lokalizasyon Farkları (Derin HT vs Lober CAA vs Serebellar): Derin parankimal kanamalar (putamen, talamus, pons, serebellum) kronik hipertansiyona bağlıdır; > 3 cm serebellar hematom veya 4. ventrikül basısı saatler içinde akut obstrüktif hidrosefali ve beyin sapı herniasyonu oluşturur. Yaşlılarda (> 60 yaş) lober (kortikal-subkortikal) kanamanın baş nedeni olan Serebral Amiloid Anjiyopati (CAA), damar duvarında β-amiloid birikimiyle kırılganlık yaratarak ömür boyu yüksek nüks kanama riski taşır!',
    'İntraventriküler Hemoraji (IVH %40), Perihematomal Ödem & Nörojenik Kardiyopulmoner Hasar: Kanın ventriküllere açılması akut obstrüktif hidrosefali (EVD ihtiyacı!) yapar. Kan yıkım ürünleri (trombin, hemoglobin) günler içinde artan vazojenik/sitotoksik perihematomal ödem (ve ateşle şiddetlenen nöronal hasar!) doğurur. Ayrıca ağır İPH katekolamin deşarjıyla nörojenik Takotsubo kardiyomiyopatisi (ST-T değişikliği, troponin ↑) ve nörojenik pulmoner ödem oluşturabilir.',
    'Üst Motor Nöron Etkisi & Nöbet/VTE Dinamiği: Hemiparezi gelişen hastalarda 72 saatten sonra (6 aya kadar!) ekstrajunctional ACh reseptör artışıyla Süksinilkolin ölümcül hiperkalemi yapar ve paretik kolda non-depolarizan direnci gelişir (TOF daima sağlam koldan!). Nöbetlerin çoğu ilk 24 saatte ve lober kanamalarda (%10–15) görülür; hareketsiz İPH hastasında DVT/PE riski çok yüksek olduğundan ilk günden mekanik IPC zorunludur.',
  ],
  severityClassification: {
    title: 'İPH Evresi & Etiyolojisine Göre Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Akut / Erken Subakut İPH (< 30 Gün · Aktif Hematom, IVH, EVD veya Serebellar Bası)',
        criteria:
          'Aktif hematom genişleme/ödem fazı, KİBAS riski, olası koagülopati/reversal veya yeni EVD.',
        anestheticImplication:
          'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLER MUTLAK KONTRENDİKE! Hayat kurtarıcı acil cerrahide: NÖROAKSİYEL MUTLAK ✕, indüksiyon öncesi arter hattı, SKB 130–140, acil koagülasyon reversal, Propofol TIVA, %0,9 NaCl, EVD klemp/tragus kuralı ve Nöro-YBÜ!',
      },
      {
        stage: 'Geç Subakut İPH (1–6 Ay · Hematom Rezorpsiyonu & Etiyolojik Araştırma Dönemi)',
        criteria:
          'Hematom küçülüyor, ancak serebral otoregülasyon tam oturmamış; gizli AVM/kavernom/tümör için kontrol MRG/anjiyo bekleniyor olabilir.',
        anestheticImplication:
          'Elektif cerrahiyi ≥ 3–6 ay ERTELE! Zaman-duyarlı (kanser/kalça kırığı) cerrahide Nöroloji/Nöroşirürji onayıyla SKB piki ✕ (< 140), Süksinilkolin ✕ (sağlam koldan TOF!), mekanik IPC ve pürüzsüz ekstübasyon.',
      },
      {
        stage: 'Kronik Stabil Derin Hipertansif İPH Öyküsü (> 6 Ay · Sekonder Vasküler Lezyon Dışlanmış)',
        criteria:
          'Hematom tamamen rezorbe, tansiyon kontrollü, AVM/anevrizma/CAA yok; olası rezidüel hemiparezi/disfaji.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Bazal defisit belgele, SKB piklerini önle, disfaji varsa Rokuronyum RSI, paretik ekstremiteyi koru ve sağlam koldan TOF ölç!',
      },
      {
        stage: 'Serebral Amiloid Anjiyopati — CAA (Yaşlı Lober İPH & Kortikal Mikrosızıntılar)',
        criteria:
          'Zaman ne kadar geçerse geçsin ömür boyu yıllık %5–10+ spontan lober yeniden kanama riski!',
        anestheticImplication:
          'ÖMÜR BOYU SKB PİKİ ✕ (120–140 mmHg), antikoagülan/trombolitik/NSAİİ’den mümkün olduğunca kesin kaçınma, mekanik IPC önceliği ve entübasyon/ekstübasyon HT pikini agresif baskılama!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pürüzsüz SKB 130–140 mmHg Hedefi (INTERACT3 & ATACH-2): Ne Hipertansif Pik, Ne Ani > 60 mmHg Düşüş!',
      content:
        'Akut/yakın İPH’de entübasyon, cerrahi uyarı veya ekstübasyonda SKB > 150–160 mmHg hematomu hızla büyütür; buna karşın ATACH-2 çalışması SKB’yi < 130 mmHg’ye veya 1 saatte > 60–90 mmHg ani düşürmenin akut böbrek hasarı ve perihematomal iskemi yaptığını kanıtlamıştır! En ideal ajanlar titre edilebilir IV Nikardipin, Klevidipin, Esmolol ve Labetalol’dür — Sodyum Nitroprusid ve Nitrogliserin serebral vazodilatasyonla KİB’i artırdığı için kullanılmaz!',
    },
    {
      number: 2,
      title: 'Acil Antikoagülan Geri Döndürme + PATCH Trial Kuralı (Cerrahisiz Rutin Trombosit Transfüzyonu ✕!)',
      content:
        'Antikoagülan ilişkili İPH’de zaman beyindir: Warfarin (INR > 1,4) için 4-Faktör PCC (25–50 Ü/kg) + IV Vitamin K 10 mg; Dabigatran için İdarusizumab 5 g IV; Apiksaban/Rivaroksaban için Andeksanet alfa veya 4F-PCC (50 Ü/kg); Heparin için Protamin verilir. KRİTİK: PATCH çalışmasına göre antiplatelet (Aspirin/Klopidogrel) alan spontan İPH’de acil nöroşirürjik ameliyat gerekmiyorsa rutin trombosit transfüzyonu mortaliteyi artırır (MUTLAK ✕!) — yalnızca acil kraniyotomi/EVD veya trombosit < 50–100 bin ise verilir!',
    },
    {
      number: 3,
      title: 'Yakın İPH (< 3–6 Ay) Elektif Erteleme · Akut/Subakut Fazda Nöroaksiyel MUTLAK ✕!',
      content:
        'Elektif non-nöroşirürjik cerrahiler en az 3–6 ay (ve gizli AVM/tümör dışlanana kadar!) ertelenir. Akut/subakut İPH, kitle etkisi, IVH, serebellar hematom veya koagülopati/reversal varlığında spinal ve epidural anestezi ölümcül herniasyon ve spinal hematom riski nedeniyle MUTLAK KONTRENDİKEDİR!',
    },
    {
      number: 4,
      title: 'Süksinilkolin MUTLAK ✕ · Sağlam Koldan TOF · Disfajide Rokuronyum RSI!',
      content:
        'Hemiparezi/üst motor nöron hasarında 72 saatten sonra (6 aya kadar!) Süksinilkolin ani ölümcül hiperkalemik arrest yapar ve KİB’i artırır → acil RSI dahil daima Rokuronyum (1,2 mg/kg + Sugammadeks) kullan! Paretik kolda non-depolarizan direnci geliştiğinden TOF monitörü kesinlikle SAĞLAM ekstremiteye takılır; bulber disfajide sessiz aspirasyona karşı RSI uygulanır.',
    },
    {
      number: 5,
      title: 'INTERACT3 Bakım Paketi: Propofol TIVA · %0,9 NaCl · Glukoz 110–180 · Kesin Normotermi (< 37,5 °C) · EVD!',
      content:
        'Propofol TIVA (veya ≤ 0,8 MAC Sevofluran, N₂O ✕), baş 30° yukarı + nötr boyun, PaCO₂ 35–40 mmHg (yalnızca aktif herniasyonda geçici 28–32!) ve yalnızca izotonik %0,9 NaCl (%5 Dekstroz ve hipo-ozmolar RL ✕!) uygulanır. Ateş (> 37,5 °C) ve hiperglisemi (> 180 mg/dL) perihematomal nöron ölümünü hızlandırır → agresif antipiretik/soğutma ve insülin! EVD varsa transferde geçici klemplenip masada tragus (dış kulak yolu) hizasında sıfırlanır (ani aşırı BOS drenajı yeniden kanama tetikler!).',
    },
    {
      number: 6,
      title: 'İlk Günden Mekanik IPC (VTE) · Nöbette Levetirasetam · Nörojenik Takotsubo & Serebellar Bası Uyanıklığı',
      content:
        'CLOTS-3 uyarınca ilk günden aralıklı pnömatik kompresyon (IPC) takılır (elastik çorap tek başına yetersizdir!); düşük doz LMWH ancak BT’de hematom stabilitesi doğrulandıktan 24–48 saat sonra başlanır. Rutin profilaktik antiepileptik önerilmez; nöbet gelişirse Levetirasetam seçilir (Fenitoin İPH’de kötü sonuçla ilişkilidir!). EKG’de derin T negatifliği/ST elevasyonu ve troponin artışında nörojenik Takotsubo/pulmoner ödem akla gelir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistolik Kan Basıncı — SKB (AHA/ASA 2022 · ATACH-2 · INTERACT3)',
      direction: 'stable',
      target: '130–140 mmHg (Pürüzsüz, dalgalanmasız! SKB < 130 veya 1 saatte > 60–90 mmHg ani düşüş ✕!)',
      rationale: 'SKB > 140–160 hematom genişlemesini, SKB < 130 ani düşüş ise akut böbrek hasarı ve perihematomal iskemiyi artırır.',
    },
    {
      parameter: 'Serebral Perfüzyon Basıncı (CPP = MAP − KİB · EVD / KİB Monitörü Varsa)',
      direction: 'stable',
      target: 'CPP 60–70 mmHg · KİB < 20–22 mmHg · Baş 30° yukarı + Nötr boyun',
      rationale: 'Perihematomal alanda otoregülasyon bozulmuştur; yeterli CPP korunurken KİB piki önlenir.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂) & Oksijenasyon',
      direction: 'stable',
      target: 'PaCO₂ 35–40 mmHg (Yalnızca akut herniasyonda geçici 28–32!) · SpO₂ ≥ %94–96',
      rationale: 'Hiperkapni KİB’i ve kanamayı, uzamış derin hipokapni ise perihematomal iskemiyi kötüleştirir.',
    },
    {
      parameter: 'Sıcaklık, Glukoz & Sıvı Ozmolalitesi (INTERACT3 Care Bundle!)',
      direction: 'stable',
      target: 'Sıcaklık < 37,5 °C (Ateş ✕!) · Glukoz 110–180 mg/dL · Yalnızca %0,9 NaCl',
      rationale: 'Ateş, hiperglisemi ve hipotonik sıvılar perihematomal ödemi ve mortaliteyi bağımsız olarak artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sodyum Nitroprusid & Nitrogliserin (Akut İPH’de Kan Basıncı Kontrolü İçin)',
        detail: 'Güçlü serebral venodilatasyon/vazodilatasyonla KİB’i yükseltir; Sodyum Nitroprusid ayrıca trombosit agregasyonunu inhibe ederek kanamayı uzatır!',
        alternative: 'IV Nikardipin, Klevidipin, Esmolol veya Labetalol',
      },
      {
        agent: 'Rutin Trombosit Transfüzyonu (Acil Cerrahi Gerekmeyen Antiplatelet İlişkili İPH’de — PATCH Trial!)',
        detail: 'PATCH RKÇ’sinde (Lancet 2016) trombosit transfüzyonu ölüm ve ağır sakatlık oranını anlamlı biçimde ARTIRMIŞTIR!',
        alternative: 'Yalnızca acil nöroşirürjik kraniyotomi/EVD gerekiyorsa veya trombosit < 50–100 bin ise transfüze et',
      },
      {
        agent: 'Süksinilkolin (Akut İPH’de & Hemipareziden > 72 Saat Sonra)',
        detail: 'KİB’i geçici yükseltir ve üst motor nöron hasarında ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'Rokuronyum (acil RSI’da 1,2 mg/kg + Sugammadeks) — TOF daima sağlam koldan!',
      },
      {
        agent: 'Hipotonik / Hipo-Ozmolar Sıvılar (%5 Dekstroz & Büyük Hacimli Ringer Laktat), NSAİİ’ler & N₂O',
        detail: 'Hipotonik sıvılar perihematomal ödemi büyütür; NSAİİ’ler trombosit fonksiyonunu bozup CAA/İPH’de yeniden kanama yapar; N₂O KİB’i ve olası pnömosefaliyi artırır.',
        alternative: 'İzotonik %0,9 NaCl, Parasetamol + kısa etkili opioid ve O₂/Hava ile Propofol TIVA',
      },
    ],
    caution: [
      {
        agent: 'Kortikosteroidler (Deksametazon — Spontan İPH Ödemi İçin!)',
        detail: 'Beyin tümörünün aksine spontan İPH’de steroidler ödemi azaltmaz; aksine hiperglisemi, GİS kanama ve enfeksiyonla mortaliteyi artırır (rutin KULLANMA!).',
        alternative: 'Yükselmiş KİB’de baş 30° yukarı, EVD ve osmoterapi (Mannitol / %3 Hipertonik Salin)',
      },
      {
        agent: 'Profilaktik Antiepileptikler & Fenitoin (Nöbetsiz İPH’de)',
        detail: 'Rutin profilaktik AED yararsızdır ve Fenitoin İPH hastalarında daha kötü nörolojik sonuçla ilişkilidir.',
        alternative: 'Yalnızca klinik veya EEG’de kanıtlanmış nöbet varsa IV Levetirasetam kullan',
      },
      {
        agent: 'Aşırı Hızlı Tansiyon Düşürülmesi (ATACH-2 Tuzağı!)',
        detail: 'SKB’nin < 130 mmHg’ye veya 1 saatte > 60–90 mmHg indirilmesi akut böbrek hasarı ve perihematomal iskemi yapar.',
        alternative: 'Arter hattı kılavuzluğunda kademeli, pürüzsüz SKB 130–140 mmHg titrasyonu',
      },
    ],
    preferred: [
      {
        agent: 'IV Nikardipin / Esmolol / Labetalol (Pürüzsüz SKB 130–140 Kontrolü)',
        detail: 'KİB’i artırmadan hızlı, titre edilebilir ve düşük variabiliteli kan basıncı kontrolü sağlar!',
      },
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks + İzotonik %0,9 NaCl',
        detail: 'KİB’i düşürür, nöbet eşiğini yükseltir, pürüzsüz ekstübasyon ve hemen ardından berrak nörolojik muayene imkanı verir.',
      },
      {
        agent: '4-Faktör PCC + IV Vitamin K / İdarusizumab / Andeksanet Alfa (Antikoagülan İlişkili İPH’de)',
        detail: 'Volüm yüklemeden dakikalar içinde koagülasyonu normale döndürerek hematom genişlemesini durdurur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Warfarin & DOAC’lar (Apiksaban, Rivaroksaban, Dabigatran)',
        action: 'hold',
        actionLabel: 'AKUT İPH’DE DERHAL KES + ACİL ANTİDOT! · CAA’DA UZUN DÖNEM KAÇIN!',
        timing: 'Akut fazda acil reversal; derin HT-İPH’de yüksek tromboz riskinde 4–8 haftada (mekanik kapakta 1–2 haftada bireysel) nöroloji/kardiyolojiyle değerlendir',
        rationale: 'Hematom genişlemesi mortaliteyi ikiye katlar; lober CAA’da LAA kapatma (Watchman) antikoagülana tercih edilebilir.',
      },
      {
        drugClass: 'Antiplateletler (Aspirin, Klopidogrel) & Statinler',
        action: 'individualize',
        actionLabel: 'AKUT FAZDA ANTİPLATELET KES · STATİNİ ANİDEN KESME (BİREYSELLEŞTİR)',
        timing: 'Antiplatelet akut kanamada durdurulur (yüksek koroner riskte stabilize olunca nörolojiyle geri dönüş); kronik statin genelde devam eder',
        rationale: 'Hematom büyüme riskini koroner stent/Mİ riskiyle dengeler.',
      },
      {
        drugClass: 'Antihipertansifler (Kronik & Subakut Dönem)',
        action: 'continue',
        actionLabel: 'SÜRDÜR — REBOUND HİPERTANSİYONU ÖNLE!',
        timing: 'Oral alamıyorsa IV Nikardipin/Esmolol ile pürüzsüz SKB 130–140 sürdürülür',
        rationale: 'Rebound HT piki yeniden kanamanın bir numaralı nedenidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut veya Yakın İPH (< 3–6 Ay · Özellikle İlk 30–90 Gün · Aktif Hematom, IVH, EVD veya Serebellar Bası)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE (≥ 3–6 Ay)',
      detail: 'Hematom genişlemesi, bozulmuş otoregülasyon ve gizli AVM/kavernom/tümör dışlaması tamamlanmadan elektif cerrahiye girilmez.',
    },
    {
      condition: 'Etiyolojisi Aydınlatılmamış Lober / Genç İPH (AVM, Anevrizma veya Tümör Dışlanmamış)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce BT Anjiyografi / DSA / Kontrastlı MRG ile Vasküler Lezyon Dışlaması',
      detail: 'Tanınmamış rüptüre AVM veya anevrizma anestezi sırasında ölümcül yeniden kanama yapar.',
    },
    {
      condition: 'Stabil Kronik İPH (> 6 Ay · Etiyoloji Net · Tansiyon Kontrollü) veya Hayat Kurtarıcı Acil Cerrahi',
      decision: 'proceed',
      decisionLabel: 'SKB 130–140 PENCERESİ, SÜKSİNİLKOLİN YASAĞI & KİB KORUMASIYLA DEVAM',
      detail: 'Arter hattı, Nikardipin/Esmolol, Propofol TIVA, sağlam koldan TOF, %0,9 NaCl ve mekanik IPC ile güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kanamanın tarihi, lokalizasyonu (derin HT vs lober CAA vs serebellar!), etiyolojisi (AVM/tümör dışlandı mı?), bazal GKS/pupil/motor defisit (hemiparezi!), disfaji/aspirasyon öyküsü ve kullanılan tüm antikoagülan/antiplatelet ilaçlar (son doz saati!) belgelenir.',
        'EVD varsa mevcut drenaj seviyesi (cmH₂O), saatlik BOS çıkışı ve son renk/berraklık kontrol edilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel kontrastsız Beyin BT (hematom hacmi, stabilitesi, IVH/hidrosefali, orta hat şifti) ve yapılmışsa BT Anjiyo/MRG (spot sign, CAA mikrosızıntıları, AVM!).',
        'Tam kan sayımı (Hb, trombosit!), INR, aPTT, anti-Xa / dTT (DOAC alındıysa!), fibrinojen, elektrolitler (Na⁺!), böbrek fonksiyonu, glukoz ve 12-derivasyon EKG / hs-cTn (nörojenik Takotsubo!).',
      ],
      optimizationAndConsults: [
        'Antikoagülan ilişkili acil vakada indüksiyon öncesi acil 4F-PCC + IV Vit K / İdarusizumab / Andeksanet tamamlanır (cerrahi dışı antiplatelet hastada PATCH gereği trombosit verilmez; acil kraniyotomi/EVD’de nöroşirürjiyle değerlendirilir!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Akut/subakut İPH’de NÖROAKSİYEL ANESTEZİ MUTLAK ✕! Kısa etkili, KİB düşürücü Propofol TIVA + Remifentanil + Rokuronyum (veya ≤ 0,8 MAC Sevofluran + O₂/Hava) altın standarttır.',
      ],
      monitoringAndAccess: [
        'İndüksiyon ÖNCESİ İnvaziv Arter Hattı (laringoskopi HT pikini ve ATACH-2 hipotansiyonunu anlık önlemek için!), 5-derivasyon EKG (nörojenik Takotsubo/aritmi!), SAĞLAM KOLDAN kantitatif TOF monitörü, çekirdek sıcaklık probu, saatlik idrar çıkışı ve seri AKG (PaCO₂, Na⁺, glukoz, Hb!).',
        'EVD mevcutsa transferde klemplenir, ameliyat masasında dış kulak yolu (tragus) hizasında sıfırlanır ve cerrahi/pozisyon değişiminde aşırı drenaj (yeniden kanama!) kesinlikle önlenir.',
      ],
      airwayManagement: [
        'Bulber disfaji/kusma/KİBAS nedeniyle modifiye RSI (SÜKSİNİLKOLİN ✕ → Rokuronyum 1,2 mg/kg!); entübasyon hipertansif piki Remifentanil + Esmolol/Nikardipin + IV Lidokain ile kesinlikle bastırılır! ETT bağı boynu sıkmadan sabitlenir.',
      ],
      inductionAndMaintenance: [
        'Yavaş titre Propofol/Etomidat + Remifentanil + Rokuronyum; Nikardipin/Esmolol infüzyonu hazır tutularak SKB 130–140 mmHg pürüzsüz korunur (Nitroprusid & Nitrogliserin ✕!).',
      ],
      ventilationFluidPosition: [
        'Baş 30° yukarı, boyun nötr; PaCO₂ 35–40 mmHg, PEEP ≤ 5–8 cmH₂O, N₂O ✕; yalnızca izotonik %0,9 NaCl (%5 Dekstroz ve büyük hacimli RL ✕!), kan şekeri 110–180 mg/dL, sıcaklık < 37,5 °C (ateşi aktif soğut!) ve ilk andan mekanik IPC!',
      ],
      emergenceAndExtubation: [
        'Hipertansif piksiz, öksürüksüz, güçlü PONV korumalı ekstübasyon (IV Lidokain / düşük doz Remifentanil + Sugammadeks ile sağlam koldan TOF > 0,9!); uyanır uyanmaz GKS, pupil ve motor muayene yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Akut/subakut İPH, EVD veya majör cerrahide Nöro-YBÜ izlemi: saatlik nörolojik muayene, sürekli arter hattıyla SKB 130–140, ateş (< 37,5 °C), glukoz (110–180) ve 6.–24. saat kontrol Beyin BT.',
      ],
      analgesiaStrategy: [
        'Parasetamol (aynı zamanda ateş kontrolü!) + dikkatli titre kısa etkili opioid (NSAİİ’ler yeniden kanama riski nedeniyle MUTLAK ✕; ağır sedasyon nörolojik takibi maskeler!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Mekanik IPC kesintisiz sürdürülür; düşük doz LMWH profilaksisi yalnızca BT’de hematom stabilitesi kanıtlandıktan 24–48 saat sonra Nöroloji/Nöroşirürji onayıyla başlanır. Disfaji testi geçilmeden oral verilmez.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'iph-anticoagulant-reversal-patch',
      title: 'AHA/ASA 2022 Acil Antikoagülan Geri Döndürme & PATCH Trial Trombosit Kuralı',
      badge: 'Reversal & PATCH',
      tone: 'rose',
      items: [
        'Warfarin (INR > 1,4): 4-Faktör PCC (25–50 Ü/kg IV — INR’yi 15 dk’da düzeltir!) + IV Vitamin K 10 mg (TDP’ye üstündür — volüm yüklemez!).',
        'Dabigatran: İdarusizumab 5 g IV (iki 2,5 g flakon; yoksa 4F-PCC/aPCC + son 2–4 saatte aktif kömür).',
        'Apiksaban / Rivaroksaban (Faktör Xa İnhibitörleri): Andeksanet alfa (mevcutsa) veya 4-Faktör PCC (50 Ü/kg IV — en yaygın hızlı erişilebilir seçenek!).',
        'UFH / LMWH: Protamin sülfat (UFH: 1 mg/100 Ü; Enoksaparin < 8 sa: 1 mg/1 mg).',
        'Antiplatelet (Aspirin / Klopidogrel) — PATCH Trial (Lancet 2016): Acil nöroşirürjik cerrahi gerekmiyorsa rutin trombosit transfüzyonu ZARARLIDIR (ölüm/sakatlık ↑ — MUTLAK ✕!); yalnızca acil kraniyotomi/EVD gerekiyorsa veya trombosit < 50–100 bin ise düşünülür!',
      ],
    },
    {
      id: 'iph-cerebellar-caa-alert',
      title: 'İki Özel Yüksek Risk Fenotipi: Serebellar İPH vs Lober Serebral Amiloid Anjiyopati (CAA)',
      badge: 'Serebellar & CAA',
      tone: 'indigo',
      items: [
        'Serebellar İPH (> 3 cm veya Beyin Sapı / 4. Ventrikül Basısı): Dar posterior fossada hematom hızla beyin sapını ezip ani apne, bradikardi ve koma yapar → medikal izlem yerine ACİL NÖROŞİRÜRJİK POSTERİOR FOSSA DEKOMPRESYONU (+ EVD) hayat kurtarır (yalnızca EVD takmak yukarı transtentoryal herniasyon yapabilir!).',
        'Lober Serebral Amiloid Anjiyopati (CAA — Yaşlı > 60 Yaş): Kortikal damar duvarındaki amiloid birikimi nedeniyle ömür boyu yıllık %5–10+ yeniden kanama riski taşır → her türlü gelecekteki non-nörolojik cerrahide SKB pikleri (< 140), antikoagülanlar, trombolitikler ve NSAİİ’lerden kesinlikle kaçınılır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Hematom Genişlemesi & Akut Herniasyon Krizi (veya Serebellar Beyin Sapı Basısı)',
    subtitle: 'Anizokori, Cushing Triadı veya Ani Uyanmama Durumunda İlk 60 Saniye',
    triggers: [
      'Laringoskopi/ekstübasyon hipertansif piki (SKB > 160–180 mmHg) veya yetersiz antikoagülan geri döndürme',
      'EVD tıkanması/aşırı drenajı, hiperkapni, hipotonik sıvı veya serebellar hematom büyümesi',
    ],
    recognition: [
      'Yeni anizokori (dilate fikse pupil!), Cushing yanıtı (şiddetli HT + bradikardi), GKS’de ≥ 2 puan düşüş, beklenmedik uyanmama veya ani apne',
      'EVD’de ani KİB > 25 mmHg yükselişi veya drenajda taze parlak kırmızı kanama',
    ],
    immediateSteps: [
      '1. KİB & HERNİASYONU DERHAL FRENLE: Cerrahiyi durdur, başı 30° YUKARI ve boynu tam NÖTR yap, ETT bağını gevşet, FiO₂ 1,0 ver, geçici kontrollü hiperventilasyon (PaCO₂ 28–32 mmHg) başlat ve EVD varsa açık/çalışır olduğundan emin ol (tıkalıysa nöroşirürjiye haber ver!).',
      '2. OSMOTERAPİ + SKB 130–140 + ACİL REVERSAL: Derhal IV %20 Mannitol (0,5–1 g/kg) VEYA %3 Hipertonik Salin (3–5 mL/kg) ver; IV Nikardipin/Esmolol ile SKB’yi 130–140 mmHg’de sabitle (Nitroprusid ✕!) ve antikoagülan varsa acil 4F-PCC/antidot ver!',
      '3. ACİL BEYİN BT & BEYİN CERRAHİSİ: Acil kontrastsız Beyin BT (hematom genişlemesi, IVH/hidrosefali, serebellar bası!) çek ve acil EVD / kraniyotomi / serebellar dekompresyon için Beyin Cerrahisini aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypertension',
    portalEmergencyLabel: 'İntraoperatif Hipertansif Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'İPH tarihi (< 3–6 ay elektif ✕!), lokalizasyonu (derin HT vs lober CAA vs serebellar > 3 cm!) ve güncel Beyin BT (hematom hacmi, IVH, şift) incelendi',
    'Antikoagülan ilişkiliyse acil 4F-PCC + Vit K / İdarusizumab / Andeksanet tamamlandı; cerrahisiz antiplatelet İPH’de rutin trombosit (PATCH!) verilmedi',
    'Akut/subakut fazda nöroaksiyel (spinal/epidural) ve hemiparezide Süksinilkolin dışlandı → Rokuronyum RSI + SAĞLAM KOLDAN TOF!',
    'İndüksiyon öncesi arter hattı + Nikardipin/Esmolol ile pürüzsüz SKB 130–140 mmHg (ATACH-2: < 130 ✕, Nitroprusid/NTG ✕!) kuruldu',
    'Propofol TIVA, baş 30° yukarı, PaCO₂ 35–40, %0,9 NaCl (%5 Dekstroz/RL ✕), glukoz 110–180, sıcaklık < 37,5 °C, EVD tragus sıfırlama ve mekanik IPC sağlandı',
  ],
  contextualLinks: [
    {
      label: 'İnme / Stroke (İskemik vs Hemorajik Farkı · Re-Emergence & Baklofen)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Tümörler (KİBAS, Osmoterapi & Herniasyon Yönetimi)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Hipertansiyon (Perioperatif Hipertansif Kriz & Hedef Organ Koruması)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Atriyal Fibrilasyon (İPH Sonrası Antikoagülan Yeniden Başlama & CAA İkilemi)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Takotsubo Kardiyomiyopatisi (Ağır İPH’de Nörojenik Stressed Miyokard)',
      href: '#arac=comorbidities&sub=takotsubo-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (İPH’de İlk Gün IPC & 24–48 sa Stabil BT Kuralı)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Nikardipin Protokolü (İPH’de 1. Basamak Pürüzsüz SKB 130–140 Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Entübasyon & Ekstübasyon SKB Piki Baskılama)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bozuklukları & Hipertonik Salin Protokolü (Osmoterapi & %0,9 NaCl)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (4F-PCC + IV Vitamin K Acil Reversal)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage: A Guideline From the American Heart Association/American Stroke Association (AHA/ASA). Stroke. 2022;53(7):e282-e361.',
      type: 'guideline',
      note: 'SKB 130–140 mmHg pürüzsüz kontrol, acil 4F-PCC/DOAC reversal, PATCH trombosit yasağı, ilk gün IPC, serebellar İPH dekompresyonu ve CAA yönetimi.',
    },
    {
      citation:
        'Ma L, Hu X, Song L, et al. (INTERACT3). The third Intensive Care Bundle with Blood Pressure Reduction in Acute Cerebral Haemorrhage Trial. Lancet. 2023;402(10395):27-40 & Qureshi AI, et al. (ATACH-2). N Engl J Med. 2016.',
      type: 'trial',
      note: 'SKB 130–140 + glukoz + ateş (< 37,5 °C) + antikoagülan reversal paketinin fonksiyonel sağkalım yararı ve < 130 ani düşüşün böbrek zararı.',
    },
    {
      citation:
        'Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. (PATCH Trial). Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy. Lancet. 2016;387(10038):2605-2613 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'trial',
      note: 'Antiplatelet ilişkili İPH’de cerrahisiz rutin trombosit transfüzyonunun zararlı olması ve perioperatif nöroanestezi/EVD ilkeleri.',
    },
  ],
};
