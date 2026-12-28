import { ComorbidityDefinition } from '../../types/comorbidities';

export const granulomatosisWithPolyangiitis: ComorbidityDefinition = {
  id: 'granulomatosis-with-polyangiitis',
  name: 'Wegener Granülomatozu — Polianjiitli Granülomatoz (GPA · ANCA Vasküliti)',
  englishName:
    'Granulomatosis with Polyangiitis (GPA / Wegener Granulomatosis — ORPHA:900) — Subglottic/Tracheal Stenosis Airway Crisis, Nasal Intubation Ban, Diffuse Alveolar Hemorrhage & Cavitary Pneumothorax, RPGN Renal Protection, High VTE Risk & Immunosuppression',
  shortCode: 'Wegener / GPA',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik', 'solunum', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:900',
  aliases: [
    'Wegener Granülomatozu',
    'Wegener Granulomatosis',
    'Polianjiitli Granülomatoz',
    'Granulomatosis with Polyangiitis',
    'GPA',
    'PR3-ANCA Vasküliti',
    'c-ANCA Vasküliti',
    'ORPHA:900',
    'Subglottik Stenoz Vasküliti',
  ],
  tags: [
    { label: 'ORPHA:900 · SUBGLOTTİK / TRAKEAL STENOZ (%15–25)! → Küçük ETT (5,0–6,0 mm / MLT) · Nazal Entübasyon MUTLAK ✕!', tone: 'rose' },
    { label: 'Akciğer: Diffüz Alveolar Hemoraji (Aktifse Ertele!) & Kaviter Nodüller → Düşük Basınçlı Ventilasyon (Pnömotoraks ✕)!', tone: 'amber' },
    { label: 'Böbrek (RPGN %70–80): NSAİİ & Nefrotoksik ✕ · Sisatrakuryum · Hiperkalemi/Nöropatide Süksinilkolin ✕!', tone: 'indigo' },
    { label: '7–20x VTE Riski! · Stres Doz Steroid · Siklofosfamid (Psödokolinesteraz ↓) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'EULAR 2022/2023 ANCA Vasküliti · ACR/VF Kılavuzu · Orphanet ORPHA:900 · Stoelting’s 8e',
  summary:
    'Polianjiitli Granülomatoz (GPA — eski adıyla Wegener Granülomatozu; ORPHA:900), çoğunlukla PR3-ANCA (c-ANCA) pozitif, küçük-orta damarları tutan nekrotizan granülomatöz sistemik vaskülittir. Klasik üçlüsü Üst Hava Yolu / KBB + Akciğer + Böbrek (hızlı ilerleyen glomerülonefrit — RPGN) tutulumudur. Non-vasküler cerrahide anestezistin karşısına çıkan en ölümcül tuzaklar şunlardır: (1) Hastaların %15–25’inde (sistemik remisyonda bile!) sessizce ilerleyen SUBGLOTTİK veya trakeal stenoz gelişir — “astım” sanılan stridor/ses kısıklığı gözden kaçırılırsa indüksiyonda standart 7,5–8,0 mm ETT geçmez ve zorlama tam tıkanma/kanamaya yol açar → pre-op nazofaringolaringoskopi/BT, küçük çaplı ETT (5,0–6,0 mm / MLT) ve mümkünse hava yoluna dokunmayan rejyonal/SGA seçimi hayat kurtarır; (2) Nazal septum perforasyonu, semer burun ve nekrotik friabl mukoza nedeniyle NAZAL ENTÜBASYON / NAZOGASTRİK MUTLAK ✕; (3) Aktif diffüz alveolar hemoraji (DAH) mutlak erteleme nedenidir; pulmoner kaviter nodüllerde yüksek PEEP/Pplato tansiyon pnömotoraks yapar; (4) %70–80 RPGN nedeniyle NSAİİ/nefrotoksikler yasaktır, Sisatrakuryum tercih edilir ve hiperkalemi/mononöritis multiplekste Süksinilkolin yasaktır; (5) Aktif GPA’da VTE riski 7–20 kat artmıştır, kronik steroidde stres dozu verilir ve Siklofosfamid psödokolinesterazı baskılar.',
  redFlagBanner: {
    title: 'WEGENER / GPA 5 MUTLAK ANESTEZİ TUZAĞI — SUBGLOTTİK STENOZ HAVA YOLU KRİZİ, NAZAL ENTÜBASYON KANAMASI, ALVEOLAR HEMORAJİ / KAVİTE PNÖMOTORAKSI, BÖBREK-SÜKSİNİLKOLİN VE MASİF VTE',
    message:
      '1) SUBGLOTTİK / TRAKEAL STENOZ (%15–25) SİSTEMİK REMİSYONDA BİLE İLERLEYEBİLİR! SES KISIKLIĞI, STRİDOR VEYA “ASTIM” SANILAN DİSPNE VARSA PRE-OP NAZOFARİNGOLARİNGOSKOPİ / BOYUN BT ŞARTTIR! 5,0–6,0 mm KÜÇÜK ETT / MLT HAZIRLA — DAR SEGMENTTEN BÜYÜK TÜPÜ ASLA ZORLAMA (ANİ TAM OBSTRÜKSİYON & ÖDEM!)! 2) NAZAL SEPTUM PERFORASYONU / NEKROTİK MUKOZA NEDENİYLE NAZAL ENTÜBASYON VE NAZOGASTRİK SONDA MUTLAK ✕ (DURDURULAMAYAN EPİSTAKSİS)! 3) AKTİF DİFFÜZ ALVEOLAR HEMORAJİDE (HEMOPTİZİ / HIZLI Hb ↓) ELEKTİF CERRAHİYİ MUTLAK ERTELE; PULMONER KAVİTER NODÜLLERDE YÜKSEK Pplato/PEEP KAVİTE RÜPTÜRÜ VE TANSİYON PNÖMOTORAKS YAPAR! 4) RPGN (%70–80 BÖBREK) + MONONÖRİTİS MULTİPLEKS: NSAİİ & NEFROTOKSİK MUTLAK ✕, SÜKSİNİLKOLİN ✕ (HİPERKALEMİ + SİKLOFOSFAMİD PSÖDOKOLİNESTERAZ İNHİBİSYONU!) → SİSATRAKURYUM SEÇ! 5) AKTİF GPA’DA VTE (DVT/PE) RİSKİ 7–20 KAT ARTMIŞTIR — AGRESİF TROMBOPROFİLAKSİ + STRES DOZ STEROİD!',
  },
  cockpitHighlights: [
    {
      label: 'Subglottik Stenoz (%15–25)',
      value: 'Küçük ETT (5–6 mm) · Nazal ✕!',
      detail: 'Remisyonda bile sessiz darlık gelişebilir! Pre-op KBB/BT, zorlama ✕, mümkünse rejyonal veya SGA/LMA; nazal entübasyon yasak!',
      tone: 'rose',
    },
    {
      label: 'Akciğer (DAH & Kaviteler)',
      value: 'DAH’ta Ertele · Düşük Pplato!',
      detail: 'Aktif alveolar hemoraji erteleme sebebidir; kaviter nodüllerde TV 6 mL/kg ve Pplato < 28 ile pnömotorakstan korun!',
      tone: 'amber',
    },
    {
      label: 'Böbrek (RPGN) & Kas Gevşetici',
      value: 'NSAİİ ✕ · Sisatrakuryum · Sch ✕',
      detail: 'Böbrek koruması şart; hiperkalemi, mononöritis multipleks ve Siklofosfamid nedeniyle Süksinilkolin yerine Sisatrakuryum!',
      tone: 'indigo',
    },
    {
      label: 'VTE & İmmünosüpresyon',
      value: '7–20x VTE Riski · Stres Doz',
      detail: 'Proaktif VTE profilaksisi! Kronik steroidde IV Hidrokortizon; Rituksimab/Siklofosfamidde yüksek enfeksiyon/lökopeni riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Subglottik / Trakeobronşiyal Stenoz (%15–25 — En Tehlikeli Hava Yolu Lezyonu!): Krikoid kıkırdak düzeyindeki granülomatöz skarlaşma, lümende sabit halkasal daralma yapar ve hastaların yarısından fazlasında sistemik hastalık tamamen remisyondayken bile ilerleyebilir! Siklik olarak yanlışlıkla “astım” tanısı alır; indüksiyon sırasında travmatik entübasyon veya büyük tüp denemesi dakikalar içinde subglottik ödemle “entübe edilemeyen/ventile edilemeyen” (CICO) felakete yol açar.',
    'Üst Hava Yolu Nekrozu (Nazal & Sinüs): Nazal septum perforasyonu, semer burun (saddle-nose) deformitesi, kronik pürülan/kanlı kabuklanma ve frajil nazofaringeal mukoza nedeniyle her türlü nazal enstrümantasyon (nazal ETT, nazal airway, nazogastrik sonda) şiddetli kanama ve kafa tabanı/doku travması riski taşır.',
    'Pulmoner Kapillarit (Diffüz Alveolar Hemoraji — DAH) & Kaviter Nodüller: Alveolar kapiller nekroz ani hemoptizi, ağır hipoksemi ve ARDS tablosu oluşturur. Kronik fazdaki ince duvarlı kaviter pulmoner nodüller ise yüksek pozitif basınçlı ventilasyon (yüksek PEEP/Pplato) altında yırtılarak tansiyon pnömotoraksa dönüşebilir.',
    'RPGN Böbrek Yetmezliği, Mononöritis Multipleks ve 7–20x VTE Riski: Hastaların %70–80’inde glomerülonefrit ve KBH/ABY (hiperkalemi, anemi, üremik trombosit disfonksiyonu!), %15–20’sinde periferik sinir vasküliti (mononöritis multipleks) ve aktif fazda 7–20 kat artmış DVT/PE riski vardır. Ayrıca Siklofosfamid plazma psödokolinesteraz aktivitesini düşürerek Süksinilkolin ve Mivakuryum etkisini saatlerce uzatır!',
  ],
  severityClassification: {
    title: 'GPA (Wegener) Organ Tutulumu ve Non-Vasküler Cerrahi Risk Triyajı',
    rows: [
      {
        stage: 'Remisyondaki Sınırlı / KBB-Baskın GPA (Aktif DAH veya RPGN Yok · Hava Yolu Biliniyor)',
        criteria:
          'BVAS = 0, stabil kreatinin, aktif hemoptizi yok; subglottik çap pre-op KBB/BT ile değerlendirilmiş.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Hava yolu darlığı yoksa standart/nazik yaklaşım; bilinen subglottik stenoz varsa mümkünse rejyonal veya SGA, entübasyonda küçük ETT (5,0–6,0 mm), nazal yol ✕, stres doz steroid!',
      },
      {
        stage: 'Kritik Subglottik / Trakeal Stenoz veya İleri KBH / Kronik Pulmoner Kavitasyon',
        criteria:
          'İnspiratuvar stridor, daralmış subglottik lümen (< 6–8 mm), eGFR < 30 mL/dk veya çoklu akciğer kaviteleri.',
        anestheticImplication:
          'YÜKSEK RİSK! KBB/göğüs cerrahisi hazır (rijit bronkoskop / jet ventilasyon / ön boyun erişim planı!), mümkünse rejyonal anestezi; genel anestezide küçük ETT/MLT, düşük Pplato, Sisatrakuryum ve YBÜ/HDU!',
      },
      {
        stage: 'Aktif Sistemik Alevlenme (Diffüz Alveolar Hemoraji, Aktif Hemoptizi, Hızlı Yükselen Kreatinin / RPGN)',
        criteria:
          'Yeni akciğer infiltratları + Hb düşüşü, aktif glomerülonefrit, ağır anemi veya yeni yüksek doz pulse steroid/Rituksimab-Siklofosfamid indüksiyonu.',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİLERİ MUTLAK ERTELE! Yalnızca hayat kurtarıcı acillerde (ör. bronkoskopi, kateter, acil batın) maksimum solunum/renal/hematolojik hazırlık ve YBÜ ile alınır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Subglottik Stenozu İndüksiyondan Önce Yakala! — Küçük ETT (5,0–6,0 mm) & Hava Yoluna Dokunmama İlkesi',
      content:
        'Ses kısıklığı, hırıltı, egzersiz dispnesi veya “astım” öyküsü olan her GPA hastasında pre-op KBB fleksibl laringoskopi ve/veya boyun-toraks BT istenir! Uygun cerrahide rejyonal anestezi veya (subglottik travmayı önlemek için!) SGA/LMA mükemmeldir. Entübasyon şartsa 5,0–6,0 mm küçük ETT / MLT ve video laringoskop hazırlanır; direnç hissedildiğinde ASLA zorlanmaz!',
    },
    {
      number: 2,
      title: 'Nazal Entübasyon, Nazal Airway ve Nazogastrik Sonda MUTLAK YASAK!',
      content:
        'GPA’daki nazal septum perforasyonu, nekrotik kabuklanma ve aşırı frajil mukoza nedeniyle burun içinden geçirilen her türlü tüp/sonda durdurulamayan epistaksise ve kafa tabanı/doku perforasyonuna yol açar → tüm hava yolu ve gastrik girişimler mutlaka ORAL yoldan nazikçe yapılır.',
    },
    {
      number: 3,
      title: 'Akciğer Koruması: Aktif DAH’ta Ertele · Pulmoner Kavitelerde Düşük Basınç (Pnömotoraks Önle!)',
      content:
        'Aktif diffüz alveolar hemoraji (hemoptizi + infiltrat + düşen Hb) varsa elektif cerrahi ertelenir. Kaviter akciğer nodülleri olan hastada yüksek tepe/plato basıncı kavite yırtılması ve tansiyon pnömotoraks yapar → akciğer koruyucu ventilasyon (TV 6 mL/kg IBW, Pplato < 28 cmH₂O, düşük-orta PEEP) ve ani Ppeak yükselmesinde pnömotoraks uyanıklığı!',
    },
    {
      number: 4,
      title: 'Böbrek Koruması (RPGN %70–80) + Sisatrakuryum Seçimi + Süksinilkolin Yasağı!',
      content:
        'NSAİİ’ler, aminoglikozidler ve gereksiz kontrast böbrek yetmezliğini hızla alevlendirir → kesinlikle kaçın, renal perfüzyonu (MAP ≥ 65–75) koru! Nöromusküler blokta organ bağımsız eliminasyonlu SİSATRAKURYUM (veya Atrakuryum) idealdir; hiperkalemi, mononöritis multipleks ve Siklofosfamid kaynaklı psödokolinesteraz düşüklüğü nedeniyle Süksinilkolin’den kaçınılır.',
    },
    {
      number: 5,
      title: '7–20 Kat Artmış VTE Riski & Perioperatif İmmünosüpresyon (Steroid + Rituksimab / Siklofosfamid)',
      content:
        'GPA özellikle aktif/erken remisyon fazında en trombojenik vaskülitlerden biridir → erken mobilizasyon + IPC + renal doza uyarlanmış farmakolojik VTE profilaksisi (LMWH/UFH) zorunludur! Kronik steroidde IV Hidrokortizon stres dozu verilir; Rituksimab/Siklofosfamid alanlarda nötropeni/lenfopeni ve fırsatçı enfeksiyon (PJP profilaksisi!) nedeniyle katı aseptik teknik uygulanır.',
    },
    {
      number: 6,
      title: 'Subglottik Ödem & Post-Op Stridor İçin Ekstübasyon Güvenliği (Cuff-Leak + Deksametazon)',
      content:
        'Entübe edilen subglottik stenozlu hastada ekstübasyon öncesi mutlaka kaflı kaçak (cuff-leak) testi yapılır, mukozal ödemi azaltmak için IV Deksametazon + nemlendirilmiş O₂ + hazır rasemik epinefrin nebul ve gerekirse KBB eşliğinde ekstübasyon planlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hava Yolu Basınçları (Pulmoner Kaviter Nodül / Fibrozis!)',
      direction: 'down',
      target: 'TV 6 mL/kg IBW · Pplato < 28 cmH₂O · Mütevazı PEEP (5–8 cmH₂O)',
      rationale: 'Yüksek pozitif basınç kaviter nodül rüptürüne ve intraoperatif tansiyon pnömotoraksa yol açar.',
    },
    {
      parameter: 'Renal Perfüzyon Basıncı (MAP) & Volüm',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg · Övolemi (ABY’de sıvı yüklenmesi ✕, hipovolemi ✕)',
      rationale: 'Hastaların %70–80’inde RPGN/KBH vardır; hipotansiyon ve nefrotoksikler diyaliz ihtiyacını tetikler.',
    },
    {
      parameter: 'Serum Potasyum & Koagülasyon',
      direction: 'stable',
      target: 'K⁺ < 5,0 mEq/L · Hb ≥ 8–9 g/dL (Üremik kanama / DAH kontrolü)',
      rationale: 'Hiperkalemi malign aritmi yapar; üremi trombosit fonksiyonunu bozarken aktif hastalık VTE’yi artırır.',
    },
    {
      parameter: 'VTE Profilaksisi & Sıcaklık',
      direction: 'stable',
      target: 'Aktif IPC + Renal Uyarlı LMWH/UFH · Normotermi (> 36 °C)',
      rationale: 'GPA’da DVT/PE riski genel popülasyonun 7–20 katıdır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nazal Entübasyon, Nazal Airway ve Nazogastrik Sonda',
        detail: 'Nazal septum perforasyonu ve friabl nekrotik mukozada durdurulamayan masif epistaksise yol açar!',
        alternative: 'Oral video laringoskopi / küçük çaplı oral ETT, SGA veya orogastrik sonda',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak) & Aminoglikozidler',
        detail: 'RPGN/KBH zemininde hızlı akut böbrek hasarı ve steroidle birlikte GİS kanaması tetikler!',
        alternative: 'Parasetamol + rejyonal blok + renal güvenli opioid (Fentanil/Remifentanil)',
      },
      {
        agent: 'Süksinilkolin (ve Mivakuryum)',
        detail: 'Üçlü risk: (1) KBH/ABY hiperkalemisi, (2) Mononöritis multipleks denervasyon hiperkalemisi, (3) Siklofosfamid psödokolinesteraz inhibisyonuyla uzamış paralizi!',
        alternative: 'Sisatrakuryum / Atrakuryum (organ bağımsız Hoffman eliminasyonu!) veya Rokuronyum',
      },
      {
        agent: 'Büyük Çaplı ETT Zorlaması (Bilinen / Şüpheli Subglottik Stenozda)',
        detail: 'Granülomatöz dar segmentte travma, kanama ve akut post-ekstübasyon tam hava yolu tıkanması (CICO) yapar!',
        alternative: '5,0–6,0 mm küçük ETT / MLT, rejyonal anestezi veya uygun vakada SGA/LMA',
      },
    ],
    caution: [
      {
        agent: 'Morfin, Meperidin ve Yüksek Doz Pankuronyum/Vekuronyum (eGFR < 30–45 mL/dk İse)',
        detail: 'Aktif metabolitlerin (M6G, normeperidin) ve kas gevşeticinin böbrekten atılımı bozulur → uzamış solunum depresyonu/nöbet.',
        alternative: 'Fentanil, Remifentanil, Hidromorfon (dikkatli) ve Sisatrakuryum',
      },
      {
        agent: 'Nöroaksiyel Blok (Mononöritis Multipleks veya Üremik Trombosit Disfonksiyonu / Antikoagülan Varsa)',
        detail: 'Mevcut periferik nöropatinin belgelenmesi ve trombosit/ASRA kontrolü zorunludur.',
        alternative: 'Normal koagülasyon + ayrıntılı bazal nörolojik kayıtla güvenli rejyonal (hava yolundan kaçınmak büyük avantajdır!)',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal Anestezi (Koagülasyon Uygun & Bazal Nöropati Belgelenmişse — Hava Yolundan Kaçınma Avantajı!)',
        detail: 'Subglottik stenozlu hastada trakeal enstrümantasyondan tamamen kaçınarak ödem ve re-stenoz riskini sıfırlar.',
      },
      {
        agent: 'Sisatrakuryum + Sevofluran/TIVA + Fentanil/Remifentanil + Küçük Oral ETT (5,0–6,0 mm)',
        detail: 'Böbrek yetmezliğinden bağımsız eliminasyon ve nazik hava yolu kontrolü sağlar.',
      },
      {
        agent: 'IV Hidrokortizon (Stres Dozu) + Deksametazon (Subglottik Ödem Profilaksisi) + Renal Uyarlı VTE Profilaksisi',
        detail: 'Adrenal kriz, post-ekstübasyon stridor ve yüksek VTE riskini eşzamanlı yönetir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ IV HİDROKORTİZON',
        timing: 'Sabah oral doz + orta-majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale: 'Adrenal krizi önler ve vaskülit remisyonunu korur.',
      },
      {
        drugClass: 'Rituksimab, Siklofosfamid, Azatioprin, Metotreksat veya Avakopan',
        action: 'individualize',
        actionLabel: 'ROMATOLOJİ / NEFROLOJİ PLANIYLA · ENFEKSİYON & LÖKOPENİ KONTROLÜ',
        timing: 'Elektif cerrahi Rituksimab infüzyon aralığının sonuna planlanır; Siklofosfamidde tam kan + psödokolinesteraz etkisi unutulmaz',
        rationale: 'Ağır immünosüpresyon, nötropeni, hemorajik sistit ve fırsatçı enfeksiyon riski taşır.',
      },
      {
        drugClass: 'Trimetoprim-Sülfametoksazol (PJP Profilaksisi — Yüksek Doz Steroid/Rituksimab Altında)',
        action: 'continue',
        actionLabel: 'DEVAM (HİPERKALEMİ & KREATİNİN ARTIŞI TAKİP!)',
        timing: 'İdame profilaksi devam eder',
        rationale: 'Trimetoprim tübüler K⁺ sekresyonunu azaltarak hafif hiperkalemi ve yalancı kreatinin artışı yapabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Diffüz Alveolar Hemoraji (Hemoptizi, Yeni Alveolar İnfiltrat, Düşen Hb) veya Aktif RPGN Alevlenmesi',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ MUTLAK ERTELE — Önce Remisyon İndüksiyonu',
      detail: 'Aktif pulmoner-renal sendromda perioperatif mortalite çok yüksektir; önce pulse steroid + Rituksimab/Siklofosfamid + gerekirse plazmaferez ile stabilize edilir.',
    },
    {
      condition: 'Yeni / Değerlendirilmemiş İnspiratuvar Stridor, Ses Kısıklığı veya Şiddetli Subglottik Stenoz',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce KBB Nazofaringolaringoskopi / Boyun BT & Hava Yolu Dilatasyon Planı',
      detail: 'Önceden haritalanmamış kritik subglottik darlık indüksiyonda tam hava yolu kaybına (CICO) yol açar.',
    },
    {
      condition: 'Remisyonda (BVAS = 0), Hava Yolu & Böbrek Fonksiyonu Değerlendirilmiş Stabil GPA',
      decision: 'proceed',
      decisionLabel: 'KÜÇÜK ETT / REJYONAL, BÖBREK KORUMASI & VTE PROFİLAKSİSİYLE DEVAM',
      detail: 'Subglottik hazırlık, nazal yol yasağı, düşük Pplato, Sisatrakuryum, stres doz steroid ve VTE korumasıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Üst hava yolu taraması ZORUNLUDUR: ses kısıklığı, inspiratuvar stridor, eforla hırıltı (astım sanılan subglottik stenoz!), nazal kabuklanma/kanama, semer burun ve önceki entübasyon/dilatasyon öyküsü sorgulanır.',
        'Hemoptizi/dispne (DAH!), oligüri/ödem (RPGN!), duyusal/motor asimetri (mononöritis multipleks — rejyonal öncesi kayıt!) ve tüm immünosüpresifler (Rituksimab/Siklofosfamid/steroid) kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Stridor, ses kısıklığı veya bilinen KBB tutulumunda PRE-OP KBB fleksibl nazofaringolaringoskopi ve boyun-toraks BT (subglottik çap + akciğer kaviter nodülleri!).',
        'Tam kan sayımı (anemi, lökopeni/Siklofosfamid!), kreatinin/eGFR, serum K⁺, idrar tahlili (aktif hematüri/silendir = RPGN alevlenmesi!), CRP/ESR ve EKG.',
      ],
      optimizationAndConsults: [
        'Subglottik stenoz varsa KBB ile ortak hava yolu stratejisi (gerekirse hazır rijit bronkoskop / trakeostomi seti), böbrek/immünosüpresyon için Nefroloji/Romatoloji konsültasyonu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun cerrahide rejyonal anestezi (hava yoluna dokunmama avantajı!) veya kısa vakada SGA/LMA tercih edilir; entübasyon gerekiyorsa küçük oral ETT (5,0–6,0 mm / MLT) ile dengeli genel anestezi.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + orta-majör cerrahide / KBH’da invaziv arter hattı ve saatlik idrar çıkışı; katı aseptik teknik (immünosüpresyon!).',
      ],
      airwayManagement: [
        'NAZAL YOL KESİNLİKLE ✕! Video laringoskop, 5,0–6,0 mm küçük kaflı ETT / MLT ve buji hazır bulundurulur; dar subglottik segmentte direnç varsa tüp asla zorlanmaz, bir boy küçük ETT’ye geçilir!',
      ],
      inductionAndMaintenance: [
        'Stres doz IV Hidrokortizon + renal güvenli ajanlar (Propofol/Etomidat + Fentanil/Remifentanil + SİSATRAKURYUM; Süksinilkolin ✕!).',
      ],
      ventilationFluidPosition: [
        'Pulmoner kaviter nodüller için akciğer koruyucu düşük basınçlı ventilasyon (TV 6 mL/kg, Pplato < 28, mütevazı PEEP); dengeli izotonik sıvılar (ne hipovolemi ne KBH’da aşırı yüklenme) ve intraoperatif IPC (VTE!).',
      ],
      emergenceAndExtubation: [
        'Subglottik stenozlu hastada ekstübasyon öncesi cuff-leak testi + IV Deksametazon (ödem önleme) + uyanık tam nöromusküler geri dönüş (TOF > 0,9)!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Subglottik stenozda PACU/HDU’da stridor ve solunum işi yakından izlenir (nemlendirilmiş O₂ + hazır rasemik epinefrin nebul!); post-op kreatinin, K⁺ ve Hb (gizli DAH!) kontrol edilir.',
      ],
      analgesiaStrategy: [
        'Parasetamol + rejyonal blok + renal güvenli opioidler (Fentanil; NSAİİ’ler MUTLAK ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken mobilizasyon ve renal uyarlı farmakolojik VTE profilaksisi (LMWH/UFH) geciktirilmez; enfeksiyon/sepsis bulguları (immünosüpresyon!) yakından taranır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif / Post-Ekstübasyon Subglottik Hava Yolu Obstrüksiyonu veya Kavite Rüptürü Pnömotoraks / DAH',
    subtitle: 'GPA’nın Üç Solunum Acilinde İlk 60 Saniye Kurtarma',
    triggers: [
      'Tanınmamış subglottik stenozda travmatik entübasyon veya post-ekstübasyon subglottik ödem',
      'Pulmoner kaviter nodülde yüksek hava yolu basıncına bağlı rüptür (tansiyon pnömotoraks)',
      'Aktif pulmoner kapillaritin cerrahi stresle diffüz alveolar hemorajiye (DAH) alevlenmesi',
    ],
    recognition: [
      'SUBGLOTTİK OBSTRÜKSİYON: Standart ETT’nin kordların hemen altında sert dirençle durması veya ekstübasyon sonrası şiddetli inspiratuvar stridor/desatürasyon!',
      'PNÖMOTORAKS: Ani yüksek Ppeak, tek taraflı solunum sesi kaybı, hipotansiyon ve desatürasyon!',
      'ALVEOLAR HEMORAJİ (DAH): ETT içinden parlak kırmızı yaygın kanlı sekresyon, ani ağır hipoksemi ve hızla düşen Hb!',
    ],
    immediateSteps: [
      '1. SUBGLOTTİK OBSTRÜKSİYON İSE: Büyük tüpü ASLA zorlama! Hemen 5,0–5,5 mm küçük ETT / MLT (veya geçişte SGA ile oksijenasyon!) dene; post-ekstübasyon stridorunda FiO₂ 1,0 + IV Deksametazon 8 mg + rasemik/nebülize Adrenalin + Heliox uygula ve ACİL KBB (rijit bronkoskop / acil trakeostomi!) çağır!',
      '2. TANSİYON PNÖMOTORAKS İSE: FiO₂ 1,0, PEEP’i azalt, tek taraflı ses kaybı/USG ile doğrula ve derhal iğne/parmak torakostomi + tüp torakostomi uygula!',
      '3. DİFFÜZ ALVEOLAR HEMORAJİ İSE: FiO₂ 1,0 + PEEP ile tamponad, kanama/koagülasyon parametrelerini düzelt (TXA / kan ürünleri), bronkoskopiyle doğrula ve acil Romatoloji/YBÜ ile IV pulse Metilprednizolon (500–1000 mg) + plazmaferez başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Hava Yolu Obstrüksiyonu Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Subglottik stenoz (ses kısıklığı, stridor, “astım” öyküsü) tarandı; şüphede pre-op KBB laringoskopi/BT alındı ve 5,0–6,0 mm küçük ETT / MLT hazırlandı',
    'Nazal entübasyon, nazal airway ve nazogastrik sonda (epistaksis/septum perforasyonu!) kesinlikle dışlandı',
    'Aktif DAH ve RPGN alevlenmesi dışlandı; kaviter akciğer nodüllerinde düşük basınçlı ventilasyon (Pplato < 28) planlandı',
    'NSAİİ ve Süksinilkolin yasaklandı (RPGN + mononöritis multipleks + Siklofosfamid!); Sisatrakuryum ve renal güvenli analjezi seçildi',
    'Stres doz IV Hidrokortizon, 7–20x VTE riski için IPC + renal uyarlı antikoagülan profilaksi ve immünosüpresyon aseptik önlemleri kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Subglottik / Trakeal Stenoz Yönetimi)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Hava Yolu',
    },
    {
      label: 'Poliarteritis Nodoza — PAN (ANCA-Negatif · Akciğeri Koruyan Vaskülit Farkı)',
      href: '#arac=comorbidities&sub=polyarteritis-nodosa',
      badge: 'Vaskülit',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (GPA’da 7–20 Kat Artmış DVT/PE Riski)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Pnömotoraks (Pulmoner Kaviter Nodül Rüptürü & Ventilasyon Koruması)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Solunum',
    },
    {
      label: 'Hava Yolu Obstrüksiyonu Acil Protokolü',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil Kriz',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif Steroid Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Deksametazon Protokolü (Subglottik Ödem Profilaksisi)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hellmich B, Sanchez-Alamo B, Schirmer JH, et al. EULAR recommendations for the management of ANCA-associated vasculitis: 2022 update. Ann Rheum Dis. 2024;83(1):30-47.',
      type: 'guideline',
      note: 'GPA (PR3-ANCA) remisyon/alevlenme yönetimi, Rituksimab/Siklofosfamid/Avakopan, yüksek VTE riski ve PJP profilaksisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Granulomatosis with Polyangiitis (Wegener Granulomatosis, ORPHA:900).',
      type: 'textbook',
      note: 'Subglottik stenoz (küçük ETT/MLT), nazal enstrümantasyon yasağı, DAH/kavite pnömotoraksı, RPGN böbrek koruması ve Siklofosfamid-psödokolinesteraz etkileşimi.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Granulomatosis with polyangiitis (ORPHA:900) & Quinn KA, et al. Subglottic stenosis in granulomatosis with polyangiitis. Rheum Dis Clin North Am.',
      type: 'orphan',
      note: 'ORPHA:900 klinik profili, remisyonda dahi ilerleyen subglottik stenoz ve perioperatif hava yolu yönetimi.',
    },
  ],
};
