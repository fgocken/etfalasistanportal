import { ComorbidityDefinition } from '../../types/comorbidities';

export const bronchiectasis: ComorbidityDefinition = {
  id: 'bronchiectasis',
  name: 'Bronşektazi (Non-CF & Destrüktif Havayolu Hastalığı)',
  englishName:
    'Bronchiectasis (ERS 2025) — Airway Clearance Timing, Lung Isolation (DLT / Blocker), Massive Hemoptysis & Kartagener/PCD Considerations',
  shortCode: 'Bronşektazi',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  aliases: [
    'Bronşektazi',
    'Bronchiectasis',
    'Non-CF Bronşektazi',
    'Masif Hemoptizi',
    'Massive Hemoptysis',
    'Bronşiyal Arter Embolizasyonu',
    'BAE',
    'Çift Lümenli Tüp',
    'DLT',
    'Bronşiyal Bloker',
    'Kartagener',
    'Kartagener Sendromu',
    'Primer Siliyer Diskinezi',
    'PCD',
    'Situs İnversus',
    'Pseudomonas',
    'ABPA',
    'ERS 2025',
  ],
  tags: [
    { label: 'ERS 2025 · Sabah Fizyoterapi/Drenaj Sonrası (Geç Sabah/Öğle Vakası!)', tone: 'amber' },
    { label: 'Masif Hemoptizi = Asfiksi Riski! (Kanayan Akciğer AŞAĞI + Akciğer İzolasyonu)', tone: 'rose' },
    { label: 'Geniş ETT (≥ 8,0 mm) / DLT · Antikolinerjik Kurutma & N₂O ❌', tone: 'indigo' },
    { label: 'Pseudomonas / Azitromisin (QTc) / İnhale Aminoglikozid (NMB↑) · Kartagener!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ERS Adult Bronchiectasis Guideline 2025 · BTS Bronchiectasis · Massive Hemoptysis Consensus · Stoelting’s 8. Baskı · Miller’s 9. Baskı',
  summary:
    'Bronşektazi, bronş ve bronşiyol duvarlarının kalıcı, geri dönüşsüz dilatasyonu ve destrüksiyonu ile karakterize; bozulmuş mukosiliyer klirens, **bol pürülan balgam birikimi**, kronik bakteriyel kolonizasyon (özellikle ***Pseudomonas aeruginosa***, *H. influenzae*, *S. aureus*, NTM) ve hipertrofik sistemik **bronşiyal arterlerden kaynaklanan masif hemoptizi** ile seyreden kronik supüratif bir havayolu hastalığıdır (**ERS 2025 “Kısır Girdap / Vicious Vortex”** modeli). Perioperatif anestezide 5 benzersiz zorluk öne çıkar: (1) ameliyatın **sabah göğüs fizyoterapisi ve postüral drenaj sonrası (geç sabah/öğle)** planlanması, (2) akut alevlenmede kültür kılavuzlu antibiyotikle optimizasyon, (3) **sekresyonları koyulaştırıp mukus tıkacı yapan rutin antikolinerjiklerden kaçınma** + sıcak/nemli gaz + geniş lümenli ETT (`≥ 8,0 mm`, bronkoskopi/aspirasyon geçişi için!) veya lobektomi/hemoptizide **akciğer izolasyonu (DLT / bronşiyal bloker)**, (4) **etkili post-op öksürük** için rejyonal/torasik epidural analjezi ve (5) **masif hemoptizi krizinde kanayan akciğeri aşağı alarak sağlıklı akciğeri boğulmaktan kurtarmaktır**!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — BRONŞEKTAZİDE ASLA YAPMA',
    message:
      '1) MASİF HEMOPTİZİDE HASTA KAN KAYBINDAN DEĞİL, SAĞLIKLI AKCİĞERİN KANLA BOĞULMASINDAN (ASFİKSİ — ÖLÜ BOŞLUK YALNIZCA ~150 mL!) ÖLÜR: HEMEN KANAYAN AKCİĞERİ AŞAĞI (LATERAL DEKÜBİT) AL, SAĞLIKLI AKCİĞERİ İZOLE ET! 2) RUTİN ANTİKOLİNERJİK (ATROPİN / GLİKOPİROLAT) İLE SEKRESYON KURUTMAYA ÇALIŞMA — KOYU PÜRÜLAN BALGAMI BETONLAŞTIRIP MUKUS TIKACI VE LOBER ATELEKTAZİ YAPAR! 3) BOL SEKRESYONLU / HEMOPTİZİLİ HASTADA LMA (SAD) KULLANMA (DERİN ASPİRASYON VE SAĞLIKLI AKCİĞER KORUMASI SAĞLAMAZ) — GENİŞ ETT (≥ 8,0 mm) VEYA DLT/BLOKER SEÇ! 4) KİSTİK BRONŞEKTAZİDE N₂O KULLANMA! 5) KARTAGENER SENDROMUNDA (SİTUS İNVERSUS TOTALİS!) DLT / BRONŞ ANATOMİSİ, EKG VE DEFİBRİLATÖR PEDLERİ TERSİNE DÖNER!',
  },
  cockpitHighlights: [
    {
      label: 'Vaka Zamanlaması (Altın Kural)',
      value: 'GEÇ SABAH / ÖĞLE VAKASI',
      detail: 'İlk vaka (07:30) ALMA! Gece biriken pürülan balgamın sabah fizyoterapi/postüral drenajla boşaltılmasına izin ver.',
      tone: 'amber',
    },
    {
      label: 'Havayolu & Akciğer İzolasyonu',
      value: 'Rejyonal > Geniş ETT (≥ 8,0) / DLT',
      detail: 'Geniş ETT kalın bronkoskop + pıhtı/balgam aspirasyonuna izin verir; lobektomi/hemoptizide DLT veya bronşiyal bloker!',
      tone: 'indigo',
    },
    {
      label: 'Masif Hemoptizi (%90 Bronşiyal Arter)',
      value: 'KANAYAN TARAF AŞAĞI · TXA · BAE',
      detail: 'Asfiksi ölümcüldür! Kanayan akciğer aşağı lateral dekübit + nebül/IV TXA + izolasyon + acil Bronşiyal Arter Embolizasyonu!',
      tone: 'rose',
    },
    {
      label: 'İlaç & Mikrobiyoloji Tuzakları',
      value: 'Azitromisin (QTc) · İnh. Tobra (NMB↑)',
      detail: 'Pseudomonas kültürü gör; inhale aminoglikozid/kolistin NMB’yi uzatır (TOF/Sugammadeks!); antikolinerjik kurutma ❌!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ERS 2025 “Kısır Girdap (Vicious Vortex)” Modeli: Yapısal bronş destrüksiyonu + bozulmuş mukosiliyer klirens + kronik nötrofilik inflamasyon + kalıcı bakteriyel enfeksiyon (**Pseudomonas aeruginosa**, *H. influenzae*, NTM) birbirini sürekli besler. Büyük, kıvrıntılı ve sertleşmiş bronş duvarları normal öksürükle temizlenemeyen **yoğun pürülan sekresyon havuzları** (günde 30–100+ mL) oluşturur.',
    'Bronşiyal Arter Hipertrofisi & Masif Hemoptizi (%90 Sistemik Basınç!): Kronik inflamasyon yüksek basınçlı sistemik **bronşiyal arterlerde** anjiyogenez, dilatasyon ve bronşiyal-pulmoner şantlar geliştirir. Bu kırılgan damarların erozyonu, düşük basınçlı pulmoner arter kanamasından çok daha hızlı ve ölümcül **masif hemoptiziye** yol açar; solunum yollarının anatomik ölü boşluğu yalnızca **~150 mL** olduğundan küçük hacimli bir kanama dahi **boğulma (asfiksi)** yapar!',
    'Gaz Değişimi, Mukus Tıkaçları & Sekonder Sistemik Komplikasyonlar: Obstrüktif + restriktif karma defekt, kronik V/Q uyumsuzluğu, intraoperatif **kontralateral sağlıklı akciğerin pürülan sekresyonla kirlenmesi (soiling)** ve mukus tıkacına bağlı ani lober atelektazi/hipoksemi sık görülür. İleri yaygın bronşektazide **Grup 3 Pulmoner HT / kor pulmonale** ve kronik inflamasyona bağlı **sekonder AA amiloidoz** (nefrotik proteinüri / KBY / kardiyak tutulum) gelişebilir!',
    'Altta Yatan Etiyoloji Anesteziyi Değiştirir: **Post-enfeksiyöz** (tüberküloz, ağır çocukluk pnömonisi — en sık), **Primer Siliyer Diskinezi (PCD) / Kartagener Sendromu** (`Situs inversus totalis`!), **ABPA** (ağır astım + eozinofili + sistemik steroid/HPA supresyonu), **CVID / İmmün yetmezlik**, **Romatoid Artrit** (servikal atlantoaksiyel instabilite!) ve **KOAH-Bronşektazi Overlap**.',
  ],
  severityClassification: {
    title: 'Bronşektazi Klinik Fenotip & Perioperatif Risk Katmanlaması (ERS 2025)',
    rows: [
      {
        stage: 'Hafif / Lokalize Stabil Bronşektazi (Az Balgam · P. aeruginosa Negatif)',
        criteria: 'Tek lob/segment tutulumu, minimal/mukoid günlük balgam, normal `FEV₁`, son 1 yılda 0–1 alevlenme, hemoptizi yok',
        anestheticImplication:
          'Elektif cerrahiler standart pulmoner önlemlerle güvenle yapılır: sabah havayolu temizliği (ACT), nemlendirilmiş gaz, yeterli hidrasyon, rejyonal/multimodal analjezi.',
      },
      {
        stage: 'Orta–Ağır Yaygın Supüratif Bronşektazi (Bol Pürülan Balgam · P. aeruginosa / NTM)',
        criteria: 'Çoklu lob tutulumu, günlük bol pürülan balgam (> 30 mL/gün), sık alevlenmeler, kronik makrolid / inhale antibiyotik, obstrüktif SFT (`FEV₁ < %50–70`)',
        anestheticImplication:
          '**Yüksek post-op pnömoni & mukus tıkacı riski!** **Geç sabah/öğle vakası**, kültür-uyumlu antibiyotik, **geniş ETT (≥ 8,0 mm)** + fiberoptik bronkoskop odada hazır, **antikolinerjik kurutma ❌**, **torasik epidural / rejyonal**, erken post-op göğüs fizyoterapisi!',
      },
      {
        stage: 'Cerrahi Rezeksiyon (Bronşektazi Lobektomisi) veya Aktif Hemoptizi / Akut Alevlenme',
        criteria: 'Lokalize refrakter hemoptizi / supürasyon için lobektomi VEYA artan ateş, pürülan balgam, yeni infiltrat',
        anestheticImplication:
          'Akut alevlenmede **elektif non-torasik cerrahiyi ertele** (7–14 gün hedefe yönelik antibiyotik + ACT!). Lobektomide **mutlak akciğer izolasyonu (DLT / bronşiyal bloker)** ile sağlıklı akciğeri pürülan sekresyon/kandan koru + **TEA + YBÜ**!',
      },
      {
        stage: 'İleri Evre + Komplikasyonlu Bronşektazi (Grup 3 PH / Kor Pulmonale / Kartagener / Amiloidoz)',
        criteria: 'Kronik hipoksemi/hiperkapni, sağ kalp yetmezliği, `Situs inversus` (Kartagener) veya AA amiloidoz (KBY/proteinüri)',
        anestheticImplication:
          'Multidisipliner hazırlık: Grup 3 PH kuralları (`SpO₂ %88–92` kronik hiperkapnide), böbrek koruma (amiloidoz), Kartagener’de **ayna-görüntü DLT/EKG/ped yerleşimi** ve post-op YBÜ/NIV!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Elektif Vakayı “Geç Sabah / Öğle”ye Planla — Sabah Göğüs Fizyoterapisi & Postüral Drenaj Şart!',
      content:
        'Bronşektazide gece boyunca biriken yoğun pürülan sekresyonlar sabah ilk vakada (07:30) entübasyon ve pozisyon değişikliğiyle bronşları anında tıkar! **ERS 2025 güçlü önerisi:** Hasta ameliyat sabahı **havayolu temizleme tekniklerini (ACT: aktif solunum döngüsü, oskilatuar PEP, postüral drenaj)** + bronkodilatör/hipertonik salin inhalasyonunu tamamlayıp akciğerini boşalttıktan sonra ameliyata alınır.',
    },
    {
      number: 2,
      title: 'Akut Alevlenmede Elektif Cerrahiyi Ertele — Önce Kültür Kılavuzlu Antibiyotikle Balgamı Bazale İndir!',
      content:
        'Balgam hacmi veya pürülansında artış, ateş, yeni hemoptizi veya dispne artışı varsa elektif cerrahi ertelenir. **ERS 2025:** Önceki balgam kültürüne (özellikle ***Pseudomonas aeruginosa***!) göre **7–14 gün hedefe yönelik antibiyotik** + yoğun fizyoterapi ile balgam miktarı ve inflamasyon bazale çekilir.',
    },
    {
      number: 3,
      title: 'Rejyonal Anestezide Öksürüğü Koru — Genel Anestezide Geniş ETT (≥ 8,0 mm) veya Akciğer İzolasyonu (DLT/Bloker)!',
      content:
        'Rejyonal anestezi (periferik blok, spinal/epidural) mukosiliyer klirensi ve öksürüğü koruduğu için 1. tercihtir. Genel anestezi şartsa bol sekresyonlu hastada **LMA kullanma** → erişkinde **≥ 8,0 mm geniş ETT** (kalın aspirasyon kateteri ve fiberoptik bronkoskop geçişi için!) seç. **Bronşektazi lobektomisi, unilateral bol pürülan sekresyon veya hemoptizide** sağlıklı akciğeri kirlenmeden korumak için **DLT veya Bronşiyal Bloker** şarttır!',
    },
    {
      number: 4,
      title: 'Sekresyonu Kurutma — Antikolinerjiklerden (Atropin/Glikopirolat) & N₂O’dan Kaçın; Nemli Gaz + Hidrasyon Sağla!',
      content:
        'Antikolinerjiklerle sekresyonu kurutmaya çalışmak bronşektazide **büyük hatadır**: balgamı yapışkan tıkaçlara dönüştürüp ani lober atelektazi ve `Ppeak` fırlamasına yol açar! **Aktif ısıtmalı nemlendirici / HMEF**, yeterli IV hidrasyon, **Sevofluran** (veya Propofol TIVA) ve nazik derin bronkoskopik/kateter aspirasyonu uygula. Kistik bronşektazide **N₂O’yu kesinlikle dışla**!',
    },
    {
      number: 5,
      title: 'İlaç Etkileşimlerini Yakala: Kronik Azitromisin (QTc!) & İnhale Aminoglikozid / Kolistin (NMB Potansiyasyonu!)',
      content:
        'ERS 2025’te sık alevlenen bronşektazide **uzun dönem makrolid (Azitromisin)** ve *P. aeruginosa*’da **uzun dönem inhale antibiyotik (Tobramisin, Gentamisin, Kolistin)** güçlü öneridir! Ameliyat öncesi **Azitromisin için EKG’de QTc** ölç; **inhale/IV aminoglikozid veya kolistin** alanlarda nöromusküler blokaj süresi uzayabileceğinden **kantitatif `TOFR ≥ 0,95` + Sugammadeks** zorunludur!',
    },
    {
      number: 6,
      title: 'Post-Op Ağrısız Öksürük = Hayatta Kalma! Torasik Epidural / Paravertebral + Erken Fizyoterapi!',
      content:
        'Bronşektazi hastasında postoperatif ağır ağrı veya derin opioid sedasyonu öksürüğü bastırdığında saatler içinde yaygın mukus tıkacı, pnömoni ve solunum yetmezliği gelişir! Torasik/üst batın cerrahisinde **TEA / Paravertebral / ESP bloğu** + multimodal non-opioid analjezi ve post-op **1. günden itibaren yoğun göğüs fizyoterapisi** zorunludur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Rutin Antisiyalogog / Antikolinerjik Kurutma (Atropin, Glikopirolat, Skopolamin)',
        detail:
          'Bol ve visköz bronşektazi sekresyonlarını koyulaştırarak çıkarılamaz **mukus tıkaçlarına**, lober atelektaziye ve post-op pnömoniye yol açar.',
        alternative: 'Aktif nemlendirilmiş sıcak solunum gazı + yeterli IV hidrasyon + pre-op fizyoterapi + derin nazik aspirasyon',
      },
      {
        agent: 'Bol Sekresyonlu veya Hemoptizili Hastada Supraglottik Havayolu (LMA / SAD)',
        detail:
          'Alt solunum yolunu sekresyon taşmasından ve kandan izole edemez; etkin bronkoskopik tuvalete izin vermez ve laringospazm riskini artırır.',
        alternative: 'Geniş iç çaplı kaflı ETT (≥ 8,0 mm) · Unilateral hastalık/hemoptizide DLT veya Bronşiyal Bloker',
      },
      {
        agent: 'Azot Protoksit (N₂O — Kistik / Büllöz Bronşektazi) & Desfluran',
        detail:
          'N₂O kistik boşluklara/büllere difüze olarak rüptür/pnömotoraks yapar ve yüksek FiO₂ ihtiyacını kısıtlar; Desfluran aşırı reaktif enfekte havayolunda öksürük/bronkospazm tetikler.',
        alternative: 'O₂ / Hava karışımı + Sevofluran veya Propofol TIVA',
      },
      {
        agent: 'Ağır Post-Op Opioid Sedasyonu & Öksürük Bastırıcılar (Kodein / Bazal PCA)',
        detail:
          'Öksürük refleksini ve mukosiliyer klirensi felç ederek hızlı sekresyon retansiyonu, atelektazi ve ağır nozokomiyal pnömoni geliştirir.',
        alternative: 'Torasik epidural / paravertebral / ESP blok + Parasetamol + NSAİİ (böbrek/amiloidoz yoksa!)',
      },
    ],
    caution: [
      {
        agent: 'İnhale / Sistemik Aminoglikozidler (Tobramisin, Amikasin) & Kolistin (Polimiksin E)',
        detail:
          'Presinaptik asetilkolin salınımını azaltarak **non-depolarizan NMB etkisini potansiyelize eder ve uzatır**; ayrıca nefrotoksiktir! Kantitatif **TOF (`TOFR ≥ 0,95`) + Sugammadeks** ile tam derlenme doğrulanmalıdır.',
      },
      {
        agent: 'Uzun Dönem Makrolidler (Azitromisin — ERS 2025) & Florokinolonlar',
        detail:
          '**QTc uzaması** ve Torsades de Pointes riski taşır → pre-op 12-derivasyon EKG’de QTc kontrol et ve ek QT uzatan ajanlardan (Ondansetron/Droperidol/Haloperidol) kaçın!',
      },
      {
        agent: 'Rifampisin (NTM / MAC Tedavisi Alan Bronşektazide!)',
        detail:
          'Çok güçlü **CYP450 indükleyicisidir** — Midazolam, Fentanil, Alfentanil, Varfarin ve kortikosteroidlerin metabolizmasını hızlandırıp etkisini azaltır!',
      },
      {
        agent: 'NSAİİ’ler & Kontrast Maddeler (Sekonder AA Amiloidoz veya Aktif Hemoptizi Varsa!)',
        detail:
          'İleri bronşektazide AA amiloidoza bağlı renal tutulum (proteinüri/KBH) veya aktif hemoptizide trombosit disfonksiyonu açısından NSAİİ’lerden kaçınılır.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Torasik Epidural (TEA) / Paravertebral / ESP Blokları',
        detail:
          'Etkili post-op öksürük ve göğüs fizyoterapisini ağrısız kılarak sekresyon retansiyonunu ve pnömoniyi en iyi önleyen stratejidir.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Roküronyum + Sugammadeks (`TOFR ≥ 0,95`)',
        detail:
          'Hava yolu iritasyonu yapmaz, hızlı derlenme ve aminoglikozid/kolistin etkileşimine karşı güvenilir tam NMB geri dönüşü sağlar.',
      },
      {
        agent: 'Traneksamik Asit (TXA — IV 1 g / Nebülize 500 mg) [Aktif Hemoptizide!]',
        detail:
          'Bronşektazi hemoptizisinde kanama hacmini azaltan ve definitif embolizasyona (BAE) köprü sağlayan güvenli antifibrinolitik.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Bronkodilatörler, Mukoaktif Ajanlar (Hipertonik Salin / Karbosistein) & İnhale Antibiyotikler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI FİZYOTERAPİ İLE BİRLİKTE DEVAM',
        timing: 'Sabah ACT (havayolu temizliği) seansında bronkodilatör + hipertonik salin alınır; inhale antibiyotikler (Tobramisin/Kolistin) rutin saatinde devam eder (NMB uzamasına dikkat!).',
        rationale:
          'ERS 2025: Havayolu temizliği ve antimikrobiyal baskılamanın sürdürülmesi akut perioperatif alevlenmeyi önler.',
      },
      {
        drugClass: 'Uzun Dönem Oral Makrolid (Azitromisin — Haftada 3 Gün) / NTM Tedavisi',
        action: 'continue',
        actionLabel: 'DEVAM ET · QTc & CYP450 ETKİLEŞİMİNİ KONTROL ET',
        timing: 'Rutin programda sürdürülür; Azitromisinde pre-op QTc, Rifampisinde CYP450 indüksiyonu değerlendirilir.',
        rationale:
          'İmmünomodülatör ve anti-inflamatuar etkiyle alevlenmeleri azaltır.',
      },
      {
        drugClass: 'ABPA veya Eşlik Eden Astım/KOAH İçin Sistemik Steroidler (OCS)',
        action: 'stress_dose',
        actionLabel: 'DEVAM ET + KRONİK OCS VARSA HPA STRES DOZU',
        timing: '≥ 5 mg/gün prednizolon > 3–4 hafta kullanımı varsa majör cerrahide IV Hidrokortizon eklenir.',
        rationale:
          'Not: ERS 2025, astım/KOAH/ABPA eşlik etmeyen saf bronşektazide rutin inhale steroid (ICS) önermez; ancak ABPA’lı hastalar sık OCS alır!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Bronşektazi Alevlenmesi (Artan Pürülan Balgam, Ateş, Yeni İnfiltrat veya Yeni Başlangıçlı/Artan Hemoptizi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KÜLTÜR KILAVUZLU ANTİBİYOTİK + ACT!',
      detail:
        'ERS 2025 uyarınca balgam kültürü (P. aeruginosa/NTM) alınıp **7–14 gün hedefe yönelik antibiyotik** + yoğun göğüs fizyoterapisiyle sekresyonlar bazale dönene dek elektif cerrahi ertelenir.',
    },
    {
      condition: 'Stabil Bronşektazi (Bazal Balgam Hacmi, Ateş Yok, Akut Hemoptizi Yok)',
      decision: 'proceed',
      decisionLabel: 'GEÇ SABAH / ÖĞLE VAKASI OLARAK İLERLENEBİLİR',
      detail:
        'Ameliyat sabahı eksiksiz havayolu temizliği (ACT), kültür-uyumlu cerrahi profilaksi, geniş ETT/rejyonal ve erken post-op fizyoterapi ile güvenle yapılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Günlük **balgam hacmi ve rengi** (bazal vs artış?), son alevlenme tarihi, **hemoptizi öyküsü** (miktar, hangi taraf — BT lokalizasyonu!), efor kapasitesi ve altta yatan etyoloji (**Kartagener / PCD**, ABPA, RA, immün yetmezlik, KOAH overlap) sorgulanır.',
        'Akciğer oskültasyonu (bazal kaba raller, ronküs, wheezing), çomak parmak, siyanoz ve sağ kalp yetmezliği (Grup 3 PH) bulguları muayene edilir.',
      ],
      diagnosticsAndLabs: [
        '**Son Balgam Mikrobiyolojisi & Direnç Profili:** Özellikle ***Pseudomonas aeruginosa***, MRSA ve **NTM** kolonizasyonu cerrahi profilaksi/perioperatif antibiyotik seçimini ve izolasyon önlemlerini belirler!',
        '**Toraks YRBT (HRCT) İncelemesi:** Tutulan loblar (tek taraflı vs yaygın bilateral — **kanama/soiling lokalizasyonu!**), kistik büller ve **Kartagener’de situs inversus** teyidi!',
        '**12-Derivasyon EKG (QTc — Azitromisin!), Tam Kan/Biyokimya/İdrar (AA Amiloidoz proteinüri & KBY!), SFT ve İleri Olguda AKG + EKO (Grup 3 PH).**',
      ],
      optimizationAndConsults: [
        'Vakayı listenin **geç sabah / öğle** sırasına koy; sabah **göğüs fizyoterapisi / postüral drenaj / bronkodilatör** seansının tamamlanmasını sağla.',
        'Torasik rezeksiyon (lobektomi) veya hemoptizi öyküsü varsa kan ürünleri (çapraz karşılaştırma), **fiberoptik bronkoskop**, **DLT / bronşiyal bloker** ve **girişimsel radyoloji (BAE)** erişimi önceden doğrulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih (Uygun Cerrahide):** Rejyonal anestezi (periferik sinir bloğu, spinal/epidural — öksürüğü ve sekresyon temizliğini korur!).',
        '**Genel Anestezide:** **Sevofluran** (veya Propofol TIVA), **N₂O & Desfluran ❌**, **antikolinerjik kurutma ❌**. Torasik/üst batın vakasında **TEA / Paravertebral blok** ekle!',
      ],
      airwayManagement: [
        'Non-torasik genel anestezide: **Geniş iç çaplı kaflı ETT (≥ 8,0 mm)** seç (kalın aspirasyon kateteri ve fiberoptik bronkoskop rahat geçsin!); **bol sekresyonlu hastada LMA kullanma!**',
        'Lobektomi / unilateral yoğun supürasyon / aktif hemoptizide: **Sol DLT** veya **Geniş ETT (8,0–8,5 mm) + Bronşiyal Bloker** ile sağlıklı akciğeri izole et ve **fiberoptik bronkoskopla** yerleşimi + bronş tuvaletini doğrula! (*Kartagener’de bronş anatomisinin ayna görüntüsü olduğunu unutma!*)',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu (`VT 6–8 mL/kg PBW`, PEEP 5–8, `Pplato < 28–30`), obstrüktif bileşen varsa uzun ekspiryum (`I:E 1:2,5–1:3`) ve **aktif ısıtılmış nemlendirilmiş gaz**! Ani `Ppeak ↑` veya `SpO₂ ↓` gelişirse ilk olarak **mukus tıkacı** düşün → kapalı/fiberoptik aspirasyon yap!',
        'Sıvı: **Yeterli IV hidrasyon** (dehidratasyon sekresyonları koyulaştırır!), ancak kor pulmonale/lobektomi varsa aşırı yükten kaçın.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon öncesi derin düzlemde **kapsamlı nazik endotrakeal / bronkoskopik sekresyon temizliği** yap (hafif düzlemde kör aspirasyon laringospazm/bronkospazm yapar!).',
        '**Kantitatif `TOFR ≥ 0,95` (Sugammadeks!)** — özellikle inhale aminoglikozid/kolistin alanlarda zorunlu! Hasta **%100 uyanık, ağrısız ve güçlü öksürebilirken** baş 30–45° yukarıda ekstübe et.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Erken **göğüs fizyoterapisi (ACT), insentif spirometri, erken mobilizasyon** ve **nemlendirilmiş kontrollü O₂** (kronik hiperkapni/KOAH overlap varsa hedef `SpO₂ %88–92`!). Lobektomi veya ileri yaygın hastalıkta **YBÜ / HDU** izlemi.',
      ],
      analgesiaStrategy: [
        'Ağrısız öksürük için **TEA / Paravertebral / ESP blok** + saatli **Parasetamol**; ağır opioid sedasyonundan ve öksürük baskılayıcılardan kesinlikle kaçın!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik bronkodilatörler, mukoaktif ajanlar ve kültür-kılavuzlu antibiyotikler PACU’dan itibaren derhal sürdürülür; yeni hemoptizi, ateş veya lober atelektazi (mukus tıkacı → erken yatak başı bronkoskopi!) açısından yakın izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'bronchiectasis-kartagener-pcd-mirror',
      title: 'Özel Alt Tip: Primer Siliyer Diskinezi (PCD) & Kartagener Sendromu (Situs İnversus Totalis!)',
      badge: 'Ayna Anatomi Tuzağı',
      tone: 'indigo',
      items: [
        '**Kartagener Triadı:** `Bronşektazi + Kronik Rinosinüzit + Situs İnversus Totalis` (PCD hastalarının ~%50’sinde görülür; solunum siliyer motilite defekti nedeniyle ömür boyu ağır sekresyon retansiyonu!).',
        '**Akciğer İzolasyonu (DLT) Ayna Tuzağı:** Normalde sol ana bronş uzun olduğu için Sol DLT tercih edilir; **Situs İnversus Totalis’te ise ANATOMİK SOL AKCİĞER SAĞDA (3 loblu + erken üst lob bronşlu sol akciğer!)** yer alır → **Sağ DLT (veya ETT + Bronşiyal Bloker)** ve **mutlak fiberoptik bronkoskopi** ile bireysel anatomik doğrulama şarttır!',
        '**Monitörizasyon, Damar Yolu & Havayolu:** 12-derivasyon EKG (ayna-görüntü V1–V6R!) ve **defibrilatör pedleri sağ-sol ters yerleştirilir**; santral venöz kateter için **sol internal juguler ven** (sağda değil, kalbe düz hat soldadır!) tercih edilir; ağır kronik sinüzit/nazal polipler nedeniyle **nazotrakeal entübasyon ve nazogastrik sondadan kaçınılır!**',
      ],
    },
    {
      id: 'bronchiectasis-lung-isolation-choice',
      title: 'Masif Hemoptizi & Supüratif Cerrahide Hava Yolu Seçimi: Geniş Tek Lümen ETT + Bloker vs Çift Lümenli Tüp (DLT)',
      badge: 'Torasik Anestezi',
      tone: 'sky',
      items: [
        '**Seçenek 1 — Geniş Tek Lümen ETT (≥ 8,0–8,5 mm) + Bronşiyal Bloker (veya Sağlıklı Ana Bronşa Selektif İlerletme):** **Aktif masif hemoptizide** 1. tercihtir! Çünkü geniş lümenden **büyük terapötik fiberoptik/rijid bronkoskop** geçip pıhtıları temizleyebilir, soğuk SF/topikal Adrenalin uygulanabilir ve ardından blokerle kanayan bronş tamponize edilebilir.',
        '**Seçenek 2 — Çift Lümenli Tüp (DLT, 37–41 Fr):** **Elektif bronşektazi lobektomisinde** altın standarttır (iki akciğeri tam ayırıp sürekli bağımsız aspirasyon ve OLV sağlar); ancak acil yoğun pıhtılı hemoptizide dar lümenleri hızla pıhtıyla tıkanabilir ve büyük bronkoskop geçmez!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Masif Hemoptizi (Hayatı Tehdit Eden Akciğer Kanaması — Asfiksi Acili)',
    subtitle: 'İlk 60 Saniyede Sağlıklı Akciğeri Boğulmaktan Kurtarma Protokolü',
    triggers: [
      'Hipertrofik sistemik bronşiyal arter erozyonu (%90 neden!), şiddetli öksürük/hipertansiyon veya antikoagülan/antiagregan kullanımı',
      'İntraoperatif bronşiyal manipülasyon, derin agresif kör aspirasyon veya lobektomi sırasında kanama',
    ],
    recognition: [
      'Saatler içinde > 100–200 mL/24 sa veya **tek seferde parlak kırmızı köpüklü kanama + hızlı hipoksemi/dispne/boğulma hissi**',
      'Entübe hastada ETT’den fışkıran parlak kırmızı kan, ani `Ppeak ↑`, `SpO₂ ↓` ve şok (gerçek hemoptizi vs hematemez ayrımı yapılır!)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR (GÖĞÜS CERRAHİSİ + GİRİŞİMSEL RADYOLOJİ) & KANAYAN AKCİĞERİ AŞAĞI AL: Kanayan taraf biliniyorsa (BT/grafi/öykü) hastayı **derhal KANAYAN AKCİĞER AŞAĞIDA (lateral dekübit)** pozisyona çevir — yerçekimiyle sağlıklı akciğeri kan dolmasından koru! **%100 O₂**, 2 geniş damar yolu, kan hazırlığı ve koagülopati/antikoagülan düzeltmesi başlat!',
      '2. KÖPRÜ HEMOSTAZ — TRANEKSAMİK ASİT (TXA): Spontan soluyan hastada **nebülize TXA (500 mg)** ve/veya **IV TXA 1 g** (ve gerekirse nebülize Adrenalin) başla; etkin öksürüğü olan stabil hastayı gereksiz erken entübe etme!',
      '3. GAZ DEĞİŞİMİ ÇÖKERSE → ACİL HAVAYOLU & AKCİĞER İZOLASYONU: **Geniş tek lümen ETT (≥ 8,0–8,5 mm)** ile entübe et → büyük aspiratör/bronkoskopla pıhtıları temizle → **Bronşiyal Bloker / Fogarty balonunu** kanayan bronşta şişir (veya sağlıklı ana bronşa selektif ilerlet / deneyimliysen Sol DLT tak)! Bronkoskopik soğuk SF lavajı + topikal 1:20.000 Adrenalin / TXA uygulanabilir.',
      '4. KESİN KAYNAK KONTROLÜ: Stabilizasyonun hemen ardından 1. basamak definitif tedavi **acil Bronşiyal Arter Embolizasyonu (BAE — >%85–90 başarı!)**; BAE başarısızsa veya durdurulamayan kanamada **acil rijid bronkoskopi / torakotomi (lobektomi)** yapılır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=ppeak-elevation',
    portalEmergencyLabel: 'Yüksek Ppeak / Havayolu Tıkanması Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Elektif vaka sabah göğüs fizyoterapisi / postüral drenaj sonrası (GEÇ SABAH / ÖĞLE) planlandı',
    'Aktif alevlenme/hemoptizi yok; son balgam kültürü (Pseudomonas / NTM!) ve Toraks YRBT (tutulan loblar / kistler / situs inversus!) incelendi',
    'Azitromisin kullanıyorsa EKG QTc kontrol edildi; inhale aminoglikozid/kolistin varsa NMB uzaması için TOF + Sugammadeks planlandı',
    'Antikolinerjik kurutma ve N₂O kesinlikle dışlandı; nemlendirilmiş sıcak gaz + yeterli hidrasyon + fiberoptik bronkoskop hazır',
    'Rejyonal (TEA/paravertebral) veya geniş ETT (≥ 8,0 mm) / lobektomide DLT-bloker hazır (Kartagener’de ayna-anatomi kontrol edildi!)',
    'Masif hemoptizi kurtarma planı (kanayan taraf aşağı, TXA, bronşiyal bloker, BAE/göğüs cerrahisi) ve post-op 1. gün fizyoterapi netleştirildi',
  ],
  contextualLinks: [
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Hemoptizi Hemostazı)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Yüksek Ppeak & Mukus Tıkacı / Bronkospazm Acili',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Zor Havayolu & DAS 2025 Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Havayolu',
    },
    {
      label: 'KOAH (KOAH–Bronşektazi Overlap & SpO₂ %88–92)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (İleri Bronşektazide Grup 3 PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Grup 3 PH',
    },
    {
      label: 'Sugammadeks Protokolü (Aminoglikozid/Kolistin NMB Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Chalmers JD, Haworth CS, Metersky ML, et al. European Respiratory Society clinical practice guideline for the management of adult bronchiectasis. Eur Respir J. 2025;66(6):2501126.',
      type: 'guideline',
      note: 'Güncel ERS 2025 bronşektazi kılavuzu: tüm hastalarda havayolu temizliği (ACT), P. aeruginosa kültür kılavuzlu 7–14 gün antibiyotik, uzun dönem makrolid/inhale antibiyotik ve PCD/NTM/ABPA taraması.',
    },
    {
      citation:
        'Hill AT, Sullivan AL, Chalmers JD, et al. British Thoracic Society Guideline for bronchiectasis in adults. Thorax. 2019;74(Suppl 1):1-69.',
      type: 'guideline',
      note: 'Alevlenme yönetimi, cerrahi rezeksiyon endikasyonları, mukokinetik/fizyoterapi ilkeleri ve masif hemoptizide BAE önceliği.',
    },
    {
      citation:
        'Davidson K, Shojaee S. Managing Massive Hemoptysis. Chest. 2020;157(1):77-88 & Radchenko C, Alraiyes AH, Shojaee S. J Thorac Dis. 2017;9(Suppl 10):S1069-S1078.',
      type: 'guideline',
      note: 'Masif hemoptizide kanayan akciğerin aşağı alınması, geniş tek lümen ETT + bronşiyal bloker vs DLT, TXA ve Bronşiyal Arter Embolizasyonu (BAE) algoritması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Bronchiectasis & Lung Isolation.',
      type: 'textbook',
      note: 'Preoperatif postüral drenaj/vaka zamanlaması, antikolinerjiklerden kaçınma, kontralateral akciğerin korunması ve Kartagener sendromu (situs inversus) anestezi ilkeleri.',
    },
  ],
};
