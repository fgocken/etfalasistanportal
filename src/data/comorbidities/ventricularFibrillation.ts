import { ComorbidityDefinition } from '../../types/comorbidities';

export const ventricularFibrillation: ComorbidityDefinition = {
  id: 'ventricular-fibrillation',
  name: 'Ventriküler Fibrilasyon (VF — Kaba & İnce VF · Perioperatif Kardiyak Arrest)',
  englishName:
    'Ventricular Fibrillation (Coarse & Fine VF / Perioperative Cardiac Arrest) — Immediate Defibrillation, High-Quality CPR, DSED & Post-ROSC',
  shortCode: 'Ventriküler Fibrilasyon',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Ventriküler Fibrilasyon',
    'Ventricular Fibrillation',
    'VF',
    'VFib',
    'Kaba VF',
    'İnce VF',
    'Kardiyak Arrest',
    'Defibrilasyon',
    'Refrakter VF',
    'DSED',
    'ROSC',
    'Aritmi',
  ],
  tags: [
    { label: 'ANINDA 200 J ASENKRON DEFİBRİLASYON + KPR!', tone: 'rose' },
    { label: 'Volatili Kapat · %100 O₂ · 10 Soluk/dk (Hiperventile Etme!)', tone: 'amber' },
    { label: 'İnce VF ≠ Asistol (≥ 2 Derivasyon & Kazanç Kontrol!)', tone: 'indigo' },
    { label: 'Refrakter VF: Vektör Değişimi / DSED (DOSE-VF)', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · AHA ACLS · ERC ALS · ESC VA/SCD 2022 · DOSE-VF (NEJM 2022) · Stoelting’s 8. Baskı',
  summary:
    'Ventriküler fibrilasyon (VF), ventrikül miyokardında organize elektriksel ve mekanik aktivitenin tamamen kaybolduğu, kalp debisinin **sıfıra** düştüğü ölümcül kardiyak arrest ritmidir; EKG’de P, QRS ve T dalgaları yoktur, yalnızca kaotik düzensiz dalgalanmalar (**Kaba VF** > 3 mm veya **İnce VF** 1–2 mm) görülür. **Defibrilasyondaki her 1 dakikalık gecikme sağkalımı %7–10 azaltır!** Ameliyathanedeki en büyük avantaj tanıklı monitörize arrest olmasıdır: volatil anestezikleri anında kapatıp %100 O₂’ye geçerken **derhal 200 J bifazik asenkron defibrilasyon** (SYNC KAPALI!) ve kesintisiz yüksek kaliteli KPR (`100–120/dk`, `EtCO₂ > 10–20 mmHg`, `10 soluk/dk` — hiperventilasyon YAPMA!) başlatılır; eşzamanlı anesteziye özgü geri döndürülebilir nedenler (**5H/5T + Süksinilkolin hiperkalemisi, Malign Hipertermi, LAST/Bupivakain, Anafilaksi, Masif Kanama, Hava Embolisi**) taranır.',
  redFlagBanner: {
    title: 'KRİTİK ACİL KURALLARI — SANİYELER HAYAT KURTARIR',
    message:
      '1) VF = ANINDA 200 J BIFAZİK ASENKRON DEFİBRİLASYON (SYNC TUŞU MUTLAKA KAPALI!) + KESİNTİSİZ KPR — İLAÇ HAZIRLAMAK İÇİN ŞOKU ASLA GECİKTİRME! 2) VOLATİL ANESTEZİKLERİ DERHAL KAPAT + %100 O₂ VER — AMA HİPERVENTİLE ETME (10 SOLUK/DK: AŞIRI VENTİLASYON VENÖZ DÖNÜŞÜ & KORONER PERFÜZYONU ÖLDÜRÜR)! 3) İNCE VF’Yİ TEK DERİVASYONDA ASİSTOL SANIP ŞOKSUZ BIRAKMA — EN AZ 2 DERİVASYON VE KAZANÇ (GAIN) KONTROL ET! 4) BUPİVAKAİN / LAST KAYNAKLI VF’DE STANDART 1 mg ADRENALİN VERME (≤ 1 mcg/kg KÜÇÜK DOZ + %20 LİPİD EMÜLSİYONU — LİDOKAİN & VAZOPRESİN YASAK)!',
  },
  ecgStrips: [
    {
      patternId: 'vf-coarse',
      tabLabel: 'Kaba VF (Yüksek Şok Başarısı)',
      title: 'Kalibreli EKG — Kaba Ventriküler Fibrilasyon (Coarse VF · > 3 mm)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'Nabız: YOK · Kardiyak Debi: 0',
      keyFinding: 'P, QRS ve T Dalgası Yok · Yüksek Amplitüdlü (> 0,3 mV) Kaotik Dalgalanma · ANINDA 200 J DEFİB!',
      metrics: [
        { label: 'Organize QRS / Nabız', value: 'YOK (Kardiyak Arrest — Arter Trasesi Düz!)', highlight: true },
        { label: 'Amplitüd', value: 'Kaba VF (> 3 mm / > 0,3 mV) · Erken Evre Yüksek Şok Yanıtı', highlight: true },
        { label: 'İlk Müdahale', value: 'ANINDA 200 J Bifazik Asenkron Şok (SYNC KAPALI!) + KPR' },
        { label: 'KPR Hedefi', value: '100–120/dk · 5–6 cm · EtCO₂ > 10–20 mmHg · 10 Soluk/dk' },
      ],
      caption:
        'Kaba VF, miyokard ATP depolarının henüz tamamen tükenmediği erken evreyi gösterir ve ilk 1–2 dakika içinde uygulanan asenkron 200 J defibrilasyona en yüksek yanıtı verir. Müdahale geciktikçe Kaba VF dakikalar içinde İnce VF’ye ve ardından Asistole çöker!',
    },
    {
      patternId: 'vf-fine',
      tabLabel: 'İnce VF (“Asistol Tuzağı!”)',
      title: 'Kalibreli EKG — İnce Ventriküler Fibrilasyon (Fine VF · 1–2 mm · Asistol Tuzağı!)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'Nabız: YOK · Uzamış / İskemik VF',
      keyFinding: 'Düşük Amplitüdlü (1–2 mm) Kaotik Titreşim — Tek Derivasyonda Asistol Sanılabilir!',
      metrics: [
        { label: 'Klinik Tuzak', value: 'Tek Derivasyonda / Düşük Kazançta ASİSTOL Sanılabilir!', highlight: true },
        { label: 'Doğrulama Kuralı', value: 'Kablo/Elektrot + Kazanç (Gain) + ≥ 2 Derivasyonda Bak!', highlight: true },
        { label: 'Strateji', value: 'Yüksek Kaliteli KPR (Miyokardı Perfüze Et → Kaba VF!) + Şok' },
        { label: 'Prognoz', value: 'Uzamış hipoksi/iskemi göstergesi — 5H/5T’yi hızla çöz!' },
      ],
      caption:
        'İnce VF (1–2 mm) düşük kazançta veya tek derivasyonda düz çizgi (asistol) gibi görünebilir. Şüpheli asistolde her zaman kabloları, kazancı ve ikinci bir derivasyonu kontrol et; net İnce VF saptandığında kesintisiz kaliteli KPR (koroner perfüzyonu artırarak Kaba VF’ye çevirir) ve 200 J defibrilasyon uygulanır.',
    },
  ],
  cockpitHighlights: [
    {
      label: '0. Saniye Müdahale',
      value: '200 J ASENKRON ŞOK (SYNC KAPALI!)',
      detail: 'Tanıklı monitörize VF’de defibrilatör bağlıysa hemen şok (gerekirse ilk 3 ardışık şok — ERC ALS), sonra 2 dk KPR!',
      tone: 'rose',
    },
    {
      label: 'ACLS İlaç Zamanlaması',
      value: '2. ŞOK: ADRENALİN 1 mg · 3. ŞOK: AMİODARON 300 mg',
      detail: 'Adrenalin 3–5 dk’da bir; Amiodaron 300 → 150 mg (veya Lidokain 1–1,5 mg/kg); MgSO₄ sadece Torsades’te!',
      tone: 'amber',
    },
    {
      label: 'Anestezi KPR & EtCO₂',
      value: 'VOLATİL KAPAT · 10 SOLUK/DK · EtCO₂ İZLE',
      detail: 'EtCO₂ < 10 mmHg → kompresyonu iyileştir! EtCO₂ ani > 35–40 mmHg sıçraması = ERKEN ROSC İŞARETİ!',
      tone: 'sky',
    },
    {
      label: 'Refrakter VF (DOSE-VF)',
      value: '3 ŞOKA DİRENÇLİ → VEKTÖR DEĞİŞİMİ / DSED',
      detail: 'Pedleri anterolateral → anteroposterior değiştir (Vektör Değişimi) veya çift defibrilatör ardışık şok (DSED)!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'KPR Kapnografi Hedefi (EtCO₂)',
      direction: 'up',
      target: 'EtCO₂ ≥ 10–20 mmHg (Ani > 35–40 mmHg sıçrama = ROSC!)',
      rationale:
        'EtCO₂, göğüs kompresyonuyla sağlanan pulmoner kan akımı ve kardiyak debinin en objektif anlık göstergesidir; < 10 mmHg ise kompresyon derinliği/hızı/kurtarıcı değişimi anında düzeltilir.',
    },
    {
      parameter: 'KPR Diyastolik Kan Basıncı (İnvaziv Arter Varsa!)',
      direction: 'up',
      target: 'Kompresyon Relaksasyon (Diyastolik) Basıncı > 20–25 mmHg',
      rationale:
        'Koroner perfüzyon basıncı (CPP = Aortik Diyastolik − RA Basıncı) ≥ 15–20 mmHg olmadan VF’nin organize ritme dönmesi (ROSC) neredeyse imkânsızdır.',
    },
    {
      parameter: 'Entübe KPR Ventilasyonu',
      direction: 'down',
      target: '10 soluk/dk (6 saniyede 1 soluk · ~500 mL · %100 O₂ · PEEP = 0–5)',
      rationale:
        'Hiperventilasyon intratorasik basıncı artırarak sağ kalbe venöz dönüşü ve koroner perfüzyonu dramatik biçimde düşürür; ROSC sonrası SpO₂ %94–98’e titre edilerek hiperoksiden kaçınılır.',
    },
    {
      parameter: 'ROSC Sonrası Hedefler (Post-Arrest)',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg · SpO₂ %94–98 · PaCO₂ 35–45 mmHg · Isı < 37,5 °C · K⁺ ≥ 4,0',
      rationale:
        'Post-arrest beyin ve miyokard hasarını sınırlamak için hipotansiyon, hiperoksi, hipokapni ve ateşten (> 37,5 °C — TTM2!) mutlak kaçınılır.',
    },
  ],
  pathophysiologyPoints: [
    'Elektrofizyolojik Çöküş: Miyokardda çoklu kaotik re-entry dalgacıkları saniyede yüzlerce kez düzensiz ateşlenerek ventriküllerin koordine kasılmasını tamamen durdurur (kalp debisi = 0). 3–4 dakika içinde derin serebral ve miyokardiyal ATP tükenmesi başlar; **Kaba VF** hızla **İnce VF**’ye ve **Asistole** çöker.',
    'Ameliyathanede VF’nin Başlıca Nedenleri: Genel toplumda 1. neden akut koroner oklüzyon (MI) iken, ameliyathanede ek olarak anesteziye özgü hızla geri döndürülebilir nedenler ön plandadır: **Süksinilkolin hiperkalemisi** (yanık, spinal kord hasarı, immobilizasyon, nöromusküler hastalık, KBH), **Malign Hipertermi** (hiperkalemik VF!), **Lokal Anestezik Sistemik Toksisitesi (LAST — Bupivakain!)**, **hipoksi/devre kopması**, **masif kanama**, **yüksek katekolamin + R-on-T** (senkronizasyonu unutulmuş kardiyoversiyon!), **pre-eksite WPW AF’de AV bloker** ve **intrakardiyak kateter/SVK üzerinden elektrik mikroşoku**!',
    'Refrakter VF & DOSE-VF Çığırı (NEJM 2022): Standart anterolateral pedlerle 3 şoka rağmen süren refrakter VF’de (genellikle sol ventrikül posterolateral duvarının yetersiz defibrilasyon akımı alması nedeniyle!) pedleri **anteroposterior** konuma almak (**Vektör Değişimi**) veya 2 defibrilatörle ardışık şok (**DSED**) uygulamak sağkalımı belirgin artırır.',
  ],
  severityClassification: {
    title: 'VF Klinik Senaryoları & Perioperatif Anlamı (AHA / ERC / ESC 2022)',
    rows: [
      {
        stage: 'Tanıklı Monitörize İntraoperatif Kaba VF (İlk < 1–2 dk)',
        criteria: 'Yüksek amplitüdlü (> 3 mm) kaotik VF · Arter trasesi düz · EtCO₂ ani çöküş',
        anestheticImplication:
          'En yüksek sağkalım şansı! Volatil kapat + %100 O₂ + **ANINDA 200 J asenkron defibrilasyon** (pedler bağlıysa ilk 3 ardışık şok denenebilir — ERC ALS) + kesintisiz KPR + anesteziye özgü neden taraması.',
      },
      {
        stage: 'İnce VF (1–2 mm) veya Refrakter VF (≥ 3 Şoka Dirençli)',
        criteria: 'Düşük amplitüdlü VF (asistol tuzağı!) veya 3 şok + Amiodaron/Adrenaline rağmen süren VF',
        anestheticImplication:
          'İnce VF’de yüksek kaliteli KPR + şok; refrakter VF’de **Vektör Değişimi (AP pedler) / DSED (DOSE-VF)**, altta yatan **5H/5T + LAST / Hiperkalemi / Akut MI (acil anjiyo!)** ve uygunsa **ECPR (VA-ECMO)** değerlendirilir.',
      },
      {
        stage: 'Geçirilmiş VF Arresti Öyküsü (Sekonder Koruma ICD Taşıyan Elektif Hasta)',
        criteria: 'Önceki VF’den sağ çıkmış · İmplante ICD · Altta yatan KAH, HFrEF veya kanalopati (LQTS/Brugada/CPVT)',
        anestheticImplication:
          'Stabilse elektif cerrahi yapılabilir: güncel ICD sorgulaması (< 6 ay), altta yatan etiyolojiye özel koruma (iskemi/LQTS/Brugada), koter/mıknatıs planı, **eksternal pedler**, invaziv arter ve K⁺ ≥ 4,2 / Mg²⁺ ≥ 2,0!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'VF’de SYNC Tuşu MUTLAKA KAPALI Olmalıdır — Tek Bir Saniye Gecikmeden 200 J Defibrilasyon!',
      content:
        'Senkronize (SYNC) mod açık bırakılırsa defibrilatör VF’de R dalgası bulamadığı için **şok düğmesine bastığında ateşlemez!** Her VF şokunda asenkron **200 J bifazik** doğrula ve şoktan hemen sonra nabız aramadan **anında 2 dk kesintisiz göğüs kompresyonuna** geç!',
    },
    {
      number: 2,
      title: '“Monitöre Değil Hastaya & Arter Trasesine Bak” — Artifakt (Titreme / Diş Fırçalama / Koter) Tuzağı!',
      content:
        'Uyanık/hafif anestezili hastada titreme, gevşek elektrot veya monopolar elektrokoter monitörde birebir **VF taklidi** yapabilir! Hastanın normal arteriyel dalga formu, normal EtCO₂’si ve SpO₂ pletismografisi duruyorsa şoklama — önce **arter trasesi/nabız + kabloları** doğrula!',
    },
    {
      number: 3,
      title: 'Anestezide VF = “Özel 4 Toksik/Metabolik Acili” Anında Aklına Getir!',
      content:
        'Standart 5H/5T’ye ek olarak ameliyathanede aniden VF çıktıysa hemen sor: (1) **Az önce Süksinilkolin verildi mi?** → Hiperkalemik VF (**IV Kalsiyum Klorür/Glukonat + İnsülin/Dekstroz + NaHCO₃**), (2) **EtCO₂ tırmandı + rijidite var mı?** → **Malign Hipertermi (Dantrolen!)**, (3) **Yakın zamanda Bupivakain/Ropivakain bloğu yapıldı mı?** → **LAST (%20 Lipid Emülsiyonu + küçük doz Adrenalin!)**, (4) **Antibiyotik/NMB sonrası mı?** → **Anafilaksi**!',
    },
    {
      number: 4,
      title: 'Refrakter VF’de (≥ 3 Şok) Aynı Yerde Aynı Şoku Tekrarlayıp Durma — Ped Vektörünü Değiştir (DOSE-VF)!',
      content:
        '3 standart anterolateral şok + Adrenalin + Amiodaron/Lidokaine rağmen VF sürüyorsa, defibrilatör pedlerini **anteroposterior (AP)** konuma kaydır (**Vektör Değişimi**) veya ikinci defibrilatörle **DSED** uygula ve eşzamanlı geri döndürülebilir nedeni (acil koroner anjiyo / ECPR) devreye sok!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Geçirilmiş VF (Sekonder Koruma ICD) Hastasının Kronik β-Bloker / Amiodaron / Meksiletin Tedavisi',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kesilmesi perioperatif ventriküler fibrilasyon nüksü ve ICD şok fırtınası riskini belirgin artırır.',
      },
    ],
    avoid: [
      {
        agent: 'VF Sırasında Volatil Anesteziklerin Açık Bırakılması & Hiperventilasyon (> 10–12 Soluk/dk)',
        detail:
          'Volatiller miyokard depresyonunu ve vazoplejiyi derinleştirir; hiperventilasyon intratorasik basıncı artırarak koroner perfüzyonu ve ROSC şansını öldürür!',
        alternative: 'Volatilleri anında kapat + yüksek akımla %100 O₂ yıka + 10 soluk/dk kontrollü ventilasyon',
      },
      {
        agent: 'LAST (Bupivakain) Kaynaklı VF’de Standart Yüksek Doz Adrenalin (1 mg), Vazopresin, KKB, β-Bloker veya Lidokain',
        detail:
          'Yüksek doz Adrenalin (> 1 mcg/kg) LAST’ta lipid resüsitasyonunu bozar ve refrakter VF’yi ağırlaştırır; Lidokain ek lokal anestezik toksisitesi ekler!',
        alternative: '%20 Lipid Emülsiyonu (1,5 mL/kg bolus → 0,25 mL/kg/dk) + küçük doz Adrenalin (≤ 1 mcg/kg) + Amiodaron',
      },
      {
        agent: 'Rutin Sodyum Bikarbonat veya Rutin Kalsiyum (Hiperkalemi / Hipermagnezemi / KKB Toksisitesi Yoksa!)',
        detail:
          'Gereksiz rutin NaHCO₃ hücre içi paradoksal asidoz ve koroner perfüzyon düşüşüne, rutin Ca²⁺ ise iskemik miyokard hasarına yol açar (yalnızca hiperkalemi/TCA/KKB/MH gibi özel endikasyonlarda ver!).',
        alternative: 'Yüksek kaliteli KPR + erken defibrilasyon + nedene yönelik hedefli tedavi',
      },
    ],
    caution: [
      {
        agent: 'Süksinilkolin (Yanık, İmmobilizasyon, Nöromusküler Hastalık, Spinal Kord Hasarı, Ağır KBH/Hiperkalemi)',
        detail:
          'Ekstrajunksiyonel ACh reseptör up-regülasyonu üzerinden saniyeler içinde masif K⁺ salınımı ve refrakter **hiperkalemik VF arresti** tetikler (Roküronyum kullan!).',
      },
      {
        agent: 'İntrakardiyak / Santral Kateter Üzerinden Mikroşok & Topraklama Hataları',
        detail:
          'Sağ atriyum/ventriküle uzanan sıvı dolu kateter veya geçici pacing teli üzerinden yalnızca **10–100 mikroamper** akım kaçağı dahi doğrudan VF tetikleyebilir — elektrik güvenliği ve izole ekipman şarttır!',
      },
    ],
    preferred: [
      {
        agent: 'Refrakter VF ACLS İlaçları: Adrenalin 1 mg IV (2. Şok Sonrası, 3–5 dk’da Bir) + IV Amiodaron 300 mg (3. Şok Sonrası; Tekrar 150 mg) veya IV Lidokain 1–1,5 mg/kg',
        detail: 'Amiodaron ve Lidokain şoka dirençli VF’de defibrilasyon eşiğini düşürerek ROSC oranını artırır (ALPS çalışması!).',
      },
      {
        agent: 'Özel Neden Antidotları: Hiperkalemi = IV CaCl₂ 1 g + İnsülin/Dekstroz · LAST = %20 Lipid Emülsiyonu · MH = Dantrolen 2,5 mg/kg · Torsades = IV MgSO₄ 2 g',
        detail: 'Anesteziye özgü VF nedenlerinde spesifik antidot olmadan tek başına defibrilasyon başarısız kalır!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif / Yakın Dönem VF Arresti veya Nedeni Aydınlatılmamış VF Öyküsü (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİ MUTLAKA ERTELENİR',
      detail:
        'Koroner anjiyografi/revaskülarizasyon, yapısal/genetik etiyoloji (LQTS/Brugada/CPVT) aydınlatılması ve sekonder koruma ICD implantasyonu tamamlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Eski VF Öyküsü — Etiyoloji Tedavi Edilmiş, Sekonder Koruma ICD Takılı & Stabil (> 6 Ay Şok Yok)',
      decision: 'proceed',
      decisionLabel: 'ICD PLANI, EKSTERNAL PEDLER & ARTERLE İLERLENEBİLİR',
      detail:
        'Güncel ICD sorgulaması (< 6 ay), bipolar koter, önceden yapıştırılmış eksternal defibrilatör pedleri ve elektrolit optimizasyonuyla elektif cerrahi yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Geçirilmiş VF/ani kardiyak arrest öykülü elektif hastada **arrest nedeni** (akut MI, HFrEF, LQTS, Brugada, CPVT, idiyopatik VF), nörolojik durum, **ICD kartı/sorgulaması (< 6 ay)** ve son şok tarihi mutlaka belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: İskemi, bazal QTc, Brugada V1–V2 paterni ve QRS genişliği.',
        'Serum **K⁺** (hedef ≥ 4,2–4,5), **Mg²⁺** (hedef ≥ 2,0), Ca²⁺, kreatinin, Hb ve güncel **TTE (LVEF)**.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Altta yatan etiyolojiye (KAH/HFrEF, LQTS, Brugada veya CPVT) uygun kardiyostabil anestezi seçilir; **eksternal defibrilatör pedleri indüksiyon öncesi yapıştırılır** ve koter/ICD protokolü uygulanır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG, **invaziv arteriyel kateter** (gerçek nabız/koter EMI ayrımı ve KPR sırasında diyastolik koroner perfüzyon takibi!) ve sürekli **kapnografi (EtCO₂)**.',
      ],
      inductionAndMaintenance: [
        'Süksinilkolin hiperkalemi riski olan hastada kesinlikle kullanılmaz; K⁺/Mg²⁺, oksijenasyon, normokapni ve koroner perfüzyon basıncı titizlikle korunur.',
      ],
      emergenceAndExtubation: [
        'Sakin, ağrısız, normotermik ekstübasyon; kapatılan ICD antitaşikardi tedavisi PACU’da monitör altında yeniden aktive edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İntraoperatif VF → ROSC sağlanan her hasta derhal **Yoğun Bakım Ünitesine (YBÜ)** alınır: 12-derivasyon EKG (STEMI → acil kateter lab!), SpO₂ %94–98, PaCO₂ 35–45 mmHg, OAB ≥ 65 mmHg, ateşten kaçınma (< 37,5 °C), elektrolit düzeltimi ve nöroprognostikasyon planlanır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Ventriküler Fibrilasyon (VF) Kardiyak Arrest Protokolü (AHA / ERC / DOSE-VF)',
    subtitle: 'ANINDA 200 J Asenkron Defibrilasyon + Yüksek Kaliteli KPR + Volatil Kapat + Anestezik Nedenleri Tara!',
    triggers: [
      'Akut miyokard iskemisi / koroner oklüzyon veya ağır hipoksi / masif kanama',
      'Süksinilkolin hiperkalemisi, Malign Hipertermi veya LAST (Bupivakain toksisitesi)',
      'Uzun QTc / Torsades, R-on-T (senkronize edilmemiş şok!), pre-eksite WPW AF’de AV bloker veya elektrik mikroşoku',
    ],
    recognition: [
      'EKG’de P/QRS/T olmadan kaotik Kaba veya İnce VF + **arteriyel dalga formunun düz çizgiye düşmesi** + **EtCO₂’nin aniden çökmesi** + nabızsızlık!',
      'Not: Arter trasesi ve EtCO₂ normalse önce elektrot/koter/titreme artifaktını dışla!',
    ],
    immediateSteps: [
      '1) **0. SANİYE — ÇAĞIR & ŞOKLA:** Cerrahiyi durdur, acil yardım & defibrilatör çağır, **VOLATİLLERİ KAPAT + %100 O₂** aç, **SYNC KAPALI 200 J BIFAZİK DEFİBRİLASYON** uygula! (Pedler bağlı değilse pedler gelene kadar anında göğüs kompresyonuna başla; pedler halihazırda bağlı tanıklı VF’de ilk 3 ardışık şok denenebilir — ERC ALS!).',
      '2) **KESİNTİSİZ YÜKSEK KALİTELİ KPR (2 dk Döngüler):** 100–120/dk hız, 5–6 cm derinlik, tam göğüs geri çekilmesi, her 2 dk’da kurtarıcı değişimi; entübe hastada **10 soluk/dk (hiperventile ETME!)**; **EtCO₂ > 10–20 mmHg** hedefle!',
      '3) **2. ŞOK SONRASI — ADRENALİN:** **1 mg IV Adrenalin** (her 3–5 dk’da bir). *(⚠️ Bupivakain/LAST kaynaklı VF’de 1 mg yerine **≤ 1 mcg/kg** küçük doz + derhal **%20 Lipid Emülsiyonu 1,5 mL/kg bolus → 0,25 mL/kg/dk**!)*',
      '4) **3. ŞOK SONRASI — ANTİARİTMİK & VEKTÖR DEĞİŞİMİ:** **IV Amiodaron 300 mg bolus** (5. şokta **150 mg**) VEYA **IV Lidokain 1–1,5 mg/kg**; şoka dirençli **refrakter VF’de** pedleri **anteroposterior** konuma taşı (**Vektör Değişimi**) veya çift defibrilatörle **DSED** uygula (DOSE-VF)!',
      '5) **ANESTEZİYE ÖZGÜ 5H / 5T & POST-ROSC:** Hiperkalemi (**CaCl₂ 1 g + İnsülin/Dekstroz**), Malign Hipertermi (**Dantrolen**), Pnömotoraks/Tamponad (**POCUS/dekompresyon**), Masif Kanama, Akut MI (acil anjiyo) / ECPR değerlendir; **EtCO₂ ani > 35–40 mmHg sıçrarsa** nabız & ROSC kontrol et → YBÜ post-arrest bakım!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyak Arrest Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'vf-dose-vf-and-fine-vf-pearls',
      title: 'Güncel Resüsitasyon Kanıtları: DOSE-VF (NEJM 2022) · İnce VF Tuzağı · EtCO₂ ROSC',
      badge: 'DOSE-VF & ACLS',
      tone: 'rose',
      items: [
        'Refrakter VF’de DOSE-VF Çalışması (NEJM 2022): 3 standart anterolateral şoka dirençli refrakter VF’de, pedleri **anteroposterior** konuma değiştirerek şoklamak (**Vektör Değişimi**: sağkalım %21,7 vs %13,3) veya iki defibrilatörle ardışık şok (**DSED**: sağkalım %30,4 vs %13,3) standart defibrilasyona göre dramatik üstünlük göstermiştir!',
        'İnce VF vs Asistol — “Kablo · Kazanç · 2. Derivasyon” Kuralı: Düz çizgiye benzeyen bir monitörde hemen “asistol” deyip şoktan vazgeçmeden önce (1) elektrot bağlantısını, (2) EKG kazancını (gain ↑) ve (3) en az 2 farklı derivasyonu kontrol et — şoklanabilir İnce VF’yi atlama!',
        'Ameliyathanede EtCO₂’nin 2 Süper Gücü: (1) Kompresyon sırasında **EtCO₂ < 10 mmHg** ise göğüs kompresyonu yetersizdir (derinliği/ellerin yerini/kurtarıcıyı değiştir!), (2) Kompresyon sürerken **EtCO₂’nin aniden > 35–40 mmHg’ye fırlaması** kompresyonu durdurmadan önce **ROSC’un en erken ve güvenilir işaretidir**!',
      ],
    },
  ],
  quickChecklist: [
    'Monitör artifaktı (koter/titreme/elektrot) arter trasesi ve EtCO₂ ile hızla dışlandı; gerçek VF’de SYNC KAPALI 200 J asenkron defibrilasyon anında uygulandı.',
    'Volatil anestezikler kapatıldı, %100 O₂ yüksek akımla açıldı ve hiperventilasyondan kaçınılarak 10 soluk/dk ventilasyon + 100–120/dk KPR (EtCO₂ > 10–20 mmHg) sürdürüldü.',
    '2. şok sonrası Adrenalin 1 mg (LAST’ta ≤ 1 mcg/kg + %20 Lipid!), 3. şok sonrası Amiodaron 300 mg (veya Lidokain) ve refrakter VF’de Vektör Değişimi (AP) / DSED uygulandı.',
    '5H/5T + anesteziye özgü nedenler (Süksinilkolin hiperkalemisi, Malign Hipertermi, LAST, Anafilaksi, Masif Kanama, Hava Embolisi) eşzamanlı tarandı ve tedavi edildi.',
    'ROSC sonrası 12-derivasyon EKG (acil anjiyo?), SpO₂ %94–98, PaCO₂ 35–45 mmHg, OAB ≥ 65 mmHg, ateş kontrolü (< 37,5 °C) ve YBÜ devri sağlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyak Arrest Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Lokal Anestezik Sistemik Toksisitesi (LAST — %20 Lipid)', href: '#arac=emergencies&sub=last', badge: 'Acil' },
    { label: 'Malign Hipertermi (Hiperkalemik VF!)', href: '#arac=emergencies&sub=malignant-hyperthermia', badge: 'Acil' },
    { label: 'Ventriküler Taşikardi (Nabızsız / Polimorfik VT)', href: '#arac=comorbidities&sub=ventricular-tachycardia', badge: 'Komorbidite' },
    { label: 'Wolff-Parkinson-White (Pre-Eksite AF → VF Tuzağı!)', href: '#arac=comorbidities&sub=wolff-parkinson-white', badge: 'Komorbidite' },
    { label: 'Prematüre Ventriküler Kompleksler (R-on-T → VF!)', href: '#arac=comorbidities&sub=premature-ventricular-complexes', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'trial',
      citation:
        'Cheskes S, Verbeek PR, Drennan IR, et al. Defibrillation Strategies for Refractory Ventricular Fibrillation (DOSE-VF). N Engl J Med. 2022;387(21):1947–1956.',
      note: 'Refrakter VF’de Vektör Değişimi (AP defibrilasyon) ve Çift Ardışık Eksternal Defibrilasyonun (DSED) standart defibrilasyona karşı anlamlı sağkalım üstünlüğü.',
    },
    {
      type: 'guideline',
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997–4126.',
      note: 'VF/ani kardiyak arrest akut yönetimi, sekonder koruma ICD ve elektriksel fırtına yaklaşımı.',
    },
    {
      type: 'guideline',
      citation:
        'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: Adult Basic and Advanced Life Support: AHA Guidelines for CPR and Emergency Cardiovascular Care (2020 & 2024 Focused Updates). Circulation. 2020;142(16_suppl_2):S366–S468.',
      note: 'Erken defibrilasyon, yüksek kaliteli KPR (EtCO₂, 10 soluk/dk), Adrenalin/Amiodaron/Lidokain zamanlaması ve ROSC sonrası bakım.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Perioperatif VF etiyolojisi (hipoksi, hiperkalemi, LAST, MH, mikroşok), volatil kesilmesi ve resüsitasyon yönetimi.',
    },
  ],
};
