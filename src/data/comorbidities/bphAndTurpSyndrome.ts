import { ComorbidityDefinition } from '../../types/comorbidities';

export const bphAndTurpSyndrome: ComorbidityDefinition = {
  id: 'bph-and-turp-syndrome',
  name: 'Benign Prostat Hiperplazisi (BPH) & TURP Sendromu (T10 Spinal · %1,5 Glisin Körlüğü/NH₃ · Mesane Perforasyonu · IFIS & POUR)',
  englishName: 'Benign Prostatic Hyperplasia (BPH) & TURP Syndrome',
  shortCode: 'BPH & TURP Sendromu',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['ozel_populasyon', 'kardiyovaskuler'],
  aliases: [
    'Benign Prostatic Hyperplasia',
    'Benign Prostat Hiperplazisi',
    'BPH',
    'TURP Syndrome',
    'TURP Sendromu',
    'TURP',
    'Transüretral Prostat Rezeksiyonu',
    'Glisin Toksisitesi',
    'Hiperamonyemi',
    'Mesane Perforasyonu',
    'Obturator Sinir Refleksi',
    'IFIS',
    'Tamsulosin',
    'POUR',
    'Üriner Retansiyon',
    'HoLEP',
  ],
  tags: [
    {
      label: 'TURP Sendromu (%1,5 Glisin / Hipotonik Emilim): ↓Na⁺ Beyin Ödemi + Geçici Körlük + Hiperamonyemi + Akciğer Ödemi!',
      tone: 'rose',
    },
    {
      label: 'T10 Spinal Anestezi (Uyanık Beyin Monitörü!) · İrrigasyon ≤ 60 cm · Süre < 60 dk · Bipolar / HoLEP (%0,9 SF) Avantajı!',
      tone: 'amber',
    },
    {
      label: 'Mesane Perforasyonu (Ani Omuz/Karın Ağrısı!) · Obturator Refleks (Spinal Engellemez!) · Prostat Fibrinolizi & Litotomi!',
      tone: 'indigo',
    },
    {
      label: 'Non-Ürolojik BPH: Tamsulosin → Kataraktta IFIS & Hipotansiyon · Antikolinerjik/Opioid → Akut POUR (Glob Vezikale!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Stoelting’s 8e · Miller’s Anesthesia · EAU BPH/TURP · AAO IFIS · ASRA/ESAIC',
  summary:
    'İleri yaş erkeklerde çok sık görülen benign prostat hiperplazisi (BPH), non-ürolojik ameliyatlarda α1-bloker kaynaklı intraoperatif gevşek iris sendromu (IFIS — katarakt!), ortostatik hipotansiyon ve postoperatif akut üriner retansiyon (POUR) yaratırken; monopolar transüretral rezeksiyon (TURP) sırasında açık prostatik venöz sinüslerden hipotonik irrigasyon sıvısının (%1,5 glisin, %3 sorbitol) emilmesiyle hayatı tehdit eden TURP sendromuna (akut dilüsyonel hiponatremi, hipervolemik akciğer ödemi, glisin kaynaklı geçici körlük ve hiperamonyemik ensefalopati) yol açar. Anestezi güvenliği; erken nörolojik bulguları ve mesane perforasyonunu yakalamak için T10 spinal anestezi seçimine, irrigasyon yüksekliğini ≤ 60 cm ve süreyi < 60 dk ile sınırlamaya, akut TURP krizinde cerrahiyi durdurup %3 NaCl/diüretik yönetimine ve BPH’de IFIS/POUR korumasına dayanır.',
  redFlagBanner: {
    title: 'Benign Prostat Hiperplazisi (BPH) ve TURP Sendromunda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) TURP Sendromu yalnızca hiponatremi değildir (3 mekanizmalı acil!): Monopolar TURP’ta kullanılan hipotonik %1,5 glisin (~200 mOsm/L) veya %3 sorbitol (~165 mOsm/L) açık prostatik venöz sinüslerden dakikada ~20 mL hızla emilerek (a) akut volüm yüklenmesi + akciğer ödemi, (b) hipo-ozmolar dilüsyonel hiponatremi (< 120–125 → huzursuzluk, konfüzyon, nöbet, koma), (c) direkt glisin retinal/SSS toksisitesi (görme bulanıklığı, geçici körlük, midriyazis!) ve (d) glisinin karaciğerde amonyağa (NH₃) dönüşmesiyle hiperamonyemik koma (Na⁺ düzelse bile saatlerce sürebilir!) oluşturur — belirgin ozmolal gap artışı tipiktir! 2) T10 seviyesi spinal anestezi altın standardı ve 3 cerrahi koruma sınırı: Uyanık hasta TURP sendromunun ve mesane perforasyonunun en hassas monitörüdür; T10 dermatomu mesane distansiyon ağrısını keserken peritoneal perforasyon kaynaklı omuz/üst karın ağrısını maskelemez! İrrigasyon torbası hasta seviyesinden ≤ 60 cm yukarıda tutulmalı, rezeksiyon süresi < 60 dk ile sınırlandırılmalı ve mümkünse Bipolar TURP veya HoLEP (%0,9 SF irrigasyonu → hipotonik TURP sendromunu önler, ancak volüm yükü/hiperkloremik asidoz hâlâ gelişebilir!) seçilmelidir. 3) Mesane perforasyonu ve obturator sinir refleksi: İrrigasyon dönüşünün aniden azalması + alt karın gerginliği/ani omuz ağrısı + hipotansiyon/bradikardi = mesane/kapsül perforasyonu! Lateral mesane duvarı veya geniş prostat rezeksiyonunda elektrik akımı obturator siniri doğrudan uyardığı için ani bacak adduksiyonu (obturator refleks) gelişip mesaneyi delebilir — SPİNAL ANESTEZİ OBTURATOR REFLEKSİ ENGELLEMEZ (USG obturator sinir bloğu veya derin NMB ile genel anestezi gerekir!). 4) Kanama / lokal prostat fibrinolizi, hipotermi ve litotomi hipotansiyonu: Prostat dokusu zengin ürokinaz/doku plazminojen aktivatörü içerdiğinden ameliyat sonrası lokal fibrinoliz ve inatçı hematüri gelişebilir; soğuk irrigasyon derin hipotermi yapar; işlem bitiminde litotomi bacakları hızla indirilirse ani venöz göllenme + sempatik blokajla ağır hipotansiyon oluşur (bacakları kademeli indir!). 5) Non-ürolojik ameliyatlarda BPH ilaçları (IFIS!) ve POUR tuzağı: Tamsulosin (ve diğer α1-blokerler) katarakt cerrahisinde İntraoperatif Gevşek İris Sendromu (IFIS) yapar — tek bir geçmiş doz bile risklidir, göz hekimine mutlaka bildir! Ayrıca ileri yaş BPH hastasında antikolinerjikler (Atropin/Skopolamin), Efedrin, intratekal/IV opioidler ve aşırı sıvı PACU’da ağrılı akut üriner retansiyon (POUR → hipertansiyon, ajitasyon, deliryum!) tetikler.',
  },
  cockpitHighlights: [
    {
      label: 'TURP Sendromu (3 Mekanizma)',
      value: '↓Na⁺ · Glisin Körlüğü · ↑NH₃',
      detail: 'Huzursuzluk, görme bulanıklığı/körlük, HT + bradikardi → akciğer ödemi, nöbet! Cerrahiyi DERHAL durdur!',
      tone: 'rose',
    },
    {
      label: 'Altın Standart & Sınırlar',
      value: 'T10 Spinal · ≤ 60 cm · < 60 dk',
      detail: 'Uyanık hasta en iyi monitördür! Bipolar/HoLEP (%0,9 SF) hiponatremiyi önler ama volüm yükü hâlâ olur!',
      tone: 'amber',
    },
    {
      label: 'Perforasyon & Obturator',
      value: 'Omuz Ağrısı · Spinal ✕ Obturator',
      detail: 'Dönüş ↓ + omuz/karın ağrısı = perforasyon! Obturator refleksi spinal engellemez (obturator blok veya GA+NMB)!',
      tone: 'indigo',
    },
    {
      label: 'Non-Ürolojik BPH',
      value: 'Tamsulosin (IFIS) · POUR',
      detail: 'Kataraktta Tamsulosin → IFIS bildir! PACU’da ajitasyon/HT = glob vezikale (mesane USG > 500–600 mL)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hipotonik İrrigasyon Sıvıları ve Emilim Mekaniği: Monopolar koter elektrik akımının dağılmaması için elektrolitsiz (non-iletken) sıvı gerektirir: %1,5 glisin (~200 mOsm/L), %3 sorbitol (~165 mOsm/L), %5 mannitol (~275 mOsm/L) veya (artık terk edilen) steril su (0 mOsm/L → masif intravasküler hemoliz!). Prostat kapsülü açılıp venöz sinüsler ortaya çıktığında hidrostatik basınç (torba yüksekliği!) etkisiyle dakikada ortalama 10–30 mL sıvı doğrudan kana geçer (1 saatte 1–2 L+!). Bipolar TURP ve HoLEP/GreenLight lazer ise %0,9 SF kullanabildiği için hipotonik glisin/hiponatremi sendromunu neredeyse tamamen ortadan kaldırır.',
    'TURP Sendromunun Bifazik Seyri & Ozmolal Gap: Erken fazda hızlı intravasküler sıvı yüklenmesi refleks hipertansiyon, bradikardi, göğüs ağrısı ve akciğer ödemi (özellikle ileri yaş KAH/KY hastasında!) oluşturur; ardından hipotonik sıvı interstisyuma/beyne geçip glisin nörotoksisitesi ve dilüsyonel hiponatremi (Na⁺ < 120 mEq/L) ile hipotansiyon, görme kaybı/geçici körlük (glisin retinada inhibitör nörotransmitterdir!), konfüzyon, nöbet ve koma gelişir. Emilen glisin plazma ozmolalitesine katkıda bulunduğu için ölçülen ozmolalite ile hesaplanan ozmolalite arasında belirgin “ozmolal gap” bulunur; karaciğerde amonyağa (NH₃) yıkımı ise Na⁺ düzelse bile uzamış komaya yol açabilir!',
    'BPH Hastasının İleri Yaş Komorbidite Yükü & Litotomi Fizyolojisi: TURP adayları sıklıkla > 65–70 yaş olup KAH, HT, KOAH, diyabet, KBH ve antikoagülan/antiagregan kullanımı sıktır. Litotomi pozisyonu venöz dönüşü geçici artırırken (kalp yetmezliğinde yüklenme!) diyaframı iterek FRC’yi azaltır; işlem sonunda bacakların ani indirilmesi ise özellikle spinal blok altında 500–800 mL kanın alt ekstremitelere göllenmesiyle ani ağır hipotansiyon yaratır.',
    'Tamsulosin (α1A-Bloker) / IFIS & Postoperatif Üriner Retansiyon (POUR): Selektif α1A-blokerler (Tamsulosin, Silodosin) iris dilatatör kasında atrofi yaparak katarakt cerrahisinde gevşek dalgalanan iris, ilerleyici miyozis ve iris prolapsusu (IFIS) oluşturur; ilaç haftalar önce kesilse bile risk devam eder. BPH’li hastada non-ürolojik ameliyatlarda antikolinerjikler, sempatomimetikler, intratekal/IV opioidler ve yüksek intraoperatif sıvı hacmi (> 750–1.000 mL) detrusor kontraktilitesini baskılayıp akut POUR oluşturur.',
  ],
  severityClassification: {
    title: 'BPH ve TURP Perioperatif Senaryoları ve Anestezi Stratejisi',
    rows: [
      {
        stage: 'Senaryo 1 — Standart Monopolar TURP (Prostat < 60–80 g · Hipotonik %1,5 Glisin)',
        criteria:
          'İleri yaş erkek ± KAH/HT/KOAH; monopolar rezeksiyon ile yüksek TURP sendromu riski.',
        anestheticImplication:
          'T10 SPİNAL ANESTEZİ (UYANIK MONİTÖR!) + İRRİGASYON ≤ 60 cm + SÜRE < 60 dk! Ağır sedasyondan kaçın (mental durum takibi!), normotermi sağla, bacakları yavaş indir!',
      },
      {
        stage: 'Senaryo 2 — Bipolar TURP veya HoLEP / Lazer Enükleasyon (%0,9 SF İrrigasyonu)',
        criteria:
          'Büyük prostat (> 80 g) veya antikoagüle/yüksek KVS riskli hasta; izotonik %0,9 SF irrigasyonu.',
        anestheticImplication:
          'HİPONATREMİ/GLİSİN RİSKİ YOK AMA VOLÜM YÜKÜ + HİPERKLOREMİK ASİDOZ VAR! KY/KAH hastasında akciğer ödemi ve soğuk irrigasyon hipotermisini izle; uzun HoLEP’te GA veya CSE/spinal seç!',
      },
      {
        stage: 'Senaryo 3 — Akut TURP Sendromu veya Mesane Perforasyonu (İntraoperatif Acil!)',
        criteria:
          'Huzursuzluk, görme bulanıklığı/körlük, HT+bradikardi, dispne, nöbet, Na⁺ < 120–125 VEYA ani omuz/alt karın ağrısı + dönüş ↓.',
        anestheticImplication:
          'CERRAHİYİ DERHAL DURDUR! Kan gazı Na⁺ + ozmolalite + NH₃ bak; nöbet/ağır nörolojide %3 NaCl 100–150 mL bolus! Volüm yükünde Furosemid + O₂/PEEP; intraperitoneal perforasyonda laparotomi!',
      },
      {
        stage: 'Senaryo 4 — Non-Ürolojik Cerrahiye Gelen BPH Hastası (Katarakt / Ortopedi / Genel Cerrahi)',
        criteria:
          'Kronik Tamsulosin/Doksazosin/Finasterid kullanımı; ileri yaş ve akut POUR / zor kateterizasyon riski.',
        anestheticImplication:
          'KATARAKTTA IFIS BİLDİR! Antikolinerjik (Atropin/Skopolamin) ve aşırı sıvı/uzun intratekal opioidten kaçın; PACU’da ajitasyon/HT gelişirse mesane USG ile POUR dışla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Monopolar TURP’ta T10 Spinal Anestezi Seç, Ağır Sedasyon Verme ve ≤ 60 cm / < 60 dk Sınırını Koru',
      content:
        'Spinal anestezi (T10 seviyesi) monopolar TURP’ta altın standarttır; çünkü uyanık hastada TURP sendromunun ilk belirtileri (huzursuzluk, esneme, baş ağrısı, görme bulanıklığı/ışık çakması, bulantı) ve mesane perforasyonunun erken belirtisi (omuz/karın ağrısı) saniyeler içinde fark edilir — bu nedenle derin Midazolam/Propofol sedasyonundan kaçın! İrrigasyon torbasının hasta seviyesinden ≤ 60 cm yüksekte kalması ve rezeksiyonun < 60 dakikada bitirilmesi cerrahi ekiple aktif olarak takip edilir.',
    },
    {
      number: 2,
      title: 'Semptomatik TURP Sendromunda Cerrahiyi Durdur; %3 NaCl’yi Yalnızca Ağır Nörolojik Semptomda Titre Et',
      content:
        'Şüpheli TURP sendromunda ilk adım cerrahiyi derhal sonlandırmak (hızlı hemostaz!), tüm IV sıvıları kısıtlamak ve acil arteriyel kan gazı (direkt ISE Na⁺!), serum ozmolalitesi ve amonyak (NH₃) almaktır. Hafif-orta semptomda (Na⁺ > 120, nöbet/koma yok) sıvı kısıtlaması + IV Furosemid (20–40 mg, akciğer ödemi varsa) çoğu zaman yeterlidir; ağır nörolojik bulgu (nöbet, koma, solunum depresyonu, Na⁺ < 120) varsa derhal %3 NaCl 100–150 mL IV (10–20 dk’da; ilk saatte Na⁺’u 4–6 mEq/L yükselt!) verilir. Hızlı kronik ODS riski akut TURP’ta düşük olsa da 24 saatlik artış ≤ 8–10 mEq/L ile sınırlandırılır.',
    },
    {
      number: 3,
      title: 'Mesane Perforasyonu, Obturator Refleks ve Prostat Fibrinolizini Erken Tanı',
      content:
        'İrrigasyon dönüş sıvısı belirgin azalır, alt karın sertleşir veya uyanık hasta ani omuz/üst karın ağrısı ve bulantı tanımlarsa mesane/kapsül perforasyonu gelişmiştir (ekstraperitoneal olanlar genelde Foley drenajıyla izlenir; intraperitoneal perforasyon acil cerrahi onarım gerektirir!). Lateral duvar/geniş rezeksiyonda obturator sinir uyarısıyla ani bacak kasılması (mesane delinmesi!) oluyorsa spinal anestezi bunu engelleyemez — USG kılavuzlu obturator sinir bloğu veya derin NMB ile genel anesteziye geçilir. Prostat yatağından durmayan pıhtısız sızıntıda lokal fibrinoliz (ürokinaz salınımı) ve hipotermik koagülopati akla gelmelidir (Traneksamik Asit yalnız üst üriner sistem pıhtı obstrüksiyonu riski tartılarak/cerrahla görüşülerek değerlendirilir!).',
    },
    {
      number: 4,
      title: 'Non-Ürolojik Ameliyatlarda BPH Hastasında IFIS, Hipotansiyon, Zor Kateterizasyon ve POUR’u Yönet',
      content:
        'Katarakt ameliyatı olacak her erkek hastada geçmişte dahi Tamsulosin/α1-bloker kullanımı mutlaka sorgulanıp oftalmoloğa bildirilir (IFIS hazırlığı!). Non-ürolojik ameliyatlarda BPH’li hastada antikolinerjiklerden (Atropin, Skopolamin, Feniramin), gereksiz yüksek doz nöroaksiyel morfinden ve aşırı kristaloid yüklemesinden kaçın; PACU’da ani hipertansiyon, taşikardi/bradikardi veya ajitasyon/deliryum geliştiğinde analjezik/antihipertansif vermeden önce yatak başı mesane USG ile glob vezikale (POUR > 500–600 mL) kontrol et! Foley takılırken direnç varsa zorlama (üretral travma/false passage → üroloji/Coudé uçlu sonda!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Sodyum & Ozmolalite (Monopolar TURP)',
      direction: 'stable',
      target: 'Na⁺ ≥ 130 mEq/L (Acil Eşik < 120–125) · Ağır Semptomda %3 NaCl (+4–6 mEq/L)',
      rationale:
        'Akut hipo-ozmolar beyin ödemini ve nöbet/herniasyonu önler; ozmolal gap > 10–20 glisin emilimini doğrular.',
    },
    {
      parameter: 'Volüm Durumu & Litotomi Hemodinamisi (İleri Yaş KAH / KY)',
      direction: 'avoid_swing',
      target: 'Kısıtlı IV Kristaloid (İrrigasyon Emilimini Hesapla!) · Bacakları Yavaş İndir',
      rationale:
        'Aşırı IV sıvı + irrigasyon emilimi akciğer ödemi; litotomi bacaklarının ani indirilmesi ise derin hipotansiyon yapar.',
    },
    {
      parameter: 'Vücut Sıcaklığı & Mesane Drenajı',
      direction: 'stable',
      target: 'Kor Sıcaklığı ≥ 36,0 °C (Isıtılmış İrrigasyon) · Sürekli Açık 3-Yollu Foley',
      rationale:
        'Hipotermi koagülopatiyi ve miyokard iskemisini, tıkalı sonda ise ağrı/hipertansiyon ve kanamayı artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Monopolar TURP’ta Derin Sedasyon, Ringer Laktat (Akut TURP Hiponatremisinde!) & Steril Su İrrigasyonu',
        detail:
          'Derin sedasyon erken TURP sendromu/perforasyon bulgularını gizler; Laktatlı Ringer hipotoniktir (Na⁺ 130) ve akut beyin ödemini derinleştirir; steril su masif hemoliz yapar.',
        alternative: 'Uyanık T10 spinal anestezi, izotonik/hipertonik (%3 NaCl) sıvı stratejisi ve mümkünse Bipolar/HoLEP (%0,9 SF).',
      },
      {
        agent: 'BPH Hastasında Gereksiz Antikolinerjikler (Atropin, Skopolamin, Feniramin) & Aşırı İntratekal Morfin',
        detail:
          'Detrusor kasılmasını bloke ederek şiddetli akut postoperatif üriner retansiyon (POUR) ve yaşlıda antikolinerjik deliryum tetikler.',
        alternative: 'NMB geri döndürmede Sugammadeks (Atropin/Neostigmin yerine!), kısa etkili spinal Fentanil ve dengeli kısıtlı sıvı.',
      },
      {
        agent: 'TURP Sırasında / Hemen Sonrasında Kontrolsüz NSAİİ & Erken Antikoagülan Yeniden Başlatma',
        detail:
          'Açık vasküler prostat yatağında masif hematüri ve pıhtı retansiyonu riskini artırır.',
        alternative: 'Parasetamol ve üroloji onayıyla kademeli antikoagülan/antiagregan dönüşü.',
      },
    ],
    caution: [
      {
        agent: 'Traneksamik Asit (TXA — Prostatik Kanama / Hematüride)',
        detail:
          'Sistemik kanamayı azaltabilir ancak üst üriner sistem kanamasında üreterde sert erimeyen pıhtı obstrüksiyonu yapabilir; aktif prostat yatağı kanamasında üroloji ile ortak karar verilir.',
        alternative: 'Önce normotermi, traksiyon/mesane irrigasyonu, koagülasyon/fibrinojen düzeltmesi ve cerrahi hemostaz.',
      },
      {
        agent: 'Spinal Anestezi (İleri Yaş + Tamsulosin / Antihipertansif / Ciddi AS)',
        detail:
          'Yüksek spinal blok (> T8) hem hipotansiyonu derinleştirir hem de mesane perforasyonu ağrısını maskeler.',
        alternative: 'Düşük-orta doz hiperbarik Bupivakain + Fentanil ile tam T10 seviyesi, erken düşük doz Fenilefrin/Noradrenalin.',
      },
    ],
    preferred: [
      {
        agent: 'T10 Seviyesi Spinal Anestezi (Ağır Sedasyonsuz) + Isıtılmış İrrigasyon + Aktif Hasta Isıtma',
        detail:
          'Erken TURP sendromu ve perforasyon tanısında en yüksek güvenliği sunar, tromboemboli ve kan kaybını azaltır.',
      },
      {
        agent: '%3 Hipertonik NaCl (Ağır Nörolojik TURP Krizinde) & IV Furosemid (Akut Volüm Yükünde)',
        detail:
          'Akut beyin ödemi/nöbette 100–150 mL %3 NaCl bolusu hayat kurtarır; volüm yükü/akciğer ödeminde Furosemid hızlı dekonjesyon sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'α1-Blokerler (Tamsulosin, Alfuzosin, Silodosin, Doksazosin)',
        action: 'individualize',
        actionLabel: 'Kataraktta MUTLAKA Bildir (IFIS!) · Majör Cerrahide Ortostatik Hipotansiyon İzle',
        timing: 'Katarakt öncesi kesmek IFIS’i önlemez (oftalmoloğa bildir!); non-ürolojik ameliyatlarda POUR’u azaltmaya yardımcı olabildiğinden çoğu vakada sürdürülür',
        rationale:
          'İndüksiyonda/spinalde vazodilatasyon yapabilir ancak ani kesim postoperatif üriner retansiyonu artırabilir.',
      },
      {
        drugClass: '5α-Redüktaz İnhibitörleri (Finasterid, Dutasterid)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam (Prostat Vaskülaritesini ve TURP Kanamasını Azaltır!)',
        timing: 'Ameliyat sabahı alınabilir',
        rationale:
          'Hemodinamik yan etkisi yoktur ve TURP sırasındaki kan kaybını azaltıcı etki gösterir.',
      },
      {
        drugClass: 'Antikoagülanlar & Antiagreganlar (Warfarin, DOAC, Klopidogrel, Aspirin)',
        action: 'hold',
        actionLabel: 'TURP Yüksek Kanama Risklidir — Kılavuz Süresince Kes (Yüksek Trombozda Bipolar / HoLEP + Aspirin Değerlendir)',
        timing: 'DOAC/Warfarin/P2Y12 inhibitörleri işlem öncesi kesilir; yüksek KVS riskinde üroloji ile HoLEP/lazer ve Aspirin devamı planlanır',
        rationale:
          'Prostat yatağındaki masif postoperatif kanama ve pıhtı tamponadını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Tedavi Edilmemiş İdrar Yolu Enfeksiyonu / Ürosepsis, Kontrolsüz Kalp Yetersizliği / Akut Koroner Sendrom veya TURP İçin Düzeltilmemiş Antikoagülasyon / Koagülopati',
      decision: 'defer',
      decisionLabel: 'Elektif TURP’u Ertele · Önce Kültür / KVS & Hemostaz Optimizasyonu',
      detail:
        'Enfekte prostatta rezeksiyon hızla gram-negatif septik şok, aktif antikoagülasyon ise masif kanama yapar.',
    },
    {
      condition: 'Steril İdrar Kültürü, Stabil KVS/Solunum Durumu, Normal Na⁺/K⁺ ve Uygun Antitrombotik Penceresi',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (T10 Spinal · ≤ 60 cm / < 60 dk · Bipolar Tercihi)',
      detail:
        'Uyanık T10 spinal anestezi ve proaktif süre/irrigasyon takibiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İleri Yaş KVS & BPH Taraması: KAH, KY/EF (volüm yükü toleransı!), KOAH, KBH, antikoagülan/antiagregan, Tamsulosin kullanımı (katarakt varsa IFIS!), zor kalça/omurga (litotomi & spinal!) ve prostat hacmi/cerrahi tipi (monopolar vs bipolar/HoLEP!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Kreatinin/eGFR, bazal Na⁺ ve K⁺, tam kan (Hb/trombosit — kanama takibi!), koagülasyon (INR/aPTT), taze idrar kültürü (zorunlu!), 12-derivasyon EKG ve büyük prostat/anemi varsa kan grubu/cross-match.',
      ],
      optimizationAndConsults: [
        'Antikoagülan kesim penceresi ve antibiyotik profilaksisi doğrulanır; kalp yetmezliği veya büyük (> 80 g) prostatı olan hastada üroloji ile Bipolar TURP / HoLEP (%0,9 SF) tercihi konuşulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'T10 Seviyesi Spinal Anestezi (1. Tercih — Ağır Sedasyonsuz!): Uyanık hastayla periyodik konuşarak mental durum, görme ve omuz/karın ağrısı izlenir. Koagülopati, hasta reddi, çok uzun HoLEP veya obturator refleks riskinde genel anestezi (derin NMB!) seçilir.',
      ],
      monitoringAndAccess: [
        'Standart ASA + Kor Sıcaklığı + Yüksek KVS Riskinde Arteriyel Hat: Monopolar TURP’ta torba yüksekliği (≤ 60 cm) ve rezeksiyon süresi (< 60 dk) kronometreyle izlenir; şüpheli semptomda anında kan gazı (Na⁺) alınır.',
      ],
      airwayManagement: [
        'Genel Anestezide Sessiz TURP Sendromu Uyanıklığı: Hasta uyuduğu için erken huzursuzluk/görme kaybı görülmez — açıklanamayan hipertansiyon + bradikardi, ardından hipotansiyon, artmış hava yolu basıncı (akciğer ödemi!) veya uyanmada gecikme/midriyazis geliştiğinde derhal kan gazı Na⁺ bakılır!',
      ],
      inductionAndMaintenance: [
        'Kısıtlı Dengeli IV Sıvı & Normotermi: İrrigasyon emilimi hesaba katılarak aşırı IV sıvı verilmez; aktif ısıtma + ısıtılmış irrigasyon sıvısı kullanılır; antibiyotik profilaksisi insizyon/rezeksiyon öncesi verilir.',
      ],
      ventilationFluidPosition: [
        'Litotomi Pozisyonu & Bacak İndirme Kuralı: Peroneal/safen sinir basısı önlenir, bacaklar simetrik yükseltilir ve ameliyat sonunda (özellikle spinal blokta!) kademeli olarak indirilirken KB yakından izlenir.',
      ],
      emergenceAndExtubation: [
        'Genel Anestezide Geç Uyanma = TURP Sendromu / Hiperamonyemi Dışla!: Uyanmada gecikme, konfüzyon, pupiller dilatasyon veya nöbet varsa derhal Na⁺, glikoz, kan gazı ve serum amonyak (NH₃) ölçülür.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da İlk 2–4 Saat Gecikmiş TURP Sendromu & Kanama İzlemi: İrrigasyon sıvısı ekstravazasyon alanından postoperatif dönemde de emilmeye devam edebildiğinden gecikmiş hiponatremi, hiperamonyemi, pıhtı retansiyonu (3-yollu Foley tıkanıklığı!), hipotermi ve bakteriyemi/titreme yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Spazm & Ağrı Kontrolü: Mesane spazmı (Foley balon iritasyonu!) şiddetli ağrı ve hipertansiyona yol açabilir — Parasetamol, düşük doz titre opioid ve gerekirse kısa etkili antimuskarinik/belladonna (yaşlıda deliryum riskini gözeterek!) kullanılır; erken dönemde NSAİİ ✕.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Non-Ürolojik Cerrahi Sonrası POUR Yönetimi: İdrar yapamayan veya PACU’da ani ajitasyon/hipertansiyon gelişen BPH hastasında mesane USG yapılır; > 500–600 mL ise steril aralıklı/kalıcı kateterizasyon uygulanır (direnç varsa zorlamadan üroloji!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'bph-turp-special-pearls',
      title: 'BPH & TURP’ta 4 Kritik Ameliyathane İncisi (Glisin · Obturator · Bipolar · IFIS)',
      badge: 'Üroloji & Geriatri',
      tone: 'indigo',
      items: [
        '1. Görme Kaybı + Normalleşen Na⁺ Ama Süren Koma = Glisin & Amonyak: %1,5 glisin retinada geçici körlük/bulanıklık yapar (24 saatte kendiliğinden düzelir); karaciğerde amonyağa dönüşümü ise serum Na⁺ normale dönse bile saatlerce süren hiperamonyemik ensefalopatiye yol açabilir (NH₃ ölç!).',
        '2. Spinal Anestezi Obturator Sinir Refleksini DURDURMAZ: Obturator sinir mesane lateral duvarına komşu geçer ve koter akımı doğrudan periferik siniri uyardığı için spinal blok altında dahi ani bacak sıçraması/mesane perforasyonu olur → USG obturator sinir bloğu veya derin NMB ile genel anestezi!',
        '3. Bipolar TURP / HoLEP = Sıfır Hiponatremi Ama Sıfır Komplikasyon Değil: %0,9 SF irrigasyonu TURP sendromu hiponatremisini engeller ancak yine de litrelerce sıvı emilerek kalp yetmezliği hastasında akut akciğer ödemi ve hiperkloremik metabolik asidoz oluşturabilir!',
        '4. Katarakt + Tamsulosin (IFIS) & PACU Ajitasyonu (POUR): Tek bir geçmiş Tamsulosin dozu bile kataraktta IFIS yapar — göz cerrahına bildir! Non-ürolojik ameliyat sonrası PACU’da açıklanamayan hipertansiyon + ajitasyonun en sık ve kolay çözülen nedeni BPH’li hastadaki glob vezikaledir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut TURP Sendromu veya Mesane Perforasyonu Krizi',
    subtitle: 'İlk 60 Saniyede Cerrahiyi Durdurma, Hava Yolu/Oksijenasyon, %3 NaCl ve Perforasyon Yönetimi',
    triggers: [
      'Monopolar TURP’ta > 60 dk rezeksiyon, > 60 cm torba yüksekliği veya açık prostatik venöz sinüslerden > 1–2 L hipotonik %1,5 glisin emilimi',
      'Kapsül/mesane duvarı perforasyonu (veya obturator sinir refleksiyle ani bacak adduksiyonu)',
    ],
    recognition: [
      'TURP SENDROMU: Uyanık hastada ani huzursuzluk, esneme, görme bulanıklığı/geçici körlük, bulantı, hipertansiyon + bradikardi, ardından hipoksemi/akciğer ödemi, hipotansiyon, konfüzyon, nöbet/koma ve Na⁺ < 120–125 mEq/L.',
      'MESANE PERFORASYONU: İrrigasyon dönüşünün belirgin azalması, alt karın distansiyonu/sertliği, ani şiddetli omuz/üst karın ağrısı, terleme, bradikardi ve açıklanamayan hipotansiyon.',
    ],
    immediateSteps: [
      '1. CERRAHİYİ DERHAL DURDUR: Üroloji ekibini anında uyar, rezeksiyonu ve hipotonik irrigasyonu kes (hızlı pıhtılaştırma/Foley traksiyonla hemostaz sağla!).',
      '2. OKSİJENASYON & ACİL LABORATUVAR: %100 O₂ ver (solunum depresyonu, ağır akciğer ödemi veya GKS ≤ 8 ise derhal entübe et + PEEP!); acil arteriyel kan gazı (Na⁺, K⁺, pH, Hb!), serum ozmolalitesi ve amonyak (NH₃) gönder; tüm hipotonik/Laktatlı Ringer IV sıvıları kes!',
      '3. NÖBET / AĞIR NÖROLOJİK BULGUDA %3 NaCl · VOLÜM YÜKÜNDE FUROSEMİD: Nöbet (IV Midazolam 2–5 mg), koma veya ağır semptomatik hiponatremide (Na⁺ < 120) DERHAL %3 NaCl 100–150 mL IV (10–20 dk’da; gerekirse 2 kez tekrarla → ilk saatte Na⁺ +4–6 mEq/L, 24 saatte ≤ 8–10 mEq/L!) uygula; akciğer ödemi/hipervolemide IV Furosemid 20–40 mg + PEEP/Nitrogliserin ekle! İntraperitoneal mesane perforasyonu doğrulanırsa acil laparotomi onarımına geç!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=hyponatremia',
    portalEmergencyLabel: 'Hiponatremi & Akut %3 NaCl Yönetim Protokolünü Aç',
  },
  quickChecklist: [
    'Cerrahi tipi (monopolar %1,5 glisin vs bipolar/HoLEP %0,9 SF), bazal Na⁺/K⁺, steril idrar kültürü ve antikoagülan kesim penceresi doğrulandı',
    'Monopolar TURP’ta T10 spinal anestezi (ağır sedasyonsuz!), irrigasyon torbası ≤ 60 cm ve rezeksiyon süresi < 60 dk sınırı ekipçe teyit edildi',
    'Isıtılmış irrigasyon, aktif hasta ısıtma, kısıtlı IV sıvı ve acil %3 NaCl + Furosemid hazır bulunduruldu',
    'Litotomi sinir koruması ve işlem sonunda bacakların kademeli indirilmesi planlandı; lateral duvarda obturator refleks riski gözetildi',
    'Non-ürolojik BPH hastasında Tamsulosin/IFIS (katarakt!) bildirimi yapıldı ve antikolinerjik/POUR (PACU mesane USG!) koruması sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hiponatremi (Akut TURP Sendromu · %3 NaCl Bolus Kuralları & ODS Koruması)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akut Akciğer Ödemi (TURP / Bipolar Hipervolemik Pulmoner Ödem Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Koroner Arter Hastalığı (İleri Yaş TURP Hastasında KVS & Antitrombotik Denge)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'KVS',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (İrrigasyon Emilimi & Litotomi Volüm Hassasiyeti)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'KVS',
    },
    {
      label: 'Sodyum Bozuklukları Yoğun Bakım & Perioperatif İnfografiği (TURP %3 NaCl Simülatörü)',
      href: '#infografik=sodium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Sodyum / %3 Hipertonik NaCl Protokolü (Ağır TURP Beyin Ödemi & Nöbet Tedavisi)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (TURP Hipervolemi & Akciğer Ödemi Dekonjesyonu)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Atropin Protokolü (BPH Hastasında Akut Üriner Retansiyon — POUR Uyarısı!)',
      href: '#tedavi=atropine',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit Protokolü (Prostatik Fibrinoliz vs Üst Üriner Pıhtı Riski)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Anesthesia for Urologic Surgery, BPH & TURP Syndrome.',
      type: 'textbook',
      note: 'T10 spinal anestezi avantajı, %1,5 glisin retinal toksisitesi/hiperamonyemi/ozmolal gap, ≤ 60 cm / < 60 dk kuralı, mesane perforasyonu ve obturator sinir refleksi.',
    },
    {
      citation:
        'Gravenstein D. Transurethral resection of the prostate (TURP) syndrome: a review of the pathophysiology and management. Anesth Analg. 1997;84(2):438–446 & Cornu JN et al. EAU Guidelines on Management of Non-Neurogenic Male LUTS / BPH (2024).',
      type: 'guideline',
      note: 'Monopolar vs Bipolar/HoLEP güvenliği, %3 NaCl ve diüretik yönetimi, Tamsulosin IFIS uyarısı ve postoperatif üriner retansiyon (POUR) önlemleri.',
    },
  ],
};
