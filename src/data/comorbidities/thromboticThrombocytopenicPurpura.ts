import { ComorbidityDefinition } from '../../types/comorbidities';

export const thromboticThrombocytopenicPurpura: ComorbidityDefinition = {
  id: 'thrombotic-thrombocytopenic-purpura',
  name: 'Trombotik Trombositopenik Purpura — TTP (ORPHA:54057 · ADAMTS13 < %10 · Trombosit Transfüzyonu KESİN ✕ · Acil Plazma Değişimi · Kaplasizumab & Miyokardiyal Mikrotromboz)',
  englishName: 'Thrombotic Thrombocytopenic Purpura — iTTP & cTTP (ORPHA:54057)',
  shortCode: 'TTP (ORPHA:54057)',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:54057',
  aliases: [
    'TTP',
    'iTTP',
    'cTTP',
    'Thrombotic Thrombocytopenic Purpura',
    'Trombotik Trombositopenik Purpura',
    'Moschcowitz Hastalığı',
    'Upshaw-Schulman Sendromu',
    'ADAMTS13',
    'Kaplasizumab',
    'Caplacizumab',
    'Plazmaferez',
    'PLASMIC Skoru',
    'TMA',
    'ORPHA:54057',
    'ORPHA:93585',
    'ORPHA:93583',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:54057 · iTTP 93585 / cTTP 93583) · TROMBOSİT TRANSFÜZYONU KESİN ✕! (Serebral / Koroner Mikrotromboz Patlar!)',
      tone: 'rose',
    },
    {
      label: 'PLASMIC ≥ 5–6 → ADAMTS13 Sonucu Beklemeden ACİL PLAZMA DEĞİŞİMİ (TPE) + Steroid + Kaplasizumab + Rituksimab!',
      tone: 'amber',
    },
    {
      label: 'KAPLASİZUMAB (Anti-vWF) Cerrahi Tuzağı: Mukozal/Cerrahi Kanama Yapar → Acil Cerrahi/Kanamada Kes + vWF Konsantresi!',
      tone: 'indigo',
    },
    {
      label: 'Gizli Miyokardiyal Mikrotromboz (↑Troponin = Ani Ölüm!) · Trombositsiz US Santral Kateter · Nöraksiyel KESİN ✕!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ISTH 2020 TTP Guidelines (JTH) · BSH 2023 TTP Guidelines · Orphanet (ORPHA:54057 / 93585 / 93583) · Stoelting 8th Ed.',
  summary:
    'Ultra-büyük vWF multimerlerini parçalayan ADAMTS13 enziminin ağır eksikliğine (< %10 — immün iTTP [ORPHA:93585] veya konjenital Upshaw-Schulman cTTP [ORPHA:93583]) bağlı Trombotik Trombositopenik Purpura (ORPHA:54057); mikroanjiyopatik hemolitik anemi, ağır trombositopeni ve yaygın serebral/miyokardiyal mikrotrombozla tedavisiz %90+ mortal seyreden bir hematolojik acildir. Anestezi yönetimi; trombosit transfüzyonunun kesin yasaklanmasına (santral TPE kateteri dahi trombositsiz!), acil TPE + Kaplasizumab (cerrahide kanama/vWF geri döndürme!) + steroid üçlüsüne, gizli miyokard iskemisi taramasına ve TPE kaynaklı sitrat hipokalsemisi / ilaç temizlenmesi kontrolüne dayanır.',
  redFlagBanner: {
    title: 'Trombotik Trombositopenik Purpurada (ORPHA:54057) 5 Kritik Anestezi Kuralı',
    message:
      '1) TROMBOSİT TRANSFÜZYONU KESİN KONTRENDİKEDİR (“Yangına Benzin Dökmek!”): TTP’de dolaşımda serbest ultra-büyük vWF zincirleri vardır — profilaktik trombosit transfüzyonu saniyeler/saatler içinde yeni trombositleri serebral ve koroner mikrovaskülatüre yapıştırarak ani inme, MI, nöbet ve kardiyak arrest tetikler! Plazmaferez (TPE) için US-rehberli santral venöz kateter yerleştirilirken dahi Plt < 10–20 bin olsa bile TROMBOSİT VERME! Trombosit yalnızca hayatı tehdit eden intrakraniyal/masif aktif kanamada hematolojiyle son çare olarak düşünülür! 2) PLASMIC Skoru ≥ 5–6 ile ADAMTS13 Beklemeden ACİL PLAZMA DEĞİŞİMİ (TPE — Tedavisiz %90+ Mortalite!): Klasik pentad (MAHA, trombositopeni, nöroloji, böbrek, ateş) vakaların yalnızca %5–10’unda görülür — periferik yaymada şistosit + Coombs negatif hemoliz + ağır trombositopeni (PT/aPTT normal!) = TTP acilidir! TPE’ye erişim > 4–6 saat gecikecekse geçici köprü olarak TDP infüzyonu (15–30 mL/kg) başla! (Konjenital cTTP — Upshaw-Schulman’da otoantikor olmadığı için TPE gerekmez; TDP veya rekombinant ADAMTS13 yeterlidir!) 3) KAPLASİZUMAB (Anti-vWF Nanobody) Cerrahi Kanama Tuzağı: iTTP’nin modern 1. basamak üçlüsünde (TPE + Steroid + Kaplasizumab) yer alan Kaplasizumab, vWF A1 bölgesini bloke ederek mikrotrombozu hızla durdurur ANCAK edinsel von Willebrand benzeri kanama yaratır! Elektif cerrahiden 7 gün önce kesilir; acil cerrahi veya ciddi cerrahi kanamada derhal durdurulup vWF/FVIII konsantresiyle geri döndürülür! 4) Gizli Miyokardiyal Mikrotromboz (↑Troponin = Ani Kardiyak Ölüm!) & Nörolojik Kırılganlık: TTP ölümlerinin önemli bölümü sessiz koroner mikrotromboza bağlı ani ventriküler aritmi ve kardiyak arresttir — her hastada mutlaka bazal Troponin, 12-derivasyon EKG ve TTE gör! Elektif cerrahi tam remisyon (Plt > 150 bin, normal LDH, ADAMTS13 > %20) sağlanana dek KESİN ERTELENİR; aktif TTP’de nöraksiyel blok KESİN ✕! 5) TPE Kaynaklı Sitrat Hipokalsemisi, İlaç Temizlenmesi & Gebelik TMA Ayrımı: Günlük 1,5 plazma hacmi TPE ağır sitrat HİPOKALSEMİSİ (↓iCa²⁺ → uzun QT, hipotansiyon, laringospazm!) yapar ve yüksek protein bağlanan ilaçları (antibiyotikler, antiepileptikler, NMB/anestezikler, Rituksimab!) dolaşımdan temizler → ilaç dozlarını TPE SONRASINA zamanla! Kronik steroid için stres doz IV Hidrokortizon ekle; gebelikte/postpartum dönemde doğum sonrası 48–72 saatte düzelmeyen HELLP tablosunda mutlaka TTP (özellikle cTTP!) ve aHÜS dışla!',
  },
  cockpitHighlights: [
    {
      label: 'Mutlak Yasak (Altın Kural)',
      value: 'Trombosit Transfüzyonu ✕!',
      detail: 'TPE santral kateteri dahil trombosit VERME (inme/MI/arrest patlar!) · Yalnız hayatı tehdit eden İKK/masif kanamada!',
      tone: 'rose',
    },
    {
      label: 'Acil 1. Basamak Tedavi',
      value: 'TPE + Steroid + Kaplasizumab',
      detail: 'PLASMIC ≥ 5–6’da ADAMTS13 beklemeden acil TPE (gecikirse TDP köprüsü)! cTTP’de yalnız TDP / rADAMTS13!',
      tone: 'amber',
    },
    {
      label: 'Kaplasizumab & Kardiyak Risk',
      value: 'vWF Blokajı · ↑Troponin!',
      detail: 'Kaplasizumab cerrahide kanama yapar (acilde kes + vWF konsantresi!) · ↑Troponin = gizli koroner mikrotromboz / ani arrest!',
      tone: 'indigo',
    },
    {
      label: 'TPE & İlaç Zamanlaması',
      value: '↓iCa²⁺ · TPE Sonrası Doz!',
      detail: 'TPE sitrat hipokalsemisi ve ilaç klirensi yapar! Stres doz Hidrokortizon · Aktif TTP’de elektif cerrahi & nöraksiyel ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ADAMTS13 Eksikliği (< %10) & Ultra-Büyük vWF Mikrotrombozu: Endotelden salınan ultra-büyük von Willebrand faktörü (UL-vWF) multimerleri normalde ADAMTS13 metalloproteazı tarafından parçalanır. İmmün TTP’de (iTTP — %95, anti-ADAMTS13 IgG otoantikorları; ORPHA:93585) veya konjenital TTP’de (cTTP — %5, otozomal resesif Upshaw-Schulman sendromu; ORPHA:93583) aktivite < %10’a indiğinde trombositler UL-vWF zincirlerine kendiliğinden yapışır → yaygın mikrovasküler trombosit tıkaçları (beyin, kalp, böbrek, mezenter), mekanik eritrosit parçalanması (şistosit + ↑↑LDH + sıfır haptoglobin + Coombs negatif) ve derin tüketim trombositopenisi gelişir.',
    'DIC’ten & Diğer TMA’lardan Temel Farkı: TTP saf bir trombosit-vWF mikroanjiyopatisidir — koagülasyon faktörleri tüketilmediğinden PT, aPTT ve fibrinojen tipik olarak NORMALDİR (DIC’in aksine!). Böbrek tutulumu genellikle HÜS/aHÜS’e göre daha hafiftir (kreatinin çoğu kez < 2,0 mg/dL; PLASMIC skoru ≥ 5–6 yüksek olasılık verir!).',
    'Miyokardiyal ve Serebral Mikrotromboz Mekaniği: Koroner mikrosirkülasyondaki yaygın trombosit tıkaçları klinik göğüs ağrısı olmadan yüksek troponin, bölgesel duvar hareket kusuru, ileti bloğu ve anestezi indüksiyonunda ani ventriküler fibrilasyon/asistoli yapar. Serebral mikrotrombozlar ise dalgalanan konfüzyon, afazi, fokal defisit, nöbet ve komaya yol açar.',
    'Kaplasizumab, TPE ve İlaç Farmakokinetiği: Kaplasizumab, vWF A1 domainini bloke ederek trombosit GPIb bağlanmasını anında durdurur ve mortaliteyi/TPE süresini dramatik azaltır; ancak fonksiyonel vWF aktivitesini baskıladığından cerrahi/mukozal kanama riski doğurur. Günlük TPE ise yüksek protein bağlanan antibiyotik, antiepileptik ve biyolojik ilaçları kandan süpürür ve sitrat yüküyle ağır hipokalsemi/hipomagnezemi oluşturur.',
  ],
  severityClassification: {
    title: 'TTP Klinik Evresi, PLASMIC / ADAMTS13 Durumu ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Akut Şüpheli / Aktif iTTP (PLASMIC ≥ 5–6 veya ADAMTS13 < %10 · Plt < 30 bin)',
        criteria:
          'MAHA (şistosit, ↑LDH), ağır trombositopeni, normal PT/aPTT; nörolojik bulgu veya ↑Troponin eşlik edebilir.',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİLERİ KESİN ERTELE! Trombosit transfüzyonu ✕! US-rehberli santral TPE kateterini trombositsiz aç + acil TPE + Steroid + Kaplasizumab!',
      },
      {
        stage: 'Evre 2 — Akut TTP + Hayatı Tehdit Eden Acil Cerrahi veya İKK / Masif Kanama',
        criteria:
          'İntestinal iskemi/perforasyon, acil sezaryen veya aktif İKK/masif kanama (Kaplasizumab altında olabilir!).',
        anestheticImplication:
          'ACİL HEMATOLOJİ! Kaplasizumab’ı kes (+ kanamada vWF konsantresi!), cerrahi öncesi acil TPE, genel anestezi (nöraksiyel ✕!), telemetri/arter hattı + ↑Troponin izlemi!',
      },
      {
        stage: 'Evre 3 — Konjenital TTP (cTTP — Upshaw-Schulman · ORPHA:93583 · Gebelik / Cerrahi Alevlenmesi!)',
        criteria:
          'Bialelik ADAMTS13 mutasyonu, inhibitör negatif; gebelik, enfeksiyon veya cerrahi stres akut TMA krizini tetikler!',
        anestheticImplication:
          'TPE GEREKMEZ! Pre-op profilaktik TDP (10–15 mL/kg) veya Rekombinant ADAMTS13 ile aktiviteyi > %20–40 tutarak cerrahi/doğumu güvenle yönet!',
      },
      {
        stage: 'Evre 4 — Tam Remisyonda TTP (Plt > 150 bin · Normal LDH · ADAMTS13 > %20 · Kaplasizumab ≥ 7 Gün Kesilmiş)',
        criteria:
          'Stabil remisyon, normal Troponin/TTE, akut hemoliz yok (ancak cerrahi stres nüks tetikleyebilir!).',
        anestheticImplication:
          'Hematoloji onayıyla elektif cerrahi yapılabilir; post-op 7–14 gün günlük Plt + LDH + şistosit ile erken relaps taraması ve steroid öyküsünde stres doz Hidrokortizon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Trombosit Transfüzyonunu Kesin Yasakla — TPE Santral Kateterini Dahi Trombosit Vermeden US ile Aç',
      content:
        'Trombosit < 10–20.000/µL görünce refleksle trombosit istemek TTP’de ani fatal inme ve miyokard infarktüsü tetikler! Deneyimli el tarafından ultrason rehberliğinde internal juguler veya femoral diyaliz/aferez kateteri (subklavyen yerine kompresyon yapılabilir bölge!) trombosit transfüzyonu yapılmadan güvenle açılabilir. Trombosit yalnız hayatı tehdit eden İKK/masif kanamada hematoloji onayıyla verilir.',
    },
    {
      number: 2,
      title: 'PLASMIC ≥ 5–6 Varlığında ADAMTS13 Sonucunu Beklemeden Acil TPE + Steroid + Kaplasizumab Başlat',
      content:
        'ADAMTS13 testi günler sürebilir — kan örneğini TPE’den ÖNCE ayırıp hemen günlük 1,5 plazma hacmi TPE + yüksek doz kortikosteroid (Metilprednizolon/Prednizolon) + Kaplasizumab (+ Rituksimab) başlat! TPE > 4–6 saat gecikecekse acil TDP infüzyonuyla (15–30 mL/kg, TACO izlemi!) köprü kur.',
    },
    {
      number: 3,
      title: 'Kaplasizumab Alan Hastada Cerrahi Kanama Riskini Bil — Elektifte 7 Gün Önce Kes, Acilde vWF Konsantresi Hazırla',
      content:
        'Kaplasizumab vWF-trombosit etkileşimini durdurduğundan majör cerrahi veya invaziv girişimlerde şiddetli mukozal/cerrahi kanama yapabilir. Elektif cerrahiden 7 gün önce kesilir; acil cerrahide veya ciddi kanamada derhal durdurulup vWF/FVIII konsantresiyle geri döndürülür (TPE Kaplasizumab’ı tam temizlemez!).',
    },
    {
      number: 4,
      title: 'Kardiyak Mikrotrombozu (Troponin/TTE) Tara, TPE Sitrat Hipokalsemisini Düzelt ve İlaçları TPE Sonrasına Zamanla',
      content:
        'Her TTP hastasında gizli koroner mikrotromboz açısından Troponin, EKG ve TTE görülüp sürekli telemetri izlenir. TPE sırasında gelişen ağır sitrat hipokalsemisi (↓iCa²⁺) IV Kalsiyumla düzeltilir; yüksek protein bağlanan antibiyotikler, antiepileptikler ve steroidler TPE seansından SONRA verilir; steroid alanlarda stres doz IV Hidrokortizon unutulmaz.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Koroner & Serebral Mikrosirkülasyon Perfüzyonu',
      direction: 'stable',
      target: 'OAB ≥ 70–75 mmHg (Hipotansiyon ✕!) · 5-Derivasyon ST / Telemetri · Seri Troponin & Nöroloji',
      rationale:
        'Yaygın serebral ve koroner mikrotromboz zemininde en kısa hipotansiyon bile kalıcı inme veya ani ventriküler arrest yapar.',
    },
    {
      parameter: 'TPE Elektrolit & Hemostaz Dengesi',
      direction: 'stable',
      target: 'iCa²⁺ ≥ 1,15 mmol/L (TPE Sitrat Yükü!) · Mg²⁺ ≥ 2,0 · K⁺ 4,0–4,5 · Trombosit Transfüzyonu ✕!',
      rationale:
        'Yüksek hacimli TPE plazma değişimi ağır hipokalsemi, hipomagnezemi ve metabolik alkaloz oluşturarak aritmi eşiğini düşürür.',
    },
    {
      parameter: 'Anemi & Tromboprofilaksi Zamanlaması',
      direction: 'stable',
      target: 'ES Yalnız Semptomatik / Hb < 7–8 · Plt > 50 Bin Olunca Erken LMWH VTE Profilaksisi!',
      rationale:
        'TTP yoğun bir trombotik hastalıktır — trombosit > 50.000/µL’ye yükselir yükselmez (Kaplasizumab kanaması yoksa) VTE profilaksisi başlanır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Profilaktik veya Rutin Trombosit Transfüzyonu (Santral Kateter Öncesi Dahil!)',
        detail:
          'Dolaşımdaki ultra-büyük vWF multimerlerine yakıt sağlayarak dakikalar/saatler içinde yeni serebral inme, MI ve ani kardiyak arrest tetikler.',
        alternative: 'Acil TPE + Kaplasizumab + Steroid; kateter için deneyimli elde US-rehberli internal juguler/femoral yaklaşım.',
      },
      {
        agent: 'Aktif TTP’de Nöraksiyel Blok, IM Enjeksiyon, Subklavyen (Komprese Edilemeyen) Kateter & NSAİİ / Aspirin',
        detail:
          'Derin trombositopeni (+ Kaplasizumab!) komprese edilemeyen bölgelerde ölümcül hemotoraks ve spinal epidural hematom yaratır; NSAİİ böbreği ve kanamayı bozar.',
        alternative: 'Zorunlu cerrahide genel anestezi, US-rehberli komprese edilebilir (IJ/femoral) santral erişim ve Parasetamol + IV PCA opioidler.',
      },
      {
        agent: 'Kaplasizumab Altında Elektif Cerrahi & TPE Öncesi Protein-Bağlı Kritik İlaçları Vermek',
        detail:
          'Kaplasizumab vWF blokajıyla yoğun cerrahi kanama yapar; TPE seansı öncesinde verilen yüksek protein bağlı antibiyotik/antiepileptik/steroidler makinede temizlenir.',
        alternative: 'Elektif cerrahiden 7 gün önce Kaplasizumab’ı kes (acilde kes + vWF konsantresi!); kritik ilaçları TPE SONRASINA zamanla.',
      },
    ],
    caution: [
      {
        agent: 'TPE Sırasında Hızlı Sitrat İnfüzyonu (Hipokalsemi / Uzun QT) & TTP’de Antifibrinolitikler (TXA)',
        detail:
          'TPE’de kullanılan TDP’deki sitrat iCa²⁺’yi hızla düşürerek hipotansiyon ve torsades/VT yapar; TTP mikrotrombotik hastalık olduğundan TXA yalnızca hayatı tehdit eden kanamada hematoloji onayıyla düşünülebilir.',
        alternative: 'TPE boyunca sürekli IV Kalsiyum Glukonat/Klorür titrasyonu ve iCa²⁺ izlemi; rutin TXA kullanma.',
      },
    ],
    preferred: [
      {
        agent: 'Kardiyostabil Genel Anestezi (Etomidat / Düşük Doz Propofol + Remifentanil / Fentanil + Sevofluran) + Sürekli Telemetri',
        detail:
          'Miyokardiyal mikrotromboz ve serebral iskemi zemininde OAB ve koroner perfüzyon basıncını dalgalandırmadan korur.',
      },
      {
        agent: 'Acil iTTP’de TPE + Steroid + Kaplasizumab (+ Rituksimab) · cTTP’de TDP veya Rekombinant ADAMTS13',
        detail:
          'ISTH 2020 kılavuzuna göre TTP mortalitesini %90’dan < %5–10’a indiren kanıta dayalı standarttır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kaplasizumab (Anti-vWF Nanobody)',
        action: 'hold',
        actionLabel: 'Elektif Cerrahiden 7 Gün Önce Kes · Acil Cerrahide / Aktif Kanamada Derhal Durdur (+ vWF Konsantresi)!',
        timing: 'Hemostaz sağlandıktan ve cerrahi kanama riski geçtikten sonra hematolojiyle yeniden değerlendirilir',
        rationale:
          'vWF A1 blokajı mikrotrombozu durdururken cerrahi sahada ağır kanamaya yol açar.',
      },
      {
        drugClass: 'Yüksek Doz Kortikosteroidler (Prednizolon / Metilprednizolon) & Rituksimab',
        action: 'continue',
        actionLabel: 'Steroidi Kesme (Stres Doz IV Hidrokortizon Ekle!) · Rituksimab’ı TPE Sonrasına Zamanla!',
        timing: 'Majör cerrahide indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa',
        rationale:
          'TPE Rituksimab’ı dolaşımdan temizler; ani steroid kesimi adrenal kriz ve TTP alevlenmesi yapar.',
      },
      {
        drugClass: 'Konjenital TTP (cTTP) Profilaktik TDP / Rekombinant ADAMTS13',
        action: 'continue',
        actionLabel: 'Cerrahi ve Gebelik Öncesi Ek Profilaktik Dozla ADAMTS13 > %20–40 Hedefle!',
        timing: 'Ameliyat sabahı TDP (10–15 mL/kg) veya rekombinant ADAMTS13 uygulanır',
        rationale:
          'Cerrahi stres ve gebelik cTTP’de ani masif vWF salımıyla fulminan TMA krizi başlatır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif / Yeni Tanılı TTP (ADAMTS13 < %10, Plt < 150 bin, Yüksek LDH, Aktif Hemoliz veya Yüksek Troponin) ya da Son 7 Gün İçinde Kaplasizumab Kullanımı',
      decision: 'defer',
      decisionLabel: 'Tüm Elektif Cerrahileri Kesin Ertele · Tam Remisyon (Plt > 150 bin · ADAMTS13 > %20) & Kaplasizumab Kesimi Sağla',
      detail:
        'Aktif TTP’de anestezi ve cerrahi stres ani miyokardiyal arrest, inme ve Kaplasizumab altında masif cerrahi kanama riski taşır.',
    },
    {
      condition: 'Hayatı Tehdit Eden Acil Cerrahi (TPE Santral Kateteri · Bağırsak İskemisi · Acil Doğum) veya Tam Remisyonda Stabil TTP (Normal Troponin/LDH, Kaplasizumab Kesilmiş)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Trombosit ✕ · Kardiyostabil GA · iCa²⁺ / Telemetri & Post-Op Relaps İzlemi)',
      detail:
        'Acil vakalarda trombosit vermeden, kardiyak monitörizasyon ve hematoloji eşliğinde cerrahi yürütülür.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'TMA tanısı (iTTP vs cTTP vs HÜS/aHÜS/HELLP ayrımı — PLASMIC skoru!), nörolojik bulgular (baş ağrısı, dalgalanan konfüzyon, afazi, nöbet), göğüs ağrısı/dispne (miyokard mikrotrombozu!), Kaplasizumab/steroid/Rituksimab kullanımı, son TPE saati ve gebelik/postpartum durumu değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + retikülosit + periferik yayma (şistosit!), LDH, haptoglobin, indirekt bilirubin, Direkt Coombs (negatif!), PT/aPTT/fibrinojen (DIC dışlamak için — TTP’de normal!), kreatinin/eGFR, yüksek duyarlıklı Troponin + 12-derivasyon EKG + TTE (kardiyak mikrotromboz!), TPE öncesi ayrılmış ADAMTS13 aktivitesi/inhibitör örneği ve iCa²⁺/Mg²⁺.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonu ACİL ve ZORUNLUDUR: acil TPE takvimi, Kaplasizumab kesim/vWF geri döndürme planı, cTTP’de pre-op TDP/rADAMTS13 ve trombosit transfüzyonu yasağı tüm ekibe yazılı bildirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kardiyostabil Genel Anestezi (Aktif TTP’de Nöraksiyel Blok KESİN ✕!): Serebral ve koroner perfüzyonu sabit tutan titre indüksiyon uygulanır; TPE santral kateteri uyanık/hafif sedasyon + lokal anestezi altında deneyimli el tarafından US ile (komprese edilebilir IJ/femoral venden, trombositsiz!) yerleştirilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon ST-Analizli Sürekli EKG (Ani Miyokardiyal İskemi / Aritmi!), İnvaziv Arteriyel Hat (Zorunlu Majör Cerrahide US ile Tek Giriş — seri iCa²⁺, Hb, AKG, laktat!), Çekirdek Isı Probu ve Foley İdrar Sondası.',
      ],
      airwayManagement: [
        'Atravmatik Oral Video Laringoskopi (Kör Nazal Girişim ✕!): Ağır trombositopeni (+ Kaplasizumab!) zemininde mukozal travma ve orofaringeal kanamadan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'OAB ≥ 70–75 mmHg Koruması · Sitrat Hipokalsemisi Düzeltmesi · Trombosit Transfüzyonu ✕: Hipotansiyon mikrovasküler trombozu ağırlaştırdığından erken Noradrenalinle OAB korunur; kronik steroidde stres doz IV Hidrokortizon verilir; semptomatik ağır anemide (Hb < 7–8) lökosit-filtreli ES verilebilir (Trombosit ASLA!).',
      ],
      ventilationFluidPosition: [
        'Normokapni (Serebral Kan Akımı Koruması!) · Normotermi (≥ 36,5 °C) · Dengeli Sıvı (TDP/TPE TACO Koruması!): Hiperventilasyon serebral vazokonstriksiyonla mikrotrombotik inmeyi derinleştirir!',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Normotansif Ekstübasyon & Erken Nörolojik Değerlendirme: Derlenme odasında fokal nörolojik muayene, EKG/Troponin ve kanama izlemi derhal yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Telemetri İzlemi + Günlük Relaps Taraması (7–14 Gün!): Cerrahi stres remisyondaki TTP’yi bile alevlendirebilir — post-op günlük trombosit, LDH, haptoglobin, şistosit, Troponin ve nöroloji takip edilir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & IM Enjeksiyonsuz Multimodal Analjezi: Parasetamol ve titre IV opioidler kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'TPE Devamı, İlaç Doz Zamanlaması & Plt > 50 Binde LMWH Profilaksisi: Günlük TPE, Plt > 150 bin art arda 2 gün sağlanıp LDH normalleşene dek sürdürülür; kritik ilaçlar TPE sonrasına alınır; Plt > 50 bin olunca (Kaplasizumab kanaması yoksa) VTE profilaksisi başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ttp-anesthesia-pearls',
      title: 'TTP Anestezisinde 4 Kritik Ameliyathane & YBÜ İncisi',
      badge: 'ISTH 2020 · ORPHA:54057 · ADAMTS13',
      tone: 'indigo',
      items: [
        '1. “Trombosit 9.000 — Diyaliz Kateteri Takmadan Önce 2 Ünite Trombosit Verelim!” = TTP’DE EN ÖLÜMCÜL HATA: Kateter öncesi verilen trombositler dakikalar içinde beyin ve kalp kapillerlerini tıkayıp nöbet, inme ve kardiyak arrest yapar! US rehberliğinde internal juguler/femoral ven kanülasyonu deneyimli elde trombositsiz güvenle yapılır!',
        '2. “Klasik TTP Pentadının 3’ü Yok, TTP Değildir” Yanılgısı: Ateş + böbrek yetmezliği + nöroloji + anemi + trombositopeni beşlisi hastaların %10’undan azında aynı anda bulunur — yalnızca Coombs negatif şistositli anemi + trombositopeni (normal PT/aPTT) acil TPE başlatmak için yeterlidir!',
        '3. TTP’de Yüksek Troponin = Sessiz Saatli Bomba: TTP hastalarının %50’sinden fazlasında göğüs ağrısı olmadan troponin yükselir — koroner mikrotromboz indüksiyon sırasında ani VF/asistoliye yol açabilir; mutlaka telemetri, pre-op TTE ve OAB ≥ 70–75 mmHg koru!',
        '4. Gebelikte “Doğum Yaptırdık Ama HELLP 72 Saattir Düzelmiyor” = cTTP / iTTP / aHÜS Düşün!: Gebelik özellikle konjenital TTP’nin (Upshaw-Schulman) ilk kez ortaya çıktığı dönemdir — doğumdan 48–72 saat sonra trombosit ve LDH düzelmiyorsa hemen ADAMTS13 örneği alıp TPE (veya aHÜS’te Ekulizumab) değerlendir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut TTP Nörolojik / Kardiyak Mikrotromboz Krizi · Kaplasizumab Cerrahi Kanaması veya TPE Sitrat Arresti',
    subtitle: 'Trombosit VERME → Acil TPE + Steroid + Kaplasizumab · Kaplasizumab Kanamasında vWF Konsantresi · TPE Hipokalsemisinde IV Kalsiyum!',
    triggers: [
      'Aktif TTP’de ani nöbet, inme, koma veya koroner mikrotromboza bağlı malign ventriküler aritmi / kardiyak arrest',
      'Kaplasizumab altındaki hastada durdurulamayan cerrahi/mukozal kanama veya TPE sırasında derin sitrat hipokalsemisi (uzun QT / şok)',
    ],
    recognition: [
      'MİKROTROMBOTİK KRİZ: Ani bilinç kaybı/fokal defisit/nöbet, hızla düşen trombosit ve yükselen LDH + EKG’de ST değişikliği/VT-VF + fırlayan Troponin.',
      'KAPLASİZUMAB KANAMASI / SİTRAT KRİZİ: vWF blokajına bağlı yaygın mukozal/dikiş kanaması; TPE’de ani hipotansiyon, uzamış QTc ve iCa²⁺ < 0,8–0,9 mmol/L.',
    ],
    immediateSteps: [
      '1. ACİL MİKROTROMBOTİK KRİZDE (TROMBOSİT ASLA VERME!): ADAMTS13 örneğini ayırıp hemen ACİL TPE (1,5 plazma hacmi; makine kurulana dek 15–30 mL/kg TDP köprüsü!) + yüksek doz IV Metilprednizolon (1 g/gün veya 1–2 mg/kg) + Kaplasizumab başlat! Koroner/serebral perfüzyon için OAB ≥ 75 mmHg (Noradrenalin) ve ACLS/telemetri uygula!',
      '2. KAPLASİZUMAB İLİŞKİLİ MAJÖR CERRAHİ KANAMADA: Kaplasizumab’ı derhal durdur ve vWF/FVIII KONSANTRESİ (40–60 IU/kg vWF:RCo IV!) uygula — vWF konsantresi serbest Kaplasizumab’ı nötralize edip hemostazı hızla geri döndürür!',
      '3. TPE SİTRAT HİPOKALSEMİSİ / ARİTMİDE: TPE hızını düşür ve hemen 1–2 g IV Kalsiyum Glukonat (veya 500–1.000 mg Kalsiyum Klorür santralden!) + IV Magnezyum (2 g) ver, iCa²⁺ ≥ 1,15 mmol/L doğrula!',
      '4. HAYATI TEHDİT EDEN İKK / MASİF KANAMA İSTİSNASI: Yalnızca durdurulamayan İKK/masif hemorajide hematoloji ortak kararıyla ve eş zamanlı TPE/Kaplasizumab dengesi gözetilerek kurtarma trombosit/ES desteği değerlendir ve hastayı YBÜ’ye al.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS & Kardiyak Mikrotromboz Arrest Protokolünü Aç',
  },
  quickChecklist: [
    'Trombosit transfüzyonu kesin yasağı (TPE santral kateteri dahil!) tüm anestezi, cerrahi ve YBÜ ekibine yazılı bildirildi',
    'PLASMIC skoru ≥ 5–6 ile TPE öncesi ADAMTS13 örneği ayrıldı; acil TPE + Steroid + Kaplasizumab (cTTP’de TDP / rADAMTS13) planlandı',
    'Kaplasizumab kullanımı sorgulandı (elektifte 7 gün önce kes; acil kanamada kes + vWF konsantresi hazırla!)',
    'Gizli miyokard mikrotrombozu için Troponin, EKG ve TTE görüldü; sürekli telemetri ve OAB ≥ 70–75 mmHg korundu',
    'TPE sitrat hipokalsemisi (iCa²⁺!), ilaçların TPE sonrasına zamanlanması, stres doz Hidrokortizon ve post-op 7–14 gün relaps izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'ACLS Acil Protokolü (TTP Koroner Mikrotromboz · Malign Aritmi & Kardiyak Arrest)',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil',
    },
    {
      label: 'İntraoperatif Miyokard İskemisi (TTP Sessiz Troponin Yüksekliği & Mikrovasküler İskemi)',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil',
    },
    {
      label: 'Hemolitik Üremik Sendrom — STEC-HÜS & aHÜS (TMA Ayırıcı Tanısı · Ekulizumab vs TPE)',
      href: '#arac=comorbidities&sub=hemolytic-uremic-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'HELLP Sendromu (Gebelik TMA Ayırıcı Tanısı · Doğum Sonrası 48–72 sa Düzelmeme Alarmı)',
      href: '#arac=comorbidities&sub=hellp-syndrome',
      badge: 'Obstetrik',
    },
    {
      label: 'Hipokalsemi (Yüksek Hacimli TPE Sitrat Hipokalsemisi & Uzun QT / Hipotansiyon)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (Yüksek Doz TTP Steroid Tedavisinde HPA Stres Dozu)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Hidrokortizon Protokolü (Steroid Alan TTP Hastasında Perioperatif Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Serebral ve Koroner Mikrotrombozda OAB ≥ 70–75 mmHg Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (TTP’de Plt > 50 Bin Olunca Başlanan VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496–2502 & Scully M et al; British Society for Haematology (BSH) Guidelines on the Diagnosis and Management of TTP (Br J Haematol 2023).',
      type: 'guideline',
      note: 'Acil TPE, yüksek doz steroid, Kaplasizumab (cerrahi kanama / 7 gün kesim / vWF geri döndürme), Rituksimab, trombosit transfüzyonu yasağı ve cTTP yönetimi.',
    },
    {
      citation:
        'Orphanet (ORPHA:54057 Thrombotic thrombocytopenic purpura; ORPHA:93585 Immune-mediated TTP; ORPHA:93583 Congenital TTP) & Bendapudi PK et al. Derivation and external validation of the PLASMIC score (Lancet Haematol 2017).',
      type: 'orphan',
      note: 'PLASMIC skoruyla hızlı tanı, trombositsiz kateter güvenliği, miyokardiyal mikrotromboz/troponin prognozu ve gebelikte cTTP/HELLP ayırıcı tanısı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Thrombotic Microangiopathies & Plasmapheresis.',
      type: 'textbook',
      note: 'TPE sitrat hipokalsemisi, protein-bağlı ilaç klirensi, nöraksiyel kontrendikasyon ve kardiyostabil anestezi ilkeleri.',
    },
  ],
};
