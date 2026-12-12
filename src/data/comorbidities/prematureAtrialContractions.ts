import { ComorbidityDefinition } from '../../types/comorbidities';

export const prematureAtrialContractions: ComorbidityDefinition = {
  id: 'premature-atrial-contractions',
  name: 'Prematüre Atriyal Kontraksiyonlar (PAC / Atriyal Ekstrasistol)',
  englishName:
    'Premature Atrial Contractions (PAC / APC / AES) — Benign Variant, Blocked/Aberrant Traps & POAF Trigger',
  shortCode: 'PAC / AES',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Prematüre Atriyal Kontraksiyon',
    'Premature Atrial Contractions',
    'PAC',
    'APC',
    'AES',
    'Atriyal Ekstrasistol',
    'Supraventriküler Ekstrasistol',
    'SVES',
    'Bloke PAC',
    'Ashman Fenomeni',
    'POAF',
    'Aritmi',
  ],
  tags: [
    { label: 'İzole PAC Benigndir — Cerrahi Ertelenmez!', tone: 'emerald' },
    { label: 'Sık PAC = Post-Op AF (POAF) & SVT Öncüsü', tone: 'amber' },
    { label: 'Bloke PAC ≠ AV Blok! (T Dalgasına Bak)', tone: 'indigo' },
    { label: 'İntra-Op Ani Sık PAC → SVK Ucu / K⁺ / Mg²⁺', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Kılavuz & Textbook · ESC SVT 2019 · ESC AF 2024 · Stoelting’s 8. Baskı',
  summary:
    'Prematüre atriyal kontraksiyonlar (PAC / AES), SA düğüm dışındaki ektopik bir atriyal odaktan zamanından önce çıkan erken atımlardır; sağlıklı erişkinlerin > %90’ında 24 saatlik Holter’de izlenir. İzole asemptomatik PAC’ler tek başına benigndir — elektif cerrahiyi ertelemez ve profilaktik antiaritmik gerektirmez (proaritmi riski faydasından yüksektir!). Perioperatif açıdan asıl önemi üç noktadadır: (1) sık/multifokal PAC’lerin postoperatif Atriyal Fibrilasyon (POAF) ve SVT’nin birincil tetikleyicisi olması, (2) bloke PAC’nin AV blok/sinüs arrestiyle ve aberan iletili PAC’nin (Ashman fenomeni) PVC/VT ile karıştırılması, (3) intraoperatif ani sık PAC çıkışının sıklıkla sağ atriyumu irrite eden SVK/PAC kateter ucu, hipokalemi/hipomagnezemi, hipoksi/hiperkapni veya yüzeyel anestezi uyarısı olması.',
  ecgStrip: {
    patternId: 'premature-atrial-contractions',
    title: 'Kalibreli EKG Ritim Şeridi — Prematüre Atriyal Kontraksiyon (PAC / AES)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Bazal Sinüs: 75/dk + 3. Vuru Erken PAC',
    keyFinding: 'Erken Farklı Morfolojili P’ · Dar Supraventriküler QRS · Non-Kompansatuar Duraklama',
    metrics: [
      { label: 'Ektopik P’ Dalgası', value: 'Beklenenden Erken + Sinüs P’den Farklı Şekil', highlight: true },
      { label: 'QRS Kompleksi', value: 'Dar (80 ms · Sinüs Vurusuyla Aynı; Aberasyon Hariç)' },
      { label: 'Duraklama (Pause)', value: 'Non-Kompansatuar (R₂–R₄ < 2 × R–R · SA Reset)', highlight: true },
      { label: 'Tuzak Varyantlar', value: 'Bloke PAC (T İçinde P’) · Aberan PAC (Geniş RBBB-benzeri)' },
    ],
    caption:
      '3. vurudaki erken ektopik P’ dalgası (sivri/bifazik, sinüs P’den farklı!) dar QRS ile iletilmiş ve SA düğümü sıfırladığı için arkasından tam olmayan (non-kompansatuar) duraklama (R₂–R₄ = 1420 ms < 2 × 800 ms) gelişmiştir. Çok erken gelen PAC, AV düğüm refrakterse QRS oluşturmadan bloke olabilir (bloke PAC) veya sağ dal refrakterse geniş RBBB morfolojisinde iletilebilir (Ashman fenomeni).',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Cerrahi Kararı',
      value: 'İZOLENİN ERTELENMESİ GEREKMEZ',
      detail: 'Asemptomatik izole PAC’de rutin kardiyoloji ertelemesi ve profilaktik antiaritmik uygulanmaz',
      tone: 'emerald',
    },
    {
      label: 'İntra-Op Ani Sık PAC',
      value: 'ÖNCE SVK UCU & K⁺ / Mg²⁺ KONTROL ET',
      detail: 'Sağ atriyuma değen kılavuz tel/SVK kateteri 1–2 cm geri çek; K⁺ (> 4,0), Mg²⁺, SpO₂, EtCO₂ ve derinliği düzelt',
      tone: 'sky',
    },
    {
      label: 'İki Büyük EKG Tuzağı',
      value: 'Bloke PAC (≠ AV Blok) · Ashman (≠ PVC)',
      detail: 'Açıklanamayan her duraklama öncesi T dalgası çentiğini tara; geniş erken vuruda öndeki P’yi ara',
      tone: 'indigo',
    },
    {
      label: 'Sık / Multifokal PAC Riski',
      value: 'POAF & SVT ÖNCÜSÜ (Toraks / KVC)',
      detail: 'İleri yaş, LA dilatasyonu, KOAH, mitral kapak ve toraks/kalp cerrahisinde post-op AF (POAF) riski belirgin artar',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    'Elektrofizyolojik Mekanizma: SA düğüm dışındaki bir atriyal miyokard odağının (sıklıkla pulmoner ven ağızları, crista terminalis veya koroner sinüs) artmış otomatizm, tetiklenmiş aktivite veya mikro-reentry ile erken ateşlenmesidir. Erken uyarı SA düğüme retrograd ulaşıp onu sıfırladığından (reset) ardından genellikle **non-kompansatuar (tam olmayan) duraklama** görülür (`R₂–R₄ < 2 × R–R`).',
    'İletim Kaderi (3 Farklı EKG Görünümü): Erken P’ dalgası AV düğüme ulaştığında; (1) AV düğüm ve His-Purkinje hazırsa normal **dar QRS** ile iletilir (klasik PAC), (2) AV düğüm henüz mutlak refrakter dönemdeyse ventriküle geçemez (**Bloke / İletilmeyen PAC** — T dalgası deforme + ardından duraklama!), (3) AV düğümden geçip refrakter dönemi daha uzun olan sağ dala takılırsa **aberan iletili PAC** (geniş RBBB-benzeri QRS — **Ashman fenomeni**) olarak görünür!',
    'Atriyal Fibrilasyon & SVT Tetikleyicisi: Pulmoner ven kökenli sık PAC’ler (özellikle atriyal gerilme, inflamasyon, sempatik deşarj, hipokalemi/hipomagnezemi veya toraks/kardiyak cerrahi sonrası) paroksismal **Atriyal Fibrilasyon (POAF)**, Atriyal Flutter ve AVNRT/AVRT’yi başlatan kıvılcımdır.',
  ],
  severityClassification: {
    title: 'PAC Klinik Profilleri & Perioperatif Anlamı (ESC SVT 2019 · ESC AF 2024 · Stoelting’s)',
    rows: [
      {
        stage: 'İzole / Nadir Asemptomatik PAC',
        criteria: 'Normal yapısal kalp · Arada tek tük dar QRS’li PAC · Semptom veya hemodinamik etki yok',
        anestheticImplication:
          'Tamamen benign bulgudur. Elektif cerrahi ertelenmez, ek ileri test veya profilaktik antiaritmik verilmez; yalnızca elektrolit ve sempatik tetikleyicilerden kaçınmak yeterlidir.',
      },
      {
        stage: 'Sık (> %5–10 Vuru), Bigemine / Trigemine veya Multifokal PAC',
        criteria: 'Sık erken atımlar, çoklu P’ morfolojisi veya kısa atriyal koşular (NSAT) · Sıklıkla KOAH, LA dilatasyonu, KKY, tirotoksikoz, yaş > 65',
        anestheticImplication:
          'Postoperatif Atriyal Fibrilasyon (POAF) ve SVT için güçlü risk belirtecidir! Pre-op K⁺/Mg²⁺, TSH ve yapısal kalp durumu gözden geçirilir; intra/post-op telemetri ve tetikleyici kontrolü (hipoksi, ağrı, hipovolemi) sıkılaştırılır.',
      },
      {
        stage: 'Bloke PAC (Bigemine) & Aberan İletili PAC (Ashman Fenomeni)',
        criteria: 'Bloke bigemine PAC → yalancı bradikardi (< 50/dk!) · Aberan PAC → geniş QRS (yalancı PVC/VT!)',
        anestheticImplication:
          'Bloke bigemine PAC’yi 2. derece AV blok veya sinüs bradikardisi sanıp gereksiz Atropin/pacing uygulanmamalı; aberan PAC’yi PVC/VT sanıp gereksiz Lidokain/Amiodaron verilmemelidir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İzole PAC İçin Asla Profilaktik Antiaritmik Başlama & Elektif Vakayı Erteleme',
      content:
        'Asemptomatik izole PAC’ler sağlıklı toplumda son derece sıktır ve perioperatif majör kardiyak olay riskini tek başına artırmaz. Antiaritmik ilaçların (Sınıf IC/III) proaritmik riski izole PAC’nin kendisinden daha yüksektir — tedavi yalnızca düzeltilebilir tetikleyicilerin giderilmesidir.',
    },
    {
      number: 2,
      title: 'İntraoperatif Ani Sık PAC Başladığında İlk 3 Kontrol: SVK/PAC Kateter Ucu · Elektrolit (K⁺/Mg²⁺) · Hipoksi/Derinlik',
      content:
        'Santral venöz kateter (SVK) veya pulmoner arter kateteri yerleştirilirken ya da baş-boyun pozisyonu değiştiğinde aniden sık PAC/atriyal koşu çıkıyorsa kateter/tel ucu sağ atriyum duvarını irrite ediyordur — **kateteri 1–2 cm geri çek!** Eşzamanlı AKG’de K⁺, Mg²⁺, SpO₂, PaCO₂ ve anestezi/analjezi derinliğini kontrol et.',
    },
    {
      number: 3,
      title: 'Açıklanamayan Her Duraklama ve Bradikardide Önce T Dalgasının İçinde Gizli Bloke P’ Ara!',
      content:
        'Bloke (iletilmeyen) PAC, yetişkinlerde ani duraklamanın (pause) **en sık nedenidir**! Önceki T dalgasında hafif sivrilme, çentiklenme veya asimetri görülüyorsa bu bir sinüs arresti ya da Mobitz II AV blok değil, bloke PAC’dir — özellikle bigemine bloke PAC’de kalp hızı ~40/dk gibi görünerek yanıltabilir.',
    },
    {
      number: 4,
      title: 'Sık PAC + Yüksek Riskli Cerrahi (Toraks / KVC / Yaş > 65 / Mitral) = POAF Hazırlığı',
      content:
        'Yüksek PAC yükü olan ve kronik β-bloker kullanan hastalarda β-bloker ameliyat sabahı mutlaka devam edilir; elektrolitler (K⁺ ≥ 4,0 mEq/L, Mg²⁺ ≥ 2,0 mg/dL) optimize edilir ve post-op ilk 24–72 saatte yeni gelişebilecek POAF/SVT açısından yakın ritim takibi yapılır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler (Atriyal Ektopi / HT / KAH / POAF Profilaksisi İçin Kullanılan)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kronik β-blokerin kesilmesi katekolamin duyarlılığını artırarak sık PAC’leri hızla Atriyal Fibrilasyon (POAF) veya SVT’ye dönüştürebilir.',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler & β₂-Agonistler (Salbutamol/Albuterol Yüksek Doz, Teofilin, Efedrin, Adrenalinli Lokal Anestezik, Ketamin)',
        detail: 'Atriyal ektopik odağın otomatizmini artırarak izole PAC’leri sık atriyal koşuya, SVT’ye veya Atriyal Fibrilasyona ilerletebilir.',
      },
      {
        agent: 'Profilaktik Sınıf I / III Antiaritmikler (Flekainid, Propafenon, Amiodaron) — İzole PAC İçin',
        detail: 'İzole asemptomatik PAC’de proaritmi ve yan etki riski nedeniyle endike değildir.',
      },
      {
        agent: 'Gereksiz Atropin (Bloke Bigemine PAC’yi Sinüs Bradikardisi Sanarak)',
        detail: 'Atropin AV iletimi hızlandırıp sempatik tonusu artırarak gizli atriyal ektopiyi hızlı SVT/AF’ye çevirebilir; önce ritmi doğrula!',
      },
    ],
    preferred: [
      {
        agent: 'Tetikleyici Düzeltimi (1. Basamak!): K⁺ (> 4,0 mEq/L) & Mg²⁺ (> 2,0 mg/dL) Replasmanı · SVK Geri Çekme · Normoksi / Normokapni · Yeterli Analjezi',
        detail: 'Perioperatif yeni ortaya çıkan sık PAC’lerin büyük çoğunluğunu antiaritmik gerekmeden sonlandırır.',
      },
      {
        agent: 'Hemodinamik Bozan Sık Atriyal Koşu / Semptomatik Sık PAC: Kısa Etkili β₁-Bloker (IV Esmolol / Metoprolol)',
        detail: 'Tetikleyiciler düzeltildiği halde sık atriyal ektopi AF/SVT’yi tetikliyorsa en güvenli ilk seçenek β-blokerdir (bronkospazm/şok yoksa).',
      },
      {
        agent: 'Dengeli Anestezi (Propofol / Sevofluran + Opioid) & Hipotansiyonda Saf α₁-Agonist (Fenilefrin)',
        detail: 'Gereksiz β₁ uyarısı vermeden hemodinamiyi ve atriyal elektriksel stabiliteyi korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İzole veya Asemptomatik Sık Olmayan PAC (Normal Yapısal Kalp, Elektrolitler Normal)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Benign ritim bulgusudur; rutin kardiyoloji konsültasyonu, Holter veya ekokardiyografi için cerrahi geciktirilmez.',
    },
    {
      condition: 'Yeni Başlangıçlı Çok Sık / Multifokal PAC + Altta Yatan Düzeltilmemiş Sistemik Neden (Şiddetli Hipokalemi < 3,0, Tirotoksikoz, Akut KOAH Alevlenmesi, Dekompanse KKY)',
      decision: 'individualize',
      decisionLabel: 'ALTTA YATAN NEDENİ OPTİMİZE ET',
      detail:
        'Erteleme sebebi PAC’nin kendisi değil, altta yatan elektrolit bozukluğu, tirotoksikoz veya kardiyopulmoner dekompansasyondur.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Çarpıntı, senkop, nefes darlığı, kafein/nikotin/alkol alımı, hipertiroidi semptomları, KOAH/astım (β₂-agonist/teofilin kullanımı) ve önceden belgelenmiş paroksismal AF/SVT öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Erken P’ morfolojisi, bazal ritim, QTc, sol atriyal genişleme veya yapısal kalp bulguları (LVH/iskemi) değerlendirilir.',
        'Sık/multifokal PAC veya diüretik kullanan hastalarda: Serum K⁺, Mg²⁺ ve klinik şüphede TSH kontrol edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'İzole PAC anestezi tekniği seçimini değiştirmez (genel ve rejyonal anestezi güvenle uygulanır); yalnızca gereksiz sempatomimetik uyaranlardan kaçınılır.',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyonlu EKG (**DII** P ve P’ dalgası ayrımı için en net derivasyon!); SVK/PAC takılırken monitörde sürekli ritim takibi ve tel/kateter derinliği kontrolü.',
      ],
      inductionAndMaintenance: [
        'İntraoperatif sık PAC başlarsa sırasıyla: (1) SVK/PAC kateter ucu irritasyonu varsa 1–2 cm geri çek, (2) SpO₂/EtCO₂ ve anestezi/analjezi derinliğini doğrula, (3) AKG’de K⁺ ve Mg²⁺ düzelt (hedef K⁺ ≥ 4,0 mEq/L, Mg²⁺ ≥ 2,0 mg/dL); sık atriyal koşu veya POAF’a dönüşüm başlarsa titre IV Esmolol/Metoprolol uygula.',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksi, hiperkapni ve titreme atriyal ektopiyi ve erken POAF’ı tetikler; etkin multimodal analjezi ve normotermi sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İzole PAC rutin PACU takibiyle yönetilir. Yüksek PAC yükü olan toraks/kalp cerrahisi veya yaşlı/mitral kapaklı hastalarda post-op 24–72 saatte yeni başlangıçlı Atriyal Fibrilasyon (POAF) açısından ritim ve elektrolit (K⁺/Mg²⁺) takibi sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pac-ecg-traps-and-cvc',
      title: 'Yatak Başı 3 Altın İpucu: Bloke PAC · Ashman Fenomeni · SVK Kateter İrritasyonu',
      badge: 'EKG Tuzakları & İntra-Op',
      tone: 'indigo',
      items: [
        '1) Bloke (İletilmeyen) PAC Tuzağı: Çok erken gelen P’ dalgası önceki T dalgasının tepesine/inişine biner (T dalgasını çentikli veya sivri yapar!) ve refrakter AV düğümde bloke olur → arkasından uzun duraklama gelir. Sinüs arresti veya Mobitz Tip II AV blokla karıştırma: her duraklama öncesi T dalgasını normal T dalgalarıyla milimetrik karşılaştır!',
        '2) Aberan İletili PAC (Ashman Fenomeni) Tuzağı: Uzun bir R–R aralığını izleyen çok erken PAC (uzun-kısa sekansı!), refrakter süresi daha uzun olan sağ dalı kapalı bulup geniş RBBB morfolojili QRS ile iletilir → monitörde PVC gibi görünür! Öncesinde erken P’ dalgası bulunması ve duraklamanın non-kompansatuar olması ile PVC’den ayrılır.',
        '3) SVK / Pulmoner Arter Kateteri İrritasyonu: Santral kateterizasyon sırasında kılavuz telin > 18–20 cm ilerletilmesi veya kateter ucunun sağ atriyum duvarına yaslanması anında sık PAC/SVT tetikler; teli/kateteri 1–2 cm geri çekmek ritmi saniyeler içinde düzeltir!',
      ],
    },
  ],
  quickChecklist: [
    'İzole asemptomatik PAC’nin benign olduğu doğrulandı — elektif cerrahi ertelenmedi ve profilaktik antiaritmik başlanmadı.',
    '12-derivasyon EKG’de bloke PAC (T dalgası içi gizli P’) veya aberan iletili PAC (Ashman) tuzakları AV blok / PVC’den ayrıldı.',
    'Sık/multifokal PAC’de serum K⁺ (> 4,0 mEq/L), Mg²⁺ (> 2,0 mg/dL), tiroid/KOAH durumu ve kronik β-bloker devamı sağlandı.',
    'İntraoperatif ani sık PAC gelişiminde önce SVK/PAC kateter ucu derinliği, oksijenasyon/ventilasyon ve anestezi derinliği kontrol edildi.',
    'Toraks/kalp cerrahisi veya yapısal kalp hastalığı eşlik ediyorsa post-op AF (POAF) açısından telemetri ve elektrolit takibi planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & SVT / AF Yönetimi', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (Seçilmiş Hız/Ektopi Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Sinüs Taşikardisi (Ayırıcı Tanı)', href: '#arac=comorbidities&sub=sinus-tachycardia', badge: 'Komorbidite' },
    { label: '2. Derece AV Blok (Bloke PAC Ayırıcı Tanısı!)', href: '#arac=comorbidities&sub=second-degree-av-block', badge: 'Komorbidite' },
    { label: 'Mitral Stenoz (POAF Yüksek Risk!)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'Supraventriküler ektopinin benign doğası, tetikleyici yönetimi ve SVT/AF ayrımı.',
    },
    {
      type: 'guideline',
      citation:
        'Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS. Eur Heart J. 2024;45(36):3314–3414.',
      note: 'Atriyal ektopi/sık PAC yükü ile postoperatif atriyal fibrilasyon (POAF) ilişkisi ve perioperatif β-bloker/elektrolit yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Prematüre atriyal kontraksiyonlarda anestezi yaklaşımı, bloke/aberan PAC ayrımı ve santral kateter mekanik irritasyonu.',
    },
  ],
};
