import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BatteryWarning,
  Calculator,
  Gauge,
  GitBranch,
  ShieldAlert,
  Sliders
} from 'lucide-react';

interface ToolProps {
  isDark: boolean;
}

const parseTrNum = (val: string): number => {
  const s = val.trim().replace(',', '.');
  if (!s) return NaN;
  return parseFloat(s);
};

const fmtTr = (num: number, decimals = 1): string =>
  num.toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

// ============================================================================
// 1. INTERACTIVE HFNO PHYSIOLOGY, ENTRAINMENT & DYNAMIC PEEP SIMULATOR
// ============================================================================
type MouthOrInterfaceMode = 'closed' | 'open' | 'trach_hft';

export const HfncPhysiologySimulator: React.FC<ToolProps> = ({ isDark }) => {
  const [flow, setFlow] = useState<number>(50);
  const [pif, setPif] = useState<number>(40);
  const [setFio2, setSetFio2] = useState<number>(60);
  const [ifaceMode, setIfaceMode] = useState<MouthOrInterfaceMode>('closed');

  const sim = useMemo(() => {
    const entrained = flow < pif ? pif - flow : 0;
    const actualFio2 =
      entrained > 0 ? (flow * setFio2 + entrained * 21) / pif : setFio2;

    // Dynamic PEEP & Washout physics by interface/mouth state
    let peep = 0;
    let washoutPct = 0;
    if (ifaceMode === 'closed') {
      peep = flow * 0.085; // ~0.85 cmH2O per 10 L/min (Parke / Mauri)
      washoutPct = Math.min(100, Math.round((flow / 55) * 100));
    } else if (ifaceMode === 'open') {
      peep = flow * 0.026; // drops to ~1.0-1.6 cmH2O when mouth open
      washoutPct = Math.min(82, Math.round((flow / 65) * 85));
    } else {
      // High-Flow Tracheostomy (HFT): upper airway bypassed -> negligible PEEP & no nasopharyngeal dead-space washout
      peep = Math.min(0.8, flow * 0.01);
      washoutPct = 0;
    }

    return {
      entrained,
      actualFio2,
      peep,
      washoutPct
    };
  }, [flow, pif, setFio2, ifaceMode]);

  const maxBarFlow = 80;
  const hfPct = Math.min(100, (flow / maxBarFlow) * 100);
  const coveredPifPct = Math.min(100, (Math.min(flow, pif) / maxBarFlow) * 100);
  const entrainedPct = Math.min(100 - coveredPifPct, (sim.entrained / maxBarFlow) * 100);
  const peepBarPct = Math.min(100, (sim.peep / 6.0) * 100);

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-500">
            CANLI BİYOFİZİK SİMÜLATÖRÜ · PIFR, ODA HAVASI KARIŞIMI &amp; PEEP
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            İnteraktif Akım Karşılama, Dinamik PEEP ve HFT Karşılaştırma Modeli
          </h3>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>HFNO Cihaz Akımı</span>
            <span className="font-mono text-cyan-500">{flow} L/dk</span>
          </div>
          <input
            type="range"
            min={15}
            max={70}
            step={5}
            value={flow}
            onChange={(e) => setFlow(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>15</span>
            <span>45</span>
            <span>70 L/dk</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Hasta Pik Akımı (PIFR)</span>
            <span className="font-mono text-emerald-500">{pif} L/dk</span>
          </div>
          <input
            type="range"
            min={20}
            max={80}
            step={5}
            value={pif}
            onChange={(e) => setPif(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>20 (Sakin)</span>
            <span>50</span>
            <span>80 L/dk</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Ayarlanan FiO₂</span>
            <span className="font-mono text-sky-500">%{setFio2}</span>
          </div>
          <input
            type="range"
            min={21}
            max={100}
            step={1}
            value={setFio2}
            onChange={(e) => setSetFio2(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>%21</span>
            <span>%60</span>
            <span>%100</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className={`block text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Ağız / Arayüz Durumu
          </label>
          <select
            value={ifaceMode}
            onChange={(e) => setIfaceMode(e.target.value as MouthOrInterfaceMode)}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="closed">Nazal Kanül · Ağız Kapalı (Optimal)</option>
            <option value="open">Nazal Kanül · Ağız Açık (PEEP Kaçağı)</option>
            <option value="trach_hft">Trakeostomi Yüksek Akım (HFT Adaptörü)</option>
          </select>
        </div>
      </div>

      {/* Dark Clinical Monitor Shell (Mobile-First Responsive Grid) */}
      <div className="rounded-xl border border-slate-700 bg-slate-950 p-4 space-y-4 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-cyan-400" />
            Gerçek Zamanlı Alveoler &amp; Faringeal Çıktılar
          </span>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span
              className={`px-2 py-0.5 rounded border ${
                sim.entrained > 0
                  ? 'bg-rose-950/80 border-rose-700 text-rose-300'
                  : 'bg-slate-900 border-slate-700 text-cyan-300'
              }`}
            >
              Trakeal FiO₂: %{fmtTr(sim.actualFio2, 1)}
            </span>
            <span
              className={`px-2 py-0.5 rounded border ${
                sim.entrained > 0
                  ? 'bg-rose-950/80 border-rose-700 text-rose-300'
                  : 'bg-slate-900 border-slate-700 text-emerald-300'
              }`}
            >
              Oda Havası: {sim.entrained} L/dk
            </span>
            <span
              className={`px-2 py-0.5 rounded border ${
                ifaceMode !== 'closed'
                  ? 'bg-amber-950/80 border-amber-700 text-amber-300'
                  : 'bg-slate-900 border-slate-700 text-sky-300'
              }`}
            >
              PEEP: ~{fmtTr(sim.peep, 1)} cmH₂O
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Panel: Flow Demand vs Delivery */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 space-y-3">
            <div className="text-xs font-bold text-white">1. Akım Sunumu vs Hasta İnspiratuvar Talebi</div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>HFNO Sunulan Akım</span>
                <span className="font-mono font-bold text-cyan-300">{flow} L/dk</span>
              </div>
              <div className="w-full h-4 rounded bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-200"
                  style={{ width: `${hfPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Hasta PIFR Talebi (Yeşil: Cihaz · Kırmızı: %21 Oda Havası)</span>
                <span className="font-mono font-bold text-emerald-300">{pif} L/dk</span>
              </div>
              <div className="w-full h-4 rounded bg-slate-800 overflow-hidden flex">
                <div
                  className="h-full bg-emerald-400 transition-all duration-200"
                  style={{ width: `${coveredPifPct}%` }}
                />
                {sim.entrained > 0 && (
                  <div
                    className="h-full bg-rose-500 transition-all duration-200"
                    style={{ width: `${entrainedPct}%` }}
                  />
                )}
              </div>
            </div>

            <div
              className={`text-[11.5px] font-medium leading-relaxed ${
                sim.entrained > 0 ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              {sim.entrained > 0
                ? `⚠ Cihaz akımı yetersiz: ${sim.entrained} L/dk (%21 O₂) oda havası sürükleniyor → Gerçek FiO₂ %${setFio2} yerine %${fmtTr(sim.actualFio2, 1)}’e seyreliyor!`
                : `✓ PIFR tam karşılandı: Oda havası sürüklenmesi YOK (Trakeal FiO₂ = %${setFio2}).`}
            </div>
          </div>

          {/* Right Panel: PEEP, Washout & Tracheal FiO2 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 space-y-3">
            <div className="text-xs font-bold text-white">2. Üst Havayolu Basıncı &amp; Ölü Boşluk Yıkaması</div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Tahmini Dinamik PEEP (0 – 6 cmH₂O)</span>
                <span className="font-mono font-bold text-sky-300">{fmtTr(sim.peep, 1)} cmH₂O</span>
              </div>
              <div className="w-full h-3.5 rounded bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${
                    ifaceMode === 'closed' ? 'bg-sky-400' : 'bg-amber-400'
                  }`}
                  style={{ width: `${peepBarPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Nazofaringeal CO₂ Yıkanması (Ölü Boşluk Klirensi)</span>
                <span className="font-mono font-bold text-teal-300">%{sim.washoutPct}</span>
              </div>
              <div className="w-full h-3.5 rounded bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-teal-400 transition-all duration-200"
                  style={{ width: `${sim.washoutPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Gerçek Trakeal FiO₂</span>
                <span className="font-mono font-bold text-indigo-300">%{fmtTr(sim.actualFio2, 1)}</span>
              </div>
              <div className="w-full h-3.5 rounded bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${
                    sim.entrained > 0 ? 'bg-rose-400' : 'bg-indigo-400'
                  }`}
                  style={{ width: `${sim.actualFio2}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Bedside Interpretation */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3 text-xs text-slate-300 leading-relaxed">
          {ifaceMode === 'trach_hft' ? (
            <span>
              <strong className="text-amber-300">Trakeostomi Yüksek Akım (HFT) Farkı:</strong> Gaz doğrudan trakeostomi kanülüne verildiği için <strong>üst havayolu (nazofarinks) bypass edilir</strong>. PIFR karşılandığında (%
              {fmtTr(sim.actualFio2, 1)} FiO₂) ve 37 °C aktif mukosiliyer nemlendirme mükemmel çalışır; ancak <strong>anatomik ölü boşluk yıkanması (%0) ve anlamlı PEEP (~{fmtTr(sim.peep, 1)} cmH₂O) oluşmaz!</strong>
            </span>
          ) : sim.entrained > 0 ? (
            <span>
              <strong className="text-rose-300">Yatak Başı Yorum:</strong> Dispneik hastanın PIFR’si ({pif} L/dk), cihaz akımını ({flow} L/dk) aşıyor! Gerçek FiO₂’yi korumak ve solunum işini düşürmek için <strong>akımı {Math.min(70, Math.max(50, pif))} L/dk düzeyine yükseltin</strong>.
            </span>
          ) : ifaceMode === 'open' ? (
            <span>
              <strong className="text-amber-300">Yatak Başı Yorum:</strong> PIFR karşılanıyor ancak <strong>ağız açık</strong> olduğu için dinamik PEEP ~{fmtTr(sim.peep, 1)} cmH₂O’ya düştü. Sıcaklık rahatsızlığı varsa 37 → 34 °C’ye çekip hastayı burundan solumaya teşvik edin; alveoler kollaps sürüyorsa CPAP/NIV değerlendirin.
            </span>
          ) : (
            <span>
              <strong className="text-cyan-300">Yatak Başı Yorum:</strong> Optimal nazal HFNO fizyolojisi: PIFR tam karşılanıyor, nazofaringeal ölü boşluk etkin yıkanıyor (%{sim.washoutPct}) ve ağız kapalıyken ~{fmtTr(sim.peep, 1)} cmH₂O dinamik PEEP elde ediliyor.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. INTERACTIVE CLINICAL DECISION WIZARD
// ============================================================================
type HfncWizardDx =
  | 'ahrf'
  | 'immuno'
  | 'copd'
  | 'acpe'
  | 'postext-low'
  | 'postext-high'
  | 'postop'
  | 'or-thrive'
  | 'icu-intub';

export const HfncDecisionWizard: React.FC<ToolProps> = ({ isDark }) => {
  const [dx, setDx] = useState<HfncWizardDx>('ahrf');
  const [phState, setPhState] = useState<'norm' | 'acid'>('norm');
  const [pfState, setPfState] = useState<'mild' | 'mod' | 'sev'>('mod');
  const [hasContra, setHasContra] = useState<boolean>(false);

  const res = useMemo(() => {
    if (hasContra) {
      return {
        tone: 'rose' as const,
        badge: 'MUTLAK KONTRENDİKASYON / ACİL HAVAYOLU',
        title: 'HFNO İle Zaman Kaybetmeyin — Definitif Havayolu / Etiyolojik Müdahale',
        strategy: 'Endotrakeal Entübasyon (veya Drene Edilmemiş Pnömotoraksta Tüp Torakostomi)',
        settings: 'HFNO Kontrendike',
        spo2: 'Duruma Özgü',
        rationale:
          'Solunumsal/kardiyak arrest, havayolunu koruyamama (GKS ≤ 8), kontrolsüz şok, kafa tabanı kırığı veya tüpsüz pnömotoraksta HFNO uygulanamaz.',
        redFlag: 'Hemen havayolu güvenliğini sağlayın ve altta yatan yaşamı tehdit eden nedeni düzeltin.'
      };
    }

    if (phState === 'acid' && dx !== 'copd' && dx !== 'or-thrive' && dx !== 'icu-intub') {
      return {
        tone: 'amber' as const,
        badge: 'HİPERKAPNİK ASİDOZ UYARISI (pH ≤ 7,35)',
        title: 'Eşlik Eden Akut Respiratuvar Asidoz — Aktif Basınç Desteği (NIV veya IMV) Gerekir!',
        strategy: 'BiPAP ST (NIV) veya Ağır Yorgunlukta Doğrudan Entübasyon',
        settings: 'HFNO tek başına ΔP sağlamaz (Yalnız NIV molasında 35–45 L/dk)',
        spo2: '%88–92 (Kronik Hiperkapni) veya %92–96',
        rationale:
          'pH ≤ 7,35 ve PaCO₂ ≥ 45 mmHg ventilatuvar pompa yorgunluğunu gösterir; HFNO aktif inspiratuvar basınç desteği (IPAP−EPAP) vermediği için birinci basamak olamaz.',
        redFlag: 'Bilinç gerilemesi, P/F < 100 veya pH < 7,25 ise gecikmeden entübasyon hazırlığı yapın.'
      };
    }

    switch (dx) {
      case 'ahrf':
        if (pfState === 'sev') {
          return {
            tone: 'amber' as const,
            badge: 'AĞIR AHRF · YAKIN YBÜ & ERKEN IMV HAZIRLIĞI',
            title: 'Ağır De Novo Hipoksemik Solunum Yetmezliği (P/F < 100 mmHg)',
            strategy: 'YBÜ’de 60 L/dk HFNO + Uyanık Pron Denemesi VEYA Erken Kontrollü Entübasyon',
            settings: '60 L/dk · FiO₂ %80–100 · 37 °C',
            spo2: '%92–96 (BTS %94–98)',
            rationale:
              'P/F < 100 grubunda başarısızlık oranı yüksektir; 2024 Global ARDS tanımına göre hasta ağır non-entübe ARDS’dir. Kang (2015): >48 sa gecikmiş entübasyon mortaliteyi %66,7’ye çıkarır.',
            redFlag: '2. saat ROX < 2,85, 6. saat ROX < 3,47 veya şiddetli yardımcı kas çekilmesi varsa DERHAL entübe edin!'
          };
        }
        return {
          tone: 'emerald' as const,
          badge: '1. BASAMAK GÜÇLÜ ÖNERİ · ERS 2022 / ESICM 2023',
          title: 'Hafif–Orta De Novo Akut Hipoksemik Solunum Yetmezliği (Pnömoni / ARDS)',
          strategy: 'HFNO (Standart O₂’ye üstün; uygun hastada ≥ 8 sa/gün Uyanık Pron ekle)',
          settings: '50–60 L/dk · FiO₂ hedefe titre · 37 °C',
          spo2: '%92–96 (Genel Akut %94–98)',
          rationale:
            'FLORALI, HiFLo-Covid ve SOHO (NEJM 2026) standart O₂’ye kıyasla entübasyon oranını ve dispneyi anlamlı azalttığını doğrulamıştır (ancak SOHO’da 28. gün mortalite nötrdür; yakın takip şarttır).',
          redFlag: '2., 6. ve 12. saat ROX / ROX-HR izlemi zorunludur; düşüş trendinde eskalasyonu geciktirmeyin.'
        };

      case 'immuno':
        return {
          tone: 'amber' as const,
          badge: 'KOŞULLU ÖNERİ · HIGH 2018 & RENOVATE 2025 NÜANSI',
          title: 'İmmünkompromize Akut Hipoksemik Solunum Yetmezliği',
          strategy: 'Erken HFNO Denemesi (Konfor üstün; ancak NIV’e non-inferiorite kanıtlanamadı!)',
          settings: '50–60 L/dk · FiO₂ hedefe titre · 37 °C',
          spo2: '%92–96',
          rationale:
            'HIGH (JAMA 2018) standart O₂’ye göre mortalite farkı göstermedi; RENOVATE (JAMA 2025) çalışmasında ise immünkompromize grupta HFNO, NIV’e karşı non-inferiorite gösteremedi (futilite ile durduruldu).',
          redFlag: 'İmmünkompromize hastada gecikmiş entübasyon çok yüksek mortalitelidir; ROX < 3,47 ise erken IMV!'
        };

      case 'copd':
        if (phState === 'acid') {
          return {
            tone: 'rose' as const,
            badge: '1. TERCİH NIV (BiPAP) — HFNO DEĞİL! (ERS 2022)',
            title: 'Asidotik Hiperkapnik KOAH Alevlenmesi (pH ≤ 7,35, PaCO₂ ≥ 45)',
            strategy: 'Öncelikle BiPAP ST! HFNO yalnızca NIV molalarında (Break Therapy) kullanılır',
            settings: 'NIV Molasında HFNO: 30–45 L/dk · Düşük FiO₂',
            spo2: 'KESİNLİKLE %88–92',
            rationale:
              'ERS 2022 asidotik KOAH’ta ilk basamak NIV önerir. Cortegiani (2020) çalışmasında doğrudan HFNO başlanan hafif-orta asidozlu hastaların %32’si 6 saat içinde NIV eskalasyonu gerektirmiştir.',
            redFlag: 'SpO₂ > %92 (HPV çözülmesi + Haldane) PaCO₂’yi fırlatır; 1. saat AKG’de pH düşüyorsa entübasyon/BiPAP!'
          };
        }
        return {
          tone: 'sky' as const,
          badge: 'UYGUN SEÇENEK (ASİDOZ YOK · pH > 7,35)',
          title: 'Asidozsuz Hipoksemik / Yoğun Sekresyonlu KOAH Alevlenmesi',
          strategy: 'Kontrollü Ventüri O₂ veya HFNO (Sekresyon ve ölü boşluk yıkaması avantajlı)',
          settings: '30–40 L/dk · FiO₂ %24–35 · 37 °C',
          spo2: 'KESİNLİKLE %88–92',
          rationale:
            'pH > 7,35 iken rutin BiPAP gerekmez; 37 °C tam nemli HFNO mukosiliyer klirensi destekler ve solunum sayısını düşürür.',
          redFlag: '1.–2. saat kontrol AKG’de pH ≤ 7,35 gelişirse derhal BiPAP ST’ye geçin.'
        };

      case 'acpe':
        return {
          tone: 'rose' as const,
          badge: '1. TERCİH CPAP / BiPAP (ESC & ERS)',
          title: 'Akut Kardiyojenik Pulmoner Ödem (AKPÖ)',
          strategy: 'CPAP (8–10 cmH₂O) veya BiPAP ST + IV Diüretik / Vazodilatatör',
          settings: 'Yalnız maske intoleransında kurtarıcı HFNO: 50–60 L/dk',
          spo2: '%94–98 (YBÜ %92–96)',
          rationale:
            'AKPÖ’de LV transmural basıncını (ard-yük) düşürmek için 8–12 cmH₂O sabit pozitif intratorasik basınç gerekir; HFNO’nun 3–5 cmH₂O dinamik PEEP’i yetersizdir.',
          redFlag: 'Dispne, ral ve hipoksemi hızla gerilemiyorsa CPAP/NIV veya entübasyona geçin.'
        };

      case 'postext-low':
        return {
          tone: 'emerald' as const,
          badge: 'GÜÇLÜ ÖNERİ · HERNANDEZ JAMA 2016',
          title: 'Planlı Ekstübasyon Sonrası Düşük–Orta Riskli Hasta',
          strategy: 'Ekstübasyondan Hemen Sonra 24 Saat Profilaktik HFNO',
          settings: '35–50 L/dk · FiO₂ %35–45 · 34–37 °C',
          spo2: '%94–98 (YBÜ %92–96)',
          rationale:
            'Standart oksijene kıyasla 72 saatlik re-entübasyon oranını (%4,9 vs %12,2) anlamlı azaltır (ERS 2022).',
          redFlag: 'Stridor, vokal kord ödemi veya rezidüel kürar (TOF < 0,90) varsa HFNO ile maskelemeyin!'
        };

      case 'postext-high':
        return {
          tone: 'emerald' as const,
          badge: 'HİBRİT PROTOKOL ÜSTÜN · HIGH-WEAN JAMA 2019',
          title: 'Yüksek Riskli Post-Ekstübasyon (>65 Yaş, KOAH, KKY, Obezite)',
          strategy: 'İlk 48 Saat Aralıklı NIV + Tüm Molalarda HFNO (Hibrit Destek)',
          settings: 'NIV molalarında HFNO: 40–50 L/dk (KOAH: 30–40 L/dk)',
          spo2: 'KOAH %88–92 · Diğer %92–96',
          rationale:
            'Thille (JAMA 2019): NIV + HFNO kombinasyonu tek başına HFNO’ya göre re-entübasyonu %18,2’den %11,8’e düşürür. NIV kontrendikeyse tek başına HFNO geçerli alternatiftir.',
          redFlag: 'Solunum yetmezliği yerleştikten sonra re-entübasyonu geciktirmeyin (Esteban 2004).'
        };

      case 'postop':
        return {
          tone: 'sky' as const,
          badge: 'KOŞULLU ÖNERİ · BiPOP 2015 vs OPERA 2016',
          title: 'Yüksek Riskli Postoperatif (Kardiyotorasik / Obez Torakoabdominal)',
          strategy: 'HFNO veya CPAP/NIV (Düşük riskli batın cerrahisinde rutin gerekmez)',
          settings: '40–50 L/dk · FiO₂ %40–50 · 34–37 °C',
          spo2: '%94–98 (YBÜ %92–96)',
          rationale:
            'Kardiyotorasik cerrahi sonrası HFNO, BiPAP’a non-inferior ve çok daha konforludur (BiPOP). Anastomoz dikiş hattı olan üst GİS cerrahisinde yüksek basınçlı NIV’e güvenli alternatiftir.',
          redFlag: 'Postoperatif kanama, pnömotoraks, anastomoz kaçağı veya rezidüel nöromüsküler bloğu dışlayın!'
        };

      case 'or-thrive':
        return {
          tone: 'sky' as const,
          badge: 'AMELİYATHANE / ZOR HAVAYOLU · THRIVE & AFOI',
          title: 'Ameliyathane Preoksijenasyon, Apneik Oksijenasyon (THRIVE) & Uyanık Entübasyon',
          strategy: 'Uyanık Preoks 40–60 L/dk → Apneik 60–70 L/dk + Kesintisiz Çene İtme (Jaw Thrust)',
          settings: '60–70 L/dk · FiO₂ %100 (Lazer/Koter varsa ≤%30!) · 37 °C',
          spo2: '%100 (Preoks)',
          rationale:
            'Şantı az olan ameliyathane/zor havayolu hastasında güvenli apne süresini uzatır; uyanık fiberoptik entübasyonda (DAS ATI) desatürasyonu önler.',
          redFlag: 'Apnede EtCO₂ ÇALIŞMAZ ve PaCO₂ ilk dk 8–12, sonra ~3–4 mmHg/dk artar! Lazer/koterde %100 O₂ YASAKTIR (Yangın!) ve KİBAS/hiperkalemide kaçının.'
        };

      case 'icu-intub':
        return {
          tone: 'amber' as const,
          badge: 'KRİTİK YBÜ ENTÜBASYONU · PREOXI 2024 & OPTINIV 2016',
          title: 'Hipoksemik YBÜ Hastasında Acil Entübasyon Preoksijenasyonu',
          strategy: 'NIV Preoksijenasyonu (PREOXI) veya Eşzamanlı NIV + HFNO Apneik O₂ (OPTINIV)',
          settings: 'NIV (EPAP ≥5, IPAP ≥10, BUR ≥10/dk) ± Burunda HFNO 60 L/dk FiO₂ 1,0',
          spo2: '%100 (İşlem Boyunca)',
          rationale:
            'Ağır intrapulmoner şantlı YBÜ hastasında tek başına HFNO apneik oksijenasyonu yetersiz kalabilir (FELLOW 2016); pozitif basınçlı NIV (PREOXI NEJM 2024) + apneik fazda HFNO (OPTINIV) en güvenli kombinasyondur.',
          redFlag: 'Nazal kanül üstüne NIV maskesi kapatırken çift el C-E tutuşu ile kaçağı önleyin.'
        };
    }
  }, [dx, phState, pfState, hasContra]);

  const cardTone =
    res.tone === 'emerald'
      ? isDark
        ? 'bg-emerald-950/30 border-emerald-700/60'
        : 'bg-emerald-50/70 border-emerald-300'
      : res.tone === 'sky'
        ? isDark
          ? 'bg-sky-950/30 border-sky-700/60'
          : 'bg-sky-50/70 border-sky-300'
        : res.tone === 'amber'
          ? isDark
            ? 'bg-amber-950/30 border-amber-700/60'
            : 'bg-amber-50/70 border-amber-300'
          : isDark
            ? 'bg-rose-950/35 border-rose-700/60'
            : 'bg-rose-50/70 border-rose-300';

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-500 flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            ERS 2022 · ESICM 2023 · SOHO 2026 · RENOVATE 2025 · PREOXI
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            İnteraktif Klinik Karar Ağacı (HFNO vs NIV vs Standart O₂ vs IMV)
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            1. Klinik Senaryo
          </label>
          <select
            value={dx}
            onChange={(e) => setDx(e.target.value as HfncWizardDx)}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="ahrf">De Novo AHRF (Pnömoni / ARDS)</option>
            <option value="immuno">İmmünkompromize AHRF</option>
            <option value="copd">Hiperkapnik / Sekresyonlu KOAH</option>
            <option value="acpe">Akut Kardiyojenik Ödem (AKPÖ)</option>
            <option value="postext-low">Post-Ekstübasyon (Düşük–Orta Risk)</option>
            <option value="postext-high">Post-Ekstübasyon (Yüksek Risk)</option>
            <option value="postop">Postoperatif (Kardiyotorasik / Batın)</option>
            <option value="or-thrive">Ameliyathane: THRIVE &amp; Uyanık Entübasyon</option>
            <option value="icu-intub">YBÜ: Hipoksemik Acil Entübasyon</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            2. Arteriyel pH &amp; Ventilasyon
          </label>
          <select
            value={phState}
            onChange={(e) => setPhState(e.target.value as 'norm' | 'acid')}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="norm">pH &gt; 7,35 (Respiratuvar asidoz yok)</option>
            <option value="acid">pH ≤ 7,35 ve PaCO₂ ≥ 45 (Asidoz!)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            3. PaO₂ / FiO₂ Şiddeti
          </label>
          <select
            value={pfState}
            onChange={(e) => setPfState(e.target.value as 'mild' | 'mod' | 'sev')}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="mild">200 – 300 mmHg (Hafif)</option>
            <option value="mod">100 – 200 mmHg (Orta)</option>
            <option value="sev">&lt; 100 mmHg (Ağır Hipoksemi)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            4. Mutlak Kontrendikasyon?
          </label>
          <select
            value={hasContra ? 'yes' : 'no'}
            onChange={(e) => setHasContra(e.target.value === 'yes')}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="no">Hayır (Bilinç açık, havayolu korunuyor)</option>
            <option value="yes">Evet (Arrest / GKS≤8 / Şok / Kafa Tabanı)</option>
          </select>
        </div>
      </div>

      {/* Decision Output */}
      <div className={`rounded-xl border p-4 space-y-3 transition-colors ${cardTone}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {res.title}
          </h4>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-extrabold bg-slate-900/15 dark:bg-white/10">
            {res.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-[10px] font-bold uppercase text-slate-400">Önerilen Strateji</div>
            <div className={`text-xs font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {res.strategy}
            </div>
          </div>
          <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-[10px] font-bold uppercase text-slate-400">Başlangıç Ayarı</div>
            <div className={`text-xs font-mono font-bold mt-0.5 ${isDark ? 'text-cyan-300' : 'text-cyan-800'}`}>
              {res.settings}
            </div>
          </div>
          <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-[10px] font-bold uppercase text-slate-400">Hedef SpO₂</div>
            <div className={`text-xs font-mono font-bold mt-0.5 ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
              {res.spo2}
            </div>
          </div>
        </div>

        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
          <strong>Kanıt &amp; Gerekçe:</strong> {res.rationale}
        </p>
        <p className={`text-xs leading-relaxed font-semibold ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>
          <strong>Kırmızı Bayrak:</strong> {res.redFlag}
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 3. INTERACTIVE "FIO2 FIRST, THEN FLOW" WEANING EVALUATOR
// ============================================================================
export const HfncWeaningEvaluator: React.FC<ToolProps> = ({ isDark }) => {
  const [flowStr, setFlowStr] = useState<string>('45');
  const [fio2Str, setFio2Str] = useState<string>('35');
  const [rrStr, setRrStr] = useState<string>('20');
  const [isStable, setIsStable] = useState<boolean>(true);

  const evalRes = useMemo(() => {
    const flow = parseTrNum(flowStr);
    const fio2 = parseTrNum(fio2Str);
    const rr = parseTrNum(rrStr);

    if (isNaN(flow) || isNaN(fio2) || isNaN(rr) || flow <= 0 || fio2 < 21) {
      return {
        tone: 'slate' as const,
        step: 'VERİ BEKLENİYOR',
        desc: 'Geçerli akım (L/dk), FiO₂ (%) ve solunum sayısı (/dk) giriniz.'
      };
    }

    if (!isStable || rr >= 26) {
      return {
        tone: 'rose' as const,
        step: 'WEANING ERTELENMELİ',
        desc: 'Solunum sayısı ≥ 26/dk veya son 4–6 saatte klinik/ROX stabilitesi yok. Akımı düşürmeyin; ROX indeksini, ağız açıklığını ve altta yatan nedeni yeniden değerlendirin.'
      };
    }

    if (fio2 > 40) {
      return {
        tone: 'amber' as const,
        step: `1. AŞAMA · ÖNCE FiO₂ AZALT (%${fmtTr(fio2, 0)} → %${fmtTr(Math.max(35, fio2 - 5), 0)})`,
        desc: `Akımı sabit tutun (${fmtTr(flow, 0)} L/dk)! FiO₂ > %40 iken akımı erken kısmak dinamik PEEP’i ve CO₂ yıkanmasını bozar. SpO₂ hedefin üst sınırındayken FiO₂’yi %5–10 basamaklarla ≤ %40 düzeyine indirin.`
      };
    }

    if (flow > 30) {
      const nextFlow = Math.max(25, flow - 10);
      return {
        tone: 'sky' as const,
        step: `2. AŞAMA · AKIMI AZALT (${fmtTr(flow, 0)} → ${fmtTr(nextFlow, 0)} L/dk)`,
        desc: 'FiO₂ ≤ %40 ve hasta ≥ 4 saattir stabil. Her 2–6 saatte bir akımı 5–10 L/dk azaltarak 20–30 L/dk aralığına inin (taşipne > 25/dk gelişirse bir önceki akıma dönün).'
      };
    }

    return {
      tone: 'emerald' as const,
      step: '3. AŞAMA · DÜŞÜK AKIM NAZAL KANÜLE GEÇİŞE HAZIR',
      desc: 'Hasta Akım ≤ 30 L/dk ve FiO₂ ≤ %35–40 altında stabil! HFNO sonlandırılıp standart düşük akım nazal kanüle (1–3 L/dk; KOAH ise hedef SpO₂ %88–92!) geçilebilir ve 12–24 saat izlenir.'
    };
  }, [flowStr, fio2Str, rrStr, isStable]);

  const boxCls =
    evalRes.tone === 'emerald'
      ? isDark
        ? 'bg-emerald-950/35 border-emerald-700/60 text-emerald-200'
        : 'bg-emerald-50 border-emerald-300 text-emerald-950'
      : evalRes.tone === 'sky'
        ? isDark
          ? 'bg-cyan-950/35 border-cyan-700/60 text-cyan-200'
          : 'bg-cyan-50 border-cyan-300 text-cyan-950'
        : evalRes.tone === 'amber'
          ? isDark
            ? 'bg-amber-950/35 border-amber-700/60 text-amber-200'
            : 'bg-amber-50 border-amber-300 text-amber-950'
          : evalRes.tone === 'rose'
            ? isDark
              ? 'bg-rose-950/35 border-rose-700/60 text-rose-200'
              : 'bg-rose-50 border-rose-300 text-rose-950'
            : isDark
              ? 'bg-slate-950 border-slate-800 text-slate-300'
              : 'bg-slate-50 border-slate-200 text-slate-700';

  const inpCls = `w-full px-3 py-2 rounded-xl border text-xs font-mono font-bold ${
    isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-mono font-bold text-teal-500 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            &quot;ÖNCE FiO₂, SONRA AKIM&quot; ALGORİTMASI
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            İnteraktif HFNO Weaning Hazırlık &amp; Sonraki Adım Değerlendiricisi
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            Mevcut Akım (L/dk)
          </label>
          <input type="text" inputMode="decimal" value={flowStr} onChange={(e) => setFlowStr(e.target.value)} className={inpCls} />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            Mevcut FiO₂ (%)
          </label>
          <input type="text" inputMode="decimal" value={fio2Str} onChange={(e) => setFio2Str(e.target.value)} className={inpCls} />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            Solunum Sayısı (/dk)
          </label>
          <input type="text" inputMode="decimal" value={rrStr} onChange={(e) => setRrStr(e.target.value)} className={inpCls} />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
            4–6 Saattir Stabil &amp; ROX ≥ 4,88?
          </label>
          <select
            value={isStable ? 'yes' : 'no'}
            onChange={(e) => setIsStable(e.target.value === 'yes')}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="yes">Evet (Distres yok, SpO₂ &amp; KB stabil)</option>
            <option value="no">Hayır (Yardımcı kas / oynaklık var)</option>
          </select>
        </div>
      </div>

      <div className={`rounded-xl border p-4 space-y-1.5 ${boxCls}`}>
        <div className="text-sm font-mono font-black">{evalRes.step}</div>
        <p className="text-xs leading-relaxed">{evalRes.desc}</p>
      </div>
    </div>
  );
};

// ============================================================================
// 4. 3-TAB BEDSIDE CALCULATOR SUITE (ROX/ROX-HR, GLOBAL ARDS P/F-S/F-Aa, CYLINDER)
// ============================================================================
const TURKEY_CYLINDERS = [
  { vol: 2, label: '2 L (Kompakt Acil)' },
  { vol: 3, label: '3 L (Hafif Sedye)' },
  { vol: 5, label: '5 L (Orta Sedye Tüpü)' },
  { vol: 10, label: '10 L (Standart Transport)' }
];

export const HfncCalculatorSuite: React.FC<ToolProps> = ({ isDark }) => {
  const [subTab, setSubTab] = useState<'rox' | 'ards_aa' | 'cylinder'>('rox');

  // Tab 1: ROX & ROX-HR
  const [rxHour, setRxHour] = useState<2 | 6 | 12>(2);
  const [rxSpo2, setRxSpo2] = useState<string>('93');
  const [rxFio2, setRxFio2] = useState<string>('60');
  const [rxRr, setRxRr] = useState<string>('28');
  const [rxHr, setRxHr] = useState<string>('108');

  // Tab 2: Global ARDS (2024) S/F, P/F & Age-Adjusted A-a
  const [gaFlow, setGaFlow] = useState<string>('50');
  const [gaSpo2, setGaSpo2] = useState<string>('93');
  const [gaPao2, setGaPao2] = useState<string>('78');
  const [gaFio2, setGaFio2] = useState<string>('55');
  const [gaPaco2, setGaPaco2] = useState<string>('36');
  const [gaAge, setGaAge] = useState<string>('60');

  // Tab 3: Turbine vs O2-Only Cylinder Duration
  const [cyDevice, setCyDevice] = useState<'turbine' | 'o2_only'>('turbine');
  const [cyFlow, setCyFlow] = useState<string>('55');
  const [cyFio2, setCyFio2] = useState<string>('70');
  const [cyVol, setCyVol] = useState<number>(10);
  const [cyBar, setCyBar] = useState<string>('140');

  const roxCalc = useMemo(() => {
    const spo2 = parseTrNum(rxSpo2);
    const fio2Pct = parseTrNum(rxFio2);
    const rr = parseTrNum(rxRr);
    const hr = parseTrNum(rxHr);

    if (
      isNaN(spo2) ||
      isNaN(fio2Pct) ||
      isNaN(rr) ||
      spo2 < 40 ||
      spo2 > 100 ||
      fio2Pct < 21 ||
      fio2Pct > 100 ||
      rr <= 0
    ) {
      return null;
    }

    const fio2 = fio2Pct / 100;
    const sf = spo2 / fio2;
    const rox = sf / rr;
    const roxHr = !isNaN(hr) && hr > 20 ? (rox / hr) * 100 : null;
    const failCut = rxHour === 2 ? 2.85 : rxHour === 6 ? 3.47 : 3.85;
    const ceilingWarn = spo2 > 97 && fio2Pct > 21;

    return {
      spo2,
      fio2Pct,
      rr,
      sf,
      rox,
      roxHr,
      failCut,
      ceilingWarn
    };
  }, [rxHour, rxSpo2, rxFio2, rxRr, rxHr]);

  const ardsCalc = useMemo(() => {
    const flow = parseTrNum(gaFlow);
    const spo2 = parseTrNum(gaSpo2);
    const pao2 = parseTrNum(gaPao2);
    const fio2Pct = parseTrNum(gaFio2);
    const paco2 = parseTrNum(gaPaco2);
    const age = parseTrNum(gaAge);

    if (isNaN(fio2Pct) || fio2Pct < 21 || fio2Pct > 100) return null;
    const fio2 = fio2Pct / 100;

    const pf = !isNaN(pao2) && pao2 > 0 ? pao2 / fio2 : null;
    const ceilingSpo2 = !isNaN(spo2) && spo2 > 97;
    const sf = !isNaN(spo2) && spo2 >= 40 && spo2 <= 100 ? spo2 / fio2 : null;

    const pAlv = !isNaN(paco2) && paco2 > 0 ? fio2 * (760 - 47) - paco2 / 0.8 : null;
    const impossibleBloodGas = pAlv !== null && !isNaN(pao2) && pao2 > pAlv + 2;
    const aaGrad =
      pAlv !== null && !isNaN(pao2) && pao2 > 0 && !impossibleBloodGas ? Math.max(0, pAlv - pao2) : null;
    const expectedMaxAa = !isNaN(age) && age >= 0 ? age / 4 + 4 : null;

    const meetsGlobalArdsFlow = !isNaN(flow) && flow >= 30;
    const meetsGlobalArdsOx =
      (pf !== null && pf <= 300) || (sf !== null && !ceilingSpo2 && sf <= 315);

    return {
      flow,
      pf,
      sf,
      ceilingSpo2,
      aaGrad,
      expectedMaxAa,
      impossibleBloodGas,
      meetsGlobalArdsFlow,
      meetsGlobalArdsOx
    };
  }, [gaFlow, gaSpo2, gaPao2, gaFio2, gaPaco2, gaAge]);

  const cylCalc = useMemo(() => {
    const flow = parseTrNum(cyFlow);
    const fio2Pct = parseTrNum(cyFio2);
    const bar = parseTrNum(cyBar);

    if (isNaN(flow) || isNaN(fio2Pct) || isNaN(bar) || flow <= 0 || fio2Pct < 21 || fio2Pct > 100 || bar < 0) {
      return null;
    }

    const fio2 = fio2Pct / 100;
    const o2DrawLpm =
      cyDevice === 'turbine' ? (flow * (fio2 - 0.21)) / 0.79 : flow;
    const usableBar = Math.max(0, bar - 20);
    const usableLiters = cyVol * usableBar;
    const isRoomAirTurbine = cyDevice === 'turbine' && o2DrawLpm <= 0.05;
    const minutes = !isRoomAirTurbine && o2DrawLpm > 0 ? Math.floor(usableLiters / o2DrawLpm) : Infinity;

    return {
      flow,
      fio2Pct,
      bar,
      o2DrawLpm,
      usableBar,
      usableLiters,
      isRoomAirTurbine,
      minutes
    };
  }, [cyDevice, cyFlow, cyFio2, cyVol, cyBar]);

  const inpCls = `w-full px-3 py-2 rounded-xl border text-xs font-mono font-bold ${
    isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-500 flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            ROCA 2019 · GOH ROX-HR 2020 · MATTHAY GLOBAL ARDS 2024 · BOYLE YASASI
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            3 Sekmeli HFNO Yatak Başı Hesaplayıcı Stüdyosu
          </h3>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          { id: 'rox' as const, label: '1 · ROX & ROX-HR İndeksi' },
          { id: 'ards_aa' as const, label: '2 · 2024 Global ARDS & A-a' },
          { id: 'cylinder' as const, label: '3 · Saf O₂ & Transport Tüp Süresi' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3 py-2.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
              subTab === t.id
                ? 'bg-cyan-600 border-cyan-500 text-white shadow-xs'
                : isDark
                  ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* SUB-TAB 1: ROX & ROX-HR */}
      {subTab === 'rox' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                İzlem Saati
              </label>
              <select
                value={rxHour}
                onChange={(e) => setRxHour(Number(e.target.value) as 2 | 6 | 12)}
                className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
                  isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              >
                <option value={2}>2. Saat (&lt; 2,85)</option>
                <option value={6}>6. Saat (&lt; 3,47)</option>
                <option value={12}>12. Saat (&lt; 3,85)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">SpO₂ (%)</label>
              <input type="text" inputMode="decimal" value={rxSpo2} onChange={(e) => setRxSpo2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">FiO₂ (%)</label>
              <input type="text" inputMode="decimal" value={rxFio2} onChange={(e) => setRxFio2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">SS (/dk)</label>
              <input type="text" inputMode="decimal" value={rxRr} onChange={(e) => setRxRr(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                KH (/dk · ROX-HR)
              </label>
              <input type="text" inputMode="decimal" value={rxHr} onChange={(e) => setRxHr(e.target.value)} className={inpCls} />
            </div>
          </div>

          {roxCalc ? (
            <div className="space-y-3">
              {roxCalc.ceilingWarn && (
                <div
                  className={`rounded-xl border p-3 text-xs flex items-start gap-2 ${
                    isDark
                      ? 'bg-amber-950/40 border-amber-700/60 text-amber-200'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  <span>
                    <strong>SpO₂ &gt; %97 Tavan Etkisi Uyarısı:</strong> Oksihemoglobin ayrışma eğrisi düzleştiği için SpO₂ %{fmtTr(roxCalc.spo2, 0)} iken gerçek PaO₂ düşüşü maskelenebilir ve S/F ile ROX <strong>yanıltıcı yüksek</strong> çıkabilir! FiO₂’yi hedef SpO₂ (%92–96) aralığına titre ederek ROX’u yeniden hesaplayın.
                  </span>
                </div>
              )}

              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  roxCalc.rox >= 4.88
                    ? isDark
                      ? 'bg-emerald-950/35 border-emerald-700/60'
                      : 'bg-emerald-50 border-emerald-300'
                    : roxCalc.rox < roxCalc.failCut
                      ? isDark
                        ? 'bg-rose-950/40 border-rose-700/60'
                        : 'bg-rose-50 border-rose-300'
                      : isDark
                        ? 'bg-amber-950/35 border-amber-700/60'
                        : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className={`text-lg font-mono font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    ROX ({rxHour}. Saat): {fmtTr(roxCalc.rox, 2)}
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono font-bold">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-900/10 dark:bg-white/10">
                      S/F = {fmtTr(roxCalc.sf, 0)}
                    </span>
                    {roxCalc.roxHr !== null && (
                      <span
                        className={`px-2.5 py-0.5 rounded-md ${
                          roxCalc.roxHr < 6.8
                            ? 'bg-rose-500/20 text-rose-700 dark:text-rose-200'
                            : 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                        }`}
                      >
                        ROX-HR = {fmtTr(roxCalc.roxHr, 2)} {roxCalc.roxHr < 6.8 ? '(<6,80 Taşikardi Riski!)' : '(≥6,80)'}
                      </span>
                    )}
                  </div>
                </div>

                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  {roxCalc.rox >= 4.88 ? (
                    <>
                      <strong>Düşük Başarısızlık Riski (≥ 4,88):</strong> HFNO başarısı yüksek olasılıklı.
                      {roxCalc.roxHr !== null && roxCalc.roxHr < 6.8
                        ? ' Ancak ROX-HR < 6,80 (taşikardi belirgin!): Ateş, sepsis, hipovolemi veya gizli yorgunluğu dışlayın.'
                        : ' Mevcut destekle devam edilip uygun zamanda FiO₂ azaltma fazına geçilebilir.'}
                    </>
                  ) : roxCalc.rox < roxCalc.failCut ? (
                    <>
                      <strong>YÜKSEK BAŞARISIZLIK / ENTÜBASYON ALARMI ({rxHour}. saat eşiği &lt; {fmtTr(roxCalc.failCut, 2)}):</strong> Roca (2019) ve Kang (2015) uyarınca gecikmiş entübasyon mortalitesini önlemek için acil kıdemli değerlendirmesi ve erken kontrollü entübasyon hazırlığı yapılmalıdır!
                    </>
                  ) : (
                    <>
                      <strong>Ara / Gri Zon ({fmtTr(roxCalc.failCut, 2)} – 4,87):</strong> Akımı 50–60 L/dk’ya çıkarın, ağız kapalı solunumu ve uygun hastada uyanık pron pozisyonu sağlayın; 1–2 saat içinde ROX’u tekrarlayın. ROX düşüş trendindeyse veya ROX-HR &lt; 6,80 ise eskalasyonu geciktirmeyin!
                    </>
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400">Geçerli SpO₂ (%40–100), FiO₂ (%21–100) ve SS (&gt;0) giriniz.</div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: 2024 GLOBAL ARDS & A-a GRADIENT */}
      {subTab === 'ards_aa' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">Akım (L/dk)</label>
              <input type="text" inputMode="decimal" value={gaFlow} onChange={(e) => setGaFlow(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">SpO₂ (%)</label>
              <input type="text" inputMode="decimal" value={gaSpo2} onChange={(e) => setGaSpo2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">PaO₂ (mmHg)</label>
              <input type="text" inputMode="decimal" value={gaPao2} onChange={(e) => setGaPao2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">FiO₂ (%)</label>
              <input type="text" inputMode="decimal" value={gaFio2} onChange={(e) => setGaFio2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">PaCO₂ (mmHg)</label>
              <input type="text" inputMode="decimal" value={gaPaco2} onChange={(e) => setGaPaco2(e.target.value)} className={inpCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">Yaş (Yıl)</label>
              <input type="text" inputMode="decimal" value={gaAge} onChange={(e) => setGaAge(e.target.value)} className={inpCls} />
            </div>
          </div>

          {ardsCalc && (
            <div className="space-y-3">
              {ardsCalc.impossibleBloodGas && (
                <div className="rounded-xl border border-rose-500/60 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>
                    <strong>Fizyolojik Uyumsuz Girdi (PaO₂ &gt; PAO₂):</strong> Girilen FiO₂ ve PaCO₂ düzeyinde alveoler PAO₂, arteriyel PaO₂’den düşük hesaplandı. Lütfen FiO₂ (%) ve kan gazı değerlerini kontrol edin.
                  </span>
                </div>
              )}

              {ardsCalc.ceilingSpo2 && (
                <div className="rounded-xl border border-amber-500/60 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  <span>
                    <strong>2024 Global ARDS Kuralı (Matthay AJRCCM 2024):</strong> SpO₂ &gt; %97 iken S/F oranı tanı kriteri olarak <strong>kullanılamaz</strong>; değerlendirmeyi arteriyel PaO₂/FiO₂ üzerinden yapın veya FiO₂’yi azaltın.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-bold text-slate-400">PaO₂ / FiO₂ Oranı</div>
                  <div className={`text-lg font-mono font-black mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {ardsCalc.pf !== null ? `${fmtTr(ardsCalc.pf, 0)} mmHg` : '—'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {ardsCalc.pf === null
                      ? 'PaO₂ girilmedi'
                      : ardsCalc.pf <= 100
                        ? 'Ağır Hipoksemi (≤ 100)'
                        : ardsCalc.pf <= 200
                          ? 'Orta Hipoksemi (101–200)'
                          : ardsCalc.pf <= 300
                            ? 'Hafif Hipoksemi (201–300)'
                            : 'Normal (> 300)'}
                  </div>
                </div>

                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-bold text-slate-400">SpO₂ / FiO₂ Oranı</div>
                  <div className={`text-lg font-mono font-black mt-0.5 ${isDark ? 'text-cyan-300' : 'text-cyan-800'}`}>
                    {ardsCalc.sf !== null ? fmtTr(ardsCalc.sf, 0) : '—'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {ardsCalc.ceilingSpo2
                      ? 'SpO₂ > %97 (Geçersiz tavan!)'
                      : ardsCalc.sf !== null && ardsCalc.sf <= 148
                        ? '≤ 148 (P/F ≤ 100 eşdeğeri)'
                        : ardsCalc.sf !== null && ardsCalc.sf <= 315
                          ? '≤ 315 (Global ARDS eşiği)'
                          : '> 315'}
                  </div>
                </div>

                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-bold text-slate-400">A-a O₂ Gradienti</div>
                  <div className={`text-lg font-mono font-black mt-0.5 ${isDark ? 'text-teal-300' : 'text-teal-800'}`}>
                    {ardsCalc.aaGrad !== null ? `${fmtTr(ardsCalc.aaGrad, 1)} mmHg` : '—'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {ardsCalc.expectedMaxAa !== null
                      ? `Yaşa göre beklenen üst sınır: ~${fmtTr(ardsCalc.expectedMaxAa, 0)} mmHg`
                      : 'Deniz seviyesi (760 mmHg)'}
                  </div>
                </div>
              </div>

              <div
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  ardsCalc.meetsGlobalArdsFlow && ardsCalc.meetsGlobalArdsOx
                    ? isDark
                      ? 'bg-cyan-950/35 border-cyan-700/60 text-cyan-200'
                      : 'bg-cyan-50 border-cyan-300 text-cyan-950'
                    : isDark
                      ? 'bg-slate-950/70 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>2024 Yeni Küresel ARDS Değerlendirmesi: </strong>
                {ardsCalc.meetsGlobalArdsFlow && ardsCalc.meetsGlobalArdsOx
                  ? `HFNO akımı ≥ 30 L/dk (${fmtTr(ardsCalc.flow, 0)} L/dk) altında oksijenasyon kriteri (P/F ≤ 300 veya S/F ≤ 315) KARŞILANIYOR! Akut başlangıç (≤7 gün) ve görüntülemede (grafi/BT veya akciğer USG bilateral B-çizgileri/konsolidasyon) kardiyojenik olmayan bilateral opasite varsa entübasyon beklenmeden "Non-Entübe ARDS" tanısı konur.`
                  : !ardsCalc.meetsGlobalArdsFlow
                    ? 'Non-entübe ARDS tanısı için HFNO akımının en az ≥ 30 L/dk (veya NIV/CPAP PEEP ≥ 5 cmH₂O) olması gerekir.'
                    : 'Mevcut P/F ve S/F değerleri ARDS hipoksemi eşiğinin (>300 / >315) üzerindedir.'}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: PURE O2 CONSUMPTION & CYLINDER DURATION */}
      {subTab === 'cylinder' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Cihaz Çalışma Prensibi (Kritik!)
              </label>
              <select
                value={cyDevice}
                onChange={(e) => setCyDevice(e.target.value as 'turbine' | 'o2_only')}
                className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${
                  isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              >
                <option value="turbine">Türbinli HFNO (Airvo vb. — Oda Havasını Çeker)</option>
                <option value="o2_only">Hava Hattı Yok / Yalnız %100 O₂ Kaynağından Sürüş</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Toplam Akım (L/dk)
              </label>
              <input type="text" inputMode="decimal" value={cyFlow} onChange={(e) => setCyFlow(e.target.value)} className={inpCls} />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                FiO₂ (%) {cyDevice === 'o2_only' ? '(Sabit %100)' : ''}
              </label>
              <input
                type="text"
                inputMode="decimal"
                disabled={cyDevice === 'o2_only'}
                value={cyDevice === 'o2_only' ? '100' : cyFio2}
                onChange={(e) => setCyFio2(e.target.value)}
                className={`${inpCls} ${cyDevice === 'o2_only' ? 'opacity-60 cursor-not-allowed' : ''}`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Manometre (Bar)
              </label>
              <input type="text" inputMode="decimal" value={cyBar} onChange={(e) => setCyBar(e.target.value)} className={inpCls} />
            </div>
          </div>

          {/* Cylinder Size Quick Pills (aligned with Module 01: 2L, 3L, 5L, 10L) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Tüp Su Hacmi:</span>
            {TURKEY_CYLINDERS.map((c) => (
              <button
                key={c.vol}
                type="button"
                onClick={() => setCyVol(c.vol)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold cursor-pointer transition-colors ${
                  cyVol === c.vol
                    ? 'bg-cyan-600 border-cyan-500 text-white'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {cylCalc && (
            <div className="space-y-3">
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  cylCalc.usableBar <= 0 || cylCalc.minutes < 25
                    ? isDark
                      ? 'bg-rose-950/40 border-rose-700/60'
                      : 'bg-rose-50 border-rose-300'
                    : cylCalc.minutes < 45
                      ? isDark
                        ? 'bg-amber-950/35 border-amber-700/60'
                        : 'bg-amber-50 border-amber-300'
                      : isDark
                        ? 'bg-emerald-950/35 border-emerald-700/60'
                        : 'bg-emerald-50 border-emerald-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className={`text-lg font-mono font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {cylCalc.usableBar <= 0
                      ? 'TÜP REZERV SINIRINDA (≤ 20 bar)!'
                      : cylCalc.isRoomAirTurbine
                        ? 'Saf O₂ Tüketimi: 0 L/dk (Oda Havası)'
                        : `Tahmini Güvenli Süre: ~${cylCalc.minutes} dakika`}
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-slate-900/10 dark:bg-white/10">
                    Tüpten Çekilen Saf O₂: {fmtTr(cylCalc.o2DrawLpm, 1)} L/dk ({fmtTr(cylCalc.o2DrawLpm * 60, 0)} L/sa)
                  </span>
                </div>

                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  Kullanılabilir O₂ (20 bar güvenlik rezervi düşülmüş):{' '}
                  <strong>
                    {cyVol} L × ({fmtTr(cylCalc.bar, 0)} − 20 bar) = {fmtTr(cylCalc.usableLiters, 0)} Litre
                  </strong>
                  .{' '}
                  {cylCalc.minutes < 25 && !cylCalc.isRoomAirTurbine && (
                    <strong>
                      KRİTİK KISA SÜRE (&lt; 25 dk)! Tek tüple BT/ameliyathane transportuna kesinlikle çıkmayın; en az 2 adet tam dolu (200 bar) 10 L tüp alın!
                    </strong>
                  )}
                </p>
              </div>

              {/* Mandatory UPS / Blender Physics Warning */}
              <div
                className={`rounded-xl border p-3 text-xs leading-relaxed flex items-start gap-2.5 ${
                  isDark ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <BatteryWarning className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                <span>
                  {cyDevice === 'turbine' ? (
                    <>
                      <strong>Türbinli Cihaz Transport Uyarısı:</strong>{' '}
                      <code className="font-mono">Saf O₂ = Akım × (FiO₂ − 0,21) / 0,79</code> formülü yalnızca oda havasını kendi motoruyla çeken türbinli cihazlar için geçerlidir. <strong>Fiş çekildiği anda kesintisiz güç kaynağı (UPS / batarya) yoksa türbin durur ve akım sıfırlanır!</strong>
                    </>
                  ) : (
                    <>
                      <strong>Duvar Blenderi / Sadece O₂ Kaynağı Uyarısı:</strong> Basınçlı tıbbi hava tüpü olmayan sedye transportunda pnömatik duvar blenderi çalışmaz (basınç farkı alarmı verir ve ayrıca sürekli 1–3 L/dk <em>bleed</em> gazı harcar); yalnızca O₂ tüpünden sürülen sistemlerde tüm akım saf O₂ tüpünden çekilir!
                    </>
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
