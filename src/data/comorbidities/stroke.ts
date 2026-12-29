import { ComorbidityDefinition } from '../../types/comorbidities';

export const stroke: ComorbidityDefinition = {
  id: 'stroke',
  name: 'İnme / Serebrovasküler Olay (İskemik & Hemorajik İnme Öyküsü, Sekel Yönetimi & Perioperatif İnme)',
  englishName:
    'Stroke & Cerebrovascular Accident (Ischemic vs Hemorrhagic / ICH History, Sequelae & Perioperative Stroke — Non-Neurological Surgery) — Deferral Windows, Opposite BP Targets, Succinylcholine Hyperkalemia, Contralateral TOF, Re-Emergence of Prior Deficit, Baclofen Withdrawal & Code Stroke',
  shortCode: 'İnme (Stroke · İskemik / İKH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: false,
  aliases: [
    'İnme',
    'Stroke',
    'Serebrovasküler Olay',
    'SVO',
    'SVH',
    'CVA',
    'İskemik İnme',
    'Hemorajik İnme',
    'İntraserebral Hemoraji',
    'İKH',
    'ICH',
    'Serebral Amiloid Anjiyopati',
    'CAA',
    'Laküner İnme',
    'Kardiyoembolik İnme',
    'Kriptojenik İnme',
    'PFO',
    'Hemipleji',
    'Hemiparezi',
    'Afazi',
    'Re-Emergence',
    'Lazar Fenomeni',
    'Baklofen Çekilmesi',
    'Code Stroke',
    'Mekanik Trombektomi',
  ],
  tags: [
    { label: 'İskemik İnme < 3 Ay MUTLAK ERTELE (İdeal ≥ 6–9 Ay!) · İKH < 3–6 Ay · CAA = Ömür Boyu Kanama!', tone: 'rose' },
    { label: 'Zıt Tansiyon Hedefi: İskemik’te Hipotansiyon ✕ (MAP ≥ Bazal) · Hemorajik’te SKB Piki ✕ (< 140)!', tone: 'amber' },
    { label: 'Hemiplejide Süksinilkolin ✕ (3 Gün–6 Ay) · TOF Sağlam Koldan · Baklofen/Antikonvülzan Devam!', tone: 'indigo' },
    { label: 'Eski Defisit “Re-Emergence” (Midazolam/Opioid ✕) · Disfaji RSI · Post-Op Code Stroke!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA 2021 Perioperatif İnme · Jørgensen (JAMA 2014) · AHA/ASA 2022 İKH · ESC 2022 & AHA/ACC 2024 NCS · Stoelting’s 8e',
  summary:
    'İnme (Serebrovasküler Olay — SVO), non-nörolojik cerrahiye gelen hastalarda perioperatif tekrarlayıcı inme, kardiyovasküler olay (MACE), aspirasyon pnömonisi, ağır hiperkalemi ve postoperatif deliryum riskini katlayan yüksek riskli bir komorbiditedir. Anestezist için ilk ve en kritik ayrım inmenin TİPİ (İskemik %80–85 [kardiyoembolik, büyük damar, laküner, kriptojenik/PFO] vs Hemorajik / İntraserebral Hemoraji %15–20 [hipertansif, Serebral Amiloid Anjiyopati — CAA, AVM]) ve ZAMANIDIR: (1) İskemik inme sonrası < 3 ayda elektif cerrahi çok yüksek tekrarlama riski (OR > 14) nedeniyle MUTLAK ertelenir (ideal ≥ 6–9 ay, zaman-duyarlı ≥ 3 ay); yakın hemorajik inmede (İKH) ilk 3–6 ay erteleme ve CAA’da yaşam boyu antikoagülan/kanama uyarısı geçerlidir; (2) İki inme tipinin hemodinamik kırmızı çizgisi ZITTIR — iskemik inmede hipotansiyon (MAP < 70–75) watershed infarkt yaparken, yakın hemorajik inmede/CAA’da hipertansif pik (SKB > 140–160) ölümcül yeniden kanama tetikler!; (3) İnme sekelinin nöromusküler tuzakları — hemiplejide Süksinilkolin ölümcül hiperkalemi yapar (en yüksek risk 3 gün–6 ay!), paretik kolda non-depolarizan blokerlere rölatif direnç geliştiğinden TOF DAİMA SAĞLAM TARAFTAN ölçülür, bulber disfajide (%30–50 sessiz aspirasyon!) RSI uygulanır ve oral/intratekal Baklofen ile antikonvülzanlar asla kesilmez; (4) Benzodiazepin/opioid verilen eski inme hastasında iyileşmiş eski defisit geçici olarak geri dönebilir ("Re-Emergence of Prior Stroke Deficit" — Lazar fenomeni!); (5) PFO ilişkili kriptojenik inmede IV hatlarda sıfır hava kabarcığı kuralı ve post-op akut inmede ("Code Stroke") cerrahi hastada IV tPA kontrendike olduğundan acil MEKANİK TROMBEKTOMİ yolu esastır.',
  redFlagBanner: {
    title: 'İNME (STROKE) 5 MUTLAK GÜVENLİK KURALI — ZAMANLAMA, ZIT TANSİYON HEDEFLERİ, SÜKSİNİLKOLİN / SAĞLAM TOF, BAKLOFEN ÇEKİLMESİ VE RE-EMERGENCE',
    message:
      '1) İSKEMİK İNME SONRASI < 3 AYDA ELEKTİF CERRAHİ MUTLAK ERTELENİR (İDEAL ≥ 6–9 AY; ZAMAN-DUYARLI ≥ 3 AY)! HEMORAJİK İNME (İKH) SONRASI < 3–6 AY ERTELE; SEREBRAL AMİLOİD ANJİYOPATİDE (CAA) ÖMÜR BOYU YÜKSEK YENİDEN KANAMA RİSKİ VARDIR! 2) ZIT HEMODİNAMİK TUZAK: İSKEMİK İNMEDE HİPOTANSİYON (MAP < BAZALİN %80–90’I) YENİ İNFARKT YAPAR; YAKIN HEMORAJİK İNMEDE / CAA’DA İSE HİPERTANSİF PİK (SKB > 140–160 mmHg) VE ANTİKOAGÜLAN ÖLÜMCÜL YENİDEN KANAMA YAPAR! 3) HEMİPLEJİ / ÜST MOTOR NÖRON HASARINDA (ÖZELLİKLE 3 GÜN–6 AY) SÜKSİNİLKOLİN ÖLÜMCÜL HİPERKALEMİK ARREST YAPAR! PARETİK KOLDA NMB DİRENCİ OLDUĞUNDAN TOF DAİMA SAĞLAM TARAFTAN ÖLÇÜLÜR! 4) ORAL VEYA İNTRATEKAL BAKLOFENİ ASLA ANİDEN KESME — HAYATI TEHDİT EDEN HİPERTERMİ, RİJİDİTE, NÖBET VE ÇOKLU ORGAN YETMEZLİĞİ (BAKLOFEN ÇEKİLME SENDROMU) GELİŞİR! 5) MİDAZOLAM/OPİOİD ESKİ İYİLEŞMİŞ İNME DEFİSİTİNİ GEÇİCİ GERİ GETİREBİLİR (“RE-EMERGENCE”) VE POST-OP DELİRYUMU PATLATIR — BENZODİAZEPİNLERDEN KAÇIN!',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme Penceresi',
      value: 'İskemik ≥ 6–9 Ay · İKH ≥ 3–6 Ay',
      detail: '< 3 ay iskemik inme = OR > 14 MACE/inme (MUTLAK ertele!). Zaman-duyarlı kanser cerrahisi en erken ≥ 3 ay.',
      tone: 'rose',
    },
    {
      label: 'Zıt Tansiyon Hedefi',
      value: 'İskemik MAP ↑ · İKH SKB < 140',
      detail: 'İskemik: MAP ≥ bazal (%90–110) · Hemorajik/CAA: SKB piki ✕ (120–140)! Ortak: PaCO₂ 35–42 · Glikoz 110–180.',
      tone: 'amber',
    },
    {
      label: 'NMB · Hava Yolu · İlaç',
      value: 'Süksinilkolin ✕ · Sağlam TOF · RSI',
      detail: 'Paretik kolda NMB direnci! Disfaji/sessiz aspirasyon (%30–50) → Rokuronyum RSI. Baklofen & antikonvülzan DEVAM!',
      tone: 'indigo',
    },
    {
      label: 'Eski Defisit & PFO',
      value: 'Re-Emergence · PFO Hava ✕ · Code Stroke',
      detail: 'Midazolam eski hemipareziyi geri getirir! PFO’da IV hava kabarcığı ✕! Post-op inme = BT/BTA → Trombektomi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İskemik İnme vs Hemorajik İnme (İKH) — Neden Tek Bir “İnme” Protokolü Yeterli Değildir?: İskemik inmelerin (%80–85) çoğu kardiyoembolik (AF, protez kapak, LV trombüsü), küçük damar (laküner — HT/DM), büyük damar (karotis/intrakraniyal) veya kriptojenik (PFO!) kökenlidir; burada ana risk bozulmuş otoregülasyon nedeniyle hipotansiyona bağlı yeniden infarkt ve antitrombotik kesilmesine bağlı tromboembolidir. Hemorajik inmelerde (%15–20 — hipertansif derin İKH, yaşlılarda lober Serebral Amiloid Anjiyopati [CAA] veya AVM/kavernom) ise ana risk hipertansif pikler, koagülopati ve antikoagülan kaynaklı katastrofik yeniden kanamadır!',
    'Üst Motor Nöron Hasarı → Ekstrasellüler ACh Reseptör Artışı (İki Zıt Nöromusküler Sonuç!): İnme sonrası paretik kas membranında immatür ekstrasellüler (α7/γ) nikotinik ACh reseptörleri günler içinde yaygınlaşır. Bunun iki hayati anestezi sonucu vardır: (1) Depolarizan ajan Süksinilkolin tüm kas yüzeyinden masif K⁺ salınımına ve ölümcül hiperkalemik arreste yol açar (en yüksek risk inmeden 3 gün ile 6 ay arası; ilerleyici spastisite/hareketsizlikte daha uzun sürebilir!); (2) Non-depolarizan blokerlere (Rokuronyum) paretik ekstremitede rölatif DİRENÇ gelişir — paretik koldan TOF ölçmek yalancı erken derlenme (4/4) göstererek hastanın diyafram/farinks felciyle ekstübe edilmesine yol açar!',
    '“Re-Emergence of Prior Stroke Deficit” (Lazar / Thal Fenomeni): Tamamen veya büyük ölçüde iyileşmiş eski inme hastalarında beyin plastisiteyle işlevi komşu ağlara aktarmıştır. Düşük doz Midazolam, Fentanil, Propofol veya hafif metabolik stres (hipoksemi, hiponatremi, hipoglisemi) bu telafi edici kortikal ağları seçici olarak baskılayarak eski hemiparezi, fasiyal asimetri veya afaziyi geçici olarak GERİ GETİRİR! Post-op akut yeni inme ("Code Stroke") ile ayırt edilmesi kritiktir.',
    'Bulber Disfaji, Sessiz Aspirasyon & Paretik Omuz/Spastisite: İnme hastalarının %30–50’sinde belirgin öksürük olmadan "sessiz aspirasyon" bulunur; bu durum postoperatif pnömoni ve solunum yetmezliğinin baş sorumlusudur. Spastik paretik ekstremitede ise kas gevşetici verildiğinde koruyucu kas tonusu kaybolur ve yanlış pozisyonlama (omzu > 90° abduksiyon / çekme) kolayca brakiyal pleksus hasarı ve omuz subluksasyonu oluşturur.',
    'İntratekal / Oral Baklofen Çekilme Sendromu & Antikonvülzan CYP450 Etkisi: Post-stroke spastisite için kullanılan Baklofen’in ani kesilmesi (veya pompa pil/kateter arızası!) 12–72 saat içinde yüksek ateş (> 40 °C), şiddetli rebound spastisite/rijidite, rabdomiyoliz, nöbet ve çoklu organ yetmezliği yapar (Malign Hipertermi ve NMS’yi taklit eder!). Post-stroke epilepsi için kullanılan Fenitoin ve Karbamazepin ise hepatik CYP450 indüksiyonuyla non-depolarizan NMB ve opioid ihtiyacını belirgin artırır.',
  ],
  severityClassification: {
    title: 'İnme Tipi ve Zamanlamasına Göre Non-Nörolojik Cerrahi Karar Matrisi (AHA/ASA 2021 · AHA/ACC 2024)',
    rows: [
      {
        stage: 'Akut / Erken Subakut İskemik İnme (< 3 Ay)',
        criteria:
          'Bozulmuş serebral otoregülasyon, kararsız plak/trombüs, aktif penumbra iyileşmesi; Jørgensen JAMA 2014’e göre MACE/inme OR > 14!',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK KONTRENDİKE! Hayat kurtarıcı acil cerrahide: arter hattı, MAP ≥ bazalin %95–110’u, kesin normokapni, Süksinilkolin ✕, sağlam koldan TOF, glikoz 110–180, Aspirin/Statin devam ve nöro-YBÜ!',
      },
      {
        stage: 'Geç Subakut İskemik İnme (3–6 Ay) vs Stabil Kronik İskemik İnme (≥ 6–9 Ay)',
        criteria:
          '3–6 ayda risk azalır ama hâlâ yüksektir; 6–9 aydan sonra serebral otoregülasyon stabilize olur.',
        anestheticImplication:
          'Zaman-duyarlı cerrahi (kanser, kalça kırığı) ≥ 3 ayda Nöroloji onayıyla yapılabilir; tam elektif cerrahi için ideal ≥ 6–9 ay beklenir. Kronik fazda bazal defisit belgele, antitrombotik/PFO/disfaji önlemleriyle devam!',
      },
      {
        stage: 'Yakın Hemorajik İnme / İKH (< 3–6 Ay) veya Serebral Amiloid Anjiyopati (CAA)',
        criteria:
          'Parankimal hematom rezolüsyon aşaması (İKH < 3–6 ay) veya yaşlılarda mikrosızıntılı lober kanamalar (CAA — ömür boyu yüksek kanama riski!).',
        anestheticImplication:
          'Yakın İKH’de elektif cerrahiyi ≥ 3–6 ay ERTELE! Masada SKB piklerini kesin önle (SKB 120–140 mmHg — Esmolol/Nikardipin!), antikoagülan/trombolitik/NSAİİ’den kaçın, mekanik VTE profilaksisi (IPC) önceliklidir!',
      },
      {
        stage: 'Kriptojenik İnme + PFO veya Kardiyoembolik İnme (AF / Protez Kapak / LV Trombüs)',
        criteria:
          'PFO (veya yeni kapatma cihazı DAPT’ı) ya da yüksek CHA₂DS₂-VASc AF / mekanik kapak antikoagülasyonu.',
        anestheticImplication:
          'PFO’da tüm IV hatlarda SIFIR hava kabarcığı (filtre!), oturur pozisyon & aşırı Valsalva/PEEP tuzağı! Kardiyoembolik inmede DOAK/Warfarin + yüksek tromboz riskinde (< 3 ay inme / mekanik kapak / CHA₂DS₂-VASc ≥ 7) köprüleme planı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İnme Tipini ve Tarihini Netleştir: İskemik < 3 Ay Mutlak Ertele (İdeal ≥ 6–9 Ay), İKH < 3–6 Ay Ertele!',
      content:
        'Her inme hastasında poliklinikte sorulacak ilk iki soru: "İskemik mi, kanamalı (İKH/CAA) mı?" ve "Tam olarak kaç ay önce?" İskemik inmede elektif cerrahi ideal olarak ≥ 6–9 ay (zaman-duyarlı ≥ 3 ay), hemorajik inmede ise hematom rezolüsyonu ve kan basıncı stabilizasyonu için ≥ 3–6 ay ertelenir.',
    },
    {
      number: 2,
      title: 'İki İnme Tipinde ZIT Tansiyon Kırmızı Çizgisi: İskemik’te Hipotansiyon ✕, Hemorajik/CAA’da SKB Piki ✕!',
      content:
        'İskemik inme öykülü hastada sağa kaymış otoregülasyon nedeniyle MAP bazalin %90–110’unda (genellikle ≥ 75–85 mmHg) tutulur — hipotansiyon yeni watershed infarkt yapar! Tersine, yakın hemorajik inme (İKH), CAA veya kliplenmemiş anevrizma hastasında laringoskopi/ekstübasyon hipertansif piki (SKB > 140–160 mmHg) ölümcül yeniden kanama tetikler → Esmolol/Nikardipin ile pürüzsüz SKB 120–140 korunur! Her iki tipte ortak kural: kesin normokapni (PaCO₂ 35–42), glikoz 110–180 mg/dL ve normotermi (36–37 °C).',
    },
    {
      number: 3,
      title: 'Hemiplejide Süksinilkolin Yasağı (3 Gün–6 Ay) & TOF Monitörünü DAİMA SAĞLAM Kola Tak!',
      content:
        'Üst motor nöron hasarı sonrası paretik kaslarda ekstrasellüler ACh reseptörleri arttığından Süksinilkolin ani ölümcül hiperkalemi yapar → RSI dahil her durumda Rokuronyum (+ Sugammadeks) kullan! Ayrıca paretik kolda non-depolarizan blokerlere rölatif direnç geliştiğinden nöromusküler monitörizasyon (TOF) kesinlikle SAĞLAM ekstremiteden yapılır — aksi halde hasta diyafram/hava yolu felciyle erken ekstübe edilir!',
    },
    {
      number: 4,
      title: 'Sessiz Aspirasyon (Disfaji) & Pozisyonlama + Baklofen / Antikonvülzan Kesme Yasağı!',
      content:
        'İnme hastalarının %30–50’sinde sessiz aspirasyon vardır → disfaji/bulber sekel varsa Rokuronyum (1,2 mg/kg) ile RSI yap ve post-op yutma kontrolü olmadan oral verme. Spastik paretik omuzu asla > 90° abdukte etme/çekme. Oral veya intratekal Baklofen ile antikonvülzanlar (Levetirasetam, Valproat, Fenitoin) ameliyat sabahı KESİNLİKLE devam eder (ani Baklofen kesilmesi ölümcül hipertermi/rijidite/nöbet sendromu yapar; Fenitoin/Karbamazepin ise CYP450 indüksiyonuyla Rokuronyum ihtiyacını artırır!).',
    },
    {
      number: 5,
      title: 'Pre-Op Bazal Defisiti Belgele · Benzodiazepinlerden Kaçın (“Re-Emergence” & Post-Op Deliryum!)',
      content:
        'Ameliyat öncesi tüm eski güçsüzlük, duyu kaybı ve konuşma bozuklukları (özellikle rejyonal blok öncesi!) yazılı belgelenir. Midazolam, antikolinerjikler (Skopolamin/Atropin) ve ağır opioid sedasyonu hem iyileşmiş eski inme defisitini geçici geri getirebilir ("Re-Emergence" — Lazar fenomeni!) hem de ağır post-op deliryum yaratarak gerçek akut inme tanısını maskeler!',
    },
    {
      number: 6,
      title: 'PFO’da Sıfır Hava Kabarcığı · Post-Op Yeni Defisitte 10 Dakikada “Code Stroke” → Mekanik Trombektomi!',
      content:
        'Kriptojenik inme + PFO hastasında tüm IV hatlardan hava titizlikle çıkarılır (hava filtresi!) ve paradoksal emboli riski nedeniyle oturur pozisyon/aşırı PEEP’ten kaçınılır. Uyanmada yeni fokal defisit görülürse önce 60 sn’de hipoglisemi/NMB/re-emergence dışlanıp acil kontrastsız Beyin BT + BT Anjiyo çektirilir: kanama yoksa yakın cerrahi hastada IV tPA kontrendike olduğundan hedef ACİL MEKANİK TROMBEKTOMİ; kanama (İKH) varsa derhal SKB 130–140 + antikoagülan antidotu + acil Nöroşirürji!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — İskemik İnme Öyküsü',
      direction: 'up',
      target: 'MAP ≥ uyanık bazalin %90–110’u (genellikle ≥ 75–85 mmHg; < 70 mmHg KESİN ÖNLE!)',
      rationale: 'Sağa kaymış serebral otoregülasyon ve stenotik kollateraller nedeniyle hipotansiyon doğrudan watershed infarkt tetikler.',
    },
    {
      parameter: 'Kan Basıncı — Hemorajik İnme (İKH) / CAA Öyküsü',
      direction: 'down',
      target: 'SKB 115–140 mmHg (Ani SKB > 150–160 piklerini laringoskopi/ekstübasyonda KESİN SİL!)',
      rationale: 'Kırılgan hipertansif/amiloid beyin damarlarında ani hipertansif pik ölümcül intraserebral yeniden kanamaya yol açar.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–42 mmHg',
      rationale: 'Hipokapni serebral vazokonstriksiyonla iskemiyi; ağır hiperkapni ise hem intraserebral steal’i hem KİBAS’ı artırır.',
    },
    {
      parameter: 'Kan Şekeri & Çekirdek Sıcaklık',
      direction: 'stable',
      target: 'Glikoz 110–180 mg/dL · Çekirdek ısı 36,0–37,0 °C (ateş > 37,5 °C ✕)',
      rationale: 'Hiperglisemi ve hipertermi iskemik ve hemorajik beyin dokusunda sekonder nöronal hasarı dramatik artırır.',
    },
    {
      parameter: 'Oksijenasyon & Hemoglobin',
      direction: 'up',
      target: 'SpO₂ ≥ %95 · Hb ≥ 8–9 g/dL',
      rationale: 'Hipoksemi ve ağır anemi hem serebral oksijen sunumunu bozar hem de iyileşmiş eski inme defisitinin geri dönmesini (re-emergence) tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Hemipleji / Hemiparezi / Üst Motor Nöron Hasarında (Özellikle 3 Gün–6 Ay!)',
        detail: 'Ekstrasellüler nikotinik ACh reseptör artışı nedeniyle ani masif potasyum salınımı ve refrakter hiperkalemik kardiyak arrest yapar.',
        alternative: 'Rokuronyum (RSI’de 1,2 mg/kg) + Sugammadeks hazır!',
      },
      {
        agent: 'Midazolam / Uzun Etkili Benzodiazepinler & Santral Antikolinerjikler (Skopolamin, Prometazin)',
        detail: 'Geçirilmiş inme hastasında iyileşmiş eski nörolojik defisitin geçici geri dönmesine ("Re-Emergence") ve şiddetli post-op deliryuma yol açarak akut inme tanısını maskeler.',
        alternative: 'Premedikasyonsuz yaklaşım veya gerekirse minimal kısa etkili Remifentanil/Fentanil; deliryum korumalı hızlı derlenme',
      },
      {
        agent: 'Cerrahi Günü Yeni Başlanan Beta-Bloker (POISE-1) & Kontrollü Hipotansiyon (İskemik İnmede!)',
        detail: 'POISE-1 çalışmasında cerrahi günü yeni başlanan yüksek doz Metoprolol perioperatif inme riskini 2 kat artırmıştır; kontrollü hipotansiyon ise watershed infarkt yapar.',
        alternative: 'Kronik β-blokerleri devam et (yeni başlama ✕); MAP’ı bazal düzeyde Fenilefrin/Noradrenalinle koru',
      },
      {
        agent: 'Ketamin, Yüksek Doz Efedrin & Kontrolsüz Antikoagülan/NSAİİ (Hemorajik İnme / CAA Öyküsünde!)',
        detail: 'Ani SKB/KİBAS artışı veya trombosit/koagülasyon bozukluğu lober CAA veya yakın İKH yatağında fatal yeniden kanama tetikler.',
        alternative: 'Yavaş titre Propofol/Etomidat + Fentanil/Remifentanil + Esmolol/Nikardipin; analjezide Parasetamol + rejyonal blok',
      },
      {
        agent: 'Baklofen (Oral veya İntratekal Pompa) & Kronik Antikonvülzanların Ani Kesilmesi',
        detail: 'Baklofen çekilmesi 12–72 saatte ölümcül ateş, rijidite, rabdomiyoliz ve nöbet krizi (MH/NMS taklitçisi!); antikonvülzan kesilmesi ise status epileptikus yapar.',
        alternative: 'Ameliyat sabahı eksiksiz devam; oral alınamıyorsa IV Levetirasetam/Valproat köprüsü ve pompa pil/kateter kontrolü',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Paretik Kolda Direnç & Fenitoin/Karbamazepin Etkileşimi!)',
        detail: 'Paretik kolda ACh reseptör artışı nedeniyle yalancı erken TOF derlenmesi görülür; ayrıca kronik Fenitoin/Karbamazepin CYP450 indüksiyonuyla NMB’nin etki süresini kısaltır.',
        alternative: 'TOF’u DAİMA SAĞLAM EKSTREMİTEDEN ölç + Sugammadeks ile kantitatif TOFR ≥ 0,95 doğrula!',
      },
      {
        agent: 'Rejyonal / Nöroaksiyel Blok (Eski Nörolojik Defisit + Antitrombotikler + Afazi)',
        detail: 'Pre-op eski defisit belgelenmezse post-op blok hasarı sanılabilir (medikolegal!); kardiyoembolik DOAK/Warfarin/Klopidogrel ASRA engeli oluşturabilir; ağır afazide kooperasyon zor olabilir.',
        alternative: 'Bazal defisiti yazılı belgele, ASRA sürelerini doğrula, koopere hastada hafif/minimal sedasyonlu periferik veya dikkatli nöroaksiyel blok uygula',
      },
      {
        agent: 'Yüksek Doz Opioidler',
        detail: 'Uyanmada nörolojik değerlendirmeyi geciktirir, sessiz aspirasyonu artırır ve eski inme defisitinin geri dönmesini (re-emergence) tetikleyebilir.',
        alternative: 'Kısa etkili Remifentanil/Fentanil + Parasetamol + uygun USG periferik bloklar',
      },
    ],
    preferred: [
      {
        agent: 'Kısa Etkili Anestezikler (Sevofluran / Propofol TIVA + Remifentanil) + Rokuronyum / Sugammadeks',
        detail: 'Ekstübasyon dakikasında berrak nörolojik muayene (erken post-op inme taraması!) ve Süksinilkolin riski olmadan hızlı RSI sağlar.',
      },
      {
        agent: 'Fenilefrin / Noradrenalin (İskemik İnmede MAP Koruması) · Esmolol / Nikardipin (İKH/CAA’da SKB Koruması)',
        detail: 'İnme alt tipine göre serebral perfüzyonu bozmadan hedef tansiyon penceresini saniyeler içinde korur.',
      },
      {
        agent: 'Mekanik VTE Profilaksisi (Aralıklı Pnömatik Kompresyon — Özellikle Hemorajik İnme / İKH’de!)',
        detail: 'İmmobil paretik hastada DVT/PE riski çok yüksektir; İKH’de farmakolojik antikoagülasyon ertelenirken IPC ilk andan itibaren güvenlidir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Statinler & Aspirin (İskemik İnme Sekonder Koruması)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Statin kesin devam; Aspirin kapalı alan (intrakraniyal/spinal kanal) cerrahisi dışında genellikle devam',
        rationale: 'Statin nörokoruyucu ve plak stabilize edicidir; Aspirin’in kesilmesi rebound trombotik inme riskini artırır.',
      },
      {
        drugClass: 'Antikoagülanlar (Kardiyoembolik İnmede DOAK / Warfarin) & P2Y₁₂ (Klopidogrel)',
        action: 'individualize',
        actionLabel: 'CHA₂DS₂-VASc, ZAMANLAMA & ASRA’YA GÖRE (BRIDGE)',
        timing: 'DOAK 24–72 sa (eGFR + kanama riski), Warfarin 5 gün, Klopidogrel 5 gün önce kesilir; < 3 ay inme / mekanik kapak / çok yüksek CHA₂DS₂-VASc’ta köprüleme değerlendirilir',
        rationale: 'Perioperatif inmelerin yarısından fazlası post-op dönemde antikoagülan kesikliği sırasında gelişir — hemostaz sağlanınca hızla geri başlanır.',
      },
      {
        drugClass: 'Antikonvülzanlar (Levetirasetam, Valproat, Fenitoin) & Antispastikler (Baklofen, Tizanidin)',
        action: 'continue',
        actionLabel: 'KESİNTİSİZ DEVAM (BAKLOFEN ÇEKİLMESİ ÖLÜMCÜL!)',
        timing: 'Ameliyat sabahı az suyla devam; oral alınamayacaksa IV antikonvülzan köprüsü + intratekal Baklofen pompası kontrolü',
        rationale: 'Post-stroke nöbet ve hayatı tehdit eden Baklofen çekilme sendromunu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Erken Subakut İskemik İnme (< 3 Ay) — Herhangi Bir Elektif Non-Nörolojik Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (İdeal ≥ 6–9 Ay · Zaman-Duyarlı ≥ 3 Ay!)',
      detail: 'İlk 3 ayda tekrarlayıcı inme ve MACE riski > 14 kat yüksektir; yalnızca acil hayat kurtarıcı cerrahi nöroloji konseyiyle yapılır.',
    },
    {
      condition: 'Yakın Hemorajik İnme / İntraserebral Hemoraji (< 3–6 Ay) veya Kliplenmemiş Semptomatik Anevrizma/AVM',
      decision: 'defer',
      decisionLabel: 'ERTELE (≥ 3–6 Ay & Nöroşirürji / Nöroloji Onayı)',
      detail: 'Aktif hematom rezolüsyonu ve yeniden kanama penceresinde elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Yeni Başlayan / Değişen Nörolojik Semptomlar (TİA, İlerleyici Güçsüzlük, Kontrolsüz Post-Stroke Nöbet)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Acil Nöroloji & Beyin Görüntülemesi',
      detail: 'Stabil olmayan nörolojik tabloda elektif anestezi verilmez.',
    },
    {
      condition: 'Stabil Kronik İnme (> 6–9 Ay İskemik · > 6 Ay İKH) — Bazal Defisit Sabit & İlaçlar Optimize',
      decision: 'proceed',
      decisionLabel: 'ÖNLEMLERLE DEVAM (Tipine Göre KB · Sağlam TOF · Disfaji RSI · Bazal Kayıt)',
      detail: 'İnme tipine uygun tansiyon penceresi, antitrombotik/VTE planı ve hızlı uyanma protokolüyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İnmenin tipi (iskemik [kardiyoembolik / karotis / laküner / PFO] vs hemorajik [hipertansif İKH / CAA / SAK]), tam tarihi, yapılan tedaviler (tPA, trombektomi, hemikraniektomi, PFO cihazı) epikrizden netleştirilir.',
        'Detaylı bazal nörolojik muayene (bilinç, afazi/konuşma, pupiller, yüz asimetrisi, 4 ekstremite kas gücü [0–5/5], spastisite/kontraktür, yutma/öksürük/disfaji!) yazılı belgelenir.',
        'Antitrombotikler, antikonvülzanlar, oral/intratekal Baklofen pompası (son dolum tarihi/pil!) ve eşlik eden AF / KAH / HT / DM kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin BT / MR raporu (eski infarkt/kanama bölgesi, CAA mikrosızıntıları, rezidüel hidrosefali/şant?), kardiyoembolik şüphesinde 12-derivasyon EKG (AF/KAH) ve TTE (LVEF, PFO, kapak).',
        'Laboratuvar: Elektrolitler (bazal K⁺ ve hiponatremi — hiponatremi re-emergence ve nöbet tetikler!), açlık glikoz/HbA1c, tam kan sayımı, INR/aPTT/böbrek fonksiyonu (DOAK/Warfarin) ve gerekiyorsa antikonvülzan serum düzeyi.',
      ],
      optimizationAndConsults: [
        '< 6–9 ay iskemik inme, < 6 ay İKH/CAA, intratekal Baklofen pompası veya karmaşık antikoagülan köprüleme gereksiniminde Nöroloji (ve gerekirse Kardiyoloji/Nöroşirürji) konsültasyonu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Koopere hastada uygun ekstremite cerrahisinde periferik sinir bloğu (minimum sedasyonla uyanık nörolojik izlem + post-op deliryum azalması!) mükemmel bir seçenektir.',
        'Ağır afazi/kooperasyon eksikliği, disfaji veya majör cerrahide kısa etkili ajanlarla dengeli genel anestezi (hızlı uyanma + anında nörolojik muayene!) tercih edilir.',
      ],
      monitoringAndAccess: [
        'İskemik inme öykülü majör cerrahide, yakın inmede veya İKH/CAA’da (SKB pikini saniyede yakalamak için!) indüksiyon öncesi invaziv arter hattı; paretik koldan IV/arter takmaktan kaçınılır (tromboflebit, ödem, doku kırılganlığı!).',
        'TOF monitörü DAİMA SAĞLAM TARAFA takılır! 5-derivasyon EKG, çekirdek ısı monitörizasyonu ve yüksek riskli/oturur pozisyonda NIRS.',
        'PFO ilişkili kriptojenik inme öyküsünde tüm IV hatlara hava filtresi takılır ve enjektör/serum değişiminde sıfır hava kabarcığı kuralı uygulanır!',
      ],
      airwayManagement: [
        'Disfaji, bulber tutulum veya aspirasyon öyküsü varsa Rokuronyum (1,2 mg/kg) ile Hızlı Seri İndüksiyon (RSI) — Süksinilkolin KESİNLİKLE YASAK! Video laringoskop ile nazik, hipertansif piksiz (İKH!) ve hipotansiyonsuz (iskemik!) entübasyon.',
      ],
      inductionAndMaintenance: [
        'İskemik İnme: İndüksiyon hipotansiyonunu önlemek için hazır Fenilefrin/Noradrenalin; yavaş titre Propofol/Etomidat + Fentanil/Remifentanil + Rokuronyum.',
        'Hemorajik İnme (İKH / CAA): Laringoskopi SKB pikini silmek için yeterli Remifentanil/Fentanil + IV Lidokain + hazır Esmolol/Nikardipin; Ketamin’den kaçın!',
        'Midazolam ve antikolinerjiklerden (re-emergence + deliryum!) kaçın; idamede kısa etkili Sevofluran veya Propofol TIVA + Remifentanil.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni (PaCO₂ 35–42 mmHg), SpO₂ ≥ %95, normotermi (36–37 °C), glikoz 110–180 mg/dL ve izotonik dengeli sıvılar (hipotonik sıvı beyin ödemini ve hiponatremiyi artırır — %5 Dekstroz/hipotonik ✕!).',
        'Pozisyonlama: Spastik/paretik omuz asla çekilmez veya > 90° abdukte edilmez; kontraktürlü eklemler zorlanmadan yumuşak jel pedlerle desteklenir, bası noktaları ekstra korunur.',
      ],
      emergenceAndExtubation: [
        'Sağlam koldan kantitatif TOFR ≥ 0,95 (Sugammadeks) doğrulanarak tam uyanık ve hava yolu refleksleri tam geri dönmüşken ekstübe edilir (sessiz aspirasyon koruması!).',
        'Ekstübasyonun hemen ardından ameliyathanede hızlı temel nörolojik muayene yapılıp pre-op bazalle karşılaştırılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24–48 saatte (ve özellikle antikoagülan kesikliği olan post-op 2.–7. günlerde!) düzenli nörolojik muayene, post-op deliryum taraması (CAM-ICU) ve yüksek kardiyovasküler riskli inme hastasında 24/48 sa hs-cTn (MINS) takibi.',
        'Disfajili inme hastasında post-op yatak başı yutma değerlendirmesi yapılmadan oral su/gıda başlatılmaz; baş 30° yükseltilmiş tutulur.',
      ],
      analgesiaStrategy: [
        'Afazik veya kognitif bozukluklu hastada standart 0–10 VAS yetersizdir → davranışsal/yüz ifadesi ağrı skalaları (PAINAD / CPOT) kullanılır.',
        'Multimodal opioid-sparing analjezi (Parasetamol + periferik sinir blokları); ağır opioid/benzodiazepin sedasyonundan (deliryum + re-emergence + aspirasyon!) ve İKH/CAA’da NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antikonvülzanlar ve Baklofen kesintisiz devam eder; Aspirin/Statin ve (iskemik inmede) antikoagülanlar cerrahi hemostaz sağlanır sağlanmaz en erken dönemde yeniden başlatılır. Hemorajik inmede (İKH/CAA) erken IPC mekanik VTE profilaksisi uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'stroke-re-emergence-vs-new-stroke',
      title: 'PACU’da Kritik Ayrım: “Eski Defisitin Geri Dönmesi (Re-Emergence)” vs Yeni Akut İnme',
      badge: 'Nöroanestezi İncisi',
      tone: 'indigo',
      items: [
        'Re-Emergence (Lazar / Thal Fenomeni) İpuçları: Defisit tam olarak ESKİ inme tarafında ve eski paternindedir; yakın zamanda Midazolam, Fentanil, Propofol veya hiponatremi/hipoksi maruziyeti vardır; dakikalar–saatler içinde anestezi/sedasyon temizlendikçe (veya kontrollü Flumazenil/Nalokson testiyle) hızla geriler!',
        'Altın Güvenlik Kuralı: Asla yalnızca "eski defisittir, geçer" varsayımıyla bekleme! 15–30 dakika içinde belirgin düzelme yoksa veya defisit YENİ bir alanda/şiddetteyse (yeni afazi, bakış deviasyonu, yeni taraf güçsüzlüğü) saniye kaybetmeden "Code Stroke" + Acil Beyin BT / BT Anjiyo (ve gerekirse Difüzyon MR) başlat!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Çift Nörolojik Acil: (A) Akut İskemik İnme (“Code Stroke”) vs (B) İntraserebral Yeniden Kanama / KİBAS',
    subtitle: 'İlk 10 Dakikada Ayrım, Acil BT/BT-Anjiyo ve Cerrahi Hastada Mekanik Trombektomi / Antidot Kurtarma',
    triggers: [
      'İntraoperatif hipotansiyon, antikoagülan kesikliği, yeni AF veya PFO paradoksal embolisi (Akut İskemik İnme)',
      'Hemorajik inme / CAA hastasında ekstübasyon hipertansif piki veya antikoagülan/koagülopati (Yeniden Kanama / İKH)',
    ],
    recognition: [
      'Uyanmada gecikmiş derlenme, yeni/ilerleyici hemiparezi, afazi, bakış deviasyonu → İskemik İnme veya İKH!',
      'Ani derinleşen koma, anizokori (tek taraflı dilate fiks pupil), Cushing triadı (hipertansiyon + bradikardi + düzensiz solunum) → Akut İKH / Herniasyon (KİBAS)!',
    ],
    immediateSteps: [
      '1. İLK 60 SANİYE — HIZLI TAKLİTÇİLERİ DIŞLA: Hava yolu/O₂ (SpO₂ ≥ %95), parmak ucu glikoz (hipoglisemi!), AKG (Na⁺, PaCO₂), sağlam kolda TOF/Sugammadeks ve Midazolam/opioid verildiyse re-emergence kontrolü yap; aynı dakikada “CODE STROKE” ve ACİL KONTRASTSIZ BEYİN BT + BT ANJİYOGRAFİ aktive et!',
      '2. BT’DE KANAMA YOK → AKUT İSKEMİK İNME: Tansiyonu SAKIN düşürme (MAP ≥ bazal / %10 üstü koru)! Yakın majör cerrahi sistemik IV tPA için genellikle kontrendike olduğundan BT Anjiyoda büyük damar tıkanıklığı (LVO) varsa derhal Girişimsel Nöroradyoloji ile ACİL MEKANİK TROMBEKTOMİ (24 saate dek pencere!) yap!',
      '3. BT’DE KANAMA VAR → AKUT İKH / KİBAS KURTARMA: Baş 30° nötr (venöz drenaj!), entübe et (PaCO₂ 32–35 mmHg kısa köprü), IV Nikardipin / Esmolol ile SKB’yi hızla 130–140 mmHg’ye çek, antikoagülan varsa DERHAL tersine çevir (4F-PCC + K vit / İdarusizumab / Protamin), herniasyon bulgusu varsa IV %3 Hipertonik Salin (veya Mannitol 0,5–1 g/kg) ver ve ACİL NÖROŞİRÜRJİ çağır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'Acil Resüsitasyon & Hava Yolu / Nörolojik Destek Protokolünü Aç',
  },
  quickChecklist: [
    'İnmenin tipi (İskemik [kardiyoembolik/laküner/karotis/PFO] vs Hemorajik [İKH/CAA]) ve tam tarihi doğrulandı (İskemik < 3 ay mutlak ertele, ideal ≥ 6–9 ay; İKH < 3–6 ay ertele!)',
    'Pre-op bazal nörolojik muayene (4 ekstremite kas gücü, konuşma, disfaji, spastisite) yazılı belgelendi',
    'Tipine göre tansiyon hedefi belirlendi: İskemik’te MAP ≥ bazal (%90–110) · Hemorajik/CAA’da SKB 115–140 (pik ✕!)',
    'Hemiplejide Süksinilkolin dışlandı (Rokuronyum + Sugammadeks), TOF monitörü SAĞLAM kola planlandı, disfajide RSI hazırlandı',
    'Baklofen (oral/intratekal pompa!), antikonvülzanlar ve Statin/Aspirin devam etti; Midazolam/antikolinerjikler (re-emergence + deliryum!) dışlandı',
    'PFO varsa IV hatlarda sıfır hava kabarcığı, paretik omuz pozisyon koruması, hızlı uyanma sonrası nörolojik muayene ve “Code Stroke” / Trombektomi yolu hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Karotis Arter Hastalığı (Asemptomatik/Semptomatik Stenoz, CEA/CAS & Beach-Chair)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Atriyal Fibrilasyon (Kardiyoembolik İnme, CHA₂DS₂-VASc & BRIDGE)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Aritmi',
    },
    {
      label: 'Hipertansiyon (Serebral Otoregülasyon & POISE-1 İnme Riski)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Aort Diseksiyonu (Akut Serebral Malperfüzyon & İnme Taklitçisi)',
      href: '#arac=comorbidities&sub=aortic-dissection',
      badge: 'Aort',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (INTERACT3, ATACH-2, PATCH & CAA)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA · DOAK / Warfarin / P2Y₁₂)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Pre-Op',
    },
    {
      label: 'Rokuronyum Protokolü (Hemiplejide Süksinilkolin Yerine Güvenli RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Sağlam Kolda TOFR ≥ 0,95 & Disfaji Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Hemorajik İnme / İKH SKB 130–140 Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (İskemik İnmede MAP ≥ Bazal Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (Kardiyoembolik İnme & İKH 4F-PCC Tersine Çevirme)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Benesch C, Glance LG, Derdeyn CP, et al. Perioperative Neurological Evaluation and Management to Lower the Risk of Acute Stroke in Patients Undergoing Noncardiac, Nonneurological Surgery: AHA/ASA Scientific Statement. Circulation. 2021;143(19):e923-e946.',
      type: 'guideline',
      note: 'İskemik inme sonrası ≥ 6–9 ay erteleme, POISE-1 β-bloker uyarısı, intraoperatif MAP/CO₂/glisemi hedefleri ve post-op mekanik trombektomi algoritması.',
    },
    {
      citation:
        'Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage: A Guideline From the AHA/ASA. Stroke. 2022;53(7):e282-e361.',
      type: 'guideline',
      note: 'Hemorajik inme (İKH) ve Serebral Amiloid Anjiyopati (CAA) yönetimi, SKB 130–140 hedefi, acil antikoagülan tersine çevirme (4F-PCC/İdarusizumab) ve mekanik VTE profilaksisi.',
    },
    {
      citation:
        'Jørgensen ME, Torp-Pedersen C, Gislason GH, et al. Time elapsed after ischemic stroke and risk of adverse cardiovascular events and mortality following elective noncardiac surgery. JAMA. 2014;312(3):269-277.',
      type: 'trial',
      note: 'n=481.183: İnme sonrası < 3 ayda elektif cerrahide MACE/tekrarlayıcı inme riskinin > 14 kat arttığı ve 9 ayda stabilize olduğu kanıtı.',
    },
    {
      citation:
        'Lazar RM, Fitzsimmons BF, Marshall RS, et al. Reemergence of stroke deficits with midazolam challenge. Stroke. 2002;33(1):283-285 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Cerebrovascular Disease.',
      type: 'textbook',
      note: 'Midazolam/sedatiflerle eski inme defisitinin geri dönmesi (re-emergence), hemiplejide Süksinilkolin hiperkalemisi, paretik kolda NMB direnci (sağlam TOF) ve Baklofen çekilmesi.',
    },
  ],
};
