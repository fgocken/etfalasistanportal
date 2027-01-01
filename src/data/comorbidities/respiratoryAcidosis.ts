import { ComorbidityDefinition } from '../../types/comorbidities';

export const respiratoryAcidosis: ComorbidityDefinition = {
  id: 'respiratory-acidosis',
  name: 'Respiratuvar Asidoz (Akut / Kronik Hiperkapni, İntraoperatif EtCO₂ ↑ & Permisif Hiperkapni)',
  englishName: 'Respiratory Acidosis',
  shortCode: 'Resp. Asidoz · Hiperkapni',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['solunum', 'norolojik_noromuskuler', 'kardiyovaskuler'],
  aliases: [
    'Respiratory Acidosis',
    'Respiratuvar Asidoz',
    'Hiperkapni',
    'Hypercapnia',
    'Hiperkarbi',
    'Yüksek EtCO2',
    'CO2 Retansiyonu',
    'CO2 Narkozu',
    'Permisif Hiperkapni',
    'Soda Lime Tükenmesi',
    'İnspiratuvar CO2',
    'Pnömoperitonyum',
    'Post-Hiperkapnik Alkaloz',
    'Hipoventilasyon',
    'KOAH Hiperkapni',
  ],
  tags: [
    {
      label: 'İntraop EtCO₂ ↑: Önce İnsp. CO₂ (Soda Lime/Valv) & Malign Hipertermi Dışla · Sonra MV / Ölü Boşluk!',
      tone: 'rose',
    },
    {
      label: 'Serebral Vazodilatasyon (KİB ↑!) · PVR ↑ (Sağ Kalp!) · ↑K⁺ · Sempatik Deşarj · CO₂ Narkozu (> 70–90)',
      tone: 'amber',
    },
    {
      label: 'Kronik Hiperkapni (KOAH/OHS): PaCO₂’yi Hızla 40’a İndirme → Post-Hiperkapnik Alkaloz, Nöbet & Aritmi!',
      tone: 'indigo',
    },
    {
      label: 'Permisif Hiperkapni (ARDS/Astım: pH ≥ 7,20–7,25): KİBAS & Ağır Pulmoner HT’de KESİN KONTRENDİKE!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ARDSNet · GOLD / ATS · Stoelting’s 8e · Miller’s Anesthesia 9e',
  summary:
    'Alveoler hipoventilasyon veya aşırı CO₂ üretimiyle PaCO₂ > 45 mmHg ve pH < 7,35 gelişen respiratuvar asidoz; ameliyathanede serebral vazodilatasyonla kafa içi basınç (KİB) artışına, pulmoner vazokonstriksiyonla (PVR artışı) sağ kalp yetmezliğine, sempatik aritmilere, hiperkalemiye ve ağır evrede CO₂ narkozuna yol açar. Anestezi güvenliği; intraoperatif ani EtCO₂ yükselişinde Malign Hipertermi ve devre/soda lime arızasının saniyeler içinde dışlanmasına, nörocerrahi ve pulmoner HT’de sıkı normokapniye, kronik hiperkapnik hastada (KOAH/OHS) bazal PaCO₂’nin korunmasına ve ekstübasyon öncesi rezidüel opioid/NMB’nin tam dışlanmasına dayanır.',
  redFlagBanner: {
    title: 'Respiratuvar Asidozda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İntraoperatif ani EtCO₂ yükselişinde 20 saniyelik ayırıcı tanı: Önce kapnogramın taban çizgisine bak — inspiratuvar CO₂ > 0 ise tükenmiş soda lime veya bozuk ekspiratuvar/inspiratuvar valv (rebreathing) vardır! İnspiratuvar CO₂ = 0 iken EtCO₂ hızla tırmanıyorsa ilk olarak Malign Hipertermiyi (rijidite, taşikardi, ısı artışı, asidoz — volatili kes + Dantrolen!) dışla; ardından laparoskopik CO₂ pnömoperitonyumu/subkütan amfizem, hipoventilasyon, bronkospazm, pnömotoraks, turnike açılması veya NaHCO₃ bolusunu değerlendir. 2) KİB artışı ve sağ kalp (PVR) tehlikesi — permisif hiperkapni yasağı: Her +1 mmHg PaCO₂ artışı serebral kan akımını ~%2–4 artırır ve KİB’i hızla fırlatır; ayrıca hiperkapnik asidoz PVR’yi keskin yükseltip sağ ventrikülü çökertir. ARDS ve ağır astımda akciğer koruyucu "permisif hiperkapni" (pH ≥ 7,20–7,25) güvenli olsa da KİBAS/TBI/intrakraniyal kitle ve ağır pulmoner HT / sağ kalp yetmezliğinde KESİNLİKLE kontrendikedir. 3) Kronik hiperkapnide (KOAH / OHS) hızlı normalizasyon yasağı: Kronik respiratuvar asidozda böbrek 3–5 günde HCO₃⁻ tutarak pH’yı kompanse eder (+3,5–4 mEq/L HCO₃⁻ / +10 mmHg PaCO₂); bu hastada ameliyatta PaCO₂’yi hızla 40 mmHg’ye indirmek şiddetli post-hiperkapnik metabolik alkaloz, serebral vazokonstriksiyon, nöbet, aritmi ve ekstübasyonda ventilatörden ayrılamamaya yol açar — hastanın bazal PaCO₂’sini (pH 7,35–7,42) hedefle! 4) CO₂ narkozu, hiperkalemi ve rezidüel blok tuzağı: PaCO₂ > 70–90 mmHg doğrudan SSS depresyonu (CO₂ narkozu — anestezik MAC gereksinimini azaltır!) ve hiperkalemi yapar; postoperatif dönemde opioid aşırı dozu veya rezidüel NMB (TOF < 0,95) sessiz hiperkapnik arreste ilerler (ekstübasyon öncesi kantitatif TOF ≥ 0,95 zorunlu!). 5) Hiperkapnide NaHCO₃ tuzağı: Primer respiratuvar asidozda rutin NaHCO₃ vermek ek CO₂ üreterek hiperkapniyi ve paradoksal BOS asidozunu ağırlaştırır — gerçek tedavi dakika ventilasyonunu (veya devre/hava yolu engelini) düzeltmektir.',
  },
  cockpitHighlights: [
    {
      label: 'Akut vs Kronik Kompansasyon',
      value: '+1 vs +3,5–4 HCO₃⁻ / +10 CO₂',
      detail: 'Akut (+1 mEq/L · pH −0,08) · Kronik (+3,5–4 mEq/L · pH −0,03) · KOAH/OHS’de bazal PaCO₂’yi koru!',
      tone: 'indigo',
    },
    {
      label: 'İntraop EtCO₂ ↑ Triyajı',
      value: 'İnsp. CO₂ > 0 · MH · Laparo',
      detail: 'Taban > 0 = Soda lime / valv! Taban = 0 + hızlı ↑ = MH (Dantrolen!), laparoskopik amfizem, bronkospazm!',
      tone: 'rose',
    },
    {
      label: 'Hedef Organ Tehlikeleri',
      value: 'KİB ↑ · PVR ↑ · ↑K⁺ · Narkoz',
      detail: 'Permisif hiperkapni (pH ≥ 7,20–7,25) yalnız ARDS/astımda · KİBAS & ağır PHT’de KESİN KONTRENDİKE!',
      tone: 'amber',
    },
    {
      label: 'Post-Op & NaHCO₃ Uyarısı',
      value: 'TOF ≥ 0,95 · Rutin NaHCO₃ ✕',
      detail: 'NaHCO₃ ek CO₂ üretip hiperkapniyi ağırlaştırır! Post-op opioid/rezidüel blokta sessiz CO₂ narkozu riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut vs Kronik Böbrek Kompansasyonu & Post-Hiperkapnik Alkaloz: Akut hiperkapnide böbrek henüz devreye giremediğinden tamponlama yalnızca hücresel düzeydedir (+10 mmHg PaCO₂ başına HCO₃⁻ yalnızca +1 mEq/L artar ve pH ~0,08 düşer). Kronik hiperkapnide (KOAH, obezite hipoventilasyon sendromu [OHS], nöromusküler hastalıklar) 3–5 günde böbrek +10 mmHg PaCO₂ başına +3,5–4 mEq/L HCO₃⁻ tutarak pH’yı normale yaklaştırır. Kronik hastada mekanik ventilasyonla PaCO₂ hızla 40 mmHg’ye düşürülürse geride kalan yüksek HCO₃⁻ ağır post-hiperkapnik metabolik alkaloz, nöbet, aritmi ve weaning başarısızlığı yaratır.',
    'Serebral, Kardiyovasküler & Pulmoner Etkiler: CO₂ kan-beyin bariyerini anında geçip BOS pH’sını düşürerek güçlü serebral arteriyoler vazodilatasyon yapar (PaCO₂ 20–80 mmHg aralığında her +1 mmHg artış serebral kan akımını ~%2–4 artırır → KİBAS/TBI hastasında herniasyon!). Pulmoner damar yatağında ise hiperkapnik asidoz şiddetli vazokonstriksiyon (PVR artışı) yaparak sağ ventrikül ardyükünü artırır. Sistemik dolaşımda hafif-orta hiperkapni (PaCO₂ 45–65) sempatik deşarjla taşikardi, hipertansiyon ve katekolamin duyarlı aritmiler (halotan/desfluran etkileşimi!) yaparken, ağır hiperkapni (> 80–90 mmHg) doğrudan miyokard depresyonu ve CO₂ narkozuna ilerler.',
    'İntraoperatif Hiperkapninin İki Temel Kaynağı (Üretim ↑ vs Eliminasyon ↓): Ameliyathanede yükselen EtCO₂ ya artmış CO₂ üretiminden/emiliminden (Malign Hipertermi, laparoskopik CO₂ pnömoperitonyumu veya subkütan/retroperitoneal amfizem, tiroid fırtınası, sepsis/ateş, turnike/aort klempi açılması, IV NaHCO₃) ya da azalmış alveoler eliminasyondan (opioid/anestezik/rezidüel NMB hipoventilasyonu, tükenmiş soda lime, tek yönlü valv arızası, bronkospazm, pnömotoraks, endobronşiyal entübasyon, artmış fizyolojik ölü boşluk) kaynaklanır.',
    'Oksihemoglobin Kayması, Elektrolitler & Oksijen Kaynaklı Hiperkapni: Hiperkapnik asidoz oksihemoglobin eğrisini sağa kaydırarak (Bohr etkisi) dokulara O₂ salınımını kolaylaştırır, ancak H⁺–K⁺ değişimiyle serum K⁺’yı yükseltir (akut hiperkalemik hastada hipoventilasyon ölümcüldür!). Ağır kronik KOAH’ta aşırı yüksek FiO₂ (hedef SpO₂ %88–92 yerine %100) verilmesi V/Q dengesizliği (hipoksik pulmoner vazokonstriksiyon kaybı), Haldane etkisi ve hafif solunum dürtüsü baskılanmasıyla PaCO₂’yi hızla artırır.',
  ],
  severityClassification: {
    title: 'Respiratuvar Asidoz Şiddeti (Akut vs Kronik) ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Kompanse Kronik Hiperkapni (PaCO₂ 46–60 mmHg · pH 7,35–7,42 · ↑ HCO₃⁻)',
        criteria:
          'Stabil KOAH, OHS, kifoskolyoz veya kronik nöromusküler hastalık; bilinç açık, pH kompanse.',
        anestheticImplication:
          'BAZAL PaCO₂’Yİ KORUYARAK İLERLE. Elektif cerrahide bazal AKG kaydedilir; ameliyatta PaCO₂ hızla 40’a çekilmez, SpO₂ %88–92 (KOAH) hedeflenir, rejyonal anestezi ve opioid-koruyucu strateji tercih edilir.',
      },
      {
        stage: 'Evre 2 — Akut Hafif-Orta Hiperkapni (PaCO₂ 46–60 mmHg · pH 7,25–7,34)',
        criteria:
          'Yeni gelişen hipoventilasyon, bronkospazm, laparoskopik CO₂ emilimi, rezidüel opioid/NMB veya devre arızası.',
        anestheticImplication:
          'NEDENİ DERHAL DÜZELT (ELEKTİF PREOP İSE ERTELE). İntraoperatifse devre/soda lime/valv, ETT pozisyonu, bronkospazm, laparoskopi basıncı ve dakika ventilasyonu anında kontrol edilir.',
      },
      {
        stage: 'Evre 3 — Ağır Akut Hiperkapni / CO₂ Narkozu (PaCO₂ > 65–70 mmHg · pH < 7,25)',
        criteria:
          'Somnolans, konfüzyon, asteriksis, koma (CO₂ narkozu), taşikardi/HT veya şok, hiperkalemi, ağır KİB/PVR artışı.',
        anestheticImplication:
          'SOLUNUMSAL ACİL! NIV (KOAH/OHS bilinci açıksa) veya acil endotrakeal entübasyon + kontrollü ventilasyon; elektif cerrahi kesin kontrendikedir.',
      },
      {
        stage: 'Evre 4 — İntraoperatif Hipermetabolik / Mekanik Kriz (MH · Subkütan Amfizem · Tansiyon Pnömotoraks)',
        criteria:
          'Dakika ventilasyonu artırılmasına rağmen durdurulamayan EtCO₂ yükselişi (> 60–80 mmHg), rijidite/ateş (MH), yaygın krepitasyon (amfizem) veya tek taraflı ses kaybı/şok (pnömotoraks).',
        anestheticImplication:
          'ANINDA KRİZ PROTOKOLÜ! MH’de volatili kes + %100 O₂ + Dantrolen; laparoskopik amfizemde pnömoperitonyumu indir; tansiyon pnömotoraksta acil iğne/tüp dekompresyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İntraoperatif EtCO₂ ↑ Algoritması: Önce Kapnogram Tabanı (Rebreathing) & Malign Hipertermi!',
      content:
        'Ameliyathanede EtCO₂ hızla yükseldiğinde 3 saniyede kapnogram taban çizgisini kontrol et: (1) Taban sıfıra inmiyorsa (İnsp. CO₂ > 0) soda lime tükenmiştir veya ekspiratuvar/inspiratuvar valv takılmıştır — taze gaz akımını maksimuma çıkarıp kanisteri/devreyi değiştir! (2) Taban sıfırda iken EtCO₂ hızla yükseliyor ve dakika ventilasyonu artırmaya yanıt vermiyorsa DERHAL Malign Hipertermiyi (taşikardi, masseter/yaygın rijidite, mikst asidoz, hiperkalemi, yükselen ateş) dışla! (3) Ardından laparoskopik insuflasyon basıncı/subkütan amfizem, ETT tıkanıklığı/endobronşiyal kayma, bronkospazm, pnömotoraks ve opioid/NMB hipoventilasyonunu tara.',
    },
    {
      number: 2,
      title: 'Kronik Hiperkapnik Hastada (KOAH / OHS) Bazal PaCO₂’yi Koru — Hızla 40’a İndirme!',
      content:
        'Kronik CO₂ retansiyonu olan KOAH veya OHS hastasında ameliyat öncesi bazal AKG (PaCO₂ ve HCO₃⁻) mutlaka bilinmelidir. İntraoperatif mekanik ventilasyon hastanın bazal PaCO₂’sine ve pH 7,35–7,42 bandına göre ayarlanır; PaCO₂’yi hızla 35–40 mmHg’ye düşürmek şiddetli post-hiperkapnik metabolik alkaloz, nöbet, aritmi ve ekstübasyon sonrası spontan solunum dürtüsünün kaybolmasına yol açar. Ayrıca KOAH’ta postoperatif SpO₂ hedefi %88–92 tutulur (aşırı O₂ ile V/Q ve Haldane kaynaklı hiperkapni önlenir).',
    },
    {
      number: 3,
      title: 'Permisif Hiperkapni Sınırları: ARDS / Ağır Astımda Güvenli, KİBAS & Ağır PHT’de Yasak!',
      content:
        'ARDS (düşük tidal hacim 4–6 mL/kg IBW, plato basıncı ≤ 30 cmH₂O) ve ağır status astmatikus (uzun ekspiryum / oto-PEEP koruması) olgularında pH ≥ 7,20–7,25 korunduğu sürece kontrollü permisif hiperkapni barotravmayı ve mortaliteyi azaltır. Ancak kafa içi basınç artışı (TBI, intrakraniyal tümör/kanama), ağır pulmoner hipertansiyon, sağ ventrikül yetmezliği, ağır hiperkalemi ve gebelikte (fetal asidoz!) permisif hiperkapni kesinlikle kontrendikedir.',
    },
    {
      number: 4,
      title: 'Postoperatif Sessiz CO₂ Narkozunu Önle: Kantitatif TOF ≥ 0,95 & Opioid-Koruyucu Analjezi',
      content:
        'PACU’da gelişen akut respiratuvar asidozun en sık iki nedeni rezidüel nöromusküler blok ve opioid solunum depresyonudur — üstelik nazal kanül O₂ alan hastada SpO₂ %98 görünürken PaCO₂ 80 mmHg’ye tırmanıp sessiz CO₂ narkozu ve arrest yapabilir! Ekstübasyon öncesi kantitatif TOF ≥ 0,95 (Sugammadeks!), rejyonal/multimodal opioid-koruyucu analjezi ve yüksek riskli (OUA/OHS/KOAH) hastada PACU kapnografisi/NIV hazırlığı zorunludur.',
    },
    {
      number: 5,
      title: 'Primer Respiratuvar Asidozda Rutin NaHCO₃ Verme & Laparoskopik Amfizem Yönetimi',
      content:
        'Respiratuvar asidozda sodyum bikarbonat verilmesi H⁺ + HCO₃⁻ → CO₂ + H₂O reaksiyonuyla ek CO₂ yükü oluşturup hiperkapniyi ve BOS asidozunu ağırlaştırır (tedavi bikarbonat değil, alveoler ventilasyonun artırılmasıdır!). Laparoskopik/robotik cerrahide yaygın subkütan amfizem veya pnömomediastinumla EtCO₂ > 55–60 mmHg olursa cerrahtan insuflasyon basıncını düşürmesi (≤ 10–12 mmHg) veya geçici desuflasyon istenir; ekstübasyon öncesi boyun/hava yolu ödemi (kaf kaçak testi!) ve PaCO₂ mutlaka kontrol edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'PaCO₂ & pH Hedefi (Akut vs Kronik)',
      direction: 'down',
      target: 'Akut: PaCO₂ 35–45 (pH 7,35–7,45) · Kronik KOAH/OHS: Bazal PaCO₂ (pH ≥ 7,35)',
      rationale:
        'Akut hiperkapni KİB, PVR ve K⁺’yı artırır; kronik hiperkapnide ise hızlı normalizasyon post-hiperkapnik alkaloz ve nöbet yapar.',
    },
    {
      parameter: 'Permisif Hiperkapni Güvenlik Sınırı (Yalnız ARDS / Astım)',
      direction: 'avoid_swing',
      target: 'pH ≥ 7,20–7,25 · Plato Basıncı ≤ 30 cmH₂O (KİBAS & Ağır PHT’de ✕)',
      rationale:
        'Akciğer koruyucu ventilasyon sırasında aşırı pH düşüşü sağ ventrikülü ve katekolamin yanıtını bozar.',
    },
    {
      parameter: 'İnspiratuvar CO₂ & Devre Güvenliği',
      direction: 'down',
      target: 'İnsp. CO₂ = 0 mmHg (EtCO₂–PaCO₂ Gradiyenti Normalde 2–5 mmHg)',
      rationale:
        'İnsp. CO₂ > 0 tükenmiş soda lime veya valv arızasıdır; açılan EtCO₂–PaCO₂ farkı (> 10 mmHg) artmış ölü boşluğu (KOAH, PE, düşük kalp debisi) gösterir.',
    },
    {
      parameter: 'Post-Op Oksijenasyon & Solunum Derlenmesi',
      direction: 'stable',
      target: 'KOAH/OHS SpO₂ %88–92 · Kantitatif TOF ≥ 0,95 · EtCO₂ İzlemi',
      rationale:
        'Ek oksijen hipoksemiyi maskeleyerek sessiz hiperkapnik CO₂ narkozunu gizleyebilir; tam NMB derlenmesi şarttır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Primer Respiratuvar Asidozda Rutin Sodyum Bikarbonat (NaHCO₃) Uygulaması',
        detail:
          'Alveoler ventilasyon düzeltilmeden verilen NaHCO₃ ek CO₂ üreterek hiperkapniyi ve paradoksal BOS asidozunu ağırlaştırır.',
        alternative: 'Alveoler dakika ventilasyonunu artır, hava yolu/devre engelini gider veya NIV/entübasyon başlat.',
      },
      {
        agent: 'Malign Hipertermi Şüphesinde Volatil Anestezikler & Süksinilkolin',
        detail:
          'Durdurulamayan EtCO₂ yükselişi MH’nin en erken ve duyarlı bulgusudur; volatilin sürdürülmesi hipermetabolik krizi ve hiperkalemik arresti hızlandırır.',
        alternative: 'Volatili derhal kapat, yüksek taze gaz akımı (%100 O₂) + kömür filtresi tak, TIVA’ya geç ve Dantrolen 2,5 mg/kg IV başlat!',
      },
      {
        agent: 'Kronik Hiperkapnik KOAH/OHS Hastasında Aşırı Uzun Etkili Opioidler & Benzodiazepinler',
        detail:
          'Santral solunum dürtüsünü ve hipoksik/hiperkapnik yanıtı baskılayarak postoperatif akut solunum durması ve CO₂ narkozu yapar.',
        alternative: 'Rejyonal/nöroaksiyel anestezi, multimodal opioid-koruyucu analjezi (parasetamol, lokal infiltrasyon, kısa etkili titre ajanlar).',
      },
      {
        agent: 'Ağır Kronik KOAH’ta Kontrolsüz %100 FiO₂ (Post-Op Spontan Solunumda)',
        detail:
          'Hipoksik pulmoner vazokonstriksiyonu bozarak ölü boşluğu artırır ve Haldane etkisiyle PaCO₂’yi hızla yükseltir.',
        alternative: 'Postoperatif dönemde Venturi/titre oksijenle hedef SpO₂ %88–92 koru (ancak akut acil/indüksiyon hipoksisinde oksijenden ASLA kaçınma!).',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Hiperkapnik Asidozda Uzamış Etki & Derlenme Riski)',
        detail:
          'Respiratuvar asidoz non-depolarizan NMB etkisini potansiyalize edip antikolinesteraz (neostigmin) yanıtını bozabilir; en küçük rezidüel blok dahi hipoventilasyonu kısır döngüye sokar.',
        alternative: 'Kantitatif TOF monitörizasyonu ve Sugammadeks ile TOF ≥ 0,95 tam derlenme doğrulaması.',
      },
      {
        agent: 'İnhalasyon Anestezikleri & Katekolaminler (Ağır Hiperkapni Zemininde)',
        detail:
          'Ağır hiperkapni (PaCO₂ > 70–90) CO₂ narkozuyla MAC ihtiyacını düşürürken, orta hiperkapnideki sempatik deşarj katekolamin kaynaklı ventriküler aritmi eşiğini düşürür.',
        alternative: 'Hiperkapniyi düzelt, anestezi derinliğini BIS ile titre et ve sürekli EKG izle.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Nöroaksiyel Anestezi & Multimodal Opioid-Koruyucu Analjezi',
        detail:
          'Kronik hiperkapnik (KOAH/OHS/nöromusküler) hastada genel anestezi, NMB ve sistemik opioid kaynaklı postoperatif solunum yetmezliğini belirgin azaltır.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOF ≥ 0,95) & Post-Op Erken NIV / BiPAP Desteği',
        detail:
          'Rezidüel kürarizasyonu tamamen ortadan kaldırır; KOAH ve OHS’de ekstübasyon sonrası profilaktik/erken NIV hiperkapnik re-entübasyonu önler.',
      },
      {
        agent: 'Nalokson (Opioid Kaynaklı Akut Hiperkapnik Solunum Depresyonunda — Titre 40–80 mcg IV)',
        detail:
          'Ağır opioid hipoventilasyonunda küçük titre dozlarla (40–80 mcg IV) solunumu geri döndürür (yüksek bolus ani şiddetli ağrı, HT ve akciğer ödemi yapabilir; yarı ömrü kısa olduğundan re-sedasyon izlenir!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Bronkodilatörler (SABA/LABA/LAMA) & Ev BiPAP / CPAP Cihazı',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam Et & Cihazı Yanında Getir',
        timing: 'Ameliyat sabahı inhalerler uygulanır; ev BiPAP/CPAP cihazı PACU’ya hazır getirilir',
        rationale:
          'Hava yolu direncini azaltır ve postoperatif akut-kronik hiperkapnik alevlenmeyi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Dekompanse Respiratuvar Asidoz (pH < 7,30 · Akut PaCO₂ > 50–55 mmHg · Bilinç Değişikliği / Solunum Yorgunluğu)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Altta yatan akut solunum yetmezliği, KOAH alevlenmesi, pnömoni, bronkospazm veya nöromusküler kriz stabilize edilip pH ≥ 7,35 sağlanmadan elektif vakaya alınmaz.',
    },
    {
      condition: 'Stabil Kompanse Kronik Hiperkapni (KOAH / OHS · Bazal pH 7,35–7,42 · Yeni Alevlenme Yok)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (Bazal PaCO₂ Koru · Rejyonal / NIV Hazır)',
      detail:
        'Bazal AKG belgelenerek, bronkodilatör optimizasyonu, rejyonal/opioid-koruyucu plan ve postoperatif NIV/YBÜ hazırlığıyla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Akut vs Kronik Ayrımı & Solunum Rezervi: KOAH, OHS, OUA, kifoskolyoz, nöromusküler hastalık (ALS, DMD, MG, GBS), kronik opioid/sedatif kullanımı ve ev BiPAP/O₂ öyküsünü sorgula. Somnolans, asteriksis, paradoksal abdominal solunum ve yardımcı kas kullanımını (yaklaşan solunum yorgunluğu!) değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Bazal AKG & Elektrolitler: Kronik hiperkapnik hastada ameliyat öncesi oda havasında (veya bazal O₂’de) AKG (bazal PaCO₂ ve HCO₃⁻ hedefini belirlemek için!), serum K⁺, Cl⁻, PO₄³⁻, Mg²⁺ ve akciğer grafisi/EKO (sağ kalp / PHT taraması!) değerlendirilir.',
      ],
      optimizationAndConsults: [
        'Preoperatif Solunum Optimizasyonu: Bronkodilatörler, göğüs fizyoterapisi, enfeksiyon tedavisi ve OHS/KOAH’ta ameliyat öncesi NIV/BiPAP uyumu sağlanır; sedatif premedikasyondan (midazolam!) kaçınılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal Tercih & Kısa Etkili Genel Anestezi: Mümkün olan cerrahilerde rejyonal/nöroaksiyel teknik seçilir (ancak yüksek torasik motor bloktan kaçın!). Genel anestezide kısa etkili ajanlar (Desfluran/Sevofluran, Remifentanil), düşük/titre opioid ve Sugammadeks kullanılır.',
      ],
      monitoringAndAccess: [
        'Sürekli Dalga Formlu Kapnografi + AKG Korelasyonu: Kapnogramda hem EtCO₂ değeri hem taban çizgisi (İnsp. CO₂ = 0!) hem de ekspiratuvar plato eğimi (bronkospazm "köpekbalığı yüzgeci") izlenir. KOAH, obezite, laparoskopi veya uzun vakada EtCO₂–PaCO₂ gradiyenti açılabileceğinden arteriyel kateterle AKG PaCO₂ doğrulanır.',
      ],
      airwayManagement: [
        'Preoksijenasyon & Devre Kontrolü: Entübasyon öncesi soda lime ve valvler kontrol edilir; kısa apneli güvenli entübasyon ve ETT pozisyonunun (endobronşiyal kayma ✕) doğrulanması sağlanır.',
      ],
      inductionAndMaintenance: [
        'Nörocerrahi / PHT vs KOAH Ventilasyon Ayarı: KİBAS, TBI ve ağır pulmoner HT’de kesin normokapni (PaCO₂ 35–40 mmHg) korunur; kronik hiperkapnik KOAH/OHS hastasında ise bazal PaCO₂’ye (pH 7,35–7,42) yakın ventilasyon hedeflenerek post-hiperkapnik alkaloz önlenir.',
      ],
      ventilationFluidPosition: [
        'Oto-PEEP & Laparoskopi Yönetimi: Obstrüktif akciğerde uzun ekspiryum (I:E 1:3–1:4) ve düşük frekansla hava hapsi/oto-PEEP önlenir. Laparoskopide EtCO₂ > 50–55 mmHg olursa dakika ventilasyonu artırılır, dirençliyse insuflasyon basıncı düşürülür (≤ 10–12 mmHg) ve subkütan amfizem/pnömotoraks taranır.',
      ],
      emergenceAndExtubation: [
        'Tam Derlenme & Erken NIV: Ekstübasyon öncesi kantitatif TOF ≥ 0,95 (Sugammadeks!), tam uyanıklık, normal kor sıcaklığı, stabil AKG pH/PaCO₂ (laparoskopik boyun amfizeminde kaf kaçak testi!) doğrulanır; yüksek riskli KOAH/OHS hastası doğrudan NIV/BiPAP’a ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU Kapnografi / AKG & YBÜ İzlemi: Oksijen alan hastada SpO₂ normal görünürken sessiz hiperkapni gelişebileceğinden yüksek riskli hastalarda yan-akım EtCO₂, solunum sayısı, bilinç skoru ve gerekirse 1–2. saat AKG izlenir (KOAH’ta hedef SpO₂ %88–92).',
      ],
      analgesiaStrategy: [
        'Opioid-Koruyucu Multimodal Analjezi: Torasik/üst batın cerrahisinde epidural/paravertebral/ESP/TAP blok + parasetamol uygulanır; sistemik opioidler ve gabapentinoid/benzodiazepin kombinasyonları (sinir merkezi depresyonu!) en aza indirilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Hiperkapnik Kötüleşme: PACU sonrası serviste 12–24. saatte opioid birikimi veya atelektaziyle CO₂ narkozu gelişebilir; ev BiPAP/CPAP cihazı ilk gece mutlaka devreye alınır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'respiratory-acidosis-intraop-etco2-ddx',
      title: 'İntraoperatif EtCO₂ Yükselişi (Hiperkapni) 20 Saniyelik Hızlı Ayırıcı Tanısı',
      badge: 'Ameliyathane',
      tone: 'rose',
      items: [
        'ADIM 1 — İnspiratuvar CO₂ > 0 mmHg (Taban Çizgisi Yükselmiş — Rebreathing): Tükenmiş soda lime kanisteri, takılı kalmış ekspiratuvar/inspiratuvar tek yönlü valv, yetersiz taze gaz akımı (Mapleson/Bain devresi) → Taze gaz akımını artır, kanisteri/valvi değiştir!',
        'ADIM 2 — Artmış CO₂ Üretimi / Emilimi (İnsp. CO₂ = 0): Malign Hipertermi (en erken ve en duyarlı bulgu — hızla tırmanan EtCO₂ + taşikardi + rijidite + ısı ↑!), laparoskopik CO₂ pnömoperitonyumu veya subkütan/retroperitoneal amfizem, turnike/aort klemp açılması, IV NaHCO₃ bolusu, tiroid fırtınası, sepsis/ateş/titreme.',
        'ADIM 3 — Azalmış Alveoler Eliminasyon (İnsp. CO₂ = 0): Yetersiz dakika ventilasyonu (opioid/anestezik/rezidüel NMB), bronkospazm (köpekbalığı yüzgeci kapnogram!), ETT kıvrılması/tıkanması/endobronşiyal kayma, pnömotoraks, akut akciğer ödemi, artmış ölü boşluk.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Durdurulamayan EtCO₂ ↑ (MH / Amfizem) & Post-Op CO₂ Narkozu Krizi',
    subtitle:
      'Malign Hipertermi, devre arızası, tansiyon pnömotoraks veya postoperatif akut hiperkapnik solunum durması yönetimi',
    triggers: [
      'Malign Hipertermi (volatil/süksinilkolin sonrası durdurulamayan EtCO₂ tırmanışı)',
      'Tükenmiş soda lime / valv arızası, ağır bronkospazm, tansiyon pnömotoraks veya laparoskopik yaygın CO₂ amfizemi',
      'PACU’da opioid aşırı dozu veya rezidüel NMB (TOF < 0,95) kaynaklı akut CO₂ narkozu',
    ],
    recognition: [
      'İntraoperatif: Hızla > 60–80 mmHg’ye tırmanan EtCO₂, taşikardi, hipertansiyon veya şok, rijidite (MH), yüksek tepe hava yolu basıncı, pH < 7,20 ve yükselen K⁺',
      'Postoperatif (PACU): Derin uykuya meyil/uyandırılamama, bradipne (< 8/dk), sığ solunum, miyozis (opioid) veya zayıf baş kaldırma (rezidüel blok), AKG PaCO₂ > 65–80 mmHg',
    ],
    immediateSteps: [
      '1. İNTRAOPERATİF ANİ EtCO₂ ↑ İSE: Kapnogram tabanına bak (İnsp. CO₂ > 0 → taze gaz akımını maksimuma al + soda lime/valv/devre değiştir veya Ambu’ya geç!). Taban 0 iken EtCO₂ hızla yükseliyorsa ve MH bulgusu (taşikardi, rijidite, mikst asidoz) varsa DERHAL volatili kapat, %100 O₂ hiperventilasyon + aktif kömür filtresi + Dantrolen 2,5 mg/kg IV başlat!',
      '2. MEKANİK / LAPAROSKOPİK NEDENLERİ ÇÖZ: Tepe basıncı yüksekse ETT açıklığı/pozisyonu, bronkospazm (β₂-agonist/derin anestezi) ve tansiyon pnömotoraksı (acil iğne/tüp dekompresyon!) dışla; laparoskopide pnömoperitonyumu indir ve dakika ventilasyonunu artır!',
      '3. POST-OP CO₂ NARKOZUNDA: Hemen %100 O₂ + çene itme/balon-maske ventilasyon başlat! Opioid kaynaklıysa titre Nalokson (40–80 mcg IV, 2–3 dk arayla — re-sedasyonu izle!), rezidüel NMB şüphesinde TOF kontrol edip Sugammadeks uygula; bilinç kapalı veya pH < 7,20 sürüyorsa vakit kaybetmeden re-entübe et (KOAH’ta bilinç açıksa acil NIV)!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mh',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Hipertermi (MH) Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Akut vs kronik hiperkapni ayrımı yapıldı (kronik KOAH/OHS’de bazal AKG PaCO₂ ve HCO₃⁻ kaydedildi)',
    'Ameliyat öncesi soda lime, valvler ve dalga formlu kapnografi (İnsp. CO₂ = 0) doğrulandı',
    'KİBAS/TBI ve ağır pulmoner HT’de permisif hiperkapni yasaklandı; KOAH/OHS’de bazal PaCO₂ korunarak post-hiperkapnik alkaloz önlendi',
    'Opioid-koruyucu multimodal / rejyonal analjezi planlandı ve ekstübasyon öncesi kantitatif TOF ≥ 0,95 (Sugammadeks) sağlandı',
    'İntraoperatif ani EtCO₂ yükselişi için MH (Dantrolen), devre arızası ve laparoskopik amfizem algoritması hazırlandı',
    'Postoperatif dönemde KOAH/OHS için SpO₂ %88–92, PACU kapnografi ve erken NIV/BiPAP desteği organize edildi',
  ],
  contextualLinks: [
    {
      label: 'Yatak Başı AKG Analizi (Akut vs Kronik Respiratuvar Asidoz · Kompansasyon & A–a Gradiyenti)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Respiratuvar Alkaloz (Zıt Ventilasyon Spektrumu · Hiperventilasyon & Serebral İskemi)',
      href: '#arac=comorbidities&sub=respiratory-alkalosis',
      badge: 'Renal',
    },
    {
      label: 'Metabolik Alkaloz (Kronik Hiperkapnide Hızlı Normalizasyon → Post-Hiperkapnik Alkaloz!)',
      href: '#arac=comorbidities&sub=metabolic-alkalosis',
      badge: 'Renal',
    },
    {
      label: 'Malign Hipertermi Kriz Protokolü (İntraoperatif EtCO₂ ↑ En Kritik Nedeni & Dantrolen)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil',
    },
    {
      label: 'KİBAS / İntrakraniyal Basınç Krizi (Hiperkapnik Serebral Vazodilatasyon Tehlikesi)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (Ani Hiperkapni · Tepe Basıncı ↑ · Şok)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'KOAH (Kronik Kompanse Hiperkapni · Oto-PEEP · SpO₂ %88–92 & Erken NIV)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Solunum',
    },
    {
      label: 'Obezite Hipoventilasyon Sendromu — OHS (Kronik Hiperkapni & Post-Op Apne)',
      href: '#arac=comorbidities&sub=obesity-hypoventilation-syndrome',
      badge: 'Solunum',
    },
    {
      label: 'ARDS (Akciğer Koruyucu Ventilasyon & Kontrollü Permisif Hiperkapni Sınırları)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Solunum',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon (Hiperkapnik PVR Artışı & Sağ Ventrikül Çöküşü)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyak',
    },
    {
      label: 'Hiperkalemi (Hiperkapnik Asidozun K⁺’yı Hücre Dışına İtmesi)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Sugammadeks Protokolü (Post-Op Hipoventilasyonu Önlemek İçin TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'ARDSNet (Acute Respiratory Distress Syndrome Network). Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and ARDS. N Engl J Med. 2000;342(18):1301–1308 & Feihl F, Perret C. Permissive hypercapnia: how permissive should we be? Am J Respir Crit Care Med. 1994.',
      type: 'trial',
      note: 'Akciğer koruyucu ventilasyonda permisif hiperkapni sınırları (pH ≥ 7,20–7,25) ve KİBAS/ağır PHT kontrendikasyonları.',
    },
    {
      citation:
        'GOLD (Global Initiative for Chronic Obstructive Lung Disease) 2024 Report & Rochwerg B, et al. ERS/ATS Clinical Practice Guidelines: Noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
      type: 'guideline',
      note: 'Kronik hiperkapnik KOAH’ta SpO₂ %88–92 oksijen titrasyonu, bazal PaCO₂ korunması ve akut/postoperatif erken NIV endikasyonları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Gropper MA, et al. Miller’s Anesthesia (9th Ed.) — Respiratory Monitoring & Acid-Base Balance.',
      type: 'textbook',
      note: 'İntraoperatif EtCO₂ yükselmesi (soda lime/valv, MH, laparoskopi), serebral/PVR etkileri, CO₂ narkozu ve rezidüel NMB/opioid etkileşimleri.',
    },
  ],
};
