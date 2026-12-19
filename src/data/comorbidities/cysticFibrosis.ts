import { ComorbidityDefinition } from '../../types/comorbidities';

export const cysticFibrosis: ComorbidityDefinition = {
  id: 'cystic-fibrosis',
  name: 'Kistik Fibrozis (KF / Mukovisidoz)',
  englishName:
    'Cystic Fibrosis (ORPHA:586 · OrphanAnesthesia) — CFTR Modulators (ETI / Alyftrek®), Multisystem Care, Vitamin K Coagulopathy, DIOS & Pneumothorax Safety',
  shortCode: 'Kistik Fibrozis (KF)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['hepatobilier_gis', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:586',
  aliases: [
    'Kistik Fibrozis',
    'Cystic Fibrosis',
    'KF',
    'CF',
    'Mukovisidoz',
    'Mucoviscidosis',
    'ORPHA:586',
    'CFTR',
    'Trikafta',
    'Kaftrio',
    'Alyftrek',
    'Eleksakaftor',
    'İvakaftor',
    'Vanzakaftor',
    'CFRD',
    'DIOS',
    'CFLD',
    'Dornaz Alfa',
    'Pulmozyme',
    'Burkholderia cepacia',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:586 · OrphanAnesthesia · Multisistemik CFTR Hastalığı', tone: 'indigo' },
    { label: 'Spontan Pnömotoraks (%15–20) → N₂O ❌ · Nazal Polip → Nazal Entübasyon ❌', tone: 'rose' },
    { label: 'K Vitamini (INR!) · CFRD (İnsülin!) · DIOS (Opioid ❌) · CFLD · Port-a-Cath', tone: 'amber' },
    { label: 'CFTR Modülatörleri (Trikafta® / Alyftrek®): CYP3A4 & KCFT · Geç Sabah Vakası!', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia (ORPHA:586) · Anesth Analg CF Update (2022) · Huffmyer Review · ECFS · Stoelting’s 8. Baskı · Miller’s 9. Baskı',
  summary:
    'Kistik Fibrozis (**KF / Mukovisidoz**; `ORPHA:586`, prevalans 1–5/10.000, otozomal resesif **7q31.2 `CFTR`** Cl⁻/HCO₃⁻ kanal mutasyonu), epitel yüzeylerinde dehidrate, aşırı visköz mukus birikimiyle **akciğer, pankreas, karaciğer, bağırsak, sinüs ve ter bezlerini** tutan nadir bir multisistemik genetik hastalıktır. Modern **CFTR modülatörleri** (**Trikafta®/Kaftrio® [ETI]** ve 2024+ **Alyftrek®**) sayesinde hastaların yarıdan fazlası artık erişkindir (ortanca yaşam > 50 yıl!) ve kolesistektomi, nazal polipektomi, varis endoskopisi, gebelik/sezaryen ve organ nakli için sıkça ameliyata gelirler. Anestezide yalnızca bronşektazi değil **6 eş zamanlı multisistemik tuzak** yönetilmelidir: (1) **%15–20 bül/pnömotoraks riski (`N₂O` kesinlikle yasak!)** + **gecikmiş inhalasyon indüksiyonu (IV Propofol/TIVA üstün)**, (2) **ekzokrin pankreas yetmezliğine bağlı K vitamini eksikliği koagülopatisi (PT/INR!)**, (3) **CFRD (insülin bağımlı KF diyabeti)**, (4) **opioidlerin tetiklediği DIOS (distal intestinal obstrüksiyon sendromu)**, (5) **CFLD (fokal biliyer siroz/portal HT)** ve (6) **kronik aminoglikozid/CFTR modülatör (CYP3A4) etkileşimleri ile Port-a-Cath / *B. cepacia* izolasyonudur**!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — KİSTİK FİBROZİSTE ASLA YAPMA',
    message:
      '1) AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR — ERİŞKİN KF’DE %15–20 SPONTAN PNÖMOTORAKS / SUBPLEVRAL BÜL RİSKİ VARDIR (BÜL RÜPTÜRÜ → TANSİYON PNÖMOTORAKS)! 2) K VİTAMİNİ EKSİKLİĞİNE (YAĞ MALABSORPSİYONU) VE KF KARACİĞER HASTALIĞINA (CFLD) BAĞLI KOAGÜLOPATİ/TROMBOSİTOPENİ DIŞLANMADAN (PT/INR + PLT!) NÖRAKSİYEL BLOK VEYA CERRAHİ YAPMA! 3) NAZAL POLİP & PANSİNÜZİT (%40–50) NEDENİYLE KÖR NAZOTRAKEAL ENTÜBASYON / NAZAL AİRWAY / NAZOGASTRİK SONDA TAKMA (ŞİDDETLİ EPİSTAKSİS)! 4) RUTİN ANTİKOLİNERJİK KURUTMA (MUKUS TIKACI!) VE AĞIR POST-OP OPİOİD KULLANMA (ÖKSÜRÜK KAYBI + ŞİDDETLİ DIOS / BAĞIRSAK OBSTRÜKSİYONU)! 5) BURKHOLDERIA CEPACIA / MRSA / PSEUDOMONAS KOLONİZASYONUNDA SIKI TEMAS İZOLASYONU UYGULA (ASLA İKİ KF HASTASINI AYNI PACU ALANINDA YAN YANA YATIRMA)!',
  },
  cockpitHighlights: [
    {
      label: 'Akciğer & Vaka Zamanlaması',
      value: 'GEÇ SABAH · IV PROPOFOL · N₂O ❌',
      detail: 'Sabah fizyoterapi + Dornaz alfa sonrası al! V/Q uyuşmazlığı inhalasyon indüksiyonunu geciktirir → IV indüksiyon + nemli gaz!',
      tone: 'indigo',
    },
    {
      label: 'Koagülopati & GİS/Karaciğer',
      value: 'INR (Vit K!) · GÖRH · DIOS · CFLD',
      detail: 'Pre-op PT/INR + KCFT + Plt bak! Şiddetli GÖRH = aspirasyon riski; post-op opioid = DIOS (bağırsak tıkanması)!',
      tone: 'rose',
    },
    {
      label: 'CFRD & CFTR Modülatörleri',
      value: 'İNSÜLİN · Trikafta® / Alyftrek®',
      detail: 'Erişkinlerin %40–50’sinde CFRD (insülinle yönet!). CFTR modülatörleri CYP3A4 substratıdır; yağlı gıdayla erken başla!',
      tone: 'amber',
    },
    {
      label: 'Damar Yolu & İzolasyon',
      value: 'Port-a-Cath · B. cepacia İzolasyonu',
      detail: 'Periferik damarlar tükenmiş olabilir (steril Huber iğnesi / USG). İki KF hastası ASLA aynı PACU/bekleme alanında buluşmaz!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'CFTR Kanal Defekti & Dehidrate Mukus Fırtınası: 7q31.2 kromozomundaki `CFTR` mutasyonu (en sık **F508del**) epitel apikal zarında Cl⁻/HCO₃⁻ sekresyonunu durdurur ve ENaC üzerinden aşırı Na⁺/su emilimine yol açar → havayolu yüzey sıvısı kurur, silyalar ezilir, yapışkan mukus tıkaçları, **yaygın bronşektazi**, kronik *P. aeruginosa / S. aureus / B. cepacia* enfeksiyonu, **bül/pnömotoraks (%15–20)** ve **masif hemoptizi** gelişir.',
    'Multisistemik GİS, Pankreas & Karaciğer Tutulumu: Hastaların **%85–90’ında ekzokrin pankreas yetmezliği** vardır → yağda eriyen vitaminlerin (**A, D, E, K**) malabsorpsiyonu (**K vitamini eksikliği → uzamış PT/INR!**), şiddetli **GÖRH/gastroparezi** (yüksek aspirasyon riski!), visköz bağırsak içeriğinin ileoçekal bölgede tıkanması (**DIOS — opioidlerle alevlenir!**) ve **%5–10’unda multilobüler fokal biliyer siroz + portal hipertansiyon + özofagus varisleri + trombositopeni (CFLD)** gelişir!',
    'KF İlişkili Diyabet (CFRD — Erişkinlerde %40–50!): Pankreatik adacık fibrozisine bağlı primer **insülin eksikliğidir** (Tip 1 ve Tip 2’den farklıdır; ketoasidoz nadirdir ama hiperglisemi enfeksiyonu ve akciğer kaybını 6 kat hızlandırır) → **oral antidiyabetiklerle değil İNSÜLİN ile yönetilir!**',
    'Değişmiş Farmakokinetik & Anestezik Alım: Yaygın mukus tıkaçları ve V/Q uyumsuzluğu **inhalasyon indüksiyonunu belirgin yavaşlatır**. Hipoalbüminemi (malnütrisyon/CFLD) proteinlere yüksek bağlanan ilaçların serbest fraksiyonunu artırır; kronik **aminoglikozid/kolistin** maruziyeti nefrotoksisite ve **NMB uzaması** yapar; sıcak ortamda/infantlarda tuzlu ter kaybı **hipokloremik hiponatremik metabolik alkaloz** oluşturur!',
  ],
  severityClassification: {
    title: 'Kistik Fibrozis Perioperatif Hastalık Şiddeti & Çoklu Organ Katmanlaması (OrphanAnesthesia)',
    rows: [
      {
        stage: 'Hafif / CFTR Modülatörüyle İyi Kontrollü KF (FEV₁ > %70)',
        criteria: 'Trikafta®/Alyftrek® altında stabil solunum, minimal balgam, normal `SpO₂ ≥ %95`, CFLD/PH yok',
        anestheticImplication:
          'Elektif cerrahiler (nazal polipektomi, kolesistektomi, Port-a-Cath) standart KF protokolüyle (geç sabah vakası, PT/INR, GÖRH, N₂O ❌, CYP3A4 kontrolü) güvenle yapılır.',
      },
      {
        stage: 'Orta Şiddetli KF (FEV₁ %40–70 · CFRD / CFLD / Kronik Pseudomonas)',
        criteria: 'Günlük belirgin balgam, sık IV antibiyotik öyküsü (zor damar yolu / Port-a-Cath), CFRD insülin ihtiyacı, hafif-orta GÖRH/DIOS eğilimi',
        anestheticImplication:
          '**Yüksek pulmoner & metabolik risk!** Pre-op 1–2 hafta optimizasyon/ACT, geniş ETT (`≥ 8,0 mm` / çocukta uygun kaflı ETT), IV Propofol + Sevofluran/TIVA, Sugammadeks (`TOFR ≥ 0,95`), saatlik kan şekeri, opioid-sparing (DIOS önlemi!) ve yatışlı izlem.',
      },
      {
        stage: 'Ağır İleri KF (FEV₁ < %40 · Kronik Hiperkapni / Grup 3 PH / Siroz / Akciğer Nakli Adayı)',
        criteria: 'İstirahat hipoksemisi (`SpO₂ < %90–92`), `PaCO₂ > 45–50 mmHg`, tekrarlayan pnömotoraks/hemoptizi, kor pulmonale veya portal HT/varisler',
        anestheticImplication:
          '**EKSTREM RİSK — YALNIZCA KF MERKEZİ + YBÜ!** Elektif cerrahi yalnızca mutlak zorunluysa yapılır; uyanık arter, bazal `PaCO₂` ventilasyonu, post-op hedef `SpO₂ %88–92` + **proflaktik NIV (BiPAP)** ve mutlak **YBÜ**!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pre-Op 5’li KF Güvenlik Taraması: PT/INR (Vit K!) · KCFT/Plt (CFLD!) · Kan Şekeri (CFRD!) · Kültür · Balgam Optimizasyonu!',
      content:
        'Ameliyat öncesi eksiksiz gör: (1) **PT/INR + Trombosit** (yağda eriyen **K vitamini eksikliği** veya siroz/hipersplenizm — uzamış INR varsa pre-op IV/PO **K vitamini** ver!), (2) **KCFT & Albümin**, (3) **Kan Şekeri / HbA1c** (CFRD insülin protokolü!), (4) **Balgam kültürü** (*P. aeruginosa, MRSA, B. cepacia* — antibiyotik & izolasyon!) ve (5) **Böbrek fonksiyonu + Elektrolitler** (`Na⁺/Cl⁻/K⁺/Mg²⁺`).',
    },
    {
      number: 2,
      title: 'Geç Sabah Vakası + Sabah Fizyoterapi/Dornaz Alfa + Rutin Antikolinerjik Kurutma YASAK!',
      content:
        'Vakayı **geç sabah/öğleye** planla ki hasta sabah **göğüs fizyoterapisi (ACT), bronkodilatör, hipertonik salin ve Dornaz alfa (Pulmozyme®)** seansını bitirip balgamını boşaltsın! İndüksiyon öncesi/sırasında sekresyonu koyulaştıran **Atropin/Glikopirolat kurutmasından kesinlikle kaçın**; aktif ısıtmalı nemlendirme ve yeterli IV hidrasyon sağla!',
    },
    {
      number: 3,
      title: 'N₂O KESİNLİKLE YASAK (Pnömotoraks!) · Nazal Entübasyon/NG YASAK (Nazal Polip!) · IV Propofol İndüksiyonu Üstün!',
      content:
        'Erişkin KF’de subplevral bül ve spontan pnömotoraks %15–20’dir → **N₂O kesin kontrendike**! Kronik pansinüzit ve nazal polip %40–50’dir → **kör nazotrakeal entübasyon, nazal airway ve kör NG sonda takma**! V/Q uyumsuzluğu inhalasyon indüksiyonunu yavaşlattığı ve öksürük/laringospazmı artırdığı için **IV Propofol (veya TIVA)** + **geniş kaflı ETT** (+ şiddetli GÖRH varsa **RSI**) tercih edilir.',
    },
    {
      number: 4,
      title: 'CFTR Modülatörlerini (Trikafta® / Alyftrek®) & CYP3A4 Etkileşimlerini Yönet!',
      content:
        'CFTR modülatörleri (**Eleksakaftor/Tezakaftor/İvakaftor [Trikafta®/Kaftrio®]** ve **Vanzakaftor/Tezakaftor/Dötivakaftor [Alyftrek®]**) güçlü **CYP3A4 substratlarıdır** ve emilimleri için **yağ içeren gıda** gerekir! Güçlü CYP3A4 indükleyicileri (**Rifampisin, Fenitoin, Karbamazepin**) ve inhibitörleriyle (**Vorikonazol, Klaritromisin**) etkileşir; ayrıca **KCFT yükselmesi ve yeni başlangıçlı hipertansiyon** yapabilirler → post-op oral yağlı beslenme başlar başlamaz hemen sürdür!',
    },
    {
      number: 5,
      title: 'DIOS (Bağırsak Obstrüksiyonu) & Öksürük Kaybını Önle: Rejyonal Analjezi + Opioid-Sparing + Erken PERT!',
      content:
        'Postoperatif sistemik opioidler KF hastasında iki felaketi birden tetikler: (1) öksürüğü bastırıp **mukus tıkacı/pnömoni**, (2) bağırsak motilitesini durdurup **Distal İntestinal Obstrüksiyon Sendromu (DIOS)**! Bu nedenle **rejyonal/epidural/fasyal blok + Parasetamol** (CFLD yoksa) + **Sugammadeks (`TOFR ≥ 0,95` — aminoglikozid NMB uzaması!)** ve erken oral **pankreatik enzim (PERT — Kreon®) + laksatif (PEG)** başlanması esastır!',
    },
    {
      number: 6,
      title: 'Damar Yolu (Port-a-Cath) & Sıkı Çapraz Enfeksiyon İzolasyonu (*B. cepacia* / *P. aeruginosa*)!',
      content:
        'Çoklu IV antibiyotik kürleri periferik venleri tüketmiştir → ameliyathanede **USG eşliğinde damar yolu** veya hastanın **Port-a-Cath’ı (yalnızca steril Huber iğnesi + klorheksidin + heparin/SF kilit kurallarıyla!)** kullanılır. KF hastaları dirençli patojen (*B. cepacia, MRSA, P. aeruginosa*) taşıdığından **asla iki KF hastası aynı PACU/bekleme odasında bulunmaz**, tek kullanımlık HMEF/devre ve sıkı temas önlemleri uygulanır!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'Subplevral bülleri ve pnömotoraks kistlerini hızla şişirerek **rüptür ve tansiyon pnömotoraksa** yol açar; ayrıca FiO₂’yi sınırlar.',
        alternative: 'O₂ / Hava karışımı + Sevofluran veya Propofol TIVA',
      },
      {
        agent: 'Kör Nazotrakeal Entübasyon · Nazal Airway · Kör Nazogastrik Sonda',
        detail:
          'Hastaların %40–50’sinde vasküler nazal polipler ve kronik pansinüzit (artı CFLD/Vit K koagülopatisi!) vardır → kontrolsüz **masif epistaksis** ve sinüs travması!',
        alternative: 'Orotrakeal entübasyon ve orogastrik sonda (KBB polipektomi hariç)',
      },
      {
        agent: 'Rutin Antikolinerjik Kurutma (Atropin / Glikopirolat / Skopolamin) & Desfluran',
        detail:
          'Zaten aşırı dehidrate KF mukusunu betonlaştırarak çıkarılamaz mukus tıkaçlarına yol açar; Desfluran havayolu iritasyonu ve bronkospazm yapar.',
        alternative: 'Aktif ısıtmalı nemlendirme + IV hidrasyon + Sevofluran / Propofol TIVA',
      },
      {
        agent: 'Ağır Post-Op Sistemik Opioidler (Bazal PCA / Yüksek Doz Morfin)',
        detail:
          'Hem öksürüğü bastırarak pnömoni/atelektaziye hem de bağırsak stazı üzerinden ciddi **DIOS (bağırsak tıkanması)** krizine yol açar!',
        alternative: 'Rejyonal/epidural/ESP bloğu + Parasetamol (KCFT normalse) + kısa etkili düşük titre kurtarma + erken PEG laksatif',
      },
      {
        agent: 'CFTR Modülatörleri (Trikafta® / Alyftrek®) + Güçlü CYP3A4 İndükleyicileri (Rifampisin, Fenitoin, Karbamazepin)',
        detail:
          'CFTR modülatörlerinin plazma düzeyini %80+ düşürerek tedaviyi etkisiz kılar; güçlü CYP3A4 inhibitörleri (Vorikonazol/Klaritromisin) ise modülatör toksisitesini/hepatotoksisiteyi fırlatır.',
        alternative: 'İlaç etkileşim kontrolü (CYP3A4 nötr antiepileptik/antibiyotikler: Levetirasetam vb.)',
      },
    ],
    caution: [
      {
        agent: 'İnhale / IV Aminoglikozidler (Tobramisin, Amikasin) & Kolistin (NMB Uzaması + Nefrotoksisite!)',
        detail:
          'Non-depolarizan NMB etkisini potansiyelize eder ve böbrek hasarı biriktirir → **kantitatif TOF (`TOFR ≥ 0,95`) + Sugammadeks** şarttır ve nefrotoksik NSAİİ/kontrasttan kaçınılır!',
      },
      {
        agent: 'Parasetamol & Hepatik Metabolize Ajanlar (CFLD / CFTR Modülatörü Varsa)',
        detail:
          'Fokal biliyer siroz/CFLD veya Trikafta® kaynaklı transaminaz yüksekliği varsa Parasetamol günlük maksimum dozu azaltılır (`≤ 2 g/gün`) ve hipoalbüminemi nedeniyle Propofol/Midazolam dikkatle titre edilir.',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak)',
        detail:
          'KF hastalarında birikmiş aminoglikozid nefrotoksisitesi, CFLD portal HT/trombositopeni, hemoptizi riski ve gastrit/GÖRH nedeniyle rutin kullanımda yüksek dikkat gerekir (böbrek/koagülasyon normalse kısa süreli).',
      },
      {
        agent: 'Nöraksiyel Anestezi (PT/INR & Trombosit Doğrulaması Şart!)',
        detail:
          'K vitamini eksikliği veya CFLD hipersplenizm koagülopatisi dışlanmadan (normal INR & Plt!) spinal/epidural YAPILMAZ!',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Torasik Epidural / Periferik Sinir Blokları (Koagülasyon Normal İse!)',
        detail:
          'Havayolu manipülasyonunu, post-op öksürük baskılanmasını ve DIOS’u en iyi önleyen yaklaşımdır.',
      },
      {
        agent: 'IV Propofol İndüksiyonu (TIVA veya Sevofluran İdame) + Remifentanil + Roküronyum / Sugammadeks',
        detail:
          'Gecikmiş inhalasyon indüksiyonunu aşar, hızlı temiz uyanma ve aminoglikozid etkileşimine rağmen eksiksiz NMB geri dönüşü sağlar.',
      },
      {
        agent: 'İnsülin (CFRD Yönetimi) & Pre-Op K Vitamini (INR Yüksekse)',
        detail:
          'CFRD’de perioperatif kan şekeri hedefi (`140–180 mg/dL`) yalnızca insülinle sağlanır; uzamış INR K vitaminiyle güvenli biçimde düzeltilir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'CFTR Modülatörleri (Trikafta®/Kaftrio® [ETI] · Alyftrek® [VNZ/TEZ/D-IVA] · Kalydeco®)',
        action: 'individualize',
        actionLabel: 'AMELİYAT ÖNCESİ YAĞLI ÖĞÜNLE SON DOZ · POST-OP İLK GIDAYLA HEMEN BAŞLA!',
        timing: 'Açlık nedeniyle ameliyat sabahı (yağlı gıdasız emilmez!) atlanabilir; ancak post-op enteral/oral yağlı beslenme başlar başlamaz (veya kısa işlemde aynı gün akşam) hemen yeniden başlanır!',
        rationale:
          'Uzun kesinti günler içinde pulmoner fonksiyon kaybı ve alevlenme ("withdrawal") tetikler; CYP3A4 etkileşimlerine ve KCFT’ye dikkat edilir.',
      },
      {
        drugClass: 'İnhale Mukoaktifler (Dornaz Alfa / Pulmozyme® · Hipertonik Salin) & Bronkodilatörler & İnhale Antibiyotikler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI FİZYOTERAPİYLE KESİNTİSİZ DEVAM',
        timing: 'Sabah ACT seansında uygulanır; post-op PACU/serviste hemen sürdürülür.',
        rationale:
          'Dornaz alfa DNA liflerini parçalayarak KF mukus viskozitesini düşürür; kesilmesi hızlı sekresyon tıkanmasına yol açar.',
      },
      {
        drugClass: 'Pankreatik Enzim Replasmanı (PERT — Kreon®) & Yağda Eriyen Vitaminler (ADEK)',
        action: 'hold',
        actionLabel: 'NPO SÜRESİNCE VERME · İLK ÖĞÜNLE DERHAL BAŞLA!',
        timing: 'Yalnızca yiyecek/enteral beslenmeyle birlikte alınır; post-op ilk ağızdan alımla birlikte verilmezse şiddetli malabsorpsiyon ve DIOS gelişir.',
        rationale:
          'Aç mideye PERT verilmez; beslenme başlarken atlanması DIOS’u tetikler.',
      },
      {
        drugClass: 'CFRD İnsülin Tedavisi & Ursodeoksikolik Asit (CFLD)',
        action: 'individualize',
        actionLabel: 'BAZAL İNSÜLİNİ %75–80 KORU · SAATLİK KŞ TAKİBİ!',
        timing: 'Bazal insülin kesilmez (kısa/prandiyal insülin NPO iken kesilir); intra-op 1–2 saatte bir KŞ ölçülür.',
        rationale:
          'CFRD’de insülin eksikliği hiperglisemiyi hızla tetikler; ağır enfeksiyon/steroid altında insülin ihtiyacı artar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Pulmoner Alevlenme (FEV₁’de Bazalden ≥ %10 Düşüş, Artan Pürülan Balgam, Ateş, Hemoptizi) veya Düzeltilmemiş Koagülopati (INR ↑)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · 1–2 HAFTA IV ANTİBİYOTİK + ACT + K VİTAMİNİ!',
      detail:
        'OrphanAnesthesia: Elektif cerrahiden önce KF ekibiyle 7–14 gün kültür-uyumlu IV/inhale antibiyotik, yoğun göğüs fizyoterapisi, K vitamini düzeltmesi ve CFRD glisemik optimizasyonu post-op komplikasyonları dramatik azaltır.',
    },
    {
      condition: 'Stabil Bazal KF (Optimizasyon Tamam, Normal PT/INR, Kontrol Altında CFRD)',
      decision: 'proceed',
      decisionLabel: 'GEÇ SABAH VAKASI OLARAK KF PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Sabah Dornaz alfa + fizyoterapi tamamlandıktan sonra; ağır olgularda (`FEV₁ < %40` / hiperkapni / CFLD) YBÜ/NIV yedeğiyle yapılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Balgam hacmi/rengi (bazal vs artış), son `FEV₁` trendi, **pnömotoraks ve hemoptizi öyküsü**, **GÖRH/aspirasyon semptomları**, **DIOS/kabızlık öyküsü**, **CFRD insülin rejimi**, **CFTR modülatörü** (Trikafta®/Alyftrek®), **Port-a-Cath** varlığı ve **nazal polip** sorgulanır.',
        'Beslenme durumu (BMI), çomak parmak, hepatosplenomegali/asit (CFLD!), sağ kalp yetmezliği (Grup 3 PH) ve oda havası `SpO₂` muayene edilir.',
      ],
      diagnosticsAndLabs: [
        '**Zorunlu Laboratuvar:** **PT/INR + aPTT + Hemogram (Plt!)** (Vit K eksikliği / hipersplenizm), **KCFT (AST/ALT/GGT/Bilirubin/Albümin)** (CFLD + CFTR modülatör hepatotoksisitesi!), **Böbrek fonksiyonu + Elektrolitler (`Na⁺/K⁺/Cl⁻/Mg²⁺`)**, **Açlık KŞ / HbA1c**.',
        '**Mikrobiyoloji & Solunum:** Son balgam kültürü (*P. aeruginosa, S. aureus/MRSA, B. cepacia, NTM*), güncel **SFT (`FEV₁`)**, bül/pnömotoraks/infiltrat için **Toraks grafisi/BT** ve `FEV₁ < %40` veya `SpO₂ < %92–94` ise **bazal AKG + EKO (RV/sPAP)**.',
      ],
      optimizationAndConsults: [
        'KF Merkezi / Göğüs Hastalıkları konsültasyonu: Kültür-uyumlu perioperatif antibiyotikler, sabah **ACT + Dornaz alfa + bronkodilatör** ve **geç sabah/öğle vaka saati** planlanır.',
        '**İzolasyon planı:** *B. cepacia* / MDR *Pseudomonas* / MRSA için temas izolasyonu ve **başka bir KF hastasıyla aynı PACU/odada karşılaşmama** kuralı önceden düzenlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih (Koagülasyon Normal + Uygun Cerrahi):** Rejyonal anestezi (periferik blok, spinal/epidural — öksürüğü korur, havayolu travması ve DIOS riskini azaltır!).',
        '**Genel Anestezi Gerekiyorsa:** **IV Propofol indüksiyonu** (V/Q uyuşmazlığında inhalasyon indüksiyonu çok yavaştır!) + **Sevofluran veya Propofol TIVA** + **Remifentanil**; **N₂O ve Desfluran KESİNLİKLE ❌!**',
      ],
      monitoringAndAccess: [
        '**Damar Yolu:** Periferik venler zor olabilir → **USG rehberliğinde IV** veya mevcut **Port-a-Cath** (steril Huber iğnesi!). Ağır KF (`FEV₁ < %40`, hiperkapni, majör cerrahi) için **invaziv arteriyel kateter** (seri AKG + saatlik kan şekeri!).',
        '**Kantitatif TOF monitörü** (aminoglikozid/kolistin NMB potansiyasyonu!), **sürekli EtCO₂ / akım–zaman (Oto-PEEP!)** ve **aktif ısıtma** (düşük vücut yağlı KF hastaları hızla hipotermiye girer!).',
      ],
      airwayManagement: [
        '**GÖRH/Gastroparezi Sık → Aspirasyon Koruması:** Semptomatik GÖRH’te **RSI** + **kaflı orotrakeal ETT** (erişkinde **≥ 8,0 mm** geniş tüp — aspirasyon & fiberoptik bronkoskopi için!). **Kör nazal entübasyon/NG YASAK!**',
        'Aktif ısıtılmış nemlendirme (HMEF / ısıtmalı devre), **antikolinerjik kurutma ❌** ve derin düzlemde nazik sekresyon temizliği.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: **`VT 6–8 mL/kg PBW`**, **düşük pik/plato basınç (`Pplato < 28 cmH₂O` — bül rüptürü/pnömotoraks önlemi!)**, uzun ekspirasyon (`I:E 1:2,5–1:3`), ılımlı PEEP (`5 cmH₂O`), **bazal kronik `PaCO₂`** (kronik hiperkapnide alkaloz önlemi!) ve **sıfır N₂O**!',
        'Sıvı & Glukoz: **İyi IV hidrasyon** (dehidratasyon hem mukusu hem DIOS’u kötüleştirir; ter/elektrolit kaybına dikkat!), saatlik **KŞ (`140–180 mg/dL`)** takibi.',
      ],
      emergenceAndExtubation: [
        'Derin düzlemde nazik endotrakeal / bronkoskopik aspirasyon, **kantitatif `TOFR ≥ 0,95` (Sugammadeks!)**, normotermi ve **%100 uyanık + güçlü öksürük** varken 30–45° oturur ekstübasyon!',
        'Kronik hiperkapnik ileri KF’de ekstübasyon sonrası **`SpO₂ %88–92`** ve **proflaktik BiPAP / NIV** başlat!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Erken **göğüs fizyoterapisi (ACT), Dornaz alfa, bronkodilatörler** ve erken mobilizasyon PACU’dan itibaren başlanır! İleri KF (`FEV₁ < %40`, hiperkapni, hemoptizi/pnömotoraks) hastaları **YBÜ/HDU**’da izlenir; **başka KF hastasıyla temas izolasyonu** sürdürülür.',
      ],
      analgesiaStrategy: [
        '**Rejyonal / TEA / ESP bloğu** + **Parasetamol** (CFLD varsa doz sınırlı!) — sistemik opioidleri en düşük düzeyde tut (**hem öksürük koruması hem DIOS önlemi!**).',
      ],
      delayedComplicationsAndResumeMeds: [
        '**Erken Enteral Başlangıç:** Oral alım açılır açılmaz **PERT (Kreon®)**, **CFTR modülatörü (yağlı gıdayla!)**, **PEG laksatif** (DIOS profilaksisi!) ve **CFRD insülin rejimi** sürdürülür. Post-op ani sağ/sol göğüs ağrısı + hipoksemide **spontan pnömotoraksı** ve karın ağrısı/distansiyonda **DIOS’u** hemen araştır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cf-modulators-cyp3a4-era',
      title: 'Modern CFTR Modülatörleri (Trikafta® / Kaftrio® · Alyftrek®) & Perioperatif CYP3A4 Kuralları',
      badge: 'CFTR Modülatör Çağı',
      tone: 'indigo',
      items: [
        '**Üçlü Modülatörler (~%90–95 Hasta Uygun!):** **ETI** (`Eleksakaftor / Tezakaftor / İvakaftor` — **Trikafta® / Kaftrio®**, günde 2 doz) ve 2024+ onaylı günde tek doz **VNZ/TEZ/D-IVA** (`Vanzakaftor / Tezakaftor / Dötivakaftor` — **Alyftrek®**). `FEV₁`’i dramatik artırıp yaşam süresini > 50 yıla taşımıştır — artık yetişkin KF hastası obstetrik, kolesistektomi ve genel cerrahiye sık gelir!',
        '**Kritik Etkileşim & Yan Etkiler:** Tüm CFTR modülatörleri **CYP3A4 substratıdır** (**Rifampisin, Fenitoin, Karbamazepin** ile etkinlik kaybı; **Vorikonazol, Posakonazol, Klaritromisin** ile ciddi toksisite!). **Lumakaftor/İvakaftor (Orkambi®)** ayrıca güçlü **CYP3A4 indükleyicisi** olup **Fentanil, Sufentanil, Alfentanil, Midazolam, Deksametazon ve Metilprednizolon** klirensini artırır (daha yüksek doz gerekebilir!). ETI/Alyftrek® ise anesteziklerle doğrudan majör etkileşim yapmaz ancak **AST/ALT/CK yükselmesi ve yeni başlangıçlı hipertansiyon** yapabilir → pre-op KCFT ve KB kontrolü şarttır!',
        '**Perioperatif Dozlama:** Emilim için **yağlı gıda** gerekir (NPO sabahı aç verilmez); ancak uzun kesinti “modülatör çekilme alevlenmesi” yaptığından **post-op ilk yağlı öğünle derhal yeniden başlanır!**',
      ],
    },
    {
      id: 'cf-multisystem-traps',
      title: 'Akciğer Dışı 5 Kritik KF Tuzağı (Koagülopati · CFRD · DIOS · CFLD · İzolasyon)',
      badge: 'Multisistemik KF',
      tone: 'amber',
      items: [
        '**1. K Vitamini Koagülopatisi:** %85–90 pankreas yetmezliği → yağda eriyen A/D/E/K malabsorpsiyonu → **uzamış PT/INR**! Nöraksiyel blok ve cerrahi öncesi **mutlaka INR kontrol et** (yüksekse K vitamini ver!).',
        '**2. CFRD (KF İlişkili Diyabet — Erişkinde %40–50):** İnsülin eksikliğidir (oral antidiyabetikler etkisiz!). Perioperatif bazal insülini koru, saatlik KŞ (`140–180 mg/dL`) izle.',
        '**3. DIOS (Distal İntestinal Obstrüksiyon Sendromu):** Dehidratasyon + post-op opioidler + PERT atlanması ile ileoçekal bölgede koyu mukoid tıkaç → mekanik ileus! *Önlem:* İyi hidrasyon + opioid-sparing + erken PEG laksatif + PERT!',
        '**4. CFLD (KF Karaciğer Hastalığı):** %5–10’da multilobüler biliyer siroz + portal HT + özofagus varisleri + trombositopeni (kör OG/TEE yerleştirirken varis kanamasına dikkat!).',
        '**5. Port-a-Cath & *B. cepacia* İzolasyonu:** Steril Huber iğnesi olmadan porta girme; **iki KF hastasını aynı PACU/bekleme alanında ASLA yan yana getirme!**',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Tansiyon Pnömotoraks (Bül Rüptürü!), Mukus Tıkacı & Masif Hemoptizi (KF Krizi)',
    subtitle: 'İlk 60 Saniyede Ani Hipoksemi & Yüksek Ppeak Kurtarma Protokolü',
    triggers: [
      'Pozitif basınçlı ventilasyon, yüksek Pplato veya yanlışlıkla N₂O kullanımıyla subplevral bül rüptürü (erişkin KF’de %15–20 pnömotoraks!)',
      'Koyu dehidrate sekresyonun ana bronşu veya ETT’yi tıkaması (mukus tıkacı)',
      'Bronşiyal arter erozyonuna bağlı ani masif hemoptizi',
    ],
    recognition: [
      '**Tansiyon Pnömotoraks:** Ani **`Ppeak` + `Pplato` fırlaması**, derin **hipotansiyon/şok**, tek taraflı solunum sesi kaybı, akciğer USG’de kayma yokluğu ve `SpO₂ ↓`',
      '**Mukus Tıkacı:** Ani `Ppeak ↑`, `SpO₂ ↓`, kateterin ETT’den geçmemesi veya tek akciğerde ses azalması (hipotansiyon erken dönemde daha hafif)',
      '**Masif Hemoptizi:** ETT’den parlak kırmızı kan gelmesi + hızla bozulan oksijenasyon (asfiksi riski!)',
    ],
    immediateSteps: [
      '1. %100 FiO₂ · MANUEL VENTİLASYON · N₂O’YU KAPAT · HIZLI AYIRICI TANI: `%100 O₂`’ye geç, el balonuna al, solunum seslerini dinle ve ETT’den aspirasyon kateteri geçir!',
      '2. TANSİYON PNÖMOTORAKS ŞÜPHESİ (TEK TARAFLI SES KAYBI + HİPOTANSİYON): Görüntüleme beklemeden **acil iğne/parmak torakostomi (4.–5. İKA ön-orta aksiller veya 2. İKA midklaviküler)** ve ardından **göğüs tüpü** uygula! (*Not:* KF hastalarında plöredez/yapışıklık sık olduğundan USG rehberliği ve göğüs cerrahisi desteği değerlidir!)',
      '3. MUKUS TIKACI ŞÜPHESİ: **Steril 2–5 mL izotonik SF lavajı + derin aspirasyon** ve tıkanıklık açılmazsa derhal **fiberoptik bronkoskopla** direkt mukus tıkacını çıkar (gerekirse ETT’yi değiştir)!',
      '4. MASİF HEMOPTİZİ GELİŞİRSE: **Kanayan tarafı aşağı al (lateral dekübit)**, **IV TXA 1 g** ver, geniş ETT üzerinden **bronşiyal bloker** ile kanayan tarafı tamponize et ve acil **Bronşiyal Arter Embolizasyonu (BAE)** ekibini aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op PT/INR + Plt (K vit / CFLD!), KCFT/Albümin (Trikafta®/CFLD!), KŞ (CFRD!), elektrolitler ve son balgam kültürü (*B. cepacia / P. aeruginosa*) kontrol edildi',
    'Vaka geç sabah/öğleye planlandı; sabah göğüs fizyoterapisi (ACT) + Dornaz alfa + bronkodilatör tamamlandı',
    'N₂O, kör nazal entübasyon/NG (nazal polip!), Desfluran ve rutin antikolinerjik kurutma kesinlikle dışlandı',
    'Sıkı temas izolasyonu (başka KF hastasıyla aynı PACU yok!) ve damar yolu / steril Huber iğneli Port-a-Cath hazırlığı tamam',
    'IV Propofol indüksiyonu + GÖRH varsa RSI + geniş kaflı ETT + Pplato < 28 + aktif nemlendirme + Sugammadeks (TOFR ≥ 0,95 — aminoglikozid NMB koruması!) hazır',
    'Rejyonal/opioid-sparing analjezi (DIOS & öksürük koruması!), saatlik KŞ (CFRD), erken PERT/CFTR modülatörü ve post-op fizyoterapi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Tansiyon Pnömotoraks Protokolü (KF Bül Rüptürü Acili)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Bronşektazi (Masif Hemoptizi & Akciğer İzolasyonu)',
      href: '#arac=comorbidities&sub=bronchiectasis',
      badge: 'Komorbidite',
    },
    {
      label: 'Diabetes Mellitus (Perioperatif İnsülin Yönetimi — CFRD)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'CFRD',
    },
    {
      label: 'Pulmoner Hipertansiyon (İleri KF’de Grup 3 PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Grup 3 PH',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (İleri KF Post-Op BiPAP)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Sugammadeks Protokolü (Aminoglikozid/Kolistin NMB Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit Protokolü (KF Hemoptizisi)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia recommendations for patients suffering from Cystic Fibrosis (ORPHA:586). German Society of Anaesthesiology and Intensive Care Medicine (DGAI); Orphanet Rare Disease Registry.',
      type: 'orphan',
      note: 'Nadir hastalık (ORPHA:586) perioperatif kılavuzu: pre-op optimizasyon, N₂O ve nazal entübasyon yasağı, K vitamini koagülopatisi, CFRD ve çapraz enfeksiyon izolasyonu.',
    },
    {
      citation:
        'Lee AJ, Huffmyer JL, Thiele EL, Zeitlin PL, Chatterjee D. The Changing Face of Cystic Fibrosis: An Update for Anesthesiologists. Anesth Analg. 2022;134(6):1245-1259.',
      type: 'guideline',
      note: 'Modern CFTR modülatörleri (Trikafta®/Kaftrio®, Lumakaftor CYP3A4 anestezik etkileşimleri), erişkin KF cerrahileri, CFLD, DIOS ve CFRD perioperatif yönetimi.',
    },
    {
      citation:
        'Huffmyer JL, Littlewood KE, Nemergut EC. Perioperative management of the adult with cystic fibrosis. Anesth Analg. 2009;109(6):1949-1961.',
      type: 'guideline',
      note: 'Erişkin KF’de pnömotoraks, DIOS, aminoglikozid NMB potansiyasyonu, Port-a-Cath ve post-op fizyoterapi klasik derlemesi.',
    },
    {
      citation:
        'U.S. Food and Drug Administration (FDA). ALYFTREK (vanzacaftor, tezacaftor, and deutivacaftor) Prescribing Information (Approved Dec 2024; Expanded 2026) & European Cystic Fibrosis Society (ECFS) Standards of Care.',
      type: 'guideline',
      note: 'Yeni nesil günde tek doz üçlü CFTR modülatörü (Alyftrek®), CYP3A4 indükleyici/inhibitör etkileşimleri ve hepatotoksisite izlemi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Cystic Fibrosis.',
      type: 'textbook',
      note: 'Gecikmiş inhalasyon indüksiyonu, K vitamini eksikliği, DIOS, göğüs fizyoterapisi ve ventilasyon ilkeleri.',
    },
  ],
};
