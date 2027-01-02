import { ComorbidityDefinition } from '../../types/comorbidities';

export const mayHegglinAnomaly: ComorbidityDefinition = {
  id: 'may-hegglin-anomaly',
  name: 'May-Hegglin Anomalisi & MYH9-İlişkili Hastalık (ORPHA:182050 / 850 · Dev Trombositler · Yalancı Düşük Otomatik Sayaç · Normal Fonksiyon · Nefrit / KBH & İşitme Kaybı)',
  englishName: 'May-Hegglin Anomaly & MYH9-Related Disease (ORPHA:182050 / 850)',
  shortCode: 'May-Hegglin (MYH9)',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['renal_elektrolit', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:182050',
  aliases: [
    'May-Hegglin',
    'May-Hegglin Anomaly',
    'May-Hegglin Anomalisi',
    'MYH9',
    'MYH9-Related Disease',
    'MYH9-RD',
    'Fechtner Sendromu',
    'Epstein Sendromu',
    'Sebastian Sendromu',
    'Makrotrombositopeni',
    'Dev Trombosit',
    'Döhle Cisimciği',
    'ORPHA:182050',
    'ORPHA:850',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:182050 / 850) · 1 NUMARALI TUZAK: Dev Trombositler Otomatik Sayaçta YALANCI DÜŞÜK Çıkar (Manuel/Optik Sayım Bak!)',
      tone: 'rose',
    },
    {
      label: 'Trombosit Fonksiyonu Çoğunlukla NORMAL! Gereksiz Transfüzyon / Erteleme / ITP Steroidi ✕ · Pre-Op Eltrombopag & TXA!',
      tone: 'amber',
    },
    {
      label: 'Ekstra-Hematolojik Tarama ŞART: %25–30 Progresif Nefrit / KBH (NSAİİ ✕!) · %50 İşitme Kaybı (Ototoksik ✕!) · Katarakt!',
      tone: 'indigo',
    },
    {
      label: 'Benign Persistan AST/ALT Yüksekliği (~%50) · Nöraksiyel Yalnız GERÇEK Plt ≥ 70–80 bin + Kanama Öyküsü Yok + ROTEM/TEG ile!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'EHA / ISTH MYH9-RD Consensus (Blood / Haematologica) · Orphanet (ORPHA:182050 / 850) · Stoelting 8th Ed.',
  summary:
    'MYH9 genindeki otozomal dominant mutasyonlarla oluşan May-Hegglin anomalisi ve MYH9-ilişkili hastalık spektrumu (ORPHA:182050 / 850 — Sebastian, Fechtner, Epstein); periferik yaymada dev trombositler (makrotrombositopeni) ve nötrofillerde Döhle benzeri inklüzyon cisimcikleri ile seyreder. Anestezideki en kritik tuzak, standart otomatik empedans sayaçlarının dev trombositleri eritrosit sanıp trombosit sayısını olduğundan çok düşük (yalancı ağır trombositopeni!) raporlamasıdır — gerçek manuel/optik sayım + ROTEM/TEG ile gereksiz transfüzyondan kaçınılır; eşlik eden progresif nefrit/KBH (%25–30) ve işitme kaybı (%50) mutlaka taranır.',
  redFlagBanner: {
    title: 'May-Hegglin Anomalisi & MYH9 Hastalığında (ORPHA:182050 / 850) 5 Kritik Anestezi Kuralı',
    message:
      '1) OTOMATİK TROMBOSİT SAYACI YALANCI DÜŞÜKTÜR — Manuel / Optik / İmmünofloresan Sayım & Periferik Yayma Olmadan Karar Verme!: Eritrosit büyüklüğündeki dev trombositler (MPV > 12–15 fL) standart empedans sayaçlarında sayım dışı kalır — cihaz “Plt 22.000/µL” raporlarken hastanın gerçek trombosit sayısı 70–110.000/µL olabilir! Üstelik dev trombositlerin agregasyon ve pıhtı gücü (ROTEM EXTEM/FIBTEM!) çoğunlukla NORMALDİR → otomatik cihaza bakarak refleksle gereksiz trombosit transfüzyonu yapma (alloimmünizasyon!) veya elektif vakayı gereksiz yere iptal etme! 2) Cerrahi & Nöraksiyel Eşiklerinde GERÇEK Sayı + Kişisel Kanama Öyküsü + Pre-Op Eltrombopag: Hastaların çoğunda kanama eğilimi yok veya hafiftir (yanlışlıkla ITP sanılıp steroid/splenektomi almış olabilirler!). Gerçek manuel/optik Plt ≥ 50.000/µL majör cerrahi için (nöroşirürji ≥ 100.000/µL!) hedeflenir; gerçek Plt < 50 bin olan elektif vakalarda cerrahiden 2–3 hafta önce kısa süreli oral ELTROMBOPAG (TPO reseptör agonisti!) trombositleri güvenle yükseltip transfüzyon ihtiyacını ortadan kaldırır! Nöraksiyel blok yalnızca GERÇEK Plt ≥ 70–80.000/µL, normal ROTEM/TEG, negatif kanama öyküsü ve hematoloji onayıyla değerlendirilir! 3) %25–30 Progresif MYH9 Nefropatisi (KBH / SDBY — Epstein & Fechtner Spektrumu!) — NSAİİ ve Nefrotoksikler KESİN ✕: Proteinürik glomerülonefrit genç erişkinlikte SDBY’ye ilerleyebilir! Pre-op kreatinin/eGFR ve idrar protein/kreatinin oranı mutlaka kontrol edilir; hem böbrek koruması hem trombosit fonksiyonu için NSAİİ’ler, Aspirin ve nefrotoksikler KESİN ✕! 4) %50 Sensörinöral İşitme Kaybı (Ototoksik İlaçlar ✕!) & Presenil Katarakt (%15–20): İlerleyici yüksek frekanslı işitme kaybı nedeniyle aminoglikozidler (Gentamisin/Amikasin), Vankomisin yüksek çukur düzeyleri ve yüksek doz loop diüretiklerden (Furosemid!) kaçın; hastanın işitme cihazını indüksiyona dek kulağında bırak! 5) Benign Persistan Karaciğer Enzim (AST / ALT / GGT) Yüksekliği (~%50) Tuzağı: MYH9-RD hastalarının yarısında kronik, asemptomatik, siroza ilerlemeyen hafif-orta (2–4×) AST/ALT/GGT yüksekliği görülür — sentez fonksiyonları (INR, albümin, bilirubin) ve hepatik USG normalse yalnızca bu benign enzim yüksekliği nedeniyle elektif cerrahiyi GEREKSİZ ERTELEME!',
  },
  cockpitHighlights: [
    {
      label: 'Otomatik Sayaç Tuzağı!',
      value: 'Manuel / Optik Sayım + ROTEM',
      detail: 'Dev trombositler cihazda eritrosit sanılır → yalancı 20 bin! Gerçek manuel/optik (CD41/61) sayım & pıhtı gücü (ROTEM) bak!',
      tone: 'rose',
    },
    {
      label: 'Hemostaz & Eltrombopag',
      value: 'Normal Fonksiyon · TXA / TPO',
      detail: 'Çoğu hasta hafif/hiç kanamaz! Elektifte gerçek Plt < 50 binse 2–3 hf önce Eltrombopag; gereksiz trombosit transfüzyonu ✕!',
      tone: 'amber',
    },
    {
      label: 'Böbrek & İşitme Koruması',
      value: '%30 Nefrit · %50 İşitme Kaybı',
      detail: 'Pre-op kreatinin + proteinüri bak; NSAİİ & aminoglikozid/yüksek Furosemid kesin ✕! İşitme cihazını indüksiyona dek koru!',
      tone: 'indigo',
    },
    {
      label: 'Nöraksiyel & Benign KCFT',
      value: 'Gerçek Plt ≥ 70–80 · AST/ALT ↑',
      detail: 'Nöraksiyel yalnız gerçek Plt ≥ 70–80 bin + normal ROTEM + kanama öyküsü yoksa! İzole benign AST/ALT yüksekliğinde erteleme ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'MYH9 Geni, Dev Trombositler & Döhle Benzeri İnklüzyonlar: MYH9 geni non-kas miyozin ağır zincir IIA (NMMHC-IIA) proteinini kodlar. Mutasyonu megakaryositlerden pro-trombosit tomurcuklanmasını bozarak az sayıda ama DEV boyutlu (4–10 µm, eritrosit kadar büyük!) trombositler (makrotrombositopeni) ve nötrofil sitoplazmasında soluk mavi Döhle benzeri inklüzyon cisimcikleri oluşturur.',
    'Otomatik Sayaç Artefaktı vs Gerçek Hemostatik Kapasite: Standart empedans hematoloji cihazları boyut eşiği (2–20 fL) üzerinden trombosit saydığı için dev trombositleri kırmızı kan hücresi havuzuna atar ve trombosit sayısını olduğundan %50–70 daha düşük raporlar! Oysa toplam trombosit kütlesi (plateletcrit) ve GPIb/GPIIb-IIIa reseptör yoğunluğu çoğunlukla korunduğundan in vivo hemostaz şaşırtıcı biçimde iyidir (ROTEM EXTEM MCF sıklıkla normal/sınırdadır!).',
    'Ekstra-Hematolojik Sendromik Tutulum (May-Hegglin · Sebastian · Fechtner · Epstein): Eskiden 4 ayrı sendrom sanılan bu tablolar aslında aynı MYH9 geninin fenotipleridir — zamanla (genellikle çocukluk–genç erişkinlikte) sensörinöral işitme kaybı (~%50), glomerüler bazal membran bozukluğuyla proteinürik nefrit/KBH (~%25–30), presenil katarakt (~%15–20) ve benign non-progresif AST/ALT/GGT yüksekliği (~%50) gelişebilir.',
    'Yanlış ITP Tanısı & Splenektomi Öyküsü: Otomatik cihazda düşük trombosit görüldüğü için birçok MYH9 hastasına geçmişte yanlışlıkla ITP tanısı konup etkisiz yüksek doz steroid (HPA baskılanması!) veya gereksiz splenektomi (OPSI riski!) uygulanmış olabilir — bu geçmiş mutlaka sorgulanmalıdır!',
  ],
  severityClassification: {
    title: 'MYH9 / May-Hegglin Gerçek Trombosit Sayısı & Organ Tutulumuna Göre Anestezi Risk Matrisi',
    rows: [
      {
        stage: 'Grup 1 — Hafif / Kompanse May-Hegglin (Gerçek Manuel/Optik Plt > 50–80 bin · Kanama Yok · Böbrek Normal)',
        criteria:
          'Otomatik sayaç 20–40 bin gösterse bile manuel/optik sayım > 50–80 bin ve ROTEM normal.',
        anestheticImplication:
          'GEREKSİZ TRANSFÜZYON & ERTELEME YAPMA! Standart anestezi + NSAİİ ✕ (+ mukozal işlemde TXA); gerçek Plt ≥ 70–80 binse nöraksiyel bireysel!',
      },
      {
        stage: 'Grup 2 — Orta–Ağır Gerçek Trombositopeni (Gerçek Plt < 50 bin) — Elektif Majör Cerrahi / Doğum',
        criteria:
          'Manuel/optik sayım gerçekten < 50 bin ve/veya mukozal kanama öyküsü mevcut.',
        anestheticImplication:
          'CERRAHİDEN 2–3 HAFTA ÖNCE ORAL ELTROMBOPAG (hematoloji!) → Plt > 50–80 bin! Acilde lökodeplete aferez trombosit + TXA (DDAVP seçilmiş vakada)!',
      },
      {
        stage: 'Grup 3 — Nöroşirürji · Oküler · KVC Cerrahisi veya Aktif Mukozal / Cerrahi Kanama',
        criteria:
          'Kritik kanama alanı (hedef gerçek Plt ≥ 100.000/µL) veya aktif kanama.',
        anestheticImplication:
          'Lökodeplete tek donör aferez trombosit (gerçek Plt ≥ 100 bin!) + TXA + genel anestezi (nöraksiyel/IM/nazal ✕!).',
      },
      {
        stage: 'Grup 4 — Sendromik MYH9 Tutulumu (Progresif Nefrit / KBH · İşitme Kaybı · Geçmiş Yanlış ITP Steroidi/Splenektomi)',
        criteria:
          'Proteinüri, yükselmiş kreatinin/SDBY, ağır işitme kaybı veya gereksiz geçmiş steroid/splenektomi.',
        anestheticImplication:
          'KBH doz ayarı + NSAİİ & ototoksikler (aminoglikozid/yüksek Furosemid) KESİN ✕! Geçmiş steroidde stres doz Hidrokortizon, splenektomide OPSI önlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Otomatik Sayaçtaki Düşük Trombosite Bakıp Panikleme — Manuel / Optik Sayım, Yayma ve ROTEM/TEG İste',
      content:
        'May-Hegglin hastasında standart tam kan cihazı dev trombositleri sayamadığı için trombosit sayısını dramatik düşük gösterir. Tüm cerrahi, transfüzyon ve nöraksiyel kararlar mutlaka manuel (mikroskobik hemositometre) veya optik/immünofloresan (CD41/CD61) GERÇEK trombosit sayımı, periferik yayma ve yatak başı ROTEM/TEG pıhtı gücü üzerinden verilir!',
    },
    {
      number: 2,
      title: 'Gereksiz Profilaktik Trombosit Transfüzyonundan Kaçın; Elektif Düşük Sayıda Pre-Op Eltrombopag & TXA Kullan',
      content:
        'Trombosit fonksiyonu çoğunlukla normal olduğundan gerçek Plt > 50 bin olan kanama öyküsüz hastalarda rutin transfüzyon yalnızca HLA alloimmünizasyonu yaratır. Gerçek Plt < 50 bin olan elektif majör cerrahilerde 2–3 hafta önceden başlanan oral Eltrombopag (TPO agonisti) trombosit sayısını güvenle artırır; kanama riskli/mukozal işlemlerde TXA 1. basamak adjuvandır.',
    },
    {
      number: 3,
      title: 'Böbreği (Nefrit/KBH) ve İşitmeyi (Sensörinöral Kayıp) Koru — NSAİİ ve Ototoksik Ajanları Kesin Yasakla',
      content:
        'Her MYH9 hastasında ameliyat öncesi kreatinin, eGFR ve idrar protein/kreatinin oranı kontrol edilir (nefrit %25–30!). NSAİİ’ler, Aspirin, aminoglikozidler ve yüksek doz loop diüretikler hem böbrek hem işitme hem de hemostaz açısından kesinlikle yasaktır. İzole benign AST/ALT yüksekliğinde (INR/albümin/USG normalse) cerrahiyi gereksiz erteleme!',
    },
    {
      number: 4,
      title: 'Nöraksiyel Bloğu Yalnız GERÇEK Sayı (≥ 70–80 bin) + Normal ROTEM + Negatif Kanama Öyküsüyle Değerlendir',
      content:
        'Otomatik cihaz sayısına göre değil, doğrulanmış gerçek manuel/optik trombosit ≥ 70–80.000/µL, normal ROTEM/TEG ve kanama öyküsü olmaması koşuluyla (özellikle sezaryen/obstetride hematoloji onayıyla!) nöraksiyel blok bireysel olarak uygulanabilir; gerçek Plt < 50–70 binde veya kanama öyküsünde genel anestezi seçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Gerçek Trombosit Sayısı & Viskoelastik Pıhtı Gücü',
      direction: 'stable',
      target: 'Majör ≥ 50 bin · Nöroşirürji ≥ 100 bin · Nöraksiyel ≥ 70–80 bin (MANUEL / OPTİK Sayım + ROTEM!)',
      rationale:
        'Empedans sayaçları gerçek trombosit kütlesini yansıtmaz; ROTEM EXTEM MCF in vivo trombosit katkısını doğrudan doğrular.',
    },
    {
      parameter: 'Renal & Ototoksik Koruma (MYH9 Sendromik Tutulum)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · Övolemi · NSAİİ / Aminoglikozid / Yüksek Furosemid ✕!',
      rationale:
        'MYH9 proteinürik nefriti ve koklear tutulumu nefrotoksik ve ototoksik hasara karşı aşırı duyarlıdır.',
    },
    {
      parameter: 'Hemostaz Kofaktörleri',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10',
      rationale:
        'Normotermi dev trombositlerin normal adezyon ve agregasyon fonksiyonunu korur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler, Aspirin, Ototoksik İlaçlar (Aminoglikozid · Yüksek Doz Furosemid) & Kanama Riskinde IM Enjeksiyon',
        detail:
          'NSAİİ/Aspirin hem trombosit fonksiyonunu bozar hem MYH9 nefritini hızlandırır; aminoglikozid/yüksek loop diüretik koklear işitme kaybını kalıcı kötüleştirir.',
        alternative: 'Parasetamol (benign hafif AST/ALT yüksekliğinde standart/dikkatli doz!) + titre opioidler; nefrotoksik/ototoksik olmayan β-laktam antibiyotikler.',
      },
      {
        agent: 'Yalnızca Otomatik Cihaz Sayısına Bakarak Gereksiz Trombosit Transfüzyonu veya Yanlış ITP Steroidi',
        detail:
          'Gereksiz transfüzyon HLA alloimmünizasyonu yapar; kortikosteroidler MYH9’da etkisizdir ve yalnızca yan etki üretir.',
        alternative: 'Manuel/optik sayım + ROTEM/TEG; elektif gerçek < 50 binde pre-op Eltrombopag + TXA.',
      },
    ],
    caution: [
      {
        agent: 'Preoperatif Eltrombopag (Tromboz & KCFT!) & Geçmiş Yanlış ITP Tedavisi (Steroid / Splenektomi)',
        detail:
          'Eltrombopag trombositi aşırı yükseltirse tromboz ve KCFT artışı yapabilir; geçmişte yanlış ITP nedeniyle uzun steroid alanlarda HPA baskılanması, splenektomi olanlarda OPSI riski vardır.',
        alternative: 'Eltrombopag’ı hematoloji takibinde cerrahi öncesi 2–3 haftalık kısa kürle kullan; geçmiş steroid/splenektomiyi mutlaka sorgula!',
      },
    ],
    preferred: [
      {
        agent: 'Böbrek ve İşitme Dostu Dengeli Anestezi (Propofol / Sevofluran + Remifentanil / Fentanil) + TXA (Gerekirse) + Parasetamol',
        detail:
          'Nefrotoksik/ototoksik hasar ve trombosit disfonksiyonu oluşturmadan güvenli perioperatif yönetim sağlar.',
      },
      {
        agent: 'Elektif Gerçek Ağır Trombositopenide Pre-Op Eltrombopag · Acil/Kanamada Lökodeplete Tek Donör Aferez Trombosit',
        detail:
          'Alloimmünizasyonu en aza indirirken güvenli hemostatik düzey sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'ACEi / ARB (MYH9 Proteinürik Nefropatisi İçin) & Pre-Op Eltrombopag',
        action: 'individualize',
        actionLabel: 'ACEi / ARB’yi İndüksiyon Hipotansiyonuna Göre Yönet · Eltrombopag’ı Hematoloji Şemasına Göre Tamamla',
        timing: 'Majör cerrahi sabahı ACEi/ARB’ye ara ver (refraktör hipotansiyon ✕!); renal fonksiyon stabilleşince geri başla',
        rationale:
          'ACEi/ARB MYH9 nefropatisinde proteinüriyi azaltan temel nefroprotektif tedavidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Gerçek Manuel/Optik Trombosit Sayısı ve ROTEM Doğrulanmamış (Yalnızca Düşük Otomatik Cihaz Değeri Var) veya Gerçek Plt < 50 bin Olup Pre-Op Eltrombopag / Aferez Trombosit Planı Hazır Değilse',
      decision: 'defer',
      decisionLabel: 'Doğrulama & Hazırlık İçin Kısa Ertele · Manuel/Optik Sayım + ROTEM + Böbrek/İşitme Taraması Yap',
      detail:
        'Gerçek sayım yapılmadan girilen cerrahide ya gereksiz kan ürünü verilir ya da gerçek ağır trombositopeni gözden kaçar.',
    },
    {
      condition: 'Manuel/Optik Sayım + ROTEM Doğrulanmış (Majör ≥ 50 bin veya Eltrombopag/Aferez Planı Hazır), Böbrek Fonksiyonları ve İşitme Değerlendirilmişse (İzole Benign AST/ALT Yüksekliği Engel Değil!)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (NSAİİ / Ototoksik ✕ · Böbrek Koruması · TXA Hazır)',
      detail:
        'Doğru tanı ve gerçek sayım doğrulamasıyla MYH9 hastalarının büyük çoğunluğu sorunsuz ameliyat olur.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kişisel ve ailesel kanama öyküsü (çoğu hasta hafif/asemptomatik!), yanlış ITP nedeniyle geçmiş steroid veya splenektomi öyküsü, işitme kaybı/işitme cihazı, katarakt, ödem/hipertansiyon (nefrit!) ve gebelik durumu sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Periferik yayma (dev trombositler + nötrofil Döhle benzeri inklüzyonları!), MANUEL (hemositometre) veya OPTİK/İMMÜNOFLORESAN (CD41/CD61) gerçek trombosit sayımı, bazal ROTEM/TEG (EXTEM MCF!), PT/aPTT, kreatinin/eGFR + spot idrar protein/kreatinin, KCFT (benign AST/ALT + normal INR/albümin ayrımı!) ve kan grubu.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonuyla gerçek Plt < 50 bin olan elektif vakalarda 2–3 hafta önceden oral Eltrombopag planlanır; nefrit varsa Nefroloji görüşü alınır; gereksiz trombosit isteminden kaçınılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Dengeli Genel Anestezi veya Doğrulanmış Gerçek Plt ≥ 70–80 binde Bireysel Rejyonal/Nöraksiyel: Gerçek sayım ≥ 70–80 bin, ROTEM normal ve kanama öyküsü yoksa hematoloji onayıyla nöraksiyel düşünülebilir; şüpheli veya gerçek < 70 bin vakalarda genel anestezi seçilir.',
      ],
      monitoringAndAccess: [
        'Standart Monitörizasyon + Kanama Riskli Vakada Yatak Başı ROTEM/TEG: Gerçek trombosit < 50 binse US-rehberli tek girişli damar yolları ve atravmatik çalışma uygulanır.',
      ],
      airwayManagement: [
        'Atravmatik Oral Entübasyon (Kör Nazal Girişim ✕!): Gerçek ağır trombositopenide mukozal kanamadan kaçınmak için nazik oral entübasyon tercih edilir.',
      ],
      inductionAndMaintenance: [
        'Nefrotoksik & Ototoksik İlaçlardan Uzak İdame + Gerekirse TXA: Böbrek perfüzyonu (OAB ≥ 65–75 mmHg) korunur; mukozal veya majör kanama riskinde 1 g IV TXA uygulanır; gerçek Plt < 50 bin veya aktif kanama gelişirse lökodeplete aferez trombosit verilir.',
      ],
      ventilationFluidPosition: [
        'Normotermi (≥ 36,5 °C) · Övolemik Dengeli Kristaloid · İşitme İletişimi: Hastanın işitme cihazı indüksiyona dek takılı tutulup derlenme odasında hemen geri takılır.',
      ],
      emergenceAndExtubation: [
        'Yumuşak, Hipertansiyonsuz Ekstübasyon: Kanama riskini ve stres yanıtını azaltan sakin uyanma sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Klinik Kanama, Böbrek (Kreatinin/İdrar Çıkışı) & Eltrombopag Tromboz İzlemi: Gerçek trombosit sayımı gerekirse manuel/optik yöntemle tekrarlanır (otomatik cihaza bakıp post-op panik transfüzyon YAPMA!).',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz Multimodal Analjezi: Parasetamol ve titre opioidler kullanılır; NSAİİ ve Aspirin hem hemostaz hem MYH9 nefriti nedeniyle kesinlikle yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Nefroprotektif ACEi/ARB Devamı & Geçmiş Splenektomi Varsa OPSI Uyanıklığı: Böbrek fonksiyonu stabilleşince ACEi/ARB’ye dönülür; yanlış ITP tanısıyla splenektomi geçirmişse OPSI sepsisi açısından uyanık olunur.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'may-hegglin-anesthesia-pearls',
      title: 'May-Hegglin / MYH9 Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'EHA / ISTH · ORPHA:182050 / 850',
      tone: 'indigo',
      items: [
        '1. “Otomatik Cihaz Plt 18.000 Diyor — Hemen 2 Ünite Trombosit Takalım!” = KLASİK MAY-HEGGLİN TUZAĞI: Empedans sayacı eritrosit büyüklüğündeki dev trombositleri kırmızı hücre sanıp dışlar — periferik yayma ve optik/manuel sayım yapıldığında gerçek sayı 85.000 ve ROTEM MCF 62 mm (tamamen normal!) çıkabilir! Gereksiz trombosit hastayı alloimmünize eder!',
        '2. “AST 110, ALT 135 — Karaciğer Hasarı Var, Ameliyatı Erteleyelim!” Yanılgısı: MYH9-RD hastalarının ~%50’sinde yaşam boyu süren, siroza ilerlemeyen izole benign transaminaz/GGT yüksekliği vardır — INR, albümin, bilirubin ve hepatik USG normalse ameliyatı bu nedenle erteleme!',
        '3. Obstetrik Anestezi İncisi (Gebe May-Hegglin): Gebelikte otomatik trombosit daha da düşük raporlanır — sezaryen veya doğum analjezisi planlarken mutlaka hematolojiden MANUEL/OPTİK sayım + ROTEM iste ve bebeğin de %50 olasılıkla MYH9 taşıyabileceğini (doğum travması/vakum ✕!) obstetrik ekiple paylaş!',
        '4. “Hasta Kulağım Az Duyuyor Dedi, Ameliyatta Gentamisin Verdik” Hatası: MYH9’da koklear non-kas miyozin IIA hasarı nedeniyle hastalar ototoksik ajanlara (aminoglikozid, yüksek doz Furosemid, sisplatin) aşırı hassastır — profilakside daima Sefazolin/β-laktam seç!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'May-Hegglin / MYH9 Hastasında Aktif Cerrahi Kanama veya Akut Nefrit / Böbrek Kötüleşmesi',
    subtitle: 'Aktif Kanamada TXA + Lökodeplete Aferez Trombosit + ROTEM Rehberliği · Böbrek Korumasında NSAİİ / Ototoksik ✕!',
    triggers: [
      'Gerçek ağır trombositopeni (< 30–50 bin) veya yüksek kanamalı cerrahide beklenmedik yaygın cerrahi/mukozal kanama',
      'Altta yatan MYH9 nefritinde intraoperatif hipotansiyon veya nefrotoksik maruziyetle akut-kronik böbrek hasarı',
    ],
    recognition: [
      'AKTİF KANAMA: Cerrahi sahada pıhtı oluşmayan sızıntı, düşen ROTEM EXTEM MCF (FIBTEM normalken!) ve manuel/optik gerçek trombosit < 50 bin.',
      'RENAL KRİZ: Oligüri, yükselen kreatinin/K⁺ ve ağırlaşan proteinüri/ödem.',
    ],
    immediateSteps: [
      '1. YATAK BAŞI ROTEM / TEG + ACİL HEMOSTAZ: Cerrahi hemostaz + 1 g IV Traneksamik Asit (TXA) uygula; EXTEM MCF düşük (FIBTEM normal!) veya gerçek klinik trombositopenik kanama varsa derhal 1–2 Ü LÖKOSİT-FİLTRELİ tek donör aferez trombosit infüze et!',
      '2. HEMOSTAZ ORTAMINI DÜZELT: Normotermi (≥ 36,5 °C), pH ≥ 7,35, iCa²⁺ ≥ 1,10 ve gerekirse fibrinojen desteği sağla; refrakter hayati kanamada hematolojiyle rFVIIa değerlendir.',
      '3. NEFROPROTEKTİF & OTOTOKSİK KORUMA: OAB ≥ 65–75 mmHg ve dengeli övolemi sağla; tüm NSAİİ, aminoglikozid ve yüksek doz Furosemid’i kesin dışla.',
      '4. SERİ İZLEM: Post-transfüzyon yanıtı otomatik cihazla değil, klinik hemostaz + ROTEM + manuel/optik sayımla doğrula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Otomatik cihaz sayısına güvenilmedi — periferik yayma (dev trombosit + Döhle cisimciği), MANUEL/OPTİK gerçek trombosit sayımı ve ROTEM/TEG doğrulandı',
    'Kişisel kanama öyküsü ve yanlış ITP tanısıyla geçmiş steroid / splenektomi durumu sorgulandı',
    'Pre-op böbrek taraması (kreatinin/eGFR + idrar proteini — %25–30 nefrit!) ve işitme/katarakt durumu değerlendirildi; benign izole AST/ALT yüksekliği ayırt edildi',
    'Gerçek Plt < 50 bin olan elektif vakada pre-op Eltrombopag veya acilde lökodeplete tek donör aferez trombosit + TXA planlandı',
    'NSAİİ, Aspirin, aminoglikozid ve yüksek doz loop diüretikler kesin yasaklandı; işitme cihazı indüksiyona dek korundu',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Aktif Kanama · Aferez Trombosit & ROTEM Yönetimi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (MYH9 Progresif Proteinürik Nefropatisi & Nefroproteksiyon)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'TAR Sendromu (Diğer Kalıtsal Trombositopeni — Radius Yokluğu & Gerçek Ağır Trombositopeni)',
      href: '#arac=comorbidities&sub=tar-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'Wiskott-Aldrich Sendromu (Mikrotrombositopeni + İşlevsiz Trombosit & İmmün Yetmezlik Karşılaştırması)',
      href: '#arac=comorbidities&sub=wiskott-aldrich-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (MYH9 Mukozal / Cerrahi Kanamada 1. Basamak Adjuvan)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ Yasağında Güvenli Analjezi — Benign AST/ALT Ayrımıyla)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Pecci A, Ma X, Savoia A, Adelstein RS. MYH9: Structure, functions and role of non-muscle myosin IIA in human disease. Gene. 2018;664:152–167 & Balduini CL, Pecci A, Savoia A. Recent advances in the understanding and management of MYH9-related inherited thrombocytopenias. Br J Haematol. 2011;154(2):161–174.',
      type: 'guideline',
      note: 'Dev trombositlerde otomatik sayaç artefaktı, normal trombosit fonksiyonu, pre-op Eltrombopag kullanımı ve nefrit/işitme kaybı/katarakt/benign KCFT spektrumu.',
    },
    {
      citation:
        'Orphanet (ORPHA:182050 — MYH9-related syndromic thrombocytopenia; ORPHA:850 — May-Hegglin thrombocytopenia) & Zaninetti C et al. Eltrombopag for preparation for surgery in inherited thrombocytopenias (Blood / Haematologica).',
      type: 'orphan',
      note: 'MYH9-RD’de manuel/optik trombosit doğrulaması, obstetrik/nöraksiyel yaklaşım ve ototoksik/nefrotoksik ilaçlardan kaçınma.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kietaibl S et al; ESAIC 2023 Perioperative Bleeding Guidelines.',
      type: 'textbook',
      note: 'ROTEM/TEG ile fonksiyonel hemostaz doğrulaması, gereksiz transfüzyonun önlenmesi ve böbrek korumalı anestezi yönetimi.',
    },
  ],
};
