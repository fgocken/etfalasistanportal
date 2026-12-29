import { ComorbidityDefinition } from '../../types/comorbidities';

export const arteriovenousMalformations: ComorbidityDefinition = {
  id: 'arteriovenous-malformations',
  name: 'Serebral Arteriovenöz Malformasyonlar — AVM (Non-Nöroşirürjik Komorbidite, NPPB, Gebelik & HHT)',
  englishName:
    'Cerebral Arteriovenous Malformations (AVM — ORPHA:46724) — Chronic Steal & Normal Perfusion Pressure Breakthrough (NPPB), Gamma Knife 2–3 Year Latency Trap, ARUBA Conservative Follow-Up, Obstetric/Neuraxial Rules, AED Resistance & HHT (Osler-Weber-Rendu) Pulmonary/Nasal Traps',
  shortCode: 'Serebral AVM',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:46724',
  aliases: [
    'Arteriovenöz Malformasyon',
    'Arteriovenous Malformation',
    'Serebral AVM',
    'Beyin AVM',
    'AVM',
    'bAVM',
    'ORPHA:46724',
    'Normal Perfusion Pressure Breakthrough',
    'NPPB',
    'Gamma Knife AVM',
    'Osler-Weber-Rendu',
    'HHT',
    'Galen Veni Malformasyonu',
  ],
  tags: [
    { label: 'ORPHA:46724 · HT Piki (< 130–140) & Valsalva ✕! · Yakın Rezeksiyon / Embolizasyonda NPPB (SKB −%15–20)!', tone: 'rose' },
    { label: 'Gamma Knife Latans Tuzağı: İlk 2–3 Yıl Kanama Riski Sürer (Anjiyoda Tam Kapanma Olmadan Aktif AVM Say!)', tone: 'amber' },
    { label: 'HHT (Osler-Weber-Rendu) Tara: Pulmoner AVM (IV Hava ✕!) & Nazal Telenjiektazi (Nazal ETT ✕!)', tone: 'indigo' },
    { label: 'Propofol TIVA · Normokapni (PaCO₂ 35–40) · AED Devam (TOF!) · Obstetrikte Erken Epidural · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA Serebral AVM · ARUBA Trial · Orphanet ORPHA:46724 · Stoelting’s 8e · Chestnut’s Obstetric',
  summary:
    'Serebral Arteriovenöz Malformasyon (AVM — ORPHA:46724), beyinde arterlerle venler arasında kapiller yatak olmaksızın doğrudan bağlantı kuran yüksek akımlı, düşük dirençli konjenital vasküler yumaktır (nidus). (AVM mikrocerrahi rezeksiyonunun kendi prosedür protokolü portalın Prosedürler modülündedir.) Non-nöroşirürjik cerrahiye (obstetrik/doğum, ortopedi, batın, KBB/diş) gelen AVM hastasında altı anestezi kuralı rüptürü ve ödemi önler: (1) Yüksek akımlı şant çevre beyinden kan çalar (“steal”) ve komşu arteriyoller otoregülasyonunu kaybeder — bu nedenle büyük AVM kapatıldıktan (rezeksiyon/embolizasyon) sonraki ilk günlerde normal kan basıncı bile ani masif beyin ödemi ve kanama (Normal Perfusion Pressure Breakthrough — NPPB!) yapar (SKB bazalin %15–20 altında, 100–125 mmHg sıkı tutulur!); (2) Stereotaktik radyocerrahi (Gamma Knife) sonrası tam obliterasyon 2–3 yıl sürer — bu latans döneminde kanama riski aynen devam eder ve hasta anjiyoyla tam kapanma kanıtlanana kadar aktif AVM gibi yönetilir!; (3) Aktif/konservatif AVM’de (ARUBA sonrası çok yaygın!) entübasyon/ekstübasyon HT piki (SKB < 130–140), öksürük/Valsalva, Sodyum Nitroprusid (çalma + KİB ↑) ve yüksek Ketamin yasaktır; Propofol TIVA + kesin normokapni (PaCO₂ 35–40) idealdir; (4) %30–40 epilepsi nedeniyle antiepileptikler kesilmez (Fenitoin/Karbamazepin → kas gevşetici direnci, TOF!); (5) Rüptüre olmamış, kitle etkisiz, spinal AVM’si olmayan stabil gebe AVM’de erken ağrısız epidural Valsalva HT pikini önler (rüptüre AVM/hematom/spinal AVM’de nöroaksiyel MUTLAK ✕!); (6) Kalıtsal HHT (Osler-Weber-Rendu → pulmoner AVM’de sıfır IV hava kabarcığı, nazal entübasyon ✕!) ve bebekte Galen Veni Malformasyonu (yüksek debili KKY!) mutlaka taranır.',
  redFlagBanner: {
    title: 'SEREBRAL AVM 5 MUTLAK ANESTEZİ TUZAĞI — NORMAL PERFÜZYON BASINCI KIRILMASI (NPPB), GAMMA KNIFE 2–3 YILLIK LATANS, HHT PULMONER/NAZAL TUZAK, SPİNAL AVM VE HT PİKİ',
    message:
      '1) NORMAL PERFUSION PRESSURE BREAKTHROUGH (NPPB): BÜYÜK AVM REZEKSİYONU / EMBOLİZASYONU SONRASI İLK GÜNLERDE OTOREGÜLASYONSUZ KOMŞU DAMARLAR NORMAL TANSİYONDA BİLE MASİF ÖDEM VE KANAMA YAPAR → SKB’Yİ BAZALİN %15–20 ALTINDA (100–125 mmHg) SIKI TUT! 2) GAMMA KNIFE (RADYOCERRAHİ) LATANS TUZAĞI: TAM KAPANMA 2–3 YIL SÜRER — ANJİYOYLA TAM OBLİTERASYON KANITLANMADIYSA “TEDAVİ EDİLDİM” DİYEN HASTAYI AKTİF KANAMA RİSKLİ AVM GİBİ YÖNET! 3) AKTİF AVM’DE LARİNGOSKOPİ / EKSTÜBASYON HT PİKİ (SKB > 140), VALSALVA, SODYUM NİTROPRUSİD (ÇALMA + KİB ↑), YÜKSEK KETAMİN VE HEMİPAREZİDE SÜKSİNİLKOLİN MUTLAK ✕! 4) HHT (OSLER-WEBER-RENDU) TARA: PULMONER AVM VARSA TÜM IV HATLARDA SIFIR HAVA KABARCIĞI (PARADOKSAL HAVA EMBOLİSİ / İNME!) VE NAZAL TELENJİEKTAZİDE NAZAL ENTÜBASYON MUTLAK ✕! 5) RÜPTÜRE AVM, KİTLE ETKİSİ VEYA EŞLİK EDEN SPİNAL AVM VARSA NÖROAKSİYEL ANESTEZİ MUTLAK ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Aktif AVM vs Post-Op NPPB',
      value: 'Aktif < 130–140 · NPPB −%15–20!',
      detail: 'Entübasyon/ekstübasyon HT pikini sıfırla (Nikardipin/Esmolol — Nitroprusid ✕!). Yakın rezeksiyon sonrası SKB 100–125!',
      tone: 'rose',
    },
    {
      label: 'Gamma Knife & ARUBA',
      value: '2–3 Yıl Latans = Aktif AVM!',
      detail: 'Radyocerrahi anında kapatmaz! Anjiyoda tam kapanma yoksa aktif kanama riski sürer (+ olası radyasyon ödemi Deksametazonu!).',
      tone: 'amber',
    },
    {
      label: 'HHT & Galen Veni',
      value: 'Pulmoner AVM: IV Hava ✕ · Nazal ✕',
      detail: 'Osler-Weber-Rendu’da hava filtresi + nazal ETT yasağı + hepatik yüksek debili KKY! Bebekte Galen veni = ağır KKY/PAH!',
      tone: 'indigo',
    },
    {
      label: 'Teknik, CO₂ & Nöbet',
      value: 'Propofol TIVA · PaCO₂ 35–40 · AED',
      detail: 'Aşırı hipokapni çalma bölgesinde iskemi yapar! %30–40 epilepsi → AED kesilmez (TOF!). Gebelikte stabil AVM’de erken epidural!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kapillersiz Yüksek Akımlı Şant & Kronik Serebral Çalma (“Steal”): AVM nidusunda arteriyel basınç doğrudan yüksek debili drenaj venlerine aktarılır (yıllık kanama riski rüptüre olmamışta ~%2–4, rüptüre olmuşta ilk yıl %6–15+, eşlik eden intranidal/besleyici arter anevrizması varsa 2–3 kat daha yüksek!). Şant komşu sağlam beyin parankiminden kan çalarak çevre arteriyolleri yıllarca süren kronik maksimal vazodilatasyona ve otoregülasyon kaybına sürükler.',
    'Normal Perfusion Pressure Breakthrough (NPPB): Yüksek akımlı büyük bir AVM cerrahiyle çıkarıldığında veya embolize edildiğinde, şantın yüksek akımı aniden otoregülasyonunu yitirmiş komşu kılcal yatağa yönlenir. Normal sistemik kan basıncı dahi bu damarları aşırı perfüze ederek şiddetli beyin ödemi ve parankimal kanama (NPPB) oluşturur → rezeksiyon/embolizasyon sonrası ilk 48–72 saat (ve ilk 1–2 hafta!) sıkı düşük-normal SKB kontrolü şarttır.',
    'Gamma Knife (Stereotaktik Radyocerrahi) 2–3 Yıllık Latans Dönemi: Radyocerrahi endotelyal proliferasyonla damarları yavaşça kapatır; tam obliterasyon ortalama 2–3 yıl sürer. Bu sürede hasta yıllık %2–4 kanama riskini taşımaya devam eder ve ayrıca radyasyon nekrozu/ödemi nedeniyle kronik Deksametazon kullanıyor olabilir.',
    'Kalıtsal Sendromlar — HHT (Osler-Weber-Rendu) & Pediatrik Galen Veni (VGAM): Beyin AVM’lerinin %2–5’i (çoklu AVM’lerin çok daha yüksek oranı!) HHT’ye bağlıdır; bu hastalarda eşlik eden pulmoner AVM’ler (sağdan sola şant → paradoksal hava/pıhtı embolisi, inme, beyin apsesi, hipoksemi!), mukozal telenjiektaziler (şiddetli epistaksis!) ve hepatik AVM’ler (yüksek debili kalp yetmezliği!) bulunur. Yenidoğan/bebeklerdeki Galen Veni Malformasyonu (ORPHA:1053) ise masif şantla dirençli yüksek debili kalp yetmezliği ve pulmoner hipertansiyon yapar.',
  ],
  severityClassification: {
    title: 'Serebral AVM Klinik Fenotipleri ve Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Rüptüre Olmamış / Konservatif Takip (ARUBA) veya Gamma Knife Latans Dönemi (İlk 2–3 Yıl)',
        criteria:
          'Aktif kanama/hematom ve kitle etkisi yok; anjiyoda tam kapanma henüz gerçekleşmemiş, olası epilepsi (AED altında).',
        anestheticImplication:
          'Elektif non-nöroşirürjik cerrahiye alınabilir (intranidal anevrizma yoksa!). Ana kural: HT piki ✕ (SKB < 130–140), Valsalva/öksürük ✕, Propofol TIVA, PaCO₂ 35–40 ve AED devam! HHT (pulmoner/nazal) mutlaka taranır.',
      },
      {
        stage: 'Fenotip 2 — Kısmi Embolizasyon / Aşamalı Tedavi, Yüksek Riskli İntranidal Anevrizma veya Yakın Rezeksiyon (NPPB Penceresi < 2–4 Hafta)',
        criteria:
          'Hemodinamik olarak kararsız şant, yeni kapatılmış büyük AVM (NPPB ödem/kanama riski!) veya eşlik eden besleyici anevrizma.',
        anestheticImplication:
          'ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİYİ ERTELE! Acil cerrahide: indüksiyon öncesi arter hattı, yakın rezeksiyon/NPPB’de SKB bazalin %15–20 altında (100–125 mmHg), Nikardipin/Esmolol, nöroaksiyel ✕ ve Nöro-YBÜ!',
      },
      {
        stage: 'Fenotip 3 — Akut / Yakın Rüptüre AVM (< 3–6 Ay · İPH / IVH / SAH)',
        criteria:
          'Yakın intrakraniyal kanama, hematom kitle etkisi veya yüksek erken yeniden kanama riski.',
        anestheticImplication:
          'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE (≥ 3–6 Ay / AVM Kapatılana Kadar)! Acil cerrahide: SPİNAL/EPİDURAL MUTLAK ✕, SKB 120–140, Propofol TIVA, %0,9 NaCl, Süksinilkolin ✕ ve Nöro-YBÜ!',
      },
      {
        stage: 'Fenotip 4 — Anjiyografik Olarak Tam Kapanmış (Kür) AVM (DSA ile Doğrulanmış Obliterasyon · > 3 Ay)',
        criteria:
          'Kontrol serebral anjiyografide rezidüel nidus ve şant tamamen kaybolmuş, NPPB dönemi geçmiş.',
        anestheticImplication:
          'Standart anestezi riskiyle elektif cerrahiye alınır; yalnızca rezidüel epilepsi (AED devam!), fokal defisit (sağlam koldan TOF) veya HHT varsa ilgili önlemler sürdürülür.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hipertansif Piki Sıfırla (SKB < 130–140) — Yakın Rezeksiyon / Embolizasyonda NPPB İçin SKB’yi −%15–20 Tut!',
      content:
        'Aktif AVM’de entübasyon, ağrı, öksürük veya ekstübasyon kaynaklı ani SKB sıçraması (> 140–160 mmHg) nidus veya intranidal anevrizma rüptürü yapar → Remifentanil + IV Lidokain + Esmolol/Nikardipin ile pürüzsüz kontrol şarttır! Büyük AVM rezeksiyonu/embolizasyonu sonrası ilk günlerde ise Normal Perfusion Pressure Breakthrough (NPPB) beyin ödemi ve kanamasını önlemek için SKB bazalin %15–20 altında (genellikle 100–125 mmHg) sıkı sürdürülür.',
    },
    {
      number: 2,
      title: 'Gamma Knife (Radyocerrahi) 2–3 Yıllık Latans Tuzağına Düşme — Kontrol Anjiyosunu Sor!',
      content:
        'Stereotaktik radyocerrahi uygulanan hastalar sıklıkla “AVM’m ışınla tedavi edildi” der; ancak damarların tam kapanması 2–3 yıl alır ve bu latans boyunca kanama riski devam eder! Kontrol DSA/MR anjiyoda tam obliterasyon belgelenmediyse hasta aktif AVM gibi yönetilir (radyasyon ödemi için Deksametazon alıyorsa stres dozu ve glukoz kontrolü unutulmaz!).',
    },
    {
      number: 3,
      title: 'Kesin Normokapni (PaCO₂ 35–40) + Propofol TIVA + Sodyum Nitroprusid & Yüksek Ketamin Yasağı!',
      content:
        'Hiperkapni AVM akımını ve kanama riskini artırır; aşırı hipokapni (< 30–32) ise zaten kronik çalma (steal) altındaki çevre sağlam dokuda iskemiye yol açar → kesin normokapni (PaCO₂ 35–40 mmHg)! Propofol TIVA hem KİB’i kontrol eder hem nöbet eşiğini yükseltir. Sodyum Nitroprusid serebral vazodilatasyonla çalma ve KİB’i artırdığı, yüksek doz Ketamin ise HT piki ve epileptik odak uyarımı yaptığı için kullanılmaz!',
    },
    {
      number: 4,
      title: 'Antiepileptikler (%30–40!) ASLA Kesilmez — Enzim İndükleyici AED’de TOF Zorunlu, Hemiparezide Sch ✕!',
      content:
        'AVM hastalarının üçte birinden fazlasında nöbet öyküsü vardır → Levetirasetam/Fenitoin/Karbamazepin/Valproat ameliyat sabahı (gerekirse IV!) kesintisiz verilir (perioperatif nöbet ani HT pikiyle AVM’yi patlatır!). Fenitoin/Karbamazepin kullananlarda non-depolarizan kas gevşetici direnci geliştiğinden kantitatif TOF şarttır; eski kanama hemiparezisi varsa Süksinilkolin yasaktır!',
    },
    {
      number: 5,
      title: 'Obstetrik & Nöroaksiyel Karar Kuralı: Rüptüre Olmamış Stabil AVM’de Erken Epidural · Spinal AVM’de MUTLAK ✕!',
      content:
        'Rüptüre olmamış, kitle etkisiz ve eşlik eden spinal AVM’si olmayan gebe hastada doğum sancısı ve 2. evre Valsalva ıkınması şiddetli hipertansif pik yapar → erken ağrısız epidural analjezi + pasif enstrümantal (vakum/forseps) 2. evre çok değerlidir! Buna karşın rüptüre AVM, hematom/KİBAS veya eşlik eden SPİNAL AVM varsa nöroaksiyel anestezi MUTLAK KONTRENDİKEDİR (doğrudan kanama/herniasyon!).',
    },
    {
      number: 6,
      title: 'HHT (Osler-Weber-Rendu) & Pediatrik Galen Veni Taraması: IV Hava Kabarcığı ✕ · Nazal Entübasyon ✕!',
      content:
        'Özellikle çoklu AVM veya aile/epistaksis öyküsü varsa HHT dışlanır: pulmoner AVM’lerde sağdan sola şant nedeniyle TÜM IV hatlarda hava filtresi ve sıfır hava kabarcığı (paradoksal inme/beyin apsesi!) zorunludur; nazal mukozal telenjiektaziler nedeniyle nazal entübasyon ve nazogastrik sonda MUTLAK ✕! Bebek/yenidoğanda Galen Veni Malformasyonunda ise yüksek debili kalp yetmezliği ve PAH yönetilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistolik Kan Basıncı — Aktif AVM vs Yakın Rezeksiyon (NPPB)',
      direction: 'avoid_swing',
      target: 'Aktif AVM: Bazalin %85–100’ü (SKB < 130–140 · Pik ✕!) | Yakın Rezeksiyon/NPPB: Bazalin −%15–20’si (SKB 100–125)',
      rationale: 'HT piki aktif AVM’de rüptür, yakın kapatılmış AVM’de ise otoregülasyonsuz yatakta NPPB ödemi/kanaması yapar.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–40 mmHg',
      rationale: 'Hiperkapni kanama/KİB riskini artırır; agresif hipokapni ise kronik çalma altındaki komşu parankimde iskemi oluşturur.',
    },
    {
      parameter: 'Sıvı Dengesi & Ozmolalite',
      direction: 'stable',
      target: 'İzotonik %0,9 NaCl (%5 Dekstroz & hipo-ozmolar RL ✕) · Övolemi',
      rationale: 'Hipotonik sıvılar NPPB/perinidal ödemi artırır; hipovolemi çalma bölgesinde iskemiyi derinleştirir.',
    },
    {
      parameter: 'Kalp Hızı, Nöbet & Sıcaklık',
      direction: 'stable',
      target: 'HR 60–80/dk · Kesintisiz AED · Sıcaklık 36,0–37,2 °C · Glukoz 110–180 mg/dL',
      rationale: 'Taşikardi, nöbet ve ateş serebral metabolizma ve kan akımı sıçramasıyla rüptür/NPPB riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sodyum Nitroprusid & Yüksek Doz İnhalasyon Ajanları (> 1 MAC Desfluran / Sevofluran)',
        detail: 'Güçlü serebral vazodilatasyonla KİB’i yükseltir ve sağlam damarları dilate ederek AVM çevresindeki çalma (“steal”) iskemisini kötüleştirebilir!',
        alternative: 'IV Nikardipin, Esmolol veya Labetalol + Propofol TIVA',
      },
      {
        agent: 'Yüksek Doz Ketamin, Ergot Türevleri (Obstetride Metilergonovin!) & Kontrolsüz Sempatik Pikler',
        detail: 'Şiddetli hipertansif pik ve epileptik odak uyarımıyla AVM rüptürüne ve nöbete yol açar! (Obstetride uterotonik olarak metilergonovin MUTLAK ✕!)',
        alternative: 'Propofol TIVA + Remifentanil; obstetride yavaş titre Oksitosin / Karbetosin!',
      },
      {
        agent: 'Rüptüre AVM, Kitle Etkisi veya Spinal AVM Varlığında Nöroaksiyel Anestezi & HHT’de Nazal Entübasyon',
        detail: 'Herniasyon/kanama ve HHT mukozal telenjiektazilerinden durdurulamayan epistaksis yapar!',
        alternative: 'Oral video laringoskopi + Propofol TIVA (veya ekstremitede USG periferik sinir bloğu)',
      },
      {
        agent: 'Süksinilkolin (Hemiparezi / Yakın Kanama / KİBAS’ta) & Hipotonik %5 Dekstroz / Büyük Hacimli RL',
        detail: 'Süksinilkolin hiperkalemik arrest ve KİB piki; hipotonik sıvılar beyin ödemi/NPPB artışı yapar.',
        alternative: 'Rokuronyum (kantitatif TOF — sağlam koldan!) ve izotonik %0,9 NaCl',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Fenitoin / Karbamazepin Kullanan AVM Hastasında)',
        detail: 'CYP450 indüksiyonu nedeniyle etki süresi kısalır ve doz gereksinimi artar.',
        alternative: 'Kantitatif TOF monitörizasyonu altında titre Rokuronyum / Sisatrakuryum',
      },
      {
        agent: 'HHT (Osler-Weber-Rendu) + Pulmoner AVM’de IV Enjeksiyonlar & Yüksek PEEP',
        detail: 'Mikroskobik hava kabarcıkları bile pulmoner kapiller filtreyi atlayıp doğrudan beyin arterlerine (inme/apse) gider!',
        alternative: 'Tüm IV hatlarda 0,2 mikron hava filtresi, titiz hava çıkarma ve düşük-orta PEEP',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks + IV Lidokain',
        detail: 'Hemodinamik pikleri sıfırlar, nöbet eşiğini yükseltir, çalma/KİB kontrolü sağlar ve pürüzsüz uyanma sunar.',
      },
      {
        agent: 'IV Nikardipin & Esmolol (Entübasyon / Ekstübasyon & NPPB SKB Kontrolü)',
        detail: 'KİB’i artırmadan saniyeler içinde pürüzsüz, hedefte SKB kontrolü sağlar.',
      },
      {
        agent: 'Rüptüre Olmamış Stabil Gebe AVM’de Erken Ağrısız Epidural Analjezi (Spinal AVM Dışlanmışsa!)',
        detail: 'Doğum ağrısı ve 2. evre Valsalva kaynaklı şiddetli hipertansif pikleri önleyerek AVM rüptüründen korur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antiepileptikler (Levetirasetam, Fenitoin, Karbamazepin, Valproat, Lakozamid)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV!)',
        timing: 'Sabah ve intraoperatif doz zamanında verilir',
        rationale: 'Perioperatif nöbet şiddetli hipertansif pikle AVM rüptürü tetikler.',
      },
      {
        drugClass: 'Deksametazon (Gamma Knife Radyasyon Ödemi İçin Kullanılıyorsa)',
        action: 'stress_dose',
        actionLabel: 'KESME · IV EŞDEĞERİYLE DEVAM + GLUKOZ & IV PPI',
        timing: 'Ameliyat sabahı devam',
        rationale: 'Rebound radyasyon ödemi ve adrenal krizi önler.',
      },
      {
        drugClass: 'Antihipertansifler (Kronik HT veya Post-Rezeksiyon NPPB Kontrolü)',
        action: 'continue',
        actionLabel: 'DEVAM (REBOUND HT PİKİNİ ÖNLE!)',
        timing: 'Oral alınamıyorsa IV Nikardipin/Esmolol ile kesintisiz sürdürülür',
        rationale: 'Rebound HT piki AVM rüptürünün ve NPPB kanamasının başlıca tetikleyicisidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Yakın Rüptüre AVM (< 3–6 Ay) veya Yakın Rezeksiyon / Kısmi Embolizasyon (NPPB / Kararsız Şant Penceresi)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE',
      detail: 'Yüksek yeniden kanama ve NPPB ödemi/kanaması nedeniyle önce nörovasküler stabilizasyon tamamlanır.',
    },
    {
      condition: 'Değerlendirilmemiş HHT Şüphesi (Hipoksemi, Çomak Parmak, Sık Epistaksis — Pulmoner AVM Dışlanmamış)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Kontrastlı EKO (Bubble) / Toraks BT ile Pulmoner AVM Taraması',
      detail: 'Tanınmamış pulmoner AVM perioperatif paradoksal hava embolisi, inme ve masif hemoptizi yapar.',
    },
    {
      condition: 'Stabil Rüptüre Olmamış AVM (ARUBA Takip / Stabil Gamma Knife Latansı) veya Tam Kapanmış (Kür) AVM',
      decision: 'proceed',
      decisionLabel: 'SKB < 130–140, NORMOKAPNİ, VALSALVA YASAĞI & AED DEVAMIYLA DEVAM',
      detail: 'Propofol TIVA, Remifentanil/Esmolol/Nikardipin, TOF ve pürüzsüz ekstübasyonla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'AVM statüsü netleştirilir: rüptüre oldu mu, Spetzler-Martin derecesi, eşlik eden intranidal anevrizma var mı, Gamma Knife/embolizasyon/cerrahi tarihi ve son DSA’da tam kapanma kanıtlandı mı?',
        'Epilepsi öyküsü (AED rejimi), bazal fokal motor/görsel defisitler ve HHT (Osler-Weber-Rendu: tekrarlayan burun kanaması, dudak/dil telenjiektazileri, dispne/hipoksemi!) mutlaka sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin MRG / MRA veya DSA raporu (nidus boyutu, kanama, radyasyon ödemi, eşlik eden intranidal veya spinal AVM!).',
        'Tam kan (HHT kronik demir eksikliği anemisi!), koagülasyon, elektrolitler, eski kuşak AED varsa ilaç düzeyi/KCFT ve HHT şüphesinde SpO₂/akciğer grafisi/kontrastlı EKO.',
      ],
      optimizationAndConsults: [
        'Yüksek riskli AVM, yakın rezeksiyon/embolizasyon veya gebe AVM hastasında Nöroşirürji + (gebelikte) Kadın Doğum ile doğum/anestezi ve hedef SKB aralığı önceden yazılı kararlaştırılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks (N₂O, yüksek volatil ve yüksek Ketamin ✕!) en kontrollü seçenektir. Stabil rüptüre olmamış gebede (spinal AVM yoksa!) erken ağrısız epidural Valsalva HT pikini önler.',
      ],
      monitoringAndAccess: [
        'Aktif/yüksek riskli AVM veya yakın rezeksiyonda (NPPB!) indüksiyon ÖNCESİ İnvaziv Arter Hattı (anlık SKB kontrolü!), 5-derivasyon EKG, sağlam koldan kantitatif TOF (AED direnci!) ve HHT/pulmoner AVM varsa tüm IV hatlarda 0,2 mikron hava filtresi!',
      ],
      airwayManagement: [
        'Laringoskopi HT pikini sıfırlayan derin Remifentanil/Esmolol/IV Lidokain destekli video laringoskopi; HHT varsa nazal entübasyon ve nazogastrik sonda MUTLAK ✕ (oral yol)!',
      ],
      inductionAndMaintenance: [
        'Aktif AVM’de SKB < 130–140 (yakın rezeksiyon/NPPB’de bazalin %15–20 altı: 100–125 mmHg!) Nikardipin/Esmolol ile pürüzsüz sürdürülür; Nitroprusid kullanılmaz; güçlü ikili PONV profilaksisi (kusma/Valsalva ✕!) uygulanır.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg), baş 15–30° yukarı + nötr boyun, düşük-orta PEEP (≤ 5–8), yalnızca izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕!), normotermi ve glukoz 110–180 mg/dL.',
      ],
      emergenceAndExtubation: [
        'Tamamen öksürüksüz, hipertansif piksiz ekstübasyon (IV Lidokain / düşük doz Remifentanil + Esmolol + Sugammadeks ile TOF > 0,9!) ve uyanır uyanmaz fokal nörolojik muayene.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek riskli aktif AVM, yakın rezeksiyon (NPPB penceresi!) veya intranidal anevrizmada 24 saat Nöro-YBÜ/HDU izlemi: sürekli SKB kontrolü (hipertansif pik ✕!), saatlik GKS/pupil/motor muayene ve nöbet takibi.',
      ],
      analgesiaStrategy: [
        'Parasetamol + dikkatli titre kısa etkili opioid + uygun yüzeyel infiltrasyon (NSAİİ’ler kanama riski nedeniyle ✕; ağrı kaynaklı HT piki kesinlikle önlenir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antiepileptikler, kronik antihipertansifler ve radyasyon ödemi steroidi kesintisiz sürdürülür; post-op ani şiddetli baş ağrısı, kusma, nöbet veya uyanma gecikmesinde acil Beyin BT (AVM rüptürü veya NPPB!) çekilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'avm-obstetric-and-hht-guide',
      title: 'İki Özel Klinik Senaryo: Gebelikte Serebral AVM vs HHT (Osler-Weber-Rendu) & Galen Veni',
      badge: 'Obstetrik & HHT',
      tone: 'indigo',
      items: [
        'Gebelik & Doğum Yönetimi (Chestnut’s): Rüptüre olmamış stabil AVM tek başına sezaryen zorunluluğu değildir — ancak 2. evre ıkınma (Valsalva) HT piki tehlikelidir → spinal AVM dışlanmışsa ERKEN AĞRISIZ EPİDURAL ANALJEZİ + pasif enstrümantal (vakum/forseps) doğum! Obstetrik uterotonik olarak METİLERGONOVİN (ergot HT piki!) MUTLAK ✕ → yavaş titre Oksitosin/Karbetosin!',
        'HHT (Osler-Weber-Rendu Sendromu): Çoklu beyin AVM’si veya epistaksis/telenjiektazi varsa (1) Pulmoner AVM → sağdan sola şant (tüm IV hatlarda hava filtresi & sıfır hava kabarcığı!), (2) Nazal mukozal telenjiektazi → nazal ETT/NG MUTLAK ✕, (3) Hepatik AVM → yüksek debili kalp yetmezliği!',
        'Pediatrik Galen Veni Malformasyonu (VGAM · ORPHA:1053): Yenidoğan/bebekte masif intrakraniyal şant → ağır yüksek debili KKY, pulmoner hipertansiyon ve serebral çalma (pediatrik kardiyoloji + nöroradyoloji eşliğinde aşamalı embolizasyon!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut AVM Rüptürü, Normal Perfusion Pressure Breakthrough (NPPB) veya Status Epileptikus',
    subtitle: 'Ani KİBAS / Anizokori, Post-Rezeksiyon Beyin Ödemi veya Nöbette İlk 60 Saniye',
    triggers: [
      'Entübasyon/ekstübasyon HT piki (SKB > 160), öksürük/Valsalva veya obstetrik metilergonovin (AVM rüptürü!)',
      'Yakın AVM rezeksiyonu/embolizasyonu sonrası normal-yüksek tansiyonda NPPB ödemi/kanaması',
      'Antiepileptik atlanması veya hiponatremi (status epileptikus → ikincil HT piki ve rüptür!)',
    ],
    recognition: [
      'AVM RÜPTÜRÜ / NPPB: Ani şiddetli baş ağrısı, fışkırır kusma, beklenmedik uyanmama, yeni anizokori, Cushing yanıtı veya fokal hemiparezi!',
      'STATUS EPİLEPTİKUS: Fokal/jeneralize tonik-klonik nöbet veya uzamış post-iktal uyanmama!',
    ],
    immediateSteps: [
      '1. KAN BASINCINI HEMEN KONTROL ET (RÜPTÜR / NPPB): Cerrahiyi durdur, başı 30° YUKARI ve boynu tam nötr yap, FiO₂ 1,0 ver; IV Nikardipin/Esmolol ile pürüzsüz SKB 120–135 mmHg’ye (NPPB’de 100–120 mmHg’ye!) indir (Nitroprusid ✕!) ve Propofol bolusuyla serebral metabolizmayı düşür!',
      '2. OSMOTERAPİ & ACİL GÖRÜNTÜLEME: Anizokori/herniasyon varsa geçici PaCO₂ 28–32 + IV %3 Hipertonik Salin (3–5 mL/kg) veya Mannitol (0,5–1 g/kg) ver; ACİL BEYİN BT ve ACİL BEYİN CERRAHİSİ aktive et!',
      '3. NÖBET / STATUS EPİLEPTİKUS İSE: Hemen IV Midazolam (2–5 mg) veya Propofol bolusuyla nöbeti durdur (HT pikini kes!), ardından IV Levetirasetam yükleme (40–60 mg/kg, maks 3000–4500 mg) yap ve acil Beyin BT ile kanama dışla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypertension',
    portalEmergencyLabel: 'Perioperatif Hipertansif Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'AVM durumu netleştirildi (rüptüre olmamış/ARUBA vs Gamma Knife 2–3 yıl latans vs yakın rezeksiyon/NPPB vs tam obliterasyon!)',
    'Aktif AVM’de SKB < 130–140 (yakın rezeksiyon/NPPB’de bazalin −%15–20’si: 100–125!), Nitroprusid/yüksek Ketamin/metilergonovin kesinlikle dışlandı',
    'Antiepileptikler (%30–40 epilepsi!) sabah kesilmeden verildi; enzim indükleyici AED’de kantitatif TOF ve eski hemiparezide Süksinilkolin yasağı uygulandı',
    'HHT (Osler-Weber-Rendu) tarandı (pulmoner AVM’de IV hava filtresi & sıfır kabarcık, nazal ETT/NG ✕!); spinal AVM/rüptüre AVM’de nöroaksiyel dışlandı',
    'Propofol TIVA, kesin normokapni (PaCO₂ 35–40), izotonik %0,9 NaCl, güçlü PONV koruması ve öksürüksüz/HT piksiz ekstübasyon sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Subaraknoid Kanama — aSAH (Anevrizma Rüptürü, TMP & Vazospazm Farkı)',
      href: '#arac=comorbidities&sub=subarachnoid-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Moyamoya Hastalığı ve Sendromu (Çift Yönlü CO₂/Steal & Post-Bypass)',
      href: '#arac=comorbidities&sub=moyamoya-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (AVM Rüptürü Kanama Yönetimi)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Tümörler (KİBAS, Antiepileptik TOF Direnci & Herniasyon)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon — PAH (Galen Veni & Yüksek Debili KKY)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Venöz Hava Embolisi — VAE Acil Protokolü (HHT Pulmoner AVM Paradoksal Emboli)',
      href: '#arac=emergencies&sub=vae',
      badge: 'Acil Kriz',
    },
    {
      label: 'Nikardipin Protokolü (AVM & NPPB Pürüzsüz SKB Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Entübasyon & Ekstübasyon HT Piki Baskılama)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (KİB & Nöbet Korumalı TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum & Hipertonik Salin Protokolü (Osmoterapi & İzotonik %0,9 NaCl)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Derdeyn CP, Zipfel GJ, Albuquerque FC, et al. Management of Brain Arteriovenous Malformations: A Scientific Statement for Healthcare Professionals From the AHA/ASA. Stroke. 2017;48(8):e200-e224 & Mohr JP, et al. (ARUBA Trial). Lancet Neurol. 2020.',
      type: 'guideline',
      note: 'Rüptüre olmamış AVM’de konservatif izlem (ARUBA), Gamma Knife 2–3 yıllık latans riski, intranidal anevrizma ve NPPB fizyolojisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Cerebral Arteriovenous Malformations & HHT (Osler-Weber-Rendu).',
      type: 'textbook',
      note: 'Kronik serebral çalma (steal), Normal Perfusion Pressure Breakthrough (NPPB), Nitroprusid yasağı, normokapni ve HHT pulmoner/nazal önlemleri.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Brain arteriovenous malformation, nidus type (ORPHA:46724) & Chestnut DH, et al. Chestnut’s Obstetric Anesthesia (6th Ed.) — Cerebral AVM in Pregnancy.',
      type: 'orphan',
      note: 'ORPHA:46724 klinik profili, gebelikte erken ağrısız epidural analjezi, metilergonovin yasağı ve spinal AVM dışlaması.',
    },
  ],
};
