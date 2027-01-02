import { ComorbidityDefinition } from '../../types/comorbidities';

export const hemolyticUremicSyndrome: ComorbidityDefinition = {
  id: 'hemolytic-uremic-syndrome',
  name: 'Hemolitik Üremik Sendrom — STEC-HÜS & Kompleman Aracılı Atipik HÜS (ORPHA:2134 · Oligürik ABH / ↑K⁺ / CRRT · Malign HT & PRES · Ekulizumab Meningokok Sepsisi & STEC’te Antibiyotik ✕)',
  englishName: 'Hemolytic Uremic Syndrome — STEC-HUS & Atypical Complement-Mediated HUS (ORPHA:2134)',
  shortCode: 'HÜS / aHÜS',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['renal_elektrolit', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:2134',
  aliases: [
    'HUS',
    'aHUS',
    'HÜS',
    'aHÜS',
    'Hemolytic Uremic Syndrome',
    'Hemolitik Üremik Sendrom',
    'Atipik HÜS',
    'STEC-HUS',
    'Shiga Toksin',
    'Kompleman Aracılı TMA',
    'Ekulizumab',
    'Ravulizumab',
    'PRES',
    'ORPHA:2134',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:2134) · Triad: Şistositli Hemoliz + Trombositopeni + AĞIR OLİGÜRİK ABH (↑K⁺ · Asidoz · Akciğer Ödemi · CRRT)!',
      tone: 'rose',
    },
    {
      label: 'STEC-HÜS (Çocuk / Kanlı İshal): ANTİBİYOTİK & ANTİMOTİLİTE ✕! · Atipik aHÜS: İlk 24 sa ACİL EKULİZUMAB / RAVULİZUMAB (TPE Yetersiz!)',
      tone: 'amber',
    },
    {
      label: 'aHÜS’te C5 Blokajı = 1.000–2.000× MENİNGOKOK SEPSİSİ (İlacı Kesme · Ateşte Anında IV Seftriakson!) · Malign HT / PRES Koruması!',
      tone: 'indigo',
    },
    {
      label: 'Süksinilkolin (↑K⁺!) · NSAİİ · Rutin Trombosit Transfüzyonu & Nöraksiyel Blok KESİN ✕! · Gebelik / Postpartum aHÜS Alarmı!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'KDIGO Controversies Conference on aHUS (Kidney Int) · International aHUS Consensus · Orphanet (ORPHA:2134) · Stoelting 8th Ed.',
  summary:
    'Shiga toksin üreten E. coli (STEC-HÜS) veya alternatif kompleman yolunun genetik/otoimmün disregülasyonu (Kompleman aracılı Atipik HÜS — aHÜS, ORPHA:2134) ile gelişen Hemolitik Üremik Sendrom; mikroanjiyopatik hemoliz, trombositopeni ve böbrek ağırlıklı ağır oligürik ABH, hiperkalemi, malign hipertansiyon ve PRES ile seyreder. Anestezi yönetimi; STEC-HÜS’te antibiyotik/antimotilite yasağına, aHÜS’te kesintisiz C5 blokajı (Ekulizumab/Ravulizumab) ve meningokok sepsisi alarmına, ağır hiperkalemi/volüm yükü/CRRT hazırlığına, Süksinilkolin/NSAİİ/trombosit/nöraksiyel yasağına ve malign HT/PRES kontrolüne dayanır.',
  redFlagBanner: {
    title: 'Hemolitik Üremik Sendromda (STEC-HÜS & aHÜS — ORPHA:2134) 5 Kritik Anestezi Kuralı',
    message:
      '1) STEC-HÜS vs Kompleman Aracılı aHÜS Ayrımı (Tedavileri Tamamen Farklıdır!): Pediatrik kanlı ishal sonrası gelişen STEC-HÜS’te (E. coli O157:H7) ANTİBİYOTİK ve ANTİMOTİLİTE İLAÇLARI KESİN ✕ (bakteri lizisiyle Shiga toksin salımını patlatıp HÜS’ü ağırlaştırır!) — tedavi agresif renal/sıvı desteği ve CRRT/diyalizdir! Kompleman aracılı Atipik HÜS’te (aHÜS — ORPHA:2134; erişkin, postpartum veya enfeksiyon/cerrahi tetikli!) ise TPE çoğu kez yetersizdir → 1. basamak ilk 24 saat içinde ACİL C5 İNHİBİTÖRÜ (Ekulizumab veya Ravulizumab)! 2) Ağır Oligürik ABH, Hiperkalemi (Süksinilkolin ✕!), Asidoz & Akciğer Ödemi: TTP’nin aksine HÜS’te renal mikrotromboz baskındır — şiddetli hiperkalemi (K⁺ > 5,5–6,0 → Süksinilkolin KESİN ✕!), metabolik asidoz, üremik trombosit disfonksiyonu ve volüm yükü/akciğer ödemi sıktır! Majör/acil cerrahi öncesi K⁺ ve sıvı yükü gerekiyorsa acil hemodiyaliz / CRRT ile optimize edilir; nefrotoksikler (NSAİİ, aminoglikozid, kontrast) KESİN ✕! 3) Malign Hipertansiyon & PRES (Posterior Reversible Ensefalopati — Nöbet / Körlük / İKK!): Renal mikrovasküler iskemi renin-anjiyotensin sistemini fırlatarak şiddetli dirençli hipertansiyon ve PRES (baş ağrısı, görme kaybı, nöbet, koma!) yapar! Laringoskopi ve ekstübasyonda tansiyon piklerini IV Nikardipin / Labetalol / Esmolol ile sıkı kontrol et (ancak ani > %25 düşüşle serebral iskemi yaratma!)! 4) Ekulizumab / Ravulizumab Alan aHÜS Hastasında İlacı Kesme & 1.000× Meningokok Sepsisi Alarmı: C5 inhibitörleri perioperatif dönemde ASLA kesilmez (cerrahi stres ve enfeksiyon aHÜS relapsını anında tetikler — elektif cerrahi son dozun hemen ertesine planlanır!). Terminal C5 blokajı Neisseria meningitidis sepsisi riskini 1.000–2.000 kat artırır → MenACWY + MenB aşıları/profilaksi teyit edilir ve post-op en hafif ateş/hipotansiyonda dakika kaybetmeden IV Seftriakson başlanır! 5) Trombosit Transfüzyonundan Kaçın & Nöraksiyel Blok Yasağı (+ Postpartum aHÜS!): HÜS de bir TMA olduğundan profilaktik trombosit transfüzyonu renal/serebral mikrotrombozu ağırlaştırabilir — yalnızca hayatı tehdit eden aktif kanamada veya zorunlu majör cerrahi sınırında (< 30–50 bin) hematolojiyle verilir (US-rehberli diyaliz kateteri çoğunlukla trombositsiz açılır!). Trombositopeni + üremik disfonksiyon nedeniyle nöraksiyel blok KESİN ✕! Doğumdan 48–72 saat sonra böbrek yetmezliği derinleşerek düzelmeyen HELLP vakasında mutlaka POSTPARTUM aHÜS düşün!',
  },
  cockpitHighlights: [
    {
      label: 'STEC-HÜS vs aHÜS',
      value: 'STEC Ab ✕ · aHÜS Ekulizumab!',
      detail: 'STEC’te antibiyotik Shiga toksini patlatır (✕!) · aHÜS’te ilk 24 sa Ekulizumab/Ravulizumab (asla kesme, tepe günde cerrahi)!',
      tone: 'rose',
    },
    {
      label: 'Ağır ABH · ↑K⁺ & CRRT',
      value: 'Süksinilkolin & NSAİİ ✕!',
      detail: 'Oligürik ABH, hiperkalemi, asidoz ve akciğer ödemi! Cerrahi öncesi K⁺/volüm için diyaliz/CRRT; renal doz ayarı şart!',
      tone: 'amber',
    },
    {
      label: 'Malign HT & PRES',
      value: 'Nikardipin · Nöbet / İKK!',
      detail: 'Renin aracılı malign HT → PRES (nöbet/görme kaybı/İKK)! Laringoskopi/ekstübasyon piklerini Nikardipin/Esmolol ile bastır!',
      tone: 'indigo',
    },
    {
      label: 'Meningokok & Hemostaz',
      value: '1.000× Sepsis · Plt / Blok ✕',
      detail: 'C5 blokajında ateşte anında IV Seftriakson! Rutin trombosit transfüzyonu ve nöraksiyel blok (üremi + ↓Plt) kesin ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'STEC-HÜS (Tipik HÜS — %90 Pediatrik): Shiga toksin üreten E. coli (en sık O157:H7) kanlı ishalden 5–10 gün sonra glomerüler endotel hücrelerindeki Gb3 reseptörlerine bağlanıp protein sentezini durdurur → endotel şişmesi, renal mikrotromboz, şistositli hemoliz, trombositopeni ve akut böbrek yetmezliği oluşur. Antibiyotikler bakteriyi parçalayıp Shiga toksin salımını artırdığı için HÜS riskini ve şiddetini katlar!',
    'Kompleman Aracılı Atipik HÜS (aHÜS — ORPHA:2134): Faktör H (CFH), Faktör I, MCP, C3, Faktör B mutasyonları veya anti-CFH otoantikorları alternatif kompleman yolunu frenleyemez → enfeksiyon, gebelik/postpartum dönem, travma veya CERRAHİ STRES tetiğiyle endotel üzerinde C5b-9 (MAC) saldırısı ve yaygın renal/sistemik TMA başlar. TTP’den temel farkı ADAMTS13 aktivitesinin > %10 olması ve böbrek hasarının (kreatinin >> 2 mg/dL, anüri/diyaliz!) baskın olmasıdır.',
    'Ekstra-Renal Ağır Tutulumlar (Malign HT · PRES · Kardiyomiyopati · Pankreatit/Kolit): Renin hipersekresyonu ve volüm yüklenmesi şiddetli malign hipertansiyon, kalp yetmezliği/akciğer ödemi ve PRES (vazojenik serebral ödem → nöbet, kortikal körlük, koma!) yaratır; STEC-HÜS’te ayrıca hemorajik/iskemik kolit (perforasyon / acil laparotomi!) ve pankreatit/diyabet gelişebilir.',
    'C5 İnhibitörleri (Ekulizumab / Ravulizumab) & Böbrek Nakli: Ekulizumab/Ravulizumab C5’i bloke edip MAC oluşumunu durdurarak aHÜS’te böbrek fonksiyonlarını ve sağkalımı devrim niteliğinde iyileştirmiştir — ancak terminal kompleman eksikliği nedeniyle meningokok sepsisi riski ömür boyu 1.000–2.000 kat yüksektir!',
  ],
  severityClassification: {
    title: 'HÜS / aHÜS Alt Tipi ve Organ Tutulumuna Göre Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Tip 1 — Akut Pediatrik STEC-HÜS (Diyaliz Kateteri · Kolit Perforasyonu / İnvajinasyon Acili)',
        criteria:
          'Oligüri/anüri, ↑K⁺, asidoz, anemi (Hb 5–7), trombositopeni, malign HT veya iskemik kolit.',
        anestheticImplication:
          'ANTİBİYOTİK ✕ (cerrahi perforasyon/sepsis zorunluluğu hariç!) · Süksinilkolin ✕ · Diyaliz/CRRT ile K⁺/volüm düzelt · Trombositsiz US kateter!',
      },
      {
        stage: 'Tip 2 — Akut Kompleman Aracılı aHÜS (ORPHA:2134 · Postpartum / Cerrahi / Enfeksiyon Tetikli)',
        criteria:
          'ADAMTS13 > %10, ağır ABH, şistositli hemoliz, malign HT/PRES; TPE’ye yanıtsız TMA.',
        anestheticImplication:
          'ELEKTİFİ ERTELE! İlk 24 sa ACİL EKULİZUMAB / RAVULİZUMAB (+ MenACWY/MenB aşısı + ilk 2 hf profilaktik antibiyotik!) + CRRT + Nikardipin!',
      },
      {
        stage: 'Tip 3 — Ekulizumab / Ravulizumab Altında Stabil Remisyondaki aHÜS (Elektif Cerrahi veya Böbrek Nakli!)',
        criteria:
          'Normal LDH/Plt, stabil böbrek/greft fonksiyonu, C5 inhibitörü düzenli ve aşılar güncel.',
        anestheticImplication:
          'C5 İNHİBİTÖRÜNÜ KESME — cerrahiyi son dozun hemen ertesine planla! Asidoz/hipoksi/hipotermi ✕ · Ateşte anında IV Seftriakson (meningokok)!',
      },
      {
        stage: 'Tip 4 — Ağır Ekstra-Renal HÜS (PRES / Nöbet · Üremik Kardiyomiyopati · Akciğer Ödemi)',
        criteria:
          'Serebral ödem/status epileptikus, düşük EF veya mekanik ventilasyon gerektiren pulmoner ödem.',
        anestheticImplication:
          'YBÜ + CRRT + İNVAZİV ARTERİYEL HAT! Kademeli TA kontrolü (Nikardipin/Labetalol), antiepileptik + normokapni + kardiyostabil anestezi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'STEC-HÜS’te Gereksiz Antibiyotik / Antimotiliteyi Yasakla; aHÜS’te Ekulizumab / Ravulizumab’ı Kesmeden Tepe Günde Ameliyat Et',
      content:
        'Kanlı ishal ilişkili STEC-HÜS’te antibiyotikler Shiga toksin salımını artırdığından cerrahi perforasyon/bakteriyemi olmadıkça antibiyotik ve antimotilite verilmez. Kompleman aracılı aHÜS’te ise C5 inhibitörleri (Ekulizumab/Ravulizumab) asla kesilmez, elektif cerrahi son dozun hemen ertesine planlanır ve meningokok sepsisine karşı en hafif ateşte derhal IV Seftriakson başlanır!',
    },
    {
      number: 2,
      title: 'Ağır ABH, Hiperkalemi ve Volüm Yükünü Pre-Op Diyaliz/CRRT ile Düzelt — Süksinilkolin ve Nefrotoksikleri Kesin Yasakla',
      content:
        'Oligürik/anürik HÜS hastasında K⁺ > 5,0–5,5 mmol/L ve asidoz sıktır — Süksinilkolin hiperkalemik arrest riski nedeniyle KESİN KONTRENDİKEDİR (hızlı entübasyonda Roküronyum + Sugammadeks — ancak ağır SDBY’de Sugammadeks-Roküronyum kompleksinin diyalizle temizlendiğini unutma veya Sisatraküryum seç!). NSAİİ, aminoglikozid ve iyotlu kontrast kesinlikle yasaktır.',
    },
    {
      number: 3,
      title: 'Malign Hipertansiyon ve PRES’i Kademeli Kontrol Et (Ani Aşırı Hipotansiyon & Tansiyon Piki ✕!)',
      content:
        'Renin aracılı malign hipertansiyon PRES (nöbet, görme kaybı, vazojenik beyin ödemi) ve İKK’ya yol açar. İndüksiyon ve ekstübasyon stres yanıtını Remifentanil + IV Nikardipin / Labetalol / Esmolol ile yumuşak kontrol et (ilk saatlerde OAB’yi bazalin %20–25’inden fazla aniden düşürme — renal/serebral iskemi!).',
    },
    {
      number: 4,
      title: 'Rutin Trombosit Transfüzyonu ve Nöraksiyel Bloktan Kaçın; Postpartum Düzelmeyen HELLP’te aHÜS’ü Hatırla',
      content:
        'TMA zemininde gereksiz trombosit transfüzyonu renal/serebral mikrotrombozu kötüleştirir; diyaliz kateterleri US ile tercihen trombositsiz açılır. Trombositopeni + üremik trombosit disfonksiyonu nedeniyle nöraksiyel blok kesin yasaktır. Doğumdan 48–72 saat sonra ağır ABH ile düzelmeyen HELLP hastasında acil postpartum aHÜS değerlendirmesi şarttır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & PRES / Serebral Koruma',
      direction: 'stable',
      target: 'Tansiyon Piki (SKB > 160–180) ✕ · Kademeli Düşüş (≤ %20–25/ilk sa) · Nikardipin / Labetalol',
      rationale:
        'Hem kontrolsüz hipertansiyon (PRES/İKK) hem de ani aşırı hipotansiyon (renal/serebral mikrotromboz iskemisi!) organ hasarını derinleştirir.',
    },
    {
      parameter: 'Potasyum, Asit-Baz & Sıvı Dengesi (Oligürik ABH)',
      direction: 'stable',
      target: 'K⁺ < 5,0 mmol/L · pH ≥ 7,30 · Volüm Yükü / Akciğer Ödemi ✕ · Erken CRRT / Diyaliz!',
      rationale:
        'Anürik HÜS hastasında hemoliz + böbrek yetmezliği hızla fatal hiperkalemi ve pulmoner ödem yapar.',
    },
    {
      parameter: 'Kompleman Freni (aHÜS) & Hemostaz',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C · SpO₂ ≥ %96 · pH ≥ 7,35 · Rutin Trombosit Transfüzyonu ✕ · ES (Hb < 7)',
      rationale:
        'Asidoz, hipoksi ve enfeksiyon aHÜS’te kompleman aktivasyonunu alevlendirir; gereksiz trombosit mikrotrombozu artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Hiperkalemik Arrest!), NSAİİ’ler, Aminoglikozidler & İyotlu Kontrast',
        detail:
          'Oligürik ABH + intravasküler hemoliz zemininde Süksinilkolin ölümcül K⁺ artışı yapar; NSAİİ/aminoglikozid kalan nefronları yıkar.',
        alternative: 'Sisatraküryum (organ bağımsız Hofmann eliminasyonu!) veya Roküronyum; Parasetamol + kısa etkili opioidler (Fentanil/Remifentanil!).',
      },
      {
        agent: 'STEC-HÜS’te Rutin Antibiyotik & Antimotilite Ajanları (Loperamid) · aHÜS’te Ekulizumab / Ravulizumab’ın Kesilmesi',
        detail:
          'STEC’te antibiyotik bakteriyel lizisle Shiga toksin salımını katlar; aHÜS’te C5 inhibitörünün kesilmesi böbrek kaybı yapan akut TMA relapsını başlatır.',
        alternative: 'STEC’te yalnızca cerrahi perforasyon/sepsis zorunluluğunda antibiyotik; aHÜS’te kesintisiz C5 blokajı + ateşte acil IV Seftriakson.',
      },
      {
        agent: 'Profilaktik Trombosit Transfüzyonu, Nöraksiyel Blok, Morfin / Meperidin (Aktif Metabolit Birikimi!)',
        detail:
          'Trombosit mikrotrombozu ağırlaştırır; üremi + trombositopenide nöraksiyel hematom riski yüksektir; Morfin-6-glukuronid ve Normeperidin ABH’de solunum depresyonu ve nöbet yapar!',
        alternative: 'Fentanil, Remifentanil, Hidromorfon (dikkatli titre) ve genel anestezi.',
      },
    ],
    caution: [
      {
        agent: 'Ağır ABH / Anüride Sugammadeks & Yüksek Potasyumlu Dengeli Sıvılar (RL)',
        detail:
          'Sugammadeks-Roküronyum kompleksi böbrekten atıldığından anüride birikir (yüksek akımlı hemodiyalizle temizlenir); ağır hiperkalemide K⁺ içeren sıvılar yerine izotonik seçilebilir (ancak aşırı %0,9 NaCl hiperkloremik asidoz yapar!).',
        alternative: 'Anüride 1. tercih Sisatraküryum (organ bağımsız!); Sugammadeks zorunluysa post-op yüksek akımlı diyaliz + TOF izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'Renal-Bağımsız Anestezi (Propofol / Sevofluran + Remifentanil / Fentanil + Sisatraküryum) + IV Nikardipin / Esmolol',
        detail:
          'Böbrek yetmezliğinde birikmeyen farmakokinetik ve pürüzsüz malign hipertansiyon/PRES kontrolü sağlar.',
      },
      {
        agent: 'aHÜS’te Kesintisiz Ekulizumab / Ravulizumab + Ateşte Acil IV Seftriakson · Ağır ABH’de Erken CRRT',
        detail:
          'Renal mikrotrombozu, meningokok sepsisini ve hiperkalemik/volüm komplikasyonlarını proaktif önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kompleman İnhibitörleri (Ekulizumab · Ravulizumab — aHÜS) & Meningokok Profilaksisi',
        action: 'continue',
        actionLabel: 'ASLA Kesme — Elektif Cerrahiyi Son Dozun Hemen Ertesine Planla · Aşı/Antibiyotik Profilaksisini Sürdür!',
        timing: 'Böbrek nakli dahil majör cerrahide nakil öncesi/sırasında tam C5 blokajı korunur',
        rationale:
          'Cerrahi travma ve iskemi-reperfüzyon komplemanı şiddetle aktive ederek aHÜS’ü nüksettirir.',
      },
      {
        drugClass: 'Antihipertansifler (Kalsiyum Kanal Blokerleri · β-Blokerler · ACEi/ARB) & Antiepileptikler (PRES)',
        action: 'individualize',
        actionLabel: 'β-Bloker, KKB ve Antiepileptikleri Sürdür · Majör Cerrahi Sabahı ACEi/ARB’yi Hipotansiyona Göre Yönet',
        timing: 'İntraoperatif rebound hipertansiyonu önlemek için IV Nikardipin/Labetalol hazır bulundur',
        rationale:
          'Malign hipertansiyonun aniden kontrolden çıkması PRES ve İKK tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut STEC-HÜS veya Kontrolsüz aHÜS (Düzeltilmemiş Hiperkalemi K⁺ > 5,5, Akciğer Ödemi, Aktif PRES/Nöbet, Ekulizumab Başlanmamış Aktif TMA)',
      decision: 'defer',
      decisionLabel: 'Tüm Elektif Cerrahileri Kesin Ertele · Önce Diyaliz/CRRT, TA/PRES Kontrolü & aHÜS’te Ekulizumab Sağla',
      detail:
        'Aktif HÜS’te elektif cerrahi hiperkalemik arrest, İKK, pulmoner ödem ve geri dönüşsüz böbrek kaybına yol açar.',
    },
    {
      condition: 'Acil Cerrahi (Diyaliz Kateteri · STEC İskemik Kolit Perforasyonu) veya Ekulizumab/Ravulizumab Altında Stabil Remisyondaki aHÜS (K⁺ < 5,0, TA Kontrollü, Aşı Güncel)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Süksinilkolin/NSAİİ/Plt ✕ · Sisatraküryum · Nikardipin · Seftriakson Uyanıklığı)',
      detail:
        'Pre-op elektrolit/volüm kontrolü ve C5 blokajı güvencesiyle cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'HÜS alt tipi (kanlı ishal sonrası STEC-HÜS vs kompleman aracılı aHÜS vs postpartum/ilaç ilişkili TMA), idrar çıkışı ve son diyaliz/CRRT saati, malign hipertansiyon ve PRES belirtileri (baş ağrısı, görme bozukluğu, konfüzyon, nöbet!), solunum/akciğer ödemi, Ekulizumab/Ravulizumab son doz tarihi ve meningokok aşı/profilaksi durumu sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + şistositli yayma, LDH, haptoglobin, Direkt Coombs (negatif), PT/aPTT/fibrinojen, ADAMTS13 (TTP dışlamak için > %10!), kreatinin/BUN/eGFR, K⁺, HCO₃⁻/AKG, Ca²⁺/PO₄³⁻, amilaz/lipaz (STEC pankreatit!), 12-derivasyon EKG (hiperkalemi/LVH!), akciğer grafisi (volüm yükü!) ve ağır HT/dispne varsa TTE.',
      ],
      optimizationAndConsults: [
        'Nefroloji + Hematoloji ortak konsültasyonu: K⁺ > 5,0–5,5 veya akciğer ödeminde pre-op acil diyaliz/CRRT, aHÜS’te C5 inhibitörü zamanlaması, malign HT’de IV Nikardipin/Labetalol ve trombosit transfüzyonundan kaçınma kararı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Renal-Bağımsız Atravmatik Genel Anestezi (Nöraksiyel Blok KESİN ✕!): Trombositopeni ve üremik trombosit disfonksiyonu nedeniyle nöraksiyel blok uygulanmaz; Sisatraküryum + Fentanil/Remifentanil + Sevofluran/Propofol tercih edilir.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Hat (Malign HT / K⁺ / Asit-Baz / Hb Seri İzlemi — US ile Tek Giriş, Gelecekteki AV Fistül İçin Non-Dominant Kolu Koru!), 5-Derivasyon EKG (Hiperkalemi sivri T!), Foley/Anüri Takibi ve Çekirdek Isı Probu.',
      ],
      airwayManagement: [
        'Tansiyon Pikini Bastıran Atravmatik Oral VL Entübasyonu (Süksinilkolin ✕ · Kör Nazal ✕!): İndüksiyonda Remifentanil/Esmolol/Lidokainle laringoskopi hipertansiyonu (PRES/İKK!) engellenir; hızlı seri entübasyonda Süksinilkolin yerine yüksek doz Roküronyum (veya uygun şartta Sisatraküryum) seçilir.',
      ],
      inductionAndMaintenance: [
        'Kademeli TA Kontrolü + Kısıtlı Sıvı + aHÜS’te Kompleman Koruması: Anürik hastada aşırı sıvı yükünden kaçınılır (akciğer ödemi!); pH ≥ 7,35, SpO₂ ≥ %96 ve normotermi (≥ 36,5 °C) korunur; semptomatik ağır anemide (Hb < 7) lökosit-filtreli, taze/düşük K⁺’lı ES yavaşça (tercihen diyalizle eş zamanlı!) verilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni (PRES Serebral Ödem Koruması!) · Akciğer Koruyucu Ventilasyon · Non-Dominant Kol Fistül Koruması: Oligürik hastada böbrek nakli veya hemodiyaliz ihtiyacı açısından damar yolları ve tansiyon manşonu fistül/greft planına göre seçilir.',
      ],
      emergenceAndExtubation: [
        'Hipertansiyonsuz, Tam NMB Geri Dönüşlü (TOF ≥ 0,9) Ekstübasyon: Ekstübasyonda tansiyon fırlaması PRES ve İKK riski taşır; Sisatraküryumda tam TOF geri dönüşü doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / HDU Yakın K⁺, Volüm, TA, Nöroloji (PRES!) & Hemoliz İzlemi: Seri K⁺, kreatinin, LDH, trombosit, kan basıncı ve idrar çıkışı takip edilir; anürik/volüm yüklü hastada erken CRRT/hemodiyaliz sürdürülür.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & Morfin/Meperidin’siz Renal-Güvenli Analjezi: Parasetamol + titre IV Fentanil/Hidromorfon kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'aHÜS’te Meningokok Sepsisi Alarmı & Relaps İzlemi: C5 inhibitörü alan hastada en hafif ateş/ense sertliği/hipotansiyonda anında IV Seftriakson başlanır; cerrahi sonrası 7–14 gün LDH/Plt/kreatinin ile aHÜS nüksü izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hus-anesthesia-pearls',
      title: 'HÜS / aHÜS Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'KDIGO · ORPHA:2134 · STEC vs aHÜS',
      tone: 'indigo',
      items: [
        '1. “Kanlı İshalli Çocukta HÜS Gelişti, Hemen Geniş Spektrumlu Antibiyotik Başlayalım!” = SHİGA TOKSİN PATLAMASI: STEC (E. coli O157:H7) enfeksiyonunda β-laktam/kinolon/TMP-SMX bakteriyi parçalayıp Shiga toksin gen ekspresyonunu ve salımını katlar — cerrahi perforasyon/bakteriyemi yoksa antibiyotik ve Loperamid KESİN ✕!',
        '2. “aHÜS Hastasında Trombosit 25.000 + Kreatinin 6,5 — Diyaliz İçin Acil Entübasyonda Süksinilkolin Verelim!” = ÇİFT KATASTROFİ: Hem akut böbrek yetmezliği hem devam eden intravasküler hemoliz potasyumu hızla 6,0+ mmol/L’ye çıkarır — Süksinilkolin anında hiperkalemik VF/asistoli yapar! Mutlaka K⁺ bak ve Sisatraküryum/Roküronyum seç!',
        '3. Doğumdan 3 Gün Sonra Düzelmeyen ve Kreatinini 4,0’a Çıkan “HELLP” = Postpartum aHÜS!: Gebelik ve doğum kompleman sistemini güçlü tetikler — doğum sonrası 48–72 saatte böbrek fonksiyonu hızla bozulup TMA sürüyorsa (ADAMTS13 > %10) vakit kaybetmeden Ekulizumab başlamak hastayı ömür boyu diyalizden kurtarır!',
        '4. Malign HT + Görme Bulanıklığı + Nöbet = PRES (Posterior Reversible Ensefalopati): HÜS’te serebral otoregülasyon yüksek basınçla kırılır — laringoskopi sırasındaki tek bir 210/120 mmHg piki bile kalıcı intrakraniyal kanama yapar; indüksiyonda IV Nikardipin/Esmolol hazır tut!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'HÜS’te Hiperkalemik Arrest · Malign HT / PRES Nöbeti · Akciğer Ödemi veya aHÜS Meningokok Sepsisi',
    subtitle: '↑K⁺’ta IV Kalsiyum + İnsülin/Dekstroz + Acil CRRT · PRES’te Nikardipin + Antiepileptik · aHÜS Ateşte Anında IV Seftriakson!',
    triggers: [
      'Anürik HÜS + hemoliz zemininde K⁺ > 6,0–6,5 mmol/L (sivri T / geniş QRS / VF) veya akut volüm yükü akciğer ödemi',
      'Malign hipertansiyonla ani PRES nöbeti/koma veya Ekulizumab/Ravulizumab alan aHÜS hastasında ani ateş/septik şok (meningokok!)',
    ],
    recognition: [
      'HİPERKALEMİ / PULMONER ÖDEM: Geniş QRS, bradikardi/sine-wave EKG, derin hipoksemi, pembe köpüklü sekresyon ve anüri.',
      'PRES / MENİNGOKOK: SKB > 180–220 mmHg, ani görme kaybı/jeneralize tonik-klonik nöbet; aHÜS’te ani ateş, purpura, ense sertliği ve vazoplejik şok.',
    ],
    immediateSteps: [
      '1. HİPERKALEMİ KRİZİNDE: Derhal 1–2 g IV Kalsiyum Klorür/Glukonat (membran stabilizasyonu!), İnsülin + Dekstroz, nebülize Salbutamol, asidozda IV Sodyum Bikarbonat ve ACİL HEMODİYALİZ / CRRT başlat (Süksinilkolin ✕!).',
      '2. MALİGN HT & PRES NÖBETİNDE: Nöbeti IV Midazolam/Lorazepam (+ Levetirasetam — renal doz!) ile durdur; kan basıncını IV Nikardipin (5–15 mg/sa) veya Labetalol/Esmolol ile kontrollü düşür (ilk saatte bazalin %20–25’inden fazla indirme!).',
      '3. aHÜS MENİNGOKOK SEPSİSİ ŞÜPHESİNDE (İLK 15–30 DK!): Kültür sonucunu beklemeden kan kültürü al ve derhal 2 g IV SEFTRİAKSON (+ septik şok resüsitasyonu, Noradrenalin!) başlat!',
      '4. AKUT aHÜS TMA NÜKSÜNDE: Hematoloji/nefrolojiyle acil Ekulizumab/Ravulizumab dozu ve CRRT ile YBÜ’de izle (rutin trombosit transfüzyonu ✕!).',
    ],
    portalEmergencyHref: '#arac=icu&sub=crrt',
    portalEmergencyLabel: 'CRRT & Akut Böbrek Destek Protokolünü Aç',
  },
  quickChecklist: [
    'HÜS alt tipi netleştirildi: STEC-HÜS (antibiyotik/antimotilite KESİN ✕!) vs Kompleman aracılı aHÜS (acil Ekulizumab/Ravulizumab!)',
    'K⁺, asit-baz, volüm yükü ve diyaliz/CRRT ihtiyacı pre-op değerlendirildi; Süksinilkolin, NSAİİ, Morfin ve Meperidin kesin yasaklandı',
    'Malign HT / PRES için invaziv arter hattı (non-dominant kolu fistül için koru!) ve IV Nikardipin / Esmolol hazırlandı',
    'aHÜS’te Ekulizumab/Ravulizumab’ın kesilmemesi, cerrahinin tepe güne zamanlanması ve ateşte anında IV Seftriakson planı doğrulandı',
    'Rutin trombosit transfüzyonu ve nöraksiyel blok (üremi + trombositopeni) dışlandı; Sisatraküryum + TOF planlandı',
  ],
  contextualLinks: [
    {
      label: 'CRRT & Sürekli Renal Replasman Protokolü (Oligürik HÜS ABH · Hiperkalemi & Volüm Kontrolü)',
      href: '#arac=icu&sub=crrt',
      badge: 'YBÜ/Renal',
    },
    {
      label: 'Trombotik Trombositopenik Purpura — TTP (TMA Ayırıcı Tanısı · ADAMTS13 < %10 & Acil TPE)',
      href: '#arac=comorbidities&sub=thrombotic-thrombocytopenic-purpura',
      badge: 'Hematoloji',
    },
    {
      label: 'HELLP Sendromu (Postpartum aHÜS vs HELLP Ayırıcı Tanısı · 48–72 sa Böbrek Kötüleşmesi)',
      href: '#arac=comorbidities&sub=hellp-syndrome',
      badge: 'Obstetrik',
    },
    {
      label: 'Paroksismal Noktürnal Hemoglobinüri — PNH (C5 İnhibitörü · 1.000× Meningokok Sepsisi İlkeleri)',
      href: '#arac=comorbidities&sub=paroxysmal-nocturnal-hemoglobinuria',
      badge: 'Hematoloji',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Renal-Bağımsız Anestezi & Nefrotoksik Kaçınımı)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalemi (Anürik HÜS + Hemolizde Acil Membran Stabilizasyonu & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akciğer Ödemi (Anürik HÜS Volüm Yükü & Malign Hipertansiyon Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Nikardipin Protokolü (HÜS Malign Hipertansiyon & PRES Kontrollü Vazodilatasyonu)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Seftriakson Protokolü (Ekulizumab / Ravulizumab Alan aHÜS’te Acil Meningokok Sepsisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Goodship THJ, Cook HT, Fakhouri F, et al; Conference Participants. Atypical hemolytic uremic syndrome and C3 glomerulopathy: conclusions from a KDIGO Controversies Conference. Kidney Int. 2017;91(3):539–551 & Loirat C et al. An international consensus approach to the management of atypical hemolytic uremic syndrome. Pediatr Nephrol. 2016;31(1):15–39.',
      type: 'guideline',
      note: 'aHÜS’te ilk 24 saatte Ekulizumab/Ravulizumab, meningokok aşısı/profilaksisi, böbrek nakli/cerrahi döneminde kesintisiz C5 blokajı ve postpartum aHÜS ayrımı.',
    },
    {
      citation:
        'Orphanet (ORPHA:2134 — Complement-mediated hemolytic uremic syndrome) & Freedman SB et al. Shiga Toxin–Producing Escherichia coli Infections and Hemolytic Uremic Syndrome (NEJM / Pediatrics).',
      type: 'orphan',
      note: 'STEC-HÜS’te antibiyotik ve antimotilite kontrendikasyonu, oligürik ABH/CRRT, iskemik kolit, malign HT ve PRES yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Cote CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.).',
      type: 'textbook',
      note: 'Hiperkalemide Süksinilkolin yasağı, Sisatraküryum seçimi, trombosit transfüzyonundan kaçınma ve nöraksiyel blok kontrendikasyonu.',
    },
  ],
};
