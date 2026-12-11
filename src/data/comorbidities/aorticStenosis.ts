import { ComorbidityDefinition } from '../../types/comorbidities';

export const aorticStenosis: ComorbidityDefinition = {
  id: 'aortic-stenosis',
  name: 'Aort Stenozu (Aort Darlığı — AS)',
  englishName: 'Aortic Stenosis (AS) — Perioperative Hemodynamic Management',
  shortCode: 'AS',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'AS',
    'Aort Stenozu',
    'Aort Darlığı',
    'Aortic Stenosis',
    'Ciddi Aort Darlığı',
    'AVA',
    'LFLG',
    'Low-Flow Low-Gradient',
    'TAVI',
    'TAVR',
    'SAVR',
    'Heyde Sendromu',
    'Atrial Kick',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'SVR Yüksek Tut!', tone: 'rose' },
    { label: 'Sinüs Ritmi · HR 60–75', tone: 'sky' },
    { label: 'Tek-Doz Spinal KAÇIN', tone: 'amber' },
    { label: 'Semptomatikse Önce TAVİ/SAVR', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC 2024 · ESC/ESAIC 2022 · ESC/EACTS Kapak Kılavuzu',
  summary:
    'Aort stenozu, sol ventrikül çıkış yolunda sabit mekanik obstrüksiyon ve konsantrik sol ventrikül hipertrofisi (LVH) oluşturur. Anestezinin temeli; sabit atım hacmi nedeniyle ani sistemik vazodilatasyonun (SVR düşüşü), taşikardinin ve atriyal fibrilasyonun (atriyal doluş katkısının kaybı) tetiklediği geri döndürülmesi son derece güç hipotansiyon–iskemi–kardiyak arrest sarmalını saniyeler içinde önlemektir.',
  redFlagBanner: {
    title: 'ÖLÜMCÜL KISIR DÖNGÜ — ASLA YAPMA',
    message:
      '1) Ciddi AS’de SVR’nin aniden düşmesine (hızlı propofol bolusu, tek-doz spinal anestezi, kontrolsüz vazodilatör) ASLA izin verme — düşen diyastolik basınç hipertrofik miyokardı saniyeler içinde iskemiye sokar, kontraktilite düşer ve kardiyak arrestte dış göğüs kompresyonu (CPR) dar kapaktan yeterli debi üretemez! 2) Yeni başlayan hızlı AF/SVT’de hemodinami bozulursa ilaçla oyalanma — DERHAL senkronize kardiyoversiyon yap!',
  },
  cockpitHighlights: [
    {
      label: 'SVR & Kan Basıncı',
      value: 'SVR YÜKSEK · OAB ≥ 70–75',
      detail: 'Hipotansiyonda 1. basamak saf α₁-agonist (Fenilefrin) veya Noradrenalin — Efedrin taşikardi yapar!',
      tone: 'rose',
    },
    {
      label: 'Kalp Hızı & Ritim',
      value: '60–75 atım/dk · SİNÜS ŞART',
      detail: 'Sert LV doluşunun %30–40’ı atriyal kasılmaya bağlıdır; taşikardi ve ağır bradikardi (<50) ikisi de zararlı',
      tone: 'sky',
    },
    {
      label: 'Anestezi Tekniği',
      value: 'Tek-Doz Spinalden KAÇIN',
      detail: 'Genel anestezi (Etomidat/opioid) veya seçilmiş vakada PNB / yavaş titre epidural; pre-indüksiyon arter şart',
      tone: 'amber',
    },
    {
      label: 'Cerrahi Erteleme',
      value: 'Semptomatik Ciddi AS → ERTELE',
      detail: 'SAD triadı (Senkop, Anjina, Dispne) + elektif majör cerrahide önce Kalp Takımı / TAVİ-SAVR değerlendirilir',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Sabit Çıkış Yolu Obstrüksiyonu & Hipotansiyon–İskemi Sarmalı (Death Spiral): Daralmış kapak (AVA ≤ 1,0 cm²) nedeniyle sol ventrikül atım hacmi görece sabittir. Sistemik vasküler direnç (SVR) düştüğünde kalp debisini artırarak tansiyonu kompanse edemez; aort diyastolik basıncı düşer, yüksek LVEDP + kalın LV duvarı nedeniyle subendokardiyal koroner perfüzyon anında kesilir (anjina koroner arterler tamamen normal olsa bile gelişir!), iskemi kontraktiliteyi daha da düşürür ve hızla kardiyak arreste gider.',
    'Konsantrik LVH & Atriyal Katkı (Atrial Kick) Bağımlılığı: Kronik basınç yüküne yanıt olarak gelişen kalın, kompliyansı düşük sol ventrikülün diyastolik doluşunun %30–40’ı geç diyastolik atriyal sistole bağlıdır. Sinüs ritminin kaybı (AF) atım hacmini aniden çökertir ve akut pulmoner ödeme yol açar.',
    'Düşük Akımlı Düşük Gradyentli (LFLG) Ciddi AS Tuzağı: Transvalvüler gradyent akıma bağımlıdır. Düşük LVEF (< %50, klasik LFLG) veya küçük sert sol ventrikül (LVEF ≥ %50, SVi ≤ 35 mL/m², paradoksal LFLG — yaşlıda kardiyak amiloidoz eşlik edebilir) varlığında ortalama gradyent < 40 mmHg görünse bile AVA ≤ 1,0 cm² ile gerçek ciddi AS olabilir; “gradyent düşük, hafifmiş” yanılgısına düşülmemelidir!',
    'Heyde Sendromu (Edinilmiş Tip 2A von Willebrand Sendromu): Ciddi daralmış aort kapağından yüksek hızla geçen kanın oluşturduğu makaslama (shear) stresi yüksek molekül ağırlıklı vWF multimerlerini parçalar; GİS anjiyodisplazi kanaması ve perioperatif mukozal kanama eğilimi görülebilir.',
  ],
  severityClassification: {
    title: 'Ekokardiyografik Aort Stenozu Şiddet Sınıflaması (ACC/AHA · ESC/EACTS)',
    rows: [
      {
        stage: 'Hafif AS',
        criteria: 'AVA > 1,5 cm² · Ort. Gradyent < 20 mmHg · Vmax < 3,0 m/s',
        anestheticImplication: 'Genellikle normal perioperatif risk; standart anestezi yönetimi yeterlidir.',
      },
      {
        stage: 'Orta AS',
        criteria: 'AVA 1,0 – 1,5 cm² · Ort. Gradyent 20 – 39 mmHg · Vmax 3,0 – 3,9 m/s',
        anestheticImplication: 'Elektif cerrahi ertelenmez; ancak taşikardi ve derin hipotansiyondan kaçınan dikkatli hemodinamik yönetim gerekir.',
      },
      {
        stage: 'Ciddi (Şiddetli) Yüksek Gradyentli AS',
        criteria: 'AVA ≤ 1,0 cm² (AVAi ≤ 0,6 cm²/m²) · Ort. Gradyent ≥ 40 mmHg · Vmax ≥ 4,0 m/s · DVI ≤ 0,25',
        anestheticImplication: 'Yüksek perioperatif risk! Semptomatikse elektif cerrahi öncesi TAVİ/SAVR değerlendirilir; çok ciddi AS (Vmax ≥ 5,0 m/s veya ort. gradyent ≥ 60 mmHg) en yüksek risk grubudur.',
      },
      {
        stage: 'Düşük Akımlı Düşük Gradyentli (LFLG) Ciddi AS',
        criteria: 'AVA ≤ 1,0 cm² · SVi ≤ 35 mL/m² · Ort. Gradyent < 40 mmHg (Klasik EF < %50 / Paradoksal EF ≥ %50)',
        anestheticImplication: 'Gradyentin düşük olması yanıltıcıdır; prognozu yüksek gradyentli ciddi AS kadar (hatta daha) ağırdır — tam ciddi AS protokolüyle yönetilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Full, Slow, Tight & Sinus”: Dolu Ön Yük, Yavaş-Normal Hız, Yüksek SVR, Mutlak Sinüs Ritmi',
      content:
        'Aort stenozunun dört altın hemodinamik ilkesi: Ön yükü övolemik/hafif dolu tut, kalp hızını 60–75 atım/dk bandında koru (ne taşikardi ne ağır bradikardi!), SVR’yi ve OAB’yi (≥ 70–75 mmHg) asla düşürme, sinüs ritmini her ne pahasına olursa olsun koru.',
    },
    {
      number: 2,
      title: 'Ciddi AS’de Pre-indüksiyon İnvaziv Arteriyel Kateter + Göğüste Hazır Defibrilatör Pedleri',
      content:
        'İndüksiyondaki tek bir tansiyon düşüşünü NIBP geç yakalar; atımdan atıma (beat-to-beat) arteriyel basınç takibi ve indüksiyondan önce yapıştırılmış eksternal defibrilatör/kardiyoversiyon pedleri ciddi AS’de standart güvenlik kalkanıdır.',
    },
    {
      number: 3,
      title: 'Hipotansiyonda İlk Tercih Saf α₁-Agonist (Fenilefrin) veya Noradrenalin’dir; Efedrinden Kaçın',
      content:
        'Fenilefrin (50–100 mcg bolus veya infüzyon) ve Noradrenalin, SVR’yi ve aort diyastolik koroner perfüzyon basıncını hızla geri kazandırırken taşikardi yapmaz (Fenilefrin ek olarak refleks bradikardi avantajı sağlar). Efedrin β₁ etkisiyle taşikardi ve miyokard iskemisini kötüleştirebilir.',
    },
    {
      number: 4,
      title: 'Tek-Doz Spinal Anesteziden Kaçın; Rejyonal Gerekiyorsa PNB veya Yavaş Titre Epidural Seç',
      content:
        'Standart tek-doz spinal anestezi ani ve öngörülemez sempatik blokajla SVR’yi çökerttiği için ciddi AS’de yüksek mortalite riski taşır. Ekstremite cerrahisinde (örn. yaşlı kalça kırığı) periferik sinir blokları (fasya iliaka/PENG/brakiyal pleksus) mükemmel, hemodinamik olarak en güvenli alternatiftir; nöraksiyel şartsa arteriyel hat + profilaktik vazopressör altında yavaş titre epidural/CSE düşünülebilir.',
    },
    {
      number: 5,
      title: 'Semptomatik Ciddi AS’de Elektif Majör Cerrahiyi Ertele ve Kalp Takımı (TAVİ/SAVR) ile Planla',
      content:
        'Senkop, Anjina veya Dispne/KKY (SAD triadı — tedavi edilmezse ortanca sağkalım 2–5 yıl!) bulunan ciddi AS hastasında elektif orta-yüksek riskli non-kardiyak cerrahi öncesi kapak girişimi (TAVİ veya SAVR) önerilir (AHA/ACC 2024 · ESC 2022). Asemptomatik + LVEF ≥ %50 hastada düşük-orta riskli cerrahi yakın monitörizasyonla yapılabilir.',
    },
    {
      number: 6,
      title: 'Yeni Başlayan Hızlı AF / SVT’de Hemodinami Bozulursa Derhal Senkronize Kardiyoversiyon Yap',
      content:
        'Atriyal katkının ani kaybı ciddi AS’de dakikalar içinde kardiyojenik şok ve pulmoner ödem oluşturur; hemodinamik bozulmada antiaritmik yanıtını beklemeden derhal senkronize DC kardiyoversiyon uygulanmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik Vasküler Direnç (SVR) & OAB',
      direction: 'up',
      target: 'SVR Yüksek/Korunmuş · OAB ≥ 70–75 mmHg (bazalin altında kalma!)',
      rationale:
        'Sabit atım hacmi nedeniyle SVR düşüşü doğrudan koroner perfüzyon çöküşüne ve geri döndürülmesi zor iskemi–arrest sarmalına yol açar.',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'stable',
      target: '60 – 75 atım/dk (Ne > 90 taşikardi, ne < 50 bradikardi!)',
      rationale:
        'Taşikardi diyastolik doluş ve koroner perfüzyonu bozar; ciddi bradikardi ise sabit atım hacmi nedeniyle kalp debisini (CO = HR × SV) düşürür.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'SİNÜS RİTMİ ŞART (Atrial Kick = LV doluşunun %30–40’ı)',
      rationale:
        'AF, nodal ritim veya kavşak ritmi diyastolik doluşu keskin biçimde azaltır; hemodinamik bozulmada acil senkronize kardiyoversiyon gerekir.',
    },
    {
      parameter: 'Ön Yük (Preload / Volüm)',
      direction: 'up',
      target: 'Övolemi / Yüksek-Normal (Hipovolemiden kesinlikle kaçın!)',
      rationale:
        'Kompliyansı azalmış hipertrofik LV yeterli doluş için yüksek ön yük gerektirir; ancak aşırı sıvı yükü hızla pulmoner konjesyona dönebilir.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'stable',
      target: 'Korunmalı (Negatif inotroplardan kaçın)',
      rationale:
        'Derin volatil anestezi, yüksek doz propofol veya yüksek doz β-bloker LV sistolik performansını çökertir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler (Eşlik eden KAH / hız kontrolü için kullanılıyorsa)',
        action: 'continue',
        actionLabel: 'KRONİKSE DEVAM ET (DİKKATLE)',
        timing: 'Ameliyat sabahı devam; ancak ileri bradikardi veya dekompanse KKY’de Kardiyoloji ile değerlendir',
        rationale: 'Ani kesme rebound taşikardi ve iskemi yapar; ancak cerrahi günü yeni β-bloker asla başlanmaz.',
      },
      {
        drugClass: 'ACEi / ARB & Diüretikler (Eşlik eden HT / KKY için)',
        action: 'hold',
        actionLabel: 'AMELİYAT SABAHI ARA VERMEYİ DÜŞÜN',
        timing: 'Ciddi AS’de indüksiyon hipotansiyonu ve hipovolemi fatal olabileceğinden sabah diüretik ve ACEi/ARB’ye ara vermek genellikle daha güvenlidir (dekompanse KKY hariç)',
        rationale: 'Ciddi AS’de SVR ve ön yükün korunması birinci önceliktir.',
      },
      {
        drugClass: 'Statinler & Aspirin (KAH/stent eşlik ediyorsa)',
        action: 'continue',
        actionLabel: 'DEVAM ET',
        timing: 'Ameliyat sabahı sürdür (stent varsa Aspirin kesilmez)',
        rationale: 'Ciddi AS hastalarının önemli bir bölümünde eşlik eden koroner arter hastalığı bulunur.',
      },
    ],
    avoid: [
      {
        agent: 'Tek-Doz Standart Spinal Anestezi (Yüksek Sempatik Blok)',
        detail:
          'Ani, öngörülemez ve kontrolü güç SVR + ön yük düşüşüne yol açarak ciddi AS’de derin hipotansiyon ve kardiyak arreste neden olabilir.',
        alternative: 'Periferik sinir bloğu, genel anestezi (Etomidat/opioid bazlı) veya çok deneyimli ellerde yavaş titre epidural/CSA.',
      },
      {
        agent: 'Hızlı Tam Doz Propofol İndüksiyonu & Saf Vazodilatörler (Nitroprussid, Hidralazin, Nikardipin bolusu)',
        detail: 'Ani sistemik vazodilatasyon koroner perfüzyon basıncını çökertir.',
        alternative: 'İndüksiyonda Etomidat (0,2–0,3 mg/kg) + yüksek doz opioid (Fentanil/Sufentanil) veya profilaktik vazopressör altında çok yavaş titre Propofol.',
      },
      {
        agent: 'Efedrin, Ketamin, Pankuronyum, Atropin (rutin) ve Taşikardi Yapan Ajanlar',
        detail:
          'Taşikardi diyastolik doluş süresini kısaltır ve kalın LV duvarında hızla subendokardiyal iskemi oluşturur.',
        alternative: 'Hipotansiyonda Fenilefrin / Noradrenalin; NMB için Roküronyum / Veküronyum / Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Yüksek MAC Sevofluran / Desfluran)',
        detail:
          'Doz bağımlı miyokard depresyonu, vazodilatasyon ve (özellikle yüksek dozda) kavşak ritmi/sinüs kaybı yapabilir; düşük-orta MAC + opioid dengeli anestezi tercih edilmelidir.',
      },
      {
        agent: 'Yüksek PEEP & Yüksek İntratorasik Basınç (Pnömoperitonyum / Ters Trendelenburg)',
        detail:
          'Venöz dönüşü (ön yükü) azaltarak sabit çıkış obstrüksiyonu olan kalpte kalp debisini keskin düşürür; kademeli pnömoperitonyum (düşük basınç 8–10 mmHg) ve dikkatli volüm desteği gerekir.',
      },
      {
        agent: 'Aşırı / Kontrolsüz Sıvı Yüklemesi',
        detail:
          'Ön yük gerekli olsa da sert, diyastolik disfonksiyonlu LV’de aşırı kristaloid hızla yüksek LVEDP ve akut pulmoner ödem yapar — dinamik monitörizasyon veya TEE/POCUS ile titre et.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon: Etomidat (0,2–0,3 mg/kg) + Fentanil/Sufentanil + Roküronyum/Sisatrakuryum (veya profilaktik Fenilefrin/Noradrenalin altında yavaş titre Propofol)',
        detail: 'SVR’yi, kontraktiliteyi ve kalp hızını en stabil tutan indüksiyon kombinasyonudur.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Fenilefrin (50–100 mcg bolus / 0,5–2 mcg/kg/dk infüzyon) veya Noradrenalin (0,02–0,1 mcg/kg/dk)',
        detail: 'Saf/baskın α₁ vazokonstriksiyonu ile aort diyastolik basıncını ve koroner akımı kalp hızını yükseltmeden hızla düzeltir.',
      },
      {
        agent: 'Ekstremite Cerrahisinde Analjezi/Anestezi: Periferik Sinir Blokları (PNB)',
        detail: 'Sempatektomi yapmadan mükemmel anestezi ve post-op analjezi sağlar (örn. kalça kırığında fasya iliaka / PENG bloğu).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Ciddi AS (Senkop, Anjina, Dispne/KKY) — Elektif Orta/Yüksek Riskli Cerrahi',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ÖNCE TAVİ / SAVR DEĞERLENDİR',
      detail:
        'AHA/ACC 2024 & ESC 2022: Semptomatik ciddi AS’de elektif majör non-kardiyak cerrahi ertelenmeli ve Kalp Takımı (Heart Team) tarafından cerrahi öncesi aort kapak replasmanı (TAVİ veya SAVR) planlanmalıdır.',
    },
    {
      condition: 'Asemptomatik Ciddi AS + Normal LVEF (≥ %50) — Düşük/Orta Riskli Cerrahi',
      decision: 'proceed',
      decisionLabel: 'YAKIN MONİTÖRİZASYONLA İLERLENEBİLİR',
      detail:
        'AHA/ACC 2024 & ESC 2022: Gerçekten asemptomatik, LVEF ≥ %50 hastalarda düşük-orta riskli cerrahi sıkı invaziv hemodinamik takip ve deneyimli ekip ile güvenle yapılabilir; yüksek riskli elektif cerrahide AVR adayıysa önce kapak girişimi tartışılır.',
    },
    {
      condition: 'Acil / Zaman-Duyarlı Cerrahi (örn. Kalça Kırığı, Akut Batın, Obstrüktif Malignite) + Ciddi AS',
      decision: 'individualize',
      decisionLabel: 'KALP TAKIMI · SIKİ İNVAZİV TAKİPLE VEYA KÖPRÜ BAV/TAVİ',
      detail:
        'Kalça kırığı gibi >48 saat gecikmenin mortaliteyi artırdığı acil durumlarda çoğu hasta pre-indüksiyon arteriyel hat, vazopressör infüzyonu ve YBÜ hazırlığıyla doğrudan ameliyata alınır; seçilmiş unstabil vakada köprü Balon Aortik Valvüloplasti (BAV) veya hızlı TAVİ tartışılır.',
    },
    {
      condition: 'Son 12 Ay İçinde EKO Yokluğu veya Yeni Başlayan Semptom / Üfürüm',
      decision: 'defer',
      decisionLabel: 'ÖNCE TTE YAP (ELEKTİF)',
      detail:
        'AHA/ACC 2024: Bilinen veya şüphelenilen orta-ciddi AS’de son 12 ay içinde kaliteli TTE yoksa elektif cerrahi öncesi TTE yapılmalıdır; son 12 ayda yapılmış ve klinik stabilse tekrar gerekmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Klasik SAD Triadı mutlaka sorgulanmalıdır: Efor Anjinası, Senkop/Presenkop, Efor Dispnesi/Ortopne (kalp yetersizliği). Hareketsiz/yaşlı hastalar semptomlarını kısıtlı aktivite nedeniyle gizleyebilir!',
        'Fizik muayenede sağ 2. interkostal aralıkta karotislere yayılan kreşendo-dekreşendo sistolik üfürüm, zayıflamış/kaybolmuş A₂ ve yavaş yükselen zayıf nabız (pulsus parvus et tardus) araştırılır.',
        'Heyde sendromu açısından GİS kanama/anemi öyküsü ve eşlik eden KAH, KBH, mitral yetersizlik veya pulmoner HT varlığı not edilmelidir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE — son 12 ay içinde): AVA, AVAi, ortalama/pik gradyent, Vmax, LVEF, LVH derecesi, SVi (LFLG ayrımı!), eşlik eden MR/AR ve PAB.',
        '12-Derivasyonlu EKG: LVH + strain paterni (ST-T değişiklikleri bazal referans için şart!), iletim blokları (kalsifikasyon His demetine uzanabilir → AV blok/LBBB) ve sinüs vs AF ritmi.',
        'Hemogram (anemi miyokard O₂ sunumunu düşürür + Heyde kanaması taraması), Kreatinin/eGFR, Elektrolitler (K⁺/Mg²⁺ — aritmi önleme) ve BNP/NT-proBNP.',
      ],
      optimizationAndConsults: [
        'Semptomatik ciddi AS veya yüksek riskli cerrahide Kardiyoloji + KVC (Kalp Takımı) konsültasyonu ve post-op YBÜ/HDU yatağı planlaması şarttır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid bazlı dengeli indüksiyon, düşük-orta MAC Sevofluran veya dikkatli TIVA; pre-indüksiyon profilaktik düşük doz Fenilefrin/Noradrenalin infüzyonu indüksiyon çöküşünü önler.',
        'Rejyonal Anestezi: Ekstremite vakalarında Periferik Sinir Blokları (PNB) altın standarttır. Tek-doz standart spinal anesteziden kaçının; nöraksiyel gerekirse arteriyel monitörizasyon altında yavaş titre epidural veya sürekli spinal (CSA) seçilebilir.',
      ],
      monitoringAndAccess: [
        'Pre-indüksiyon İnvaziv Arteriyel Hat (ciddi AS’de zorunlu!) + 5-Derivasyonlu EKG (DII + V5 ST izlemi) + Göğüste Yapışık Defibrilatör/Kardiyoversiyon Pedleri.',
        'İki geniş çaplı IV erişim; majör sıvı şifti, kanama veya LVEF < %40 varlığında Santral Venöz Kateter (vazopressör için güvenli hat) ve kurtarıcı/rehber Transözofageal Ekokardiyografi (TEE) son derece değerlidir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Fenilefrin (50–100 mcg/mL enjektör + infüzyon) ve Noradrenalin pompası hazır/bağlı olmalıdır.',
        'İndüksiyon hipotansiyonu gelişmeden önce önleyici düşük doz Fenilefrin/Noradrenalin desteği başla; laringoskopi taşikardisini opioid (Fentanil/Sufentanil/Remifentanil) ile yumuşakça baskıla.',
        'OAB ≥ 70–75 mmHg, HR 60–75 atım/dk, sinüs ritmi, normokapni, normotermi ve Hb ≥ 8–9 g/dL (hipertrofik LV iskemi hassasiyeti nedeniyle anemiye düşük tolerans!) hedeflenir.',
      ],
      ventilationFluidPosition: [
        'Pozisyon değişiklikleri (ters Trendelenburg, oturur, lateral) ve CO₂ pnömoperitonyumu yavaş ve kademeli yapılmalıdır; ani venöz dönüş azalması şiddetli hipotansiyon tetikler.',
        'Yüksek PEEP’ten kaçın; yeterli oksijenasyonu sağlarken intratorasik basıncı makul tut.',
      ],
      emergenceAndExtubation: [
        'Uyandırmada taşikardi, ağrı, hipoksi ve titreme miyokard O₂ tüketimini hızla artırır; etkin multimodal/rejyonal analjezi, aktif ısıtma ve yumuşak ekstübasyon sağlanmalıdır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi AS hastaları majör/orta riskli cerrahi sonrası en az 24–48 saat YBÜ veya telemetrili HDU’da izlenmelidir (sıvı şiftleri, post-op AF ve sessiz MINS riski 24–72 saatte zirve yapar!).',
        'Post-op seri hs-cTn (24. ve 48. saat) ile sessiz miyokard hasarı (MINS) taranmalıdır.',
      ],
      analgesiaStrategy: [
        'Rejyonal bloklar/kateterler ve parasetamol + titre opioid ile sempatik taşikardiyi önle; yaşlı/KBH/Heyde kanama riskli hastada NSAİİ’lerden kaçın.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif yeni başlayan atriyal fibrilasyon hızla tanınıp ritim/hız kontrolü sağlanmalıdır (hemodinamik bozulmada acil kardiyoversiyon; stabilse Amiodaron).',
        'Taburculuk öncesi henüz kapak müdahalesi görmemiş ciddi AS hastaları mutlaka Kardiyoloji/Kalp Takımı takibine yönlendirilmelidir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'as-cpr-and-evidence',
      title: 'Ciddi Aort Stenozunda CPR Kısıtlılığı & Güncel Perioperatif Risk Kanıtları',
      badge: 'Kritik Klinik Not',
      tone: 'rose',
      items: [
        'Neden “Önleme” Tedaviden Hayatidir? (CPR Fizyolojisi): Ciddi AS’de kardiyak arrest geliştiğinde dış göğüs kompresyonlarıyla daralmış (≤ 1 cm²) ve kalsifiye aort kapağından yeterli ileri kan akımı ve koroner perfüzyon basıncı oluşturmak son derece zordur; ROSC şansı düşüktür. Bu nedenle ciddi AS’de en kritik kural, OAB < 65–70 mmHg’ye veya hızlı AF’ye hiç düşmeden proaktif müdahale etmektir.',
        'Çağdaş Perioperatif Mortalite Kanıtı (Tashiro et al., JACC 2014 & Agarwal et al.): Tarihsel serilerde %10+ bildirilen 30 günlük mortalite, modern invaziv monitörizasyon ve anestezi yönetimiyle asemptomatik ciddi AS hastalarında dramatik biçimde azalmıştır; ancak semptomatik ciddi AS, yüksek riskli/acil cerrahi, eşlik eden MR ve KAH varlığında postoperatif kalp yetersizliği ve MACE riski hâlâ belirgin yüksektir.',
        'Kalça Kırığı Özel Senaryosu: Ciddi AS’li yaşlı kalça kırığı hastasında > 48 saat cerrahi gecikme 1 yıllık mortaliteyi artırır; güncel kılavuzlar (AHA/ACC 2024 · ESC 2022) bu acil vakalarda gereksiz erteleme yerine pre-indüksiyon arteriyel hat, PNB/hemodinamik kontrollü anestezi ve yakın post-op izlemle zamanında fiksasyonu destekler.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ciddi Aort Stenozunda Akut Hipotansiyon–İskemi Sarmalı & Yeni Başlayan Hızlı AF',
    subtitle: 'OAB < 65 mmHg, yeni ST depresyonu/elevasyonu veya ani AF/SVT ile hemodinamik çöküş',
    triggers: [
      'İndüksiyon ajanlarıyla ani vazodilatasyon (Propofol) veya tek-doz spinal sempatik blokajı',
      'Yeni başlayan atriyal fibrilasyon / SVT (atriyal doluş katkısının ani kaybı)',
      'Akut kanama / hipovolemi, pnömoperitonyum veya pozisyon değişikliği',
      'Ağrı / yüzeyel anesteziye bağlı taşikardi → subendokardiyal iskemi',
    ],
    recognition: [
      'Arteriyel basınçta hızlı düşüş (OAB < 65–70 mmHg), nabız basıncında daralma, EtCO₂’de ani düşüş (düşük kardiyak debi!).',
      'EKG’de yeni ST depresyonu (V5/DII), yeni P dalgası kaybı (AF/nodal ritim) veya ventriküler ektopi.',
    ],
    immediateSteps: [
      '1. ANESTEZİYİ HAFİFLET & %100 O₂ VER: Volatil/propofol infüzyonunu derhal azalt, cerrahı uyar (pnömoperitonyumu indir/kanamayı kontrol et) ve trendelenburg/bacak elevasyonu ile venöz dönüşü destekle.',
      '2. SVR’Yİ SANİYELER İÇİNDE GERİ KAZAN: Fenilefrin 100–200 mcg IV bolus (tekrarla) veya Noradrenalin push-dose / yüksek akım infüzyonu ile OAB ≥ 75 mmHg ve diyastolik koroner perfüzyonu derhal sağla! Efedrin veya vazodilatör VERME.',
      '3. RİTMİ ANINDA DÜZELT (AF / SVT): Yeni hızlı AF/SVT + hipotansiyon varsa ilaç beklemeden DERHAL göğüsteki hazır pedlerle senkronize kardiyoversiyon (100–200 J bifazik) uygula! Stabilse IV Amiodaron (150 mg 10 dk’da) yükle.',
      '4. ŞİDDETLİ BRADİKARDİ (< 45–50/dk) VARSA: Atropin/Glikopirolat’ı küçük titre dozlarda (aşırı taşikardiden kaçınarak!) ver veya transkutanöz/transvenöz pacing başlat.',
      '5. KONTROLLÜ VOLÜM & TEE DEĞERLENDİRMESİ: Hipovolemi varsa 250 mL kristalloid bolusları ver; dirençli şokta acil TEE/POCUS ile LV doluluğu, sistolik fonksiyon ve iskemi/RWMA doğrula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Son 12 ay içi TTE görüldü (AVA, ort. gradyent, Vmax, LVEF, SVi — LFLG tuzağı kontrol edildi).',
    'SAD semptom triadı (Senkop, Anjina, Dispne) sorgulandı; semptomatik elektif vakada Kalp Takımı onayı alındı.',
    'Tek-doz spinal plandan çıkarıldı; PNB veya Etomidat/opioid + profilaktik vazopressör planı kuruldu.',
    'Pre-indüksiyon arteriyel hat, 5-derivasyonlu EKG (DII+V5) ve göğüse yapışık defibrilatör pedleri hazır.',
    'Fenilefrin (bolus + infüzyon) ve Noradrenalin pompası indüksiyondan önce hatta bağlandı.',
    'Post-op 24–48 saat YBÜ/HDU yatağı ve seri hs-cTn (MINS) izlemi ayarlandı.',
  ],
  contextualLinks: [
    { label: 'TAVİ / TAVR Anestezi Prosedürü', href: '#arac=procedures&sub=transcatheter-aortic-valve-implantation', badge: 'Prosedür' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'İntraoperatif MI / AKS Krizi', href: '#arac=emergencies&sub=intraop-mi', badge: 'Acil' },
    { label: 'Pre-op Erteleme Karar Matrisi', href: '#arac=preop&sub=cancellation-matrix', badge: 'Pre-op' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'Ciddi AS risk modifiye edici sınıflaması, 12 aylık TTE kuralı, semptomatik AS’de cerrahi öncesi AVR/TAVR değerlendirmesi ve asemptomatik AS yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Ciddi AS’de cerrahi risk ve semptom durumuna göre TAVİ/SAVR, BAV ve acil cerrahi karar algoritması.',
    },
    {
      type: 'guideline',
      citation:
        'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease (ve 2021/2025 ESC/EACTS Valvular Heart Disease Guidelines). Circulation / Eur Heart J.',
      note: 'Ekokardiyografik ciddiyet kriterleri (AVA ≤ 1,0 cm², ort. gradyent ≥ 40 mmHg, Vmax ≥ 4,0 m/s) ve Klasik/Paradoksal LFLG tanımları.',
    },
    {
      type: 'trial',
      citation:
        'Tashiro T, Pislaru SV, Blustin JM, et al. Perioperative risk of major non-cardiac surgery in patients with severe aortic stenosis: a reappraisal in contemporary practice. Eur Heart J. 2014;35(35):2372–2381.',
      note: 'Modern anestezi/monitörizasyon çağında asemptomatik vs semptomatik ciddi AS’nin perioperatif mortalite ve MACE analizi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Aortic Stenosis).',
      note: 'Sabit çıkış yolu obstrüksiyonu, atriyal katkı bağımlılığı, Heyde sendromu, CPR kısıtlılığı ve hemodinamik hedefler.',
    },
  ],
};
