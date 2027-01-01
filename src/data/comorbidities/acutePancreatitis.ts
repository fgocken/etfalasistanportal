import { ComorbidityDefinition } from '../../types/comorbidities';

export const acutePancreatitis: ComorbidityDefinition = {
  id: 'acute-pancreatitis',
  name: 'Akut Pankreatit (WATERFALL Sıvı · Hipertrigliseridemide Propofol ✕ · ARDS · ACS · Hipokalsemi & Step-Up Cerrahi)',
  englishName: 'Acute Pancreatitis (Revised Atlanta & ICU/Perioperative Management)',
  shortCode: 'Akut Pankreatit',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['solunum', 'renal_elektrolit'],
  aliases: [
    'Acute Pancreatitis',
    'Akut Pankreatit',
    'Pankreatit',
    'Biliyer Pankreatit',
    'Nekrotizan Pankreatit',
    'Hipertrigliseridemik Pankreatit',
    'WATERFALL',
    'Revised Atlanta',
    'Abdominal Kompartman Sendromu',
    'ACS',
    'Walled-Off Necrosis',
    'VARD',
    'Step-Up',
    'Psödoanevrizma',
  ],
  tags: [
    {
      label: 'WATERFALL (NEJM 2022): Agresif Sıvı ✕ (Ödem/ACS!) → Ilımlı Hedefe Yönelik Laktatlı Ringer (1,5 mL/kg/sa)!',
      tone: 'rose',
    },
    {
      label: 'Hipertrigliseridemi (> 1.000 mg/dL) & Pankreatit: PROPOFOL KESİN YASAK! (Lipid Emülsiyonu Pankreatiti Alevlendirir!)',
      tone: 'amber',
    },
    {
      label: 'Çoklu Organ Krizleri: ARDS · Abdominal Kompartman (İAB > 20) · Yağ Saponifikasyonu ↓Ca²⁺ · Psödoanevrizma Kanaması!',
      tone: 'indigo',
    },
    {
      label: 'Dolu Mide (RSI!) · Meperidin ✕ (Fentanil/TEA) · Hafif Biliyerde Aynı Yatış Kolesistektomi · Nekrozda ≥ 4 Hf Step-Up!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'WATERFALL (NEJM 2022) · ACG 2024 · WSES · Revised Atlanta · PANTER / PONCHO · Stoelting’s 8e',
  summary:
    'Pankreatik enzimlerin parankim içinde erken aktivasyonuyla başlayan akut pankreatit; hafif interstisyel ödemden (çoğunlukla kendini sınırlayan) şiddetli nekrotizan forma ve SIRS/ARDS, abdominal kompartman sendromu (ACS), akut böbrek hasarı, yağ saponifikasyonuna bağlı derin hipokalsemi, DIC ve splenik/gastroduodenal psödoanevrizma rüptürüyle giden yüksek mortaliteli çoklu organ yetmezliğine uzanır. Anestezi ve yoğun bakım güvenliği; WATERFALL kılavuzuyla ılımlı hedefe yönelik Laktatlı Ringer sıvı yönetimine, hipertrigliseridemide Propofol yasağına, ileus/dolu mide (modifiye RSI) korumasına, uygun vakada torakal epidural analjeziye (TEA) ve nekrotizan pankreatitte erken açık cerrahiden kaçınarak step-up yaklaşımına dayanır.',
  redFlagBanner: {
    title: 'Akut Pankreatitte 5 Kritik Perioperatif ve Yoğun Bakım Anestezi Kuralı',
    message:
      '1) WATERFALL (NEJM 2022) sıvı devrimi — Agresif sıvı yükleme YASAK: Eski yüksek hacimli hidrasyon (20 mL/kg bolus + 3 mL/kg/saat) akciğer ödemi ve abdominal kompartman sendromunu 3 kat artırdığı için (%20,5 vs %6,3!) erken sonlandırılmıştır — güncel standart yalnızca hipovolemi varsa 10 mL/kg bolus ardından 1,5 mL/kg/saat ılımlı hedefe yönelik Laktatlı Ringer’dir (%0,9 SF yerine Laktatlı Ringer SIRS ve hiperkloremik asidozu azaltır!). 2) Hipertrigliseridemik pankreatitte PROPOFOL KESİN YASAK: Serum trigliserid > 1.000 mg/dL (veya YBÜ’de Propofol sedasyonu altında > 400–500 mg/dL’ye yükseliyorsa!) Propofol’ün %10 lipid emülsiyonu ağır hipertrigliseridemiyi derinleştirip fulminan pankreatit/nekroz tetikler — yerine Etomidat, Midazolam, Deksmedetomidin, Ketamin veya volatil anestezik seç! 3) Dolu mide (ileus), ARDS ve Abdominal Kompartman Sendromu (ACS): Şiddetli paralitik ileus ve opioid kullanımı nedeniyle açlık süresinden bağımsız modifiye RSI şarttır; fosfolipaz A2 surfaktan yıkımı ve sol plevral efüzyon hızla ARDS’ye ilerler (6 mL/kg PBW + PEEP!), üçüncü boşluk ödemi ise İAB > 20 mmHg + yeni organ yetmezliği (ACS!) yaratarak oligüri ve yüksek hava yolu basıncına yol açar! 4) Yağ saponifikasyonu hipokalsemisi, alkol çekilmesi ve psödoanevrizma kanaması: Peripankreatik yağ nekrozu kalsiyumu bağlayarak ciddi hipokalsemi (QTc uzaması, hipotansiyon, tetani → sürekli IV Ca²⁺!) ve hipomagnezemi oluşturur; alkolik etiyolojide Tiamin + alkol çekilmesi profilaksisi unutulmamalı, ani hemorajik şokta ise splenik/GDA psödoanevrizma rüptürü (acil anjiyografik embolizasyon!) akla gelmelidir. 5) Analjezi (Oddi miti!) ve cerrahi zamanlama (PONCHO / PANTER): “Morfin yasak, Meperidin ver” yaklaşımı terk edilmiştir — Meperidin ABH’de normeperidin nöbeti yapar, 1. tercih Fentanil/Hidromorfon/Remifentanil ve koagülopati/sepsis yoksa ağır vakada torakal epidural analjezidir (TEA). Hafif biliyer pankreatitte aynı yatışta kolesistektomi (PONCHO), ağır nekrotizan pankreatitte ise ≥ 4 hafta bekleyip step-up drenaj (erken açık nekrozektomi ✕!) uygulanır.',
  },
  cockpitHighlights: [
    {
      label: 'WATERFALL (NEJM 2022)',
      value: 'Ilımlı LR (1,5 mL/kg/sa)',
      detail: 'Agresif sıvı ✕ (%20,5 vs %6,3 volüm yükü/ARDS!) · Hipovolemi varsa 10 mL/kg bolus → Laktatlı Ringer > %0,9 SF!',
      tone: 'rose',
    },
    {
      label: 'Trigliserid & Propofol',
      value: 'TG > 1.000 → Propofol ✕!',
      detail: 'Hipertrigliseridemik pankreatitte & YBÜ’de TG > 400–500’de Propofol kesin yasak → Etomidat / Deksmedetomidin / Volatil!',
      tone: 'amber',
    },
    {
      label: 'ARDS · ACS · ↓Ca²⁺',
      value: '6 mL/kg · İAB İzle · iCa²⁺',
      detail: 'Sol plevral efüzyon/ARDS · İAB > 20 mmHg = ACS (mesane basıncı!) · Yağ saponifikasyonu ↓Ca²⁺ & psödoanevrizma!',
      tone: 'indigo',
    },
    {
      label: 'Analjezi & Cerrahi',
      value: 'RSI · Meperidin ✕ · Step-Up',
      detail: 'Fentanil/TEA (koagülasyon normalse) · Acil ERCP yalnız kolanjitte · Hafif biliyer kolesistektomi / Nekrozda ≥ 4 hf!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji & Sistemik İnflamatuvar Kaskad (SIRS): Akut pankreatitin ~%75–80’i safra taşları (biliyer) ve kronik alkol kullanımından; geri kalanı hipertrigliseridemi (> 1.000 mg/dL), ERCP sonrası, ilaçlar (Azatioprin, Valproat, Propofol, GLP-1/tiyazid vb.), hiperkalsemi ve travmadan kaynaklanır. Tripsinojenin asiner hücre içinde erken aktivasyonu otodijesyon, proteaz/fosfolipaz A2 salınımı ve yoğun sitokin fırtınasıyla yaygın endotel hasarı, kapiller kaçak (üçüncü boşluğa litrelerce sıvı kaybı!), vazoplejik şok ve DIC’e yol açar.',
    'Revised Atlanta Şiddet Sınıflaması (Hafif · Orta-Ağır · Ağır): Hafif pankreatitte organ yetmezliği ve lokal komplikasyon yoktur (mortalite < %1–2). Orta-ağır pankreatitte geçici (< 48 sa) organ yetmezliği veya lokal komplikasyon (akut sıvı koleksiyonu, nekroz) bulunur. Ağır akut pankreatit ise > 48 saat süren kalıcı solunum (PaO₂/FiO₂ ≤ 300), kardiyovasküler veya renal (SCr ≥ 1,9) organ yetmezliğidir (modifiye Marshall ≥ 2) ve enfekte nekroz eklendiğinde mortalite %25–40’a ulaşır.',
    'Akciğer (ARDS), Karın İçi Hipertansiyon (ACS) & Hipokalsemi Mekaniği: Dolaşımdaki fosfolipaz A2 alveoler surfaktanı parçalarken retroperitoneal inflamasyon sol diyaframı irite ederek sol plevral efüzyon, bazal atelektazi ve ağır ARDS oluşturur. Retroperitoneal ödem + paralitik ileus + aşırı sıvı resüsitasyonu karın içi basıncı > 20 mmHg’ye çıkararak Abdominal Kompartman Sendromu (IVC basısı, renal ven tıkanıklığı/ABH, yüksek hava yolu pik basıncı!) geliştirir. Peripankreatik yağ dokusunun lipazla parçalanması sonucu serbest yağ asitleri kalsiyumla sabunlaşarak (saponifikasyon!) ağır hipokalsemi ve hipomagnezemi oluşturur.',
    'Enfekte Nekroz & Vasküler Felaketler: İlk 1–2 haftadaki ateş ve lökositoz çoğunlukla steril SIRS kaynaklıdır — steril nekrozda profilaktik antibiyotik mortaliteyi azaltmaz, aksine dirençli mantar/bakteri süperenfeksiyonu yapar! Enfekte nekroz (genellikle 2–4. haftada, BT’de gaz veya pozitif aspirasyon) geliştiğinde karbapenemler (Meropenem/İmipenem) veya kinolon+metronidazol gibi pankreatik dokuya iyi geçen antibiyotikler ve geciktirilmiş step-up drenaj uygulanır. Elastazın splenik veya gastroduodenal arteri erozyonu ani ölümcül psödoanevrizma kanaması yapar.',
  ],
  severityClassification: {
    title: 'Revised Atlanta Sınıflaması ve Anestezi / Cerrahi Zamanlama Matrisi',
    rows: [
      {
        stage: 'Hafif Akut Pankreatit (İnterstisyel Ödematöz · Organ Yetmezliği Yok)',
        criteria:
          'Normal solunum/böbrek/hemodinami, lokal nekroz/koleksiyon yok; tipik olarak 3–7 günde hızla düzelir.',
        anestheticImplication:
          'BİLİYERSE AYNI YATIŞTA LAP. KOLESİSTEKTOMİ (PONCHO)! Non-biliyer elektif cerrahiyi tam iyileşmeye dek ertele; ılımlı LR, modifiye RSI, NSAİİ’de böbreği koru.',
      },
      {
        stage: 'Orta-Ağır Akut Pankreatit (Geçici Organ Yetmezliği < 48 sa veya Lokal Komplikasyon)',
        criteria:
          'Akut peripankreatik sıvı/nekrotik koleksiyon, geçici ABH/hipoksemi veya alevlenen kronik komorbidite.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Yalnızca eşlik eden kolanjitte acil ERCP (< 24 sa) veya semptomatik drenaj; TG düzeyini gör (Propofol!), İAB/iCa²⁺ izle!',
      },
      {
        stage: 'Ağır Akut Pankreatit (> 48 sa Kalıcı Organ Yetmezliği · ARDS · ACS · Enfekte Nekroz)',
        criteria:
          'Modifiye Marshall ≥ 2 (P/F < 300, şok/vazopresör, ABH), İAB > 20 mmHg (ACS) veya enfekte nekroz/psödoanevrizma kanaması.',
        anestheticImplication:
          'YBÜ + YALNIZCA HAYAT KURTARICI / STEP-UP GİRİŞİM! Erken açık nekrozektomi ✕ (≥ 4 hf bekle → perkütan/EUS drenaj → VARD)! Arteriyel hat, ARDS ventilasyonu, CRRT & kan hazırlığı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'WATERFALL Protokolünü Uygula: Ilımlı Hedefe Yönelik Laktatlı Ringer (Agresif Sıvı & %0,9 SF ✕!)',
      content:
        'Aşırı sıvı resüsitasyonu akut pankreatitte ARDS, abdominal kompartman sendromu ve mekanik ventilasyon süresini belirgin artırır. Hipovolemi bulgusu (taşikardi, oligüri, yükselen BUN/Hct) varsa 10 mL/kg Laktatlı Ringer bolusu, ardından 1,5 mL/kg/saat ılımlı infüzyon başlanır ve her 12–24 saatte dinamik parametrelerle (POCUS, BUN/Hct düşüşü, laktat, idrar çıkışı ≥ 0,5 mL/kg/sa) yeniden değerlendirilir. Laktatlı Ringer %0,9 SF’ye üstündür (hiperkloremik asidoz ve SIRS daha azdır; yalnız hiperkalsemi kaynaklı pankreatitte Ca²⁺ içermeyen sıvı seçilir!).',
    },
    {
      number: 2,
      title: 'Hipertrigliseridemi Varsa (veya Uzun YBÜ Sedasyonunda) Propofol’ü Kesinlikle Yasakla',
      content:
        'Serum trigliserid > 1.000 mg/dL kaynaklı akut pankreatitte (hatta tüm etiyolojisi belirsiz pankreatitlerde trigliserid görülene kadar!) Propofol kontrendikedir; ayrıca entübe pankreatit hastasında uzamış YBÜ Propofol infüzyonu trigliseridi yükselterek (TG > 400–500 mg/dL ise derhal kes!) hastalığı alevlendirebilir. İndüksiyonda Etomidat, Midazolam veya Ketamin; idamede volatil anestezik (Sevofluran/Desfluran) + Remifentanil/Fentanil; YBÜ sedasyonunda ise Deksmedetomidin + Fentanil/Midazolam tercih edilir.',
    },
    {
      number: 3,
      title: 'Paralitik İleus (Modifiye RSI), ARDS Ventilasyonu ve Abdominal Kompartman Sendromunu (İAB) Yönet',
      content:
        'Akut pankreatitte gastroparezi ve paralitik ileus kaçınılmaz olduğundan her hasta dolu mide kabul edilip modifiye RSI ile entübe edilir (NG dekompresyon!). Akciğer koruyucu ventilasyon (VT 6 mL/kg PBW, Pplato ≤ 30 cmH₂O, uygun PEEP, sol plevral efüzyon takibi!) uygulanır. İdrar çıkışı düşüyor, hava yolu pik basınçları yükseliyor ve karın gerginse derhal mesane içi basınç (İAB) ölçülür: İAB > 20 mmHg + yeni organ yetmezliği = ACS → NG/rektal dekompresyon, derin NMB, sıvı kısıtlaması/ultrafiltrasyon ve dirençliyse perkütan/cerrahi dekompresyon!',
    },
    {
      number: 4,
      title: 'Analjezide Meperidin’i Terk Et; Uygun Hastada Torakal Epidural (TEA) ve Doğru Cerrahi Zamanlamayı Seç',
      content:
        'Opioidlerin Oddi sfinkter basıncı üzerindeki klinik farkı ihmal edilebilir düzeydedir; buna karşın Meperidin özellikle ABH’de nörotoksik normeperidin birikimiyle nöbet yaptığı için KULLANILMAZ — Fentanil, Hidromorfon veya Remifentanil 1. tercihtir (NSAİİ’ler ABH ve GİS kanama riski nedeniyle ağır pankreatitte kaçınılır!). Koagülopati, trombositopeni, hipovolemi ve sistemik sepsis dışlandığında ağır pankreatitte torakal epidural analjezi (T6–T9 TEA) ağrıyı azaltır, pankreatik mikrosirkülasyonu iyileştirir ve solunum mekaniğini korur. Cerrahide hafif biliyer vakada aynı yatış kolesistektomi (PONCHO), ağır nekrozda ise ≥ 4 hafta bekleyip step-up yaklaşımı (PANTER/POINTER) esastır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sıvı Resüsitasyonu & Perfüzyon (WATERFALL Hedefi)',
      direction: 'stable',
      target: 'Ilımlı LR (1,5 mL/kg/sa) · OAB ≥ 65 mmHg · İdrar ≥ 0,5 mL/kg/sa · BUN/Hct ↓',
      rationale:
        'Hem hipoperfüzyona bağlı pankreatik nekroz genişlemesini hem de aşırı sıvıya bağlı ARDS ve ACS’yi önler.',
    },
    {
      parameter: 'Karın İçi Basınç (İAB) & Solunum Mekaniği (ARDS / ACS)',
      direction: 'down',
      target: 'İAB < 12–15 mmHg (ACS Eşiği > 20) · VT 6 mL/kg PBW · Pplato ≤ 30 cmH₂O',
      rationale:
        'İAB > 20 mmHg renal/splanknik perfüzyonu ve torasik kompliyansı hızla çökertir.',
    },
    {
      parameter: 'İyonize Kalsiyum, Magnezyum, Glikoz & Trigliserid',
      direction: 'stable',
      target: 'iCa²⁺ ≥ 1,10 mmol/L · Mg²⁺ ≥ 1,8 · KŞ 140–180 mg/dL · TG < 400–500 (Propofol ✕!)',
      rationale:
        'Saponifikasyon hipokalsemisi miyokard depresyonu/QTc uzaması, hiperglisemi enfekte nekroz, yüksek TG ise nüks pankreatit yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hipertrigliseridemide (> 1.000 mg/dL veya YBÜ’de TG > 400–500) Propofol',
        detail:
          'Soyaya dayalı lipid emülsiyonu serum trigliseridi daha da fırlatarak nekrotizan pankreatiti ve akut organ yetmezliğini ağırlaştırır.',
        alternative: 'Etomidat, Midazolam, Deksmedetomidin, Ketamin ve volatil anestezikler (Sevofluran/Desfluran).',
      },
      {
        agent: 'Agresif %0,9 SF / HES Kolloid Yüklemesi & Steril Nekrozda Profilaktik Antibiyotik',
        detail:
          'Aşırı %0,9 SF hiperkloremik asidoz + ARDS + ACS yapar; HES ABH/koagülopati/mortaliteyi artırır; steril nekrozda antibiyotik fungal/MDR süperenfeksiyon seçer.',
        alternative: 'Ilımlı hedefe yönelik Laktatlı Ringer; antibiyotik yalnızca kanıtlanmış enfekte nekroz veya eşlik eden kolanjit/sepsiste.',
      },
      {
        agent: 'Meperidin (Petidin) & Ağır/ABH’li Pankreatitte NSAİİ’ler',
        detail:
          'Meperidin ABH’de normeperidin birikimiyle nöbet ve deliryum tetikler; NSAİİ’ler üçüncü boşluk hipovolemisinde akut ABH ve GİS/nekroz kanaması yapar.',
        alternative: 'Fentanil, Remifentanil, Hidromorfon, Parasetamol (KCFT uygunsa) ve seçilmiş hastada torakal epidural (TEA).',
      },
    ],
    caution: [
      {
        agent: 'Torakal Epidural Analjezi (TEA — Sepsis, DIC, Hipovolemi veya Profilaktik Antikoagülasyonda)',
        detail:
          'Stabil koagülasyonlu ağır pankreatitte mikrosirkülasyonu ve solunumu iyileştirse de, DIC/trombositopeni, sistemik sepsis veya derin vazoplejide epidural hematom/apse ve refrakter şok riski doğurur.',
        alternative: 'INR, aPTT, trombosit (≥ 80–100 bin), fibrinojen ve hemodinami doğrulanmadan TEA koyma; aksi halde IV Fentanil PCA + Deksmedetomidin.',
      },
      {
        agent: 'Laktatlı Ringer (Hiperkalsemi Kaynaklı Pankreatitte!) & Süksinilkolin (Uzun YBÜ Hareketsizliğinde!)',
        detail:
          'LR kalsiyum içerdiğinden hiperkalsemik pankreatitte (ör. hiperparatiroidi) tercih edilmez; > 48–72 sa YBÜ immobilizasyonu + ABH’de Süksinilkolin ağır hiperkalemi yapabilir.',
        alternative: 'Hiperkalsemik pankreatitte %0,9 SF / Ca²⁺’suz dengeli sıvı; RSI’da Roküronyum (1,0–1,2 mg/kg).',
      },
    ],
    preferred: [
      {
        agent: 'Laktatlı Ringer (Ilımlı WATERFALL) + Fentanil / Remifentanil + Sevofluran / Deksmedetomidin + Roküronyum / Sisatrakuryum',
        detail:
          'Trigliseridi yükseltmez, SIRS/hiperkloremik asidozu en aza indirir ve ABH/çoklu organ yetmezliğinde güvenli titre edilir.',
      },
      {
        agent: 'Meropenem / İmipenem (Yalnızca Kanıtlanmış Enfekte Nekroz veya Akut Kolanjitte!)',
        detail:
          'Pankreatik nekrotik dokuya penetrasyonu en yüksek geniş spektrumlu antibiyotiklerdir (steril nekrozda profilaktik kullanılmaz!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Pankreatit Tetikleyici Şüpheli İlaçlar (Azatioprin, Valproat, Tiazid, GLP-1 RA, Didanozin)',
        action: 'hold',
        actionLabel: 'Akut Atakta Derhal Kes ve Alternatifle Değiştir',
        timing: 'Tanı konduğu anda durdurulur',
        rationale:
          'İlaç ilişkili akut pankreatitin nüksünü ve nekroz ilerlemesini durdurur.',
      },
      {
        drugClass: 'Alkolik Pankreatitte Tiamin (B1) & Alkol Çekilmesi Profilaksisi (Benzodiazepin)',
        action: 'continue',
        actionLabel: 'Glikoz Öncesi IV Tiamin Ver · CIWA-Ar İzlemiyle Çekilmeyi Önle',
        timing: 'Hastaneye yatışta hemen başlanır (IV Tiamin 100–500 mg)',
        rationale:
          'Wernicke ensefalopatisini ve YBÜ/postoperatif ölümcül delirium tremensi engeller.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Orta-Ağır / Ağır Akut Pankreatit (SIRS, Organ Yetmezliği, Nekrotik Koleksiyon < 4 Hafta) — Elektif Non-Acil Cerrahiler ve Erken Açık Nekrozektomi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi & Erken Nekrozektomiyi Ertele (≥ 4–6 Hafta / Tam İyileşme)',
      detail:
        'Ağır pankreatitte erken açık cerrahi mortaliteyi belirgin artırır; yalnızca enfekte nekroz step-up drenajı, ACS dekompresyonu, bağırsak iskemisi/perforasyonu veya kolanjit ERCP’si acil/yarı-acil yapılır.',
    },
    {
      condition: 'Hafif Biliyer Akut Pankreatit (Ağrı & Enzimler Gerilemiş, Organ Yetmezliği Yok — PONCHO Kriteri)',
      decision: 'proceed',
      decisionLabel: 'Aynı Yatışta Laparoskopik Kolesistektomi İçin İlerlenebilir',
      detail:
        'Aynı yatışta kolesistektomi tekrarlayan biliyer pankreatit atağını ve hastaneye geri yatışı anlamlı ölçüde azaltır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji, Şiddet & Organ Taraması: Biliyer (sarılık/kolanjit!), alkolik (çekilme/siroz!), hipertrigliseridemi (Propofol yasağı!), hiperkalsemi veya ERCP sonrası neden belirlenir; solunum sıkıntısı/sol bazal raller (ARDS/efüzyon!), karın gerginliği (ACS!), hemodinami ve son BT bulguları (nekroz oranı, psödoanevrizma, venöz tromboz!) incelenir.',
      ],
      diagnosticsAndLabs: [
        'Tam Kan (Hct > %44 hemokonsantrasyon, WBC, trombosit), BUN/Kreatinin/eGFR, Serum Trigliserid (Propofol kararı!), İyonize Ca²⁺, Mg²⁺, K⁺, KCFT/Bilirubin, Koagülasyon (INR, aPTT, Fibrinojen — DIC!), Laktat/ABG (P/F oranı!), Akciğer Grafisi (sol plevral efüzyon/ARDS!) ve ağır vakada Batın BT + Cross-match (psödoanevrizma/VARD kanaması!).',
      ],
      optimizationAndConsults: [
        'WATERFALL ılımlı LR ile övolemi sağlanır; iyonize Ca²⁺ ve Mg²⁺ düzeltilir; eşlik eden kolanjit varsa acil ERCP (< 24 sa) ve geniş antibiyotik koordine edilir; ağır vakada YBÜ yatağı ve mesane içi basınç (İAB) ölçümü hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi (Modifiye RSI!) ± Seçilmiş Stabil Vakada Torakal Epidural (TEA): Nekrozektomi/VARD, ACS dekompresyonu veya biliyer kolesistektomide endotrakeal entübasyonlu genel anestezi standarttır; ERCP’de biliyer sepsis/ileus/hipoksemi varsa yine güvenli ETT ile genel anestezi tercih edilir.',
      ],
      monitoringAndAccess: [
        '2 Geniş IV Erişim, İnvaziv Arteriyel Kateter (Orta-Ağır / VARD / ACS Vakalarında), Saatlik İdrar + Mesane İçi Basınç (İAB), Seri ABG (iCa²⁺, pH, laktat, KŞ, Hb!) ve Ağır Kanama Riskinde ROTEM/TEG.',
      ],
      airwayManagement: [
        'Zorunlu Modifiye RSI & Aspirasyon Koruması: Paralitik ileus ve opioid gastroparezisi nedeniyle baş-yukarı preoksijenasyon + NG dekompresyon + Roküronyum (1,0–1,2 mg/kg) ile hızlı sıralı entübasyon uygulanır (TG yüksekse Propofol yerine Etomidat/Midazolam/Ketamin!).',
      ],
      inductionAndMaintenance: [
        'Organ Koruyucu İdame: Sevofluran/Desfluran + Remifentanil/Fentanil + Sisatrakuryum/Roküronyum kullanılır; OAB ≥ 65 mmHg için erken Noradrenalin (aşırı sıvı basmadan!), hiperkalsemik olmayan vakada ılımlı Laktatlı Ringer, iCa²⁺ < 1,05–1,10 ise sürekli IV Kalsiyum Glukonat infüzyonu sürdürülür.',
      ],
      ventilationFluidPosition: [
        'ARDS Akciğer Koruyucu Ventilasyon (VT 6 mL/kg PBW, Pplato ≤ 30 cmH₂O, PEEP ≥ 5–10 cmH₂O, ΔP < 15) & Laparoskopi Dikkat: Biliyer kolesistektomide düşük pnömoperitonyum basıncı (≤ 10–12 mmHg) tercih edilir; yüksek hava yolu basınçlarında sol plevral efüzyon/ARDS/İAB artışı gözden geçirilir.',
      ],
      emergenceAndExtubation: [
        'Erken Ekstübasyon vs YBÜ’ye Entübe Devir: Hafif biliyer kolesistektomide normotermi ve TOF ≥ 0,95 ile uyanık ekstübasyon yapılır. Ağır nekrotizan pankreatit, ARDS (P/F < 200), şok veya ACS dekompresyonu sonrası hasta entübe olarak YBÜ’ye devredilir (sedasyonda TG > 400–500 ise Propofol ✕!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / HDU Yakın İzlem (Ağır Vakada): Solunum/P/F oranı, 4–6 saatlik İAB ölçümü, saatlik idrar, seri iCa²⁺/Mg²⁺/KŞ (140–180 mg/dL), Hb/dren kanaması (psödoanevrizma!) ve erken enteral beslenme (24–72 sa içinde oral veya NG/NJ — uzun NPO ve TPN bağırsak bariyerini bozup enfekte nekrozu artırır!) takip edilir.',
      ],
      analgesiaStrategy: [
        'Meperidinsiz & NSAİİ’siz (ABH’de) Multimodal Analjezi: IV Fentanil/Hidromorfon PCA, Parasetamol (KCFT normalse), Deksmedetomidin ve koagülopati/sepsis yoksa T6–T9 torakal epidural analjezi (TEA) uygulanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Komplikasyon Uyanıklığı: 2–6. haftalarda enfekte walled-off nekroz (WON), splenik/portal ven trombozu, pankreatik psödoanevrizma rüptürü, enterokütanöz fistül ve sekonder ekzokrin/endokrin yetmezlik (Tip 3c diyabet!) açısından multidisipliner takip sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'acute-pancreatitis-landmark-pearls',
      title: 'Akut Pankreatitte 4 Dönüm Noktası Kanıtı & Ameliyathane İncisi',
      badge: 'Kanıta Dayalı YBÜ',
      tone: 'indigo',
      items: [
        '1. WATERFALL (NEJM 2022): Agresif sıvı yüklemesi (20 mL/kg + 3 mL/kg/sa) organ yetmezliğini azaltmadığı gibi sıvı yükünü %20,5’e (%6,3’e karşı!) fırlattığı için erken durduruldu → Ilımlı Laktatlı Ringer (yalnızca hipovolemide 10 mL/kg bolus → 1,5 mL/kg/saat)!',
        '2. Hipertrigliseridemi & Propofol Tuzağı: Etiyoloji hipertrigliseridemi (> 1.000 mg/dL) ise veya YBÜ’de Propofol sedasyonu altında TG > 400–500’e çıkarsa Propofol’ü anında kes (Deksmedetomidin / Midazolam / Etomidat / Volatil kullan)!',
        '3. PANTER / POINTER / PONCHO Cerrahi Kuralı: Hafif biliyer pankreatitte aynı yatışta laparoskopik kolesistektomi (PONCHO); ağır nekrotizan pankreatitte ise ≥ 4 hafta bekle + önce endoskopik/perkütan drenaj, gerekirse VARD (step-up — erken açık nekrozektomi ✕!).',
        '4. Dren veya GİS’te Ani Parlak Kanama = Psödoanevrizma Rüptürü: Pankreatit hastasında drenden veya GİS’ten ani masif arteriyel kanama gelişirse splenik/GDA psödoanevrizma rüptürü düşün — masif transfüzyon başlat ve ilk seçenek olarak acil girişimsel radyoloji (anjiyografik koil embolizasyonu) aktive et!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Pankreatitte Üç Ölümcül Kriz: Abdominal Kompartman (ACS) · Psödoanevrizma Rüptürü · ARDS / Hipokalsemik Şok',
    subtitle: 'İlk 60 Saniyede İAB Dekompresyonu, Masif Hemoraji / Embolizasyon ve Akciğer Koruyucu Kurtarma',
    triggers: [
      'Aşırı sıvı resüsitasyonu + retroperitoneal ödem + ileus ile İAB > 20–25 mmHg (ACS)',
      'Pankreatik elastazın splenik veya gastroduodenal arteri erozyonuyla ani psödoanevrizma rüptürü',
      'SIRS + fosfolipaz A2 kaynaklı fulminan ARDS veya saponifikasyon hipokalsemisi (iCa²⁺ < 0,85 mmol/L)',
    ],
    recognition: [
      'ACS: Taş gibi gergin karın, İAB > 20 mmHg, hava yolu pik basıncında dramatik artış (> 35–40 cmH₂O), oligüri/anüri ve refrakter hipotansiyon.',
      'PSÖDOANEVRİZMA RÜPTÜRÜ: Drenden/GİS’ten ani parlak kırmızı masif kanama, hızla çöken SKB ve Hb.',
      'AĞIR ARDS / HİPOKALSEMİ: P/F < 100–150, bilateral infiltratlar; iCa²⁺ < 0,9 mmol/L + vazopresöre dirençli miyokard depresyonu + uzun QTc.',
    ],
    immediateSteps: [
      '1. ABDOMİNAL KOMPARTMAN SENDROMU (ACS) İSE: Tüm fazla sıvı infüzyonlarını durdur, NG + rektal tüple GİS dekompresyonu yap, derin sedasyon + kısa süreli nöromusküler blokerle karın duvarı kompliyansını artır; perkütan asit/koleksiyon drenajı veya medikal tedaviye yanıtsız İAB > 25 mmHg’de acil cerrahi dekompresif laparotomi (açık karın) uygula!',
      '2. PSÖDOANEVRİZMA KANAMASI İSE: Masif Transfüzyon Protokolünü (MTP — 1:1:1 ES:TDP:Trombosit + Fibrinojen + Kalsiyum + normotermi!) aktive et, 2 geniş IV/santral hat + arteriyel hat aç ve derhal acil girişimsel radyoloji (anjiyografik embolizasyon) veya hemodinami taşınamıyorsa acil hemostatik cerrahi koordine et!',
      '3. FULMİNAN ARDS / HİPOKALSEMİK ŞOKTA: VT 6 mL/kg PBW + yüksek PEEP + erken prone (P/F < 150) + büyük sol plevral efüzyon drenajı; iCa²⁺ < 1,0 mmol/L ise derhal %10 Kalsiyum Glukonat 10–20 mL IV bolus + sürekli infüzyon (0,5–1,5 mg/kg/sa) + Noradrenalin başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon Protokolü (MTP — Psödoanevrizma Kanaması)',
  },
  quickChecklist: [
    'Revised Atlanta şiddeti, etiyoloji (biliyer/kolanjit, alkol çekilmesi, hipertrigliseridemi, hiperkalsemi) ve serum trigliserid düzeyi doğrulandı (TG > 1.000 → Propofol KESİN ✕!)',
    'WATERFALL ılımlı hedefe yönelik Laktatlı Ringer (1,5 mL/kg/saat; agresif sıvı ve HES ✕!) başlatıldı',
    'Paralitik ileus/dolu mide için modifiye RSI, ARDS için 6 mL/kg PBW + PEEP ve ağır vakada mesane içi basınç (İAB) izlemi planlandı',
    'İyonize Ca²⁺, Mg²⁺, koagülasyon/DIC (TEA öncesi!) ve kan/psödoanevrizma hazırlığı kontrol edildi; Meperidin ve ABH’de NSAİİ dışlandı',
    'Doğru cerrahi zamanlama teyit edildi (hafif biliyerde aynı yatış kolesistektomi; ağır nekrozda ≥ 4 hf step-up; acil ERCP yalnız kolanjitte!)',
  ],
  contextualLinks: [
    {
      label: 'Kronik Pankreatit (Tip 3c “Brittle” Diyabet · Opioid Toleransı · TEA/Ketamin & EPI)',
      href: '#arac=comorbidities&sub=chronic-pancreatitis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Kolelitiazis & Koledokolitiazis (Biliyer Pankreatit · Akut Kolanjit & ERCP Yönetimi)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'ARDS — Akut Solunum Sıkıntısı Sendromu (6 mL/kg PBW · PEEP · Prone & ECMO)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Solunum',
    },
    {
      label: 'Hipokalsemi (Yağ Saponifikasyonu · Sürekli IV Kalsiyum İnfüzyonu & QTc Koruması)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (ACS / SIRS ABH · KDIGO Paketi & Prismaflex CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Alkol İlişkili Karaciğer Hastalığı (Alkolik Pankreatit · Tiamin & Delirium Tremens)',
      href: '#arac=comorbidities&sub=alcohol-associated-liver-disease',
      badge: 'Hepatobilier',
    },
    {
      label: 'Plevral Efüzyon (Akut Pankreatitte Sol Plevral Efüzyon & Drenaj Yönetimi)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Solunum',
    },
    {
      label: 'Masif Transfüzyon Protokolü (MTP — Psödoanevrizma Rüptürü & VARD Kanaması)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Propofol Protokolü (Hipertrigliseridemik Pankreatitte Lipid Emülsiyonu Kontrendikasyonu!)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Hipertrigliseridemide Güvenli Lipidsiz YBÜ Sedasyonu)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Meropenem Protokolü (Kanıtlanmış Enfekte Pankreatik Nekrozda Yüksek Doku Penetrasyonu)',
      href: '#tedavi=meropenem',
      badge: 'Antibiyotik',
    },
  ],
  references: [
    {
      citation:
        'de-Madaria E, Buxbaum JL, Maisonneuve P, et al; ERICA Consortium. Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis (WATERFALL Trial). N Engl J Med. 2022;387(11):989–1000.',
      type: 'trial',
      note: 'Agresif sıvı yüklemesinin sıvı aşırılığı/ARDS/ACS artışı (%20,5 vs %6,3) nedeniyle erken durdurulması ve ılımlı hedefe yönelik Laktatlı Ringer (1,5 mL/kg/saat) standardı.',
    },
    {
      citation:
        'Tenner S, Vege SS, Sheth SG, et al. American College of Gastroenterology Guidelines: Management of Acute Pancreatitis. Am J Gastroenterol. 2024;119(3):419–437 & Leppäniemi A et al. WSES Guidelines for Severe Acute Pancreatitis. World J Emerg Surg. 2019;14:27.',
      type: 'guideline',
      note: 'Revised Atlanta, acil ERCP (yalnız kolanjit!), aynı yatış biliyer kolesistektomi (PONCHO), ≥ 4 hafta step-up nekroz yaklaşımı (PANTER/POINTER), erken enteral beslenme ve ACS yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Acute Pancreatitis & Jabaudon M et al. EPIPAN Study (Thoracic Epidural in Severe Acute Pancreatitis).',
      type: 'textbook',
      note: 'Hipertrigliseridemide Propofol yasağı, paralitik ileus/RSI, Meperidin yasağı, torakal epidural analjezi ve çoklu organ yetmezliği perioperatif yönetimi.',
    },
  ],
};
