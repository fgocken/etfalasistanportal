import { ComorbidityDefinition } from '../../types/comorbidities';

export const chronicKidneyDisease: ComorbidityDefinition = {
  id: 'chronic-kidney-disease',
  name: 'Kronik Böbrek Hastalığı (KBH) & Son Dönem Böbrek Yetmezliği (SDBY · Hemodiyaliz / Periton Diyalizi)',
  englishName: 'Chronic Kidney Disease (CKD) & ESRD (Dialysis)',
  shortCode: 'KBH / SDBY · Diyaliz & AVF',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'hematolojik_onkolojik', 'endokrin_metabolik'],
  aliases: [
    'Chronic Kidney Disease',
    'CKD',
    'Kronik Böbrek Hastalığı',
    'KBH',
    'Kronik Böbrek Yetmezliği',
    'KBY',
    'End-Stage Renal Disease',
    'ESRD',
    'Son Dönem Böbrek Yetmezliği',
    'SDBY',
    'Hemodiyaliz',
    'Periton Diyalizi',
    'AV Fistül',
    'Arteriyovenöz Fistül',
    'AVF',
    'Kuru Ağırlık',
    'Üremi',
    'Üremik Kanama',
    'Üremik Perikardit',
    'Eritropoietin',
  ],
  tags: [
    {
      label: 'AV Fistül / Greft Kolu: IV · Kan Alma · Arter · NIBP KESİN YASAK! (Thrill Kontrolü · Evre 4–5 Önkol/Subklavyen ✕)',
      tone: 'rose',
    },
    {
      label: 'Diyaliz Penceresi: HD’den 12–24 sa Sonra (Heparin · Hipovolemi · K⁺ Rebound!) · PD Batın Önceden Boşalt!',
      tone: 'amber',
    },
    {
      label: 'Organ-Bağımsız Ajanlar: Remifentanil/Fentanil · Sisatrakuryum · Morfin/Meperidin/NSAİİ/LMWH (< 30) ✕!',
      tone: 'indigo',
    },
    {
      label: 'Kardiyak Ölüm 10–20× ↑ · Nakil Adayında Gereksiz ES ✕ (HLA!) · Üremik Kanama dDAVP 0,3 · K⁺ > 5,5 ERTELE',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO CKD 2024 · ESC 2022 Non-Cardiac Surgery · SMART / BEST-Fluids · Stoelting’s 8e',
  summary:
    'Üç aydan uzun süren yapısal/işlevsel böbrek hasarı veya eGFR < 60 mL/dk/1,73 m² ile tanımlanan kronik böbrek hastalığı (KBH) ve diyaliz bağımlı son dönem böbrek yetmezliği (SDBY); 10–20 kat artmış sessiz kardiyovasküler mortalite, AV fistül trombozu, hiperkalemi, anürik akciğer ödemi, üremik trombosit disfonksiyonu ve aktif ilaç metaboliti birikimiyle yüksek perioperatif risk taşır. Anestezi güvenliği; AV fistüllü kolun ve gelecek damar erişiminin mutlak korunmasına, hemodiyalizden 12–24 saat sonraki optimal ameliyat penceresine, Remifentanil/Fentanil ve Sisatrakuryum gibi organ-bağımsız ajanlara, nakil adayında gereksiz kan transfüzyonundan kaçınmaya ve sıkı volüm/potasyum disiplinine dayanır.',
  redFlagBanner: {
    title: 'KBH / SDBY ve Diyaliz Hastasında 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) AV fistül/greft ve gelecek damar koruması (1. kural!): AV fistül veya greft bulunan koldan IV damar yolu, kan alma, arteriyel kanülasyon ve tansiyon manşonu (NIBP) KESİN YASAKTIR; indüksiyon öncesi, pozisyonlama sonrası ve ameliyat çıkışında fistül thrill/üfürümü mutlaka palpe edilir! Evre 4–5 KBH’de fistül henüz açılmamış olsa bile gelecekteki AV fistül şansını korumak için önkol/sefalik ven ponksiyonundan ve subklavyen SVK’dan (santral ven stenozu!) kaçınılır — el sırtı IV ve sağ İJV SVK tercih edilir. 2) Diyaliz zamanlaması (HD 12–24 sa önce · PD boşaltılmış batın): Elektif majör cerrahi hemodiyalizden 12–24 saat sonra planlanır — hemen post-HD ameliyatta ultrafiltrasyon kaynaklı gizli hipovolemi/hipotansiyon, 4–6 saat süren diyaliz heparini etkisi, diyaliz dengesizlik sendromu ve 1–3 saatlik K⁺ rebound riski vardır; kuru ağırlık–güncel ağırlık farkı ve rezidüel idrar sorgulanır. Periton diyalizi (PD) hastasında ameliyat öncesi periton sıvısı mutlaka boşaltılır (FRC düşüşü ve aspirasyon koruması!). 3) Organ-bağımsız farmakoloji ve nakil adayında transfüzyon kısıtlaması: Morfin (M6G birikimi!), Meperidin/Petidin (normeperidin nöbeti!), NSAİİ’ler (rezidüel böbreği bitirir!), LMWH (eGFR < 30 → UFH!) ve doz-ayarlanmamış Gabapentin/Pregabalin (ağır sedasyon/miyoklonus!) kullanılmaz → Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum (Hofmann) + Parasetamol seçilir. Kronik anemi (Hb 9–11 g/dL) iyi tolere edildiğinden özellikle böbrek nakli adayında gereksiz ES transfüzyonundan (HLA alloimmünizasyonu, volüm yükü, hiperkalemi!) kaçınılır. 4) Kardiyovasküler sessiz risk ve üremik kanama / perikardit: SDBY’de kardiyak ölüm 10–20 kat artmıştır (sessiz KAH, LVH/diyastolik disfonksiyon, kalsifik aort stenozu, pulmoner HT, üremik perikardit/tamponad!). Normal trombosit/INR’ye rağmen üremik trombosit disfonksiyonu kanama yapar — nöroaksiyel öncesi son HD heparin zamanı doğrulanır; aktif üremik kanamada dDAVP 0,3 mcg/kg IV uygulanır. 5) Anürik sıvı kısıtlaması, K⁺ eşiği ve elektif erteleme: Anürik SDBY’de sıkı sıvı kısıtlamasıyla (kayıplar + minimal bazal) akciğer ödemi önlenir; SMART/BEST-Fluids verileri dengeli kristaloidlerin %0,9 SF’den daha fazla hiperkalemi yapmadığını göstermiştir. Stabil kronik SDBY’de normal EKG ile K⁺ 5,1–5,5 bireyselleştirilebilse de K⁺ > 5,5 mEq/L, EKG değişikliği, aktif volüm yükü, üremik perikardit veya kaçırılmış HD seansı elektif cerrahiyi kesin erteler.',
  },
  cockpitHighlights: [
    {
      label: 'AV Fistül & Damar Koruma',
      value: 'AVF Koluna IV / NIBP ✕!',
      detail: 'Thrill’i giriş-pozisyon-çıkışta palpe et! Evre 4–5’te önkol veni & subklavyen SVK ✕ (el sırtı IV · sağ İJV)!',
      tone: 'rose',
    },
    {
      label: 'Diyaliz Penceresi',
      value: 'HD’den 12–24 sa · PD Boşalt',
      detail: 'Hemen post-HD: hipovolemi, heparin (4–6 sa) & 1–3 sa K⁺ rebound! Kuru ağırlık & rezidüel idrarı sor!',
      tone: 'amber',
    },
    {
      label: 'İlaç Güvenliği (Organ-Bağımsız)',
      value: 'Remifentanil · Sisatrakuryum',
      detail: 'Morfin, Meperidin, NSAİİ, LMWH (< 30) & tam doz Gabapentinoid ✕ · K⁺ > 5,5’te Süksinilkolin ✕ · TOF ≥ 0,95',
      tone: 'indigo',
    },
    {
      label: 'Kardiyak · Anemi · Üremi',
      value: 'Kardiyak Ölüm 10–20× ↑',
      detail: 'Sessiz KAH, kalsifik AS, tamponad! Hb 9–11 tolere → nakil adayında ES ✕ (HLA!) · Kanamada dDAVP 0,3!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kardiyorenal Sendrom, Sessiz KAH & Kalsifik Kapak Hastalığı: KBH/SDBY hastalarında ölümlerin > %50’si kardiyovaskülerdir. Kronik hipertansiyon, volüm yükü, yüksek debili AV fistül şantı, kronik anemi ve sekonder hiperparatiroidizme (Ca × PO₄ birikimi) bağlı hızlı vasküler/kapak kalsifikasyonu; sessiz koroner arter hastalığı, konsantrik LVH/diyastolik disfonksiyon, hızla ilerleyen kalsifik aort stenozu, pulmoner hipertansiyon ve yetersiz diyalizde hemorajik üremik perikardit/tamponad yaratır.',
    'Hematolojik & Hemostaz Bozuklukları (Anemi · Üremik Trombosit Disfonksiyonu · HLA Alloimmünizasyonu): Eritropoietin eksikliği nedeniyle kronik normokrom normositer anemi (Hb 9–11 g/dL) gelişir; artmış 2,3-DPG oksihemoglobin eğrisini sağa kaydırarak doku oksijenasyonunu kompanse ettiğinden stabil hastada gereksiz kan transfüzyonu yapılmaz (böbrek nakli adayında tek ünite lökofiltresiz ES bile HLA duyarlılığı yaratarak nakil şansını yıllarca geciktirebilir!). Hemostazda ise PT/aPTT ve trombosit sayısı normal olsa bile üremik toksinler GPIIb/IIIa ve vWF etkileşimini bozarak ciddi kanama diyatezi oluşturur (dDAVP 0,3 mcg/kg IV ve efektif diyalizle düzelir).',
    'Değişmiş İlaç Farmakokinetiği (Hipoalbüminemi · Aktif Metabolit Birikimi · Diyaliz Klirensi): Hipoalbüminemi ve üremik asitlerin bağlanma yarışıyla Propofol, Midazolam ve lokal anesteziklerin serbest aktif fraksiyonu artar (indüksiyon ve blok dozunu titre et!). Morfin (M6G), Meperidin (normeperidin), Gabapentin/Pregabalin, LMWH (enoksaparin), Magnezyum tuzları ve birçok antibiyotik böbrekten atılamadığı için şiddetli toksisite yapar. Ayrıca üremik/diyabetik gastroparezi aspirasyon riskini artırır.',
    'Diyaliz Fizyolojisi (Kuru Ağırlık · Diyaliz Dengesizlik Sendromu · PD Mekaniği): Hemodiyaliz sonrası ilk 4–6 saatte rezidüel heparin etkisi, aşırı ultrafiltrasyon kaynaklı intravasküler hipovolemi (indüksiyonda derin şok!) ve 1–3 saatte hücre içi K⁺ geri çıkışıyla rebound hiperkalemi görülür; bu nedenle elektif majör cerrahi için altın pencere HD’den 12–24 saat sonrasıdır. Periton diyalizi (PD) sıvısı batın içindeyken diyaframı yukarı itip FRC’yi düşürdüğünden ve intraabdominal basıncı artırdığından ameliyat öncesi mutlaka boşaltılmalıdır.',
  ],
  severityClassification: {
    title: 'KDIGO KBH Evrelemesi (G1–G5D) ve Perioperatif Yönetim Stratejisi',
    rows: [
      {
        stage: 'Evre G1–G3a (eGFR ≥ 45 mL/dk · Yapısal Hasar / Albüminüri)',
        criteria:
          'Korunmuş veya hafif-orta azalmış GFR; genellikle asemptomatik, komorbid HT/DM sık.',
        anestheticImplication:
          'REZİDÜEL BÖBREĞİ KORU! OAB ≥ 65–75, dengeli kristaloid, NSAİİ/HES yasağı ve kontrast hidrasyonuyla ilerlenir.',
      },
      {
        stage: 'Evre G3b–G4 (eGFR 15–44 mL/dk — İleri KBH)',
        criteria:
          'Belirgin PO-AKI ve SDBY progresyon riski, anemi, mineral-kemik hastalığı (SHPT), metabolik asidoz ve ilaç birikimi.',
        anestheticImplication:
          'DAMAR KORUMA & DOZ AYARI! Önkol/sefalik ven & subklavyen SVK ✕ (el sırtı IV · sağ İJV); eGFR < 30’da Morfin/Meperidin/LMWH/tam doz MgSO₄/Gadolinyum ✕!',
      },
      {
        stage: 'Evre G5D — Hemodiyaliz (HD) Hastası',
        criteria:
          'Anüri/oligüri, AV fistül/greft veya tünelli kateter, kronik anemi, yüksek kardiyak risk, K⁺ ve volüm salınımları.',
        anestheticImplication:
          'HD’DEN 12–24 SA SONRA AMELİYAT! AVF koluna IV/NIBP ✕, kuru ağırlık kontrolü, sıkı sıvı kısıtlaması, K⁺ ≤ 5,0–5,5 (normal EKG), organ-bağımsız ajanlar ve post-op HD planı.',
      },
      {
        stage: 'Evre G5D — Periton Diyalizi (PD) Hastası',
        criteria:
          'Kalıcı Tenckhoff kateteri, daha stabil hemodinami/K⁺ ancak batın içi sıvı yükü ve hipoalbüminemi.',
        anestheticImplication:
          'AMELİYAT ÖNCESİ BATINI BOŞALT! Periton boşaltılmadan entübe etme; majör batın cerrahisinde geçici HD’ye köprüleme ve peritonit profilaksisi planla.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'AV Fistül / Greft Koruması ve Evre 4–5 Damar Saklama İlkesi (Asla İhlal Etme!)',
      content:
        'AV fistül veya greft bulunan ekstremiteye ASLA IV kateter takılmaz, kan alınmaz, arteriyel kanülasyon yapılmaz ve NIBP manşonu bağlanmaz (ameliyat öncesi kola kırmızı uyarı bilekliği/işareti konur ve pamuklu pedle korunur!). İndüksiyon öncesi, hasta pozisyonlandıktan sonra ve PACU çıkışında fistül thrill/üfürümü mutlaka kontrol edilir — intraoperatif hipotansiyon ve kol basısı fistülü dakikalar içinde tromboze eder. Henüz fistülü olmayan Evre 4–5 KBH hastasında ise gelecekteki AVF şansını korumak için önkol/sefalik venden ve subklavyen SVK’dan (santral ven stenozu!) kaçınılır; el sırtı IV ve sağ İJV SVK seçilir.',
    },
    {
      number: 2,
      title: 'Altın Diyaliz Penceresi (HD’den 12–24 sa Sonra) & Periton Diyalizinde Batın Boşaltma',
      content:
        'Elektif majör cerrahi hemodiyalizden sonraki 12–24. saatte planlanır: bu sürede post-HD akut hipovolemi dengelenmiş, diyaliz heparini (4–6 sa) temizlenmiş, 1–3 saatlik K⁺ rebound tamamlanmış ve yeni volüm/potasyum yükü henüz birikmemiştir. Hastanın "kuru ağırlığı" ile güncel kilosu, son HD’de çekilen ultrafiltrasyon hacmi ve rezidüel idrar çıkışı kaydedilir. Periton diyalizi hastasında ise ameliyattan hemen önce periton boşluğu mutlaka boşaltılır.',
    },
    {
      number: 3,
      title: 'Organ-Bağımsız Anestezi: Remifentanil/Fentanil & Sisatrakuryum; NSAİİ/Morfin/Gabapentinoid Yasağı',
      content:
        'Morfin (M6G birikimi → gecikmiş apne), Meperidin (normeperidin → nöbet), Kodein/Tramadol, NSAİİ’ler (rezidüel böbreği kalıcı bitirir!) ve eGFR < 30’da LMWH (enoksaparin → UFH kullan!) kesinlikle kaçınılır. Gabapentin ve Pregabalin böbrekten atıldığı için standart dozlarda ağır sedasyon, miyoklonus ve solunum depresyonu yapar! Remifentanil veya Fentanil + Sisatrakuryum/Atrakuryum (Hofmann) + Parasetamol en güvenli omurgadır. Roküronyum RSI’da güvenlidir; Sugammadeks CrCl < 30’da yüksek-akımlı HD ile atılır ve kantitatif TOF ≥ 0,95 doğrulaması şarttır.',
    },
    {
      number: 4,
      title: 'Kardiyovasküler Sessiz Risk & Üremik Kanama / Nöroaksiyel Güvenlik',
      content:
        'Diyabetik ve SDBY’li hastalarda koroner iskemi tamamen sessiz seyreder ve kalsifik aort stenozu ile LVH çok sıktır; majör cerrahi öncesi 12-derivasyon EKG, fonksiyonel kapasite ve seçili EKO (kapak, LVH, PHT, perikardiyal efüzyon/tamponad!) değerlendirilir. Rejyonal/nöroaksiyel blok yapılacaksa son HD heparin zamanı (en az 4–6 sa, tercihen aPTT normal!), trombosit/INR ve üremik kanama eğilimi doğrulanır; aktif üremik cerrahi kanamada dDAVP 0,3 mcg/kg IV (30 dk’da) uygulanır.',
    },
    {
      number: 5,
      title: 'Sıvı Kısıtlaması (SMART / BEST-Fluids), K⁺ Eşiği & Böbrek Nakli Adayında HLA Koruması',
      content:
        'Anürik SDBY hastasında intraoperatif sıvı yalnızca ölçülen kanama/3. boşluk kayıpları + minimal bazal idame (ör. 1–2 mL/kg/sa) ile sınırlandırılır; fazla kristaloid hızla flaş akciğer ödemi yapar! SMART ve BEST-Fluids RKÇ’leri dengeli kristaloidlerin %0,9 SF’ye göre daha fazla hiperkalemi yapmadığını (aksine SF’nin hiperkloremik asidozla K⁺’yı hafif artırabildiğini) göstermiştir. Kronik Hb 9–11 g/dL iyi tolere edilir — böbrek nakli adayı olan hastada mutlak endikasyon yoksa ES transfüzyonundan kaçın (gerekiyorsa mutlaka lökofiltreli ES kullan!).',
    },
    {
      number: 6,
      title: 'Süksinilkolin Nüansı & Hipermagnezemi / Kontrast / Gadolinyum Uyarıları',
      content:
        'Kronik stabil SDBY hastasında K⁺ < 5,0–5,5 mEq/L ve EKG tamamen normalse Süksinilkolin teknik olarak ~0,5 mEq/L artışla tolere edilebilse de, yüksek riskli ortamda Roküronyum 1,2 mg/kg varken Süksinilkolin riski alınmaz (K⁺ > 5,5 veya EKG değişikliğinde KESİN YASAK!). eGFR < 30’da magnezyum içeren laksatif/antasit (Magnezi Kalsine) ölümcül hipermagnezemi yapar; MR kontrastında nefrojenik sistemik fibrozis (NSF) riskine karşı yalnızca Grup II makrosiklik gadolinyum ajanları kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (AV Fistül & Rezidüel Böbrek)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (Bazalin %10–20 İçi · Hipotansiyon ✕)',
      rationale:
        'Hipotansiyon hem rezidüel nefronları (Evre 3–4’te SDBY’ye gidiş!) hem de AV fistül akımını (akut fistül trombozu!) hızla bozar.',
    },
    {
      parameter: 'Sıvı Dengesi (Anürik SDBY vs Rezidüel İdrarlı)',
      direction: 'avoid_swing',
      target: 'Anürikte Sıkı Kısıtlı (Kayıplar + 1–2 mL/kg/sa) · Kuru Ağırlık Hedefi',
      rationale:
        'Kuru ağırlığın altında olmak indüksiyon şoku, üzerinde olmak ise flaş akciğer ödemi yaratır.',
    },
    {
      parameter: 'Serum Potasyum & EKG',
      direction: 'stable',
      target: 'Elektif ≤ 5,0–5,5 mEq/L (12-Derivasyon EKG Tamamen Normal)',
      rationale:
        'Kronik SDBY’de 5,1–5,5 normal EKG ile bireyselleştirilebilir; > 5,5 veya EKG değişikliği ameliyat öncesi diyaliz gerektirir.',
    },
    {
      parameter: 'Hemoglobin & Nakil Adayı Transfüzyon Eşiği',
      direction: 'stable',
      target: 'Kronik Hb 9–11 Tolere · Transfüzyon Eşiği < 7–8 (Lökofiltreli ES)',
      rationale:
        'Gereksiz transfüzyon HLA alloimmünizasyonu (nakil şansını azaltır!), volüm yükü ve banka kanı hiperkalemisi oluşturur.',
    },
    {
      parameter: 'Ventilasyon & NMB Derlenmesi',
      direction: 'stable',
      target: 'Normokapni (Hiperkapni → ↑K⁺ ✕!) · Kantitatif TOF ≥ 0,95',
      rationale:
        'Hipoventilasyon potasyumu aniden yükseltir; üremik/asidotik zeminde tam NMB derlenmesi şarttır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'AV Fistül / Greft Kolundan Herhangi Bir Girişim (IV, Arter, Kan Alma, NIBP)',
        detail:
          'Hematom, enfeksiyon ve akut AV fistül trombozuna yol açarak hastanın yaşam hattını kalıcı olarak yok eder.',
        alternative: 'Kontralateral kol (el sırtı IV) veya alt ekstremite NIBP / sağ İJV SVK.',
      },
      {
        agent: 'NSAİİ’ler, HES Kolloidleri, Morfin, Meperidin (Petidin) ve Kodein / Tramadol',
        detail:
          'NSAİİ ve HES rezidüel böbrek fonksiyonunu bitirir; Morfin (M6G) uzamış apne, Meperidin (normeperidin) ise nöbet yapar.',
        alternative: 'Parasetamol, rejyonal bloklar ve Remifentanil / Fentanil.',
      },
      {
        agent: 'eGFR < 30’da LMWH (Enoksaparin), Magnezyumlu Laksatif/Antasitler ve Grup I Gadolinyum',
        detail:
          'LMWH birikerek üremik zeminde ağır kanama, magnezyum tuzları fatal hipermagnezemi/apne, Grup I gadolinyum ise nefrojenik sistemik fibrozis yapar.',
        alternative: 'Antikoagülasyonda UFH, laksatifte laktüloz/PEG, MR’da Grup II makrosiklik gadolinyum.',
      },
      {
        agent: 'Akut/Kontrolsüz Hiperkalemide (K⁺ > 5,5 veya EKG Değişikliği) Süksinilkolin',
        detail:
          'Saniyeler içinde fatal hiperkalemik VF/asistoli tetikler (stabil normokalemik SDBY’de bile Roküronyum daha güvenlidir!).',
        alternative: 'RSI için Roküronyum 1,2 mg/kg (+ Sugammadeks) veya idamede Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Gabapentin ve Pregabalin (Multimodal Analjezide)',
        detail:
          'Neredeyse tamamen böbrekten atıldıkları için SDBY’de standart tek doz bile 24–72 saat süren derin sedasyon, solunum depresyonu ve miyoklonus yapar.',
        alternative: 'KBH/SDBY’de rutin multimodal analjeziye ekleme; kronik kullananlarda ağır doz indirimi yap.',
      },
      {
        agent: 'Propofol, Midazolam ve Lokal Anestezikler (Hipoalbüminemi & Post-HD Hipovolemi)',
        detail:
          'Düşük albümin ve üremik asitler serbest ilaç fraksiyonunu artırır; post-HD hipovolemide standart indüksiyon derin şok, yüksek doz blok ise LAST yapabilir.',
        alternative: 'Yavaş titre indüksiyon, USG kılavuzluğunda azaltılmış lokal anestezik dozu ve %20 Lipid hazır.',
      },
      {
        agent: 'Sugammadeks (eGFR < 30 / SDBY’de)',
        detail:
          'Sugammadeks–roküronyum kompleksi böbrekten atıldığından anüride kanda uzun kalır (yüksek-akımlı HD ile temizlenir); ancak klinik veriler etkin ve güvenli tersine çevirmeyi destekler.',
        alternative: 'İdamede öncelikle Sisatrakuryum/Atrakuryum seç; Roküronyumda kantitatif TOF ≥ 0,95 doğrula.',
      },
      {
        agent: 'Nöroaksiyel Blokaj (Post-HD Heparin & Üremik Trombosit Disfonksiyonu)',
        detail:
          'Son diyalizdeki heparin etkisi (4–6 sa) ve üremik hemostaz bozukluğu epidural hematom riskini artırır.',
        alternative: 'Son HD üzerinden yeterli süre geçtiğini, normal aPTT/trombosit/INR’yi ve ağır üremi olmadığını doğrula.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil & Fentanil (Organ-Bağımsız / Aktif Metabolitsiz Opioidler)',
        detail:
          'Böbrek yetmezliğinde birikim yapmadan öngörülebilir analjezi ve güvenli derlenme sağlar.',
      },
      {
        agent: 'Sisatrakuryum & Atrakuryum (Hofmann Eliminasyonu)',
        detail:
          'Böbrek fonksiyonundan tamamen bağımsız yıkıldıkları için SDBY’de idame kas gevşetici olarak 1. tercihtir.',
      },
      {
        agent: 'Brakiyal Pleksus / Periferik Sinir Blokları (AV Fistül & Ekstremite Cerrahisinde)',
        detail:
          'AV fistül oluşturma cerrahisinde sempatik blokajla vazodilatasyon sağlayarak fistül kan akımını ve açıklığını artırır, sistemik genel anestezi risklerini azaltır.',
      },
      {
        agent: 'dDAVP (0,3 mcg/kg IV 30 dk’da — Aktif Üremik Kanamada) & Dengeli Kristaloidler',
        detail:
          'dDAVP üremik trombosit fonksiyonunu 1 saat içinde iyileştirir; dengeli kristaloidler (SMART/BEST-Fluids) hiperkloremik asidoz yapmadan güvenli sıvı replasmanı sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antihipertansifler (β-Blokerler · Kalsiyum Kanal Blokerleri vs ACEi/ARB)',
        action: 'individualize',
        actionLabel: 'β-Bloker/KKB Devam · ACEi/ARB Majör Cerrahide Sabah Kes',
        timing: 'β-blokerler ameliyat sabahı mutlaka alınır; ACEi/ARB hipotansiyon riskinde 24 sa önce kesilir',
        rationale:
          'Post-HD hipovolemi + sabah alınan ACEi/ARB kombinasyonu indüksiyonda şiddetli vazoplejik şok yapar.',
      },
      {
        drugClass: 'Eritropoietin (ESA), Fosfat Bağlayıcılar, Kalsitriol ve Sinakalset',
        action: 'continue',
        actionLabel: 'Genellikle Devam Et (NPO’da Oral Bağlayıcı Atlanır)',
        timing: 'Yemekle alınan fosfat bağlayıcılar NPO süresince atlanır; kalsitriol/sinakalset sürdürülür',
        rationale:
          'Kalsitriol ve sinakalsetin uzun süre kesilmesi ağır kalsiyum/PTH dalgalanmasına yol açar.',
      },
      {
        drugClass: 'İnsülin & Oral Antidiyabetikler (Diyabetik Nefropati)',
        action: 'individualize',
        actionLabel: 'İnsülin Dozunu Azalt · Metformin & SGLT-2 Kes',
        timing: 'SDBY’de böbrek insülin yıkımı azaldığından hipoglisemiye karşı bazal insülin %25–50 azaltılır',
        rationale:
          'Böbrek insülin klirensinin %30–50’sinden sorumludur; NPO SDBY hastasında ağır sessiz hipoglisemi sık görülür!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Serum K⁺ > 5,5 mEq/L, Hiperkalemik EKG Değişikliği, Aktif Akciğer Ödemi / Ağır Volüm Yükü, Üremik Perikardit veya Kaçırılmış HD Seansı',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Önce Diyaliz!',
      detail:
        'Ameliyat öncesi efektif hemodiyalizle K⁺ ≤ 5,0–5,5 (normal EKG), kuru ağırlık ve üremik stabilite sağlanmadan elektif vakaya alınmaz.',
    },
    {
      condition: 'Stabil SDBY / HD Hastası (Son 12–24 sa İçinde Diyalizli · K⁺ ≤ 5,0–5,5 Normal EKG · Kuru Ağırlıkta)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (AVF Koruma · Kısıtlı Sıvı · Organ-Bağımsız Ajanlar)',
      detail:
        'Optimal diyaliz penceresinde, AV fistül koruması, kardiyak monitörizasyon ve post-op HD planıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Diyaliz Detayları & AV Fistül Muayenesi: Diyaliz tipi (HD vs PD), haftalık program, son seans saati, kuru ağırlık vs mevcut ağırlık, son seansta çekilen ultrafiltrasyon miktarı ve rezidüel idrar çıkışını kaydet. AV fistül/greft yerini belirle, thrill/üfürümü kontrol et ve kolda kırmızı uyarı işaretlemesi yap.',
        'Kardiyak & Üremik Sistem Taraması: Efor kapasitesi, ortopne, göğüs ağrısı, aort üfürümü (kalsifik AS!), perikardiyal frotman, gastroparezi/reflü ve kanama öyküsünü değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Post-HD Güncel Panel (Özellikle K⁺ ve Hb!): Diyaliz sonrası en az 3–4 saat geçtikten sonra alınmış serum K⁺, Na⁺, HCO₃⁻, Ca²⁺, Mg²⁺, PO₄³⁻, Hb/Htc, trombosit, PT/aPTT (son HD heparini!), kan şekeri ve 12-derivasyon EKG. Majör cerrahide veya üfürüm/dispne varsa güncel TTE (LVH, AS, PHT, perikardiyal efüzyon!).',
      ],
      optimizationAndConsults: [
        'Diyaliz & Cerrahi Zamanlaması: Elektif majör cerrahiyi HD’den 12–24 saat sonrasına ayarla; PD hastasında ameliyat öncesi periton boşluğunu boşalt. Postoperatif ilk HD seansını (gerekirse heparinsiz!) nefrologla önceden planla.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal Avantaj & Organ-Bağımsız Genel Anestezi: Ekstremite/AV fistül cerrahisinde USG kılavuzluğunda periferik sinir bloğu 1. tercihtir (hem sistemik riski azaltır hem fistül akımını artırır!). Genel anestezide Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum + dengeli volatil/titre Propofol kullanılır.',
      ],
      monitoringAndAccess: [
        'Kontralateral Erişim, 5-Derivasyon ST/EKG & Kantitatif TOF: AVF olmayan kolda IV erişim ve NIBP (veya alt ekstremite NIBP); Evre 4–5’te el sırtı IV ve gerekirse sağ İJV SVK (subklavyen ✕!). Majör cerrahide arteriyel kateter (AVF koluna ✕!) ile seri direkt ISE K⁺, pH, iCa²⁺, Hb ve KŞ izlenir; kantitatif TOF zorunludur.',
      ],
      airwayManagement: [
        'Gastroparezi & RSI Seçimi: Diyabetik/üremik gastroparezi varsa aspirasyon koruması (modifiye RSI) uygulanır; K⁺ > 5,5 veya EKG değişikliğinde Süksinilkolin kesinlikle kullanılmaz → Roküronyum 1,2 mg/kg!',
      ],
      inductionAndMaintenance: [
        'Titre İndüksiyon & AVF Perfüzyonu: Post-HD hipovolemi ve diyastolik disfonksiyon nedeniyle indüksiyon yavaş titre edilir, OAB ≥ 65–75 mmHg korunarak hem AV fistül hem koroner perfüzyon güvenceye alınır. Pozisyonlama sonrası AV fistül üzerinde bası olmadığı ve thrill’in sürdüğü doğrulanır.',
      ],
      ventilationFluidPosition: [
        'Sıkı Sıvı Kısıtlaması & Normokapni: Anürik SDBY’de yalnızca ölçülen kayıplar + minimal bazal dengeli kristaloid (1–2 mL/kg/sa) verilir; hipoventilasyon (hiperkapnik hiperkalemi!) kesinlikle önlenir.',
      ],
      emergenceAndExtubation: [
        'Tam Derlenme & Çıkış Thrill Kontrolü: Kantitatif TOF ≥ 0,95, normokapni, stabil K⁺/KŞ ve akciğer ödemi yokluğu doğrulanarak ekstübe edilir; PACU’ya teslimde AV fistül thrill’i tekrar palpe edilip kaydedilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Telemetri / YBÜ & Post-Op Diyaliz Zamanlaması: Majör cerrahi sonrası 12–24 saat telemetri + seri K⁺, Hb, KŞ (sessiz hipoglisemi!) ve volüm takibi yapılır. Kanama riski yüksek cerrahi sonrası ilk HD seansı heparinsiz veya sitratlı/düşük doz antikoagülasyonla planlanır; batın cerrahisi geçiren PD hastası yara iyileşene dek geçici HD’ye alınır.',
      ],
      analgesiaStrategy: [
        'NSAİİ & Morfin/Meperidin/Gabapentinoid Yasağı: Parasetamol (günde maks 3–4 g), rejyonal bloklar ve gerekirse düşük doz titre Fentanil ile analjezi sağlanır; NSAİİ, Morfin, Meperidin ve tam doz Gabapentin/Pregabalin kesinlikle verilmez!',
      ],
      delayedComplicationsAndResumeMeds: [
        'AVF Trombozu, Gecikmiş Kanama & K⁺ İzlemi: Postoperatif hipotansiyon sonrası AV fistül thrill’i kaybolursa acil vasküler cerrahi/girişimsel radyoloji konsültasyonu istenir. Üremik kanamada dDAVP 0,3 mcg/kg IV uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ckd-avf-and-dialysis-timing',
      title: 'AV Fistül / Damar Koruma Kuralları & HD vs PD Preoperatif Kontrol Listesi',
      badge: 'Diyaliz & AVF',
      tone: 'rose',
      items: [
        'AV Fistül / Greft Kolu (Mutlak Yasaklar): IV kateter ✕ · Kan alma ✕ · Arteriyel kateter ✕ · NIBP manşonu ✕ · Kol üzerine bası/turnike ✕! Girişte, pozisyonlamada ve çıkışta thrill palpe et!',
        'Evre 4–5 KBH (Henüz Fistülü Yoksa): Önkol/sefalik ven ponksiyonundan kaçın (el sırtı IV kullan!); santral kateter gerekirse subklavyen ven YASAK (santral ven stenozu gelecek AVF’yi mahveder!) → sağ İJV tercih et.',
        'Hemodiyaliz (HD) Zamanlaması: Elektif majör cerrahi için altın pencere HD’den 12–24 saat sonrasıdır (hemen post-HD: hipovolemi, 4–6 sa heparin etkisi, diyaliz dengesizliği ve 1–3 sa K⁺ rebound riski!). Kuru ağırlık farkını ve rezidüel idrarı sor.',
        'Periton Diyalizi (PD): Ameliyat öncesi periton boşluğunu mutlaka boşalt (FRC ve aspirasyon koruması); batın cerrahisinde geçici HD köprüsü kur.',
      ],
    },
    {
      id: 'ckd-anesthetic-drug-matrix',
      title: 'KBH / SDBY Anestezik İlaç Güvenliği & Nakil Adayı HLA Koruması',
      badge: 'Farmakoloji',
      tone: 'indigo',
      items: [
        'Opioidler: Remifentanil (1. tercih) & Fentanil GÜVENLİ · Morfin (M6G → apne!), Meperidin (normeperidin → nöbet!), Kodein & Tramadol YASAK.',
        'Kas Gevşeticiler: Sisatrakuryum / Atrakuryum (Hofmann — 1. tercih) · Roküronyum RSI’da güvenli (Sugammadeks CrCl < 30’da yüksek-akımlı HD ile atılır, TOF ≥ 0,95 şart!) · K⁺ > 5,5’te Süksinilkolin YASAK.',
        'Analjezi / Antikoagülasyon / Kontrast: NSAİİ KESİN YASAK · Gabapentin/Pregabalin ağır sedasyon yapar · eGFR < 30’da LMWH yerine UFH · MR’da yalnız Grup II makrosiklik gadolinyum.',
        'Transfüzyon & Üremik Kanama: Kronik Hb 9–11 tolere edilir; böbrek nakli adayında HLA alloimmünizasyonunu önlemek için gereksiz ES verme (şartsa lökofiltreli ES!). Aktif üremik kanamada dDAVP 0,3 mcg/kg IV (30 dk).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'SDBY Hastasında Perioperatif Üçlü Acil: Hiperkalemi, Flaş Akciğer Ödemi & AVF Trombozu / Kanama',
    subtitle:
      'Anürik diyaliz hastasında hayatı tehdit eden aritmi, akut volüm yükü, üremik kanama veya AV fistül kaybı yönetimi',
    triggers: [
      'Kaçırılmış hemodiyaliz, masif kan transfüzyonu, hipoventilasyon veya aşırı intraoperatif sıvı yüklenmesi',
      'İntraoperatif hipotansiyon veya pozisyon basısıyla AV fistül trombozu; üremik/heparin kaynaklı aktif kanama',
    ],
    recognition: [
      'Hiperkalemi / Akciğer Ödemi: Sivri T / geniş QRS / K⁺ ≥ 6,5; pembe köpüklü sekresyon, ani desatürasyon ve yüksek hava yolu basıncı',
      'AVF / Üremik Kanama: AV fistülde thrill ve üfürümün tamamen kaybolması; normal trombosit/INR’ye rağmen cerrahi sahada yaygın mikrovasküler kanama',
    ],
    immediateSteps: [
      '1. HİPERKALEMİ VEYA FLAŞ AKCİĞER ÖDEMİNDE: K⁺ ≥ 6,5 / EKG değişikliğinde derhal %10 Kalsiyum Glukonat 10–30 mL (veya SVK %10 CaCl₂ 10 mL) + 5 Ü Regüler İnsülin (SDBY’de 5 Ü! 1–6. sa KŞ takibi!) + 25–50 g Dekstroz + 10–20 mg Salbutamol nebül uygula! Akciğer ödeminde tüm IV sıvıları kes, yüksek PEEP/%100 O₂ + hipertansifse IV Nitrogliserin başlat (anürik hastada Furosemid işe yaramaz!) ve ACİL HEMODİYALİZ / ULTRAFILTRASYON çağır!',
      '2. AKTİF ÜREMİK KANAMADA: Son HD heparininden < 4–6 sa geçtiyse ve aPTT uzunsa Protamin değerlendir; üremik trombosit disfonksiyonuna karşı derhal dDAVP 0,3 mcg/kg IV (30 dk’da) + ağır kanamada kriyopresipitat uygula ve heparinsiz diyaliz planla!',
      '3. AV FİSTÜL THRİLL KAYBINDA: Kol üzerindeki her türlü basıyı/sargıyı anında kaldır, hipotansiyonu Noradrenalin/volümle düzelt ve erken trombektomi/kurtarma için vakit kaybetmeden vasküler cerrahi/girişimsel radyolojiyi bilgilendir!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=hyperkalemia',
    portalEmergencyLabel: 'Hiperkalemi Acil Protokolünü (KBY 5 Ü İnsülin · IV Ca²⁺ · HD) Aç',
  },
  quickChecklist: [
    'AV fistül/greft kolu işaretlendi (IV, kan alma, arter, NIBP KESİN YASAK!) ve giriş/pozisyon/çıkış thrill kontrolü planlandı (Evre 4–5’te önkol veni & subklavyen SVK ✕)',
    'Hemodiyaliz zamanlaması (12–24 sa önce), kuru ağırlık farkı, son HD heparin saati ve PD hastasında batın boşaltılması doğrulandı',
    'Güncel post-HD K⁺ (≤ 5,0–5,5 normal EKG!), Hb (gereksiz ES ✕ — nakil adayında HLA!), aPTT/trombosit, KŞ ve 12-derivasyon EKG kontrol edildi',
    'Organ-bağımsız ajanlar hazırlandı: Remifentanil/Fentanil (Morfin & Meperidin ✕), Sisatrakuryum/Atrakuryum, NSAİİ/HES/LMWH (< 30)/tam doz Gabapentinoid ✕',
    'OAB ≥ 65–75 mmHg (AVF ve koroner koruma), anürik sıkı sıvı kısıtlaması (dengeli kristaloid), normokapni ve kantitatif TOF ≥ 0,95 sağlandı',
    'Aktif üremik kanama için dDAVP (0,3 mcg/kg), hiperkalemi kriz seti (5 Ü insülin!) ve post-op (gerekirse heparinsiz) HD planı organize edildi',
  ],
  contextualLinks: [
    {
      label: 'Akut Böbrek Hasarı — ABH (KDIGO Koruma Paketi · FST · AEIOU & CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Renal Transplantasyon (Böbrek Nakli Sonrası & Nakil Cerrahisi Anestezisi)',
      href: '#arac=comorbidities&sub=renal-transplant',
      badge: 'Renal',
    },
    {
      label: 'Prismaflex CRRT Takip Rehberi & Hesaplayıcı (YBÜ Acil RRT & Sitratlı CVVHDF)',
      href: '#arac=icu&sub=crrt',
      badge: 'YBÜ · CRRT',
    },
    {
      label: 'Hiperkalemi (SDBY 5 Ü İnsülin Kuralı · 2,0 mEq/L HD Banyosu & 1–3 sa Rebound)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Metabolik Asidoz (KBH Kronik Asidoz · BICAR-ICU & Dengeli Kristaloidler)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Hipermagnezemi (eGFR < 30’da Magnezyumlu Laksatif/Antasit Toksisitesi!)',
      href: '#arac=comorbidities&sub=hypermagnesemia',
      badge: 'Renal',
    },
    {
      label: 'Akut Akciğer Ödemi (Anürik SDBY Flaş Akciğer Ödemi & Ultrafiltrasyon)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Kardiyak Tamponad (Hemorajik Üremik Perikardit & Tamponad Koruması)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Kardiyak',
    },
    {
      label: 'Aort Stenozu (SDBY’de Hızla İlerleyen Kalsifik Aort Stenozu Yönetimi)',
      href: '#arac=comorbidities&sub=aortic-stenosis',
      badge: 'Kardiyak',
    },
    {
      label: 'Remifentanil & Fentanil (KBH/SDBY’de Organ-Bağımsız Güvenli Opioidler)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (eGFR < 30 Kompleks Nüansı · Yüksek-Akımlı HD & TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (KBH’de Rezidüel Böbreği Bitiren Kesin Yasak)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117–S314.',
      type: 'guideline',
      note: 'KBH G1–G5D evrelemesi, kardiyovasküler risk, nefrotoksik/ilaç doz ayarlaması, kontrast/gadolinyum güvenliği ve damar erişimi koruma ilkeleri.',
    },
    {
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.',
      type: 'guideline',
      note: 'KBH/SDBY hastalarında yüksek perioperatif kardiyovasküler risk değerlendirmesi, ACEi/ARB/β-bloker yönetimi ve anemi/transfüzyon eşikleri.',
    },
    {
      citation:
        'Collins MG, et al. (BEST-Fluids). Lancet. 2023;402:105–117 & Semler MW, et al. (SMART). N Engl J Med. 2018;378:829–839.',
      type: 'trial',
      note: 'İleri KBH/SDBY ve böbrek nakli hastalarında dengeli kristaloidlerin %0,9 SF’ye kıyasla hiperkalemiyi artırmadığı ve asidoz/greft sonuçlarını iyileştirdiği kanıtı.',
    },
    {
      citation:
        'Trainor D, Borthwick E, Ferguson A. Perioperative management of the hemodialysis patient. Semin Dial. 2011;24(3):314–326 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease.',
      type: 'textbook',
      note: 'AV fistül koruması, 12–24 saatlik HD penceresi, PD drenajı, organ-bağımsız anestezik farmakoloji, Sugammadeks CrCl < 30 ve üremik kanamada dDAVP.',
    },
  ],
};
