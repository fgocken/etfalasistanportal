import { ComorbidityDefinition } from '../../types/comorbidities';

export const renovascularHypertension: ComorbidityDefinition = {
  id: 'renovascular-hypertension',
  name: 'Renovasküler Hipertansiyon — RAS, FMD & Pickering Sendromu (Flash Akciğer Ödemi, Bilateral ACEi ABH & Hemodinamik Kırılganlık)',
  englishName: 'Renovascular Hypertension (Renal Artery Stenosis & FMD)',
  shortCode: 'Renovasküler HT · RAS / FMD',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Renovascular Hypertension',
    'Renovasküler Hipertansiyon',
    'Renal Hypertension',
    'Renal Hipertansiyon',
    'Renal Arter Stenozu',
    'Renal Artery Stenosis',
    'RAS',
    'Pickering Sendromu',
    'Pickering Syndrome',
    'Flash Akciğer Ödemi',
    'Flash Pulmonary Edema',
    'Fibromüsküler Displazi',
    'Fibromuscular Dysplasia',
    'FMD',
  ],
  tags: [
    {
      label: 'Pickering Sendromu (Bilateral RAS): Korunmuş EF’de Ani “Flash” Akciğer Ödemi — Sıvı Yükleme & SKB Piki ✕!',
      tone: 'rose',
    },
    {
      label: 'Bilateral RAS’ta ACEi / ARB Tuzağı: Efferent Dilatasyonla Ani Fonksiyonel ABH (SCr > %30 Artış Alarmı!)',
      tone: 'amber',
    },
    {
      label: 'Daralmış Plazma Hacmi + Yüksek Renin: İndüksiyonda Ani Şok · Entübasyonda > 220 mmHg Kriz (Arteriyel Hat!)',
      tone: 'indigo',
    },
    {
      label: '2 Fenotip: Yaşlı Aterosklerotik RAS (Yaygın KAH/PAD) vs Genç Kadın FMD (Serebral Anevrizma & Diseksiyon!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'AHA / ESC Renovascular HT · ASTRAL / CORAL · First International FMD Consensus · Stoelting’s 8e',
  summary:
    'Renal arter darlığına bağlı intrarenal hipoperfüzyonun renin-anjiyotensin-aldosteron sistemini (RAAS) aşırı aktive etmesiyle gelişen renovasküler hipertansiyon; yaşlılarda aterosklerotik renal arter stenozu (%90, yaygın KAH/PAD ve bilateral tutulumda Pickering “flash” akciğer ödemi!) ve genç/orta yaşlı kadınlarda fibromüsküler displazi (%10, eşlik eden serebral/karotis anevrizma ve diseksiyon riski!) olmak üzere iki ana fenotipte görülür. Anestezi güvenliği; daralmış intravasküler hacim ile aşırı sempatik-RAAS tonusu arasındaki iki uçlu hemodinamik oynaklığı (indüksiyon şoku vs laringoskopi krizi) invaziv arter izlemiyle yönetmeye, bilateral RAS’ta ACEi/ARB kaynaklı ABH ve ani pulmoner ödemden korunmaya ve FMD’de serebral vasküler anevrizma hassasiyetiyle KB piklerini önlemeye dayanır.',
  redFlagBanner: {
    title: 'Renovasküler Hipertansiyonda (RAS / FMD) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Pickering Sendromu (tekrarlayan “flash” akciğer ödemi): Bilateral renal arter stenozu veya soliter çalışan böbrekte RAS varlığında basınç natriürezi bozulduğundan korunmuş sol ventrikül sistolik fonksiyonuna rağmen ani art yük sıçraması veya mütevazı bir sıvı yüklemesi dakikalar içinde şiddetli akut akciğer ödemi tetikler — SKB piklerinden ve gereksiz kristaloid yüklemesinden KESİNLİKLE kaçın! 2) Bilateral RAS’ta ACEi/ARB ve derin hipotansiyon ABH tuzağı: Kritik darlığın ötesinde glomerüler filtrasyon yüksek anjiyotensin II aracılı efferent arteriyol vazokonstriksiyonuna bağımlıdır — ACEi/ARB başlanması (> %30 kreatinin artışı!) veya intraoperatif daralmış otoregülasyon eşiğinin altına inen hipotansiyon (OAB < 70–80 mmHg!) saatler içinde akut oligürik ABH yapar! 3) İki uçlu hemodinamik salınım (indüksiyon şoku vs entübasyon krizi): Kronik vazokonstriksiyon nedeniyle bu hastaların intravasküler plazma hacmi daralmıştır (hipovolemik vazokonstriksiyon + sekonder hiperaldosteronizme bağlı hipokalemi!); indüksiyonda sempatik tonus kırılınca ani derin hipotansiyon, laringoskopi/cerrahi uyarıda ise > 200–220 mmHg hipertansif kriz görülür — orta-majör cerrahide indüksiyon öncesi invaziv arteriyel kateter esastır! 4) Aterosklerotik RAS (%90) vs Fibromüsküler Displazi — FMD (%10): Yaşlı aterosklerotik RAS yaygın polivasküler hastalığın (sessiz KAH, karotis darlığı, aort/PAD, ateroemboli!) göstergesidir; genç/orta yaşlı kadınlarda görülen FMD’de ise intrakraniyal anevrizma (%10–15) ve spontan karotis/koroner arter diseksiyonu (SCAD!) riski bulunduğundan SKB pikleri nöroanestezi hassasiyetiyle bastırılmalıdır. 5) Renal revaskülarizasyon / stentleme ve aort klempleme sonrası ani hipotansiyon: Renal arter stenozu anjiyoplasti/stent veya cerrahiyle açıldığında aşırı yüksek renin salınımı aniden düşer ve saatler içinde belirgin post-revaskülarizasyon hipotansiyonu gelişebilir — antihipertansifler körlemesine değil titre edilerek yönetilir.',
  },
  cockpitHighlights: [
    {
      label: 'Pickering Sendromu',
      value: 'Ani “Flash” Akciğer Ödemi',
      detail: 'Bilateral RAS → korunmuş EF’de bile art yük piki veya sıvı yüküyle dakikalar içinde fulminan ödem!',
      tone: 'rose',
    },
    {
      label: 'Bilateral RAS & ACEi / OAB',
      value: 'OAB ≥ 75–85 · ACEi ABH!',
      detail: 'Darlık ötesi GFR yüksek basınca bağımlıdır! Hipotansiyon & bilateral ACEi/ARB akut ABH tetikler!',
      tone: 'amber',
    },
    {
      label: 'İki Uçlu Hemodinami',
      value: 'İndüksiyon Şoku ↔ KB > 220',
      detail: 'Daralmış plazma volümü + yüksek RAAS + ↓K⁺! İndüksiyon öncesi arteriyel hat + titre Esmolol/Nikardipin!',
      tone: 'indigo',
    },
    {
      label: 'Ateroskleroz vs FMD',
      value: 'Sessiz KAH vs Beyin Anevrizma',
      detail: 'Yaşlı RAS’ta KAH/karotis/kolesterol embolisi; genç FMD’de beyin anevrizması & SCAD diseksiyonu tara!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Goldblatt Fizyolojisi (Tek Taraflı vs Bilateral RAS): Tek taraflı darlıkta iskemik böbrek aşırı renin salgılar (anjiyotensin II vazokonstriksiyonu + sekonder hiperaldosteronizme bağlı hipokalemi!), sağlam karşı böbrek ise yüksek kan basıncıyla sodyum/su atmaya çalışarak (basınç natriürezi) intravasküler hacmi daraltır. Bilateral RAS veya tek böbrekte RAS olduğunda ise basınç natriürezi yapacak sağlam böbrek olmadığından şiddetli sodyum/su retansiyonu ve ani “flash” akciğer ödemi (Pickering sendromu) gelişir.',
    'Efferent Arteriyol Bağımlılığı & Otoregülasyon Kayması: Kritik darlığın (> %70–80) distalindeki böbrek düşük perfüzyon basıncına rağmen GFR’yi korumak için anjiyotensin II ile efferent arteriyolü kasar. Bu nedenle bilateral RAS’ta ACEi/ARB verilmesi efferent direnci açarak GFR’yi aniden çökertir; ayrıca uzun süreli ağır hipertansiyon serebral ve renal otoregülasyon eğrisini sağa kaydırdığından “normal” görünen 60–65 mmHg OAB bile bu hastalarda renal ve serebral iskemi yaratır.',
    'Aterosklerotik RAS (%90) — Polivasküler Yük: Genellikle > 55 yaş, sigara içen, diyabetik/hiperlipidemik hastalarda renal arter ostiumunda gelişir; hastaların büyük çoğunluğunda sessiz veya aşikar koroner arter hastalığı (KAH), karotis stenozu, aort anevrizması/PAD ve ileri diyastolik disfonksiyon (LVH) bulunur. Kateterizasyon veya aort klemplemesi sonrası kolesterol kristal embolizasyonu (mor ayak parmakları, eozinofili, subakut ABH!) gelişebilir.',
    'Fibromüsküler Displazi — FMD (%10): Klasik olarak 20–55 yaş arası kadınlarda distal renal arterde “tespih tanesi” (medial fibroplazi) görünümü yapar. FMD sistemik bir arteriyopatidir — hastaların > %50’sinde ekstrarenal damar tutulumu (karotis/vertebral FMD, intrakraniyal anevrizma [%10–15], spontan koroner arter diseksiyonu [SCAD!]) vardır ve boyun manipülasyonu/SKB piki diseksiyon veya SAK riskini artırır.',
  ],
  severityClassification: {
    title: 'Renovasküler Hipertansiyon (RAS / FMD) Klinik Profilleri ve Perioperatif Karar',
    rows: [
      {
        stage: 'Profil 1 — Kontrollü Tek Taraflı RAS (eGFR Stabil · Akciğer Ödemi Öyküsü Yok)',
        criteria:
          'Antihipertansiflerle KB < 150–160/90–95, stabil kreatinin, sekonder hipokalemi düzeltilmiş, aktif iskemi yok.',
        anestheticImplication:
          'İLERLENEBİLİR (GENİŞ OAB KORUMASI & KB PİKİ ÖNLEME). OAB’yi bazalin %15–20 içinde tut (≥ 70–75), NSAİİ/HES ✕, K⁺ kontrol et.',
      },
      {
        stage: 'Profil 2 — Bilateral RAS / Pickering Sendromu (Flash Akciğer Ödemi & İlerleyici ABH)',
        criteria:
          'Dirençli HT (≥ 3 ilaç), tekrarlayan ani akciğer ödemi, ACEi sonrası SCr > %30 artış öyküsü, belirgin LVH/diyastolik disfonksiyon.',
        anestheticImplication:
          'YÜKSEK RİSK — İNDÜKSİYON ÖNCESİ ARTERİYEL HAT & SIKI SIVI/ART YÜK KONTROLÜ! IV Nitrogliserin/Nikardipin + Esmolol hazır; aşırı sıvı ✕; hipotansiyon (ABH!) ✕!',
      },
      {
        stage: 'Profil 3 — Fibromüsküler Displazi (FMD — Genç/Orta Yaş Kadın)',
        criteria:
          'FMD tanısı ± baş ağrısı, pulsatil tinnitus, karotis üfürümü, bilinen serebral anevrizma veya SCAD öyküsü.',
        anestheticImplication:
          'NÖROVASKÜLER KORUMA PROTOKOLÜ! Laringoskopi/ekstübasyon SKB pikini sıkı bastır (Esmolol/Remifentanil), aşırı boyun hiperekstansiyonundan kaçın (karotis/vertebral diseksiyon!).',
      },
      {
        stage: 'Profil 4 — Renal Arter Stentleme / Cerrahi Revaskülarizasyon / Suprarenal Aort Cerrahisi',
        criteria:
          'Endovasküler anjiyoplasti/stent veya açık aortorenal bypass/endarterektomi planlanan hasta.',
        anestheticImplication:
          'REVASKÜLARİZASYON PROTOKOLÜ! İntraop hedef OAB ≥ 75–85, heparin/ACT yönetimi, kontrastı sınırla; stenoz açılınca ani post-op hipotansiyon (renin düşüşü!) açısından HDU/YBÜ izlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İki Uçlu Hemodinamiyi İnvaziv Arter Hattıyla Yönet: Ne > 180 mmHg Kriz, Ne < 70 mmHg Hipoperfüzyon!',
      content:
        'Renovasküler HT hastasında bazal otoregülasyon sağa kaymıştır ve damar yatağı daralmış hacimle aşırı kasılıdır. Orta-majör cerrahide indüksiyon öncesi invaziv arteriyel kateter yerleştir; indüksiyonu küçük titre dozlarla (Etomidat veya yavaş Propofol + Remifentanil/Fentanil) yaparak ani şoku önle, laringoskopi ve ekstübasyonda ise IV Nikardipin/Esmolol/Nitrogliserin ile SKB pikini (< 160–170 mmHg) bastır. İntraoperatif OAB’yi bazalin %15–20 içinde (çoğunlukla ≥ 70–80 mmHg) sürdür.',
    },
    {
      number: 2,
      title: 'Pickering Sendromunda (Bilateral RAS) “Flash” Akciğer Ödemine Karşı Art Yük ve Sıvı Disiplini Uygula',
      content:
        'Bilateral RAS hastalarında sol ventrikül diyastolik kompliyansı serttir (LVH) ve böbrekler fazla tuzu hızla atamaz — kısa süreli bir hipertansif sıçrama veya 1–1,5 L hızlı kristaloid bolusu dakikalar içinde pembe köpüklü fulminan akciğer ödemi başlatabilir! Hedefe yönelik kısıtlı dengeli sıvı ver, art yükü (SKB) sıkı kontrol et ve akut dispne/desatürasyon gelişirse 1. basamak tedavi olarak IV Nitrogliserin (vazodilatasyon) + PEEP/NIV + IV Furosemid uygula.',
    },
    {
      number: 3,
      title: 'Sekonder Hiperaldosteronizm Hipokalemisini ve Bilateral ACEi/ARB ABH Riskini Doğrula',
      content:
        'Yüksek renin-anjiyotensin düzeyi sekonder hiperaldosteronizm yoluyla belirgin hipokalemi (K⁺ < 3,2–3,5) ve metabolik alkaloz oluşturabilir — ameliyat sabahı K⁺ ve EKG (LVH/iskemi/QTc) mutlaka görülüp düzeltilmelidir. Bilinen bilateral RAS’ta ACEi/ARB zaten genellikle kontrendikedir; tek taraflı RAS’ta kullanılıyorsa majör cerrahi sabahı refrakter hipotansiyon ve ABH riskini azaltmak için geçici kesilmesi bireyselleştirilir.',
    },
    {
      number: 4,
      title: 'Aterosklerotik RAS’ta Sessiz KAH’ı, FMD’de İse Serebral Anevrizma & Diseksiyonu Mutlaka Tara',
      content:
        'Yaşlı aterosklerotik RAS hastası yüksek kardiyak riskli (KAH + LVH + karotis/PAD) kabul edilmelidir; perioperatif taşikardi (KH < 75–80/dk) ve miyokard iskemisinden (ST izlemi!) kaçınılır. FMD hastalarında ise serebral anevrizma rüptürü ve servikal arter diseksiyonu riski nedeniyle baş-boyun pozisyonlaması nötral/nazik tutulur ve ani hipertansif dalgalanmalar kesinlikle engellenir. Tüm hastalarda NSAİİ ve HES kesinlikle yasaktır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteriyel Kan Basıncı & Renal/Serebral Perfüzyon (OAB / SKB)',
      direction: 'avoid_swing',
      target: 'OAB Bazalin ± %15–20 (Genellikle 75–90 mmHg) · SKB Tepe < 160–170 mmHg',
      rationale:
        'OAB < 70 mmHg darlık distalinde ABH ve serebral iskemi; SKB > 180 mmHg ise flash akciğer ödemi, KAH iskemisi veya FMD anevrizma rüptürü yapar.',
    },
    {
      parameter: 'Kalp Hızı & Diyastolik Dolum (LVH / Aterosklerotik KAH)',
      direction: 'down',
      target: 'KH 60–80 atım/dk · Sinüs Ritmi & Taşikardi ✕',
      rationale:
        'Sert LVH ve eşlik eden KAH’da taşikardi diyastolik dolumu kısaltıp subendokardiyal iskemi ve flash akciğer ödemi tetikler.',
    },
    {
      parameter: 'Sıvı Dengesi & Serum Potasyumu (Pickering & Sekonder Aldosteronizm)',
      direction: 'stable',
      target: 'Kısıtlı Hedefe Yönelik Dengeli Sıvı · K⁺ ≥ 3,5–4,0 mEq/L',
      rationale:
        'Fazla kristaloid bilateral RAS’ta ani akciğer ödemi, hipokalemi ise iskemi zemininde aritmi oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak) & HES Kolloidleri',
        detail:
          'Darlık distalindeki kritik afferent vazodilatatör prostaglandinleri bloke ederek saatler içinde akut ABH ve şiddetli sodyum/su retansiyonu (flash ödem!) tetikler.',
        alternative: 'Parasetamol, titre Remifentanil/Fentanil ve rejyonal analjezi.',
      },
      {
        agent: 'Bilateral RAS’ta ACEi / ARB Başlanması veya Kontrolsüz Sodyum Nitroprussid İnfüzyonu',
        detail:
          'Bilateral RAS’ta ACEi/ARB GFR’yi çökertir; Nitroprussid böbrek yetmezliğinde tiyosiyanat toksisitesi ve renal kan akımında çalma/hipotansiyon yapabilir.',
        alternative: 'Kısa etkili IV Nikardipin, Klevidipin, Esmolol veya akut ödemde IV Nitrogliserin.',
      },
      {
        agent: 'Kontrolsüz Ketamin / Yüksek Doz Efedrin / Desfluran Hızlı Artışı (Sempatik Deşarj!)',
        detail:
          'Ani SKB > 200 mmHg sıçraması ve taşikardiyle flash akciğer ödemi, miyokard iskemisi veya FMD anevrizma rüptürü tetikler.',
        alternative: 'Remifentanil/Fentanil + Sevofluran/Propofol ve titre vazopresör (Fenilefrin/Noradrenalin).',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Blokaj (Yüksek Spinal / Torakal Epidural)',
        detail:
          'Daralmış intravasküler hacim ve yüksek bazal sempatik tonus nedeniyle ani, derin hipotansiyon ve renal hipoperfüzyon oluşturabilir.',
        alternative: 'Kademeli epidural titrasyon, indüksiyon öncesi arteriyel hat ve anında düşük doz Noradrenalin/Fenilefrin desteği.',
      },
      {
        agent: 'İyotlu Kontrast Maddeler (Anjiyografi / Stentleme)',
        detail:
          'İskemik böbreklerde kontrast ilişkili ABH riski yüksektir; kateter manipülasyonu kolesterol embolisi yapabilir.',
        alternative: 'İzo-ozmolar düşük hacimli kontrast, dikkatli övolemi (bilateral RAS’ta taşırmadan!) ve nefrotoksiklerin kesilmesi.',
      },
    ],
    preferred: [
      {
        agent: 'Nikardipin / Esmolol / Nitrogliserin (Art Yük & Flash Ödem Kontrolü)',
        detail:
          'Saniyeler-dakikalar içinde titre edilebilen, böbrek yetmezliğinde toksik metabolit biriktirmeyen güvenli vazoaktiflerdir.',
      },
      {
        agent: 'Remifentanil / Fentanil + Propofol / Etomidat + Sisatrakuryum / Roküronyum',
        detail:
          'Hemodinamik salınımı en aza indirir ve ileri iskemik nefropatide dahi organ-bağımsız güvenli derlenme sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'β-Blokerler & Kalsiyum Kanal Blokerleri (Amlodipin, Nifedipin)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Kesintisiz Devam',
        timing: 'Sabah dozları bir yudum su ile alınır',
        rationale:
          'Rebound taşikardi, miyokard iskemisi, flash akciğer ödemi ve FMD anevrizma/diseksiyon krizini önler.',
      },
      {
        drugClass: 'ACEi / ARB (Tek Taraflı RAS’ta Kullanılıyorsa)',
        action: 'individualize',
        actionLabel: 'Majör Cerrahide Sabah Kes · Bilateral RAS’ta Zaten Kontrendike!',
        timing: 'Majör cerrahiden 24 sa önce kesilmesi indüksiyon vazoplejisi ve ABH riskini azaltır; rebound HT’yi izle',
        rationale:
          'RAAS bağımlı böbrekte genel anesteziyle birleşen ACEi/ARB derin hipotansiyon ve GFR kaybı yapar.',
      },
      {
        drugClass: 'Klonidin / Santral α2-Agonistler (Dirençli HT’de Sık Kullanılır!)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE DEVAM (Ani Kesim Ölümcül Rebound HT Krizi Yapar!)',
        timing: 'Ameliyat sabahı alınır; NPO’da transdermal yama veya IV Deksmedetomidin köprüsü düşünülür',
        rationale:
          'Dirençli renovasküler HT’de Klonidin’in kesilmesi 12–24 saat içinde SKB > 220 mmHg rebound kriz ve flash ödem tetikler.',
      },
      {
        drugClass: 'Statinler & Aspirin (Aterosklerotik RAS / Stentli Hasta)',
        action: 'continue',
        actionLabel: 'Statin Devam · Aspirin Sekonder Korumada Kanama Riskine Göre Devam',
        timing: 'Renal arter stenti sonrası DAPT süresi bitmeden elektif cerrahi ertelenir',
        rationale:
          'Aterosklerotik RAS hastası yüksek kardiyovasküler ve stent trombozu riski taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kontrolsüz Şiddetli HT (≥ 180/110 mmHg + Organ Hasarı), Son Dönemde Tekrarlayan Flash Akciğer Ödemi, Aktif İlerleyici ABH / Pulmoner Konjesyon veya Araştırılmamış FMD Serebral Anevrizma Semptomları',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce KB / Volüm & Vasküler Optimizasyon',
      detail:
        'Pickering sendromu (bilateral RAS + tekrarlayan flash ödem) veya ağır kontrolsüz HT’de kardiyoloji/nefroloji optimizasyonu (gerekirse revaskülarizasyon!) yapılmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Medikal veya Revaskülarizasyonla Stabilize Edilmiş RAS / FMD (KB < 160/95, Övolemik, K⁺ Normal, Aktif İskemi Yok)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Arteriyel Hat · Sıkı OAB Penceresi · NSAİİ ✕)',
      detail:
        'İnvaziv arteriyel monitörizasyon, titre vazoaktifler ve kısıtlı dengeli sıvıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Fenotip & Hedef Organ Taraması: Aterosklerotik RAS (KAH/angina, karotis/SVO, PAD, kalp yetersizliği) vs FMD (baş ağrısı, tinnitus, karotis/serebral anevrizma, SCAD öyküsü) ayrıştırılır; ani gece dispnesi/flash akciğer ödemi, dirençli HT ilaç listesi (Klonidin!) ve ACEi sonrası kreatinin artışı öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Kreatinin/eGFR trendi, K⁺ (sekonder hiperaldosteronizm hipokalemisi!), HCO₃⁻, tam kan, 12-derivasyon EKG (LVH/iskemi) ve akciğer grafisi. Flash ödem öyküsü, dispne veya aterosklerotik RAS’ta TTE (EF, diyastolik fonksiyon, LVH, kapak!) ve FMD’de mevcut serebral/karotis BT-MRA raporları incelenir.',
      ],
      optimizationAndConsults: [
        'Hipokalemi düzeltilir (K⁺ ≥ 3,5–4,0), Klonidin/β-bloker/KKB kesintisiz sürdürülür, ACEi/ARB bireyselleştirilir; aktif flash ödem veya ağır kontrolsüz HT’de elektif cerrahi ertelenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinamik Kontrollü Genel Anestezi (veya Seçilmiş Vakada Dikkatli Rejyonal): İndüksiyonda ani sempatik çöküşü önleyen kademeli titrasyon (Etomidat/Propofol + Remifentanil/Fentanil) ve pürüzsüz volatil/TIVA idamesi tercih edilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arteriyel Kateter (Orta-Majör Cerrahi / Bilateral RAS / FMD): Atım-atım KB izlemi, 5-derivasyon ST-segment analizi, saatlik idrar çıkışı (Foley) ve flash ödem riskinde yatak başı akciğer USG (B-çizgileri!) veya nabız kontur/CO monitörizasyonu önerilir.',
      ],
      airwayManagement: [
        'Hipertansif Pik Olmadan Entübasyon: IV Lidokain, Remifentanil veya Esmolol/Nikardipin ile laringoskopi yanıtı bastırılır; FMD hastasında karotis/vertebral arter diseksiyon riski nedeniyle aşırı boyun hiperekstansiyonundan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Dar OAB Koridoru (Bazalin ± %15–20): Hipotansiyon gelişirse (OAB < 70–75) küçük dengeli sıvı denemesi + erken Noradrenalin/Fenilefrin; hipertansiyon gelişirse (> 160–170) anestezi derinliğini doğrula ve Nikardipin/Esmolol/Nitrogliserin titre et. NSAİİ ve HES kesinlikle verilmez!',
      ],
      ventilationFluidPosition: [
        'Kısıtlı Hedefe Yönelik Dengeli Sıvı & Akciğer Koruyucu Ventilasyon: Bilateral RAS/Pickering hastasında gereksiz sıvı yüklemesi yapılmaz; saatlik idrar çıkışı ve dinamik volüm parametreleri izlenir.',
      ],
      emergenceAndExtubation: [
        'Sakin, Ağrısız ve Hipertansiyonsuz Ekstübasyon: Ekstübasyondaki SKB sıçraması flash akciğer ödeminin en sık tetikleyicisidir — yeterli analjezi, düşük doz Remifentanil/Lidokain veya IV Nikardipin/Esmolol korumasıyla yumuşak ekstübasyon yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek Bağımlılık / PACU Yakın İzlem: İlk 24 saatte hipertansif kriz, ani flash akciğer ödemi (SpO₂/solunum sayısı!), miyokard iskemisi (troponin/EKG), oligüri/SCr artışı ve renal revaskülarizasyon yapıldıysa ani post-stent hipotansiyonu yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz Etkin Analjezi: Ağrı kaynaklı sempatik deşarj flash ödemi tetikleyebilir — Parasetamol, USG kılavuzlu rejyonal bloklar ve titre Fentanil/Oksikodon ile pürüzsüz ağrı kontrolü sağlanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antihipertansif Titrasyonu: Non-renal cerrahide kronik antihipertansifler (özellikle Klonidin/β-bloker/KKB) erken dönemde sürdürülür; renal arter stentleme/bypass sonrası ise kan basıncı dramatik düşebileceğinden antihipertansifler yeniden titre edilir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ras-fmd-pickering-pearls',
      title: 'Renovasküler HT’de 3 Kritik Ameliyathane İncisi (Pickering · FMD · Revaskülarizasyon)',
      badge: 'Renovasküler',
      tone: 'indigo',
      items: [
        '1. Pickering Sendromu (Flash Akciğer Ödemi): Bilateral RAS hastasında EF %60 görünse bile “kalbi sağlam, 2 L sıvı rahat taşır” yanılgısı ölümcüldür — art yük sıçraması + sıvı yükü dakikalar içinde fulminan akciğer ödemi yapar (1. basamak: IV Nitrogliserin + PEEP + Furosemid)!',
        '2. Fibromüsküler Displazi (FMD) ≠ Yaşlı Ateroskleroz: Genç kadın FMD hastasında %10–15 intrakraniyal anevrizma ve karotis/koroner diseksiyon (SCAD) riski vardır — boyun hiperekstansiyonundan ve SKB piklerinden nöroanestezi titizliğinde kaçın!',
        '3. Stent / Bypass Açılınca Tersine Dönen Hemodinami: Başarılı renal arter revaskülarizasyonu sonrası yıllardır aşırı yüksek olan renin aniden çöker; ameliyat öncesi 4 ilaçla zor tutulan SKB saatler içinde 85 mmHg’ye inebilir — postoperatif rutin antihipertansifleri körlemesine verme!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU’da Akut “Flash” Akciğer Ödemi (Pickering Krizi) veya Hipertansif Acil',
    subtitle: 'Bilateral RAS hastasında ani art yük sıçramasıyla gelişen fulminan hipertansif pulmoner ödem',
    triggers: [
      'Entübasyon/ekstübasyon ağrısı, Klonidin kesilmesi veya cerrahi uyarı ile SKB > 190–220 mmHg sıçraması',
      'Bilateral RAS / LVH zemininde aşırı intraoperatif kristaloid yüklenmesi',
    ],
    recognition: [
      'SKB > 180–220 mmHg ile birlikte ani SpO₂ düşüşü, artmış hava yolu pik basıncı, yaygın krepitan raller/akciğer USG’de yaygın B-çizgileri ve ETT’den pembe köpüklü sekresyon.',
    ],
    immediateSteps: [
      '1. DERHAL ART YÜKÜ VE ÖN YÜKÜ DÜŞÜR (1. BASAMAK = IV NİTROGLİSERİN!): Tüm IV sıvıları durdur, FiO₂ %100 + PEEP (8–12 cmH₂O; uyanıksa başı dikleştir + CPAP/NIV) uygula ve yüksek doz titre IV Nitrogliserin (50–200 µg/dk veya 100–200 µg boluslarla) veya IV Nikardipin ile SKB’yi ilk 15–30 dk’da %20–25 (yaklaşık 140–150 mmHg) indir!',
      '2. TAŞİKARDİ VE VOLÜM YÜKÜNÜ KONTROL ET: Eşlik eden taşikardide titre IV Esmolol (kardiyojenik şok yoksa!) ve venodilatasyon/diürez için IV Furosemid 40–80 mg uygula (ancak akut flash ödemde asıl kurtarıcı vazodilatasyon + PEEP’tir!).',
      '3. İSKEMİ VE BÖBREK TAKİBİ: 12-derivasyon EKG/troponin (tip 2 MI/SCAD dışlama!), ABG, K⁺ ve idrar çıkışı izle; SKB’yi aşırı düşürerek (< 110–120 mmHg) darlık distalinde ABH oluşturmaktan kaçın!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-edema',
    portalEmergencyLabel: 'Akut Akciğer Ödemi Yönetim Protokolünü Aç',
  },
  quickChecklist: [
    'RAS fenotipi (yaşlı aterosklerotik KAH/PAD vs genç kadın FMD serebral anevrizma/SCAD) ve bilateral tutulum/Pickering flash ödem öyküsü netleştirildi',
    'Ameliyat sabahı K⁺ (sekonder hiperaldosteronizm!), kreatinin/eGFR, EKG/TTE ve Klonidin/β-bloker/KKB devam planı (bilateral RAS’ta ACEi/ARB ✕!) doğrulandı',
    'Orta-majör vakada indüksiyon öncesi invaziv arteriyel kateter yerleştirildi; OAB bazalin ± %15–20 (≥ 75 mmHg), SKB tepe < 160–170 mmHg hedeflendi',
    'IV Nitrogliserin, Nikardipin, Esmolol ve Noradrenalin hazır bulunduruldu; NSAİİ ve HES kesinlikle yasaklandı',
    'Bilateral RAS’ta kısıtlı hedefe yönelik sıvı, FMD’de nazik boyun pozisyonu ve ağrısız/hipertansiyonsuz yumuşak ekstübasyon sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipertansiyon (Genel Perioperatif KB Kılavuzu & Antihipertansif Yönetimi)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'KVS',
    },
    {
      label: 'Akut Akciğer Ödemi (Pickering Sendromu Flash Ödem & Nitrogliserin/PEEP)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Bilateral RAS’ta ACEi/Hipotansiyon ABH Koruması)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Hipokalemi (Sekonder Hiperaldosteronizm Kaynaklı K⁺ Düşüklüğü)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Takayasu Arteriti (Büyük Damar Vasküliti Kaynaklı Renovasküler HT)',
      href: '#arac=comorbidities&sub=takayasu-arteritis',
      badge: 'Öksüz',
    },
    {
      label: 'Poliarteritis Nodoza — PAN (Renal Mikroanevrizma & Renovasküler HT)',
      href: '#arac=comorbidities&sub=polyarteritis-nodosa',
      badge: 'Öksüz',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin Protokolü (Flash Akciğer Ödeminde 1. Basamak!)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Renal Fonksiyondan Bağımsız Titre Art Yük Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Laringoskopi / Ekstübasyon SKB & KH Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Bhalla V, Textor SC, Beckman JA, et al. Revascularization for Renovascular Disease: A Scientific Statement From the American Heart Association. Hypertension. 2022;79(8):e128–e143 & Gornik HL et al. First International Consensus on the Diagnosis and Management of Fibromuscular Dysplasia. Vasc Med. 2019;24(2):164–189.',
      type: 'guideline',
      note: 'Aterosklerotik RAS vs FMD (intrakraniyal anevrizma/SCAD), Pickering flash akciğer ödemi ve revaskülarizasyon endikasyonları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Hypertension & Renovascular Disease.',
      type: 'textbook',
      note: 'Daralmış intravasküler hacim, bilateral RAS’ta ACEi/ARB ve hipotansiyon kaynaklı ABH, otoregülasyon kayması ve perioperatif hemodinamik yönetim.',
    },
  ],
};
