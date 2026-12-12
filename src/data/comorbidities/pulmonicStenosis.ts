import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonicStenosis: ComorbidityDefinition = {
  id: 'pulmonic-stenosis',
  name: 'Pulmoner Stenoz (Pulmoner Kapak Darlığı — PS)',
  englishName: 'Pulmonic Stenosis (PS) — Perioperative Right Ventricular Outflow & Perfusion Management',
  shortCode: 'PS',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'PS',
    'Pulmoner Stenoz',
    'Pulmoner Darlık',
    'Pulmoner Kapak Darlığı',
    'Pulmonic Stenosis',
    'Pulmonary Valve Stenosis',
    'PBPV',
    'Noonan Sendromu',
    'RVOT Obstrüksiyonu',
    'İnfundibüler Spazm',
    'ACHD',
    'Konjenital Kapak',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'Sağ Kalbin Aort Stenozu (RVH!)', tone: 'rose' },
    { label: 'SVR & Ön Yük Koru (RV Perfüzyonu)', tone: 'amber' },
    { label: 'HR 60–80 · Sinüs Koru', tone: 'sky' },
    { label: '>%95 Konjenital (Noonan / PFO / PBPV)', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · Stoelting’s 8. Baskı',
  summary:
    'Pulmoner stenoz (PS) olgularının >%95’i konjenitaldir (izole valvüler darlık, Noonan sendromu veya Fallot spektrumu); nadiren karsinoid kalp hastalığına bağlı edinsel görülür. Fizyolojik olarak Aort Stenozunun sağ kalpteki aynasıdır: sabit sağ ventrikül çıkış yolu (RVOT) obstrüksiyonu konsantrik RV hipertrofisi (RVH) ve diyastolik sertlik oluşturur. Hipertrofik RV’nin koroner perfüzyonu sistemik diyastolik basınca bağımlı hale geldiğinden, anestezi yönetiminin temeli sistemik SVR/OAB’yi yüksek–normal korumak, yeterli ön yük ve sinüs ritmini (HR 60–80/dk) sürdürmek, dinamik infundibüler spazmı ve PVR artışını önlemektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) SİSTEMİK HİPOTANSİYONA (SVR DÜŞÜŞÜNE) ASLA İZİN VERME — ciddi PS’de RV basıncı sistemik düzeye yaklaşır; hipertrofik RV yalnızca diyastolde perfüze olur ve hipotansiyon saniyeler içinde RV iskemisi + şok yapar! 2) HİPOVOLEMİ, VENODİLATÖR, TEK-DOZ YÜKSEK SPİNAL VE YÜKSEK PEEP’TEN KAÇIN — ön yük düşüşü hem sert RV’nin doluşunu bozar hem dinamik infundibüler spazmı tetikler! 3) CİDDİ PS’DE PULMONER ARTER KATETERİ (PAC) GEÇİRME — dar kapağı tıkayarak akut RVOT kollapsına yol açabilir! 4) PFO/ASD varsa TÜM IV HATLARDA SIFIR HAVA KABARCIĞI (paradoksal emboli riski)!',
  },
  cockpitHighlights: [
    {
      label: 'SVR / OAB (RV Perfüzyonu — 1. Öncelik)',
      value: 'Korunmuş / Yüksek–Normal',
      detail: 'Hipertrofik RV koroner perfüzyonu sistemik diyastolik basınca bağımlıdır → Noradrenalin / Vazopressin',
      tone: 'rose',
    },
    {
      label: 'Ön Yük & Kalp Hızı',
      value: 'Yüksek–Normal CVP · HR 60–80/dk',
      detail: 'Sert RV doluşu için yeterli ön yük ve sinüs ritmi (sağ atriyal kick) şarttır; taşikardi RV iskemisi yapar',
      tone: 'sky',
    },
    {
      label: 'Ciddi PS Eko Eşiği (ESC / AHA ACHD)',
      value: 'Pik Gradyent > 64 mmHg (Vmax > 4 m/sn)',
      detail: 'Elektif majör cerrahi öncesi uygun anatomide Perkütan Balon Pulmoner Valvüloplasti (PBPV) değerlendirilir',
      tone: 'amber',
    },
    {
      label: 'Etiyoloji & Gizli Eşlikçiler',
      value: '>%95 Konjenital · Noonan · PFO/ASD',
      detail: 'Noonan’da zor havayolu & kanama diyatezi; PFO/ASD’de sağdan-sola şant ve paradoksal hava embolisi riski!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    '“Sağ Kalbin Aort Stenozu” (RV Basınç Yükü & Konsantrik RVH): Daralmış pulmoner kapak boyunca akımı sürdürmek için sağ ventrikül yüksek sistolik basınç üretir. Zamanla konsantrik RV hipertrofisi (RVH) ve diyastolik sertlik gelişir; sertleşmiş RV’nin doluşu yüksek ön yüke ve sağ atriyal kasılmaya (atrial kick) sıkı biçimde bağımlıdır.',
    'Hipertrofik RV Koroner Perfüzyon Tuzağı: Normal ince duvarlı RV hem sistolde hem diyastolde kanlanır; ancak ciddi PS’de RV sistolik basıncı sistemik arteriyel basınca yaklaştığı/aştığı için koroner perfüzyon yalnızca DİYASTOLDE gerçekleşir. Sistemik hipotansiyon veya taşikardi (diyastol kısalması + O₂ tüketimi artışı) hızla RV iskemisine ve sirkülatuar kollapsa yol açar.',
    'Dinamik İnfundibüler (Subvalvüler) Obstrüksiyon: Hipertrofik RV çıkış yolu (RVOT) infundibulumu katekolamin artışı, taşikardi, hipovolemi veya aşırı inotroplarla dinamik olarak kasılarak obstrüksiyonu (adeta dinamik subvalvüler spazm gibi!) ani ve şiddetli biçimde ağırlaştırabilir.',
    'Eşlik Eden PFO / ASD & Sağdan-Sola Şant: Kronik yüksek sağ atriyum basıncı patent foramen ovale (PFO) veya ASD üzerinden sağdan-sola şantı açarak eforla/anestezi sırasında derin desatürasyon (siyanoz) ve sistemik dolaşıma paradoksal hava/trombüs embolisi riski doğurur.',
  ],
  severityClassification: {
    title: 'Ekokardiyografik Pulmoner Stenoz Şiddeti (ESC ACHD 2020 · AHA/ACC ACHD 2018 · ASE)',
    rows: [
      {
        stage: 'Hafif PS',
        criteria: 'Pik Doppler Gradyent < 36 mmHg · Pik Velosite (Vmax) < 3,0 m/sn',
        anestheticImplication:
          'Genellikle asemptomatik ve benign seyirlidir; standart anestezi yönetimiyle elektif cerrahi ertelenmez.',
      },
      {
        stage: 'Orta PS',
        criteria: 'Pik Doppler Gradyent 36 – 64 mmHg · Pik Velosite (Vmax) 3,0 – 4,0 m/sn',
        anestheticImplication:
          'Çoğunlukla iyi tolere edilir; ancak belirgin RVH, semptom veya PFO şantı varsa SVR/ön yük koruması ve yakın monitörizasyon gerekir.',
      },
      {
        stage: 'Ciddi PS (Müdahale Eşiği)',
        criteria: 'Pik Doppler Gradyent > 64 mmHg · Pik Velosite (Vmax) > 4,0 m/sn (Not: RV yetmezliği/ileri TY varsa düşük akım nedeniyle gradyent yalancı DÜŞÜK ölçülebilir!)',
        anestheticImplication:
          'Yüksek perioperatif RV iskemisi ve düşük debi riski! Elektif orta-yüksek riskli cerrahi öncesi ACHD/Kalp Takımı ve uygun valvüler anatomide Balon Valvüloplasti (PBPV) değerlendirilmelidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Sistemik SVR ve OAB’yi Koru (Hipertrofik RV Koroner Perfüzyonu = Sistemik Diyastolik Basınç!)',
      content:
        'Ciddi PS’de hipertrofik RV’nin miyokard kanlanması tamamen sistemik arteriyel basınca bağımlıdır. İndüksiyon veya rejyonal kaynaklı ani SVR düşüşü RV iskemisini saniyeler içinde tetikler; hipotansiyonda ilk tercih Noradrenalin veya PVR’yi artırmayan Vazopressindir.',
    },
    {
      number: 2,
      title: 'Yüksek–Normal Ön Yükü Koru; Hipovolemi, Venodilatör ve Yüksek PEEP’ten Kaçın',
      content:
        'Sert ve hipertrofik RV yeterli doluş basıncına ihtiyaç duyar. Uzun açlık hipovolemisi, Nitrogliserin, tek-doz yüksek spinal sempatoliz, ters Trendelenburg veya yüksek PEEP/havayolu basıncı hem venöz dönüşü azaltır hem dinamik infundibüler daralmayı tetikler.',
    },
    {
      number: 3,
      title: 'Sinüs Ritmini ve Yavaş–Normal Kalp Hızını (60–80/dk) Koru',
      content:
        'Sağ atriyal kasılma (atrial kick) hipertrofik RV doluşunun kritik bileşenidir. Taşikardi hem diyastolik koroner perfüzyonu kısaltır hem dinamik RVOT spazmını artırır; aşırı bradikardi (< 50/dk) ise sabit kısıtlı atım hacmi nedeniyle kalp debisini düşürür.',
    },
    {
      number: 4,
      title: 'PVR’yi Düşük Tut ve Dinamik İnfundibüler Spazmda Aşırı İnotroptan Kaçın',
      content:
        'Hipoksi, hiperkapni, asidoz ve N₂O pulmoner vasküler direnci artırarak zaten yüksek olan RV ard yüküne ek yük bindirir. Dinamik infundibüler spazm şüphesinde β-agonist inotroplar (Dobutamin/İzoproterenol) obstrüksiyonu daha da daraltır — öncelik sıvı, OAB yükseltme ve gerekirse Esmolol ile hız/spazm kontrolüdür.',
    },
    {
      number: 5,
      title: 'Ciddi PS’de PAC Geçirme · PFO/ASD Varsa Sıfır Hava Kabarcığı Kuralı Uygula',
      content:
        'Daralmış pulmoner kapaktan pulmoner arter kateteri (PAC) geçirilmesi kapağı mekanik olarak tıkayıp akut kollaps ve malign aritmi yapabilir — intraoperatif değerlendirme için TEE kullanın. Eşlik eden PFO/ASD varsa tüm IV infüzyon hatlarında mikro hava kabarcıklarını bile önleyin (paradoksal inme/koroner hava embolisi riski!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ard Yük (SVR / OAB — 1. Öncelik!)',
      direction: 'up',
      target: 'Korunmuş / Yüksek–Normal (Bazal OAB’yi kesin koru · ≥ 65–75 mmHg)',
      rationale:
        'RV basıncı sistemik düzeye yaklaştığından hipertrofik RV yalnızca diyastolde sistemik basınçla perfüze olur; hipotansiyon hızla RV iskemisi yapar.',
    },
    {
      parameter: 'Ön Yük (Preload / Venöz Dönüş)',
      direction: 'up',
      target: 'Yüksek–Normal (Hipovolemi ve yüksek PEEP’ten kaçın · aşırı yükleme de yapma)',
      rationale:
        'Konsantrik hipertrofik, non-kompliyan RV yeterli doluş basıncı ister; hipovolemi dinamik infundibüler darlığı tetikler.',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'stable',
      target: '60 – 80 atım/dk (Taşikardiden ve < 50/dk derin bradikardiden kaçın)',
      rationale:
        'Taşikardi RV koroner perfüzyonunu kısaltıp dinamik RVOT spazmını artırır; derin bradikardi ise sabit atım hacminde debiyi düşürür.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi mutlak korunmalı',
      rationale:
        'Sertleşmiş RV’nin diyastolik doluşunda sağ atriyal kasılmanın (kick) payı yüksektir; ani AF/SVT düşük debi yapar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Düşük Tut (SpO₂ ≥ %95 · Normokapni · pH normal · N₂O yok)',
      rationale:
        'Kapak darlığına eklenen PVR artışı toplam RV ard yükünü daha da yükselterek sağ ventrikül yetmezliğini hızlandırır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'β-Blokerler (Varsa — Dinamik İnfundibüler Spazm / Aritmi Kontrolü)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Taşikardiyi, miyokard O₂ tüketimini ve dinamik RVOT infundibüler spazmını önler.',
      },
      {
        drugClass: 'Diüretikler (İleri RV Yetmezliği / Sistemik Konjesyon Varsa)',
        action: 'individualize',
        actionLabel: 'AŞIRI DİÜREZDEN KAÇIN',
        timing: 'Belirgin ödem/konjesyon yoksa sabah agresif diürez yapma; hipovolemi ve hipokalemiyi (K⁺ > 4,0 mEq/L) önle',
        rationale:
          'Ciddi PS’de hipovolemi sert RV’nin doluşunu bozar ve indüksiyon hipotansiyonuna yol açar.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023 / AHA)',
        action: 'individualize',
        actionLabel: 'SADECE PROTEZ / ÖNCEKİ İE / SİYANOTİK KONJENİTALDE',
        timing: 'İzole doğal pulmoner stenozda rutin antibiyotik profilaksisi ÖNERİLMEZ; ancak protez pulmoner kapak (Melody/Sapien TPVR dahil!), geçirilmiş endokardit veya tamir edilmemiş siyanotik konjenital kalp hastalığı varsa yüksek riskli dental işlemlerde verilir',
        rationale: 'Güncel ESC 2023 / AHA İE kılavuzlarına göre gereksiz profilaksiden kaçınılır.',
      },
    ],
    avoid: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi & Venodilatörler (Nitrogliserin, Nitroprussid)',
        detail:
          'Ani SVR + ön yük çöküşü hipertrofik RV’nin koroner perfüzyonunu anında keserek iskemi, bradikardi ve kardiyak arreste yol açabilir.',
        alternative: 'Genel anestezi, periferik sinir bloğu veya (Noonan kanama diyatezi/koagülasyon dışlandıysa) yavaş titre edilen düşük doz epidural.',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basınçları',
        detail: 'Yüksek intrathorasik basınç venöz dönüşü bloke eder; N₂O ise PVR’yi artırarak RV ard yükünü ağırlaştırır.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük plato basıncı ve düşük-orta PEEP (0–5 cmH₂O).',
      },
      {
        agent: 'Taşikardi / Pozitif İnflux Tetikleyen Ajanlar (Efedrin, Ketamin, Pankuronyum, İzoproterenol)',
        detail:
          'Taşikardi ve artmış kontraktilite dinamik infundibüler (subvalvüler) spazmı ve hipertrofik RV iskemisini tetikleyebilir.',
        alternative: 'İndüksiyonda Etomidat/Opioid; NMB’de Roküronyum/Veküronyum/Sisatrakuryum + Sugammadeks; vazopressörde Noradrenalin veya Vazopressin.',
      },
    ],
    caution: [
      {
        agent: 'Hızlı Propofol Bolusu & Yüksek Doz Volatil Ajanlar',
        detail: 'Ani SVR ve venöz dönüş düşüşü yaparak RV koroner perfüzyonunu tehlikeye atar; Etomidat veya çok yavaş titre indüksiyon tercih edilmelidir.',
      },
      {
        agent: 'Dobutamin / Saf β-Agonistler (Dinamik İnfundibüler Darlık Eşlik Ediyorsa!)',
        detail:
          'Sabit valvüler PS’ye eşlik eden belirgin infundibüler hipertrofi varsa β₁-stimülasyon RVOT spazmını ve obstrüksiyonu paradoksal olarak KÖTÜLEŞTİREBİLİR! Yalnızca gerçek RV sistolik yetmezliğinde (TEE doğrulamalı) dikkatle kullanılır.',
      },
      {
        agent: 'Karsinoid Etiyoloji Şüphesi (Edinsel PS)',
        detail: 'Histamin salıcılar (Morfin, Atrakuryum) ve katekolaminler karsinoid kriz tetikleyebilir → Oktreotid hazır olmalıdır.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon: Etomidat + Opioid (Fentanil / Sufentanil / Remifentanil) + Roküronyum / Sugammadeks',
        detail: 'SVR’yi, venöz dönüşü ve kalp hızını en stabil koruyan yaklaşımdır.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Noradrenalin veya Vazopressin (0,01–0,04 Ü/dk) · (Dinamik spazm + hafif hipotansiyonda düşük doz Fenilefrin + kontrollü sıvı)',
        detail: 'Vazopressin PVR’yi artırmadan sistemik OAB’yi yükselterek RV koroner perfüzyonunu ideal biçimde destekler.',
      },
      {
        agent: 'Taşikardi / Dinamik İnfundibüler Spazm Kontrolü: Esmolol (kısa etkili β₁-bloker)',
        detail: 'Kalp hızını 60–80/dk bandına indirip infundibüler spazmı gevşetir ve diyastolik RV doluş/perfüzyon süresini uzatır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ciddi Pulmoner Stenoz (Pik Gradyent > 64 mmHg / Vmax > 4,0 m/sn) — Elektif Orta/Yüksek Riskli Cerrahi',
      decision: 'defer',
      decisionLabel: 'ACHD / KALP TAKIMI — ÖNCE BALON VALVÜLOPLASTİ (PBPV) DEĞERLENDİR',
      detail:
        'ESC ACHD 2020 & AHA/ACC ACHD 2018 (Class I): Ciddi valvüler PS’de (asemptomatik bile olsa pik gradyent > 64 mmHg) Perkütan Balon Pulmoner Valvüloplasti (PBPV) 1. basamak tedavi olup, elektif majör non-kardiyak cerrahi öncesi girişim zamanlaması ACHD/Kalp Takımı ile planlanmalıdır.',
    },
    {
      condition: 'Semptomatik Orta PS (Efor Dispnesi, Senkop, RV Disfonksiyonu veya PFO/ASD Sağdan-Sola Şant)',
      decision: 'defer',
      decisionLabel: 'KARDİYOLOJİ / ACHD DEĞERLENDİRMESİ',
      detail: 'Semptomatik veya RV yetmezliği/siyanoz bulgulu hastalarda elektif cerrahi öncesi PBPV/cerrahi değerlendirmesi gerekir.',
    },
    {
      condition: 'Asemptomatik Hafif–Orta PS (Pik Gradyent < 64 mmHg · Korunmuş RV · Şant Yok)',
      decision: 'proceed',
      decisionLabel: 'HEMODİNAMİK KURALLARLA İLERLENEBİLİR',
      detail: 'Normal RV fonksiyonlu asemptomatik hafif–orta PS’de non-kardiyak cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efor dispnesi, çabuk yorulma, efor senkopu/presenkopu (ciddi obstrüksiyon/düşük debi alarmı!), göğüs ağrısı (RV iskemisi!) ve siyanoz/çomak parmak (PFO/ASD üzerinden sağdan-sola şant!) sorgulanmalıdır.',
        'Sendromik & Cerrahi Öykü: Çocuklukta balon valvüloplasti/Fallot tamiri öyküsü (rezidüel PS + pulmoner yetmezlik!), Noonan sendromu dismorfik özellikleri (kısa/yele boyun, mikrognati, yüksek damak → ZOR HAVAYOLU değerlendirmesi! + kanama öyküsü) ve karsinoid semptomları araştırılmalıdır.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): Pik/ortalama transpulmoner gradyent ve Vmax, darlık seviyesi (valvüler vs subvalvüler/infundibüler vs supravalvüler), RV hipertrofisi ve sistolik fonksiyonu (TAPSE/FAC), eşlik eden TY/PY ve mutlaka PFO/ASD (renkli Doppler / kontrast) taraması!',
        '12-Derivasyonlu EKG: Sağ aks sapması, RV hipertrofisi (V1’de dominant R dalgası + sağ prekordiyal ST-T strain paterni = ciddi RV basınç yükü!), P pulmonale ve sağ dal bloğu.',
        'Hemogram & Koagülasyon: Siyanotik şant varsa sekonder eritrositoz/hiperviskozite; Noonan sendromu varsa Faktör XI/koagülasyon ve trombosit fonksiyonu (nöraksiyel blok öncesi kritik!) kontrol edilmelidir.',
      ],
      optimizationAndConsults: [
        'Ciddi PS’de (pik gradyent > 64 mmHg) erişkin konjenital kalp hastalıkları (ACHD) / Kardiyoloji konsültasyonu ve pre-op açlık hipovolemisini önlemek için kontrollü idame IV sıvı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat + opioid ile hemodinamik stabil indüksiyon, O₂/Hava ile düşük-orta MAC Sevofluran veya TIVA (N₂O YOK!). Entübasyon stresine bağlı ani taşikardi ve dinamik infundibüler spazm derin analjezi/Lidokain ile önlenir.',
        'Rejyonal Anestezi: Periferik sinir blokları mükemmeldir. Nöraksiyel anestezi gerekiyorsa Noonan kanama diyatezi dışlanmalı ve ani SVR/ön yük çöküşü yapan tek-doz spinal yerine çok yavaş titre edilen epidural seçilmelidir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (V1/sağ prekordiyal ve II/V5 ST takibi) + Ciddi PS veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter.',
        'SVK & TEE: Majör cerrahide vazopressör infüzyonu ve CVP trendi için SVK; gerçek zamanlı RV doluşu, dinamik infundibüler spazm ve PFO şantı değerlendirmesi için TEE altın standarttır. *Ciddi PS’de PAC (Swan-Ganz) kontrendikedir!*',
        'Sıfır Hava Kabarcığı Protokolü: PFO/ASD varsa veya dışlanmadıysa tüm IV hatlar titizlikle havadan arındırılır (tercihen hava filtresi kullanılır).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Noradrenalin / Vazopressin ve Esmolol hazır olmalıdır.',
        'Cerrahi boyunca bazal OAB (≥ 65–75 mmHg), HR 60–80/dk, sinüs ritmi, yüksek–normal ön yük, normokapni ve SpO₂ ≥ %95 korunur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Pozitif basınçlı ventilasyonun venöz dönüşü ve RV çıkışını baskılamaması için düşük tidal volüm (6–8 mL/kg), düşük plato basıncı, düşük-orta PEEP (0–5 cmH₂O), normokapni ve SpO₂ ≥ %95 hedeflenir.',
        'Pozisyon & Pnömoperitonyum: Ters Trendelenburg ve yüksek basınçlı pnömoperitonyum (> 10–12 mmHg) venöz dönüşü sertçe düşürür ve PFO varsa sağdan-sola şantı/CO₂ gaz embolisi riskini artırır — düşük insuflasyon basıncı ve kademeli pozisyon değişiklikleri uygulanır.',
        'Sıvı Yönetimi: Kanama ve sıvı kayıpları gecikmeden yerine konmalı (hipovolemi intoleransı!); ancak RV yetmezliği eşlik ediyorsa aşırı sıvı yükünden kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Ağrı, öksürük, hipoksemi ve hiperkapniye bağlı taşikardi/PVR artışını önleyerek sakin ekstübasyon sağlanır; spontan negatif basınçlı solunuma dönüş RV ön yükünü ve çıkışını destekler.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi PS, RV disfonksiyonu veya siyanotik şant öyküsü olan hastalar post-op ilk 24 saat telemetrili HDU/YBÜ’de ritim, oksijenasyon ve hemodinami açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Ağrıya bağlı taşikardi ve dinamik infundibüler spazmı önlemek için etkin multimodal analjezi (rejiyonal blok + parasetamol + titre opioid; solunum depresyonu/hiperkapniden kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni başlayan ani hipoksemi (O₂’ye yanıtsız!) geliştiğinde PFO üzerinden sağdan-sola şant açılması veya akut RV yetmezliği akla gelmelidir; kronik β-blokerler aksatılmadan sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ps-noonan-pfo-and-pac-trap',
      title: 'Noonan Sendromu, PFO/Paradoksal Emboli & Ciddi PS’de PAC Yasağı',
      badge: 'Konjenital & Yatak Başı İncileri',
      tone: 'indigo',
      items: [
        'Noonan Sendromu (En Sık Sendromik Valvüler PS): Displastik pulmoner kapak (balon valvüloplastiye daha dirençli olabilir!) + kısa/yele boyun, mikrognati, yüksek damak ve pektus deformitesi nedeniyle ZOR HAVAYOLU hazırlığı + %20–50 olguda koagülasyon/trombosit defekti (özellikle Faktör XI eksikliği → nöraksiyel blok öncesi mutlaka aPTT/faktör öyküsü sorgulanmalıdır!).',
        'PFO / ASD & Paradoksal Hava Embolisi: Yüksek sağ atriyum basıncı PFO’yu açarak O₂’ye dirençli hipoksemi ve sistemik dolaşıma paradoksal hava/trombüs embolisi riski doğurur — tüm IV hatlarda katı “sıfır hava kabarcığı” kuralı ve laparoskopide düşük insuflasyon basıncı zorunludur.',
        'Ciddi PS’de PAC (Swan-Ganz) Tehlikesi: Daralmış pulmoner kapak açıklığından kateter geçirmek kalan orifisi mekanik olarak tıkayıp ani düşük debi ve malign ventriküler aritmi tetikleyebilir — intraoperatif monitörizasyonda PAC yerine TEE kullanılmalıdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ciddi PS’de Akut RV İskemisi / Düşük Debi & Dinamik İnfundibüler Spazm Krizi',
    subtitle: 'Hipotansiyon, hipovolemi veya taşikardi sonrası ani şok, ST depresyonu ve (PFO varsa) derin desatürasyon',
    triggers: [
      'İndüksiyon veya rejyonal kaynaklı ani sistemik hipotansiyon (SVR çöküşü → RV koroner iskemisi!)',
      'Hipovolemi, venodilatörler, ters Trendelenburg veya yüksek PEEP',
      'Ağrı, yüzeyel anestezi, taşikardi veya β-agonist/katekolamin kaynaklı dinamik infundibüler (RVOT) spazm',
      'Hipoksi, hiperkapni, asidoz veya N₂O kaynaklı ani PVR artışı',
    ],
    recognition: [
      'Ani sistemik hipotansiyon, EtCO₂’de sert düşüş (pulmoner kan akımı kaybı!), EKG’de taşikardi/aritmi ve sağ prekordiyal ST-T değişiklikleri; PFO/ASD varsa %100 O₂’ye yanıt vermeyen ani SpO₂ çöküşü.',
      'TEE’de ileri hipertrofik, küçük/boş (dinamik spazm) veya akut dilate/hipokinetik RV, daralmış RVOT ve sola kaymış interventriküler septum.',
    ],
    immediateSteps: [
      '1. SİSTEMİK OAB’Yİ SANİYELER İÇİNDE YÜKSELT (RV PERFÜZYONUNU KURTAR!): Derhal Noradrenalin veya Vazopressin (dinamik infundibüler spazm baskınsa saf α₁-agonist Fenilefrin 50–100 mcg bolus + infüzyon!) ile OAB’yi bazal düzeye (≥ 70–75 mmHg) çek.',
      '2. OKSİJENASYON & PVR’Yİ OPTİMİZE ET: %100 O₂ ver, N₂O’yu kapat, PEEP’i ve havayolu basınçlarını düşür, hiperkapni ve asidozu hızla düzelt, pnömoperitonyumu indir.',
      '3. DİNAMİK İNFUNDİBÜLER SPAZM vs RV YETMEZLİĞİNİ AYIR (TEE!): Küçük/hiperdinamik spazmlı RV + taşikardi varsa kontrollü IV sıvı bolusu (200–250 mL) + anestezi/opioid derinleştirme + dikkatli IV Esmolol (spazmı ve hızı çözmek için — β-agonist VERME!).',
      '4. GERÇEK RV SİSTOLİK YETMEZLİĞİ VARSA: TEE’de dilate/hipokinetik RV görülüyorsa sıvıyı durdur, yüksek OAB eşliğinde (Noradrenalin/Vazopressin) inotrop (Dobutamin / Adrenalin / Milrinon) ve iNO desteği başlat; yanıt yoksa erken VA-ECMO değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op TTE incelendi: Pik gradyent (> 64 mmHg?), Vmax (> 4,0 m/sn?), darlık seviyesi (valvüler/infundibüler), RVH/RV fonksiyonu ve PFO/ASD.',
    'Ciddi PS (pik gradyent > 64 mmHg) varsa elektif majör cerrahi öncesi ACHD/Kalp Takımı & PBPV değerlendirildi.',
    'Noonan sendromu (zor havayolu + Faktör XI/koagülasyon!) veya karsinoid sendrom (Oktreotid!) olasılıkları dışlandı.',
    'PFO/ASD varsa tüm IV hatlarda katı “sıfır hava kabarcığı” protokolü hazırlandı; ciddi PS’de PAC plan dışı bırakıldı.',
    'Tek-doz yüksek spinal, Nitrogliserin, N₂O, yüksek PEEP ve Efedrin/Ketamin plandan çıkarıldı.',
    'Pre-indüksiyon arteriyel hat, Noradrenalin / Vazopressin / Fenilefrin, Esmolol ve pre-op hipovolemi önlemi hazır.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Aort Stenozu (Sol Kalpteki Aynası)', href: '#arac=comorbidities&sub=aortic-stenosis', badge: 'Komorbidite' },
    { label: 'Triküspit Yetmezliği (RV & PVR Yönetimi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'PS şiddet eşikleri (hafif < 36, orta 36–64, ciddi > 64 mmHg pik gradyent) ve ciddi valvüler PS’de balon valvüloplasti (PBPV) Class I endikasyonu.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'Valvüler, subvalvüler ve supravalvüler PS sınıflaması, RV hipertrofisi, PFO şantı ve erişkin konjenital perioperatif değerlendirme.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948–4042.',
      note: 'İzole doğal PS’de rutin endokardit profilaksisinin önerilmemesi; protez kapak (TPVR dahil) ve siyanotik ACHD’de profilaksi kuralları.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease & Congenital Heart Disease & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Hipertrofik RV koroner perfüzyonu, dinamik infundibüler spazm, Noonan sendromu havayolu/koagülasyon özellikleri, paradoksal hava embolisi ve PAC yasağı.',
    },
  ],
};
