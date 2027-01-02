import { ComorbidityDefinition } from '../../types/comorbidities';

export const wiskottAldrichSyndrome: ComorbidityDefinition = {
  id: 'wiskott-aldrich-syndrome',
  name: 'Wiskott-Aldrich Sendromu — WAS (ORPHA:906 · Mikrotrombositopeni · Kombine İmmün Yetmezlik · Egzama · Işınlanmış & CMV-Negatif Kan · Splenektomi OPSI & EBV Lenfoma)',
  englishName: 'Wiskott-Aldrich Syndrome — WAS (ORPHA:906)',
  shortCode: 'Wiskott-Aldrich (WAS)',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['romatolojik_immunolojik', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:906',
  aliases: [
    'Wiskott-Aldrich',
    'Wiskott-Aldrich Syndrome',
    'Wiskott-Aldrich Sendromu',
    'WAS',
    'WASP',
    'XLT',
    'X-Linked Thrombocytopenia',
    'Mikrotrombositopeni',
    'TA-GvHD',
    'Işınlanmış Kan',
    'ORPHA:906',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:906) · X’e Bağlı Triad: Ağır Mikrotrombositopeni (MPV < 6–7 fL) + Kombine T/B İmmün Yetmezlik + Ağır Egzama!',
      tone: 'rose',
    },
    {
      label: 'TÜM KAN ÜRÜNLERİ ZORUNLU: GAMA-IŞINLANMIŞ (TA-GvHD %90+ Ölümcül!) + LÖKOSİT-FİLTRELİ (CMV-NEGATİF!) · Akraba Kanı ✕!',
      tone: 'amber',
    },
    {
      label: 'Hem Düşük Hem İşlevsiz Trombosit → Nöraksiyel · IM · Kör Nazal · NSAİİ KESİN ✕! · Majör ≥ 50 bin / Nöroşirürji ≥ 100 bin!',
      tone: 'indigo',
    },
    {
      label: 'Splenektomi = Ekstrem OPSI Sepsisi · %40–70 Otoimmünite (AİHA / Steroid Stres Dozu!) · %10–15 EBV Lenfoma (Mediastinal Kitle!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ESID / IUIS Primary Immunodeficiency Consensus · BSH Irradiated Blood Guidelines · Orphanet (ORPHA:906) · Stoelting 8th Ed.',
  summary:
    'X’e bağlı resesif WAS geni (WASP proteini) mutasyonuna bağlı Wiskott-Aldrich sendromu (ORPHA:906); küçük ve işlevsiz trombositlerle seyreden ağır mikrotrombositopeni (MPV < 6–7 fL), kombine T ve B hücre immün yetmezliği, şiddetli enfekte egzama, %40–70 otoimmünite (AİHA, vaskülit, IgA nefropatisi) ve %10–15 EBV ilişkili lenfoma ile karakterizedir. Perioperatif anestezi güvenliği; tüm hücresel kan ürünlerinin mutlaka gama-ışınlanmış ve lökosit-filtreli (CMV-güvenli!) olmasına, maksimum steril bariyer/OPSI korumasına, nöraksiyel/IM/NSAİİ yasağına, kronik steroid stres dozuna ve lenfoma biyopsisinde anterior mediastinal kitle taramasına dayanır.',
  redFlagBanner: {
    title: 'Wiskott-Aldrich Sendromunda (ORPHA:906) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) TÜM ES & TROMBOSİTLER MUTLAKA GAMA-IŞINLANMIŞ (Irradiated) + LÖKOSİT-FİLTRELİ (CMV-Güvenli!) OLMALIDIR — Akraba Kanı KESİN ✕!: Ağır T-hücre immün yetmezliği (ve KİT/gen tedavisi adaylığı!) nedeniyle ışınlanmamış tek bir ES veya trombosit ünitesi dahi %90+ ölümcül Transfüzyon İlişkili Graft-versus-Host Hastalığı (TA-GvHD) ve fatal CMV pnömonisi/hepatiti yapar! Akrabadan direkt kan bağışı HLA duyarlılaşmasıyla küratif KİT şansını yok eder — kan bankasına yazılı kırmızı uyarı ver! 2) Ağır Mikrotrombositopeni + Trombosit Disfonksiyonu — Nöraksiyel, IM, Kör Nazal & NSAİİ KESİN ✕!: May-Hegglin’in tam tersine WAS’ta trombositler hem çok küçük (MPV < 6–7 fL) ve az (< 20–50 bin) hem de işlevsizdir → yüksek İKK ve GİS/cerrahi kanama riski vardır! Nöraksiyel blok, IM enjeksiyon, kör nazal entübasyon, rektal prob ve NSAİİ/Aspirin KESİN ✕! İnsizyon öncesi ışınlanmış + lökodeplete aferez trombositle majör cerrahide ≥ 50.000/µL (nöroşirürji ≥ 100.000/µL) hedefle + TXA! 3) Ekstrem Enfeksiyon / Splenektomi OPSI Sepsisi & Şiddetli Egzamalı Cilt Bariyeri: Kombine T/B immün yetmezliği (+ splenektomi yapılmışsa kapsüllü bakterilere karşı fulminan OPSI!) ölümcül perioperatif sepsis yaratır! Tüm IV/arteriyel/santral hatlarda maksimum steril bariyer uygula, çatlak/S. aureus kolonize egzamalı deriden mümkünse sağlam bölge seç (sert flaster deriyi soyar — silikon bant kullan!) ve post-op en hafif ateş/hipotansiyonda dakikalar içinde geniş spektrumlu IV antibiyotik (Seftriakson / Piperasilin-Tazobaktam / Meropenem ± Vankomisin!) başla! 4) %40–70 Otoimmünite (Sıcak AİHA · Vaskülit · IgA Nefropatisi) & Kronik Steroid Stres Dozu: WAS hastalarının büyük kısmında sıcak AİHA (cross-match güçlüğü!), otoimmün nötropeni, vaskülit veya böbrek tutulumu bulunur ve kronik kortikosteroid / IVIG / Rituksimab / Siklosporin alırlar → perioperatif HPA koruması için stres doz IV Hidrokortizon, böbrek/NMB (Siklosporin TOF!) ve AİHA kan bankası hazırlığını unutma! 5) %10–15 EBV İlişkili Lenfoma — Biyopsi / Cerrahi Öncesi ANTERİOR MEDİASTİNAL KİTLE Tara!: WAS’ta özellikle EBV pozitif B-hücreli lenfoma ve lösemi insidansı çok yüksektir — lenf nodu biyopsisi veya genel anestezi öncesi dispne/ortopne/SVC bulgusu sorgulayıp güncel akciğer grafisi/toraks BT ile anterior mediastinal kitle (indüksiyonda hava yolu/SVC kollapsı!) mutlaka dışla!',
  },
  cockpitHighlights: [
    {
      label: 'Kan Güvenliği (Hayati!)',
      value: 'Işınlanmış + CMV-Güvenli',
      detail: 'Işınlanmamış ES/Plt = %90+ ölümcül TA-GvHD & fatal CMV! Akraba kanı ✕ (KİT reddi)! Barkodu çift kontrol et!',
      tone: 'rose',
    },
    {
      label: 'Mikrotrombositopeni',
      value: 'MPV < 6–7 · Nöraksiyel ✕!',
      detail: 'Küçük + işlevsiz trombositler! Majör ≥ 50 bin / nöroşirürji ≥ 100 bin (ışınlı aferez!) + TXA · IM/nazal/NSAİİ ✕!',
      tone: 'amber',
    },
    {
      label: 'İmmün Yetmezlik & Egzama',
      value: 'OPSI · Steril Bariyer · Silikon',
      detail: 'Kombine T/B eksikliği + splenektomi OPSI! Çatlak/enfekte egzamada sağlam cilt + silikon bant · Ateşte acil geniş Ab!',
      tone: 'indigo',
    },
    {
      label: 'Otoimmünite & Lenfoma',
      value: 'Steroid · AİHA · Mediastinal BT',
      detail: '%40–70 otoimmünite → stres doz Hidrokortizon + böbrek/AİHA taraması · %10–15 EBV lenfoma → mediastinal kitle dışla!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'WASP Proteini, Aktin Hücre İskeleti & Mikrotrombositopeni: X kromozomundaki WAS geninin kodladığı WASP proteini yalnızca hematopoetik hücrelerde eksprese olur ve aktin hücre iskeleti polimerizasyonunu yönetir. Yokluğunda trombositler kemik iliğinde küçük/kırılgan üretilip dalakta hızla yıkılır (mikrotrombositopeni: MPV < 6–7 fL, Plt sıklıkla 5–40 bin) ve adezyon/agregasyon fonksiyonu da bozulur; ağır formlar klasik WAS, daha hafif mutasyonlar X’e bağlı trombositopeni (XLT) yapar.',
    'Kombine T ve B Hücre Primer İmmün Yetmezliği (TA-GvHD & Fırsatçı Sepsis): İmmünolojik sinaps ve kemotaksis bozulduğu için hem hücresel (T/NK — viral: CMV, EBV, HSV; fungal: Pneumocystis jirovecii, Candida!) hem hümoral (B hücre — polisakkarit kapsüllü bakteriler: S. pneumoniae, H. influenzae, N. meningitidis; düşük IgM, yüksek IgA/IgE!) savunma çöker. T-hücre yokluğu nedeniyle ışınlanmamış kan ürünleri ölümcül TA-GvHD oluşturur.',
    'Şiddetli Egzama, Otoimmünite & EBV Lenfoma: Atopik dermatit benzeri yaygın çatlak/kanamalı egzama Staphylococcus aureus ve HSV kolonizasyonuyla kateter/yara sepsisine zemin hazırlar. Vakaların %40–70’inde otoimmün hemolitik anemi (AİHA), vaskülit, inflamatuvar bağırsak hastalığı veya IgA nefropatisi; %10–15’inde ise EBV ilişkili lenfoma (anterior mediastinal/ekstranodal kitle!) gelişir.',
    'Küratif Tedavi (HSCT / Gen Tedavisi) & Splenektomi İkilemi: Küratif tedavi allojenik KİT veya otolog lentiviral gen tedavisidir (bu nedenle HLA alloimmünizasyonundan kaçınmak hayati önem taşır!). Splenektomi trombosit sayısını artırabilir ancak KİT yapılmamış hastada ömür boyu fulminan OPSI sepsisi riskini dramatik yükseltir.',
  ],
  severityClassification: {
    title: 'Wiskott-Aldrich Sendromu Klinik Ağırlığı ve Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Fenotip 1 — Hafif XLT (X’e Bağlı Trombositopeni · Hafif Egzama · Belirgin İmmün Yetmezlik Yok)',
        criteria:
          'Mikrotrombositopeni (Plt 20–60 bin, MPV < 7 fL), enfeksiyon/otoimmünite minimal.',
        anestheticImplication:
          'Işınlanmış + lökodeplete aferez trombosit (majör ≥ 50 bin) + TXA; nöraksiyel/IM/nazal/NSAİİ ✕; standart asepsi üstü özen.',
      },
      {
        stage: 'Fenotip 2 — Klasik WAS (Ağır Mikrotrombositopeni · Ağır İmmün Yetmezlik · Yaygın Egzama)',
        criteria:
          'Plt < 20–30 bin, tekrarlayan enfeksiyonlar, IVIG + TMP-SMX/antiviral profilaksi, KİT/gen tedavisi adayı.',
        anestheticImplication:
          'ZORUNLU IŞINLANMIŞ + CMV-GÜVENLİ (Akraba Dışı!) KAN · Maksimum steril bariyer · Silikon bant · Majör ≥ 50 / Nöro ≥ 100 bin!',
      },
      {
        stage: 'Fenotip 3 — WAS + Otoimmünite (AİHA · Vaskülit · IgA Nefropatisi) veya Post-Splenektomi',
        criteria:
          'Kronik steroid/immünsüpresyon, pozitif Coombs (AİHA cross-match!), böbrek tutulumu veya ekstrem OPSI riski.',
        anestheticImplication:
          'Stres doz IV Hidrokortizon + Siklosporin TOF/böbrek koruması + AİHA kan bankası hazırlığı + ateşte dakikalar içinde geniş spektrumlu Ab!',
      },
      {
        stage: 'Fenotip 4 — WAS + EBV Lenfoma / Mediastinal Kitle veya Aktif İntrakraniyal / GİS Kanama',
        criteria:
          'Ortopne/stridor/SVC basısı şüphesi veya acil kanama/sepsis tablosu.',
        anestheticImplication:
          'MEDİASTİNAL KİTLEDE SPONTAN SOLUNUMU KORU (NMB/Sırtüstü Kollaps ✕!) · Acil ışınlanmış aferez trombosit + TXA + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tüm Hücresel Kan Ürünlerini Gama-Işınlanmış + Lökosit-Filtreli (CMV-Güvenli) ve Akraba Dışı Olarak Çift Doğrula',
      content:
        'Ameliyat öncesi kan bankasına yazılı “Wiskott-Aldrich Sendromu — Yalnızca 25 Gy GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ (CMV-Güvenli), Akraba Dışı ES ve Tek Donör Aferez Trombosit” istemi verilir. Transfüzyon öncesi her torbanın ışınlama etiketi (radyasyon indikatörü!) ameliyathanede iki kişiyle kontrol edilir!',
    },
    {
      number: 2,
      title: 'Mikrotrombositopeni + Trombosit Disfonksiyonu Nedeniyle Nöraksiyel, IM, Kör Nazal ve NSAİİ’yi Kesin Yasakla',
      content:
        'WAS’ta trombositler hem sayıca çok düşük hem fonksiyonel olarak bozuktur. İnsizyondan hemen önce ışınlanmış aferez trombositle majör cerrahide ≥ 50.000/µL, nöroşirürjide ≥ 100.000/µL hedeflenir + TXA eklenir; nöraksiyel blok, IM enjeksiyon, kör nazal entübasyon, rektal prob ve NSAİİ/Aspirin kesinlikle yasaktır.',
    },
    {
      number: 3,
      title: 'Maksimum Steril Bariyer, Egzamalı Cilt Koruması & Splenektomi / İmmün Yetmezlik Sepsis Alarmını Uygula',
      content:
        'Tüm damar yolları ve hava yolu girişimleri tam steril bariyerle, mümkünse egzamasız/enfekte olmayan sağlam deriden açılır; cildi soyup kanatan sert bantlar yerine hipoalerjenik silikon bantlar kullanılır. En hafif post-op ateş, titreme veya hipotansiyonda kültür beklemeden geniş spektrumlu IV antibiyotik (Piperasilin-Tazobaktam / Meropenem ± Vankomisin; splenektomide kapsüllü bakteri + MRSA kapsamı!) başlanır!',
    },
    {
      number: 4,
      title: 'Otoimmünite (Stres Doz Steroid · AİHA · Nefropati) ve EBV Lenfoma Mediastinal Kitle Taramasını Asla Atlama',
      content:
        'Kronik steroid alan WAS hastasında indüksiyonda stres doz IV Hidrokortizon verilir; Siklosporin alanlarda TOF + böbrek/Mg²⁺ izlenir; AİHA varsa günler öncesinden kan bankasıyla cross-match planlanır. Lenfadenopati/biyopsi hastasında genel anestezi öncesi toraks BT ile anterior mediastinal kitle (hava yolu/SVC basısı!) mutlaka dışlanır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Işınlanmış Trombosit & Hemostaz Hedefleri',
      direction: 'stable',
      target: 'Majör ≥ 50 bin · Nöroşirürji ≥ 100 bin (IŞINLANMIŞ + Lökodeplete Aferez!) · TXA Adjuvan',
      rationale:
        'WAS mikrotrombositleri hem az hem işlevsiz olduğundan insizyon öncesi yeterli sağlıklı donör trombosit düzeyi hayati önem taşır.',
    },
    {
      parameter: 'Enfeksiyon & Steroid / Organ Koruması',
      direction: 'stable',
      target: 'Maksimum Sterilite · Ateşte İlk 1 sa Geniş IV Ab · Stres Doz Hidrokortizon · OAB ≥ 65–75',
      rationale:
        'Kombine T/B immün yetmezliği ve splenektomi saatler içinde fatal septik şoka ilerleyebilir.',
    },
    {
      parameter: 'Sıcaklık, Cilt & Hava Yolu Güvenliği',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C (Rektal Prob ✕!) · Silikon Bantlar · Mediastinal Kitlede Spontan Solunum!',
      rationale:
        'Hipotermi hemostazı bozar, rektal prob sepsis/kanama yapar, mediastinal kitlede kas gevşetici tam hava yolu kollapsı yaratabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Işınlanmamış ES / Trombosit (TA-GvHD %90+ Ölümcül!) · Akrabadan Kan Bağışı & Canlı Aşılar',
        detail:
          'Donör T-lenfositleri ağır immün yetmezlikli WAS hastasında 1–4 haftada ölümcül TA-GvHD oluşturur; akraba kanı küratif KİT şansını bozar.',
        alternative: 'Yalnızca 25 Gy gama-ışınlanmış, lökosit-filtreli (CMV-güvenli), akraba dışı tek donör kan ürünleri.',
      },
      {
        agent: 'Nöraksiyel Blok, IM Enjeksiyon, Kör Nazal Entübasyon, Rektal Isı Probu & NSAİİ / Aspirin',
        detail:
          'Ağır mikrotrombositopeni ve bozuk mukozal/cilt bariyeri ölümcül epidural hematom, durmayan kanama ve Gram-negatif sepsis yaratır.',
        alternative: 'Atravmatik oral VL genel anestezisi, cilt/özofageal ısı ölçümü ve Parasetamol + IV PCA opioidler.',
      },
      {
        agent: 'Anterior Mediastinal Kitle (EBV Lenfoma!) Varlığında Hızlı Kas Gevşetici + Sırtüstü İndüksiyon',
        detail:
          'Spontan solunum ve negatif intratorasik basınç kaybolduğunda tümör trakeayı ve SVC’yi tamamen ezip ventile edilemeyen kollaps yapar.',
        alternative: 'Toraks BT ile kitleyi önceden dışla; bası varsa lokal anestezi veya spontan solunumlu uyanık/sevofluran indüksiyonu + kurtarma pozisyonu!',
      },
    ],
    caution: [
      {
        agent: 'Egzamalı Deriye Sert Flaster / EKG Yapışkanı & Siklosporin / Steroid İlaç Etkileşimleri',
        detail:
          'Kırılgan, çatlak ve trombositopenik egzama derisi standart yapışkanlar sökülürken soyulup enfekte olur ve kanar; Siklosporin NMB etkisini uzatır ve böbreği yorar.',
        alternative: 'Hipoalerjenik silikon bantlar/jel elektrotlar ve steril sargı; Siklosporin altında TOF + Sugammadeks + böbrek/Mg²⁺ takibi.',
      },
    ],
    preferred: [
      {
        agent: 'Atravmatik Oral VL Genel Anestezi (Propofol / Sevofluran + Remifentanil / Fentanil) + Silikon Cilt Koruması',
        detail:
          'Nöraksiyel, mukozal ve egzamalı cilt travmasından kaçınarak güvenli cerrahi koşullar sunar.',
      },
      {
        agent: 'Gama-Işınlanmış + Lökosit-Filtreli Tek Donör Aferez Trombosit + TXA + Parasetamol & IV PCA',
        detail:
          'TA-GvHD ve CMV riskini sıfırlayarak etkin hemostaz ve NSAİİ’siz analjezi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Düzenli IVIG / SCIG Replasmanı & Antimikrobiyal Profilaksi (TMP-SMX · Asiklovir · Antifungal · Post-Splenektomi Penisilin)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et (Majör Cerrahi Öncesi IgG Çukur Düzeyini Doğrula!)',
        timing: 'Sabah profilaksileri ve planlı IVIG infüzyonları aksatılmaz; cerrahi antibiyotik profilaksisi ayrıca zamanında verilir',
        rationale:
          'IgG ve fırsatçı enfeksiyon profilaksisinin aksaması perioperatif ağır pnömoni ve sepsise yol açar.',
      },
      {
        drugClass: 'Otoimmünite İmmünsüpresanları (Prednizolon · Siklosporin · Rituksimab · Eltrombopag)',
        action: 'continue',
        actionLabel: 'Steroidi Kesme (Stres Doz IV Hidrokortizon Ekle!) · Siklosporin’de TOF & Kreatinin İzle!',
        timing: 'Kronik steroidde indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa',
        rationale:
          'Otoimmün hemoliz/vaskülit alevlenmesini ve perioperatif adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kan Bankasında Gama-Işınlanmış + Lökosit-Filtreli (CMV-Güvenli) Aferez Trombosit / ES Hazır Değil, Aktif Kontrolsüz Enfeksiyon / Egzama Süperenfeksiyonu Var veya EBV Lenfoma Şüphesinde Toraks BT Yapılmamışsa',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Işınlanmış Kan Hazırlığı, Enfeksiyon Kontrolü & Gerekirse Mediastinal BT Tamamla',
      detail:
        'Işınlanmış kan güvencesi veya enfeksiyon/mediastinal tarama olmadan elektif anestezi yüksek mortalite taşır.',
    },
    {
      condition: 'Işınlanmış + Lökodeplete Aferez Trombosit / ES Hazır (Majör ≥ 50 bin), Enfeksiyon Kontrol Altında, IVIG/Steroid Planı & Maksimum Steril Bariyer Hazırsa',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Işınlanmış Kan Çift Kontrol · Maksimum Sterilite · Silikon Bant · Nöraksiyel/IM/NSAİİ ✕)',
      detail:
        'Hematoloji/immünoloji koordinasyonu ve kan bankası ışınlama güvencesiyle cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'WAS ağırlık skoru (klasik WAS vs XLT), güncel trombosit/kanama öyküsü (İKK, GİS), egzama yaygınlığı ve sekonder cilt enfeksiyonu (S. aureus/HSV), splenektomi durumu ve aşı/antibiyotik profilaksisi, IVIG/steroid/Siklosporin/Eltrombopag rejimi, otoimmün AİHA/vaskülit/nefropati ve lenfadenopati/ortopne (EBV lenfoma!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Ameliyat günü tam kan + MPV (< 6–7 fL!) + ANC + trombosit, PT/aPTT, kreatinin/eGFR + idrar proteini (IgA nefropatisi!), KCFT, IgG düzeyi, AİHA şüphesinde DAT/LDH/haptoglobin, kan grubu + antikor tarama (yazılı “GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ + AKRABA DIŞI” istem!) ve lenfadenopati/biyopsi vakasında akciğer grafisi/toraks BT.',
      ],
      optimizationAndConsults: [
        'Pediatrik/Erişkin İmmünoloji + Hematoloji + Kan Bankası konsültasyonu ZORUNLUDUR: ışınlanmış aferez trombosit eşiği (≥ 50/100 bin), IVIG zamanlaması, cerrahi antibiyotik kapsamı (S. aureus egzama + splenektomi!) ve stres doz steroid protokolü netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Yalnızca Atravmatik Genel Anestezi: Mikrotrombositopeni, trombosit disfonksiyonu, enfekte egzama ve ağır immün yetmezlik nedeniyle nöraksiyel bloklar KESİN KONTRENDİKEDİR!',
      ],
      monitoringAndAccess: [
        'Maksimum Steril Bariyerli US-Rehberli Damar Yolu (Sağlam Cilt Bölgesinden!) + Silikon Bant / Jel Elektrotlar + Cilt / Özofageal Isı Probu (Rektal Prob ✕!) + Siklosporin Alanlarda Kantitatif TOF: Cilt bariyerini koruyarak enfeksiyon ve kanama önlenir.',
      ],
      airwayManagement: [
        'Trombosit Yüklemesi Sonrası Atravmatik Oral Video Laringoskopi (Kör Nazal ✕!): EBV lenfoma/mediastinal kitle basısı varsa spontan solunum korunarak uyanık/inhalasyon indüksiyonu planlanır.',
      ],
      inductionAndMaintenance: [
        'İnsizyon Hemen Öncesi Işınlanmış Aferez Trombosit (Çift Barkod Kontrolü!) + Stres Doz Hidrokortizon + TXA: Tüm hücresel kan ürünlerinin 25 Gy ışınlanmış olduğu doğrulanır; egzama/splenektomiye uygun cerrahi antibiyotik profilaksisi zamanında uygulanır; normotermi (≥ 36,5 °C) ve iCa²⁺ ≥ 1,10 korunur.',
      ],
      ventilationFluidPosition: [
        'Yumuşak Jel Pedleme (Egzamalı Cilt Sürtünmesi ✕!) · Övolemik Dengeli Sıvı · İmmün İzolasyon: Solunum devresinde yüksek etkinlikli HEPA/bakteri-viral filtre kullanılır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Hipertansiyonsuz Yumuşak Ekstübasyon (İKK Koruması!): Siklosporin altında TOF ≥ 0,9 (Sugammadeks!) doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Koruyucu İzolasyon (Tek Kişilik Oda · Katı El Hijyeni!) + 1 Saatlik Trombosit Artışı + Ateş / Sepsis İzlemi: Tüm gereksiz kateterler en erken saatte çekilir; ateş, taşikardi, egzama enfeksiyonu ve dren kanaması yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & IM Enjeksiyonsuz IV Multimodal Analjezi: Parasetamol (ateş maskelemesine dikkat!) ve IV PCA opioidler kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'OPSI / Fırsatçı Sepsis Alarmı + Profilaksi Devamı: Post-op en hafif ateş/titreme/hipotansiyonda kültür beklemeden geniş spektrumlu IV antibiyotik (Piperasilin-Tazobaktam veya Meropenem ± Vankomisin!) başlanır; IVIG, TMP-SMX, antiviral/antifungal ve steroid/Siklosporin kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'wiskott-aldrich-anesthesia-pearls',
      title: 'Wiskott-Aldrich Sendromunda 4 Kritik Ameliyathane İncisi',
      badge: 'ESID · ORPHA:906 · TA-GvHD & OPSI',
      tone: 'indigo',
      items: [
        '1. “Acil Kanama Var, Standart Acil 0-Negatif ES Takalım” = WAS’ta %90+ ÖLÜMCÜL TA-GvHD!: WAS ağır T-hücre immün yetmezliğidir — ışınlanmamış kan takıldığında hasta ameliyattan sağ çıksa bile 2–3 hafta içinde tedavi edilemeyen TA-GvHD ile kaybedilir! Kan bankasında ışınlanmış rezerv hazır tutulmalıdır!',
        '2. Mikrotrombositopeni (MPV < 6–7 fL) vs Makrotrombositopeni (May-Hegglin MPV > 12–15 fL): İki sendrom birbirinin ayna görüntüsüdür — May-Hegglin’de dev trombositler cihazda yalancı düşük çıkar ve iyi çalışır; WAS’ta ise çok küçük trombositler hem gerçekten çok az hem işlevsizdir ve agresif replasman + nöraksiyel yasağı gerektirir!',
        '3. WAS’ta Sert Flaster = Cilt Soyulması + Stafilokok Sepsisi: Şiddetli egzamalı ve trombositopenik çocukta endotrakeal tüpü veya IV hattı standart sert bez flasterle sabitlemek, sökerken epidermisi kaldırıp hem durmayan kanamaya hem S. aureus bakteriyemisine yol açar — mutlaka hipoalerjenik silikon bant kullan!',
        '4. Splenektomi Yapılmış WAS Hastası = En Yüksek OPSI Risk Grubu: Hem kombine T/B eksikliği hem dalak yokluğu birleştiğinde kapsüllü bakteri sepsisi saatler içinde fatal seyreder — post-op tek ateş pikinde saniye kaybetmeden geniş spektrumlu IV antibiyotik (Seftriakson/Meropenem + Vankomisin) başlat!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'WAS’ta Fulminan OPSI / Fırsatçı Septik Şok · Ağır Mikrotrombositopenik Kanama (İKK) veya Mediastinal Kitle Kollapsı',
    subtitle: 'Sepsiste İlk 1 Saat Meropenem/Pip-Tazo + Vankomisin · Kanamada YALNIZCA IŞINLANMIŞ Aferez Trombosit + TXA!',
    triggers: [
      'Kombine immün yetmezlik / splenektomi zemininde ani yüksek ateş, hipotansiyon, purpura ve septik şok (OPSI / MRSA / Gram-negatif)',
      'Ağır mikrotrombositopenide cerrahi/GİS/intrakraniyal kanama veya EBV lenfoma biyopsisinde indüksiyonla akut hava yolu/SVC kollapsı',
    ],
    recognition: [
      'FULMİNAN SEPSİS / OPSI: Ani ateş (> 38,3 °C) veya hipotermi, taşikardi, kapiller dolum uzaması, peteşi/purpura ve hızlı laktik asidoz.',
      'HEMORAJİ / MEDİASTİNAL KOLLAPS: Durmayan cerrahi/mukozal kanama, bilinç değişikliği/anizokori (İKK!) veya indüksiyonla ani yüksek hava yolu basıncı + ventile edememe + derin hipotansiyon (SVC/trakea basısı!).',
    ],
    immediateSteps: [
      '1. FULMİNAN SEPSİS / OPSI’DE İLK 1 SAAT KURALI: Kültür sonucunu beklemeden 2 set kan kültürü al ve derhal geniş spektrumlu IV antibiyotik başlat — Meropenem (veya Piperasilin-Tazobaktam) + IV Vankomisin (egzama MRSA + kapsüllü bakteri kapsamı!) + dengeli sıvı + Noradrenalin + 100 mg (pediatrik 2 mg/kg) IV Hidrokortizon!',
      '2. AĞIR KANAMA / İKK KRİZİNDE: Derhal GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ (CMV-güvenli!) tek donör aferez trombosit (hedef ≥ 50 bin; İKK’da ≥ 100 bin!) + IV Traneksamik Asit (15 mg/kg veya 1 g) + normotermi + iCa²⁺ ≥ 1,10 sağla (IŞINLANMAMIŞ KAN ASLA VERME!).',
      '3. EBV LENFOMA ANTERİOR MEDİASTİNAL KOLLAPSINDA: Hastayı derhal lateral/pron kurtarma pozisyonuna çevir, spontan solunumu geri kazandır, rijit bronkoskopiyle bası distaline geç ve kurtarma ECMO ekibini aktive et!',
      '4. YBÜ & İMMÜNOLOJİ ORTAK YÖNETİMİ: Koruyucu izolasyon, 1 saatlik trombosit yanıtı, seri laktat/IgG ve opportünistik (CMV/fungal) taramasıyla YBÜ’de stabilize et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Kan bankasına yazılı “25 Gy GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ (CMV-Güvenli) + AKRABA DIŞI” ES/trombosit istemi yapıldı ve barkodlar çift kontrol edildi',
    'İnsizyon hemen öncesi ışınlanmış aferez trombosit (majör ≥ 50 bin, nöroşirürji ≥ 100 bin) + TXA hazırlandı; nöraksiyel, IM, kör nazal, rektal prob ve NSAİİ kesin yasaklandı',
    'Maksimum steril bariyer, sağlam deriden US-rehberli erişim, hipoalerjenik silikon bantlar ve HEPA solunum filtresi hazırlandı',
    'Splenektomi / OPSI, IVIG düzeyi, kronik steroid (stres doz IV Hidrokortizon), Siklosporin (TOF!) ve AİHA/nefropati durumu doğrulandı',
    'Lenfadenopati/biyopsi varsa EBV lenfoma anterior mediastinal kitlesi toraks BT ile dışlandı; ateşte ilk 1 saat geniş IV antibiyotik emri hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Işınlanmış Aferez Trombosit & Hemorajik Kriz)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Megaloblastik Anemi & Aplastik Anemi / MDS (TA-GvHD · Işınlanmış Kan & Nötropenik Sepsis İlkeleri)',
      href: '#arac=comorbidities&sub=megaloblastic-and-aplastic-anemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemolitik Anemiler — Sıcak AİHA (WAS’ta %40–70 Otoimmünite & AİHA Cross-Match Yönetimi)',
      href: '#arac=comorbidities&sub=hemolytic-anemias',
      badge: 'Hematoloji',
    },
    {
      label: 'TAR Sendromu (Konjenital Trombositopeni Karşılaştırması · Radius Yokluğu & KKH)',
      href: '#arac=comorbidities&sub=tar-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'May-Hegglin Anomalisi (Makrotrombositopeni vs WAS Mikrotrombositopeni Karşılaştırması)',
      href: '#arac=comorbidities&sub=may-hegglin-anomaly',
      badge: 'Hematoloji',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (WAS Otoimmünite Steroid Tedavisinde HPA Stres Dozu)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (WAS IgA Nefropatisi & Siklosporin Böbrek Koruması)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Meropenem Protokolü (WAS / Splenektomi Fulminan Sepsis İlk 1 Saat Ampirik Tedavi)',
      href: '#tedavi=meropenem',
      badge: 'İlaç',
    },
    {
      label: 'Vankomisin Protokolü (Egzama S. aureus / MRSA & Kateter Sepsisi Ek Kapsamı)',
      href: '#tedavi=vancomycin',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Kronik Steroid Alan WAS Hastasında Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Mikrotrombositopenik Cerrahide Adjuvan Hemostaz)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Candotti F. Clinical manifestations and pathophysiological mechanisms of the Wiskott-Aldrich syndrome. J Clin Immunol. 2018;38(1):13–27 & Foukaneli T et al; British Society for Haematology (BSH) Guidelines on the use of irradiated blood components. Br J Haematol. 2020;191(5):704–724.',
      type: 'guideline',
      note: 'WAS’ta mikrotrombositopeni (MPV < 6–7 fL), kombine T/B immün yetmezliği, zorunlu 25 Gy gama-ışınlanmış + CMV-güvenli kan ürünleri (TA-GvHD koruması!) ve akraba kanı yasağı.',
    },
    {
      citation:
        'Orphanet (ORPHA:906 — Wiskott-Aldrich syndrome) & Rivers L, Worth A, Thrasher AJ, Burns SO. How I manage patients with Wiskott-Aldrich syndrome. Br J Haematol. 2019;185(4):647–655.',
      type: 'orphan',
      note: 'Splenektomi OPSI riski, %40–70 otoimmünite (AİHA/vaskülit/IgA nefropatisi), %10–15 EBV ilişkili lenfoma ve küratif KİT/gen tedavisi hazırlığı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Cote CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.).',
      type: 'textbook',
      note: 'Egzamalı ciltte silikon bant/steril bariyer, nöraksiyel kontrendikasyon, anterior mediastinal kitle spontan solunum yönetimi ve Siklosporin/steroid perioperatif ilkeleri.',
    },
  ],
};
