import { ComorbidityDefinition } from '../../types/comorbidities';

export const facioscapulohumeralDystrophy: ComorbidityDefinition = {
  id: 'facioscapulohumeral-dystrophy',
  name: 'Fasiyoskapulohumeral Musküler Distrofi (FSHD · ORPHA:269)',
  englishName:
    'Facioscapulohumeral Muscular Dystrophy (FSHD1 / FSHD2 · ORPHA:269) — Lagophthalmos Eye Protection, Winged Scapula / Brachial Plexus, Scapular Fixation Pneumothorax & Safe Volatile Nuance',
  shortCode: 'FSHD (Fasiyoskapulohumeral)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:269',
  aliases: [
    'Fasiyoskapulohumeral Musküler Distrofi',
    'Fasiyoskapulohumeral Kas Distrofisi',
    'Facioscapulohumeral Muscular Dystrophy',
    'FSHD',
    'FSHD1',
    'FSHD2',
    'Landouzy-Dejerine Hastalığı',
    'ORPHA:269',
    'DUX4',
    'Kanat Skapula',
    'Skapulotorasik Artrodez',
    'Lagoftalmi',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:269) · Asimetrik Yüz / Omuz / Karın Güçsüzlüğü · 3. En Sık MD!', tone: 'indigo' },
    { label: 'Süksinilkolin ✕ · TOF’u Yüz Kasına DEĞİL Adductor Pollicis’e Tak! · Volatiller MH / AIR Yapmaz ✓', tone: 'sky' },
    { label: 'Lagoftalmi (Kornea Koruması!) · Kanat Skapula (Brakiyal Pleksus!) · Lomber Hiperlordoz', tone: 'amber' },
    { label: 'Skapulotorasik Artrodez: Pnömotoraks + FVC ↓ · İnterskalen ✕ · AAN FSHD · OrphanAnesthesia', tone: 'rose' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Tawil et al. AAN FSHD Guideline (Neurology 2015) · OrphanAnesthesia (ORPHA:269) · AHA · Stoelting’s 8e',
  summary:
    'Fasiyoskapulohumeral Musküler Distrofi (FSHD; ORPHA:269 — Landouzy–Dejerine), 4q35 D4Z4 tekrar kısalmasına bağlı toksik DUX4 ekspresyonuyla seyreden (FSHD1 %95, FSHD2 %5), otozomal dominant ve 3. en sık musküler distrofidir. Tipik olarak asimetrik yüz (orbicularis oculi/oris — gözleri tam kapatamama [lagoftalmi], üfleyememe), omuz kuşağı (kanat skapula), üst kol, karın duvarı (belirgin lomber hiperlordoz) ve tibialis anterior (düşük ayak) kaslarını tutar. DMD, BMD ve Miyotonik Distrofi’den farklı özgün anestezi özellikleri taşır: (1) Gerçek RYR1 Malign Hipertermi veya DMD benzeri volatil AIR hastalığı DEĞİLDİR — volatil ajanlar güvenle kullanılabilir, ancak Süksinilkolin’den (ileri kas güçsüzlüğünde hiperkalemi riski) yine kesinlikle kaçınılır; (2) Yüz kasları tutulu olduğu için TOF monitörizasyonu asla orbicularis oculi’den yapılmaz (sağlam adductor pollicis kullanılır!); (3) Lagoftalmi nedeniyle yüksek kornea abrazyonu riski (indüksiyonda jel + özenli göz bantlama!) ve kanat skapula nedeniyle yüksek brakiyal pleksus gerilme hasarı riski; (4) FSHD’nin imza cerrahisi olan skapulotorasik artrodezde (pron pozisyon) yüksek pnömotoraks/hemotoraks riski ve post-op geçici %10–20 FVC kaybı; (5) Kardiyomiyopati nadirdir (daha çok asemptomatik SVT/AF), ancak erken başlangıçlı/ileri FSHD’de (%10–20) restriktif solunum yetmezliği (FVC < %50, ev NIV) ve sensörinöral işitme kaybı bulunur.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN YASAĞI, YÜZ TOF TUZAĞI, KORNEA / BRAKİYAL PLEKSUS VE SKAPULAR ARTRODEZ PNÖMOTORAKSI',
    message:
      '1) SÜKSİNİLKOLİN’DEN KESİNLİKLE KAÇIN (İLERİ KAS GÜÇSÜZLÜĞÜNDE HİPERKALEMİ RİSKİ!) — BUNA KARŞIN FSHD GERÇEK MH VEYA DMD-AIR HASTALIĞI DEĞİLDİR; SEVOFLURAN / VOLATİLLER GÜVENLE KULLANILABİLİR! 2) YÜZ KASLARI (ORBICULARIS OCULI) TUTULU OLDUĞU İÇİN TOF MONİTÖRİZASYONUNU ASLA YÜZDEN YAPMA (YANLIŞ DERİN BLOK OKUMASI!) → SAĞLAM ADDUCTOR POLLICIS KULLAN VE NMB GEREKİRSE DÜŞÜK/TİTRE ROKÜRONYUM + SUGAMMADEKS SEÇ! 3) LAGOFTALMİ (GÖZ KAPANMAMA) NEDENİYLE İNDÜKSİYON ANINDA GÖZ JELİ + ÖZENLİ BANTLAMA YAP; KANAT SKAPULADA KOLU > 90° ABDÜKSİYONA ALARAK BRAKİYAL PLEKSUSU ASLA GERME! 4) SKAPULOTORASİK ARTRODEZ CERRAHİSİNDE KOSTA TELLEMESİ YÜKSEK İATROJENİK PNÖMOTORAKS / HEMOTORAKS VE POST-OP %10–20 FVC KAYBI YAPAR → N₂O ✕, İNTERSKALEN / SUPRAKLAVİKÜLER BLOK ✕ (FRENİK FELÇ!), ODADA POCUS + GÖĞÜS TÜPÜ HAZIR OLSUN!',
  },
  cockpitHighlights: [
    {
      label: 'Volatil ✓ · Süksinilkolin ✕',
      value: 'MH / AIR Değil · Yüz TOF ✕!',
      detail: 'Volatil ajanlar güvenlidir! Süksinilkolin ✕ · TOF’u yüz kasına DEĞİL sağlam adductor pollicis’e tak!',
      tone: 'sky',
    },
    {
      label: 'Göz & Omuz Koruması',
      value: 'Lagoftalmi · Kanat Skapula',
      detail: 'Yüksek kornea abrazyonu → jel + bantlama! Omuz stabilitesi zayıf → > 90° abdüksiyon/traksiyon brakiyal pleksus yaralar!',
      tone: 'amber',
    },
    {
      label: 'Skapulotorasik Artrodez',
      value: 'Pron · PTX / Hemotoraks · FVC ↓',
      detail: 'Kosta tellemesinde yüksek pnömotoraks/kanama + post-op %10–20 FVC kaybı! İnterskalen ✕ · N₂O ✕!',
      tone: 'rose',
    },
    {
      label: 'Solunum, Kalp & İşitme',
      value: 'KMP Nadir (SVT) · İleri NIV',
      detail: 'DMD’den farklı olarak dilate KMP nadirdir! Erken/ileri FSHD’de FVC < %50 (ev NIV) ve sensörinöral işitme kaybı!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Genetik Mekanizma (DUX4 Toksisitesi) ve Asimetrik Kas Dağılımı: Olguların %95’inde (FSHD1) 4q35 kromozomundaki D4Z4 tekrar sayısının azalması (FSHD2’de SMCHD1 mutasyonu), normalde erişkin kasında sessiz olan DUX4 geninin toksik ekspresyonuna yol açar. Kas yıkımı distrofinopatilerden farklı olarak belirgin ASİMETRİK ilerler: Yüz (orbicularis oculi → lagoftalmi; orbicularis oris → maske ventilasyonda ağız köşesi kaçağı), skapula stabilizatörleri (kanat skapula), biseps/triseps, karın duvarı (Beevor bulgusu ve ağır lomber hiperlordoz) ve tibialis anterior (düşük ayak).',
    'MH / AIR Profili ve NMB Yanıtı: FSHD ne bir RYR1 Malign Hipertermi hastalığı ne de DMD/BMD benzeri sarkolemma AIR distrofisidir. Güncel OrphanAnesthesia ve AAN uzlaşısına göre volatil inhalasyon ajanları (Sevofluran/Desfluran) güvenle kullanılabilir; ancak Süksinilkolin ileri/yaygın kas güçsüzlüğünde hiperkalemi potansiyeli nedeniyle yine kaçınılması gereken ajandır. Hafif–orta FSHD’de non-depolarizan NMB yanıtı normale yakındır; ileri kas güçsüzlüğünde ise uzamış blok görülebilir ve yüz kasları tutulu olduğundan TOF mutlaka sağlam adductor pollicis üzerinden ölçülmelidir.',
    'Kardiyak ve Solunumsal Profil (DMD/BMD’den Temel Farklar!): Dilate kardiyomiyopati FSHD’de çok nadirdir (yaşam beklentisi çoğunlukla normaldir); en sık kardiyak bulgu asemptomatik supraventriküler aritmiler (SVT, AF, atriyal flutter) veya hafif iletim gecikmesidir. Klasik hafif–orta FSHD’de solunum genellikle normaldir; ancak erken çocukluk başlangıçlı, tekerlekli sandalyeli, skolyozlu veya belirgin karın/göğüs duvarı güçsüzlüğü olan ~%10–20 hastada restriktif solunum yetmezliği (FVC < %50, gece hipoventilasyonu/NIV) gelişir.',
    'Ekstrapulmoner Özellikler ve Skapulotorasik Artrodez: Erken başlangıçlı FSHD’de yüksek frekanslı sensörinöral işitme kaybı (pre-op/uyanma iletişiminde işitme cihazı!) ve Coats benzeri retinal telanjiektazi görülebilir. Kanat skapulayı düzeltmek için yapılan skapulotorasik artrodezde skapula kostalara tel/plakla sabitlenir → intraoperatif pnömotoraks/hemotoraks, brakiyal pleksus traksiyonu ve postoperatif göğüs kafesi ekspansiyon kısıtlılığına bağlı geçici %10–20 FVC kaybı gelişir!',
  ],
  severityClassification: {
    title: 'FSHD Klinik Fenotipleri ve Cerrahi Bağlama Göre Risk Katmanlaması',
    rows: [
      {
        stage: '1. Hafif Klasik FSHD (Yüz & Omuz Kuşağı Ağırlıklı · Normal Solunum ve Kalp)',
        criteria:
          'Ambulatuvar, normal FVC (> %75), normal EKG; yüz güçsüzlüğü (lagoftalmi) ve asimetrik kanat skapula mevcut',
        anestheticImplication:
          'Düşük kardiyopulmoner risk! Temel korumalar: Lagoftalmi göz jeli+bantlama, kanat skapula brakiyal pleksus yastıklaması, Süksinilkolin ✕, TOF’u sağlam adductor pollicis’e tak (yüz ✕!) — volatil veya TIVA güvenle kullanılabilir.',
      },
      {
        stage: '2. Orta Şiddetli FSHD (Belirgin Lomber Hiperlordoz · Karın Duvarı Felci · Düşük Ayak)',
        criteria:
          'Belirgin lomber hiperlordoz, zayıf karın kası / öksürük, asimetrik ekstremite zayıflığı, FVC %50–75',
        anestheticImplication:
          'Maske ventilasyonda orbicularis oris kaçağı, supin/pron pozisyonda bel desteği (lomber hiperlordoz!), nöraksiyel blokta teknik zorluk (USG yararlı!) ve NMB’de düşük doz Roküronyum + TOF + Sugammadeks.',
      },
      {
        stage: '3. Skapulotorasik Artrodez / Skapular Fiksasyon Cerrahisi (İmza Ameliyat!)',
        criteria:
          'Kanat skapulanın kostalara tel/plak/kemik greftiyle sabitlenmesi (çoğunlukla pron veya lateral dekübit pozisyon)',
        anestheticImplication:
          'YÜKSEK PNÖMOTORAKS / HEMOTORAKS, KANAMA VE POST-OP FVC KAYBI (%10–20) RİSKİ! N₂O ✕, interskalen/supraklaviküler blok ✕ (frenik felç!), 2 geniş IV + kan hazırlığı, brakiyal pleksus koruması, POCUS + göğüs tüpü hazır ve post-op yakın solunum izlemi!',
      },
      {
        stage: '4. Erken Başlangıçlı / İleri Non-Ambulatuvar FSHD (FVC < %50 · Skolyoz · Ev NIV · İşitme Kaybı)',
        criteria:
          'Tekerlekli sandalye, belirgin kifoskolyoz/hiperlordoz, FVC < %50, gece NIV/BiPAP bağımlılığı, sensörinöral işitme kaybı',
        anestheticImplication:
          'Yüksek post-op solunum yetmezliği riski! NMB’siz veya düşük Roküronyum + Sugammadeks (TOFR ≥ 0,95), opioid koruyucu analjezi, doğrudan NIV’e ekstübasyon + YBÜ ve işitme cihazıyla iletişim!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin’den Kaçın — Volatil Ajanlar Güvenlidir, TOF’u Asla Yüz Kasına Takma!',
      content:
        'FSHD gerçek MH veya DMD-AIR hastalığı olmadığından Sevofluran/Desfluran ve TIVA güvenle kullanılabilir; ancak Süksinilkolin ileri kas güçsüzlüğünde hiperkalemi potansiyeli nedeniyle yasaktır. Non-depolarizan NMB gerekirse düşük/titre Roküronyum + Sugammadeks seç ve nöromusküler monitörizasyonu (TOF) asla tutulu yüz kasına (orbicularis oculi) değil, sağlam/korunmuş periferik kasa (adductor pollicis) yerleştir!',
    },
    {
      number: 2,
      title: 'Lagoftalmi (Kornea Koruması) ve Kanat Skapula (Brakiyal Pleksus Koruması) Zorunludur',
      content:
        'Orbicularis oculi zayıflığı nedeniyle göz kapakları tam kapanmaz (lagoftalmi) → indüksiyon anında bol yapay gözyaşı jeli/merhemi sür ve göz kapaklarını nazikçe tam kapalı bantla (kornea abrazyonu/ülseri önleme!). Kanat skapula ve zayıf omuz stabilizatörleri nedeniyle üst ekstremiteyi asla > 90° abdüksiyona alma, omuzdan çekme veya desteksiz sarkıtma — saniyeler içinde brakiyal pleksus gerilme hasarı oluşur!',
    },
    {
      number: 3,
      title: 'Skapulotorasik Artrodez Cerrahisinde Pnömotoraks, Hemotoraks ve Post-Op %10–20 FVC Kaybına Hazır Ol',
      content:
        'Skapulanın kostalara sabitlenmesi sırasında ince plevra ve interkostal damarlar kolayca yaralanır → N₂O KESİNLİKLE ✕, odada POCUS + göğüs tüpü seti ve 2 geniş IV + kan ürünü hazır olmalıdır. Ayrıca skapulanın kostalara kilitlenmesi postoperatif göğüs duvarı ekspansiyonunu kısıtlayıp FVC’yi geçici %10–20 düşürdüğünden frenik siniri bloke eden interskalen/supraklaviküler blok KESİNLİKLE YAPILMAZ!',
    },
    {
      number: 4,
      title: 'Belirgin Lomber Hiperlordozda Pozisyonlama ve Nöraksiyel Teknik Uyarlaması',
      content:
        'Karın duvarı ve paraspinal güçsüzlük ileri lomber hiperlordoz oluşturur → supin pozisyonda diz altı/bel boşluğu yumuşak yastıkla desteklenmeden bırakılırsa şiddetli bel ağrısı ve bası hasarı oluşur; nöraksiyel anestezi (kontrendike değildir, güvenlidir!) planlanıyorsa hiperlordoz nedeniyle USG eşliğinde iğne yönlendirmesi başarıyı artırır ve bazal motor/duyu muayenesi önceden kaydedilir.',
    },
    {
      number: 5,
      title: 'Erken Başlangıçlı / İleri FSHD’de Solunum (FVC < %50 / NIV) ve İşitme Kaybını Planla',
      content:
        'Tekerlekli sandalyedeki, kifoskolyozlu veya ağır karın duvarı güçsüzlüğü olan FSHD hastalarında preoperatif FVC (oturur + supin) ve gece hipoventilasyonu taranmalıdır; FVC < %50 ise opioid koruyucu analjezi + doğrudan NIV’e ekstübasyon + YBÜ planla. Sensörinöral işitme kaybı varsa hastanın işitme cihazını indüksiyona dek takılı bırakıp uyanmada hemen geri tak!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Nöromusküler İzlem (Yüz Kası Tuzağı!)',
      direction: 'up',
      target: 'Süksinilkolin ✕ · TOF yalnız sağlam adductor pollicis’ten · TOFR ≥ 0,95 (Sugammadeks)',
      rationale:
        'Tutulu orbicularis oculi’den ölçülen TOF hatalı derin blok gösterir; tam derlenme sağlam kastan doğrulanmalıdır.',
    },
    {
      parameter: 'Skapulotorasik Artrodez Ventilasyon ve Plevra Koruması',
      direction: 'down',
      target: 'N₂O ✕ · VT 6 mL/kg PBW · PEEP 4–5 cmH₂O · Pplato < 25–28 cmH₂O · POCUS hazır',
      rationale:
        'Kosta çevresinden tel/plak geçişinde plevra açılması sık görülür; N₂O ve yüksek basınç tansiyon pnömotoraksa çevirir.',
    },
    {
      parameter: 'Kardiyak Ritim (Supraventriküler Aritmi Takibi)',
      direction: 'stable',
      target: 'Sinüs ritmi · K⁺ 4,0–4,5 · Mg²⁺ > 2,0 (KMP nadirdir; rutin 12 derivasyonlu EKG yeterli)',
      rationale:
        'FSHD’de en sık kardiyak bulgu asemptomatik SVT/AF’dir; elektrolit ve hemodinamik stabilite aritmiyi önler.',
    },
    {
      parameter: 'İleri FSHD’de Postoperatif Solunum (FVC < %50 Varsa)',
      direction: 'up',
      target: 'Opioid minimal · Yarı oturur ekstübasyon · Gerekirse doğrudan ev NIV’ine geçiş',
      rationale:
        'Karın duvarı güçsüzlüğü öksürüğü zayıflatır; skapular fiksasyon ise FVC’yi ek %10–20 düşürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Kaçınılması Gereken / Kontrendike Ajan',
        detail:
          'İleri veya yaygın kas güçsüzlüğü olan FSHD hastalarında denervasyon benzeri ekstrajonksiyonel AChR up-regülasyonu yoluyla akut hiperkalemi riski taşır.',
        alternative: 'NMB’siz teknik veya Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'İnterskalen ve Supraklaviküler Bloklar (Skapulotorasik Artrodez veya Solunum Tutulumlu FSHD’de)',
        detail:
          'Frenik sinir paralizisi (hemidiyafram felci) skapular fiksasyonun yol açtığı %10–20 FVC kaybıyla birleşince akut solunum yetmezliği yapar; ayrıca omuz/kosta bölgesinde plevral ponksiyon riski taşır.',
        alternative: 'Plevra ve frenik sinirden uzak multimodal analjezi (Parasetamol, NSAİİ, yara infiltrasyonu, deneyimli elde USG ile ESP bloğu).',
      },
      {
        agent: 'Azot Protoksit (N₂O) — Skapulotorasik Artrodez veya Göğüs Duvarı Cerrahisinde',
        detail:
          'Kosta tellemesi sırasında oluşabilecek iatrojenik pnömotoraksı hızla tansiyon pnömotoraksa genişletir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol + Remifentanil TIVA.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Hafif–orta FSHD’de yanıt çoğunlukla normale yakın olsa da ileri/yaygın güçsüzlükte duyarlılık artabilir → düşük/titre doz + sağlam adductor pollicis’ten kantitatif TOF + Sugammadeks (TOFR ≥ 0,95)!',
      },
      {
        agent: 'Yüksek Doz Uzun Etkili Opioidler ve Ağır Sedasyon (İleri FSHD / Skapular Artrodezde)',
        detail:
          'Zayıf karın/öksürük kasları ve FVC < %50 zemininde atelektazi ve hiperkapnik solunum yetmezliği yapar → multimodal opioid-koruyucu analjezi seç.',
      },
      {
        agent: 'Nöraksiyel Anestezi (Belirgin Lomber Hiperlordoz Varsa)',
        detail:
          'FSHD’de nöraksiyel anestezi güvenlidir (nörotoksisite/kontrendikasyon yoktur!); ancak ileri lomber hiperlordoz iğne açısını zorlaştırır (USG eşliğinde girişim yararlı) ve bazal nörolojik kayıt şarttır.',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran veya Propofol + Remifentanil TIVA (Her İkisi de Güvenlidir!)',
        detail:
          'FSHD gerçek MH veya DMD-AIR hastalığı değildir; cerrahi ve hemodinamik ihtiyaca göre hem volatil hem TIVA güvenle seçilebilir.',
      },
      {
        agent: 'Düşük/Titre Roküronyum + Adductor Pollicis TOF + Sugammadeks (NMB Gerektiğinde)',
        detail:
          'Süksinilkolinsiz hızlı entübasyon ve güvenilir tam nöromusküler derlenme (TOFR ≥ 0,95) sağlar.',
      },
      {
        agent: 'Frenik Sinirden Uzak Rejyonal / Nöraksiyel Anestezi (Uygun Ekstremite / Obstetrik Cerrahilerde)',
        detail:
          'Solunum kaslarını koruyarak postoperatif opioid ihtiyacını en aza indirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi NIV (BiPAP) ve CoughAssist (Erken Başlangıçlı / İleri FSHD’de)',
        action: 'continue',
        actionLabel: 'HASTANEYE GETİR — POST-OP ERKEN KULLAN',
        timing: 'Derlenme odasından itibaren hastanın kendi maskesiyle destek sağlanır.',
        rationale: 'FVC < %50 veya skapular artrodez sonrası atelektazi ve hiperkapniyi önler.',
      },
      {
        drugClass: 'İşitme Cihazı (Sensörinöral İşitme Kaybı Olan Erken Başlangıçlı FSHD’de)',
        action: 'continue',
        actionLabel: 'İNDÜKSİYONA DEK TAKILI TUT · UYANMADA HEMEN GERİ TAK',
        timing: 'Ameliyat öncesi iletişim ve ekstübasyon komutlarına uyum için kritik öneme sahiptir.',
        rationale: 'Uyanma deliryumunu ve ekstübasyon komutlarının anlaşılmamasını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Erken Başlangıçlı / Tekerlekli Sandalyeli FSHD veya Skapulotorasik Artrodez Adayında Güncel SFT (FVC) Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — SFT / SOLUNUM TARAMASINI TAMAMLA',
      detail:
        'Skapular fiksasyon FVC’yi geçici %10–20 daha düşüreceğinden preoperatif bazal FVC bilinmeden cerrahiye alınmaz.',
    },
    {
      condition: 'Akut Solunum Yolu Enfeksiyonu veya FVC < %50 Olup Post-Op NIV / Ara YBÜ Planının Bulunmaması',
      decision: 'defer',
      decisionLabel: 'ENFEKSİYON DÜZELİP YBÜ / NIV PLANLANANA DEK ERTELE',
      detail:
        'Zayıf karın kasları öksürük etkinliğini azalttığından enfeksiyon zemininde pnömoni ve reentübasyon riski yüksektir.',
    },
    {
      condition: 'Stabil Hafif–Orta FSHD (Güncel EKG Tamam, Solunum Normal / SFT Biliniyor)',
      decision: 'proceed',
      decisionLabel: 'GÖZ, BRAKİYAL PLEKSUS VE SÜKSİNİLKOLİNSİZ PROTOKOLLE DEVAM',
      detail:
        'Lagoftalmi göz koruması, omuz/brakiyal pleksus yastıklaması, sağlam kasta TOF ve güvenli volatil/TIVA ile sorunsuz ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Asimetrik kas tutulum haritasını çıkar: Hangi tarafta kanat skapula ve kol güçsüzlüğü belirgin? Lagoftalmi (gözü sıkıca kapatabiliyor mu?), orbicularis oris güçsüzlüğü (yanak şişirme / maske uyumu!), karın duvarı ve lomber hiperlordoz derecesi nedir?',
        'Solunum taraması: Tekerlekli sandalye, kifoskolyoz, ağır lomber hiperlordoz veya erken çocukluk başlangıcı varsa ortopne, sabah baş ağrısı, öksürük gücü ve ev NIV kullanımını sorgula.',
        'Ekstrapulmoner ve kardiyak tarama: Çarpıntı (SVT/AF), sensörinöral işitme kaybı (işitme cihazı!) ve retinal vaskülopati öyküsü.',
      ],
      diagnosticsAndLabs: [
        '12 Derivasyonlu EKG (tüm FSHD hastalarında — supraventriküler aritmi / hafif iletim gecikmesi taraması). Rutin EKO yalnızca kardiyak semptom, anormal EKG veya ileri/erken başlangıçlı hastalıkta gerekir!',
        'SFT (FVC — oturur ve supin) ve oda havası SpO₂: Tüm skapulotorasik artrodez adaylarında, tekerlekli sandalyeli, skolyozlu veya erken başlangıçlı FSHD hastalarında zorunludur (FVC < %50 ise AKG!).',
        'Skapulotorasik artrodez öncesi: Akciğer grafisi, hemogram ve kan grubu / cross-match.',
      ],
      optimizationAndConsults: [
        'FVC < %50 veya gece hipoventilasyonu varsa göğüs hastalıkları ile pre-op NIV optimizasyonu ve post-op ara YBÜ / YBÜ yatağı ayarlanır.',
        'İşitme kaybı varsa indüksiyon ve uyanma iletişim planı ameliyathane ekibine bildirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun Cerrahilerde: Frenik sinirden uzak periferik sinir bloğu veya (lomber hiperlordozda gerekirse USG ile!) nöraksiyel anestezi güvenle uygulanabilir.',
        'Genel Anestezi: Sevofluran/Desfluran veya Propofol + Remifentanil TIVA güvenlidir (Süksinilkolin ✕; skapular artrodezde N₂O ✕!).',
      ],
      monitoringAndAccess: [
        'Kantitatif TOF Monitörü: Mutlaka sağlam/korunmuş adductor pollicis (ulnar sinir) üzerine yerleştir — ASLA yüz kasına (orbicularis oculi) takma!',
        'Standart ASA monitörizasyonu + kor vücut ısısı; skapulotorasik artrodezde 2 geniş IV yol, (ileri FVC kaybı veya büyük kanama riskinde) invaziv arter ve odada POCUS + göğüs tüpü seti!',
      ],
      airwayManagement: [
        'Orbicularis oris güçsüzlüğü yüzünden maske ventilasyonda yanaklardan hava kaçağı olabilir → iki elli maske tutuşu ve uygun oral airway ile kolayca aşılır; entübasyon genellikle zor değildir.',
        'RSI gerekirse Süksinilkolin yerine Roküronyum (+ Sugammadeks) kullan.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonun hemen ardından LAGOFTALMİ GÖZ KORUMASI: Bol yapay gözyaşı jeli/merhemi + her iki göz kapağını tam kapatacak biçimde nazik yatay bantlama!',
        'Volatil veya TIVA ile pürüzsüz idame; NMB gerekiyorsa düşük/titre Roküronyum kullan.',
      ],
      ventilationFluidPosition: [
        'Pozisyonlama (EN KRİTİK ADIM!): (1) Kanat skapula nedeniyle üst ekstremite abdüksiyonu kesinlikle < 90° tutulur, kol asla desteksiz bırakılmaz veya omuzdan çekilmez (brakiyal pleksus koruması!); (2) Belirgin lomber hiperlordozda supin pozisyonda bel ve diz altı bol yastıkla desteklenir; (3) Skapular artrodezde pron pozisyonda göğüs/karın pedleri diyaframı serbest bırakacak ve göz basısını sıfırlayacak şekilde yerleştirilir!',
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O); skapular artrodezde N₂O ✕ ve ani pik basınç artışında derhal pnömotoraks ara!',
      ],
      emergenceAndExtubation: [
        'Normotermik, tam uyanık, sağlam adductor pollicis’ten doğrulanmış TOFR ≥ 0,95 (Sugammadeks!) iken ekstübe et; işitme kaybı varsa işitme cihazını erken tak.',
        'Skapulotorasik artrodez sonrası ekstübasyon öncesi iki taraflı oskültasyon + POCUS / akciğer grafisi ile pnömotoraks ve hemotoraksı mutlaka dışla!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hafif–orta FSHD’de minör cerrahiler standart derlenme sonrası servis/günübirlik izleme uygundur.',
        'Skapulotorasik artrodez (ilk 24–48 saat pnömotoraks/hemotoraks + %10–20 FVC kaybı!) ve FVC < %50 erken başlangıçlı FSHD hastaları ara YBÜ / YBÜ’de yakın solunum ve ağrı izlemi altında tutulur.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-koruyucu analjezi: Parasetamol + NSAİİ (uygunsa) + yara infiltrasyonu / plevradan uzak blok (skapular artrodezde interskalen ✕ — deneyimli elde USG ile ESP bloğu veya multimodal IV analjezi!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Skapulotorasik artrodez sonrası gecikmiş pnömotoraks/hemotoraks, brakiyal pleksus nöropraksisi (kol/el nörolojik kontrolü!) ve atelektazi açısından ilk 48 saat izlem yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'fshd-vs-dmd-volatiles-tof',
      title: 'FSHD vs DMD/BMD/DM Farkı: Volatiller Neden Güvenli, Süksinilkolin Neden Yasak & Yüz TOF Tuzağı',
      badge: 'Farmakoloji İncisi',
      tone: 'sky',
      items: [
        'Volatil Güvenliği: DMD/BMD ve Sarkoglikanopatilerin aksine FSHD’de sarkolemma distrofin kompleksi sağlamdır ve RYR1 MH mutasyonu yoktur → Sevofluran/Desfluran MH veya AIR yapmaz, güvenle kullanılabilir!',
        'Süksinilkolin Yasağı: Yine de ileri kas güçsüzlüğü olan hastalarda hiperkalemi riski nedeniyle Süksinilkolin’den kaçınılır (RSI gerekirse Roküronyum + Sugammadeks).',
        'Yüz Kası TOF Tuzağı: FSHD yüz kaslarını (orbicularis oculi) erken ve ağır tutar → TOF elektrodunu kaş/göz çevresine yapıştırmak yanlışlıkla tam blok varmış gibi gösterir; nöromusküler monitörizasyon daima sağlam adductor pollicis’ten yapılmalıdır!',
      ],
    },
    {
      id: 'fshd-eye-plexus-lordosis',
      title: 'Lagoftalmi (Kornea), Kanat Skapula (Brakiyal Pleksus) ve Lomber Hiperlordoz Koruması',
      badge: 'Pozisyon & Koruma',
      tone: 'amber',
      items: [
        'Lagoftalmi: Uyku ve anestezi sırasında göz kapakları tam kapanmaz → indüksiyonun ilk dakikasında lubrikan jel/merhem ve nazik tam bantlama yapılmazsa ciddi kornea abrazyonu gelişir.',
        'Kanat Skapula & Brakiyal Pleksus: Skapula stabilizatörleri (serratus anterior, trapezius) zayıf olduğundan kolun > 90° abdüksiyonu veya pron/lateralde kontrolsüz gerilmesi hızla brakiyal pleksus felci yaratır.',
        'Lomber Hiperlordoz: Supin pozisyonda bel boşluğu yumuşak pedle desteklenmeli; nöraksiyel bloklarda ise USG rehberliği teknik başarıyı belirgin artırır.',
      ],
    },
    {
      id: 'fshd-scapular-arthrodesis',
      title: 'Skapulotorasik Artrodez (Skapular Fiksasyon) Anestezisi — FSHD’nin İmza Cerrahisi',
      badge: 'Özel Cerrahi',
      tone: 'rose',
      items: [
        'Cerrahi Riskler: Skapulanın 3.–6. kostalara tel/plak ve kemik greftiyle sabitlenmesi sırasında plevral yaralanma (pnömotoraks/hemotoraks %10–25!), belirgin kanama ve brakiyal pleksus traksiyonu sık görülür.',
        'Anestezi Kuralları: Pron pozisyon koruması, N₂O ✕, 2 geniş IV + kan hazırlığı, odada POCUS + göğüs tüpü seti ve ekstübasyon öncesi kesin pnömotoraks taraması.',
        'Post-Op Solunum Kısıtlanması: Kostaların sabitlenmesi toraks ekspansiyonunu azaltıp FVC’yi geçici %10–20 düşürür → frenik siniri bloke eden interskalen/supraklaviküler blok KESİNLİKLE YAPILMAZ!',
      ],
    },
    {
      id: 'fshd-cardiac-hearing-pregnancy',
      title: 'Kardiyak Profil, Sensörinöral İşitme Kaybı ve Gebelikte FSHD',
      badge: 'Multisistem',
      tone: 'indigo',
      items: [
        'Kalp (DMD’den Farkı): Dilate kardiyomiyopati FSHD’de çok nadirdir; en sık bulgu asemptomatik supraventriküler aritmilerdir (SVT/AF) — rutin EKG yeterlidir.',
        'Sensörinöral İşitme Kaybı: Özellikle erken başlangıçlı FSHD’de sıktır → hastanın işitme cihazı indüksiyona kadar takılı bırakılıp uyanma anında hemen geri takılmalıdır.',
        'Gebelikte FSHD: Gebelik genellikle iyi tolere edilir ama %10–25 hastada geçici veya kalıcı güç kaybı artışı, karın kası zayıflığına bağlı 2. evre uzaması ve artmış yardımlı doğum/sezaryen oranı görülür; nöraksiyel anestezi (lomber hiperlordozda USG eşliğinde!) güvenlidir ve 1. tercihtir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Skapulotorasik Artrodezde İatrojenik Pnömotoraks / Hemotoraks veya İleri FSHD Solunum Çöküşü',
    subtitle: 'Kosta Tellemesi Sırasında Ani Pik Basınç Artışı · Hipoksemi · Hipotansiyon — veya Post-Op Hiperkapnik Yetmezlik',
    triggers: [
      'Skapulotorasik artrodezde kosta altından tel/plak geçerken plevra veya interkostal arter yaralanması',
      'İleri FSHD’de (FVC < %50) skapular fiksasyon sonrası %10–20 ek FVC kaybı + opioid/rezidüel NMB',
      'Frenik sinir bloğu (interskalen/supraklaviküler) sonrası akut diyafram felci',
    ],
    recognition: [
      'İntraoperatif Pnömotoraks/Hemotoraks: Ani tepe/plato hava yolu basıncı artışı, kompliyans düşüşü, SpO₂ + EtCO₂ çöküşü, taşikardi/hipotansiyon ve etkilenen tarafta solunum sesi kaybı (POCUS: akciğer kayması ✕!).',
      'Post-Op Solunum Çöküşü: Yüzeyel taşipne, zayıf öksürük, artan PaCO₂/uykululuk ve hızla derinleşen desatürasyon.',
    ],
    immediateSteps: [
      '1. N₂O VARSA DERHAL KAPAT, FiO₂ %100 YAP VE CERRAHI UYAR: Plevral/interkostal yaralanma varsa cerrahi alandan doğrudan kontrol ve kanama durdurma sağla; pron pozisyonda hemodinami çöküyorsa derhal supin hazırlığı yap.',
      '2. TANSİYON PNÖMOTORAKS / HEMOTORAKS DEKOMPRESYONU: Yatak başı POCUS veya cerrahi teyit sonrası grafi beklemeden acil plevral dekompresyon ve kapalı su altı drenajlı göğüs tüpü yerleştir; hemotoraksta sıvı + kan ürünü resüsitasyonu başlat.',
      '3. POST-OP SOLUNUM ÇÖKÜŞÜNDE: Rezidüel NMB şüphesinde sağlam adductor pollicis’ten TOF kontrol et ve Sugammadeks uygula; opioid fazlasında titre Nalokson ver; hasta uyanıksa yarı oturur pozisyonda erken NIV (BiPAP) başlat, yanıt yoksa gecikmeden kontrollü entübasyon (Süksinilkolin ✕) + YBÜ!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Süksinilkolin plan dışı bırakıldı (volatil ajanlar ve TIVA FSHD’de güvenlidir!).',
    'TOF monitörü yüz kasına (orbicularis oculi) DEĞİL sağlam adductor pollicis’e yerleştirildi; NMB gerekirse düşük/titre Roküronyum + Sugammadeks hazır.',
    'Lagoftalmi göz koruması (jel + tam kapalı bantlama) ve kanat skapula brakiyal pleksus koruması (kol abdüksiyonu < 90°, desteksiz sarkıtma ✕) sağlandı.',
    'Belirgin lomber hiperlordoz için bel/diz altı yastıklama (ve nöraksiyel blokta USG rehberliği) planlandı.',
    'Skapulotorasik artrodez varsa pre-op FVC görüldü, N₂O kapatıldı, interskalen/supraklaviküler blok yasaklandı, 2 geniş IV + kan + POCUS/göğüs tüpü hazırlandı.',
    '12 derivasyonlu EKG (SVT/AF taraması) ve erken/ileri FSHD’de FVC + ev NIV + işitme cihazı iletişim planı tamamlandı.',
  ],
  contextualLinks: [
    {
      label: 'Limb-Girdle Musküler Distrofi — LGMD (ORPHA:263 · Ayırıcı Miyopati)',
      href: '#arac=comorbidities&sub=limb-girdle-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Duchenne Musküler Distrofi — DMD (Volatil & KMP Farkı)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Miyotonik Distrofi — DM1 / DM2 (Nöromusküler Karşılaştırma)',
      href: '#arac=comorbidities&sub=myotonic-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Konjenital Musküler Distrofi — CMD (ORPHA:97242 · Rijit Omurga & Pediatrik)',
      href: '#arac=comorbidities&sub=congenital-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Kifoskolyoz (İleri FSHD Omurga & Restriktif Toraks)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Pnömotoraks (Skapulotorasik Artrodez Plevra Komplikasyonu)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks — Acil Kriz Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Süksinilkolinsiz Entübasyon & Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Sağlam Adductor Pollicis TOF ile Tam Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Tawil R, Kissel JT, Heatwole C, et al. Evidence-based guideline summary: Evaluation, diagnosis, and management of facioscapulohumeral muscular dystrophy (AAN). Neurology. 2015;85(4):357-364.',
      type: 'guideline',
      note: 'FSHD’de solunum taraması, nadir kardiyak tutulum, işitme/retinal tarama ve skapular fiksasyon (artrodez) kanıt temelli kılavuzu.',
    },
    {
      citation:
        'Orphanet (ORPHA:269) & OrphanAnesthesia — Anaesthesia recommendations for Facioscapulohumeral muscular dystrophy.',
      type: 'orphan',
      note: 'Volatil ajanların güvenliği (MH/AIR dışı), Süksinilkolin’den kaçınma, adductor pollicis TOF kuralı, lagoftalmi ve brakiyal pleksus koruması.',
    },
    {
      citation:
        'Trevisan CP, Pastorello E, Armani M, et al. Facioscapulohumeral muscular dystrophy and occurrence of heart arrhythmia / Pregnancy in FSHD (Ciafaloni E, et al. Neurology 2006).',
      type: 'trial',
      note: 'FSHD’de supraventriküler aritmi profili, gebelikte güç kaybı/doğum yönetimi ve skapular artrodez sonrası solunum fonksiyon değişiklikleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Muscular Dystrophies (FSHD).',
      type: 'textbook',
      note: 'Asimetrik kas tutulumu, lomber hiperlordoz pozisyonlaması ve perioperatif NMB yönetimi.',
    },
  ],
};
