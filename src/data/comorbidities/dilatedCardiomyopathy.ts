import { ComorbidityDefinition } from '../../types/comorbidities';

export const dilatedCardiomyopathy: ComorbidityDefinition = {
  id: 'dilated-cardiomyopathy',
  name: 'Dilate Kardiyomiyopati (DCM — Genetik, Kemoterapi & Miyokardit)',
  englishName:
    'Dilated Cardiomyopathy (DCM — Genetic LMNA/TTN/FLNC, Chemotherapy Cardiotoxicity, Alcoholic & Post-Myocarditis) — Arrhythmic SCD, LV Mural Thrombus, Functional MR & Cardiostable Anesthesia',
  shortCode: 'Dilate Kardiyomiyopati (DCM)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik', 'norolojik_noromuskuler'],
  isOrphan: false,
  aliases: [
    'Dilate Kardiyomiyopati',
    'Dilated Cardiomyopathy',
    'DCM',
    'DKMP',
    'İdiyopatik Dilate Kardiyomiyopati',
    'Ailesel DCM',
    'LMNA Kardiyomiyopati',
    'Kemoterapi Kardiyotoksisitesi',
    'Antrasiklin Kardiyotoksisitesi',
    'Doksorubisin',
    'Trastuzumab',
    'Herceptin',
    'Alkolik Kardiyomiyopati',
    'Miyokardit',
    'ICI Miyokarditi',
    'Mural Trombüs',
    'ORPHA:217604',
  ],
  tags: [
    { label: 'Non-İskemik Sistolik Dilatasyon · Genetik (LMNA/FLNC/TTN): LVEF > %35 Olsa Bile Ani VT/VF!', tone: 'rose' },
    { label: 'Kemoterapi (Antrasiklin / Trastuzumab / ICI Miyokarditi!) · Aktif Miyokarditte Elektif ERTELE', tone: 'amber' },
    { label: 'LV Apikal Mural Trombüs (İnme/Antikoagülasyon!) · Fonksiyonel MY · Afterload Düşük Tut', tone: 'indigo' },
    { label: 'ESC 2023 Kardiyomiyopati & 2022 Kardiyo-Onkoloji Kılavuzları · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2023 Kardiyomiyopati Kılavuzu · ESC 2022 Kardiyo-Onkoloji Kılavuzu · 2024 AHA/ACC Perioperatif · Stoelting’s 8e',
  summary:
    'Dilate Kardiyomiyopati (DCM), koroner arter hastalığı veya anormal yüklenme koşullarıyla (hipertansiyon, primer kapak hastalığı) tek başına açıklanamayan sol ventrikül (ve sıklıkla biventriküler) dilatasyonu ve sistolik disfonksiyonudur. Hemodinamik omurgası HFrEF ilkelerini paylaşsa da, anesteziyoloji pratiğinde DCM’yi ayrı kılan dört kritik özellik vardır: (1) Etiyolojiye Özgü Tuzaklar — kemoterapi kardiyotoksisitesi (Antrasiklin/Doksorubisin irreversibl miyosit hasarı, Trastuzumab reversibl düşüş, İmmün Kontrol Noktası İnhibitörü [ICI] fulminan miyokardit!), aktif/yakın dönem viral miyokardit, kronik alkol/tiamin eksikliği ve musküler distrofiler (DMD/BMD/EDMD/LGMD); (2) Aritmojenik Genetik Fenotipler — özellikle LMNA, FLNC, RBM20, DSP ve PLN mutasyonlarında LVEF %35–45 arasında olsa bile yüksek malign VT/VF ve ani AV blok riski (indüksiyon öncesi yapışık defibrilatör/pacing pedleri!); (3) LV Apikal Mural Trombüs ve Sistemik Emboli — ileri dilate/hipokinetik apeks nedeniyle kronik Varfarin/DOAK kullanımı ve emboli riski; (4) Sekonder fonksiyonel mitral/triküspit yetersizliği ve katekolamin rezervi tükenmiş miyokardda kardiyostabil, düşük afterload’lı anestezi zorunluluğudur.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — AKTİF MİYOKARDİTTE ERTELEME, GENETİK LMNA/FLNC ANİ ÖLÜM RİSKİ VE KARDİYO-ONKOLOJİ',
    message:
      '1) AKTİF VEYA SON 3–6 AYDA GEÇİRİLMİŞ MİYOKARDİTTE (ÖZELLİKLE İMMÜN KONTROL NOKTASI İNHİBİTÖRÜ — ICI MİYOKARDİTİ!) ELEKTİF CERRAHİ KESİNLİKLE ERTELENİR (YÜKSEK MALİGN ARİTMİ VE ANİ ARREST RİSKİ!). 2) LMNA, FLNC, DSP VE RBM20 GENETİK DCM’DE LVEF %35’İN ÜZERİNDE OLSA BİLE ANİ TAM AV BLOK VE MALİGN VT/VF RİSKİ ÇOK YÜKSEKTİR → ICD/PACEMAKER YOKSA İNDÜKSİYON ÖNCESİ YAPIŞIK DEFİBRİLATÖR/PACİNG PEDLERİ! 3) ANTRASİKLİN (DOKSORUBİSİN / EPİRUBİSİN) ALMIŞ KANSER HASTASINDA YILLAR SONRA BİLE GİZLİ SUBKLİNİK DCM OLABİLİR → MAJÖR CERRAHİ ÖNCESİ GÜNCEL EKO ŞARTTIR! 4) İLERİ DİLATE LV’DE APİKAL MURAL TROMBÜS SIKTIR → ANTİKOAGÜLASYON KESİM SÜRESİ VE NÖRAKSİYEL GÜVENLİK (ASRA 2025) TİTİZLİKLE PLANLANMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Etiyoloji & Onkoloji',
      value: 'Antrasiklin · ICI · Alkol · Gen',
      detail: 'Kanser cerrahisinde gizli kemoterapi DCM’si! Aktif/ICI miyokarditte elektif cerrahi KESİNLİKLE ertelenir.',
      tone: 'rose',
    },
    {
      label: 'Aritmik DCM (LMNA/FLNC)',
      value: 'Yapışık Ped · CRT-D / ICD',
      detail: 'Yüksek VT/VF ve AV blok riski (EF > %35 olsa bile)! K⁺ ≥ 4,0 · Mg²⁺ > 2,0 · Bipolar koter.',
      tone: 'amber',
    },
    {
      label: 'Hemodinami & MY',
      value: 'Afterload ↓ · Yavaş İndüksiyon',
      detail: 'Ani SVR artışı fonksiyonel MY’yi patlatır! Etomidat/yavaş Propofol + Noradrenalin + hazır inotrop.',
      tone: 'indigo',
    },
    {
      label: 'Mural Trombüs & GDMT',
      value: 'DOAK/Varfarin · SGLT2i 3 Gün Kes',
      detail: 'Apikal trombüs → emboli riski! SGLT2i 3–4 gün önce kes, BB devam, NSAİİ ve Verapamil/Diltiazem ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Eksantrik Remodeling ve Laplace Yasası: İlerleyici miyosit kaybı ve interstisyel fibrozis sol ventrikül boşluğunu küreselleştirir (sferik geometri). Laplace yasasına göre (Duvar Gerilimi = Basınç × Yarıçap / 2 × Duvar Kalınlığı) genişleyen yarıçap ve incelen duvar, normal kan basıncında dahi duvar gerilimini ve miyokard O₂ tüketimini aşırı artırır; küçük bir afterload (SVR) yükselmesi atım hacmini anında düşürür.',
    'Sekonder Fonksiyonel Mitral ve Triküspit Yetersizliği: Küreselleşen sol ventrikülde papiller kaslar apikal ve lateral yönde çekilerek mitral yaprakçıkların kapanmasını engeller (tethering). İntraoperatif hipertansiyon veya fazla sıvı yüklenmesi fonksiyonel MY’yi saniyeler içinde ağırlaştırarak ileri atım hacmini azaltıp pulmoner ödem oluşturur.',
    'Yüksek Riskli Genetik Fenotipler (ESC 2023): DCM olgularının %30–40’ı genetiktir (en sık TTN — Titin, ardından LMNA, FLNC, RBM20, DSP, BAG3, DES, DMD). Özellikle LMNA (Lamin A/C — EDMD2 ve LGMD1B ile örtüşür!), FLNC, RBM20 ve DSP mutasyonlarında fibrozis yükü ağır olduğundan LVEF orta düzeyde (%35–45) olsa bile ani AV blok ve ölümcül VT/VF riski son derece yüksektir.',
    'Kardiyo-Onkoloji ve Kemoterapi Kardiyotoksisitesi (ESC 2022): Antrasiklinler (Doksorubisin > 250–400 mg/m², Epirubisin, İdarubisin) oksidatif stres ve Topoizomeraz-2β inhibisyonuyla doz bağımlı ve çoğunlukla irreversibl DCM yapar (çocukluk çağı kanser sağkalanlarında 10–20 yıl sonra bile ortaya çıkabilir!). HER2 inhibitörleri (Trastuzumab) daha çok reversibl sistolik düşüş yaparken, İmmün Kontrol Noktası İnhibitörleri (Nivolumab, Pembrolizumab, İpilimumab) nadir ama %30–50 mortaliteli fulminan miyokardit + tam AV blok + miyozit/miyasteni üçlüsü oluşturabilir.',
    'Staz, Mural Trombüs ve Biventriküler İlerleme: İleri dilate ve hipokinetik sol ventrikül apeksinde (LVEF < %25–30) kan stazı mural trombüs ve perioperatif iskemik inme riskini doğurur; eşlik eden Grup 2 PH zamanla sağ ventrikül dilatasyonuna ve konjestif hepatopatiye yol açar.',
  ],
  severityClassification: {
    title: 'DCM Etiyolojik ve Klinik Fenotiplerine Göre Perioperatif Risk Profili',
    rows: [
      {
        stage: 'Stabil İdiyopatik / TTN Genetik DCM (NYHA I–II, GDMT Altında)',
        criteria: 'LVEF %30–45, aktif aritmi yok, mural trombüs yok, övolemik, 6 aydır stabil.',
        anestheticImplication:
          'Kardiyostabil HFrEF ilkeleriyle elektif cerrahiye uygun; SGLT2i 3 gün önce kes, BB devam, düşük-normal afterload, orta-majör cerrahide arter hattı + post-op hs-cTn.',
      },
      {
        stage: 'Yüksek Aritmik Riskli Genetik DCM (LMNA, FLNC, RBM20, DSP, PLN)',
        criteria: 'Kardiyak MR’da yoğun geç gadolinyum tutulumu (LGE), PR/QRS uzaması, sık PVC/NSVT veya ICD/CRT-D öyküsü.',
        anestheticImplication:
          'LVEF %35–45 olsa bile yüksek ani ölüm riski! ICD/CRT-D yoksa yapışık defibrilatör/pacing pedleri zorunlu; K⁺ ≥ 4,2, Mg²⁺ > 2,0, QT uzatan ve vagotonik ajanlardan (Neostigmin!) kaçınma.',
      },
      {
        stage: 'Kemoterapi İlişkili DCM (Antrasiklin / Trastuzumab) — Onkolojik Cerrahi',
        criteria: 'Kanser tedavisi sırasında veya yıllar sonra gelişen LVEF düşüşü (≥ %10 azalarak < %50) veya global longitudinal strain (GLS) bozulması.',
        anestheticImplication:
          'Sıklıkla eşzamanlı anemi, trombositopeni, bleomisin/radyoterapi akciğer toksisitesi ve malnütrisyon vardır! Güncel EKO şart; kardiyo-onkoloji ile optimal zamanlama ve TIVA/Etomidat + arter hattı.',
      },
      {
        stage: 'Aktif Viral / Otoimmün / ICI Miyokarditi veya İleri Dekompanse DCM (LVEF < %25)',
        criteria: 'Yüksek hs-cTn, yeni LVEF çöküşü, sık VT/AV blok, apikal trombüs veya NYHA III–IV konjesyon.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK ERTELENİR (miyokarditte en az 3–6 ay!). Acil cerrahide arter + santral hat, Noradrenalin + inotrop, TEE, yapışık pedler ve erken MCS/YBÜ planı.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif Miyokarditte (Viral veya ICI!) Elektif Cerrahiyi 3–6 Ay Ertele',
      content:
        'İnflamasyon altındaki miyokard anestezi indüksiyonunda ve cerrahi streste aşırı elektrik instabilitesi (refrakter VT/VF, tam AV blok) ve ani kardiyojenik şok gösterir. Özellikle immün kontrol noktası inhibitörü (ICI) alan onkoloji hastasında troponin yüksekliği + yeni EKG değişikliği/miyozit varsa cerrahi durdurulup acil yüksek doz steroid/kardiyo-onkoloji başlatılır.',
    },
    {
      number: 2,
      title: 'Kanser Cerrahisinde Geçmiş Antrasiklin / Trastuzumab Öyküsünü Mutlaka Sorgula',
      content:
        'Çocukluk çağı veya erişkin kanser tedavisinde Doksorubisin/Epirubisin/Trastuzumab almış hastalarda asemptomatik subklinik DCM gelişebilir; majör cerrahi öncesi güncel EKO (LVEF ve mümkünse GLS) görülmeden indüksiyona girilmemelidir.',
    },
    {
      number: 3,
      title: 'Aritmik DCM’de (LMNA / FLNC / NSVT) Yapışık Defibrilatör Pedi ve Sıkı Elektrolit Koruması',
      content:
        'ICD/CRT-D cihazı olmayan yüksek riskli genetik DCM hastalarında indüksiyon öncesi yapışık defibrilatör/pacing pedleri yerleştirilir; K⁺ ≥ 4,0–4,2 mEq/L, Mg²⁺ > 2,0 mg/dL korunur, QT uzatan ilaçlar ve LMNA’da AV bloğu tetikleyebilen Neostigmin yerine Sugammadeks seçilir.',
    },
    {
      number: 4,
      title: 'LV Apikal Mural Trombüs ve Antikoagülasyon Planını Kontrol Et',
      content:
        'LVEF < %30 ve apikal akinezi varsa güncel EKO’da mural trombüs aranır. Aktif trombüs veya yakın dönem kardiyoembolik inme nedeniyle Varfarin/DOAK alan hastada kesim süresi minimumda tutulur (yüksek emboli riskinde heparin/LMWH köprüsü) ve nöraksiyel bloklarda ASRA 2025 sürelerine tam uyulur.',
    },
    {
      number: 5,
      title: 'Düşük-Normal Afterload ve Kardiyostabil Yavaş İndüksiyonla Fonksiyonel MY’yi Koru',
      content:
        'Uzamış dolaşım süresi (45–60 sn) nedeniyle Etomidat (0,15–0,3 mg/kg) veya çok yavaş titre düşük doz Propofol + opioid kullanılır. Laringoskopi hipertansiyonu ve yüksek doz saf Fenilefrin fonksiyonel MY’yi ve duvar gerilimini anında kötüleştirir; düşük doz Noradrenalin (+ gereğinde Dobutamin/Milrinon) tercih edilir.',
    },
    {
      number: 6,
      title: 'Alkolik DCM’de Tiamin (B1) Replasmanı ve Yoksunluk / Karaciğer Fonksiyonunu Unutma',
      content:
        'Kronik alkole bağlı DCM hastalarında eşlik eden hipomagnezemi, tiamin eksikliği (ıslak beriberi bileşeni — IV Tiamin!), siroz/koagülopati ve postoperatif alkol yoksunluğu (şiddetli taşikardi ve katekolamin fırtınası → akut dekompansasyon!) mutlaka proaktif yönetilmelidir.',
    },
    {
      number: 7,
      title: 'Dörtlü GDMT Kuralları ve Erken Postoperatif Geri Dönüş',
      content:
        'SGLT2i 3–4 gün önce kesilir, Beta-bloker devam edilir, ARNI/ACEi majör/kanamalı cerrahide vazoplejiye göre bireyselleştirilir, NSAİİ ve Verapamil/Diltiazem yasaklanır; post-op 24–48 saatte GDMT’ye hızla geri dönülür ve hs-cTn + 48–72. saat sıvı mobilizasyonu izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'down',
      target: 'Normal-hafif düşük SVR · MAP 65–80 mmHg (ani SKB artışı ✕ → fonksiyonel MY!)',
      rationale:
        'Sferik dilate ventrikülde Laplace duvar gerilimi yüksek olduğundan küçük afterload artışı atım hacmini düşürür ve fonksiyonel MY’yi artırır.',
    },
    {
      parameter: 'Preload (Önyük)',
      direction: 'stable',
      target: 'Övolemik (hedefe yönelik dengeli sıvı; ne hipovolemi ne aşırı kristaloid!)',
      rationale:
        'Aşırı hacim ventrikül yarıçapını ve mitral kapak gerilimini daha da artırır; hipovolemi ise düşük debiye yol açar.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Miyokard depresanlarını minimize et (BIS 45–60); düşük debide erken Dobutamin / Milrinon',
      rationale:
        'Kronik sempatik tükenme nedeniyle yüksek doz Propofol/volatil ve ileri vakada Ketamin doğrudan kontraktiliteyi düşürür.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 60–85/dk · K⁺ 4,0–4,8 mEq/L · Mg²⁺ > 2,0 mg/dL',
      rationale:
        'Fibrotik dilate miyokard yüksek VT/VF ve AF riski taşır; elektrolit optimizasyonu ve sinüs ritmi hayati önem taşır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Verapamil, Diltiazem ve NSAİİ’ler',
        detail:
          'Verapamil/Diltiazem negatif inotropiyle akut kardiyojenik şok; NSAİİ’ler sodyum retansiyonu, akut dekompansasyon ve ABY yapar.',
        alternative: 'Parasetamol + rejyonal analjezi; hızlı AF’de Amiodaron veya kontrollü düşük doz Esmolol.',
      },
      {
        agent: 'Hızlı Yüksek Doz Propofol Bolusu ve Yüksek Doz Saf Fenilefrin',
        detail:
          'Propofol derin miyokard depresyonu ve vazodilatasyon; yüksek doz Fenilefrin ise sert afterload artışıyla ağır fonksiyonel MY ve düşük debi oluşturur.',
        alternative: 'Etomidat + Fentanil/Sufentanil indüksiyonu; vazopresörde düşük doz Noradrenalin (+ gerekirse inotrop).',
      },
      {
        agent: 'QT Uzatan İlaçlar (Haloperidol, Yüksek Doz Ondansetron, Droperidol) — Özellikle Aritmik Genetik DCM’de',
        detail:
          'Fibrotik dilate ventrikülde Torsades de Pointes ve polimorfik VT/VF tetikleyebilir.',
        alternative: 'PONV için Deksametazon + düşük doz Propofol TIVA veya palonosetron/metoklopramid (EKG/QT kontrolüyle).',
      },
      {
        agent: 'Neostigmin (Özellikle LMNA / İletim Bloğu Eşlikli Genetik DCM’de)',
        detail:
          'Ani vagal bradikardi veya tam AV blok tetikleyebilir.',
        alternative: 'Roküronyum + Sugammadeks (kantitatif TOF ≥ 0,95).',
      },
    ],
    caution: [
      {
        agent: 'Ketamin',
        detail:
          'İleri DCM’de (LVEF < %25–30) endojen katekolamin depoları tükenmiş olduğundan doğrudan miyokard depresanı etki gösterebilir.',
        alternative: 'Etomidat + opioid.',
      },
      {
        agent: 'Süksinilkolin (Nöromusküler Distrofi İlişkili DCM’de — DMD, BMD, EDMD, LGMD!)',
        detail:
          'Altta yatan distrofinopati veya miyopati varsa ölümcül hiperkalemik rabdomiyoliz arresti yapar! Etiyolojisi net olmayan genç DCM hastasında mutlaka nöromusküler öykü/CK sorgulanmalıdır.',
        alternative: 'Roküronyum + Sugammadeks.',
      },
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi',
        detail:
          'Kontrolsüz ani sempatoliz ve ardından blok geçince sıvı yükü kaynaklı akut pulmoner ödem riski.',
        alternative: 'Periferik sinir bloğu veya yavaş kademeli epidural (antikoagülan ASRA 2025 süreleri uygunsa!).',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat + Fentanil / Sufentanil + Roküronyum / Sugammadeks',
        detail:
          'Kardiyovasküler stabilitesi en yüksek genel anestezi kombinasyonudur.',
      },
      {
        agent: 'Noradrenalin + Dobutamin / Milrinon (Beta-Bloker Altında Milrinon veya Levosimendan)',
        detail:
          'Afterload’ı aşırı yükseltmeden MAP ve ileri atım hacmini korur.',
      },
      {
        agent: 'Periferik Sinir Blokları ve Düşük MAK Sevofluran (≤ 0,7–0,8 MAK) + Opioid',
        detail:
          'Minimal miyokard depresyonu ve etkin analjeziyle katekolamin/MY sıçramasını önler.',
      },
      {
        agent: 'IV Tiamin (100–300 mg) ve Magnezyum Sülfat (Alkolik DCM’de)',
        detail:
          'Alkolik DCM’de eşlik eden beriberi miyokard disfonksiyonunu ve malign aritmi riskini belirgin azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'SGLT2 İnhibitörleri (Empagliflozin, Dapagliflozin)',
        action: 'hold',
        actionLabel: 'ELEKTİFTE 3–4 GÜN ÖNCE KES',
        timing: 'Cerrahiden 3 gün (Ertugliflozin 4 gün) önce kes; oral alım ve keton yokluğunda geri başla',
        rationale: 'Perioperatif öglisemik ketoasidoz (eDKA) koruması.',
      },
      {
        drugClass: 'Beta-Blokerler (Karvedilol, Bisoprolol, Metoprolol Süksinat)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az suyla devam — aritmi ve rebound taşikardi koruması',
        rationale: 'Özellikle aritmik genetik DCM’de kesilmesi malign VT/VF riskini artırır.',
      },
      {
        drugClass: 'ARNI (Sakubitril/Valsartan) ve ACEi / ARB',
        action: 'individualize',
        actionLabel: 'MAJÖR CERRAHİDE 24 SAAT KESMEYİ DEĞERLENDİR',
        timing: 'Yüksek kanama/hipotansiyon riskinde ARNI 24 saat önce kesilir, 24–48 saat içinde geri başlanır',
        rationale: 'Derin katekolamin dirençli vazopleji riskini azaltır.',
      },
      {
        drugClass: 'Antikoagülanlar (LV Mural Trombüs veya AF İçin Varfarin / DOAK)',
        action: 'individualize',
        actionLabel: 'YÜKSEK EMBOLİ RİSKİ — KÖPRÜLEME & ASRA 2025',
        timing: 'Aktif/yeni LV trombüsünde (< 3 ay) elektif ertelenir; zorunlu cerrahide minimum kesim + heparin/LMWH köprüsü',
        rationale: 'Apikal trombüsten sistemik emboli / inme riski yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Viral, Otoimmün veya ICI (İmmün Kontrol Noktası İnhibitörü) Miyokarditi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (3–6 Ay)',
      detail:
        'Fulminan aritmi, tam AV blok ve ani kardiyojenik şok riski nedeniyle miyokardit tamamen iyileşip EKO/troponin/KMR stabilize olana kadar elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Yeni Saptanmış LV Apikal Mural Trombüs (< 3 Ay) veya Dekompanse DCM (NYHA III–IV)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Antikoagülasyon & Dekonjesyon',
      detail:
        'Taze trombüs yüksek perioperatif inme riski taşır; önce 3 aylık antikoagülasyon/EKO kontrolü ve övolemi sağlanır.',
    },
    {
      condition: 'Devam Eden Kemoterapi Sırasında Yeni LVEF Düşüşü (< %40–45) — Elektif Onkolojik Cerrahi',
      decision: 'individualize',
      decisionLabel: 'KARDİYO-ONKOLOJİ KONSEYİ (Zaman-Duyarlı Cerrahi)',
      detail:
        'Kanser cerrahisi geciktirilemiyorsa hızlı kardiyoprotektif GDMT optimizasyonu, arter hattı ve post-op YBÜ ile multidisipliner yürütülür.',
    },
    {
      condition: 'Stabil Kompanse DCM (GDMT Altında, Övolemik, Trombüs/Aktif Aritmi Yok)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — DCM & Aritmi Koruma Protokolüyle',
      detail:
        'SGLT2i kesimi, BB devamı, CIED/ped hazırlığı ve kardiyostabil anestezi ile güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'DCM’nin kesin etiyolojisini araştır: Genetik (ailede ani ölüm, LMNA/FLNC, eşlik eden kas güçsüzlüğü/EDMD/DMD/BMD?), kemoterapi geçmişi (Antrasiklin kümülatif dozu, Trastuzumab, ICI?), alkol kullanımı, yakın dönem viral enfeksiyon.',
        'Konjesyon, NYHA kapasitesi, senkop/çarpıntı (VT/VF uyarısı!), ICD şok öyküsü ve nörolojik/embolik olay öyküsünü sorgula.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (LVEF, LVEDD, fonksiyonel MY şiddeti, RV fonksiyonu, PAB ve özellikle apikal LV mural trombüs!).',
        '12 derivasyonlu EKG (LBBB/QRS genişliği, PR uzaması — LMNA!, sık PVC, QTc), K⁺/Mg²⁺, eGFR, Hb (onkolojik hastada sitopeni!), KCFT, INR, bazal NT-proBNP ve orta-majör cerrahide bazal hs-cTn.',
      ],
      optimizationAndConsults: [
        'Genetik/aritmik DCM, LVEF ≤ %30, ICI/kemoterapi toksisitesi veya mural trombüs varlığında kardiyoloji/kardiyo-onkoloji konsültasyonu ve ICD/CRT-D cihaz kontrolü yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir bloğu veya kademeli epidural (antikoagülan/trombosit uygunsa!) ya da kardiyostabil genel anestezi (Etomidat + opioid + düşük MAK Sevofluran, BIS 45–60).',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG, yapışık defibrilatör/pacing pedleri (ICD yoksa ve yüksek aritmik risk varsa!), LVEF ≤ %30–35 veya orta-majör cerrahide indüksiyon öncesi invaziv arter hattı, ısı probu, Foley sonda ve gereğinde TEE/FOZUS.',
      ],
      airwayManagement: [
        'Yumuşak opioid-destekli entübasyon (ani hipertansiyon/fonksiyonel MY sıçramasını önle!).',
      ],
      inductionAndMaintenance: [
        'Yavaş kademeli indüksiyon (45–60 sn dolaşım süresi!); Noradrenalin ve Dobutamin/Milrinon pompaları hazır; K⁺ ≥ 4,0 ve Mg²⁺ > 2,0 korunur.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu ventilasyon, ılımlı PEEP (5–8 cmH₂O), düşük basınçlı laparoskopi (8–12 mmHg), övolemik dengeli sıvı ve aktif ısıtma (> 36,5 °C).',
      ],
      emergenceAndExtubation: [
        'Normotermik, ağrısız, SKB/hız sıçramadan Sugammadeks ile tam döndürülmüş ekstübasyon (LMNA’da Neostigmin ✕!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'LVEF ≤ %30, aritmik genetik DCM, inotrop kullanımı veya majör cerrahide 24–48 saat monitörize YBÜ/ara YBÜ; 24/48. saat hs-cTn ve 48–72. saat sıvı mobilizasyon takibi.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz multimodal analjezi (rejyonal blok + Parasetamol + titre opioid).',
      ],
      delayedComplicationsAndResumeMeds: [
        'GDMT ve antikoagülanlara en erken güvenli zamanda geri dönülür; alkolik DCM’de alkol yoksunluğu (CIWA) profilaksisi + Tiamin sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cardio-oncology-dcm-pearls',
      title: 'Kardiyo-Onkoloji & Kemoterapi İlişkili DCM: Ameliyathanede 4 Kritik İnci',
      badge: 'ESC 2022 Kardiyo-Onkoloji',
      tone: 'amber',
      items: [
        'Antrasiklinler (Doksorubisin, Epirubisin, Daunorubisin): Doza bağımlı irreversibl miyosit hasarı yapar; çocukluk çağı kanserini atlatmış genç bir yetişkinde 15 yıl sonra bile gebelik veya majör cerrahi sırasında gizli DCM patlak verebilir!',
        'HER2 İnhibitörleri (Trastuzumab, Pertuzumab): Çoğunlukla reversibl LVEF düşüşü yapar; aktif tedavi sırasında 3 ayda bir EKO kontrolü istenir ve LVEF < %40’ta elektif cerrahi ertelenip kardiyo-onkoloji ile GDMT başlanır.',
        'İmmün Kontrol Noktası İnhibitörleri (ICI — Pembrolizumab, Nivolumab, İpilimumab): Nadir (%1) ancak %30–50 mortaliteli fulminan miyokardit + tam AV blok + miyasteni/miyozit üçlüsü yapar! ICI alan hastada açıklanamayan troponin artışı, yeni PR/QRS uzaması veya pitozis/kas güçsüzlüğü varsa elektif cerrahi DERHAL iptal edilir.',
        'Eşlik Eden Onkolojik Yük: Bleomisin pulmoner toksisitesi (düşük FiO₂!), mediastinal radyoterapi (erken KAH + konstriktif perikardit + kapak fibrozu!), kemoterapi kaynaklı trombositopeni ve anemi mutlaka birlikte taranır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Malign VT / VF Fırtınası veya Akut Fonksiyonel MY ile Düşük Debi Krizi',
    subtitle: 'DCM (özellikle LMNA/FLNC/miyokardit) hastasında ani polimorfik/monomorfik VT-VF, tam AV blok veya refrakter hipotansiyon',
    triggers: [
      'Hipokalemi (< 3,8), hipomagnezemi, QT uzatan ilaçlar veya iskemi/katekolamin sıçraması',
      'Ani afterload yükselmesi (laringoskopi, ağrı, pnömoperitonyum, aşırı Fenilefrin) → ağır fonksiyonel MY',
      'Elektrokoter kaynaklı CRT-D pacing kaybı veya derin anestezi/ARNI vazoplejisi',
    ],
    recognition: [
      'EKG’de sürekli monomorfik/polimorfik VT, VF veya ani tam AV blok / asistoli',
      'Sıvıya yanıtsız hipotansiyon, düşen ETCO₂ ve TEE’de ağır santral fonksiyonel MY + global hipokinezi',
    ],
    immediateSteps: [
      'Nabızsız VT/VF’de derhal 200 J bifazik defibrilasyon + kesintisiz KPR; nabızlı instabil VT’de acil senkronize kardiyoversiyon; tam AV blokta transkutanöz pacing başlat!',
      'Antiaritmik ve elektrolit: IV Amiodaron (150–300 mg) + IV Magnezyum Sülfat (2 g — özellikle polimorfik VT/alkolik DCM!) + K⁺ ≥ 4,2 mEq/L hedefiyle replasman.',
      'Hemodinamik çöküşte volatil/Propofol’ü kıs, FiO₂ %100 yap, Noradrenalin + Dobutamin/Milrinon (yüklemesiz) ile MAP ≥ 65 mmHg kur; yüksek SKB ile akut MY varsa IV Nitrogliserin ekle.',
      'Acil TEE ile ağır MY, LV trombüsü veya tamponadı değerlendir; refrakter elektrik fırtınasında veya şokta erken KVC/VA-ECMO ekibini çağır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler (VT/VF) Acil Protokolüne Git',
  },
  quickChecklist: [
    'DCM etiyolojisi (genetik LMNA/FLNC/TTN, kemoterapi/ICI, alkol, miyokardit, distrofinopati?) netleştirildi.',
    'Aktif/son 3–6 ay miyokardit veya yeni apikal mural trombüs (< 3 ay) olmadığı doğrulandı.',
    'Güncel EKO (LVEF, fonksiyonel MY, RV, apikal mural trombüs!), EKG (PR/QRS/QTc), K⁺ (≥ 4,0), Mg²⁺ (> 2,0) ve bazal hs-cTn/NT-proBNP görüldü.',
    'ICD/CRT-D kontrolü yapıldı; cihazsız yüksek aritmik riskli DCM’de yapışık defibrilatör/pacing pedleri hazırlandı.',
    'GDMT (SGLT2i 3 gün önce kes, BB devam, ARNI bireyselleştir) ve mural trombüs antikoagülan köprülemesi planlandı.',
    'Verapamil/Diltiazem, NSAİİ’ler, QT uzatan ilaçlar, hızlı Propofol bolusu ve genç/distrofide Süksinilkolin yasaklandı.',
    'Yavaş Etomidat + opioid indüksiyonu, orta-majör cerrahide arter hattı, Noradrenalin + inotrop hazır ve post-op YBÜ organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (GDMT & İnotrop Merdiveni)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Hipertrofik Kardiyomiyopati — HCM / HOCM (Zıt Hemodinami Karşılaştırması)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Restriktif Kardiyomiyopati & Kardiyak Amiloidoz (RCM)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Emery-Dreifuss MD — EDMD (LMNA Laminopati & İletim Bloğu)',
      href: '#arac=comorbidities&sub=emery-dreifuss-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Duchenne / Becker MD (Distrofinopati İlişkili DCM)',
      href: '#arac=comorbidities&sub=becker-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD / CRT-D (Aritmik DCM Cihaz Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VT-VF — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin & Dobutamin (Kardiyostabil Destek)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Amiodaron (DCM VT / Hızlı AF Kontrolü)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.',
      type: 'guideline',
      note: 'DCM ve NDLVC sınıflaması, yüksek aritmik riskli genetik mutasyonlar (LMNA, FLNC, RBM20, DSP, PLN) ve erken ICD kriterleri.',
    },
    {
      citation:
        'Lyon AR, López-Fernández T, Couch LS, et al. 2022 ESC Guidelines on cardio-oncology. Eur Heart J. 2022;43(41):4229-4361.',
      type: 'guideline',
      note: 'Antrasiklin, Trastuzumab ve ICI miyokarditi kardiyotoksisite tanı, EKO/GLS takibi ve perioperatif onkolojik cerrahi yönetimi.',
    },
    {
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC Perioperative Cardiovascular Management & Halvorsen S, et al. 2022 ESC NCS Guidelines.',
      type: 'guideline',
      note: 'Aktif miyokarditte erteleme, GDMT (SGLT2i 3–4 gün önce kesme) ve perioperatif MACE/hs-cTn sürveyansı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Dilated Cardiomyopathy & Myocarditis.',
      type: 'textbook',
      note: 'Laplace duvar gerilimi, fonksiyonel MY, mural trombüs ve alkolik/kemoterapi DCM anestezi yönetimi.',
    },
  ],
};
