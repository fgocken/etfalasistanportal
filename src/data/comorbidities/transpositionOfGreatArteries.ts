import { ComorbidityDefinition } from '../../types/comorbidities';

export const transpositionOfGreatArteries: ComorbidityDefinition = {
  id: 'transposition-of-great-arteries',
  name: 'Büyük Arter Transpozisyonu (TGA · d-TGA & ccTGA)',
  englishName: 'Transposition of the Great Arteries (ORPHA:860 / ORPHA:216694) — Arterial Switch, Mustard/Senning Systemic RV & ccTGA Management',
  shortCode: 'TGA / ccTGA',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:860',
  aliases: [
    'TGA',
    'd-TGA',
    'ccTGA',
    'L-TGA',
    'Büyük Arter Transpozisyonu',
    'Transposition of the Great Arteries',
    'ORPHA:860',
    'ORPHA:216694',
    'Arteriyel Switch',
    'Jatene',
    'Mustard',
    'Senning',
    'Atriyal Switch',
    'Rastelli',
    'Sistemik Sağ Ventrikül',
    'sRV',
    'ACHD',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:860 · Öksüz Hastalık', tone: 'indigo' },
    { label: 'Mustard/Senning & ccTGA: Sistemik RV!', tone: 'rose' },
    { label: 'ccTGA: Ani Tam AV Blok (~%2/yıl!)', tone: 'amber' },
    { label: 'Jatene ASO: Reimplante Koroner İskemisi', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'Nadir Hastalık & ACHD Kılavuzları · ORPHA:860 / 216694 · ESC ACHD 2020 · AHA/ACC ACHD 2018 · Stoelting’s 8. Baskı',
  summary:
    'Büyük arter transpozisyonu (TGA) tek bir tablo değil, anestezi yönetimi tamamen farklı dört klinik fenotip içerir: (1) Onarılmamış yenidoğan d-TGA (paralel dolaşım — PGE₁ ve acil karışım bağımlı!), (2) Arteriyel Switch (Jatene ASO) sonrası hastalar (normal seri dolaşım, ancak reimplante koroner darlığı/sessiz iskemi, neo-aort yetmezliği ve Lecompte supravalvüler pulmoner darlık riski!), (3) Eski Atriyal Switch (Mustard/Senning) erişkinleri (sistemik sağ ventrikül yetmezliği, baffle darlığı/kaçağı, sinüs düğümü hastalığı ve IART!) ve (4) Konjenital Düzeltilmiş TGA (ccTGA / L-TGA — ORPHA:216694: sistemik RV + spontan tam AV blok!). Yönetimin ilk kuralı hastanın hangi cerrahi/anatomik grupta olduğunu ameliyattan önce %100 netleştirmektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) HASTANIN HANGİ TGA FENOTİPİNDE OLDUĞUNU BİLMEDEN (Arteriyel Switch vs Mustard/Senning vs ccTGA vs Rastelli) ANESTEZİYE BAŞLAMA! 2) MUSTARD/SENNİNG & ccTGA’DA SİSTEMİK SAĞ VENTRİKÜL (sRV) YÜKSEK SVR’Yİ, TAŞİKARDİYİ VE NEGATİF İNOTROPLARI TOLERE ETMEZ — göğüste DEFİBRİLATÖR + EKSTERNAL PACİNG PEDLERİ HAZIR OLMALI (ccTGA’da ani TAM AV BLOK, Mustard/Senning’de hızlı IART/SND!)! 3) MUSTARD/SENNİNG’DE VENÖZ BAFFLE DARLIĞI/TROMBOZU VE BAFFLE KAÇAĞI OLABİLİR — kör SVK/PAC takma, TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ KULLAN! 4) JATENE ASO SONRASI GENÇ HASTADA DAHİ SESSİZ KORONER İSKEMİSİNİ (V5/II ST TAKİBİ!) UNUTMA!',
  },
  cockpitHighlights: [
    {
      label: 'Jatene Arteriyel Switch (ASO)',
      value: 'Reimplante Koroner · Neo-AY · Dal PS',
      detail: 'Normal seri dolaşım (LV → Aort), ama %5–8 reimplante koroner darlığı (sessiz iskemi!) ve Lecompte PS taranır',
      tone: 'sky',
    },
    {
      label: 'Mustard / Senning (Atriyal Switch)',
      value: 'Sistemik RV · Baffle · IART / SND',
      detail: 'sRV yetmezliği & sistemik TY; baffle kaçağında paradoksal hava embolisi, baffle darlığında SVK/PAC riski!',
      tone: 'rose',
    },
    {
      label: 'ccTGA / L-TGA (ORPHA:216694)',
      value: 'Spontan Tam AV Blok · Sistemik RV',
      detail: 'Anormal AV düğüm (~%2/yıl tam blok!) → eksternal pacing pedi hazır; AV düğümü baskılayan ilaçlara dikkat!',
      tone: 'amber',
    },
    {
      label: 'Yenidoğan Onarılmamış d-TGA',
      value: 'Paralel Dolaşım · PGE₁ + Rashkind',
      detail: 'PGE₁ (Alprostadil) KESİNLİKLE KESİLMEZ (apne hazırlığı!); yeterli karışım (ASD/PDA) olmadan ölümcüldür',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Onarılmamış d-TGA (AV Konkordans + VA Diskordans · ORPHA:860): Aort sağ ventrikülden, pulmoner arter sol ventrikülden çıkar → iki ayrı paralel dolaşım oluşur. Yaşam ancak PFO/ASD, PDA veya VSD üzerinden iki devre arasında kan karışımıyla mümkündür (acil PGE₁ + Rashkind balon atriyal septostomi → ilk 1–2 haftada Jatene Arteriyel Switch).',
    'Jatene Arteriyel Switch (ASO — Modern Standart): Büyük arterler ve koroner arterler yer değiştirilir; morfolojik LV tekrar sistemik ventrikül olur. Uzun dönem sağkalım mükemmeldir (>%90), ancak anestezi açısından 3 geç komplikasyon kritiktir: (1) reimplante koroner ostial darlığı/kinklenmesi (denervasyon nedeniyle göğüs ağrısız sessiz iskemi!), (2) neo-aort kökü dilatasyonu / neo-aort yetmezliği, (3) Lecompte manevrası sonrası supravalvüler/dal pulmoner arter stenozu.',
    'Mustard / Senning Atriyal Switch (Erişkin Kohort): İntra-atriyal tünellerle (baffle) venöz dönüş tersine çevrilir, ancak morfolojik SAĞ ventrikül ömür boyu sistemik basınca (sRV) pompalar! 30–40’lı yaşlarda sRV sistolik yetmezliği, ileri sistemik triküspit yetmezliği, baffle darlığı/kaçağı, sinüs düğümü disfonksiyonu (bradikardi) ve ani ölüme yol açabilen hızlı IART (atriyal flutter) çok sıktır.',
    'Konjenital Düzeltilmiş TGA (ccTGA / L-TGA · Çift Diskordans · ORPHA:216694): Hem AV hem VA bağlantılar terstir (RA → LV → PA ve LA → RV → Aort). Kan fizyolojik olarak doğru yere gittiğinden çocuklukta tanı atlanıp erişkinde fark edilebilir; ancak morfolojik RV yine sistemik ventriküldür (sRV yetmezliği + sistemik TY) ve anormal uzun His demeti nedeniyle her yıl ~%2 oranında SPONTAN TAM AV BLOK gelişir!',
  ],
  severityClassification: {
    title: 'TGA’nın 4 Klinik Fenotipi & Perioperatif Anestezi Yaklaşımı (ESC ACHD 2020 · AHA/ACC ACHD 2018)',
    rows: [
      {
        stage: '1. Arteriyel Switch (Jatene ASO) Sonrası d-TGA',
        criteria: 'Morfolojik LV sistemik · Normal SpO₂ · Olası sekeller: reimplante koroner darlığı (%5–8), neo-AY, Lecompte dal PS',
        anestheticImplication:
          'Kompanse olgularda standart genel/rejyonal anestezi iyi tolere edilir; ancak koroner iskemi (5-derivasyon ST takibi, taşikardi/hipotansiyondan kaçınma!) ve dal PS/neo-AY mutlaka TTE’de kontrol edilir.',
      },
      {
        stage: '2. Atriyal Switch (Mustard / Senning) Sonrası d-TGA',
        criteria: 'Morfolojik RV sistemik (sRV) · Sistemik TY · Venöz baffle darlığı/kaçağı · Sinüs düğümü hastalığı (%50+) & IART',
        anestheticImplication:
          'YÜKSEK RİSK! Sabit baffle doluşu nedeniyle taşikardi ve hipovolemi hızla şok yapar; yüksek SVR sRV/sTY’yi kötüleştirir; baffle kaçağında 0,2 µm hava filtresi şart; SVK/PAC öncesi baffle açıklığı doğrulanmalıdır!',
      },
      {
        stage: '3. Konjenital Düzeltilmiş TGA (ccTGA / L-TGA · ORPHA:216694)',
        criteria: 'Çift diskordans · Morfolojik RV sistemik (sRV) · Ebstein benzeri sistemik TY · Spontan Tam AV Blok riski (%30–50 erişkinde)',
        anestheticImplication:
          'Göğüste hazır EKSTERNAL PACİNG / DEFİBRİLATÖR PEDLERİ zorunludur! AV iletimi yavaşlatan ilaçlardan (yüksek doz β-bloker/verapamil/diltiazem/digoksin) kaçın; sRV ve sistemik TY’yi koru.',
      },
      {
        stage: '4. Onarılmamış Yenidoğan d-TGA (veya Rastelli Kondüitli d-TGA)',
        criteria: 'Yenidoğanda paralel dolaşım (PGE₁ + ASD/VSD karışımı zorunlu!) · Rastelli’de RV–PA prostetik kondüiti',
        anestheticImplication:
          'Yenidoğanda PGE₁ kesinlikle kesilmez (apne hazırlığı!), sıfır hava ve PVR/SVR karışım dengesi şart. Rastelli’de kondüit darlığı, PAC yasağı ve ESC 2023 Class I İE profilaksisi geçerlidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce Anatomiyi ve Cerrahi Tipini Doğrula (Jatene ASO vs Mustard/Senning vs ccTGA vs Rastelli)',
      content:
        'Aynı “TGA” tanısına sahip iki hastanın sistemik ventrikülü, iletim sistemi ve komplikasyon profili taban tabana zıt olabilir! Pre-op mutlaka son TTE/CMR raporu ve cerrahi özet görülerek sistemik ventrikülün LV mi (ASO) yoksa RV mi (Mustard/Senning/ccTGA) olduğu netleştirilir.',
    },
    {
      number: 2,
      title: 'Sistemik Sağ Ventrikül (Mustard/Senning & ccTGA): Yüksek SVR’den, Taşikardiden ve Negatif İnotroplardan Kaçın!',
      content:
        'Morfolojik RV yüksek sistemik ard yüke (SVR ↑) ve derin negatif inotropiye (yüksek MAC volatil, hızlı Propofol) son derece hassastır; SVR artışı eşlik eden sistemik triküspit yetmezliğini de büyütür. Mustard/Senning’de rijit atriyal baffle’lar doluşu kısıtladığı için taşikardi (> 100–110/dk) ve hipovolemi atım hacmini anında çökertir!',
    },
    {
      number: 3,
      title: 'ccTGA’da Ani Tam AV Blok · Mustard/Senning’de Hızlı IART & Sinüs Düğümü Disfonksiyonu — Pedler Hazır!',
      content:
        'Her iki sistemik RV grubunda da indüksiyon öncesi göğüste **eksternal pacing + defibrilasyon pedleri** hazır olmalıdır. ccTGA’da AV düğümü baskılayan ilaçlardan kaçınılır; Mustard/Senning’de yeni başlayan hızlı IART (atriyal flutter) hızla kardiyak arrest yapabileceğinden beklemeden senkronize DC kardiyoversiyon uygulanır!',
    },
    {
      number: 4,
      title: 'Mustard/Senning’de Kör SVK / PAC Takma & Baffle Kaçağı İçin 0,2 µm Hava Filtresi Kullan!',
      content:
        'Sistemik venöz baffle darlığı/obstrüksiyonu veya stenozu varsa SVK/PAC geçişi başarısız olur, baffle trombozunu veya malign aritmiyi tetikler (SVK şartsa pre-op baffle açıklığı doğrulanmalı ve kısa tutulmalıdır). Baffle kaçağı (%15–25 olguda!) veya rezidüel VSD varsa paradoksal hava embolisini önlemek için tüm IV hatlara 0,2 µm hava filtresi takılır ve N₂O kullanılmaz!',
    },
    {
      number: 5,
      title: 'Jatene Arteriyel Switch (ASO) Sonrası Genç Hastada Bile Reimplante Koroner İskemisini İzle!',
      content:
        'Koroner arterler çocuklukta yeni aortaya reimplante edildiği için %5–8 hastada ostial darlık/kinklenme gelişir ve denervasyon nedeniyle klasik anjina olmadan intraoperatif ST depresyonu/elevasyonu veya ventriküler aritmiyle kendini gösterebilir → 5-derivasyon ST monitörizasyonu ve koroner perfüzyon koruması (taşikardi & diyastolik hipotansiyon yok!) şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik Ard Yük (SVR — sRV / Mustard / ccTGA’da!)',
      direction: 'stable',
      target: 'Normal – Hafif Düşük SVR (Ani SVR ↑ = sRV yetmezliği + sTY ↑ · Derin hipotansiyon = Koroner iskemi!)',
      rationale:
        'Morfolojik sağ ventrikül ard yük artışına çok duyarlıdır; öte yandan diyastolik OAB’nin çökmesi de sRV ve (ASO’da) reimplante koroner perfüzyonunu bozar.',
    },
    {
      parameter: 'Ön Yük (Preload — Baffle Doluşu!)',
      direction: 'stable',
      target: 'Yeterli Övolemi (Mustard/Senning’de hipovolemi baffle doluşunu hızla çökertir · aşırı yükleme = pulmoner konjesyon)',
      rationale:
        'Rijit atriyal baffle’lar normal atriyal rezervuar işlevini yitirdiğinden ön yük kaybı atım hacmini doğrudan azaltır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim (1. Öncelik!)',
      direction: 'stable',
      target: 'Sinüs / AV-Senkron Ritim · 60 – 85 atım/dk (Mustard: hızlı IART & SND · ccTGA: ani Tam AV Blok!)',
      rationale:
        'Mustard/Senning’de taşikardi rijit baffle doluşunu keser; ccTGA’da ise ani tam AV blok derin bradikardi ve asistoliye yol açabilir.',
    },
    {
      parameter: 'Kontraktilite & Koroner Perfüzyon',
      direction: 'up',
      target: 'Korunmuş (Negatif inotroplardan kaçın · ASO’da V5/II ST segmentini yakın izle)',
      rationale:
        'sRV rezervi sınırlıdır; ASO sonrası reimplante koroner darlığında taşikardi + hipotansiyon miyokard iskemisi yapar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kalp Yetersizliği & Antiaritmik İlaçlar (sRV’de ACEi/ARB/ARNI, Diüretik, Amiodaron/Sotalol · Pacemaker/ICD)',
        action: 'individualize',
        actionLabel: 'ANTİARİTMİK DEVAM · ccTGA’DA AV BLOKERLERE DİKKAT!',
        timing: 'Antiaritmikler sabah devam; ACEi/ARB indüksiyon hipotansiyonu riskine göre bireyselleştirilir; ccTGA’da (pacemaker yoksa!) AV düğümü baskılayan ilaçlar (β-bloker/verapamil/diltiazem/digoksin) aşırı dikkatle yönetilir',
        rationale: 'sRV yetmezliği ve IART kontrolü korunurken ccTGA’da iyatrojenik tam AV blok önlenir.',
      },
      {
        drugClass: 'Antikoagülanlar (Mustard/Senning’de IART/AF, Baffle Stenti veya Mekanik Sistemik Kapak)',
        action: 'individualize',
        actionLabel: 'ASRA 2025’E GÖRE YÖNET',
        timing: 'Cerrahi kanama riski ve kapak/ritim endikasyonuna göre kesme/köprüleme planlanır',
        rationale: 'Atriyal baffle + IART birlikteliğinde tromboemboli riski yüksektir.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023)',
        action: 'individualize',
        actionLabel: 'RASTELLİ KONDÜİTİ · PROTEZ KAPAK · BAFFLE KAÇAĞI / SİYANOTİKTE ZORUNLU',
        timing: 'Komplike olmayan tam ASO (> 6 ay) veya izole ccTGA’da rutin profilaksi önerilmez; ancak Rastelli prostetik kondüiti, protez kapak, baffle stenti (ilk 6 ay), rezidüel şantlı yama veya siyanotik onarılmamış d-TGA’da yüksek riskli dental işlemlerde Class I ZORUNLUDUR!',
        rationale: 'ESC 2023 yüksek riskli konjenital/prostetik profilaksi kılavuzuna uygundur.',
      },
    ],
    avoid: [
      {
        agent: 'ccTGA’da (Pacemaker Yoksa) AV Düğümü Baskılayan Ajanlar (Verapamil, Diltiazem, Digoksin, Yüksek Doz β-Bloker / Deksmedetomidin)',
        detail:
          'Anormal seyirli ve frajil AV düğümü/His demetini tamamen bloke ederek ani TAM AV BLOK ve kardiyak arreste yol açabilir!',
        alternative: 'AV iletimini koruyan ajanlar; göğüste hazır eksternal pacing pedleri (ve gerekirse İzoproterenol / geçici pacing erişimi).',
      },
      {
        agent: 'Mustard/Senning & Baffle Kaçağı / Onarılmamış d-TGA’da Azot Protoksit (N₂O)',
        detail: 'Hem PVR’yi artırır hem baffle kaçağı/VSD üzerinden geçebilecek paradoksal hava kabarcıklarını genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı ile düşük-orta MAC Sevofluran veya dengeli TIVA.',
      },
      {
        agent: 'Sistemik RV Yetmezliğinde Yüksek MAC Volatil Ajanlar, Hızlı Propofol Bolusu & Tek-Doz Yüksek Spinal',
        detail: 'Hem sRV kontraktilitesini baskılar hem (Mustard’da) baffle ön yükünü ve koroner perfüzyonu hızla çökertir.',
        alternative: 'Etomidat + opioid bazlı stabil indüksiyon, periferik sinir bloğu veya (sRV kompanseyse!) yavaş titre epidural.',
      },
      {
        agent: 'Yenidoğan Onarılmamış d-TGA’da PGE₁ (Alprostadil) İnfüzyonunun Kesilmesi',
        detail: 'Duktusun kapanması paralel dolaşımda kan karışımını aniden keserek dakikalar içinde ölümcül hipoksemi ve metabolik asidoz yapar.',
        alternative: 'PGE₁ kesintisiz sürdürülmeli (0,01–0,05 mcg/kg/dk; apne riski nedeniyle havayolu/entübasyon hazırlığı!).',
      },
    ],
    caution: [
      {
        agent: 'Mustard/Senning’de SVK / Transvenöz Pace Teli / PAC Girişimi',
        detail: 'Sistemik venöz baffle daralması/tünel kıvrımı nedeniyle kateter takılması zordur; baffle perforasyonu, tromboz veya dirençli IART tetikleyebilir → zorunluysa USG + floroskopi/TEE eşliğinde ve baffle açıklığı teyit edilerek yapılmalıdır.',
      },
      {
        agent: 'Ağrı / Sempatik Pikler (ASO’da Reimplante Koronerler · Mustard/ccTGA’da sRV Ard Yükü!)',
        detail: 'Hipertansiyon ve taşikardi ASO’da miyokard iskemisini, sRV’de ise sistemik TY artışını ve akut kalp yetersizliğini tetikler.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon (sRV / Mustard / ccTGA / ASO): Etomidat + Opioid (Fentanil / Sufentanil) + Roküronyum + Sugammadeks',
        detail: 'sRV kontraktilitesini, baffle ön yükünü, AV iletimini ve koroner perfüzyonu en iyi koruyan indüksiyondur.',
      },
      {
        agent: 'sRV Düşük Debi Desteği: Dobutamin veya Milrinon (SVR düşüşüne karşı Noradrenalin eşliğinde!)',
        detail: 'Sistemik sağ ventrikülün kontraktilitesini desteklerken yüksek SVR yükünü ve sistemik TY’yi azaltır.',
      },
      {
        agent: 'Periferik Sinir Blokları & Yavaş Titre Epidural (Kompanse Olgularda)',
        detail: 'Sempatik stres, SVR sıçraması ve pozitif basınçlı ventilasyon yükünden kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Sistemik Sağ Ventrikül (sRV) Yetmezliği, Ciddi Semptomatik Sistemik TY, Baffle Obstrüksiyonu veya Tedavi Edilmemiş Yüksek Dereceli AV Blok (ccTGA) / Kontrolsüz IART — Elektif Majör Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE ACHD / ELEKTROFİZYOLOJİ OPTİMİZASYONU',
      detail:
        'ESC ACHD 2020 & AHA/ACC ACHD 2018: Baffle stentleme, pacemaker/CRT implantasyonu, IART ablasyonu veya sRV kalp yetersizliği optimizasyonu elektif majör non-kardiyak cerrahi öncesi tamamlanmalıdır.',
    },
    {
      condition: 'Jatene ASO Sonrası Yeni Efor Anginası / İskemi Şüphesi veya Ciddi Neo-AY / Dal Pulmoner Stenozu',
      decision: 'defer',
      decisionLabel: 'ÖNCE KORONER BT ANJİYOGRAFİ & KARDİYOLOJİ',
      detail: 'Reimplante koroner ostial darlığı dışlanmadan elektif orta-yüksek riskli cerrahiye girilmemelidir.',
    },
    {
      condition: 'Kompanse Jatene ASO (Normal Koroner/LV/Neo-Aort) veya Stabil Kompanse sRV (Normal Fonksiyon, Aritmi/Blok Kontrollü)',
      decision: 'proceed',
      decisionLabel: 'FENOTİPE ÖZGÜ PROTOKOLLE İLERLENEBİLİR',
      detail: 'İlgili TGA alt tipinin monitörizasyon ve aritmi/pacing hazırlığıyla non-kardiyak cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Cerrahi tip mutlaka belgelenir: Jatene Arteriyel Switch (ASO), Mustard/Senning Atriyal Switch, Rastelli kondüiti veya opere edilmemiş ccTGA (L-TGA).',
        'Efor dispnesi, presenkop/senkop (ccTGA’da AV blok · Mustard’da IART/SND!), göğüs ağrısı (ASO koroner darlığı!), alt/üst vücut ödemi (SVC/IVC baffle obstrüksiyonu — SVC sendromu!), siyanoz (baffle kaçağı!) ve mevcut pacemaker/ICD ayarları sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE) / CMR: Sistemik ventrikülün tipi ve EF’si (LV vs sRV!), sistemik kapak yetmezliği (neo-AY vs sTY), baffle açıklığı/kaçağı (Mustard/Senning), dal pulmoner arter gradyenti (ASO Lecompte / Rastelli kondüiti) ve koroner/VSD durumu.',
        '12-Derivasyonlu EKG (KRİTİK!): ccTGA’da PR uzaması / AV blok ve tipik septal Q dalgalarının ters dönmesi (V1’de Q, V5–V6’da Q yokluğu — yanlışlıkla eski MI sanılabilir!!); Mustard/Senning’de sinüs düğümü bradikardisi/kavşak ritmi, RVH ve IART/flutter.',
        'Laboratuvar: Kreatinin/eGFR, KCFT (IVC baffle tıkanıklığı veya sRV konjesyonu!), serum K⁺/Mg²⁺ (aritmi önleme!) ve bazal oda havası SpO₂.',
      ],
      optimizationAndConsults: [
        'Orta–yüksek riskli cerrahide ACHD Kardiyoloji konsültasyonu, pacemaker/ICD varsa koter/mıknatıs programlaması ve sRV disfonksiyonunda post-op HDU/YBÜ planlaması yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid + Roküronyum/Sugammadeks; N₂O’suz düşük-orta MAC Sevofluran/TIVA. ccTGA’da AV düğümü baskılayan ajanlardan kaçınılır; Mustard/Senning’de baffle ön yükü ve sinüs ritmi korunur.',
        'Rejyonal Anestezi: Periferik sinir blokları mükemmeldir; kompanse ASO veya kompanse sRV’de (antikoagülasyon uygunsa) yavaş titre epidural kullanılabilir, tek-doz yüksek spinalden sRV yetmezliğinde kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (ASO’da II/V5 ST iskemi takibi; ccTGA’da AV blok takibi!) + **Mustard/Senning & ccTGA’da İNDÜKSİYON ÖNCESİ GÖĞÜSTE HAZIR DEFİBRİLATÖR + EKSTERNAL PACİNG PEDLERİ!**',
        'sRV disfonksiyonu, baffle darlığı veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'Mustard/Senning (baffle kaçağı riski!), Rastelli veya rezidüel şantta TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ! Majör cerrahide hemodinamik izlem için **TEE** tercih edilir (baffle darlığında/Rastelli kondüitinde PAC takılmaz!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi sRV vakalarında Dobutamin/Milrinon + Noradrenalin (ve ccTGA’da Atropin/İzoproterenol + aktif pacing pedleri!) hazır olmalıdır.',
        'Cerrahi boyunca sinüs/AV-senkron ritim, normotermi, övolemi ve fenotipe uygun SVR/koroner perfüzyon korunur.',
      ],
      ventilationFluidPosition: [
        'Mustard/Senning’de aşırı PEEP venöz baffle dönüşünü azaltır → düşük-orta PEEP (0–5 cmH₂O) ve normokapni hedeflenir.',
        'Sıvı Yönetimi: Mustard/Senning’de hipovolemi rijit baffle doluşunu hızla bozar (küçük kontrollü boluslarla övolemiyi koru); ileri sRV yetmezliğinde aşırı sıvı yükünden kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Ağrıya bağlı taşikardi (ASO koroner iskemisi · Mustard baffle doluş kaybı · sRV ard yük artışı!) önlenerek tam NMB geri dönüşü (Sugammadeks) ve etkin analjeziyle sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Mustard/Senning, ccTGA (sRV / AV blok riski) veya koroner riskli ASO hastaları post-op ilk 24 saat sürekli EKG telemetrili HDU/YBÜ’de ritim, blok ve hemodinami açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (rejiyonal blok + parasetamol + titre opioid) ile sempatik taşikardi ve SVR sıçraması önlenir; sRV kalp yetersizliğinde NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Pacemaker/ICD ayarları PACU’da orijinal moduna döndürülüp doğrulanır; kronik KKY, antiaritmik ve antikoagülan tedaviler aksatılmadan sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tga-cctga-ecg-and-pregnancy',
      title: 'ccTGA Yalancı İnfarktüs EKG’si, Baffle SVC Sendromu & Gebelikte TGA İncileri',
      badge: 'Yatak Başı ACHD İncileri',
      tone: 'indigo',
      items: [
        'ccTGA’da Yalancı Miyokard Enfarktüsü EKG Tuzağı: Ventriküller ters (L-loop) yerleştiğinden septal depolarizasyon sağdan sola gerçekleşir → EKG’de V1–V2’de ve inferior derivasyonlarda Q dalgaları görülürken V5–V6’da Q dalgası KAYBOLUR! Bu normal ccTGA bulgusu yanlışlıkla “geçirilmiş inferior/anteroseptal MI” sanılmamalıdır!',
        'Mustard / Senning’de SVC Baffle Obstrüksiyonu: Üst ekstremite/boyun venlerinde dolgunluk ve baş-boyun ödemi SVC baffle darlığını gösterir — bu hastada internal juguler/subklavyen SVK yerleştirilmesi hem başarısız hem tehlikelidir (femoral/periferik yol ve pre-op venöz görüntüleme!).',
        'Gebelikte TGA (ESC Gebelik Kılavuzu): Kompanse Jatene ASO hastaları gebeliği genellikle çok iyi tolere eder (mWHO II). Ancak Mustard/Senning ve ccTGA’da (mWHO III) gebeliğin +%40–50 hacim yükü sistemik sağ ventrikülde geri dönüşümsüz EF düşüşü, ileri sTY ve IART ataklarını tetikleyebilir → erken yavaş titre epidural analjezi + sol lateral yatış + sıkı telemetri şarttır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'TGA’da Akut Sistemik RV (sRV) Dekompansasyonu, Hızlı IART, Ani Tam AV Blok (ccTGA) & ASO Koroner İskemisi',
    subtitle: 'Fenotipe göre 3 acil: Ani tam AV blok/asistoli (ccTGA) · Hızlı IART + şok (Mustard/Senning) · ST elevasyonu/iskemi (Jatene ASO)',
    triggers: [
      'ccTGA’da AV düğüm blokerleri, vagal refleks veya spontan iletim kopması → ani Tam AV Blok',
      'Mustard/Senning’de ağrı, elektrolit bozukluğu, hipovolemi veya SVK teması → hızlı IART (atriyal flutter) + baffle doluş çöküşü',
      'Jatene ASO’da taşikardi + hipotansiyon → reimplante koroner ostial darlığında akut miyokard iskemisi / VT',
    ],
    recognition: [
      'ccTGA Tam AV Blok: Ani ciddi bradikardi (< 40/dk), AV disosiyasyon veya asistoli + derin hipotansiyon.',
      'Mustard/Senning IART & sRV Çöküşü: 1:1 veya 2:1 iletili hızlı düzenli/düzensiz taşikardi (> 140–180/dk) + saniyeler içinde şok ve akciğer konjesyonu.',
      'Jatene ASO Koroner İskemisi: Yeni belirgin ST depresyonu/elevasyonu, TEE’de yeni bölgesel duvar hareket kusuru, hipotansiyon veya ventriküler aritmi.',
    ],
    immediateSteps: [
      '1. ccTGA’DA ANİ TAM AV BLOK / ASİSTOLİ: Göğüsteki hazır pedlerle DERHAL TRANSPERİKARDİYAL / EKSTERNAL PACİNG başlat (capture doğrula!) + IV Atropin (etkisizse infrahisiyen blokta IV İzoproterenol veya Adrenalin infüzyonu) ve acil Kardiyoloji/geçici transvenöz pace çağır!',
      '2. MUSTARD / SENNİNG’DE HIZLI IART + HİPOTANSİYON: Rijit baffle’lar taşikardiyi hiç tolere etmez — ilaçla vakit kaybetmeden DERHAL SENKRONİZE DC KARDİYOVERSİYON (100–200 J bifazik) uygula! Sinüs düğümü aşırı yavaşlarsa eksternal pacinge geç.',
      '3. AKUT SİSTEMİK RV (sRV) YETMEZLİĞİ: Aşırı SVR’yi ve negatif inotropları azalt, övolemiyi optimize et, Dobutamin (2,5–10 mcg/kg/dk) veya Milrinon (OAB için Noradrenalin eşliğinde!) başlat ve acil TEE ile sistemik TY/baffle açıklığını değerlendir.',
      '4. JATENE ASO’DA AKUT KORONER İSKEMİ: %100 O₂ ver, diyastolik koroner perfüzyon basıncını yükselt (Noradrenalin/Fenilefrin), taşikardiyi kontrol et (Esmolol — LV izin veriyorsa), acil TEE + 12-derivasyon EKG çek ve acil Kardiyoloji/koroner anjiyografi ekibini uyar!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler, Kardiyoversiyon & Acil Pacing Protokolünü Aç',
  },
  quickChecklist: [
    'TGA fenotipi %100 netleştirildi: Jatene ASO (LV sistemik) vs Mustard/Senning (sRV + baffle!) vs ccTGA (sRV + Tam AV blok!) vs Rastelli / Yenidoğan (PGE₁!).',
    'Pre-op TTE/CMR ve 12-derivasyon EKG görüldü: Sistemik ventrikül EF, sistemik TY/neo-AY, baffle açıklığı/kaçağı, dal PS, AV blok ve (varsa) pacemaker/ICD.',
    'Mustard/Senning ve ccTGA’da indüksiyon öncesi göğüste DEFİBRİLATÖR + EKSTERNAL PACİNG PEDLERİ yerleştirildi.',
    'ccTGA’da AV düğüm blokerleri dışlandı; Mustard/Senning’de baffle kaçağı için 0,2 µm hava filtresi takıldı, N₂O ve kör SVK/PAC dışlandı.',
    'ASO’da 5-derivasyon ST iskemi takibi (reimplante koroner!), sRV vakalarında pre-indüksiyon arteriyel hat + Dobutamin/Milrinon + Noradrenalin hazır.',
    'Post-op 24 saat telemetrili HDU/YBÜ izlemi ve (varsa) pacemaker/ICD + antikoagülan planı teyit edildi.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler, Kardiyoversiyon & Pacing', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Kritik' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Dobutamin Protokolü (sRV Desteği)', href: '#tedavi=dobutamine', badge: 'İlaç' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Triküspit Yetmezliği (Sistemik TY / RV)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
    { label: 'Koroner Arter Hastalığı (ASO İskemi Takibi)', href: '#arac=comorbidities&sub=coronary-artery-disease', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'Orphanet: Congenitally uncorrected transposition of the great arteries (ORPHA:860) & Congenitally corrected transposition of the great arteries (ORPHA:216694). www.orpha.net.',
      note: 'd-TGA ve ccTGA (çift diskordans) tanımları, PGE₁/Rashkind/Jatene ASO seyri ve anormal AV düğüm ilişkisi.',
    },
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'Jatene ASO sonrası reimplante koroner darlığı/neo-AY/dal PS; Mustard/Senning sRV/baffle/IART/SND ve ccTGA’da spontan tam AV blok yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC ACHD Guideline & Delgado V et al. 2023 ESC Endocarditis Guidelines.',
      note: 'Erişkin TGA alt gruplarında perioperatif risk, gebelik (mWHO II vs III) ve Rastelli kondüiti/baffle stenti/siyanotik TGA’da Class I İE profilaksisi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Transposition of the Great Arteries) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Paralel yenidoğan dolaşımı/PGE₁, Mustard/Senning baffle doluşu ve SVK/PAC riski, ccTGA yalancı MI EKG’si ve eksternal pacing hazırlığı.',
    },
  ],
};
