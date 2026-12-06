export type AbgDisorderKey = 'mA' | 'mK' | 'rA' | 'rK';

export type DifferentialTag =
  | 'hagma'
  | 'nagma'
  | 'lactate_high'
  | 'osm_gap_high'
  | 'mixed_ma_rk'
  | 'dka_glucose_high'
  | 'k_low'
  | 'k_high'
  | 'cl_responsive'
  | 'cl_resistant'
  | 'uag_negative'
  | 'uag_positive'
  | 'aa_normal'
  | 'aa_elevated'
  | 'hypercapnia_acute'
  | 'hypercapnia_chronic'
  | 'anesthesia_icu';

export interface DifferentialRow {
  id: string;
  /** İlk sütun ana başlığı */
  title: string;
  /** İlk sütun alt açıklaması (isteğe bağlı) */
  subtitle?: string;
  /** 2., 3. (ve varsa 4.) sütun içerikleri */
  cells: string[];
  /** Grup başlığı satırı ise (ör. 1.2 A/B/C) */
  groupLabel?: string;
  /** Canlı AKG eşleştirme etiketleri */
  tags?: DifferentialTag[];
}

export interface DifferentialSubtable {
  id: string;
  code: string;
  title: string;
  note?: string;
  isFormulaTable?: boolean;
  columns: string[];
  /** Alt tablo düzeyinde eşleştirme etiketleri */
  sectionTags?: DifferentialTag[];
  rows: DifferentialRow[];
}

export interface AbgDisorderDifferential {
  key: AbgDisorderKey;
  number: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  accent: 'rose' | 'teal' | 'amber' | 'blue';
  summary: string;
  subtables: DifferentialSubtable[];
}

export const ABG_DIFFERENTIAL_SOURCES = [
  'Harrison’s Principles of Internal Medicine',
  'Rose & Post’s Clinical Physiology of Acid-Base and Electrolyte Disorders',
  'Brenner & Rector’s The Kidney',
  'West’s Respiratory Physiology',
  'Nunn’s Applied Respiratory Physiology',
  'Marino’s The ICU Book'
];

export const ABG_DIFFERENTIAL_DATA: AbgDisorderDifferential[] = [
  // ==================== 1. METABOLİK ASİDOZ ====================
  {
    key: 'mA',
    number: 1,
    title: '1. Metabolik Asidoz',
    shortTitle: 'Metabolik Asidoz',
    accent: 'rose',
    summary:
      'Serum Anyon Açığı (AG) temel alınarak iki ana gruba ayrılır: Yüksek Anyon Açıklı (HAGMA) ve Normal Anyon Açıklı / Hiperkloremik (NAGMA).',
    subtables: [
      {
        id: 'ma-hagma',
        code: '1.1',
        title: 'Yüksek Anyon Açıklı Metabolik Asidoz (HAGMA — GOLDMARK)',
        note: 'Temel mekanizma, klor dışındaki ölçülemeyen organik veya inorganik asitlerin birikerek bikarbonatı (HCO₃⁻) tüketmesidir.',
        columns: [
          'Kısaltma / Etiyoloji',
          'Biriken Ölçülemeyen Anyon',
          'Patofizyoloji ve Alt Tipler',
          'Kritik Klinik ve Laboratuvar İpuçları'
        ],
        sectionTags: ['hagma'],
        rows: [
          {
            id: 'goldmark-g',
            title: 'G – Glikoller',
            subtitle: 'Etilen glikol, Propilen glikol',
            cells: [
              'Glikolik asit, Oksalik asit (etilen); L-laktat (propilen)',
              'Etilen glikol (antifriz) alkol dehidrogenaz ile toksik metabolitlere dönüşür. Propilen glikol IV lorazepam/diazepam çözücüsü olarak yüksek dozda birikir.',
              'Yüksek ozmolal açık (erken dönem), idrarda zarf/iğne şeklinde kalsiyum oksalat kristalleri, akut böbrek hasarı (ABH), hipokalsemi.'
            ],
            tags: ['hagma', 'osm_gap_high', 'anesthesia_icu']
          },
          {
            id: 'goldmark-o',
            title: 'O – Oksoprolin',
            subtitle: '5-Oksoprolin / Piroglutamik asit',
            cells: [
              '5-oksoprolin (piroglutamat)',
              'Kronik parasetamol (asetaminofen) kullanımı, malnütrisyon, sepsis veya karaciğer hastalığında glutatyon depolarının tükenmesiyle γ-glutamil döngüsünün bozulması.',
              'Genellikle ileri yaş, kadın cinsiyet, kronik terapötik dozda parasetamol kullanan ve açıklanamayan HAGMA’sı olan hastalarda görülür.'
            ],
            tags: ['hagma']
          },
          {
            id: 'goldmark-l',
            title: 'L – L-Laktik Asidoz',
            subtitle: 'Tip A (Hipoksi) & Tip B (Non-hipoksik / PRIS)',
            cells: [
              'L-laktat',
              'Tip A (Doku hipoksisi): Şok, sepsis, ciddi anemi, mezenter iskemi, CO/siyanür zehirlenmesi, uzamış nöbet. Tip B (Hipoksi yok): Malignite (Warburg etkisi), karaciğer yetmezliği, metformin, PRIS (Propofol İnfüzyon Sendromu), NRTI’ler, linezolid, tiamin (B₁) eksikliği.',
              'En sık HAGMA nedenidir (serum laktat genellikle > 4 mmol/L). Siyanür/CO zehirlenmesinde venöz O₂ satürasyonu yüksek kalabilir. Uzamış/yüksek doz propofol infüzyonunda açıklanamayan laktik asidoz + rabdomiyoliz/Brugada benzeri EKG’de PRIS mutlaka düşünülmelidir.'
            ],
            tags: ['hagma', 'lactate_high', 'anesthesia_icu']
          },
          {
            id: 'goldmark-d',
            title: 'D – D-Laktik Asidoz',
            cells: [
              'D-laktat',
              'Kısa bağırsak sendromu veya jejunoileal bypass sonrası kolona ulaşan karbonhidratların bakteriyel fermantasyonu ile D-laktat üretimi.',
              'Rutin laboratuvar kitleri sadece L-laktatı ölçer; standart laktat normal gelir. Karbonhidratlı öğün sonrası ataksi, dizartri, konfüzyon tipiktir.'
            ],
            tags: ['hagma']
          },
          {
            id: 'goldmark-m',
            title: 'M – Metanol',
            cells: [
              'Formik asit (Format)',
              'Metanolün alkol dehidrogenaz ile formaldehite, ardından retina ve optik sinir için direkt toksik olan formik aside dönüşümü.',
              'Yüksek ozmolal açık, bulanık görme (“kar fırtınası” görüntüsü), optik disk ödemi, putamen nekrozu (BT/MR’da).'
            ],
            tags: ['hagma', 'osm_gap_high']
          },
          {
            id: 'goldmark-a',
            title: 'A – Aspirin',
            subtitle: 'Salisilatlar',
            cells: [
              'Salisilat, laktat, ketoasitler',
              'Oksidatif fosforilasyonun ayrışması (uncoupling) sonucu laktat ve keton artışı; ayrıca medüller solunum merkezinin direkt uyarımı.',
              'Tipik olarak mikst asit-baz bozukluğu yapar: erken dönemde respiratuar alkaloz + eş zamanlı HAGMA. Kulak çınlaması (tinnitus), hipertermi, non-kardiyojenik pulmoner ödem.'
            ],
            tags: ['hagma', 'mixed_ma_rk']
          },
          {
            id: 'goldmark-r',
            title: 'R – Renal Yetmezlik',
            subtitle: 'İleri evre KBH / ABH',
            cells: [
              'Sülfat, fosfat, ürat, hippurat',
              'GFR genellikle 15–20 mL/dk altına indiğinde diyetle alınan proteinlerin yıkımından oluşan inorganik asit anyonlarının atılamaması.',
              'AG genellikle ılımlı artar (nadiren 20–25 mEq/L üzerindedir). Eşlik eden hiperkalemi, hiperfosfatemi ve yüksek BUN/kreatinin.'
            ],
            tags: ['hagma', 'k_high']
          },
          {
            id: 'goldmark-k',
            title: 'K – Ketoasidoz',
            subtitle: 'DKA, Öglisemik DKA (SGLT2i), Alkolik, Açlık',
            cells: [
              'β-hidroksibütirat, Asetoasetat',
              'Diyabetik (DKA): İnsülin eksikliği + kontraregülatör hormon artışı. Öglisemik DKA (SGLT2 inhibitörleri — empagliflozin, dapagliflozin): Perioperatif açlık/cerrahi stres altında kan şekeri < 250 mg/dL iken gelişebilir. Alkolik (AKA): Kronik alkol + açlık + kusma. Açlık (Starvation): Uzamış açlıkta lipoliz.',
              'AKA’da β-hidroksibütirat baskındır; nitroprussid testi yalancı negatif/zayıf pozitif çıkabilir. SGLT2i kullanan perioperatif hastada glukoz normal/ılımlı olsa bile açıklanamayan HAGMA’da mutlaka kan/idrar ketonu ölçülmelidir.'
            ],
            tags: ['hagma', 'dka_glucose_high', 'anesthesia_icu']
          }
        ]
      },
      {
        id: 'ma-nagma',
        code: '1.2',
        title: 'Normal Anyon Açıklı (Hiperkloremik) Metabolik Asidoz (NAGMA)',
        note: 'Temel mekanizma, HCO₃⁻ kaybına karşılık elektroneutraliteyi korumak için böbreklerden Cl⁻ tutulumunun artması veya dışarıdan aşırı klorlu asit yüklenmesidir. Potasyum (K⁺) düzeyi ve İdrar Anyon Açığı (UAG) üzerinden sınıflandırılır.',
        columns: [
          'Ana Grup ve Etiyoloji',
          'Serum K⁺',
          'İdrar Anyon Açığı (UAG)',
          'Patofizyoloji ve Ayırıcı Özellikler'
        ],
        sectionTags: ['nagma'],
        rows: [
          {
            id: 'nagma-gi-diarrhea',
            groupLabel: 'A. Gastrointestinal HCO₃⁻ Kaybı',
            title: 'Şiddetli diyare, laksatif suistimali',
            cells: [
              'Düşük',
              'Negatif (Böbrek sağlam, NH₄⁺ atılımı yüksek)',
              'İnce bağırsak ve kolon sıvıları plazmadan daha yüksek oranda HCO₃⁻ ve K⁺ içerir. En sık NAGMA nedenidir.'
            ],
            tags: ['nagma', 'k_low', 'uag_negative']
          },
          {
            id: 'nagma-gi-fistula',
            groupLabel: 'A. Gastrointestinal HCO₃⁻ Kaybı',
            title: 'Pankreatik, biliyer veya ince bağırsak fistülleri / drenajları',
            cells: [
              'Düşük',
              'Negatif',
              'Pankreas ve safra salgıları HCO₃⁻ açısından çok zengindir (pankreas sıvısında 100 mEq/L üzerine çıkabilir).'
            ],
            tags: ['nagma', 'k_low', 'uag_negative']
          },
          {
            id: 'nagma-gi-ureterosig',
            groupLabel: 'A. Gastrointestinal HCO₃⁻ Kaybı',
            title: 'Üreterosigmoidostomi / Obstrükte ileal konduit',
            cells: [
              'Düşük',
              'Negatif (İdrar örneği güvenilir değildir)',
              'İdrardaki Cl⁻ bağırsak mukozasından emilirken lümene HCO₃⁻ salgılanır (Cl⁻/HCO₃⁻ değişimi).'
            ],
            tags: ['nagma', 'k_low', 'uag_negative']
          },
          {
            id: 'nagma-gi-resins',
            groupLabel: 'A. Gastrointestinal HCO₃⁻ Kaybı',
            title: 'Kolestiramin, CaCl₂, MgSO₄ kullanımı',
            cells: [
              'Normal / Düşük',
              'Negatif',
              'Bağırsak lümeninde HCO₃⁻ bağlayarak veya Cl⁻ ile değiştirerek fekal bikarbonat kaybına yol açar.'
            ],
            tags: ['nagma', 'k_low', 'uag_negative']
          },
          {
            id: 'nagma-rta-1',
            groupLabel: 'B. Renal Kaynaklı Nedenler (RTA’lar ve İlaçlar)',
            title: 'Tip 1 (Distal) RTA',
            subtitle: 'Sjögren, SLE, Amfoterisin B, Lityum, Genetik',
            cells: [
              'Düşük (Voltaj bağımlı tipte normal/yüksek)',
              'Pozitif (Böbrek H⁺ / NH₄⁺ atamaz)',
              'Distal tübül α-interkale hücrelerinde H⁺ sekresyon defekti. İdrar pH her zaman 5,5 üzerindedir. Nefrokalsinozis, kalsiyum fosfat taşları, hipositratüri tipiktir.'
            ],
            tags: ['nagma', 'k_low', 'uag_positive']
          },
          {
            id: 'nagma-rta-2',
            groupLabel: 'B. Renal Kaynaklı Nedenler (RTA’lar ve İlaçlar)',
            title: 'Tip 2 (Proksimal) RTA',
            subtitle: 'Multipl miyelom, Tenofovir, İfosfamid, Ağır metaller, Fanconi sendromu',
            cells: [
              'Düşük (HCO₃⁻ tedavisiyle derinleşir)',
              'Değişken (Genellikle pozitif, kararlı fazda negatif olabilir)',
              'Proksimal tübülde HCO₃⁻ geri emilim eşiğinin düşmesi. Serum HCO₃⁻ 12–18 mEq/L’ye düşünce distal asidifikasyon çalışır ve idrar pH 5,5 altına inebilir. Fanconi’de glikozüri, fosfatüri, aminoasidüri eşlik eder.'
            ],
            tags: ['nagma', 'k_low', 'uag_positive']
          },
          {
            id: 'nagma-rta-4',
            groupLabel: 'B. Renal Kaynaklı Nedenler (RTA’lar ve İlaçlar)',
            title: 'Tip 4 RTA (Hipoaldosteronizm)',
            subtitle: 'Diyabetik nefropati, NSAİİ, ACEi/ARB, Spironolakton, Heparin, Trimetoprim, Kalsinörin inhibitörleri',
            cells: [
              'Yüksek (Hiperkalemi)',
              'Pozitif',
              'Aldosteron eksikliği veya direnci. Hiperkalemi proksimal tübülde amonyagenezi (NH₃ üretimini) baskılar. İdrar pH 5,5 altındadır.'
            ],
            tags: ['nagma', 'k_high', 'uag_positive']
          },
          {
            id: 'nagma-early-ckd',
            groupLabel: 'B. Renal Kaynaklı Nedenler (RTA’lar ve İlaçlar)',
            title: 'Erken / Orta Evre Kronik Böbrek Hastalığı (KBH)',
            cells: [
              'Normal / Yüksek',
              'Pozitif',
              'GFR 20–50 mL/dk aralığında nefron kitlesi azaldığı için toplam amonyum (NH₄⁺) üretimi düşer; ancak organik anyonlar henüz birikmediği için AG normaldir.'
            ],
            tags: ['nagma', 'k_high', 'uag_positive']
          },
          {
            id: 'nagma-cai',
            groupLabel: 'B. Renal Kaynaklı Nedenler (RTA’lar ve İlaçlar)',
            title: 'Karbonik Anhidraz İnhibitörleri',
            subtitle: 'Asetazolamid, Topiramat',
            cells: [
              'Düşük',
              'Pozitif',
              'Proksimal tübülde bikarbonat geri emilimini bloke ederek izole Tip 2 RTA benzeri tablo oluşturur.'
            ],
            tags: ['nagma', 'k_low', 'uag_positive']
          },
          {
            id: 'nagma-saline',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'Hızlı ve yüksek hacimli %0,9 NaCl (İzotonik salin) infüzyonu',
            cells: [
              'Normal / Hafif yüksek',
              'Negatif / Değişken',
              'Plazmadan yüksek klor içeriği (154 mEq/L) nedeniyle dilüsyonel hiperkloremik asidoz (Stewart yaklaşımında SID düşüşü).'
            ],
            tags: ['nagma', 'anesthesia_icu']
          },
          {
            id: 'nagma-tpn',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'Total Parenteral Nütrisyon (TPN)',
            cells: [
              'Normal / Yüksek',
              'Negatif',
              'Katyonik aminoasitlerin (arjinin, lizin, histidin) metabolizması sırasında H⁺ açığa çıkar.'
            ],
            tags: ['nagma', 'anesthesia_icu']
          },
          {
            id: 'nagma-hcl',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'HCl, NH₄Cl alımı',
            cells: [
              'Normal / Yüksek',
              'Negatif',
              'Direkt hidroklorik asit yüklenmesi.'
            ],
            tags: ['nagma']
          },
          {
            id: 'nagma-dka-recovery',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'DKA İyileşme Fazı',
            cells: [
              'Düşük / Normal',
              'Negatif',
              'İnsülin ve salin tedavisiyle keton anyonları idrarla atılır (potansiyel HCO₃⁻ kaybı), yerine infüzyondan gelen Cl⁻ geçer; HAGMA tablosu NAGMA’ya dönüşür.'
            ],
            tags: ['nagma', 'anesthesia_icu']
          },
          {
            id: 'nagma-toluene',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'Toluen (Tiner) İnhalasyonu',
            cells: [
              'Düşük (Ciddi hipokalemi)',
              'Negatif (Yüksek idrar NH₄⁺)',
              'Toluen hippurik aside metabolize olur. Hippurat böbrekten çok hızlı atıldığı için serumda birikemez; akut klasik mekanizma HAGMA yerine negatif UAG’li NAGMA’dır (kronik maruziyette distal RTA benzeri tablo taklit edebilir).'
            ],
            tags: ['nagma', 'k_low']
          },
          {
            id: 'nagma-post-hypocapnia',
            groupLabel: 'C. Eksojen Asit / Klor Yükü ve Diğerleri',
            title: 'Post-hipokapnik metabolik asidoz',
            cells: [
              'Normal',
              'Negatif',
              'Kronik respiratuar alkalozun (ör. mekanik ventilasyonun hızla düzeltilmesi) ardından böbreğin HCO₃⁻ rejenerasyonunun gecikmesi.'
            ],
            tags: ['nagma', 'anesthesia_icu']
          }
        ]
      },
      {
        id: 'ma-formulas',
        code: '1.3',
        title: 'Metabolik Asidoz Ayırıcı Tanı Anahtarı (Formüller)',
        isFormulaTable: true,
        columns: ['Parametre', 'Formül', 'Klinik Yorum'],
        rows: [
          {
            id: 'ma-f-ag',
            title: 'Anyon Açığı (AG)',
            cells: [
              'AG = [Na⁺] − ([Cl⁻] + [HCO₃⁻])',
              'Normali 8–12 mEq/L. Hipoalbüminemi AG’yi yalancı düşük gösterir: albümin 42 g/L’nin (4,2 g/dL) altındaki her 10 g/L (1 g/dL) düşüş için AG’ye 2,5 mEq/L eklenir (Figge).'
            ]
          },
          {
            id: 'ma-f-winter',
            title: 'Winter Formülü',
            cells: [
              'Beklenen PaCO₂ = (1,5 × [HCO₃⁻]) + 8 ± 2',
              'Ölçülen PaCO₂ beklenenden yüksekse eşlik eden respiratuar asidoz, düşükse respiratuar alkaloz vardır.'
            ]
          },
          {
            id: 'ma-f-delta',
            title: 'Delta-Delta (Δ / Δ)',
            cells: [
              'ΔAG / ΔHCO₃⁻ = (AG − 12) / (24 − [HCO₃⁻])',
              'Yalnızca HAGMA’da kullanılır. 1–2 arası: Saf HAGMA. 1’in altı: Eşlik eden NAGMA. 2’nin üstü: Eşlik eden metabolik alkaloz veya kronik respiratuar asidoz.'
            ]
          },
          {
            id: 'ma-f-osm',
            title: 'Ozmolal Açık (OG)',
            cells: [
              'Ölçülen Osm − (2[Na⁺] + Glukoz/18 + BUN/2,8)',
              '10 mOsm/kg üzerinde olması toksik alkolleri (metanol, etilen glikol, propilen glikol) veya etanolü düşündürür.'
            ]
          },
          {
            id: 'ma-f-uag',
            title: 'İdrar Anyon Açığı (UAG)',
            cells: [
              'UAG = (İdrar Na⁺ + İdrar K⁺) − İdrar Cl⁻',
              'NAGMA’da kullanılır. Negatif değer (ör. −20 ila −50): Böbrek sağlam, kayıp GI kaynaklıdır (neGUTive). Pozitif değer: Renal asidifikasyon defekti (RTA).'
            ]
          }
        ]
      }
    ]
  },

  // ==================== 2. METABOLİK ALKALOZ ====================
  {
    key: 'mK',
    number: 2,
    title: '2. Metabolik Alkaloz',
    shortTitle: 'Metabolik Alkaloz',
    accent: 'teal',
    summary:
      'Oluşum (H⁺ kaybı veya HCO₃⁻ kazanımı) ve İdame (böbreğin fazla HCO₃⁻’ı atamaması) aşamalarından oluşur. Sınıflama İdrar Klor (İdrar Cl⁻) ve kan basıncı/volüm durumu üzerinden yapılır.',
    subtables: [
      {
        id: 'mk-cl-resp',
        code: '2.1',
        title: 'Klor-Duyarlı (Salin-Yanıtlı) Metabolik Alkaloz (İdrar Cl⁻ < 20 mEq/L)',
        note: 'Temel mekanizma ekstraselüler volüm ve klor kaybıdır. Böbrek sodyum ve kloru korumaya çalışırken bikarbonatı atamaz; %0,9 NaCl (ve gerekirse KCl) replasmanı ile düzelir.',
        columns: ['Etiyoloji', 'Volüm & KB', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['cl_responsive'],
        rows: [
          {
            id: 'mk-gi-loss',
            title: 'Gastrointestinal H⁺ / Cl⁻ Kaybı',
            subtitle: 'Kusma, nazogastrik drenaj, pilor stenozu',
            cells: [
              'Düşük / Normal',
              'Mide parietal hücrelerinden HCl kaybı, plazmaya eşdeğer miktarda HCO₃⁻ ekler. Hipovolemiye bağlı sekonder hiperaldosteronizm ve hipokalemi alkalozu kalıcı kılar.',
              'Paradoksal asidüri: Alkalemik olmasına rağmen idrar pH’ı asidiktir (< 5,5). Aktif kusma anında bikarbonatüri nedeniyle İdrar Na⁺ yalancı yüksek (> 20) çıkabilir; bu yüzden İdrar Cl⁻ esastır.'
            ],
            tags: ['cl_responsive', 'k_low', 'anesthesia_icu']
          },
          {
            id: 'mk-past-diuretic',
            title: 'Geçmiş / Uzak Diüretik Kullanımı',
            subtitle: 'Loop ve Tiazid',
            cells: [
              'Düşük / Normal',
              'İlaç etkisi sürerken NaCl ve K⁺ kaybı olur; ilaç kesildikten sonra böbrek kloru şiddetle tutmaya başlar.',
              'İlaç kesildikten sonra İdrar Cl⁻ < 20 mEq/L olur (aktif kullanımda > 20’dir). Gizli diüretik suistimalinde idrar diüretik taraması gerekebilir.'
            ],
            tags: ['cl_responsive', 'k_low']
          },
          {
            id: 'mk-post-hypercapnia',
            title: 'Post-Hiperkapnik Metabolik Alkaloz',
            cells: [
              'Düşük / Normal',
              'Kronik respiratuar asidozda (ör. KOAH) böbrek kompanzasyon olarak HCO₃⁻ tutar. Mekanik ventilasyonla PaCO₂ hızla düşürülürse biriken HCO₃⁻ açığa çıkar.',
              'Hasta klor ve volüm açısından eksikse (sıklıkla eşlik eden diüretik kullanımı nedeniyle) böbrek fazla HCO₃⁻’ı atamaz. Klor replasmanı yapılmadan alkaloz çözülmez.'
            ],
            tags: ['cl_responsive', 'anesthesia_icu']
          },
          {
            id: 'mk-villous',
            title: 'Villöz Adenom / Konjenital Kloridore',
            cells: [
              'Düşük',
              'Kolondan aşırı miktarda Cl⁻ ve K⁺ sekresyonu olur; klasik diyarelerin aksine metabolik asidoz yerine alkaloz gelişir.',
              'Konjenital kloridorede dışkı Cl⁻ düzeyi > 90 mEq/L’dir. Villöz adenomda şiddetli hipokalemi eşlik eder.'
            ],
            tags: ['cl_responsive', 'k_low']
          },
          {
            id: 'mk-cf',
            title: 'Kistik Fibrozis',
            cells: [
              'Düşük',
              'Ter bezlerinde CFTR kanal defekti nedeniyle terle aşırı NaCl kaybı.',
              'Özellikle sıcak havalarda veya infantlarda izole hipokloremik, hipokalemik metabolik alkaloz ile prezente olabilir.'
            ],
            tags: ['cl_responsive', 'k_low']
          },
          {
            id: 'mk-low-cl-diet',
            title: 'Düşük Klorlu Diyet / Formüla',
            cells: [
              'Normal / Düşük',
              'Yetersiz klor alımı nedeniyle böbrekte HCO₃⁻ atılımının bozulması.',
              'Nadir; genellikle klor içeriği hatalı üretilmiş bebek mamalarında tanımlanmıştır.'
            ],
            tags: ['cl_responsive']
          }
        ]
      },
      {
        id: 'mk-cl-res-ht',
        code: '2.2A',
        title: 'Klor-Dirençli (İdrar Cl⁻ > 20 mEq/L) — Hipertansiyon / Mineralokortikoid Fazlalığı',
        note: 'Volüm eksikliğinden bağımsız olarak böbrekten sürekli H⁺ ve K⁺ kaybı vardır. İzotonik salin infüzyonu tabloyu düzeltmez, hipertansif grupta kötüleştirebilir.',
        columns: ['Etiyoloji', 'Plazma Renin', 'Plazma Aldosteron', 'Patofizyoloji ve Ayırıcı Özellikler'],
        sectionTags: ['cl_resistant'],
        rows: [
          {
            id: 'mk-conn',
            title: 'Primer Hiperaldosteronizm',
            subtitle: 'Conn sendromu, bilateral adrenal hiperplazi',
            cells: [
              'Düşük',
              'Yüksek',
              'Otonom aldosteron salınımı; toplayıcı kanallarda ENaC üzerinden Na⁺ emilimi, K⁺ ve H⁺ atılımı artar. Aldosteron/Renin oranı (ARR) yüksektir.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-sec-aldo',
            title: 'Sekonder Hiperaldosteronizm',
            subtitle: 'Renal arter stenozu, malign HT, renin salgılayan tümör',
            cells: [
              'Yüksek',
              'Yüksek',
              'Renal perfüzyon azalması veya tümör kaynaklı RAAS aktivasyonu. Renal arter stenozunda ACEi/ARB sonrası kreatinin artışı tipiktir.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-cushing',
            title: 'Cushing Sendromu',
            subtitle: 'Özellikle ektopik ACTH',
            cells: [
              'Düşük',
              'Düşük',
              'Çok yüksek kortizol düzeyleri böbrekteki 11β-HSD2 enzimini doyurur; kortizol mineralokortikoid reseptörünü direkt uyarır.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-ame',
            title: 'Görünür Mineralokortikoid Fazlalığı (AME) & Meyan Kökü',
            cells: [
              'Düşük',
              'Düşük',
              '11β-HSD2 enziminin genetik eksikliği veya glisirizik asit (meyan kökü) ile inhibisyonu. Kortizol, kortizona dönüşemediği için aldosteron gibi davranır.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-liddle',
            title: 'Liddle Sendromu',
            cells: [
              'Düşük',
              'Düşük',
              'Toplayıcı kanalda ENaC kanalının kazanım (gain-of-function) mutasyonu (psödohiperaldosteronizm). Spironolaktona dirençli, amilorid ve triamterene yanıtlıdır.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-cah',
            title: 'Konjenital Adrenal Hiperplazi',
            subtitle: '11β- ve 17α-hidroksilaz eks.',
            cells: [
              'Düşük',
              'Düşük',
              'Mineralokortikoid etkili ara metabolit olan deoksikortikosteron (DOC) birikimi.'
            ],
            tags: ['cl_resistant', 'k_low']
          }
        ]
      },
      {
        id: 'mk-cl-res-normo',
        code: '2.2B',
        title: 'Klor-Dirençli (İdrar Cl⁻ > 20 mEq/L) — Normotansiyon / Hipotansiyon',
        columns: ['Etiyoloji', 'İdrar Kalsiyum (Ca²⁺)', 'Patofizyoloji ve Ayırıcı Özellikler'],
        sectionTags: ['cl_resistant'],
        rows: [
          {
            id: 'mk-active-diuretic',
            title: 'Aktif Loop veya Tiazid Diüretik Kullanımı',
            cells: [
              'Loop: Yüksek | Tiazid: Düşük',
              'Distal tübüle artmış Na⁺ sunumu + volüm kaybına bağlı sekonder hiperaldosteronizm. İlaç devam ettiği sürece İdrar Cl⁻ > 20 mEq/L kalır.'
            ],
            tags: ['cl_resistant', 'k_low', 'anesthesia_icu']
          },
          {
            id: 'mk-bartter',
            title: 'Bartter Sendromu',
            cells: [
              'Yüksek (Hiperkalsiüri)',
              'Henle çıkan kalın kolunda NKCC2 (veya ROMK/ClC-Kb) defekti; loop diüretik benzeri tablo. Çocuklukta başlar, nefrokalsinozis ve poliüri sık; renin ve aldosteron yüksektir.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-gitelman',
            title: 'Gitelman Sendromu',
            cells: [
              'Düşük (Hipokalsiüri)',
              'Distal kıvrımlı tübülde NCC defekti; tiazid benzeri tablo. Genellikle genç erişkinlerde saptanır; belirgin hipomagnezemi ve kas krampları karakteristiktir.'
            ],
            tags: ['cl_resistant', 'k_low']
          },
          {
            id: 'mk-severe-hypok',
            title: 'Şiddetli Hipokalemi',
            subtitle: 'K⁺ < 2,0 mEq/L',
            cells: [
              'Normal / Değişken',
              'Aşırı K⁺ eksikliği distal tübülde Cl⁻ geri emilimini bozar, proksimal tübülde amonyagenezi ve H⁺ sekresyonunu artırır. Potasyum replasmanı olmadan düzelmez.'
            ],
            tags: ['cl_resistant', 'k_low', 'anesthesia_icu']
          },
          {
            id: 'mk-hypomg',
            title: 'Hipomagnezemi',
            cells: [
              'Değişken',
              'ROMK kanallarının inhibisyonunu kaldırarak böbrekten kontrolsüz K⁺ kaybına ve refrakter hipokalemik alkaloza yol açar.'
            ],
            tags: ['cl_resistant', 'k_low', 'anesthesia_icu']
          }
        ]
      },
      {
        id: 'mk-exogenous',
        code: '2.3',
        title: 'Eksojen Alkali Yükü ve Özel Durumlar',
        note: 'Sağlıklı böbrekler çok yüksek miktarda bikarbonatı hızla atabilir; bu gruptaki tablolar genellikle eşlik eden GFR düşüklüğü veya volüm/klor eksikliği varlığında kalıcı hale gelir.',
        columns: ['Etiyoloji', 'Mekanizma', 'Kritik Klinik İpuçları'],
        rows: [
          {
            id: 'mk-citrate',
            title: 'Masif Kan Transfüzyonu',
            subtitle: 'Sitrat Yükü',
            cells: [
              'Kan ürünlerindeki antikoagülan sitrat, karaciğerde HCO₃⁻’a metabolize olur (1 sitrat → 3 HCO₃⁻).',
              'Genellikle transfüzyondan 24–48 saat sonra belirginleşir; eşlik eden iyonize hipokalsemi (sitratın kalsiyumu şelatlaması) sık görülür.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'mk-milk-alkali',
            title: 'Süt-Alkali (Kalsiyum-Alkali) Sendromu',
            cells: [
              'Aşırı kalsiyum karbonat (CaCO₃) alımı → hiperkalsemi → renal vazokonstriksiyon (GFR düşüşü) + proksimal HCO₃⁻ geri emilim artışı.',
              'Klasik triad: Hiperkalsemi + Metabolik Alkaloz + Akut Böbrek Hasarı (ABH). PTH düzeyi baskılanmıştır.'
            ]
          },
          {
            id: 'mk-nahco3',
            title: 'Yüksek Doz NaHCO₃ / Asetat / Laktat',
            cells: [
              'Direkt alkali veya alkali öncülü infüzyonu (ör. kardiyak arrest sonrası aşırı NaHCO₃, CRRT replasman sıvıları).',
              'Böbrek fonksiyonu bozuksa veya eşlik eden hipovolemi varsa şiddetli alkalemi gelişir.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'mk-nonreabsorbable',
            title: 'Emilemeyen Anyonlar',
            subtitle: 'Yüksek doz penisilin, karbenisilin, sülfat',
            cells: [
              'Distal tübül lümeninde emilemeyen negatif yüklü anyonların varlığı lümen içi negatifliği artırır; elektroneutralite için K⁺ ve H⁺ sekresyonu zorlanır.',
              'İdrar Cl⁻ düşük olsa bile hipokalemi ve alkaloz derinleşebilir.'
            ],
            tags: ['k_low']
          },
          {
            id: 'mk-contraction',
            title: 'Kontraksiyon Alkalozu',
            cells: [
              'HCO₃⁻ içermeyen sıvı kaybı (diüretik, terleme) sonrası ekstraselüler hacmin daralmasıyla mevcut HCO₃⁻ havuzunun konsantre olması.',
              'Tek başına hafif alkaloz yapar; asıl derinleşmeyi sağlayan eşlik eden klor ve potasyum kaybıdır.'
            ],
            tags: ['cl_responsive']
          }
        ]
      },
      {
        id: 'mk-formulas',
        code: '2.4',
        title: 'Metabolik Alkaloz Ayırıcı Tanı Anahtarı (Formüller ve Kriterler)',
        isFormulaTable: true,
        columns: ['Parametre', 'Formül / Eşik Değer', 'Klinik Yorum'],
        rows: [
          {
            id: 'mk-f-comp',
            title: 'Respiratuar Kompanzasyon',
            cells: [
              'PaCO₂ = 40 + 0,7 × ([HCO₃⁻] − 24) ± 5 (Alternatif: 0,7 × [HCO₃⁻] + 20 ± 5)',
              'HCO₃⁻’taki her 1 mEq/L artış için PaCO₂ yaklaşık 0,7 mmHg artar. Hipoksemi solunum merkezini uyaracağı için kompanzasyon genellikle 55–60 mmHg civarında plato çizer.'
            ]
          },
          {
            id: 'mk-f-ucl',
            title: 'İdrar Klor (İdrar Cl⁻)',
            cells: [
              '< 20 mEq/L vs. > 20 mEq/L',
              'Volüm durumunu değerlendirmede İdrar Na⁺ yerine İdrar Cl⁻ kullanılır. Aktif bikarbonatüri sırasında Na⁺, HCO₃⁻ ile birlikte atıldığı için hipovolemik hastada İdrar Na⁺ yalancı yüksek çıkabilir.'
            ]
          },
          {
            id: 'mk-f-uk',
            title: 'İdrar Potasyum (İdrar K⁺)',
            cells: [
              '< 20 mEq/L vs. > 30 mEq/L',
              'Hipokalemik alkaloza eşlik eden İdrar K⁺ > 30 mEq/L böbrekten K⁺ kaybını (diüretik, mineralokortikoid fazlalığı, Bartter/Gitelman) gösterir.'
            ]
          },
          {
            id: 'mk-f-ag',
            title: 'Anyon Açığı (AG) Artışı',
            cells: [
              'Şiddetli alkalemide (pH > 7,55) AG 3–5 mEq/L artabilir',
              'Alkalemi, albümin üzerindeki negatif yükü artırır ve fosfofruktokinazı uyararak hafif laktat üretimine yol açar; bu durum her zaman eşlik eden HAGMA anlamına gelmez.'
            ]
          }
        ]
      }
    ]
  },

  // ==================== 3. RESPİRATUAR ASİDOZ ====================
  {
    key: 'rA',
    number: 3,
    title: '3. Respiratuar Asidoz',
    shortTitle: 'Respiratuar Asidoz',
    accent: 'amber',
    summary:
      'Temel denklem PaCO₂ ∝ V̇CO₂ / V̇A (V̇A = f × [VT − VD]). Santral dürtü azalması, solunum pompası yetmezliği, havayolu/parankim kaynaklı ölü boşluk artışı ve aşırı CO₂ üretimi olarak 4 ana grupta incelenir.',
    subtables: [
      {
        id: 'ra-cns',
        code: '3.1',
        title: 'Santral Solunum Dürtüsü Baskılanması (SSS — “Won’t Breathe”)',
        note: 'Medüller solunum merkezinin PaCO₂ artışına yanıt verememesi sonucu dakika ventilasyonu (V̇E) düşer. Akciğer parankimi sağlam olduğu için A–a oksijen gradyenti normaldir.',
        columns: ['Etiyoloji', 'Tipik Seyir', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_normal'],
        rows: [
          {
            id: 'ra-drugs',
            title: 'İlaçlar ve İntoksikasyonlar',
            subtitle: 'Opioidler, benzodiazepinler, barbitüratlar, propofol, inhalasyon anestezikleri, alkol',
            cells: [
              'Akut',
              'Beyin sapı kemoreseptörlerinin CO₂ duyarlılığını baskılar; solunum frekansı (f) ve tidal volüm (VT) düşer.',
              'Opioidlerde miyozis ve bradipne tipiktir; naloksona hızlı yanıt verir.'
            ],
            tags: ['aa_normal', 'hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-brainstem',
            title: 'Beyin Sapı Lezyonları',
            subtitle: 'İnme, kanama, tümör, travma, herniasyon, ensefalit',
            cells: [
              'Akut / Subakut',
              'Medulla oblongata ve ponstaki solunum merkezlerinin doğrudan hasarı veya basısı.',
              'Ataksik (Biot) solunum, apne nöbetleri ve eşlik eden kraniyal sinir felçleri.'
            ],
            tags: ['aa_normal', 'hypercapnia_acute']
          },
          {
            id: 'ra-ohs',
            title: 'Obezite Hipoventilasyon Sendromu (OHS)',
            cells: [
              'Kronik',
              'Leptin direnci, azalmış santral kemoreseptör yanıtı ve göğüs duvarı mekanik yükünün kombinasyonu.',
              'VKİ > 30 kg/m², gündüz uyanıkken PaCO₂ > 45 mmHg, diğer nedenler dışlanmış. Genellikle OSA eşlik eder.'
            ],
            tags: ['aa_normal', 'hypercapnia_chronic']
          },
          {
            id: 'ra-csa',
            title: 'Santral Uyku Apnesi (CSA) / Ondine Laneti',
            cells: [
              'Kronik',
              'Otonom solunum kontrolünün kaybı (konjenital PHOX2B mutasyonu veya kalp yetmezliği/opioid kaynaklı).',
              'Uyku sırasında belirginleşen hiperkapni; hasta uyanıkken istemli olarak normal soluyabilir.'
            ],
            tags: ['aa_normal', 'hypercapnia_chronic']
          },
          {
            id: 'ra-endocrine',
            title: 'Metabolik ve Endokrin Nedenler',
            subtitle: 'Şiddetli miksödem koması, derin metabolik alkaloz',
            cells: [
              'Kronik / Subakut',
              'Hipotiroidide santral dürtü baskılanması; metabolik alkalozda pH’ı dengelemek için fizyolojik hipoventilasyon.',
              'Metabolik alkalozda kompansatuar PaCO₂ artışı nadiren 55–60 mmHg sınırını aşar.'
            ],
            tags: ['aa_normal']
          }
        ]
      },
      {
        id: 'ra-nmd',
        code: '3.2',
        title: 'Nöromüsküler ve Göğüs Duvarı Bozuklukları (“Can’t Breathe” — Pompa Yetmezliği)',
        note: 'Santral dürtü normal veya artmıştır ancak mekanik solunum pompası yeterli VT üretemez. Eşlik eden atelektazi yoksa A–a gradyenti genellikle normaldir.',
        columns: ['Anatomik Düzey ve Etiyoloji', 'Tipik Seyir', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_normal'],
        rows: [
          {
            id: 'ra-spinal',
            title: 'Spinal Kord ve Motor Nöron',
            subtitle: 'Yüksek servikal travma C3–C5, ALS, poliomyelit, transvers miyelit',
            cells: [
              'Akut (Travma) / Kronik (ALS)',
              'Frenik sinir (C3–C5) veya ön boynuz motor nöron hasarı sonucu diyafram ve interkostal kas paralizisi.',
              'C3 üzeri tam kesilerde spontan solunum tamamen kaybolur; ALS’de ortopne ve gece hipoventilasyonu erken bulgudur.'
            ],
            tags: ['aa_normal']
          },
          {
            id: 'ra-nmj',
            title: 'Periferik Sinir ve Nöromüsküler Kavşak',
            subtitle: 'Guillain-Barré sendromu, Myastenia Gravis krizi, botulizm, organofosfat, rezidüel NMB',
            cells: [
              'Akut',
              'Demiyelinizasyon, asetilkolin reseptör blokajı veya ACh salınım inhibisyonu.',
              'Kritik takip: Vital kapasite (VC) < 15–20 mL/kg veya NIF −20 ila −30 cmH₂O üzerine (sıfıra yakın) gerilediğinde entübasyon gerekir; hiperkapni geç bulgudur.'
            ],
            tags: ['aa_normal', 'hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-muscle',
            title: 'Kas Hastalıkları ve Elektrolitler',
            subtitle: 'Kritik hastalık miyopatisi, Duchenne/Becker MD, şiddetli hipokalemi, hipofosfatemi, hipermagnezemi',
            cells: [
              'Akut / Kronik',
              'Diyafram kontraktilitesinde azalma veya ATP tükenmesi (hipofosfatemi).',
              'Yoğun bakımda mekanik ventilatörden ayrılamamanın (weaning failure) en sık gözden kaçan nedenlerinden biri hipofosfatemidir.'
            ],
            tags: ['aa_normal', 'k_low', 'anesthesia_icu']
          },
          {
            id: 'ra-chestwall',
            title: 'Göğüs Duvarı ve Plevra',
            subtitle: 'Yelken göğüs, ciddi kifoskolyoz, ankilozan spondilit, masif plevral efüzyon, tansiyon pnömotoraks, karın içi hipertansiyon',
            cells: [
              'Akut / Kronik',
              'Göğüs duvarı kompliyansının düşmesi ve akciğer ekspansiyonunun mekanik olarak kısıtlanması.',
              'Yelken göğüste paradoksal göğüs duvarı hareketi; kifoskolyozda kronik hiperkapni ve kor pulmonale gelişimi.'
            ],
            tags: ['aa_normal']
          }
        ]
      },
      {
        id: 'ra-airway',
        code: '3.3',
        title: 'Havayolu ve Akciğer Parankim Hastalıkları (Artmış İş Yükü ve Ölü Boşluk)',
        note: 'Havayolu direnci/elastik yükün artması ve ölü boşluk ventilasyonunun (VD/VT) yükselmesi nedeniyle alveoler ventilasyon yetersiz kalır. A–a oksijen gradyenti tipik olarak yüksektir.',
        columns: ['Etiyoloji', 'Tipik Seyir', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_elevated'],
        rows: [
          {
            id: 'ra-upper-airway',
            title: 'Üst Havayolu Obstrüksiyonu',
            subtitle: 'Yabancı cisim, laringospazm, epiglottit, anjioödem, vokal kord paralizisi, trakeal stenoz',
            cells: [
              'Akut',
              'İnspiratuar/ekspiratuar akımın mekanik olarak kesilmesi.',
              'İnspiratuar stridor, suprasternal çekilme; acil havayolu müdahalesi gerektirir.'
            ],
            tags: ['aa_elevated', 'hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-copd',
            title: 'KOAH ve Kronik Bronşit',
            subtitle: 'Akut alevlenme veya stabil kronik',
            cells: [
              'Kronik / Kronik üzerine akut',
              'Hava hapsi, dinamik hiperinflasyon (oto-PEEP) ve yüksek V/Q oranlı alanlarda ölü boşluk (VD/VT) artışı.',
              'Kontrolsüz yüksek FiO₂ verilmesi; hipoksik pulmoner vazokonstriksiyonun bozulması (V/Q kötüleşmesi), Haldane etkisi ve hipoksik dürtünün baskılanmasıyla hiperkapniyi derinleştirir.'
            ],
            tags: ['aa_elevated', 'hypercapnia_chronic', 'anesthesia_icu']
          },
          {
            id: 'ra-asthma',
            title: 'Ağır Astım Atağı (Status Astmatikus)',
            cells: [
              'Akut',
              'Yaygın bronkospazm ve mukus tıkaçları sonucu solunum kas yorgunluğu.',
              'Başlangıçta takipneye bağlı respiratuar alkaloz vardır. PaCO₂’nin normale dönmesi (psödonormalizasyon) veya yükselmesi yaklaşan solunum arresti bulgusudur.'
            ],
            tags: ['aa_elevated', 'hypercapnia_acute']
          },
          {
            id: 'ra-ards',
            title: 'ARDS, Ağır Pnömoni, Kardiyojenik Pulmoner Ödem',
            cells: [
              'Akut',
              'Alveoler dolum, kompliyans düşüşü, şant ve mikro-trombüslere bağlı ciddi ölü boşluk artışı.',
              'ARDS’de akciğer koruyucu ventilasyon (VT 4–6 mL/kg) uygulanırken bilinçli olarak permisif hiperkapni (pH 7,20–7,25 üzerinde tutulacak şekilde) tolere edilebilir.'
            ],
            tags: ['aa_elevated', 'hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-pe',
            title: 'Masif Pulmoner Emboli',
            cells: [
              'Akut',
              'Perfüzyonun kesilmesiyle ani ve büyük alveoler ölü boşluk oluşumu (VA/Q = ∞).',
              'Genellikle takipne ile respiratuar alkaloz görülür; ancak masif embolide veya mekanik ventilasyondaki hastada ani PaCO₂ artışı ve EtCO₂ düşüşü (artan PaCO₂ − EtCO₂ farkı) gelişir.'
            ],
            tags: ['aa_elevated', 'hypercapnia_acute', 'anesthesia_icu']
          }
        ]
      },
      {
        id: 'ra-vco2',
        code: '3.4',
        title: 'Artmış CO₂ Üretimi (V̇CO₂ ↑) ve İyatrojenik / Anestezi Nedenleri',
        note: 'Yalnızca ventilatuar rezervi kısıtlı (KOAH, nöromüsküler hastalık) veya sabit dakika ventilasyonunda mekanik ventilasyona bağlı hastalarda respiratuar asidoz yapar.',
        columns: ['Etiyoloji', 'Mekanizma', 'Kritik Klinik ve Anestezi / YBÜ İpuçları'],
        sectionTags: ['anesthesia_icu'],
        rows: [
          {
            id: 'ra-mh',
            title: 'Malign Hipertermi / Nöroleptik Malign Sendrom / Tirotoksikoz / Sepsis',
            cells: [
              'Aşırı hipermetabolizma nedeniyle V̇CO₂’nin normalin 2–3 katına çıkması.',
              'Malign hipertermide açıklanamayan ve hızla yükselen EtCO₂ en erken ve en duyarlı bulgudur.'
            ],
            tags: ['hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-laparoscopy',
            title: 'Laparoskopik Cerrahi (CO₂ İnsüflasyonu)',
            cells: [
              'Periton veya retroperitondan eksojen CO₂ emilimi + pnömoperitonyumun diyaframı iterek kompliyansı düşürmesi.',
              'Subkutan amfizem gelişirse CO₂ emilimi katlanarak artar; dakika ventilasyonu artırılmadan PaCO₂ düşmez.'
            ],
            tags: ['hypercapnia_acute', 'anesthesia_icu']
          },
          {
            id: 'ra-overfeeding',
            title: 'Aşırı Karbonhidratlı Beslenme (Overfeeding)',
            cells: [
              'Karbonhidrat metabolizmasının solunum katsayısı (RQ = 1,0), yağlardan (RQ = 0,7) yüksektir; fazla kalori lipogeneze gider (RQ > 1,0).',
              'Kronik akciğer hastalarında veya ventilatörden ayrılma aşamasındaki yoğun bakım hastalarında hiperkapniyi tetikler.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'ra-nahco3',
            title: 'Bikarbonat (NaHCO₃) Uygulaması',
            cells: [
              'HCO₃⁻ + H⁺ → H₂CO₃ → H₂O + CO₂ reaksiyonuyla ani CO₂ açığa çıkması.',
              'Yeterli ventilasyon sağlanamayan hastada paradoksal olarak intraselüler ve BOS asidozunu kötüleştirir.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'ra-circuit',
            title: 'Anestezi Devresi / Ventilatör Arızaları',
            subtitle: 'Tükenmiş soda-lime, bozuk tek yönlü valf, yetersiz taze gaz akımı, artmış mekanik ölü boşluk',
            cells: [
              'Ekshale edilen CO₂’nin yeniden solunması (rebreathing).',
              'Kapnografide inspiryum bazal çizgisinin sıfıra inmemesi (elevated baseline) tanısaldır.'
            ],
            tags: ['hypercapnia_acute', 'anesthesia_icu']
          }
        ]
      },
      {
        id: 'ra-formulas',
        code: '3.5',
        title: 'Respiratuar Asidoz Ayırıcı Tanı Anahtarı (Formüller ve Kompanzasyon)',
        isFormulaTable: true,
        columns: ['Parametre', 'Formül / Beklenen Değer', 'Klinik Yorum'],
        rows: [
          {
            id: 'ra-f-acute',
            title: 'Akut Kompanzasyon',
            subtitle: 'İlk birkaç saat — Hücresel tamponlama',
            cells: [
              'PaCO₂ +10 mmHg → [HCO₃⁻] +1 mEq/L · pH −0,08',
              'Böbrek kompanzasyonu henüz devreye girmemiştir. HCO₃⁻ 30 mEq/L üzerindeyse kronik süreç veya eşlik eden metabolik alkaloz vardır.'
            ]
          },
          {
            id: 'ra-f-chronic',
            title: 'Kronik Kompanzasyon',
            subtitle: '3–5 gün — Renal H⁺ atılımı ve HCO₃⁻ tutulumu',
            cells: [
              'PaCO₂ +10 mmHg → [HCO₃⁻] +3,5 ila 4 mEq/L · pH −0,03',
              'HCO₃⁻ beklenen değerin altındaysa eşlik eden metabolik asidoz; üstündeyse eşlik eden metabolik alkaloz vardır.'
            ]
          },
          {
            id: 'ra-f-aa',
            title: 'A–a Oksijen Gradyenti',
            cells: [
              'PAO₂ − PaO₂ | PAO₂ = FiO₂ × (PB − 47) − PaCO₂/0,8',
              'Normal A–a gradyenti (oda havasında yaş/4 + 4 mmHg altında): Saf hipoventilasyon (SSS, nöromüsküler). Yüksek A–a gradyenti: Akciğer parankim veya havayolu hastalığı.'
            ]
          },
          {
            id: 'ra-f-bohr',
            title: 'Bohr Ölü Boşluk Oranı (VD/VT)',
            cells: [
              'VD/VT = (PaCO₂ − PECO₂) / PaCO₂',
              'Normali 0,20–0,35 arasıdır. 0,60 üzerinde olması hastanın spontan solunumla CO₂’yi temizleyemeyeceğini (yüksek weaning başarısızlığı) gösterir.'
            ]
          }
        ]
      }
    ]
  },

  // ==================== 4. RESPİRATUAR ALKALOZ ====================
  {
    key: 'rK',
    number: 4,
    title: '4. Respiratuar Alkaloz',
    shortTitle: 'Respiratuar Alkaloz',
    accent: 'blue',
    summary:
      'CO₂ üretimine oranla alveoler ventilasyonun (V̇A) primer artışı (PaCO₂ < 35 mmHg). Yoğun bakım ve acil servislerde en sık görülen asit-baz bozukluğudur; solunum merkezini uyaran afferent yolaklara göre sınıflandırılır.',
    subtables: [
      {
        id: 'rk-hypoxemia',
        code: '4.1',
        title: 'Hipoksemi ve Doku Hipoksisi (Periferik Kemoreseptör Uyarımı)',
        note: 'Karotis ve aort cisimciklerindeki periferik kemoreseptörler, PaO₂ genellikle 60 mmHg altına düştüğünde (veya doku oksijen sunumu kritik düzeyde azaldığında) solunum merkezini uyarır.',
        columns: ['Etiyoloji', 'A–a Gradyenti', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_elevated'],
        rows: [
          {
            id: 'rk-altitude',
            title: 'Yüksek Rakım',
            cells: [
              'Normal',
              'Düşük barometrik basınca bağlı azalmış inspiratuar oksijen basıncı (PiO₂) → hipoksemik dürtü.',
              'Kronik aklimatizasyonda böbrek HCO₃⁻ atarak pH’ı normale yaklaştırır; asetazolamid bu süreci hızlandırır.'
            ],
            tags: ['aa_normal']
          },
          {
            id: 'rk-vq-shunt',
            title: 'V/Q Uyumsuzluğu ve Sağ-Sol Şant',
            subtitle: 'Pnömoni, erken dönem ARDS, pulmoner ödem, İAH, siyanotik konjenital kalp hastalığı',
            cells: [
              'Yüksek',
              'Oksijenlenmenin bozulması periferik kemoreseptörleri uyarır. CO₂’nin difüzyon kapasitesi O₂’den ~20 kat yüksek olduğu için hipoksemi sürerken CO₂ kolayca atılır.',
              'Akciğer parankim hastalıklarında erken evrede respiratuar alkaloz tipiktir; PaCO₂’nin yükselmesi solunum kas yorgunluğunun habercisidir.'
            ],
            tags: ['aa_elevated', 'anesthesia_icu']
          },
          {
            id: 'rk-anemia-shock',
            title: 'Şiddetli Anemi ve Düşük Kardiyak Debi / Hipotansiyon',
            cells: [
              'Normal (Akciğer sağlamsa)',
              'Arteriyel PaO₂ normal olsa da karotis cisimciğine ulaşan total oksijen sunumu (DO₂) düştüğü için kemoreseptörler uyarılır.',
              'Genellikle doku hipoperfüzyonuna bağlı eşlik eden laktik asidoz (HAGMA) ile mikst tablo oluşturur.'
            ],
            tags: ['aa_normal', 'lactate_high', 'mixed_ma_rk']
          },
          {
            id: 'rk-co-methb',
            title: 'Karbon Monoksit (CO) Zehirlenmesi / Methemoglobinemi',
            cells: [
              'Normal (Ölçülen PaO₂ normal)',
              'PaO₂ normaldir ancak hemoglobinin oksijen taşıma/bırakma kapasitesi bozulduğu için doku düzeyinde hipoksi gelişir.',
              'Standart pulse oksimetre (SpO₂) CO zehirlenmesinde yalancı yüksek ölçüm yapar; ko-oksimetri gerekir.'
            ],
            tags: ['aa_normal']
          }
        ]
      },
      {
        id: 'rk-pulm-receptor',
        code: '4.2',
        title: 'Pulmoner Reseptör Uyarımı (Hipoksemiden Bağımsız)',
        note: 'J-reseptörleri (jukstakapiller), irritan reseptörler ve gerim reseptörleri vagus siniri aracılığıyla solunum merkezini direkt uyarır. Oksijenle hipoksemi düzeltilse bile hiperventilasyon devam eder.',
        columns: ['Etiyoloji', 'A–a Gradyenti', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_elevated'],
        rows: [
          {
            id: 'rk-pe',
            title: 'Pulmoner Emboli (PE)',
            cells: [
              'Yüksek (Genellikle)',
              'Trombüsün oluşturduğu vasküler distansiyon, lokal enflamasyon ve J-reseptör uyarımı + eşlik eden V/Q uyumsuzluğu.',
              'Açıklanamayan ani başlangıçlı respiratuar alkaloz + hipoksemi (veya artmış A–a gradyenti) klasik PE bulgusudur.'
            ],
            tags: ['aa_elevated', 'anesthesia_icu']
          },
          {
            id: 'rk-early-asthma',
            title: 'Erken Dönem Astım Atağı',
            cells: [
              'Yüksek',
              'Havayolu enflamasyonu ve bronkokonstriksiyonun irritan reseptörleri uyarması.',
              'Hafif-orta astım atağında PaCO₂ düşüktür. PaCO₂’nin 40 mmHg üzerine çıkması ciddi obstrüksiyon ve yaklaşan solunum yetmezliği alarmıdır.'
            ],
            tags: ['aa_elevated']
          },
          {
            id: 'rk-chf',
            title: 'Konjestif Kalp Yetmezliği (KKY) / Erken Pulmoner Ödem',
            cells: [
              'Yüksek',
              'Pulmoner kapiller basınç artışı ve interstisyel sıvı birikiminin J-reseptörlerini uyarması.',
              'Ortopne ve takipne ile seyreder; diüretik tedavisiyle eş zamanlı metabolik alkaloz eklenebilir.'
            ],
            tags: ['aa_elevated']
          },
          {
            id: 'rk-ild',
            title: 'İnterstisyel Akciğer Hastalığı (İAH) / Pnömoni / Pnömotoraks',
            cells: [
              'Yüksek',
              'Parankim sertleşmesi (kompliyans düşüşü) ve plevral irritasyonun mekanoreseptörleri uyarması.',
              'İAH’da eforla derinleşen hipoksemi ve kronik respiratuar alkaloz görülür.'
            ],
            tags: ['aa_elevated']
          }
        ]
      },
      {
        id: 'rk-central',
        code: '4.3',
        title: 'Santral Solunum Merkezinin Direkt Uyarımı (Medüller ve Kortikal)',
        note: 'Akciğer parankimi ve oksijenlenme tamamen normaldir (A–a gradyenti normal). Uyaran doğrudan beyin sapı solunum merkezini veya kortikal-hipotalamik yolakları aktive eder.',
        columns: ['Etiyoloji', 'Tipik Seyir', 'Patofizyoloji', 'Kritik Klinik ve Laboratuvar İpuçları'],
        sectionTags: ['aa_normal'],
        rows: [
          {
            id: 'rk-sepsis',
            title: 'Sepsis',
            subtitle: 'Özellikle Gram-negatif',
            cells: [
              'Akut',
              'Bakteriyel endotoksinler (LPS) ve sitokinlerin (IL-1, TNF-α) medüller solunum merkezini doğrudan uyarması.',
              'Respiratuar alkaloz, sepsisin ateş ve hipotansiyondan bile önce ortaya çıkabilen en erken bulgularından biridir. Sıklıkla laktik asidozla birlikte görülür.'
            ],
            tags: ['aa_normal', 'lactate_high', 'mixed_ma_rk', 'anesthesia_icu']
          },
          {
            id: 'rk-cirrhosis',
            title: 'Karaciğer Yetmezliği / Siroz',
            cells: [
              'Kronik',
              'Karaciğerde yıkılamayan progesteron ve östrojen artışı, yüksek amonyak düzeyleri ve eşlik eden hepatopulmoner sendrom.',
              'Sirozlu hastalarda PaCO₂ sıklıkla 28–34 mmHg aralığındadır; ensefalopati derinleştikçe alkaloz belirginleşir.'
            ],
            tags: ['aa_normal']
          },
          {
            id: 'rk-pregnancy',
            title: 'Gebelik (Progesteron Etkisi)',
            cells: [
              'Kronik (Fizyolojik)',
              'Progesteronun medüller solunum merkezinin CO₂ duyarlılığını artırması (eşik değerin aşağı çekilmesi).',
              'Gebelikte normal arteriyel kan gazı: PaCO₂ 28–32 mmHg, HCO₃⁻ 18–21 mEq/L, pH 7,40–7,45.'
            ],
            tags: ['aa_normal', 'anesthesia_icu']
          },
          {
            id: 'rk-salicylate',
            title: 'Salisilat (Aspirin) Zehirlenmesi',
            cells: [
              'Akut',
              'Salisilatın medüller solunum merkezini direkt uyarması (erken faz) + oksidatif fosforilasyonun ayrışması.',
              'Erişkinlerde klasik mikst bozukluk: Primer respiratuar alkaloz + eş zamanlı HAGMA.'
            ],
            tags: ['aa_normal', 'mixed_ma_rk']
          },
          {
            id: 'rk-cns',
            title: 'SSS Hastalıkları',
            subtitle: 'İnme, SAK, travma, menenjit, ensefalit, pons/orta beyin tümörleri',
            cells: [
              'Akut / Subakut',
              'İnhibitör kortikal yolakların kaybı veya BOS laktat artışı/kanamasına bağlı medüller kemoreseptör uyarımı (santral nörojenik hiperventilasyon).',
              'Bilinç değişikliği ve fokal nörolojik defisitlerle birlikte inatçı, derin hipokapni (PaCO₂ 20 mmHg altında olabilir).'
            ],
            tags: ['aa_normal']
          },
          {
            id: 'rk-anxiety',
            title: 'Ağrı, Anksiyete, Panik Atak',
            subtitle: 'Hiperventilasyon Sendromu',
            cells: [
              'Akut',
              'Kortikal ve limbik sistemden solunum merkezine yoğun eksitatör uyarı.',
              'Dışlama tanısıdır. Perioral ve ekstremite uçlarında uyuşma (parestezi), karpopedal spazm, baş dönmesi tipiktir.'
            ],
            tags: ['aa_normal']
          },
          {
            id: 'rk-drugs-metabolic',
            title: 'İlaçlar ve Metabolik Nedenler',
            subtitle: 'Teofilin/kafein, katekolaminler, nikotin, progestinler, ateş, hipertiroidi',
            cells: [
              'Akut / Kronik',
              'Katekolaminler ve ksantinler santral dürtüyü artırır; ateş ve hipertiroidi metabolik hız ve hipotalamik uyarıyı yükseltir.',
              'Teofilin toksisitesinde respiratuar alkaloza dirençli hipokalemi ve taşiaritmiler eşlik eder.'
            ],
            tags: ['aa_normal', 'k_low']
          }
        ]
      },
      {
        id: 'rk-iatrogenic',
        code: '4.4',
        title: 'İyatrojenik ve Özel Nedenler',
        columns: ['Etiyoloji', 'Mekanizma', 'Kritik Klinik ve Anestezi / YBÜ İpuçları'],
        sectionTags: ['anesthesia_icu'],
        rows: [
          {
            id: 'rk-overvent',
            title: 'Aşırı Mekanik Ventilasyon',
            cells: [
              'Ventilatörde gereğinden yüksek tidal volüm (VT) veya solunum frekansı (f) ayarlanması.',
              'Yoğun bakımda en sık düzeltilebilir nedendir. Şiddetli hipokapni serebral vazokonstriksiyon ve kardiyak debi düşüşüne yol açar.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'rk-post-acidosis',
            title: 'Metabolik Asidozun Hızlı Düzeltilmesi Sonrası',
            subtitle: 'Post-asidotik hiperventilasyon',
            cells: [
              'DKA veya laktik asidoz hızla düzeltildiğinde plazma HCO₃⁻ yükselir ancak HCO₃⁻ kan-beyin bariyerini yavaş geçtiği için BOS asidik kalır; merkezi kemoreseptörler hiperventilasyonu 24–48 saat daha sürdürür.',
              'Özellikle DKA iyileşme fazında açıklanamayan geçici respiratuar alkalozun temel nedenidir.'
            ],
            tags: ['anesthesia_icu']
          },
          {
            id: 'rk-ecmo',
            title: 'ECMO (Yüksek Sweep Gaz Akımı)',
            cells: [
              'Membran oksijenatörden geçen yüksek sweep gaz akımının CO₂’yi aşırı hızlı temizlemesi.',
              'Kronik hiperkapnik hastada ECMO başlangıcında PaCO₂’nin çok hızlı düşürülmesi intrakraniyal kanama riskini artırır.'
            ],
            tags: ['anesthesia_icu']
          }
        ]
      },
      {
        id: 'rk-formulas',
        code: '4.5',
        title: 'Respiratuar Alkaloz Ayırıcı Tanı Anahtarı (Kompanzasyon ve Fizyolojik Etkiler)',
        isFormulaTable: true,
        columns: ['Parametre', 'Formül / Beklenen Değer', 'Klinik Yorum'],
        rows: [
          {
            id: 'rk-f-acute',
            title: 'Akut Kompanzasyon',
            subtitle: 'İlk birkaç dakika — Hücresel H⁺ çıkışı',
            cells: [
              'PaCO₂ −10 mmHg → [HCO₃⁻] −2 mEq/L · pH +0,08',
              'Böbrek kompanzasyonu henüz başlamamıştır. HCO₃⁻ nadiren 18 mEq/L altına iner.'
            ]
          },
          {
            id: 'rk-f-chronic',
            title: 'Kronik Kompanzasyon',
            subtitle: '2–3 gün — Renal HCO₃⁻ atılımı',
            cells: [
              'PaCO₂ −10 mmHg → [HCO₃⁻] −4 ila −5 mEq/L · pH +0,03',
              'pH’ı normale en yakın (tam) kompanze edebilen tek primer asit-baz bozukluğudur. HCO₃⁻ 12–15 mEq/L düzeyine kadar inebilir.'
            ]
          },
          {
            id: 'rk-f-cerebral',
            title: 'Serebral ve Kardiyovasküler Etkiler',
            cells: [
              'PaCO₂’deki her 1 mmHg düşüş CBF’yi ~%2–3 azaltır',
              'Akut dönemde serebral vazokonstriksiyon (baş dönmesi, senkop, iskemi riski) ve koroner vazospazm yapabilir. KİBAS tedavisinde yalnızca kısa süreli acil köprüleme olarak kullanılır.'
            ]
          },
          {
            id: 'rk-f-bohr',
            title: 'Oksijenlenme ve Elektrolit Etkileri',
            cells: [
              'Bohr Etkisi (sola kayma) + Albümin-Ca²⁺ bağlanması artışı + Hücre içi şift',
              'Oksihemoglobin eğrisi sola kayar (dokuya O₂ bırakımı zorlaşır). İyonize hipokalsemi (total Ca²⁺ normal, iyonize Ca²⁺ düşük → Chvostek/Trousseau, tetani), hipofosfatemi ve hafif hipokalemi.'
            ]
          }
        ]
      }
    ]
  }
];
