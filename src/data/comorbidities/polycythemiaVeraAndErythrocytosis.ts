import { ComorbidityDefinition } from '../../types/comorbidities';

export const polycythemiaVeraAndErythrocytosis: ComorbidityDefinition = {
  id: 'polycythemia-vera-and-erythrocytosis',
  name: 'Polisitemi Vera (JAK2) & Sekonder / Rölatif Eritrositoz (ORPHA:729 · PV Htc < %45 vs Hipoksik Htc > %60–65 · Edinsel vWS Kanaması · Ruxolitinib Kesilme Sendromu & Hiperviskozite)',
  englishName: 'Polycythemia Vera & Secondary / Relative Erythrocytosis (ORPHA:729)',
  shortCode: 'Polisitemi & Eritrositoz',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:729',
  aliases: [
    'Polycythemia Vera',
    'Polycythemia',
    'Polisitemi Vera',
    'Polisitemi',
    'Eritrositoz',
    'Erythrocytosis',
    'Sekonder Polisitemi',
    'JAK2',
    'Hiperviskozite',
    'Flebotomi',
    'Ruxolitinib',
    'Hidroksiüre',
    'Edinsel von Willebrand',
    'AvWS',
    'Gaisböck',
    'ORPHA:729',
    'ORPHA:90042',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:729) · Zıt Flebotomi Eşikleri: PV’de Katı Htc < %45 (CYTO-PV) vs Hipoksik Sekonderde Htc < %55–60 Flebotomi ✕!',
      tone: 'rose',
    },
    {
      label: 'Çift Kenarlı Bıçak: Katastrofik Tromboz (Budd-Chiari / İnme / PE) + Plt > 1 Milyonda Edinsel vWS Kanaması (Aspirin ✕!)',
      tone: 'amber',
    },
    {
      label: 'RUXOLİTİNİB ASLA ANİDEN KESİLMEZ! (Sitokin Fırtınası · Şok · ARDS · Splenomegali Rebound!) · Hidroksiüre Devam!',
      tone: 'indigo',
    },
    {
      label: 'Hiperviskozite Koruması: Uzun Açlık / Hipotermi / Turnike ✕ · Erken IV Sıvı · ≥ 36,5 °C · İzovolemik Hemodilüsyon & Erken LMWH!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'CYTO-PV (NEJM 2013) · ELN / BSH 2022–2024 PV & Erythrocytosis Guidelines · Orphanet (ORPHA:729) · Stoelting 8th Ed.',
  summary:
    'JAK2 mutasyonuna bağlı klonal miyeloproliferatif Polisitemi Vera (PV — ORPHA:729), kronik hipoksemiye bağlı sekonder eritrositoz (KOAH, OSAS, siyanotik KKH) ve dehidratasyon/ilaç kaynaklı (SGLT2i, testosteron) rölatif eritrositoz; kan viskozitesini logaritmik artırarak perioperatif tromboz, inme ve hemodinamik dengesizlik yaratır. Anestezi yönetimi etiyolojiye göre zıt flebotomi eşiklerine (PV’de katı Htc < %45 vs hipoksik sekonderde yalnız semptomatik Htc > %60–65’te izovolemik flebotomi!), Plt > 1 milyonda edinsel von Willebrand sendromu (AvWS) kanaması taramasına, Ruxolitinib’in aniden kesilmemesine ve agresif hidrasyon/normotermi/VTE korumasına dayanır.',
  redFlagBanner: {
    title: 'Polisitemi Vera (ORPHA:729) ve Eritrositozda 5 Kritik Anestezi Kuralı',
    message:
      '1) Zıt Flebotomi Eşikleri (PV vs Sekonder Hipoksik vs Rölatif — Karıştırmak Öldürür!): Polisitemi Vera’da (JAK2 V617F — CYTO-PV!) elektif cerrahi öncesi katı hedef Htc < %45’tir — kontrolsüz Htc > %45–50 ve/veya yüksek trombosit/lökositle ameliyata girmek %40+ perioperatif tromboz + kanama riski doğurur (elektifi ertele, acilde izovolemik flebotomi/ANH yap!). Sekonder HİPOKSİK eritrositozda (KOAH, OSAS, siyanotik KKH/Eisenmenger) ise tam tersi geçerlidir: Htc < %55–60’ta flebotomi YAPMA (O₂ sunumu çöker ve mikrositik demir eksikliği eritrosit rijiditesiyle inme riskini katlar!) — yalnızca semptomatik hiperviskozite veya Htc > %60–65’te kontrollü izovolemik flebotomi + demir eksikliği tedavisi uygula! 2) Çift Kenarlı Bıçak — Aynı Hastada Hem Katastrofik Tromboz Hem Paradoksal Kanama (Edinsel vWS!): PV hastaları inme, MI, DVT/PE ve özellikle hepatik/portal/mezenterik (Budd-Chiari!) ven trombozu açısından ekstrem risklidir; ANCAK eşlik eden aşırı trombositoz (Plt > 1.000.000/µL) yüksek molekül ağırlıklı vWF multimerlerini tüketerek Edinsel von Willebrand Sendromu (AvWS) ve ağır cerrahi/mukozal kanama yapar! Plt > 1 milyon ise Aspirin bile kanamayı patlatır — önce vWF RCo aktivitesi bak ve sitoredüksiyonla Plt < 400–600 bin hedefle! 3) RUXOLİTİNİB KESİLME SENDROMU (ASLA ANİDEN KESME!): PV veya post-PV miyelofibrozis için kullanılan JAK1/2 inhibitörü Ruxolitinib’in cerrahi öncesi aniden kesilmesi 24–72 saat içinde ağır sitokin fırtınası, refrakter şok, ARDS, DIC ve ani masif splenomegali rebound’una yol açar! İlacı kesintisiz sürdür (oral alım mümkün değilse hematolojiyle kademeli azaltım ve/veya steroid köprüsü planla!); Hidroksiüre ve İnterferon da kesilmez! 4) Hemorajik / Trombotik Nöraksiyel Güvenlik & İlaç Zamanlaması: Kontrolsüz PV (Htc > %45–50), aşırı trombositoz (Plt > 1.000.000 — gizli AvWS kanaması!), aktif antikoagülasyon veya çift antiagregan varlığında nöraksiyel bloktan kaçın (ASRA/ESAIC süreleri + vWF RCo kontrolü şart!). 5) İntraoperatif Hiperviskozite Koruması (Dehidratasyon · Hipotermi · Turnike KESİN ✕!): Htc > %50 üzerinde kan viskozitesi logaritmik artar ve soğukla daha da yoğunlaşır! Uzun pre-op açlıkta erken IV dengeli kristaloid başlat, çekirdek sıcaklığı ≥ 36,5 °C tut, hipotansiyon ve aşırı diürezden kaçın, venöz staz/turnikeyi engelle, indüksiyon öncesi pnömatik kompresyon (IPC) tak ve cerrahi hemostaz sağlanır sağlanmaz (6–12 sa) LMWH başlat!',
  },
  cockpitHighlights: [
    {
      label: 'Zıt Flebotomi Eşikleri',
      value: 'PV < %45 · Hipoksik > %60–65',
      detail: 'PV’de Htc < %45 şart (kontrolsüzde ertele!). Hipoksik sekonderde < %55–60 flebotomi ✕ (demir eksikliği inme yapar)!',
      tone: 'rose',
    },
    {
      label: 'Tromboz vs Edinsel vWS',
      value: 'Plt > 1 Milyon = AvWS Kanama!',
      detail: 'Budd-Chiari / inme / PE riski ekstrem; ama Plt > 1 milyonda vWF tüketilir → Aspirin kes, vWF RCo bak & sitoredüksiyon!',
      tone: 'amber',
    },
    {
      label: 'Ruxolitinib & Sitoredüksiyon',
      value: 'Ruxolitinib ANİDEN KESME!',
      detail: 'Ani kesim = 24–72 sa sitokin fırtınası / şok / ARDS! Hidroksiüre devam (CBC/nötropeni izle) · AvWS yoksa düşük doz Aspirin!',
      tone: 'indigo',
    },
    {
      label: 'Viskozite & Tromboprofilaksi',
      value: 'Erken IV · ≥ 36,5 °C · LMWH',
      detail: 'Dehidratasyon, hipotermi ve turnike viskoziteyi fırlatır! İzovolemik sıvı + IPC + erken post-op LMWH (AvWS dışlandıysa)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kan Viskozitesi Fiziği (Poiseuille Yasası) & Oksijen Sunumu Dengesi: Htc %45’in üzerine çıktığında kan viskozitesi lineer değil logaritmik artar → sistemik/pulmoner vasküler direnç yükselir, mikrosirkülasyon yavaşlar (serebral, koroner ve splanknik kan akımı azalır!) ve soğuk/dehidratasyon varlığında endotel aktivasyonuyla hızla tromboz gelişir. Ayrıca aşırı yüksek Htc’de plazma hacmi daraldığı için sitratlı koagülasyon tüpündeki antikoagülan/plazma oranı bozularak PT ve aPTT YALANCI UZUN ölçülebilir (Htc > %55 ise laboratuvardan sitrat ayarlı tüp iste!).',
    'Polisitemi Vera (JAK2 V617F / Ekzon 12 — ORPHA:729) Panmiyelozisi: Kontrolsüz JAK-STAT aktivasyonu yalnızca eritrositleri değil (düşük EPO!), sıklıkla lökosit ve trombositleri de çoğaltır, splenomegali, aquajenik kaşıntı, eritromelalji, hiperürisemi/gut ve yüksek tromboz (özellikle Budd-Chiari/portal/mezenterik ven, inme, MI!) riski doğurur. Çok yüksek trombosit (> 1.000.000/µL) ise büyük vWF multimerlerini adsorbe edip yıkarak Edinsel von Willebrand Sendromu (AvWS) ve paradoksal cerrahi kanamaya yol açar.',
    'Sekonder Hipoksik vs Uygunsuz EPO vs Rölatif / İlaç İlişkili Eritrositoz: (1) Hipoksik sekonder (KOAH, OSAS, yüksek rakım, siyanotik KKH/Eisenmenger): Yüksek Htc fizyolojik telafidir — gereksiz flebotomi hem DO₂’yi düşürür hem de demir depolarını tüketip sert mikrositik eritrositlerle paradoksal inme yapar! (2) Paraneoplastik EPO (renal hücreli karsinom, hepatoselüler karsinom, serebellar hemanjiyoblastom — VHL!) veya ailesel primer eritrositoz (ORPHA:90042). (3) Modern ameliyathane nedeni: Testosteron replasmanı, SGLT2 inhibitörleri (hemodinamik hemokonsantrasyon + EPO artışı!) ve dehidratasyon/Gaisböck sendromu.',
    'Ruxolitinib Kesilme Sendromu: JAK1/2 inhibitörü Ruxolitinib proinflamatuvar sitokinleri (IL-6, TNF-α) güçlü biçimde baskılar; ilacın ani kesilmesi 24–72 saat içinde rebound sitokin fırtınası, ateş, vazoplejik şok, ARDS, DIC ve akut splenik büyüme/infarkt tablosu oluşturur.',
  ],
  severityClassification: {
    title: 'Polisitemi Etiyolojisi, Hematokrit/Trombosit Eşiği ve Perioperatif Müdahale Matrisi',
    rows: [
      {
        stage: 'Tip 1 — Optimize Polisitemi Vera (Htc < %45 · Plt < 400–600 bin · Stabil Sitoredüksiyon)',
        criteria:
          'CYTO-PV hedefine ulaşılmış, son 3–6 ayda tromboz/kanama yok, vWF RCo normal, Ruxolitinib/Hidroksiüre düzenli.',
        anestheticImplication:
          'İLERLENEBİLİR! Erken IV hidrasyon, normotermi ≥ 36,5 °C, turnike ✕, IPC + erken post-op LMWH ve Ruxolitinib/Hidroksiüre devamı!',
      },
      {
        stage: 'Tip 2 — Kontrolsüz Polisitemi Vera (Htc > %45–50 ve/veya Plt > 600 bin–1 Milyon · Yakın Tromboz)',
        criteria:
          'Yüksek hiperviskozite, lökositoz, potansiyel Edinsel vWS (Plt > 1 milyon!) ve %40+ perioperatif tromboz/kanama riski.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE (2–4 ay flebotomi + sitoredüksiyon → Htc < %45 & Plt < 400–600 bin)! Acilde izovolemik flebotomi/ANH + vWF RCo!',
      },
      {
        stage: 'Tip 3 — Sekonder Hipoksik Eritrositoz (KOAH / OSAS / Siyanotik KKH · Htc %52–65+)',
        criteria:
          'Kronik hipoksemiye sekonder yüksek EPO; Htc < %55–60’ta fizyolojik telafi, > %60–65’te semptomatik hiperviskozite.',
        anestheticImplication:
          'Htc < %55–60’ta FLEBOTOMİ YAPMA! Yalnızca semptomatik hiperviskozite / Htc > %60–65’te 250–500 mL İZOVOLEMİK flebotomi + demir eksikliği tedavisi!',
      },
      {
        stage: 'Tip 4 — Rölatif / İlaç Kaynaklı Eritrositoz (Dehidratasyon · Testosteron · SGLT2i · Gaisböck)',
        criteria:
          'Gerçek eritrosit kütlesi normal veya hafif artmış, JAK2 negatif, plazma hacmi daralmış veya ilaç tetikli.',
        anestheticImplication:
          'GEREKSİZ FLEBOTOMİ YAPMA! Pre-op dengeli IV hidrasyonla plazma hacmini düzelt, SGLT2i’yi (öglisemik DKA!) kılavuza göre 3–4 gün önce kes!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Polisitemi Vera’da Katı Htc < %45 Hedefle; Hipoksik Sekonder Eritrositozda Htc < %55–60’ta Flebotomi Yapma',
      content:
        'Kontrolsüz PV hastasında (Htc > %45–50) elektif cerrahi ertelenip hematolojiyle flebotomi ve sitoredüksiyonla Htc < %45’e indirilir; acil cerrahide hipovolemi yaratmadan izovolemik flebotomi (250–500 mL kan al + eş hacim dengeli kristaloid/albümin ver) veya akut normovolemik hemodilüsyon (ANH) uygulanır. KOAH/siyanotik KKH gibi hipoksik sekonder eritrositozda ise gereksiz flebotomi O₂ taşımasını ve demir depolarını çökertir — yalnız semptomatik Htc > %60–65’te izovolemik flebotomi yapılır!',
    },
    {
      number: 2,
      title: 'Aşırı Trombositozda (Plt > 1.000.000/µL) Edinsel vWS’yi Tara ve Htc > %55’te Sitrat Tüpü Tuzağını Bil',
      content:
        'Plt > 1.000.000/µL olan PV hastasında yüksek molekül ağırlıklı vWF multimerleri tüketildiğinden paradoksal cerrahi/mukozal kanama riski yüksektir — vWF RCo aktivitesi (< %30 ise Aspirin kesin ✕ ve nöraksiyel ✕!) görülmeden ilerleme! Ayrıca Htc > %55 olan tüm hastalarda standart sitratlı koagülasyon tüpü fazla sitrat/düşük plazma oranı nedeniyle PT ve aPTT’yi YALANCI UZUN gösterir — laboratuvardan sitrat ayarlı tüple doğrulama iste!',
    },
    {
      number: 3,
      title: 'Ruxolitinib’i Asla Aniden Kesme (Sitokin Fırtınası!) ve Sitoredüktif Tedaviyi Sürdür',
      content:
        'Ruxolitinib’in ani kesilmesi 24–72 saat içinde septik şoku taklit eden ağır sitokin fırtınası, ARDS ve masif splenomegali rebound’u yapar — sabah dozu dahil devam edilir (enteral yol kapalıysa hematolojiyle kademeli doz azaltımı + steroid köprüsü!). Hidroksiüre ve Pegile İnterferon da kesilmeden tam kan/nötropeni izlemiyle sürdürülür.',
    },
    {
      number: 4,
      title: 'Dehidratasyon, Hipotermi ve Turnikeyi Yasakla; Erken Mekanik + Farmakolojik VTE Profilaksisi Uygula',
      content:
        'Pre-op uzun açlık hemokonsantrasyonla viskoziteyi fırlatır — erken IV dengeli sıvı başlat! Aktif ısıtmayla çekirdek sıcaklığı ≥ 36,5 °C tut (soğuk viskoziteyi katlar!), pnömatik turnikeden kaçın, indüksiyondan önce IPC tak ve cerrahi hemostaz sağlanıp AvWS dışlandıktan 6–12 saat sonra LMWH başlat! Post-op açıklanamayan karın ağrısı/KCFT artışında Budd-Chiari/portal ven trombozunu hatırla!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hematokrit & İntravasküler Volüm (Övolemik Düşük Viskozite)',
      direction: 'stable',
      target: 'PV: Htc < %45 · Hipoksik Sekonder: Htc %50–55 (Semptomsuzsa Dokunma!) · Dehidratasyon ✕!',
      rationale:
        'Hemokonsantrasyon kan viskozitesini üstel artırıp koroner, serebral ve splanknik trombozu tetikler; ancak hipovolemik flebotomi derin şok yapar.',
    },
    {
      parameter: 'Sıcaklık, Perfüzyon & Venöz Akım',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C · OAB ≥ 65–75 mmHg (Hipotansiyon ✕!) · IPC + Erken Mobilizasyon · Turnike ✕!',
      rationale:
        'Hipotermi ve düşük akımlı hipotansiyon hiperviskoz kanda mikrotromboz ve inme eşiğini hızla aşar.',
    },
    {
      parameter: 'Hemostaz Dengesi (Tromboz vs AvWS Kanaması)',
      direction: 'stable',
      target: 'PV Pre-Op Plt < 400–600 bin · Plt > 1 Milyon İse vWF RCo ≥ %30–50 · Erken Post-Op LMWH',
      rationale:
        'PV hastaları hem arteriyel/venöz tromboz hem de AvWS/trombosit disfonksiyonuna bağlı masif cerrahi kanama riski taşır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ruxolitinib’in Aniden Kesilmesi & Kontrolsüz PV’de (Htc > %45–50) Elektif Cerrahi',
        detail:
          'Ani Ruxolitinib kesilmesi 24–72 saatte ölümcül sitokin fırtınası/şok/ARDS yapar; kontrolsüz Htc > %45–50’de cerrahi %40+ tromboz/kanama komplikasyonu taşır.',
        alternative: 'Ruxolitinib kesintisiz devam (oral yoksa hematoloji steroid köprüsü); elektif cerrahi öncesi Htc < %45 optimizasyonu.',
      },
      {
        agent: 'Aşırı Trombositozda (Plt > 1.000.000/µL — Edinsel vWS!) Aspirin / NSAİİ / Nöraksiyel Blok',
        detail:
          'vWF multimer tükenmesi zemininde Aspirin ve NSAİİ’ler durdurulamayan GİS/cerrahi kanama ve spinal epidural hematom tetikler.',
        alternative: 'vWF RCo aktivitesini doğrula; düşükse Aspirin’i kesip sitoredüksiyonla Plt < 400–600 bine indir; kanamada vWF/FVIII konsantresi + TXA!',
      },
      {
        agent: 'Hipoksik Sekonder Eritrositozda (Htc < %55–60) Agresif Flebotomi & Hipovolemik Flebotomi / Aşırı Diürez',
        detail:
          'Hipoksik telafide gereksiz flebotomi DO₂’yi düşürüp demir eksikliğine bağlı rijit mikrositik eritrositlerle paradoksal inme yapar; eş hacim sıvı verilmeden kan alımı kollaps yaratır.',
        alternative: 'Yalnızca semptomatik Htc > %60–65’te eş hacim dengeli kristaloid/albüminle izovolemik flebotomi (250–500 mL).',
      },
    ],
    caution: [
      {
        agent: 'Htc > %55’te Standart Sitratlı Koagülasyon Tüpü (Yalancı Uzun PT / aPTT!) & Gereksiz Eritrosit Transfüzyonu',
        detail:
          'Yüksek Htc’de plazma hacmi daraldığı için fazla sitrat PT/aPTT’yi yapay uzatıp gereksiz TDP verilmesine yol açar; PV/eritrositozda yüksek eşikle ES vermek viskoziteyi fırlatır.',
        alternative: 'Htc > %55 ise laboratuvardan sitrat ayarlı tüp iste (veya ROTEM/TEG kullan!); kanamada Htc’yi %40–45 üzerinde tutmaya çalışmadan dengeli sıvı/hemostaz sağla.',
      },
      {
        agent: 'SGLT2 İnhibitörleri (Eritrositoz + Öglisemik DKA!) & Antifibrinolitikler (TXA)',
        detail:
          'SGLT2i’ler hemokonsantrasyon/eritrositoz yanında perioperatif öglisemik DKA yapar; PV’de rutin profilaktik TXA yüksek tromboz riski nedeniyle bireyselleştirilmelidir.',
        alternative: 'SGLT2i’yi elektif cerrahiden 3–4 gün önce kes; TXA’yı yalnızca AvWS/aktif majör kanamada hematoloji değerlendirmesiyle kullan.',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli İzovolemik Hidrasyon + Aktif Normotermi (≥ 36,5 °C) + Titre Genel Anestezi (Propofol / Sevofluran + Remifentanil)',
        detail:
          'Periferik vazodilatasyonu ve mikrosirkülasyon akımını korurken hipotansiyon ve hipotermi kaynaklı hiperviskozite trombozunu önler.',
      },
      {
        agent: 'Aralıklı Pnömatik Kompresyon (IPC) + Erken Post-Op LMWH (Enoksaparin) veya UFH (AvWS Dışlandıktan Sonra!)',
        detail:
          'PV ve ağır eritrositozda perioperatif DVT, PE ve splanknik tromboz riskini belirgin azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ruxolitinib (JAK1/2 İnhibitörü)',
        action: 'continue',
        actionLabel: 'ASLA Aniden Kesme (Sitokin Fırtınası / Şok / ARDS!) — Cerrahi Sabahı Dahil Sürdür!',
        timing: 'Oral alım 24 saatten uzun kapalı kalacaksa hematolojiyle kademeli azaltım ve sistemik steroid köprüsü planlanır',
        rationale:
          'Ruxolitinib Kesilme Sendromu yoğun bakımda septik şokla karıştırılan ölümcül bir rebound tablodur.',
      },
      {
        drugClass: 'Hidroksiüre & Pegile / Ropeginterferon Alfa-2b',
        action: 'continue',
        actionLabel: 'Preoperatif Dönemde Devam Et (Htc < %45 ve Plt < 400–600 Bin Kontrolünü Koru!)',
        timing: 'Hidroksiüre alanlarda pre-op ANC (nötropeni) ve Hb izlenir; post-op oral alımla sürdürülür',
        rationale:
          'Sitoredüksiyonun haftalar önce kesilmesi ameliyat gününde rebound trombositoz ve Htc yükselmesi yapar.',
      },
      {
        drugClass: 'Düşük Doz Aspirin (75–100 mg/gün) & Antikoagülanlar (Geçmiş PV Trombozu)',
        action: 'individualize',
        actionLabel: 'Plt > 1 Milyon (AvWS!) Varsa KES · Diğer PV’lerde Kanama Riskine Göre Koru/Köprüle!',
        timing: 'Düşük/orta kanama riskinde düşük doz Aspirin çoğu kez korunur; yüksek kanama riskli cerrahi (nöroşirürji!) veya AvWS’de 5–7 gün önce kes + post-op erken LMWH/Aspirin!',
        rationale:
          'PV’de tromboz ve kanama arasındaki ince denge hematoloji + cerrah ortak kararıyla yönetilmelidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kontrolsüz Polisitemi Vera (Htc > %45–50 ve/veya Plt > 600 bin–1 Milyon, Dışlanmamış AvWS, Yakın Tromboz/Kanama) veya Semptomatik Ağır Sekonder Hiperviskozite (Htc > %60–65 + Nörolojik/İskemik Bulgular)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · PV’de Htc < %45 & Plt < 400–600 Bin (2–4 Ay) · Sekonderde İzovolemik Flebotomi/O₂ Optimizasyonu',
      detail:
        'Kontrolsüz PV’de elektif cerrahi %40’ın üzerinde perioperatif tromboz ve hemoraji komplikasyonu ile seyreder.',
    },
    {
      condition: 'Optimize PV (Htc < %45, Plt < 400–600 bin, vWF Normal, Ruxolitinib/Hidroksiüre Düzenli), Stabil Sekonder Eritrositoz (Htc < %60, Asemptomatik) veya Hidrate Edilmiş Rölatif Eritrositoz',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Erken IV Sıvı · ≥ 36,5 °C · Turnike ✕ · IPC + Erken Post-Op LMWH)',
      detail:
        'Viskozite ve sitoredüksiyon optimize edildiğinde perioperatif risk standart düzeylere yaklaşır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Eritrositoz etiyolojisi (JAK2+ PV vs KOAH/OSAS/siyanotik KKH vs renal tümör vs Testosteron/SGLT2i/dehidratasyon!), hiperviskozite belirtileri (baş ağrısı, görme bulanıklığı, tinnitus, eritromelalji, pletora), geçmiş arteriyel/venöz/splanknik trombozlar, mukozal kanama/morarma (AvWS!), splenomegali (erken doyma/abdominal kitle!) ve Ruxolitinib/Hidroksiüre/Aspirin/antikoagülan rejimi sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (Hb, Htc, MCV — demir eksikliği!, lökosit, trombosit), serum EPO & JAK2 (tanısız eritrositozda!), ferritin/TSAT, ürik asit (hiperürisemi/gut!), böbrek/karaciğer fonksiyonları (Budd-Chiari/portal konjesyon!), koagülasyon (Htc > %55 ise SİTRAT AYARLI TÜP!), Plt > 1.000.000 ise vWF Antijen + vWF Ristosetin Kofaktör (RCo!), 12-derivasyon EKG ve KVS/KOAH/PHT şüphesinde TTE.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonu: PV’de elektif cerrahi öncesi Htc < %45 ve Plt < 400–600 bin hedeflenir; acil cerrahide pre-op izovolemik flebotomi (250–500 mL kan + eş hacim kristaloid/albümin) veya intra-op ANH planlanır. Ruxolitinib devam/köprüleme protokolü ve post-op LMWH/Aspirin zamanlaması yazılı belirlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Dengeli Normovolemik Genel Anestezi (Kontrolsüz PV / Plt > 1 Milyon / Antikoagülan Varlığında Nöraksiyel ✕!): Optimize PV’de (Htc < %45, normal Plt/vWF, ASRA süreleri tam) rejyonal/nöraksiyel blok bireysel olarak düşünülebilir; ancak çoğu yüksek riskli PV vakasında genel anestezi + yüzeyel US-rehberli bloklar daha güvenlidir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon ST-Analizli EKG (Hiperviskozite Miyokard İskemisi!), Çekirdek Isı Probu (≥ 36,5 °C), Foley İdrar Sondası (Hidrasyon/Perfüzyon!), Majör Cerrahi veya Kontrolsüz Htc’de İnvaziv Arteriyel Hat (seri Htc, AKG, laktat — hattın tıkanmaması için sürekli akım kontrolü!) ve gerekirse ROTEM/TEG (AvWS/kanama takibi!).',
      ],
      airwayManagement: [
        'Atravmatik Entübasyon (Mukozal Kanama / AvWS Koruması!) & Masif Splenomegalide Aspirasyon Dikkat: PV’de masif splenomegali mide boşalmasını geciktirebilir (RSI değerlendir!); pletorik/vasküler mukozada ve olası AvWS’de kör nazal girişimden kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Hipotansiyonsuz, Normovolemik İdame & Acil Vakada İntraoperatif ANH: Pre-op açlık süresini dengelemek için erken IV dengeli kristaloid verilir. Acil ameliyata alınan kontrolsüz PV’de (Htc > %50–55) anestezi indüksiyonu sonrası kontrollü izovolemik hemodilüsyon (ANH) viskoziteyi hızla düşürüp kanama olursa otolog kanı hazır tutar! Cerrahi kanamada Htc’yi gereksiz yere > %40–45’e çıkarmaya çalışmadan dengeli replasman yapılır.',
      ],
      ventilationFluidPosition: [
        'Aktif Isıtma (≥ 36,5 °C) · IPC + Venöz Staz / Turnike Yasağı · O₂ Optimizasyonu: Zorunlu hava ısıtıcısı ve sıvı ısıtıcısı baştan çalıştırılır; ekstremite turnikesinden mümkünse kesin kaçınılır (hipoksi + staz = tromboz!); sekonder hipoksik eritrositozda (KOAH) hiperkapniyi tetiklemeden hedef SpO₂ korunur.',
      ],
      emergenceAndExtubation: [
        'Normotermik, Ağrısız ve Hidrate Ekstübasyon: Post-op titreme ve hipertansif/hipotansif dalgalanmalar koroner ve serebral trombozu kolaylaştırdığından yumuşak uyanma sağlanır; ekstremite dolaşımı ve nörolojik durum (inme taraması!) derlenme odasında kontrol edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 48–72 Saat Tromboz, Kanama & Ruxolitinib Kesilme Sendromu İzlemi (HDU/Servis): Majör cerrahi sonrası seri Hb/Htc, trombosit, nörolojik durum, ekstremite/karın muayenesi ve dren kanaması izlenir; ateş/şok/ARDS gelişirse Ruxolitinib Kesilme Sendromu mutlaka ayırıcı tanıya alınır!',
      ],
      analgesiaStrategy: [
        'AvWS / Kanama Riskinde NSAİİ’siz Multimodal Analjezi: Parasetamol, titre opioidler ve güvenli bölgede yüzeyel bloklar seçilir; Plt > 1 milyon veya aktif kanama riski olan PV’de NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Zorunlu Erken LMWH + Sitoredüksiyon Devamı & Splanknik Tromboz Alarmı: Kanama kontrolü sağlanır sağlanmaz (6–12 sa) LMWH + IPC başlanır; Ruxolitinib, Hidroksiüre ve (AvWS yoksa!) düşük doz Aspirin en erken dönemde sürdürülür. Post-op açıklanamayan karın ağrısı, asit veya KCFT artışında derhal Budd-Chiari/portal ven trombozu dışlanır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'polycythemia-anesthesia-pearls',
      title: 'Polisitemi & Eritrositoz Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'CYTO-PV · ORPHA:729 · AvWS · Ruxolitinib',
      tone: 'indigo',
      items: [
        '1. “Htc %59, PT ve aPTT Uzun — Hemen TDP Verelim” Tuzağı: Htc > %55 olduğunda koagülasyon tüpündeki kanın plazma kısmı çok azaldığı için standart miktardaki sodyum sitrat aşırı kalır ve PT/aPTT’yi YALANCI UZUN gösterir! Gereksiz TDP vermek yerine laboratuvardan sitrat hacmi azaltılmış tüp veya yatak başı ROTEM/TEG iste!',
        '2. “Trombosit 1.400.000 — Bol Aspirin Verelim, Pıhtı Atmasın” Hatası: Trombosit > 1.000.000/µL düzeyinde büyük vWF multimerleri trombosit yüzeyine yapışıp tüketildiği için hasta paradoksal olarak Edinsel von Willebrand Sendromu (AvWS) kanamasına girer — bu hastaya Aspirin vermek masif GİS/cerrahi kanama patlatır! Önce vWF RCo bak ve sitoredüksiyonla trombositi düşür!',
        '3. Ruxolitinib Alan Hastada Post-Op “Septik Şok + ARDS” = Ruxolitinib Kesilme Sendromu Olabilir: Ameliyat nedeniyle 2–3 gün oral Ruxolitinib’i atlanan PV/miyelofibrozis hastasında ateş, vazoplejik şok, plevral efüzyon/ARDS ve hızla büyüyen dalak gelişirse kültür negatif septik şok sanma — acil Ruxolitinib’i (veya IV kortikosteroid köprüsünü) yeniden başlatmak dakikalar/saatler içinde tabloyu döndürür!',
        '4. Siyanotik KKH / KOAH Sekonder Eritrositozunda “Htc’yi 42’ye Çekelim” Felaketi: Polisitemi Vera’daki katı Htc < %45 kuralını KOAH veya Eisenmenger hastasına uygulamak ağır hipoksi ve demir eksikliği yaratır — demir eksikliği gelişen sekonder eritrositoz hastasında rijit mikrositik eritrositler kanı daha da akışkanlıktan çıkarıp inme riskini ARTIRIR!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Hiperviskozite İnmesi / Budd-Chiari / PE · AvWS Paradoksal Kanaması veya Ruxolitinib Kesilme Fırtınası',
    subtitle: 'Hiperviskozitede İzovolemik Flebotomi + Antikoagülasyon · AvWS Kanamasında vWF/FVIII + TXA · Ruxolitinib Fırtınasında İlacı/IV Steroidi Derhal Başlat!',
    triggers: [
      'Kontrolsüz PV (Htc > %50) hastasında intra/postoperatif akut inme, MI, masif PE veya Budd-Chiari/mezenterik ven trombozu',
      'Plt > 1.000.000/µL zemininde durdurulamayan cerrahi/mukozal AvWS kanaması veya Ruxolitinib’in ani kesilmesi sonrası 24–72 saatte vazoplejik şok + ateş + ARDS',
    ],
    recognition: [
      'HİPERVİSKOZİTE / TROMBOZ: Ani fokal nörolojik defisit, yaygın ST değişikliği, ani hipoksemi/RV yüklenmesi (PE) veya şiddetli sağ üst kadran ağrısı + yükselen KCFT/laktat (Budd-Chiari/mezenterik tromboz).',
      'AvWS KANAMASI / RUXOLİTİNİB FIRTINASI: Plt > 1 milyonken cerrahi alanda pıhtısız yaygın sızıntı (vWF RCo < %30!); Ruxolitinib kesimi sonrası yüksek ateş, derin vazopleji, ARDS ve hızla büyüyen dalak.',
    ],
    immediateSteps: [
      '1. AKUT HİPERVİSKOZİTE TROMBOZUNDA (Htc > %50–55): Derhal %100 O₂ + aktif ısıtma (≥ 36,5 °C) + dengeli izotonik sıvıyla İZOVOLEMİK FLEBOTOMİ (250–500 mL kan al, eş hacim kristaloid/albümin ver — hipovolemi yaratma!) uygula; acil görüntüleme (BT anjiyo/kraniyal/portal) sonrası cerrahla kanama riskini değerlendirip terapötik IV UFH veya LMWH başlat!',
      '2. EDİNSEL vWS (Plt > 1 MİLYON) PARADOKSAL KANAMASINDA: Aspirin/antikoagülanı derhal durdur; hematolojiyle vWF/FVIII konsantresi (veya kriyopresipitat) + IV Traneksamik Asit (TXA) uygula; refrakter hayati kanamada acil TROMBOSİTAFEREZ (trombositi hızla < 400–600 bine indir!) planla!',
      '3. RUXOLİTİNİB KESİLME SENDROMUNDA (ŞOK / ARDS / ATEŞ): Septik şok kapsamıyla birlikte vakit kaybetmeden RUXOLİTİNİB’İ (NG/oral mümkünse!) yeniden başlat ve eş zamanlı yüksek doz IV kortikosteroid (Metilprednizolon / Hidrokortizon) + Noradrenalin desteği ver!',
      '4. YBÜ & HEMATOLOJİ ORTAK YÖNETİMİ: Seri Htc, trombosit, vWF RCo, laktat, KCFT ve organ perfüzyon izlemiyle YBÜ’de stabilize et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Pulmoner Emboli & Akut Tromboz Protokolünü Aç',
  },
  quickChecklist: [
    'Eritrositoz etiyolojisi netleştirildi (PV JAK2+ vs hipoksik sekonder KOAH/KKH vs Testosteron/SGLT2i/dehidratasyon)',
    'Zıt flebotomi kuralı uygulandı: PV’de elektif hedef Htc < %45 (acilde izovolemik ANH); hipoksik sekonderde Htc < %55–60 flebotomi ✕!',
    'Plt > 1.000.000/µL ise Edinsel vWS (vWF RCo) tarandı (Aspirin/nöraksiyel ✕!); Htc > %55 ise koagülasyon için sitrat ayarlı tüp istendi',
    'Ruxolitinib’in (sitokin fırtınası!) ve Hidroksiüre’nin kesintisiz devamı veya hematoloji köprüleme planı teyit edildi',
    'Erken IV dengeli sıvı, aktif ısıtma (≥ 36,5 °C), turnikesiz cerrahi, IPC ve AvWS dışlandıysa erken post-op LMWH planlandı',
  ],
  contextualLinks: [
    {
      label: 'Pulmoner Emboli (PE) Acil Protokolü (PV Hiperviskozite Trombozu & Akut RV Yetmezliği)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Plt > 1 Milyon Edinsel vWS Paradoksal Cerrahi Kanama)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Kor Pulmonale & Kronik Akciğer Kalp Hastalığı (Sekonder Hipoksik Polisitemi · PVR & Flebotomi Eşiği)',
      href: '#arac=comorbidities&sub=cor-pulmonale',
      badge: 'KVS/Solunum',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (İzovolemik ANH · Kan Yönetimi & Viskozite)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Paroksismal Noktürnal Hemoglobinüri — PNH (Budd-Chiari & Splanknik Ven Trombozu Karşılaştırması)',
      href: '#arac=comorbidities&sub=paroxysmal-nocturnal-hemoglobinuria',
      badge: 'Hematoloji',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (PV Yüksek Tromboz Riski & Perioperatif Antikoagülasyon)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (PV İlişkili Budd-Chiari Sendromu & Portal Ven Trombozu)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (PV & Hiperviskozitede Zorunlu Postoperatif VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Heparin (UFH) Protokolü (Akut Hiperviskozite Trombozu / Budd-Chiari & Hızlı Köprüleme)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Ruxolitinib Kesilme Sendromu Sitokin Fırtınasında Acil Steroid Desteği)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Marchioli R, Finazzi G, Specchia G, et al; CYTO-PV Collaborative Group. Cardiovascular events and intensity of treatment in polycythemia vera. N Engl J Med. 2013;368(1):22–33 & McMullin MF et al; British Society for Haematology (BSH) Guidelines for the Diagnosis, Investigation and Management of Polycythaemia Vera & Secondary Erythrocytosis.',
      type: 'guideline',
      note: 'PV’de katı Htc < %45 hedefi (CYTO-PV), sekonder hipoksik eritrositozda gereksiz flebotomi ve demir eksikliği uyarısı, sitoredüksiyon ve perioperatif tromboz/kanama riski.',
    },
    {
      citation:
        'Tefferi A, Barbui T. Polycythemia vera: 2024 update on diagnosis, risk-stratification, and management. Am J Hematol. 2023;98(9):1465–1487 & Orphanet (ORPHA:729 — Polycythemia vera; ORPHA:90042 — Primary familial and congenital erythrocytosis).',
      type: 'orphan',
      note: 'JAK2 panmiyelozisi, aşırı trombositozda (> 1 milyon) Edinsel von Willebrand Sendromu (AvWS) kanaması, Ruxolitinib Kesilme Sendromu ve splanknik/Budd-Chiari trombozu.',
    },
    {
      citation:
        'Ruggeri M, Rodeghiero F, Tosetto A, et al. Postsurgery outcomes in patients with polycythemia vera and essential thrombocythemia: a retrospective survey. Blood. 2008;111(2):666–671 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Kontrolsüz PV’de yüksek perioperatif tromboz/kanama oranları, Htc > %55 sitrat tüpü artefaktı, izovolemik flebotomi/ANH ve intraoperatif viskozite yönetimi.',
    },
  ],
};
