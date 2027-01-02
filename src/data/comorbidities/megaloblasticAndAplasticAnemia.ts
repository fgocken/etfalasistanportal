import { ComorbidityDefinition } from '../../types/comorbidities';

export const megaloblasticAndAplasticAnemia: ComorbidityDefinition = {
  id: 'megaloblastic-and-aplastic-anemia',
  name: 'Megaloblastik Anemi (B12 / Folat) & Kemik İliği Yetmezliği — Aplastik Anemi / MDS (N₂O KESİN ✕ · Işınlanmış/Lökodeplete Kan · Trombosit Nöraksiyel Eşiği & Febril Nötropeni)',
  englishName: 'Megaloblastic Anemia (B12/Folate) & Bone Marrow Failure (Aplastic Anemia / MDS)',
  shortCode: 'Megaloblastik & AA/MDS',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['norolojik_noromuskuler', 'ozel_populasyon'],
  aliases: [
    'Megaloblastic Anemia',
    'Megaloblastik Anemi',
    'Vitamin B12 Eksikliği',
    'B12 Deficiency',
    'Pernisiyöz Anemi',
    'Folat Eksikliği',
    'Subakut Kombine Dejenerasyon',
    'Aplastic Anemia',
    'Aplastik Anemi',
    'MDS',
    'Miyelodisplastik Sendrom',
    'Kemik İliği Yetmezliği',
    'Pansitopeni',
    'Febril Nötropeni',
    'TA-GvHD',
    'Işınlanmış Kan',
  ],
  tags: [
    {
      label: 'N₂O (Azot Protoksit) KESİN ✕! B12/Metiyonin Sentaz İnaktivasyonu → Akut Subakut Kombine Spinal Kord Dejenerasyonu & İlik Baskısı!',
      tone: 'rose',
    },
    {
      label: 'Aplastik Anemi / MDS (ATG · KİT Adayı): TÜM ES/Trombosit IŞINLANMIŞ + Lökodeplete (TA-GvHD %90+ Ölümcül!) · Akraba Kanı ✕!',
      tone: 'amber',
    },
    {
      label: 'Trombositopeni Eşikleri: Nöraksiyel ≥ 70–80 bin (MDS Disfonksiyon!) · Majör Cerrahi ≥ 50 bin · Nöroşirürji ≥ 100 bin · IM/Nazal/Rektal ✕!',
      tone: 'indigo',
    },
    {
      label: 'Nötropeni (ANC < 500–1.000): Maksimum Sterilite · Tek Ateş ≥ 38,3 °C = İlk 1 sa IV Piperasilin-Tazobaktam / Meropenem · Siklosporin NMB Uzaması!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'BSH 2024 Aplastic Anaemia · NICE/BSH B12 Guidelines · AABB / ASRA / ESAIC Platelet Thresholds · Stoelting 8th Ed.',
  summary:
    'Vitamin B12/folat eksikliğine bağlı megaloblastik anemi ve kemik iliği yetmezliği sendromları (Aplastik Anemi [AA] ve Miyelodisplastik Sendrom [MDS]); anestezi pratiğinde azot protoksit (N₂O) ile akut spinal kord demiyelinizasyonu, pansitopeniye bağlı kanama/nöraksiyel hematom, fulminan febril nötropeni ve ölümcül Transfüzyon İlişkili Graft-versus-Host Hastalığı (TA-GvHD) açısından yüksek risk taşır. Perioperatif güvenlik; N₂O’nun kesin dışlanmasına, pre-op nörolojik belgelemeye, ATG/KİT adaylarında gama-ışınlanmış ve lökosit-filtreli kan ürünlerine, trombosit/MDS fonksiyon eşiklerine, maksimum nötropenik asepsiye ve siklosporin/steroid etkileşim yönetimine dayanır.',
  redFlagBanner: {
    title: 'Megaloblastik Anemi ve Kemik İliği Yetmezliğinde (AA / MDS) 5 Kritik Anestezi Kuralı',
    message:
      '1) AZOT PROTOKSİT (N₂O) KESİN KONTRENDİKEDİR (Hem B12 Eksikliğinde Hem AA/MDS’de!): N₂O, Vitamin B12’deki kobalt atomunu geri dönüşsüz okside ederek metiyonin sentazı anında bloke eder — sınırda veya gizli B12 eksikliğinde (pernisiyöz anemi, bariatrik/gastrik cerrahi, Metformin/PPI, vegan, yaşlı!) tek bir N₂O maruziyeti bile haftalar içinde kalıcı Subakut Kombine Spinal Kord Dejenerasyonu (paraparezi/ataksi!) ve ağır kemik iliği depresyonu (pansitopeni!) tetikler! B12 replasmanına yeni başlanan ağır anemide hızlı eritropoezin ani HİPOKALEMİ yapabileceğini ve nöraksiyel blok öncesi mevcut nöropatinin yazılı belgelenmesi gerektiğini unutma! 2) IŞINLANMIŞ (Irradiated) + LÖKOSİT-FİLTRELİ Kan Zorunluluğu & Akrabadan Kan Yasağı (TA-GvHD Koruması!): Aplastik anemide ATG (Antitimosit Globulin), Fludarabin/Alemtuzumab alan veya allojenik kemik iliği nakli (KİT) adayı olan hastalarda ışınlanmamış ES veya trombosit transfüzyonu %90+ ölümcül Transfüzyon İlişkili Graft-versus-Host Hastalığına (TA-GvHD) yol açar! Tüm hücresel kan ürünleri mutlaka GAMA-IŞINLANMIŞ + lökosit-filtreli (CMV-güvenli!) olmalı ve HLA duyarlılaşması/KİT reddi nedeniyle akrabadan direkt kan bağışı KESİN yasaklanmalıdır! 3) Trombositopeni & MDS Niteliksel Disfonksiyonu — Cerrahi ve Nöraksiyel Eşikler + Mukozal Travma Yasağı: Majör cerrahide trombosit ≥ 50.000/µL, nöroşirürji/oküler cerrahide ≥ 100.000/µL, US-rehberli santral kateterde ≥ 20.000/µL ve nöraksiyel blokta ≥ 70–80.000/µL hedeflenir; ancak MDS’de trombosit sayısı yeterli görünse bile trombosit fonksiyon bozukluğu (trombasteni!) olabileceğinden nöraksiyel blok risk/yarar açısından özenle değerlendirilir! Ağır trombositopenide (< 50 bin) IM enjeksiyon, kör nazal entübasyon, nazogastrik sonda ve rektal prob KESİN ✕! 4) Ağır Nötropeni (ANC < 500–1.000/µL) — Maksimum Steril Bariyer, Rektal Girişim Yasağı & İlk 1 Saat Febril Nötropeni Protokolü: Tüm IV/arteriyel/santral hatlar ve hava yolu girişimleri tam steril bariyerle yapılır; rektal ısı probu/supozituvar/lavman mukozal translokasyonla fulminan Gram-negatif sepsis yaptığından KESİN yasaktır! Post-op tek ölçüm ≥ 38,3 °C (veya 1 saat > 38,0 °C) ateş saptanırsa odak/kültür sonucu beklemeden ilk 1 saat içinde anti-psödomonal IV antibiyotik (Piperasilin-Tazobaktam veya Meropenem ± Vankomisin) başla! 5) İmmünsüpresif İlaç Etkileşimleri (Siklosporin · Steroid · Eltrombopag) & Transfüzyonel Demir Yükü: Aplastik anemide kullanılan Siklosporin nefrotoksisite, hipertansiyon, hipomagnezemi ve non-depolarizan NMB (Roküronyum/Veküronyum) etkisinde UZAMA yapar (TOF monitörizasyonu + Sugammadeks!). ATG sonrası kronik steroid alanlarda stres doz IV Hidrokortizon uygula; sık transfüze kronik MDS/AA hastasında gizli kardiyak/hepatik demir birikimini (Ferritin/TTE!) unutma!',
  },
  cockpitHighlights: [
    {
      label: 'N₂O Kesin Yasağı (B12 / AA)',
      value: 'N₂O ✕ · Pre-Op Nöroloji',
      detail: 'N₂O metiyonin sentazı kilitler → akut spinal kord demiyelinizasyonu & ilik baskısı! B12 yeni başlandıysa ↓K⁺ izle!',
      tone: 'rose',
    },
    {
      label: 'Kan Güvenliği (TA-GvHD)',
      value: 'Işınlanmış + Lökodeplete',
      detail: 'ATG / KİT adayı AA-MDS’de ışınlanmamış kan = %90+ ölümcül TA-GvHD! Akrabadan kan bağışı kesin ✕ (KİT reddi)!',
      tone: 'amber',
    },
    {
      label: 'Trombosit & Nöraksiyel',
      value: '≥ 50 · ≥ 70–80 · ≥ 100 bin',
      detail: 'Cerrahi ≥ 50 bin, nöroşirürji ≥ 100 bin, nöraksiyel ≥ 70–80 bin (MDS trombastenisi dikkat!). IM/nazal/rektal ✕!',
      tone: 'indigo',
    },
    {
      label: 'Nötropeni & Siklosporin',
      value: 'ANC < 500 · 1 sa Ab · TOF',
      detail: 'Rektal prob ✕! Ateş ≥ 38,3 °C = ilk 1 sa Piperasilin-Tazobaktam / Meropenem! Siklosporin NMB’yi uzatır + ↓Mg²⁺!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Megaloblastik Anemi (B12 & Folat) — DNA Sentezi, Miyelin Hasarı & N₂O Biyokimyası: Vitamin B12 iki kritik enzimin kofaktörüdür: (1) Metiyonin sentaz (DNA/timidin sentezi + S-adenozilmetiyonin aracılı miyelin koruma) ve (2) Metilmalonil-KoA mutaz. Eksikliğinde megaloblastik pansitopeni (MCV > 100–110 fL, hipersegmente nötrofiller, yüksek LDH/indirekt bilirubin — inefektif eritropoez!) ve spinal kordun posterior/lateral kolonlarında demiyelinizasyon (subakut kombine dejenerasyon) oluşur. N₂O kobaltı (Co⁺ → Co³⁺) anında okside ederek gizli B12 eksikliğini haftalar içinde felce dönüştürür; folat tek başına verilirse hematolojik tabloyu maskeleyip nörolojik hasarı ilerletir.',
    'Aplastik Anemi (AA) & Miyelodisplastik Sendrom (MDS) — Kemik İliği Yetmezliği ve Pansitopeni: AA’da çoğunlukla immün aracılı T-hücre yıkımıyla kemik iliği boşalır (hiposelüler ilik, pansitopeni, normal hücre morfolojisi; %10–20 PNH klonu eşlik eder!). MDS ise klonal kök hücre bozukluğudur (displastik ilik, dirençli sitopeniler, AML’ye dönüşüm riski ve sayıca yeterli görünse bile işlevsiz trombositler — trombasteni!).',
    'Transfüzyon İlişkili Graft-versus-Host Hastalığı (TA-GvHD) & Alloimmünizasyon: Ağır immünsüpresyon altındaki (ATG, Fludarabin, KİT hazırlığı) AA/MDS hastasında donör kanındaki canlı T-lenfositler alıcının kemik iliğine saldırıp 1–4 hafta içinde pansitopeni, karaciğer/cilt/bağırsak yıkımı ve %90+ mortaliteyle seyreden TA-GvHD oluşturur — tek korunma yolu tüm ES ve trombositlerin 25 Gy GAMA-IŞINLANMASIDIR! Ayrıca gereksiz/akraba transfüzyonları HLA alloimmünizasyonuyla gelecekteki KİT’i riske atar.',
    'Nötropenik Sepsis & İmmünsüpresif Organ Toksisitesi: ANC < 500/µL altında klasik inflamasyon bulguları (püy, belirgin infiltrat, kızarıklık) silinir — tek bulgu ateş veya açıklanamayan taşikardi/hipotansiyon olabilir ve saatler içinde Gram-negatif (P. aeruginosa, E. coli) septik şoka ilerler. Siklosporin renal afferent arteriyoler vazokonstriksiyon (KBH/HT), hipomagnezemi ve nöromusküler blokaj potansiyalizasyonu yapar.',
  ],
  severityClassification: {
    title: 'Megaloblastik Anemi ve Kemik İliği Yetmezliği (AA / MDS) Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Grup 1 — Megaloblastik Anemi (B12 / Folat Eksikliği — Subklinik veya Aşikâr Nöropati)',
        criteria:
          'MCV > 100 fL, düşük B12 (< 200–300 pg/mL) / yüksek metilmalonik asit-homosistein, parestezi/ataksi/glossit.',
        anestheticImplication:
          'N₂O KESİN ✕! Nöropatiyi yazılı belgele; elektif cerrahide mümkünse IM B12 ile optimize et (erken replasmanda ↓K⁺ izle!); tek başına folat ✕!',
      },
      {
        stage: 'Grup 2 — Hafif–Orta AA / Düşük Riskli MDS (Hb 8–10 · Plt 50–100 bin · ANC > 1.000)',
        criteria:
          'Stabil sitopeniler, aktif enfeksiyon/kanama yok; MDS’de niteliksel trombosit disfonksiyonu olabilir.',
        anestheticImplication:
          'N₂O ✕ · Işınlanmış+lökodeplete kan planı · Nöraksiyelde Plt ≥ 70–80 bin (+ MDS kanama öyküsü sorgula!) · NSAİİ/IM enjeksiyon ✕!',
      },
      {
        stage: 'Grup 3 — Ağır Aplastik Anemi / Yüksek Riskli MDS (Plt < 20–50 bin · ANC < 500–1.000 · ATG/Siklosporin)',
        criteria:
          'Ağır pansitopeni, aktif immünsüpresyon veya KİT adayı, yüksek kanama/sepsis/TA-GvHD riski.',
        anestheticImplication:
          'ELEKTİFİ ERTELE! Zorunlu cerrahide ışınlanmış+lökodeplete ES & trombosit (≥ 50/100 bin), nöraksiyel/rektal/nazal ✕, maksimum sterilite, stres doz steroid & TOF!',
      },
      {
        stage: 'Grup 4 — Febril Nötropeni (ANC < 500 + Ateş ≥ 38,3 °C) veya Aktif Trombositopenik Kanama',
        criteria:
          'Yüksek sepsis mortalitesi veya mukozal/intrakraniyal kanama; acil cerrahi (apse/perforasyon) gerekebilir.',
        anestheticImplication:
          'İLK 1 SAAT İÇİNDE IV PİPERASİLİN-TAZOBAKTAM veya MEROPENEM (± Vankomisin)! Acil ışınlanmış trombosit replasmanı + YBÜ sepsis resüsitasyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Azot Protoksiti (N₂O) Hem B12 Eksikliğinde Hem AA/MDS’de Kesin Yasakla & Nörolojiyi Belgele',
      content:
        'B12/folat eksikliği şüphesi (gastrektomi/bariatrik cerrahi, Metformin, PPI, pernisiyöz anemi, makrositoz) veya kemik iliği yetmezliği (AA/MDS) olan hiçbir hastada N₂O kullanılmaz! Mevcut parestezi, ataksi ve derin duyu kaybı pre-op dosyaya net biçimde kaydedilir; ağır megaloblastik anemide yeni B12 tedavisi başlandıysa ilk 48–72 saatte serum K⁺ yakından izlenir.',
    },
    {
      number: 2,
      title: 'ATG / KİT Adayı AA ve MDS Hastalarında Yalnızca Işınlanmış + Lökosit-Filtreli Kan Kullan (Akraba Kanı ✕!)',
      content:
        'Kan bankası istemine büyük harflerle “IŞINLANMIŞ (IRRADIATED) + LÖKOSİT-FİLTRELİ” uyarısı işlenir — ışınlanmamış ES veya trombosit transfüzyonu %90+ ölümcül TA-GvHD’ye yol açar! Allojenik KİT adayı hastalarda aile/akraba bireylerinden direkt kan bağışı HLA duyarlılaşması ve greft reddi yarattığından kesinlikle yasaktır.',
    },
    {
      number: 3,
      title: 'Trombosit Eşikleri, MDS Trombastenisi & Mukozal/Nöraksiyel Travma Korumasını Tavizsiz Uygula',
      content:
        'Majör cerrahi için trombosit ≥ 50.000/µL, nöroşirürji/oküler cerrahi için ≥ 100.000/µL, US-rehberli santral kateter için ≥ 20.000/µL hedeflenir (trombosit refrakterliği varsa HLA-uyumlu trombosit!). Nöraksiyel bloklarda Plt ≥ 70–80.000/µL şarttır ve MDS hastalarında sayıca sınırda olsa dahi niteliksel trombosit disfonksiyonu açısından nöraksiyel yerine genel anestezi tercih edilir. IM enjeksiyon, kör nazal entübasyon, nazogastrik sonda ve rektal prob yasaktır!',
    },
    {
      number: 4,
      title: 'Nötropenik Maksimum Asepsi, İlk 1 Saat Febril Nötropeni Antibiyotiği & Siklosporin NMB Yönetimi',
      content:
        'ANC < 500–1.000/µL hastada her invaziv girişimde tam steril bariyer ve klorheksidin uygulanır; rektal girişimler kesin yasaktır. Post-op tek ateş ≥ 38,3 °C saptandığında ilk 1 saat içinde anti-psödomonal IV antibiyotik (Piperasilin-Tazobaktam veya Meropenem ± Vankomisin) başlanır. Siklosporin alanlarda böbrek/Mg²⁺ izlenir ve uzamış NMB etkisine karşı TOF monitörizasyonu + Sugammadeks kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hematolojik Eşikler (Trombosit · Hb · ANC)',
      direction: 'stable',
      target: 'Hb ≥ 7–8 (KVS ≥ 8–9) · Majör Cerrahi Plt ≥ 50 bin · Nöroşirürji ≥ 100 bin · Işınlanmış + Lökodeplete!',
      rationale:
        'Ağır trombositopenide cerrahi/intrakraniyal kanama, ışınlanmamış kanda TA-GvHD ve düşük ANC’de fulminan sepsis gelişir.',
    },
    {
      parameter: 'Elektrolitler, Böbrek & İmmünsüpresyon Dengesi',
      direction: 'stable',
      target: 'K⁺ 4,0–4,5 (Yeni B12 Replasmanında ↓K⁺!) · Mg²⁺ ≥ 2,0 (Siklosporin!) · OAB ≥ 65–75 mmHg',
      rationale:
        'Hızlı megaloblastik eritropoez ciddi hipokalemi, Siklosporin ise hipomagnezemi, hipertansiyon ve renal vazokonstriksiyon yapar.',
    },
    {
      parameter: 'Nöromusküler & Solunum/Sıcaklık Güvenliği',
      direction: 'stable',
      target: 'N₂O %0 (Hava/O₂!) · TOF ≥ 0,9 (Siklosporin NMB Uzaması!) · Isı ≥ 36,5 °C (Rektal Prob ✕!)',
      rationale:
        'N₂O spinal kord ve iliği yıkar; Siklosporin NMB’yi uzatır; normotermi trombosit fonksiyonunu korur (özofageal/cilt ısı ölçümü seç!).',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Hem B12/Folat Eksikliğinde Hem Aplastik Anemi / MDS’de!',
        detail:
          'B12 kobalt oksidasyonuyla metiyonin sentazı bloke edip haftalar içinde kalıcı spinal kord dejenerasyonu (paraparezi/ataksi) ve akut kemik iliği baskısı oluşturur.',
        alternative: 'O₂/Hava karışımı ile Sevofluran, Desfluran veya Propofol TİVA + kısa etkili opioidler.',
      },
      {
        agent: 'Işınlanmamış Kan Ürünleri (ATG / KİT Adayı AA-MDS’de!), Akrabadan Kan Bağışı & NSAİİ / Aspirin',
        detail:
          'Işınlanmamış kan %90+ ölümcül TA-GvHD yapar; akraba kanı KİT’te greft reddine yol açar; NSAİİ’ler trombositopenik kanamayı ve Siklosporin nefrotoksisitesini katlar.',
        alternative: 'Gama-ışınlanmış + lökosit-filtreli, akraba dışı ES/trombosit; analjezide Parasetamol + titre opioidler.',
      },
      {
        agent: 'Trombositopeni / Nötropenide Rektal Isı Probu / Lavman, IM Enjeksiyon, Kör Nazal Entübasyon & Tek Başına Folat Replasmanı',
        detail:
          'Rektal/mukozal travma ölümcül Gram-negatif sepsis ve durmayan kanama yapar; B12 dışlanmadan yüksek doz folat verilmesi nörolojik dejenerasyonu hızlandırır.',
        alternative: 'Cilt/nazofaringeal değil aksiller/alın/oral-özofageal ısı ölçümü; tüm ilaçlar IV; B12 + folat birlikte doğrulanarak.',
      },
    ],
    caution: [
      {
        agent: 'Siklosporin / Takrolimus Altında Non-Depolarizan NMB’ler (Roküronyum · Veküronyum · Atraküryum) & Nefrotoksikler',
        detail:
          'Kalsinörin inhibitörleri nöromusküler blokaj süresini belirgin uzatır, böbrek fonksiyonunu bozar ve hipomagnezemi/hipertansiyon yapar.',
        alternative: 'Kantitatif TOF monitörizasyonu + düşük titre NMB + Sugammadeks ile tam geri dönüş; aminoglikozid/NSAİİ/kontrasttan kaçın.',
      },
      {
        agent: 'Trombositopenik / MDS Hastasında Nöraksiyel Blok & Ağır B12 Eksikliğinde Hızlı Replasman Başlangıcı',
        detail:
          'MDS’de trombosit sayısı 70–80 binin üstünde bile olsa niteliksel trombosit disfonksiyonu epidural hematom yapabilir; hızlı B12 eritropoezi 24–72 saatte ani hipokalemi doğurur.',
        alternative: 'MDS kanama öyküsü veya Plt < 70–80 binde nöraksiyelden kaçın; yeni B12 başlanan ağır anemide K⁺’yı seri izle ve yerine koy.',
      },
    ],
    preferred: [
      {
        agent: 'N₂O’suz Dengeli Genel Anestezi (O₂/Hava + Sevofluran veya Propofol + Remifentanil/Fentanil) & Sugammadeks',
        detail:
          'Metiyonin sentazı, miyelini ve kemik iliğini korur; Siklosporin altında bile güvenli ve tam nöromusküler geri dönüş sağlar.',
      },
      {
        agent: 'Gama-Işınlanmış + Lökosit-Filtreli Kan Ürünleri + Maksimum Steril Bariyer + Erken Anti-Psödomonal Antibiyotik (Febril Nötropenide)',
        detail:
          'TA-GvHD, alloimmünizasyon ve nötropenik septik şok kaynaklı önlenebilir perioperatif ölümleri engeller.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İmmünsüpresifler (Siklosporin · Takrolimus) & Eltrombopag (TPO Agonisti)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et (Siklosporin İlaç Düzeyi · Kreatinin · Mg²⁺ & Eltrombopag KCFT İzle!)',
        timing: 'Sabah dozları az suyla alınır; oral alım yoksa hematolojiyle IV eşdeğer Siklosporin (~1/3 oral doz, yavaş infüzyon!) planlanır',
        rationale:
          'İmmünsüpresyonun kesilmesi aplastik anemide hızlı kemik iliği nüksüne ve ağır pansitopeniye yol açar.',
      },
      {
        drugClass: 'Kortikosteroidler (ATG Serum Hastalığı Profilaksisi / MDS) & Profilaktik Antimikrobiyaller (Antifungal / Antiviral)',
        action: 'continue',
        actionLabel: 'Steroidi Kesme (Stres Doz IV Hidrokortizon Ekle!) · Antifungal / Antiviral Profilaksiyi Sürdür',
        timing: '≥ 5–10 mg/gün > 3 hf steroid öyküsünde indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa; Posakonazol/Vorikonazol CYP3A4 etkileşimlerini unutma!',
        rationale:
          'Azol antifungaller Midazolam/Fentanil/Siklosporin düzeylerini yükseltebilir; stres doz steroid adrenal krizi önler.',
      },
      {
        drugClass: 'Vitamin B12 (Siyanokobalamin / Hidroksokobalamin) & Folik Asit',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et (Ağır B12 Eksikliğinde Elektif Cerrahi Öncesi IM Yükleme + K⁺ Takibi!)',
        timing: 'Parenteral (IM) B12 ile doku depoları hızla doldurulur; tek başına folat verilmez',
        rationale:
          'Yeterli B12 düzeyi nörolojik progresyonu durdurur ve cerrahi sonrası yara iyileşmesi ile hematopoezi destekler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Febril Nötropeni (ANC < 500 + Ateş ≥ 38,3 °C), Kontrolsüz Trombositopenik Kanama (Plt < 20–50 bin ve Işınlanmış Trombosit Hazır Değil), Ağır Düzeltilmemiş Megaloblastik Pansitopeni (Hb < 7–8, Yeni Nörolojik Defisit) veya ATG Akut İnfüzyon / Serum Hastalığı Dönemi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Enfeksiyon Kontrolü / B12 Replasmanı / Hematoloji & Işınlanmış Kan Hazırlığı Sağla',
      detail:
        'Ağır nötropenide elektif cerrahi fulminan sepsis, kontrolsüz trombositopeni ise durdurulamayan cerrahi/santral kanama riski taşır.',
    },
    {
      condition: 'Stabil B12/Folat Eksikliği (N₂O’suz Plan + Nöroloji Belgeli) veya Optimize AA/MDS (Işınlanmış + Lökodeplete ES/Trombosit Hazır, Cerrahi Trombosit Eşiği ≥ 50/100 bin, Afebril, Maksimum Asepsi Planlı)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (N₂O ✕ · Işınlanmış Kan · Maksimum Sterilite · TOF & Stres Doz Steroid)',
      detail:
        'Hematoloji koordinasyonu ve kan bankası ışınlama güvencesiyle cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Megaloblastik anemi risk faktörleri (bariatrik/gastrik cerrahi, pernisiyöz anemi, Metformin/PPI, vegan, alkolizm) ile parestezi/ataksi/vibrasyon kaybı (yazılı nörolojik kayıt!); AA/MDS’de kanama bulguları (peteşi, diş eti/mukozal kanama!), son ateş/enfeksiyon, ATG/Siklosporin/Eltrombopag/steroid/azol antifungal kullanımı, KİT adaylığı, önceki transfüzyon sayısı (demir yükü!) ve trombosit refrakterliği sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + MCV + retikülosit + ANC (mutlak nötrofil!) + trombosit, periferik yayma, B12/folat/ferritin (kronik transfüzyonda demir yükü!), koagülasyon (PT/aPTT/fibrinojen), kreatinin/eGFR, K⁺, Mg²⁺, KCFT (Eltrombopag/Siklosporin/hemosiderozis!), Siklosporin düzeyi, kan grubu + antikor tarama (kan bankasına yazılı “IŞINLANMIŞ + LÖKOSİT-FİLTRELİ” uyarısı!) ve kronik ağır transfüzyon/KVS riskinde EKG + TTE.',
      ],
      optimizationAndConsults: [
        'Hematoloji + Kan Bankası konsültasyonu: trombosit transfüzyon eşiği (majör ≥ 50 bin, nöroşirürji ≥ 100 bin, trombosit refrakterliğinde HLA-uyumlu trombosit!), G-CSF endikasyonu (seçilmiş ağır nötropenide), ışınlanmış ürün rezervasyonu ve Siklosporin/steroid planı netleştirilir. Ağır B12 eksikliğinde elektif cerrahi mümkünse IM B12 replasmanı sonrası yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'N₂O’suz Genel Anestezi (Çoğu AA/MDS Vakasında İlk Tercih): B12 eksikliğinde N₂O kesin yasaktır ve mevcut nöropati nöraksiyel öncesi belgelenir. AA/MDS’de Plt < 70–80 bin, niteliksel MDS trombastenisi veya ağır nötropeni (epidural apse riski!) nedeniyle nöraksiyel bloktan genellikle kaçınılır.',
      ],
      monitoringAndAccess: [
        'Maksimum Steril Bariyerli Damar Yolu (Klorheksidin · Tam Örtü · Bone/Maske!), US-Rehberli Arteriyel/Santral Kateter (Santral İçin Plt ≥ 20 bin · Tek Giriş!), Kantitatif TOF Monitörü (Siklosporin NMB Uzaması!) ve Cilt/Alın/Özofageal Isı Probu (REKTAL PROB KESİN ✕!).',
      ],
      airwayManagement: [
        'Atravmatik Oral Entübasyon (Nazal Girişim ✕!): Trombositopenide mukozal kanama ve nötropenide bakteriyemi riski nedeniyle kör nazotrakeal entübasyon ve gereksiz nazogastrik sondadan kaçınılır; video laringoskopla tek seferde yumuşak oral entübasyon yapılır (B12 eksikliğinde glossit/dil hassasiyetine dikkat!).',
      ],
      inductionAndMaintenance: [
        'O₂/Hava + N₂O’suz İdame · Işınlanmış Trombosit/ES Zamanlaması · Steroid & Elektrolit Koruması: Gerekli trombosit transfüzyonu insizyondan hemen önce (en yüksek hemostatik etkinlik!) verilir; tüm ES/trombositlerin ışınlanmış ve lökosit-filtreli olduğu barkoddan çift kontrol edilir! ATG/steroid öyküsünde stres doz IV Hidrokortizon eklenir; azol antifungal alanlarda Midazolam/Fentanil dozları titre azaltılır.',
      ],
      ventilationFluidPosition: [
        'Normotermi (≥ 36,5 °C — Trombosit Fonksiyon Koruması!) · Böbrek Korumalı Dengeli Sıvı · Yumuşak Pedleme: Hipotermi zaten düşük olan trombositlerin adhezyonunu bozarak cerrahi kanamayı büyütür. Siklosporin alan hastada renal perfüzyonu koruyan dengeli kristaloid verilir; trombositopenide ekimoz/hematom önlemek için basınç noktaları yumuşak pedlenir.',
      ],
      emergenceAndExtubation: [
        'Yumuşak, Öksürüksüz ve Tam NMB Geri Dönüşlü (TOF ≥ 0,9) Ekstübasyon: Siklosporin altında uzamış rezidüel blokajı dışlamak için Sugammadeks + TOF ≥ 0,9 doğrulanır; trombositopenide hipertansif öksürük (intrakraniyal/cerrahi kanama!) önlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Nötropenik İzolasyon, Ateş & Kanama İzlemi (HDU/Hematoloji Ortak Takip): ANC < 500–1.000/µL olan hastalar tercihen pozitif basınçlı/tek kişilik nötropenik odada (el hijyeni, ziyaretçi kısıtlaması!) izlenir; ateş 4 saatte bir ölçülür, dren kanaması, trombosit sayısı (1 saatlik post-transfüzyon artış!) ve K⁺/Mg²⁺/kreatinin takip edilir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz ve IM Enjeksiyonsuz IV Multimodal Analjezi: Parasetamol (dikkat: nötropenik hastada düzenli yüksek doz Parasetamol ateş yükselmesini maskeleyebilir — klinik sepsis bulgularına ekstra dikkat!), IV PCA opioidler (Fentanil/Hidromorfon) ve güvenli bölgede US-rehberli yüzeyel bloklar seçilir; NSAİİ/Aspirin ve tüm IM enjeksiyonlar yasaktır!',
      ],
      delayedComplicationsAndResumeMeds: [
        'İlk 1 Saat Febril Nötropeni Alarmı, Gecikmiş B12 Nöropatisi & Siklosporin/B12 Devamı: Post-op ≥ 38,3 °C tek ateş (veya taşikardi/hipotansiyon!) anında febril nötropeni kabul edilip ilk 1 saat içinde IV Piperasilin-Tazobaktam veya Meropenem başlanır. Siklosporin, Eltrombopag, antifungal/antiviral profilaksi ve B12 kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'megaloblastic-aplastic-pearls',
      title: 'Megaloblastik Anemi & Kemik İliği Yetmezliğinde 4 Kritik Ameliyathane İncisi',
      badge: 'N₂O ✕ · TA-GvHD · MDS · Febril Nötropeni',
      tone: 'indigo',
      items: [
        '1. B12 Eksikliğinde N₂O Felci Anında Değil, 2–6 Hafta Sonra Ortaya Çıkar: Hasta ameliyattan sorunsuz uyanır; ancak metiyonin sentaz blokajına bağlı miyelin yıkımı 2–6 hafta içinde ilerleyici bacak uyuşması, ataksi ve spastik paraparezi (Subakut Kombine Dejenerasyon) olarak patlak verir — bariatrik cerrahi, Metformin, PPI veya makrositozu olan hiçbir hastada N₂O açma!',
        '2. “Eşimden / Kardeşimden Taze Kan Alalım” = KİT Adayında Katastrofi: Aplastik anemili hastanın ailesi iyi niyetle kan bağışlamak ister — ancak akrabadan (HLA kısmen ortak!) ışınlanmamış kan vermek hem TA-GvHD riskini katlar hem de alıcıda donöre karşı HLA antikorları geliştirerek hayat kurtarıcı allojenik kemik iliği naklinin reddedilmesine yol açar!',
        '3. MDS’de “Trombosit 95.000, Spinal Yapalım” Tuzağı: Miyelodisplastik sendromda (MDS) megakaryositler displastik olduğundan trombosit sayısı 80–100 binin üzerinde görünse bile agregasyon ve granül salımı ciddi bozuk olabilir — ameliyat öncesi mukozal kanama/morarma öyküsünü mutlaka sorgula, şüphede nöraksiyel bloktan kaçın!',
        '4. Ağır Nötropenide “Parasetamol Ateşi Gizleyebilir & Püy Olmadan Septik Şok Gelişir”: ANC < 500/µL hastada akciğer grafisi temiz, yara yeri kızarıksız olabilir — düzenli Parasetamol ateşi bastırdığında tek sepsis işareti açıklanamayan taşikardi, takipne, laktat artışı veya hipotansiyon olabilir; şüphede derhal kan kültürü + anti-psödomonal antibiyotik başla!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Febril Nötropeni / Nötropenik Septik Şok veya Ağır Trombositopenik Kanama Krizi',
    subtitle: 'Febril Nötropenide İlk 1 Saat IV Piperasilin-Tazobaktam veya Meropenem (± Vankomisin) · Kanamada Acil Işınlanmış Trombosit + MTP!',
    triggers: [
      'Ağır nötropenili (ANC < 500–1.000/µL) hastada tek ölçüm ≥ 38,3 °C ateş, titreme veya açıklanamayan taşikardi/hipotansiyon/laktat artışı (nötropenik septik şok)',
      'Aplastik anemi/MDS hastasında cerrahi sahada durdurulamayan mukozal/yaygın kanama, intrakraniyal kanama şüphesi veya transfüzyon sonrası trombosit refrakterliği',
    ],
    recognition: [
      'FEBRİL NÖTROPENİ / SEPSİS: ≥ 38,3 °C ateş (veya 1 sa > 38,0 °C), hipotermi (< 36 °C), ani taşikardi, takipne, mental bulanıklık, oligüri ve yükselen laktat (odak/püy/grafi bulgusu olmasa bile!).',
      'TROMBOSİTOPENİK KANAMA: Cerrahi alanda sızıntı/pıhtı oluşmaması, damar yolu/mukozalardan kanama, ani baş ağrısı/pupiller asimetri ve kontrol trombosit < 20–50 bin.',
    ],
    immediateSteps: [
      '1. FEBRİL NÖTROPENİDE “ALTIN 1 SAAT” KURALI: Enfeksiyon odağı veya kültür sonucunu ASLA bekleme — periferik + varsa santral kateterden 2 set kan kültürü al ve İLK 60 DAKİKA İÇİNDE yüksek doz anti-psödomonal IV antibiyotik başlat: Piperasilin-Tazobaktam (4,5 g IV) veya hemodinamik instabilite/ESBL riskinde Meropenem (1 g IV); kateter enfeksiyonu, MRSA veya septik şokta IV Vankomisin ekle!',
      '2. NÖTROPENİK SEPTİK ŞOK RESÜSİTASYONU: Dengeli kristaloid bolusu (20–30 mL/kg, akciğer/KVS izlemiyle), erken Noradrenalin (OAB ≥ 65 mmHg), kronik steroid öyküsünde 100 mg IV Hidrokortizon ve kaynak kontrolü (apse/kateter) sağla.',
      '3. AĞIR TROMBOSİTOPENİK KANAMA KRİZİNDE: Derhal GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ aferez trombosit (1–2 ünite; hedef ≥ 50 bin, nöroşirürji/İKK’da ≥ 100 bin!) + ışınlanmış ES + ROTEM/TEG rehberliğinde Fibrinojen/TXA uygula; 1 saat sonra trombosit artmıyorsa (CCI düşük!) alloimmün refrakterlik düşün ve hematolojiyle HLA-uyumlu trombosit iste!',
      '4. YBÜ & HEMATOLOJİ ORTAK YÖNETİMİ: Nötropenik izolasyon, seri laktat/tam kan/K⁺/Mg²⁺ izlemi ve Siklosporin/G-CSF/antifungal ayarlaması için hastayı YBÜ’ye devret.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Megaloblastik anemi riski (B12/folat, bariatrik, Metformin/PPI, MCV > 100) tarandı; N₂O kesin dışlandı ve mevcut nöropati yazılı belgelendi',
    'AA/MDS’de kan bankasına “GAMA-IŞINLANMIŞ + LÖKOSİT-FİLTRELİ” (ve akraba dışı!) kan istemi doğrulandı (TA-GvHD koruması!)',
    'Trombosit eşiği (majör ≥ 50 bin, nöroşirürji ≥ 100 bin, nöraksiyel ≥ 70–80 bin + MDS trombasteni kontrolü) ve IM/nazal/rektal yasağı teyit edildi',
    'Ağır nötropeni (ANC < 500–1.000) için maksimum steril bariyer, cilt/özofageal ısı ölçümü ve ≥ 38,3 °C’de ilk 1 saat IV anti-psödomonal antibiyotik emri hazırlandı',
    'Siklosporin (TOF + Sugammadeks, Mg²⁺, böbrek), kronik steroid (stres doz Hidrokortizon) ve yeni B12 replasmanında hipokalemi izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Pansitopenik Kanama · Işınlanmış ES/Trombosit & ROTEM)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Anemi Etiyoloji Taraması · B12/Folat & Eşikler)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Paroksismal Noktürnal Hemoglobinüri — PNH (Aplastik Anemi / MDS Klon Örtüşmesi & Pansitopeni)',
      href: '#arac=comorbidities&sub=paroxysmal-nocturnal-hemoglobinuria',
      badge: 'Hematoloji',
    },
    {
      label: 'Talasemiler (Kronik Transfüzyona Bağlı Sekonder Demir Birikimi & Şelasyon Karşılaştırması)',
      href: '#arac=comorbidities&sub=thalassemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Hipokalemi (Ağır Megaloblastik Anemide Yeni B12 Replasmanı Sonrası Hızlı Eritropoez Hipokalemisi)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hipomagnezemi (Aplastik Anemide Siklosporin / Takrolimus Kaynaklı Mg²⁺ Kaybı & Aritmi)',
      href: '#arac=comorbidities&sub=hypomagnesemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (ATG / Kronik Steroid Tedavisinde HPA Baskılanması & Stres Dozu)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH (Siklosporin Nefrotoksisitesi & Doz Koruması)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Piperasilin-Tazobaktam Protokolü (Febril Nötropeni İlk 1 Saat 1. Basamak Anti-Psödomonal)',
      href: '#tedavi=piperacillin-tazobactam',
      badge: 'İlaç',
    },
    {
      label: 'Meropenem Protokolü (Nötropenik Septik Şok / ESBL Riskinde İlk 1 Saat Ampirik Tedavi)',
      href: '#tedavi=meropenem',
      badge: 'İlaç',
    },
    {
      label: 'Vankomisin Protokolü (Kateter Enfeksiyonu / Septik Şokta Febril Nötropeni Ek Kapsamı)',
      href: '#tedavi=vancomycin',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Siklosporin Altında Uzamış Nöromusküler Blokajın Tam Geri Dönüşü)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (ATG / Kronik Steroid Alan Hastada Perioperatif Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kulasekararaj A, Cavenagh J, Dokal I, et al; British Society for Haematology. Guidelines for the diagnosis and management of adult aplastic anaemia: A British Society for Haematology Guideline. Br J Haematol. 2024;204(3):784–804 & Foukaneli T et al; BSH Guidelines on the use of irradiated blood components. Br J Haematol. 2020;191(5):704–724.',
      type: 'guideline',
      note: 'Aplastik anemi/MDS’de gama-ışınlanmış ve lökosit-filtreli kan zorunluluğu (TA-GvHD koruması), akraba kanı yasağı, ATG/Siklosporin/Eltrombopag ve febril nötropeni yönetimi.',
    },
    {
      citation:
        'Devalia V, Hamilton MS, Molloy AM; British Committee for Standards in Haematology. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014;166(4):496–513 & NICE Guideline NG239 (2024) — Vitamin B12 deficiency in over 16s.',
      type: 'guideline',
      note: 'Vitamin B12 eksikliğinde N₂O kaynaklı metiyonin sentaz blokajı, subakut kombine spinal kord dejenerasyonu, tek başına folat yasağı ve replasman hipokalemisi.',
    },
    {
      citation:
        'Kietaibl S et al; ESAIC 2023 Perioperative Bleeding Guidelines & Kaufman RM et al; AABB Platelet Transfusion Guidelines & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Cerrahi ve nöraksiyel trombosit eşikleri (50/70–80/100 bin), MDS trombastenisi, Siklosporin NMB etkileşimi ve nötropenik/trombositopenik ameliyathane asepsi kuralları.',
    },
  ],
};
