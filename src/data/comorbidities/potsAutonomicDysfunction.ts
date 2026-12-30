import { ComorbidityDefinition } from '../../types/comorbidities';

export const potsAutonomicDysfunction: ComorbidityDefinition = {
  id: 'pots-autonomic-dysfunction',
  name: 'Postural Ortostatik Taşikardi Sendromu (POTS) ve Long COVID Otonom Disfonksiyonu (Hidrasyon, Fenotipler, hEDS/MCAS & PEM)',
  englishName: 'Postural Orthostatic Tachycardia Syndrome & Long COVID Autonomic Dysfunction',
  shortCode: 'POTS & Long COVID',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'POTS',
    'Postural Orthostatic Tachycardia Syndrome',
    'Postural Ortostatik Taşikardi Sendromu',
    'Long COVID',
    'Long COVID Autonomic Dysfunction',
    'Long COVID Otonom Disfonksiyonu',
    'Post-COVID Disotonomi',
    'PASC',
    'Ortostatik İntolerans',
    'Hiperadrenerjik POTS',
    'Nöropatik POTS',
    'MCAS',
    'Mast Hücre Aktivasyon Sendromu',
    'hEDS',
    'Post-Egzersiz Kırgınlık',
    'PEM',
  ],
  tags: [
    {
      label: 'Pre-Op IV İzotonik Hidrasyon (500–1000 mL) + Kronik İlaçlar (İvabradin · β-Bloker · Fludrokortizon) Devam!',
      tone: 'rose',
    },
    {
      label: 'Taşikardi Tetikleyicileri (Efedrin · Ketamin · Atropin / Neostigmin) ✕ → Fenilefrin & Rokuronyum / Sugammadeks!',
      tone: 'amber',
    },
    {
      label: 'POTS–hEDS–MCAS Triad’ı: Lokal Anestezik Direnci, Histamin Salgılatıcı Yasağı & Gastroparezi Taraması!',
      tone: 'indigo',
    },
    {
      label: 'Long COVID / PASC (%65–80 POTS Fenotipi): Kardiyopulmoner Tarama & Post-Egzersiz Kırgınlık (PEM) Koruması!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'CCS 2020 POTS · ACC 2022 Long COVID · ESC 2019 SVT · Stoelting’s 8e',
  summary:
    'Postural Ortostatik Taşikardi Sendromu (POTS), ayağa kalktıktan sonraki ilk 10 dakikada belirgin ortostatik hipotansiyon (≥ 20/10 mmHg düşüş) olmaksızın kalp hızında ≥ 30 atım/dk (12–19 yaşta ≥ 40 atım/dk) artış ve kronik ortostatik intoleransla seyreden otonomik bozukluktur; Long COVID (PASC) ilişkili otonom disfonksiyonların %65–80’i de aynı POTS veya ortostatik intolerans fenotipini paylaşır. Perioperatif yönetimin temeli hipovolemi ve taşikardi tetikleyicilerini önlemek, kronik hız/hacim ilaçlarını kesmemek, eşlikçi hEDS/MCAS/gastropareziyi tanımak ve Long COVID’de post-egzersiz kırgınlık (PEM) alevlenmesini engellemektir.',
  redFlagBanner: {
    title: 'POTS ve Long COVID Otonom Disfonksiyonunda 5 Kritik Anestezi Tuzağı',
    message:
      '1) Uzun açlık ve hipovolemiye aşırı duyarlılık: Standart uzun NPO süresi şiddetli indüksiyon taşikardisi ve hipotansiyonu tetikler; berrak sıvı açlığı kısaltılır ve indüksiyon öncesi 500–1000 mL dengeli izotonik IV kristalloid yüklemesi yapılır. 2) Kronik POTS ilaçlarının kesilmesi: İvabradin, β-bloker, Fludrokortizon, Piridostigmin ve hiperadrenerjik POTS’ta Klonidin ameliyat sabahı devam edilir; ani kesme şiddetli rebound taşikardi ve senkop oluşturur. 3) Taşikardi tetikleyicileri yerine saf α₁-agonist ve Sugammadeks: Efedrin, Ketamin, Atropin/Glikopirolat ve Neostigmin+Atropin şiddetli taşikardi krizine yol açar; hipotansiyonda Fenilefrin (veya düşük doz Noradrenalin), NMB geri dönüşünde Rokuronyum + Sugammadeks seçilir. 4) Eşlikçi POTS–hEDS–MCAS–gastroparezi kümesi: Hipermobil Ehlers-Danlos’ta lokal anestezik direnci/eklem instabilitesi, MCAS’ta histamin salgılatıcılarla (Morfin, Atrakuryum, yüksek doz Vankomisin) anafilaktoid reaksiyon ve gastroparezide aspirasyon riski mutlaka sorgulanır. 5) Ani pozisyon değişikliği, yüksek spinal blok ve Long COVID PEM: Dik ters Trendelenburg ve ani tek-doz yüksek spinal sempatolizden kaçınılır; Long COVID hastalarında elektif cerrahi öncesi miyokardit/pulmoner sekel dışlanır ve postoperatif aşırı erken zorlamalı mobilizasyon yerine kademeli derlenme planlanır.',
  },
  cockpitHighlights: [
    {
      label: 'Pre-Op Sıvı & İlaçlar',
      value: '500–1000 mL IV · İvabradin ✓',
      detail: 'Kısa berrak sıvı açlığı + pre-op IV kristalloid yüklemesi! β-bloker, İvabradin, Fludrokortizon ve Klonidin sabah devam edilir!',
      tone: 'rose',
    },
    {
      label: 'Vazopresör & NMB',
      value: 'Fenilefrin · Sugammadeks (Efedrin ✕)',
      detail: 'Hipotansiyonda saf α₁-agonist Fenilefrin (Efedrin/Ketamin/Atropin ✕); NMB’de Rokuronyum + Sugammadeks (Neostigmin+Atropin ✕)!',
      tone: 'amber',
    },
    {
      label: 'hEDS · MCAS · Gastroparezi',
      value: 'Histamin ✕ · LA Direnci · USG',
      detail: 'MCAS’ta H₁/H₂ devam + Morfin/Atrakuryum ✕; hEDS’te lokal anestezik yetersizliği ve eklem/boyun koruması; gastroparezide aspirasyon!',
      tone: 'indigo',
    },
    {
      label: 'Long COVID & Rejyonal',
      value: 'Titre Epidural · PEM Koruması',
      detail: 'Long COVID’de kardiyopulmoner sekel taraması + kademeli mobilizasyon (PEM crash ✕); obstetrikte yavaş titre epidural + Fenilefrin!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Üç Örtüşen POTS Fenotipi: (1) Hipovolemik POTS (~%70): Kronik düşük plazma hacmi ve paradoks düşük renin-aldosteron yanıtı → venöz dönüş azalır, kalp hızı aşırı yükselir (IV sıvı yüklemesine çok iyi yanıt verir); (2) Nöropatik POTS (~%50): Alt ekstremite ve splanknik küçük sempatik liflerin distal denervasyonu → ayağa kalkınca venöz göllenme ve refleks taşikardi (Midodrin, Piridostigmin, kompresyon çorabı yararlı); (3) Hiperadrenerjik POTS (~%30–50): Ayakta plazma noradrenalin ≥ 600 pg/mL, sistolik KB’de ≥ 10 mmHg artış, tremor ve anksiyete (β-bloker, Klonidin/Deksmedetomidin yararlı; Ketamin/Efedrin/adrenalinli lokal anesteziklere aşırı duyarlı!).',
    'Long COVID (PASC) İlişkili Otonom Disfonksiyon: Akut SARS-CoV-2 enfeksiyonundan ≥ 12 hafta sonra süren otonomik semptomların %65–80’i POTS, geri kalanı uygunsuz sinüs taşikardisi (IST) veya ortostatik hipotansiyon şeklindedir. Olası mekanizmalar otoimmün adrenerjik/muskarinik reseptör antikorları, küçük lif nöropatisi, endotelyal/mikrovasküler disfonksiyon ve vagal inflamasyondur. Eşlik eden Post-Egzersiz Kırgınlık (PEM — ME/CFS fenotipi) nedeniyle fizyolojik stres ve agresif postoperatif mobilizasyon günler süren ağır semptom alevlenmesine (“crash”) yol açabilir.',
    'Klinik Triad & Eşlikçi Durumlar (POTS–hEDS–MCAS–Gastroparezi): POTS hastalarının belirgin bir kısmında Hipermobil Ehlers-Danlos Sendromu (hEDS — eklem subluksasyonu, servikal instabilite, lokal anesteziklere kısmi direnç, doku kırılganlığı), Mast Hücre Aktivasyon Sendromu (MCAS — sıcak/soğuk, stres, Morfin, Atrakuryum, NSAİİ veya radyokontrastla kızarma/bronkospazm/hipotansiyon) ve otonomik gastroparezi (gecikmiş mide boşalması) bir arada bulunur.',
    'Anestezi Altında Gerçekçi Beklenti: Preoperatif iyi hidrate edilmiş ve kronik ilaçlarını almış izole POTS hastalarının büyük çoğunluğu genel anesteziyi stabil tolere eder; ancak hipovolemi, ani ters Trendelenburg/oturur pozisyon, yüksek tek-doz spinal sempatoliz ve taşikardi tetikleyici ilaçlar intraoperatif derin taşikardi (130–160/dk) ve postoperatif dirençli ortostatik senkopa yol açar.',
  ],
  severityClassification: {
    title: 'POTS Alt Tipleri ve Long COVID Otonom Disfonksiyonu Klinik Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Hipovolemik / Nöropatik POTS (En Sık)',
        criteria:
          'Ortostatik KH ↑ ≥ 30/dk (KB düşmeden), venöz göllenme, akrosiyanoz, yorgunluk; Fludrokortizon / Midodrin / Piridostigmin / İvabradin / yüksek tuz-sıvı kullanır.',
        anestheticImplication:
          'Pre-op 500–1000 mL dengeli IV kristalloid yüklemesi, kompresyon çorabı, sabah ilaç devamı, Fenilefrin (Efedrin ✕!) ve yavaş pozisyon değişikliğiyle mükemmel seyreder.',
      },
      {
        stage: 'Fenotip 2 — Hiperadrenerjik POTS',
        criteria:
          'Ortostatik KH ↑ ≥ 30/dk + SKB ↑ ≥ 10 mmHg, çarpıntı, tremor, terleme, anksiyete, migren; Propranolol, İvabradin veya Klonidin/Metildopa kullanır.',
        anestheticImplication:
          'Klonidin/β-bloker ASLA kesilmez! Ketamin, Efedrin, Desfluran hızlı artışı ve adrenalinli lokal anesteziklerden kaçınılır; Deksmedetomidin ve Esmolol çok etkilidir.',
      },
      {
        stage: 'Fenotip 3 — Long COVID (PASC) Otonom Disfonksiyonu ± PEM (ME/CFS)',
        criteria:
          'COVID-19 sonrası ≥ 12 hafta süren POTS/IST, ortostatik intolerans, egzersiz intoleransı, beyin sisi, PEM, olası kardiyopulmoner/küçük lif tutulumu.',
        anestheticImplication:
          'Elektif cerrahi öncesi göğüs ağrısı/dispne varsa EKO/EKG/pulmoner tarama! Pre-op IV hidrasyon, stres/ağrı minimizasyonu ve post-op kademeli mobilizasyon (PEM alevlenmesi ✕!).',
      },
      {
        stage: 'Fenotip 4 — Kompleks Triad (POTS + hEDS + MCAS ± Gastroparezi)',
        criteria:
          'Eklem hipermobilitesi/subluksasyon, sık kızarma/ürtiker/ilaç intoleransı (MCAS), erken doyma/kusma (gastroparezi).',
        anestheticImplication:
          'MCAS için H₁+H₂ antihistaminik/kromolin devam + histamin salgılatıcılar (Morfin/Atrakuryum) ✕; hEDS’te nazik entübasyon/eklem yastıklama & LA blok doğrulaması; gastroparezide gastrik USG / aspirasyon koruması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kısa Açlık & Preoperatif IV İzotonik Hidrasyon (500–1000 mL — En Etkili Müdahale!)',
      content:
        'POTS ve Long COVID hastalarında gece boyu açlık intravasküler hacmi hızla düşürerek sabah şiddetli sinüs taşikardisi ve presenkop oluşturur. Hasta mümkünse günün ilk vakasına alınır, cerrahiye 2 saat kalana kadar berrak elektrolitli sıvı içmesine izin verilir ve preoperatif bekleme alanında indüksiyondan önce 500–1000 mL dengeli izotonik kristalloid (Laktatlı Ringer / İzolit-S) yüklenir.',
    },
    {
      number: 2,
      title: 'Kronik POTS İlaçlarını Ameliyat Sabahı Sürdür (İvabradin · β-Bloker · Fludrokortizon · Klonidin)',
      content:
        'İvabradin, β-blokerler (Propranolol/Metoprolol), Fludrokortizon (preop K⁺ kontrolü!), Piridostigmin (Sugammadeks hazır!) ve hiperadrenerjik POTS’ta Klonidin ameliyat sabahı bir yudum suyla verilir. Yalnızca Midodrin’in supin hipertansiyon eğilimi olan hastalarda sabah dozu bireyselleştirilir (supin HT yoksa genellikle devam edilir veya intraop Fenilefrinle yönetilir).',
    },
    {
      number: 3,
      title: 'Taşikardi Tetikleyicileri ✕ — Hipotansiyonda Saf α₁ Fenilefrin, NMB’de Sugammadeks!',
      content:
        'Efedrin, Ketamin, Atropin, Glikopirolat ve Neostigmin+Atropin kombinasyonu POTS’ta kontrolsüz taşikardi (140–170/dk) ve çarpıntı krizi tetikler. İntraoperatif hipotansiyonda 1. tercih saf α₁-agonist Fenilefrin (veya düşük doz Noradrenalin), NMB geri dönüşünde ise otonomik hız artışı yapmayan Rokuronyum + Sugammadeks’tir. Hiperadrenerjik POTS’ta lokal anestezik içi yüksek doz adrenalinden de kaçınılır.',
    },
    {
      number: 4,
      title: 'Pozisyonlama, Kompresyon Çorabı & Rejyonal / Obstetrik Anestezi Nüansı',
      content:
        'Ameliyathanede ani baş yukarı/ters Trendelenburg veya oturur pozisyon değişikliklerinden kaçınılır; dereceli kompresyon çorabı perioperatif giyilebilir. Rejyonal ve obstetrik anestezi POTS’ta kontrendike değildir — ancak ani tek-doz yüksek spinal sempatoliz yerine yavaş titre edilen düşük doz epidural (veya düşük doz spinal + proaktif Fenilefrin infüzyonu + sıvı yüklemesi) çok daha stabil hemodinami sağlar.',
    },
    {
      number: 5,
      title: 'POTS–hEDS–MCAS–Gastroparezi Taramasını Atla(ma)!',
      content:
        'Preoperatif değerlendirmede mutlaka şu üç soru sorulur: (1) Eklem hipermobilitesi/hEDS var mı? (Nazik TME/servikal hava yolu, eklem yastıklaması, rejyonal blokta yetersiz lokal anestezik etkisine karşı uyanıklık!); (2) MCAS var mı? (H₁/H₂ antihistaminiklere devam, Morfin/Atrakuryum/Mivakuryum ve bilinen tetikleyici koruyuculardan kaçınma, çekili Adrenalin hazır!); (3) Gastroparezi var mı? (Gastrik USG / aspirasyon koruması!).',
    },
    {
      number: 6,
      title: 'Long COVID / Post-Viral Otonomik Hastalarda Kardiyopulmoner Güvenlik & PEM Koruması',
      content:
        'Long COVID hastasında açıklanamayan göğüs ağrısı, yeni efor dispnesi veya dinlenme taşikardisi varsa elektif cerrahi öncesi miyokardit, perikardit, pulmoner emboli ve akciğer parankim sekeli dışlanır. Postoperatif dönemde PACU’da ek IV hidrasyon sağlanır, agresif erken egzersiz/ayağa kaldırma yerine kademeli yatak başı yükseltme ve enerji koruyucu bakım uygulanarak PEM alevlenmesi (“crash”) önlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İntravasküler Hacim & Ön Yük (En Kritik Hedef!)',
      direction: 'up',
      target: 'Pre-Op 500–1000 mL Dengeli Kristalloid + İntraop Övolemi (Post-Op Ek Sıvı!)',
      rationale: 'Hipovolemi POTS ve Long COVID taşikardisinin birincil sürücüsüdür; erken sıvı dolumu hemodinamik dalgalanmayı belirgin azaltır.',
    },
    {
      parameter: 'Kalp Hızı & Kan Basıncı',
      direction: 'stable',
      target: 'KH < 100–110/dk · OAB ≥ 65 mmHg (Saf α₁ Fenilefrin; Taşikardide Esmolol / Deksmedetomidin)',
      rationale: 'Taşikardi diyastolik dolumu bozarak semptomları ve hipotansiyonu derinleştirir; refleks bradikardi sağlayan Fenilefrin hem basıncı hem hızı düzeltir.',
    },
    {
      parameter: 'Pozisyon & Isı (Sıcak Ortam Vazodilatasyonu!)',
      direction: 'stable',
      target: 'Yavaş Pozisyonlama · Aşırı Isıtmadan Kaçınma (36,2–36,8 °C) · Kompresyon Çorabı',
      rationale: 'POTS hastalarında aşırı sıcak ortam periferik venöz vazodilatasyonu artırarak PACU’da presenkop ve taşikardiyi tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Efedrin, Ketamin & Rutin Atropin / Glikopirolat',
        detail: 'Doğrudan β-adrenerjik veya vagolitik etkiyle şiddetli sinüs taşikardisi (140–170/dk), çarpıntı ve hiperadrenerjik POTS atağı tetikler.',
        alternative: 'Hipotansiyonda saf α₁ Fenilefrin veya düşük doz Noradrenalin; sedasyon/analjezide Propofol, Fentanil/Remifentanil ve Deksmedetomidin',
      },
      {
        agent: 'Neostigmin + Atropin / Glikopirolat (Rutin NMB Reversal)',
        detail: 'Antikolinerjik bileşen POTS hastasında uzun süreli rahatsız edici taşikardi ve aritmi tetikleyebilir.',
        alternative: 'Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Histamin Salgılatıcı Ajanlar (Morfin, Atrakuryum, Mivakuryum) — Özellikle Eşlikçi MCAS’ta!',
        detail: 'Mast hücre degranülasyonuyla kızarma, bronkospazm, derin vazodilatasyon ve şiddetli refleks taşikardi oluşturur.',
        alternative: 'Fentanil / Remifentanil / Hidromorfon; Rokuronyum / Sisatrakuryum',
      },
      {
        agent: 'Yüksek Doz Adrenalinli Lokal Anestezikler (Özellikle Hiperadrenerjik POTS’ta!)',
        detail: 'Sistemik emilim ani taşikardi, panik benzeri titreme ve kan basıncı dalgalanması oluşturur.',
        alternative: 'Adrenalinsiz (saf) lokal anestezik (Ropivakain / Bupivakain / Lidokain)',
      },
    ],
    caution: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi & Dik Ters Trendelenburg / Oturur Pozisyon',
        detail: 'Ani geniş sempatik blokaj veya hızlı venöz göllenme derin hipotansiyon ve şiddetli refleks taşikardi oluşturur.',
        alternative: 'Yavaş titre düşük doz epidural (veya düşük doz spinal + önceden 500–1000 mL sıvı + profilaktik Fenilefrin infüzyonu)',
      },
      {
        agent: 'İvabradin & QTc Uzatan İlaçlar (Ondansetron, Amiodaron, Haloperidol)',
        detail: 'İvabradin bradikardi zemininde QTc uzamasını potansiyalize edebilir; CYP3A4 inhibitörleriyle etkileşir.',
        alternative: 'Preop EKG’de QTc kontrolü + standart 4 mg Ondansetron (Deksametazon ile güvenli ikili POBK)',
      },
      {
        agent: 'Propofol Bolus İndüksiyonu & Hızlı Artırılan Desfluran',
        detail: 'Yüksek bolus Propofol hipovolemik hastada vazodilatasyon; hızlı Desfluran sempatik taşikardi yapabilir.',
        alternative: 'Pre-op 500–1000 mL IV sıvı sonrası yavaş titre Propofol (veya Etomidat) + Sevofluran / Propofol TIVA',
      },
    ],
    preferred: [
      {
        agent: 'Pre-Op 500–1000 mL Dengeli Kristalloid + Fenilefrin İnfüzyonu / Mikrobolus',
        detail: 'Ön yükü doldurur ve saf α₁-vazokonstriksiyonla hem kan basıncını korur hem barorefleks yoluyla taşikardiyi yatıştırır.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Fentanil / Remifentanil + Rokuronyum / Sugammadeks',
        detail: 'Histamin salmadan ve vagolitik taşikardi tetiklemeden son derece stabil anestezi sağlar.',
      },
      {
        agent: 'Deksmedetomidin & Esmolol (Özellikle Hiperadrenerjik POTS’ta)',
        detail: 'Sempatik aşırı aktiviteyi, anksiyete kaynaklı taşikardiyi ve uyanma sırasındaki çarpıntıyı güvenle yatıştırır.',
      },
      {
        agent: 'Adrenalinsiz Rejyonal / Yavaş Titre Epidural + İkili POBK Profilaksisi (Ondansetron + Deksametazon)',
        detail: 'Postoperatif bulantı-kusma kaynaklı dehidratasyonu ve opioid yükünü önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İvabradin & β-Blokerler (Propranolol, Metoprolol, Bisoprolol)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla devam edilir; post-op ilk saatlerde yeniden başlanır',
        rationale: 'Rebound sinüs taşikardisi ve şiddetli ortostatik intolerans alevlenmesini önler.',
      },
      {
        drugClass: 'Fludrokortizon (Mineralokortikoid) & Piridostigmin',
        action: 'continue',
        actionLabel: 'SABAH DEVAM (FLUDROKORTİZONDA K⁺ BAK · PİRİDOSTİGMİNDE SUGAMMADEKS!)',
        timing: 'Ameliyat sabahı devam edilir; Fludrokortizon alanlarda preop potasyum görülür',
        rationale: 'Plazma hacmini ve nöropatik otonomik tonusu korur.',
      },
      {
        drugClass: 'Klonidin / Metildopa (Hiperadrenerjik POTS) & H₁ / H₂ Antihistaminikler (MCAS)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Klonidin asla ani kesilmez (rebound HT/taşikardi!); MCAS ilaçları (Setirizin, Famotidin, Montelukast, Kromolin) kesintisiz sürdürülür',
        rationale: 'Hiperadrenerjik rebound krizi ve intraoperatif mast hücre degranülasyonunu engeller.',
      },
      {
        drugClass: 'Midodrin (Oral α₁-Agonist)',
        action: 'individualize',
        actionLabel: 'SUPİN HİPERTANSİYON YOKSA DEVAM · VARSA SABAH ATLA (İNTRAOP FENİLEFRİN)',
        timing: 'Kısa yarı ömürlüdür (~3–4 saat); supin HT eğilimi yoksa devam edilebilir, varsa intraop IV Fenilefrinle yönetilir',
        rationale: 'Hem ortostatik desteği hem supin kan basıncı güvenliğini dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Long COVID Hastasında Araştırılmamış Yeni Göğüs Ağrısı, Açıklanamayan Efor Dispnesi, Şüpheli Miyokardit/Perikardit veya Yeni Akut COVID-19 Enfeksiyonu',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Kardiyoloji / Göğüs Değerlendirmesi (EKO, Troponin, EKG, Solunum)',
      detail: 'Long COVID otonom disfonksiyonu tanısı konmadan önce yapısal kardiyopulmoner sekel ve tromboemboli mutlaka dışlanmalıdır.',
    },
    {
      condition: 'Tanısı Net, Kronik İlaçları Stabil POTS veya Kardiyopulmoner Taraması Normal Long COVID Otonom Disfonksiyonu',
      decision: 'proceed',
      decisionLabel: 'Pre-Op IV Hidrasyon (500–1000 mL), İlaç Devamı ve Fenilefrin / Sugammadeks Planıyla Devam',
      detail: 'Elektif cerrahi ertelenmez; çoğu hasta doğru hidrasyon ve ajan seçimiyle sorunsuz derlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'POTS alt tipi (hipovolemik / nöropatik / hiperadrenerjik), Long COVID öyküsü ve PEM/yorgunluk şiddeti, günlük sıvı/tuz hedefi, kronik ilaçlar (İvabradin, β-bloker, Fludrokortizon, Midodrin, Piridostigmin, Klonidin), eşlikçi hEDS (boyun/TME instabilitesi, lokal anestezik direnci), MCAS (ilaç/lateks tetikleyicileri!) ve gastroparezi semptomları sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (istirahat hızı ve QTc — özellikle İvabradin alanlarda!), elektrolitler (Fludrokortizon hipokalemisi!), ferritin/hemogram (anemi taşikardiyi kötüleştirir!). Long COVID’de kardiyopulmoner semptom varsa TTE, BNP/troponin ve akciğer grafisi/SFT.',
      ],
      optimizationAndConsults: [
        'Günün erken vakası olarak planlama, 2 saat öncesine kadar berrak elektrolitli sıvı izni, preoperatif 500–1000 mL dengeli IV kristalloid yüklemesi ve tüm kronik POTS/MCAS ilaçlarının ameliyat sabahı verilmesi sağlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Sevofluran veya Propofol TIVA + Fentanil/Remifentanil + Rokuronyum/Sugammadeks (histamin salgılatıcısız ve vagolitiksiz!); uygun cerrahilerde adrenalinsiz periferik blok veya yavaş titre düşük doz epidural (ani yüksek spinal ✕!).',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyon EKG, NIBP (sık aralık), SpO₂, EtCO₂, kantitatif TOF ve ısı izlemi; ağır hiperadrenerjik POTS, majör kanamalı cerrahi veya dik pozisyonlu girişimlerde invaziv arter hattı.',
      ],
      airwayManagement: [
        'hEDS eşlik ediyorsa nazik boyun/TME manipülasyonu ve videolaringoskopi; gastroparezi varsa gastrik USG ve aspirasyon korumalı indüksiyon (Rokuronyum).',
      ],
      inductionAndMaintenance: [
        'Pre-op 500–1000 mL IV sıvı sonrası yavaş titre indüksiyon; hipotansiyonda saf α₁ Fenilefrin (Efedrin ✕!), hiperadrenerjik taşikardide Esmolol veya Deksmedetomidin; ikili POBK profilaksisi (Ondansetron + Deksametazon — dehidratasyon önleme!).',
      ],
      ventilationFluidPosition: [
        'Yavaş pozisyon değişiklikleri, dereceli kompresyon çorabı, aşırı ısıtmadan kaçınarak normotermi (36,2–36,8 °C) ve hEDS’te eklem yastıklaması.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 (Neostigmin+Atropin ✕!), sakin ve ağrısız uyanma (gerekirse düşük doz Deksmedetomidin), PACU’da serin-konforlu ortam ve ek IV sıvı devamı.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Çoğu stabil POTS/Long COVID hastası standart PACU sonrası servise çıkabilir; ancak dirençli taşikardi, senkop veya ağır MCAS/hiperadrenerjik alevlenme varsa uzatılmış monitörlü izlem/HDU planlanır.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + adrenalinsiz lokal infiltrasyon/rejyonal + MCAS yoksa NSAİİ; opioid gerekiyorsa Morfin yerine Fentanil/Hidromorfon).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Bulantı nedeniyle oral alamayan hastalarda IV sıvı desteği sürdürülür; ilk ayağa kalkma kademeli (önce yatak başı yükseltme → kenarda oturma → kompresyon çorabıyla yürüme) yapılır. Long COVID / PEM hastalarında zorlamalı erken egzersiz yerine enerji koruyucu tempo uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pots-long-covid-obstetric-and-mcas',
      title: 'İki Sık Klinik Senaryo: POTS’ta Obstetrik Anestezi & Long COVID PEM / MCAS Yönetimi',
      badge: 'Obstetrik & Long COVID',
      tone: 'indigo',
      items: [
        'Gebelik & Doğum Analjezisi (POTS): Gebelikte fizyolojik plazma hacmi artışı bazı POTS hastalarını rahatlatsa da doğum ağrısı ve kanama şiddetli taşikardi/presenkop tetikler. Erken yerleştirilen, yavaş titre edilen düşük doz lumbar epidural analjezi (ağrı kaynaklı katekolamin deşarjını keser!) + IV kristalloid + proaktif Fenilefrin infüzyonu altın standarttır; sezaryende tek-doz yüksek spinal yerine kombine spinal-epidural (düşük doz intratekal) veya yavaş epidural titrasyon tercih edilir.',
        'Long COVID / PEM & MCAS Alevlenmesinden Korunma: Cerrahi stres, uyku bozukluğu, açlık ve aşırı sıcak ortam Long COVID hastalarında 1–2 hafta sürebilen ağır ortostatik/PEM çöküşü (“crash”) yapabilir. Pre-op ve post-op ek IV izotonik sıvı, kusursuz POBK kontrolü, sakin uyanma, MCAS antihistaminiklerinin kesilmemesi ve kademeli taburculuk mobilizasyonu bu çöküşü dramatik biçimde azaltır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'POTS / Long COVID Hastasında İntraoperatif Şiddetli Taşikardi-Hipotansiyon Atağı veya MCAS Reaksiyonu',
    subtitle: 'İlk 60 Saniyede Hacim Dolumu, Saf α₁ Vazokonstriksiyon ve Ayırıcı Tanı',
    triggers: [
      'Hipovolemi, kanama, dik ters Trendelenburg veya tek-doz yüksek spinal sempatoliz',
      'Efedrin, Ketamin, Atropin/Glikopirolat veya adrenalinli lokal anestezik uygulaması',
      'Eşlikçi MCAS’ta histamin salgılatıcı ilaç (Morfin, Atrakuryum, Vankomisin, NSAİİ) teması',
    ],
    recognition: [
      'POTS ATAĞI: Ani sinüs taşikardisi (130–165/dk) ± hipotansiyon, ancak döküntü/bronkospazm yok; sıvı ve Fenilefrin’e hızla yanıt verir.',
      'MCAS / ANAFİLAKTOİD REAKSİYON: Taşikardi + refrakter hipotansiyon + yaygın kızarma (flushing)/ürtiker veya yüksek hava yolu basıncı/bronkospazm!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ KES & POZİSYONU DÜZLE: Başı düzle/hafif Trendelenburg ver, olası tetikleyici ilacı durdur; gizli kanama, hipoksi, ağrı ve yüzeyel anesteziyi hızla dışla.',
      '2. POTS TAŞİKARDİ / HİPOTANSİYON İSE: Hızlı 500 mL dengeli izotonik kristalloid bolusu + saf α₁-agonist IV Fenilefrin (50–100 µg bolus → infüzyon; Efedrin ✕!) uygula. Övolemiye rağmen hiperadrenerjik sinüs taşikardisi (> 130/dk) sürüyorsa kısa etkili IV Esmolol (0,5 mg/kg) titre et.',
      '3. MCAS / BRONKOSPAZM / KIZARIKLIK EŞLİK EDİYORSA: Anafilaksi gibi yönet — düşük dozdan titre IV Adrenalin (10–50 µg), yoğun kristalloid, IV H₁ (Feniramin) + H₂ bloker + IV Hidrokortizon/Metilprednizolon uygula ve serum triptaz örneği al.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=anaphylaxis',
    portalEmergencyLabel: 'Anafilaksi & Hemodinamik Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'POTS alt tipi (hipovolemik/nöropatik/hiperadrenerjik), Long COVID/PEM durumu ve eşlikçi hEDS / MCAS / gastroparezi sorgulandı',
    'Kısa berrak sıvı açlığı ve indüksiyon öncesi 500–1000 mL dengeli izotonik IV kristalloid yüklemesi tamamlandı',
    'Kronik İvabradin, β-bloker, Fludrokortizon (K⁺!), Piridostigmin, Klonidin ve MCAS antihistaminikleri ameliyat sabahı verildi',
    'Efedrin, Ketamin, Atropin/Neostigmin ve (MCAS’ta) Morfin/Atrakuryum dışlandı; Fenilefrin ve Rokuronyum + Sugammadeks hazırlandı',
    'Yavaş pozisyonlama, kompresyon çorabı, ikili POBK profilaksisi ve post-op ek IV hidrasyon + kademeli mobilizasyon planlandı',
  ],
  contextualLinks: [
    {
      label: 'Sinüs Taşikardisi & Uygunsuz Sinüs Taşikardisi — IST (Ayırıcı Tanı & İvabradin)',
      href: '#arac=comorbidities&sub=sinus-tachycardia',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Çoklu Sistem Atrofisi — MSA (ORPHA:102 · Ortostatik Hipotansiyon vs POTS Ayırımı)',
      href: '#arac=comorbidities&sub=multiple-system-atrophy',
      badge: 'Öksüz · Otonomi',
    },
    {
      label: 'Deksmedetomidin Protokolü (Hiperadrenerjik POTS’ta Sempatoliz & Anksiyoliz)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Övolemik Hiperadrenerjik Taşikardi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Dirençli Hipotansiyonda Direkt Vazopresör)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Atropin / Neostigmin Taşikardisi Olmadan Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Raj SR, Guzman JC, Harvey P, et al. Canadian Cardiovascular Society Position Statement on Postural Orthostatic Tachycardia Syndrome (POTS) and Related Disorders of Orthostatic Intolerance. Can J Cardiol. 2020;36(3):357–372.',
      type: 'guideline',
      note: 'POTS tanı kriterleri (≥ 30/dk, gençte ≥ 40/dk), üç fenotip, İvabradin/β-bloker/Fludrokortizon/Midodrin/Piridostigmin farmakolojisi ve sıvı-tuz yönetimi.',
    },
    {
      citation:
        'Gluckman TJ, Bhave NM, Allen LA, et al. 2022 ACC Expert Consensus Decision Pathway on Cardiovascular Sequelae of COVID-19 in Adults: Myocarditis and Other Myocardial Involvement, Post-Acute Sequelae of SARS-CoV-2 Infection, and Return to Play. J Am Coll Cardiol. 2022;79(17):1717–1756.',
      type: 'guideline',
      note: 'Long COVID (PASC) kardiyovasküler ve otonomik sekelleri, POTS fenotipi, miyokardit/pulmoner dışlama ve kademeli rehabilitasyon.',
    },
    {
      citation:
        'Rabbitts JA, Groenewald CB, Jacob AK, Low PA, Curry TB. Postural Orthostatic Tachycardia Syndrome and General Anesthesia: A Series of 13 Cases. J Clin Anesth. 2011;23(5):384–392 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Preoperatif IV sıvı yüklemesi, kronik ilaç devamı, Fenilefrin tercihi, Efedrin/Ketamin/Atropin’den kaçınma, obstetrik epidural ve hEDS/MCAS dikkat noktaları.',
    },
  ],
};
