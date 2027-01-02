import { ComorbidityDefinition } from '../../types/comorbidities';

export const tarSyndrome: ComorbidityDefinition = {
  id: 'tar-syndrome',
  name: 'TAR Sendromu — Radius Yokluğu ile Konjenital Hipoplastik Trombositopeni (ORPHA:3320 · Bilateral Radius Yok / Başparmak Var · Zor IV/Arter Erişimi · %15–30 KKH & İnek Sütü Alerjisi)',
  englishName: 'Thrombocytopenia-Absent Radius (TAR) Syndrome (ORPHA:3320)',
  shortCode: 'TAR Sendromu',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:3320',
  aliases: [
    'TAR Syndrome',
    'TAR Sendromu',
    'Thrombocytopenia-Absent Radius',
    'Radius Yokluğu Trombositopeni',
    'Konjenital Hipoplastik Trombositopeni',
    'RBM8A',
    '1q21 Delesyonu',
    'ORPHA:3320',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:3320) · Bilateral Radius Yokluğu (Başparmak VAR!) → Ön Kol IV / Radial Arter / NIBP Zor / İmkânsız!',
      tone: 'rose',
    },
    {
      label: 'Bebeklikte Ağır Trombositopeni (< 10–30 bin, Yaşla Düzelir — Gebelik/Stresle Düşer!) · Lökodeplete HLA/Tek Donör Trombosit!',
      tone: 'amber',
    },
    {
      label: '%15–30 Konjenital Kalp Defekti (ASD · VSD · Fallot Tetralojisi!) → Pre-Op TTE Şart! · %20–25 Renal Anomali!',
      tone: 'indigo',
    },
    {
      label: '%40–50 İnek Sütü Proteini Alerjisi (Ağır Trombosit Çöküşü!) · Lökemoid Reaksiyon (WBC > 50 bin) & Nadiren Mikrognati!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'OrphanAnesthesia (ORPHA:3320 — TAR Syndrome) · Orphanet 2023 Update · Stoelting 8th Ed. · Pediatric Hematology Consensus',
  summary:
    'RBM8A genindeki (1q21 delesyonu + hipomorfik alel) mutasyonlara bağlı TAR sendromu (ORPHA:3320); başparmakların korunduğu bilateral radius yokluğu/hipoplazisi, özellikle ilk 1–2 yaşta ağır seyreden hipoplastik trombositopeni, %15–30 konjenital kalp defekti (ASD, VSD, Fallot), %40–50 inek sütü proteini alerjisi ve alt ekstremite/böbrek anomalileriyle karakterizedir. Perioperatif anestezi yönetimi; üst ekstremite damar yolu ve radial arter/NIBP kısıtlılığının alt ekstremite veya US-rehberli erişimle çözülmesine, yaş/cerrahi riskine uygun lökosit-filtreli trombosit replasmanına, pre-op TTE’ye ve süt proteini/travma/nöraksiyel güvenliğine dayanır.',
  redFlagBanner: {
    title: 'TAR Sendromunda (ORPHA:3320) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Bilateral Radius Yokluğu (Başparmaklar Korunmuş!) — Üst Ekstremite IV, Radial Arter & NIBP Erişim Engeli: Kısa/deforme ön kollar ve radial arter yokluğu/anomalisi nedeniyle standart el sırtı/ön kol IV kanülasyonu, radial arter hattı ve standart kol NIBP ölçümü çoğunlukla imkânsız veya travmatiktir! İndüksiyon öncesi US-rehberli alt ekstremite (safen/dorsal ayak) veya proksimal/santral damar yolu, uygun boyutlu uyluk/baldır NIBP manşonu ve gerekirse femoral/dorsalis pedis arter hattı planla! 2) Yaşa ve Strese Bağlı Değişken Trombositopeni (İlk 2 Yaşta İKK Riski · Gebelikte Yeniden Düşüş!): Yenidoğan ve süt çocukluğunda trombositler sıklıkla < 10–30.000/µL düzeyindedir (en yüksek İKK ve GİS kanama dönemi!); 2 yaşından sonra çoğunlukla 50–150.000/µL’ye yükselir ancak enfeksiyon, inek sütü enteriti, cerrahi stres ve GEBELİKTE yeniden hızla düşebilir! Majör cerrahide ≥ 50.000/µL, nöroşirürji/kardiyak cerrahide ≥ 100.000/µL, nöraksiyel blokta ≥ 70–80.000/µL hedeflenir — alloimmünizasyonu önlemek için lökosit-filtreli, tek donör aferez trombosit kullan! 3) %15–30 Konjenital Kalp Defekti (ASD · VSD · Fallot Tetralojisi!) & %20–25 Renal Anomali: Her TAR hastasında elektif cerrahi öncesi güncel TTE şarttır! İntrakardiyak şant varsa tüm IV hatlara hava kabarcığı filtresi tak, PVR/SVR şant dengesini koru ve böbrek malformasyonu açısından kreatinin/eGFR kontrol et! 4) İnek Sütü Proteini Alerjisi (~%40–50) & Lökemoid Reaksiyon Tuzağı: İnek sütü proteini maruziyeti ağır gastroenterit/kanlı ishal ve trombosit sayısında ani derin çöküş tetikler — beslenme ve süt proteini/kazein içeren ilaç/ürün katkılarını sorgula! Bazı TAR bebeklerinde enfeksiyon olmadan WBC > 35–100.000/µL (lökemoid reaksiyon + eozinofili!) görülebilir — sepsis veya lösemi sanmadan önce klinik/CRP/periferik yaymayı değerlendir (ancak nadiren gerçek AML de bildirilmiştir!). 5) Hava Yolu, İskelet Pozisyonlaması & Kanama Yasakları: Vakaların küçük bir kısmında mikrognati, yüksek damak, servikal vertebra/alt ekstremite (diz/kalça displazisi, fokomeli!) anomalileri bulunur — zor hava yolu (VL) ve jel pedli ekstremite pozisyonlaması hazırla; trombositopenik hastada IM enjeksiyon, kör nazal entübasyon, rektal prob ve NSAİİ/Aspirin KESİN ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Vasküler & NIBP Erişimi',
      value: 'Radial Arter ✕ · US / Bacak!',
      detail: 'Bilateral radius yok (başparmak var!) → US-rehberli safen/proksimal IV, uyluk/baldır NIBP & femoral/dorsalis pedis arter!',
      tone: 'rose',
    },
    {
      label: 'Trombosit Eşikleri',
      value: '≥ 50 · ≥ 70–80 · ≥ 100 bin',
      detail: 'İlk 2 yaşta < 10–30 bin (İKK!) · Gebelik/stresle tekrar düşer! Lökodeplete tek donör aferez trombosit + IM/NSAİİ ✕!',
      tone: 'amber',
    },
    {
      label: 'Kardiyak & Renal Tarama',
      value: '%15–30 KKH (TTE!) · %25 Renal',
      detail: 'ASD, VSD, Fallot Tetralojisi mutlaka TTE ile taranır (şantta hava filtresi!) · Renal anomali için kreatinin/USG!',
      tone: 'indigo',
    },
    {
      label: 'Süt Alerjisi & Hava Yolu',
      value: 'İnek Sütü ✕ · WBC ↑ · VL',
      detail: 'İnek sütü enteriti trombositi çökertir! Lökemoid reaksiyonu (WBC ↑↑) enfeksiyonla karıştırma · Mikrognati/diz displazisi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Genetik Mekanizma & Fanconi Anemisinden Temel Farkı: RBM8A genindeki (1q21 delesyonu + karşı alelde hipomorfik SNP) bialelik defekt megakaryosit olgunlaşmasını (trombopoetin sinyal yanıtını!) bozarak konjenital amegakaryositik/hipoplastik trombositopeni yapar. TAR sendromunda BAŞPARMAKLAR HER ZAMAN MEVCUTTUR (oysa Fanconi anemisinde ve Holt-Oram’da başparmak hipoplazik/yoktur ve TAR’da pansitopeni/kemik iliği aplazisi beklenmez!).',
    'Yaşla İyileşen Ama Strese Duyarlı Trombositopeni: Trombosit sayısı yaşamın ilk 1–2 yılında en düşük (< 10–30 bin) olup ölümcül intrakraniyal veya GİS kanaması yapabilir; erişkinlikte çoğunlukla 50–150 bin bandında stabilize olur. Ancak gastroenterit (özellikle inek sütü proteini enteriti!), enfeksiyon, cerrahi ve gebelik dönemlerinde yeniden ciddi trombositopeni gelişebilir.',
    'Çoklu Organ Malformasyonları: Bilateral radial aplazi/hipoplazi (%100 — sıklıkla ulnar hipoplazi/humeroradyal sinostoz ve %40–50 alt ekstremite diz/kalça/patella anomalileri eşlik eder), konjenital kalp hastalıkları (%15–30: ASD, VSD, Fallot tetralojisi, PFO, koarktasyon), renal/genitoüriner anomaliler (%20–25: at nalı böbrek, ektopi, VUR) ve nadiren mikrognati/kraniyofasiyal dismorfizm.',
    'İnek Sütü İntoleransı & Lökemoid Reaksiyon: Bebeklerin ~%40–50’sinde şiddetli inek sütü proteini intoleransı/alerjisi görülür — ishal, kusma, rektal kanama ve eş zamanlı trombosit düşüşü yapar; ayrıca kemik iliği stresiyle benign lökemoid reaksiyon (WBC > 35–100 bin, eozinofili) ortaya çıkabilir.',
  ],
  severityClassification: {
    title: 'TAR Sendromu Yaş / Trombosit / KKH Profiline Göre Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Grup 1 — Erişkin / Büyük Çocuk Stabil TAR (Plt > 80–100 bin · KKH Yok · Minör/Ortopedik Cerrahi)',
        criteria:
          'Yaşla trombositler toparlanmış, kanama öyküsü hafif, TTE normal, üst ekstremite anatomisi kısa/deforme.',
        anestheticImplication:
          'Alt ekstremite/US-rehberli IV & uyluk NIBP planla; rutin trombosit transfüzyonu gerekmez (yedek hazır tut), NSAİİ/IM ✕!',
      },
      {
        stage: 'Grup 2 — Orta Trombositopeni (Plt 30–70 bin) veya Gebe TAR Hastası (Sezaryen / Doğum)',
        criteria:
          'Gebelikte trombosit düşüşü sık; nöraksiyel blok ve cerrahi hemostaz eşiği kritik.',
        anestheticImplication:
          'Majör cerrahi ≥ 50 bin, nöraksiyel ≥ 70–80 bin (lökodeplete tek donör aferez trombositle!); gebelikte yakın Plt izlemi!',
      },
      {
        stage: 'Grup 3 — Bebeklik / Ağır Trombositopeni (Plt < 10–30 bin) veya Nöroşirürji / Kardiyak Cerrahi',
        criteria:
          'Yüksek İKK ve GİS kanama riski; sıklıkla inek sütü enteriti veya lökemoid reaksiyon eşlik eder.',
        anestheticImplication:
          'İnsizyon ÖNCE lökodeplete aferez trombosit (majör ≥ 50 bin, nöroşirürji/KVC ≥ 100 bin) + atravmatik oral VL + nöraksiyel/IM/nazal ✕!',
      },
      {
        stage: 'Grup 4 — TAR + Konjenital Kalp Defekti (Fallot Tetralojisi · Geniş VSD/ASD · Pulmoner HT)',
        criteria:
          'Hem şant hemodinamisi hem trombositopeni hem zor damar erişimi eş zamanlı mevcut.',
        anestheticImplication:
          'PEDİATRİK / KARDİYAK ANESTEZİ + HEMATOLOJİ! Tüm IV hatlarda hava filtresi, SVR/PVR şant koruması, US-rehberli santral/femoral erişim!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Radial Arter ve Ön Kol IV Erişimini Varsayma — Alt Ekstremite, US-Rehberli Hat & Uygun NIBP Planla',
      content:
        'Bilateral radial aplazi nedeniyle ön kol venleri ve radial arter sıklıkla yok veya anomalilidir. Damar yolu ve invaziv arter hattı için ameliyat öncesi ultrasonla haritalama yap (safen/dorsal ayak veni, femoral/dorsalis pedis arter veya deneyimli elde US-rehberli internal juguler/femoral santral kateter — santral için Plt ≥ 20–50 bin!) ve NIBP manşonunu uyluk/baldır ölçüsüne göre seç.',
    },
    {
      number: 2,
      title: 'Yaşa ve Cerrahiye Göre Trombosit Eşiğini Koru; Alloimmünizasyonu Önlemek İçin Lökodeplete Tek Donör Ürün Seç',
      content:
        'Majör cerrahide ≥ 50.000/µL, nöroşirürji/kardiyak cerrahide ≥ 100.000/µL, nöraksiyel blokta ≥ 70–80.000/µL hedeflenir. Sık transfüzyon riski nedeniyle tüm trombositler lökosit-filtreli (mümkünse HLA/tek donör aferez!) olmalı ve insizyondan hemen önce infüze edilmelidir; IM enjeksiyon, kör nazal entübasyon, rektal prob ve NSAİİ/Aspirin yasaktır!',
    },
    {
      number: 3,
      title: 'Her TAR Hastasında Pre-Op TTE (ASD · VSD · Fallot) ve Böbrek Fonksiyonlarını Mutlaka Tara',
      content:
        'TAR hastalarının %15–30’unda konjenital kalp hastalığı ve %20–25’inde üriner malformasyon vardır — üfürüm duyulmasa bile ameliyat öncesi TTE ve kreatinin/eGFR görülür. Şant varsa IV hatlarda mikro-hava kabarcığı koruması ve endokardit profilaksisi (endikasyonu varsa) uygulanır.',
    },
    {
      number: 4,
      title: 'İnek Sütü Alerjisi, Lökemoid Reaksiyon & Olası Mikrognati / Alt Ekstremite Pozisyonlamasını Gözet',
      content:
        'İnek sütü proteini maruziyeti ağır enterit ve trombosit çöküşü yaptığından beslenme/ilaç katkıları kontrol edilir. Yüksek WBC/eozinofili tek başına sepsis sanılıp gereksiz erteleme yapılmadan klinik/CRP/yaymayla değerlendirilir. Mikrognati varsa VL hazır tutulur; diz/kalça displazisi nedeniyle nazik jel pedli pozisyonlama yapılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Trombosit Hedefi & Transfüzyon Zamanlaması',
      direction: 'stable',
      target: 'Majör ≥ 50 bin · Nöroşirürji / KVC ≥ 100 bin · Nöraksiyel ≥ 70–80 bin (İnsizyon Hemen Öncesi!)',
      rationale:
        'TAR’da trombosit sayısı stres, enfeksiyon ve gebelikle hızla düşebilir; insizyon öncesi pik trombosit cerrahi kanamayı önler.',
    },
    {
      parameter: 'Kardiyak Şant & Renal Perfüzyon (KKH / Üriner Anomali)',
      direction: 'stable',
      target: 'Normovolemi · Şantta SVR/PVR Dengesi & Hava Filtresi · Kreatinin/eGFR Koruması',
      rationale:
        'Fallot veya ASD/VSD’de sistemik hipotansiyon veya PVR artışı sağ-sol şantı derinleştirip ağır hipoksemi yapar.',
    },
    {
      parameter: 'Sıcaklık & Kanama Koruması',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C (Rektal Prob ✕!) · Hipertansif Pik ✕ (İKK Koruması!) · iCa²⁺ ≥ 1,10',
      rationale:
        'Hipotermi kalan trombositlerin agregasyonunu bozar; hipertansif öksürük bebek/trombositopenik hastada İKK riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler, Aspirin, IM Enjeksiyon, Kör Nazal Entübasyon & Rektal Isı Probu (Ağır Trombositopenide!)',
        detail:
          'Düşük trombosit zemininde trombosit fonksiyonunu bozar ve mukozal/kas/rektal kanama başlatır.',
        alternative: 'Parasetamol + titre opioidler; cilt/özofageal ısı ölçümü; atravmatik oral VL.',
      },
      {
        agent: 'Kör Radial Arter / Ön Kol Damar Ponksiyonu & İnek Sütü Proteini İçeren Beslenme / Ürünler',
        detail:
          'Radial aplazide kör girişimler ulnar arteri (elin tek besleyicisi!) zedeleyip el iskemisi ve hematom yapar; süt proteini ağır trombositopeni ve kolit tetikler.',
        alternative: 'US-rehberli alt ekstremite/femoral/santral erişim; katı süt proteini içermeyen diyet/formül.',
      },
    ],
    caution: [
      {
        agent: 'Sık Trombosit Transfüzyonu (Alloimmünizasyon!) & Şantlı Hastada Hava Kabarcıkları',
        detail:
          'Gereksiz profilaktik trombosit HLA alloimmünizasyonuna yol açarak gelecekteki kanamalarda trombosit refrakterliği yaratır.',
        alternative: 'Yalnızca kanıta dayalı eşiklerde, lökosit-filtreli tek donör aferez trombosit kullan; KKH’de tüm IV hatlara hava filtresi tak.',
      },
      {
        agent: 'Propofol ve İnek Sütü / Soya / Yumurta Alerjisi Ayırımı',
        detail:
          'TAR’da inek sütü proteini alerjisi sıktır — standart Propofol emülsiyonu inek sütü proteini içermez (soya yağı + rafine yumurta fosfatidi içerir), ancak ciddi çoklu gıda anafilaksisi olan bebeklerde alerji öyküsü netleştirilir.',
        alternative: 'Standart Propofol inek sütü alerjisinde güvenle kullanılabilir; çoklu anafilaksi şüphesinde Sevofluran indüksiyonu.',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Propofol + Fentanil / Remifentanil + US-Rehberli Alt Ekstremite / Santral Erişim',
        detail:
          'Kısa/deforme üst ekstremitelerde travmasız indüksiyon ve kararlı hemodinami sağlar.',
      },
      {
        agent: 'Lökosit-Filtreli Tek Donör Aferez Trombosit + Mukozal/Majör Cerrahide TXA + Parasetamol',
        detail:
          'Alloimmünizasyon riskini en aza indirirken güvenli cerrahi hemostaz ve NSAİİ’siz analjezi sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnek Sütü Proteini İçermeyen Özel Diyet & KKH / Renal İlaçlar',
        action: 'continue',
        actionLabel: 'Süt Proteini Yasağını Hastane Diyet & Anestezi Formuna Kırmızı İşaretle · Kardiyak İlaçları Sürdür',
        timing: 'Pre-op açlık süresi uzatılmaz (bebekte hipoglisemi/dehidratasyon ✕!)',
        rationale:
          'Yanlışlıkla verilen süt proteini postoperatif enterit ve ağır trombosit düşüşüne yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel Trombosit < 50.000/µL (Majör Cerrahi) ve Uygun Lökodeplete Aferez Trombosit Hazır Değil, TTE ile KKH Değerlendirilmemiş veya Aktif İnek Sütü Enteriti / Kanama Varsa',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · TTE + Hematoloji Trombosit Hazırlığı & Enterit Kontrolü Sağla',
      detail:
        'Tanısız KKH veya hazırlıksız ağır trombositopeni bebek/çocukta ani kardiyovasküler kollaps ve İKK riski taşır.',
    },
    {
      condition: 'Güncel TTE & Renal Değerlendirme Tamam, Trombosit Eşiği (≥ 50/100 bin) Sağlanmış veya Aferez Ürün Hazır, US-Rehberli Damar / NIBP Planı Netse',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Alt Ekstremite / US Erişim · Uyluk NIBP · Atravmatik VL · IM/NSAİİ ✕)',
      detail:
        'Anatomik ve hematolojik hazırlık tamamlandığında ortopedik, kardiyak ve obstetrik cerrahiler güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Üst ve alt ekstremite anatomisi (bilateral radius yokluğu, ulnar/humeral kısalık, diz/kalça displazisi!), mevcut kanama bulguları (peteşi, GİS kanaması), yaşa bağlı trombosit seyri, inek sütü proteini alerjisi, KKH üfürüm/siyanoz bulguları ve mikrognati/çene-boyun hava yolu muayenesi değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Ameliyat günü güncel tam kan + trombosit + periferik yayma (lökemoid reaksiyon vs enfeksiyon/lösemi!), PT/aPTT (genellikle normal), kreatinin/eGFR, 12-derivasyon EKG, güncel TTE (ASD/VSD/Fallot taraması!) ve kan grubu + lökodeplete tek donör aferez trombosit rezervasyonu.',
      ],
      optimizationAndConsults: [
        'Hematoloji + (KKH varsa) Pediatrik Kardiyoloji konsültasyonu yapılır; trombosit eşiği, insizyon öncesi aferez infüzyonu ve süt proteini içermeyen servis diyeti netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Atravmatik Genel Anestezi (Çoğu Pediatrik ve Trombositopenik Vakada İlk Tercih): Erişkin/gebe TAR hastasında trombosit ≥ 70–80.000/µL (stabil, normal koagülasyon) doğrulandıysa nöraksiyel blok bireysel olarak değerlendirilebilir.',
      ],
      monitoringAndAccess: [
        'Uyluk / Baldır NIBP Manşonu + Ayak / Kulak / Alın SpO₂ Sensörü + US-Rehberli Alt Ekstremite / Proksimal IV & Femoral/Dorsalis Pedis Arter: Ön koldan kör arteriyel girişim yapılmaz (tek besleyici ulnar arter korunmalıdır!). KKH şantı varsa tüm IV hatlara hava filtresi takılır.',
      ],
      airwayManagement: [
        'Atravmatik Oral Video Laringoskopi (Mikrognati Hazırlığı · Kör Nazal ✕!): Nadiren eşlik eden mikrognati ve yüksek damak için pediatrik/erişkin VL hazır tutulur; trombositopenide mukozal travmadan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Gerekirse Sevofluran İnhalasyon İndüksiyonu (Zor Damar Yolu Bebekte!) + İnsizyon Öncesi Aferez Trombosit: Zor IV erişimli bebeklerde yumuşak Sevofluran indüksiyonu sonrası US ile tek seferde IV açılıp aferez trombosit (10–15 mL/kg) verilir; majör cerrahide TXA eklenir.',
      ],
      ventilationFluidPosition: [
        'Alt Ekstremite / Diz Displazisi İçin Özel Jel Pedleme · Normotermi (≥ 36,5 °C — Rektal Prob ✕!) · KKH Şant Koruması: Deforme kısa kollar ve displastik diz/kalçalar zorlanmadan pedlenir; cilt/özofageal ısı probu kullanılır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Hipertansiyonsuz Yumuşak Ekstübasyon: Özellikle bebeklik döneminde trombositopenik İKK riskini önlemek için ıkınma ve tansiyon pikleri bastırılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '1 Saatlik Post-Transfüzyon Trombosit Kontrolü + Kanama / Nöroloji / KKH İzlemi: Cerrahi drenler, nörolojik durum (bebekte fontanel/irritabilite!) ve trombosit artışı yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & IM Enjeksiyonsuz Multimodal Analjezi: IV/oral Parasetamol ve titre opioidler (Fentanil/Morfin) kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Süt Proteini Diyeti Koruması & Gebelik/Post-Op Trombosit Düşüşü Takibi: Post-op stresle trombositler 24–72 saatte düşebileceğinden günlük CBC bakılır; süt proteini içermeyen diyet titizlikle sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tar-syndrome-anesthesia-pearls',
      title: 'TAR Sendromu Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'OrphanAnesthesia · ORPHA:3320',
      tone: 'indigo',
      items: [
        '1. “Radial Nabız Alamıyorum, Biraz Daha Derine Bakayım” = ELİN TEK ARTERİ OLAN ULNAR ARTERİ ZEDELEME!: TAR sendromunda radiusla birlikte radial arter de yoktur veya rudimenterdir — ön kolda kör arteriyel ponksiyon denemek elin tek besleyici damarı olan ulnar arterde tromboz/hematom ve el iskemisi yapar! Arter hattı gerekiyorsa US ile femoral veya dorsalis pedis seç!',
        '2. TAR vs Fanconi Anemisi Ayrımı (Başparmağa Bak!): İkisinde de radius yokluğu ve trombositopeni vardır — ancak TAR’da BAŞPARMAKLAR VARDIR ve kemik iliği pansitopenisi (aplastik anemi) gelişmez; Fanconi’de başparmak yoktur ve ağır pansitopeni/kanser gelişir!',
        '3. “WBC 62.000 — Bebek Ağır Sepsiste, Ameliyatı İptal Edelim!” Tuzağı: TAR bebeklerinde (özellikle inek sütü enteriti veya stres sırasında) enfeksiyon olmadan WBC 35.000–100.000/µL’ye çıkan benign lökemoid reaksiyon ve eozinofili görülebilir — CRP, prokalsitonin, ateş ve periferik yayma ile gerçek enfeksiyonu ayır!',
        '4. Erişkin TAR Gebesinde “Trombositleri 15 Yaşında Düzelmişti, Artık Normaldir” Yanılgısı: Çocuklukta 100.000 üzerine çıkan trombositler gebeliğin 3. trimesterinde veya enfeksiyon/cerrahi streste yeniden 20–40.000/µL bandına inebilir — sezaryen/epidural öncesi mutlaka aynı gün güncel trombosit gör!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'TAR Sendromunda Ağır Trombositopenik Hemoraji / İKK veya Konjenital Kalp Şant Krizi',
    subtitle: 'Kanamada Acil Lökodeplete Aferez Trombosit + TXA · Fallot/KKH Siyanotik Spellde %100 O₂ + Sıvı + Fenilefrin!',
    triggers: [
      'Ağır trombositopenik (< 20–30 bin) bebek/çocukta veya gebede cerrahi kanama, GİS hemorajisi veya intrakraniyal kanama',
      'Eşlik eden Fallot Tetralojisi / KKH’de indüksiyon/hipovolemiyle akut hipersiyanotik spell veya zor damar erişimi acili',
    ],
    recognition: [
      'TROMBOSİTOPENİK KRİZ: Cerrahi/mukozal yaygın sızıntı, yeni peteşi/ekimoz, bebekte bombe fontanel/letarji/nöbet (İKK!).',
      'KKH ŞANT KRİZİ: Ani derin desatürasyon, bradikardi/hipotansiyon ve azalan EtCO₂ (sağ-sol şant artışı!).',
    ],
    immediateSteps: [
      '1. ACİL HEMOSTAZ (İKK’da Görüntüleme Beklemeden!): Derhal LÖKOSİT-FİLTRELİ tek donör aferez trombosit (10–15 mL/kg bebekte; 1–2 Ü erişkinde → hedef ≥ 50 bin, İKK/nöroşirürjide ≥ 100 bin!) + IV Traneksamik Asit (15 mg/kg veya 1 g) + normotermi + iCa²⁺ ≥ 1,10 sağla!',
      '2. ACİL VASKÜLER ERİŞİM: Periferik IV başarısızsa ön kolda vakit kaybetme — derhal US-rehberli safen/femoral veya hayati şokta intraosseöz (tibia proksimali — alt ekstremite anatomisi uygunsa!) erişim kur!',
      '3. EŞLİK EDEN FALLOT / KKH HİPERSİYANOTİK SPELL’DE: %100 O₂, diz-göğüs / abdominal bası (SVR ↑), 10–20 mL/kg izotonik sıvı bolusu, IV Fenilefrin (5–10 µg/kg) veya Noradrenalin (SVR’yi yükseltip sağ-sol şantı tersine çevir!) ve derin anestezi/analjezi sağla!',
      '4. YBÜ DEVRİ & 1 SAATLİK TROMBOSİT KONTROLÜ: Transfüzyondan 1 saat sonra trombosit artışını doğrula (yetersizse HLA-uyumlu trombosit iste!) ve YBÜ’de izle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Güncel ameliyat günü trombosit sayısı, periferik yayma (lökemoid reaksiyon!) ve lökodeplete tek donör aferez trombosit stoğu doğrulandı',
    'Pre-op TTE (ASD · VSD · Fallot Tetralojisi — %15–30!) ve böbrek fonksiyonları (%20–25 renal anomali) incelendi',
    'Ön kol/radial arter ponksiyonu yasaklandı; US-rehberli alt ekstremite/femoral/santral erişim ve uyluk/baldır NIBP hazırlandı',
    'İnek sütü proteini alerjisi (%40–50) kaydedildi; süt proteini içermeyen servis diyeti ve olası mikrognati için VL hazırlandı',
    'IM enjeksiyon, kör nazal entübasyon, rektal prob ve NSAİİ/Aspirin yasaklandı; şant varsa IV hatlara hava filtresi takıldı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Ağır Trombositopenik Kanama & Aferez Trombosit)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Fallot Tetralojisi (TAR Sendromunda %15–30 KKH · Hipersiyanotik Spell & SVR/PVR Yönetimi)',
      href: '#arac=comorbidities&sub=tetralogy-of-fallot',
      badge: 'KVS',
    },
    {
      label: 'Atriyal Septal Defekt — ASD (TAR Sendromu KKH · Paradoksal Hava Embolisi Koruması)',
      href: '#arac=comorbidities&sub=atrial-septal-defect',
      badge: 'KVS',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (TAR Sendromu %20–25 Üriner / Renal Malformasyonlar)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'May-Hegglin Anomalisi (Diğer Kalıtsal Trombositopeni — Dev Trombosit & Sayaç Karşılaştırması)',
      href: '#arac=comorbidities&sub=may-hegglin-anomaly',
      badge: 'Hematoloji',
    },
    {
      label: 'Wiskott-Aldrich Sendromu (Mikrotrombositopeni + Ağır İmmün Yetmezlik Karşılaştırması)',
      href: '#arac=comorbidities&sub=wiskott-aldrich-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Trombositopenik Cerrahide Adjuvan Hemostaz)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ / Aspirin Yasağında Güvenli Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia / Orphanet (ORPHA:3320 — Thrombocytopenia-absent radius syndrome; 2023 clinical update) & Toriello HV. Thrombocytopenia-Absent Radius Syndrome. GeneReviews. 2009–2023.',
      type: 'orphan',
      note: 'Bilateral radial aplazide vasküler/arteriyel erişim kısıtlılığı, yaşla düzelen ama stres/gebelikte düşen trombositopeni, %15–30 KKH ve %40–50 inek sütü proteini alerjisi.',
    },
    {
      citation:
        'Boussion S, Escande F, Jourdain AS, et al. TAR syndrome: Clinical and molecular characterization of a cohort of 26 patients and description of novel noncoding variants of RBM8A. Hum Mutat. 2020;41(7):1220–1225.',
      type: 'guideline',
      note: 'RBM8A genotipi, başparmak korunmasıyla Fanconi ayrımı, lökemoid reaksiyon ve renal/kardiyak/iskelet malformasyon spektrumu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Cote CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.).',
      type: 'textbook',
      note: 'Pediatrik zor damar erişimi, lökodeplete aferez trombosit eşikleri, ulnar arter koruması ve şantlı KKH anestezi ilkeleri.',
    },
  ],
};
