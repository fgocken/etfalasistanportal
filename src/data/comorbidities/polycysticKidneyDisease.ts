import { ComorbidityDefinition } from '../../types/comorbidities';

export const polycysticKidneyDisease: ComorbidityDefinition = {
  id: 'polycystic-kidney-disease',
  name: 'Polikistik Böbrek Hastalığı — ADPKD & ARPKD (Berry Anevrizma · Masif Nefromegali / IVC Basısı · Tolvaptan & KBH)',
  englishName: 'Polycystic Kidney Disease (ADPKD & ARPKD)',
  shortCode: 'Polikistik Böbrek · ADPKD / ARPKD',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'norolojik_noromuskuler'],
  aliases: [
    'Polycystic Kidney Disease',
    'Polikistik Böbrek Hastalığı',
    'ADPKD',
    'ARPKD',
    'PKD1',
    'PKD2',
    'PKHD1',
    'Otozomal Dominant Polikistik Böbrek',
    'Otozomal Resesif Polikistik Böbrek',
    'Berry Anevrizma',
    'Polikistik Karaciğer',
    'Tolvaptan',
    'ORPHA:730',
    'ORPHA:731',
  ],
  tags: [
    {
      label: 'Serebral Berry Anevrizma (%8–12 · Aile Öyküsünde > %20!): SKB / OAB Sıçramasını (SAK!) Mutlaka Önle',
      tone: 'rose',
    },
    {
      label: 'Masif Nefromegali & Polikistik Karaciğer: IVC Basısı (Sol Tilt!), Diyafram Elevasyonu & GERD / Dolu Mide (RSI!)',
      tone: 'amber',
    },
    {
      label: 'Tolvaptan (V2 Antagonisti) Kullanımı: Şiddetli Poliüri · Hipernatremi · Hipovolemi & Hepatotoksisite (Pre-Op Kes!)',
      tone: 'indigo',
    },
    {
      label: 'Kardiyovasküler (HT · MVP %25 · Aort Kökü Dilatasyonu) · KBH/SDBY İlaçları · ARPKD (ORPHA:731) Portal HT!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'KDIGO ADPKD 2025 · Stoelting’s 8e · Miller’s Anesthesia · Orphanet ORPHA:730 / 731',
  summary:
    'Böbrek parankiminde ilerleyici bilateral kist gelişimiyle seyreden polikistik böbrek hastalığı (ADPKD [%90+, PKD1/PKD2] ve nadir ARPKD [ORPHA:731, PKHD1]), yalnızca kronik böbrek hastalığına değil aynı zamanda intrakraniyal berry anevrizma (%8–12), polikistik karaciğer, masif abdominal kitle etkisi (IVC basısı, diyafram elevasyonu, GERD), mitral kapak prolapsusu/aort kökü dilatasyonu ve erken hipertansiyona yol açan sistemik bir siliyopatidir. Anestezi güvenliği; anevrizma rüptürünü (SAK) önlemek için laringoskopi ve ekstübasyonda sıkı transmural basınç kontrolüne, kistik organ basısına karşı sol tilt/RSI/düşük laparoskopik basınca, Tolvaptan’ın ameliyat öncesi geçici kesilmesine ve eGFR’ye uygun organ-bağımsız KBH farmakolojisine dayanır.',
  redFlagBanner: {
    title: 'Polikistik Böbrek Hastalığında (ADPKD / ARPKD) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İntrakraniyal berry anevrizma ve subaraknoid kanama (SAK) koruması: ADPKD hastalarının %8–12’sinde (ailede anevrizma/SAK öyküsü varsa > %20!) intrakraniyal berry anevrizma bulunur ve bunların çoğu preoperatif dönemde sessizdir — indüksiyon, entübasyon, cerrahi uyarı ve ekstübasyondaki ani hipertansif sıçramalar (SKB > 160–180 mmHg) ölümcül rüptür tetikleyebilir; derin analjezi/esmolol-nikardipin ile pürüzsüz hemodinami ve yüksek riskli/majör vakada invaziv arteriyel monitörizasyon esastır! 2) Masif nefromegali ve polikistik karaciğerin mekanik etkileri: Dev kistik böbrekler ve karaciğer diyaframı yukarı iterek FRC’yi azaltır (hızlı desatürasyon!), inferior vena kava’ya (IVC) bası yaparak supin pozisyonda hipotansiyon oluşturur (15° sol lateral tilt!), mide boşalmasını geciktirip GERD/dolu mide (modifiye RSI!) yaratır ve travmatik pozisyonlama/yüksek pnömoperitonyum basıncı kist rüptürü veya retroperitoneal kanama tetikleyebilir. 3) Tolvaptan (V2 reseptör antagonisti) uyarısı: ADPKD progresyonunu yavaşlatmak için kullanılan Tolvaptan ağır akvaretik poliüri (4–8 L/gün), hipernatremi, hipovolemi ve idiyosenkratik hepatotoksisite yapar — oral alımın kesileceği ameliyat gününde (mümkünse 24–48 saat önce!) geçici olarak durdurulmalı, Na⁺ ve KCFT mutlaka kontrol edilmelidir! 4) Kardiyak kapak ve erken RAAS hipertansiyonu: Erken yaşta dirençli hipertansiyon, LVH, mitral kapak prolapsusu (%25), aort kökü dilatasyonu/aort yetmezliği ve perikardiyal efüzyon sıktır; preoperatif EKG ve semptomatik/ileri evrede TTE gereklidir. 5) İlerleyici KBH/SDBY farmakolojisi ve ARPKD portal hipertansiyonu: Tüm evrelerde NSAİİ ve HES yasaktır (kist kanaması + ABH!); ileri evrede KBH/SDBY kuralları (AVF koru, Remifentanil + Sisatrakuryum) uygulanır; nadir ARPKD (ORPHA:731) hastalarında ise konjenital hepatik fibrozise bağlı portal hipertansiyon, özofagus varisi (kör NG/TEE dikkat!) ve hipersplenizm (trombositopeni!) mutlaka taranır.',
  },
  cockpitHighlights: [
    {
      label: 'Berry Anevrizma (%8–12)',
      value: 'SKB Piki ✕ (SAK Riski!)',
      detail: 'Aile öyküsü varsa > %20! İndüksiyon & ekstübasyonda Remifentanil/Esmolol ile pürüzsüz KB kontrolü!',
      tone: 'rose',
    },
    {
      label: 'Masif Kitle & Pozisyon',
      value: 'Sol Tilt · RSI · Kist Koru',
      detail: 'Dev böbrek/karaciğer → IVC basısı, hızlı desatürasyon, GERD/dolu mide! Prone & yüksek IAP dikkat!',
      tone: 'amber',
    },
    {
      label: 'Tolvaptan & Elektrolit',
      value: 'Pre-Op Kes · Na⁺ & KCFT Bak',
      detail: 'V2 antagonisti ağır poliüri + hipernatremi + hepatotoksisite yapar; NPO hastada ameliyat öncesi durdur!',
      tone: 'indigo',
    },
    {
      label: 'KBH / Kalp / ARPKD',
      value: 'NSAİİ ✕ · MVP · ARPKD Varis',
      detail: 'NSAİİ kist kanaması & ABH yapar! MVP/aort kökü tara; ARPKD’de konjenital hepatik fibrozis/trombositopeni!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'PKD1 / PKD2 (ADPKD) ve PKHD1 (ARPKD) Siliyopatisi: ADPKD (1:400–1:1.000) primer silya proteinleri polikistin-1/2 defektiyle nefronlarda sıvı dolu kistlerin yıllar içinde büyüyüp normal renal parankimi ezmesiyle seyreder (hastaların ~%50’si 60 yaşına dek SDBY’ye ilerler). Nadir ARPKD (ORPHA:731, 1:20.000) ise bebeklik/çocuklukta renal toplayıcı kanal dilatasyonu ve konjenital hepatik fibrozis (Caroli benzeri safra yolu dilatasyonu, portal hipertansiyon, splenomegali, özofagus varisi) ile kendini gösterir.',
    'Vasküler Zayıflık & Serebral Anevrizmalar: Polikistin proteinleri vasküler düz kas hücrelerinde de eksprese edilir; bu nedenle ADPKD yalnızca böbrek hastalığı değil sistemik bir arteriyopatidir. İntrakraniyal berry anevrizmalar (%8–12; aile öyküsünde %20–25), serviko-sefalik arter diseksiyonları, torasik/abdominal aort anevrizmaları, koroner arter diseksiyonu ve mitral kapak prolapsusu (%25) ile aort yetmezliği normal popülasyona kıyasla çok daha sıktır.',
    'Mekanik Karın İçi Kitle Etkisi (Polikistik Böbrek & Karaciğer): İleri ADPKD’de her bir böbrek 2–5 kg’a ulaşabilir ve hastaların > %80’inde polikistik karaciğer eşlik eder. Dev kitleler diyaframı yukarı iterek restriktif solunum ve atelektaziye, IVC’yi sıkıştırarak supin hipotansiyona, mideyi sıkıştırarak erken doyma/GERD ve dolu mide riskine yol açar; kistler kolayca rüptüre olup makroskopik hematüri, retroperitoneal kanama veya kist enfeksiyonuna (florokinolon/TMP-SMX gibi yağda çözünen antibiyotik gerektirir!) neden olabilir.',
    'Tolvaptan (V2 Antagonisti) & Erken RAAS Hipertansiyonu: Büyüyen kistlerin intrarenal damarlara bası yapması renin-anjiyotensin-aldosteron sistemini (RAAS) GFR henüz normalken bile aktive ederek erken hipertansiyon ve LVH yaratır. Hızlı ilerleyen ADPKD’de kullanılan Tolvaptan (toplayıcı kanal V2 blokeri) idrar konsantrasyonunu bloke ederek günde 4–8 L serbest su kaybı yapar; perioperatif açlık (NPO) sırasında kesilmezse saatler içinde ağır hipovolemi ve hipernatremi gelişir.',
  ],
  severityClassification: {
    title: 'Polikistik Böbrek Hastalığı (ADPKD / ARPKD) Klinik Evreleri ve Anestezi Stratejisi',
    rows: [
      {
        stage: 'Evre 1 — Erken ADPKD (eGFR ≥ 60 · HT ± Tolvaptan · Küçük-Orta Kistler)',
        criteria:
          'Korunmuş GFR, erken başlangıçlı hipertansiyon (ACEi/ARB tedavisi), olası Tolvaptan kullanımı ve sessiz berry anevrizma riski.',
        anestheticImplication:
          'İLERLENEBİLİR (KB PİKİ & TOLVAPTAN KONTROLÜ!). Laringoskopi/ekstübasyonda SKB sıçramasını önle, Tolvaptan’ı NPO öncesi kesip Na⁺/KCFT bak, NSAİİ ✕.',
      },
      {
        stage: 'Evre 2 — Masif Nefromegali / Polikistik Karaciğer & İleri KBH (eGFR < 45–60)',
        criteria:
          'Belirgin karın distansiyonu, erken doyma/GERD, diyafram elevasyonu, kronik yan ağrısı, MVP/LVH, anemi ve ilerleyici KBH.',
        anestheticImplication:
          'SOL TİLT + MODİFİYE RSI + KBH FARMAKOLOJİSİ! Preoksijenasyon özenli (düşük FRC), nazik pozisyonlama (kist rüptürü ✕), Remifentanil + Sisatrakuryum.',
      },
      {
        stage: 'Evre 3 — SDBY / Diyaliz / Nefrektomi veya Bilinen İntrakraniyal Berry Anevrizma',
        criteria:
          'Hemodiyaliz/PD (AVF mevcut), böbrek nakli öncesi dev böbrek nefrektomisi VEYA tedavi edilmemiş serebral anevrizma.',
        anestheticImplication:
          'YÜKSEK RİSK — ARTERİYEL HAT & SIKI TRANSMURAL BASINÇ! Rüptüre olmamış anevrizmada SKB 100–140 (ani dalgalanma ✕!), HD penceresi 12–24 sa, AVF koru, dev nefrektomide kanama/IVC hazırlığı.',
      },
      {
        stage: 'Evre 4 — ARPKD (ORPHA:731 · Pediyatrik / Genç Erişkin · Konjenital Hepatik Fibrozis)',
        criteria:
          'Büyük ekojenik böbrekler, ağır hipertansiyon, portal hipertansiyon, splenomegali, özofagus varisi ve hipersplenizm (trombositopeni).',
        anestheticImplication:
          'RENAL + PORTAL HİPERTANSİYON PROTOKOLÜ! Kör NG/TEE travmasından kaçın (varis kanaması!), trombosit/koagülasyon doğrulamadan nöroaksiyel ✕, hipertansiyonu sıkı kontrol et.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her ADPKD Hastasında Sessiz Serebral Berry Anevrizma Varmış Gibi Hemodinami Yönet',
      content:
        'Ailede anevrizma/SAK öyküsü, bilinen rüptüre olmamış anevrizma veya yeni baş ağrısı varsa preoperatif MRA/BTA kayıtları ve beyin cerrahisi görüşü alınır. Görüntüleme yapılmamış tüm ADPKD hastalarında bile entübasyon ve ekstübasyondaki sempatik deşarjı Remifentanil, Fentanil, IV Lidokain (1–1,5 mg/kg) veya Esmolol/Nikardipin ile mutlaka küntleştir; ani SKB piki (> 160–180 mmHg) kadar ani derin hipotansiyondan da kaçın.',
    },
    {
      number: 2,
      title: 'Masif Kistik Organ Basısını Yönet: Sol Lateral Tilt, Dolu Mide (RSI) & Travmasız Pozisyonlama',
      content:
        'Dev polikistik böbrek ve karaciğer supin pozisyonda IVC’ye bası yaparak venöz dönüşü azaltır (15° sol lateral tilt uygula!), diyaframı iterek FRC’yi düşürür (baş-yukarı pozisyonda titiz preoksijenasyon ve PEEP!) ve mideye basıyla GERD/regürjitasyon riski doğurur (belirgin abdominal distansiyon/reflü varsa modifiye RSI!). Prone pozisyon, aşırı fleksiyonda yan pozisyon veya yüksek pnömoperitonyum basıncı (> 12 mmHg) kist rüptürü, retroperitoneal kanama ve ağır hipotansiyon tetikleyebilir.',
    },
    {
      number: 3,
      title: 'Tolvaptan Kullanan Hastada Ameliyat Öncesi İlacı Kes, Na⁺ ve KCFT’yi Doğrula',
      content:
        'Tolvaptan (Jinarc) V2 reseptör blokajıyla nefrojenik diabetes insipidus benzeri yoğun serbest su diürezi (4–8 L/gün) yapar. Aç kalacak (NPO) bir hastada ameliyat sabahı Tolvaptan alınması saatler içinde ağır hipovolemi, hipernatremi (> 150 mEq/L) ve hiperozmolarite geliştirir — ameliyattan 24–48 saat önce kesilmesi, ameliyat sabahı serum Na⁺, kreatinin ve ALT/AST (idiyosenkratik hepatotoksisite!) bakılması ve perioperatif idrar çıkışının izlenmesi gerekir.',
    },
    {
      number: 4,
      title: 'NSAİİ / HES Yasağını Uygula ve Kardiyak / ARPKD Ekstra-Renal Tutulumlarını Tara',
      content:
        'NSAİİ’ler ADPKD’de hem renal prostaglandinleri bloke ederek ABH yapar hem de antiplatelet etkiyle kist içi kanamayı artırır — tüm evrelerde KESİNLİKLE kaçın! Preoperatif EKG (LVH/iskemi) ve üfürüm/dispne/ileri HT varsa TTE (MVP, aort kökü dilatasyonu, perikardiyal efüzyon) görülür. ARPKD’de konjenital hepatik fibrozise bağlı özofagus varisi ve trombositopeni (hipersplenizm) unutulmamalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Transmural Anevrizma Basıncı (SKB / OAB)',
      direction: 'avoid_swing',
      target: 'SKB Bazalin ± %15–20 (Tepe < 150–160 mmHg) · OAB 65–85 mmHg',
      rationale:
        'Hipertansif pik sessiz berry anevrizma rüptürü (SAK), derin hipotansiyon ise kalan renal parankim iskemisi ve AVF trombozu yapar.',
    },
    {
      parameter: 'Venöz Dönüş & İntraabdominal Basınç (Masif Nefromegali)',
      direction: 'stable',
      target: '15° Sol Lateral Tilt · Laparoskopide IAP ≤ 10–12 mmHg · Nazik Pozisyon',
      rationale:
        'IVC kompresyonunu, diyafram basısını ve travmatik kist rüptürü/kanamasını önler.',
    },
    {
      parameter: 'Sıvı & Sodyum Dengesi (Tolvaptan / eGFR’ye Göre)',
      direction: 'stable',
      target: 'Övolemik Dengeli Kristaloid · Na⁺ 135–145 mEq/L · K⁺ ≤ 5,0',
      rationale:
        'Tolvaptan sonrası gizli hipovolemi/hipernatremi, ileri SDBY’de ise volüm yükü/akciğer ödemi riski vardır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak) & HES Kolloidleri',
        detail:
          'Hem rezidüel böbrek fonksiyonunu hızla bozar hem de kırılgan renal kistlerde masif hematüri/retroperitoneal kanamayı artırır.',
        alternative: 'Parasetamol, titre Remifentanil/Fentanil ve rejyonal bloklar.',
      },
      {
        agent: 'Tolvaptan’ın Aç (NPO) Cerrahi Sabahı Devam Ettirilmesi',
        detail:
          'Saatler içinde litrelerce serbest su kaybı, ciddi hipovolemi ve semptomatik hipernatremi gelişmesine neden olur.',
        alternative: 'Cerrahi/NPO öncesinde 24–48 saat ara ver; postoperatif serbest oral sıvı alımı sağlanınca yeniden başla.',
      },
      {
        agent: 'Kontrolsüz Sempatik Stimülanlar (Ketamin Bolusu, Efedrin/Adrenalin Pikleri) & İleri KBH’de Morfin/Meperidin',
        detail:
          'Ani hipertansif sıçrama berry anevrizma rüptürünü tetikleyebilir; Morfin-6-glukuronid ve normeperidin ileri KBH’de birikir.',
        alternative: 'Remifentanil/Fentanil, Propofol/Sevofluran ve titre Noradrenalin/Esmolol.',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Anestezi (Dev Kistler, Üremi, ARPKD Trombositopenisi veya Bilinen Serebral Anevrizma)',
        detail:
          'Dev karın kitleleri epidural venöz pleksusu genişletir (intravasküler enjeksiyon/yüksek blok riski!), ileri KBH/ARPKD’de trombosit disfonksiyonu/trombositopeni bulunabilir ve ani BOS kaçağı/hipotansiyon serebral anevrizmada transmural basıncı bozabilir.',
        alternative: 'Tam kan/koagülasyon ve nörolojik durumu doğrula; yüksek riskli vakada kontrollü genel anestezi + periferik blok tercih et.',
      },
      {
        agent: 'Kist Enfeksiyonu Antibiyotik Seçimi & İyotlu Kontrast Maddeler',
        detail:
          'Suda çözünen β-laktamlar kapalı böbrek kistlerine zayıf geçer (kist enfeksiyonunda yağda çözünen florokinolon/TMP-SMX gerekir); iyotlu kontrast ileri ADPKD’de ABH tetikleyebilir.',
        alternative: 'Cerrahi profilakside standart Sefazolin güvenlidir (böbrek fonksiyonuna göre aralık ayarla); aktif kist enfeksiyonunda nefroloji/enfeksiyon planını sürdür.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil / Fentanil + Propofol / Sevofluran + Sisatrakuryum / Atrakuryum',
        detail:
          'Entübasyon/ekstübasyonda pürüzsüz hemodinami sağlar ve ileri ADPKD/SDBY’de bile böbrek fonksiyonundan bağımsız derlenir.',
      },
      {
        agent: 'Esmolol / Nikardipin (Kısa Etkili Antihipertansifler) & Dengeli Kristaloidler',
        detail:
          'Berry anevrizma korumasında SKB piklerini saniyeler içinde, aşırı düşüş yapmadan titre ederek kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tolvaptan (V2 Reseptör Antagonisti — ADPKD Progresyon Tedavisi)',
        action: 'hold',
        actionLabel: 'Ameliyattan 24–48 Saat Önce Kes · Oral Sıvı Başlayınca Yeniden Başla',
        timing: 'NPO/cerrahi boyunca durdurulur; ameliyat sabahı Na⁺, kreatinin ve ALT/AST kontrol edilir',
        rationale:
          'NPO hastada durmayan akvaretik poliüri hızla hipernatremi ve şoka ilerler.',
      },
      {
        drugClass: 'ACEi / ARB (ADPKD’de 1. Basamak Hipertansiyon Tedavisi)',
        action: 'individualize',
        actionLabel: 'Majör Cerrahide Sabah Kes · Stabil Olunca Erken Başla',
        timing: 'Majör cerrahiden 24 sa önce (refrakter indüksiyon hipotansiyonu koruması), ancak rebound HT’yi yakından izle',
        rationale:
          'RAAS aktivasyonu yüksek ADPKD’de indüksiyon hipotansiyonu ile berry anevrizma hipertansif piki arasında denge gerektirir.',
      },
      {
        drugClass: 'β-Blokerler / Kalsiyum Kanal Blokerleri (HT & Aort/Anevrizma Koruması)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Kesintisiz Devam',
        timing: 'Bir yudum su ile sabah dozu alınır',
        rationale:
          'Perioperatif taşikardi ve hipertansif sıçramalara karşı berry anevrizma ve LVH koruması sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlangıçlı Şiddetli Baş Ağrısı / Nörolojik Defisit (Serebral Anevrizma / SAK Şüphesi), Tedavi Edilmemiş Büyük (> 7 mm) / Semptomatik Anevrizma, Aktif Kist Enfeksiyonu / Masif Kist Kanaması veya Tolvaptan’a Bağlı Ağır Hipernatremi (Na⁺ > 150)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Görüntüleme / Stabilizasyon',
      detail:
        'Anevrizma dışlaması/tedavisi, enfeksiyon kontrolü ve sıvı-elektrolit/HD optimizasyonu tamamlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil ADPKD / ARPKD (KB Kontrollü, Tolvaptan Zamanında Kesilmiş, Na⁺/K⁺ ve eGFR/HD Dengede, Aktif Anevrizma Semptomu Yok)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Sıkı KB Kontrolü · Sol Tilt · NSAİİ ✕)',
      detail:
        'Pürüzsüz hemodinamik indüksiyon/ekstübasyon ve kist/KBH korumasıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '5 Noktalı ADPKD/ARPKD Taraması: (1) Ailede veya hastada intrakraniyal anevrizma / SAK öyküsü ve baş ağrısı/nörolojik semptomlar, (2) Karın distansiyonu, erken doyma/GERD, supin dispne ve kronik yan ağrısı/kist kanaması, (3) Tolvaptan kullanımı (son doz zamanı!), (4) Hipertansiyon, nefes darlığı/üfürüm (MVP, aort kökü) ve eGFR/HD/AVF durumu, (5) ARPKD’de portal hipertansiyon, varis kanaması ve trombositopeni.',
      ],
      diagnosticsAndLabs: [
        'Kreatinin/eGFR, Na⁺ (Tolvaptan hipernatremisi!), K⁺, HCO₃⁻, tam kan sayımı (anemi veya ARPKD hipersplenizm trombositopenisi; polikistik böbrek bazen eritropoetin üreterek Hb’yi beklenenden yüksek tutabilir!), KCFT (Tolvaptan hepatotoksisitesi & polikistik karaciğer!), koagülasyon ve 12-derivasyon EKG. Üfürüm/LVH/dispne veya majör cerrahide TTE; yüksek anevrizma riskinde mevcut MRA/BTA raporları incelenir.',
      ],
      optimizationAndConsults: [
        'Tolvaptan 24–48 saat önce kesilir; KB kontrol altına alınır; SDBY hastasında HD penceresi (12–24 sa) ayarlanır; dev böbrek nefrektomisi planlanıyorsa kan hazırlığı (Cross-match) ve invaziv arter/geniş IV erişim planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinamik Dalgalanmasız Genel Anestezi (veya Seçilmiş Vakada Periferik Blok): İleri nefromegali, GERD veya bilinen anevrizmada kontrollü genel anestezi (Remifentanil/Fentanil + Propofol/Sevofluran + Sisatrakuryum) en öngörülebilir kontrolü sunar. Rejyonal blokta epidural venöz dolgunluk ve koagülasyon durumu gözetilir.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter (Bilinen Anevrizma, Majör Cerrahi, Dev Nefrektomi veya İleri HT/SDBY): Atım-atım KB izlemi SKB pikini anında yakalar. AV fistül kolundan kesinlikle girişim/NIBP yapılmaz; kantitatif TOF ve dev nefrektomide 2 geniş IV erişim şarttır.',
      ],
      airwayManagement: [
        'Yumuşak Laringoskopi & Dolu Mide (RSI) Dengesi: Masif karın distansiyonu/GERD varsa baş-yukarı pozisyonda titiz preoksijenasyon (düşük FRC!) ve modifiye RSI (Roküronyum + Remifentanil/Esmolol ile SKB pikini bastırarak!) uygulanır. ARPKD varisli hastada kör nazogastrik/TEE yerleşiminden kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Serebral Anevrizma & Böbrek Koruma İdamesi: Entübasyonda IV Lidokain/Remifentanil/Esmolol ile SKB < 150–160 mmHg korunur; OAB ≥ 65–75 mmHg sürdürülür; NSAİİ/HES kesinlikle verilmez.',
      ],
      ventilationFluidPosition: [
        'Sol Tilt, Akciğer Koruyucu Ventilasyon & Kist Koruması: Dev nefromegali/hepatomegalide 15° sol lateral tilt uygulanır, PEEP (5–8 cmH₂O) ile bazal atelektazi önlenir, laparoskopide IAP ≤ 10–12 mmHg sınırlanır. Prone/yan pozisyonda böbrek lojlarına doğrudan bası yapan desteklerden kaçınılır. Tolvaptan kesilmiş olsa bile rezidüel poliüri varsa saatlik idrar ve Na⁺ izlenerek dengeli kristaloid verilir.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Hipertansiyonsuz Ekstübasyon: Ekstübasyondaki ıkınma/hipertansif pik serebral anevrizma için en tehlikeli anlardan biridir — düşük doz Remifentanil veya IV Lidokain/Esmolol eşliğinde, kantitatif TOF ≥ 0,95 doğrulandıktan sonra yumuşak ekstübasyon yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Nörolojik, Hemodinamik & Renal İzlem: PACU’da yeni şiddetli baş ağrısı, bilinç değişikliği veya fokal defisit (SAK alarmı!), KB dalgalanması, idrar çıkışı/makroskopik hematüri (kist kanaması!) ve Tolvaptan öykülülerde serum Na⁺ yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz Multimodal Analjezi: Ağrı kaynaklı hipertansif pik anevrizma açısından tehlikelidir — Parasetamol, USG kılavuzlu abdominal duvar/periferik bloklar ve titre Fentanil/Oksikodon (ileri KBH’de Morfin/Meperidin ✕) ile etkin ağrı kontrolü sağlanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Tolvaptan & Antihipertansiflerin Yeniden Başlanması: Antihipertansifler erken dönemde başlanır; Tolvaptan ise yalnızca hasta serbest oral su içebildiğinde ve serum Na⁺/KCFT stabil olduğunda yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'adpkd-arpkd-special-pearls',
      title: 'ADPKD & ARPKD’de 4 Kritik Ameliyathane İncisi',
      badge: 'Renal & Vasküler',
      tone: 'indigo',
      items: [
        '1. Sessiz Berry Anevrizma Kuralı: ADPKD’de %8–12 (aile öyküsünde > %20) intrakraniyal anevrizma bulunur; rüptür riskini önlemek için entübasyon ve ekstübasyonu “nöroanestezi hassasiyetinde” (Esmolol/Remifentanil/Lidokain!) yönet.',
        '2. Tolvaptan = İatrojenik Nefrojenik DI: Ameliyat sabahı Tolvaptan alan NPO hastada 6 saatte 3–4 L serbest su kaybı ve tehlikeli hipernatremi gelişir — 24–48 sa önce kes ve sabah Na⁺ + ALT/AST bak!',
        '3. Dev Böbrek / Karaciğer = Gebe Benzeri Fizyoloji: Masif nefromegali/polikistik karaciğer IVC’ye basar (15° sol tilt!), FRC’yi düşürür (hızlı desatürasyon!) ve GERD/dolu mide yapar (modifiye RSI!).',
        '4. ARPKD (ORPHA:731) = Böbrek + Portal Hipertansiyon: Çocuk/genç ARPKD hastasında konjenital hepatik fibrozis, özofagus varisi (kör NG/TEE ✕!) ve hipersplenizm (trombositopeni!) eşlik eder.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU’da Akut İntrakraniyal Anevrizma Rüptürü (SAK) veya Masif Kist Kanaması Şüphesi',
    subtitle: 'ADPKD hastasında ani SKB sıçraması sonrası bilinç kaybı/anizokori/şiddetli baş ağrısı veya açıklanamayan hemorajik şok',
    triggers: [
      'Entübasyon veya ekstübasyonda ani SKB > 180–200 mmHg piki (sessiz berry anevrizma rüptürü!)',
      'Masif nefromegalide kaba pozisyonlama, yüksek laparoskopik IAP veya antikoagülan/NSAİİ ile retroperitoneal kist rüptürü',
    ],
    recognition: [
      'SAK / ANEVRİZMA RÜPTÜRÜ: Anestezi altında ani Cushing yanıtı (hipertansiyon + bradikardi), açıklanamayan pupil dilatasyonu/anizokori, uyanmada gecikme veya PACU’da “hayatının en şiddetli baş ağrısı” + bilinç bulanıklığı.',
      'MASİF KİST KANAMASI: Açıklanamayan taşikardi/hipotansiyon, hemoglobin düşüşü, yan lojda gerginlik/büyüme veya Foley sondada yoğun pıhtılı makroskopik hematüri.',
    ],
    immediateSteps: [
      '1. SAK ŞÜPHESİNDE DERHAL KB KONTROLÜ: Ani hipertansiyonu titre IV Nikardipin veya Esmolol ile SKB < 140–150 mmHg aralığına indir (hipotansiyondan kaçın!), normokapni (PaCO₂ 35 mmHg) ve baş 30° nötral elevasyon sağla.',
      '2. ACİL NÖROGÖRÜNTÜLEME & BEYİN CERRAHİSİ: Hava yolu güvenliğini sağla (GKS ≤ 8 ise entübe et), kontrastsız acil kranial BT ve beyin cerrahisi/girişimsel radyoloji konsültasyonu iste.',
      '3. MASİF KİST KANAMASINDA RESÜSİTASYON: Geniş IV erişim, kan/ürün hazırlığı, koagülasyon/ROTEM düzeltmesi, antikoagülan/NSAİİ durdurulması ve acil üroloji/girişimsel radyoloji (selektif renal arter embolizasyonu) aktivasyonu.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=icp-crisis',
    portalEmergencyLabel: 'KİBAS / Akut İntrakraniyal Kriz Acil Protokolü',
  },
  quickChecklist: [
    'Ailede/hastada serebral berry anevrizma öyküsü tarandı; entübasyon ve ekstübasyonda SKB pikini önleyecek Esmolol/Remifentanil/Lidokain hazırlandı',
    'Tolvaptan kullanımı sorgulandı (kullanıyorsa 24–48 sa önce kesildi, ameliyat sabahı Na⁺ ve ALT/AST doğrulandı)',
    'Masif nefromegali/polikistik karaciğer için 15° sol lateral tilt, GERD/modifiye RSI ve kist travmasını önleyen nazik pozisyonlama planlandı',
    'NSAİİ ve HES kesinlikle yasaklandı; eGFR/SDBY/AVF durumu ve kardiyak (EKG/TTE: MVP, LVH, aort kökü) + ARPKD (varis/trombosit) değerlendirmesi yapıldı',
    'Organ-bağımsız ajanlar (Remifentanil/Fentanil, Sisatrakuryum), kantitatif TOF ≥ 0,95 ve öksürüksüz yumuşak ekstübasyon sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (AVF Koruma & HD Penceresi)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Hipertansiyon (Perioperatif KB Yönetimi & Antihipertansif Stratejiler)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'KVS',
    },
    {
      label: 'Hipernatremi (Tolvaptan Akvaretik Poliüri & Serbest Su Açığı Yönetimi)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (ARPKD Konjenital Hepatik Fibrozis & Varis Koruması)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepato',
    },
    {
      label: 'Renal Transplantasyon (ADPKD’de Nefrektomi & Nakil Sonrası Anestezi)',
      href: '#arac=comorbidities&sub=renal-transplant',
      badge: 'Renal',
    },
    {
      label: 'KİBAS / Akut İntrakraniyal Kriz Acil Protokolü (Berry Anevrizma Rüptürü)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil',
    },
    {
      label: 'Esmolol Protokolü (Anevrizma Korumasında Laringoskopi/Ekstübasyon KB Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Serebral Anevrizmada Titre SKB Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (ADPKD’de Kist Kanaması & ABH Kontrendikasyonu)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease (ADPKD). Kidney Int. 2025;107(2S):S1–S239.',
      type: 'guideline',
      note: 'İntrakraniyal anevrizma taraması, kan basıncı hedefleri, Tolvaptan yönetimi (akvaretik poliüri/hipernatremi/hepatotoksisite) ve ekstra-renal tutulumlar.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Polycystic Kidney Disease & Orphanet ORPHA:730 (ADPKD) / ORPHA:731 (ARPKD).',
      type: 'textbook',
      note: 'Berry anevrizma hemodinamik kontrolü, masif nefromegali/IVC basısı/GERD, MVP/aort kökü dilatasyonu ve ARPKD konjenital hepatik fibrozis anestezi kuralları.',
    },
  ],
};
