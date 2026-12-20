import React, { useState } from 'react';
import { Droplet, AlertCircle, Info, BookOpen, ChevronUp, ChevronDown, ArrowRight } from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, updateHashRoute } from '../../utils/deepLink';

interface WeightFluidCalculatorProps {
  isDark: boolean;
}

/**
 * Doz Ağırlığı, TV & 4-2-1 Sıvı Hesaplayıcısı
 * @param {Object} params - Hesaplama parametreleri
 * @param {string|number} params.height - Boy (cm veya inç)
 * @param {string|number} params.weight - Kilo (kg veya lb)
 * @param {boolean} [params.isMale=true] - Erkek ise true, Kadın ise false
 * @param {boolean} [params.isMetric=true] - Metrik (cm/kg) ise true, İmperial (inç/lb) ise false
 */
export function calculateWeightAndVentilation({
  height,
  weight,
  isMale = true,
  isMetric = true,
}: {
  height: string | number;
  weight: string | number;
  isMale?: boolean;
  isMetric?: boolean;
}) {
  // 1. Birim Dönüşümleri ve negatif/boş girdi koruması
  const rawH = parseFloat(String(height));
  const rawW = parseFloat(String(weight));
  const hCm = Number.isFinite(rawH) && rawH > 0 ? (isMetric ? rawH : rawH * 2.54) : 0;
  const wKg = Number.isFinite(rawW) && rawW > 0 ? (isMetric ? rawW : rawW * 0.45359237) : 0;

  // Pediatrik / kısa boy ayrımı: Devine / ARDSnet yalnızca erişkinlerde valide edilmiştir
  const isPediatricHeight = hCm > 0 && hCm < 140;
  const isAdultHeight = hCm >= 140;
  const isShortAdultStature = hCm >= 140 && hCm < 152.4;

  // 2. İdeal Kilo (IBW - Devine) & Öngörülen Kilo (PBW - ARDSnet)
  // Portalın ImvCalculatorsAndMonitor.tsx modülü ile tam uyumlu: (50 / 45.5) + 0.91 * (hCm - 152.4)
  let ibw = 0;
  if (isAdultHeight) {
    const rawIbw = (isMale ? 50.0 : 45.5) + 0.91 * (hCm - 152.4);
    ibw = Math.max(25.0, rawIbw);
  }
  const pbw = ibw;

  // 3. Vücut Kitle İndeksi (VKİ / BMI)
  const bmi = hCm > 0 && wKg > 0 ? wKg / Math.pow(hCm / 100.0, 2) : 0;

  let bmiCategory = '';
  let bmiColor = '';
  if (bmi > 0) {
    if (isPediatricHeight) {
      bmiCategory = 'Pediatrik (Yaşa Göre Persentil Kullanın)';
      bmiColor = '#0288D1';
    } else if (bmi < 18.5) { bmiCategory = 'Zayıf'; bmiColor = '#0288D1'; }
    else if (bmi < 25.0) { bmiCategory = 'Normal'; bmiColor = '#2E7D32'; }
    else if (bmi < 30.0) { bmiCategory = 'Fazla Kilolu'; bmiColor = '#EF6C00'; }
    else if (bmi < 35.0) { bmiCategory = 'Obezite (Sınıf 1)'; bmiColor = '#C62828'; }
    else if (bmi < 40.0) { bmiCategory = 'Obezite (Sınıf 2)'; bmiColor = '#B71C1C'; }
    else { bmiCategory = 'Obezite (Sınıf 3 - Morbid)'; bmiColor = '#880E4F'; }
  }

  // 4. Düzeltilmiş Kilo (AdjBW - Adjusted Body Weight)
  // Yalnızca erişkinde gerçek kilo, İdeal kilonun %120'sinden fazlaysa hesaplanır
  const isBmiObese = isAdultHeight && bmi >= 30;
  const isAdjustedActive = isAdultHeight && wKg > 0 && ibw > 0 && wKg > ibw * 1.2;
  const adjBw = isAdjustedActive ? ibw + 0.4 * (wKg - ibw) : wKg;

  // 5. Tidal Volüm Hesaplamaları
  // Erişkinde PBW üzerinden; pediatrik boyda (< 140 cm) gerçek kilo (wKg) üzerinden 6–8 mL/kg
  const tvWeightBase = isAdultHeight ? pbw : isPediatricHeight ? wKg : 0;
  const normalTvMin = tvWeightBase * 6;
  const normalTvMax = tvWeightBase * 8;
  const ardsTvMin = tvWeightBase * 4;
  const ardsTvMax = tvWeightBase * 6;

  // 6. İdame Sıvı Hesabı (“4-2-1” Kuralı / Holliday-Segar)
  // AdjBW yalnızca gerçekten aktifse (wKg > 1.2 * IBW) kullanılır — aksi halde gerçek kilo (wKg)
  const fluidUsesAdjBw = isAdjustedActive;
  const fluidWeightVal = fluidUsesAdjBw ? adjBw : wKg;

  let fluidHourly = 0;
  let fluidFormulaBreakdown = '';
  if (fluidWeightVal > 0) {
    if (fluidWeightVal <= 10) {
      fluidHourly = fluidWeightVal * 4;
      fluidFormulaBreakdown = `${fluidWeightVal.toFixed(1)} kg × 4 mL/kg/saat = ${fluidHourly.toFixed(1)} mL/saat`;
    } else if (fluidWeightVal <= 20) {
      const tier1 = 10 * 4;
      const tier2 = (fluidWeightVal - 10) * 2;
      fluidHourly = tier1 + tier2;
      fluidFormulaBreakdown = `İlk 10 kg için 40 mL + ${(fluidWeightVal - 10).toFixed(1)} kg × 2 mL (${tier2.toFixed(1)} mL) = ${fluidHourly.toFixed(1)} mL/saat`;
    } else {
      const tier1 = 40;
      const tier2 = 20;
      const tier3 = (fluidWeightVal - 20) * 1;
      fluidHourly = tier1 + tier2 + tier3;
      fluidFormulaBreakdown = `İlk 10 kg için 40 mL + 10-20 kg için 20 mL + Kalan ${(fluidWeightVal - 20).toFixed(1)} kg için ${tier3.toFixed(1)} mL = ${fluidHourly.toFixed(1)} mL/saat`;
    }
  }

  const fluidDaily = fluidHourly * 24;

  return {
    hCm,
    wKg,
    isAdultHeight,
    isPediatricHeight,
    isShortAdultStature,
    ibw: isAdultHeight ? ibw.toFixed(1) : '—',
    bmi: bmi > 0 ? bmi.toFixed(1) : '—',
    bmiCategory,
    bmiColor,
    pbw: isAdultHeight ? pbw.toFixed(1) : '—',
    adjBw: wKg > 0 ? adjBw.toFixed(1) : '—',
    isAdjustedActive,
    isBmiObese,
    fluidUsesAdjBw,
    fluidWeightUsed: fluidWeightVal > 0 ? fluidWeightVal.toFixed(1) : '0.0',
    fluidHourly: (Math.round(fluidHourly * 10) / 10).toFixed(1),
    fluidDaily: Math.round(fluidDaily),
    fluidFormulaBreakdown,
    normalTv: tvWeightBase > 0 ? `${Math.round(normalTvMin)} - ${Math.round(normalTvMax)} mL` : '—',
    ardsTv: tvWeightBase > 0 ? `${Math.round(ardsTvMin)} - ${Math.round(ardsTvMax)} mL` : '—',
  };
}

export const WeightFluidCalculator: React.FC<WeightFluidCalculatorProps> = ({ isDark }) => {
  const [calcHeight, setCalcHeight] = useState<string>('175');
  const [calcWeight, setCalcWeight] = useState<string>('75');
  const [calcIsMale, setCalcIsMale] = useState<boolean>(true);
  const [showFluidReferences, setShowFluidReferences] = useState<boolean>(false);

  const calcResults = calculateWeightAndVentilation({
    height: calcHeight,
    weight: calcWeight,
    isMale: calcIsMale,
    isMetric: true,
  });

  const quickLinks: { label: string; badge: string; toolId: string; subId?: string }[] = [
    { label: 'İnvaziv Mekanik Ventilasyon (PBW / TV)', badge: 'Ventilasyon', toolId: 'mechanical-ventilation', subId: 'imv' },
    { label: 'Erişkin Pre-op Açlık (2-6-8)', badge: 'Preop', toolId: 'preop', subId: 'adult-fasting' },
    { label: 'Pediatrik Pre-op Açlık (6-4-3-1)', badge: 'Preop', toolId: 'preop', subId: 'pediatric-fasting' },
    { label: 'Pulmoner Risk (ARISCAT)', badge: 'Preop', toolId: 'preop', subId: 'pulmonary-risk' },
  ];

  return (
    <div className={`rounded-xl border p-6 space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
    }`}>
      <div className={`border-b pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
        isDark ? 'border-slate-800' : 'border-slate-100'
      }`}>
        <div>
          <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Doz Ağırlığı, TV &amp; 4-2-1 Sıvı
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            İdeal Kilo (IBW Devine), Öngörülen Kilo (PBW), VKİ, Düzeltilmiş Kilo (AdjBW), Koruyucu Ventilasyon Tidal Volümü ve İdame Sıvı Hızı.
          </p>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Cinsiyet
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCalcIsMale(true)}
              className={`py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                calcIsMale
                  ? isDark ? 'bg-teal-500/20 border-teal-500 text-teal-300 font-semibold' : 'bg-teal-50 border-teal-600 text-teal-900 font-semibold'
                  : isDark ? 'border-slate-700 text-slate-400 hover:bg-slate-800' : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Erkek
            </button>
            <button
              type="button"
              onClick={() => setCalcIsMale(false)}
              className={`py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                !calcIsMale
                  ? isDark ? 'bg-teal-500/20 border-teal-500 text-teal-300 font-semibold' : 'bg-teal-50 border-teal-600 text-teal-900 font-semibold'
                  : isDark ? 'border-slate-700 text-slate-400 hover:bg-slate-800' : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Kadın
            </button>
          </div>
        </div>

        <div>
          <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Boy (cm)
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={calcHeight}
            onChange={(e) => setCalcHeight(e.target.value)}
            placeholder="175"
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono tabular-nums ${
              isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
            }`}
          />
        </div>

        <div>
          <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Kilo (kg)
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={calcWeight}
            onChange={(e) => setCalcWeight(e.target.value)}
            placeholder="75"
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono tabular-nums ${
              isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
            }`}
          />
        </div>
      </div>

      {/* Pediatrik (< 140 cm) veya Kısa Erişkin Boy (< 152.4 cm) Güvenlik Uyarısı */}
      {calcResults.isPediatricHeight && (
        <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
          isDark ? 'bg-sky-500/10 border-sky-500/30 text-sky-200' : 'bg-sky-50 border-sky-200 text-sky-900'
        }`}>
          <AlertCircle className="w-4 h-4 shrink-0 text-sky-500 mt-0.5" />
          <span>
            <strong>Pediatrik Boy Modu (&lt; 140 cm):</strong> Erişkin Devine IBW / ARDSnet PBW formülü çocuklarda <strong>kullanılmaz</strong> (aşırı tidal volüm / volütravma riski!). Bu nedenle IBW/PBW devre dışı bırakılmış, Tidal Volüm (6–8 &amp; 4–6 mL/kg) ve 4-2-1 İdame Sıvı doğrudan <strong>gerçek vücut ağırlığı ({calcResults.wKg.toFixed(1)} kg)</strong> üzerinden hesaplanmıştır.
          </span>
        </div>
      )}
      {calcResults.isShortAdultStature && (
        <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
          isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}>
          <Info className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
          <span>
            <strong>Kısa Boylu Erişkin (&lt; 152,4 cm):</strong> PBW sabit 50/45,5 kg’a kilitlenmeden doğrudan doğrusal ARDSnet denklemiyle (<code>0,91 × [boy − 152,4]</code>) hesaplanmıştır (portalın İMV modülüyle uyumlu).
          </span>
        </div>
      )}

      {/* Calculation Output Cards */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t ${
        isDark ? 'border-slate-800' : 'border-slate-100'
      }`}>
        {/* 1. IBW & PBW */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          isDark ? 'bg-slate-800/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              İdeal Kilo (IBW / Devine)
            </div>
            <div className={`text-3xl font-bold font-mono mt-1 tabular-nums ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {calcResults.ibw}{' '}
              {calcResults.isAdultHeight && <span className="text-xs font-normal text-slate-500">kg</span>}
            </div>
          </div>
          <div className={`text-[11px] mt-3 pt-2 border-t ${
            isDark ? 'border-slate-700/60 text-slate-400' : 'border-slate-200 text-slate-600'
          }`}>
            {calcResults.isPediatricHeight ? (
              <span className="text-sky-600 dark:text-sky-400 font-medium">Pediatride erişkin Devine/PBW uygulanmaz</span>
            ) : (
              <>
                Öngörülen Kilo (PBW): <strong className="font-mono text-slate-900 dark:text-white">{calcResults.pbw}{calcResults.isAdultHeight ? ' kg' : ''}</strong> (ARDSnet)
              </>
            )}
          </div>
        </div>

        {/* 2. BMI / VKİ */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          isDark ? 'bg-slate-800/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Vücut Kitle İndeksi (VKİ / BMI)
            </div>
            <div className={`text-3xl font-bold font-mono mt-1 tabular-nums ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {calcResults.bmi}{' '}
              {calcResults.bmi !== '—' && <span className="text-xs font-normal text-slate-500">kg/m²</span>}
            </div>
          </div>
          <div className="mt-3 pt-2">
            {calcResults.bmiCategory && (
              <span
                style={{ color: calcResults.bmiColor }}
                className="text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: calcResults.bmiColor }} />
                {calcResults.bmiCategory}
              </span>
            )}
          </div>
        </div>

        {/* 3. Düzeltilmiş Kilo (AdjBW) */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          isDark ? 'bg-slate-800/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Düzeltilmiş Kilo (AdjBW)
            </div>
            <div className={`text-3xl font-bold font-mono mt-1 tabular-nums ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {calcResults.adjBw}{' '}
              {calcResults.adjBw !== '—' && <span className="text-xs font-normal text-slate-500">kg</span>}
            </div>
          </div>
          <div className={`text-[11px] mt-3 pt-2 border-t ${
            isDark ? 'border-slate-700/60' : 'border-slate-200'
          }`}>
            {calcResults.isAdjustedActive ? (
              <span className="text-amber-600 dark:text-amber-400 font-medium">
                Aktif (Gerçek Kilo &gt; %120 IBW → IBW + 0,4 × [TBW − IBW])
              </span>
            ) : (
              <span className="text-slate-500">
                {calcResults.isPediatricHeight ? 'Pediatride gerçek kilo kullanılır' : 'Normal aralık (Gerçek Kilo ≤ %120 IBW)'}
              </span>
            )}
          </div>
        </div>

        {/* 4. Akciğer Koruyucu Ventilasyon (6-8 mL/kg) */}
        <div className={`p-4 rounded-xl border sm:col-span-1 lg:col-span-2 ${
          isDark
            ? 'bg-teal-950/40 border-teal-800/60'
            : 'bg-teal-50/70 border-teal-200/80'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-teal-300' : 'text-teal-800'}`}>
              Akciğer Koruyucu Ventilasyon (Normal TV)
            </span>
            <span className={`text-[11px] font-mono ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
              6 - 8 mL/kg {calcResults.isPediatricHeight ? 'Gerçek Kilo' : 'PBW'}
            </span>
          </div>
          <div className={`text-3xl font-bold font-mono mt-1 tabular-nums ${isDark ? 'text-teal-200' : 'text-teal-900'}`}>
            {calcResults.normalTv}
          </div>
          <div className={`text-[11px] mt-2 ${isDark ? 'text-teal-300/80' : 'text-teal-700'}`}>
            Standart cerrahi vakalarda barotravma ve volütravmayı önleyen koruyucu tidal volüm aralığı.
          </div>
        </div>

        {/* 5. ARDS Ventilasyonu (4-6 mL/kg) */}
        <div className={`p-4 rounded-xl border ${
          isDark
            ? 'bg-rose-950/30 border-rose-900/50'
            : 'bg-rose-50/70 border-rose-200/80'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>
              ARDS Ventilasyonu (Düşük TV)
            </span>
            <span className={`text-[11px] font-mono ${isDark ? 'text-rose-400' : 'text-rose-700'}`}>
              4 - 6 mL/kg {calcResults.isPediatricHeight ? 'Gerçek Kilo' : 'PBW'}
            </span>
          </div>
          <div className={`text-3xl font-bold font-mono mt-1 tabular-nums ${isDark ? 'text-rose-200' : 'text-rose-900'}`}>
            {calcResults.ardsTv}
          </div>
          <div className={`text-[11px] mt-2 ${isDark ? 'text-rose-300/80' : 'text-rose-700'}`}>
            Akut solunum sıkıntısı sendromu (ARDS) ve kompliyansı düşük akciğerlerde hedef aralık.
          </div>
        </div>
      </div>

      {/* 6. İdame Sıvı Hesabı (“4-2-1” Kuralı / Holliday-Segar) */}
      <div className={`p-5 rounded-xl border transition-colors space-y-4 ${
        isDark
          ? 'bg-slate-800/40 border-slate-700/80'
          : 'bg-sky-50/60 border-sky-200/80 shadow-xs'
      }`}>
        {/* Başlık ve Obezite / Kilo Durumu Rozeti */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg ${
              isDark ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-sky-700'
            }`}>
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h4 className={`text-sm font-bold flex items-center gap-2 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                İdame Sıvı Hesabı (“4-2-1” Kuralı)
              </h4>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Holliday-Segar formülü ile saatlik &amp; 24 saatlik parenteral sıvı gereksinimi
              </p>
            </div>
          </div>

          {/* Kullanılan Kilo Rozeti (VKİ ≥ 30 vs > %120 IBW ayrımı doğru etiketli) */}
          <div className="self-start sm:self-auto">
            {calcResults.fluidUsesAdjBw ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                <span>
                  {calcResults.isBmiObese ? 'Obez Hasta (VKİ ≥ 30)' : 'Gerçek Kilo > %120 IBW'}: AdjBW (<strong>{calcResults.fluidWeightUsed} kg</strong>) kullanıldı
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>Gerçek Kilo (<strong>{calcResults.fluidWeightUsed} kg</strong>) kullanıldı</span>
              </div>
            )}
          </div>
        </div>

        {/* AdjBW Kullanım Açıklaması */}
        {calcResults.fluidUsesAdjBw && (
          <div className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
            isDark ? 'bg-amber-950/30 text-amber-300/90 border border-amber-900/40' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}>
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
            <span>
              <strong>Klinik Prensip:</strong> Gerçek ağırlık ideal kilonun %120&apos;sinden fazla olduğu için, aşırı hidrasyon ve kardiyopulmoner yüklenmeyi önlemek amacıyla idame sıvı hızı <strong>Düzeltilmiş Vücut Ağırlığı (AdjBW = {calcResults.fluidWeightUsed} kg)</strong> üzerinden hesaplanmıştır.
            </span>
          </div>
        )}

        {/* Sonuç Kartları: Saatlik + Günlük (24 sa) İdame */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-sky-100 shadow-xs'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                Saatlik İdame Sıvı Hızı
              </span>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                isDark ? 'bg-sky-950 text-sky-400' : 'bg-sky-50 text-sky-700'
              }`}>
                İnfüzyon Hızı
              </span>
            </div>
            <div className={`text-3xl font-bold font-mono mt-2 tabular-nums ${
              isDark ? 'text-sky-200' : 'text-sky-950'
            }`}>
              {calcResults.fluidHourly} <span className="text-base font-normal text-slate-500">mL/saat</span>
            </div>
            <div className={`text-[11px] mt-2 pt-2 border-t ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
            }`}>
              Elektronik infüzyon pompası saatlik akış ayarı
            </div>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-sky-100 shadow-xs'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${isDark ? 'text-teal-300' : 'text-teal-800'}`}>
                Günlük Toplam İdame (24 Saat)
              </span>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                isDark ? 'bg-teal-950 text-teal-400' : 'bg-teal-50 text-teal-700'
              }`}>
                24 sa Hacim
              </span>
            </div>
            <div className={`text-3xl font-bold font-mono mt-2 tabular-nums ${
              isDark ? 'text-teal-200' : 'text-teal-950'
            }`}>
              {calcResults.fluidDaily.toLocaleString('tr-TR')} <span className="text-base font-normal text-slate-500">mL/gün</span>
            </div>
            <div className={`text-[11px] mt-2 pt-2 border-t ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
            }`}>
              Yaklaşık {(calcResults.fluidDaily / 1000).toFixed(2)} L/24 sa bazal idame sıvı gereksinimi
            </div>
          </div>
        </div>

        {/* 4-2-1 Kuralı Kırılım Kutusu */}
        <div className={`p-3.5 rounded-lg border text-xs space-y-1.5 ${
          isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white/80 border-slate-200 text-slate-700'
        }`}>
          <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
            <span>Hesaplama Kırılımı (“4-2-1” Kuralı):</span>
            <span className="font-mono text-[11px] text-teal-600 dark:text-teal-400">
              Hesaplanan Ağırlık: {calcResults.fluidWeightUsed} kg
            </span>
          </div>
          <div className="font-mono text-xs text-teal-700 dark:text-teal-300 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1.5 rounded">
            {calcResults.fluidFormulaBreakdown || '0 mL/saat'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1 text-slate-500 dark:text-slate-400">
            <div>• <strong>0 - 10 kg:</strong> 4 mL/kg/saat</div>
            <div>• <strong>&gt;10 - 20 kg:</strong> 40 mL + 2 mL/kg/saat</div>
            <div>• <strong>&gt;20 kg:</strong> 60 mL + 1 mL/kg/saat</div>
          </div>
        </div>

        {/* Literatür ve Referanslar Açılır Bölüm */}
        <div className={`pt-2 border-t ${isDark ? 'border-slate-700/60' : 'border-sky-200/60'}`}>
          <button
            type="button"
            onClick={() => setShowFluidReferences(!showFluidReferences)}
            className={`flex items-center justify-between w-full text-left text-xs font-medium cursor-pointer transition-colors ${
              isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-teal-500" />
              <span>Literatür, Doğrulama &amp; Referanslar (MdCalc)</span>
            </span>
            {showFluidReferences ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showFluidReferences && (
            <div className={`mt-3 p-3.5 rounded-lg text-[11px] space-y-2.5 ${
              isDark ? 'bg-slate-900/90 border border-slate-800 text-slate-300' : 'bg-white border border-slate-200 text-slate-700'
            }`}>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">Orijinal / Birincil Referans (Original/Primary Reference):</div>
                <div className="italic text-slate-500 dark:text-slate-400 mt-0.5">
                  Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. <em>Pediatrics</em>. 1957;19(5):823–832.
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">Anestezi Validasyonu (Validation):</div>
                <div className="italic text-slate-500 dark:text-slate-400 mt-0.5">
                  Oh TH. Formulas for calculating fluid maintenance requirements. <em>Anesthesiology</em>. 1980; 53:351.
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">Diğer Referanslar (Other References):</div>
                <div className="italic text-slate-500 dark:text-slate-400 mt-0.5">
                  Arya VK. Basics of fluid and blood transfusion therapy in paediatric surgical patients. <em>Indian Journal of Anaesthesia</em>. 2012; 56(5):454-462. doi:10.4103/0019-5049.103960.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* İlişkili Portal Modülleri */}
      <div className={`pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          İlişkili Klinik Araçlar &amp; Protokoller
        </div>
        <div className="flex flex-wrap gap-2">
          {quickLinks.map((lnk) => {
            const href = buildHashHref('arac', lnk.toolId, lnk.subId);
            const routeTarget = lnk.subId ? `${lnk.toolId}&sub=${lnk.subId}` : lnk.toolId;
            return (
              <PortalLink
                key={`${lnk.toolId}-${lnk.subId || ''}`}
                href={href}
                onNavigate={() => updateHashRoute('arac', routeTarget)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-teal-500/50 hover:text-teal-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-700'
                }`}
              >
                <span className="text-[10px] font-mono opacity-70">{lnk.badge}</span>
                <span>{lnk.label}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </PortalLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};
