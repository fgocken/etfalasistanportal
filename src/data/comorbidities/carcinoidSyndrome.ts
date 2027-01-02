import { ComorbidityDefinition } from '../../types/comorbidities';

export const carcinoidSyndrome: ComorbidityDefinition = {
  id: 'carcinoid-syndrome',
  name: 'Karsinoid Sendrom & Karsinoid Kalp Hastalığı (ORPHA:100093 · Karsinoid Kriz · Oktreotid · Vazopressin · Sağ Kalp / TY–PD & Histamin Salıcı Yasağı)',
  englishName: 'Carcinoid Syndrome, Carcinoid Crisis & Carcinoid Heart Disease (ORPHA:100093)',
  shortCode: 'Karsinoid Sendrom',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:100093',
  aliases: [
    'Carcinoid Syndrome',
    'Karsinoid Sendrom',
    'Karsinoid Tümör',
    'Carcinoid Tumor',
    'Karsinoid Kriz',
    'Carcinoid Crisis',
    'Karsinoid Kalp Hastalığı',
    'Hedinger Sendromu',
    'Nöroendokrin Tümör',
    'NET',
    'Oktreotid',
    'Lanreotid',
    'Telotristat',
    '5-HIAA',
    'ORPHA:100093',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:100093) · İntraoperatif Karsinoid Kriz (Refrakter Şok · Bronkospazm · Kızarma · Aritmi!)',
      tone: 'rose',
    },
    {
      label: 'Oktreotid + Vazopressin / Fenilefrin (Güncel Kanıt: Dirençli Şokta Vazopresörden Kaçınma!) · Histamin Salıcılar ✕!',
      tone: 'amber',
    },
    {
      label: 'Karsinoid Kalp Hastalığı (%20–50: Ağır TY + PD → Sağ Kalp Yetmezliği!) → Pre-Op NT-proBNP + TTE (PFO Tara!) ZORUNLU!',
      tone: 'indigo',
    },
    {
      label: 'Morfin / Atrakuryum / Efedrin / Süksinilkolin ✕ · Anksiyoliz + İnvaziv Arter · NORA (TACE/Biyopsi) Dahil Aynı Kriz Riski!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ENETS / NANETS Carcinoid Consensus · Orphanet (ORPHA:100093) · Condron/Pommier · Stoelting’s 8e',
  summary:
    'Serotonin, bradikinin, histamin ve taşikinin salgılayan nöroendokrin tümörlerin karaciğer metastazlarıyla (veya bronşiyal/ovaryan direkt sistemik drenajla) oluşturduğu karsinoid sendrom (ORPHA:100093); flushing, sekretuvar diyare/elektrolit kaybı, bronkospazm, sağ kalp kapak fibrozisi (Karsinoid Kalp Hastalığı — ağır TY/PD ve sağ kalp yetersizliği) ve anestezi/tümör manipülasyonuyla tetiklenen ölümcül karsinoid krize yol açar. Perioperatif güvenlik; preoperatif NT-proBNP/TTE ile sağ kalp değerlendirmesine, anksiyoliz ve derin pürüzsüz indüksiyona, histamin salıcı ve indirekt sempatomimetik ajanlardan kaçınmaya, profilaktik/kurtarıcı IV Oktreotid ile erken Vazopressin/Fenilefrin (refrakter şokta Noradrenalin!) desteğine dayanır.',
  redFlagBanner: {
    title: 'Karsinoid Sendrom ve Karsinoid Krizde 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İntraoperatif karsinoid kriz hazırlığı (tüm cerrahi + NORA biyopsi/TACE dahil!): Anestezi indüksiyonu, entübasyon, ağrı, hipotansiyon veya tümör/karaciğer manipülasyonu saniyeler içinde şiddetli vazoplejik şok (veya nadiren ağır hipertansiyon), dirençli bronkospazm, yaygın kızarma (flushing) ve malign aritmiyle seyreden karsinoid kriz (%7–30!) tetikleyebilir — her fonksiyonel NET vakasında indüksiyon öncesi invaziv arteriyel hat, çekili IV Oktreotid ve Vazopressin/Fenilefrin hazır olmalıdır! 2) Oktreotid + güncel vazopresör yaklaşımı (refrakter şokta vazopresörü esirgeme!): ENETS/NANETS kılavuzları perioperatif IV Oktreotid (bolus 100–500 µg + 50–150 µg/sa infüzyon; krizde 100–500 µg ek bolus) önerir; ancak güncel prospektif çalışmalar Oktreotid’in krizi tek başına tamamen engellemediğini göstermiştir — karsinoid şokta 1. basamak IV sıvı + Vazopressin / Fenilefrin uygula, dirençli derin şokta ise eski dogmaya takılıp hastayı arrest etmeden Noradrenalin/Adrenalin ekle (Oktreotid bradikardi/AV blok/QTc uzaması/hiperglisemi yapabilir!). 3) Histamin salıcılar, indirekt sempatomimetikler ve Süksinilkolin’den kaçın: Morfin, Meperidin (Petidin), Atrakuryum, Mivakuryum, hızlı Vankomisin ve Efedrin doğrudan tümör mediyatör salımını veya bronkospazmı alevlendirir; Süksinilkolin fasikülasyonları karın içi basıncı ve katekolamin yanıtını artırarak krizi tetikleyebilir — Fentanil/Remifentanil + Propofol + Roküronyum/Sisatrakuryum/Veküronyum seç! 4) Karsinoid Kalp Hastalığı (Hedinger Sendromu — %20–50!) taraması zorunludur: Kronik serotonin sağ kalp endokardında fibrotik plaklar yaparak ağır triküspit yetmezliği (TY), pulmoner darlık/yetmezlik (PD/PY) ve sağ kalp yetersizliği oluşturur (akciğer MAO’su serotonini yıktığından sol kapaklar yalnızca PFO/ASD sağ-sol şantı veya bronşiyal karsinoidde tutulur!) — her hastada pre-op NT-proBNP + TTE (gerekirse PFO kabarcık testi) yapılmalı, ağır kapak hastalığı varsa karaciğer rezeksiyonu öncesi kapak cerrahisi değerlendirilmelidir! 5) Ön-bağırsak (bronşiyal/gastrik) atipik histamin krizi, pelagra/elektrolit açığı ve post-op gecikmiş uyanma: Gastrik/bronşiyal karsinoidler yoğun histamin saldığından Oktreotid’e ek H₁ + H₂ bloker + IV Hidrokortizon eklenir; kronik diyare ağır ↓K⁺/↓Mg²⁺/hipovolemi/hipoalbüminemi ve niasin eksikliği (pelagra!) yapar; aşırı serotonin post-op gecikmiş uyanmaya neden olabilir ve Oktreotid infüzyonu ani kesilmeden 24–48 saatte yavaşça azaltılır!',
  },
  cockpitHighlights: [
    {
      label: 'Karsinoid Kriz Kiti',
      value: 'Oktreotid + Vazopressin / Fenilef.',
      detail: 'İnvaziv arter şart! Oktreotid 100–500 µg IV + 50–150 µg/sa · Şokta sıvı + Vazopressin/Fenilefrin (dirençlide Noradrenalin)!',
      tone: 'rose',
    },
    {
      label: 'Yasaklı İlaçlar (Tetikleyiciler)',
      value: 'Morfin · Atrakuryum · Efedrin ✕',
      detail: 'Histamin salıcılar, indirekt sempatomimetikler ve Süksinilkolin ✕! Fentanil/Remifentanil + Roküronyum/Sisatrakuryum!',
      tone: 'amber',
    },
    {
      label: 'Sağ Kalp (Hedinger · %20–50)',
      value: 'Pre-Op NT-proBNP + TTE',
      detail: 'Ağır TY + PD → RV yetmezliği! PFO/bronşiyal NET varsa sol kapak tutulumu · RV koruyucu anestezi (↑PVR & hipovolemi ✕)!',
      tone: 'indigo',
    },
    {
      label: 'Ön-Bağırsak · Diyare · Taper',
      value: 'H₁/H₂ + K⁺/Mg²⁺ + 24–48 sa',
      detail: 'Gastrik/bronşiyal NET’te H₁+H₂+steroid · Diyare ↓K⁺/pelagra düzelt · Post-op gecikmiş uyanma & Oktreotid yavaş azaltım!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tümör Yerleşimi & Biyoaktif Mediyatörler: İyi diferansiye nöroendokrin tümörlerin (NET) ~%10’unda karsinoid sendrom gelişir. Orta-bağırsak (ileum, apendiks, çekum) tümörlerinin portal venle karaciğere giden mediyatörleri normalde hepatik MAO ile yıkılır; bu nedenle sendrom neredeyse daima karaciğer metastazı varlığında (veya portal sistemi baypas eden bronşiyal, ovaryan, retroperitoneal primerlerde) ortaya çıkar. Başlıca mediyatörler: Serotonin (5-HT — diyare, bronkokonstriksiyon, sağ kalp fibrozisi, hipertansiyon veya hipotansiyon, gecikmiş uyanma), Bradikinin/Kallikrein (şiddetli vazodilatasyon/şok ve flushing), Histamin (özellikle ön-bağırsak gastrik/bronşiyal NET — flushing, bronkospazm, hipotansiyon) ve Taşikininler/Prostaglandinlerdir.',
    'Karsinoid Kalp Hastalığı (Hedinger Sendromu): Hastaların %20–50’sinde yüksek serotonin/5-HIAA düzeyi sağ atriyum, triküspit ve pulmoner kapaklarda beyaz fibrotik plaklar oluşturur → kapaklar çekilip sabitlenir (ağır triküspit yetmezliği [%90+] + pulmoner darlık/yetmezlik) ve ilerleyici sağ ventrikül yetersizliği gelişir. Pulmoner yataktaki MAO serotonini inaktive ettiğinden sol kalp kapakları genelde korunur; ancak PFO/ASD (sağ-sol şant) veya bronşiyal tümörde sol kapak da tutulabilir. Karaciğer rezeksiyonunda ağır TY yüksek CVP üzerinden masif hepatik venöz kanamaya yol açar!',
    'Karsinoid Kriz Patofizyolojisi & Güncel Oktreotid Kanıtı: Cerrahi stres, anksiyete, yetersiz anestezi derinliği, hipotansiyon veya tümörün fiziksel sıkıştırılmasıyla ani mediyatör boşalımı distribütif vazoplejik şok, bronkospazm ve aritmi oluşturur. Geleneksel olarak ENETS/NANETS perioperatif IV Oktreotid önerir; ancak güncel prospektif seriler (Condron/Pommier) yüksek doz profilaktik Oktreotid’e karşın krizlerin %20–30 oranında yine de gelişebildiğini ve kriz anında IV sıvı + doğrudan vazopresörlerin (Vazopressin, Fenilefrin ve gerektiğinde Noradrenalin) korkulmadan kullanılmasının güvenli ve hayat kurtarıcı olduğunu göstermiştir.',
    'Beslenme, Elektrolit & Modern Sistemik Tedaviler: Kronik sekretuvar diyare hipovolemi, hipokalemi, hipomagnezemi, hipoalbüminemi ve metabolik asidoz yapar; tümörün diyetteki triptofanın %70’ini serotonine tüketmesi niasin (B3) eksikliğine (pelagra: dermatit, diyare, demans!) yol açabilir. Medikal tedavide uzun etkili somatostatin analogları (Oktreotid LAR, Lanreotid), triptofan hidroksilaz inhibitörü Telotristat etil (diyare kontrolü), Everolimus (mTOR inhibitörü — stomatit, pnömonit, hiperglisemi!) ve PRRT (Lutesyum-177) kullanılır.',
  ],
  severityClassification: {
    title: 'Karsinoid Sendrom Klinik Profilleri ve Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Profil 1 — Semptomsuz / Non-Fonksiyonel NET (Karaciğer Metastazı Yok · Normal 5-HIAA)',
        criteria:
          'Flushing/diyare yok, 24 saatlik idrar 5-HIAA normal, karaciğer dışı izole küçük primer tümör.',
        anestheticImplication:
          'DÜŞÜK KRİZ RİSKİ! Rutin profilaktik Oktreotid çoğu merkezde şart değil; ancak histamin salıcılardan kaçın ve acil IV Oktreotid’i ameliyathanede ulaşılabilir tut.',
      },
      {
        stage: 'Profil 2 — Aktif Karsinoid Sendrom / Karaciğer Metastazlı NET (Abdominal / Hepatik Cerrahi veya TACE)',
        criteria:
          'Yüksek 5-HIAA/Kromogranin A, flushing/diyare, tümör/karaciğer manipülasyonu veya hepatik arter embolizasyonu (TACE/TAE).',
        anestheticImplication:
          'YÜKSEK KRİZ RİSKİ (%20–30)! İndüksiyon öncesi İNVAZİV ARTER + PRE-OP ANKSİYOLİZ + OKTREOTİD İNFÜZYONU (50–150 µg/sa) + HAZIR VAZOPRESSİN / FENİLEFRİN! (NORA TACE dahil!).',
      },
      {
        stage: 'Profil 3 — Karsinoid Kalp Hastalığı (Hedinger Sendromu: Ağır TY / PD · Sağ Kalp Yetersizliği)',
        criteria:
          'Yüksek NT-proBNP (> 260 pg/mL tarama eşiği!), TTE’de ağır TY/PD, RV dilatasyonu, periferik ödem/asit, hepatik konjesyon.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! İleri karaciğer cerrahisi öncesi kapak replasmanı değerlendir · İntraoperatif TEE + RV-koruyucu anestezi (hipoksi/hiperkapni/↑PVR ✕, sinüs ritmi ve önyük koru)!',
      },
      {
        stage: 'Profil 4 — Ön-Bağırsak (Bronşiyal / Gastrik) Atipik Karsinoid (Histamin Baskın · Endobronşiyal Kitle)',
        criteria:
          'Yoğun histamin salımı (uzun süreli parlak flushing, ağır bronkospazm); bronşiyal tümörde hipervasküler hava yolu kitlesi!',
        anestheticImplication:
          'OKTREOTİD + H₁/H₂ BLOKER + IV HİDROKORTİZON! Bronşiyal karsinoid biyopsi/rezeksiyonunda masif hemoptizi ve tek akciğer ventilasyonu (ÇLT) hazırlığı şart!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Fonksiyonel NET Hastasında Preoperatif Sağ Kalbi (NT-proBNP + TTE) ve Elektrolit / Volüm Durumunu Tara',
      content:
        'Karsinoid kalp hastalığı (ağır TY/PD) belirtisiz başlayabilir ve ameliyat sırasında ani sağ ventrikül yetmezliği veya karaciğer rezeksiyonunda kontrolsüz venöz kanama yapar — her karsinoid sendrom hastasında mutlaka NT-proBNP ve TTE (gerekirse PFO kabarcık çalışması!) incelenir. Kronik diyare kaynaklı hipovolemi, ↓K⁺, ↓Mg²⁺, hipoalbüminemi ve pelagra ameliyat öncesi düzeltilir.',
    },
    {
      number: 2,
      title: 'Anksiyoliz, İnvaziv Arter, Derin Pürüzsüz İndüksiyon ve Histamin-Nötr İlaç Seçimiyle Tetikleyicileri Sıfırla',
      content:
        'Anksiyete ve yüzeyel entübasyon sempatik deşarjla tümörden mediyatör boşaltır — indüksiyon öncesi Midazolam anksiyolizi ve uyanık invaziv arteriyel kateter yerleştir. Histamin salan ajanlardan (Morfin, Meperidin, Atrakuryum, Mivakuryum, hızlı Vankomisin), indirekt sempatomimetiklerden (Efedrin) ve karın içi basınç/katekolamin piki yapan Süksinilkolin’den kaçın; Propofol (ağır RV yetmezliğinde titre Etomidat) + Fentanil/Remifentanil + Roküronyum/Sisatrakuryum kullan!',
    },
    {
      number: 3,
      title: 'Perioperatif Oktreotid + Vazopressin / Fenilefrin Hazırlığını Tüm Cerrahi ve NORA İşlemlerinde Uygula',
      content:
        'Fonksiyonel NET rezeksiyonu, karaciğer debulking, TACE/TAE, biyopsi veya kapak cerrahisinde kronik uzun etkili SSA (Oktreotid LAR/Lanreotid) kesilmez; ameliyattan 1–2 saat önce veya indüksiyonda IV Oktreotid (100–500 µg bolus + 50–150 µg/sa infüzyon — kurum/ENETS protokolüne göre!) başlanır ve ek 100–500 µg kurtarma bolusları masada çekili tutulur. Oktreotid bradikardi, AV blok, QTc uzaması ve hiperglisemi yapabileceğinden EKG ve KŞ izlenir.',
    },
    {
      number: 4,
      title: 'Karsinoid Krizde Sıvı + Oktreotid + Doğrudan Vazopresörleri (Vazopressin / Fenilefrin / Noradrenalin) Geciktirme',
      content:
        'İntraoperatif ani hipotansiyon, kızarma ve bronkospazm geliştiğinde cerrahı uyar (tümör manipülasyonunu geçici durdur!), anestezi derinliğini kontrol et, hızlı kristaloid/albümin + IV Oktreotid 100–500 µg bolus ver ve derhal Vazopressin / Fenilefrin başlat! Şok dirençliyse eski “katekolamin yasağı” dogmasına takılarak organ hipoperfüzyonuna izin verme — güncel kanıta göre Noradrenalin/Adrenalin eklenmesi güvenlidir. Bronkospazmda Oktreotid + volatil + İpratropium + IV Hidrokortizon (ön-bağırsakta H₁/H₂ bloker!) uygula.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Distribütif Şok Kontrolü',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · Ani Hipotansiyon & Hipertansif Pik ✕ (Sempatik Dalgalanma ✕!)',
      rationale:
        'Hipotansiyon refleks sempatik deşarjla tümörden ek serotonin/bradikinin salımını kısır döngüye sokar.',
    },
    {
      parameter: 'Sağ Ventrikül & Karsinoid Kalp Koruması (TY / PD)',
      direction: 'stable',
      target: 'Sinüs Ritmi · Yeterli RV Önyükü · Düşük PVR (Hipoksi / Hiperkapni / Asidoz / Yüksek PEEP ✕!)',
      rationale:
        'Ağır TY ve PD zemininde artan PVR veya düşük önyük ani sağ ventrikül yetmezliği ve kardiyak kollaps yaratır.',
    },
    {
      parameter: 'Hava Yolu Basıncı, EKG (QTc / AV Blok) & Glisemi',
      direction: 'stable',
      target: 'Bronkospazm İzlemi (EtCO₂ / Pik Basınç) · Oktreotid EKG/QTc & KŞ 100–180 mg/dL',
      rationale:
        'Serotonin/histamin ağır bronkospazm yapar; yüksek doz Oktreotid bradikardi, ileti bloğu ve hiperglisemi oluşturabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Histamin Salıcı İlaçlar (Morfin, Meperidin / Petidin, Atrakuryum, Mivakuryum, Hızlı Vankomisin)',
        detail:
          'Doğrudan mast hücresi/tümör degranülasyonu ve histamin salımıyla şiddetli flushing, bronkospazm ve karsinoid kriz tetikler.',
        alternative: 'Fentanil, Remifentanil veya Sufentanil; Roküronyum (+ Sugammadeks), Veküronyum veya Sisatrakuryum.',
      },
      {
        agent: 'İndirekt Sempatomimetikler (Efedrin) & Rutin Süksinilkolin',
        detail:
          'Efedrin endojen katekolamin salımıyla tümör mediyatör boşalımını artırır; Süksinilkolin fasikülasyonları karın içi basıncı yükselterek tümörü sıkıştırıp kriz tetikleyebilir.',
        alternative: 'Vazopressin, Fenilefrin (gerekirse Noradrenalin); hızlı seri indüksiyonda yüksek doz Roküronyum (1,2 mg/kg).',
      },
      {
        agent: 'Yüksek Doz Epinefrinli Lokal Anestezik Test Dozları & Kontrolsüz Nöraksiyel Sempatik Blok',
        detail:
          'Epidural test dozundaki adrenalin ve ani spinal hipotansiyon sempatik yanıtla karsinoid krizi başlatabilir.',
        alternative: 'Adrenalinsiz lokal anestezik (düşük konsantrasyon Bupivakain/Ropivakain + Fentanil) ve yavaş epidural titrasyon.',
      },
    ],
    caution: [
      {
        agent: 'β₂-Agonistler (Salbutamol) & Katekolaminler (Bronkospazm / Şok Sırasında!)',
        detail:
          'Teorik olarak β-adrenerjik uyarım tümör salımını artırabilse de, güncel kanıt dirençli karsinoid şokta Noradrenalin/Adrenalin ve refrakter bronkospazmda dikkatli β₂-agonist kullanımının güvenli olabildiğini gösterir.',
        alternative: 'Şokta 1. basamak Vazopressin / Fenilefrin + Oktreotid (dirençliyse Noradrenalin ekle!); bronkospazmda önce Oktreotid + İpratropium + Sevofluran + Hidrokortizon.',
      },
      {
        agent: 'Yüksek Doz IV Oktreotid (Bradikardi · AV Blok · QTc Uzaması · Hiperglisemi!)',
        detail:
          'Hızlı yüksek bolus Oktreotid ciddi bradikardi, tam AV blok, QTc uzaması ve insülin baskılanmasıyla hiperglisemi yapabilir.',
        alternative: 'Oktreotid boluslarını 3–5 dk’da yavaş ver, EKG (QTc/PR) ve KŞ izle; Atropin hazır bulundur.',
      },
    ],
    preferred: [
      {
        agent: 'Midazolam (Anksiyoliz) + Propofol + Fentanil / Remifentanil + Roküronyum / Sisatrakuryum + Sevofluran',
        detail:
          'Histamin salmadan derin sempatik baskılama, pürüzsüz entübasyon ve bronkodilatasyon sağlar (ağır sağ KY’de titre Etomidat düşünülebilir).',
      },
      {
        agent: 'IV Oktreotid + Vazopressin / Fenilefrin (+ Ön-Bağırsak NET’te H₁/H₂ Bloker & Hidrokortizon)',
        detail:
          'Karsinoid krizin hem mediyatör salımını hem distribütif vazoplejik şok bileşenini hedef alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Uzun Etkili Somatostatin Analogları (Oktreotid LAR · Lanreotid) & Telotristat Etil',
        action: 'continue',
        actionLabel: 'Kesme! Düzenli Depo Dozları Sürdür + Ameliyatta Ek Kısa Etkili IV Oktreotid Protokolü Uygula',
        timing: 'Ameliyattan 24–48 saat önce veya indüksiyonda ek kısa etkili SC/IV Oktreotid başlanabilir',
        rationale:
          'Kronik SSA kesilmesi bazal hormon salımını ve perioperatif kriz şiddetini artırır.',
      },
      {
        drugClass: 'Sağ Kalp Yetersizliği / Diyare İlaçları (Diüretikler, K⁺/Mg²⁺) & Everolimus',
        action: 'individualize',
        actionLabel: 'Volüm/Elektrolit Dengesini Optimize Et · Everolimus (Yara İyileşmesi / Pnömonit) Onkolojiyle Planla',
        timing: 'Pre-op K⁺ ≥ 3,8–4,0 ve Mg²⁺ ≥ 2,0 mg/dL; aşırı diürezden (RV önyük kaybı!) kaçın',
        rationale:
          'Hipovolemi ve elektrolit açığı hem RV yetmezliğini hem aritmi/kriz riskini artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Karsinoid Kalp Hastalığı (Ağır TY/PD + Sağ Kalp Yetmezliği, Elektif Hepatik/Abdominal Cerrahi Öncesi Değerlendirilmemiş), Kontrolsüz Günlük Ağır Flushing/Diyare veya Ağır Hipokalemi/Hipovolemi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce TTE/Kardiyoloji (Kapak Önceliği!) & SSA / Elektrolit Optimizasyonu',
      detail:
        'Ağır düzeltilmemiş TY/PD varlığında majör karaciğer cerrahisi yüksek perioperatif mortalite ve venöz kanama riski taşır.',
    },
    {
      condition: 'Optimize Karsinoid Sendrom (TTE/NT-proBNP Değerlendirilmiş, Övolemik, K⁺/Mg²⁺ Normal, SSA/Oktreotid & Vazopressin/Arter Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (İnvaziv Arter · Histamin-Nötr Anestezi · Oktreotid + Vazopressin)',
      detail:
        'Kriz hazırlığı ve sağ kalp monitörizasyonuyla cerrahi veya NORA işlemleri güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tümör Odağı, Kriz Öyküsü & Hedinger Kalp Taraması: Primer yerleşim (orta-bağırsak vs bronşiyal/gastrik histamin-baskın!), karaciğer metastaz yükü, flushing/diyare/bronkospazm sıklığı, sağ kalp yetmezliği bulguları (JVD, hepatomegali, periferik ödem, üfürüm!), kilo kaybı/pelagra ve önceki biyopsi/anestezi kriz öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '24 saatlik idrar 5-HIAA / plazma 5-HIAA, Kromogranin A, NT-proBNP (> 260 pg/mL → yüksek CHD olasılığı!), tam kan, albümin, KCFT, koagülasyon, Na⁺, K⁺, Mg²⁺, açlık KŞ, 12-derivasyon EKG (sağ aks, RBBB, QTc!) ve TÜM karsinoid sendrom hastalarında TTE (TY/PD şiddeti, RV fonksiyonu, PFO!). Bronşiyal karsinoidde toraks BT + bronkoskopi raporu incelenir.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji/KVC ile ağır Hedinger kapak hastalığında kapak vs tümör cerrahisi sıralaması netleştirilir. Pre-op hipovolemi, ↓K⁺/↓Mg²⁺ düzeltilir; ön-bağırsak tümöründe H₁/H₂ bloker + steroid premedikasyonu ve ameliyathane için hazır IV Oktreotid + Vazopressin/Fenilefrin infüzyonları hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Histamin-Nötr Dengeli Genel Anestezi veya TIVA (+ Seçilmiş Vakada Yavaş Titre Adrenalinsiz Epidural): Propofol + Fentanil/Remifentanil + Sevofluran/Desfluran + Roküronyum/Sisatrakuryum idealdir. Torasik epidural post-op ağrı stresini azaltır ancak ani hipotansiyon yaratmamak için düşük konsantrasyonlu adrenalinsiz LA + opioid ile yavaş titre edilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arteriyel Hat (ZORUNLU!), 2 Geniş Periferik IV, Majör Hepatik/CHD Vakasında Santral Venöz Hat + TEE (RV fonksiyonu ve volüm rehberliği! — ağır TY’de PAC termodilüsyonu yanıltıcı olabilir!), 5-Derivasyon EKG (QTc/AV blok), Kantitatif TOF ve Saatlik KŞ.',
      ],
      airwayManagement: [
        'Derin Pürüzsüz Entübasyon & Bronşiyal Karsinoidde ÇLT/Hemoptizi Hazırlığı: Laringoskopi sempatik yanıtı IV Lidokain + yeterli Remifentanil/Fentanil ile tam bastırılır (Süksinilkolin ✕!). Endobronşiyal karsinoid rezeksiyonunda çift lümenli tüp (ÇLT) ve rijit bronkoskopi/masif hemoptizi hazırlığı yapılır.',
      ],
      inductionAndMaintenance: [
        'Oktreotid + Cerrahla İletişim + Kriz Yönetimi: Cerrah tümör veya karaciğer metastazlarını manipüle etmeden önce anestezi ekibini bilgilendirir. Kriz gelişirse cerrahi manipülasyona kısa ara verdirip IV Oktreotid 100–500 µg + sıvı + Vazopressin/Fenilefrin (dirençliyse Noradrenalin) uygulanır. Karaciğer rezeksiyonunda ağır TY varsa düşük CVP hedefi RV önyükünü çökertmeden TEE ile dengelenir!',
      ],
      ventilationFluidPosition: [
        'RV-Koruyucu & Bronkospazm Dostu Ventilasyon: Hipoksi, hiperkapni, asidoz ve yüksek PEEP’ten kaçın (PVR artışı sağ ventrikülü çökertir!). Dengeli izotonik kristaloidler + gerekirse albümin ile övolemi korunur; hipotermi (vazokonstriksiyon/stres!) aktif önlenir.',
      ],
      emergenceAndExtubation: [
        'Yumuşak Ekstübasyon & Gecikmiş Uyanma Farkındalığı: Ağrı ve ajitasyon kriz tetikleyebileceğinden pürüzsüz, analjezisi tam ekstübasyon yapılır (TOF ≥ 0,95 + Sugammadeks!). Aşırı serotonin post-op gecikmiş uyanma/somnolans yapabilir — uyanma gecikirse hipoglisemi/elektrolit/hipotermi yanında serotonin etkisini ve Oktreotid devamını değerlendir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'HDU / YBÜ İzlemi & 24–48 Saatlik Oktreotid Azaltımı: Karsinoid kriz ameliyat sonrası ilk 24–48 saatte de devam edebilir veya tekrarlayabilir! İnvaziv arteriyel monitörizasyon ve IV Oktreotid infüzyonu ani kesilmeden 24–48 saat içinde yavaşça azaltılır (kriz geçirenlerde daha uzun!).',
      ],
      analgesiaStrategy: [
        'Morfin ve Meperidin’siz Multimodal Analjezi: Parasetamol, adrenalinsiz epidural/TAP bloğu ve Fentanil/Hidromorfon/Oksikodon (histamin salmayan opioidler!) kullanılır; yeterli analjezi ağrı kaynaklı sempatik krizin önlenmesinde esastır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik SSA / Telotristat Dönüşü & Sağ Kalp İzlemi: Hasta stabilize olunca kronik Oktreotid LAR/Lanreotid ve Telotristat etil sürdürülür; post-op hiperglisemi, bradikardi/QTc, sağ kalp yetmezliği ve tromboemboli izlemi tamamlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'carcinoid-anesthesia-pearls',
      title: 'Karsinoid Sendromda 4 Kritik Ameliyathane İncisi',
      badge: 'OrphanAnesthesia · ORPHA:100093',
      tone: 'indigo',
      items: [
        '1. “Eski Dogma vs Güncel Kanıt” (Karsinoid Şokta Katekolaminler): Eski ders kitapları tüm katekolaminleri kesin yasaklardı; ancak güncel prospektif çalışmalar (Condron/Pommier) Oktreotid’in tek başına krizi her zaman önlemediğini ve derin karsinoid şokta 1. basamak Vazopressin/Fenilefrin yetersiz kalırsa Noradrenalin/Adrenalin eklemenin kriz süresini uzatmadığını, aksine organ hasarını ve arresti önlediğini göstermiştir!',
        '2. Sol Kalp Neden Korunur, Ne Zaman Tutulur? Akciğer kapiller endotelindeki MAO serotonini ilk geçişte yıktığı için Hedinger kapak fibrozisi %90+ yalnızca sağ kalpte (TY/PD) görülür — TTE’de sol kapak tutulumu görürsen hemen PFO/ASD (sağ-sol şant) veya primer bronşiyal karsinoid ara!',
        '3. NORA İşlemleri de Ameliyat Kadar Tehlikelidir! Hepatik arter embolizasyonu (TACE/TAE), perkütan karaciğer biyopsisi, PRRT (Lutesyum-177) veya kolonoskopi tümör nekrozu/manipülasyonuyla masif karsinoid kriz tetikleyebilir — NORA’da da mutlaka Oktreotid + Vazopressin/Fenilefrin + yakın monitörizasyon uygula!',
        '4. Ağır TY’de Düşük CVP Karaciğer Cerrahisi İkilemi: Karaciğer metastazektomisinde cerrah kanamayı azaltmak için düşük CVP ister; ancak Hedinger ağır triküspit yetmezliğinde CVP/v dalgası yapısal olarak yüksektir — sıvı kısıtlaması veya nitrogliserinle CVP’yi zorla düşürmek RV önyükünü ve kardiyak debiyi çökertir (TEE ile yönet!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Postoperatif Akut Karsinoid Kriz (Refrakter Distribütif Şok · Şiddetli Bronkospazm · Flushing · Aritmi)',
    subtitle: 'Tümör Manipülasyonunu Durdur + IV Oktreotid 100–500 µg + Hızlı Sıvı + Vazopressin / Fenilefrin (Dirençlide Noradrenalin!)',
    triggers: [
      'Anestezi indüksiyonu, laringoskopi, yetersiz anestezi/ağrı, hipotansiyon veya histamin salıcı ilaç (Morfin/Atrakuryum/Efedrin) uygulanması',
      'Cerrahi tümör/karaciğer manipülasyonu, hepatik arter embolizasyonu (TACE/TAE) veya biyopsi',
    ],
    recognition: [
      'HEMODİNAMİK: Dakikalar içinde derin, sıvıya dirençli vazoplejik hipotansiyon (veya nadiren ani hipertansif pik), taşikardi veya supraventriküler/ventriküler aritmi.',
      'SOLUNUM / CİLT: Ani yüksek pik hava yolu basıncı, köpekbalığı yüzgeci kapnogramı, sessiz akciğer/desatürasyon (ağır bronkospazm) ve yüz-boyun-gövdede parlak kızarma (flushing — anafilaksiyi birebir taklit eder!).',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ KES & YARDIM ÇAĞIR: Cerrahı derhal uyar ve tümör/karaciğer manipülasyonunu geçici durdur! %100 O₂’ye geç, anestezi derinliğini doğrula (yüzeyelse derinleştir, derinse aşırı volatili azalt) ve histamin salıcı tüm infüzyonları kes.',
      '2. IV OKTREOTİD + HIZLI VOLÜM + DOĞRUDAN VAZOPRESÖR: Derhal 100–500 µg IV Oktreotid yavaş bolus (3–5 dk) ver ve 100–200 µg/sa sürekli IV infüzyon başlat (yanıtsızsa bolusu tekrarla!). Eş zamanlı hızlı izotonik kristaloid/albümin + Vazopressin (1–2 Ü bolus → 0,01–0,04 Ü/dk) ve/veya Fenilefrin başlat; şok dirençliyse gecikmeden Noradrenalin (gerekirse Adrenalin) ekle!',
      '3. AĞIR BRONKOSPAZM & HİSTAMİN (ÖN-BAĞIRSAK) KURTARMA: Oktreotid + Sevofluran derinleştirme + nebül İpratropium + IV Hidrokortizon 100 mg + (özellikle gastrik/bronşiyal NET veya belirgin flushing’de!) IV H₁ + H₂ reseptör blokeri (Feniramin/Difenhidramin + Famotidin) uygula; hayatı tehdit eden dirençli bronkospazmda dikkatli β₂-agonist/Magnezyum ekle.',
      '4. HİPERTANSİF KRİZ & ANAFİLAKSİ AYIRICI TANISI: Nadir hipertansif karsinoid krizde Oktreotid + Nikardipin/Esmolol/derinleştirme kullan; eş zamanlı anafilaksi/triptaz olasılığını dışla ve hastayı post-op YBÜ’ye alarak Oktreotid infüzyonunu 24–48 saatte yavaşça azalt!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=anaphylaxis',
    portalEmergencyLabel: 'Anafilaksi / Distribütif Şok & Bronkospazm Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Tümör tipi (orta-bağırsak vs ön-bağırsak histamin-baskın), karaciğer metastaz yükü ve 5-HIAA/Kromogranin A durumu doğrulandı',
    'Karsinoid Kalp Hastalığı (Hedinger — TY/PD/PFO) için pre-op NT-proBNP ve TTE incelendi; diyare kaynaklı volüm/K⁺/Mg²⁺/albümin açığı kapatıldı',
    'Pre-op anksiyoliz, indüksiyon öncesi invaziv arteriyel hat, çekili IV Oktreotid (bolus + infüzyon) ve Vazopressin/Fenilefrin (NORA dahil!) hazırlandı',
    'Morfin, Meperidin, Atrakuryum, Mivakuryum, Efedrin ve Süksinilkolin masadan çıkarıldı; Fentanil/Remifentanil + Roküronyum/Sisatrakuryum seçildi',
    'Oktreotid EKG (bradikardi/QTc)/KŞ takibi, post-op HDU/YBÜ planı ve 24–48 saatlik yavaş Oktreotid azaltımı ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Anafilaksi Acil Protokolü (Distribütif Şok & Bronkospazm Ayırıcı Tanısı)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil',
    },
    {
      label: 'Ağır İntraoperatif Bronkospazm Acil Protokolü (Karsinoid Hava Yolu Kurtarma)',
      href: '#arac=emergencies&sub=bronchospasm',
      badge: 'Acil',
    },
    {
      label: 'Sağ Kalp Yetersizliği (Hedinger Karsinoid Kalp Hastalığı · TY/PD & RV Koruması)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'KVS',
    },
    {
      label: 'Feokromositoma & Paraganglioma (Endokrin Kriz Ayırıcı Tanısı · ORPHA:573163)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Akromegali & Hipofiz Tümörleri (Somatostatin Analogları: Oktreotid Bradikardi & QTc)',
      href: '#arac=comorbidities&sub=acromegaly-and-pituitary-tumors',
      badge: 'Endokrin',
    },
    {
      label: 'Astım & Reaktif Hava Yolu (Bronkospazm Yönetimi & Histamin Salıcı Yasağı)',
      href: '#arac=comorbidities&sub=asthma',
      badge: 'Solunum',
    },
    {
      label: 'Siroz & Karaciğer Cerrahisi (Hepatik Metastazektomi & Düşük CVP vs TY İkilemi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Vazopressin Protokolü (Karsinoid Krizde 1. Basamak Katekolamin-Dışı Vazopresör)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Refrakter Karsinoid Şokta Güncel Kanıtlı Kurtarma Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (Histamin-Nötr Derin Sempatik Baskılama)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Histamin-Nötr Roküronyum Sonrası Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kaltsas G, Caplin M, Davies P, et al; ENETS Consensus Guidelines for the Standards of Care in Neuroendocrine Tumors: Pre- and Perioperative Therapy in Patients with Neuroendocrine Tumors. Neuroendocrinology. 2017;105(3):245–254 & Grozinsky-Glasberg S et al; ENETS 2022 Guidance Paper for Carcinoid Syndrome and Carcinoid Heart Disease. J Neuroendocrinol. 2022;34(7):e13146.',
      type: 'guideline',
      note: 'Preoperatif NT-proBNP (> 260 pg/mL) + TTE ile Hedinger sağ kalp taraması, kapak vs karaciğer cerrahisi önceliği, perioperatif Oktreotid ve ön-bağırsak histamin profilaksisi.',
    },
    {
      citation:
        'Condron ME, Jameson NE, Limbach KE, et al. A prospective study of the pathophysiology of carcinoid crisis. Surgery. 2019;165(1):158–165 & Pommier RF et al. Revised perioperative carcinoid crisis management without withholding vasopressors. J Am Coll Surg. 2021–2023.',
      type: 'guideline',
      note: 'Profilaktik Oktreotid’e rağmen kriz oluşabileceği ve dirençli karsinoid şokta IV sıvı + doğrudan vazopresörlerin (Vazopressin, Fenilefrin, Noradrenalin) güvenle uygulanabileceği güncel kanıtları.',
    },
    {
      citation:
        'Orphanet (ORPHA:100093 — Carcinoid syndrome) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Carcinoid Tumors and Carcinoid Syndrome.',
      type: 'textbook',
      note: 'Histamin salıcı ve indirekt sempatomimetik yasağı, Süksinilkolin riski, pelagra/elektrolit açığı, post-op gecikmiş uyanma ve 24–48 saatlik Oktreotid azaltımı.',
    },
  ],
};
