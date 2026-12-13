import { ComorbidityDefinition } from '../../types/comorbidities';

export const sinusBradycardia: ComorbidityDefinition = {
  id: 'sinus-bradycardia',
  name: 'Sinüs Bradikardisi (Fizyolojik · Vagal Refleks · Yüksek Spinal · İlaç)',
  englishName:
    'Sinus Bradycardia — Vagal Reflexes (Oculocardiac/Pneumoperitoneum), High Spinal Bezold-Jarisch Trap & ACLS Atropine/TCP',
  shortCode: 'Sinüs Bradikardisi',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Sinüs Bradikardisi',
    'Sinus Bradycardia',
    'Bradikardi',
    'Okülokardiyak Refleks',
    'Bezold-Jarisch',
    'Yüksek Spinal',
    'Cushing Refleksi',
    'Atropin',
    'Deksmedetomidin',
    'Remifentanil',
    'Aritmi',
  ],
  tags: [
    { label: 'Asemptomatik / Atlet = TEDAVİ GEREKMEZ!', tone: 'emerald' },
    { label: 'Önce Cerrahı Durdur + SpO₂/Hipoksiyi Kontrol Et!', tone: 'amber' },
    { label: 'Yüksek Spinal Bradikardi → Erken Atropin / Adrenalin!', tone: 'rose' },
    { label: 'ACLS: IV Atropin 1 mg (Maks 3 mg) · TCP / Adrenalin', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC Pacing 2021 · ACC/AHA/HRS Bradycardia 2018 · AHA ACLS · Stoelting’s 8. Baskı',
  summary:
    'Sinüs bradikardisi, normal sinüs ritminde (her dar QRS önünde DII/III/aVF’de pozitif P dalgası ve sabit 120–200 ms PR) kalp hızının **< 60 atım/dk** (klinik eşik sıklıkla < 50/dk) olmasıdır. Genç atletlerde, uykuda veya kronik β-bloker kullanan asemptomatik hastalarda tamamen fizyolojik/benigndir — elektif cerrahiyi ertelemez ve profilaktik Atropin gerektirmez. Ameliyathanede ise ani sinüs bradikardisi **5 hayati uyarının** habercisi olabilir: (1) **hipoksi** (özellikle pediatride ilk bulgu!), (2) **cerrahi vagal refleksler** (okülokardiyak refleks, pnömoperitonyum, peritoneal/mezenterik çekme — *1. adım: cerrahı durdur!*), (3) **yüksek spinal/epidural sempatoliz + Bezold-Jarisch refleksi** (ani asistolik arrest riski — erken Atropin/Efedrin/Adrenalin!), (4) **anestezik ilaçlar** (Deksmedetomidin, Remifentanil, Propofol, 2. doz Süksinilkolin, Neostigmin), (5) **KİBAS (Cushing refleksi)** veya **inferior MI / hiperkalemi / kalp nakli (Atropin etkisiz!)**.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA ATLAMA',
    message:
      '1) ANİ BRDİKARDİDE İLK 5 SANİYEDE HİPOKSİYİ (SpO₂ / TÜP / VENTİLASYON) DIŞLA VE CERRAHİ VAGAL ÇEKMEYİ / PNÖMOPERİTONYUMU DURDUR! 2) YÜKSEK SPİNAL/EPİDURAL BLOKTA GELİŞEN BRDİKARDİ (T1–T4 SEMPATOLİZ + BEZOLD-JARİSCH) SANİYELER İÇİNDE ASİSTOLİK ARRESTE GİDEBİLİR — GECİKMEDEN SIVI + ATROPİN 1 mg + EFEDRİN / ERKEN KÜÇÜK DOZ ADRENALİN (10–20 mcg IV) VER! 3) CUSHİNG REFLEKSİ (HİPERTANSİYON + BRDİKARDİ = KİBAS!) ATROPİNLE DEĞİL KİB DÜŞÜRÜLEREK TEDAVİ EDİLİR; KALP NAKLİ HASTASINDA ATROPİN TAMAMEN ETKİSİZDİR (İZOPROTERENOL / ADRENALİN / PACİNG)!',
  },
  ecgStrip: {
    patternId: 'sinus-bradycardia',
    title: 'Kalibreli EKG Ritim Şeridi — Sinüs Bradikardisi',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'KH: 43 atım/dk (< 60/dk)',
    keyFinding: 'Düzenli Uzun R–R = 1400 ms (7 Büyük Kare) · 1:1 Pozitif Sinüs P · Normal PR (160 ms) · Dar QRS',
    metrics: [
      { label: 'Kalp Hızı', value: '43 atım/dk (R–R = 1400 ms = 7,0 Büyük Kare)', highlight: true },
      { label: 'P Dalgası & PR', value: 'Her QRS Önünde 1:1 Pozitif Sinüs P · PR 160 ms', highlight: true },
      { label: 'QRS & Ayırıcı Tanı', value: 'Dar QRS (80 ms) · 2:1 AV Blok & Bloke Bigemine PAC Dışla!' },
      { label: 'İnstabil 1. İlaç', value: 'AHA ACLS: IV Atropin 1 mg (3–5 dk’da bir, maks 3 mg)' },
    ],
    caption:
      'Her dar QRS öncesinde normal sinüs P dalgası ve sabit 160 ms PR aralığı izlenmekte, ancak R–R aralığı 7 büyük kareye (1400 ms → 43/dk) uzamıştır. Yavaş bir monitör ritmine “sinüs bradikardisi” demeden önce mutlaka gizli 2:1 AV blok (T dalgasında ikinci P!) ve bloke bigemine PAC dışlanmalıdır.',
  },
  cockpitHighlights: [
    {
      label: 'Asemptomatik / Atlet',
      value: 'İZLE — PROFİLAKTİK ATROPİN VERME',
      detail: 'Normal KB ve perfüzyonu korunan asemptomatik bradikardi elektif cerrahiyi ertelemez ve ilaç gerektirmez',
      tone: 'emerald',
    },
    {
      label: 'Cerrahi Vagal Refleks',
      value: '1. ADIM: CERRAHA “DUR / BIRAK!” DE',
      detail: 'Okülokardiyak refleks, pnömoperitonyum, peritoneal/servikal çekme → uyaran kesilince hızla düzelir',
      tone: 'amber',
    },
    {
      label: 'ACLS İnstabil Bradikardi',
      value: 'IV ATROPİN 1 mg (MAKS 3 mg) → TCP / ADRENALİN',
      detail: 'AHA güncel doz: 1 mg IV bolus (eski 0,5 mg değil!); yanıtsızsa Transkütan Pacing veya Adrenalin 2–10 mcg/dk!',
      tone: 'rose',
    },
    {
      label: 'Yüksek Spinal & Kalp Nakli',
      value: 'SPİNALDE ERKEN ADRENALİN · NAKİLDE ATROPİN ETKİSİZ!',
      detail: 'Spinal Bezold-Jarisch asistolünü önle; denerve kalp naklinde doğrudan İzoproterenol/Adrenalin/TCP kullan!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Fizyolojik vs Patolojik SA Düğüm Yavaşlaması: Sinüs bradikardisi ya yüksek vagal tonus/iyi kondisyonlu kalp (atletler, uyku) ve ilaçlara (β-bloker, Verapamil/Diltiazem, Digoksin, Amiodaron, Deksmedetomidin, Remifentanil, Propofol) bağlı **ekstrinsik/geri döndürülebilir** olarak ya da SA düğüm fibrozisi (**Hasta Sinüs Sendromu**) / akut **inferior MI** (SA düğüm arteri %60 RCA’dan çıkar!) kaynaklı **intrinsik** olarak gelişir.',
    'Yüksek Spinal / Epidural Blok & Bezold-Jarisch Refleksi: T4 ve üzerine çıkan nöroaksiyel blokta (1) T1–T4 kardiyoakseleratör sempatik lifler bloke olur ve (2) ani venöz göllenme sonucu kalbe dönen kan azalınca boşalmış hiperkontraktil sol ventrikül duvarındaki mekanoreseptörler vagal afferentleri ateşleyerek paradoksal şiddetli bradikardi ve **ani asistolik arrest (Bezold-Jarisch refleksi!)** tetikler — bu tabloda yalnızca Atropine güvenmek gecikmeye yol açabilir; sıvı + erken küçük doz **Adrenalin (10–20 mcg IV)** hayat kurtarır!',
    'Atropin Farmakolojisinde 2 Kritik Kural: (1) **< 0,5 mg çok düşük IV Atropin** santral vagal çekirdek uyarımıyla paradoksal bradikardi yapabilir; AHA ACLS semptomatik bradikardi standart başlangıç dozunu **1 mg IV** (maks 3 mg) olarak güncellemiştir. (2) **Kalp nakli (denerve kalp)** hastasında vagal innervasyon olmadığından **Atropin ve Glikopirolat SIFIR etki gösterir** — doğrudan β-agonist (**İzoproterenol / Adrenalin**) veya **Pacing** şarttır!',
  ],
  severityClassification: {
    title: 'Sinüs Bradikardisi Klinik Profilleri & Anestezi Yönetimi (ESC 2021 · ACC/AHA 2018)',
    rows: [
      {
        stage: 'Fizyolojik / Asemptomatik Sinüs Bradikardisi (KH 45–59/dk · Normal Efor Kapasitesi)',
        criteria: 'Senkop/presenkop yok · Eforla kalp hızı normal artıyor (kronotropik yeterlilik) · Atlet veya stabil β-bloker kullanımı',
        anestheticImplication:
          'Elektif cerrahi ertelenmez; profilaktik Atropin veya geçici pacing gerekmez. Yalnızca vagotonik ilaç kombinasyonları (Deksmedetomidin + Remifentanil + Propofol!) dikkatli titre edilir.',
      },
      {
        stage: 'İntraoperatif Refleks / İlaç Kaynaklı Semptomatik Bradikardi (KH < 45/dk + Hipotansiyon)',
        criteria: 'Okülokardiyak refleks, laparoskopi pnömoperitonyumu, yüksek spinal blok veya Deksmedetomidin/Remifentanil/Neostigmin sonrası',
        anestheticImplication:
          '1) Cerrahi çekmeyi/insuflasyonu durdur + SpO₂ doğrula; 2) **IV Atropin 0,5–1 mg** (veya KB de düşükse **Efedrin 5–10 mg**); yüksek spinalde yanıt gecikirse anında **10–20 mcg IV Adrenalin**!',
      },
      {
        stage: 'İnstabil / Refrakter Bradikardi (< 35–40/dk · Şok · İskemi · Asistol Riski) veya Pre-Op Semptomatik Kronik Bradikardi',
        criteria: 'Pre-op senkop/baş dönmesi/kronotropik yetersizlik (Hasta Sinüs Sendromu?), akut inferior MI, hiperkalemi veya Atropine yanıtsız instabilite',
        anestheticImplication:
          'Pre-op semptomatik/açıklanamayan ağır bradikardide elektif cerrahi ertelenir (kardiyoloji/pacemaker değerlendirmesi!). İntraoperatif refrakter instabilitede derhal **Transkütan Pacing (TCP)** + **IV Adrenalin (2–10 mcg/dk)**!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Asemptomatik Sinüs Bradikardisini (KB & Perfüzyon Normal) Refleks Olarak Atropinle Tedavi Etme!',
      content:
        'Özellikle **KAH / ciddi Aort Stenozu / Mitral Stenoz** hastasında 50–55/dk sakin bir sinüs hızı miyokard O₂ dengesi için **idealdir** — gereksiz Atropin verip hızı 110/dk’ya fırlatmak akut miyokard iskemisi veya flash pulmoner ödem tetikleyebilir! Tedavi endikasyonu rakam değil **hipoperfüzyon / düşen trend / hipotansiyondur**.',
    },
    {
      number: 2,
      title: 'İntraoperatif Ani Bradikardide Altın 3’lü: SpO₂ (Hipoksi!) → Cerrahı Durdur (Vagal!) → İlaç/Spinal Seviyesi!',
      content:
        'Okülokardiyak reflekste (şaşılık/vitrektomi) veya laparoskopik CO₂ insuflasyonunda cerrahın çekmeyi/gazı bırakması 5–10 saniyede ritmi normale döndürür; tekrarlıyorsa **IV Atropin** (veya pediatride 20 mcg/kg) uygulanır. Pediatrik hastada ani bradikardi aksi kanıtlanana kadar **HİPOKSİ**dir — önce %100 O₂ ve havayolu/ventilasyon!',
    },
    {
      number: 3,
      title: 'Yüksek Spinal Bradikardisinde “Sadece Atropinle Bekleme” — Erken Adrenalin Hayat Kurtarır!',
      content:
        'Spinal/epidural anestezi altında kalp hızı < 50/dk’ya ve KB hızla düşmeye başlarsa (özellikle genç sağlıklı hastalarda vagal hakimiyet + venöz göllenme!): bacakları kaldır/hızlı sıvı + **IV Atropin 1 mg** + **Efedrin**; saniyeler içinde hız yükselmiyorsa asistol gelişmeden **IV Adrenalin 10–20 mcg** (gerekirse 50–100 mcg) uygula!',
    },
    {
      number: 4,
      title: 'Her Yavaş Ritme “Sinüs Bradikardisi” Deme — 2:1 AV Blok, Bloke Bigemine PAC & Cushing Refleksini Dışla!',
      content:
        'Monitörde 42/dk düzenli ritim görüyorsan T dalgasının hemen arkasında/içinde ikinci bir P dalgası (2:1 AV blok veya bloke bigemine PAC!) olup olmadığını kontrol et. **Yüksek KB + Bradikardi** birlikteyse bunun bir **Cushing Refleksi (KİBAS)** olduğunu hatırla ve Atropin yerine beyin cerrahisi/osmoterapiye odaklan!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler, Verapamil / Diltiazem, Digoksin, İvabradin',
        action: 'individualize',
        actionLabel: 'KLİNİĞE GÖRE DEVAM (İSTİRAHAT < 45–50/dk + SEMPTOM VARSA DÜŞÜN!)',
        timing:
          'Asemptomatik KAH/AF/HT hastasında sabah devam (ani kesme rebound iskemi yapar!); semptomatik ağır bradikardi (< 45/dk + hipotansiyon/senkop) veya aşırı dozda sabah dozu atlanır / azaltılır',
        rationale:
          'Kronik β-blokerlerin KAH’ta aniden kesilmesi zararlıdır; ancak semptomatik aşırı bradikardi veya çoklu negatif kronotrop (β-bloker + Diltiazem + Digoksin!) kombinasyonu pre-op gözden geçirilmelidir.',
      },
    ],
    avoid: [
      {
        agent: 'Kalp Nakli (Denerve Kalp) Hastasında Bradikardi İçin Atropin / Glikopirolat’a Güvenmek',
        detail:
          'Denerve kalpte vagal sinir bağlantısı yoktur — antikolinerjikler etkisizdir ve müdahaleyi tehlikeli biçimde geciktirir (hatta Neostigmin nadir paradoksal asistol yapabilir → Sugammadeks kullan!).',
        alternative: 'IV İzoproterenol · IV Adrenalin · Transkütan / Geçici Pacing',
      },
      {
        agent: 'Çok Düşük Doz IV Atropin (< 0,5 mg Erişkinde) & KİBAS/Cushing Refleksinde Rutin Atropin',
        detail:
          'Erişkinde < 0,5 mg Atropin paradoksal santral vagomimetik bradikardi yapabilir; Cushing refleksinde ise hipertansiyonu ve kafa içi basıncını daha da alevlendirir!',
        alternative: 'Semptomatik bradikardide 1 mg IV Atropin (AHA ACLS) · KİBAS’ta Mannitol / Hipertonik Salin / Dekompresyon',
      },
    ],
    caution: [
      {
        agent: 'Vagotonik / Negatif Kronotrop Anestezik Kombinasyonu (Deksmedetomidin + Remifentanil + Propofol + Süksinilkolin 2. Doz)',
        detail:
          'Deksmedetomidin yükleme dozu + yüksek doz Remifentanil + Propofol sinerjistik şiddetli sinüs bradikardisi ve sinüs arresti yapabilir — özellikle kronik β-bloker veya yaşlı hastalarda dozları titre et!',
      },
      {
        agent: 'Neostigmin (Yetersiz Antikolinerjik Eşliğinde) & Amiodaron + β-Bloker',
        detail:
          'Neostigmin şiddetli muskarinik bradikardi/asistol tetikleyebilir → **Sugammadeks** özellikle bradikardik hastalarda çok daha güvenlidir!',
      },
      {
        agent: 'β-Bloker / KKB Doz Aşımı Kaynaklı Refrakter Bradikardi',
        detail:
          'Standart Atropin sıklıkla yetersiz kalır → **IV Glukagon** (3–5 mg bolus → infüzyon), **IV Kalsiyum** (KKB’de), yüksek doz insülin-öglisemi ve Adrenalin/TCP gerekebilir.',
      },
    ],
    preferred: [
      {
        agent: 'Akut Semptomatik Bradikardi 1. Basamak (AHA ACLS): IV Atropin 1 mg (3–5 dk’da bir, maks 3 mg)',
        detail: 'SA düğüm üzerindeki vagal tonusu hızla kaldırır; hipotansiyon eşlik ediyorsa IV Efedrin (5–10 mg) sinerjistik etki sağlar.',
      },
      {
        agent: 'Atropine Dirençli İnstabil Bradikardi / Yüksek Spinal Arrest Riski: Transkütan Pacing (TCP) + IV Adrenalin (2–10 mcg/dk; acil bolus 10–20 mcg) veya IV Dopamin (5–20 mcg/kg/dk)',
        detail: 'Doğrudan β₁/kronotropik uyarı veya mekanik capture ile kardiyak debiyi saniyeler içinde kurtarır.',
      },
      {
        agent: 'NMB Reversali: Roküronyum / Sugammadeks (Neostigmin Yerine!)',
        detail: 'Muskarinik bradikardi ve sinüs duraklaması riskini tamamen ortadan kaldırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Asemptomatik Sinüs Bradikardisi (Atlet, Yüksek Vagal Tonus veya Stabil β-Bloker Kullanımı — Normal Efor Kapasitesi, Senkop Yok)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Benign bulgudur; rutin kardiyoloji konsültasyonu, Holter veya profilaktik geçici pacemaker gerektirmez.',
    },
    {
      condition: 'Pre-Op Semptomatik Ağır Sinüs Bradikardisi (< 40–45/dk + Senkop / Baş Dönmesi / Kronotropik Yetersizlik / Akut İnferior MI / Şiddetli Hipotiroidi / Hiperkalemi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ / ETİYOLOJİ',
      detail:
        'Hasta Sinüs Sendromu (kalıcı pacemaker endikasyonu!), akut iskemi, ilaç toksisitesi (β-bloker/Digoksin), hipotiroidi veya hiperkalemi dışlanıp tedavi edilmeden elektif cerrahi yapılmaz.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Senkop/presenkop, baş dönmesi, egzersiz intoleransı (kronotropik yetersizlik!), atletik öykü, kalp nakli öyküsü, göz damlası dahil tüm negatif kronotrop ilaçlar (**Timolol göz damlası bile sistemik bradikardi yapar!**) ve hipotiroidi/KİBAS bulguları sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Gerçek 1:1 sinüs bradikardisi doğrulaması (2:1 AV blok, bloke bigemine PAC, kavşak ritmi ve inferior MI dışlama!).',
        'Semptomatik veya yeni ağır bradikardide: Serum **K⁺** (hiperkalemi!), **TSH/serbest T4** (hipotiroidi!), Digoksin düzeyi (kullanıyorsa) ve gerekirse Holter/TTE.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Asemptomatik hastada genel ve rejyonal anestezi güvenle uygulanır; ancak **yüksek spinal/epidural blok** yapılacaksa pre-hidrasyon ve yakın KH/KB izlemi şarttır.',
        'Vagotonik ilaçların (Deksmedetomidin + Remifentanil + Propofol + 2. doz Süksinilkolin) aynı anda yüksek doz kombinasyonundan kaçınılır.',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyonlu EKG (DII + V5), kapnografi ve **Atropin + Efedrin (+ yüksek spinal/ağır bradikardide seyreltik Adrenalin 10 mcg/mL) enjektörlerinin hazırda tutulması**; semptomatik/kronik < 40/dk hastada **transkütan pacing (TCP) pedleri** indüksiyon öncesi yapıştırılabilir.',
      ],
      inductionAndMaintenance: [
        'Göz, laparoskopi, boyun/karotis ve alt batın cerrahilerinde cerrahi vagal uyaran anında monitör sesi açık tutulur; ani düşüşte **önce cerrah uyarılır**, sonra gerekirse Atropin verilir.',
        'Normotermi (hipotermi sinüs hızını doğrudan düşürür ve Atropine dirençli bradikardi yapar!) ve normokalemi korunur.',
      ],
      emergenceAndExtubation: [
        'NMB reversalinde muskarinik bradikardi riskini sıfırlamak için **Sugammadeks** tercih edilir (Neostigmin verilecekse yeterli Atropin/Glikopirolat eşlik etmelidir).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da yeni veya derinleşen bradikardide hipoksemi/opioid solunum depresyonu (hiperkapni!), ağrı/vagal bulantı-kusma, yüksek rezidüel spinal blok, hipotermi, Deksmedetomidin kalıntı etkisi ve akut inferior MI/hiperkalemi taranır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut İnstabil Sinüs Bradikardisi Protokolü (AHA ACLS · ESC 2021)',
    subtitle: 'Önce Hipoksiyi Dışla & Cerrahı Durdur → IV Atropin 1 mg → Yanıtsızsa TCP / IV Adrenalin!',
    triggers: [
      'Hipoksi / havayolu obstrüksiyonu (özellikle çocuklarda 1. neden!)',
      'Okülokardiyak refleks, pnömoperitonyum, peritoneal/mezenterik/servikal çekme veya karotis masajı',
      'Yüksek spinal/epidural blok (T1–T4 sempatoliz + Bezold-Jarisch refleksi)',
      'Deksmedetomidin, Remifentanil, Propofol, 2. doz Süksinilkolin, Neostigmin veya hiperkalemi / inferior MI',
    ],
    recognition: [
      'Kalp hızının hızla < 40–45/dk’ya (veya bazalden keskin) düşmesi + **hipotansiyon (KB < 90 mmHg)**, akut ST değişikliği, şok veya asistol/kavşak kaçışına gidiş!',
      'Not: **Hipertansiyon + Bradikardi** birlikteyse **Cushing Refleksi (KİBAS)** düşün — Atropin verme!',
    ],
    immediateSteps: [
      '1) **0. SANİYE — HİPOKSİ & CERRAHİ UYARAN:** **%100 O₂** aç, SpO₂ / tüp / ventilasyonu anında doğrula ve cerraha **“DUR — ÇEKMEYİ BIRAK / PNÖMOPERİTONYUMU İNDİR!”** de; Deksmedetomidin/Remifentanil/volatil derinliğini azalt!',
      '2) **1. İLAÇ — IV ATROPİN 1 mg (AHA ACLS Sınıf I):** Cerrahi durdurma + O₂ ile hızla düzelmiyorsa **IV Atropin 1 mg** hızlı bolus (pediatride **20 mcg/kg**; gerekirse 3–5 dk’da bir maks **3 mg**). Eşlik eden hipotansiyonda **IV Efedrin 5–10 mg** + hızlı sıvı bolusu ekle!',
      '3) **YÜKSEK SPİNAL / BEZOLD-JARİSCH ÖZEL KURALI:** Spinal blokta bradikardi + hipotansiyon Atropinle saniyeler içinde toparlamıyorsa asistol gelişmeden **anında IV Adrenalin 10–20 mcg** (gerekirse 50–100 mcg!) + hızlı sıvı + bacak kaldırma uygula!',
      '4) **ATROPİNE YANITSIZ İNSTABİL BRDİKARDİ (veya Kalp Nakli!):** Vakit kaybetmeden **TRANSKÜTAN PACİNG (TCP)** başlat (hız 70–80/dk, mekanik capture’ı **arter trasesi / femoral nabızla** doğrula!) VE/VEYA **IV Adrenalin (2–10 mcg/dk)** ya da **IV Dopamin (5–20 mcg/kg/dk)** (kalp naklinde İzoproterenol/Adrenalin!) infüzyonu aç!',
      '5) **ALTTA YATAN ACİLİ ÇÖZ:** 12-derivasyon EKG (**İnferior MI!**), AKG (**Hiperkalemi → CaCl₂!**), vücut ısısı (**Hipotermi!**) ve β-bloker/KKB toksisitesi (**Glukagon / Ca²⁺!**) tara; nabız kaybolursa (asistol!) derhal KPR başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Bradikardi / Pacing Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'sb-ocr-timolol-and-transplant-pearls',
      title: 'Anestezinin 4 Unutulmaz Bradikardi İncisi: Okülokardiyak · Timolol Damla · Kalp Nakli · Hipotermi',
      badge: 'Yatak Başı İnciler',
      tone: 'sky',
      items: [
        '1) Okülokardiyak Refleks (Göz / Şaşılık Cerrahisi): Ekstraoküler kas (en sık medial rektus!) çekilmesi trigeminal (V₁) → vagus yoluyla ani bradikardi, kavşak ritmi hatta asistol yapar. İlk adım cerrahın kası bırakmasıdır (refleks yorulur / fatigue olur!); tekrarlarsa **IV Atropin** verilir.',
        '2) Gizli Suçlu — Timolol Göz Damlası!: Glokomlu yaşlı hastalar çoğu zaman göz damlasını “ilaç” sayıp söylemez — ancak oküler Timolol nazolakrimal mukozadan ilk-geçiş etkisine uğramadan doğrudan sistemik dolaşıma geçer ve ciddi **Atropine kısmen dirençli β-bloker bradikardisi** yapabilir!',
        '3) Kalp Nakli (Denerve Kalp): İstirahat hızı vagal fren olmadığı için normalde 90–110/dk’dır; bradikardi gelişirse **Atropin ve Glikopirolat tamamen etkisizdir** — sadece doğrudan etkili kronotroplar (**İzoproterenol, Adrenalin**) veya **Pacing** işe yarar!',
        '4) Hipotermi (< 35 °C): Soğuk SA düğümü doğrudan yavaşlatır ve **Atropine dirençli** bradikardiye yol açar — aktif ısıtma (ısıtıcı battaniye, sıcak sıvı) temel tedavidir.',
      ],
    },
  ],
  quickChecklist: [
    'Asemptomatik / atletik / stabil β-bloker kaynaklı sinüs bradikardisinde elektif cerrahi ertelenmedi ve gereksiz profilaktik Atropin verilmedi.',
    '12-derivasyon EKG ile 1:1 sinüs P doğrulandı; gizli 2:1 AV blok, bloke bigemine PAC, inferior MI ve göz damlası (Timolol!) / hipotiroidi / hiperkalemi dışlandı.',
    'İntraoperatif ani bradikardide ilk 5 saniyede SpO₂/ventilasyon (hipoksi!) kontrol edildi ve cerrahi vagal çekme/pnömoperitonyum durduruldu.',
    'Yüksek spinal blok bradikardisinde gecikmeden sıvı + Atropin 1 mg + gerekirse erken küçük doz IV Adrenalin (10–20 mcg) uygulandı; kalp naklinde Atropin yerine İzoproterenol/Adrenalin/TCP seçildi.',
    'Semptomatik Atropine yanıtsız bradikardide Transkütan Pacing (capture arter/nabızla doğrulandı!) ve IV Adrenalin/Dopamin infüzyonu hazırlandı; NMB reversalinde Sugammadeks tercih edildi.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Bradikardi / Pacing Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: '2. Derece AV Blok (2:1 Blok Ayırıcı Tanısı!)', href: '#arac=comorbidities&sub=second-degree-av-block', badge: 'Komorbidite' },
    { label: '3. Derece Tam AV Blok (TCP & Kalıcı Pacemaker)', href: '#arac=comorbidities&sub=third-degree-av-block', badge: 'Komorbidite' },
    { label: 'Prematüre Atriyal Kontraksiyonlar (Bloke Bigemine PAC Tuzağı!)', href: '#arac=comorbidities&sub=premature-atrial-contractions', badge: 'Komorbidite' },
    { label: 'Sinüs Taşikardisi (Karşıt Sinüs Düğümü Spektrumu)', href: '#arac=comorbidities&sub=sinus-tachycardia', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.',
      note: 'Sinüs düğümü disfonksiyonu, fizyolojik vs semptomatik sinüs bradikardisi ayrımı ve geçici/kalıcı pacing endikasyonları.',
    },
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'Akut bradikardi algoritması, Atropin/İzoproterenol/Adrenalin/Dopamin seçimi, kalp nakli uyarısı ve geri döndürülebilir nedenler.',
    },
    {
      type: 'guideline',
      citation:
        'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and Emergency Cardiovascular Care. Circulation. 2020;142(16_suppl_2):S366–S468.',
      note: 'Semptomatik bradikardide IV Atropin başlangıç dozunun 0,5 mg’dan 1 mg’a (maks 3 mg) güncellenmesi ve transkütan pacing/kronotrop algoritması.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Okülokardiyak refleks, yüksek spinal/Bezold-Jarisch bradikardisi, Deksmedetomidin/Remifentanil etkileşimi ve perioperatif yönetim.',
    },
  ],
};
