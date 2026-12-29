import { ComorbidityDefinition } from '../../types/comorbidities';

export const multipleSclerosis: ComorbidityDefinition = {
  id: 'multiple-sclerosis',
  name: 'Multipl Skleroz — MS (Uhthoff Isı Tuzağı, Süksinilkolin Yasağı, Epidural vs Spinal/PRIMS & Fingolimod/DMT)',
  englishName:
    'Multiple Sclerosis (MS) — Uhthoff’s Phenomenon (0.5 °C Fever Block), Succinylcholine Hyperkalemia Ban & Bidirectional NMB/TOF, Neuraxial/Obstetric Rules (PRIMS Study — Epidural Safe vs High-Dose Spinal Caution), S1P Modulators (Fingolimod Bradycardia/AV Block), Dalfampridine, Pulse Steroids & Intrathecal Baclofen',
  shortCode: 'Multipl Skleroz (MS)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Multipl Skleroz',
    'Multiple Sclerosis',
    'MS',
    'Uhthoff Fenomeni',
    'Fingolimod',
    'Siponimod',
    'Okrelizumab',
    'Natalizumab',
    'Dalfampridin',
    'Fampyra',
    'PRIMS Çalışması',
    'Demiyelinizan Hastalık',
  ],
  tags: [
    { label: 'Uhthoff Fenomeni: 0,5 °C Ateş / Aşırı Isıtma Bile İletimi Keser → Hedef 36,0–36,8 °C · Atropin/Skopolamin ✕!', tone: 'rose' },
    { label: 'Spastisite / Motor Defisitte Süksinilkolin MUTLAK ✕ · Çift Yönlü NMB Yanıtı (Kantitatif TOF + Sugammadeks!)', tone: 'amber' },
    { label: 'Nöroaksiyel & Obstetrik (PRIMS): Düşük Konsantrasyonlu Epidural Güvenli · Yüksek Doz Spinal (Lidokain) Kaçın!', tone: 'indigo' },
    { label: 'Fingolimod/S1P (Dirençli Bradikardi/AV Blok!) · Pulse Steroid · Dalfampridin (Nöbet!) · Baklofen · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'PRIMS Obstetric Study · ASRA Regional Guidelines · Stoelting’s 8e · Chestnut’s Obstetric Anesthesia',
  summary:
    'Multipl Skleroz (MS), santral sinir sisteminde (beyin, beyin sapı, optik sinir ve omurilik) otoimmün demiyelinizasyon ve aksonal hasarla seyreden kronik nörolojik hastalıktır (RRMS, SPMS, PPMS). Cerrahiye veya doğuma gelen MS hastasında altı perioperatif kural akut nörolojik kötüleşmeyi (psödoatak/atak), hiperkalemik arresti ve modern ilaç krizlerini önler: (1) Uhthoff fenomeni: Demiyelinize aksonlar sıcağa aşırı duyarlıdır — vücut ısısında yalnızca 0,5–1,0 °C yükselme bile sinir iletimini bloke ederek görme kaybı, güçsüzlük ve solunum yetersizliği yapar → sürekli çekirdek ısı takibi, aşırı aktif ısıtmadan kaçınma (36,0–36,8 °C), ateşle agresif mücadele ve terlemeyi engelleyen antikolinerjiklerden (Atropin/Skopolamin) kaçınma şarttır; (2) NMB güvenliği: Üst motor nöron hasarı/spastisitesi olan MS’te SÜKSİNİLKOLİN ölümcül hiperkalemik arrest yapar (MUTLAK ✕!) — non-depolarizanlara hem direnç (spastisite/Dalfampridin!) hem duyarlılık (güçsüzlük/Baklofen!) görülebildiğinden Rokuronyum + kantitatif TOF + Sugammadeks kullanılır; (3) Nöroaksiyel & obstetrik (PRIMS & ASRA): Düşük konsantrasyonlu EPİDURAL analjezi/anestezi güvenlidir (doğum sonrası atak oranını artırmaz, stres ve hipertermiyi önler!); buna karşın yüksek konsantrasyonlu intratekal lokal anestezik (özellikle Lidokain!) demiyelinize köklerde nörotoksisite riski taşıdığından elektif spinal yerine epidural veya genel anestezi tercih edilir; (4) Modern DMT’ler: S1P modülatörleri (Fingolimod, Siponimod, Ozanimod, Ponesimod) ciddi/dirençli bradikardi ve AV blok yapar (ani kesilmez — rebound atak!); Alemtuzumab otoimmün tiroid/ITP (%30–40); Kladribin lenfopeni; Dalfampridin (Fampyra®) nöbet eşiğini düşürür; (5) Yakın pulse IV Metilprednizolon alanlarda stres doz Hidrokortizon ve oral/intratekal Baklofen’de kesintisiz devam (yoksunluk krizi ✕!) şarttır; (6) Aktif MS atağında elektif cerrahi ≥ 4–6 hafta ertelenir ve bazal nörolojik defisitler mutlaka yazılı belgelenir.',
  redFlagBanner: {
    title: 'MULTİPL SKLEROZ (MS) 5 MUTLAK ANESTEZİ TUZAĞI — UHTHOFF ISISI (+0,5 °C!), SÜKSİNİLKOLİN HİPERKALEMİSİ, FİNGOLİMOD / S1P DİRENÇLİ BRADİKARDİSİ, YÜKSEK KONSANTRASYONLU SPİNAL VE İNTRATEKAL BAKLOFEN YOKSUNLUĞU',
    message:
      '1) UHTHOFF FENOMENİ (+0,5 °C = İLETİM BLOĞU!): AŞIRI AKTİF ISITMA VE ATEŞ DEMİYELİNİZE AKSONLARDA ANİ NÖROLOJİK KÖTÜLEŞME (PSÖDOATAK!) YAPAR → SÜREKLİ ISI PROBU (HEDEF 36,0–36,8 °C), ERKEN PARASETAMOL / SOĞUTMA VE TERLEMEYİ BOZAN ATROPİN / SKOPOLAMİN ✕! 2) SÜKSİNİLKOLİN MUTLAK ✕: SPASTİSİTE, MOTOR GÜÇSÜZLÜK VEYA AKTİF PLAKTA ÖLÜMCÜL HİPERKALEMİK ARREST YAPAR → ROKURONYUM + KANTİTATİF TOF + SUGAMMADEKS! 3) S1P MODÜLATÖRLERİ (FİNGOLİMOD / SİPONİMOD / OZANİMOD / PONESİMOD): ATROPİNE KISMİ YANITLI AĞIR SİNÜS BRADİKARDİSİ, AV BLOK VE HİPOTANSİYON → PREOP EKG, ADRENALİN / İZOPROTERENOL / PACİNG HAZIR (ANİ KESİLİRSE REBOUND MS ATAĞI!). 4) NÖROAKSİYEL: DÜŞÜK KONSANTRASYONLU EPİDURAL GÜVENLİDİR (PRIMS!); ANCAK YÜKSEK DOZ İNTRATEKAL LOKAL ANESTEZİK (LİDOKAİN!) NÖROTOKSİSİTE RİSKİYLE ELEKTİFTE TERCİH EDİLMEZ! 5) İNTRATEKAL / ORAL BAKLOFEN ASLA KESİLMEZ (YOKSUNLUK KRİZİ!) & PULSE STEROİD ÖYKÜSÜNDE STRES DOZ HİDROKORTİZON!',
  },
  cockpitHighlights: [
    {
      label: 'Uhthoff Isı Kuralı',
      value: '36,0–36,8 °C (+0,5 °C ✕!)',
      detail: 'Aşırı ısıtıcı battaniye ve ateş psödoatak yapar! Sürekli ısı probu + agresif ateş kontrolü; Atropin/Skopolamin ✕.',
      tone: 'rose',
    },
    {
      label: 'NMB & Dalfampridin',
      value: 'Sch ✕ · Kantitatif TOF!',
      detail: 'Motor defisit/spastisitede Süksinilkolin ✕! Spastisite/Dalfampridin direnç, Baklofen duyarlılık yapar → Rokuronyum + Sugammadeks.',
      tone: 'amber',
    },
    {
      label: 'Nöroaksiyel & Obstetrik',
      value: 'Epidural ✓ (PRIMS) · Spinal !',
      detail: 'Düşük konsantrasyonlu epidural güvenlidir; yüksek doz intratekal Lidokain/spinalden kaçın! Bazal defisiti yazılı belgele.',
      tone: 'indigo',
    },
    {
      label: 'Fingolimod / S1P & DMT’ler',
      value: 'Bradikardi / AV Blok · Steroid',
      detail: 'S1P: dirençli bradikardi/QTc (kesme!). Alemtuzumab: TSH/Trombosit! Yakın pulse Metilprednizolon: stres doz Hidrokortizon!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Uhthoff Fenomeni (Sıcaklığa Bağlı İletim Bloğu): Miyelin kılıfını yitirmiş aksonlarda sodyum kanalı güvenlik faktörü çok dardır. Vücut sıcaklığında yalnızca 0,5–1,0 °C artış aksiyon potansiyeli süresini kısaltarak sinir iletimini tamamen durdurur (görme bulanıklığı, motor güçsüzlük, solunum yetersizliği — gerçek yeni plak değil, soğutulunca düzelen “psödoatak”!).',
    'Üst Motor Nöron Denervasyonu, Otonomik Disfonksiyon & Solunum / Bulber Tutulum: Spinal ve beyin sapı plakları ekstrasinaptik AChR up-regülasyonu (Süksinilkolin hiperkalemisi!), baroreseptör refleks bozukluğu (ortostatik/indüksiyon hipotansiyonu!), zayıf öksürük/restriktif solunum, sessiz aspirasyon ve santral/obstrüktif uyku apnesi oluşturur.',
    'Nöroaksiyel Lokal Anestezik Duyarlılığı & PRIMS Obstetrik Kanıtı: Miyelinsiz spinal sinir kökleri doğrudan yüksek konsantrasyonlu intratekal lokal anesteziklere (özellikle %5 Lidokain) karşı daha hassastır; buna karşın epidural boşlukta düşük konsantrasyonlu Ropivakain/Bupivakain + opioid ile sinir köküne ulaşan konsantrasyon çok düşüktür. Çok merkezli PRIMS çalışması epidural doğum analjezisinin postpartum MS atak sıklığını artırmadığını kanıtlamıştır.',
    'Modern MS Hastalık Modifiye Edici Tedavileri (DMT): S1P modülatörleri (Fingolimod/Siponimod/Ozanimod/Ponesimod) atriyal kardiyomiyositlerdeki S1P reseptörleriyle ağır bradikardi/AV blok yapar; Dalfampridin (4-aminopiridin) K⁺ kanallarını bloke ederek nöbet eşiğini düşürür ve NMB’leri kısmen antagonize eder; Alemtuzumab %30–40 otoimmün tiroidit ve ITP; Kladribin ağır lenfopeni; yüksek doz pulse steroidler ise HPA baskılanması oluşturur.',
  ],
  severityClassification: {
    title: 'Multipl Skleroz Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Remisyondaki RRMS (Minimal Engellilik · EDSS < 3 · Stabil DMT)',
        criteria:
          'Son 6 haftada yeni atak yok, bulber/solunum tutulumu yok, bazal muayene stabil.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır: ısı takibi (36,0–36,8 °C), bazal nörolojik defisit kaydı, DMT kontrolü (Fingolimod EKG / Alemtuzumab TSH-Plt!), düşük konsantrasyonlu epidural veya genel anestezi!',
      },
      {
        stage: 'Fenotip 2 — Akut MS Atağı (Relaps) veya Yeni Başlangıçlı İlerleyici Nörolojik Defisit',
        criteria:
          'Yeni optik nörit, akut motor güçsüzlük, ataksi, yeni beyin sapı bulgusu veya aktif IV pulse Metilprednizolon tedavisi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ATAK YATIŞANA DEK (≥ 4–6 HAFTA) ERTELE! Acil cerrahide stres doz Hidrokortizon, Süksinilkolin ✕, sıkı normotermi ve nöroloji eşliğinde takip!',
      },
      {
        stage: 'Fenotip 3 — İleri SPMS / PPMS (EDSS ≥ 6 · Ağır Spastisite · Bulber / Solunum / İntratekal Baklofen)',
        criteria:
          'Tekerlekli sandalye/yatak bağımlılığı, ciddi spastisite, disfaji/sessiz aspirasyon, zayıf öksürük, otonomik labilite, intratekal Baklofen pompası.',
        anestheticImplication:
          'SÜKSİNİLKOLİN MUTLAK ✕! Aspirasyon koruması, düşük doz Rokuronyum + kantitatif TOF + Sugammadeks, intratekal Baklofen pompası devamı, otonomik hipotansiyon koruması ve HDU/YBÜ!',
      },
      {
        stage: 'Fenotip 4 — S1P Modülatörü (Fingolimod / Siponimod / Ozanimod) veya Dalfampridin / Alemtuzumab Alan MS',
        criteria:
          'Kardiyak iletim, nöbet veya otoimmün hematolojik/endokrin yan etki potansiyelli modern DMT kullanımı.',
        anestheticImplication:
          'S1P’de preop EKG + Atropin/Adrenalin/pacing hazır (ilacı kesme — rebound atak!). Dalfampridinde epileptojenik ajan ✕ + TOF! Alemtuzumabda preop trombosit + TSH/sT4!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Uhthoff Fenomeni Koruması (Hedef 36,0–36,8 °C · Aşırı Isıtma & Ateş ✕!)',
      content:
        'Vücut ısısında 0,5 °C’lik artış bile demiyelinize aksonlarda ani iletim bloğu (görme kaybı, hemiparezi, solunum kas güçsüzlüğü = psödoatak!) yapar! Sürekli çekirdek ısı monitörizasyonu şarttır; ısıtıcı battaniye 36,5–36,8 °C üstüne taşırılmaz, en küçük post-op ateş (> 37,2–37,5 °C) Parasetamol ve fiziksel soğutmayla agresif bastırılır ve terlemeyi engelleyen Atropin/Skopolaminden kaçınılır!',
    },
    {
      number: 2,
      title: 'Spastisite & Motor Defisitte Süksinilkolin MUTLAK ✕ — Çift Yönlü NMB Yanıtı İçin Kantitatif TOF!',
      content:
        'Üst motor nöron hasarı, spastisite veya motor güçsüzlüğü olan MS hastasında Süksinilkolin ekstrasinaptik AChR up-regülasyonuyla ölümcül hiperkalemik arrest yapar (MUTLAK ✕)! Non-depolarizanlara ise spastisite/Dalfampridin nedeniyle direnç, ileri güçsüzlük/Baklofen nedeniyle aşırı duyarlılık görülebilir → Rokuronyum en az etkilenen ekstremiteden KANTİTATİF TOF ile titre edilip Sugammadeks ile TOF ≥ 0,95’e döndürülür!',
    },
    {
      number: 3,
      title: 'Nöroaksiyel & Obstetrik Karar (PRIMS & ASRA): Düşük Konsantrasyonlu Epidural Güvenli · Yüksek Doz Spinalden Kaçın!',
      content:
        'PRIMS çalışması doğumda düşük konsantrasyonlu epidural analjezinin (Ropivakain/Bupivakain + Fentanil) postpartum MS atak riskini artırmadığını kanıtlamıştır — aksine ağrı stresini ve hipertermiyi önler! Buna karşın yüksek konsantrasyonlu intratekal lokal anestezikler (özellikle Lidokain!) demiyelinize spinal köklerde nörotoksisite riski taşıdığından elektifte spinal yerine epidural, USG periferik blok veya genel anestezi tercih edilir; mevcut defisitler önceden mutlaka belgelenir!',
    },
    {
      number: 4,
      title: 'Modern DMT Güvenliği — Fingolimod / S1P Bradikardisi, Dalfampridin (Nöbet!) & Alemtuzumab / Kladribin!',
      content:
        'Fingolimod, Siponimod, Ozanimod ve Ponesimod ağır sinüs bradikardisi, AV blok ve indüksiyon hipotansiyonu yapar (Atropine yanıt zayıf olabilir → Adrenalin/İzoproterenol/transkütan pacing hazır!; ani kesilirse ağır rebound MS atağı yapar → kesilmez!). Dalfampridin (4-aminopiridin) nöbet eşiğini düşürür (Meperidin/Tramadol/Ketamin ✕!). Alemtuzumab %30–40 otoimmün tiroidit ve ITP (preop TSH + trombosit!), Kladribin ise lenfopeni (ışınlanmış kan ürünü!) yapar.',
    },
    {
      number: 5,
      title: 'Yakın Pulse Steroidde Stres Doz Hidrokortizon & İntratekal / Oral Baklofen Asla Kesilmez!',
      content:
        'Son 3–6 ayda MS atağı için yüksek doz IV Metilprednizolon (1 g/gün × 3–5 gün) almış hastada HPA ekseni baskılanmış olabilir → majör cerrahide stres doz IV Hidrokortizon! Spastisite için kullanılan oral veya intratekal Baklofen’in kesilmesi saatler içinde hayatı tehdit eden Baklofen yoksunluğuna (hipertermi, şiddetli spastisite, rabdomiyoliz, nöbet, çoklu organ yetmezliği!) yol açar → kesintisiz sürdürülür!',
    },
    {
      number: 6,
      title: 'Otonomik Disfonksiyon, Bulber / Solunum Koruması & Genel Anesteziklerin Güvenliği',
      content:
        'Hem Propofol TIVA hem Sevofluran/Desfluran MS’te güvenle kullanılabilir (asıl atak tetikleyicisi ilaç değil ateş, enfeksiyon ve cerrahi strestir!). İleri MS’te otonomik nöropati (sıvı + direkt Fenilefrin/Noradrenalin!), sessiz aspirasyon/disfaji ve zayıf öksürük öngörülerek tam uyanık ve TOF ≥ 0,95 ekstübasyon sağlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Çekirdek Vücut Sıcaklığı (En Kritik Hedef — Uhthoff!)',
      direction: 'stable',
      target: '36,0–36,8 °C (≥ 37,2–37,5 °C Ateş & Aşırı Aktif Isıtma ✕!)',
      rationale: '+0,5 °C artış bile demiyelinize aksonlarda ani iletim bloğu (Uhthoff psödoatağı) oluşturur; hipotermi ise titreme/stres yapar.',
    },
    {
      parameter: 'Kalp Hızı & İletim (S1P Modülatörleri: Fingolimod / Siponimod / Ozanimod)',
      direction: 'avoid_swing',
      target: 'HR ≥ 50–60/dk · PR & QTc Takibi (Dirençli Bradikardide Adrenalin / İzoproterenol / Pacing Hazır!)',
      rationale: 'S1P modülatörleri kardiyak S1P reseptörleriyle Atropine kısmi yanıtlı bradikardi ve AV blok yapabilir.',
    },
    {
      parameter: 'Kan Basıncı (Otonomik Nöropati & Serebral/Spinal Perfüzyon)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (MAP ≥ 65–75 mmHg · Övolemi + Direkt Vazopressör)',
      rationale: 'Beyin sapı/spinal plak kaynaklı otonomik disfonksiyon indüksiyonda ve epiduralde belirgin hipotansiyon yapar.',
    },
    {
      parameter: 'Nöromusküler Derlenme (Çift Yönlü NMB & Solunum Koruması)',
      direction: 'stable',
      target: 'En Az Etkilenen Koldan Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Spastisite/Dalfampridin direnç, ileri güçsüzlük/Baklofen ise aşırı duyarlılık yapar; rezidüel blok solunum yetmezliği/aspirasyon oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Spastisite, Motor Güçsüzlük, Üst Motor Nöron Defisiti veya Aktif Plakta!)',
        detail: 'Ekstrasinaptik nikotinik AChR up-regülasyonu nedeniyle ani masif potasyum salınımı ve ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'Yüksek Konsantrasyonlu İntratekal Lokal Anestezikler (Özellikle Spinal Lidokain)',
        detail: 'Demiyelinize spinal sinir köklerinde doğrudan nörotoksisite ve geçici/uzamış nörolojik kötüleşme riski taşır!',
        alternative: 'Düşük konsantrasyonlu epidural (Ropivakain/Bupivakain + Fentanil), USG periferik blok veya genel anestezi',
      },
      {
        agent: 'Santral Antikolinerjikler (Atropin / Skopolamin — Rutin Premedikasyon) & Aşırı Aktif Isıtma',
        detail: 'Terlemeyi baskılayarak hipertermiyi ve Uhthoff iletim bloğunu tetikler (bradikardide Glikopirolat veya S1P’de Adrenalin/İzoproterenol!).',
        alternative: 'Sürekli ısı probu, 36,0–36,8 °C hedefi ve gerektiğinde Glikopirolat',
      },
      {
        agent: 'Epileptojenik Ajanlar (Meperidin / Tramadol / Yüksek Ketamin — Dalfampridin Alanlarda!)',
        detail: '4-Aminopiridin (Dalfampridin / Fampyra®) nöbet eşiğini belirgin düşürür (özellikle GFR azalmışsa)!',
        alternative: 'Parasetamol + düşük konsantrasyonlu rejyonal/epidural + Fentanil/Remifentanil',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Spastisite / Dalfampridin vs İleri Güçsüzlük / Baklofen)',
        detail: 'Spastik kasta ve Dalfampridin kullananlarda direnç; ağır güçsüzlükte ve Baklofen/Dantrolen kullananlarda uzamış duyarlılık görülebilir!',
        alternative: 'En az etkilenen ekstremiteden kantitatif TOF monitörizasyonu altında titre Rokuronyum + Sugammadeks',
      },
      {
        agent: 'S1P Modülatörü (Fingolimod / Siponimod / Ozanimod) Alanlarda β-Blokerler, KKB & Deksmedetomidin',
        detail: 'Aditif sinüs bradikardisi, yüksek dereceli AV blok ve refrakter hipotansiyon oluşturabilir!',
        alternative: 'Sürekli 5-derivasyon EKG, düşük doz titrasyon ve Adrenalin/İzoproterenol/transkütan pacing hazır!',
      },
      {
        agent: 'Kladribin veya Ağır Lenfopenili DMT Alan Hastalarda Kan Transfüzyonu',
        detail: 'Derin hücresel lenfopenide transfüzyon ilişkili GVHD riski doğabilir!',
        alternative: 'Kladribin öyküsü/lenfopenide ışınlanmış (irradiated) kan ürünleri talep et',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA veya Sevofluran + Remifentanil + Rokuronyum / Sugammadeks',
        detail: 'MS atağını tetiklemez, hızlı ve berrak nörolojik değerlendirme sağlar ve Süksinilkolinsiz tam NMB derlenmesi sunar.',
      },
      {
        agent: 'Düşük Konsantrasyonlu Epidural Analjezi / Anestezi (Ropivakain/Bupivakain + Fentanil) & USG Periferik Sinir Blokları',
        detail: 'PRIMS çalışmasıyla güvenli olduğu kanıtlanmıştır; cerrahi/doğum stresini ve ağrı kaynaklı hipertermiyi önler.',
      },
      {
        agent: 'Parasetamol (Hem Analjezi Hem Ateş/Uhthoff Koruması!) + Soğuk / Oda Isısı Sıvı Hazırlığı',
        detail: 'Post-op ateşi en erken aşamada baskılayarak Uhthoff psödoatağını engeller.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'S1P Reseptör Modülatörleri (Fingolimod, Siponimod, Ozanimod, Ponesimod)',
        action: 'continue',
        actionLabel: 'KESİLMEZ (ANİ KESİMDE AĞIR REBOUND MS ATAĞI!) — PREOP EKG & BRADİKARDİ HAZIRLIĞI!',
        timing: 'Sabah devam; β-bloker/Deksmedetomidin etkileşimi izlenir',
        rationale: 'Fingolimod kesimi 4–12 haftada yıkıcı rebound inflamasyon yapar; bradikardi intraop yönetilir.',
      },
      {
        drugClass: 'Oral veya İntratekal Baklofen (Spastisite Tedavisi)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE KESİLMEZ! (ANİ KESİM = ÖLÜMCÜL BAKLOFEN YOKSUNLUĞU!)',
        timing: 'İntratekal pompa rezervuarı/alarmı preop doğrulanır; oral alamayacaksa NG/IV BZD köprülemesi',
        rationale: 'Hipertermi, şiddetli spastisite, rabdomiyoliz ve çoklu organ yetmezliğini önler.',
      },
      {
        drugClass: 'Yakın Yüksek Doz IV Metilprednizolon (Pulse Atak Tedavisi) veya Kronik Steroid',
        action: 'stress_dose',
        actionLabel: 'SON 3–6 AYDA TEKRARLAYAN PULSE STEROİD VARSA STRES DOZ IV HİDROKORTİZON!',
        timing: 'Majör cerrahide indüksiyonda IV 50–100 mg Hidrokortizon + glukoz takibi',
        rationale: 'HPA ekseni baskılanmasına bağlı dirençli perioperatif hipotansiyonu önler.',
      },
      {
        drugClass: 'Dalfampridin (Fampyra®), B-Hücre Tedavileri (Okrelizumab/Rituksimab) & Natalizumab / Alemtuzumab',
        action: 'individualize',
        actionLabel: 'DALFAMPRİDİN (NÖBET/NMB DİKKATİ!) · İNFÜZYON DMT’LERDE CERRAHİ TAKVİMİNİ NÖROLOJİYLE AYARLA',
        timing: 'Anti-CD20 (Okrelizumab) enfeksiyon/yara riskine göre elektif cerrahi infüzyondan uzaklaştırılabilir; Alemtuzumabda TSH + trombosit şart!',
        rationale: 'Enfeksiyon, kanama (ITP), tiroid ve nöbet komplikasyonlarını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Aktif MS Atağı (Relaps) veya Yeni Açıklanamayan Nörolojik Kötüleşme',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ATAK YATIŞANA DEK (≥ 4–6 HAFTA) ERTELE',
      detail: 'Aktif inflamasyon döneminde cerrahi stres ve ateş nörolojik hasarı ve perioperatif komplikasyonları artırır.',
    },
    {
      condition: 'Alemtuzumab Sonrası Saptanmamış Trombositopeni (ITP) / Tirotoksikoz veya Fingolimod Kaynaklı Yeni 2.–3. Derece AV Blok',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Hematoloji / Endokrinoloji / Kardiyoloji Stabilizasyonu',
      detail: 'DMT kaynaklı sekonder otoimmünite ve ileri AV blok önlenebilir perioperatif acillerdir.',
    },
    {
      condition: 'Remisyondaki Stabil MS (Bazal Defisit Belgeli · EKG & DMT Planı Net · Ateş/Enfeksiyon Yok)',
      decision: 'proceed',
      decisionLabel: 'SÜREKLİ ISI TAKİBİ (36,0–36,8 °C), SÜKSİNİLKOLİN YASAĞI & KANTİTATİF TOF İLE DEVAM',
      detail: 'Düşük konsantrasyonlu epidural veya genel anesteziyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'MS alt tipi (RRMS/SPMS/PPMS), son atak tarihi, mevcut tüm motor/duyusal/görsel/sfinkter defisitleri (nöroaksiyel ve medikolegal kayıt için ZORUNLU yazılı belgeleme!), ısı duyarlılığı (Uhthoff!), yutma/disfaji, solunum/öksürük gücü, ortostatik baş dönmesi ve eksiksiz DMT + Baklofen + pulse steroid öyküsü alınır.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (özellikle Fingolimod/Siponimod/Ozanimod alanlarda HR/PR/QTc!), tam kan + trombosit + lenfosit (Alemtuzumab ITP / Kladribin lenfopeni!), elektrolitler/böbrek (Dalfampridin!), Alemtuzumabda TSH/sT4; ileri EDSS/bulber tutulumda akciğer grafisi/SFT/AKG ve gizli İYE (nörojenik mesane → ateş/Uhthoff tetikleyicisi!) taraması!',
      ],
      optimizationAndConsults: [
        'İdrar yolu enfeksiyonu veya subfebril ateş ameliyat öncesi mutlaka tedavi edilir; gebe MS hastasında Kadın Doğum + Nöroloji ile düşük konsantrasyonlu erken epidural ve postpartum 3 aylık doğal atak riski bilgilendirmesi yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Propofol TIVA veya Sevofluran + Remifentanil + Rokuronyum/Sugammadeks (Süksinilkolin ✕!) güvenlidir. Rejyonalde düşük konsantrasyonlu epidural veya USG kılavuzlu periferik sinir bloğu tercih edilir; yüksek konsantrasyonlu spinal (özellikle Lidokain) elektifte önerilmez!',
      ],
      monitoringAndAccess: [
        'Zorunlu sürekli çekirdek ısı probu (36,0–36,8 °C!), 5-derivasyon EKG (S1P bradikardi/AV blok!), en az etkilenen ekstremiteden kantitatif TOF ve otonomik labilite/büyük cerrahide invaziv arter hattı!',
      ],
      airwayManagement: [
        'Bulber disfaji/aspirasyon öyküsünde modifiyeli RSI (Rokuronyum 1,2 mg/kg — Süksinilkolin MUTLAK ✕!).',
      ],
      inductionAndMaintenance: [
        'S1P modülatörü alanlarda indüksiyonda dirençli bradikardi/hipotansiyona karşı Adrenalin/İzoproterenol ve transkütan pacing hazır; yakın pulse steroid öyküsünde indüksiyonda IV Hidrokortizon; nörojenik mesane/enfeksiyon profilaksisi titizlikle uygulanır.',
      ],
      ventilationFluidPosition: [
        'Aşırı ısıtıcı battaniyeden kesinlikle kaçınılır (36,5–36,8 °C üstünde ısıtıcı kapatılır!), oda sıcaklığında dengeli sıvılarla övolemi korunur; spastik/kontraktürlü ekstremitelerde sinir/cilt bası koruması yapılır.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır (Atropin + Neostigmin yerine terleme/ateş bozmayan güvenli derlenme!); hasta tam uyanık, normotermik ve güçlü öksürükle ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İleri EDSS, bulber/solunum tutulumu, intratekal Baklofen pompası veya S1P bradikardisi olan hastalar HDU/YBÜ’de sürekli ısı, ritim, solunum ve bazal nörolojik karşılaştırma altında izlenir.',
      ],
      analgesiaStrategy: [
        'Düzenli Parasetamol (hem ağrı hem ateş/Uhthoff koruması!) + düşük konsantrasyonlu epidural/periferik blok + titre kısa etkili opioid (Dalfampridinde Meperidin/Tramadol ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'S1P modülatörleri ve Baklofen aksatılmadan sürdürülür. Post-op yeni motor güçsüzlük veya görme kaybında ilk iş ATEŞ ÖLÇMEK ve SOĞUTMAKTIR (Uhthoff psödoatağı mı, gerçek atak mı, yoksa epidural hematom mu — acil MRG ayrımı!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ms-obstetric-prims-and-dmt-table',
      title: 'İki Hayati MS Başlığı: Gebelik / PRIMS Çalışması & Modern DMT’ler (S1P · Dalfampridin · Alemtuzumab)',
      badge: 'Obstetrik (PRIMS) & DMT',
      tone: 'indigo',
      items: [
        'Gebelik & Doğumda MS (PRIMS Çalışması & Chestnut’s): Gebelik boyunca MS atak sıklığı %70’e kadar azalır, ancak doğum sonrası ilk 3 ayda doğal olarak yükselir! PRIMS çalışması düşük konsantrasyonlu EPİDURAL analjezinin (Ropivakain/Bupivakain + Fentanil) postpartum atak oranını ARTIRMADIĞINI kanıtlamıştır — aksine ağrı stresini ve 2. evre ateş/yorgunluğunu azaltır! Sezaryende mümkünse mevcut epiduralin yükseltilmesi tercih edilir; acil spinal gerekiyorsa en düşük etkin Bupivakain dozu + opioid kullanılır ve bazal defisitler önceden belgelenir.',
        'Modern DMT Hızlı Nöbet Özeti: (1) Fingolimod / Siponimod / Ozanimod / Ponesimod (S1P) → dirençli bradikardi, AV blok, QTc uzaması (kesme → rebound atak; Adrenalin/pacing hazır!); (2) Dalfampridin (4-aminopiridin) → nöbet eşiği ↓ + non-depolarizan NMB antagonizması; (3) Alemtuzumab → %30–40 otoimmün tiroidit & ITP (preop TSH + trombosit!); (4) Okrelizumab / Rituksimab / Kladribin → enfeksiyon riski (Kladribin lenfopenisinde ışınlanmış kan!); (5) İntratekal Baklofen → ani kesimde ölümcül yoksunluk krizi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'MS’te Üç Akut Perioperatif Kriz: S1P (Fingolimod) Dirençli Bradikardi / AV Blok vs Uhthoff Hipertermi Psödoatağı vs Baklofen Yoksunluğu',
    subtitle: 'Atropine Yanıtsız Bradikardi, Post-Op Ani Nörolojik Kötüleşme veya Hipertermik Spastisitede İlk 60 Saniye',
    triggers: [
      'Fingolimod/Siponimod + anestezi indüksiyonu / β-bloker / vagal uyarı (dirençli bradikardi & AV blok!)',
      'Ateş (> 37,5 °C), aşırı aktif ısıtıcı battaniye veya gizli İYE (Uhthoff psödoatağı!)',
      'Oral/intratekal Baklofen’in atlanması veya intratekal kateter tıkanması (Baklofen yoksunluk krizi!)',
    ],
    recognition: [
      'S1P BRADİKARDİ / AV BLOK: HR < 40/dk, Mobitz II / tam AV blok ve Atropine yetersiz yanıtla hipotansiyon!',
      'UHTHOFF PSÖDOATAĞI: Vücut ısısı > 37,5 °C iken ani bulanık görme, yeni/artan hemiparezi veya ekstübasyon sonrası solunum yetersizliği!',
      'BAKLOFEN YOKSUNLUĞU: Şiddetli rebound spastisite, kaşıntı, yüksek ateş (> 39 °C), taşikardi, nöbet ve CK ↑↑↑ rabdomiyoliz!',
    ],
    immediateSteps: [
      '1. S1P DİRENÇLİ BRADİKARDİ / AV BLOK İSE: Vagal/cerrahi uyaranı durdur, %100 O₂ ver; IV Atropin (0,5–1 mg) dene — yanıt yetersizse vakit kaybetmeden IV ADRENALİN (2–10 µg/dk) veya İZOPROTERENOL infüzyonu başlat ve TRANSKÜTAN PACİNG uygula!',
      '2. POST-OP ANİ NÖROLOJİK KÖTÜLEŞME (UHTHOFF vs EPİDURAL HEMATOM) İSE: Derhal çekirdek ısıyı ölç — ateş varsa tüm ısıtıcıları kapat, IV Parasetamol (1 g) + aktif fiziksel soğutma (soğuk IV sıvı/buz paketleri) başlat ve enfeksiyon/İYE tara! Epidural yapılmışsa ve şiddetli sırt ağrısı/ilerleyici parapleji varsa Uhthoff varsaymadan ACİL SPİNAL MRG çek!',
      '3. İNTRATEKAL BAKLOFEN YOKSUNLUĞU İSE: Derhal yüksek doz IV Benzodiazepin (Midazolam/Diazepam) + Propofol sedasyonu, aktif soğutma, agresif IV sıvı (rabdomiyoliz!) ve yüksek doz oral/NG Baklofen başla; pompa/kateter restorasyonu için ACİL NÖROŞİRÜRJİ aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / Dirençli Bradikardi & Pacing Protokolünü Aç',
  },
  quickChecklist: [
    'MS alt tipi, son atak tarihi (> 4–6 hafta stabil!), tüm bazal nörolojik defisitler (yazılı!) ve tüm DMT + Baklofen + pulse steroid öyküsü doğrulandı',
    'Sürekli çekirdek ısı probu takıldı (hedef 36,0–36,8 °C · aşırı aktif ısıtma & Atropin/Skopolamin ✕ · erken Parasetamol hazır!)',
    'Spastisite/motor defisitte Süksinilkolin kesinlikle dışlandı; en az etkilenen ekstremiteden kantitatif TOF ile Rokuronyum + Sugammadeks planlandı',
    'Fingolimod/S1P alanlarda EKG + Adrenalin/pacing hazırlandı (ilaç kesilmedi!); Alemtuzumabda TSH/trombosit, yakın pulse steroidde stres doz Hidrokortizon, Baklofende kesintisiz devam sağlandı',
    'Nöroaksiyel gerekiyorsa yüksek konsantrasyonlu spinal (Lidokain) yerine düşük konsantrasyonlu epidural / USG periferik blok seçildi ve postpartum/post-op beklentiler paylaşıldı',
  ],
  contextualLinks: [
    {
      label: 'Guillain-Barré Sendromu — GBS (Demiyelinizan Polinöropati, Otonomi & Sch Yasağı)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Nöroloji',
    },
    {
      label: 'Miyastenia Gravis — MG (Nöromusküler Güçsüzlük & TOF/Sugammadeks Karşılaştırması)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöroloji',
    },
    {
      label: 'Tortikolis / Servikal Distoni (İntratekal Baklofen Yoksunluğu & Spastisite)',
      href: '#arac=comorbidities&sub=torticollis',
      badge: 'Nöroloji',
    },
    {
      label: 'ACLS / Bradikardi & Pacing Acil Protokolü (Fingolimod / S1P Dirençli AV Blok)',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Parasetamol Protokolü (Uhthoff Ateş Koruması & Multimodal Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Atropinsiz TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Yakın Pulse Metilprednizolon Sonrası Stres Doz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (MS’te Güvenli TIVA & Baklofen Yoksunluğu Kurtarma)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Makris A, Piperopoulos A, Karmaniolou I. Multiple Sclerosis: Basic Knowledge and New Insights in Perioperative Management. J Anesth. 2014;28(2):267–278.',
      type: 'textbook',
      note: 'Uhthoff fenomeni (+0,5 °C), Süksinilkolin hiperkalemi yasağı, çift yönlü NMB yanıtı, otonomik disfonksiyon ve modern DMT’ler.',
    },
    {
      citation:
        'Confavreux C, Hutchinson M, Hours MM, et al. (PRIMS Study Group). Rate of Pregnancy-Related Relapse in Multiple Sclerosis. N Engl J Med. 1998;339(5):285–291 & Chestnut DH, et al. Chestnut’s Obstetric Anesthesia (6th Ed.).',
      type: 'trial',
      note: 'Doğumda düşük konsantrasyonlu epidural analjezinin postpartum MS atak sıklığını artırmadığını gösteren dönüm noktası PRIMS çalışması.',
    },
    {
      citation:
        'Neal JM, Barrington MJ, Brull R, et al. ASRA Practice Advisory on Neurologic Complications Associated With Regional Anesthesia & Dorotta IR, Schubert A. Multiple Sclerosis and Anesthetic Implications. Curr Opin Anaesthesiol. 2002.',
      type: 'guideline',
      note: 'Demiyelinize aksonlarda yüksek konsantrasyonlu intratekal lokal anestezik (spinal Lidokain) nörotoksisitesi, S1P bradikardisi ve Baklofen yoksunluğu.',
    },
  ],
};
