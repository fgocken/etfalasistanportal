import { ComorbidityDefinition } from '../../types/comorbidities';

export const venousThromboembolism: ComorbidityDefinition = {
  id: 'venous-thromboembolism',
  name: 'Derin Ven Trombozu (DVT) ve Venöz Tromboembolizm (VTE — Akut/Geçirilmiş DVT & PE, İVK Filtresi)',
  englishName:
    'Deep Vein Thrombosis (DVT) & Venous Thromboembolism (VTE — Acute/Prior DVT & PE, IVC Filter, Perioperative Anticoagulation) — 1-to-3 Month Deferral Window, Strict Tourniquet/IPC Ban in Acute DVT, Retrievable IVC Filter Criteria, Caprini & ASRA',
  shortCode: 'DVT & Venöz Tromboembolizm (VTE)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'Derin Ven Trombozu',
    'DVT',
    'Venöz Tromboembolizm',
    'VTE',
    'Pulmoner Emboli Öyküsü',
    'Geçirilmiş PE',
    'Deep Vein Thrombosis',
    'Venous Thromboembolism',
    'İVK Filtresi',
    'IVC Filter',
    'Caprini Skoru',
    'BRIDGE Çalışması',
    'PAUSE Protokolü',
    'Post-Trombotik Sendrom',
    'Trombofili',
    'Antifosfolipid Sendromu',
    'Faktör V Leiden',
  ],
  tags: [
    { label: 'Akut VTE < 1 Ay MUTLAK ERTELE (1–3 Ay Yüksek Risk → Mümkünse ≥ 3 Ay Bekle!)', tone: 'rose' },
    { label: 'Akut DVT’li Bacakta TURNİKE, Esmarch Bandajı & IPC (Pnömatik Kompresyon) YASAK → Masif PE!', tone: 'amber' },
    { label: 'Geçici İVK Filtresi YALNIZCA < 2–4 Hafta Akut Proksimal DVT/PE + Antikoagülasyon ✕ Acil Cerrahide!', tone: 'indigo' },
    { label: 'DOAK (PAUSE) / Warfarin Köprüleme · ASRA Nöroaksiyel · Caprini · ACCP / ASH / ESC', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ACCP (CHEST 2022) Perioperatif Antitrombotik · ASH 2020 VTE · ESC 2019 PE · PAUSE & BRIDGE · ASRA 2025 · Stoelting’s 8e',
  summary:
    'Derin Ven Trombozu (DVT) ve Pulmoner Emboli (PE) öyküsü (Venöz Tromboembolizm — VTE), anestezi polikliniğinin en sık karşılaşılan preoperatif erteleme, antikoagülan kesme/köprüleme ve nöroaksiyel blok güvenlik problemidir. Perioperatif yönetimin beş temel direği vardır: (1) Zamanlama (ACCP/ASH) — akut VTE sonrası ilk 1 ayda tekrarlayıcı PE riski antikoagülasyon kesildiğinde %40’a ulaşır → elektif cerrahi MUTLAK ERTELENİR; 1–3 ay arası hâlâ yüksek risklidir (mümkünse ≥ 3 ay beklenir); > 3 ayda standart perioperatif protokolle ilerlenir; (2) Akut DVT’li ekstremitede mekanik güvenlik — taze trombüslü bacağa pnömatik turnike, Esmarch bandajı veya aralıklı pnömatik kompresyon (IPC) uygulamak trombüsü koparıp ani masif PE ve PEA arresti tetikler (MUTLAK YASAK!); (3) Geçici (çıkarılabilir) İnferior Vena Kava (İVK) Filtresi — yalnızca son 2–4 hafta içinde akut proksimal DVT/PE geçirmiş ve acil cerrahi nedeniyle antikoagülasyonu zorunlu olarak kesilecek hastalarda endikedir (rutin profilaktik İVK filtresi önerilmez ve kılavuz teller santral kateter takarken filtreye takılabilir!); (4) Antikoagülan kesme & köprüleme — DOAK’larda (PAUSE protokolü) rutin heparin köprülemesi YAPILMAZ (eGFR ve cerrahi kanama riskine göre 24–72+ sa ara); Warfarin’de ise rutin köprüleme kanamayı artırır, yalnızca yüksek tromboz riskinde (< 3 ay VTE, ağır trombofili — antifosfolipid sendromu, protein C/S/AT-III eksikliği!) köprüleme yapılır; (5) ASRA 2025 nöroaksiyel blok süreleri ve post-op erken antikoagülasyon/mobilizasyonla nüks VTE korumasıdır.',
  redFlagBanner: {
    title: 'DVT / VTE 5 MUTLAK GÜVENLİK KURALI — < 1–3 AY ERTELEME, AKUT DVT’DE TURNİKE/IPC YASAĞI, İVK FİLTRESİ KILAVUZ TEL TUZAĞI, ASRA VE AKUT PE KRİZİ',
    message:
      '1) AKUT DVT / PE SONRASI < 1 AYDA ANTİKOAGÜLASYON KESİLİRSE REKÜRREN PE RİSKİ %40’A ÇIKAR — ELEKTİF CERRAHİ MUTLAK ERTELENİR (İDEAL BEKLEME ≥ 3 AY)! 2) AKUT DVT’Lİ EKSTREMİTEDE PNÖMATİK TURNİKE, ESMARCH BANDAJI, MASAJ VE ARALIKLI PNÖMATİK KOMPRESYON (IPC) TROMBÜSÜ KOPARIP ÖLÜMCÜL MASİF PE YAPAR — KESİNLİKLE YASAKTIR! 3) İVK FİLTRESİ OLAN HASTADA FEMORAL VEYA DERİN SANTRAL VENÖZ KATETER (SVK) TAKARKEN J-UÇLU KILAVUZ TEL FİLTREYE TAKILIP SIKIŞABİLİR (FİLTRE YER DEĞİŞİMİ / İVK YIRTIĞI!) — DÜZ UÇLU TEL, KISA MESAFE VE FLOROSKOPİ / EKİP FARKINDALIĞI! 4) DOAK’LARDA (APİKSABAN / RİVAROKSABAN / DABİGATRAN) RUTİN HEPARİN KÖPRÜLEMESİ YAPILMAZ (PAUSE); NÖROAKSİYEL BLOK ÖNCESİ ASRA KESME SÜRELERİNE (48–72+ SAAT, eGFR’YE GÖRE!) MUTLAKA UYULUR! 5) İNTRAOPERATİF ANİ ETCO₂ DÜŞÜŞÜ + DESATÜRASYON + HİPOTANSİYON = MASİF PULMONER EMBOLİ (SIVI BOLUSU ✕ · NORADRENALİN + VAZOPRESİN + ACİL TEE + PERT)!',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme Penceresi',
      value: '< 1 Ay ✕ · 1–3 Ay Risk · > 3 Ay Al',
      detail: '< 1 ay: mutlak ertele! 1–3 ay: mümkünse ≥ 3 ay bekle. Acil cerrahi (< 2–4 hf akut VTE + antikoag. ✕) → geçici İVK filtresi!',
      tone: 'rose',
    },
    {
      label: 'Akut DVT Mekanik Yasağı',
      value: 'Turnike ✕ · Esmarch ✕ · IPC ✕!',
      detail: 'Taze DVT’li bacakta turnike/IPC trombüsü koparıp masif PE yapar! IPC yalnızca sağlam/DVT dışlanmış bacağa takılır.',
      tone: 'amber',
    },
    {
      label: 'DOAK · Warfarin · ASRA',
      value: 'DOAK Köprü ✕ · Yüksek Riskte UFH/DMAH',
      detail: 'PAUSE: DOAK’ta köprüleme yapma! Warfarin’de yalnızca < 3 ay VTE / ağır trombofilide köprüle. ASRA nöroaksiyel sürelerine uy!',
      tone: 'indigo',
    },
    {
      label: 'İVK Filtresi & PE Alarmı',
      value: 'SVK J-Tel ✕ · Ani ETCO₂ ↓ = PE!',
      detail: 'İVK filtresine kılavuz tel sıkışabilir! İntraop ani ETCO₂ ↓ + hipoksi + şok = akut PE (#arac=emergencies&sub=pe)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Virchow Triadı & Perioperatif Hiperkoagülabilite: Cerrahi doku travması (doku faktörü salınımı), anesteziye bağlı venöz staz (kas gevşemesi + immobilite + pnömoperitonyum/litotomi) ve endotelyal hasar Virchow triadının üç kolunu aynı anda tetikler. Bu protrombotik durum ameliyattan sonra 2–4 hafta boyunca sürer — bu nedenle postoperatif PE’lerin çoğu ameliyat masasından çok post-op 3.–14. günlerde gelişir!',
    'Neden İlk 1–3 Ay Kritik Erteleme Penceresidir?: Akut proksimal DVT’de (popliteal, femoral, iliyak venler) taze pıhtı damar duvarına henüz organize olup yapışmamıştır (serbest yüzen / kırılgan trombüs). İlk 1 ayda antikoagülasyonun kesilmesi %40’a varan tekrarlayıcı VTE/PE riski taşır; 1–3 ay arasında risk ~%10’a iner; 3 aydan sonra trombüs fibrozisle duvarla bütünleştiğinden nüks riski dramatik biçimde azalır.',
    'Proksimal vs İzole Distal (Baldır) DVT & Üst Ekstremite DVT Farkı: Proksimal (popliteal ve üzeri) DVT yüksek PE (%50 sessiz/semptomatik) riski taşır ve mutlaka tam antikoagülasyon gerektirir. İzole distal baldır DVT’si daha düşük PE riski taşır ancak %15–20 oranında proksimale yayılabilir (semptomatik/kanser/cerrahi varsa tedavi edilir). Üst ekstremite DVT’si (çoğunlukla SVK, PICC, port veya pacemaker lead kaynaklı!) daha düşük ama gerçek (%5–10) PE riski taşır ve kateter işlevliyse antikoagülasyon altında hemen çekilmesi gerekmez.',
    'Geçici (Çıkarılabilir) İVK Filtresinin Gerçek Yeri & Anestezi Tuzağı: İVK filtresi yalnızca son 2–4 hafta içinde akut proksimal DVT/PE geçirmiş ve yüksek kanama riskli acil cerrahi nedeniyle antikoagülasyonun zorunlu olarak kesileceği hastalarda hayat kurtarır (ancak kendisi de uzun vadede İVK trombozu ve DVT nüksünü artırır — kanama riski geçer geçmez çıkarılmalıdır!). Anestezist için kritik tuzak: İVK filtresi olan hastada İJV/subklavyen/femoral santral kateter takarken J-uçlu kılavuz tel derin itilirse filtrenin bacaklarına dolanıp sıkışabilir!',
    'Özel Yüksek Riskli Trombofililer & Kanser İlişkili VTE (CAT): Aktif kanser, Antifosfolipid Sendromu (APS — üçlü pozitifte DOAK etkisiz/zararlıdır, yalnızca Warfarin veya DMAH kullanılır; ayrıca bazal aPTT yalancı uzun çıkar!), Antitrombin III eksikliği (Heparin direnci — standart Heparin dozuna ACT/aPTT yanıt vermez, AT-III konsantresi veya TDP gerekir!) ve Protein C/S eksikliği özel perioperatif dikkat gerektirir.',
  ],
  severityClassification: {
    title: 'VTE Zamanlaması ve Tromboz Risk Sınıfına Göre Perioperatif Karar Matrisi (ACCP 2022 / ASH)',
    rows: [
      {
        stage: 'Akut VTE (< 1 Ay — Proksimal DVT veya PE) · Çok Yüksek Risk',
        criteria:
          'Organize olmamış kırılgan trombüs; antikoagülasyon kesildiğinde tekrarlayıcı PE riski ~%40!',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİLERİ MUTLAK ERTELE! Hayat kurtarıcı acil cerrahi zorunluysa: antikoagülasyon kesilecekse pre-op geçici İVK filtresi + akut DVT’li bacakta turnike/IPC MUTLAK ✕ + post-op en erken saatte UFH/DMAH geri başlama!',
      },
      {
        stage: 'Subakut VTE (1–3 Ay) veya Ağır Trombofili (APS · Protein C/S/AT-III · Aktif Kanser VTE) · Yüksek Risk',
        criteria:
          'Antikoagülasyon kesildiğinde nüks riski hâlâ yüksek (%10+); Warfarin kullanıyorsa köprüleme (bridging) adayı!',
        anestheticImplication:
          'Elektif cerrahiyi mümkünse ≥ 3 ay dolana dek ERTELE! Ertelenemeyen (ör. kanser) cerrahide: Warfarin’de DMAH/UFH köprülemesi, DOAK’ta PAUSE kısa kesme + erken geri başlama, agresif mekanik profilaksi (sağlam bacakta IPC!).',
      },
      {
        stage: 'Orta Riskli Geçirilmiş VTE (3–12 Ay · Tekrarlayan VTE · Heterozigot Faktör V Leiden / Protrombin G20210A)',
        criteria:
          'Trombüs organize olmuş ancak perioperatif cerrahi stres nüksü tetikleyebilir.',
        anestheticImplication:
          'Elektif cerrahiye alınabilir. Rutin Warfarin köprülemesi gerekmez (post-op erken profilaktik/terapötik antikoagülasyon öncelikli!), DOAK PAUSE + ASRA sürelerine uy, erken mobilizasyon + IPC uygula.',
      },
      {
        stage: 'Düşük Riskli Eski VTE (> 12 Ay · Provoke Tek Atak, Aktif Kanser/Trombofili Yok)',
        criteria:
          'İdame antikoagülan genellikle tamamlanmış; yalnızca Caprini puanına göre artmış profilaksi gereksinimi.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır; Caprini skoruna göre post-op uygun süre (majör kanser/ortopedide 28–35 gün!) farmakolojik (DMAH/DOAK) + mekanik VTE profilaksisi planlanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Zamanlama Altın Kuralı: < 1 Ay Mutlak Ertele · 1–3 Ay Mümkünse ≥ 3 Aya Ertele!',
      content:
        'Akut DVT veya PE sonrası ilk 30 günde elektif cerrahi KESİNLİKLE yapılmaz. 1–3 ay arasında da nüks riski yüksek olduğundan tüm elektif işlemler en az 3 aylık antikoagülasyon tamamlanana dek ertelenir (yalnızca acil veya zaman-duyarlı kanser cerrahisi multidisipliner planla yapılır).',
    },
    {
      number: 2,
      title: 'Akut DVT’li Ekstremitede Turnike, Esmarch Bandajı, Masaj ve IPC MUTLAK YASAKTIR!',
      content:
        'Taze veya subakut DVT bulunan bacağa pnömatik turnike, elastik Esmarch boşaltma bandajı veya aralıklı pnömatik kompresyon (IPC) manşonu takılması trombüsü mekanik olarak yerinden koparıp saniyeler içinde ölümcül masif Pulmoner Emboliye (PEA arresti!) yol açar. IPC yalnızca DVT olmadığı Doppler ile doğrulanmış kontralateral bacağa uygulanır.',
    },
    {
      number: 3,
      title: 'Geçici İVK Filtresi Yalnızca Gerçek Endikasyonda — ve SVK Takarken J-Teli İleri İtme!',
      content:
        'Çıkarılabilir İVK filtresi yalnızca < 2–4 hafta akut proksimal DVT/PE + antikoagülasyonun zorunlu kesileceği acil cerrahi durumunda takılır (rutin profilaktik filtre zararlıdır!). İVK filtresi bulunan hastada santral venöz kateter takarken J-uçlu kılavuz teli asla 15–18 cm’den ileri itme (filtre bacaklarına takılıp sıkışabilir → düz/yumuşak uçlu tel, kısa mesafe veya EKG/floroskopi kılavuzluğu!).',
    },
    {
      number: 4,
      title: 'DOAK’ta Köprüleme YAPMA (PAUSE) · Warfarin’de Yalnızca Yüksek Tromboz Riskinde Köprüle · ASRA’ya Uy!',
      content:
        'Apiksaban, Rivaroksaban, Edoksaban ve Dabigatran kısa yarı ömürlü olduklarından perioperatif kesmede rutin DMAH/UFH köprülemesi YAPILMAZ (kanamayı 3 kat artırır — PAUSE!). Warfarin’de de yalnızca yüksek tromboz riskinde (< 3 ay VTE, ağır trombofili — APS/AT-III/Protein C-S, aktif kanser VTE) köprüleme yapılır. Nöroaksiyel blok (spinal/epidural) öncesi ASRA 2025 kesme süreleri (DOAK 48–72+ sa, terapötik Enoksaparin 24 sa, profilaktik Enoksaparin 12 sa, Fondaparinuks 36–42 sa, Warfarin INR ≤ 1,4!) eksiksiz doğrulanır.',
    },
    {
      number: 5,
      title: 'Özel Trombofili İncileri: Antitrombin III Eksikliğinde Heparin Direnci & APS’de Yalancı Uzun aPTT!',
      content:
        'Antitrombin III eksikliği olan hastada Heparin etki mekanizması AT-III’e bağımlı olduğundan standart Heparin dozlarıyla antikoagülasyon sağlanamaz (AT-III konsantresi, TDP veya direkt trombin inhibitörü gerekir!). Antifosfolipid Sendromunda (APS) ise lupus antikoagülanı laboratuvarda aPTT’yi yalancı uzatır (hasta kanamaya değil AĞIR TROMBOZA yatkındır — anti-Xa ile takip edilir ve nöroaksiyel öncesi gerçek antikoagülan durumu ayrıştırılır!).',
    },
    {
      number: 6,
      title: 'Post-Op Erken Antikoagülasyon, Erken Mobilizasyon & İntraoperatif PE Alarmı!',
      content:
        'Perioperatif VTE/PE’nin en büyük önleyicisi cerrahi hemostaz sağlanır sağlanmaz (düşük kanamada 24 sa, yüksek kanamada 48–72 sa) antikoagülasyona geri dönmek, epidural/rejyonal analjeziyle erken mobilizasyon sağlamak ve dehidrasyonu önlemektir. Masada ani ETCO₂ düşüşü + desatürasyon + hipotansiyon/yükselen CVP görülürse derhal Akut PE protokolüne (#arac=emergencies&sub=pe) geç!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Venöz Dönüş & Sıvı Dengesi',
      direction: 'stable',
      target: 'Övolemi (Dehidrasyon & hemokonsantrasyon ✕!) · Normotermi (> 36 °C)',
      rationale: 'Dehidrasyon ve hipotermi kan viskozitesini ve hiperkoagülabiliteyi artırarak yeni/tekrarlayan DVT gelişimini hızlandırır.',
    },
    {
      parameter: 'Geçirilmiş Masif PE / CTEPH Eşlik Ediyorsa (Sağ Ventrikül)',
      direction: 'up',
      target: 'MAP > PAB · PVR düşük tut (normoksi, normokapni, pH ≥ 7,35, PEEP ≤ 5–6 cmH₂O)',
      rationale: 'Geçirilmiş PE hastalarının %2–4’ünde kronik tromboembolik pulmoner hipertansiyon (CTEPH) gelişir — pre-op dispne varsa TTE ile RV/sPAP taranır!',
    },
    {
      parameter: 'Kapnografi (ETCO₂ — En Erken İntra-Op PE Alarmı!)',
      direction: 'stable',
      target: 'ETCO₂ trendini sürekli izle (ani > 5–10 mmHg düşüş + hipotansiyon = ACİL PE ŞÜPHESİ!)',
      rationale: 'Pulmoner embolide alveoler ölü boşluk aniden artar ve kardiyak debi düşer — ETCO₂ ani düşüşü en erken ve en duyarlı intraoperatif PE işaretidir!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Akut DVT’li Bacakta Pnömatik Turnike, Esmarch Bandajı ve Aralıklı Pnömatik Kompresyon (IPC)',
        detail: 'Organize olmamış venöz trombüsü mekanik olarak koparıp ani masif Pulmoner Emboliye ve kardiyak arreste yol açar.',
        alternative: 'Turnikesiz cerrahi; IPC yalnızca Doppler ile temiz olduğu doğrulanmış sağlam bacağa takılır',
      },
      {
        agent: 'ASRA Süreleri Dolmadan Nöroaksiyel Blok (Spinal / Epidural) — Aktif DOAK, Terapötik DMAH veya Warfarin Altında!',
        detail: 'Spinal/epidural hematom ve kalıcı parapleji riski yaratır (özellikle eGFR < 50 mL/dk’da Dabigatran/Rivaroksaban/Enoksaparin birikimi!).',
        alternative: 'ASRA 2025 sürelerini tam bekle veya genel anestezi / yüzeyel kompresibl periferik sinir bloğu uygula',
      },
      {
        agent: 'DOAK Kullanan Hastada Rutin Pre-Op Heparin / DMAH Köprülemesi',
        detail: 'PAUSE çalışmasında DOAK’larda köprülemenin trombozu azaltmadığı, aksine majör kanamayı dramatik artırdığı kanıtlanmıştır.',
        alternative: 'PAUSE protokolü: düşük kanama riskli cerrahide 1 gün (24–48 sa), yüksek kanama riskli cerrahide 2 gün (48–72 sa; Dabigatran CrCl < 50’de 3–4 gün) ara + köprüsüz geri başlama',
      },
      {
        agent: 'Üçlü Pozitif Antifosfolipid Sendromunda (APS) DOAK Kullanımı & Akut VTE’de Gereksiz Antifibrinolitik (TXA)',
        detail: 'Üçlü pozitif APS’de DOAK’lar Warfarin’e kıyasla yüksek tekrarlayıcı arteriyel/venöz tromboz yapar; akut/yüksek riskli VTE’de endikasyonsuz Traneksamik asit trombozu körükleyebilir.',
        alternative: 'APS’de Warfarin/DMAH; TXA yalnızca majör kanamada risk-yarar tartılarak',
      },
    ],
    caution: [
      {
        agent: 'Santral Venöz Kateterizasyon (İVK Filtresi Olan Hastada)',
        detail: 'J-uçlu kılavuz telin derin itilmesi İVK filtresine takılıp telin sıkışmasına veya filtrenin yerinden oynamasına yol açabilir.',
        alternative: 'Kılavuz teli 15–18 cm’den ileri itme, düz/yumuşak uçlu tel kullan, direnç hissedersen ASLA zorlama (floroskopi çağır!)',
      },
      {
        agent: 'Yüksek Basınçlı Laparoskopi (CO₂ Pnömoperitonyumu) & Uzun Litotomi / Ters Trendelenburg',
        detail: 'İnferior vena kava basısıyla alt ekstremite venöz stazını belirgin artırarak nüks DVT riskini yükseltir.',
        alternative: 'En düşük etkili pnömoperitonyum basıncı (< 12 mmHg), övolemi, sağlam bacakta IPC ve kısa cerrahi süre',
      },
      {
        agent: 'Rejyonal / Epidural Kateter Çekme Zamanlaması',
        detail: 'Post-op antikoagülan (DMAH / DOAK / UFH) başlandıktan sonra epidural kateterin yanlış saatte çekilmesi kateter yerleştirme kadar yüksek spinal hematom riski taşır!',
        alternative: 'Kateter çekimi için ASRA bekleme + çekim sonrası bir sonraki antikoagülan dozu için bekleme penceresine (ör. DMAH için ≥ 4 sa, DOAK için ≥ 6 sa) kesin uy!',
      },
    ],
    preferred: [
      {
        agent: 'PAUSE Protokolü (DOAK) + Risk-Katmanlı Köprüleme (Warfarin) + Caprini Post-Op Profilaksisi',
        detail: 'Perioperatif kanama ile ölümcül PE arasındaki en güncel kanıta dayalı dengeyi kurar (ACCP 2022).',
      },
      {
        agent: 'Rejyonal Anestezi / Periferik Bloklar (ASRA Süreleri Uygun & Koagülasyon Normalse!)',
        detail: 'Genel anesteziye kıyasla alt ekstremite kan akımını artırarak, cerrahi stres yanıtını azaltarak ve erken mobilizasyon sağlayarak post-op DVT/PE insidansını anlamlı biçimde düşürür!',
      },
      {
        agent: 'Aralıklı Pnömatik Kompresyon (IPC — Sağlam/DVT Dışlanmış Bacakta) + Erken Mobilizasyon',
        detail: 'Kanama riski yüksek cerrahilerde antikoagülasyon başlanana kadar en güvenli ve etkili mekanik VTE korumasıdır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'DOAK’lar (Apiksaban, Rivaroksaban, Edoksaban, Dabigatran)',
        action: 'hold',
        actionLabel: 'PAUSE + ASRA’YA GÖRE KES (KÖPRÜLEME ✕)',
        timing: 'Düşük kanama riskli cerrahi: 1 gün (24–48 sa); yüksek kanama / nöroaksiyel: 2–3 gün (Dabigatran + eGFR < 50’de 4–5 gün!)',
        rationale: 'Öngörülebilir kısa yarı ömür sayesinde köprüsüz güvenli cerrahi pencere sağlar.',
      },
      {
        drugClass: 'Warfarin (VKA)',
        action: 'hold',
        actionLabel: '5 GÜN ÖNCE KES · YÜKSEK RİSKTE DMAH/UFH KÖPRÜLE',
        timing: 'Ameliyattan 5 gün önce kes (hedef INR < 1,5; nöroaksiyel ≤ 1,4). Yalnızca < 3 ay VTE / ağır trombofilide köprüle (son terapötik DMAH 24 sa önce!)',
        rationale: 'Düşük-orta riskli VTE’de rutin köprüleme kanamayı artırır, trombozu azaltmaz.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut DVT veya PE (< 1 Ay) — Herhangi Bir Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (≥ 1 Ay; İdeal ≥ 3 Ay!)',
      detail: 'İlk 30 günde antikoagülasyon kesildiğinde rekürren PE riski %40’a ulaşır; elektif cerrahi kesinlikle yapılamaz.',
    },
    {
      condition: 'Subakut DVT veya PE (1–3 Ay) — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'MÜMKÜNSE ≥ 3 AY TAMAMLANANA DEK ERTELE',
      detail: '3 aylık ilk tedavi dönemi bitene dek nüks riski yüksektir; yalnızca zaman-duyarlı kanser/acil cerrahi özel antikoagülasyon planıyla alınır.',
    },
    {
      condition: 'Bacakta Yeni Tek Taraflı Şişlik, Kızarıklık, Hassasiyet (Wells ≥ 2) — Tanısız DVT Şüphesi!',
      decision: 'defer',
      decisionLabel: 'ERTELE — Pre-Op Kompresyon Venöz Doppler USG ile DVT Dışla!',
      detail: 'Tanısız akut DVT’li hastayı ameliyata almak (özellikle IPC/turnikeyle!) masif PE ve intraoperatif arrest yaratır.',
    },
    {
      condition: 'Stabil Geçirilmiş VTE (> 3 Ay) — Antikoagülasyon Planı Net & CTEPH/Dispne Yok',
      decision: 'proceed',
      decisionLabel: 'PAUSE / ASRA & CAPRİNİ PROFİLAKSİSİYLE GÜVENLE DEVAM',
      detail: 'Uygun kesme/geri başlama takvimi, övolemi, IPC ve erken mobilizasyonla güvenle opere edilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'VTE’nin tipi (proksimal DVT vs distal baldır vs PE vs üst ekstremite), tam tarihi (< 1 ay / 1–3 ay / > 3 ay), tetikleyici nedeni (provoke vs unprovoke / kanser / trombofili) ve mevcut antikoagülan ilacı/son doz saati kesinleştirilir.',
        'Mevcut İVK filtresi olup olmadığı (SVK kılavuz tel uyarısı!), bacakta yeni şişlik/çap farkı/hassasiyet (aktif nüks DVT?) ve geçirilmiş PE sonrası devam eden efor dispnesi (CTEPH — kronik tromboembolik PH taraması!) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Şüpheli bacak şişliği veya son 3 ayda akut DVT öyküsü varsa güncel Kompresyon Venöz Doppler USG (rezidüel/yeni proksimal trombüs?).',
        'Geçirilmiş PE + yeni/persistan dispne varsa TTE (sPAP/RV disfonksiyonu — CTEPH dışlaması!).',
        'Laboratuvar: eGFR/kreatinin (DOAK ve DMAH kesme süresini doğrudan belirler!!), INR/aPTT (Warfarin & APS lupus antikoagülanı kontrolü!), trombosit (HIT öyküsü?), Hb ve gerekirse anti-Xa düzeyi.',
      ],
      optimizationAndConsults: [
        '< 3 ay akut/subakut VTE, aktif kanser VTE, ağır trombofili (APS/AT-III) veya geçici İVK filtresi gereksiniminde Hematoloji + Girişimsel Radyoloji + Cerrahi ortak planı yapılır.',
        'Caprini VTE Risk Skoru hesaplanıp post-op profilaksi tipi ve süresi (majör kanser/ortopedide 28–35 gün!) önceden order edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'ASRA 2025 süreleri tam karşılanmışsa rejyonal/nöroaksiyel anestezi alt ekstremite kan akımını artırıp VTE riskini azalttığı için çok avantajlıdır; antikoagülasyon sürüyorsa genel anestezi + yüzeyel kompresibl blok seçilir.',
      ],
      monitoringAndAccess: [
        'Sürekli kapnografi (ETCO₂ trendi — intra-op PE’nin en erken alarmı!), SpO₂, 5-derivasyon EKG ve yüksek riskli/yakın PE hastasında invaziv arter hattı.',
        'İVK filtresi olan hastada santral kateter takarken J-uçlu kılavuz teli 15–18 cm’den ileri itme; akut DVT’li bacaktan IV erişim ve turnike/IPC kesinlikle kullanma!',
      ],
      airwayManagement: [
        'Standart güvenli hava yolu yönetimi; eşlik eden CTEPH/RV yükü varsa hipoksi/hiperkapni/yüksek PEEP’ten kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Övolemi, normotermi (> 36 °C), düşük-orta laparoskopi basıncı (< 12 mmHg) ve sağlam bacakta çalışan IPC ile venöz staz en aza indirilir.',
      ],
      ventilationFluidPosition: [
        'Akut DVT’li bacakta turnike, Esmarch bandajı, aşırı kalça fleksiyonu ve diz arkası basısı önlenir; CTEPH yoksa standart akciğer koruyucu ventilasyon uygulanır.',
      ],
      emergenceAndExtubation: [
        'Yumuşak ekstübasyon; uyanmada ani desatürasyon, taşikardi, göğüs ağrısı veya açıklanamayan hipotansiyon gelişirse derhal yatak başı TTE (RV dilatasyonu!) ile akut PE dışlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Post-op en kritik pencere 2.–14. günlerdir: erken mobilizasyon (mümkünse ilk 12–24 saatte!), yeterli hidrasyon, sağlam bacakta IPC ve yeni dispne/taşikardi/bacak şişliği için yüksek şüphe eşiği.',
      ],
      analgesiaStrategy: [
        'Erken mobilizasyonu destekleyen multimodal analjezi (Parasetamol + uygun rejyonal blok/kateter + titre opioid); antikoagülan altındaki hastada NSAİİ’ler GİS/cerrahi kanama riskini artırdığından kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antikoagülasyona Geri Dönüş: Cerrahi hemostaz sağlandığında düşük kanama riskli cerrahide 24 saatte, yüksek kanama riskli cerrahide 48–72 saatte terapötik DOAK/Warfarin geri başlanır (yüksek kanamalı vakada ilk 24–48 sa profilaktik DMAH ara köprüsü düşünülebilir!). Geçici İVK filtresi takıldıysa antikoagülasyon başlayınca çıkarılma randevusu mutlaka takip edilir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'vte-ivc-filter-and-pause',
      title: 'Hızlı Referans: Geçici İVK Filtresi Endikasyonları & PAUSE DOAK Kesme Özeti',
      badge: 'ACCP / PAUSE',
      tone: 'indigo',
      items: [
        'Geçici İVK Filtresi — NE ZAMAN EVET?: Yalnızca son 2–4 hafta içinde akut proksimal DVT/PE gelişmiş VE yüksek kanama riskli acil cerrahi nedeniyle antikoagülasyon zorunlu olarak kesilecekse! (Eski > 1–3 ay VTE’de veya rutin profilaksi için TAKILMAZ!)',
        'PAUSE DOAK Kesme Kuralı (Köprüleme YOK!): Apiksaban / Rivaroksaban / Edoksaban → Düşük kanama riskli cerrahide 1 gün (24–48 sa), yüksek kanama riskli/nöroaksiyelde 2–3 gün (48–72 sa) önce kes. Dabigatran (CrCl ≥ 50): 1 gün düşük / 2 gün yüksek; CrCl 30–49: 2 gün düşük / 4 gün yüksek (nöroaksiyelde ASRA’ya göre 3–5 gün!).',
        'HIT (Heparin-İndükte Trombositopeni) Öyküsü Varsa: UFH ve DMAH dahil TÜM heparin ürünleri (heparinli flush/arter hattı dahil!) MUTLAK YASAKTIR → Fondaparinuks, Argatroban, Bivalirudin veya DOAK kullanılır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Postoperatif Akut Masif Pulmoner Emboli (Ani ETCO₂ Düşüşü + RV Şoku / PEA)',
    subtitle: 'İlk 60 Saniyede MAP > PAB, PVR Düşürme, Acil TEE ve PERT Aktivasyonu',
    triggers: [
      'Akut DVT’li bacakta turnike/IPC/manipülasyon, antikoagülasyon kesikliği veya post-op mobilizasyon',
    ],
    recognition: [
      'Ani açıklanamayan ETCO₂ düşüşü (> 5–10 mmHg), ani derin desatürasyon (SpO₂ ↓), refrakter hipotansiyon, taşikardi ve yükselen CVP / JVD',
      'Acil TEE/TTE’de akut dilate sağ ventrikül (RV/LV > 1,0), D-şekilli LV, McConnell bulgusu veya pulmoner arterde hareketli trombüs!',
    ],
    immediateSteps: [
      '1. YARDIM + PERT EKİBİ ÇAĞIR · FiO₂ 1,0 VER · CERRAHİYİ DURDUR: N₂O kapalı, PEEP’i düşük tut (≤ 5 cmH₂O), Pplato < 27 cmH₂O sağla!',
      '2. ANINDA MAP > PAB SAĞLA (BÜYÜK SIVI BOLUSU VERME!): Noradrenalin + VAZOPRESİN (0,03–0,04 Ü/dk — PVR’yi artırmaz!) başlat; dilate RV’ye aşırı sıvı yüklemek septumu sola itip arrest yapar! Varsa inhale iNO / İloprost / inhale Milrinon ekle.',
      '3. ACİL TEE DOĞRULAMASI & REPERFÜZYON: Cerrahi kanama izniyle IV Unfraksiyone Heparin (80 Ü/kg bolus); masif PE şokunda yakın majör cerrahi nedeniyle sistemik tromboliz kontrendike ise DERHAL KATETER TROMBEKTOMİ / CERRAHİ EMBOLEKTOMİ / VA-ECMO (ECPR) aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Akut Pulmoner Emboli (PE) Tam Acil Protokolünü Aç',
  },
  quickChecklist: [
    'VTE’nin tipi ve tam tarihi doğrulandı (< 1 ay mutlak ertele; 1–3 ay mümkünse ≥ 3 aya ertele!)',
    'Akut DVT’li ekstremitede turnike, Esmarch bandajı ve IPC KESİNLİKLE yasaklandı; IPC yalnızca temiz bacağa planlandı',
    'eGFR’ye göre DOAK (PAUSE — köprülemesiz!) veya Warfarin (yalnızca yüksek riskte köprüleme!) ve ASRA 2025 nöroaksiyel süreleri doğrulandı',
    'İVK filtresi varsa SVK J-tel kısıtlaması not edildi; HIT öyküsü varsa tüm heparin ürünleri (flush dahil!) yasaklandı',
    'Geçirilmiş PE’de dispne/CTEPH tarandı; sürekli ETCO₂ izlemi, övolemi, normotermi ve post-op Caprini + erken antikoagülasyon dönüşü planlandı',
  ],
  contextualLinks: [
    {
      label: 'Yüzeyel Tromboflebit — SVT (SFJ < 3 cm, CALISTO Fondaparinuks & Septik SVT)',
      href: '#arac=comorbidities&sub=superficial-thrombophlebitis',
      badge: 'Venöz',
    },
    {
      label: 'Alt Ekstremite Kronik Venöz Hastalığı — CVI (Varis, CEAP C1–C6 & PTS)',
      href: '#arac=comorbidities&sub=chronic-venous-disease',
      badge: 'Venöz',
    },
    {
      label: 'Kor Pulmonale (Akut PE Kaynaklı ACP & RV Koruyucu Ventilasyon)',
      href: '#arac=comorbidities&sub=cor-pulmonale',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 4 CTEPH & Kesintisiz Antikoagülasyon)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Grup 4 PH',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA 2025 · DOAK / DMAH / Warfarin)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'ASRA',
    },
    {
      label: 'Akut Pulmoner Emboli — Acil Protokol',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil Kriz',
    },
    {
      label: 'Heparin Protokolü (Akut PE & Köprüleme)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin Protokolü (DMAH Köprüleme & ASRA 12/24 sa)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Apiksaban Protokolü (PAUSE & ASRA Kesme Süreleri)',
      href: '#tedavi=apixaban',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin Protokolü (Akut PE Şokunda PVR-Nötr MAP > PAB)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Douketis JD, Spyropoulos AC, Murad MH, et al. Perioperative Management of Antithrombotic Therapy: An American College of Chest Physicians (ACCP/CHEST) Clinical Practice Guideline. Chest. 2022;162(5):e207-e243.',
      type: 'guideline',
      note: 'VTE risk sınıflaması (< 3 ay yüksek risk), DOAK’ta köprüleme yapılmaması (PAUSE), Warfarin köprüleme kriterleri ve erken post-op geri başlama.',
    },
    {
      citation:
        'Douketis JD, Spyropoulos AC, Duncan J, et al. (PAUSE Study). Perioperative Management of Patients With Atrial Fibrillation Receiving a Direct Oral Anticoagulant. JAMA Intern Med. 2019;179(11):1469-1478.',
      type: 'trial',
      note: 'Standartlaştırılmış, köprülemesiz DOAK kesme/başlama protokolünün güvenli düşük kanama ve tromboz oranlarını kanıtlayan çok merkezli çalışma.',
    },
    {
      citation:
        'Ortel TL, Neumann I, Ageno W, et al. American Society of Hematology (ASH) 2020 Guidelines for Management of Venous Thromboembolism & Konstantinides SV, et al. 2019 ESC Acute PE Guidelines.',
      type: 'guideline',
      note: 'Akut VTE erteleme pencereleri, geçici İVK filtresi kısıtlı endikasyonları, kanser/APS yönetimi ve akut PE tedavisi.',
    },
    {
      citation:
        'Kopp SL, Vandermeulen E, McBane RD, et al. Regional Anesthesia in the Patient Receiving Antithrombotic or Thrombolytic Therapy (ASRA 5th Ed., 2025) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Nöroaksiyel blok ve kateter çekiminde kesin antikoagülan zamanlamaları, İVK filtresi SVK kılavuz tel uyarısı ve akut DVT’de mekanik kontrendikasyonlar.',
    },
  ],
};
