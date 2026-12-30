import { ComorbidityDefinition } from '../../types/comorbidities';

export const obesity: ComorbidityDefinition = {
  id: 'obesity',
  name: 'Obezite, Morbid Obezite ve Metabolik Sendrom (RAMP/HELP · LBW/IBW/AdjBW · PROBESE · 2024 GLP-1 · mMetS)',
  englishName: 'Obesity, Morbid Obesity & Metabolic Syndrome',
  shortCode: 'Obezite & MetS',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  aliases: [
    'Obesity',
    'Obezite',
    'Morbid Obezite',
    'Morbid Obesity',
    'Süper Obezite',
    'Super Obesity',
    'Bariatrik Anestezi',
    'Bariatric Anesthesia',
    'Metabolik Sendrom',
    'Metabolic Syndrome',
    'mMetS',
    'Sendrom X',
    'Visseral Obezite',
    'İnsülin Direnci',
    'OS-MRS',
    'PROBESE',
    'GLP-1',
    'Semaglutid',
    'Tirzepatid',
    'LBW',
    'IBW',
    'AdjBW',
    'HELP Pozisyonu',
    'RAMP Pozisyonu',
  ],
  tags: [
    {
      label: '60–90 sn Desatürasyon: RAMP/HELP (Tragus = Sternal Çentik) + CPAP/PEEP Preoksijenasyon + HFNO/THRIVE!',
      tone: 'rose',
    },
    {
      label: 'İlaç Skalerleri: Propofol (LBW/AdjBW) · Rokuronyum (IBW) · Süksinilkolin (TBW) · Sefazolin ≥ 120 kg = 3 g!',
      tone: 'amber',
    },
    {
      label: '2024 GLP-1 Rehberi (Gastrik POCUS) · PROBESE (PBW 6–8 mL/kg · PEEP 6–10) · Rabdomiyoliz & VTE Koruması',
      tone: 'indigo',
    },
    {
      label: 'Metabolik Sendrom (mMetS): Visseral Fenotipte 2–3× MACE/ABH · Statin KESİNLİKLE Devam · Glukoz 140–180',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'SOBA UK · PROBESE RCT (JAMA 2019) · 2024 Multi-Society GLP-1 · Stoelting’s 8e',
  summary:
    'Obezite, morbid obezite ve metabolik sendrom; azalmış fonksiyonel rezidüel kapasiteye (FRC) bağlı 60–90 saniye içinde gelişen derin desatürasyon, zor maske ventilasyonu, değişmiş farmakokinetik dağılım hacimleri, GLP-1 reseptör agonisti ilişkili aspirasyon riski ve visseral adipozite kaynaklı sessiz kardiyometabolik hastalıklarla anestezinin en kapsamlı yüksek riskli komorbidite kümesini oluşturur. Perioperatif güvenlik; RAMP/HELP pozisyonunda CPAP/HFNO destekli hava yolu hazırlığına, ağırlık skalerlerine (LBW/IBW/AdjBW/TBW) dayalı hassas ilaç dozlamasına, PROBESE uyumlu akciğer koruyucu ventilasyona, statinlerin sürdürülmesine ve opioid-tasarruflu multimodal derlenmeye dayanır.',
  redFlagBanner: {
    title: 'Obezite ve Metabolik Sendromda 5 Kritik Anestezi Tuzağı',
    message:
      '1) 60–90 saniyede hızlı desatürasyon ve zor maske ventilasyonu: Düşük FRC ve yüksek oksijen tüketimi nedeniyle indüksiyon öncesi mutlaka RAMP/HELP pozisyonu (tragus ile sternal çentik aynı yatay düzlemde) verilir, %100 O₂ + 5–10 cmH₂O CPAP/PEEP ile preoksijenasyon ve apneik oksijenasyon (HFNO/THRIVE) uygulanır; asıl tehlike zor entübasyondan çok zor balon-maske ventilasyonudur. 2) Körlemesine gerçek vücut ağırlığı (TBW) üzerinden ilaç dozlama: Propofol indüksiyonu LBW, Rokuronyum/Sisatrakuryum IBW, opioidler LBW/AdjBW üzerinden hesaplanmazsa aşırı doz, derin hipotansiyon ve uzamış derlenme gelişir; buna karşılık Süksinilkolin (1 mg/kg TBW), acil Sugammadeks (16 mg/kg TBW) ve ≥ 120 kg’da Sefazolin (3 g IV) yetersiz dozlanmamalıdır. 3) 2024 GLP-1 reseptör agonisti aspirasyon riski: Semaglutid, Liraglutid veya Tirzepatid kullananlarda özellikle doz eskalasyon fazında veya GİS semptomu (bulantı, reflü, erken doyma) varsa standart açlığa rağmen katı mide içeriği kalabilir; 24 saat berrak sıvı diyeti, yatak başı Gastrik POCUS (Perlas 0–2) ve dolu midede RSI/erteleme stratejisi uygulanır. 4) Metabolik sendromun (mMetS) gizli kardiyometabolik yükü: BKİ < 35 olsa bile visseral obezite + HT + insülin direnci + dislipidemi kümesi sessiz KAH, HFpEF, ABH, VTE ve enfeksiyon riskini 2–3 kat artırır; statinler plak stabilizasyonu için ameliyat sabahı kesinlikle devam edilir, SGLT2 inhibitörleri 3–4 gün önce kesilir. 5) Postoperatif OSA/OHS apnesi, masif PE ve gluteal rabdomiyoliz: Opioid-tasarruflu multimodal analjezi ve tam TOF ≥ 0,95 derlenme ile yarı oturur pozisyonda ev CPAP/NIV cihazına ekstübasyon yapılır; uzun cerrahide basınç noktaları korunmazsa gluteal/lomber rabdomiyoliz ve akut böbrek hasarı gelişir.',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu & Preoksijenasyon',
      value: 'RAMP/HELP + CPAP + HFNO',
      detail: 'Tragus = Sternal çentik! Güvenli apne süresi 60–90 sn → 5–10 cmH₂O PEEP preoksijenasyon + 1. basamak VL + 2 kişilik BMV.',
      tone: 'rose',
    },
    {
      label: 'İlaç Dozaj Skalerleri',
      value: 'LBW · IBW · AdjBW · TBW',
      detail: 'Propofol indüksiyon LBW · Rokuronyum IBW · Süksinilkolin TBW · Sugammadeks acil 16 mg/kg TBW · Sefazolin ≥ 120 kg = 3 g!',
      tone: 'amber',
    },
    {
      label: 'PROBESE & 2024 GLP-1',
      value: 'PBW 6–8 · PEEP 6–10 · POCUS',
      detail: 'Rutin yüksek PEEP (12) hipotansiyon yapar → orta PEEP + PBW! Eskalasyon/semptomatik GLP-1’de 24 sa sıvı + Gastrik USG!',
      tone: 'indigo',
    },
    {
      label: 'Metabolik Sendrom (mMetS)',
      value: 'Statin DEVAM · Glukoz 140–180',
      detail: 'Visseral fenotipte 2–3× MACE/ABH/VTE! SGLT2i 3–4 gün kes · Venöz HCO₃⁻ ≥ 27 ise OHS tara · Ev CPAP’ına oturur ekstübe et!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Solunum Mekaniği & 60–90 Saniyede Desatürasyon: Göğüs duvarı ve karın içi yağ yükü göğüs duvarı kompliyansını ve fonksiyonel rezidüel kapasiteyi (FRC — özellikle ekspiratuar rezerv hacmi, ERV) belirgin azaltır. FRC, supin pozisyonda ve anestezi indüksiyonuyla kapanma kapasitesinin (CC) altına düşerek bazal atelektazi, sağ-sol şant ve V/Q uyumsuzluğu oluşturur; artmış bazal oksijen tüketimi (VO₂) ile birleşince güvenli apne süresi normal 6–8 dakikadan 60–90 saniyeye iner. Ayrıca boyun çevresi > 40–43 cm ve faringeal yağ birikimi zor balon-maske ventilasyonu ve OSA/OHS sıklığını dramatik artırır.',
    'Kardiyovasküler Yük, Obezite Kardiyomiyopatisi & Aortokaval Bası: Artmış yağ dokusunu perfüze etmek için total kan hacmi, atım hacmi ve kalp debisi kronik olarak yükselir; uzun vadede sol ventrikül eksantrik hipertrofisi, diyastolik disfonksiyon (HFpEF), sol atriyal dilatasyon/AF ve (OSA/OHS eşlik ediyorsa) hipoksik pulmoner vazokonstriksiyonla Grup 3 pulmoner hipertansiyon ve sağ kalp yetmezliği gelişir. Supin pozisyonda ağır abdominal pannüs inferior vena kavaya (IVC) basarak venöz dönüşü ve kardiyak debiyi düşürebilir (aortokaval kompresyon).',
    'Metabolik Sendrom (NCEP ATP III / IDF) & Visseral Adipozite Fenotipi: Metabolik sendrom yalnızca yüksek BKİ değil; santral/visseral obezite, insülin direnci, hipertansiyon ve aterojenik dislipidemiden (↑ trigliserit, ↓ HDL) oluşan sistemik bir proenflamatuar-protrombotik sendromdur. Endotel disfonksiyonu, artmış PAI-1 düzeyine bağlı bozulmuş fibrinoliz, sessiz koroner arter hastalığı, gizli HFpEF ve MASLD/MASH (karaciğer yağlanması) nedeniyle BKİ 25–35 aralığında dahi Modifiye Metabolik Sendrom (mMetS) varlığı perioperatif MACE, ABH, inme, sepsis ve yara enfeksiyonunu 2–3 kat artırır.',
    'Farmakokinetik Değişiklikler, GİS & Tromboz: Obezitede yağ kütlesi hızla artarken yağsız vücut kütlesi (LBW) yalnızca ~%20–40 artar; lipofilik ilaçların (Midazolam, Fentanil, Sufentanil, Propofol idame, Tiopental) dağılım hacmi (Vd) genişler ve terminal yarı ömrü uzar, hidrofilik ajanlar (Rokuronyum, Vekuronyum, Sisatrakuryum) esasen LBW/IBW’de dağılır. Erken evre obezitede glomerular hiperfiltrasyon bazı ilaçların renal klirensini artırır; psödokolinesteraz aktivitesi artmıştır (Süksinilkolin TBW!). Obezite tek başına mide boşalmasını mutlaka geciktirmese de GLP-1 RA kullanımı, diyabetik gastroparezi ve hiatal herni ciddi aspirasyon riski doğurur; venöz staz + ↑ PAI-1 + immobilizasyon masif VTE/PE riskini yükseltir.',
  ],
  severityClassification: {
    title: 'Obezite (DSÖ / OS-MRS) ve Modifiye Metabolik Sendrom (mMetS) Risk Evrelemesi',
    rows: [
      {
        stage: 'Modifiye Metabolik Sendrom (mMetS — Visseral Fenotip · BKİ 25–34,9)',
        criteria:
          'NCEP ATP III / IDF ≥ 3/5 kriter (santral bel çevresi ≥ 102/88 cm [IDF ≥ 94/80 cm] + HT ≥ 130/85 + açlık glukozu ≥ 100 veya DM + TG ≥ 150 + düşük HDL).',
        anestheticImplication:
          'BKİ morbid düzeyde olmasa da kardiyak/renal/enfeksiyon riski “metabolik sağlıklı obeziteye (MHO)” kıyasla 2–3 kat yüksektir! Sessiz KAH/HFpEF, statin devamı, glisemi (140–180 mg/dL), ABH ve VTE profilaksisi önceliklidir.',
      },
      {
        stage: 'DSÖ Sınıf I–II Obezite (BKİ 30–39,9 kg/m² · OS-MRS A: 0–1 Puan)',
        criteria:
          'BKİ 30–34,9 (Sınıf I) veya 35–39,9 (Sınıf II); çoğu hastada ek OSA, HT, DM veya MASLD eşlik eder.',
        anestheticImplication:
          'STOP-BANG ile OSA taraması, RAMP pozisyonu, LBW/IBW/AdjBW doz skalerleri, PROBESE ventilasyonu ve ağırlığa uyarlanmış VTE/antibiyotik profilaksisi uygulanır.',
      },
      {
        stage: 'DSÖ Sınıf III / Morbid Obezite (BKİ 40–49,9 kg/m² · OS-MRS B: 2–3 Puan)',
        criteria:
          'OS-MRS (Obesity Surgery Mortality Risk Score): BKİ ≥ 50, erkek cinsiyet, HT, VTE riski, yaş ≥ 45 (her biri 1 puan; 2–3 puan = orta risk).',
        anestheticImplication:
          'YÜKSEK HAVA YOLU & SOLUNUM RİSKİ! Venöz HCO₃⁻ (≥ 27 mEq/L ise OHS için AKG!) ve TTE taraması; CPAP/HFNO preoksijenasyonu, 1. basamak VL, opioid-tasarruflu rejim, Sefazolin 3 g (≥ 120 kg) ve bariatrik ekipman gerekir.',
      },
      {
        stage: 'Süper Obezite (BKİ ≥ 50 kg/m²) & Süper-Süper Obezite (BKİ ≥ 60 kg/m² · OS-MRS C: 4–5 Puan)',
        criteria:
          'OS-MRS 4–5 puan (yüksek mortalite), ağır santral adipozite, sık OHS/PH, ekstrem pozisyonlama ve damar yolu güçlüğü.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! Deneyimli kıdemli ekip, bariatrik taşıma/masa kapasitesi, indüksiyon öncesi arter hattı (veya USG IV/arter), aortokaval tilt, rabdomiyoliz koruması, uyanık/VL hava yolu planı ve post-op HDU/YBÜ + profilaktik CPAP/NIV zorunludur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'RAMP / HELP Pozisyonu + CPAP/PEEP Preoksijenasyonu + HFNO (60–90 sn Desatürasyon Koruması)',
      content:
        'Morbid obez hastada sırtüstü düz (supin) indüksiyon yapılmaz. Dış kulak yolu (tragus) ile sternal çentiği aynı yatay hizaya getiren RAMP/HELP pozisyonu (25–30° baş yukarı) oluşturulur; sıkı maske ile 3–5 dk %100 O₂ + 5–10 cmH₂O CPAP/PEEP (EtO₂ > %85–90) preoksijenasyonu ve apneik oksijenasyon (nazal kanül 15 L/dk veya HFNO/THRIVE) uygulanır. Asıl kritik beceri iki kişilik (two-handed VE tutuş) + oral/nazofaringeal airway ile balon-maske ventilasyonu ve 1. basamak videolaringoskopidir.',
    },
    {
      number: 2,
      title: 'Ağırlık Skalerlerine Dayalı İlaç Dozlaması (LBW · IBW · AdjBW · TBW) — Körlemesine TBW ✕!',
      content:
        'Her ilacın doğru skaleri bilinmeden yapılan TBW dozu ağır hipotansiyon ve uyanma gecikmesine yol açar: Propofol indüksiyon LBW (idame AdjBW/Eleveld), Fentanil/Remifentanil LBW, Rokuronyum/Vekuronyum/Sisatrakuryum IBW (veya RSI’da IBW–AdjBW), lokal anestezikler LBW üzerinden hesaplanır. Buna karşılık Süksinilkolin (1 mg/kg TBW — artmış psödokolinesteraz), acil Sugammadeks (16 mg/kg TBW), neostigmin üst sınırı (maks 5 mg) ve ≥ 120 kg hastalarda cerrahi profilaksi Sefazolin (3 g IV!) yeterli doku düzeyi için yüksek/TBW bazlı verilir.',
    },
    {
      number: 3,
      title: 'PROBESE RCT (JAMA 2019) Uyumlu Akciğer Koruyucu Ventilasyon',
      content:
        'Tidal volüm ASLA gerçek ağırlıktan değil, boy ve cinsiyete göre öngörülen vücut ağırlığından (PBW = IBW) 6–8 mL/kg olarak ayarlanır (plato basıncı ≤ 30 cmH₂O, driving pressure < 15 cmH₂O). PROBESE çalışması rutin yüksek PEEP (12 cmH₂O) + tekrarlayan recruitment manevralarının postoperatif pulmoner komplikasyonları azaltmadığını, aksine intraoperatif hipotansiyon ve vazopresör ihtiyacını artırdığını göstermiştir; bu nedenle bireyselleştirilmiş orta PEEP (6–10 cmH₂O, laparoskopide 8–10 cmH₂O) ve yalnızca desatürasyonda kurtarma recruitment’ı tercih edilir.',
    },
    {
      number: 4,
      title: '2024 Çoklu Dernek GLP-1 Reseptör Agonisti Kılavuzu & Gastrik POCUS',
      content:
        'Semaglutid, Liraglutid, Dulaglutid veya Tirzepatid kullanan obez hastalarda 2024 ASA/AGA/ASMBS/SAGES kılavuzu rutin kesme yerine risk bazlı strateji önerir: İdame fazında ve GİS semptomu (bulantı, kusma, reflü, karın ağrısı, gecikmiş tokluk) olmayan hastalarda ilaç sürdürülebilir. Ancak doz eskalasyon fazında, yüksek dozda, haftalık formülasyonda veya aktif GİS semptomunda ameliyattan 24 saat önce berrak sıvı diyeti ve indüksiyon öncesi yatak başı Gastrik USG (Perlas 0–2) yapılır; katı içerik veya > 1,5 mL/kg sıvı saptanırsa elektif vaka ertelenir veya RSI uygulanır.',
    },
    {
      number: 5,
      title: 'Metabolik Sendrom (mMetS) Polifarmasisi: Statin DEVAM · SGLT2i KES · Stres Glisemisi 140–180 mg/dL',
      content:
        'Visseral obezite + HT + insülin direnci + dislipidemi (mMetS) taşıyan hastalarda kronik statin tedavisi anti-enflamatuar ve plak stabilize edici etkisiyle perioperatif MACE ve mortaliteyi azalttığından ameliyat sabahı KESİNLİKLE devam edilir. SGLT2 inhibitörleri öglisemik DKA riski nedeniyle 3–4 gün önce kesilir; Metformin ameliyat günü tutulur; β-bloker devam edilir, ACEi/ARB bireyselleştirilir. İntraoperatif kan şekeri 140–180 mg/dL aralığında tutulur ve ABH’yi önlemek için OAB ≥ 65–70 mmHg korunur.',
    },
    {
      number: 6,
      title: 'Opioid-Tasarruflu Multimodal Analjezi, USG Rejyonal (%20–25 Azaltılmış Nöraksiyel Doz) & Oturur CPAP’a Ekstübasyon',
      content:
        'Obez ve OSA/OHS riskli hastalarda uzun etkili benzodiazepinlerden, bazal infüzyonlu opioid PCA’dan ve sedatif rezidüsünden kaçınılır. Deksmedetomidin, düşük doz Ketamin, IV Lidokain, Parasetamol, (renal/KVS kontrendikasyon yoksa) NSAİİ, Deksametazon ve USG kılavuzlu periferik/fasya bloğu (veya %20–25 azaltılmış lokal anestezik dozlu nöraksiyel blok!) temel alınır. Ekstübasyon mutlaka kantitatif TOF ≥ 0,95 (Sugammadeks!) doğrulanarak, 30–45° baş yukarı pozisyonda, tam uyanıkken yapılır ve ev CPAP/NIV cihazı PACU’da derhal takılır.',
    },
    {
      number: 7,
      title: 'Bariatrik Lojistik, NIBP Doğruluğu, Aortokaval Tilt, VTE Profilaksisi & Rabdomiyoliz Koruması',
      content:
        'Ameliyat masasının ağırlık limiti ve yan genişleticileri önceden doğrulanır; konik/kalın üst kolda standart manşon yalancı yüksek tansiyon ölçer (uygun büyük manşon, doğrulanmış ön kol NIBP veya süper obezitede/majör cerrahide invaziv arter hattı kullanılır). Masif pannüste 10–15° sol lateral tilt ile aortokaval bası önlenir; mekanik (IPC) + ağırlığa uyarlanmış farmakolojik VTE profilaksisi (DMAH) uygulanır. Özellikle > 3–4 saatlik cerrahide (BKİ ≥ 50, erkek, DM) kalça/bel temas noktaları jel pedlerle korunmazsa gluteal/lomber rabdomiyoliz ve ABH gelişebilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenlenme & Akciğer Koruyucu Ventilasyon (PROBESE)',
      direction: 'stable',
      target: 'VT 6–8 mL/kg PBW · PEEP 6–10 cmH₂O · Plato ≤ 30 · Driving Pressure < 15 · SpO₂ ≥ %92–94 (OHS: %88–92)',
      rationale: 'PBW yerine TBW kullanmak volütravma yapar; aşırı yüksek rutin PEEP (12 cmH₂O) hipotansiyonu ve vazopresör ihtiyacını artırır.',
    },
    {
      parameter: 'Arter Basıncı, Aortokaval Bası & NIBP Doğruluğu',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg (bazalin ±%20’si) · Sol 10–15° Tilt · Doğru Manşon / Ön Kol NIBP veya İnvaziv Arter',
      rationale: 'Konik üst kolda uygunsuz manşon hatalı ölçüm verir; mMetS/HFpEF ve aortokaval bası hipotansiyon ve ABH riskini artırır.',
    },
    {
      parameter: 'Glisemi, Perfüzyon & Rabdomiyoliz / VTE Koruması',
      direction: 'stable',
      target: 'Glukoz 140–180 mg/dL · İdrar ≥ 0,5 mL/kg IBW/saat · IPC + Ağırlığa Uyarlı DMAH · Normotermi (≥ 36,5 °C)',
      rationale: 'İnsülin direnci stres hiperglisemisini ve yara enfeksiyonunu tetikler; uzamış vakada perfüzyon korunması rabdomiyoliz/ABH’yi önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Körlemesine Gerçek Vücut Ağırlığı (TBW) Üzerinden Propofol, Rokuronyum veya Opioid Dozlaması',
        detail: 'Yağsız vücut kütlesi (LBW) orantısız düşük kaldığı için TBW dozu derin indüksiyon hipotansiyonu, uzamış nöromusküler blok ve postoperatif apne yapar.',
        alternative: 'Propofol indüksiyon LBW (idame AdjBW/Eleveld), Rokuronyum/Sisatrakuryum IBW, Fentanil/Remifentanil LBW üzerinden hesaplanır',
      },
      {
        agent: 'Uzun Etkili Benzodiazepinler (Diazepam, Lorazepam) & Bazal İnfüzyonlu Opioid PCA',
        detail: 'Lipofilik birikim ve üst hava yolu kas tonusu kaybıyla özellikle OSA/OHS eşlik eden obezlerde geç postoperatif solunum arresti tetikler.',
        alternative: 'Premedikasyonsuz sakin yaklaşım; opioid-tasarruflu multimodal analjezi (Deksmedetomidin, Ketamin, Lidokain, Parasetamol, USG blok)',
      },
      {
        agent: 'Supin Düz Pozisyonda İndüksiyon / Ekstübasyon & Sadece Klinik Muayeneyle NMB Derlenme Kararı',
        detail: 'Supin pozisyon FRC’yi çökertip aortokaval bası yapar; rezidüel NMB (TOF < 0,90) obezlerde üst hava yolu obstrüksiyonu ve aspirasyon nedenidir.',
        alternative: 'RAMP/HELP pozisyonu (tragus = sternal çentik) + kantitatif TOF ≥ 0,95 (Sugammadeks) + 30–45° oturur uyanık ekstübasyon',
      },
      {
        agent: 'Uygunsuz Küçük NIBP Manşonu ile Üst Koldan Ölçüm Yapıp Agresif Antihipertansif Vermek',
        detail: 'Konik ve kalın üst kolda dar manşon SKB’yi 20–40 mmHg yalancı yüksek okur; gereksiz antihipertansif/derin anestezi gerçek organ hipoperfüzyonu ve ABH oluşturur.',
        alternative: 'Doğru boyutlu bariatrik manşon, doğrulanmış ön kol/bilek NIBP yerleşimi veya süper obezite/majör cerrahide invaziv arter hattı',
      },
    ],
    caution: [
      {
        agent: 'GLP-1 / GIP Reseptör Agonistleri (Semaglutid, Liraglutid, Tirzepatid)',
        detail: 'Mide boşalmasını geciktirerek standart açlığa rağmen katı mide içeriği ve indüksiyonda pulmoner aspirasyon riski oluşturabilir.',
        alternative: '2024 çoklu dernek kılavuzu: eskalasyon/GİS semptomunda 24 saat berrak sıvı diyeti + Gastrik POCUS (Perlas 0–2) + dolu midede RSI/erteleme',
      },
      {
        agent: 'Süksinilkolin (1 mg/kg TBW) & Sugammadeks Dozlaması',
        detail: 'Obezlerde plazma psödokolinesteraz düzeyi arttığı için Süksinilkolin IBW ile yetersiz kalır (TBW gerekir, ancak hiperkalemi/rabdomiyoliz dışlanmalıdır). Sugammadeks rutin derlenmede 2–4 mg/kg AdjBW–TBW (kantitatif TOF ≥ 0,95 doğrulanarak!), acil CICO kurtarmada ise mutlaka 16 mg/kg TBW verilir.',
        alternative: 'Çoğu RSI’da Rokuronyum (1–1,2 mg/kg IBW–AdjBW) + yatak başında hazır Sugammadeks tercih edilir',
      },
      {
        agent: 'Nöraksiyel Lokal Anestezikler (Spinal / Epidural Blok)',
        detail: 'Epidural yağ artışı ve karın içi basınca bağlı engorje epidural venler subaraknoid/epidural BOS hacmini daraltır → standart doz beklenenden 2–4 dermatom yüksek blok ve hipotansiyon yapabilir.',
        alternative: 'Pre-prosedürel lomber USG ile orta hat/derinlik ölçümü + uzun iğne hazırlığı + spinal lokal anestezik dozunun %20–25 azaltılması',
      },
      {
        agent: 'Cerrahi Antibiyotik Profilaksisi (Sefazolin ve β-Laktamlar) & DMAH',
        detail: 'Standart 2 g Sefazolin ≥ 120 kg hastalarda sub-terapötik doku konsantrasyonuna ve cerrahi alan enfeksiyonuna yol açar; standart tek doz DMAH ise yetersiz VTE koruması sağlar.',
        alternative: '≥ 120 kg’da Sefazolin 3 g IV (3–4 saatte bir yeniden dozlama) ve ağırlığa uyarlanmış DMAH (örn. Enoksaparin 40 mg 2×1 veya 0,5 mg/kg 2×1) + IPC',
      },
    ],
    preferred: [
      {
        agent: 'Desfluran veya Sevofluran (Düşük Kan/Gaz ve Yağ/Kan Çözünürlüğü) + LBW/AdjBW Propofol',
        detail: 'Özellikle uzun vakalarda hızlı, öngörülebilir uyanma ve erken üst hava yolu refleksi geri dönüşü sağlar (Desfluran süper obezlerde birikimi en düşük volatildir; Sevofluran BIS kılavuzluğunda mükemmel alternatiftir).',
      },
      {
        agent: 'Rokuronyum (IBW) + Kantitatif TOF ≥ 0,95 + Sugammadeks',
        detail: 'Obezlerde rezidüel kürarizasyonu ve postoperatif üst hava yolu obstrüksiyonunu en güvenilir biçimde ortadan kaldıran NMB stratejisidir.',
      },
      {
        agent: 'Opioid-Tasarruflu Multimodal Rejim (Deksmedetomidin · Ketamin · Lidokain · Parasetamol · Deksametazon · USG Blok)',
        detail: 'Solunum depresyonu ve PONV yapmadan etkili analjezi sağlayarak OSA/OHS ilişkili postoperatif hipoksemi ve apne riskini belirgin azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Statinler (Atorvastatin, Rosuvastatin — Metabolik Sendrom & Dislipidemi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Ameliyat sabahı normal doz alınır ve postoperatif en erken dönemde sürdürülür',
        rationale: 'Pleiotropik anti-enflamatuar ve plak stabilize edici etkiyle perioperatif MACE/MI ve mortaliteyi azaltır; ani kesilmesi rebound kardiyak risk yaratır.',
      },
      {
        drugClass: 'GLP-1 / GIP Reseptör Agonistleri (Semaglutid, Liraglutid, Tirzepatid)',
        action: 'individualize',
        actionLabel: '2024 RİSK BAZLI STRATEJİ (İDAMEDE DEVAM · ESKALASYON / GİS SEMPTOMUNDA ÖNLEM)',
        timing: 'Stabil idamede ve semptomsuzda devam edilebilir; eskalasyon fazı/GİS semptomunda 24 saat berrak sıvı diyeti + Gastrik POCUS (gerekirse doz erteleme)',
        rationale: '2024 çoklu dernek kılavuzu gereksiz glisemik bozulmayı önlerken yüksek riskli hastalarda aspirasyon güvenliğini hedefler.',
      },
      {
        drugClass: 'SGLT2 İnhibitörleri (Empagliflozin, Dapagliflozin)',
        action: 'hold',
        actionLabel: 'AMELİYATTAN 3–4 GÜN ÖNCE KES (eDKA RİSKİ!)',
        timing: 'Empagliflozin/Dapagliflozin/Kanagliflozin 3 gün, Ertugliflozin 4 gün önce kesilir; oral alım ve hidrasyon normale dönünce başlanır',
        rationale: 'Normal veya hafif yüksek kan şekeriyle seyreden ölümcül öglisemik diyabetik ketoasidozu (eDKA) önler.',
      },
      {
        drugClass: 'Antihipertansifler (β-Bloker · ACEi / ARB) & Metformin',
        action: 'individualize',
        actionLabel: 'β-BLOKER DEVAM · METFORMİN SABAH TUT · ACEi/ARB BİREYSELLEŞTİR',
        timing: 'β-bloker sabah devam; Metformin ameliyat günü tutulur (ABH/kontrast riski); ACEi/ARB majör cerrahide hipotansiyon riskine göre (SPACE/POISE-3) bireyselleştirilir',
        rationale: 'Hemodinamik istikrarı korurken vazoplejik hipotansiyon ve laktik asidoz riskini dengeler.',
      },
      {
        drugClass: 'Ev CPAP / BiPAP (NIV) Cihazı (OSA / OHS Eşlik Ediyorsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT GÜNÜ HASTANEYE GETİR & PACU’DA DERHAL TAK',
        timing: 'Hastanın kendi maskesi ve ayarlı cihazı ameliyat günü yanında getirilir; ekstübasyon sonrası PACU’da hemen başlanır',
        rationale: 'Postoperatif atelektazi, üst hava yolu obstrüksiyonu ve hipoksemik/hiperkapnik arresti önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tanısız / Tedavisiz Ağır OHS (Venöz HCO₃⁻ ≥ 27 mEq/L + Gündüz PaCO₂ ≥ 45 mmHg + Pulmoner Hipertansiyon / Sağ Kalp Yetmezliği)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Göğüs Hastalıkları / Uyku & NIV Optimizasyonu + TTE',
      detail: 'Tedavisiz ağır OHS ve dekompanse sağ kalp yetmezliğinde perioperatif solunum yetmezliği ve arrest riski çok yüksektir; preoperatif NIV başlatılması şarttır.',
    },
    {
      condition: 'GLP-1 RA Eskalasyon Fazı / Aktif Kusma-Reflü + Gastrik POCUS’ta Katı İçerik (Perlas Evre 2)',
      decision: 'defer',
      decisionLabel: 'Elektif Vakayı Ertele (Acil/Zorunlu İse Modifiye RSI & Gastrik Dekompresyon)',
      detail: 'Katı mide içeriği yüksek mortaliteli pulmoner aspirasyon riski taşır; elektif cerrahide 24 saat sıvı diyeti veya risk optimizasyonu sonrası yeniden planlanır.',
    },
    {
      condition: 'Kontrollü Obezite / Ev CPAP’lı OSA / Stabil Metabolik Sendrom (Akut KVS-Solunum Dekompansasyonu Yok)',
      decision: 'proceed',
      decisionLabel: 'SOBA Protokolü, LBW/IBW/AdjBW Skalerleri ve Statin/CPAP Devamıyla Devam',
      detail: 'Uygun bariatrik ekipman, RAMP preoksijenasyonu ve postoperatif izlem planıyla güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'BKİ (kg/m²), boyun çevresi (> 40–43 cm = zor maske/OSA belirteci!), bel çevresi (visseral obezite / mMetS fenotipi!), OS-MRS (0–5 puan), STOP-BANG skoru, ev CPAP/BiPAP uyumu ve fonksiyonel kapasite (METs — obezitede hareket kısıtlılığı nedeniyle sessiz KAH maskelenebilir!) ayrıntılı belgelenir.',
        'Hava yolu muayenesi: Mallampati, tiromental mesafe, çene protrüzyonu, boyun hareketi, sakal ve horlama/tanıklı apne sorgulanır (zor balon-maske ventilasyonu riski zor entübasyondan daha baskındır!).',
        'GLP-1/GIP RA kullanımı (ilaç adı, son doz tarihi, doz artırım/eskalasyon fazı, bulantı/kusma/reflü/erken doyma semptomları), SGLT2i, statin ve reflü/hiatal herni öyküsü netleştirilir.',
      ],
      diagnosticsAndLabs: [
        'Oda havası bazal SpO₂, açlık kan şekeri/HbA1c, lipid profili (mMetS), böbrek fonksiyonları (eGFR/kreatinin), KCFT (MASLD/MASH taraması!), tam kan ve BKİ ≥ 30–35 + STOP-BANG ≥ 3–5 ise venöz serum HCO₃⁻ (≥ 27 mEq/L saptanırsa OHS dışlamak için oda havası AKG!).',
        '12-derivasyon EKG (LVH, sol atriyal genişleme, AF, sessiz iskemi, QTc); düşük fonksiyonel kapasite (< 4 METs), mMetS + çoklu KVS risk, OHS veya BKİ ≥ 50’de TTE (LV diyastolik fonksiyon/HFpEF, RVSP/pulmoner HT ve sağ kalp değerlendirmesi).',
      ],
      optimizationAndConsults: [
        'Bariatrik lojistik kontrolü: Ameliyat masası ağırlık kapasitesi, yan kolçak/genişleticiler, RAMP/HELP yastığı, hover-mat/transfer sistemi, uzun spinal/epidural iğneler, USG probu, bariatrik/ön kol NIBP manşonu ve hastanın kendi CPAP/BiPAP cihazı önceden hazırlanır.',
        'Ağır OSA/OHS, BKİ ≥ 50 veya majör cerrahide günübirlik cerrahi dışlanır; postoperatif sürekli SpO₂/kapnografi izlemi veya HDU/YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun vakalarda USG kılavuzlu rejyonal anestezi (periferik sinir bloğu veya %20–25 azaltılmış lokal anestezik dozlu nöraksiyel blok) hava yolu manipülasyonunu ve opioid ihtiyacını azaltır; ancak nöraksiyel başarısızlık/yüksek blok olasılığına karşı RAMP ve zor hava yolu arabası mutlaka odada hazır bulunur.',
        'Genel anestezide endotrakeal entübasyon (yüksek inspiratuar basınç ve aspirasyon riski nedeniyle süper obezlerde ve karın cerrahisinde supraglottik hava yolu yerine ETT!) + Desfluran/Sevofluran (veya AdjBW/Eleveld TIVA) + opioid-tasarruflu multimodal rejim seçilir.',
      ],
      monitoringAndAccess: [
        'Uygun boyutlu bariatrik NIBP manşonu veya doğrulanmış ön kol NIBP yerleşimi; BKİ ≥ 50, konik kol nedeniyle güvenilmez NIBP, majör cerrahi veya ciddi KVS/OHS eşliğinde indüksiyon öncesi invaziv arter hattı (USG kılavuzluğunda radial arter!).',
        'USG kılavuzluğunda 2× güvenilir geniş IV erişim (ekstravazasyon riski yüksek!); 5-derivasyon EKG (ST takibi — mMetS!), SpO₂, EtCO₂, BIS/entropi (awareness önlemi!), kantitatif TOF (uygun sinir seçimi!), çekirdek ısı ve majör vakada saatlik idrar/kan şekeri takibi.',
      ],
      airwayManagement: [
        'RAMP/HELP pozisyonu (tragus = sternal çentik, 25–30° ters Trendelenburg) + sıkı maske ile 3–5 dk %100 O₂ + 5–10 cmH₂O CPAP/PEEP (EtO₂ > %85–90) + apneik oksijenasyon (15 L/dk nazal kanül veya HFNO/THRIVE).',
        '1. basamak videolaringoskopi + kısa saplı/hiperangüle bıçak + buji hazır; iki kişilik balon-maske ventilasyonu ve 2. nesil SGA kurtarma planı önceden ekip içinde paylaşılır. GLP-1 yüksek riskli veya Perlas Evre 2 dolu midede modifiye RSI uygulanır.',
      ],
      inductionAndMaintenance: [
        'Tüm ilaçlar doğrulanmış skalerlerle hesaplanır: Propofol indüksiyon LBW (idame AdjBW/Eleveld), Rokuronyum IBW (RSI’da IBW–AdjBW), Fentanil/Remifentanil LBW, Süksinilkolin 1 mg/kg TBW, Sefazolin ≥ 120 kg’da 3 g IV.',
        'Desfluran veya Sevofluran (BIS 40–60) + opioid-tasarruflu adjuvanlar (Deksmedetomidin, düşük doz Ketamin, IV Lidokain, MgSO₄) ile hızlı derlenme hedeflenir; mMetS/DM hastalarında intraoperatif KŞ 140–180 mg/dL aralığında tutulur.',
      ],
      ventilationFluidPosition: [
        'PROBESE stratejisi: VT 6–8 mL/kg PBW, bireyselleştirilmiş orta PEEP (6–10 cmH₂O), plato ≤ 30 cmH₂O, driving pressure < 15 cmH₂O; rutin agresif recruitment yerine yalnızca desatürasyon/atelektazi durumunda hemodinami gözetilerek kurtarma recruitment’ı uygulanır.',
        'Masif pannüste 10–15° sol lateral tilt (aortokaval bası koruması!); tüm sinir (ulnar, brakiyal pleksus — abduksiyon < 90°, peroneal) ve gluteal/lomber temas noktaları jel pedlerle desteklenir; sıvı yönetimi IBW/AdjBW bazlı hedefe yönelik yapılır (aşırı kristalloid HFpEF’de akciğer ödemi, yetersiz sıvı ise rabdomiyoliz/ABH riskini artırır!).',
      ],
      emergenceAndExtubation: [
        'Hasta 30–45° yarı oturur (RAMP) pozisyona alınır; %100 O₂ verilmeden önce (OHS yoksa kısa süreli yüksek O₂, OHS varsa hiperoksik hiperkapniye dikkat!) kantitatif TOF ≥ 0,95 (Sugammadeks!), normotermi ve tam uyanık/komutlara uyumlu solunum doğrulanarak ekstübe edilir.',
        'Ekstübasyon sonrası yüksek riskli OSA/OHS veya BKİ ≥ 40–50 hastada PACU’da derhal hastanın kendi CPAP/NIV cihazı veya nazal HFNO başlatılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24 saat (ağır OSA/OHS/BKİ ≥ 50’de 24–72 saat — REM rebound dönemi!) sürekli nabız oksimetresi ve mümkünse kapnografi izlemi yapılır; hasta supin düz yatırılmaz (30–45° baş yukarı!).',
        'Uzamış (> 3–4 saat) veya BKİ ≥ 50 cerrahide postoperatif gluteal/lomber ağrı, koyu renkli idrar veya oligüri varsa derhal serum kreatin kinaz (CK), potasyum ve kreatinin ölçülerek rabdomiyoliz dışlanır.',
      ],
      analgesiaStrategy: [
        'Opioid-tasarruflu multimodal temel: Saatli Parasetamol (maks 4 g/gün, ciddi MASLD/karaciğer yetmezliği yoksa) + USG rejyonal blok/yara infiltrasyonu + (eGFR/KVS uygunsa) kısa süreli NSAİİ + adjuvan Deksametazon/Ketamin.',
        'Opioid gerekirse en düşük etkili dozda, bazal infüzyon olmadan, yalnızca sürekli solunum/SpO₂ ve CPAP/NIV koruması altında verilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken mobilizasyon, IPC ve ağırlığa uyarlanmış DMAH (VTE/masif PE en önemli önlenebilir postoperatif ölüm nedenidir!); solunum egzersizleri ve ev CPAP/BiPAP kesintisiz sürdürülür.',
        'Statin ve β-bloker erken devam edilir; SGLT2 inhibitörleri ancak oral alım ve hidrasyon tamamen normale dönünce, Metformin eGFR stabil olunca yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'obesity-dosing-scalars-table',
      title: 'Obezitede İlaç Dozaj Skalerleri (LBW · IBW · AdjBW · TBW) Hızlı Başvuru Kılavuzu',
      badge: 'Farmakokinetik',
      tone: 'amber',
      items: [
        'Temel Ağırlık Formülleri: IBW (Devine/Broca, kg) = Erkek: 50 + 0,91 × (Boy cm − 152,4) [pratik: Boy cm − 100], Kadın: 45,5 + 0,91 × (Boy cm − 152,4) [pratik: Boy cm − 105]. AdjBW (Düzeltilmiş Ağırlık) = IBW + 0,4 × (TBW − IBW). LBW (Janmahasatian Yağsız Ağırlık) pratikte erkekte nadiren 100 kg’ı, kadında 70 kg’ı aşar (~IBW + %20–30).',
        'LBW (Yağsız Vücut Kütlesi) ile Dozlananlar: Propofol indüksiyon bolusu, Fentanil, Remifentanil, Sufentanil, Morfin/Hidromorfon, Lokal Anestezikler, Parasetamol (erişkin tavanı 1 g/doz, 4 g/gün) ve Deksmedetomidin yükleme.',
        'IBW (İdeal / Öngörülen Vücut Ağırlığı = PBW) ile Dozlananlar: Tidal volüm (6–8 mL/kg PBW!), Rokuronyum, Vekuronyum, Sisatrakuryum (RSI’da hızlı etki için Rokuronyum IBW–AdjBW aralığında verilebilir) ve Teofilin.',
        'AdjBW (Düzeltilmiş Ağırlık) ile Dozlananlar: Propofol idame TIVA (veya doğrudan obezite valide Eleveld PK/PD modeli!), Midazolam (mutlaka gerekirse), rutin Sugammadeks (2–4 mg/kg AdjBW–TBW; kantitatif TOF ≥ 0,95 ile doğrula!) ve çoğu antibiyotik/vankomisin başlangıç yüklemesi.',
        'TBW (Gerçek Vücut Ağırlığı) veya Özel Yüksek Doz Gerektirenler: Süksinilkolin (1 mg/kg TBW — artmış psödokolinesteraz!), acil CICO kurtarma Sugammadeks (16 mg/kg TBW!), Sefazolin cerrahi profilaksi (≥ 120 kg’da 3 g IV!) ve ağırlığa uyarlı DMAH (Enoksaparin 40 mg 2×1 veya 0,5 mg/kg 2×1; BKİ ≥ 40’ta anti-Xa izlemi düşünülebilir).',
      ],
    },
    {
      id: 'obesity-metabolic-syndrome-mmets',
      title: 'Metabolik Sendrom (NCEP ATP III / IDF) ve Perioperatif Kardiyometabolik Risk Kümesi (mMetS)',
      badge: 'Metabolik Sendrom',
      tone: 'sky',
      items: [
        'Tanı Kriterleri (≥ 3/5): (1) Santral/visseral obezite (bel çevresi E ≥ 102 cm / K ≥ 88 cm; IDF Avrupa/Türkiye eşiği E ≥ 94 cm / K ≥ 80 cm), (2) Trigliserit ≥ 150 mg/dL (veya tedavi), (3) HDL < 40 mg/dL (E) / < 50 mg/dL (K), (4) Kan basıncı ≥ 130/85 mmHg (veya antihipertansif), (5) Açlık glukozu ≥ 100 mg/dL (veya antidiyabetik).',
        'Visseral Fenotip vs “Metabolik Sağlıklı Obezite (MHO)”: NSQIP büyük kohortları (Glance et al., Anesthesiology 2010), Modifiye Metabolik Sendrom (mMetS: BKİ ≥ 30 + HT + DM) varlığında BKİ morbid sınıra ulaşmasa bile 30 günlük mortalite, MACE/MI, akut böbrek hasarı (ABH), inme, sepsis ve cerrahi alan enfeksiyonunun 2–3 kat arttığını göstermiştir. Bel çevresi kardiyak riski tek başına BKİ’den daha güçlü öngörür.',
        'Dört Sessiz Organ Hedefi & Polifarmasi: Metabolik sendromda bilinen KAH olmadan dahi (1) sessiz miyokard iskemisi/MINS, (2) diyastolik disfonksiyon (HFpEF), (3) ↑ PAI-1’e bağlı protrombotik durum (VTE/stent trombozu) ve (4) karaciğer yağlanması (MASLD/MASH) sıktır. Statinler ameliyat sabahı KESİNLİKLE devam edilir; SGLT2i 3–4 gün önce kesilir; intraoperatif glisemi 140–180 mg/dL ve OAB ≥ 65–70 mmHg (ABH koruması) korunur.',
      ],
    },
    {
      id: 'obesity-glp1-2024-and-probese',
      title: '2024 Çoklu Dernek GLP-1 RA Kılavuzu (ASA/AGA/ASMBS/SAGES) & PROBESE RCT (JAMA 2019)',
      badge: 'Güncel Kanıt',
      tone: 'indigo',
      items: [
        '2024 Çoklu Dernek GLP-1 RA Kılavuzu (Kindel et al., Ekim 2024): 2023’teki tüm hastalarda rutin ilaç kesme yaklaşımı güncellendi. Risk katmanlaması yapılır: (a) İdame fazında ve GİS semptomu (bulantı, kusma, reflü, karın ağrısı) olmayan hastalarda GLP-1 RA devam edilebilir; (b) Doz eskalasyon fazında, yüksek dozda, haftalık ajanlarda veya GİS semptomu olanlarda ameliyattan 24 saat önce berrak sıvı diyeti uygulanır ve ameliyat günü yatak başı Gastrik POCUS (Perlas 0–2) ile mide değerlendirilir. Katı içerik veya > 1,5 mL/kg sıvı varsa elektif vaka ertelenir ya da zorunlu vakada RSI uygulanır.',
        'PROBESE Randomize Kontrollü Çalışması (Bluth et al., JAMA 2019; n=2.013, BKİ ≥ 35): İntraoperatif yüksek PEEP (12 cmH₂O) + saatlik recruitment manevrası, düşük PEEP (4 cmH₂O) ile karşılaştırıldı. Postoperatif pulmoner komplikasyonlarda (PPC) anlamlı fark bulunmadı (%21,3 vs %23,6; p=0,23); buna karşılık yüksek PEEP grubunda intraoperatif hipotansiyon (%31,6 vs %17,2) ve vazopresör ihtiyacı belirgin arttı. Klinik sonuç: PBW 6–8 mL/kg + bireyselleştirilmiş orta PEEP (6–10 cmH₂O), yalnızca hipoksemide kurtarma recruitment’ı!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Obezitede Üç Akut Perioperatif Kriz: 60 sn Desatürasyon / CICO vs GLP-1 Aspirasyonu vs Post-Op Apne / Masif PE / Rabdomiyoliz',
    subtitle: 'İlk 60 Saniyede Hava Yolu, Oksijenasyon, Dolaşım ve Organ Kurtarma',
    triggers: [
      'Supin pozisyon, yetersiz preoksijenasyon veya zor maske/entübasyon sırasında 60–90 sn içinde derin hipoksemi (CICO)',
      'GLP-1 RA, diyabetik gastroparezi veya hiatal herniye bağlı indüksiyonda/ekstübasyonda mide içeriği aspirasyonu',
      'Postoperatif opioid/sedatif rezidüsü, CPAP takılmaması (OSA/OHS apnesi), masif pulmoner emboli veya uzamış cerrahi sonrası gluteal rabdomiyoliz',
    ],
    recognition: [
      'HAVA YOLU / DESATÜRASYON: İndüksiyon sonrası hızla < %80’e inen SpO₂, yetersiz kapnografi izi, zor balon-maske ventilasyonu ve hipoksik bradikardi.',
      'ASPİRASYON: Orofarinkste mide içeriği, ani bronkospazm, yükselen hava yolu tepe basıncı ve derinleşen hipoksemi.',
      'POST-OP APNE / MASİF PE / RABDOMİYOLİZ: PACU’da somnolans + hiperkapni/desatürasyon (OSA/OHS); ani göğüs ağrısı + hipoksemi + şok + EtCO₂ çöküşü (Masif PE); gluteal/kalça ağrısı + çay rengi idrar + CK > 5.000–10.000 Ü/L + hiperkalemi (Rabdomiyoliz).',
    ],
    immediateSteps: [
      '1. 60 SANİYE DESATÜRASYON / ZOR HAVA YOLU İSE: Yardım çağır, RAMP/HELP pozisyonunu derhal doğrula, iki kişilik (two-handed VE tutuş) + oral/nazofaringeal airway + %100 O₂ ile ventile et; başarısızsa 2. nesil SGA yerleştir; Rokuronyum verildi ve CICO gelişiyorsa eşzamanlı acil Sugammadeks (16 mg/kg TBW — anatomik obstrüksiyonu çözmeyebilir!) düşünerek vakit kaybetmeden DAS Plan D (USG kılavuzlu veya skalpel-buji-tüp krikotirotomi) uygula!',
      '2. GLP-1 / DOLU MİDE ASPİRASYONU İSE: Baş aşağı/yan pozisyon + derhal orofaringeal/trakeal aspirasyon (lavaj ✕!) + %100 O₂ + ETT ile hava yolunu güvenceye al + PEEP 8–10 cmH₂O + bronkospazmda inhale β₂-agonist; profilaktik steroid/rutin antibiyotik başlama, akciğer grafisi/AKG ile izle.',
      '3. POST-OP APNE / MASİF PE / RABDOMİYOLİZ İSE: OSA/OHS apnesinde 45° oturur pozisyon + acil CPAP/BiPAP-ST + opioid/NMB reversal (titre Nalokson / TOF + Sugammadeks). Masif PE şüphesinde %100 O₂ + Noradrenalin + yatak başı EKO (RV yükü!) + antikoagülasyon/tromboliz değerlendirmesi. Gluteal rabdomiyolizde agresif izotonik sıvı resüsitasyonu (idrar ≥ 200–300 mL/saat), hiperkalemi tedavisi (Ca-glukonat, insülin-dekstroz) ve nefroloji konsültasyonu!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Zor Hava Yolu & CICO Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'BKİ, boyun/bel çevresi (mMetS), OS-MRS, STOP-BANG ve BKİ ≥ 30–35’te venöz HCO₃⁻ (≥ 27 ise AKG/OHS) değerlendirildi',
    'GLP-1 RA kullanımı (2024 risk bazlı strateji + gerekirse 24 sa sıvı diyet & Gastrik POCUS), SGLT2i (3–4 gün kesim) ve statin devamı doğrulandı',
    'Bariatrik masa limiti, RAMP/HELP yastığı, CPAP/PEEP + HFNO preoksijenasyonu, 1. basamak VL ve bariatrik/ön kol NIBP (veya arter hattı) hazır',
    'İlaç dozları doğru skalerlerle (Propofol LBW/AdjBW, Rokuronyum IBW, Süksinilkolin TBW, Sefazolin ≥ 120 kg = 3 g IV) hesaplandı',
    'PROBESE ventilasyonu (VT 6–8 mL/kg PBW, PEEP 6–10 cmH₂O), sol 10–15° tilt, jel pedlerle rabdomiyoliz koruması ve glisemi (140–180 mg/dL) planlandı',
    'Kantitatif TOF ≥ 0,95 (Sugammadeks), 30–45° oturur uyanık ekstübasyon, PACU’da derhal ev CPAP/NIV ve ağırlığa uyarlı DMAH + IPC ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Doz Ağırlığı (IBW / PBW / AdjBW / LBW), Tidal Volüm & Sıvı Hesaplayıcısı',
      href: '#arac=preop&sub=weight-fluid',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'STOP-BANG Skoru Hesaplayıcısı (OSA & OHS Tarama)',
      href: '#arac=preop&sub=stop-bang',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OSA (STOP-BANG & Post-Op CPAP Yönetimi)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Obezite Hipoventilasyon Sendromu — OHS (Venöz HCO₃⁻ ≥ 27 & BiPAP-ST)',
      href: '#arac=comorbidities&sub=obesity-hypoventilation-syndrome',
      badge: 'Kritik',
    },
    {
      label: 'Diabetes Mellitus (SGLT2i eDKA · İnsülin Yönetimi · 2024 GLP-1)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Hipertansiyon & Kalp Yetersizliği — HFpEF (Metabolik Sendrom Hedefleri)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Venöz Tromboemboli — VTE (Obezitede Ağırlığa Uyarlı DMAH & PE)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Tromboz',
    },
    {
      label: 'Gastrik USG (Perlas 0–2 · GLP-1 Aspirasyon Değerlendirmesi)',
      href: '#infografik=gastric-usg-perlas',
      badge: 'POCUS',
    },
    {
      label: 'Açlık & 2024 Çoklu Dernek GLP-1 Rehberi',
      href: '#infografik=adult-fasting',
      badge: 'Rehber',
    },
    {
      label: 'Zor Hava Yolu & DAS Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Hava Yolu',
    },
    {
      label: 'Sugammadeks Protokolü (Morbid Obez TOF ≥ 0,95 & 16 mg/kg CICO)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Sefazolin Protokolü (≥ 120 kg Hastada 3 g IV Profilaksi Dozu)',
      href: '#tedavi=cefazolin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Nightingale CE, Margarson MP, Shearer E, et al. Peri-operative management of the obese surgical patient 2015: Association of Anaesthetists of Great Britain and Ireland & Society for Obesity and Bariatric Anaesthesia (SOBA). Anaesthesia. 2015;70(7):859–876.',
      type: 'guideline',
      note: 'RAMP/HELP pozisyonu, ağırlık skalerleri (LBW/IBW/AdjBW/TBW), bariatrik ekipman, NIBP doğrulaması, VTE ve rabdomiyoliz önlemleri.',
    },
    {
      citation:
        'Writing Committee for the PROBESE Collaborative Group (Bluth T, Serpa Neto A, Schultz MJ, et al.). Effect of Intraoperative High Positive End-Expiratory Pressure (PEEP) With Recruitment Maneuvers vs Low PEEP on Postoperative Pulmonary Complications in Obese Patients: A Randomized Clinical Trial. JAMA. 2019;321(23):2292–2305.',
      type: 'trial',
      note: 'n=2.013 obez cerrahi hastasında rutin yüksek PEEP (12 cmH₂O) + RM vs 4 cmH₂O PEEP: PPC farkı yok, hipotansiyon/vazopresör artışı.',
    },
    {
      citation:
        'Kindel TL, Wang AY, Wadhwa A, et al. Multisociety clinical practice guidance for the safe use of glucagon-like peptide-1 receptor agonists in the perioperative period (ASA, AGA, ASMBS, ISPCOP, SAGES). Surg Obes Relat Dis / Clin Gastroenterol Hepatol. Oct 2024.',
      type: 'guideline',
      note: 'GLP-1 RA kullanan hastalarda risk bazlı perioperatif yönetim, 24 saat berrak sıvı diyeti ve Gastrik POCUS algoritması.',
    },
    {
      citation:
        'Glance LG, Wissler R, Mukamel DB, et al. Perioperative outcomes among patients with the modified metabolic syndrome who are undergoing noncardiac surgery. Anesthesiology. 2010;113(4):859–872 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Nutritional Diseases, Obesity & Metabolic Syndrome.',
      type: 'textbook',
      note: 'Modifiye Metabolik Sendromda (mMetS) 2–3× artmış MACE, ABH, inme, sepsis ve 30 günlük mortalite; statin devamı ve visseral fenotip.',
    },
  ],
};
