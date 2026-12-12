import { ComorbidityDefinition } from '../../types/comorbidities';

export const tetralogyOfFallot: ComorbidityDefinition = {
  id: 'tetralogy-of-fallot',
  name: 'Fallot Tetralojisi (TOF · Onarılmamış & Onarılmış rTOF)',
  englishName: 'Tetralogy of Fallot (ORPHA:3303) — Perioperative Tet Spell, SVR/PVR & Repaired Adult TOF Management',
  shortCode: 'TOF / rTOF',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:3303',
  aliases: [
    'TOF',
    'rTOF',
    'Fallot',
    'Fallot Tetralojisi',
    'Tetralogy of Fallot',
    'ORPHA:3303',
    'Tet Atağı',
    'Hipersiyanotik Atak',
    'İnfundibüler Spazm',
    'Blalock-Taussig',
    'BT Şantı',
    '22q11.2',
    'DiGeorge',
    'QRS 180 ms',
    'ACHD',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:3303 · OrphanAnesthesia', tone: 'indigo' },
    { label: 'Tet Atağı: Fenilefrin + Sıvı + Esmolol', tone: 'rose' },
    { label: 'Onarılmamış: SVR YÜKSEK · PVR DÜŞÜK', tone: 'amber' },
    { label: 'rTOF: Serbest PY · QRS ≥ 180 ms · BT Kolu', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia & ACHD Kılavuzları · ORPHA:3303 · ESC ACHD 2020 · AHA/ACC ACHD 2018 · Stoelting’s 8. Baskı',
  summary:
    'Fallot Tetralojisi (TOF — insidans ~3/10.000; en sık siyanotik konjenital kalp hastalığı) dört klasik bileşenden oluşur: non-restriktif VSD, sağ ventrikül çıkış yolu obstrüksiyonu (RVOTO — dinamik infundibüler + valvüler), ata binen (overriding) aort ve sağ ventrikül hipertrofisi (RVH). Klinik yönetim hastanın üç evresine göre tamamen değişir: (1) Onarılmamış TOF’ta en korkulan acil hipersiyanotik (“Tet”) ataktır (SVR yüksek, PVR düşük, yeterli ön yük ve β-bloker/Fenilefrin hazır!), (2) Palyatif Blalock-Taussig şantında Qp/Qs dengesi ve kontralateral kol takibi esastır, (3) Onarılmış erişkin TOF’ta (rTOF) ise serbest pulmoner yetmezlik, RV dilatasyonu, QRS ≥ 180 ms / malign VT ve aort kökü dilatasyonu ön plandadır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) ONARILMAMIŞ TOF’TA ANİ SVR DÜŞÜŞÜNE (Hızlı Propofol, Tek-Doz Spinal, Venodilatör) VE SEMPATİK İNFUNDİBÜLER SPAZMA (Ağrı, Dehidratasyon, Efedrin, İzoproterenol, Dobutamin) ASLA İZİN VERME — ölümcül HİPERSİYANOTİK (“TET”) ATAK tetikler! 2) TET ATAĞINDA İLK İLAÇ β-AGONİST DEĞİL, SAF α₁-AGONİST FENİLEFRİN + IV SIVI + ESMOLOL’DÜR! 3) TÜM ONARILMAMIŞ / REZİDÜEL ŞANTLI TOF’TA KATİ SIFIR HAVA KABARCIĞI & N₂O YASAĞI! 4) KLASİK BLALOCK-TAUSSİG (BT) ŞANTI OLAN KOLDA TANSİYON/ARTERİYEL HAT YALANCI DÜŞÜK ÇIKAR → KONTRALATERAL KOLU KULLAN!',
  },
  cockpitHighlights: [
    {
      label: 'Onarılmamış TOF (Tet Atağı Koruması)',
      value: 'SVR YÜKSEK · PVR DÜŞÜK · Övolemi',
      detail: 'İnfundibüler spazmı önle: pre-op hidrasyon, derin analjezi, Fenilefrin + Esmolol hazır; β-agonist YASAK!',
      tone: 'rose',
    },
    {
      label: 'Onarılmış Erişkin TOF (rTOF)',
      value: 'Serbest PY · QRS ≥ 180 ms · ICD',
      detail: 'Geç dönemde RV dilatasyonu, VT/atrial flutter (IART), rezidüel PS/VSD ve aort kökü dilatasyonu taranır',
      tone: 'sky',
    },
    {
      label: 'Klasik BT Şantı & Hava Kuralı',
      value: 'Karşı Kol Arter · SIFIR Hava · N₂O Yok',
      detail: 'Klasik BT şantı tarafında tansiyon düşük ölçer; tüm IV hatlara 0,2 µm hava filtresi tak!',
      tone: 'amber',
    },
    {
      label: '22q11.2 (DiGeorge) & Havayolu (%11)',
      value: 'Ca²⁺ · Işınlanmış Kan · Küçük ETT',
      detail: '~%15 olguda 22q11.2 (hipokalsemi, yarık damak, immün yetmezlik); %11 trakeal darlık/malazi → küçük ETT hazır!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Onarılmamış TOF & Dinamik İnfundibüler Spazm (“Tet” Atağı): Geniş non-restriktif VSD nedeniyle LV ve RV basınçları eşittir; kanın akciğere mi (pulmoner akım) yoksa aortaya mı (R → L şant) gideceğini RVOT direnci (sabit valvüler + DİNAMİK kaslı infundibulum) ile SVR arasındaki denge belirler. Ağrı, dehidratasyon, katekolamin artışı veya ani SVR düşüşü kaslı infundibulumu spazma sokarak pulmoner kan akımını keser ve derin hipoksemi/asidoz (“Tet” atağı) oluşturur!',
    'Palyatif Blalock-Taussig (BT / mBT) Şantı Fizyolojisi: Subklavyen arterden pulmoner artere kan taşır. Hipotansiyon/dehidratasyon şant trombozu ve ağır hipoksemi yapar; öte yandan aşırı yüksek SpO₂ (> %90) pulmoner aşırı akım (Qp >> Qs) ve sistemik hipoperfüzyon/laktik asidoz göstergesidir (hedef SpO₂ genellikle %75–85).',
    'Onarılmış Erişkin TOF (rTOF) Sekelleri: Transanüler yama onarımı sonrası çocuklukta hayat kurtaran cerrahi, erişkinlikte kronik serbest Pulmoner Yetmezlik (PY), RV dilatasyonu/disfonksiyonu, rezidüel RVOTO, QRS genişlemesi (≥ 180 ms = VT/ani ölüm riski!), atriyal flutter (IART) ve aort kökü dilatasyonu/AY bırakır.',
    'Kromozomal İlişkiler & Trakeal Anomaliler (OrphanAnesthesia): ~%15 olguda 22q11.2 (DiGeorge/velokardiyofasiyal) sendromu (hipokalsemi, yarık damak/zor havayolu, T-hücre immün yetmezliği → ışınlanmış kan!), ayrıca Down (Trizomi 21) ve Edwards (Trizomi 18) sendromu eşlik edebilir; %11 hastada eşlik eden trakeal anomali/darlık bulunur.',
  ],
  severityClassification: {
    title: 'Fallot Tetralojisinin 3 Klinik Evresi & Anestezi Stratejisi (OrphanAnesthesia · ESC ACHD 2020)',
    rows: [
      {
        stage: '1. Onarılmamış TOF (Klasik Siyanotik veya “Pink TOF”)',
        criteria: 'Non-restriktif VSD + dinamik/sabit RVOTO · Bazal SpO₂ %70–90 · Hipersiyanotik (“Tet”) atak ve çömelme öyküsü · Sekonder eritrositoz',
        anestheticImplication:
          'EN YÜKSEK İNTRA-OP ŞANT RİSKİ! SVR YÜKSEK (Fenilefrin hazır!), PVR DÜŞÜK, pre-op hidrasyon (asla dehidrate bırakma!), sempatik uyarı/β-agonist YASAK, sıfır hava kabarcığı!',
      },
      {
        stage: '2. Palyatif Şantlı TOF (Klasik / Modifiye Blalock-Taussig Şantı)',
        criteria: 'Sistemik-pulmoner şant bağımlı pulmoner akım · Hedef SpO₂ %75–85 · Şant açıklığı için Aspirin / hidrasyon bağımlılığı',
        anestheticImplication:
          'Hipotansiyon/dehidratasyon şantı tromboze eder; gereksiz %100 O₂ sistemik çalma yapar! Klasik BT şantı tarafı koldan tansiyon/arteriyel hat ALMA — karşı kolu kullan!',
      },
      {
        stage: '3. Tam Onarılmış Erişkin TOF (rTOF)',
        criteria: 'Çocuklukta tam onarım geçirmiş · Olası geç sekeller: ciddi serbest PY, RV dilatasyonu, QRS ≥ 180 ms (VT/ICD!), rezidüel PS/VSD, aort kökü dilatasyonu',
        anestheticImplication:
          'İyi kompanse rTOF genel ve rejyonal anesteziyi iyi tolere eder; ancak ciddi PY/RV disfonksiyonu varsa PVR’yi düşük tut, bradikardiden kaçın, QRS ≥ 180 ms/ICD varsa defibrilatör pedlerini hazırla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Onarılmamış TOF’ta 4 Altın Hedef: YÜKSEK SVR · DÜŞÜK PVR · YETERLİ ÖN YÜK · DÜŞÜK İNFUNDİBÜLER KONTRAKTİLİTE',
      content:
        'Ağrı, hipovolemi ve ani SVR düşüşü (hızlı Propofol, tek-doz spinal) dinamik infundibüler spazmı ve R → L şantı fırlatarak hipersiyanotik “Tet” atağı yaratır. Pre-op açlık hipovolemisini IV sıvıyla önle; indüksiyonda SVR’yi koruyan ajanlar (Ketamin/Etomidat + opioid) ve masada hazır Fenilefrin + Esmolol bulundur!',
    },
    {
      number: 2,
      title: '“Tet” Atağında β-Agonist (Efedrin/İzoproterenol/Dobutamin) KESİNLİKLE VERME — İlaç: FENİLEFRİN + SIVI + ESMOLOL!',
      content:
        'β-adrenerjik uyarım kaslı RV infundibulumunu daha fazla kasarak obstrüksiyonu öldürücü biçimde kapatır! Saf α₁-agonist Fenilefrin SVR’yi artırarak R → L şantı anında tersine çevirir; IV sıvı bolusu infundibulumu genişletir; Esmolol/Propranolol ise kaslı infundibüler spazmı gevşetir.',
    },
    {
      number: 3,
      title: 'Onarılmış Erişkin TOF’ta (rTOF) 4 Zorunlu Kontrol: Pulmoner Yetmezlik · QRS ≥ 180 ms · BT Şantı Kolu · Aort Kökü',
      content:
        'rTOF’ta QRS ≥ 180 ms malign VT ve ani ölümün en güçlü göstergesidir (defibrilatör pedleri ve ICD planı!). Ciddi serbest PY varsa PVR düşük tutulur ve bradikardiden (< 60/dk) kaçınılır. Klasik BT şantı olan kolda arteriyel basınç yalancı düşük çıkar — karşı kolu kullan!',
    },
    {
      number: 4,
      title: '22q11.2 (DiGeorge) & Trakeal Anomali (%11) Hazırlığı + Sıfır Hava Kabarcığı / N₂O Yasağı',
      content:
        '22q11.2 varsa iyonize Ca²⁺ kontrolü, yarık damak/zor havayolu hazırlığı ve ışınlanmış kan ürünü zorunludur; %11 olguda trakeal darlık görülebildiğinden bir boy küçük ETT hazır bulundurulur. Onarılmamış veya rezidüel VSD’li tüm TOF hastalarında katı sıfır hava kabarcığı ve N₂O yasağı uygulanır.',
    },
    {
      number: 5,
      title: 'Obstetrikte Uterotoniklere Dikkat (OrphanAnesthesia): Hızlı Oksitosin Bolusu, Ergometrin ve Karboprosttan Kaçın!',
      content:
        'Hızlı IV Oksitosin bolusu ani SVR düşüşü + taşikardi, Karboprost (PGF₂α) ise şiddetli PVR artışı yapar — ikisi de TOF/rTOF’ta akut dekompansasyon yaratabilir. Yavaş dilüe Oksitosin infüzyonu ve yavaş titre epidural / düşük doz ardışık CSE tercih edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ard Yük (SVR — Onarılmamış TOF’ta Mutlak 1. Öncelik!)',
      direction: 'up',
      target: 'Yüksek – Normal Koru (Ani SVR düşüşü = Tet Atağı! · Fenilefrin hazır)',
      rationale:
        'SVR arttıkça non-restriktif VSD üzerinden sağdan-sola şant azalır ve kan pulmoner dolaşıma yönelir.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (Normokapni/hafif hipokapni · pH normal · N₂O ve yüksek PEEP yok)',
      rationale:
        'Hem onarılmamış TOF’ta pulmoner kan akımını korumak hem rTOF’ta ciddi PY/RV yükünü azaltmak için PVR en düşük düzeyde tutulur.',
    },
    {
      parameter: 'Ön Yük (Preload / Hidrasyon)',
      direction: 'up',
      target: 'Yüksek–Normal (Asla dehidrate bırakma! · BT şantında tromboz riski)',
      rationale:
        'Hipovolemi RV infundibulumunu daraltarak dinamik spazmı (Tet atağını) tetikler ve BT şantı akımını durdurur (rTOF’ta aşırı sıvı yükünden de kaçın!).',
    },
    {
      parameter: 'Kalp Hızı & İnfundibüler Kontraktilite',
      direction: 'avoid_swing',
      target: 'Onarılmamış TOF: Yavaş–Normal (Taşikardi/katekolamin YASAK!) · rTOF + Ciddi PY: 75–95/dk (Bradikardi yok!)',
      rationale:
        'Onarılmamış TOF’ta taşikardi ve β-uyarım infundibüler spazm yapar; rTOF + serbest PY’de ise bradikardi diyastolik kaçağı artırır.',
    },
    {
      parameter: 'Oksijenasyon Hedefi',
      direction: 'stable',
      target: 'Onarılmamış / BT Şantı: Bazal SpO₂ (%75–85) Koru · rTOF: SpO₂ ≥ %95',
      rationale:
        'BT şantlı hastada %95–100 SpO₂ pulmoner aşırı akım ve sistemik hipoperfüzyon işareti olabilir; bazaldan ani düşüş Tet atağı/şant tıkanıklığı alarmıdır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Propranolol / β-Blokerler (Onarılmamış TOF’ta Tet Atağı Profilaksisi · rTOF’ta Aritmi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'İnfundibüler spazmı ve perioperatif taşikardi/ventriküler aritmiyi önleyen en güçlü kalkandır.',
      },
      {
        drugClass: 'Aspirin (Palyatif Blalock-Taussig Şantı Açıklığı İçin!)',
        action: 'continue',
        actionLabel: 'ASLA KESME — ŞANT TROMBOZU RİSKİ!',
        timing: 'BT şantlı hastalarda perioperatif kesintisiz devam edilir',
        rationale: 'Şant trombozu saniyeler-dakikalar içinde ölümcül hipoksemiye yol açar.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023)',
        action: 'individualize',
        actionLabel: 'ONARILMAMIŞ / BT ŞANTI / TPVR-KONDÜİTTE ZORUNLU',
        timing: 'Onarılmamış siyanotik TOF, palyatif BT şantı, prostetik pulmoner kapak/kondüit (TPVR dahil!) veya rezidüel şantlı yamada yüksek riskli dental işlemlerde Class I ZORUNLU; tam onarılmış (> 6 ay) rezidüelsiz ve protezsiz rTOF’ta gerekmez',
        rationale: 'ESC 2023 yüksek riskli konjenital kalp hastalığı profilaksi kriterlerine uygundur.',
      },
    ],
    avoid: [
      {
        agent: 'Onarılmamış TOF’ta β-Agonistler / İnotroplar (İzoproterenol, Dobutamin, Efedrin, Yüksek Doz Adrenalin)',
        detail:
          'RV infundibulumundaki β₁-reseptörleri uyararak dinamik spazmı ağırlaştırır, SVR’yi (β₂) düşürür ve ölümcül hipersiyanotik Tet atağını derinleştirir!',
        alternative: 'Hipotansiyon ve Tet atağında saf α₁-agonist FENİLEFRİN + IV sıvı + Esmolol!',
      },
      {
        agent: 'Onarılmamış TOF’ta Tek-Doz Yüksek Spinal, Venodilatörler (Nitrogliserin) & Hızlı Propofol Bolusu',
        detail: 'Ani SVR ve ön yük düşüşü R → L şantı fırlatıp refrakter siyanoz ve kardiyak arrest yapar.',
        alternative: 'Genel anestezi (Ketamin/Etomidat + opioid) veya periferik sinir bloğu; obstetrik rTOF’ta yavaş titre epidural/düşük doz CSE.',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basıncı',
        detail: 'PVR’yi yükseltip pulmoner kan akımını azaltır; N₂O ayrıca onarılmamış/rezidüel VSD’de paradoksal hava embolisini genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük plato basıncı ve düşük-orta PEEP (0–5 cmH₂O).',
      },
      {
        agent: 'Obstetrikte Hızlı IV Oksitosin Bolusu, Ergometrin ve Karboprost (PGF₂α)',
        detail: 'Oksitosin bolusu ani SVR düşüşü + taşikardi, Karboprost şiddetli PVR artışı, Ergometrin koroner/sistemik vazospazm yapar (OrphanAnesthesia).',
        alternative: 'Oksitosini çok yavaş dilüe infüzyonla titre et.',
      },
    ],
    caution: [
      {
        agent: 'İnhalasyon İndüksiyonu (Onarılmamış Siyanotik TOF’ta)',
        detail: 'R → L şant nedeniyle inhalasyon indüksiyonu YAVAŞLAR; ayrıca yüksek konsantrasyon Sevofluran/İzofluran SVR’yi düşürebilir — IV yol açılabiliyorsa Ketamin/Etomidat + opioid + Fenilefrin hazır tutmak daha öngörülebilirdir (maske indüksiyonunda yüksek FiO₂ + nazik titrasyon + erken IV yol!).',
      },
      {
        agent: 'Siyanotik TOF’ta Uzun Açlık & Hct > %55 Koagülasyon Tüpü',
        detail: 'Dehidratasyon hem Tet atağını hem hiperviskozite trombozunu (inme/BT şant tıkanması!) tetikler; Hct > %55 ise sitratlı koagülasyon tüp hacmi ayarlanmalıdır.',
      },
    ],
    preferred: [
      {
        agent: 'Onarılmamış TOF İndüksiyonu: IV Ketamin (1–2 mg/kg — SVR’yi korur!) veya Etomidat + Fentanil/Sufentanil + Roküronyum/Veküronyum',
        detail: 'SVR’yi koruyarak R → L şant artışını önler; opioid bileşeni sempatik infundibüler spazmı baskılar.',
      },
      {
        agent: 'Hipotansiyon & Tet Atağı 1. Basamak: FENİLEFRİN (pediatrik 5–10 mcg/kg bolus + 1–5 mcg/kg/dk infüzyon · erişkin 50–100 mcg bolus) + IV Sıvı + ESMOLOL',
        detail: 'SVR’yi hızla yükselterek R → L şantı geri çevirir ve Esmolol ile dinamik infundibüler spazmı çözer.',
      },
      {
        agent: 'rTOF (Onarılmış Erişkin): Etomidat/Yavaş Titre Propofol + Dengeli Opioid · Vazopressörde Vazopressin/Noradrenalin · Periferik Blok / Yavaş Titre Epidural',
        detail: 'Ciddi PY varsa düşük PVR ve 75–95/dk kalp hızı korunur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Onarılmamış Siyanotik TOF (Sık Tet Atağı) veya Palyatif BT Şantlı Hasta — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'TERCİHEN ÖNCE TAM ONARIM · ZORUNLUYSA KONJENİTAL KALP MERKEZİNDE!',
      detail:
        'OrphanAnesthesia & AHA/ACC ACHD: Onarılmamış veya palyatif şantlı kompleks TOF hastalarının non-kardiyak cerrahileri deneyimli pediatrik/ACHD kardiyak anestezi ve kardiyoloji ekibi olan merkezlerde yapılmalıdır.',
    },
    {
      condition: 'Onarılmış Erişkin TOF (rTOF) + Ciddi Semptomatik PY / İleri RV Dilatasyonu (RVEDVi ≥ 160 mL/m²) veya Kontrolsüz VT / QRS ≥ 180 ms',
      decision: 'defer',
      decisionLabel: 'ACHD / ELEKTROFİZYOLOJİ DEĞERLENDİRMESİ',
      detail: 'Elektif majör cerrahi öncesi pulmoner kapak replasmanı (PVR/TPVR) ve ICD/aritmi değerlendirmesi Kardiyoloji ile planlanır.',
    },
    {
      condition: 'İyi Kompanse Onarılmış TOF (rTOF — Normal/Hafif PY, Korunmuş RV, Aritmi Yok)',
      decision: 'proceed',
      decisionLabel: 'STANDART GÜVENLİKLE İLERLENEBİLİR',
      detail: 'OrphanAnesthesia: Kompanse onarılmış TOF hastaları genel ve rejyonal anesteziyi iyi tolere eder.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'TOF evresi netleştirilir: Onarılmamış (Tet atağı sıklığı, bazal SpO₂, çömelme), palyatif şantlı (hangi kolda klasik/modifiye BT şantı!), veya tam onarılmış (cerrahi yılı, transanüler yama, protez/TPVR, ICD/pacemaker!).',
        '22q11.2 (DiGeorge), Down (Trizomi 21) veya Edwards (Trizomi 18) sendromu dismorfik özellikleri, yarık damak, ses kısıklığı/stridor (trakeal darlık/malazi %11!) ve gebelik durumu değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE) / CMR: Onarılmamışta RVOTO derecesi, VSD ve koroner anomali (LAD’nin RCA’dan çıkıp RVOT’u çaprazlaması!); rTOF’ta serbest PY şiddeti, RV hacimleri (RVEDVi/RVESVi), rezidüel PS/VSD, TY ve **aort kökü çapı / AY**.',
        '12-Derivasyonlu EKG: Onarılmamışta sağ aks + RVH; rTOF’ta RBBB + **QRS süresi (≥ 180 ms = VT/ani ölüm alarmı!)**, PR/QT ve atriyal flutter (IART) taraması.',
        'Laboratuvar: Bazal oda havası SpO₂, hemogram/Hct (siyanotikse sekonder eritrositoz + Hct > %55 sitrat ayarı!), **serum iyonize Ca²⁺** (22q11.2 hipokalsemisi!), K⁺/Mg²⁺ ve böbrek fonksiyonları.',
      ],
      optimizationAndConsults: [
        'Onarılmamış veya BT şantlı TOF’ta uzun pre-op açlıktan kesinlikle kaçınılır — ameliyat öncesi berrak sıvı veya **pre-op IV izotonik hidrasyon** zorunludur! Çocuklarda ağlama/anksiyeteyi önlemek için nazik premedikasyon (oral/intranazal Midazolam veya Fentanil) Tet atağı riskini belirgin azaltır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Onarılmamış TOF: Anksiyoliz + IV hidrasyon + Ketamin/Etomidat + opioid indüksiyonu (N₂O YOK!), düşük-orta MAC Sevofluran/TIVA; tek-doz spinalden kesin kaçın.',
        'Onarılmış rTOF: Genel anestezi (N₂O YOK!), periferik sinir bloğu veya (rezidüel ciddi darlık/antikoagülasyon yoksa) yavaş titre epidural/düşük doz CSE iyi tolere edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + SpO₂ (bazal hedef!) + rTOF (QRS ≥ 180 ms/ICD) ve onarılmamış TOF’ta göğüste hazır defibrilatör pedleri.',
        'İnvaziv Arteriyel Hat: Onarılmamış TOF, BT şantı veya ciddi PY/majör cerrahide pre-indüksiyon (veya pediatrikte indüksiyon hemen sonrası) — **Klasik BT şantı olan kolun KARŞI KOLUNDAN (veya femoral)!**',
        'SIFIR HAVA KABARCIĞI: Onarılmamış veya rezidüel VSD’li hastalarda tüm IV hatlarda 0,2 µm hava filtresi şarttır. rTOF’ta ciddi PY veya TPVR (Melody/Sapien) varsa PAC’den kaçınılır (TEE tercih edilir).',
      ],
      airwayManagement: [
        'İzole TOF’ta spesifik zor havayolu yoktur; ancak **22q11.2 (DiGeorge), Down ve Trizomi 18** eşlikçiliği nedeniyle dismorfik zor havayolu ekipmanı (video laringoskop) hazır bulundurulmalıdır.',
        '**OrphanAnesthesia Uyarısı:** TOF hastalarının **~%11’inde eşlik eden trakeal anomali (darlık/trakeomalazi)** bulunur → standart yaş/boy ölçüsüne ek olarak **yarım–bir boy küçük endotrakeal tüpler** mutlaka masada hazır olmalıdır!',
      ],
      inductionAndMaintenance: [
        'Onarılmamış TOF’ta indüksiyon öncesi **Fenilefrin** ve **Esmolol** çekili ve hazır olmalıdır; entübasyon öncesi derin analjezi ile sempatik infundibüler spazm önlenir.',
        'R → L şantlı hastada IV ilaçların hızlı, inhalasyonun yavaş etki edeceği unutulmadan nazik titre edilir.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Düşük tidal volüm (6–8 mL/kg), düşük plato basıncı, düşük-orta PEEP (0–5 cmH₂O) ve normokapni ile PVR düşük tutulur (BT şantında aşırı hiperoksi ile sistemik çalma yapma!).',
        'Sıvı Yönetimi: Onarılmamış TOF ve BT şantında hipovolemi asla tolere edilmez (kanama erken yerine konur; 22q11.2 varsa **ışınlanmış kan ürünü** kullan!).',
      ],
      emergenceAndExtubation: [
        'Ağrı, ağlama, ajitasyon, hipoksi ve hiperkapni (onarılmamışta Tet atağı, rTOF’ta PVR/aritmi tetikleyicisi!) önlenerek derin analjezi, normotermi ve tam NMB geri dönüşüyle sakin ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Onarılmamış TOF, BT şantı veya ciddi PY / QRS ≥ 180 ms rTOF hastaları post-op ilk 24–48 saat sürekli EKG telemetrili ve SpO₂ takipli HDU/YBÜ’de izlenmelidir (erken onarım sonrası JET, geç rTOF’ta IART/VT takibi!).',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (rejiyonal blok + parasetamol + titre opioid) ile ağrı kaynaklı sempatik deşarj (Tet atağı / aritmi) engellenirken solunum depresyonu/hiperkapniden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Propranolol (Tet profilaksisi), BT şantı Aspirini ve (varsa) ICD ayarları aksatılmadan sürdürülür; erken DVT profilaksisi ve yeterli hidrasyon sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tof-22q11-bt-shunt-and-obstetric',
      title: '22q11.2 (DiGeorge), BT Şantı Qp/Qs Dengesi & Gebelikte TOF (OrphanAnesthesia)',
      badge: 'OrphanAnesthesia Özel İncileri',
      tone: 'indigo',
      items: [
        '22q11.2 (DiGeorge / Velokardiyofasiyal) Sendromu (~%15): Hipoparatiroidizm nedeniyle hipokalsemi (pre-op iyonize Ca²⁺ ve intra-op Ca²⁺ takibi!), yarık damak/mikrognati (zor havayolu!) ve T-lenfosit eksikliği nedeniyle transfüzyon gerekirse **IŞINLANMIŞ (irradiated) eritrosit/trombosit** kullanılmalıdır (GVHD önlemi!).',
        'Palyatif Blalock-Taussig (BT) Şantı Tuzağı: Klasik BT şantı tarafındaki kolda subklavyen arter kullanıldığı için tansiyon/arteriyel hat yalancı düşük çıkar (karşı kol veya femoral kullan!). Şantlı hastada SpO₂’nin %95–100’e çıkması “iyi” değil, aşırı pulmoner akım (Qp >> Qs) ve sistemik hipoperfüzyon/laktik asidoz alarmı olabilir (hedef %75–85)!',
        'Gebelik & Uterotonikler (OrphanAnesthesia): Kompanse rTOF gebelikte genellikle iyi tolere edilir (yavaş titre epidural veya düşük doz ardışık CSE önerilir); ancak hızlı IV Oksitosin bolusu (SVR ↓ + taşikardi), Ergometrin (vazospazm) ve Karboprost (PVR ↑↑) maternal dekompansasyon yaratabileceğinden aşırı dikkatle/dilüe infüzyonla yönetilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Onarılmamış TOF’ta Akut Hipersiyanotik (“Tet”) Atak (İnfundibüler Spazm) Yönetimi',
    subtitle: 'Ani derin siyanoz (SpO₂ < %50–60), EtCO₂ çöküşü, üfürümün kaybolması ve şiddetli metabolik asidoz',
    triggers: [
      'Ağrı, ağlama, yüzeyel anestezi, laringoskopi veya taşikardi (katekolamin kaynaklı infundibüler spazm)',
      'Dehidratasyon, kanama veya ani SVR düşüşü (hızlı Propofol, tek-doz spinal, yüksek volatil, venodilatör)',
      'β-agonist (Efedrin, İzoproterenol, Dobutamin) verilmesi veya yüksek PEEP / hipoksi / hiperkapni',
    ],
    recognition: [
      'SpO₂’de saniyeler-dakikalar içinde sert çöküş (< %60), EtCO₂’de ani düşüş (pulmoner kan akımının kesilmesi!), oskültasyonda sistolik RVOTO üfürümünün AZALMASI VEYA KAYBOLMASI, bradikardi/hipotansiyon ve hızlı laktik asidoz.',
    ],
    immediateSteps: [
      '1. %100 O₂ VER · ANESTEZİYİ DERİNLEŞTİR · SVR’Yİ MEKANİK ARTIR: Cerrahi uyaranı durdur, %100 O₂’ye geç, N₂O’yu kapat, PEEP’i düşür, anestezi/opioidi derinleştir (IV Fentanil 1–2 mcg/kg veya Morfin 0,1 mg/kg); uyanık çocukta dizleri göğse bastır (knee-chest pozisyonu) veya anestezi altında abdominal aort basısı uygula (SVR ↑!).',
      '2. HIZLI IV SIVI BOLUSU (HAVA KABARCIKSIZ!): 10–20 mL/kg izotonik kristalloid bolusu ile sağ ventrikül doluşunu ve infundibulum çapını mekanik olarak genişlet.',
      '3. SAF α₁-AGONİST FENİLEFRİN (EN KRİTİK İLAÇ — β-AGONİST ASLA VERME!): Pediatrik 5–10 mcg/kg IV bolus (erişkinde 50–100 mcg bolus), ardından 1–5 mcg/kg/dk infüzyon ile SVR’yi hızla yükselt → R → L şantı anında tersine çevirip pulmoner akımı geri kazandırır!',
      '4. İNFUNDİBÜLER SPAZMI ÇÖZ & ASİDOZU DÜZELT: Yanıt yetersizse IV Esmolol (100–500 mcg/kg yavaş bolus + 50–200 mcg/kg/dk infüzyon) veya Propranolol (0,05–0,1 mg/kg yavaş IV) ile kaslı RVOT spazmını gevşet; ciddi metabolik asidozda (pH < 7,20 — PVR’yi fırlatır!) IV NaHCO₃ (1–2 mEq/kg) ver; refrakter atakta acil kalp cerrahisi / VA-ECMO çağır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'TOF evresi netleştirildi: Onarılmamış (Tet atağı?) vs Palyatif BT şantı (hangi kol? Aspirin!) vs Onarılmış rTOF (PY, RV, QRS ≥ 180 ms, ICD, aort kökü).',
    '22q11.2 (DiGeorge: iyonize Ca²⁺, zor havayolu, ışınlanmış kan!) ve %11 trakeal darlık olasılığına karşı küçük boy ETT’ler hazırlandı.',
    'Onarılmamış/BT şantlı TOF’ta uzun açlık önlendi (pre-op IV hidrasyon + nazik anksiyoliz) ve Propranolol/Aspirin ameliyat sabahı verildi.',
    'Klasik BT şantı varsa tansiyon/arteriyel hat KARŞI KOLA planlandı; tüm IV hatlara 0,2 µm hava filtresi takıldı ve N₂O plandan çıkarıldı.',
    'Onarılmamış TOF’ta Fenilefrin + Esmolol hazır ve β-agonistler/hızlı Propofol/tek-doz spinal dışlandı; rTOF’ta göğüste defibrilatör pedleri hazır.',
    'Post-op HDU/YBÜ telemetrisi, SpO₂ hedefi, hidrasyon ve (rTOF gebede) yavaş dilüe uterotonik planı teyit edildi.',
  ],
  contextualLinks: [
    { label: 'Pulmoner Yetmezlik (rTOF Geç Sekeli & CMR Eşikleri)', href: '#arac=comorbidities&sub=pulmonic-regurgitation', badge: 'Komorbidite' },
    { label: 'Pulmoner Stenoz (RVOT & İnfundibüler Spazm)', href: '#arac=comorbidities&sub=pulmonic-stenosis', badge: 'Komorbidite' },
    { label: 'Ventriküler Septal Defekt (VSD & Şant Fiziği)', href: '#arac=comorbidities&sub=ventricular-septal-defect', badge: 'Komorbidite' },
    { label: 'Malign Aritmiler & Kardiyoversiyon (rTOF VT / IART)', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (İnfundibüler Spazm)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'Haque M, Smith J; reviewed by Onal O, Animasahun A. Anaesthesia recommendations for patients suffering from Tetralogy of Fallot (ORPHA:3303 · ICD-10: Q21.3). OrphanAnesthesia (DGAI). 2016/2020.',
      note: 'Onarılmamış, BT şantlı ve onarılmış TOF anestezi protokolü, %11 trakeal anomali uyarısı, obstetrik uterotonikler ve Tet atağı yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'rTOF’ta serbest PY, CMR hacim eşikleri, QRS ≥ 180 ms malign VT/ICD riski, rezidüel RVOTO ve aort kökü dilatasyonu.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC ACHD Guideline & Delgado V et al. 2023 ESC Endocarditis Guidelines.',
      note: 'Kompleks ACHD merkez önerisi, BT şantı kontralateral kol takibi ve onarılmamış/şantlı/TPVR TOF’ta Class I İE profilaksisi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Tetralogy of Fallot) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Hipersiyanotik Tet atağı (Fenilefrin + sıvı + Esmolol), R → L şant indüksiyon kinetiği, 22q11.2 ışınlanmış kan ve sıfır hava kabarcığı kuralları.',
    },
  ],
};
