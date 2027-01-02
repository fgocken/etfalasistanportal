import { ComorbidityDefinition } from '../../types/comorbidities';

export const paroxysmalNocturnalHemoglobinuria: ComorbidityDefinition = {
  id: 'paroxysmal-nocturnal-hemoglobinuria',
  name: 'Paroksismal Noktürnal Hemoglobinüri — PNH (ORPHA:447 · CD55/CD59 · Kompleman İnhibitörleri · Katastrofik Tromboz · Meningokok Sepsisi & Kırılma Hemolizi)',
  englishName: 'Paroxysmal Nocturnal Hemoglobinuria (PNH · ORPHA:447)',
  shortCode: 'PNH (ORPHA:447)',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:447',
  aliases: [
    'PNH',
    'Paroxysmal Nocturnal Hemoglobinuria',
    'Paroksismal Noktürnal Hemoglobinüri',
    'Marchiafava-Micheli',
    'Ekulizumab',
    'Eculizumab',
    'Ravulizumab',
    'Pegsetakoplan',
    'İptakopan',
    'CD55',
    'CD59',
    'PIGA',
    'Budd-Chiari',
    'ORPHA:447',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:447) · Kompleman Tetikleyicileri KESİN ✕: Asidoz (pH < 7,35) · Hipoksi · Hipotermi · Enfeksiyon · Turnike!',
      tone: 'rose',
    },
    {
      label: 'Başlıca Ölüm Nedeni: Katastrofik Tromboz (Budd-Chiari · Serebral Sinüs · PE!) → Zorunlu LMWH/UFH & Nöraksiyel Zamanlama!',
      tone: 'amber',
    },
    {
      label: 'Ekulizumab / Ravulizumab / Pegsetakoplan KESİLMEZ! Cerrahiyi Doz Sonrasına Planla · 1.000× Meningokok Sepsisi (Seftriakson!)',
      tone: 'indigo',
    },
    {
      label: 'Lökosit-Filtreli ABO-Özdeş ES (Gereksiz TDP ✕!) · Aplastik Anemi Örtüşmesi (↓Plt / ↓ANC) · NO Tükenmesi (PHT & Disfaji)!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'IPIG / BSH 2021–2024 PNH Guidelines · OrphanAnesthesia (ORPHA:447) · ASH Complement Therapy Consensus · Stoelting 8th Ed.',
  summary:
    'Kazanılmış PIGA mutasyonuyla eritrosit yüzeyinde kompleman inhibitörlerinin (CD55/CD59) kaybına bağlı gelişen Paroksismal Noktürnal Hemoglobinüri (ORPHA:447); kompleman aracılı intravasküler hemoliz, serbest hemoglobine bağlı NO tükenmesi (pulmoner HT, disfaji, KBH), ölümcül atipik tromboz (Budd-Chiari, serebral sinüs, PE) ve sıklıkla eşlik eden kemik iliği yetmezliği (pansitopeni) ile seyreder. Perioperatif güvenlik; Ekulizumab/Ravulizumab/Pegsetakoplan tedavisinin kesilmeden doz zamanlamasıyla sürdürülmesine, asidoz/hipoksi/hipotermi/enfeksiyon/turnikenin önlenmesine, meningokok sepsisine karşı uyanıklığa, agresif tromboprofilaksiye ve lökosit-filtreli ABO-özdeş ES desteğine dayanır.',
  redFlagBanner: {
    title: 'Paroksismal Noktürnal Hemoglobinüride (ORPHA:447) 5 Kritik Anestezi Kuralı',
    message:
      '1) Kompleman Kaskadını Alevlendiren 5 Tetikleyiciye Sıfır Tolerans (Asidoz · Hipoksi · Hipotermi · Enfeksiyon · Turnike): Cerrahi stres, asidoz (pH < 7,35 — gece hipoventilasyon asidozu bile kriz başlatır!), hipoksi, hipotermi, dehidratasyon, enfeksiyon ve turnike stazı ani “kırılma” (breakthrough) intravasküler hemolizi tetikler! Normokapni (pH 7,35–7,45), SpO₂ ≥ %96, çekirdek ısı ≥ 36,5 °C, dengeli IV hidrasyon, güçlü analjezi ve turnikeden kaçınma zorunludur! 2) Katastrofik Atipik Tromboz (Başlıca Ölüm Nedeni!) & Nöraksiyel Blok Güvenliği: PNH hastaları özellikle hepatik ven (Budd-Chiari!), portal/mezenterik ven, serebral venöz sinüs, DVT/PE ve arteriyel tromboz açısından ekstrem risk taşır — antikoagülasyonu gereksiz uzun kesme, hemostaz sağlanır sağlanmaz en erken saatte LMWH/UFH başlat! Eş zamanlı kemik iliği yetmezliğine bağlı trombositopeni ve antikoagülasyon nedeniyle nöraksiyel blok öncesi trombosit sayısı (≥ 75–80.000/µL) ile ASRA/ESAIC antikoagülan kesim saatlerini katı biçimde doğrula! 3) Kompleman İnhibitörleri (Ekulizumab · Ravulizumab · Pegsetakoplan · İptakopan) KESİLMEZ & 1.000× Meningokok Sepsisi Riski: Elektif majör cerrahiyi mümkünse son kompleman inhibitörü dozunun hemen ertesine (tepe koruma penceresine!) zamanla ve kırılma hemolizinde hematolojiyle ek/erken C5 inhibitörü planla! Terminal C5 blokajı Neisseria meningitidis (meningokok) ve kapsüllü bakteri sepsisi riskini 1.000–2.000 kat artırır — aşıları (MenACWY + MenB) doğrula ve post-op en hafif ateş/baş ağrısı/hipotansiyonda dakika kaybetmeden kan kültürü + yüksek doz IV Seftriakson başla! 4) Transfüzyon İlkeleri (Lökosit-Filtreli ABO-Özdeş ES · Gereksiz TDP ✕!) & Böbrek / Pigment Nefropatisi Koruması: Güncel kılavuzlarda lökosit-filtreli, ABO-özdeş ES standarttır (yıkanmış ES artık rutin şart değildir); ancak taze kompleman (C3/C5) içeren gereksiz TDP/plazma ve ABO-uyumsuz trombosit transfüzyonu hemolizi alevlendirebileceğinden kaçınılır! Foley’de koyu çay rengi idrar (hemoglobinüri!) izle, agresif izotonik sıvıyla diürezi ≥ 1–1,5 mL/kg/sa tut ve nefrotoksiklerden (NSAİİ, aminoglikozid) kaçın! 5) Kemik İliği Yetmezliği Örtüşmesi (Aplastik Anemi / MDS) & NO Tükenmesine Bağlı Disfaji / PHT: PNH hastalarının önemli kısmında pansitopeni (↓trombosit, ↓ANC nötropeni → mutlak asepsi!), immünsüpresyon (siklosporin nefrotoksisitesi!) ve allojenik KİT adaylığı (ışınlanmış + lökosit-filtreli kan!) vardır. Serbest Hb’nin NO’yu tüketmesine bağlı özofageal spazm/disfaji öyküsünde aspirasyon (RSI!) ve kronik pulmoner HT açısından pre-op TTE mutlaka değerlendirilir!',
  },
  cockpitHighlights: [
    {
      label: 'Kompleman Tetikleyicisi ✕',
      value: 'pH ≥ 7,35 · ≥ 36,5 °C · O₂',
      detail: 'Asidoz, hipoksi, hipotermi, enfeksiyon ve turnike “kırılma” (breakthrough) intravasküler hemolizi anında başlatır!',
      tone: 'rose',
    },
    {
      label: 'Tromboz & Nöraksiyel',
      value: 'Budd-Chiari / PE · LMWH!',
      detail: '1 numaralı ölüm nedeni atipik tromboz! Erken LMWH/UFH zorunlu · Nöraksiyel öncesi Plt ≥ 75–80 bin & ASRA saati şart!',
      tone: 'amber',
    },
    {
      label: 'C5/C3 İnhibitörü & Sepsis',
      value: 'Ekulizumab · Meningokok!',
      detail: 'İlacı KESME, cerrahiyi doz sonrasına planla! 1.000× meningokok sepsisi riski → ateş/şokta anında IV Seftriakson!',
      tone: 'indigo',
    },
    {
      label: 'Kan · Böbrek & İlik',
      value: 'Lökodeplete ES · TDP ✕',
      detail: 'ABO-özdeş lökosit-filtreli ES (KİT adayıysa ışınlı!), gereksiz TDP ✕! Koyu idrar izle, diürez ≥ 1–1,5 · PHT & disfaji tara!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'PIGA Mutasyonu, CD55/CD59 Kaybı & Kompleman Aracılı İntravasküler Hemoliz: X kromozomundaki PIGA geninin somatik mutasyonu GPI çapasını ortadan kaldırarak eritrosit yüzeyinde kompleman koruyucu CD55 (DAF) ve CD59 (MIRL — MAC inhibitörü) eksikliği yaratır. Alternatif kompleman yolunun sürekli düşük düzeyli aktivasyonu ve enfeksiyon/cerrahi/asidoz sırasında ani amplifikasyonu eritrositleri damar içinde parçalar (çok yüksek LDH, saptanamayan haptoglobin, Direkt Coombs negatif hemoglobinüri!).',
    'Serbest Hemoglobin, Nitrik Oksit (NO) Tükenmesi & Organ Tutulumu: Plazmaya salınan serbest hemoglobin, endotelyal vazodilatör NO’yu hızla bağlayıp tüketir → düz kas distonisi (şiddetli özofageal spazm/disfaji, karın ağrısı, erektil disfonksiyon), pulmoner vazokonstriksiyon/pulmoner hipertansiyon ve kronik renal hemosiderozis/KBH gelişir. Akut kırılma hemolizinde tübüler tıkanmayla pigment ABH’si ve hiperkalemi oluşur.',
    'Katastrofik Trombofili (Başlıca Mortalite Nedeni): Kompleman aracılı trombosit aktivasyonu, prokoagülan mikropartiküller, NO tükenmesi ve fibrinoliz bozukluğu nedeniyle tedavisiz PNH hastalarının ~%40’ında tromboz gelişir. En tipik ve ölümcül yerleşimler hepatik venler (Budd-Chiari sendromu), portal/mezenterik venler, serebral venöz sinüsler, DVT/PE ve koroner/serebral arterlerdir.',
    'Klinik Alt Tipler & Kemik İliği Yetmezliği Örtüşmesi: (1) Klasik hemolitik PNH (büyük klon > %50, ağır hemoliz/tromboz), (2) Kemik iliği yetmezliği (Aplastik Anemi / MDS) ile ilişkili PNH (belirgin trombositopeni ve nötropeni eşlik eder!), (3) Subklinik PNH (küçük klon < %1–10, klinik hemoliz yok). Proksimal C3 inhibitörleri (Pegsetakoplan) damar dışı hemolizi de önler ancak akut enfeksiyon/cerrahide daha şiddetli farmakodinamik kırılma hemolizi yapabilir!',
  ],
  severityClassification: {
    title: 'PNH Klinik Fenotipi, Kompleman Tedavi Durumu ve Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Grup 1 — Subklinik PNH (Küçük Klon < %1–10 · Hemoliz / Tromboz Yok · Çoğunlukla AA/MDS Zemini)',
        criteria:
          'Normal LDH, hemoglobinüri veya tromboz öyküsü yok; klinik riski esasen altta yatan aplastik anemi/MDS sitopenileri belirler.',
        anestheticImplication:
          'Standart kompleman tetikleyicilerinden kaçın; trombosit/ANC eşiklerini, enfeksiyon asepsisini ve KİT adayıysa ışınlanmış/lökodeplete kanı uygula.',
      },
      {
        stage: 'Grup 2 — Kompleman İnhibitörü Altında Stabil Klasik PNH (Ekulizumab / Ravulizumab / Pegsetakoplan)',
        criteria:
          'LDH < 1,5× ÜSN, stabil Hb, aktif tromboz yok, meningokok aşıları (MenACWY + MenB) güncel.',
        anestheticImplication:
          'İLAÇ DOZUNU KESME — cerrahiyi son dozun hemen ertesine planla! Asidoz/hipotermi/turnike ✕, erken LMWH, aseptik/meningokok uyanıklığı!',
      },
      {
        stage: 'Grup 3 — PNH + Kemik İliği Yetmezliği (Trombositopeni < 50–75 bin · Nötropeni · Siklosporin)',
        criteria:
          'Aynı hastada hem tromboz riski hem kanama/enfeksiyon riski (çift kenarlı bıçak!); böbrek disfonksiyonu olabilir.',
        anestheticImplication:
          'NÖRAKSİYEL BLOKTAN KAÇIN! Trombosit/lökodeplete+ışınlı ES planı, mutlak sterilite/nötropenik önlem, hematolojiyle tromboprofilaksi dengesi!',
      },
      {
        stage: 'Grup 4 — Tedavisiz Aktif Hemolitik PNH · Kırılma Hemolizi (LDH > 2×) veya Aktif Tromboz (Budd-Chiari / PE)',
        criteria:
          'Yüksek serbest Hb, koyu hemoglobinüri, akut ABH veya akut splanknik/serebral/pulmoner tromboz.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Önce Ekulizumab/Ravulizumab + terapötik antikoagülasyonla kontrol sağla; hayati acilde YBÜ + acil C5 blokajı + UFH/LMWH!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kompleman İnhibitörünü Asla Kesme, Cerrahiyi Doz Sonrasına Zamanla ve Meningokok Sepsisini Unutma',
      content:
        'Ekulizumab (2 haftada bir), Ravulizumab (8 haftada bir), Pegsetakoplan veya İptakopan tedavisi perioperatif dönemde kesintisiz sürdürülür — elektif majör cerrahi mümkünse son dozun hemen ertesindeki tepe düzey günlerine planlanır (cerrahi sırasında kırılma hemolizi çıkarsa hematolojiyle ek doz!). C5 blokajı meningokok sepsisi riskini 1.000–2.000 kat artırdığından aşılar (MenACWY + MenB) teyit edilir ve post-op en hafif ateş/titreme/ense sertliğinde anında IV Seftriakson başlanır!',
    },
    {
      number: 2,
      title: 'Asidoz, Hipoksi, Hipotermi, Enfeksiyon ve Turnikeyi Engelleyerek Kırılma Hemolizini Önle',
      content:
        'Asidoz (pH < 7,35) ve doku hipoksisi alternatif kompleman yolunu doğrudan alevlendirir! İntraoperatif hafif normokapni/alkaloz (EtCO₂ 32–36 mmHg, pH 7,35–7,45), SpO₂ ≥ %96, çekirdek ısı ≥ 36,5 °C, pre-op erken IV dengeli hidrasyon, tam ağrı kontrolü ve turnike/uzun venöz stazdan kaçınma sağlanır.',
    },
    {
      number: 3,
      title: 'Atipik Trombozu (Budd-Chiari · Serebral Sinüs · PE) Agresif Profilaksiyle Önle & Nöraksiyel Eşikleri Koru',
      content:
        'Tromboz PNH’de bir numaralı ölüm nedenidir: cerrahi kanama kontrolü sağlanır sağlanmaz (6–12 sa) LMWH/UFH + mekanik pnömatik kompresyon başlatılır; post-op açıklanamayan karın ağrısı/asit (Budd-Chiari/mezenterik tromboz!) veya baş ağrısı/nörolojik bulguda (serebral sinüs trombozu!) anında görüntüleme istenir. Nöraksiyel blok yalnızca trombosit ≥ 75–80.000/µL ve ASRA/ESAIC antikoagülan kesim saatleri tam sağlandıysa düşünülebilir.',
    },
    {
      number: 4,
      title: 'Lökosit-Filtreli ABO-Özdeş ES Kullan, Gereksiz TDP’den Kaçın ve Böbreği / NO Dengesini Koru',
      content:
        'Transfüzyon gerektiğinde standart lökosit-filtreli, ABO-özdeş ES (allojenik KİT adayıysa ışınlanmış!) güvenlidir; kompleman (C3/C5) içeren gereksiz TDP ve ABO-uyumsuz trombositlerden kaçınılır. Foley idrar rengi sürekli izlenir (koyu idrar = kırılma hemolizi → agresif diürez ≥ 1,5 mL/kg/sa!), NSAİİ ve nefrotoksikler yasaklanır; disfaji/özofageal spazm varsa aspirasyona (RSI) ve PHT için TTE’ye dikkat edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Asit-Baz, Oksijenasyon & Sıcaklık (Kompleman Freni)',
      direction: 'stable',
      target: 'pH 7,35–7,45 (Asidoz ✕!) · SpO₂ ≥ %96 · Isı ≥ 36,5 °C · EtCO₂ 32–36 mmHg',
      rationale:
        'Asidoz, hipoksi ve hipotermi kompleman aktivasyonunu tetikleyerek tedavi altındaki hastada bile kırılma hemolizini başlatır.',
    },
    {
      parameter: 'Renal Perfüzyon, Diürez & Elektrolitler',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · Diürez ≥ 1,0 (Hemoglobinüride ≥ 1,5–2,0 mL/kg/sa!) · K⁺ 3,5–5,0',
      rationale:
        'Serbest hemoglobin NO’yu tüketerek renal vazokonstriksiyon ve tübüler pigment ABH’si yapar; hemolizde ani hiperkalemi gelişir.',
    },
    {
      parameter: 'Sağ Ventrikül / Pulmoner Basınç & Koagülasyon Dengesi',
      direction: 'stable',
      target: 'PVR Artışı ✕ (PHT Varsa!) · Erken Post-Op LMWH/UFH · Plt & Fibrinojen İzlemi',
      rationale:
        'Kronik NO tükenmesi ve sessiz PE’ler pulmoner hipertansiyon yaratır; tromboz ve kanama dengesi yakından izlenmelidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kompleman İnhibitörünün (Ekulizumab / Ravulizumab / Pegsetakoplan) Kesilmesi & Gereksiz TDP / ABO-Uyumsuz Plazma Yükü',
        detail:
          'İlacın kesilmesi katlanarak artan rebound intravasküler hemoliz ve ani Budd-Chiari/PE trombozu yapar; taze plazma kompleman sağlayarak hemolizi alevlendirebilir.',
        alternative: 'Cerrahiyi son dozun hemen ertesine planla; koagülopatide mümkünse spesifik faktör konsantreleri (Fibrinojen/PCC) ve lökodeplete ABO-özdeş ES seç.',
      },
      {
        agent: 'Asidoz / Hipoventilasyon, Turnike Uygulaması & Nefrotoksik Ajanlar (NSAİİ · Aminoglikozid · İyotlu Kontrast Yükü)',
        detail:
          'Respiratuvar/metabolik asidoz ve turnike stazı komplemanı doğrudan aktive eder; NSAİİ’ler PNH’nin kronik renal hemosiderozis/KBH zemininde hızlı ABH yapar.',
        alternative: 'Normokapnik ventilasyon, turnikesiz cerrahi, Parasetamol + multimodal analjezi ve agresif dengeli hidrasyon.',
      },
      {
        agent: 'Düşük Trombosit (< 75–80 bin) veya Terapötik Antikoagülasyon Altında Nöraksiyel Blok & Gereksiz Demir/EPO Uyaranları',
        detail:
          'Aplastik anemi örtüşmesi ve zorunlu antikoagülasyon spinal epidural hematom riskini katlar; kontrolsüz hemolizde demir yüklemesi/EPO klonu büyütebilir.',
        alternative: 'Genel anestezi veya koagülasyon/trombosit uygunsa yüzeyel US-rehberli periferik sinir blokları.',
      },
    ],
    caution: [
      {
        agent: 'Cerrahi Stres / Enfeksiyon Altında Pegsetakoplan (Proksimal C3 İnhibitörü) veya İptakopan Kullanımı',
        detail:
          'Proksimal inhibitörler yüksek PNH eritrosit klonu koruduğundan, ağır cerrahi/enfeksiyonda gelişen farmakodinamik kırılma hemolizi çok ani ve şiddetli olabilir.',
        alternative: 'Hematolojiyle pre-op yakın LDH/Hb izlemi ve kırılma hemolizinde kurtarma dozu (ek Pegsetakoplan veya geçici IV Ekulizumab) protokolünü önceden hazırla.',
      },
      {
        agent: 'Antifibrinolitikler (Traneksamik Asit — TXA) & İmmünsüpresanlar (Siklosporin — Böbrek/HT)',
        detail:
          'PNH’de aşırı trombofilik zemin nedeniyle rutin profilaktik TXA risk/yarar analizi gerektirir (yalnızca hayatı tehdit eden kanamada hematolojiyle!); Siklosporin böbrek fonksiyonunu ve tansiyonu bozar.',
        alternative: 'Öncelikle mekanik hemostaz + kan ürünü/faktör optimizasyonu; Siklosporin düzey ve kreatinin izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli Normotermik & Normokapnik Genel Anestezi (Propofol / Sevofluran + Remifentanil / Fentanil + Roküronyum / Sugammadeks)',
        detail:
          'Asit-baz dengesini, oksijenasyonu ve stres yanıtını kararlı tutar; hipoventilasyon kaynaklı respiratuvar asidozu önler.',
      },
      {
        agent: 'Erken Post-Op LMWH (Enoksaparin) / UFH + Pnömatik Kompresyon + Meningokok Uyanıklığında Erken IV Seftriakson',
        detail:
          'PNH’nin iki en büyük perioperatif ölüm nedenini (katastrofik tromboz ve fulminan meningokok sepsisi) doğrudan hedef alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kompleman İnhibitörleri (Ekulizumab · Ravulizumab · Pegsetakoplan · İptakopan)',
        action: 'continue',
        actionLabel: 'ASLA Kesme — Elektif Cerrahiyi Son Dozun Hemen Ertesine (Tepe Koruma Penceresine) Planla!',
        timing: 'Ekulizumab 2 hf / Ravulizumab 8 hf şemasını koru; majör cerrahide kırılma hemolizi (LDH ↑↑) çıkarsa hematolojiyle erken kurtarma dozu uygula',
        rationale:
          'Kompleman blokajının düşmesi cerrahi stres altında hızla masif intravasküler hemoliz ve ölümcül splanknik/pulmoner tromboza yol açar.',
      },
      {
        drugClass: 'Antikoagülanlar (Varfarin · DOAK · LMWH — Tromboz Öyküsü veya Tedavisiz PNH)',
        action: 'individualize',
        actionLabel: 'Tromboz Riski Ekstrem — En Kısa Kesinti Süresiyle Köprüle & Hemostaz Sonrası 6–12 Saatte Yeniden Başla!',
        timing: 'Hematolojiyle LMWH/UFH köprüleme planla; terapötik antikoagülasyon kesintisini minimumda tut',
        rationale:
          'PNH’de birkaç günlük antikoagülasyon boşluğu bile Budd-Chiari, serebral sinüs trombozu veya masif PE tetikleyebilir.',
      },
      {
        drugClass: 'Meningokok Profilaktik Antibiyotiği (Penisilin / Makrolid) · Folik Asit · Siklosporin (AA Örtüşmesi)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et (Cerrahi Profilaksiye Ek Olarak Aseptik & Böbrek Korumasını Sürdür)',
        timing: 'Sabah dozları alınır; siklosporin alanlarda kreatinin, K⁺ ve Mg²⁺ izlenir',
        rationale:
          'Meningokok profilaksisi ve folat desteği enfeksiyon ve kemik iliği rezervini korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Kontrolsüz İntravasküler Hemoliz (LDH > 2× ÜSN, Koyu Hemoglobinüri), Yeni/Akut Tromboz (Budd-Chiari / PE / DVT), Kompleman İnhibitörü Başlanmamış Yüksek Klonlu (> %50) Semptomatik PNH veya Düzeltilmemiş Ağır Trombositopeni / Aktif Enfeksiyon',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Kompleman İnhibitörü (Ekulizumab/Ravulizumab), Antikoagülasyon & Enfeksiyon Kontrolü Sağla',
      detail:
        'Kontrolsüz PNH’de elektif cerrahi perioperatif tromboz, kırılma hemolizi ve ABH mortalitesini katlar.',
    },
    {
      condition: 'Kompleman İnhibitörü Altında Stabil PNH (Son Doz Yeni Yapılmış, LDH < 1,5×, Aşılar Güncel), Trombosit / ANC Güvenli, Antikoagülasyon & Lökodeplete ES Planı Hazır',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (pH ≥ 7,35 · ≥ 36,5 °C · Turnike ✕ · Erken LMWH & Sepsis Uyanıklığı)',
      detail:
        'Hematoloji koordinasyonuyla tam kompleman blokajı ve tromboprofilaksi altında cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'PNH alt tipi (klasik hemolitik vs aplastik anemi/MDS örtüşmesi), kompleman inhibitörü türü ve son doz tarihi (Ekulizumab/Ravulizumab/Pegsetakoplan/İptakopan), meningokok aşı durumu (MenACWY + MenB) ve profilaktik antibiyotik, geçmiş atipik trombozlar (Budd-Chiari, portal/serebral/PE), özofageal spazm/disfaji (NO tükenmesi — aspirasyon!), efor dispnesi (PHT!) ve kanama/morarma öyküsü değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + ANC + trombosit + retikülosit, LDH (hemoliz aktivitesi!), haptoglobin, total/direkt bilirubin, kreatinin/eGFR, K⁺, KCFT (Budd-Chiari/hepatik konjesyon!), koagülasyon/D-dimer, idrar tahlili (hemosiderinüri/hemoglobinüri), kan grubu + antikor tarama (lökosit-filtreli ABO-özdeş ES; KİT adayıysa ışınlanmış!), 12-derivasyon EKG ve semptomatik/kronik hemolizli hastada TTE (PHT taraması!).',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonu ZORUNLUDUR: cerrahinin kompleman inhibitörünün tepe koruma günlerine zamanlanması, kırılma hemolizi olursa kurtarma dozu planı, perioperatif LMWH/UFH köprüleme takvimi ve gerekiyorsa trombosit/ES eşiği yazılı olarak netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Normokapnik & Normotermik Genel Anestezi (Çoğu Vakada İlk Tercih): Eşlik eden trombositopeni ve erken/zorunlu antikoagülasyon nedeniyle nöraksiyel bloklarda dikkatli olunur (Plt ≥ 75–80 bin ve ASRA süreleri şart!). Genel anestezide güçlü analjeziyle cerrahi stres yanıtı ve kompleman aktivasyonu en aza indirilir.',
      ],
      monitoringAndAccess: [
        'Foley İdrar Sondası (Kırılma Hemolizi = Ani Koyu İdrar İzlemi!), Çekirdek Isı Probu (≥ 36,5 °C), 5-Derivasyon EKG ve Majör Cerrahi / PHT / Aktif Riskte İnvaziv Arteriyel Hat (seri AKG: pH ≥ 7,35, PaO₂, K⁺, Hb, laktat!). Nötropeni/kompleman blokajı nedeniyle tüm IV/santral/arteriyel girişimlerde maksimum steril bariyer uygulanır.',
      ],
      airwayManagement: [
        'Disfaji / Özofageal Spazm Öyküsünde Aspirasyon Koruması (RSI) & Atravmatik Entübasyon: NO tükenmesine bağlı özofageal dismotilite/disfaji varsa hızlı seri indüksiyon (RSI) tercih edilir; trombositopeni varsa nazal girişim ve travmatik laringoskopiden kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Asidozsuz, Hipoksisiz ve Turnikesiz İdame: Pre-op açlıkta erken IV dengeli sıvı başlanır. İntraoperatif pH 7,35–7,45 (EtCO₂ 32–36 mmHg), SpO₂ ≥ %96 ve normovolemi korunur; pnömatik ekstremite turnikesinden mümkünse kesinlikle kaçınılır (zorunluysa hematoloji onayı + minimal süre!). Transfüzyon gerekirse yalnızca lökosit-filtreli ABO-özdeş ES kullanılır.',
      ],
      ventilationFluidPosition: [
        'Aktif Isıtma (≥ 36,5 °C) · Agresif Dengeli Hidrasyon · PVR & Mekanik VTE Koruması: Zorunlu hava ısıtıcısı ve sıvı ısıtıcısı kullanılır; diürez ≥ 1,0 mL/kg/sa tutulur (hemoglobinüri çıkarsa ≥ 1,5–2,0 mL/kg/sa!). Aralıklı pnömatik kompresyon (IPC) indüksiyondan önce başlatılır; PHT varsa hipoksi/hiperkapni ve yüksek PEEP önlenir.',
      ],
      emergenceAndExtubation: [
        'Hipoventilasyonsuz (Asidoz ✕!), Titremesiz ve Normoksik Ekstübasyon: Postoperatif opioid kaynaklı hipoventilasyon ve CO₂ retansiyonu respiratuvar asidozla komplemanı tetikleyip gece kırılma hemolizi başlatır — tam NMB geri dönüşü (TOF ≥ 0,9, Sugammadeks!), normotermi ve yakın SpO₂/EtCO₂ izlemi sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '24–72 Saat Kırılma Hemolizi, Tromboz & Sepsis İzlemi (HDU/YBÜ): Majör cerrahi sonrası ilk 48–72 saat günlük Hb, LDH, retikülosit, bilirubin, kreatinin, K⁺, trombosit ve idrar rengi takip edilir; hipoksemi ve gece hipoventilasyonu önlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & Hipoventilasyon Yapmayan Multimodal Analjezi: Parasetamol, düşük doz titre opioidler, IV Ketamin/Lidokain veya koagülasyon uygunsa yüzeyel periferik bloklarla ağrı kontrolü sağlanır; böbrek koruması için NSAİİ’lerden kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken LMWH/UFH + Atipik Tromboz & Meningokok Sepsisi Alarmı: Kanama kontrolü sonrası 6–12 saat içinde LMWH/UFH yeniden başlanır. Post-op açıklanamayan sağ üst kadran ağrısı/asit (Budd-Chiari!), şiddetli karın ağrısı (mezenterik tromboz!), baş ağrısı/konfüzyon (serebral sinüs trombozu!) veya dispne (PE!) gelişirse acil BT/anjiyografi çekilir; en hafif ateş/titreme/hipotansiyonda derhal meningokok sepsisi varsayılarak IV Seftriakson başlanır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pnh-anesthesia-pearls',
      title: 'PNH Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'ORPHA:447 · IPIG · C5/C3 İnhibitörü',
      tone: 'indigo',
      items: [
        '1. “Eski Ders Kitabı: Mutlaka Yıkanmış ES Ver” Efsanesi Güncellendi: Eskiden donör plazmasındaki kompleman korkusuyla yalnızca yıkanmış ES önerilirdi; ancak güncel IPIG/BSH kanıtları standart lökosit-filtreli, ABO-özdeş ES’nin güvenle kullanılabildiğini (ve yıkanmış kan beklerken hayati gecikme yaşanmaması gerektiğini) göstermiştir — asıl kaçınılması gereken gereksiz TDP/plazma ve ABO-uyumsuz trombositlerdir!',
        '2. C5 İnhibitörü Alan Hastada Ateş = Aksi Kanıtlanana Dek Fulminan Meningokok Sepsisi: Ekulizumab veya Ravulizumab alan hastada aşı tam olsa bile (aşı tüm serogrupları %100 korumaz!) post-op hafif ateş, halsizlik veya baş ağrısı saatler içinde ölümcül meningokoksemiye ilerleyebilir — laboratuvar sonucu beklemeden kan kültürü + yüksek doz IV Seftriakson ver!',
        '3. Gece Hipoventilasyonu & Opioid Asidozu Kırılma Hemolizini Tetikler: Hastalığın adındaki “noktürnal” kavramı, uyku sırasındaki hafif fizyolojik CO₂ retansiyonu ve pH düşüşünün komplemanı aktive etmesinden doğar — postoperatif aşırı opioid sedasyonuyla CO₂ yükselmesi aynı mekanizmayla sabaha karşı ağır hemoglobinüri krizi başlatır!',
        '4. PNH’de Post-Op Karın Ağrısı = “Basit Gaz Sancısı” Değil, Budd-Chiari veya Mezenterik Tromboz Olabilir: PNH’de trombozlar bacaklardan çok intraabdominal venlere (hepatik, portal, mezenterik) yerleşir — post-op açıklanamayan karın ağrısı, hızlı KCFT yükselişi veya laktat artışında derhal kontrastlı portal/hepatik ven görüntülemesi (böbrek hidrasyonuyla!) planla!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Perioperatif Kırılma (Breakthrough) Hemolizi / Katastrofik Tromboz veya Fulminan Meningokok Sepsisi',
    subtitle: 'Asidoz/Hipoksiyi Düzelt · Agresif Diürez (≥ 1,5–2 mL/kg/sa) · Acil IV Seftriakson (Ateş/Şokta!) · Hematolojiyle Kurtarma C5 Dozu & UFH/LMWH!',
    triggers: [
      'Cerrahi stres, asidoz, enfeksiyon veya gecikmiş kompleman inhibitörü dozuyla ani kırılma intravasküler hemolizi (koyu hemoglobinüri, hızla düşen Hb, LDH fırlaması, hiperkalemi, ABH)',
      'Kompleman blokajı altında ani ateş/hipotansiyon/purpura (fulminan meningokok sepsisi!) veya post-op akut Budd-Chiari / masif PE / serebral venöz sinüs trombozu',
    ],
    recognition: [
      'KIRILMA HEMOLİZİ: Foley’de ani koyu kırmızı/kola rengi idrar, düşen Hb, yükselen LDH (> 2–3×) ve K⁺, oligüri/kreatinin artışı ve şiddetli disfaji/karın ağrısı (NO tükenmesi).',
      'MENİNGOKOK SEPSİSİ / TROMBOZ: Ani yüksek ateş, taşikardi, baş ağrısı/ense sertliği, peteşi/purpura ve hızlı septik şok; veya ani hipoksemi/RV yüklenmesi (PE!), sağ üst kadran ağrısı/KCFT artışı (Budd-Chiari!).',
    ],
    immediateSteps: [
      '1. MENİNGOKOK SEPSİSİ ŞÜPHESİNDE (İLK 15–30 DK HAYAT KURTARIR!): Ateş, titreme, açıklanamayan taşikardi/hipotansiyon veya baş ağrısı varsa sonuç beklemeden kan kültürü al ve derhal 2 g IV SEFTRİAKSON (+ sepsis şoku resüsitasyonu, Noradrenalin, gerekirse Deksametazon!) başla!',
      '2. AKUT KIRILMA HEMOLİZİNDE: Asidozu ve hipoksiyi derhal düzelt (%100 O₂, normokapni/hafif alkaloz, pH ≥ 7,35–7,45!), çekirdek ısıyı ≥ 36,5 °C yap; pigment ABH’sini önlemek için izotonik dengeli sıvıyla diürezi ≥ 1,5–2,0 mL/kg/sa’ye çıkar, hiperkalemiyi (Kalsiyum + İnsülin/Dekstroz) tedavi et, kritik anemide lökosit-filtreli ABO-özdeş ES ver ve hematolojiyle acil ek/erken IV EKULİZUMAB (kurtarma dozu!) planla!',
      '3. KATASTROFİK TROMBOZDA (PE / BUDD-CHİARİ / SEREBRAL SİNÜS): Acil BT anjiyografi/Doppler/MR venografi çek; cerrahi ekiple kanama riskini değerlendirip derhal terapötik IV UFH veya LMWH başlat (ve tedavisiz PNH’de acil Ekulizumab başlanmasını sağla — yalnızca antikoagülasyon PNH trombozunu durdurmaya yetmez!).',
      '4. YBÜ DEVRİ & SERİ İZLEM: Seri Hb, LDH, K⁺, kreatinin, fibrinojen/D-dimer, KCFT ve idrar çıkışı takibiyle YBÜ’de izle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Pulmoner Emboli & Akut Tromboz Protokolünü Aç',
  },
  quickChecklist: [
    'PNH klon tipi (klasik vs AA/MDS örtüşmesi), kompleman inhibitörü son doz tarihi ve meningokok aşıları (MenACWY + MenB) doğrulandı',
    'Elektif cerrahi son kompleman inhibitörü dozunun hemen ertesine zamanlandı; kırılma hemolizi için hematoloji kurtarma planı hazırlandı',
    'Kompleman tetikleyicileri dışlandı: pH 7,35–7,45, SpO₂ ≥ %96, ısı ≥ 36,5 °C, erken IV hidrasyon, turnikesiz cerrahi ve hipoventilasyonsuz ekstübasyon',
    'Trombosit (≥ 75–80 bin?) & ASRA süreleri kontrol edildi; lökosit-filtreli ABO-özdeş ES (KİT adayıysa ışınlı!) rezerve edildi, gereksiz TDP dışlandı',
    'Erken post-op LMWH/UFH + IPC, Foley hemoglobinüri izlemi, NSAİİ yasağı ve ateş/şokta anında IV Seftriakson (meningokok!) emri planlandı',
  ],
  contextualLinks: [
    {
      label: 'Pulmoner Emboli (PE) Acil Protokolü (PNH Katastrofik Tromboz & Akut RV Yetmezliği)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (PNH + Aplastik Anemi Pansitopenik Kanama Yönetimi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Transfüzyon İlkeleri & Kan Koruma)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemolitik Anemiler — G6PD · CAD · Sıcak AİHA (İntravasküler Hemoliz & Hemoglobinüri Yönetimi)',
      href: '#arac=comorbidities&sub=hemolytic-anemias',
      badge: 'Hematoloji',
    },
    {
      label: 'Megaloblastik Anemi & Aplastik Anemi / MDS (PNH Kemik İliği Yetmezliği Örtüşmesi · Işınlanmış Kan)',
      href: '#arac=comorbidities&sub=megaloblastic-and-aplastic-anemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (PNH Atipik & Splanknik/Serebral Tromboz Yönetimi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Hemoglobinürik Pigment Nefropatisi & Agresif Diürez)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (PNH Kronik Renal Hemosiderozis & NSAİİ Yasağı)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Sağ Kalp Yetersizliği (NO Tükenmesi & Kronik PE Kaynaklı Pulmoner Hipertansiyon)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'KVS',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (PNH Budd-Chiari Sendromu & Portal Ven Trombozu)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Yatak Başı AKG Analizi (pH ≥ 7,35 Kompleman Koruması · PaO₂ · K⁺ & Laktat)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (PNH Zorunlu Perioperatif Tromboprofilaksi & Köprüleme)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Heparin (UFH) Protokolü (Akut Budd-Chiari / PE & Hızlı Geri Döndürülebilir Köprüleme)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Seftriakson Protokolü (Ekulizumab / Ravulizumab Alan PNH’de Acil Meningokok Sepsisi Tedavisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Brodsky RA. How I treat paroxysmal nocturnal hemoglobinuria. Blood. 2021;137(10):1304–1309 & Patriquin CJ, Kiss T, Caplan S, et al. How we treat paroxysmal nocturnal hemoglobinuria: A consensus statement of the Canadian PNH Network and review of the national registry. Eur J Haematol. 2019;102(1):36–52.',
      type: 'guideline',
      note: 'Ekulizumab/Ravulizumab/Pegsetakoplan perioperatif devamı, kırılma (breakthrough) hemolizi yönetimi, meningokok aşısı/profilaksisi, lökosit-filtreli ES ve atipik tromboz antikoagülasyonu.',
    },
    {
      citation:
        'OrphanAnesthesia / Orphanet (ORPHA:447 — Paroxysmal nocturnal hemoglobinuria) & British Society for Haematology (BSH) Guidelines on the Management of Paroxysmal Nocturnal Haemoglobinuria.',
      type: 'orphan',
      note: 'Kompleman tetikleyicileri (asidoz, hipoksi, hipotermi, turnike, enfeksiyon), NO tükenmesine bağlı disfaji/PHT, nöraksiyel trombosit/ASRA eşikleri ve aplastik anemi örtüşmesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Paroxysmal Nocturnal Hemoglobinuria & Complement-Mediated Hemolysis.',
      type: 'textbook',
      note: 'Postoperatif hipoventilasyon asidozunun önlenmesi, hemoglobinürik pigment nefropatisi koruması, Budd-Chiari/mezenterik tromboz farkındalığı ve transfüzyon stratejisi.',
    },
  ],
};
