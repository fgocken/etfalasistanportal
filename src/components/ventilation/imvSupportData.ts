export type ImvModeCategory = 'all' | 'vc' | 'pc' | 'dual' | 'spont';

export interface ImvIndicationRow {
  id: string;
  typeLabel: string;
  mechanismBadge: string;
  tone: 'rose' | 'amber' | 'sky' | 'indigo' | 'emerald';
  conditions: string[];
  thresholds: string[];
  strategy: string;
}

export interface ImvNmdPharmacologyRow {
  disease: string;
  receptorPathology: string;
  succinylcholineRule: string;
  nonDepolarizingRule: string;
  clinicalPearl: string;
  tone: 'rose' | 'amber';
}

export interface ImvChatburnMode {
  id: string;
  order: number;
  name: string;
  commercialNames: string;
  chatburnCode: string;
  category: Exclude<ImvModeCategory, 'all'>;
  badgeTone: 'sky' | 'amber' | 'rose' | 'emerald';
  breathStrategy: string;
  trigger: string;
  targetLimit: string;
  cycle: string;
  breathTypes: string;
  clinicalUseAndPitfalls: string;
}

export type ImvPhenotypeId =
  | 'normal'
  | 'ards-mild'
  | 'ards-modsev'
  | 'copd'
  | 'asthma'
  | 'tbi'
  | 'rv'
  | 'rosc'
  | 'olv';

export interface ImvPhenotypeConfig {
  id: ImvPhenotypeId;
  shortLabel: string;
  title: string;
  badge: string;
  level: 'strong' | 'conditional' | 'caution';
  mode: string;
  vt: string;
  peep: string;
  rrAndIe: string;
  gasTargets: string;
  mechanicsLimit: string;
  redFlag: string;
  evidenceNote: string;
}

export interface ImvArdsEvidenceItem {
  id: string;
  stepTitle: string;
  trials: string;
  recommendationBadge: string;
  tone: 'emerald' | 'sky' | 'amber' | 'rose';
  summary: string;
  bedsideAction: string;
}

export interface ImvIntraopTopic {
  id: string;
  title: string;
  badge: string;
  tone: 'sky' | 'indigo' | 'amber' | 'rose';
  physiology: string;
  clinicalStrategy: string[];
}

export interface ImvCapnographyPattern {
  id: string;
  name: string;
  waveformHint: string;
  causes: string;
  immediateAction: string;
  tone: 'emerald' | 'amber' | 'rose' | 'sky';
}

export interface ImvPvaRow {
  id: string;
  phase: 'Tetikleme' | 'İnspiryum' | 'Siklüs' | 'Ekspiryum';
  phaseTone: 'sky' | 'amber' | 'indigo' | 'rose';
  nameTr: string;
  nameEn: string;
  mechanismAndWave: string;
  clinicalRisk: string;
  bedsideFix: string;
}

export interface ImvComplicationRow {
  name: string;
  mechanism: string;
  preventionAndManagement: string;
  tone: 'rose' | 'amber' | 'sky';
}

export interface ImvCaseOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ImvClinicalCase {
  id: string;
  shortTag: string;
  title: string;
  badge: string;
  vignette: string;
  vitals: string[];
  question: string;
  options: ImvCaseOption[];
  takeaway: string;
}

export const IMV_INDICATION_TYPES: ImvIndicationRow[] = [
  {
    id: 'type1',
    typeLabel: 'Tip 1 — Akut Hipoksemik Solunum Yetmezliği',
    mechanismBadge: 'İntrapulmoner Şant / V-Q Uyumsuzluğu',
    tone: 'rose',
    conditions: [
      'ARDS (pulmoner veya ekstrapulmoner sepsis/pankreatit/travma)',
      'Ağır bakteriyel / viral pnömoni',
      'NIV/CPAP tedavisine refrakter akut kardiyojenik pulmoner ödem (AKPÖ)',
      'Masif pulmoner emboli (PE), pulmoner kontüzyon, diffüz alveoler hemoraji, boğulma'
    ],
    thresholds: [
      'HFNO / NIV desteğine yanıtsız PaO₂/FiO₂ < 100–150 mmHg',
      'HFNO altında ROX < 2,85 (2. sa), < 3,47 (6. sa) veya < 3,85 (12. sa)',
      'NIV altında orijinal HACOR > 5 veya Updated HACOR > 10,5 (1.–2. sa)',
      'Şiddetli solunum çabası ve P-SILI riski (ekspiratuvar VTe > 9,5 mL/kg PBW)'
    ],
    strategy:
      'Akciğer koruyucu VC-CMV (VT 6 mL/kg PBW, Pplat ≤ 30 cmH₂O, ΔP < 15 cmH₂O), bireyselleştirilmiş PEEP; PaO₂/FiO₂ < 150 ise erken dönemde ≥ 16 saat/gün Prone pozisyon (PROSEVA).'
  },
  {
    id: 'type2',
    typeLabel: 'Tip 2 — Akut Hiperkapnik / Ventilatuvar Pompa Yetmezliği',
    mechanismBadge: 'Alveoler Hipoventilasyon (VA Düşüşü)',
    tone: 'amber',
    conditions: [
      'NIV başarısız veya kontrendike ağır KOAH alevlenmesi',
      'Hayatı tehdit eden status astmatikus ("sessiz akciğer", bitkinlik)',
      'Nöromüsküler hastalıklar (Guillain-Barré sendromu, Myastenia Gravis krizi, ALS, botulizm, C3–C5 kord hasarı)',
      'Santral solunum depresyonu (opioid/sedatif entoksikasyonu, beyin sapı lezyonu) ve dekompanse OHS'
    ],
    thresholds: [
      'NIV’e rağmen ilerleyici respiratuvar asidoz (pH < 7,25 ve yükselen PaCO₂)',
      'Hiperkapnik ensefalopati / koma, sekresyon temizleyememe',
      'Paradoksal torakoabdominal solunum ve diyafram yorgunluğu',
      'Nöromüsküler hastalarda "20–30–40 Kuralı" (SpO₂ düşüşü BEKLENMEZ!)'
    ],
    strategy:
      'KOAH/Astım: Düşük solunum sayısı (10–14/dk), uzun ekspiryum (I:E 1:3–1:5), yüksek kare akım (60–80 L/dk) ile oto-PEEP önleme. NMD/Santral: VT 6–8 mL/kg PBW, PEEP 5–8 cmH₂O ile atelektazi önleme.'
  },
  {
    id: 'airway-neuro',
    typeLabel: 'Havayolu Koruması & Nörolojik Endikasyonlar',
    mechanismBadge: 'Refleks Kaybı / Üst Havayolu Obstrüksiyonu',
    tone: 'indigo',
    conditions: [
      'Travmatik beyin hasarı (TBI), intrakraniyal kanama, akut inme',
      'Refrakter status epileptikus, ağır hepatik / metabolik ensefalopati',
      'Akut üst havayolu obstrüksiyonu (anafilaksi, laringeal ödem, inhalasyon yanığı, derin boyun enfeksiyonu, epiglottit)',
      'Masif hemoptizi veya kontrolsüz üst GİS kanaması (aspirasyon koruması)'
    ],
    thresholds: [
      'GKS ≤ 8 veya hızla ≥ 2 puan düşen bilinç düzeyi',
      'Öğürme / öksürük refleksi kaybı ve yutma disfonksiyonu',
      'İnspiratuvar stridor, boğuk ses ("hot potato voice"), ilerleyici boyun şişliği',
      'Termal yanıkta orofaringeal ödem gelişmeden erken profilaktik entübasyon'
    ],
    strategy:
      'TBI / KİBAS: Kesin normokapni (PaCO₂ 35–40 mmHg) ve SpO₂ ≥ %94; permisif hiperkapni KESİNLİKLE YASAKTIR. Rutin hiperventilasyon iskemi yapar (yalnızca akut herniasyon köprüsünde geçici PaCO₂ 30–35 mmHg).'
  },
  {
    id: 'type3',
    typeLabel: 'Tip 3 — Perioperatif / Anestezi & Göğüs Duvarı Travması',
    mechanismBadge: 'FRC Kaybı & Atelektazi',
    tone: 'sky',
    conditions: [
      'Genel anestezi ve kas gevşemesi gerektiren cerrahi girişimler',
      'Postoperatif rezidüel nöromüsküler blokaj (TOF < 0,90) veya ağır atelektazi',
      'Yelken göğüs (flail chest) ve majör torakoabdominal travma',
      'Toraks cerrahisinde tek akciğer ventilasyonu (OLV — çift lümenli tüp / bronş bloker)'
    ],
    thresholds: [
      'Genel anestezi endikasyonu veya cerrahi saha güvenliği',
      'Post-op HFNO / NIV desteğine yanıtsız hipoksemi veya respiratuvar asidoz',
      'Epidural/multimodal analjeziye rağmen solunum mekaniği bozuk yelken göğüs'
    ],
    strategy:
      'İntraoperatif koruyucu ventilasyon: VT 6–8 mL/kg PBW (OLV’de 4–5 mL/kg), ΔP-rehberli bireyselleştirilmiş PEEP 5–8 cmH₂O (obez/laparoskopide 8–10; rutin yüksek PEEP+RM hipotansiyon yapar — PROVHILO/PROBESE).'
  },
  {
    id: 'type4',
    typeLabel: 'Tip 4 — Şok ve Sistemik Hipoperfüzyon',
    mechanismBadge: 'VO₂ / DO₂ Dengesizliği & Kas Çalması',
    tone: 'emerald',
    conditions: [
      'Refrakter septik şok',
      'Kardiyojenik şok (sol/sağ ventrikül yetmezliği)',
      'Ağır hemorajik / hipovolemik şok ve post-ROSC koma'
    ],
    thresholds: [
      'Tırmanan vazopresör ihtiyacı + yükselen laktat (> 4 mmol/L) + belirgin solunum iş yükü (PaO₂ henüz normal görünse bile!)',
      'Şokta yorulan solunum kaslarının kardiyak debinin %30–40’ını tüketmesi'
    ],
    strategy:
      'IMV + uygun sedasyon/paralizi solunum kası VO₂ tüketimini <%5’e indirerek kan akımını beyin, kalp ve böbreğe yönlendirir. DİKKAT (INTUBE 2021): Entübasyon öncesi vazopresör/sıvı hazırlığı şarttır; yüksek PEEP venöz dönüşü keser!'
  }
];

export const IMV_NMD_PHARMACOLOGY: ImvNmdPharmacologyRow[] = [
  {
    disease: 'Guillain-Barré Sendromu (GBS) & Akut Denervasyon (>48–72 sa)',
    receptorPathology: 'Kas membranı boyunca ekstrajonksiyonel (immatür α7) nikotinik ACh reseptörlerinin yaygın upregülasyonu.',
    succinylcholineRule: 'KESİNLİKLE KONTRENDİKEDİR! Masif potasyum çıkışı (K⁺ artışı 5–10 mEq/L) ile hiperkalemik VF / asistoli yapar.',
    nonDepolarizingRule: 'Rokuronyum (0,6–1,2 mg/kg) güvenli ilk tercihtir; otonomik disfonksiyon (ağır bradikardi/hipertansiyon/hipotansiyon) açısından yakın İBP izlemi gerekir.',
    clinicalPearl: 'Benzer şekilde C3–C5 spinal kord yaralanması (>48 sa), ağır yanık, crush ve uzun YBÜ immobilizasyonunda da süksinilkolin kontrendikedir.',
    tone: 'rose'
  },
  {
    disease: 'Myastenia Gravis (MG) — Myastenik / Kolinerjik Kriz',
    receptorPathology: 'Post-sinaptik fonksiyonel nikotinik ACh reseptörlerinin otoantikor aracılı yıkımı ve sayıca azalması.',
    succinylcholineRule: 'BELİRGİN DİRENÇ VARDIR (ED95 ~2,6 kat artar; 1,5–2,0 mg/kg gerekir). Üstelik piridostigmin plazma kolinesterazını inhibe ettiği için Faz II uzamış blok gelişebilir!',
    nonDepolarizingRule: 'AŞIRI DUYARLILIK VARDIR! Standart Rokuronyum/Sisatrakuryum dozunun %10–25’i yeterlidir; kantitatif TOF izlemi ve geri döndürmede Sugammadeks şarttır.',
    clinicalPearl: 'Mümkünse kas gevşeticisiz (propofol + remifentanil + topikal lidokain) veya düşük doz rokuronyum + sugammadeks güvencesiyle entübe edin.',
    tone: 'amber'
  }
];

export const IMV_MODES_CHATBURN: ImvChatburnMode[] = [
  {
    id: 'vc-cmv',
    order: 1,
    name: 'VC-CMV',
    commercialNames: 'AC-VC · Volume Control · CMV-VC',
    chatburnCode: 'VC-CMVs',
    category: 'vc',
    badgeTone: 'sky',
    breathStrategy: 'Volüm Kontrollü · Sürekli Zorunlu/Asiste',
    trigger: 'Ventilatör (Zaman) veya Hasta (Akım / Basınç)',
    targetLimit: 'Sabit Akım (Kare veya Azalan Rampa) & Hedef VT',
    cycle: 'Hacim (ayarlanan VT tamamlanınca) veya Ti',
    breathTypes: 'Mandatory + Assisted (Spontan soluk yok)',
    clinicalUseAndPitfalls:
      'ARDS (kesin 6 mL/kg PBW VT garantisi), TBI/KİBAS (sabit PaCO₂) ve 0,5 sn inspiratuvar tutma ile Pplat / ΔP / Cstat / Raw ölçümünde altın standarttır. Tuzak: Sabit akım yüksek dürtülü hastada akım açlığı (scooping) ve çift tetikleme yapabilir; direnç artışında Ppeak fırlar.'
  },
  {
    id: 'pc-cmv',
    order: 2,
    name: 'PC-CMV',
    commercialNames: 'AC-PC · Pressure Control · BIPAP (Dräger)',
    chatburnCode: 'PC-CMVs',
    category: 'pc',
    badgeTone: 'sky',
    breathStrategy: 'Basınç Kontrollü · Sürekli Zorunlu/Asiste',
    trigger: 'Ventilatör (Zaman) veya Hasta (Akım / Basınç)',
    targetLimit: 'Sabit İnspiratuvar Basınç (ΔPinsp + PEEP)',
    cycle: 'Zaman (ayarlanan Ti süresi dolunca)',
    breathTypes: 'Mandatory + Assisted (Spontan soluk yok)',
    clinicalUseAndPitfalls:
      'Değişken/azalan (decelerating) akım profili sayesinde Ppeak’i sınırlar ve yüksek solunum dürtülü hastada akım açlığını azaltır. Kritik Tuzak: VT garanti değildir! Bronkospazm/ödem/pnömotoraksta VT sessizce düşer (hipoventilasyon); güçlü hasta eforunda (Pmus) transpulmoner basınç büyüyüp aşırı VT (P-SILI) oluşturur.'
  },
  {
    id: 'prvc',
    order: 3,
    name: 'PRVC / VC+ / AutoFlow',
    commercialNames: 'PRVC (Maquet) · VC+ (PB) · AutoFlow (Dräger) · APV',
    chatburnCode: 'PC-CMVa',
    category: 'dual',
    badgeTone: 'amber',
    breathStrategy: 'Adaptif Dual-Kontrol (Soluktan Soluğa Basınç Ayarlı)',
    trigger: 'Ventilatör (Zaman) veya Hasta (Akım / Basınç)',
    targetLimit: 'Hedef VT’yi en düşük sabit basınçla verecek otomatik ΔPinsp',
    cycle: 'Zaman (Ti)',
    breathTypes: 'Mandatory + Assisted (Spontan soluk yok)',
    clinicalUseAndPitfalls:
      'Pasif hastada kompliyans değiştikçe basıncı otomatik adapte ederek hedef VT’yi en düşük tepe basınçla sunar. KRİTİK TUZAK: Yüksek solunum dürtülü (sepsis/asidoz/ağrı) aktif hastada VTe hedefi aştıkça ventilatör basınç desteğini paradoksal olarak KISAR → hasta tüm solunum işini tek başına çeker, şiddetli dispne ve gizli P-SILI gelişir!'
  },
  {
    id: 'vc-imv',
    order: 4,
    name: 'VC-IMV / SIMV-VC (+PS)',
    commercialNames: 'SIMV-VC + Pressure Support',
    chatburnCode: 'VC-IMVs,s',
    category: 'vc',
    badgeTone: 'rose',
    breathStrategy: 'Aralıklı Volüm Zorunlu + Arada Basınç Destekli Spontan',
    trigger: 'Zorunlu pencere: Zaman/Hasta · Ara pencere: Hasta',
    targetLimit: 'Zorunlu: Akım/VT · Spontan: PS basıncı',
    cycle: 'Zorunlu: Hacim · Spontan: Akım (ETS %25)',
    breathTypes: 'Mandatory + Assisted + Spontaneous',
    clinicalUseAndPitfalls:
      'WEANING İÇİN ÖNERİLMEZ! Landmark çalışmalar (Brochard 1994, Esteban NEJM 1995) SIMV’nin ayırma süresini günlük SBT (PSV veya T-tüp) protokollerine kıyasla anlamlı uzattığını kanıtlamıştır; zorunlu ve spontan soluklar arası nöromekanik uyumsuzluk diyafram yorgunluğunu artırır.'
  },
  {
    id: 'pc-imv',
    order: 5,
    name: 'PC-IMV / SIMV-PC (+PS)',
    commercialNames: 'SIMV-PC + Pressure Support',
    chatburnCode: 'PC-IMVs,s',
    category: 'pc',
    badgeTone: 'rose',
    breathStrategy: 'Aralıklı Basınç Zorunlu + Basınç Destekli Spontan',
    trigger: 'Zorunlu: Zaman/Hasta · Spontan: Hasta',
    targetLimit: 'Zorunlu: ΔPinsp · Spontan: PS',
    cycle: 'Zorunlu: Zaman (Ti) · Spontan: Akım (ETS)',
    breathTypes: 'Mandatory + Assisted + Spontaneous',
    clinicalUseAndPitfalls:
      'Pediatrik yoğun bakımda tarihsel kullanımı bulunsa da erişkin yoğun bakımda iki farklı siklüs mekanizması (zaman vs akım) asenkroni ürettiğinden yerini AC (VC/PC) → doğrudan PSV geçişine bırakmıştır.'
  },
  {
    id: 'psv',
    order: 6,
    name: 'PSV',
    commercialNames: 'Pressure Support · SPONT · ASB (Dräger)',
    chatburnCode: 'PC-CSVs',
    category: 'spont',
    badgeTone: 'emerald',
    breathStrategy: 'Basınç Kontrollü · Tamamen Spontan (CSV)',
    trigger: 'Yalnızca Hasta (Akım 1–2 L/dk veya Basınç −1/−2 cmH₂O)',
    targetLimit: 'Ayarlanan Basınç Desteği (PS + PEEP)',
    cycle: 'Akım Siklüsü — Pik inspiratuvar akımın %25’ine düşüş (ETS / Esens)',
    breathTypes: 'Yalnızca Spontaneous (Apne yedeği zorunlu!)',
    clinicalUseAndPitfalls:
      'Uyanık/hafif sedatize hastada, diyafram kondisyonunu korumada ve SBT (PS 5–8 cmH₂O) aşamasında temel moddur. KOAH’ta gecikmiş siklüsü önlemek için ETS %40–50’ye yükseltilir; restriktif/ARDS akciğerde erken siklüsü önlemek için %15–20’ye çekilir. Mutlaka Apne Backup (15–20 sn) aktif olmalıdır!'
  },
  {
    id: 'cpap',
    order: 7,
    name: 'CPAP',
    commercialNames: 'CPAP (PS = 0 cmH₂O)',
    chatburnCode: 'PC-CSVs (PS=0)',
    category: 'spont',
    badgeTone: 'emerald',
    breathStrategy: 'Sabit Pozitif Havayolu Basıncı · İnspiratuvar Destek Yok',
    trigger: 'Yalnızca Hasta',
    targetLimit: 'Sabit PEEP / CPAP düzeyi (PS = 0)',
    cycle: 'Hasta (Spontan)',
    breathTypes: 'Yalnızca Spontaneous',
    clinicalUseAndPitfalls:
      'FRC’yi korur ve üst havayolunu splintler ancak inspiratuvar iş yükünü üstlenmez. İnvaziv ETT altında uzun süreli PS=0 bırakılması (özellikle dar ETT ≤ 7,0 mm ve HME varlığında) solunum işini artırabilir; yalnızca kısa SBT (30 dk CPAP 5 / ZEEP) testi için kullanılır.'
  },
  {
    id: 'aprv',
    order: 8,
    name: 'APRV / BiLevel',
    commercialNames: 'APRV · BiVent (Maquet) · BiLevel (PB) · DuoPAP',
    chatburnCode: 'PC-IMVs,s',
    category: 'pc',
    badgeTone: 'amber',
    breathStrategy: 'Ters Oranlı Zaman-Siklüslü Yüksek CPAP + Kısa Serbest Bırakma (Release)',
    trigger: 'Zaman (Phigh ↔ Plow geçişi) + Aktif valf ile her an Hasta',
    targetLimit: 'Phigh (20–30 cmH₂O) ve Plow (genellikle 0–5 cmH₂O)',
    cycle: 'Zaman: Uzun Thigh (4–6 sn) ve Çok Kısa Tlow (0,4–0,8 sn)',
    breathTypes: 'Mandatory (Release) + Phigh üzerinde serbest Spontaneous',
    clinicalUseAndPitfalls:
      'Seçilmiş refrakter hipoksemik ARDS’de açık akciğer kurtarma modu. TCAV yönteminde Tlow, ekspiratuvar akım pik değerinin %50–75’ine indiğinde kesilecek şekilde ayarlanır (kontrollü oto-PEEP ile alveoler kollaps önlenir). Tuzak: Kontrolsüz yüksek spontan VT (P-SILI), hiperkapni, sağ ventrikül yüklenmesi ve pnömotoraks!'
  },
  {
    id: 'asv',
    order: 9,
    name: 'ASV / IntelliVent-ASV',
    commercialNames: 'Adaptive Support Ventilation (Hamilton)',
    chatburnCode: 'PC-IMVo,o',
    category: 'dual',
    badgeTone: 'sky',
    breathStrategy: 'Optimal Kapalı Döngü (Otis Minimum Solunum İşi Denklemi)',
    trigger: 'Pasifse Ventilatör, aktifse Hasta (kesintisiz otomatik geçiş)',
    targetLimit: 'PBW ve %MinVol hedefine göre ekspiratuvar zaman sabiti (RCexp) bazlı optimal VT & f',
    cycle: 'Zorunlu: RCexp bazlı Zaman · Spontan: Otomatik/Ayarlı ETS',
    breathTypes: 'Mandatory + Assisted + Spontaneous',
    clinicalUseAndPitfalls:
      'Soluktan soluğa RCexp ölçerek obstrüktif akciğerde (uzun RCexp) düşük f / uzun Te, restriktif akciğerde (kısa RCexp) düşük VT seçer; post-op hızlı weaning sağlar. Tuzak: Şiddetli metabolik asidoz / santral hiperventilasyonda uygunsuz destek düşüşü veya ölü boşluk değişimlerini maskeleme.'
  },
  {
    id: 'nava',
    order: 10,
    name: 'NAVA',
    commercialNames: 'Neurally Adjusted Ventilatory Assist (Getinge/Maquet)',
    chatburnCode: 'PC-CSVr',
    category: 'spont',
    badgeTone: 'sky',
    breathStrategy: 'Nöral Orantılı Servo (Diyafram Elektriksel Aktivitesi — EAdi)',
    trigger: 'Hasta — EAdi kateter sinyali artışı (tipik > 0,5 µV)',
    targetLimit: 'Anlık Basınç = NAVA Düzeyi (cmH₂O/µV) × (EAdi − EAdi,min) + PEEP',
    cycle: 'Nöral Siklüs — Pik EAdi değerinin %70’ine düşüşü',
    breathTypes: 'Yalnızca Spontaneous (Pnömatik PS/PC yedeği ile)',
    clinicalUseAndPitfalls:
      'Pnömatik gecikmeyi, devre kaçağını ve yüksek oto-PEEP kaynaklı etkisiz tetiklemeyi tamamen devre dışı bırakır; hasta-ventilatör senkronisinde altın standarttır. Şart: Sağlam solunum merkezi + frenik sinir iletimi ve özel EAdi nazogastrik/özofageal kateter yerleşimi.'
  },
  {
    id: 'pav-plus',
    order: 11,
    name: 'PAV+',
    commercialNames: 'Proportional Assist Ventilation Plus (Puritan Bennett)',
    chatburnCode: 'PC-CSVr',
    category: 'spont',
    badgeTone: 'sky',
    breathStrategy: 'Mekanik Orantılı Servo (Hareket Denklemi Amplifikasyonu)',
    trigger: 'Hasta (Akım / Basınç)',
    targetLimit: 'Mikro-oklüzyonlarla ölçülen Crs ve Raw üzerinden hasta Pmus işinin %30–70’i',
    cycle: 'İnspiratuvar akımın sıfıra yaklaşması (hasta eforu bitince)',
    breathTypes: 'Yalnızca Spontaneous',
    clinicalUseAndPitfalls:
      'Hasta ne kadar güçlü çekerse ventilatör aynı oranda destek verir; fizyolojik solunum değişkenliğini korur ve aşırı desteği önler. Tuzak: ETT kaf kaçağı / bronkoplevral fistül varsa cihaz kaçağı hasta eforu sanarak kontrolsüz basınç ("runaway") üretebilir; santral apnede çalışmaz.'
  },
  {
    id: 'mmv',
    order: 12,
    name: 'MMV',
    commercialNames: 'Mandatory Minute Ventilation (Dräger PC-MMV / VC-MMV)',
    chatburnCode: 'VC/PC-IMVa,s',
    category: 'dual',
    badgeTone: 'amber',
    breathStrategy: 'Adaptif Dakika Ventilasyonu Garantili Weaning Modu',
    trigger: 'Hasta (VE yeterliyse tamamen spontan) / Ventilatör (VE hedef altına düşerse)',
    targetLimit: 'Minimum hedef Dakika Ventilasyonu (VE = f × VT)',
    cycle: 'Zorunlu: Hacim/Zaman · Spontan: Akım (ETS)',
    breathTypes: 'Mandatory + Assisted + Spontaneous',
    clinicalUseAndPitfalls:
      'Dalgalanan bilinç/sedasyon düzeyinde apne veya hipoventilasyona karşı güvenlik ağı sunar. KRİTİK TUZAK: Hasta çok hızlı ve yüzeyel solursa (örn. f = 38/dk × VT = 180 mL = 6,8 L/dk) ventilatör hedef VE tuttu sanıp zorunlu soluk eklemez; oysa hasta saf ölü boşluk soluyup ağır hiperkapnik asidoza girer! Yüksek f ve düşük VT alarmları sıkı kurulmalıdır.'
  }
];

export const IMV_PHENOTYPES: Record<ImvPhenotypeId, ImvPhenotypeConfig> = {
  normal: {
    id: 'normal',
    shortLabel: '1 · Normal / Periop',
    title: 'Normal Akciğer & Perioperatif Koruyucu Ventilasyon',
    badge: 'PROVHILO · PROBESE · LOCO2',
    level: 'strong',
    mode: 'VC-CMV veya PC-CMV / PRVC',
    vt: '6–8 mL/kg PBW',
    peep: '5–8 cmH₂O (Obez / Pnömoperitoneumda ΔP-rehberli 8–10)',
    rrAndIe: '12–16/dk · I:E 1:2',
    gasTargets: 'SpO₂ %92–96 (Genel %94–98) · PaCO₂ 35–45 mmHg',
    mechanicsLimit: 'Pplat < 28 cmH₂O · ΔP < 13–15 cmH₂O',
    redFlag:
      'Gerçek vücut ağırlığına göre >10 mL/kg VT vermeyin! Açık batın ve obez cerrahisinde rutin yüksek PEEP (12 cmH₂O) + agresif rekrütman manevrası post-op komplikasyonu azaltmaz, intraoperatif hipotansiyon yapar (PROVHILO / PROBESE). Ekstübasyon öncesi kantitatif TOF ≥ 0,90 doğrulayın.',
    evidenceNote: 'Futier IMPROVE (NEJM 2013), PROVHILO (Lancet 2014), PROBESE (JAMA 2019).'
  },
  'ards-mild': {
    id: 'ards-mild',
    shortLabel: '2 · Hafif ARDS',
    title: 'Hafif ARDS (200 < PaO₂/FiO₂ ≤ 300 mmHg)',
    badge: 'ARDSNet · ESICM 2023',
    level: 'strong',
    mode: 'VC-CMV (Kesin VT kontrolü)',
    vt: '6 mL/kg PBW (4–8 aralığı)',
    peep: '5–10 cmH₂O (Düşük ARDSNet PEEP/FiO₂ tablosu)',
    rrAndIe: '16–22/dk · I:E 1:2',
    gasTargets: 'SpO₂ %92–96 (PaO₂ 60–80 mmHg) · pH ≥ 7,25',
    mechanicsLimit: 'Pplat ≤ 30 cmH₂O · ΔP < 15 cmH₂O · MP < 17 J/dk',
    redFlag:
      'Hafif ARDS’de normal görünen kompliyansa aldanıp VT’yi >8 mL/kg bırakmak veya spontan PC/PSV modunda VTe > 9 mL/kg (P-SILI) oluşmasına göz yummak hastalığı hızla ağır ARDS’ye ilerletir; şok kontrol sonrası konservatif sıvı (FACTT) uygulayın.',
    evidenceNote: 'ARMA (NEJM 2000), FACTT (NEJM 2006), ESICM ARDS (2023).'
  },
  'ards-modsev': {
    id: 'ards-modsev',
    shortLabel: '3 · Orta–Ağır ARDS',
    title: 'Orta–Ağır ARDS (PaO₂/FiO₂ ≤ 150 mmHg)',
    badge: 'PROSEVA · ESICM 2023 · ATS 2024',
    level: 'caution',
    mode: 'VC-CMV (Sabit Kare Akım — Mekanik İzlem)',
    vt: '6 mL/kg PBW (Pplat > 30 veya ΔP ≥ 15 ise 4–5 mL/kg)',
    peep: '10–16 cmH₂O (ATS 2024 Yüksek PEEP / ESICM ΔP & Rekrütabilite)',
    rrAndIe: '20–30/dk (maks 35/dk — oto-PEEP kontrolü!) · I:E 1:1,5–1:2',
    gasTargets: 'SpO₂ %90–95 (LOCO2: <%88 kaçın!) · Permisif hiperkapni pH ≥ 7,20',
    mechanicsLimit: 'Pplat ≤ 30 · ΔP < 15 · MP < 17 J/dk · PL,insp < 20–25',
    redFlag:
      '1) P/F < 150 sebat ediyorsa erken dönemde ≥ 16 sa/gün PRONE POZİSYON (PROSEVA)! 2) Uzun yüksek basınçlı rekrütman manevrası YAPMAYIN (ART Trial mortalite/arrest artışı!). 3) Erken sistemik kortikosteroid değerlendirin (ATS 2024). 4) Yalnızca dirençli asenkroni/P-SILI varsa ≤ 48 sa NMBA (ROSE). 5) P/F < 80 (>6 sa) veya < 50 (>3 sa) ise VV-ECMO (EOLIA)!',
    evidenceNote: 'PROSEVA (2013), ART (2017), EOLIA (2018), ROSE (2019), ESICM 2023 & ATS 2024.'
  },
  copd: {
    id: 'copd',
    shortLabel: '4 · KOAH',
    title: 'Ağır KOAH Alevlenmesi (Dinamik Hiperinflasyon Fenotipi)',
    badge: 'GOLD · Oto-PEEP Yönetimi',
    level: 'conditional',
    mode: 'VC-CMV (Kare akım 60–80 L/dk — Ti’yi kısaltıp Te’yi uzatır!)',
    vt: '6–8 mL/kg PBW',
    peep: '5–8 cmH₂O (Ölçülen statik PEEPi’nin ~%75–80’i — Şelale etkisi)',
    rrAndIe: '10–14/dk · I:E 1:3 – 1:4 (Uzun ekspiryum!)',
    gasTargets: 'SpO₂ %88–92 · Hastanın bazal kronik PaCO₂/HCO₃⁻ dengesini hedefle!',
    mechanicsLimit: 'Pplat ≤ 30 cmH₂O · Ekspiratuvar tutma ile PEEPtot izlemi',
    redFlag:
      '1) PaCO₂ yüksek diye solunum sayısını >16–18/dk’ya çıkarmak Te’yi kısaltıp ağır Oto-PEEP ve PEA arrest yaratır! 2) Kronik hiperkapniyi hızla PaCO₂ 35–40 mmHg’ye düşürmek ağır post-hiperkapnik metabolik alkaloz, nöbet ve zor weaning yapar! 3) Ekstübasyon sonrası doğrudan profilaktik NIV köprüsüne geçin.',
    evidenceNote: 'GOLD Rehberi, Tobin Mekanik Ventilasyon, Thille HIGH-WEAN (JAMA 2019).'
  },
  asthma: {
    id: 'asthma',
    shortLabel: '5 · Status Astmatikus',
    title: 'Hayatı Tehdit Eden Status Astmatikus',
    badge: 'Yüksek Barotravma & Obstrüktif Şok Riski',
    level: 'caution',
    mode: 'VC-CMV (Kare akım 70–90 L/dk)',
    vt: '6–7 mL/kg PBW',
    peep: '0–5 cmH₂O (Derin sedatize/paralize hastada eksternal PEEP düşük tutulur!)',
    rrAndIe: '8–12/dk · I:E 1:4 – 1:5 (Ekspiryum süresi ≥ 4 sn!)',
    gasTargets: 'SpO₂ %92–96 · Permisif hiperkapni (PaCO₂ 60–90 mmHg olsa bile pH ≥ 7,15–7,20 kabul edilir)',
    mechanicsLimit: 'Ppeak (45–60 olabilir!) DEĞİL Pplat ≤ 30 cmH₂O ve Oto-PEEP izlenir!',
    redFlag:
      'Entübasyon sonrası ani hipotansiyon / PEA gelişirse ilk hamle: ETT’yi ventilatör devresinden 30–60 saniye AYIRIN (Apneik dekompresyon + göğüs kafesine nazik ekspiratuvar kompresyon) ve yatak başı akciğer USG ile tansiyon pnömotoraksı anında dışlayın! Histamin salan ajanlardan kaçının, Ketamin + VMN bronkodilatör + IV MgSO₄ + steroid uygulayın.',
    evidenceNote: 'Leatherman (AJRCCM), Marino ICU Book, Miller’s Anesthesia.'
  },
  tbi: {
    id: 'tbi',
    shortLabel: '6 · TBI / KİBAS',
    title: 'Travmatik Beyin Hasarı (TBI) & Kafa İçi Basınç Artışı (KİBAS)',
    badge: 'BTF · ESICM Akut Beyin Hasarı Konsensusu',
    level: 'conditional',
    mode: 'VC-CMV (Dakika ventilasyonu ve PaCO₂ dalgalanmasız sabit!)',
    vt: '6–8 mL/kg PBW',
    peep: '5–8 cmH₂O (ARDS eşlik ediyorsa İKB ve CPP ≥ 60–70 mmHg izlemiyle titre edilir)',
    rrAndIe: '14–18/dk · I:E 1:2',
    gasTargets: 'PaCO₂ 35–40 mmHg (Kesin Normokapni!) · SpO₂ ≥ %94–98 (PaO₂ 80–120 mmHg)',
    mechanicsLimit: 'ΔP < 15 cmH₂O · Yatak başı 30°, boyun nötr (juguler venöz dönüş açık!)',
    redFlag:
      'Permisif hiperkapni serebral vazodilatasyonla herniasyonu tetikler (KESİNLİKLE YASAK)! Tersine rutin profilaktik hiperventilasyon (PaCO₂ < 30 mmHg) ağır serebral vazokonstriksiyon ve iskemi yapar; yalnızca akut pupiller anizokori / herniasyon tehdidinde cerrahi/ozmoterapiye KISA KÖPRÜ (PaCO₂ 30–35 mmHg) olarak kullanılır.',
    evidenceNote: 'Brain Trauma Foundation (BTF), ESICM Acute Brain Injury Mechanical Ventilation Consensus (ICM 2020).'
  },
  rv: {
    id: 'rv',
    shortLabel: '7 · RV Yetmezliği / PE',
    title: 'Akut Sağ Ventrikül (RV) Yetmezliği & Masif Pulmoner Emboli',
    badge: 'ESC PE · Önyük & PVR Hassas',
    level: 'caution',
    mode: 'VC-CMV (Düşük ortalama havayolu basıncı — Paw,ort)',
    vt: '6 mL/kg PBW',
    peep: 'Düşük–Ilımlı PEEP (3–5 cmH₂O — aşırı atelektazi ve aşırı gerilimden kaçınarak U-eğrisi dibi!)',
    rrAndIe: '14–20/dk · I:E 1:2',
    gasTargets: 'SpO₂ > %92–94 · Normokapni (PaCO₂ 35–42 mmHg) & pH > 7,30',
    mechanicsLimit: 'Pplat < 27 cmH₂O · ΔP < 15 cmH₂O · Oto-PEEP = 0',
    redFlag:
      'Mümkünse entübasyondan kaçının (HFNO tercih edin)! Entübasyon zorunluysa: hipoksemi, hiperkapni, asidoz ve yüksek PEEP/Pplat pulmoner vasküler direnci (PVR) fırlatarak akut kor pulmonale / RV arresti yapar! Entübasyon öncesi Noradrenalin infüzyonu açık olmalı, agresif sıvı yüklemesinden (interventriküler septum sola kayması!) kaçınılmalıdır.',
    evidenceNote: 'ESC Akut Pulmoner Emboli Rehberi, Vieillard-Baron RV Koruyucu Ventilasyon.'
  },
  rosc: {
    id: 'rosc',
    shortLabel: '8 · Post-ROSC',
    title: 'Kardiyak Arrest Sonrası Bakım (Post-ROSC Sendromu)',
    badge: 'ERC / ESICM · AHA · TAME 2023',
    level: 'strong',
    mode: 'VC-CMV (Sabit PaCO₂ ve akciğer koruyucu VT)',
    vt: '6–8 mL/kg PBW',
    peep: '5–8 cmH₂O (Aspirasyon / akciğer ödemi varsa 8–10 cmH₂O)',
    rrAndIe: '12–18/dk (Kapnografi + seri AKG ile ayarlanır) · I:E 1:2',
    gasTargets: 'SpO₂ %92–98 (PaO₂ 75–100 mmHg) · Kesin Normokapni PaCO₂ 35–45 mmHg',
    mechanicsLimit: 'Pplat ≤ 30 cmH₂O · ΔP < 15 cmH₂O',
    redFlag:
      '1) ROSC sağlanır sağlanmaz körlemesine %100 FiO₂ ile devam etmeyin (hiperoksemi serbest radikal nöronal hasarı artırır; güvenilir SpO₂ okununca %92–98’e titre edin). 2) TAME Çalışması (NEJM 2023, n=1700): Terapötik hafif hiperkapni (PaCO₂ 50–55 mmHg) 6 aylık nörolojik sağkalımı İYİLEŞTİRMEMİŞTİR; rutin normokapni (35–45 mmHg) standarttır! Post-arrest şokta EtCO₂ düşüşü nedeniyle yalnızca EtCO₂’ye güvenmeyip mutlaka AKG PaCO₂ ile doğrulayın.',
    evidenceNote: 'ERC-ESICM Post-Resuscitation Care Guidelines, Eastwood TAME Trial (NEJM 2023), EXACT Trial.'
  },
  olv: {
    id: 'olv',
    shortLabel: '9 · Tek Akciğer (OLV)',
    title: 'Tek Akciğer Ventilasyonu (OLV — Toraks Cerrahisi)',
    badge: 'Miller’s · Toraks Anestezisi',
    level: 'caution',
    mode: 'PC-CMV veya VC-CMV (DLT / Bronşiyal Bloker)',
    vt: '4–5 mL/kg PBW (Tüm dakika ventilasyonu tek akciğere gittiğinden 6–8 mL/kg YÜKSEKTİR!)',
    peep: '5–8 cmH₂O (Bağımlı akciğere bireyselleştirilmiş PEEP; KOAH/oto-PEEP varsa 3–5)',
    rrAndIe: '14–18/dk · I:E 1:2 (KOAH’ta 1:3)',
    gasTargets: 'SpO₂ ≥ %90–94 (FiO₂ 0,50–0,80 ile başla) · Ilımlı permisif hiperkapni pH ≥ 7,25',
    mechanicsLimit: 'Pplat < 25 cmH₂O · ΔP < 14 cmH₂O',
    redFlag:
      'OLV sırasında desatürasyon (SpO₂ < %90) gelişirse algoritma: 1) FiO₂’yi 1,0’a çıkar, 2) Hemen FİBEROPTİK BRONKOSKOPİ ile çift lümenli tüp (DLT) / bloker malpozisyonunu ve sekresyonu kontrol et (en sık neden!), 3) MAP/kardiyak debiyi düzelt, 4) Bağımlı (ventile) akciğere rekrütman + PEEP titrasyonu yap, 5) Operasyon sahasını bozmayacak şekilde bağımsız (non-ventile) akciğere CPAP 2–5 cmH₂O veya düşük akım apneik O₂ uygula; HPV’yi baskılamamak için volatil ajanı ≤ 1 MAC tut veya TIVA kullan!',
    evidenceNote: 'Miller’s Anesthesia, Park et al. ΔP-Guided OLV (Anesthesiology 2019), PROTHOR.'
  }
};

export const IMV_ARDS_EVIDENCE: ImvArdsEvidenceItem[] = [
  {
    id: 'arma-dp-mp',
    stepTitle: '1. Düşük Tidal Volüm, Plato, Sürüş Basıncı (ΔP) ve Mekanik Güç',
    trials: 'ARMA (NEJM 2000) · Amato (NEJM 2015) · Gattinoni (ICM 2016)',
    recommendationBadge: 'Güçlü Öneri (Tüm ARDS)',
    tone: 'emerald',
    summary:
      'ARMA çalışmasında gerçek ağırlık yerine tahmini vücut ağırlığına (PBW) göre 6 mL/kg VT + Pplat ≤ 30 cmH₂O stratejisi hastane mortalitesini %39,8’den %31,0’a düşürmüştür. Amato ve ark. fonksiyonel "baby lung" hacmine bölünmüş gerilimi temsil eden ΔP = Pplat − PEEPtot (< 15 cmH₂O) değerinin bağımsız en güçlü sağkalım belirleyicisi olduğunu göstermiştir.',
    bedsideAction:
      'Her hastada mezura ile boy ölçüp PBW hesaplayın; VT 6 mL/kg ile başlayın. Pplat > 30 veya ΔP ≥ 15 ise VT’yi kademeli 5 → 4 mL/kg PBW’ye düşürün (HME yerine aktif ısıtmalı nemlendirici kullanarak ölü boşluğu azaltın!). Mekanik Gücü < 17 J/dk tutun.'
  },
  {
    id: 'peep-esicm-ats',
    stepTitle: '2. PEEP Titrasyonu: ESICM 2023 vs. ATS 2024 Yaklaşımı',
    trials: 'ALVEOLI (2004) · LOVS & EXPRESS (2008) · ESICM 2023 · ATS 2024',
    recommendationBadge: 'Koşullu / Bireyselleştirilmiş',
    tone: 'sky',
    summary:
      'ATS 2024 kılavuzu orta–ağır ARDS’de (P/F ≤ 200) uzun rekrütman manevrası OLMAKSIZIN daha yüksek PEEP stratejisini koşullu olarak önerirken; ESICM 2023 rutin yüksek/düşük tablo üstünlüğü olmadığını belirterek PEEP’in rekrütabilite, ΔP yanıtı ve sağ ventrikül hemodinamisine göre bireyselleştirilmesini vurgular.',
    bedsideAction:
      'PEEP artırıldığında oksijenasyon düzeliyor ve ΔP düşüyor/sabit kalıyorsa akciğer rekrütabldır (faydalı PEEP). Tersine PEEP artışıyla ΔP yükseliyor, PaCO₂ artıyor (ölü boşluk) ve TA düşüyorsa aşırı gerilim (overdistansiyon) vardır → PEEP’i geri çekin!'
  },
  {
    id: 'proseva-prone',
    stepTitle: '3. Erken ve Uzun Süreli Prone Pozisyonlama',
    trials: 'PROSEVA (Guérin et al., NEJM 2013)',
    recommendationBadge: 'Güçlü Öneri (P/F < 150)',
    tone: 'emerald',
    summary:
      'FiO₂ ≥ 0,60 ve PEEP ≥ 5 cmH₂O optimizasyonundan 12–24 saat sonra PaO₂/FiO₂ < 150 mmHg sebat eden orta–ağır ARDS hastalarında günde ≥ 16 saat prone pozisyon 28 günlük mortaliteyi %32,8’den %16,0’a yarıya yakın düşürmüştür.',
    bedsideAction:
      'Kurtarma tedavisi olarak son güne saklamayın; ilk 24–36 saatte başlatın! Dorsal akciğer ünitelerini açar, kalp/mediasten basısını kaldırır ve plevral basınç gradyanını homojenleştirir. Yüz/göz/meme/iliak bası pedlemesi ve ETT sabitleme kontrol listesiyle uygulayın.'
  },
  {
    id: 'steroids-ats2024',
    stepTitle: '4. Sistemik Kortikosteroidler (Biyotravma & Fibroproliferasyon Baskılanması)',
    trials: 'DEXA-ARDS (Lancet RM 2020) · CAPE COD (NEJM 2023) · ATS 2024',
    recommendationBadge: 'Koşullu Öneri (ATS 2024)',
    tone: 'sky',
    summary:
      'ATS 2024 ARDS güncellemesi, erken dönem ARDS hastalarında sistemik kortikosteroid kullanımını koşullu olarak önermektedir (ventilatörsüz günlerde artış ve mortalitede azalma). Ağır toplum kökenli pnömoni kaynaklı solunum yetmezliğinde CAPE COD çalışması erken hidrokortizonla mortalite azalması göstermiştir.',
    bedsideAction:
      'Erken orta–ağır ARDS’de (ilk 24 saat – 14 gün içinde; >14. gün geç fibrotik evrede başlanması zararlı olabilir!) Deksametazon (20 mg IV × 5 gün, ardından 10 mg × 5 gün) veya eşdeğeri Metilprednizolon/Hidrokortizon rejimini glisemi ve enfeksiyon takibiyle değerlendirin.'
  },
  {
    id: 'nmba-acurasys-rose',
    stepTitle: '5. Nöromüsküler Blokerler (NMBA): Kimde ve Ne Kadar?',
    trials: 'ACURASYS (NEJM 2010) vs. ROSE Trial (NEJM 2019)',
    recommendationBadge: 'Seçilmiş Olguda ≤ 48 Saat',
    tone: 'amber',
    summary:
      'ROSE çalışması hafif sedasyon hedefiyle karşılaştırıldığında rutin erken 48 saatlik sisatrakuryum infüzyonunun 90 günlük mortaliteyi azaltmadığını (%42,5 vs %42,8) ve kardiyovasküler yan etkileri artırdığını göstermiştir. ESICM 2023 ve ATS 2024 rutin NMBA infüzyonuna karşı çıkar.',
    bedsideAction:
      'Rutin paralizi uygulamayın! Ancak P/F < 150 olan, ventilatör optimizasyonu ve uygun analgosedasyona rağmen tehlikeli çift/ters tetikleme (2× VT), yüksek P-SILI, prone uyumsuzluğu veya dirençli barotravma riski süren hastada ≤ 48 saat düşük doz infüzyon (Sisatrakuryum/Rokuronyum) veya aralıklı bolus kullanın (mutlaka BIS / RASS −4/−5 derin sedasyon + kornea koruması ile!).'
  },
  {
    id: 'art-no-rm',
    stepTitle: '6. Agresif Rekrütman Manevralarından Kaçınma',
    trials: 'ART Trial (JAMA 2017) · PHARLAP (AJRCCM 2019)',
    recommendationBadge: 'Güçlü KARŞI Öneri (YAPMAYIN!)',
    tone: 'rose',
    summary:
      'ART çalışmasında kademeli yüksek basınçlı (PEEP 25–45 / Pplat 50–60 cmH₂O) uzun rekrütman manevraları 28 günlük mortaliteyi anlamlı artırmış (%55,3 vs %49,3), barotravma ve ilk saatte kardiyak arrest/ağır hipotansiyon sıklığını yükseltmiştir.',
    bedsideAction:
      'Rutin uzun süreli/yüksek basınçlı merdiven (staircase) rekrütman manevrası KESİNLİKLE YAPMAYIN! Yalnızca zorunlu devre ayrılması/aspirasyon sonrası gelişen akut derekrütmanda hemodinamik olarak stabil hastada çok kısa ve ılımlı manevra dikkatle düşünülebilir.'
  },
  {
    id: 'eolia-ecmo',
    stepTitle: '7. Refrakter Ağır ARDS’de VV-ECMO Kriterleri & Akciğer İstirahati',
    trials: 'EOLIA Trial (Combes et al., NEJM 2018) · ESICM 2023 / ATS 2024',
    recommendationBadge: 'Koşullu Öneri (Deneyimli Merkez)',
    tone: 'amber',
    summary:
      'Optimal akciğer koruyucu ventilasyon, PEEP titrasyonu, NMBA ve prone pozisyon uygulanmasına rağmen (< 7 gün IMV süresinde) refrakter gaz değişim bozukluğu süren hastalarda deneyimli ECMO merkezine erken danışma/transfer sağkalımı iyileştirir.',
    bedsideAction:
      'EOLIA Eşikleri: 1) PaO₂/FiO₂ < 50 mmHg (> 3 saat), VEYA 2) PaO₂/FiO₂ < 80 mmHg (> 6 saat), VEYA 3) pH < 7,25 + PaCO₂ ≥ 60 mmHg (> 6 saat, f = 35/dk ve Pplat ≤ 32 iken). VV-ECMO altında "Ultra-Koruyucu Akciğer İstirahati" (ΔP < 10–12, Pplat ≤ 24, VT ≤ 4 mL/kg, f 8–12/dk) uygulanır.'
  }
];

export const IMV_INTRAOP_TOPICS: ImvIntraopTopic[] = [
  {
    id: 'anesthesia-machine',
    title: 'Anestezi İş İstasyonu & Halka Sistem (Circle System) Farkları',
    badge: 'Ameliyathane Mekaniği',
    tone: 'sky',
    physiology:
      'Yoğun bakım mikroişlemcili yüksek basınç/türbin ventilatörlerinden farklı olarak anestezi cihazları CO₂ absorbanlı (soda-lime) yeniden solumalı halka sistem, körük (bellows) veya piston/türbin sürücü ve taze gaz akımı (FGF) içerir. Devre kompliyansı (~3–5 mL/cmH₂O) telafi edilmezse yüksek Ppeak altında ayarlanan VT’nin bir kısmı hortumlarda sıkışır.',
    clinicalStrategy: [
      'Modern iş istasyonlarında başlangıç sızıntı ve devre kompliyans testini her vaka/gün başında eksiksiz tamamlayın (Fresh Gas Decoupling / iç kompliyans kompanzasyonu).',
      'Düşük akım anestezide (FGF ≤ 1 L/dk) hipoksik karışımı önlemek için inspiratuvar FiO₂, ekspiratuvar anestezik ajan (MAC) ve kapnografi alarmları kesintisiz aktif olmalıdır.',
      'İnspiratuvar CO₂ > 0 mmHg yükseliyorsa önce soda-lime tükenmesini (renk değişimi yanıltıcı olabilir!) ve tek yönlü inspiratuvar/ekspiratuvar valf kaçaklarını kontrol edin.'
    ]
  },
  {
    id: 'laparoscopy-trendelenburg',
    title: 'Pnömoperitoneum (Laparoskopi / Robotik) & Dik Trendelenburg',
    badge: 'Göğüs Duvarı Elastik Yükü',
    tone: 'indigo',
    physiology:
      'CO₂ insüflasyonu (İAB 12–15 mmHg) + dik Trendelenburg diyaframı sefale iter: FRC %30–40 azalır, bazal atelektazi artar, göğüs duvarı kompliyansı (Ccw) keskin düşer ve periton CO₂ emilimiyle VCO₂ %15–30 yükselir. Pplat 28–32 cmH₂O’ya çıksa da plevral basınç da yükseldiği için gerçek akciğer gerilimi (PL = Paw − Pes) sanılandan daha düşüktür.',
    clinicalStrategy: [
      'VT 6–8 mL/kg PBW koruyun; artan CO₂ yükünü VT’yi büyütmek yerine solunum sayısını (14–20/dk) artırarak karşılayın (oto-PEEP gelişmediğini akım eğrisinden doğrulayın!).',
      'Diyafram basısını dengelemek için PEEP’i ΔP-rehberli 8–10 cmH₂O düzeyine bireyselleştirin; dik Trendelenburgda ETT ucunun karinaya/sağ ana bronşa kayabileceğini unutmayın!',
      'Uzamış dik Trendelenburg vakası sonunda fasiyal/konjonktival ödem varsa laringeal ödem riskine karşı ekstübasyon öncesi kaf kaçak kontrolü yapın.'
    ]
  },
  {
    id: 'peri-intubation-collapse',
    title: 'Kritik Hastada Peri-Entübasyon Kardiyovasküler Kollaps (INTUBE)',
    badge: 'INTUBE (JAMA 2021) · %43 İnstabilite',
    tone: 'rose',
    physiology:
      'Uluslararası INTUBE kohortunda YBÜ entübasyonlarının %42,6’sında ilk 30 dakikada kardiyovasküler kollaps, %3,1’inde kardiyak arrest saptanmıştır! Negatif intratorasik solunumdan pozitif basınçlı ventilasyona geçiş + indüksiyon ajanlarıyla katekolamin deşarjının silinmesi sağ kalp venöz dönüşünü aniden keser.',
    clinicalStrategy: [
      'Entübasyon ÖNCESİ: PREOXI (2024) kuralına göre hipoksemik/obez hastada NIV veya HFNO ile preoksijenasyon yapın; vazopresör infüzyonunu (Noradrenalin) veya hazır sulandırılmış püş-doz vazopresörü (Efedrin/Noradrenalin) el altında tutun.',
      'İndüksiyon: Şok/hipovolemide tam doz Propofol bolusu kollapsı derinleştirir; Ketamin (1–1,5 mg/kg) veya Etomidat + Rokuronyum (1,2 mg/kg RSI) tercih edin.',
      'Entübasyon SONRASI ilk dakikalar: Ambu ile hızlı/büyük hacimli agresif sıkmalardan (hiperventilasyon + gizli oto-PEEP → PEA arrest!) kesinlikle kaçının!'
    ]
  },
  {
    id: 'pregnancy-imv',
    title: 'Gebelikte ve Postpartum Kritik Hastada IMV Farkları',
    badge: 'Maternal–Fetal Fizyoloji',
    tone: 'amber',
    physiology:
      'Gebelikte progesteron etkisiyle fizyolojik kompanse respiratuvar alkaloz (normal PaCO₂ 28–32 mmHg, HCO₃⁻ 18–21 mEq/L) vardır; FRC %20 azalmış ve O₂ tüketimi %20–30 artmıştır (çok hızlı desatürasyon!). Mukoza ödemli olduğundan 6,0–6,5 mm iç çaplı daha küçük ETT tercih edilir.',
    clinicalStrategy: [
      'Hedef SpO₂ ≥ %95 (PaO₂ ≥ 70 mmHg — fetal umbilikal ven oksijenasyonu için zorunlu!).',
      'Hedef PaCO₂ 28–32 mmHg! Gebede PaCO₂ > 35–40 mmHg olması plasental CO₂ difüzyon gradyanını bozarak fetal respiratuvar asidoza yol açar (permisif hiperkapni kontrendikedir; aşırı hiperventilasyon < 25 mmHg ise uterin arter vazokonstriksiyonu yapar!).',
      '≥ 20. gebelik haftasında aortokaval basıyı kaldırmak için 15–30° sol lateral tilt / manuel sol uterin deplasman uygulayın.'
    ]
  }
];

export const IMV_CAPNOGRAPHY_PATTERNS: ImvCapnographyPattern[] = [
  {
    id: 'normal-capno',
    name: '1. Normal Kare Dalga Kapnogram',
    waveformHint: 'Faz I (0 mmHg) → dik Faz II → düz Faz III plato (35–45) → dik Faz 0 inişi',
    causes: 'Sağlam havayolu, homojen alveoler boşalma ve yeterli pulmoner perfüzyon (PaCO₂ − EtCO₂ = 2–5 mmHg).',
    immediateAction: 'Altın standart ETT doğrulaması; ARDS/şok/PE’de PaCO₂ − EtCO₂ farkı açılabileceğinden seri AKG ile kalibre edin.',
    tone: 'emerald'
  },
  {
    id: 'rebreathing',
    name: '2. İnspiratuvar CO₂ > 0 (Taban Sıfıra İnmiyor)',
    waveformHint: 'Faz 0/I bazali sıfır çizgisine dönmez; hem EtCO₂ hem FiCO₂ kademeli yükselir',
    causes: 'Tükenmiş CO₂ absorbanı (soda-lime), arızalı inspiratuvar/ekspiratuvar tek yönlü valf, Mapleson devrede yetersiz FGF veya aşırı mekanik ölü boşluk.',
    immediateAction: 'Ameliyathanede FGF’yi artırın, valf disklerini gözleyin, soda-lime kanisterini değiştirin; YBÜ’de ETT ucundaki gereksiz uzatma/HME ölü boşluğunu azaltın.',
    tone: 'amber'
  },
  {
    id: 'shark-fin',
    name: '3. "Köpekbalığı Yüzgeci" (Shark-Fin — Dik Faz III)',
    waveformHint: 'Faz II küntleşir ve Faz III platosu yataylaşmadan yukarı doğru eğimli tırmanır',
    causes: 'Bronkospazm (astım / KOAH / anafilaksi), mukus tıkacı, kıvrılmış ETT veya ekspiratuvar filtre obstrüksiyonu (heterojen zaman sabitli alveoler boşalma).',
    immediateAction: 'Oskültasyon + aspirasyon + ETT/HME kontrolü; bronkospazm varsa I:E uzatın (1:3–1:5) ve VMN bronkodilatör uygulayın.',
    tone: 'amber'
  },
  {
    id: 'curare-cleft',
    name: '4. "Kürar Çentiği" (Curare Cleft)',
    waveformHint: 'Faz III alveoler platosunun son üçte birinde aşağı keskin V-çentiği',
    causes: 'Nöromüsküler blokajın etkisinin geçmesiyle diyaframın ventilatör ekspiryum/inspiryumu ortasında anlık spontan kasılması veya cerrahın göğüs/batın basısı.',
    immediateAction: 'TOF oranını, anestezi/analjezi derinliğini ve cerrahi aşamayı değerlendirin; kapanış yakın değilse ek kas gevşetici/analjezik, uyanma aşamasındaysa spontan moda geçiş planlayın.',
    tone: 'sky'
  },
  {
    id: 'abrupt-zero',
    name: '5. Ani EtCO₂ → 0 Düşüşü (Düz Çizgi)',
    waveformHint: 'Normal dalgadan bir sonraki solukta aniden sıfır düz çizgiye düşüş',
    causes: 'Özofageal entübasyon ("No trace = Wrong place!"), kazara ekstübasyon, devre ayrılması (diskonneksiyon), tam ETT tıkanması veya örnekleme hattı kopması.',
    immediateAction: 'Derhal hastaya ve göğüs kalkışına bakın, devreyi kontrol edin, %100 O₂ Ambu ile havalandırın; şüphede ETT’yi çıkarıp yeniden entübe edin!',
    tone: 'rose'
  },
  {
    id: 'exponential-drop',
    name: '6. Hızlı Üstel EtCO₂ Düşüşü (Devre Sağlamken)',
    waveformHint: 'Dalga şekli korunur ancak genlik birkaç solukta 38 → 12 mmHg’ye çöker',
    causes: 'Pulmoner kan akımının kesilmesi: Kardiyak arrest, masif pulmoner emboli, venöz hava/CO₂ embolisi, ağır hemorajik/anafilaktik şok (ölü boşluk fırlar!).',
    immediateAction: 'Nabız/İBP kontrolü yapın (arrest ise KPR — KPR kalitesi EtCO₂ > 15–20 mmHg ile izlenir!), FiO₂ 1,0 yapın, PEEP düşürün, yatak başı EKO ile sağ ventrikülü değerlendirin.',
    tone: 'rose'
  }
];

export const IMV_PVA_ROWS: ImvPvaRow[] = [
  {
    id: 'ineffective',
    phase: 'Tetikleme',
    phaseTone: 'sky',
    nameTr: '1. Etkisiz Tetikleme (Boşa Efor)',
    nameEn: 'Ineffective Effort / Missed Trigger',
    mechanismAndWave:
      'KOAH’ta yüksek oto-PEEP (PEEPi) veya aşırı PS/VT ve derin sedasyon nedeniyle hasta inspiratuvar çabası tetikleme eşiğini aşamaz. Ekspiratuvar akımda sıfıra doğru küçük pozitif çentik + Paw eğrisinde hafif negatif çökme olur ama soluk tetiklenmez.',
    clinicalRisk:
      'En sık görülen asenkronidir; AI > %10 olduğunda diyafram yorgunluğu, uzamış IMV süresi, trakeostomi ve mortalite artışı ile ilişkilidir (Thille 2006).',
    bedsideFix:
      '1) Eksternal PEEP’i ölçülü PEEPi’nin %75–80’ine (tipik 6–9 cmH₂O) yükselterek tetikleme işini azaltın; 2) Aşırı PS / VT’yi düşürüp hiperinflasyonu kırın; 3) Akım tetiklemeye (1–2 L/dk) geçin ve sedasyonu hafifletin.'
  },
  {
    id: 'auto-trigger',
    phase: 'Tetikleme',
    phaseTone: 'sky',
    nameTr: '2. Oto-Tetiklenme',
    nameEn: 'Auto-Triggering',
    mechanismAndWave:
      'Devre içindeki su birikimi (rainout çalkalanması), ETT kaf kaçağı, göğüs tüpü kaçağı veya hiperdinamik kalp atımı (kardiyojenik osilasyon) tetikleyiciyi yanıltır. Başlangıç negatif çentiği OLMAKSIZIN yüksek frekanslı yapay soluklar dizilir.',
    clinicalRisk:
      'Ağır respiratuvar alkaloz, dinamik hiperinflasyon (oto-PEEP), hemodinamik bozulma ve beyin ölümü değerlendirmesinde sahte "spontan solunum" yanılgısı!',
    bedsideFix:
      '1) Hortumlardaki kondansasyon suyunu boşaltın; 2) Kaf basıncını (20–30 cmH₂O) ve devre bağlantılarını kontrol edin; 3) Tetikleme hassasiyetini bir miktar azaltın (örn. 1 → 3 L/dk veya basınç tetikleme −2 cmH₂O).'
  },
  {
    id: 'reverse-trigger',
    phase: 'Tetikleme',
    phaseTone: 'rose',
    nameTr: '3. Ters Tetikleme (Entrainment)',
    nameEn: 'Reverse Triggering (Akoumianaki 2013)',
    mechanismAndWave:
      'Derin sedatize (RASS −4/−5) pasif hastada ventilatörün zaman-tetikli zorunlu şişirmesi mekanoreseptörler üzerinden diyaframda düzenli refleks kasılma (1:1, 1:2 veya 1:3 faz kilitlemesi) başlatır. Soluk başında negatif çentik YOKTUR; inspiryum ortası/sonunda Paw çöker ve sıklıkla 2. soluğu üst üste bindirir!',
    clinicalRisk:
      'Gizli breath stacking (2× VT = 12 mL/kg → ağır VILI) ve ekspiryum başında kasılan diyaframda eksantrik miyofibriler hasar!',
    bedsideFix:
      'DİKKAT: Sedasyonu derinleştirmek sorunu ÇÖZMEZ, aksine pekiştirir! Klinik elveriyorsa sedasyonu hafifletip hastanın kendi tetiklemesine (PSV/asiste) izin verin veya zorunlu f / VT ritmini değiştirin; P/F < 150 ağır ARDS’de dirençli stacking sürüyorsa kısa süreli NMBA uygulayın.'
  },
  {
    id: 'flow-starvation',
    phase: 'İnspiryum',
    phaseTone: 'amber',
    nameTr: '4. Akım Açlığı',
    nameEn: 'Flow Starvation ("Scooping")',
    mechanismAndWave:
      'Yüksek solunum dürtülü (sepsis, metabolik asidoz, ağrı, ateş) hastada VC-CMV’de ayarlanan inspiratuvar akım (örn. 40 L/dk) veya PC/PSV’de yavaş rise time hasta PIFR talebinin altında kalır; Paw eğrisi içe çukurlaşır (scooping), bazen PEEP’in bile altına iner.',
    clinicalRisk:
      'Şiddetli dispne/ajitasyon, aşırı solunum işi (WOB), yüksek negatif plevral basınç salınımı → negatif basınçlı pulmoner ödem ve P-SILI!',
    bedsideFix:
      '1) Önce ağrı, ateş, anksiyete ve metabolik asidozu tedavi edin; 2) VC-CMV’de pik akımı 60–80 L/dk’ya çıkarın veya azalan akımlı PC-CMV’ye geçin; 3) PC/PSV’de rise time’ı hızlandırın.'
  },
  {
    id: 'overshoot',
    phase: 'İnspiryum',
    phaseTone: 'amber',
    nameTr: '5. Basınç Aşımı (Ringing)',
    nameEn: 'Pressure Overshoot',
    mechanismAndWave:
      'PC-CMV veya PSV’de aşırı dik/hızlı rise time (eğim) nedeniyle inspiryumun ilk milisaniyelerinde hedef basıncın üzerine fırlayan keskin sivri tepe oluşur.',
    clinicalRisk:
      'Hasta konforsuzluğu, yapay yüksek pik akım yüzünden akımın hızla ETS eşiğine düşerek erken siklüs (premature cycling) tetiklemesi.',
    bedsideFix:
      'Basınç yükselme süresini (Rise Time / Pramp) bir kademe yavaşlatın (örn. 50 ms → 150–200 ms) ve aşırı yüksek PS ayarını gözden geçirin.'
  },
  {
    id: 'premature-cycling',
    phase: 'Siklüs',
    phaseTone: 'indigo',
    nameTr: '6. Erken Siklüs Sonlanması',
    nameEn: 'Premature Cycling',
    mechanismAndWave:
      'Ventilatörün inspiryumu bitirdiği anda hastanın nöral inspiratuvar çabası (Ti,nöral > Ti,mekanik) devam etmektedir. Ekspiratuvar akımın hemen başında sıfır çizgisine doğru keskin yukarı "geri çekilme" (rebound) görülür.',
    clinicalRisk:
      'Düşük VT, hava açlığı, eksantrik diyafram kasılması (pliometrik hasar) ve çift tetiklemeye ilerleme.',
    bedsideFix:
      'PSV’de ekspiratuvar tetikleme hassasiyetini (ETS / Esens) %25’ten %15–20’ye düşürün; VC-CMV veya PC-CMV’de Ti süresini uzatın (örn. 0,8 → 1,0–1,2 sn).'
  },
  {
    id: 'double-trigger',
    phase: 'Siklüs',
    phaseTone: 'rose',
    nameTr: '7. Çift Tetikleme (Breath Stacking)',
    nameEn: 'Double Triggering',
    mechanismAndWave:
      'Erken siklüs + yüksek solunum dürtüsü kombinasyonunda, birinci soluk bittiği an devam eden tek bir hasta eforu ekspiryum olmadan ikinci soluğu anında tetikler; ARDS hastasında gerçek akciğer hacmi 2× VT’ye (örn. 400 → 790 mL) fırlar!',
    clinicalRisk:
      'Akciğer koruyucu ventilasyonu gizlice yıkan en tehlikeli volütravma / VILI mekanizmasıdır!',
    bedsideFix:
      '1) Ti süresini uzatın (VC’de inspiratuvar duraklama ekleyin veya akımı ılımlı azaltın; PSV’de ETS’yi %15’e indirin); 2) Asidoz/ağrı/hipoksemiyi giderin; 3) Pplat ≤ 30 ve ΔP < 15 elveriyorsa VT’yi 6 → 7–7,5 mL/kg PBW’ye esnetin veya kısa süreli PSV/sedasyon optimizasyonu yapın.'
  },
  {
    id: 'delayed-cycling',
    phase: 'Siklüs',
    phaseTone: 'indigo',
    nameTr: '8. Gecikmiş Siklüs Sonlanması',
    nameEn: 'Delayed / Prolonged Cycling',
    mechanismAndWave:
      'KOAH’ta yüksek direnç ve kompliyans (uzun zaman sabiti τ = R × C) veya kaf kaçağı nedeniyle inspiratuvar akım standart %25 ETS eşiğine çok geç iner. Hasta aktif ekspiryum kaslarını kastığında Paw platosunun sonunda YUKARI SİVRİ PİK belirir.',
    clinicalRisk:
      'Ekspiryum süresinden (Te) çalar → dinamik hiperinflasyonu (oto-PEEP) ve bir sonraki solukta etkisiz tetiklemeyi kısır döngüye sokar!',
    bedsideFix:
      '1) PSV’de ETS (Esens) eşiğini %40–50’ye yükseltin; 2) Maksimum inspiryum süresi sınırı (Ti,max = 1,0–1,2 sn) koyun; 3) PC-CMV’de Ti’yi kısaltın ve kaf/devre kaçağını giderin.'
  },
  {
    id: 'auto-peep',
    phase: 'Ekspiryum',
    phaseTone: 'rose',
    nameTr: '9. Dinamik Hiperinflasyon / Oto-PEEP',
    nameEn: 'Intrinsic PEEP / Air Trapping',
    mechanismAndWave:
      'Ekspiratuvar akım eğrisi sıfır çizgisine kavuşamadan bir sonraki inspiryum keskin şekilde başlar. Pasif hastada ekspiryum sonu tutma (Expiratory Hold) manevrasında PEEPtot > PEEPayar ölçülür.',
    clinicalRisk:
      'İntratorasik basınç fırlaması → venöz dönüş kesilmesi / obstrüktif şok / PEA arrest, barotravma (pnömotoraks) ve ağır tetikleme yükü.',
    bedsideFix:
      'En etkili manevra Te’yi uzatmaktır: 1) Solunum sayısını azaltın (10–14/dk); 2) VC-CMV’de kare akımı artırıp (60–80 L/dk) Ti’yi kısaltın (I:E 1:3–1:5); 3) Bronkodilatör + aspirasyon; 4) Şok geliştiyse devreyi 30–60 sn ayırın!'
  }
];

export const IMV_COMPLICATIONS: ImvComplicationRow[] = [
  {
    name: 'Ventilatör İlişkili Akciğer Hasarı (VILI)',
    mechanism: '5 mekanizma: Barotravma, Volütravma (aşırı gerilim), Atelektotravma (siklik açılıp kapanma), Biyotravma (sistemik sitokin fırtınası → ÇOY) ve Ergotravma (MP > 17 J/dk).',
    preventionAndManagement: 'VT 4–8 (ARDS 6) mL/kg PBW, Pplat ≤ 30 cmH₂O, ΔP < 15 cmH₂O, MP < 17 J/dk, uygun PEEP ve P/F < 150 ise ≥ 16 sa/gün Prone.',
    tone: 'rose'
  },
  {
    name: 'Ventilatör İlişkili Pnömoni (VAP)',
    mechanism: 'Entübasyondan ≥ 48 saat sonra ETT kafı etrafından mikroaspirasyon ve biyofilm kolonizasyonu ile gelişen nozokomiyal pnömoni.',
    preventionAndManagement: 'VAP Demeti: Yatak başı 30–45°, subglottik sekresyon aspirasyonlu ETT, kaf basıncı 20–30 cmH₂O, düzenli oral bakım, gereksiz PPI/reentübasyondan kaçınma ve günlük SAT + SBT.',
    tone: 'amber'
  },
  {
    name: 'Hemodinamik Kollaps & Sağ Ventrikül Disfonksiyonu',
    mechanism: 'Pozitif intratorasik basınç sağ atriyal basıncı yükseltip sistemik venöz dönüşü azaltır; alveoler aşırı gerilim kapillerleri sıkıştırıp PVR ve RV ardyükünü artırır.',
    preventionAndManagement: 'Oto-PEEP’i boşaltın, sıvı yanıtlılığını (PPV/PLR) değerlendirin, PEEP/ΔP’yi optimize edin ve erken vazopresör (Noradrenalin) desteği sağlayın.',
    tone: 'rose'
  },
  {
    name: 'Barotravma / Tansiyon Pnömotoraks',
    mechanism: 'Yüksek transpulmoner basınç, büllöz KOAH/astım veya nekrotizan pnömoni/ARDS zemininde alveoler rüptür → plevral boşlukta basınçlı hava.',
    preventionAndManagement: 'Ani desatürasyon + hipotansiyon + ↑Ppeak/↑Pplat + trakeal deviasyonda röntgen beklemeyin! Yatak başı akciğer USG ("lung sliding" kaybı, barkod bulgusu, lung point) + acil iğne/parmak dekompresyonu ve tüp torakostomi.',
    tone: 'rose'
  },
  {
    name: 'Hiperoksemi & Absorpsiyon Atelektazisi',
    mechanism: 'Yüksek FiO₂ nitrojen "splint" etkisini yıkıp denitrojenasyon atelektazisi, reaktif oksijen radikalleri (ROS) ve koroner/serebral vazokonstriksiyon yapar.',
    preventionAndManagement: 'Körlemesine %100 FiO₂ bırakmayın; hedef SpO₂ (%92–96, KOAH %88–92, Post-ROSC %92–98) sağlayan en düşük FiO₂’ye hızla titre edin (ICU-ROX / HOT-ICU / LOCO2).',
    tone: 'amber'
  },
  {
    name: 'Ventilatör İlişkili Diyafram Disfonksiyonu (VIDD)',
    mechanism: 'Tam kontrollü pasif ventilasyon ve derin sedasyon, proteoliz yoluyla henüz 18–48. saatte diyafram lif kesit alanında %30–50 atrofi başlatır.',
    preventionAndManagement: 'Paralizi/derin sedasyon endikasyonu biter bitmez hafif sedasyon (RASS 0/−2) ve fizyolojik solunum dürtüsü (P0.1: 1,5–3,5 cmH₂O) ile destekli spontan solunuma geçin.',
    tone: 'sky'
  },
  {
    name: 'Ayırma Kaynaklı Akciğer Ödemi (WIPO) & Laringeal Ödem',
    mechanism: 'WIPO: Pozitif basıncın kalkmasıyla LV önyük ve ardyükünün fırlaması. Laringeal ödem: >6 gün entübasyon / geniş tüp / travmatik girişim sonrası subglottik daralma.',
    preventionAndManagement: 'SBT sırasında hipertansiyon/raller/B-çizgileri gelişirse diüretik + nitrat ile negatif sıvı dengesi + post-ekstübasyon NIV. Yüksek riskte Kaf Kaçak Testi (< 110 mL ise ≥ 4 sa önce IV metilprednizolon!).',
    tone: 'amber'
  }
];

export const IMV_CLINICAL_CASES: ImvClinicalCase[] = [
  {
    id: 'imv-case-1',
    shortTag: 'V1 · Ağır ARDS',
    title: 'Vaka 1: Sepsis Kaynaklı Orta–Ağır ARDS — Pplat 34, ΔP 20, P/F 110',
    badge: 'ARMA · PROSEVA · ART Trial',
    vignette:
      '54 yaşında kadın hasta (boy 165 cm, gerçek kilo 88 kg, PBW = 57,0 kg) pnömonik septik şok ve bilateral diffüz infiltratlarla entübe ediliyor. Mevcut VC-CMV ayarları: VT 440 mL (7,7 mL/kg PBW), PEEP 14 cmH₂O, FiO₂ %80, f 20/dk. 0,5 sn inspiratuvar tutmada Pplat 34 cmH₂O, ΔP 20 cmH₂O; AKG’de pH 7,31, PaCO₂ 46 mmHg, PaO₂ 88 mmHg (PaO₂/FiO₂ = 110).',
    vitals: ['PBW: 57,0 kg', 'VT: 440 mL (7,7/kg)', 'Pplat: 34 cmH₂O (!)', 'ΔP: 20 cmH₂O (!)', 'P/F: 110 mmHg'],
    question: 'Kanıta dayalı (ESICM 2023 / ATS 2024) en doğru yatak başı yönetim kombinasyonu hangisidir?',
    options: [
      {
        id: 'a',
        label: '40 cmH₂O CPAP ile 2 dakikalık merdiven (staircase) agresif rekrütman manevrası uygulayıp PEEP’i 22 cmH₂O’ya çıkarmak',
        isCorrect: false,
        feedback:
          'Yanlış ve tehlikeli! ART çalışması (JAMA 2017) uzun yüksek basınçlı merdiven rekrütman manevralarının mortaliteyi, barotravmayı ve kardiyak arresti anlamlı artırdığını kanıtlamıştır; Pplat zaten 34 cmH₂O iken aşırı gerilim derinleşir.'
      },
      {
        id: 'b',
        label: 'VT’yi PBW’ye göre 340 mL’ye (6 mL/kg; gerekirse 4–5 mL/kg) düşürüp f’yi pH ≥ 7,25 koruyacak şekilde artırmak ve ≥ 16 saat/gün Prone pozisyon başlatmak',
        isCorrect: true,
        feedback:
          'Doğru! Gerçek kiloya (88 kg) aldanılmış ve 7,7 mL/kg PBW verilmiştir. İlk hamle VT’yi 6 mL/kg PBW’ye (340 mL) indirerek Pplat ≤ 30 ve ΔP < 15 hedefine çekmek, P/F < 150 sebat ettiği için de erken dönemde ≥ 16 saat/gün Prone pozisyon (PROSEVA: mortalite %32,8 → %16) başlatmaktır.'
      },
      {
        id: 'c',
        label: 'Pplat yüksekliğini gizlemek için hemen PSV (PS 20 / PEEP 14) moduna geçip hastanın kendi VT’sini çekmesine izin vermek',
        isCorrect: false,
        feedback:
          'Yanlış! Ağır ARDS’de spontan mod Ppeak’i düşük gösterse bile hastanın güçlü Pmus çabası transpulmoner basıncı (PL = Paw − Pes) büyütüp VTe > 9–10 mL/kg ile yıkıcı P-SILI oluşturur.'
      },
      {
        id: 'd',
        label: 'PaCO₂ 46 mmHg’yi 35 mmHg’ye indirmek için VT’yi 520 mL’ye çıkarmak',
        isCorrect: false,
        feedback:
          'Kesinlikle yanlış! ARDS’de ΔP 20 iken VT artırmak ölümcül volütravma/barotravma yaratır; KİBAS yoksa permisif hiperkapni (pH ≥ 7,20–7,25) akciğer korumanın temel taşıdır.'
      }
    ],
    takeaway:
      'ARDS’de VT her zaman gerçek ağırlığa değil PBW’ye (6 mL/kg) göre ayarlanır; ΔP < 15 cmH₂O ve P/F < 150 ise erken ≥ 16 sa/gün Prone sağkalımın omurgasıdır.'
  },
  {
    id: 'imv-case-2',
    shortTag: 'V2 · Astım Şoku',
    title: 'Vaka 2: Status Astmatikus — Entübasyon Sonrası Ani Hipotansiyon (TA 68/38) ve Oto-PEEP 16',
    badge: 'Apneik Dekompresyon · DOTTS',
    vignette:
      '36 yaşında erkek hasta ağır status astmatikus nedeniyle entübe ediliyor. Başlangıç VC-CMV ayarları: VT 520 mL, f 22/dk, PEEP 8 cmH₂O, I:E 1:2. Entübasyondan 4 dakika sonra kan basıncı 135/80’den 68/38 mmHg’ye çöküyor, KH 138/dk, SpO₂ %89, Ppeak 56 cmH₂O; ekspiratuvar tutmada PEEPtot 24 cmH₂O (Oto-PEEP = 16 cmH₂O!) ölçülüyor.',
    vitals: ['TA: 68/38 mmHg (!)', 'f: 22/dk (!)', 'Ppeak: 56 cmH₂O', 'Oto-PEEP: 16 cmH₂O (!)', 'Akım ≠ 0'],
    question: 'Bu obstrüktif şok tablosunda ilk 60 saniyede hayat kurtarıcı BİRİNCİL hamle nedir?',
    options: [
      {
        id: 'a',
        label: 'ETT’yi ventilatör devresinden derhal 30–60 saniye ayırarak hapsolmuş havayı boşaltmak, yatak başı USG ile pnömotoraksı dışlamak ve f 10–12/dk · I:E 1:4–1:5 · PEEP 0–4 ile bağlamak',
        isCorrect: true,
        feedback:
          'Doğru! f=22/dk ile ekspiryum süresi yetmemiş ve ağır dinamik hiperinflasyon (Oto-PEEP 16 cmH₂O) intratorasik basıncı fırlatarak venöz dönüşü kesmiştir (yalancı PEA / obstrüktif şok). Devreyi 30–60 sn ayırmak (gerekirse göğüs kafesine nazik ekspiratuvar bası ile) kan basıncını saniyeler içinde geri getirir; eşzamanlı USG ile tansiyon pnömotoraks dışlanır.'
      },
      {
        id: 'b',
        label: 'Ventilatörden ayırmadan PEEP’i 16 cmH₂O’ya çıkarıp solunum sayısını 28/dk’ya yükseltmek',
        isCorrect: false,
        feedback:
          'Ölümcül hata! Paralize status astmatikus hastasında yüksek eksternal PEEP ve yüksek solunum sayısı hava hapsini katlayarak saniyeler içinde PEA kardiyak arreste yol açar.'
      },
      {
        id: 'c',
        label: 'Ppeak 56 olduğu için hemen VT’yi 200 mL’ye düşürüp f’yi 35/dk yapmak',
        isCorrect: false,
        feedback:
          'Yanlış! Yüksek solunum sayısı (35/dk) Te süresini <1 saniyeye indirir ve saf ölü boşluk ventilasyonu + daha ağır oto-PEEP üretir. Astımda belirleyici olan Ppeak değil Pplat (≤ 30) ve uzun ekspiryumdur (f 8–12/dk).'
      },
      {
        id: 'd',
        label: 'Yalnızca hızlı 2 L kristaloid yükleyip taşınabilir akciğer grafisini beklemek',
        isCorrect: false,
        feedback:
          'Yanlış! Mekanik obstrüktif tamponad benzeri intratorasik basıncı boşaltmadan sıvı yüklemek kollapsı çözmez; röntgen beklemek ise tansiyon pnömotoraks veya oto-PEEP arrestini geciktirir.'
      }
    ],
    takeaway:
      'Entübe astım/KOAH hastasında ani hipotansiyon gelişirse ilk refleks "DOTTS — Disconnect (30–60 sn devreden ayır)" ve yatak başı akciğer USG ile pnömotoraks kontrolüdür!'
  },
  {
    id: 'imv-case-3',
    shortTag: 'V3 · Ters Tetikleme',
    title: 'Vaka 3: Derin Sedasyonlu ARDS’de Ters Tetikleme (Reverse Triggering) ve 2× VT',
    badge: 'Akoumianaki 2013 · Senkroni',
    vignette:
      '61 yaşında erkek, orta ARDS (P/F 165), propofol + fentanil infüzyonu altında RASS −4 (ağrılı uyarana minimal yanıt). VC-CMV (f 18/dk, VT 400 mL = 6 mL/kg PBW, PEEP 10). Monitörde soluk başında negatif tetikleme çentiği OLMAMASINA rağmen her 2. zorunlu soluğun ortasında Paw eğrisinde çökme ve hemen bitiminde üst üste binen ikinci soluk (toplam VTe 780 mL!) izleniyor.',
    vitals: ['RASS: −4 (Derin)', 'Negatif Trigger Çentiği: YOK', 'Patern: 1:2 Faz Kilitli', 'Gerçek VTe: 780 mL (11,7/kg!)'],
    question: 'Bu asenkroninin doğru tanısı ve fizyolojik yönetim stratejisi hangisidir?',
    options: [
      {
        id: 'a',
        label: 'Hasta uyanıyor (akım açlığı); propofol dozunu artırıp midazolam infüzyonu ekleyerek RASS −5 yapmak',
        isCorrect: false,
        feedback:
          'Klasik yatak başı tuzağı! Ters tetikleme (entrainment) zaten derin sedasyon altında kortikal kontrol kalktığında mekanoreseptör-diyafram refleksiyle oluşur; sedasyonu artırmak refleksi ortadan kaldırmadığı gibi deliryum ve VIDD’yi ağırlaştırır.'
      },
      {
        id: 'b',
        label: 'Ters Tetikleme (Reverse Triggering) — klinik uygunsa sedasyonu hafifletip aktif hasta tetiklemesine geçmek veya zorunlu f/VT ritmini değiştirmek (yalnızca ağır P/F < 150 dirençli stacking’de kısa süreli NMBA düşünmek)',
        isCorrect: true,
        feedback:
          'Tam isabet! Soluk başında negatif çentik yokken zorunlu şişirmenin ortasında başlayan düzenli refleks diyafram kasılması Ters Tetiklemedir (Akoumianaki, Chest 2013). P/F 165 olan bu hastada sedasyonu hafifletmek (RASS 0/−2) veya zorunlu f’yi azaltarak entrainment kilidini kırmak en fizyolojik çözümdür.'
      },
      {
        id: 'c',
        label: 'Devrede su birikmesine bağlı oto-tetiklenme; yalnızca akım tetikleme eşiğini 5 L/dk’ya çıkarmak',
        isCorrect: false,
        feedback:
          'Yanlış! Oto-tetiklenme düzensiz/yüksek frekanslıdır; burada zorunlu soluğun ortasında diyafram kasılması (Paw çökmesi) ve 1:2 düzenli faz kilitlemesi vardır.'
      },
      {
        id: 'd',
        label: 'Gecikmiş siklüs sonlanması; ETS’yi %50’ye çıkarmak',
        isCorrect: false,
        feedback:
          'Yanlış! Hasta VC-CMV (hacim siklüslü) modundadır; ETS yalnızca spontan PSV modunda aktiftir.'
      }
    ],
    takeaway:
      'Derin sedatize hastada "ventilatörle boğuşuyor, sedasyonu açalım" demeden önce soluk başında negatif çentik olup olmadığına bakın: Ters tetiklemede çözüm sedasyonu artırmak değil, hafifletmek veya ritmi kırmaktır!'
  },
  {
    id: 'imv-case-4',
    shortTag: 'V4 · GBS & 20-30-40',
    title: 'Vaka 4: Guillain-Barré Sendromu — SpO₂ %96, PaCO₂ 39 ama FVC 15 mL/kg & NIF −22',
    badge: '20–30–40 Kuralı · NMD Farmakolojisi',
    vignette:
      '42 yaşında erkek (75 kg), 4 gündür alt ekstremiteden yükselen simetrik kuvvetsizlikle GBS tanısıyla izleniyor. Bilinci tam açık (GKS 15), oda havasında SpO₂ %96, AKG pH 7,41, PaCO₂ 39 mmHg. Ancak son 6 saatte sesi çatallanmaya ve su içerken öksürmeye başlıyor; yatak başı spirometride FVC 15 mL/kg (sabah 24 mL/kg idi), MIP/NIF −22 cmH₂O, MEP 34 cmH₂O ölçülüyor.',
    vitals: ['SpO₂: %96 (Oda havası)', 'PaCO₂: 39 mmHg', 'FVC: 24 → 15 mL/kg (!)', 'MIP/NIF: −22 cmH₂O (!)', 'MEP: 34 cmH₂O + Disfaji'],
    question: 'Bu hastada en güvenli havayolu ve indüksiyon yaklaşımı hangisidir?',
    options: [
      {
        id: 'a',
        label: 'Kan gazı ve SpO₂ tamamen normal olduğundan entübasyon yapmayıp nazal kanül 3 L/dk O₂ ile serviste izlemek',
        isCorrect: false,
        feedback:
          'Çok tehlikeli! Nöromüsküler solunum yetmezliğinde PaCO₂ artışı ve desatürasyon terminal (arrest öncesi son dakika) bulgulardır; oksijen vermek hipoventilasyonu daha da maskeler.'
      },
      {
        id: 'b',
        label: 'Uzun süreli BiPAP (NIV) başlayarak entübasyondan kaçınmak',
        isCorrect: false,
        feedback:
          'Yanlış! Bulber disfonksiyon (disfaji, ses kısıklığı, MEP < 40 ile öksürük kaybı) ve hızla ilerleyen GBS’de NIV aspirasyon ve ani obstrüksiyon/arrest riskini artırır (Myastenik krizin erken bulber tutulumsuz evresinden farklı olarak GBS’de NIV önerilmez!).'
      },
      {
        id: 'c',
        label: '20–30–40 kriterlerinin tümü ve >%30 düşüş karşılandığından hemen hızlı seri entübasyon (Süksinilkolin 1,5 mg/kg + Propofol) yapmak',
        isCorrect: false,
        feedback:
          'Entübasyon kararı doğru ama İLAÇ ÖLÜMCÜL! GBS’de ekstrajonksiyonel nikotinik ACh reseptör upregülasyonu nedeniyle Süksinilkolin masif hiperkalemi ve ventriküler fibrilasyon/asistoli yapar; KESİNLİKLE KONTRENDİKEDİR!'
      },
      {
        id: 'd',
        label: 'Hipoksemiyi beklemeden YBÜ’de otonomik labiliteye karşı İBP/vazopresör hazırlığıyla elektif erken entübasyon yapmak; kas gevşetici olarak Süksinilkolin KULLANMADAN Rokuronyum tercih etmek',
        isCorrect: true,
        feedback:
          'Mükemmel! FVC < 20 mL/kg (15), |MIP| < 30 (−22), MEP < 40 (34), >%30 hızlı FVC düşüşü ve bulber tutulum elektif erken entübasyonun kesin endikasyonlarıdır. GBS’de Süksinilkolin kontrendikedir; Rokuronyum güvenle kullanılır.'
      }
    ],
    takeaway:
      'NMD’de 20–30–40 kuralı veya bulber tutulum varsa SpO₂ düşüşünü beklemeyin! GBS’de Süksinilkolin YASAKTIR (hiperkalemi); Myastenia Gravis’te ise non-depolarizanlara aşırı duyarlılık (%10–25 doz + Sugammadeks) vardır.'
  },
  {
    id: 'imv-case-5',
    shortTag: 'V5 · ↑Ppeak vs Pplat',
    title: 'Vaka 5: Ani Yüksek Basınç Alarmı — Ppeak 48 cmH₂O ama Pplat 19 cmH₂O',
    badge: 'Solunum Mekaniği · Rezistif Sorun',
    vignette:
      '65 yaşında erkek hasta postoperatif yoğun bakımda VC-CMV (VT 460 mL, PEEP 6, kare akım 60 L/dk = 1 L/sn) ile izlenirken aniden yüksek basınç alarmı çalıyor: Ppeak 48 cmH₂O (önceki 23 cmH₂O), SpO₂ %90. Yatak başında yapılan 0,5 saniyelik inspiratuvar tutma (Inspiratory Hold) manevrasında Pplat 19 cmH₂O ölçülüyor.',
    vitals: ['Ppeak: 23 → 48 cmH₂O (!)', 'Pplat: 19 cmH₂O (Normal)', 'Ppeak − Pplat: 29 cmH₂O (!)', 'Raw: 29 cmH₂O/L/sn (!)', 'ΔP: 13 cmH₂O'],
    question: 'Bu mekanik profilin anlamı ve öncelikli müdahale sırası nedir?',
    options: [
      {
        id: 'a',
        label: 'Tansiyon pnömotoraks gelişmiştir; hemen 2. İKA’dan iğne torakostomi yapmak',
        isCorrect: false,
        feedback:
          'Yanlış! Tansiyon pnömotoraks bir elastik/kompliyans sorunudur; hem Ppeak hem Pplat birlikte yükselir (ΔP fırlar). Burada Pplat 19 cmH₂O ile tamamen normaldir.'
      },
      {
        id: 'b',
        label: 'Ppeak − Pplat = 29 cmH₂O (> 5) olduğundan saf iletici havayolu / devre DİRENÇ (Raw) artışıdır; ETT ısırılması/kıvrılması, mukus tıkacı aspirasyonu, su dolmuş HME filtresi ve bronkospazmı kontrol etmek',
        isCorrect: true,
        feedback:
          'Doğru! Sabit 1 L/sn kare akımda Raw = (48 − 19) / 1 = 29 cmH₂O/L/sn ile çok yüksektir; alveoler kompliyans (Cstat = 460 / [19 − 6] = 35 mL/cmH₂O) ise korunmuştur. Sorun ETT lümeni, HME filtresi veya bronşlardadır.'
      },
      {
        id: 'c',
        label: 'Ağır ARDS ilerlemesidir; VT’yi 4 mL/kg’a düşürüp hastayı prone çevirmek',
        isCorrect: false,
        feedback:
          'Yanlış! ARDS parankimal kompliyansı düşürerek Pplat ve ΔP’yi yükseltir; saniyeler içinde Pplat sabitken Ppeak fırlaması mukus tıkacı, ETT bükülmesi veya HME tıkanmasıdır.'
      },
      {
        id: 'd',
        label: 'Yüksek basınç alarm üst sınırını 60 cmH₂O’ya yükseltip beklemek',
        isCorrect: false,
        feedback:
          'Kesinlikle yanlış! Tıkalı HME filtresi veya mukus tıkacı tam obstrüksiyona ve hipoksik arreste ilerleyebilir; alarm susturulmaz, nedeni çözülür.'
      }
    ],
    takeaway:
      '0,5 sn Inspiratory Hold yatak başı stetoskopunuzdur: Ppeak ↑ + Pplat normal (fark > 5) = Rezistif sorun (ETT/HME/sekresyon/bronkospazm); Ppeak ↑ + Pplat ↑ (fark ≤ 5) = Kompliyans sorunu (pnömotoraks/ödem/ARDS/sağ ana bronş/oto-PEEP).'
  },
  {
    id: 'imv-case-6',
    shortTag: 'V6 · Kaf Kaçak & WIPO',
    title: 'Vaka 6: 9 Günlük IMV Sonrası SBT Başarılı ama Kaf Kaçak Testi 65 mL (%8)',
    badge: 'ATS/CHEST Liberation · Post-Ekstübasyon',
    vignette:
      '68 yaşında kadın hasta (KOAH + diyastolik KY öykülü, 9 gün önce zor/travmatik entübasyon yapılmış, 8,0 mm ETT mevcut) diürez sonrası 30 dakikalık PS 6 / PEEP 5 SBT denemesini rahat tamamlıyor (RSBI 48, bilinç açık, öksürük güçlü). Ancak kantitatif Kaf Kaçak Testinde (Cuff Leak Test) inspiratuvar VT 480 mL iken kaf söndürüldüğünde ekspiratuvar VT 415 mL (kaçak = 65 mL / %13,5 — mutlak < 110 mL ve ses yok) ölçülüyor.',
    vitals: ['IMV Süresi: 9 gün (Kadın, 8.0 ETT)', 'SBT: Başarılı (RSBI 48)', 'Kaf Kaçağı: 65 mL (< 110 mL!)', 'Komorbidite: KOAH + HFpEF'],
    question: 'ATS/CHEST Liberation ve ERS rehberlerine göre en güvenli ekstübasyon planı hangisidir?',
    options: [
      {
        id: 'a',
        label: 'SBT başarılı olduğu için kaf kaçak testini önemsemeyip hemen ekstübe etmek',
        isCorrect: false,
        feedback:
          'Yanlış! Travmatik entübasyon, >6 gün IMV, kadın cinsiyet ve geniş ETT (8,0 mm) yüksek laringeal ödem risk faktörleridir; kaçak < 110 mL iken doğrudan ekstübasyon ağır post-ekstübasyon stridor ve acil zor reentübasyon riski taşır.'
      },
      {
        id: 'b',
        label: 'Kaf kaçak testi negatif çıktığı için hastaya doğrudan kalıcı cerrahi trakeostomi açmak',
        isCorrect: false,
        feedback:
          'Yanlış! Pozitif laringeal ödem taraması trakeostomi endikasyonu değildir; sistemik kortikosteroid sonrası ödem büyük oranda geriler.'
      },
      {
        id: 'c',
        label: 'Ekstübasyonu erteleyip en az 4–24 saat önce IV sistemik kortikosteroid (örn. Metilprednizolon) başlamak; zor havayolu hazırlığıyla ekstübe ettikten sonra da yüksek risk (68Y + KOAH + KY) nedeniyle profilaktik NIV + HFNO (HIGH-WEAN) köprüsüne almak',
        isCorrect: true,
        feedback:
          'Kusursuz! ATS/CHEST rehberi yüksek riskli ve kaf kaçağı düşük (< 110 mL veya <%10–15) hastada ekstübasyondan ≥ 4 saat önce IV sistemik steroid verilmesini; Thille HIGH-WEAN (JAMA 2019) ise >65 yaş + KOAH/KY olan yüksek riskli hastada ekstübasyon sonrası hemen profilaktik NIV + aralarda HFNO uygulanmasını önerir.'
      },
      {
        id: 'd',
        label: 'Kafı sönük bırakarak hastayı 24 saat izlemek',
        isCorrect: false,
        feedback:
          'Yanlış! Sönük kafla beklemek sekresyon aspirasyonu (VAP) ve hipoventilasyona yol açar; kaf tekrar 20–30 cmH₂O şişirilir ve IV steroid verilir.'
      }
    ],
    takeaway:
      'Başarılı SBT = ventilatörden ayrılmaya hazır (Weaning); başarılı Kaf Kaçak Testi + öksürük + bilinç = tüpten ayrılmaya hazır (Extubation)! İkisi aynı şey değildir.'
  }
];

export const IMV_REFERENCES: string[] = [
  'Acute Respiratory Distress Syndrome Network (ARMA). Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301–1308.',
  'Guérin C, Reignier J, Richard JC, et al; PROSEVA Study Group. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159–2168.',
  'Amato MBP, Meade MO, Slutsky AS, et al. Driving pressure and survival in the acute respiratory distress syndrome. N Engl J Med. 2015;372(8):747–755.',
  'Gattinoni L, Tonetti T, Cressoni M, et al. Ventilator-related causes of lung injury: the mechanical power. Intensive Care Med. 2016;42(10):1567–1575. & Becher T, et al. Simplified equations for mechanical power in PCV. Intensive Care Med. 2019;45:1321–1323.',
  'Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49(7):727–759.',
  'Qadir N, Sahetya SK, Munshi L, et al. An Update on Management of Adult Patients with Acute Respiratory Distress Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2024;209(1):24–36.',
  'Villar J, Ferrando C, Martínez D, et al; DEXA-ARDS Network. Dexamethasone treatment for the acute respiratory distress syndrome: a multicentre, randomised controlled trial. Lancet Respir Med. 2020;8(3):267–276.',
  'Writing Group for the Alveolar Recruitment for Acute Respiratory Distress Syndrome Trial (ART) Investigators. Effect of lung recruitment and titrated PEEP vs low PEEP on mortality in ARDS. JAMA. 2017;318(14):1335–1345.',
  'National Heart, Lung, and Blood Institute PETAL Clinical Trials Network (ROSE Trial). Early neuromuscular blockade in the acute respiratory distress syndrome. N Engl J Med. 2019;380(21):1997–2008.',
  'Combes A, Hajage D, Capellier G, et al; EOLIA Trial Group. Extracorporeal membrane oxygenation for severe acute respiratory distress syndrome. N Engl J Med. 2018;378(21):1965–1975.',
  'Chatburn RL, El-Khatib M, Mireles-Cabodevila E. A taxonomy for mechanical ventilation: 10 fundamental maxims. Respir Care. 2014;59(11):1747–1763.',
  'Thille AW, Rodriguez P, Cabello B, Lellouche F, Brochard L. Patient-ventilator asynchrony during assisted mechanical ventilation. Intensive Care Med. 2006;32(10):1515–1522. & Akoumianaki E, et al. Mechanical ventilation-induced reverse-triggered breaths. Chest. 2013;143(4):927–938.',
  'Girard TD, Kress JP, Fuchs BD, et al (ABC Trial). Efficacy and safety of a paired sedation and ventilator weaning protocol. Lancet. 2008;371:126–134. & Girard TD, Alhazzani W, et al. ATS/CHEST Liberation Clinical Practice Guideline. Am J Respir Crit Care Med. 2017;195(1):120–133.',
  'Subirà C, Hernández G, Vázquez A, et al. Effect of pressure support vs T-piece ventilation strategies during spontaneous breathing trials on successful extubation. JAMA. 2019;321(22):2175–2182. & Thille AW, Gacouin A, Coudroy R, et al (TIP-Ex). Spontaneous-breathing trials with pressure-support ventilation or a T-piece. N Engl J Med. 2022;387(20):1843–1854.',
  'Russotto V, Myatra SN, Laffey JG, et al; INTUBE Study Investigators. Intubation practices and adverse peri-intubation events in critically ill patients from 29 countries. JAMA. 2021;325(12):1164–1172.',
  'Eastwood G, Nichol AD, Hodgson C, et al; TAME Study Investigators. Mild hypercapnia or normocapnia after out-of-hospital cardiac arrest. N Engl J Med. 2023;389(1):45–57.',
  'PROBESE Collaborative Group (JAMA 2019;321:2292–2305) · PROVHILO Investigators (Lancet 2014;384:495–503) · Barrot L, et al (LOCO2 Trial, N Engl J Med 2020;382:999–1008).',
  "Devlin JW, et al. SCCM PADIS Guidelines (Crit Care Med 2018;46:e825–e873) · Tobin MJ, Principles and Practice of Mechanical Ventilation · Gropper MA, Miller's Anesthesia · Marino PL, The ICU Book."
];
