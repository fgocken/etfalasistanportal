import { ComorbidityDefinition } from '../../types/comorbidities';

export const porphyria: ComorbidityDefinition = {
  id: 'porphyria',
  name: 'Porfiri — Akut Hepatik (AIP · VP · HCP · ADP) & Kutanöz / Eritropoietik Porfiriler (ORPHA:95157 · ORPHA:79276 · NAPOS · Hem Arjinat)',
  englishName: 'Porphyria (Acute Hepatic & Cutaneous Porphyrias)',
  shortCode: 'Porfiri (AHP / AIP)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['hepatobilier_gis', 'norolojik_noromuskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:95157 · ORPHA:79276',
  aliases: [
    'Porphyria',
    'Porfiri',
    'Akut İntermittan Porfiri',
    'Acute Intermittent Porphyria',
    'AIP',
    'Akut Hepatik Porfiri',
    'Acute Hepatic Porphyria',
    'AHP',
    'Variegat Porfiri',
    'Variegate Porphyria',
    'VP',
    'Herediter Koproporfiri',
    'Hereditary Coproporphyria',
    'HCP',
    'ADP',
    'ALA Dehidrataz Eksikliği',
    'Eritropoietik Protoporfiri',
    'EPP',
    'Porfiri Kutanea Tarda',
    'PCT',
    'ORPHA:95157',
    'ORPHA:79276',
    'ORPHA:79473',
    'ORPHA:79273',
    'ALAS1',
    'Hem Arjinat',
    'Normosang',
    'Hemin',
    'Givosiran',
    'NAPOS',
  ],
  tags: [
    {
      label: 'KESİN YASAK: Barbitürat (Tiopental/Fenobarbital) · Etomidat · Metamizol · Diklofenak · Fenitoin / Valproat!',
      tone: 'rose',
    },
    {
      label: 'GÜVENLİ (NAPOS): Propofol · Sevofluran/Desfluran · Fentanil/Remifentanil · Rokuronyum/Sisatrak. · Bupivakain!',
      tone: 'emerald',
    },
    {
      label: 'Açlık = ALAS1 İndüksiyonu! Sabah İlk Vaka + %5–%10 Dekstroz + %0,9 NaCl (SIADH Hiponatremi Koruması!)',
      tone: 'amber',
    },
    {
      label: 'Akut Kriz: IV Hem Arjinat (3–4 mg/kg × 4 g) + Glukoz · Nöbet: MgSO₄/Lorazepam · EPP/VP: 400 nm Sarı Işık Filtresi!',
      tone: 'indigo',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · NAPOS (drugs-porphyria.org) · AGA 2023 AHP · Stoelting’s 8e',
  summary:
    'Akut hepatik porfiriler (AIP, VP, HCP, ADP), hem biyosentezindeki enzim defektleri nedeniyle açlık, cerrahi stres, enfeksiyon veya porfirojenik ilaçlarla hepatik ALAS1 enziminin aşırı uyarılması sonucu nörotoksik δ-ALA ve PBG birikerek otonomik fırtına, ağır SIADH hiponatremi, nöbet ve ilerleyici bulber/solunum felcine yol açan nadir metabolik hastalıklardır. Perioperatif güvenlik; NAPOS doğrulanmış güvenli ilaçların (Propofol, Sevofluran/Desfluran, Fentanil/Remifentanil, Bupivakain) seçilmesine, uzun açlığın izotonik dekstroz infüzyonuyla önlenmesine, aktif atakta elektif cerrahinin ertelenmesine ve kriz anında IV Hem Arjinat ile güvenli nöbet kontrolüne dayanır.',
  redFlagBanner: {
    title: 'Porfiride 5 Hayati Anestezi Tuzağı',
    message:
      '1) Porfirojenik ilaç yasağı (ALAS1 / CYP450 indüksiyonu): Barbitüratlar (Tiopental, Metoheksital, Fenobarbital), Etomidat, Metamizol (Dipiron), Diklofenak, Metoklopramid, Sulfonamidler, Eritromisin, Rifampisin ve antiepileptiklerden Fenitoin, Karbamazepin ile Valproat akut hepatik porfiri (AIP, VP, HCP, ADP) krizini doğrudan tetikler; indüksiyonda Propofol, idamede Propofol TIVA veya Sevofluran/Desfluran ve analjezide Fentanil/Remifentanil/Morfin 1. basamak güvenli ajanlardır. 2) Açlık ve stresin kendisi güçlü bir kriz tetikleyicisidir: Açlık karaciğerde PGC-1α üzerinden doğrudan ALAS1 sentezini artırır; hasta ameliyat listesinde ilk vaka olarak alınmalı, preoperatif açlık kısaltılmalı ve %0,9 NaCl içinde %5–%10 Dekstroz (300–400 g/gün glukoz eşdeğeri) başlanmalıdır (tek başına hipotonik %5 dekstroz SIADH hiponatremisini derinleştirip nöbet yapar!). 3) Aktif akut atakta elektif cerrahi mutlak kontrendikedir: Taşikardi, hipertansiyon, şiddetli karın ağrısı, kırmızı/koyu idrar, hiponatremi (Na⁺ < 120–125) veya nöropati/bulber güçsüzlük varken yapılan cerrahi yüksek solunum yetmezliği ve ölüm riski taşır; önce IV Hem Arjinat ile atak baskılanmalıdır. 4) Porfirik nöbette klasik antiepileptik yasağı: Fenitoin, Fenobarbital, Karbamazepin ve Valproat nöbeti durdurmak yerine porfiri krizini ölümcül biçimde alevlendirir; nöbette IV Magnezyum Sülfat, Lorazepam/Midazolam, Levetirasetam veya Propofol kullanılır. 5) Kutanöz/eritropoietik tiplerde (EPP, VP, HCP) ameliyathane ışık yanığı: PCT ve EPP ilaçla akut nörovisseral atak yapmaz, ancak EPP, VP ve HCP’de ameliyathane tavan lambalarındaki 400–410 nm (Soret bandı) mavi ışık açık iç organlarda ve ciltte ağır fototoksik yanık oluşturabilir → sarı/amber ışık filtresi ve sık SpO₂ prob değişimi gerekir.',
  },
  cockpitHighlights: [
    {
      label: 'Kesin Yasak İlaçlar',
      value: 'Tiopental · Etomidat · Metamizol ✕',
      detail: 'Barbitürat, Etomidat, Metamizol, Diklofenak, Metoklopramid, Fenitoin/Valproat/Karbamazepin, Sulfonamid, Ketamin ✕!',
      tone: 'rose',
    },
    {
      label: 'Güvenli Anestezi (NAPOS)',
      value: 'Propofol · Sevo · Remi · Bupivakain',
      detail: 'Propofol, Sevofluran/Desfluran, Fentanil/Remi/Morfin, Rokuronyum/Sisatrakuryum/Sugammadeks, Ondansetron, Esmolol!',
      tone: 'emerald',
    },
    {
      label: 'Açlık & SIADH Dengesi',
      value: 'İlk Vaka · %0,9 NaCl + %5–10 Dekstroz',
      detail: 'Açlık ALAS1’i uyarır (≥ 300 g/gün glukoz)! Tek başına hipotonik dekstroz ✕ (SIADH Na⁺ düşüşü → nöbet / ODS)!',
      tone: 'amber',
    },
    {
      label: 'Kriz & Fotokoruma',
      value: 'IV Hem Arjinat · 400 nm Filtre',
      detail: 'Krizde Hem Arjinat 3–4 mg/kg/gün (%20 Albümin!) + MgSO₄/Lorazepam; EPP/VP/HCP’de sarı/amber ameliyat ışığı filtresi!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Hem Biyosentezi & ALAS1 Kaskadı (Akut Hepatik Porfiriler): Karaciğerdeki hız kısıtlayıcı ilk enzim olan ALAS1 (δ-aminolevulinik asit sentaz-1), normalde hücre içi serbest hem havuzu tarafından negatif geri bildirimle baskılanır. AIP (HMBS/PBGD eksikliği), VP (PPOX), HCP (CPOX) ve ADP (ALAD) hastalarında CYP450 indükleyen ilaçlar (hem tüketimini artırır!), açlık (PGC-1α ile doğrudan ALAS1 genini uyarır!), enfeksiyon, cerrahi stres, alkol veya luteal faz progesteronu ALAS1’i aşırı yükselttiğinde nörotoksik öncüller olan δ-ALA ve porfobilinojen (PBG) birikir.',
    'Nörovisseral Krizin 4 Hayati Klinik Tablosu: δ-ALA nörotoksisitesi (GABA reseptör etkileşimi ve aksonal dejenerasyon) ile (1) Otonomik fırtına (şiddetli difüz karın ağrısı — sıklıkla gereksiz laparotomiye yol açar!, taşikardi, hipertansiyon, terleme, ileus), (2) Hipotalamik etkilenmeyle SIADH ve ağır hiponatremi (Na⁺ < 115–125 mEq/L → nöbet/beyin ödemi), (3) Akut aksonal motor polinöropati (Guillain-Barré sendromunu taklit eden proksimal/yükselen felç, bulber tutulum ve diyafram/solunum arresti!) ve (4) Psikiyatrik/deliryum bulguları ile güneşte bekleyince kırmızı/porto şarabı rengine dönen idrar gelişir.',
    'Akut Hepatik vs Saf Kutanöz / Eritropoietik Porfiriler: PCT (Porfiri Kutanea Tarda — en sık porfiri) ve EPP (Eritropoietik Protoporfiri · ORPHA:79278) δ-ALA/PBG biriktirmediği için porfirojenik ilaçlarla akut nörovisseral atak YAPMAZ. Ancak EPP (özellikle karaciğer yetmezliği/nakli gereken ağır olgularda!), VP ve HCP’de ciltte ve iç organlarda biriken porfirinler 400–410 nm (Soret bandı) mavi ışığı emerek serbest oksijen radikalleri üretir ve uzun açık cerrahilerde (özellikle karaciğer nakli / laparotomi!) şiddetli cilt ve visseral fototoksik yanık/perforasyon oluşturabilir.',
  ],
  severityClassification: {
    title: 'Porfiri Alt Tipleri & Perioperatif Risk Sınıflaması',
    rows: [
      {
        stage: 'Latent / Remisyonda Akut Hepatik Porfiri (AIP · VP · HCP · ADP)',
        criteria:
          'Genetik/biyokimyasal tanı mevcut ancak son 6–12 ayda akut atak yok, bazal nörolojik muayene ve Na⁺ normal.',
        anestheticImplication:
          'ELEKTİF CERRAHİ GÜVENLİ — ANCAK TETİKLEYİCİ HATA AFFETMEZ! Yalnızca NAPOS güvenli ilaç listesi (Propofol, Sevo/Desfluran, Fentanil/Remi, Bupivakain), sabah ilk vaka, izotonik dekstroz infüzyonu ve post-op 48–72 sa atak izlemi zorunludur.',
      },
      {
        stage: 'Aktif Akut Nörovisseral Porfiri Krizi (Akut AHP Atağı)',
        criteria:
          'Şiddetli karın ağrısı, taşikardi/HT, koyu/kırmızı idrar (yüksek idrar PBG/ALA), SIADH hiponatremi, deliryum, nöbet veya akut motor/bulber güçsüzlük.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR! Acil cerrahi zorunluysa önce IV Hem Arjinat (3–4 mg/kg), yüksek doz izotonik glukoz, Esmolol/Labetalol, güvenli nöbet/hava yolu kontrolü ve YBÜ gerekir.',
      },
      {
        stage: 'Tekrarlayan Ağır AHP (Givosiran siRNA veya Profilaktik Hemin Tedavisi Altında)',
        criteria:
          'Aylık SC Givosiran (ALAS1 hedefli siRNA) veya düzenli profilaktik Hem Arjinat kullanan, eşlik eden kronik nöropati/HT/KBH olabilen hastalar.',
        anestheticImplication:
          'YÜKSEK RİSK! Givosiran tedavisine rağmen NAPOS güvenli ilaç kuralı ve açlık koruması aynen sürdürülür; Givosiran ilişkili transaminaz, kreatinin/eGFR ve hiperhomosisteinemi (VTE riski!) kontrol edilir.',
      },
      {
        stage: 'Kutanöz / Eritropoietik Porfiriler (PCT · EPP) & Karışık (VP · HCP) — Fototoksisite',
        criteria:
          'PCT ve EPP’de ilaçla akut nörovisseral kriz riski YOKTUR; ancak EPP, VP ve HCP’de belirgin fotosensitivite ve EPP’de kolestatik karaciğer hastalığı bulunabilir.',
        anestheticImplication:
          'EPP, VP ve HCP’de (özellikle uzun açık karın/nakil cerrahisinde!) ameliyathane tavan lambalarına 400–410 nm sarı/amber filtre takılır, cilt örtülür, SpO₂ probu sık yer değiştirilir; VP ve HCP’de ek olarak tam AHP ilaç kısıtlaması uygulanır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her İlacı NAPOS (drugs-porphyria.org) Güvenli Listesinden Doğrula — Barbitürat, Etomidat ve Metamizol MUTLAK ✕!',
      content:
        'Akut hepatik porfiride (AIP, VP, HCP, ADP) tek bir yanlış indüksiyon veya analjezik dozu (Tiopental, Etomidat, Metamizol, Diklofenak, Metoklopramid) ölümcül krizi tetikleyebilir. Güvenli omurga: Propofol (indüksiyon/TIVA) + Sevofluran veya Desfluran + Fentanil/Remifentanil/Morfin + Rokuronyum/Sisatrakuryum/Sugammadeks + Ondansetron/Deksametazon + Parasetamol/İbuprofen/Ketorolak + Bupivakain/Levobupivakain.',
    },
    {
      number: 2,
      title: 'Açlık ve Stresi Önle: Sabah İlk Vaka + İzotonik Dekstroz İnfüzyonu (SIADH Hiponatremisine Dikkat!)',
      content:
        'Açlık karaciğerde ALAS1 enzimini doğrudan indükler! Hasta listenin ilk vakası olarak planlanır, berrak karbonhidratlı sıvı alımı ameliyattan 2 saat öncesine kadar desteklenir ve damar yolu açılır açılmaz %0,9 NaCl içinde %5–%10 Dekstroz infüzyonu (erişkinde ~2–4 mg/kg/dk veya 300–400 g/gün glukoz eşdeğeri) başlanır. Tek başına hipotonik %5 dekstroz vermek SIADH zemininde ani ağır hiponatremi ve nöbet oluşturabileceğinden mutlaka sodyumlu/izotonik bazda verilir ve serum Na⁺ yakından izlenir.',
    },
    {
      number: 3,
      title: 'Rejyonal / Nöraksiyel Anestezi: Bupivakain Güvenlidir, Ancak Önce Mevcut Nöropatiyi Belgele!',
      content:
        'Rejyonal anestezi cerrahi stres yanıtını baskılar ve Bupivakain/Levobupivakain NAPOS’a göre güvenlidir (Lidokain/Ropivakain için tarihsel çekinceler olsa da Bupivakain en temiz 1. basamaktır). Ancak aktif porfiri atağı veya ilerleyici nöropati varken nöraksiyel bloktan kaçınılır (doğal olarak ilerleyen porfirik felç bloğa atfedilebilir!); stabil hastada ise işlem öncesi ayrıntılı motor/duyu nörolojik muayene mutlaka kayıt altına alınır.',
    },
    {
      number: 4,
      title: 'Otonomik Fırtınada β-Bloker (Esmolol/Labetalol) & Nöbette Fenitoin/Barbitürat Yasağı!',
      content:
        'Porfirik otonomik krizde görülen şiddetli taşikardi ve hipertansiyonda Esmolol, Propranolol veya Labetalol (ve ağrı için IV Morfin/Fentanil) 1. basamaktır (Nifedipin ve Hidralazin porfirojenik risk nedeniyle kaçınılır!). Nöbet geliştiğinde Fenitoin, Fenobarbital, Karbamazepin ve Valproat KESİNLİKLE verilmez → IV Magnezyum Sülfat, Lorazepam/Midazolam, Levetirasetam veya Propofol ile kontrol sağlanır.',
    },
    {
      number: 5,
      title: 'Kriz Şüphesinde Erken IV Hem Arjinat (Normosang) & EPP / VP / HCP’de Ameliyathane Işık Filtresi',
      content:
        'Akut krizde tek spesifik enzim baskılayıcı tedavi IV Hem Arjinat (Normosang, 3–4 mg/kg/gün × 4 gün) olup ALAS1’i doğrudan negatif geri bildirimle durdurur; ciddi tromboflebit yaptığından %20 Albümin içinde sulandırılıp santral venden veya çok geniş periferik venden yavaş verilir. EPP, VP ve HCP hastalarında ameliyathane lambalarındaki 400–410 nm mavi ışık fototoksik yanık yaptığından uzun cerrahilerde sarı/amber ışık filtresi takılır ve gereksiz ışık maruziyeti en aza indirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Otonomik İstikrar (Ağrı & Sempatik Fırtına Koruması)',
      direction: 'avoid_swing',
      target: 'Kalp Hızı 60–90/dk · OAB Bazalin ±%20’si · Esmolol / Labetalol + Yeterli Opioid Analjezisi',
      rationale: 'Ağrı ve sempatik stres ALAS1’i uyarır; aktif atakta otonomik labilite ani HT krizi veya vazovagal arrest yapabilir.',
    },
    {
      parameter: 'Glukoz & Sodyum Dengesi (Açlık ✕ · SIADH Hiponatremi ✕)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (%0,9 NaCl + %5–10 Dekstroz) · Na⁺ 135–145 mEq/L (Hızlı Düzeltme ≤ 6–8 mEq/L/24 sa!)',
      rationale: 'Hipoglisemi/açlık porfiri krizini tetikler; hipotonik sıvı SIADH hiponatremisini derinleştirip nöbet/beyin ödemi yapar.',
    },
    {
      parameter: 'Solunum & Bulber Güvenlik (İlerleyici Motor Nöropati)',
      direction: 'stable',
      target: 'Vital Kapasite (FVC) İzlemi · Kantitatif TOF ≥ 0,95 · Bulber Tutulumda Erken Entübasyon',
      rationale: 'Akut porfirik aksonal nöropati hızla diyafram ve bulber kaslara ilerleyip sessiz solunum arresti oluşturabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Barbitüratlar (Tiopental, Metoheksital, Fenobarbital) & Etomidat',
        detail: 'ALAS1 ve hepatik CYP450’yi en güçlü biçimde indükleyen klasik ölümcül porfiri krizi tetikleyicileridir.',
        alternative: 'Propofol (indüksiyon ve TIVA’da NAPOS güvenli 1. basamak!)',
      },
      {
        agent: 'Metamizol (Dipiron), Diklofenak, Pentazosin & Metoklopramid',
        detail: 'Porfirojenik olarak sınıflandırılmış veya akut atakla güçlü ilişkili analjezik/antiemetiklerdir.',
        alternative: 'Parasetamol, İbuprofen, Ketorolak, Morfin/Fentanil/Remifentanil; PONV için Ondansetron, Deksametazon veya Droperidol',
      },
      {
        agent: 'Fenitoin, Karbamazepin, Valproat, Primidon & Topiramat (Antiepileptikler)',
        detail: 'Güçlü CYP450/ALAS1 indüksiyonuyla porfirik nöbeti durdurmak yerine ölümcül krize dönüştürür!',
        alternative: 'IV Magnezyum Sülfat, Lorazepam/Midazolam, Levetirasetam, Gabapentin veya Propofol',
      },
      {
        agent: 'Ketamin, Nifedipin, Hidralazin, Sulfonamidler, Eritromisin & Rifampisin',
        detail: 'Akut hepatik porfiride porfirojenik risk taşırlar (özellikle tekrarlayan/yüksek dozlarda).',
        alternative: 'Propofol/Sevofluran/Opioid; HT için Esmolol/Labetalol; enfeksiyon için Penisilinler, Sefalosporinler (Sefazolin/Seftriakson), Aminoglikozitler, Vankomisin',
      },
    ],
    caution: [
      {
        agent: 'Lidokain & Ropivakain (vs Bupivakain / Levobupivakain)',
        detail: 'Tarihsel olgu bildirimleri nedeniyle Lidokain konusunda çekinceler olsa da güncel NAPOS değerlendirmesinde düşük dozda muhtemelen güvenli kabul edilir; yine de en güvenli rejyonal seçenek Bupivakain/Levobupivakaindir.',
        alternative: 'Nöraksiyel ve periferik bloklarda 1. basamak olarak Bupivakain veya Levobupivakain seç; işlem öncesi nörolojik muayeneyi belgele',
      },
      {
        agent: 'Hipotonik %5 Dekstroz (Sodyumsuz Tek Başına İnfüzyon)',
        detail: 'Karbonhidrat sağlasa da SIADH eğilimi olan porfiri hastasında serbest su yüküyle hızlı ağır hiponatremi ve nöbet oluşturabilir.',
        alternative: '%0,9 NaCl + %5 veya %10 Dekstroz (izotonik sodyumlu glukoz çözeltisi) ve sık serum Na⁺ takibi',
      },
      {
        agent: 'Tekrarlayan / Yüksek Doz Benzodiazepinler (Diazepam vs Midazolam / Lorazepam)',
        detail: 'Yüksek/uzamış Diazepam konusunda sınırlı çekinceler bulunurken küçük doz Midazolam ve Lorazepam güvenle kullanılmaktadır.',
        alternative: 'Anksiyolizde küçük doz Midazolam; nöbette Lorazepam / Midazolam + MgSO₄ / Levetirasetam',
      },
    ],
    preferred: [
      {
        agent: 'Propofol (İndüksiyon / TIVA) + Sevofluran veya Desfluran + Fentanil / Remifentanil / Morfin',
        detail: 'OrphanAnesthesia ve NAPOS kayıtlarında en geniş güvenlik kanıtına sahip genel anestezi omurgasıdır.',
      },
      {
        agent: 'Rokuronyum, Vekuronyum, Sisatrakuryum, Süksinilkolin, Neostigmin & Sugammadeks',
        detail: 'Tüm modern kas gevşeticiler ve geri döndürücü ajanlar akut hepatik porfiride güvenlidir (mevcut ağır nöropatide Süksinilkolin hiperkalemisine dikkat!).',
      },
      {
        agent: 'Esmolol / Labetalol / Noradrenalin / Fenilefrin · Ondansetron / Deksametazon · Parasetamol · Sefazolin / Seftriakson',
        detail: 'Hemodinami, PONV, multimodal analjezi ve antibiyotik profilaksisinde NAPOS güvenli seçeneklerdir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Givosiran (Aylık SC siRNA — ALAS1 İnhibitörü)',
        action: 'continue',
        actionLabel: 'PROGRAMINA GÖRE DEVAM (KARACİĞER / RENAL / HOMOSİSTEİN KONTROLÜYLE)',
        timing: 'Rutin aylık dozu kesilmez; ancak Givosiran altında dahi NAPOS güvenli ilaç ve açlık kuralları kesinlikle gevşetilmez',
        rationale: 'ALAS1 baskılamasını sürdürür; preop AST/ALT, kreatinin ve homosistein (VTE riski) gözden geçirilir.',
      },
      {
        drugClass: 'β-Blokerler (Propranolol / Metoprolol — Kronik Otonomik / HT Kontrolü)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla alınır; perioperatif taşikardi ve sempatik krizi yatıştırır',
        rationale: 'Ani kesilmesi rebound taşikardi ve otonomik krizi tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut Porfiri Krizi (Karın Ağrısı, Taşikardi/HT, Yüksek İdrar PBG/ALA, SIADH Hiponatremi, Nöbet veya Akut Motor/Bulber Güçsüzlük)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — IV Hem Arjinat + Glukoz ile Kriz Kontrolü ve Nörolojik Stabilizasyon',
      detail: 'Aktif krizde yapılan cerrahi ilerleyici solunum felci, ağır hiponatremi ve yüksek mortalite riski taşır.',
    },
    {
      condition: 'Latent / Remisyonda AHP (Bazal Na⁺ ve Nöroloji Stabil · NAPOS İlaç Listesi & Hem Arjinat Erişimi Doğrulanmış)',
      decision: 'proceed',
      decisionLabel: 'Sabah İlk Vaka, İzotonik Dekstroz ve NAPOS Güvenli İlaç Rejimiyle Güvenle Devam',
      detail: 'OrphanAnesthesia ve NAPOS protokollerine tam uyumla düşük kriz riskiyle yönetilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Porfiri alt tipi (AIP, VP, HCP, ADP vs PCT/EPP!), önceki atak sıklığı/tetikleyicileri, bazal motor/duyu nöropati veya bulber öykü, Givosiran/profilaktik Hemin kullanımı ve cilt fotosensitivitesi ayrıntılı belgelenir.',
        'Hasta listesinde “PORFİRİ — TİOPENTAL / ETOMİDAT / METAMİZOL / DİKLOFENAK / FENİTOİN YASAK” uyarısı cerrahi, hemşire ve eczane ekibiyle önceden paylaşılır.',
      ],
      diagnosticsAndLabs: [
        'Serum elektrolitleri (özellikle bazal Na⁺ — SIADH!, K⁺, Mg²⁺), açlık KŞ, tam kan, KCFT (Givosiran veya EPP kolestatik karaciğer tutulumu!), kreatinin/eGFR, EKG ve aktif atak şüphesi varsa ışıktan korunmuş taze spot idrarda PBG ve δ-ALA ölçümü.',
      ],
      optimizationAndConsults: [
        'Hasta mutlaka listenin İLK VAKASI olarak planlanır; preoperatif açlık kısaltılır ve damar yolu açılınca %0,9 NaCl + %5–%10 Dekstroz infüzyonu başlanır; hastanede/eczanede acil IV Hem Arjinat (Normosang) erişimi önceden doğrulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezi: Propofol + Sevofluran/Desfluran (veya Propofol TIVA) + Fentanil/Remifentanil + Rokuronyum/Sisatrakuryum (+ Sugammadeks). Remisyondaki stabil hastada Bupivakain/Levobupivakain ile rejyonal/nöraksiyel blok stres yanıtını azaltmak için mükemmeldir (aktif atak/nöropatide kaçın!).',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (otonomik taşikardi/aritmi!), invaziv arter (ağır/uzun vaka veya aktif atak acilinde seri Na⁺ ve KŞ!), kantitatif TOF, çekirdek ısı; EPP/VP/HCP hastasında SpO₂ probu 30–60 dk’da bir yer değiştirilir (lokal fototermal yanık koruması!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda Propofol + Fentanil/Remifentanil; %0,9 NaCl + %5–%10 Dekstroz idamesi (sık KŞ ve Na⁺ kontrolü!); taşikardi/HT’de Esmolol/Labetalol; PONV için Ondansetron + Deksametazon; enfeksiyon profilaksisinde Sefazolin veya Seftriakson (Sulfonamid/Eritromisin ✕!).',
      ],
      ventilationFluidPosition: [
        'EPP, VP ve HCP’de (özellikle uzun açık abdominal/hepatobilier cerrahide!) ameliyathane tavan lambalarına 400–410 nm sarı/amber filtre takılır, cilt örtülür ve ışık gücü mümkün olan en düşük düzeyde tutulur; normotermi ve normoglisemi korunur.',
      ],
      emergenceAndExtubation: [
        'Ağrısız, stressiz uyanma sağlanır (ağrı sempatik fırtına ve ALAS1 uyarısı yapar!); kantitatif TOF ≥ 0,95 (Sugammadeks) ve normal solunum gücü doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Cerrahi stres sonrası porfiri krizi 24–72 saat geç ortaya çıkabilir! Postoperatif dönemde açıklanamayan karın ağrısı, taşikardi, hipertansiyon, ajitasyon, koyu/kırmızı idrar, düşen Na⁺ veya yeni kas güçsüzlüğü açısından en az 48 saat yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Metamizol ve Diklofenak ✕! Güvenli multimodal temel: Parasetamol + İbuprofen/Ketorolak (renal kontrendikasyon yoksa) + Bupivakain yara/blok + Fentanil/Morfin PCA.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral karbonhidrat alımı erken başlatılır (oral alamıyorsa izotonik dekstroz infüzyonu sürdürülür — aç bırakma ✕!). Postoperatif enfeksiyonlar NAPOS güvenli antibiyotiklerle (Penisilin, Sefalosporin, Karbapenem, Vankomisin) hızla tedavi edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'porphyria-napos-quick-guide',
      title: 'NAPOS / OrphanAnesthesia 5 Saniyelik İlaç Trafik Işığı (Akut Hepatik Porfiriler)',
      badge: 'NAPOS Güvenlik',
      tone: 'emerald',
      items: [
        'GÜVENLİ (YEŞİL): Propofol, Sevofluran, Desfluran, İzofluran, N₂O, Midazolam (küçük doz), Lorazepam, Fentanil, Remifentanil, Sufentanil, Morfin, Rokuronyum, Vekuronyum, Sisatrakuryum, Süksinilkolin, Neostigmin, Sugammadeks, Bupivakain, Levobupivakain, Esmolol, Propranolol, Labetalol, Noradrenalin, Fenilefrin, Adrenalin, Atropin, Ondansetron, Deksametazon, Parasetamol, İbuprofen, Ketorolak, Magnezyum Sülfat, Levetirasetam, Penisilinler, Sefalosporinler, Vankomisin.',
        'KESİN YASAK / KAÇIN (KIRMIZI): Tiopental, Metoheksital, Fenobarbital, Etomidat, Metamizol (Dipiron), Diklofenak, Pentazosin, Metoklopramid, Ketamin, Nifedipin, Hidralazin, Fenitoin, Karbamazepin, Valproat, Sulfonamidler, Eritromisin, Rifampisin, Klindamisin (kaçın).',
        'ALTIN KURAL: Şüpheye düştüğün her yeni ilaç için ameliyattan önce mutlaka NAPOS veri tabanını (drugs-porphyria.org) kontrol et!',
      ],
    },
    {
      id: 'porphyria-hemin-and-photoprotection',
      title: 'IV Hem Arjinat (Normosang) Uygulama Kuralları & EPP / VP Ameliyathane Işık Filtresi',
      badge: 'Spesifik Tedavi',
      tone: 'indigo',
      items: [
        'IV Hem Arjinat (Normosang — 3–4 mg/kg/gün, 4 gün): Akut porfiri krizinde karaciğerdeki ALAS1 sentezini doğrudan negatif geri bildirimle durduran tek nedene yönelik tedavidir. Damar endoteline çok irritan olup ağır kimyasal tromboflebit/tromboz yaptığından mutlaka %20 insan Albümini içinde sulandırılıp santral kateterden (veya büyük antekübital venden 30–40 dk’da, ardından bol %0,9 NaCl yıkamasıyla) infüze edilir!',
        'EPP / VP / HCP Fotokoruma (400–410 nm Soret Bandı): Eritropoietik protoporfiride (ve ağır VP/HCP’de) ameliyathane lambaları ve endoskop/baş lambalarındaki 400–410 nm mavi ışık, özellikle uzun abdominal/karaciğer nakli vakalarında hem ciltte hem açık bağırsak/peritonda 3. derece fototoksik yanık ve perforasyon yapabilir. Çözüm: 470 nm altını kesen sarı/amber akrilik filtreler (örn. Lee 101 / Madico CLS-200-X), açık ciltlerin tamamen örtülmesi, düşük ışık şiddeti ve SpO₂ probunun sık yer değiştirmesi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Porfirik Kriz (Otonomik Fırtına · Şiddetli SIADH Hiponatremi · Nöbet · Bulber/Solunum Felci)',
    subtitle: 'İlk 60 Saniyede Tetikleyiciyi Durdur, Glukoz/Hemin Başlat ve Güvenli Nöbet/Hava Yolu Kontrolü Sağla',
    triggers: [
      'Yanlışlıkla porfirojenik ilaç verilmesi (Tiopental, Etomidat, Metamizol, Diklofenak, Fenitoin, Sulfonamid vb.)',
      'Uzamış perioperatif açlık, hipoglisemi, kontrolsüz ağrı/stres veya akut enfeksiyon',
    ],
    recognition: [
      'Ani şiddetli taşikardi (> 120/dk), hipertansiyon, terleme, şiddetli karın ağrısı, ajitasyon/halüsinasyon ve ışıkta koyulaşan kırmızı/kahverengi idrar.',
      'Kan gazı/elektrolitte derinleşen hiponatremi (Na⁺ < 120–125 mEq/L — SIADH!), jeneralize nöbet veya hızla ilerleyen kol/bacak güçsüzlüğü, disfaji ve solunum yetmezliği.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ DURDUR & HAVA YOLUNU KORU: Tüm olası porfirojenik ilaçları derhal kes; nöbet, bilinç kaybı veya bulber/solunum güçsüzlüğü (FVC < 15–20 mL/kg) varsa güvenli ajanlarla (Propofol + Rokuronyum) erken entübe et!',
      '2. ALAS1’İ BASKILA (GLUKOZ + IV HEM ARJİNAT): Derhal yüksek doz izotonik glukoz (%0,9 NaCl içinde %10 Dekstroz, 300–400 g/gün) başlat ve en kısa sürede spesifik tedavi olan IV Hem Arjinat (Normosang, 3–4 mg/kg/gün × 4 gün — %20 Albümin içinde santral/geniş venden!) uygula!',
      '3. GÜVENLİ SEMPTOM & NÖBET KONTROLÜ: Nöbet varsa ASLA Fenitoin/Fenobarbital/Valproat verme → IV Magnezyum Sülfat (2–4 g yavaş), Lorazepam/Midazolam, Levetirasetam veya Propofol kullan! Şiddetli semptomatik hiponatremide (Na⁺ < 120 + nöbet) %3 NaCl 100–150 mL bolus (24 saatlik toplam artış ≤ 6–8 mEq/L!). Taşikardi/HT için Esmolol/Labetalol + ağrı için IV Morfin/Fentanil ver ve hastayı YBÜ’ye al (ışıktan korunmuş taze idrarda PBG/ALA örneği gönder!).',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=status-epilepticus',
    portalEmergencyLabel: 'Status Epilepticus Protokolüne Geç (Porfiride Fenitoin / Barbitürat / Valproat ✕!)',
  },
  quickChecklist: [
    'Porfiri alt tipi (AIP/VP/HCP/ADP vs PCT/EPP), önceki atak öyküsü, Givosiran kullanımı ve bazal nörolojik muayene/Na⁺ belgelendi',
    'Tüm anestezi/cerrahi/servis ilaçları NAPOS güvenli listesiyle (Propofol, Sevo/Desfluran, Fentanil/Remi, Bupivakain, Parasetamol, Ondansetron) doğrulandı; Tiopental/Etomidat/Metamizol/Diklofenak/Fenitoin yasaklandı',
    'Hasta sabah ilk vaka olarak planlandı; açlık kısaltılıp %0,9 NaCl + %5–%10 Dekstroz infüzyonu başlandı',
    'Acil IV Hem Arjinat (Normosang) erişimi doğrulandı; otonomik fırtına için Esmolol/Labetalol, nöbet için MgSO₄/Lorazepam/Levetirasetam hazır',
    'EPP/VP/HCP hastasında 400–410 nm sarı/amber ışık filtresi ve sık SpO₂ prob değişimi planlandı; post-op 48–72 sa kriz/Na⁺ izlemi ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Propofol Protokolü (Porfiride 1. Basamak NAPOS Güvenli İndüksiyon / TIVA)',
      href: '#tedavi=propofol',
      badge: 'Güvenli',
    },
    {
      label: 'Tiopental Protokolü (PORFİRİDE MUTLAK KONTRENDİKE — ALAS1 İndüktörü!)',
      href: '#tedavi=thiopental',
      badge: 'YASAK',
    },
    {
      label: 'Metamizol Protokolü (PORFİRİDE KESİN KAÇIN — Porfirojenik Analjezik!)',
      href: '#tedavi=metamizole',
      badge: 'YASAK',
    },
    {
      label: 'Esmolol Protokolü (Porfirik Otonomik Fırtına & HT/Taşikardi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Porfirik Nöbette 1. Basamak Güvenli Ajan)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Porfiride Güvenli Temel Analjezik)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Porfiride Güvenli NMB Geri Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Status Epilepticus (Not: Porfiride Fenitoin/Barbitürat/Valproat Yasaktır!)',
      href: '#arac=comorbidities&sub=status-epilepticus',
      badge: 'Nöroloji',
    },
    {
      label: 'Guillain-Barré Sendromu (Akut Porfirik Motor Nöropati Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Nöroloji',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from Acute Hepatic Porphyrias (ORPHA:95157 / AIP ORPHA:79276) & Norwegian Porphyria Centre (NAPOS) Drug Database (drugs-porphyria.org).',
      type: 'orphan',
      note: 'Güvenli vs porfirojenik anestezik ilaç listesi, karbonhidrat/izotonik dekstroz yüklemesi, IV Hem Arjinat ve güvenli nöbet tedavisi.',
    },
    {
      citation:
        'Wang B, Bonkovsky HL, Lim JK, Balwani M. AGA Clinical Practice Update on Diagnosis and Management of Acute Hepatic Porphyrias: Expert Review. Gastroenterology. 2023;164(3):484–491.',
      type: 'guideline',
      note: 'Akut hepatik porfiri tanısı (spot idrar PBG/ALA), IV Hemin tedavisi, SIADH yönetimi ve Givosiran siRNA takibi.',
    },
    {
      citation:
        'Findley H, Philips A, Cole D, Nair A. Porphyrias: implications for anaesthesia, critical care, and pain medicine. BJA Education (Contin Educ Anaesth Crit Care Pain). 2012;12(3):128–133 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'ALAS1 patofizyolojisi, Bupivakain rejyonal güvenliği, EPP/VP 400–410 nm ameliyathane ışık filtresi ve perioperatif kriz yönetimi.',
    },
  ],
};
