import { ComorbidityDefinition } from '../../types/comorbidities';

export const hemolyticAnemias: ComorbidityDefinition = {
  id: 'hemolytic-anemias',
  name: 'Hemolitik Anemiler — G6PD Eksikliği · Soğuk & Sıcak AİHA · Herediter Sferositoz (Metilen Mavisi / Prilokain ✕ · ≥ 37 °C · Sıcak KPB & En Az Uyumsuz Kan)',
  englishName: 'Hemolytic Anemias (G6PD Deficiency, Cold/Warm AIHA & Hereditary Spherocytosis)',
  shortCode: 'Hemolitik Anemiler',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'renal_elektrolit'],
  aliases: [
    'Hemolytic Anemia',
    'Hemolitik Anemi',
    'G6PD',
    'G6PD Eksikliği',
    'Glukoz-6-Fosfat Dehidrogenaz',
    'Favizm',
    'Soğuk Aglütinin',
    'Cold Agglutinin Disease',
    'CAD',
    'AİHA',
    'AIHA',
    'Otoimmün Hemolitik Anemi',
    'Sıcak AİHA',
    'Herediter Sferositoz',
    'Hereditary Spherocytosis',
    'Metilen Mavisi',
    'Hemoglobinüri',
  ],
  tags: [
    {
      label: 'G6PD Eksikliği: METİLEN MAVİSİ KESİN ✕ (Cerrahi Boyama & MetHb!) · Prilokain / Benzokain / Sulfonamid / Rasburikaz ✕!',
      tone: 'rose',
    },
    {
      label: 'Soğuk Aglütinin (CAD): OR ≥ 24–26 °C · Çekirdek ≥ 37 °C · Sıvı/Kan 37–39 °C · Soğuk KPB/Kardiyopleji KATASTROFİK ✕!',
      tone: 'amber',
    },
    {
      label: 'Sıcak AİHA (IgG): Cross-Match Uyumsuzluğunda “En Az Uyumsuz” (Least Incompatible) ES · Stres Doz Steroid & Yüksek VTE!',
      tone: 'indigo',
    },
    {
      label: 'Herediter Sferositoz (Pigment Taşı / Splenektomi): OPSI Sepsisi · Portal/DVT Profilaksisi (LMWH!) · Akut Hemolizde Diürez & K⁺!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'BSH 2020–2024 AIHA/CAD Guidelines · First International Consensus on AIHA (Blood Rev 2020) · Stoelting 8th Ed. · Miller 9th Ed.',
  summary:
    'Eritrosit ömrünün intravasküler veya ekstravasküler yıkımla kısaldığı hemolitik anemiler (G6PD eksikliği, soğuk aglütinin hastalığı [CAD], sıcak IgG AİHA ve herediter sferositoz), genel anestezi altında ağrı/belirtileri maskelendiğinden ani hemoglobinüri, pigment nefropatisi, hiperkalemi ve mikrovasküler tromboz riski taşır. Perioperatif yönetim alt tipe özgüdür: G6PD’de Metilen Mavisi ve Prilokain dahil tüm oksidanların kesin yasaklanması; CAD’de ≥ 37 °C mutlak normotermi ve sıcak KPB/kardiyopleji; sıcak AİHA’da gizli alloantikor dışlanarak “en az uyumsuz” ES, stres doz steroid ve VTE koruması; sferositozda ise splenektomi sonrası OPSI/portal tromboz önlemi esastır.',
  redFlagBanner: {
    title: 'Hemolitik Anemilerde (G6PD · CAD · Sıcak AİHA · Sferositoz) 5 Kritik Anestezi Kuralı',
    message:
      '1) G6PD Eksikliğinde METİLEN MAVİSİ ve Oksidan İlaçlar KESİN ✕ (Cerrahi Boyama Dahil!): G6PD eksikliğinde NADPH yetersiz olduğundan Metilen Mavisi hem methemoglobinemi tedavisinde ETKİSİZDİR hem de bizzat ağır oksidatif hemolitik kriz tetikler — cerrahların sentinel lenf nodu, fistül veya üreter boyaması için Metilen Mavisi enjekte etmesini de mutlaka engelle (yerine ICG kullan!). Prilokain (EMLA!), Benzokain, Sulfonamidler (TMP-SMX), Nitrofurantoin, Dapson, Rasburikaz ve yüksek doz Aspirin KESİN ✕! MetHb gelişirse IV Askorbik Asit veya eksçeynj transfüzyon uygula! 2) Soğuk Aglütinin Hastalığında (CAD — IgM) ≥ 37,0 °C Mutlak Normotermi & SOĞUK KPB / KARDİYOPLEJİ YASAĞI: Soğuk ameliyathane veya soğuk IV sıvı/kan, IgM aglütinasyonuyla akut intravasküler hemoliz ve dijital/organ iskemisi başlatır — OR ≥ 24–26 °C, aktif hava/sıvı ısıtma (37–39 °C!) ve ekstremite izolasyonu şarttır! Kalp cerrahisinde standart hipotermik KPB ve soğuk kardiyopleji KATASTROFİK koroner aglütinasyon ve oksijenatör trombozu yapar → pre-op termal amplitüd/titre bak, gerekirse plazmaferez uygula ve NORMOTERMİK KPB + SICAK KAN KARDİYOPLEJİSİ planla! 3) Sıcak AİHA’da (IgG) “Cross-Match Uyumsuz” Panik Tuzağı — “En Az Uyumsuz” (Least Incompatible) ES & Stres Doz Steroid: Panaglütinin IgG otoantikorları tüm donör kanlarıyla reaksiyona girdiğinden kan bankası “tam uyumlu kan yok” bildirir — hayati anemi veya kanamada tam uyum beklenerek hasta kaybedilmez! Otoabsorpsiyon/genotiplendirme ile gizli alloantikorlar dışlandıktan sonra kan bankası/hematoloji onayıyla “en az uyumsuz” Rh/Kell uyumlu ES yavaş ve yakın izlemle verilir! Kronik yüksek doz steroid alanlarda stres doz IV Hidrokortizon ekle! 4) Genel Anestezi Altında Akut Hemoliz Maskelenir — Erken Uyarı: Hemoglobinüri (Koyu İdrar) + ↑K⁺ + ↑LDH + DIC: Anestezi altındaki hasta sırt/karın ağrısı tarifleyemez! İdrar torbasında ani çay/kola rengi idrar (çubukta kan +++, mikroskopide eritrosit ✕!), açıklanamayan hipotansiyon, hızla düşen Hb, yükselen K⁺ (sivri T!) ve mikrovasküler kanama (DIC) akut hemolizdir — derhal tetikleyiciyi kes, agresif izotonik sıvıyla diürezi ≥ 1–2 mL/kg/sa’ye çıkar ve hiperkalemiyi tedavi et! 5) Herediter Sferositoz, Splenektomi & Tüm AİHA’larda Yüksek Tromboembolizm (VTE) / OPSI Riski: AİHA hastalarının %15–20’sinde DVT/PE gelişir; herediter sferositozda ise splenektomi sonrası reaktif trombositozla portal/splenik ven trombozu ve kapsüllü bakteri sepsisi (OPSI!) riski yüksektir — tümünde erken post-op LMWH + mekanik VTE profilaksisi, aşı doğrulaması ve mutlak asepsi şarttır!',
  },
  cockpitHighlights: [
    {
      label: 'G6PD (Oksidan Yasağı)',
      value: 'Metilen Mavisi · Prilokain ✕',
      detail: 'Cerrahi boyamada bile Metilen Mavisi ✕! MetHb’de IV Askorbik Asit! Propofol, Sevofluran, Lidokain, Bupivakain, Fentanil güvenli!',
      tone: 'rose',
    },
    {
      label: 'Soğuk AİHA (CAD — IgM)',
      value: '≥ 37 °C · Sıcak KPB!',
      detail: 'OR ≥ 24–26 °C, tüm sıvı/kan 37–39 °C! Soğuk kardiyopleji/KPB katastrofik ✕ → pre-op plazmaferez + sıcak kan kardiyoplejisi!',
      tone: 'amber',
    },
    {
      label: 'Sıcak AİHA (IgG)',
      value: 'En Az Uyumsuz ES · Steroid',
      detail: 'Panaglütinin cross-match engeli → alloantikor dışla + en az uyumsuz Rh/Kell ES! HPA için stres doz IV Hidrokortizon + LMWH!',
      tone: 'indigo',
    },
    {
      label: 'Sferositoz & Kriz İzlemi',
      value: 'İdrar · K⁺ · Diürez ≥ 1–2',
      detail: 'Koyu idrar = hemoglobinüri! Hemen tetikleyiciyi kes + diürez + K⁺ kontrolü! Splenektomi sonrası OPSI & portal/DVT LMWH!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'G6PD Eksikliği (Enzimopati — İntravasküler/Ekstravasküler Oksidatif Hemoliz): X’e bağlı resesif en sık eritrosit enzim defektidir (Akdeniz varyantı ağır seyreder). Glukoz-6-fosfat dehidrogenaz pentoz fosfat yolunda NADPH üreten tek kaynaktır; NADPH olmadan indirgenmiş glutatyon yenilenemez ve oksidan ilaçlar, enfeksiyon, DKA veya ağır cerrahi stres serbest radikallerle hemoglobin çökelmesi (Heinz cisimcikleri) ve akut hemoliz başlatır (24–72 saat sonra pik yapabilir!).',
    'Soğuk Aglütinin Hastalığı — CAD (IgM + Kompleman Aracılı): Soğukta (özellikle < 30–34 °C, yüksek termal amplitüdlü vakalarda 35–36 °C’de bile!) pentamerik IgM otoantikorları eritrosit yüzeyindeki I/i antijenlerine bağlanıp mekanik kümeleşme (aglütinasyon → akrosiyanoz, mikrotromboz!) ve klasik kompleman aktivasyonu (C3b opsonizasyonu + C5b-9 intravasküler lizis!) oluşturur. KPB’de hipotermi/soğuk kardiyopleji koronerlerde anında aglütinasyon infarktına yol açar.',
    'Sıcak AİHA (IgG Aracılı) & Tromboz Mekaniği: 37 °C’de aktif IgG otoantikorları eritrositleri kaplayıp dalakta yıkıma uğratır (DAT/Coombs IgG +). Kronik hemolizde serbest plazma hemoglobini NO’yu tüketir, fosfatidilserin pozitif eritrosit parçaları ve kompleman aktivasyonu ise şiddetli hiperkoagülabilite (DVT, PE, splanknik tromboz!) yaratır. Tedavideki yüksek doz kortikosteroidler HPA eksenini baskılar.',
    'Herediter Sferositoz (Membranopati): Spektrin, ankirin, band 3 veya protein 4,2 defekti membran yüzey alanını azaltarak rijit sferositler oluşturur; dalakta kronik yıkım splenomegali, erken yaşta bilirubin/pigment safra taşları (kolesistektomi!) ve Parvovirüs B19 ile ani aplastik kriz yapar. Akut intravasküler hemolizde serbest hemoglobin renal tübüllerde çökerek pigment ABH’sine ve eritrosit içi potasyum salımıyla tehlikeli hiperkalemiye neden olur.',
  ],
  severityClassification: {
    title: 'Hemolitik Anemi Alt Tipine Göre Perioperatif Risk ve Anestezi Strateji Matrisi',
    rows: [
      {
        stage: 'Tip 1 — G6PD Eksikliği (Stabil / Kriz Dışı veya Akdeniz Varyantı)',
        criteria:
          'Bazal Hb çoğunlukla normaldir; aktif enfeksiyon, DKA veya oksidan ilaç maruziyetinde 24–72 sa içinde ağır hemoliz.',
        anestheticImplication:
          'METİLEN MAVİSİ (cerrahi boyama dahil!), Prilokain/Benzokain, Sulfonamid, Rasburikaz KESİN ✕! Ağrıyı/stresi/enfeksiyonu kontrol et; post-op 48–72 sa Hb/bilirubin/idrar izle.',
      },
      {
        stage: 'Tip 2 — Soğuk Aglütinin Hastalığı (CAD · IgM · Non-Kardiyak veya Kardiyak/KPB Cerrahi)',
        criteria:
          'Termal amplitüd (≥ 30–34 °C yüksek risk!), soğuk aglütinin titresi, akrosiyanoz ve kompleman tüketimi.',
        anestheticImplication:
          'OR ≥ 24–26 °C + çekirdek ≥ 37,0 °C + tüm sıvı/kan 37–39 °C! KPB gerekiyorsa pre-op plazmaferez ± Sutimlimab + NORMOTERMİK KPB & SICAK KARDİYOPLEJİ!',
      },
      {
        stage: 'Tip 3 — Sıcak Otoimmün Hemolitik Anemi (IgG AİHA · Aktif Hemoliz veya Steroid Altında)',
        criteria:
          'DAT (Coombs) IgG +, yüksek retikülosit/LDH, düşük haptoglobin, cross-match panaglütinasyonu ve yüksek VTE riski.',
        anestheticImplication:
          'AKTİF AĞIR HEMOLİZDE ELEKTİFİ ERTELE (steroid/IVIG ile kontrol et)! Acilde alloantikor dışla + “en az uyumsuz” Rh/Kell ES; stres doz Hidrokortizon + LMWH!',
      },
      {
        stage: 'Tip 4 — Herediter Sferositoz (Splenektomi ± Kolesistektomi veya Aplastik Kriz)',
        criteria:
          'Kronik ekstravasküler hemoliz, pigment safra taşı, splenomegali; Parvovirüs B19’da retikülositopenili ağır anemi.',
        anestheticImplication:
          'Splenektomi öncesi kapsüllü aşıları (≥ 2 hf önce!) doğrula; cerrahi sonrası reaktif trombositozda portal ven trombozu/DVT için LMWH + OPSI uyanıklığı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'G6PD Eksikliğinde Oksidan İlaçları ve Cerrahi Metilen Mavisini Sıfırla',
      content:
        'Ameliyathane kapısında ve zaman aşımı (time-out) kontrolünde G6PD tanısını yüksek sesle duyur: Metilen Mavisi (sentinel nod/üreter/fistül boyaması ve MetHb tedavisi dahil!), Prilokain (EMLA kremi dahil!), Benzokain, Sulfonamidler, Nitrofurantoin, Dapson ve Rasburikaz kesinlikle kullanılmaz. Propofol, Sevofluran, İzofluran, Midazolam, Fentanil, Remifentanil, Roküronyum, Lidokain, Bupivakain, Ropivakain, Parasetamol (terapötik doz) ve Sefazolin güvenle kullanılabilir.',
    },
    {
      number: 2,
      title: 'Soğuk Aglütinin Hastalığında (CAD) Pre-Op’tan Post-Op’a ≥ 37,0 °C Isı Zincirini Asla Kırma',
      content:
        'CAD hastasını soğuk pre-op bekleme alanında bekletme; ameliyathaneyi ≥ 24–26 °C’ye ısıt, aktif hava ısıtıcısı, ısıtılmış battaniyeler ve tüm IV sıvılar/kan ürünleri/cerrahi yıkamalar için 37–39 °C ısıtıcı kullan. Kardiyak cerrahide soğuk kardiyopleji ve hipotermik KPB kesinlikle yasaktır — pre-op termal amplitüd tayini, gerekirse plazmaferez (IgM temizliği!) ve sıcak sürekli kan kardiyoplejisi + normotermik KPB planlanır.',
    },
    {
      number: 3,
      title: 'Sıcak AİHA’da Kan Bankası İletişimini Erken Kur (“En Az Uyumsuz” ES) ve Steroid/VTE Korumasını Ekle',
      content:
        'Sıcak AİHA’da otoantikorlar standart cross-match’i pozitif kılar; kan bankasıyla günler öncesinden görüşülüp otoabsorpsiyon/genotiplendirme ile gizli alloantikorlar dışlanır. Hayati anemi veya kanamada tam uyum beklenmeden “en az uyumsuz” (least incompatible) Rh/Kell uyumlu ES yavaşça verilir (TDP/plazma kompleman yükünden kaçın!). Kronik steroid alanlarda stres doz IV Hidrokortizon ve tüm AİHA’larda erken post-op LMWH şarttır.',
    },
    {
      number: 4,
      title: 'Maskeli İntraoperatif Hemolizi İdrar Rengi, K⁺ ve Hb ile Yakala — Böbreği Agresif Diürezle Koru',
      content:
        'Anestezi altındaki hastada akut hemoliz bel/karın ağrısı vermeden ilerler — Foley sondadan gelen idrarın rengini düzenli izle! Ani koyu kırmızı/kahverengi idrar (hemoglobinüri), açıklanamayan hipotansiyon, düşen Hb veya yükselen K⁺ görüldüğünde tetikleyiciyi derhal durdur, izotonik kristaloidle idrar çıkışını ≥ 1–2 mL/kg/sa’ye çıkar (pigment nefropatisi koruması!), hiperkalemi ve DIC’yi (LDH, haptoglobin, direkt Coombs, fibrinojen, D-dimer) anında yönet.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Çekirdek & Periferik Sıcaklık (CAD’de Hayati!)',
      direction: 'stable',
      target: 'CAD: Çekirdek ≥ 37,0 °C · OR ≥ 24–26 °C · Sıvı/Kan 37–39 °C · Diğer Hemolitikler: ≥ 36,5 °C',
      rationale:
        'CAD’de 1–2 °C’lik düşüş bile IgM aglütinasyonunu ve kompleman aracılı masif intravasküler hemolizi/akrosiyanozu başlatır.',
    },
    {
      parameter: 'Renal Perfüzyon, Diürez & Potasyum (Pigment Nefropatisi Koruması)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · Bazal Diürez ≥ 0,5–1,0 (Akut Hemolizde ≥ 1,5–2,0 mL/kg/sa!) · K⁺ 3,5–5,0',
      rationale:
        'Serbest plazma hemoglobini asidik/yoğun idrarda tübülleri tıkayıp ABH yapar; eritrosit yıkımı ani hiperkalemik aritmi tetikler.',
    },
    {
      parameter: 'Oksijen Sunumu & Hemodinamik Stres (G6PD / AİHA)',
      direction: 'stable',
      target: 'SpO₂ ≥ %96 · Normokapni/pH 7,35–7,45 · Etkili Analjezi (Stres & Asidoz ✕!)',
      rationale:
        'Asidoz, hipoksi, enfeksiyon ve yoğun cerrahi stres G6PD’de oksidatif hemolizi, AİHA’da kompleman aktivasyonunu hızlandırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'G6PD Eksikliğinde METİLEN MAVİSİ (Cerrahi Boyama & MetHb!), Prilokain (EMLA), Benzokain, Sulfonamidler, Nitrofurantoin, Dapson & Rasburikaz',
        detail:
          'NADPH eksikliğinde Metilen Mavisi methemoglobini indirgeyemez ve ağır hemoliz tetikler; Prilokain/Benzokain o-toluidin aracılığıyla hem MetHb hem hemoliz yapar.',
        alternative: 'Cerrahi boyamada ICG; MetHb’de yüksek doz IV Askorbik Asit; lokal anestezikte Lidokain, Bupivakain veya Ropivakain; antibiyotikte Sefazolin/β-laktam.',
      },
      {
        agent: 'Soğuk Aglütinin Hastalığında (CAD) Soğuk IV Sıvı/Kan, Soğuk Ameliyathane/Yıkama ve Hipotermik KPB / Soğuk Kardiyopleji',
        detail:
          'Termal amplitüdün altına düşülmesi masif intravasküler aglütinasyon, koroner/renal mikrotromboz ve fulminan hemolize yol açar.',
        alternative: 'OR ≥ 24–26 °C, 37–39 °C sıvı/kan ısıtıcı, sıcak yıkama ve kalp cerrahisinde plazmaferez + normotermik KPB + sıcak kan kardiyoplejisi.',
      },
      {
        agent: 'G6PD’de Yüksek Doz Aspirin / Yüksek Doz Nitroprussid & CAD/Sıcak AİHA’da Gereksiz TDP / Kompleman Yükü',
        detail:
          'Yüksek doz salisilat/nitrat G6PD’de oksidatif stres artırır; plazma ürünleri (TDP) taze C3/C5 kompleman sağlayarak CAD/AİHA hemolizini alevlendirebilir.',
        alternative: 'Analjezide Parasetamol (terapötik doz!) + rejyonal/opioid; koagülopatide mümkünse spesifik faktör konsantreleri (Fibrinojen/PCC) + hematoloji danışımı.',
      },
    ],
    caution: [
      {
        agent: 'Sıcak AİHA’da Acil Kan Transfüzyonu (“En Az Uyumsuz” ES) & Kronik Steroidlerde NSAİİ’ler',
        detail:
          'Gizli alloantikorlar şiddetli hemolitik reaksiyon yapabilir; kronik prednizolon + NSAİİ GİS kanaması ve ABH riskini artırır.',
        alternative: 'Mümkünse otoabsorpsiyon/genotiplendirme ile alloantikor dışla, ilk 15 dk yavaş infüzyonla yakın izle; NSAİİ yerine Parasetamol/rejyonal blok seç.',
      },
      {
        agent: 'G6PD’de Siprofloksasin / Kloramfenikol / Yüksek Doz Vitamin K & Sferositozda Aplastik Kriz (Parvovirüs B19)',
        detail:
          'Kinolonlar ve sentetik Vitamin K türevleri hassas G6PD varyantlarında (Akdeniz!) hemoliz bildirimi taşır; retikülositopenili sferositoz hızla derin anemiye girer.',
        alternative: 'G6PD’de β-laktam/Sefazolin seç; sferositozda pre-op Hb yanında mutlaka retikülosit sayısını kontrol et!',
      },
    ],
    preferred: [
      {
        agent: 'G6PD-Güvenli Anestezikler (Propofol · Sevofluran · Midazolam · Fentanil · Remifentanil · Roküronyum · Bupivakain · Lidokain · Sefazolin)',
        detail:
          'Oksidatif eritrosit stresi oluşturmazlar; güçlü analjezi ve stres kontrolüyle cerrahi kaynaklı G6PD hemolizini önlerler.',
      },
      {
        agent: 'Aktif Isı Yönetimi (CAD ≥ 37 °C) + Erken Post-Op LMWH (Enoksaparin) + Stres Doz Hidrokortizon (Steroidli AİHA)',
        detail:
          'Alt tiplere özgü başlıca perioperatif ölüm nedenlerini (aglütinasyon krizi, PE/portal tromboz ve adrenal kriz) doğrudan engeller.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon — Sıcak AİHA) & İmmünsüpresanlar (Rituksimab / Azatioprin / Mikofenolat)',
        action: 'continue',
        actionLabel: 'Steroidi Asla Aniden Kesme — Majör Cerrahide Stres Doz IV Hidrokortizon Ekle!',
        timing: 'Sabah steroid dozu alınır; ≥ 5–10 mg/gün > 3 hafta prednizolon öyküsünde indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa',
        rationale:
          'Ani steroid kesilmesi hem refrakter adrenal krizi hem de rebound otoimmün hemolitik krizi eş zamanlı tetikler.',
      },
      {
        drugClass: 'CAD Kompleman İnhibitörleri (Sutimlimab — Anti-C1s) & Folik Asit Desteği',
        action: 'continue',
        actionLabel: 'Kesintisiz Sürdür (Sutimlimab Alanlarda Kapsüllü Bakteri Aşı/Enfeksiyon Uyanıklığı!)',
        timing: 'Planlı Sutimlimab infüzyonunu cerrahi öncesi aksatma; kronik hemolizde Folik Asit desteğine devam et',
        rationale:
          'C1s blokajı CAD’de kompleman aracılı hemolizi baskılar; folat kronik kemik iliği kompansasyonunu sürdürür.',
      },
      {
        drugClass: 'Kronik Antikoagülanlar (Geçmiş AİHA/Splenektomi Trombozu) & Post-Splenektomi Penisilin Profilaksisi',
        action: 'individualize',
        actionLabel: 'VTE Riski Çok Yüksek — Köprüleme/Erken Post-Op LMWH Planla · Profilaktik Antibiyotiği Aksatma',
        timing: 'Hemostaz sağlanır sağlanmaz (6–12 sa) LMWH başlat; splenektomi sonrası OPSI profilaksisini sürdür',
        rationale:
          'Hemolitik anemiler ve splenektomi sonrası reaktif trombositoz, cerrahi hastalarında en yüksek VTE/portal tromboz gruplarındandır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Kontrolsüz Hemolitik Kriz (Hızla Düşen Hb, Belirgin Hemoglobinüri, LDH > 2–3×, Yeni ABH/Hiperkalemi), Aplastik Kriz (Retikülositopenili Sferositoz) veya KPB Planlanan Yüksek Titreli CAD’de Plazmaferez/Sıcak KPB Hazırlığı Tamamlanmamışsa',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Hematoloji Optimizasyonu (Steroid/IVIG/Plazmaferez/Enfeksiyon Tedavisi) Sağla',
      detail:
        'Aktif hemoliz zemininde cerrahi stres ve anestezi pigment nefropatisi, DIC, hiperkalemi ve fatal trombozu hızlandırır.',
    },
    {
      condition: 'Stabil/Kompanse G6PD, CAD (≥ 37 °C Isıtma ve Gerekirse Sıcak KPB Hazır), Sıcak AİHA (Alloantikor Dışlanmış / En Az Uyumsuz Kan Hazır) veya Sferositoz (Aşı + VTE Planı Tamam)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Alt Tipe Özgü Koruma Protokolü & İdrar/K⁺/Hb İzlemiyle)',
      detail:
        'Oksidan/soğuk tetikleyiciler elimine edildiğinde ve kan bankası koordinasyonu kurulduğunda cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hemolitik anemi alt tipi (G6PD varyantı, CAD termal amplitüdü, sıcak AİHA IgG/steroid dozu, sferositoz), geçmiş hemolitik kriz tetikleyicileri, önceki transfüzyon reaksiyonları/alloantikorlar, splenektomi ve kapsüllü bakteri aşıları (pnömokok, meningokok, Hib), akrosiyanoz/Raynaud, safra taşı ve geçirilmiş DVT/PE öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + retikülosit sayısı (aplastik kriz!), LDH, haptoglobin, total/direkt bilirubin, periferik yayma (sferosit/Heinz/aglütinasyon!), DAT (Direkt Coombs), kreatinin/K⁺, koagülasyon/fibrinojen; CAD’de soğuk aglütinin titresi & termal amplitüd; sıcak AİHA’da günler öncesinden kan bankası otoabsorpsiyon + genişletilmiş fenotip/genotip çalışması!',
      ],
      optimizationAndConsults: [
        'Hematoloji + Kan Bankası koordinasyonu şarttır: G6PD için ameliyathane/cerrahi ekibe yazılı yasaklı ilaç ve Metilen Mavisi uyarısı; yüksek titreli CAD + KPB için pre-op plazmaferez ve perfüzyonistle sıcak kardiyopleji planı; sıcak AİHA’da aktif hemolizin steroid/IVIG ile baskılanması ve “en az uyumsuz” kan rezervasyonu; elektif splenektomide aşıların ≥ 2 hafta önce tamamlanması.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Alt Tipe Özgü Güvenli Teknik: G6PD’de oksidan olmayan genel anestezi veya Lidokain/Bupivakain/Ropivakain ile rejyonal bloklar güvenlidir (Prilokain/Benzokain ✕!). CAD’de rejyonal blok sempatik vazodilatasyonla periferik ısı kaybını artırabileceğinden aktif ısıtma (≥ 37 °C!) iki kat titizlikle uygulanır; sıcak AİHA/splenektomi hastasında antikoagülasyon zamanlaması kontrol edilir.',
      ],
      monitoringAndAccess: [
        'Foley İdrar Sondası (Hemoglobinüri = Koyu Kırmızı/Kahverengi İdrar Erken Göstergesi!), Çekirdek + Periferik Isı Probu (CAD’de özofageal/nazofaringeal + cilt ≥ 37 °C!), 5-Derivasyon EKG (Hiperkalemi sivri T!) ve majör cerrahi/aktif hemolizde İnvaziv Arteriyel Hat (seri Hb, K⁺, AKG, laktat, MetHb ko-oksimetri!).',
      ],
      airwayManagement: [
        'Standart Atravmatik Hava Yolu (G6PD’de Benzokain/Prilokain Topikal Sprey ✕!): Uyanık veya topikal anestezili entübasyon gerekirse Benzokain ve Prilokain yerine yalnızca Lidokain kullanılır; CAD’de solunum gazları ısıtılıp nemlendirilir.',
      ],
      inductionAndMaintenance: [
        'Tetikleyici Eliminasyonu & Stres Kontrolü: G6PD’de cerrahi zaman aşımında Metilen Mavisi kullanılmayacağı teyit edilir; ağrı, hipoksi, asidoz ve enfeksiyon önlenir. Steroid alan sıcak AİHA hastasında indüksiyonda stres doz IV Hidrokortizon verilir. CAD’de tüm kan/sıvı ısıtıcıdan (37–39 °C) geçirilir; KPB gerekiyorsa normotermik KPB + sıcak kan kardiyoplejisi uygulanır.',
      ],
      ventilationFluidPosition: [
        'Isı Koruyucu Ortam (CAD ≥ 24–26 °C OR) · Dengeli Hidrasyon (Diürez ≥ 1 mL/kg/sa) · Akral İzolasyon: CAD’de el, ayak, baş ve kulaklar pamuklu/termal örtülerle sarılır; soğuk cerrahi yıkama ve soğuk dezenfektan kullanılmaz. Akut hemoliz şüphesinde renal tübülleri korumak için izotonik dengeli sıvıyla hızlı diürez sağlanır.',
      ],
      emergenceAndExtubation: [
        'Normotermik, Titremesiz ve Normoksik Ekstübasyon: CAD hastası derlenme odasına (PACU) sıcak battaniye ve aktif ısıtıcıyla nakledilir — PACU soğuğu sıklıkla post-op CAD krizini tetikler! Ekstübasyon öncesi idrar rengi, Hb ve K⁺ kontrol edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Gecikmiş Hemoliz İzlemi (24–72 sa!): G6PD hemolizi oksidatif stres veya enfeksiyon sonrası 24–72 saatte pik yapabilir! Post-op 1–3. günlerde günlük Hb, retikülosit, LDH, haptoglobin, bilirubin, K⁺, kreatinin ve idrar rengi izlenir; CAD’de normotermi ≥ 37 °C servis/HDU’da sürdürülür.',
      ],
      analgesiaStrategy: [
        'Oksidan ve NSAİİ İçermeyen Multimodal Analjezi: G6PD’de terapötik doz Parasetamol, Fentanil/Morfin/Hidromorfon ve Bupivakain/Ropivakain blokları güvenlidir (yüksek doz Aspirin ve Prilokain ✕!). Steroidli AİHA’da GİS/renal koruma için NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Zorunlu VTE Profilaksisi (LMWH) & Post-Splenektomi OPSI / Portal Ven Trombozu Taraması: AİHA ve splenektomi sonrası hastalarda kanama kontrolü sonrası erken LMWH + pnömatik kompresyon başlatılır; splenektomili sferositozda post-op açıklanamayan karın ağrısı/ateşte derhal portal/splenik ven trombozu (Doppler/BT) ve fulminan OPSI sepsisi dışlanır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hemolytic-anemia-anesthesia-pearls',
      title: 'Hemolitik Anemi Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'G6PD · CAD · Sıcak AİHA · Sferositoz',
      tone: 'indigo',
      items: [
        '1. G6PD’de Cerrahın “Biraz Metilen Mavisi Vereyim” Anı: Üroloji (üreter orifisi), genel cerrahi (fistül/sentinel lenf nodu) veya jinekolojide cerrahlar rutin olarak Metilen Mavisi enjekte eder — G6PD hastasında bu enjeksiyon ciddi akut hemoliz tetikler! Time-out’ta bunu proaktif yasakla ve alternatif olarak İndosiyanin Yeşili (ICG) öner.',
        '2. “İdrar Çubuğunda Kan +++, Mikroskopide Eritrosit Yok” = Hemoglobinüri!: İntraoperatif aniden koyulaşan idrarda hematüri ile intravasküler hemolizi ayırmanın en hızlı yolu santrifüj/mikroskopidir: kırmızı üst faz (plazma/idrar pembe-kırmızı) ve eritrosit yokluğu serbest hemoglobinüridir — hemen hemoliz kriz protokolünü başlat!',
        '3. CAD’de Pulse Oksimetre ve Kan Örnekleri Bile Soğuktan Bozulur: Soğuk parmaklarda aglütinasyon ve akrosiyanoz SpO₂ sinyalini düşürüp sahte desatürasyon gösterebilir (ısıtılmış alın/kulak sensörü kullan!); ayrıca soğuk tüpte bekleyen kan örneğinde in vitro aglütinasyon yapay olarak çok yüksek MCV (> 110–130 fL) ve düşük RBC/Hct verir — kan örneklerini 37 °C’de sıcak taşı!',
        '4. Sıcak AİHA’da “Uyumlu Kan Yok” Nedeniyle Transfüzyonu Geciktirme: Sıcak IgG otoantikorları tüm donör üniteleriyle reaksiyon verdiğinden kan bankası her zaman “uyumsuz” raporu döner — ancak otoantikorlar donör eritrositlerini hastanın kendi eritrositlerinden daha hızlı yıkmaz; gizli alloantikorlar dışlandığı sürece hayati anemide “en az uyumsuz” (least incompatible) ES vermek hayat kurtarır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut İntraoperatif Hemolitik Kriz / Hemoglobinürik ABH / Hiperkalemi veya CAD Aglütinasyon Krizi',
    subtitle: 'Tetikleyiciyi Derhal Kes · Agresif Diürez (≥ 1–2 mL/kg/sa) · Hiperkalemi & DIC Kontrolü · G6PD’de Metilen Mavisi ✕ · CAD’de 37–39 °C!',
    triggers: [
      'G6PD hastasında oksidan ilaç/Metilen Mavisi/Prilokain veya enfeksiyon sonrası akut intravasküler hemoliz ve/veya methemoglobinemi',
      'CAD hastasında hipotermi/soğuk sıvı/soğuk KPB nedeniyle masif aglütinasyon krizi ya da sıcak AİHA’da transfüzyon/cerrahi sonrası fulminan hemoliz',
    ],
    recognition: [
      'İNTRAOPERATİF HEMOLİZ TRİADI: Foley’de ani çay/kola rengi idrar (hemoglobinüri!), açıklanamayan hipotansiyon/taşikardi ve seri Hb’de hızlı düşüş + yükselen K⁺ (EKG’de sivri T / geniş QRS!) + mikrovasküler kanama (DIC).',
      'G6PD MetHb: %100 O₂’ye dirençli SpO₂ ~%85, çikolata rengi arter kanı ve ko-oksimetride yüksek MetHb; CAD’de ani dijital morarma/akrosiyanoz ve KPB’de oksijenatör basıncı artışı!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ ANINDA DURDUR: Şüpheli kan transfüzyonunu veya oksidan ilacı derhal kes (seti değiştir, kan bankasına bildir!); CAD’de ameliyathaneyi ≥ 26 °C yapıp tüm sıvı/kanları ve hastayı 37–39 °C aktif ısıtmaya al (KPB’de hemen normotermi + sıcak kan kardiyoplejisine dön!).',
      '2. BÖBREK KORUMASI (PİGMENT NEFROPATİSİ ✕!): Agresif izotonik dengeli kristaloid (%0,9 NaCl / dengeli solüsyon) ile idrar çıkışını ≥ 1,5–2,0 mL/kg/sa üzerinde tut (OAB ≥ 70 mmHg; gerekirse düşük doz Furosemid yalnızca normovolemi sağlandıktan sonra; ağır asidüri/hemoglobinüride idrar pH > 6,5–7,0 için IV Sodyum Bikarbonat değerlendir!).',
      '3. HİPERKALEMİ, MetHb & KOAGÜLOPATİ YÖNETİMİ: Hiperkalemi (K⁺ > 5,5 veya EKG değişikliği) varsa hemen IV Kalsiyum Klorür/Glukonat + İnsülin/Dekstroz uygula! G6PD’de MetHb geliştiyse ASLA Metilen Mavisi verme → yüksek doz IV Askorbik Asit (veya kritik düzeyde eksçeynj transfüzyon!). DIC gelişirse ROTEM/TEG ile Fibrinojen/trombosit/destek (CAD/AİHA’da gereksiz kompleman/TDP’den kaçın!).',
      '4. HEMATOLOJİK KURTARMA & LABORATUVAR: Acil tam kan, retikülosit, LDH, haptoglobin, bilirubin, Direkt Coombs, serbest Hb, fibrinojen/D-dimer, K⁺ ve kreatinin gönder; sıcak AİHA krizinde yüksek doz IV Metilprednizolon ± IVIG ve hayati anemide “en az uyumsuz” (CAD’de 37 °C ısıtılmış!) ES verip hastayı YBÜ’ye devret.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Hemolitik anemi alt tipi (G6PD / CAD / Sıcak AİHA / Herediter Sferositoz) ve bazal Hb + retikülosit + LDH + haptoglobin netleştirildi',
    'G6PD için Metilen Mavisi (cerrahi boyama dahil!), Prilokain, Benzokain ve oksidan ilaç yasağı cerrahi ekiple time-out’ta teyit edildi',
    'CAD için ≥ 37,0 °C tam ısı zinciri (OR ≥ 24–26 °C, 37–39 °C sıvı/kan ısıtıcı, PACU ısıtma) ve KPB varsa plazmaferez + sıcak kardiyopleji planlandı',
    'Sıcak AİHA’da kan bankasıyla alloantikor dışlaması / “en az uyumsuz” ES rezervasyonu ve kronik steroid için stres doz IV Hidrokortizon hazırlandı',
    'Foley idrar rengi (hemoglobinüri!) + seri K⁺/Hb izlemi, splenektomi aşı/OPSI koruması ve erken post-op LMWH VTE profilaksisi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Ağır Hemolitik Anemi / DIC & Hemostaz Yönetimi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Transfüzyon Eşikleri & Kan Koruma)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Orak Hücreli Anemi — SCD (Kronik Hemolitik Anemi · Hiperhemoliz & Alloimmünizasyon)',
      href: '#arac=comorbidities&sub=sickle-cell-disease',
      badge: 'Hematoloji',
    },
    {
      label: 'Talasemiler (HbH Oksidan Yasağı · Post-Splenektomi OPSI & Tromboz Karşılaştırması)',
      href: '#arac=comorbidities&sub=thalassemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Paroksismal Noktürnal Hemoglobinüri — PNH (Kompleman Aracılı İntravasküler Hemoliz & Budd-Chiari)',
      href: '#arac=comorbidities&sub=paroxysmal-nocturnal-hemoglobinuria',
      badge: 'Hematoloji',
    },
    {
      label: 'Methemoglobinemi (G6PD’de Metilen Mavisi KESİN ✕ · SpO₂ %85 & IV Askorbik Asit)',
      href: '#arac=comorbidities&sub=methemoglobinemia',
      badge: 'Hematoloji',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Hemoglobinürik Pigment Nefropatisi & Agresif Diürez)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalemi (Akut İntravasküler Hemolizde K⁺ Salımı & Acil Membran Stabilizasyonu)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (Sıcak AİHA Kronik Yüksek Doz Steroid & HPA Stres Dozu)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Kolelitiyazis & Safra Yolu Cerrahisi (Herediter Sferositoz Pigment Taşı & Kombine Cerrahi)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (AİHA & Post-Splenektomi Yüksek Tromboz Riski)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Yatak Başı AKG & Ko-Oksimetri (G6PD MetHb Taraması · Asit-Baz · K⁺ & Laktat)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Hidrokortizon Protokolü (Steroid Bağımlı Sıcak AİHA Perioperatif Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (AİHA & Post-Splenektomi Zorunlu VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Seftriakson Protokolü (Post-Splenektomi Sferositoz / AİHA OPSI Ampirik Tedavisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jäger U, Barcellini W, Broome CM, et al. Diagnosis and treatment of autoimmune hemolytic anemia in adults: Recommendations from the First International Consensus Meeting. Blood Rev. 2020;41:100648 & Berentsen S, Barcellini W. Autoimmune Hemolytic Anemias. N Engl J Med. 2021;385(15):1407–1419.',
      type: 'guideline',
      note: 'Sıcak AİHA’da “en az uyumsuz” (least incompatible) ES transfüzyonu, steroid/VTE yönetimi ve Soğuk Aglütinin Hastalığında (CAD) normotermi, plazmaferez ve Sutimlimab ilkeleri.',
    },
    {
      citation:
        'Elyassi AR, Rowshan HH. Perioperative Management of the Glucose-6-Phosphate Dehydrogenase Deficient Patient: A Review of Literature. Anesth Prog. 2009;56(3):86–91 & Luzzatto L, Ally M, Notaro R. Glucose-6-phosphate dehydrogenase deficiency. Blood. 2020;136(11):1225–1240.',
      type: 'textbook',
      note: 'G6PD eksikliğinde Metilen Mavisi, Prilokain/Benzokain, Sulfonamid ve Rasburikaz kontrendikasyonları, güvenli anestezikler ve 24–72 saatlik gecikmiş hemoliz izlemi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Hemolytic Anemias, Cold Agglutinins on CPB & Hereditary Spherocytosis.',
      type: 'textbook',
      note: 'Soğuk aglütinin hastalığında sıcak KPB/sıcak kan kardiyoplejisi, herediter sferositozda splenektomi/kolesistektomi ve akut intraoperatif hemoglobinürik kriz protokolü.',
    },
  ],
};
