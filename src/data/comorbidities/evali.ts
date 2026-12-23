import { ComorbidityDefinition } from '../../types/comorbidities';

export const evali: ComorbidityDefinition = {
  id: 'evali',
  name: 'E-Sigara ve Elektronik Buharlaştırıcı İlişkili Akciğer Hasarı (EVALI)',
  englishName:
    'E-Cigarette, or Vaping, Product Use–Associated Lung Injury (EVALI) — Vitamin E Acetate / THC Vaping Pneumonitis & Perioperative Vaping Management',
  shortCode: 'EVALI (Vaping)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  aliases: [
    'EVALI',
    'E-Sigara Akciğer Hasarı',
    'Elektronik Sigara Akciğer Hasarı',
    'Vaping Akciğer Hasarı',
    'E-Cigarette',
    'Vaping',
    'Elektronik Sigara',
    'Puff Bar',
    'Vitamin E Asetat',
    'THC Vaping',
    'Keten Gazı',
    'Popcorn Lung',
    'Diasetil',
    'Subplevral Koruma',
    'Subpleural Sparing',
    'Lipid Yüklü Makrofaj',
    'Buharlaştırıcı Akciğer Hasarı',
  ],
  tags: [
    { label: 'Dışlama Tanısı: Son 90 Gün Vaping + Bilateral GGO (Subplevral Koruma)', tone: 'indigo' },
    { label: 'Vitamin E Asetat (%94 BAL) · GİS Semptomları (%80) Akut Batını Taklit Eder', tone: 'amber' },
    { label: 'Orta–Ağır EVALI’de Steroid Etkili (Mendelson’dan Fark!) · N₂O ve Desfluran ✕', tone: 'rose' },
    { label: 'CDC EVALI Kılavuzu · Blount & Layden (NEJM 2020) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · CDC EVALI Klinik Kılavuzu · Layden et al. (NEJM 2020) · Blount et al. (NEJM 2020) · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'E-Sigara ve elektronik buharlaştırıcı kullanımına bağlı akciğer hasarı (EVALI), son 90 gün içinde e-sigara veya vaping (özellikle kayıt dışı tetrahidrokanabinol [THC] ve Vitamin E asetat içeren kartuşlar) kullanımı sonrası gelişen; radyolojide iki taraflı buzlu cam opasiteleri (GGO) veya konsolidasyon bulunan, enfeksiyöz ve kardiyak nedenlerin dışlanmasıyla konulan akut/subakut steril akciğer hasarıdır. Olguların yaklaşık %80’inde bulantı, kusma ve karın ağrısı gibi gastrointestinal semptomlar solunum bulgularından önce başlar ve acil cerrahiye başvuran genç hastalarda akut batını taklit edebilir. Gastrik asit aspirasyonunun (Mendelson sendromu) aksine, orta–ağır EVALI’de enfeksiyon dışlandıktan veya ampirik antimikrobiyal kapsam altında sistemik kortikosteroidler (Metilprednizolon / Prednizon) belirgin klinik iyileşme sağlar. Aktif EVALI’de tüm elektif cerrahiler tam iyileşmeye (en az 4–8 hafta) kadar ertelenir; acil cerrahide rejyonal anestezi öncelenir, genel anestezi gerekirse ARDS uyumlu akciğer koruyucu ventilasyon, N₂O ve Desflurandan kaçınma, konservatif sıvı yönetimi ve steroid alan hastalarda stres doz Hidrokortizon uygulanır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — GİZLİ ÖYKÜ, AKUT SOLUNUM ÇÖKÜŞÜ VE STEROİD FARKI',
    message:
      '1) GENÇ / ERGEN HASTADA AÇIKLANAMAYAN HİPOKSEMİ, ATEŞ VE KUSMA VARSA (ÖZELLİKLE EBEVEYN YOKKEN, YARGISIZ OLARAK) E-SİGARA / THC VAPİNG ÖYKÜSÜNÜ SORGULA — GİS BULGULARI (%80) AKUT BATINI TAKLİT EDEREK GEREKSİZ ACİL CERRAHİYE YOL AÇABİLİR! 2) AKTİF EVALI’DE İLK 24–48 SAATTE HIZLA ARDS, PNÖMOTORAKS VE MEKANİK VENTİLASYON / ECMO GEREKSİNİMİ GELİŞEBİLİR — TÜM ELEKTİF CERRAHİLERİ ERTELE! 3) AKTİF EVALI’DE N₂O (PNÖMOTORAKS / YÜKSEK FiO₂) VE DESFLURAN (HAVA YOLU İRRİTASYONU / BRONKOSPAZM) KULLANMA! 4) ENFEKSİYON DIŞLANANA KADAR TOPLUM KÖKENLİ PNÖMONİ ANTİBİYOTİĞİ (+ GRİP SEZONUNDA ANTİVİRAL) BAŞLA; ORTA–AĞIR EVALI’DE SİSTEMİK STEROİD ETKİLİDİR VE STEROİD ALMIŞ HASTADA PERİOPERATİF STRES DOZ HİDROKORTİZONU UNUTMA! 5) HASTANIN VAPİNG / THC KULLANIMINA DÖNMESİ AĞIR NÜKS VE ÖLÜMCÜL SOLUNUM YETMEZLİĞİ YAPAR!',
  },
  cockpitHighlights: [
    {
      label: 'CDC Tanı Üçlüsü (Dışlama)',
      value: '≤ 90 Gün Vaping + Bilateral GGO',
      detail: 'Toraks BT’de iki taraflı buzlu cam + klasik subplevral koruma (subpleural sparing); enfeksiyon (grip / COVID-19) dışlanmalı.',
      tone: 'indigo',
    },
    {
      label: 'Ana Toksin ve Klinik Tuzak',
      value: 'Vitamin E Asetat · %80 GİS',
      detail: 'BAL’da %94 Vitamin E asetat (keten gazı + sürfaktan yıkımı). Kusma ve karın ağrısı solunum yetmezliğinden önce gelebilir.',
      tone: 'amber',
    },
    {
      label: 'Kritik Tedavi Farkı',
      value: 'Orta–Ağır EVALI’de Steroid ✓',
      detail: 'Mendelson pnömonitinden farklı olarak sistemik Metilprednizolon etkili; son 2–3 haftada steroid aldıysa stres doz koruma.',
      tone: 'rose',
    },
    {
      label: 'Anestezi ve Kronik THC',
      value: 'VT 6 · N₂O ✕ · Propofol ↑',
      detail: 'Aktif olguda akciğer koruyucu ventilasyon, Desfluran ✕, konservatif sıvı; kronik THC kullananlarda anestezik ihtiyacı artar.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Vitamin E Asetat ve Termal Piroliz Hasarı (Blount et al., NEJM 2020): Kayıt dışı THC kartuşlarına seyreltici/kıvam artırıcı olarak eklenen Vitamin E asetat, EVALI hastalarının bronkoalveoler lavaj (BAL) örneklerinin %94’ünde saptanmıştır. Yüksek ısıda buharlaşma sırasında toksik keten gazı (ketene) açığa çıkarır ve doğrudan alveoler sürfaktan fosfolipid tabakasını (DPPC) bozarak yüzey gerilimini yükseltir, yaygın atelektazi ve alveolokapiller geçirgenlik hasarı oluşturur.',
    'Diğer Aerosol Toksinleri: Propilen glikol, bitkisel gliserin, aroma verici diketonlar (özellikle diasetil — bronşiyolitis obliterans / “popcorn lung” etkeni), akrolein, formaldehit, ağır metaller (nikel, krom, kurşun) ve yüksek konsantrasyonlu nikotin tuzları kronik hava yolu inflamasyonu, mukosiliyer klirens kaybı ve belirgin bronşiyal hiperreaktiviteye yol açar.',
    'Histopatolojik Spektrum: EVALI tek bir patolojik tablo değildir; akut fibrinoz pnömonit, diffüz alveoler hasar (DAD / ARDS), organize pnömoni (OP) ve akut eozinofilik pnömoni spektrumunda seyreder. BAL’da görülen lipid yüklü makrofajlar (Oil Red O pozitif) maruziyet belirteci olsa da EVALI’ye özgül değildir.',
    'Asemptomatik Kronik Vaping ve THC’nin Perioperatif Etkileri: Aktif EVALI olmasa dahi düzenli e-sigara ve THC kullanıcılarında (1) artmış laringospazm ve bronkospazm riski, (2) nikotin aracılı sempatik vazokonstriksiyon ve bozulmuş doku oksijenasyonu / yara iyileşmesi, (3) kronik THC toleransı nedeniyle Propofol, volatil anestezik ve postoperatif analjezik gereksiniminde belirgin artış görülür.',
  ],
  severityClassification: {
    title: 'EVALI ve Kronik Vaping Klinik Spektrumu — Perioperatif Risk Katmanlaması (CDC)',
    rows: [
      {
        stage: 'Asemptomatik Kronik E-Sigara / Vaping Kullanıcısı (EVALI Yok)',
        criteria:
          'Solunum veya GİS semptomu yok, oda havasında normal SpO₂, normal akciğer muayenesi; düzenli nikotin ve/veya THC vaping öyküsü',
        anestheticImplication:
          'Elektif cerrahi ertelenmez ancak sigara içicisi gibi yüksek hava yolu reaktivitesi ve yara iyileşmesi riski taşır: 4 hafta (en az 24–48 saat) önce kesim önerilir; kronik THC’de Propofol / analjezik gereksinimi artar (BIS monitörizasyonu yararlı).',
      },
      {
        stage: 'Hafif EVALI (Ayaktan İzlem Adayı — CDC Kriterleri)',
        criteria:
          'Son 90 günde vaping + bilateral radyolojik infiltrat; oda havasında SpO₂ ≥ %95, solunum sıkıntısı yok, stabil hayati bulgular, güvenilir 24–48 saat poliklinik erişimi ve eşlik eden ciddi komorbidite yok',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİLER ERTELENİR (en az 4–6 hafta ve tam radyolojik/klinik düzelme!). Ampirik antibiyotik/antiviral değerlendirilir; steroid gerekmeyebilir, vaping kesinlikle bırakılır.',
      },
      {
        stage: 'Orta Şiddetli EVALI (Hastane Yatışı Gerektiren)',
        criteria:
          'Oda havasında SpO₂ < %95, takipne, taşikardi, ateş, belirgin GİS semptomları (kusma/dehidratasyon), yaygın bilateral GGO + subplevral koruma, nazal kanül veya yüksek akımlı nazal oksijen (HFNO) gereksinimi',
        anestheticImplication:
          'Elektif cerrahi KESİNLİKLE ERTELENİR (≥ 6–8 hafta). Enfeksiyon dışlama + ampirik antibiyotik/antiviral + sistemik kortikosteroid (Metilprednizolon 0,5–1 mg/kg/gün). Acil cerrahi zorunluysa rejyonal tercih et; genel anestezide N₂O ve Desfluran ✕.',
      },
      {
        stage: 'Ağır / Fulminan EVALI (YBÜ · ARDS · Barotravma)',
        criteria:
          'Hızla derinleşen hipoksemi (PaO₂/FiO₂ < 150–200), NIV / invaziv mekanik ventilasyon veya VV-ECMO gereksinimi, pnömotoraks / pnömomediastinum eşlik edebilir',
        anestheticImplication:
          'Yalnızca yaşam kurtarıcı acil girişim! ARDS uyumlu akciğer koruyucu ventilasyon (VT 6 mL/kg PBW, Pplato < 30 cmH₂O, ΔP < 15 cmH₂O, titre PEEP), konservatif sıvı, IV Metilprednizolon (40–60 mg/gün veya ağır olguda 0,5–1 mg/kg 6–12 saatte bir) ve yüksek barotravma uyanıklığı.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'EVALI Bir Dışlama Tanısıdır — Önce Enfeksiyonu (Grip, COVID-19, Pnömoni) ve Kalp Yetersizliğini Dışla',
      content:
        'Son 90 gün içinde vaping öyküsü ve toraks BT’de bilateral subplevral korumalı buzlu cam opasiteleri (GGO) çok tipiktir; ancak EVALI tanısı koymadan önce solunum viral paneli (İnfluenza, SARS-CoV-2, RSV), kan/balgam kültürleri, idrar Legionella/Pnömokok antijenleri ve gerektiğinde EKO ile enfeksiyon ve kardiyojenik akciğer ödemi dışlanmalıdır.',
    },
    {
      number: 2,
      title: 'Acil Cerrahiye “Akut Batın” Ön Tanısıyla Gelen Genç Hastada Gizli EVALI’yi Atlama',
      content:
        'EVALI olgularının %77–81’inde şiddetli bulantı, kusma, karın ağrısı ve lökositoz (> 15.000/µL) görülür ve bu bulgular sıklıkla dispneden günler önce başlar. Açıklanamayan taşikardi, hafif hipoksemi (SpO₂ %92–94) veya üst batın BT kesitlerinde baziler buzlu cam opasiteleri görülen genç hastada mutlaka gizlilik içinde e-sigara / THC öyküsü sorgulanmalıdır.',
    },
    {
      number: 3,
      title: 'Orta–Ağır EVALI’de Sistemik Kortikosteroid Etkilidir — Ancak Stres Doz Steroid ve Enfeksiyon Dengesini Koru',
      content:
        'Gastrik asit aspirasyonunun (Mendelson) aksine, orta–ağır EVALI’de sistemik kortikosteroidler (örn. IV Metilprednizolon 40–60 mg/gün veya 0,5–1 mg/kg/gün → klinik düzelince 5–10 gün oral Prednizon azaltımı) inflamasyonu hızla çözer. Enfeksiyon dışlanana kadar ampirik toplum kökenli pnömoni antibiyotiği (ve grip sezonunda Oseltamivir) eş zamanlı verilir; son 2–3 haftada steroid almış hastada acil cerrahide stres doz Hidrokortizon unutulmamalıdır.',
    },
    {
      number: 4,
      title: 'Aktif EVALI’de Tüm Elektif Cerrahileri En Az 4–8 Hafta Ertele',
      content:
        'EVALI hastalarında ilk 48 saatte hızla ARDS gelişebilir ve taburculuk sonrası bile ilk 1–2 hafta içinde yeniden yatış riski yüksektir. Elektif cerrahi öncesinde vapingin tamamen bırakıldığı, oda havasında SpO₂ ≥ %95 olduğu, radyolojik infiltratların gerilediği ve ağır olgularda SFT/DLCO’nun stabilize olduğu doğrulanmalıdır.',
    },
    {
      number: 5,
      title: 'Acil Genel Anestezide Akciğer Koruyucu Ventilasyon, N₂O ve Desfluran Yasağı, Konservatif Sıvı',
      content:
        'Aktif veya yakın dönem EVALI’de hava yolu son derece irrite, akciğer parankimi ise sert ve barotravmaya (pnömotoraks / pnömomediastinum) yatkındır. Mümkünse rejyonal anestezi seç; genel anestezi şartsa VT 6 mL/kg PBW, Pplato < 30 cmH₂O, ΔP < 15 cmH₂O, titre PEEP, Sevofluran veya Propofol TIVA kullan; N₂O ve Desflurandan kesinlikle kaçın, sıvı dengesini konservatif tut.',
    },
    {
      number: 6,
      title: 'Kronik THC / E-Sigara Kullanıcılarında Artmış Anestezik İhtiyacı ve Postoperatif Ağrıya Hazırlıklı Ol',
      content:
        'Düzenli THC (özellikle yüksek potentli vaping kartuşları) kullanan hastalarda indüksiyon Propofol dozu, volatil gereksinimi ve postoperatif opioid ihtiyacı anlamlı ölçüde artar; ayrıca akut kanabinoid çekilmesi (ajitasyon, taşikardi, terleme) veya kanabinoid hiperemezis sendromu görülebilir. BIS ile anestezi derinliğini titre et ve multimodal (rejyonal blok, Parasetamol, NSAİİ, Deksmedetomidin/Ketamin) analjezi planla.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 (ağır ARDS’de %88–95, PaO₂ ≥ 60 mmHg)',
      rationale:
        'Sürfaktan kaybı ve yaygın alveoler hasar hızlı desatürasyon yaratır; erken HFNO veya PEEP ile şant azaltılır.',
    },
    {
      parameter: 'Ventilasyon Basınçları (VT · Pplato · ΔP)',
      direction: 'down',
      target: 'VT 6 mL/kg PBW · Pplato < 30 cmH₂O · ΔP < 15 cmH₂O · Titre PEEP 5–12 cmH₂O',
      rationale:
        'EVALI’de pnömotoraks ve pnömomediastinum (barotravma) sıktır; yüksek plato ve sürücü basınçlarından kesinlikle kaçınılır.',
    },
    {
      parameter: 'İntravasküler Sıvı Dengesi',
      direction: 'stable',
      target: 'Konservatif övolemi (GİS kusma dehidratasyonunu düzelt, ancak aşırı kristaloidden kaçın)',
      rationale:
        'Kusmaya bağlı hipovolemi düzeltilmeli, ancak kapiller kaçak nedeniyle aşırı sıvı yükü alveoler ödemi doğrudan ağırlaştırır.',
    },
    {
      parameter: 'Kan Şekeri (Steroid Alan EVALI Hastasında)',
      direction: 'stable',
      target: '140–180 mg/dL',
      rationale:
        'Sistemik kortikosteroid tedavisi perioperatif hiperglisemi ve ikincil enfeksiyon riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Aktif veya Yakın Dönem EVALI’de',
        detail:
          'EVALI’de yüksek FiO₂ gereksinimi vardır ve gizli pnömotoraks / pnömomediastinum sıklığı artmıştır; N₂O kapalı hava boşluklarını hızla genişleterek tansiyon pnömotoraks tetikleyebilir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Desfluran — Aktif EVALI ve Yoğun Vaping Kullanıcılarında',
        detail:
          'Keskin hava yolu irritasyonuyla aşırı duyarlı bronşlarda şiddetli öksürük, laringospazm ve bronkospazmı tetikler.',
        alternative: 'Sevofluran (bronkodilatör ve yumuşak) veya Propofol TIVA.',
      },
      {
        agent: 'Enfeksiyon Dışlanmadan Tek Başına (Antibiyotiksiz) Yüksek Doz Steroid Başlanması',
        detail:
          'EVALI radyolojik ve klinik olarak influenza, COVID-19, fungal veya atipik bakteriyel pnömoniyi birebir taklit eder; enfeksiyon dışlanmadan yalnız steroid vermek fatal sepsis / viral yayılım yapabilir.',
        alternative:
          'Solunum viral paneli ve kültürler alındıktan sonra başlangıçta ampirik antibiyotik (+ grip sezonunda Oseltamivir) ile birlikte steroid değerlendir; sonuçlar negatif gelince antimikrobiyalleri sonlandır.',
      },
      {
        agent: 'E-Sigara ve THC Vaping Ürünlerine Yeniden Başlanması (Nikotin Yerine Geçirme Tuzağı)',
        detail:
          'CDC verilerine göre EVALI sonrası vaping kullanımına dönen hastalarda yüksek oranda ağır nüks ve tekrar hastane/YBÜ yatışı gelişmektedir.',
        alternative:
          'Kanıta dayalı sigara bırakma desteği (nikotin bandı/sakızı, davranışsal destek; erişkinde Vareniklin / Bupropion).',
      },
    ],
    caution: [
      {
        agent: 'Sistemik Kortikosteroidler (Metilprednizolon / Prednizon) — Adrenal Supresyon ve Hiperglisemi',
        detail:
          'Orta–ağır EVALI’de temel tedavidir; ancak ≥ 2–3 hafta steroid kullanan hastada HPA ekseni baskılanır (cerrahide stres doz Hidrokortizon gerekir) ve perioperatif hiperglisemi / enfeksiyon riski artar.',
      },
      {
        agent: 'Propofol, Volatil Anestezikler ve Opioidler — Kronik Yüksek Doz THC Kullanıcılarında',
        detail:
          'Yüksek konsantrasyonlu THC kartuşları kullanan hastalarda indüksiyon Propofol dozu (%20–40+) ve postoperatif analjezik gereksinimi artabilir; kontrolsüz doz artırımı yerine BIS monitörizasyonu ve multimodal analjezi ile titre et.',
      },
      {
        agent: 'Yüksek PEEP (> 12–15 cmH₂O) ve Yüksek Hava Yolu Basınçları',
        detail:
          'EVALI’de alveoler duvar hasarı nedeniyle spontan pnömotoraks ve pnömomediastinum eğilimi yüksektir; ani desatürasyonda barotravmayı hızla dışla.',
      },
      {
        agent: 'Yüksek Doz Lokal Anestezik / Sempatomimetik — Akut Nikotin / THC İntoksikasyonunda',
        detail:
          'Akut THC ve yüksek nikotin maruziyeti taşikardi, hipertansiyon ve nadiren koroner vazospazm / aritmi eşiği düşüşü yaratabilir.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Periferik Sinir Blokları (Uygun Acil Cerrahilerde 1. Tercih)',
        detail:
          'Hava yolu enstrümantasyonu, bronkospazm ve pozitif basınçlı ventilasyon kaynaklı barotravma riskini tamamen ortadan kaldırır.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Deksmedetomidin / İnhale Salbutamol',
        detail:
          'Sevofluran ve Propofol hava yolu reflekslerini yumuşakça baskılar; Deksmedetomidin hem bronşiyal reaktiviteyi azaltır hem de kronik THC kullanıcılarında ajitasyon ve opioid ihtiyacını düşürür.',
      },
      {
        agent: 'IV Metilprednizolon (Orta–Ağır EVALI Medikal Tedavisi — 40–60 mg/gün veya 0,5–1 mg/kg/gün)',
        detail:
          'Enfeksiyon dışlandıktan veya uygun antimikrobiyal koruma altında başlandığında 24–72 saat içinde ateş, oksijen gereksinimi ve infiltratlarda hızlı düzelme sağlar (genellikle 5–10 günde azaltılarak kesilir).',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOFR ≥ 0,95) ve Derin / Sakin Ekstübasyon Stratejisi',
        detail:
          'Rezidüel nöromusküler bloğu sıfırlar ve aşırı duyarlı hava yolunda ekstübasyon laringospazmı / NPPE riskini azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'EVALI İçin Başlanmış Sistemik Kortikosteroid (Prednizon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'KESME — CERRAHİ STRESE GÖRE STRES DOZ HİDROKORTİZON EKLE',
        timing:
          'Son 2–3 haftadır ≥ 20 mg/gün Prednizon eşdeğeri alıyorsa majör/orta cerrahide indüksiyonda 50–100 mg IV Hidrokortizon + 24 saatte idame planlanır.',
        rationale:
          'Aniden kesilmesi hem adrenal krize hem de EVALI pulmoner inflamasyonunun alevlenmesine (rebound) yol açar.',
      },
      {
        drugClass: 'Nikotin Replasman Tedavisi (Nikotin Bandı / Sakızı — Vaping Bırakma Desteği)',
        action: 'individualize',
        actionLabel: 'VAPİNG YOKSUNLUĞUNDA SÜRDÜR · FLAP / MİKROCERRAHİDE CERRAHLA DEĞERLENDİR',
        timing:
          'Vapingin yeniden başlanmasını önlemede etkilidir; ancak serbest doku transferi / plastik rekonstrüksiyon öncesi vazokonstriksiyon nedeniyle cerrahi ekiple koordine edilir.',
        rationale:
          'E-sigaraya geri dönme riski, kontrollü nikotin replasmanının riskinden çok daha yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif EVALI (Hafif, Orta veya Ağır — Hipoksemi, Bilateral GGO İnfiltrat, Steroid / O₂ İhtiyacı)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE (EN AZ 4–8 HAFTA)',
      detail:
        'İlk 48 saatte hızlı ARDS progresyonu, barotravma ve taburculuk sonrası yüksek yeniden yatış riski nedeniyle yalnızca yaşam kurtarıcı acil cerrahiler yapılır.',
    },
    {
      condition: 'Yakın Dönem Geçirilmiş EVALI (Son 4–8 Hafta İçinde Hastane Yatışı / Devam Eden Steroid Azaltımı)',
      decision: 'defer',
      decisionLabel: 'TAM KLİNİK, OKSİJENASYON VE RADYOLOJİK DÜZELMEYE KADAR ERTELE',
      detail:
        'Oda havasında SpO₂ ≥ %95, radyolojik infiltratların gerilemesi, vapingin kalıcı bırakılması ve ağır olgularda SFT/DLCO kontrolü sonrası elektif cerrahiye alınır.',
    },
    {
      condition: 'Asemptomatik Kronik E-Sigara / Vaping Kullanıcısı (EVALI Bulgusu Yok)',
      decision: 'proceed',
      decisionLabel: 'İLERLENEBİLİR — CERRAHİ ÖNCESİ KESİM VE HAVA YOLU ÖNLEMLERİYLE',
      detail:
        'İdeal olarak 4 hafta önce kesim önerilir (mümkün değilse en az 24–48 saat); kronik THC kullanımı varsa artmış anestezik/analjezik gereksinimi ve hava yolu hiperreaktivitesi planlanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Yargısız ve Gizli Vaping Anamnezi: Son 90 gün içinde e-sigara, puff bar, nikotin veya THC kartuşu (özellikle gayriresmî/kayıt dışı ürünler) kullanımı, sıklığı ve son kullanım zamanı sorulur (ergen hastalarda mümkünse ebeveyn dışında özel görüşme!).',
        'Üçlü Sistem Taraması: Solunum (dispne, kuru öksürük, göğüs ağrısı, dinlemekle raller/hışıltı), GİS (bulantı, kusma, ishal, karın ağrısı) ve sistemik (ateş, taşikardi, kilo kaybı) bulgular kontrol edilir; istirahat SpO₂ ölçülür.',
      ],
      diagnosticsAndLabs: [
        'Görüntüleme: Akciğer grafisinde bilateral interstisyel/alveoler opasiteler; şüpheli veya akut olguda Toraks BT (altın standart: bilateral buzlu cam opasiteleri + baziler konsolidasyon + subplevral koruma, pnömotoraks / pnömomediastinum dışlanması!).',
        'Enfeksiyon Dışlama ve Laboratuvar: Tam kan sayımı (nötrofilik lökositoz sık), CRP/ESR, AKG (hipoksemi varsa), solunum viral paneli (İnfluenza, SARS-CoV-2, RSV), kan kültürleri, idrar antijenleri; kronik THC şüphesinde gerekirse idrar toksikoloji (yalnızca klinik yönetim ve hasta onamıyla).',
        'Geçirilmiş Ağır EVALI Takibinde: Elektif cerrahi öncesi kontrol akciğer grafisi, istirahat ve efor SpO₂, gerekirse SFT ve DLCO (rezidüel difüzyon azalması veya diasetil ilişkili bronşiyolitis obliterans dışlanması!).',
      ],
      optimizationAndConsults: [
        'Aktif EVALI’de Göğüs Hastalıkları ve Enfeksiyon Hastalıkları konsültasyonu (antibiyotik + steroid stratejisi), sıvı/elektrolit replasmanı (kusma varsa) ve acil cerrahi gerekirse postoperatif YBÜ yatağı ayarlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Acil Cerrahilerde): Periferik sinir bloğu veya nöraksiyel anestezi (hava yolu irritasyonu ve mekanik ventilasyon barotravmasından kaçınmak için).',
        'Genel Anestezi Gerekiyorsa: Sevofluran veya Propofol TIVA + kısa etkili opioid + Deksmedetomidin/Lidokain; N₂O ve Desfluran kesinlikle kullanılmaz.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonuna ek: Aktif/yakın dönem EVALI’de invaziv arteriyel kateter (seri AKG ve P/F takibi), sürekli spirometri (tepe/plato basıncı ve dinamik kompliyans), kantitatif TOF monitörü; kronik THC kullanımında BIS (anestezi derinliği titrasyonu).',
      ],
      airwayManagement: [
        'Hava yolu aşırı reaktiftir: Yeterli indüksiyon derinliği ve tam kas gevşemesi sağlanmadan laringoskopi yapma; bronkospazm riskine karşı inhale Salbutamol ve gerekirse IV Lidokain (1,5 mg/kg) hazır bulundur.',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Ventilasyon: VT 6 mL/kg PBW, Pplato < 30 cmH₂O, ΔP < 15 cmH₂O, oksijenasyona göre titre edilen PEEP (5–12 cmH₂O) ve nemlendirilmiş solunum gazı (HMEF). Ani tepe basıncı artışı ve hipotansiyonda hemen pnömotoraksı (akciğer USG ile) dışla!',
        'Sıvı ve Steroid: Konservatif dengeli kristaloid (aşırı sıvı yükünden kaçın); steroid tedavisi altındaki hastada stres doz IV Hidrokortizon ve düzenli kan şekeri kontrolü yap.',
      ],
      emergenceAndExtubation: [
        'Yumuşak Ekstübasyon: Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), derin/sakin uyanma (düşük doz Remifentanil, Deksmedetomidin veya IV Lidokain) ile laringospazm ve öksürük krizini önle. Aktif orta–ağır EVALI’de oksijen gereksinimi yüksekse ameliyathanede ekstübe etme — entübe olarak YBÜ’ye transfer et!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'CDC Stabilite Kuralı: Aktif veya yakın dönem EVALI’li acil cerrahi hastaları en az 24–48 saat YBÜ / ara YBÜ’de sürekli SpO₂ ve solunum izleminde tutulur; taburculuk için en az 24–48 saat boyunca stabil hayati bulgular ve oda havasında SpO₂ ≥ %95 şarttır.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid koruyucu analjezi (Parasetamol, NSAİİ, rejyonal bloklar); kronik THC kullananlarda artmış postoperatif ağrı ve bulantı/kusma (kanabinoid hiperemezis sendromu) için antiemetik (Ondansetron, Deksametazon, gerekirse Haloperidol) ve Deksmedetomidin/Ketamin adjuvanları etkilidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Taburculuk sonrası 48 saat içinde poliklinik kontrolü (erken nüks ve hipoksemi taraması), sistemik steroid azaltım şemasına uyum ve vaping / THC ürünlerinin kalıcı olarak bırakılması için yapılandırılmış bağımlılık / göğüs hastalıkları takibi planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'evali-cdc-diagnostic-criteria',
      title: 'CDC EVALI Tanı Kriterleri ve Toraks BT “Subplevral Koruma” İmzası',
      badge: 'CDC Kılavuzu · Radyoloji',
      tone: 'indigo',
      items: [
        'Doğrulanmış EVALI Kriterleri (4 Şartın Tamamı): (1) Semptom başlangıcından önceki 90 gün içinde e-sigara veya vaping kullanımı; (2) Akciğer grafisinde pulmoner infiltrat veya Toraks BT’de buzlu cam opasiteleri (GGO); (3) İlk tanısal incelemede akciğer enfeksiyonunun dışlanması (viral panel, grip, COVID-19, kültürler negatif); (4) Klinik olarak başka bir açıklayıcı tanının (kalp yetersizliği, romatolojik, malign) bulunmaması.',
        'Klasik Radyolojik İmza: Toraks BT’de iki taraflı, simetrik, alt lob baskın buzlu cam opasiteleri ve konsolidasyonun hemen plevra altında birkaç milimetrelik ince sağlam bir şerit bırakması (subplevral koruma — subpleural sparing). Eşlik edebilen bulgular: septal kalınlaşma, plevral efüzyon, pnömotoraks ve pnömomediastinum.',
        'BAL ve Lipid Yüklü Makrofajlar: Başlangıçta tanısal sanılan Oil Red O pozitif lipid yüklü makrofajlar asemptomatik e-sigara kullanıcılarında da bulunabilir; dolayısıyla BAL EVALI’yi “kanıtlamak” için değil, özellikle fırsatçı/atipik enfeksiyonları dışlamak için yapılır.',
      ],
    },
    {
      id: 'evali-vs-mendelson-vs-popcorn',
      title: 'Ayırıcı Tanı Özeti: EVALI vs Kimyasal Pnömonit (Mendelson) vs Diasetil Bronşiyolitis Obliterans',
      badge: 'Ayırıcı Tanı · Steroid Farkı',
      tone: 'rose',
      items: [
        'EVALI vs Kimyasal Pnömonit (Mendelson Sendromu): Her ikisi de steril akut akciğer hasarı yapar ve ateş/lökositoz/ARDS ile seyredebilir; ancak Mendelson’da sistemik kortikosteroid ZARARLIDIR (verilmez), buna karşılık orta–ağır EVALI’de enfeksiyon dışlandıktan veya antimikrobiyal koruma altında sistemik kortikosteroid (Metilprednizolon / Prednizon) temel tedavidir!',
        'EVALI vs Diasetil İlişkili Bronşiyolitis Obliterans (“Popcorn Lung”): Aromalı e-sigara sıvılarındaki diasetil/2,3-pentandion kronik, geri dönüşümsüz küçük hava yolu fibrozisi ve sabit obstrüktif hava hapsi (BT’de mozaik atenüasyon, bronkodilatöre yanıtsız FEV₁ ↓) yapar; EVALI ise akut/subakut alveoler parankim hasarıdır (BT’de bilateral GGO) ve steroid + bırakma ile büyük ölçüde geri döner.',
        'EVALI vs COVID-19 / Viral Pnömoni: Radyolojik olarak (bilateral GGO) neredeyse ayırt edilemez! Genç hastada negatif SARS-CoV-2/influenza testlerine rağmen ilerleyen hipoksemi + GİS semptomları + belirgin nötrofilik lökositoz (COVID-19’da tipik olan lenfopeninin aksine!) mutlaka EVALI’yi akla getirmelidir.',
      ],
    },
    {
      id: 'evali-chronic-vaping-thc-anesthesia',
      title: 'Günlük Ameliyathane Pratiği: Asemptomatik E-Sigara ve Kronik THC Kullanıcısında Anestezi',
      badge: 'Günlük Pratik · THC / Nikotin',
      tone: 'sky',
      items: [
        'Preoperatif Kesim Zamanlaması: İdeal olarak elektif cerrahiden 4–8 hafta önce e-sigara tamamen bırakılmalıdır (mukosiliyer klirens ve hava yolu reaktivitesi iyileşir). En azından cerrahiden 24–48 saat önce kesilmesi akut nikotin sempatik etkilerini ve karboksihemoglobin/akut bronşiyal irritasyonu azaltır.',
        'Kronik THC ve Anestezik Doz Gereksinimi: Düzenli THC (özellikle yüksek potentli vaping) kullanan hastalarda indüksiyon Propofol dozu belirgin artabilir (bazı serilerde %30–50+), uyanmada ajitasyon ve postoperatif ağrı skorları yükselir. BIS / entropi monitörizasyonuyla anestezi derinliğini objektif titre et ve rejyonal/multimodal analjeziye ağırlık ver.',
        'Kanabinoid Hiperemezis Sendromu (CHS): Kronik yoğun THC kullanıcılarında standart antiemetiklere dirençli şiddetli postoperatif bulantı-kusma (sıcak duşla rahatlama öyküsü tipiktir!) gelişebilir — tedavide düşük doz IV Haloperidol / Droperidol ve topikal Kapsaisin (ondansetrona göre) çok daha etkilidir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut EVALI Hızlı Solunumsal Çöküş / ARDS ve İntraoperatif Barotravma Kriz Protokolü',
    subtitle: 'Ani Desatürasyon, Yüksek Hava Yolu Basıncı veya Akut Solunum Yetmezliğinde İlk Adımlar',
    triggers: [
      'Aktif/tanı konmamış EVALI hastasının acil cerrahiye (örn. akut batın ön tanısıyla) alınması',
      'Pozitif basınçlı ventilasyon altında alveoler hasarlı akciğerde ani pnömotoraks / pnömomediastinum (barotravma) veya şiddetli bronkospazm',
    ],
    recognition: [
      'Hızla düşen SpO₂ (< %90), yükselen tepe ve plato basınçları, sertleşen akciğer kompliyansı',
      'Tek taraflı solunum sesi kaybı + ani hipotansiyon / taşikardi (tansiyon pnömotoraks!) veya yaygın ekspiratuar hışıltı (bronkospazm)',
      'Akciğer USG’de (POCUS) yaygın bilateral B-çizgileri (EVALI ödemi) veya tek taraflı akciğer kayma (lung sliding) kaybı (pnömotoraks)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · %100 O₂ VER VE BAROTRAVMAYI ANINDA DIŞLA: N₂O ve Desfluranı derhal kapat (Sevofluran veya Propofol TIVA’ya geç). Solunum seslerini dinle ve yatak başı akciğer USG ile pnömotoraksı kontrol et — tansiyon pnömotoraks varsa acil iğne dekompresyonu ve tüp torakostomi uygula!',
      '2. AKCİĞER KORUYUCU ARDS VENTİLASYONUNA GEÇ: VT 6 mL/kg PBW, Pplato < 30 cmH₂O, ΔP < 15 cmH₂O, titre PEEP 5–12 cmH₂O ayarla; şiddetli bronkospazm varsa ETT içinden inhale Salbutamol uygula ve anestezi derinliğini sağla.',
      '3. SIVIYI KISITLA VE STEROİD / ENFEKSİYON KONTROLÜNÜ BAŞLAT: Aşırı kristaloid infüzyonunu durdur; şok varsa vazopressör (Noradrenalin) tercih et. Enfeksiyon testleri (viral panel, kültür) alınmışsa orta–ağır EVALI için IV Metilprednizolon (40–60 mg IV) + ampirik antibiyotik kapsamını YBÜ / Göğüs ekibiyle koordine et (kronik steroid alıyorsa stres doz Hidrokortizon!).',
      '4. REFRAKTER HİPOKSEMİ VE YBÜ TRANSFERİ: Cerrahiyi mümkün olan en kısa sürede sonlandır, hastayı ameliyathanede ekstübe etme; entübe ve PEEP altında YBÜ’ye transfer et (PaO₂/FiO₂ < 150 ise prone pozisyon ve gerekirse VV-ECMO merkezi değerlendirmesi).',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=imv',
    portalEmergencyLabel: 'İnvaziv Mekanik Ventilasyon ve ARDS Modülünü Aç',
  },
  quickChecklist: [
    'Son 90 gün içinde e-sigara / vaping / THC kullanımı yargısız ve gizli biçimde sorgulandı (özellikle kusma + hipoksemi + ateşli genç hastalarda)',
    'CDC dışlama tanısı doğrulandı: Viral panel (grip / COVID-19), kültürler ve kalp yetersizliği dışlandı; Toraks BT’de bilateral GGO / subplevral koruma ve pnömotoraks kontrol edildi',
    'Aktif veya son 4–8 haftalık EVALI’de tüm elektif cerrahiler tam klinik ve radyolojik düzelmeye kadar ertelendi',
    'Orta–ağır EVALI’de sistemik kortikosteroid (ve steroid almış acil hastada stres doz IV Hidrokortizon) ile kan şekeri takibi planlandı',
    'Acil genel anestezide rejyonal önceliği değerlendirildi; genel anestezi gerekirse VT 6 mL/kg PBW, Pplato < 30 cmH₂O, N₂O ✕, Desfluran ✕ ve konservatif sıvı uygulandı',
    'Kronik THC kullanımında artmış Propofol / analjezik gereksinimi için BIS + multimodal analjezi ve postoperatif 24–48 saat YBÜ / ara YBÜ izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kimyasal Pnömonit / Mendelson (Steroid Farkı ve Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=chemical-pneumonitis',
      badge: 'Komorbidite',
    },
    {
      label: 'Bronşiyolitis Obliterans (Diasetil / “Popcorn Lung” Farkı)',
      href: '#arac=comorbidities&sub=bronchiolitis-obliterans',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Ödemi — 6 Klinik Alt Tip (Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'İnvaziv Mekanik Ventilasyon ve ARDS Yönetimi (IMV / PEEP)',
      href: '#arac=mechanical-ventilation&sub=imv',
      badge: 'Solunum',
    },
    {
      label: 'Metilprednizolon Protokolü (EVALI Steroid Tedavisi)',
      href: '#tedavi=methylprednisolone',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG Analizi (PaO₂/FiO₂ ve Şant)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Layden JE, Ghinai I, Pray I, et al. Pulmonary Illness Related to E-Cigarette Use in Illinois and Wisconsin — Final Report. N Engl J Med. 2020;382(10):903-916.',
      type: 'trial',
      note: 'EVALI’nin klinik spektrumu (%95 solunum, %77–81 GİS, %85 konstitüsyonel semptomlar), CDC tanı kriterleri ve kortikosteroid yanıtını tanımlayan temel seri.',
    },
    {
      citation:
        'Blount BC, Karwowski MP, Shields PG, et al. Vitamin E Acetate in Bronchoalveolar-Lavage Fluid Associated with EVALI. N Engl J Med. 2020;382(8):697-705.',
      type: 'trial',
      note: 'EVALI hastalarının BAL sıvılarının %94’ünde Vitamin E asetat saptanarak birincil toksik etiyolojinin (THC kartuş seyrelticisi) ortaya konulması.',
    },
    {
      citation:
        'Jatlaoui TC, Wiltz JL, Kabbani S, et al. Update: Interim Guidance for Health Care Providers for Managing Patients with Suspected E-cigarette, or Vaping, Product Use–Associated Lung Injury — United States, November 2019 (CDC MMWR). MMWR Morb Mortal Wkly Rep. 2019;68(46):1081-1086.',
      type: 'guideline',
      note: 'CDC resmi EVALI değerlendirme, enfeksiyon dışlama, ayaktan/yatan karar eşiği (SpO₂ ≥ %95), kortikosteroid, taburculuk (24–48 sa stabilite) ve 48 saat takip rehberi.',
    },
    {
      citation:
        'Kligerman S, Raptis C, Larsen B, et al. Radiologic, Pathologic, Clinical, and Physiologic Findings of Electronic Cigarette or Vaping Product Use–Associated Lung Injury (EVALI). Radiology. 2020;294(3):480-496.',
      type: 'trial',
      note: 'Toraks BT’de bilateral buzlu cam opasiteleri, subplevral koruma (subpleural sparing), DAD / organize pnömoni paternleri ve pnömotoraks/pnömomediastinum bulguları.',
    },
    {
      citation:
        'Shah S, Schwenk ES, Sondekoppam RV, et al. ASRA Pain Medicine Consensus Guidelines on the Management of the Perioperative Patient on Cannabis and Cannabinoids. Reg Anesth Pain Med. 2023;48(3):97-117.',
      type: 'guideline',
      note: 'Kronik THC/kanabinoid ve vaping kullanıcılarında preoperatif tarama, artmış anestezik/analjezik gereksinimi, BIS titrasyonu ve kanabinoid hiperemezis yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — EVALI, Vaping, Smoking Cessation & Perioperative Acute Lung Injury.',
      type: 'textbook',
      note: 'EVALI’nin perioperatif anestezi yönetimi, elektif erteleme ilkeleri, hava yolu hiperreaktivitesi ve akciğer koruyucu ventilasyon stratejisi.',
    },
  ],
};
