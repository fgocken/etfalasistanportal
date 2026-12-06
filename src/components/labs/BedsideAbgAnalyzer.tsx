import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Pin,
  PinOff,
  RotateCcw,
  SlidersHorizontal,
  Table2,
  Thermometer,
  Wind,
  XCircle
} from 'lucide-react';
import {
  ABG_PRESETS,
  AbgComparisonSnapshot,
  AbgInputValues,
  AlbuminUnit,
  analyzeAbg,
  DEFAULT_ABG_INPUTS,
  formatSignedTr,
  formatTr,
  GlucoseUnit,
  LactateUnit,
  parseNum,
  SeverityTone,
  UreaMode
} from '../../utils/abgAnalysis';
import { AbgAcidBaseMap } from './AbgAcidBaseMap';
import { AbgDifferentialStage, Stage2FilterTarget } from './AbgDifferentialStage';
import { ShareLinkButton } from '../common/ShareLinkButton';

interface BedsideAbgAnalyzerProps {
  isDark: boolean;
}

export const BedsideAbgAnalyzer: React.FC<BedsideAbgAnalyzerProps> = ({ isDark }) => {
  const [inputs, setInputs] = useState<AbgInputValues>(DEFAULT_ABG_INPUTS);
  const [activePresetId, setActivePresetId] = useState<string>('normal');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [showFootnotes, setShowFootnotes] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [copiedSteps, setCopiedSteps] = useState<boolean>(false);
  const [pinnedBaseline, setPinnedBaseline] = useState<AbgComparisonSnapshot | null>(null);

  const [activeStage, setActiveStage] = useState<'calculator' | 'differential'>('calculator');
  const [stage2Filter, setStage2Filter] = useState<Stage2FilterTarget>('detected');

  const openDifferentialStage = (target: Stage2FilterTarget = 'detected') => {
    setStage2Filter(target);
    setActiveStage('differential');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bedside Ventilator & Deficit Interactive Controls
  const [targetPco2, setTargetPco2] = useState<string>('40');
  const [currentMvLmin, setCurrentMvLmin] = useState<string>('7.0');
  const [patientWeightKg, setPatientWeightKg] = useState<string>('70');

  // Horizontal scroll controls for Quick Clinical Scenarios
  const presetsScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollPresetsLeft, setCanScrollPresetsLeft] = useState<boolean>(false);
  const [canScrollPresetsRight, setCanScrollPresetsRight] = useState<boolean>(false);

  const checkPresetsScroll = () => {
    const el = presetsScrollRef.current;
    if (!el) return;
    setCanScrollPresetsLeft(el.scrollLeft > 4);
    setCanScrollPresetsRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    if (activeStage !== 'calculator') return;
    checkPresetsScroll();
    const el = presetsScrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkPresetsScroll, { passive: true });
    window.addEventListener('resize', checkPresetsScroll);
    return () => {
      el.removeEventListener('scroll', checkPresetsScroll);
      window.removeEventListener('resize', checkPresetsScroll);
    };
  }, [activeStage]);

  const scrollPresets = (direction: 'left' | 'right') => {
    const el = presetsScrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth'
    });
  };

  const handlePresetsWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = presetsScrollRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) {
      el.scrollLeft += e.deltaY;
    }
  };

  const analysis = useMemo(() => analyzeAbg(inputs), [inputs]);

  // Estimated FiO2 Selector (Device + Flow -> auto-fills inputs.fio2)
  type AbgO2DeviceId = 'room_air' | 'nasal_cannula' | 'simple_mask' | 'nrbm' | 'venturi' | 'hfnc_mv';
  const [o2Device, setO2Device] = useState<AbgO2DeviceId>('room_air');
  const [o2FlowInput, setO2FlowInput] = useState<string>('4');
  const [o2VenturiPct, setO2VenturiPct] = useState<number>(28);

  const syncO2DeviceFromFio2 = (fio2Str: string) => {
    const raw = parseNum(fio2Str);
    if (raw === null || raw <= 0) return;
    const normalized = raw > 1 ? raw / 100 : raw;
    const pct = Math.round(normalized * 100);
    if (normalized <= 0.215) {
      setO2Device('room_air');
    } else if (pct === 24 || pct === 28 || pct === 31 || pct === 35) {
      setO2Device('venturi');
      setO2VenturiPct(pct);
    } else {
      setO2Device('hfnc_mv');
    }
  };

  const updateField = <K extends keyof AbgInputValues>(key: K, value: AbgInputValues[K]) => {
    setActivePresetId('');
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleFio2InputChange = (raw: string) => {
    updateField('fio2', raw);
    syncO2DeviceFromFio2(raw);
  };

  const applyPreset = (presetId: string) => {
    const preset = ABG_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const nextInputs: AbgInputValues = { ...DEFAULT_ABG_INPUTS, ...preset.values };
    setActivePresetId(preset.id);
    setInputs(nextInputs);
    syncO2DeviceFromFio2(nextInputs.fio2);

    const nextPco2 = parseNum(nextInputs.pco2);
    if (nextInputs.respChronicity === 'chronic' && nextPco2 !== null && nextPco2 > 48) {
      setTargetPco2(String(Math.max(45, Math.round(nextPco2 - 5))));
    } else {
      setTargetPco2('40');
    }

    if (
      preset.values.glucose ||
      preset.values.bun ||
      preset.values.hb ||
      preset.values.peep ||
      preset.values.urna ||
      preset.values.urk ||
      preset.values.urcl ||
      (preset.values.tempC && preset.values.tempC !== '37.0')
    ) {
      setShowAdvanced(true);
    }
  };

  const handleReset = () => {
    setActivePresetId('normal');
    setInputs(DEFAULT_ABG_INPUTS);
    setTargetPco2('40');
    setCurrentMvLmin('7.0');
    setPatientWeightKg('70');
    setPinnedBaseline(null);
    setO2Device('room_air');
    setO2FlowInput('4');
    setO2VenturiPct(28);
  };

  const handleAlbUnitChange = (nextUnit: AlbuminUnit) => {
    if (nextUnit === inputs.albUnit) return;
    const val = parseNum(inputs.alb);
    const converted =
      val !== null ? String(Number((nextUnit === 'g/L' ? val * 10 : val / 10).toFixed(1))) : inputs.alb;
    setInputs((prev) => ({ ...prev, albUnit: nextUnit, alb: converted }));
  };

  const handleLacUnitChange = (nextUnit: LactateUnit) => {
    if (nextUnit === inputs.lacUnit) return;
    const val = parseNum(inputs.lac);
    const converted =
      val !== null ? String(Number((nextUnit === 'mg/dL' ? val * 9.01 : val / 9.01).toFixed(1))) : inputs.lac;
    setInputs((prev) => ({ ...prev, lacUnit: nextUnit, lac: converted }));
  };

  const handleGlucoseUnitChange = (nextUnit: GlucoseUnit) => {
    if (nextUnit === inputs.glucoseUnit) return;
    const val = parseNum(inputs.glucose);
    const converted =
      val !== null
        ? String(Number((nextUnit === 'mmol/L' ? val / 18.018 : val * 18.018).toFixed(1)))
        : inputs.glucose;
    setInputs((prev) => ({ ...prev, glucoseUnit: nextUnit, glucose: converted }));
  };

  const handleUreaModeChange = (nextMode: UreaMode) => {
    if (nextMode === inputs.ureaMode) return;
    const val = parseNum(inputs.bun);
    const converted =
      val !== null
        ? String(Number((nextMode === 'bun' ? val / 2.14 : val * 2.14).toFixed(1)))
        : inputs.bun;
    setInputs((prev) => ({ ...prev, ureaMode: nextMode, bun: converted }));
  };

  const computeEstimatedFio2 = (device: AbgO2DeviceId, flowVal: number, venturiPct: number) => {
    let pct = 21;
    let warning: string | null = null;

    if (device === 'room_air') {
      pct = 21;
    } else if (device === 'nasal_cannula') {
      if (flowVal <= 0) {
        pct = 21;
      } else {
        pct = Math.round(20 + Math.min(flowVal, 6) * 4);
        if (flowVal > 6) {
          warning = 'Nazal kanülde > 6 L/dk akım FiO₂’yi anlamlı artırmaz (6 L/dk baz alınmıştır).';
        }
      }
    } else if (device === 'simple_mask') {
      if (flowVal < 5) {
        pct = 35;
        warning = 'Basit maskede < 5 L/dk akımda CO₂ geri solunumu (rebreathing) riski doğar! En az 5 L/dk açın.';
      } else {
        pct = Math.round(35 + (Math.min(flowVal, 10) - 5) * 4);
        if (flowVal > 10) {
          warning = 'Basit maskede > 10 L/dk ek FiO₂ artışı sağlamaz; NRBM veya HFNC düşünün.';
        }
      }
    } else if (device === 'nrbm') {
      if (flowVal < 10) {
        pct = 60;
        warning = 'NRBM’de < 10 L/dk akımda rezervuar torbası çöker ve CO₂ birikir! 10–15 L/dk açın.';
      } else {
        pct = Math.round(60 + (Math.min(flowVal, 15) - 10) * 5);
      }
    } else if (device === 'venturi') {
      pct = venturiPct;
    } else {
      const current = parseNum(inputs.fio2);
      pct = current !== null ? Math.round((current > 1 ? current : current * 100)) : 40;
      pct = Math.min(100, Math.max(21, pct));
    }

    return {
      pct,
      decimalStr: (pct / 100).toFixed(2),
      warning,
    };
  };

  const o2FlowNum = Math.max(0, parseFloat(o2FlowInput.replace(',', '.')) || 0);
  const o2Estimate = computeEstimatedFio2(o2Device, o2FlowNum, o2VenturiPct);

  const handleSelectO2Device = (nextDevice: AbgO2DeviceId) => {
    setO2Device(nextDevice);
    let nextFlowStr = o2FlowInput;
    if (nextDevice === 'nasal_cannula') nextFlowStr = '4';
    else if (nextDevice === 'simple_mask') nextFlowStr = '6';
    else if (nextDevice === 'nrbm') nextFlowStr = '15';

    if (nextFlowStr !== o2FlowInput) {
      setO2FlowInput(nextFlowStr);
    }

    if (nextDevice === 'hfnc_mv') {
      const cur = parseNum(inputs.fio2);
      if (cur === null || cur <= 0.21) {
        updateField('fio2', '0.40');
      }
      return;
    }

    const est = computeEstimatedFio2(nextDevice, parseFloat(nextFlowStr) || 0, o2VenturiPct);
    updateField('fio2', est.decimalStr);
  };

  const handleO2FlowChange = (raw: string) => {
    setO2FlowInput(raw);
    const num = Math.max(0, parseFloat(raw.replace(',', '.')) || 0);
    const est = computeEstimatedFio2(o2Device, num, o2VenturiPct);
    updateField('fio2', est.decimalStr);
  };

  const handleSelectVenturiPct = (pct: number) => {
    setO2VenturiPct(pct);
    updateField('fio2', (pct / 100).toFixed(2));
  };

  const copyTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyReport = async () => {
    if (!analysis.copyReport) return;
    const ok = await copyTextToClipboard(analysis.copyReport);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleCopyStepsReport = async () => {
    if (!analysis.stepsCopyReport) return;
    const ok = await copyTextToClipboard(analysis.stepsCopyReport);
    if (ok) {
      setCopiedSteps(true);
      setTimeout(() => setCopiedSteps(false), 1800);
    }
  };

  const toggleBaselinePin = () => {
    if (!analysis.valid) return;
    if (pinnedBaseline) {
      setPinnedBaseline(null);
    } else {
      setPinnedBaseline(analysis.snapshot);
    }
  };

  // Interactive MV calculation based on user target PaCO2
  const mvCalc = useMemo(() => {
    const tPco2 = parseNum(targetPco2);
    const curMv = parseNum(currentMvLmin);
    if (!analysis.valid || !tPco2 || tPco2 <= 10 || tPco2 >= 100) return null;
    const requiredFactor = analysis.pco2 / tPco2;
    const pctDelta = (requiredFactor - 1) * 100;
    const targetMv = curMv && curMv > 0 ? curMv * requiredFactor : null;
    return {
      targetPco2: tPco2,
      pctDelta,
      targetMv
    };
  }, [analysis.valid, analysis.pco2, targetPco2, currentMvLmin]);

  // Interactive NaHCO3 Deficit estimation (0.4 * weight * (targetHCO3 - currentHCO3))
  // Only clinically safe when acidemic (pH < 7.35), HCO3 < 20, and metabolic acidosis is present
  const bicarbCalc = useMemo(() => {
    const wt = parseNum(patientWeightKg);
    if (!analysis.valid || !wt || wt <= 0) {
      return { kind: 'invalid' as const };
    }
    const hasMetabolicAcidosis = analysis.disorders.some((d) => d.key === 'mA');
    if (analysis.ph >= 7.35 && analysis.hco3 < 22) {
      return { kind: 'alkalemia_risk' as const };
    }
    if (!hasMetabolicAcidosis && analysis.hco3 < 22) {
      return { kind: 'no_metabolic_acidosis' as const };
    }
    if (analysis.hco3 >= 22) {
      return { kind: 'normal_hco3' as const };
    }
    if (analysis.hco3 >= 20) {
      return { kind: 'mild_deficit' as const };
    }
    const targetHco3 = 20;
    const deficit = 0.4 * wt * (targetHco3 - analysis.hco3);
    return {
      kind: 'ready' as const,
      deficit,
      halfDose: deficit * 0.5,
      targetHco3
    };
  }, [analysis.valid, analysis.ph, analysis.hco3, analysis.disorders, patientWeightKg]);

  const inputBaseClass = `w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/50 ${
    isDark
      ? 'bg-slate-950/70 border-slate-700/80 text-slate-100 placeholder:text-slate-600'
      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
  }`;

  const labelTextClass = `block text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`;
  const helperTextClass = `block text-[11px] mt-0.5 font-mono tabular-nums ${isDark ? 'text-slate-500' : 'text-slate-400'}`;

  const renderToneIcon = (tone: SeverityTone, sizeClass = 'w-4 h-4') => {
    if (tone === 'bad') return <XCircle className={`${sizeClass} text-rose-500 shrink-0`} />;
    if (tone === 'warn') return <AlertTriangle className={`${sizeClass} text-amber-500 shrink-0`} />;
    if (tone === 'ok') return <CheckCircle2 className={`${sizeClass} text-emerald-500 shrink-0`} />;
    return <Activity className={`${sizeClass} text-slate-400 shrink-0`} />;
  };

  const verdictStyle = (tone: SeverityTone) => {
    if (tone === 'bad') {
      return isDark
        ? 'bg-rose-950/35 border-rose-800/70 text-rose-100'
        : 'bg-rose-50/90 border-rose-200 text-rose-950';
    }
    if (tone === 'warn') {
      return isDark
        ? 'bg-amber-950/30 border-amber-800/70 text-amber-100'
        : 'bg-amber-50/90 border-amber-200 text-amber-950';
    }
    if (tone === 'ok') {
      return isDark
        ? 'bg-emerald-950/30 border-emerald-800/70 text-emerald-100'
        : 'bg-emerald-50/90 border-emerald-200 text-emerald-950';
    }
    return isDark
      ? 'bg-slate-900 border-slate-800 text-slate-100'
      : 'bg-white border-slate-200 text-slate-900';
  };

  const stepToneStyle = (tone: SeverityTone) => {
    if (tone === 'bad') {
      return isDark ? 'bg-rose-950/20 border-rose-900/50' : 'bg-rose-50/50 border-rose-200/80';
    }
    if (tone === 'warn') {
      return isDark ? 'bg-amber-950/20 border-amber-900/50' : 'bg-amber-50/50 border-amber-200/80';
    }
    if (tone === 'ok') {
      return isDark ? 'bg-emerald-950/15 border-emerald-900/40' : 'bg-emerald-50/40 border-emerald-200/70';
    }
    return isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200';
  };

  const stewartMax = useMemo(() => {
    if (!analysis.stewartRows) return 10;
    return Math.max(
      10,
      ...analysis.stewartRows.map((r) => Math.abs(r.value)),
      Math.abs(analysis.sbe)
    );
  }, [analysis.stewartRows, analysis.sbe]);

  return (
    <div className="space-y-5">
      {/* Header & Top Toolbar */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Yatak Başı Arteriyel Kan Gazı (AKG) Analizi
            </h2>
          </div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Asit-baz bozukluğu ve kompanzasyon analizi, albümin düzeltmeli anyon açığı, Stewart SBE bileşenleri, oksijenasyon/A–a gradiyenti, ventilatör hedefi ve ayırıcı tanı tabloları.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* ABG / VBG Mode Switch */}
          <div
            className={`flex items-center p-0.5 rounded-lg border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <button
              type="button"
              onClick={() => updateField('sampleType', 'abg')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                inputs.sampleType === 'abg'
                  ? isDark
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-900 shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Arteriyel (AKG)
            </button>
            <button
              type="button"
              onClick={() => updateField('sampleType', 'vbg')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                inputs.sampleType === 'vbg'
                  ? isDark
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-amber-900 shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Venöz (VBG Çevrimi)
            </button>
          </div>

          <button
            type="button"
            onClick={toggleBaselinePin}
            disabled={!analysis.valid}
            title={
              pinnedBaseline
                ? 'Sabitlenen bazal kan gazını temizle'
                : 'Mevcut kan gazını önceki/bazal değer olarak sabitle ve trendi gör'
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              pinnedBaseline
                ? isDark
                  ? 'bg-sky-950/60 border-sky-700 text-sky-300 hover:bg-sky-900/70'
                  : 'bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100'
                : isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {pinnedBaseline ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
            <span>{pinnedBaseline ? 'Trendi Temizle' : 'Bazal Sabitle'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyReport}
            disabled={!analysis.valid}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-teal-600 hover:bg-teal-700 text-white disabled:opacity-40'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Kopyalandı' : 'Özeti Kopyala'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Sıfırla</span>
          </button>

          <ShareLinkButton type="arac" id="abg" isDark={isDark} variant="compact" title="AKG Analizi Bağlantısını Paylaş" />
        </div>
      </div>

      {/* 2-Stage Navigation Bar (Stage 1: Calculator | Stage 2: Textbook Differential Tables) */}
      <div
        role="tablist"
        aria-label="AKG analiz aşamaları"
        className={`grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-xl border ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100/90 border-slate-200'
        }`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeStage === 'calculator'}
          onClick={() => setActiveStage('calculator')}
          className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
            activeStage === 'calculator'
              ? isDark
                ? 'bg-slate-800 text-white shadow-sm ring-1 ring-teal-500/40'
                : 'bg-white text-slate-900 shadow-xs ring-1 ring-teal-500/30'
              : isDark
                ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                activeStage === 'calculator'
                  ? 'bg-teal-600 text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-200 text-slate-600'
              }`}
            >
              1
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold truncate">AKG Hesaplayıcı &amp; Yorum</div>
              <div className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Asit-baz, AG/Stewart, oksijenasyon &amp; trend
              </div>
            </div>
          </div>
          <Activity className={`w-4 h-4 shrink-0 ${activeStage === 'calculator' ? 'text-teal-500' : 'opacity-50'}`} />
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeStage === 'differential'}
          onClick={() => openDifferentialStage(analysis.valid && analysis.disorders.length > 0 ? 'detected' : 'all')}
          className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
            activeStage === 'differential'
              ? isDark
                ? 'bg-slate-800 text-white shadow-sm ring-1 ring-teal-500/40'
                : 'bg-white text-slate-900 shadow-xs ring-1 ring-teal-500/30'
              : isDark
                ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                activeStage === 'differential'
                  ? 'bg-teal-600 text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-200 text-slate-600'
              }`}
            >
              2
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold truncate">Olası Nedenler &amp; Ayırıcı Tanı Tabloları</span>
                {analysis.valid && analysis.disorders.length > 0 && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full shrink-0 ${
                      isDark
                        ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                        : 'bg-teal-100 text-teal-800 border border-teal-200'
                    }`}
                  >
                    {analysis.disorders.length} Saptandı
                  </span>
                )}
              </div>
              <div className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                GOLDMARK · NAGMA/RTA · Alkaloz · Solunumsal tablolar
              </div>
            </div>
          </div>
          <Table2 className={`w-4 h-4 shrink-0 ${activeStage === 'differential' ? 'text-teal-500' : 'opacity-50'}`} />
        </button>
      </div>

      {activeStage === 'differential' ? (
        <AbgDifferentialStage
          isDark={isDark}
          analysis={analysis}
          inputs={inputs}
          targetFilter={stage2Filter}
          onTargetFilterChange={setStage2Filter}
          onBackToCalculator={() => {
            setActiveStage('calculator');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <>
      {/* Clinical Scenario Presets */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Hızlı Klinik Senaryolar
          </div>
          <span className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            {ABG_PRESETS.length} klinik örnek · sağ/sol oklarla kaydırın
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollPresets('left')}
            disabled={!canScrollPresetsLeft}
            title="Önceki senaryolar (sola kaydır)"
            aria-label="Önceki senaryolar"
            className={`p-1.5 rounded-lg border shrink-0 transition-colors ${
              canScrollPresetsLeft
                ? isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-teal-500/60 cursor-pointer'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-teal-500/60 shadow-2xs cursor-pointer'
                : isDark
                  ? 'bg-slate-900/40 border-slate-800/70 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={presetsScrollRef}
            onWheel={handlePresetsWheel}
            className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
          >
            {ABG_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  title={preset.summary}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? isDark
                        ? 'bg-teal-600/20 border-teal-500 text-teal-300 font-semibold'
                        : 'bg-teal-50 border-teal-500 text-teal-900 font-semibold'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollPresets('right')}
            disabled={!canScrollPresetsRight}
            title="Sonraki senaryolar (sağa kaydır)"
            aria-label="Sonraki senaryolar"
            className={`p-1.5 rounded-lg border shrink-0 transition-colors ${
              canScrollPresetsRight
                ? isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-teal-500/60 cursor-pointer'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-teal-500/60 shadow-2xs cursor-pointer'
                : isDark
                  ? 'bg-slate-900/40 border-slate-800/70 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Console: Left Parameter Input + Right Diagnostic Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Input Form */}
        <aside
          className={`lg:col-span-4 rounded-xl border p-4 space-y-4 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Kan Gazı & Elektrolit Girdisi
            </h3>
            <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {inputs.sampleType === 'vbg' ? 'VBG Modu' : 'AKG Modu'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* pH */}
            <div>
              <label className={labelTextClass} htmlFor="abg-ph">
                pH
              </label>
              <input
                id="abg-ph"
                type="number"
                step="0.01"
                inputMode="decimal"
                value={inputs.ph}
                onChange={(e) => updateField('ph', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>7,35–7,45</span>
            </div>

            {/* pCO2 */}
            <div>
              <label className={labelTextClass} htmlFor="abg-pco2">
                pCO₂ (mmHg)
              </label>
              <input
                id="abg-pco2"
                type="number"
                step="0.5"
                inputMode="decimal"
                value={inputs.pco2}
                onChange={(e) => updateField('pco2', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>35–45 mmHg</span>
            </div>

            {/* HCO3(act) */}
            <div>
              <label
                className={labelTextClass}
                htmlFor="abg-hco3"
                title="Gerçek bikarbonat — HCO₃⁻(act). Kan gazı çıktısında standart bikarbonat (HCO₃⁻ std) yerine gerçek bikarbonat (act) girilmelidir."
              >
                HCO₃⁻(act) (mmol/L)
              </label>
              <input
                id="abg-hco3"
                type="number"
                step="0.1"
                inputMode="decimal"
                placeholder="Oto (HH)"
                value={inputs.hco3}
                onChange={(e) => updateField('hco3', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>Gerçek (act) · std değil · boşsa HH</span>
            </div>

            {/* SBE */}
            <div>
              <label className={labelTextClass} htmlFor="abg-sbe">
                SBE (mEq/L)
              </label>
              <input
                id="abg-sbe"
                type="number"
                step="0.1"
                inputMode="decimal"
                placeholder="Oto tahmin"
                value={inputs.sbe}
                onChange={(e) => updateField('sbe', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>−2 ile +2</span>
            </div>

            {/* Na+ */}
            <div>
              <label className={labelTextClass} htmlFor="abg-na">
                Na⁺ (mmol/L)
              </label>
              <input
                id="abg-na"
                type="number"
                step="1"
                inputMode="decimal"
                value={inputs.na}
                onChange={(e) => updateField('na', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>135–145</span>
            </div>

            {/* Cl- */}
            <div>
              <label className={labelTextClass} htmlFor="abg-cl">
                Cl⁻ (mmol/L)
              </label>
              <input
                id="abg-cl"
                type="number"
                step="1"
                inputMode="decimal"
                value={inputs.cl}
                onChange={(e) => updateField('cl', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>98–106</span>
            </div>

            {/* K+ */}
            <div>
              <label className={labelTextClass} htmlFor="abg-k">
                K⁺ (mmol/L)
              </label>
              <input
                id="abg-k"
                type="number"
                step="0.1"
                inputMode="decimal"
                value={inputs.k}
                onChange={(e) => updateField('k', e.target.value)}
                className={inputBaseClass}
              />
              <span className={helperTextClass}>3,5–5,0</span>
            </div>

            {/* Resp Chronicity */}
            <div>
              <label className={labelTextClass} htmlFor="abg-resp-type">
                Solunumsal Süreç
              </label>
              <select
                id="abg-resp-type"
                value={inputs.respChronicity}
                onChange={(e) => updateField('respChronicity', e.target.value as 'acute' | 'chronic')}
                className={inputBaseClass}
              >
                <option value="acute">Akut</option>
                <option value="chronic">Kronik</option>
              </select>
              <span className={helperTextClass}>Boston kuralı</span>
            </div>

            {/* Albumin */}
            <div className="col-span-2">
              <label className={labelTextClass} htmlFor="abg-alb">
                Albümin
              </label>
              <div className="flex gap-1.5">
                <input
                  id="abg-alb"
                  type="number"
                  step={inputs.albUnit === 'g/L' ? '1' : '0.1'}
                  inputMode="decimal"
                  value={inputs.alb}
                  onChange={(e) => updateField('alb', e.target.value)}
                  className={inputBaseClass}
                />
                <select
                  aria-label="Albümin birimi"
                  value={inputs.albUnit}
                  onChange={(e) => handleAlbUnitChange(e.target.value as AlbuminUnit)}
                  className={`w-24 shrink-0 px-2 py-1.5 text-xs font-mono rounded-lg border ${
                    isDark
                      ? 'bg-slate-950/70 border-slate-700/80 text-slate-100'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="g/L">g/L</option>
                  <option value="g/dL">g/dL</option>
                </select>
              </div>
              <span className={helperTextClass}>Normal: 35–50 g/L (3,5–5,0 g/dL)</span>
            </div>

            {/* Lactate */}
            <div className="col-span-2">
              <label className={labelTextClass} htmlFor="abg-lac">
                Laktat
              </label>
              <div className="flex gap-1.5">
                <input
                  id="abg-lac"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={inputs.lac}
                  onChange={(e) => updateField('lac', e.target.value)}
                  className={inputBaseClass}
                />
                <select
                  aria-label="Laktat birimi"
                  value={inputs.lacUnit}
                  onChange={(e) => handleLacUnitChange(e.target.value as LactateUnit)}
                  className={`w-24 shrink-0 px-2 py-1.5 text-xs font-mono rounded-lg border ${
                    isDark
                      ? 'bg-slate-950/70 border-slate-700/80 text-slate-100'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="mmol/L">mmol/L</option>
                  <option value="mg/dL">mg/dL</option>
                </select>
              </div>
              <span className={helperTextClass}>Normal: 0,5–1,6 mmol/L</span>
            </div>
          </div>

          {/* Oxygenation Subsection */}
          <div className={`pt-3 border-t space-y-2.5 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Oksijenasyon & Ventilasyon Parametreleri
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={labelTextClass} htmlFor="abg-pao2">
                  PaO₂
                </label>
                <input
                  id="abg-pao2"
                  type="number"
                  step="1"
                  inputMode="decimal"
                  value={inputs.pao2}
                  onChange={(e) => updateField('pao2', e.target.value)}
                  className={inputBaseClass}
                />
                <span className={helperTextClass}>mmHg</span>
              </div>
              <div>
                <label className={labelTextClass} htmlFor="abg-fio2">
                  FiO₂
                </label>
                <input
                  id="abg-fio2"
                  type="number"
                  step="0.01"
                  inputMode="decimal"
                  value={inputs.fio2}
                  onChange={(e) => handleFio2InputChange(e.target.value)}
                  className={inputBaseClass}
                />
                <span className={helperTextClass}>0,21–1,0</span>
              </div>
              <div>
                <label className={labelTextClass} htmlFor="abg-age">
                  Yaş
                </label>
                <input
                  id="abg-age"
                  type="number"
                  step="1"
                  inputMode="numeric"
                  value={inputs.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  className={inputBaseClass}
                />
                <span className={helperTextClass}>yıl</span>
              </div>
            </div>

            {/* Interactive Estimated FiO2 Selector (Device + Flow) */}
            <div
              className={`rounded-lg border p-2.5 space-y-2 ${
                isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/80 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Tahmini FiO₂ (Cihaz &amp; Akım)
                </span>
                <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
                  {o2Device === 'room_air' || o2Device === 'venturi' || o2Device === 'hfnc_mv'
                    ? `FiO₂: %${Math.round((parseNum(inputs.fio2) ?? 0.21) * ((parseNum(inputs.fio2) ?? 0.21) > 1 ? 1 : 100))}`
                    : `Tahmini: %${o2Estimate.pct}`}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { id: 'room_air', label: 'Oda (%21)' },
                    { id: 'nasal_cannula', label: 'Nazal Kanül' },
                    { id: 'simple_mask', label: 'Basit Maske' },
                    { id: 'nrbm', label: 'NRBM' },
                    { id: 'venturi', label: 'Ventüri' },
                    { id: 'hfnc_mv', label: 'HFNC / MV' },
                  ] as const
                ).map((dev) => {
                  const active = o2Device === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => handleSelectO2Device(dev.id)}
                      className={`px-1.5 py-1 text-[11px] font-semibold rounded border transition-colors cursor-pointer truncate ${
                        active
                          ? isDark
                            ? 'bg-teal-600/25 border-teal-500 text-teal-300'
                            : 'bg-teal-50 border-teal-500 text-teal-800'
                          : isDark
                            ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {dev.label}
                    </button>
                  );
                })}
              </div>

              {(o2Device === 'nasal_cannula' || o2Device === 'simple_mask' || o2Device === 'nrbm') && (
                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="abg-o2-flow"
                      className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0"
                    >
                      Akım (L/dk):
                    </label>
                    <input
                      id="abg-o2-flow"
                      type="number"
                      min="0"
                      max="20"
                      step="0.5"
                      inputMode="decimal"
                      value={o2FlowInput}
                      onChange={(e) => handleO2FlowChange(e.target.value)}
                      className={`w-20 px-2 py-1 text-xs font-mono font-bold rounded border focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-100'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                    <div className="flex flex-wrap gap-1">
                      {(o2Device === 'nasal_cannula'
                        ? [1, 2, 4, 6]
                        : o2Device === 'simple_mask'
                          ? [5, 6, 8, 10]
                          : [10, 12, 15]
                      ).map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => handleO2FlowChange(String(v))}
                          className={`px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded border cursor-pointer ${
                            Number(o2FlowInput) === v
                              ? 'bg-teal-600 border-teal-600 text-white'
                              : isDark
                                ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {v}L
                        </button>
                      ))}
                    </div>
                  </div>
                  {o2Estimate.warning && (
                    <div className="text-[11px] leading-snug text-rose-600 dark:text-rose-300 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-500" />
                      <span>{o2Estimate.warning}</span>
                    </div>
                  )}
                </div>
              )}

              {o2Device === 'venturi' && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {[24, 28, 31, 35, 40, 60].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => handleSelectVenturiPct(v)}
                      className={`flex-1 py-1 text-[11px] font-mono font-semibold rounded border cursor-pointer ${
                        o2VenturiPct === v
                          ? 'bg-teal-600 border-teal-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      %{v}
                    </button>
                  ))}
                </div>
              )}

              {o2Device === 'hfnc_mv' && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {['0.30', '0.40', '0.50', '0.60', '0.80', '1.00'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => updateField('fio2', v)}
                      className={`flex-1 py-1 text-[11px] font-mono font-semibold rounded border cursor-pointer ${
                        inputs.fio2 === v
                          ? 'bg-teal-600 border-teal-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      %{Math.round(parseFloat(v) * 100)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Expandable Advanced Bedside Parameters */}
          <div className={`pt-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              className={`w-full flex items-center justify-between text-xs font-semibold py-1 cursor-pointer transition-colors ${
                isDark ? 'text-teal-400 hover:text-teal-300' : 'text-teal-700 hover:text-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>İleri Parametreler (Hb, Glukoz, Isı, Osm., İdrar/UAG, PEEP, PB/RQ)</span>
              </span>
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showAdvanced && (
              <div className="grid grid-cols-2 gap-3 pt-3">
                <div>
                  <label className={labelTextClass} htmlFor="abg-hb">
                    Hemoglobin (g/dL)
                  </label>
                  <input
                    id="abg-hb"
                    type="number"
                    step="0.1"
                    inputMode="decimal"
                    value={inputs.hb}
                    onChange={(e) => updateField('hb', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>CaO₂ hesabı için</span>
                </div>

                <div>
                  <label className={labelTextClass} htmlFor="abg-sao2">
                    SaO₂ / SpO₂ (%)
                  </label>
                  <input
                    id="abg-sao2"
                    type="number"
                    step="1"
                    inputMode="decimal"
                    value={inputs.sao2}
                    onChange={(e) => updateField('sao2', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>%94–100</span>
                </div>

                <div className="col-span-2">
                  <label className={labelTextClass} htmlFor="abg-glucose">
                    Glukoz (DKA Na⁺ düzeltmesi)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      id="abg-glucose"
                      type="number"
                      step="1"
                      placeholder="İsteğe bağlı"
                      inputMode="decimal"
                      value={inputs.glucose}
                      onChange={(e) => updateField('glucose', e.target.value)}
                      className={inputBaseClass}
                    />
                    <select
                      aria-label="Glukoz birimi"
                      value={inputs.glucoseUnit}
                      onChange={(e) => handleGlucoseUnitChange(e.target.value as GlucoseUnit)}
                      className={`w-24 shrink-0 px-2 py-1.5 text-xs font-mono rounded-lg border ${
                        isDark
                          ? 'bg-slate-950/70 border-slate-700/80 text-slate-100'
                          : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    >
                      <option value="mg/dL">mg/dL</option>
                      <option value="mmol/L">mmol/L</option>
                    </select>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className={labelTextClass} htmlFor="abg-bun">
                    {inputs.ureaMode === 'urea' ? 'Üre (mg/dL)' : 'BUN — Kan Üre Azotu (mg/dL)'}
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      id="abg-bun"
                      type="number"
                      step="1"
                      placeholder="İsteğe bağlı"
                      inputMode="decimal"
                      value={inputs.bun}
                      onChange={(e) => updateField('bun', e.target.value)}
                      className={inputBaseClass}
                    />
                    <select
                      aria-label="Üre veya BUN seçimi"
                      value={inputs.ureaMode}
                      onChange={(e) => handleUreaModeChange(e.target.value as UreaMode)}
                      className={`w-28 shrink-0 px-2 py-1.5 text-xs font-mono rounded-lg border ${
                        isDark
                          ? 'bg-slate-950/70 border-slate-700/80 text-slate-100'
                          : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    >
                      <option value="urea">Üre (mg/dL)</option>
                      <option value="bun">BUN (mg/dL)</option>
                    </select>
                  </div>
                  <span className={helperTextClass}>
                    {(() => {
                      const val = parseNum(inputs.bun);
                      if (inputs.ureaMode === 'urea') {
                        return val !== null
                          ? `Normal: 15–43 mg/dL · BUN ≈ ${formatTr(val / 2.14, 1)} mg/dL`
                          : 'Normal: 15–43 mg/dL (÷ 2,14 = BUN)';
                      }
                      return val !== null
                        ? `Normal: 7–20 mg/dL · Üre ≈ ${formatTr(val * 2.14, 0)} mg/dL`
                        : 'Normal: 7–20 mg/dL (× 2,14 = Üre)';
                    })()}
                  </span>
                </div>

                <div>
                  <label className={labelTextClass} htmlFor="abg-osm">
                    Ölçülen Osm.
                  </label>
                  <input
                    id="abg-osm"
                    type="number"
                    step="1"
                    placeholder="mOsm/kg"
                    inputMode="decimal"
                    value={inputs.measuredOsm}
                    onChange={(e) => updateField('measuredOsm', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>275–295</span>
                </div>

                <div>
                  <label className={labelTextClass} htmlFor="abg-peep">
                    PEEP (cmH₂O)
                  </label>
                  <input
                    id="abg-peep"
                    type="number"
                    step="1"
                    placeholder="ör. 5"
                    inputMode="decimal"
                    value={inputs.peep}
                    onChange={(e) => updateField('peep', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>Berlin ARDS</span>
                </div>

                <div className="col-span-2">
                  <label className={labelTextClass} htmlFor="abg-temp">
                    Vücut Isısı (°C)
                  </label>
                  <input
                    id="abg-temp"
                    type="number"
                    step="0.1"
                    inputMode="decimal"
                    value={inputs.tempC}
                    onChange={(e) => updateField('tempC', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>37,0 °C ref. · Alpha-stat / pH-stat</span>
                </div>

                {/* Urine Electrolytes: UAG (Na+, K+, Cl-) & Alkalosis Cl- */}
                <div
                  className={`col-span-2 rounded-lg border p-2.5 space-y-2 ${
                    isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50/90 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      İdrar Elektrolitleri (UAG &amp; Alkaloz)
                    </span>
                    {analysis.urineAnionGap ? (
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          analysis.urineAnionGap.category === 'negative'
                            ? isDark
                              ? 'text-emerald-400'
                              : 'text-emerald-700'
                            : analysis.urineAnionGap.category === 'positive'
                              ? isDark
                                ? 'text-amber-400'
                                : 'text-amber-700'
                              : isDark
                                ? 'text-slate-300'
                                : 'text-slate-700'
                        }`}
                      >
                        UAG: {formatSignedTr(analysis.urineAnionGap.uag, 0)} mEq/L
                      </span>
                    ) : (
                      <span className={`text-[10.5px] font-mono ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        mEq/L
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className={labelTextClass} htmlFor="abg-urna">
                        İdrar Na⁺
                      </label>
                      <input
                        id="abg-urna"
                        type="number"
                        step="1"
                        placeholder="UAG"
                        inputMode="decimal"
                        value={inputs.urna}
                        onChange={(e) => updateField('urna', e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                    <div>
                      <label className={labelTextClass} htmlFor="abg-urk">
                        İdrar K⁺
                      </label>
                      <input
                        id="abg-urk"
                        type="number"
                        step="1"
                        placeholder="UAG"
                        inputMode="decimal"
                        value={inputs.urk}
                        onChange={(e) => updateField('urk', e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                    <div>
                      <label className={labelTextClass} htmlFor="abg-urcl">
                        İdrar Cl⁻
                      </label>
                      <input
                        id="abg-urcl"
                        type="number"
                        step="1"
                        placeholder="UAG / Alk."
                        inputMode="decimal"
                        value={inputs.urcl}
                        onChange={(e) => updateField('urcl', e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                  </div>
                  <span className={helperTextClass}>
                    UAG = (İdrar Na⁺ + İdrar K⁺) − İdrar Cl⁻ · Alkalozda İdrar Cl⁻ &lt;20 yanıtlı / ≥20 dirençli
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <label className={labelTextClass} htmlFor="abg-pb">
                      Barometrik PB (mmHg)
                    </label>
                    <button
                      type="button"
                      onClick={() => updateField('barometricPressure', inputs.barometricPressure === '520' ? '' : '520')}
                      className="text-[10px] font-mono text-teal-600 dark:text-teal-400 underline cursor-pointer"
                    >
                      {inputs.barometricPressure === '520' ? '760 Deniz' : '520 İrtifa'}
                    </button>
                  </div>
                  <input
                    id="abg-pb"
                    type="number"
                    step="1"
                    min="350"
                    max="850"
                    placeholder="760 (Varsayılan)"
                    inputMode="decimal"
                    value={inputs.barometricPressure}
                    onChange={(e) => updateField('barometricPressure', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>İsteğe bağlı · Deniz 760</span>
                </div>

                <div>
                  <label className={labelTextClass} htmlFor="abg-rq">
                    Solunum Katsayısı (RQ)
                  </label>
                  <input
                    id="abg-rq"
                    type="number"
                    step="0.05"
                    min="0.6"
                    max="1.1"
                    placeholder="0.80 (Varsayılan)"
                    inputMode="decimal"
                    value={inputs.rq}
                    onChange={(e) => updateField('rq', e.target.value)}
                    className={inputBaseClass}
                  />
                  <span className={helperTextClass}>İsteğe bağlı · Ref. 0,80</span>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN: Diagnostic Output */}
        <section className="lg:col-span-8 space-y-4 min-w-0" aria-live="polite">
          {!analysis.valid ? (
            <div
              className={`rounded-xl border p-8 text-center text-sm ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              {analysis.errorMessage}
            </div>
          ) : (
            <>
              {/* 1. Primary Verdict Card */}
              <div className={`rounded-xl border p-5 space-y-3 ${verdictStyle(analysis.verdictTone)}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-mono tabular-nums">
                    {renderToneIcon(analysis.verdictTone)}
                    <span className="font-semibold">
                      {analysis.sampleType === 'vbg' ? 'VBG → Tahmini AKG' : 'Arteriyel Kan Gazı'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>pH {formatTr(analysis.ph, 2)}</span>
                    <span aria-hidden="true">·</span>
                    <span>pCO₂ {formatTr(analysis.pco2, 0)} mmHg</span>
                    <span aria-hidden="true">·</span>
                    <span>HCO₃⁻(act) {formatTr(analysis.hco3, 1)} mmol/L</span>
                    <span aria-hidden="true">·</span>
                    <span>SBE {formatSignedTr(analysis.sbe, 1)}</span>
                  </div>
                  <span className="font-semibold">{analysis.acidBaseStateLabel}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                  {analysis.headline}
                </h3>

                {(analysis.disorders.length > 0 || analysis.extraFlags.length > 0) && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-1 opacity-90">
                    {analysis.disorders.map((d, idx) => (
                      <span key={d.key} className="inline-flex items-center gap-1.5 font-medium">
                        {idx > 0 && <span aria-hidden="true">/</span>}
                        <span>
                          {d.role === 'extra' ? 'Ek bozukluk: ' : 'Primer: '}
                          {d.label}
                        </span>
                      </span>
                    ))}
                    {analysis.extraFlags.map((flag) => (
                      <span key={flag} className="inline-flex items-center gap-1.5 font-medium">
                        <span aria-hidden="true">/</span>
                        <span>{flag}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional Baseline Comparison Strip */}
              {pinnedBaseline && (
                <div
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    isDark
                      ? 'bg-sky-950/25 border-sky-800/60 text-sky-100'
                      : 'bg-sky-50/70 border-sky-200 text-sky-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold flex items-center gap-1.5">
                      <ArrowRightLeft className="w-3.5 h-3.5 text-sky-500" />
                      Seri Kan Gazı Karşılaştırması (Bazal {pinnedBaseline.capturedAt} → Güncel)
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {pinnedBaseline.sampleType !== analysis.sampleType && (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                            isDark
                              ? 'bg-amber-950/60 border-amber-700/80 text-amber-200'
                              : 'bg-amber-100 border-amber-300 text-amber-900'
                          }`}
                        >
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          Dikkat: Bazal ({pinnedBaseline.sampleType.toUpperCase()}) ve güncel ({analysis.sampleType.toUpperCase()}) örnek tipi farklı!
                        </span>
                      )}
                      <span className="font-mono opacity-80">
                        pH {formatTr(pinnedBaseline.ph, 2)} → {formatTr(analysis.ph, 2)}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono tabular-nums">
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-sky-100'}`}>
                      <div className="text-[11px] opacity-70 font-sans">Δ pH</div>
                      <div className="font-bold">{formatSignedTr(analysis.ph - pinnedBaseline.ph, 2)}</div>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-sky-100'}`}>
                      <div className="text-[11px] opacity-70 font-sans">Δ pCO₂</div>
                      <div className="font-bold">{formatSignedTr(analysis.pco2 - pinnedBaseline.pco2, 0)} mmHg</div>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-sky-100'}`}>
                      <div className="text-[11px] opacity-70 font-sans">Δ HCO₃⁻</div>
                      <div className="font-bold">{formatSignedTr(analysis.hco3 - pinnedBaseline.hco3, 1)} mmol/L</div>
                    </div>
                    {pinnedBaseline.lactate !== null && analysis.lactateMmol !== null && (() => {
                      const baseLac = pinnedBaseline.lactate;
                      const curLac = analysis.lactateMmol;
                      let lacText: string;
                      let lacToneClass = '';
                      if (baseLac > 0) {
                        const clearancePct = ((baseLac - curLac) / baseLac) * 100;
                        if (Math.abs(clearancePct) < 0.5) {
                          lacText = '%0 değişim';
                        } else if (clearancePct > 0) {
                          lacText = `%${formatTr(clearancePct, 0)} azalma (klirens)`;
                          lacToneClass = isDark ? 'text-emerald-400' : 'text-emerald-700';
                        } else {
                          lacText = `+%${formatTr(Math.abs(clearancePct), 0)} artış`;
                          lacToneClass = isDark ? 'text-rose-400' : 'text-rose-700';
                        }
                      } else {
                        const diff = curLac - baseLac;
                        lacText = `${formatSignedTr(diff, 1)} mmol/L`;
                        if (diff > 0) lacToneClass = isDark ? 'text-rose-400' : 'text-rose-700';
                      }
                      return (
                        <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-sky-100'}`}>
                          <div className="text-[11px] opacity-70 font-sans">Laktat Klirensi</div>
                          <div className={`font-bold ${lacToneClass}`}>{lacText}</div>
                        </div>
                      );
                    })()}
                    {pinnedBaseline.pfRatio !== null && analysis.pfRatio !== null && (
                      <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-sky-100'}`}>
                        <div className="text-[11px] opacity-70 font-sans">Δ P/F Oranı</div>
                        <div className="font-bold">{formatSignedTr(analysis.pfRatio - pinnedBaseline.pfRatio, 0)}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. Key Quantitative Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {analysis.ag !== null && (
                  <MetricTile
                    label="Anyon Açığı (AG)"
                    value={`${formatTr(analysis.ag)} mEq/L`}
                    tone={analysis.ag > 14 ? 'bad' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.cag !== null && analysis.albuminGL !== null && (
                  <MetricTile
                    label="Düzeltilmiş AG (Figge)"
                    value={`${formatTr(analysis.cag)} mEq/L`}
                    tone={analysis.highAg ? 'bad' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.deltaRatio !== null && (
                  <MetricTile
                    label="Delta Oranı (ΔAG/ΔHCO₃⁻)"
                    value={formatTr(analysis.deltaRatio, 2)}
                    sub={`Delta Gap: ${formatSignedTr(analysis.deltaGap!, 1)} · Düz. HCO₃⁻: ${formatTr(analysis.predictedHco3!, 1)}`}
                    tone={analysis.deltaRatio > 2 || analysis.deltaRatio < 1 ? 'warn' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.urineAnionGap !== null && (
                  <MetricTile
                    label="İdrar Anyon Açığı (UAG)"
                    value={`${formatSignedTr(analysis.urineAnionGap.uag, 0)} mEq/L`}
                    sub={
                      analysis.urineAnionGap.category === 'negative'
                        ? 'Negatif (<0) · GI / Ekstrarenal'
                        : analysis.urineAnionGap.category === 'positive'
                          ? 'Pozitif (>+10) · Renal / RTA'
                          : 'Sınırda (0 ile +10)'
                    }
                    tone={analysis.urineAnionGap.tone}
                    isDark={isDark}
                  />
                )}
                <MetricTile
                  label="SBE (Baz Fazlası)"
                  value={`${formatSignedTr(analysis.sbe)} mEq/L`}
                  tone={Math.abs(analysis.sbe) > 3 ? 'warn' : 'neutral'}
                  isDark={isDark}
                />
                {analysis.pfRatio !== null && (
                  <MetricTile
                    label="PaO₂ / FiO₂ Oranı"
                    value={formatTr(analysis.pfRatio, 0)}
                    sub={analysis.fio2Normalized ? `FiO₂ %${formatTr(analysis.fio2Normalized * 100, 0)}` : undefined}
                    tone={analysis.pfRatio < 100 ? 'bad' : analysis.pfRatio < 300 ? 'warn' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.aaGradient !== null && (
                  <MetricTile
                    label="A–a Gradyenti"
                    value={`${formatTr(analysis.aaGradient, 0)} mmHg`}
                    sub={
                      analysis.alveolarOxygen?.isNegativeAa
                        ? 'Negatif A–a (FiO₂/hava hatası!)'
                        : analysis.alveolarOxygen
                          ? analysis.alveolarOxygen.fio2Pct > 21
                            ? `FiO₂ düz. sınır ≤ ${formatTr(analysis.alveolarOxygen.adjustedAaUpper, 0)}`
                            : analysis.expectedAa !== null
                              ? `Beklenen ≤ ${formatTr(analysis.expectedAa, 0)}`
                              : undefined
                          : undefined
                    }
                    tone={analysis.alveolarOxygen?.isAaElevated || analysis.alveolarOxygen?.isNegativeAa ? 'warn' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.cao2 !== null && (
                  <MetricTile
                    label="Oksijen İçeriği (CaO₂)"
                    value={`${formatTr(analysis.cao2, 1)} mL O₂/dL`}
                    sub="Normal: 16–20 mL O₂/dL"
                    tone={analysis.cao2 < 9 ? 'bad' : analysis.cao2 < 16 ? 'warn' : 'neutral'}
                    isDark={isDark}
                  />
                )}
                {analysis.correctedNa !== null && (
                  <MetricTile
                    label="Glukoz Düzeltmeli Na⁺"
                    value={`${formatTr(analysis.correctedNa, 1)} mmol/L`}
                    sub="Katz / Hillier"
                    tone="warn"
                    isDark={isDark}
                  />
                )}
                <MetricTile
                  label="Osmolal Gap"
                  value={
                    analysis.osmolalGap !== null
                      ? `${formatSignedTr(analysis.osmolalGap, 0)} mOsm/kg`
                      : 'N/A'
                  }
                  sub={
                    analysis.osmolalGap !== null
                      ? `Ölçülen: ${formatTr(analysis.measuredOsm!, 0)} · Hesap: ${formatTr(analysis.calcOsmolality!, 0)}`
                      : analysis.measuredOsm !== null
                        ? `Ölçülen: ${formatTr(analysis.measuredOsm, 0)} · Na⁺, Glukoz ve Üre/BUN gerekli`
                        : analysis.calcOsmolality !== null
                          ? `Ölç. Osm. yok · Hesap: ${formatTr(analysis.calcOsmolality, 0)}`
                          : 'Na⁺, Glukoz, Üre/BUN ve Ölç. Osm. gerekli'
                  }
                  tone={analysis.osmolalGap !== null && analysis.osmolalGap > 10 ? 'bad' : 'neutral'}
                  isDark={isDark}
                />
              </div>

              {/* 2B. Dedicated Anyon Açığı (Anion Gap) & Delta Analizi Panel */}
              {analysis.anionGapAnalysis && (
                <div
                  className={`rounded-xl border p-4 space-y-3.5 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Anyon Açığı (Anion Gap) Analizi — Düzeltilmemiş vs Albümin Düzeltmeli
                      </h4>
                      <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Bazal AG = 12 mEq/L · Bazal HCO₃⁻ = 24 mmol/L · ΔHCO₃⁻ = {formatSignedTr(analysis.anionGapAnalysis.deltaHco3, 1)} mmol/L
                      </p>
                    </div>
                    {analysis.anionGapAnalysis.hiddenByHypoalbuminemia && (
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                          isDark
                            ? 'bg-rose-950/50 border-rose-800 text-rose-300'
                            : 'bg-rose-50 border-rose-200 text-rose-800'
                        }`}
                      >
                        Hipoalbüminemi AG’yi maskeliyordu
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Sol Blok: Düzeltilmemiş */}
                    <div
                      className={`rounded-lg border p-3 space-y-2.5 ${
                        isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                      }`}
                    >
                      <div className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        Düzeltilmemiş Değerler
                      </div>
                      <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
                        <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                          <div className={`text-[10.5px] font-sans ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            Anion Gap
                          </div>
                          <div className={`text-sm font-bold mt-0.5 ${
                            analysis.anionGapAnalysis.highRawAg
                              ? isDark ? 'text-rose-300' : 'text-rose-700'
                              : isDark ? 'text-white' : 'text-slate-900'
                          }`}>
                            {formatTr(analysis.anionGapAnalysis.ag, 1)}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            8–12 mEq/L
                          </div>
                        </div>

                        <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                          <div className={`text-[10.5px] font-sans ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            Delta Gap
                          </div>
                          <div className={`text-sm font-bold mt-0.5 ${
                            Math.abs(analysis.anionGapAnalysis.rawDeltaGap) > 6
                              ? isDark ? 'text-amber-300' : 'text-amber-800'
                              : isDark ? 'text-white' : 'text-slate-900'
                          }`}>
                            {formatSignedTr(analysis.anionGapAnalysis.rawDeltaGap, 1)}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            Düz. HCO₃⁻: {formatTr(analysis.anionGapAnalysis.rawPredictedHco3, 1)}
                          </div>
                        </div>

                        <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                          <div className={`text-[10.5px] font-sans ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            Delta Ratio
                          </div>
                          <div className={`text-sm font-bold mt-0.5 ${
                            analysis.anionGapAnalysis.rawDeltaRatio !== null &&
                            (analysis.anionGapAnalysis.rawDeltaRatio > 2 || analysis.anionGapAnalysis.rawDeltaRatio < 1)
                              ? isDark ? 'text-amber-300' : 'text-amber-800'
                              : isDark ? 'text-white' : 'text-slate-900'
                          }`}>
                            {analysis.anionGapAnalysis.rawDeltaRatio !== null
                              ? formatTr(analysis.anionGapAnalysis.rawDeltaRatio, 2)
                              : '—'}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            {analysis.anionGapAnalysis.rawDeltaRatio !== null ? '1,0–2,0 saf' : 'HCO₃⁻ ≥ 24'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sağ Blok: Albümin Düzeltmeli (Figge) */}
                    <div
                      className={`rounded-lg border p-3 space-y-2.5 ${
                        isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-teal-50/30 border-teal-200/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${isDark ? 'text-teal-300' : 'text-teal-900'}`}>
                          Albümin Düzeltmeli (Figge)
                        </span>
                        <span className={`text-[10.5px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {analysis.albuminGL !== null
                            ? `Alb: ${formatTr(analysis.albuminGL, 0)} g/L (${formatTr(analysis.albuminGL / 10, 1)} g/dL)`
                            : 'Albümin girilmedi'}
                        </span>
                      </div>

                      {analysis.anionGapAnalysis.hasAlbumin && analysis.anionGapAnalysis.cag !== null ? (
                        <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
                          <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                            <div className={`text-[10.5px] font-sans leading-tight ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                              Alb. Corr. AG
                            </div>
                            <div className={`text-sm font-bold mt-0.5 ${
                              analysis.anionGapAnalysis.highCorrAg
                                ? isDark ? 'text-rose-300' : 'text-rose-700'
                                : isDark ? 'text-white' : 'text-slate-900'
                            }`}>
                              {formatTr(analysis.anionGapAnalysis.cag, 1)}
                            </div>
                            <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                              8–12 mEq/L
                            </div>
                          </div>

                          <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                            <div className={`text-[10.5px] font-sans leading-tight ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                              Alb. Delta Gap
                            </div>
                            <div className={`text-sm font-bold mt-0.5 ${
                              analysis.anionGapAnalysis.corrDeltaGap !== null && Math.abs(analysis.anionGapAnalysis.corrDeltaGap) > 6
                                ? isDark ? 'text-amber-300' : 'text-amber-800'
                                : isDark ? 'text-white' : 'text-slate-900'
                            }`}>
                              {analysis.anionGapAnalysis.corrDeltaGap !== null
                                ? formatSignedTr(analysis.anionGapAnalysis.corrDeltaGap, 1)
                                : '—'}
                            </div>
                            <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                              Düz. HCO₃⁻: {analysis.anionGapAnalysis.corrPredictedHco3 !== null ? formatTr(analysis.anionGapAnalysis.corrPredictedHco3, 1) : '—'}
                            </div>
                          </div>

                          <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                            <div className={`text-[10.5px] font-sans leading-tight ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                              Alb. Delta Ratio
                            </div>
                            <div className={`text-sm font-bold mt-0.5 ${
                              analysis.anionGapAnalysis.corrDeltaRatio !== null &&
                              (analysis.anionGapAnalysis.corrDeltaRatio > 2 || analysis.anionGapAnalysis.corrDeltaRatio < 1)
                                ? isDark ? 'text-amber-300' : 'text-amber-800'
                                : isDark ? 'text-white' : 'text-slate-900'
                            }`}>
                              {analysis.anionGapAnalysis.corrDeltaRatio !== null
                                ? formatTr(analysis.anionGapAnalysis.corrDeltaRatio, 2)
                                : '—'}
                            </div>
                            <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                              {analysis.anionGapAnalysis.corrDeltaRatio !== null ? '1,0–2,0 saf' : 'HCO₃⁻ ≥ 24'}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className={`text-xs py-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          Albümin düzeltmeli AG, Delta Gap ve Delta Oranı hesabı için soldan Albümin değeri girin.
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className={`text-xs px-3 py-2 rounded-lg border leading-relaxed ${
                      analysis.anionGapAnalysis.hiddenByHypoalbuminemia
                        ? isDark
                          ? 'bg-rose-950/25 border-rose-900/50 text-rose-200'
                          : 'bg-rose-50/70 border-rose-200 text-rose-900'
                        : isDark
                          ? 'bg-slate-950/40 border-slate-800 text-slate-300'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <strong>Klinik Yorum:</strong> {analysis.anionGapAnalysis.interpretation}
                    <span className={`block text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Delta Gap = ΔAG − ΔHCO₃⁻ (Ref: −6 ile +6 mEq/L; alternatif Düzeltilmiş HCO₃⁻ = HCO₃⁻ + ΔAG, Ref: 22–26 mmol/L) · Delta Ratio = ΔAG / ΔHCO₃⁻ (&lt;0,4 saf NAGMA, 0,4–0,99 HAGMA+NAGMA, 1,0–2,0 saf HAGMA, &gt;2,0 ek metabolik alkaloz).
                    </span>
                  </div>
                </div>
              )}

              {/* 2C. Alveolar Gas Equation & Oxygen Cascade (A-a Gradient Differential) */}
              {analysis.alveolarOxygen && (
                <div
                  className={`rounded-xl border p-4 space-y-3.5 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        <Wind className="w-4 h-4 text-sky-500 shrink-0" />
                        <span>Alveoler Gaz Denklemi &amp; Oksijen Kaskadı (PiO₂ → PAO₂ → PaO₂)</span>
                      </h4>
                      <p className={`text-[11px] mt-0.5 font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        PB {formatTr(analysis.alveolarOxygen.pb, 0)} mmHg{analysis.alveolarOxygen.pbCustom ? ' (özel)' : ''} · RQ {formatTr(analysis.alveolarOxygen.rq, 2)}{analysis.alveolarOxygen.rqCustom ? ' (özel)' : ''} · FiO₂ %{formatTr(analysis.alveolarOxygen.fio2Pct, 0)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAdvanced(true)}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-sky-400 hover:border-sky-500/50'
                          : 'bg-slate-50 border-slate-200 text-sky-700 hover:bg-sky-50'
                      }`}
                    >
                      PB / RQ Ayarla (İsteğe Bağlı)
                    </button>
                  </div>

                  {/* 4 Equation Cascade Tiles */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono tabular-nums">
                    <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[10.5px] font-sans text-slate-500 dark:text-slate-400">1. İnspire PiO₂</div>
                      <div className="text-sm font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                        {formatTr(analysis.alveolarOxygen.pio2, 1)} mmHg
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {formatTr(analysis.alveolarOxygen.fio2Pct / 100, 2)} × ({formatTr(analysis.alveolarOxygen.pb, 0)} − 47)
                      </div>
                    </div>

                    <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[10.5px] font-sans text-slate-500 dark:text-slate-400">2. Alveoler PAO₂</div>
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                        {formatTr(analysis.alveolarOxygen.pao2Alveolar, 1)} mmHg
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {formatTr(analysis.alveolarOxygen.pio2, 0)} − ({formatTr(analysis.pco2, 0)} / {formatTr(analysis.alveolarOxygen.rq, 2)})
                      </div>
                    </div>

                    <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[10.5px] font-sans text-slate-500 dark:text-slate-400">3. A–a Gradiyenti</div>
                      <div
                        className={`text-sm font-bold mt-0.5 ${
                          analysis.alveolarOxygen.isAaElevated
                            ? 'text-rose-600 dark:text-rose-400'
                            : analysis.alveolarOxygen.isNegativeAa
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {formatTr(analysis.alveolarOxygen.aaGradient, 1)} mmHg
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {analysis.alveolarOxygen.isNegativeAa
                          ? 'Negatif A–a (FiO₂/hava hatası!)'
                          : analysis.alveolarOxygen.fio2Pct <= 21
                            ? `Sınır ≤ ${formatTr(analysis.alveolarOxygen.adjustedAaUpper, 0)} mmHg`
                            : `FiO₂ düz. sınır ≤ ${formatTr(analysis.alveolarOxygen.adjustedAaUpper, 0)}`}
                      </div>
                    </div>

                    <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[10.5px] font-sans text-slate-500 dark:text-slate-400">4. PaO₂ / FiO₂ (P/F)</div>
                      <div
                        className={`text-sm font-bold mt-0.5 ${
                          analysis.alveolarOxygen.pfRatio < 100
                            ? 'text-rose-600 dark:text-rose-400'
                            : analysis.alveolarOxygen.pfRatio < 300 ||
                                (analysis.alveolarOxygen.fio2Pct <= 21.5 && analysis.alveolarOxygen.pao2Arterial < 80)
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {formatTr(analysis.alveolarOxygen.pfRatio, 0)} mmHg
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {formatTr(analysis.alveolarOxygen.pao2Arterial, 0)} / {formatTr(analysis.alveolarOxygen.fio2Pct / 100, 2)}
                      </div>
                    </div>
                  </div>

                  {/* Stacked Oxygen Cascade Visual Bar */}
                  <div className={`p-3 rounded-lg border space-y-2 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/80 border-slate-200'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                        Oksijen Kaskadı (PiO₂ → PAO₂ → PaO₂)
                      </span>
                      <span className="font-mono text-slate-400">
                        PiO₂ = {formatTr(analysis.alveolarOxygen.pio2, 0)} mmHg (%100)
                      </span>
                    </div>
                    <div className="w-full h-5 rounded-lg overflow-hidden flex bg-slate-200 dark:bg-slate-800">
                      <div
                        style={{ width: `${analysis.alveolarOxygen.pao2ArtPct}%` }}
                        className="bg-emerald-500 transition-all duration-300 flex items-center justify-center text-[10px] font-mono font-bold text-white truncate px-1"
                        title={`Arteriyel PaO₂: ${formatTr(analysis.alveolarOxygen.pao2Arterial, 0)} mmHg`}
                      >
                        PaO₂ {formatTr(analysis.alveolarOxygen.pao2Arterial, 0)}
                      </div>
                      <div
                        style={{ width: `${analysis.alveolarOxygen.aaBarPct}%` }}
                        className={`${
                          analysis.alveolarOxygen.isAaElevated ? 'bg-rose-500' : 'bg-sky-400'
                        } transition-all duration-300 flex items-center justify-center text-[10px] font-mono font-bold text-white truncate px-1`}
                        title={`A–a Gradiyenti: ${formatTr(analysis.alveolarOxygen.aaGradient, 1)} mmHg`}
                      >
                        A–a {formatTr(analysis.alveolarOxygen.aaGradient, 0)}
                      </div>
                      <div
                        style={{ width: `${Math.max(0, 100 - analysis.alveolarOxygen.pao2AlvPct)}%` }}
                        className="bg-violet-500/75 transition-all duration-300 flex items-center justify-center text-[10px] font-mono font-bold text-white truncate px-1"
                        title={`PaCO₂ / RQ düşüşü: ${formatTr(analysis.pco2 / analysis.alveolarOxygen.rq, 1)} mmHg`}
                      >
                        CO₂/RQ
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3.5 text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" /> Yeşil: Arteriyel PaO₂
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-xs ${analysis.alveolarOxygen.isAaElevated ? 'bg-rose-500' : 'bg-sky-400'}`} /> Mavi/Kırmızı: A–a Gradiyenti
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-xs bg-violet-500/75" /> Mor: Alveolde CO₂ payı (PaCO₂/RQ)
                      </span>
                    </div>
                  </div>

                  {/* Differential Diagnosis Interpretation */}
                  <div className={`p-3 rounded-lg border text-xs leading-relaxed space-y-1 ${stepToneStyle(analysis.alveolarOxygen.diffTone)}`}>
                    <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {analysis.alveolarOxygen.diffCategory}
                    </div>
                    <p className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                      {analysis.alveolarOxygen.diffDetail}
                    </p>
                    {analysis.alveolarOxygen.fio2Pct > 21 && (
                      <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Not: Klasik yaş formülü <code>(Yaş/4) + 4</code> oda havası (FiO₂ %21) içindir; yüksek FiO₂ altında normal A–a sınırı fizyolojik olarak genişler.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* 3. Acid-Base Map + Story Stewart Contribution Bars */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Asit-Baz Haritası (pH × HCO₃⁻)
                    </h4>
                    <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      pCO₂ izobarları
                    </span>
                  </div>
                  <AbgAcidBaseMap
                    ph={analysis.ph}
                    hco3={analysis.hco3}
                    isAbnormal={analysis.verdictTone !== 'ok'}
                    isDark={isDark}
                    baselinePoint={
                      pinnedBaseline
                        ? { ph: pinnedBaseline.ph, hco3: pinnedBaseline.hco3 }
                        : null
                    }
                  />
                  {(() => {
                    const inNormalBox =
                      analysis.ph >= 7.35 &&
                      analysis.ph <= 7.45 &&
                      analysis.hco3 >= 22 &&
                      analysis.hco3 <= 26;
                    let zoneLabel = 'Normal Fizyolojik Kutu (pH 7,35–7,45 · HCO₃⁻ 22–26)';
                    let zoneDesc =
                      'Hasta noktası yeşil fizyolojik kutu içinde yer alıyor; belirgin tekil asit-baz sapması görünmüyor.';
                    let zoneTone: SeverityTone = 'ok';

                    if (inNormalBox && (analysis.highAg || analysis.verdictTone !== 'ok')) {
                      zoneLabel = 'Normal Kutu İçinde — Gizli Mikst Bozukluk Uyarısı';
                      zoneDesc =
                        'Nokta normal yeşil kutuda görünse de anyon açığı veya eşlik eden bulgular zıt yönlü iki bozukluğun (örn. HAGMA + metabolik alkaloz) birbirini maskelediğini gösteriyor.';
                      zoneTone = 'warn';
                    } else if (!inNormalBox) {
                      if (analysis.ph < 7.35 && analysis.hco3 < 22) {
                        zoneLabel = 'Sol-Alt Kadran · Metabolik Asidoz Bölgesi';
                        zoneDesc =
                          analysis.pco2 > 45
                            ? 'pH ve HCO₃⁻ düşük; ayrıca yüksek pCO₂ izobarı eşlik eden respiratuar asidoza (karma asidoz) işaret ediyor.'
                            : 'pH ve HCO₃⁻ düşüklüğü belirgin; noktanın soluna/aşağısına doğru pCO₂ izobarları solunumsal kompanzasyon derecesini gösterir.';
                        zoneTone = analysis.ph < 7.2 ? 'bad' : 'warn';
                      } else if (analysis.ph < 7.35 && analysis.hco3 >= 22) {
                        zoneLabel = 'Sol-Üst Kadran · Respiratuar Asidoz Bölgesi';
                        zoneDesc =
                          'Asidemi yüksek pCO₂ izobarında (sağ-yukarı uzanan eğriler) konumlanıyor; HCO₃⁻ yüksekliği renal kompanzasyonun (akut vs kronik) derinliğini yansıtır.';
                        zoneTone = analysis.ph < 7.2 ? 'bad' : 'warn';
                      } else if (analysis.ph > 7.45 && analysis.hco3 > 26) {
                        zoneLabel = 'Sağ-Üst Kadran · Metabolik Alkaloz Bölgesi';
                        zoneDesc =
                          analysis.pco2 < 35
                            ? 'pH ve HCO₃⁻ yüksek; düşük pCO₂ izobarı eşlik eden respiratuar alkaloza (karma alkaloz) işaret ediyor.'
                            : 'Alkalemi ve HCO₃⁻ yüksekliği hakim; yüksek pCO₂ izobarlarına kayma solunumsal kompanzasyonu gösterir.';
                        zoneTone = analysis.ph > 7.6 ? 'bad' : 'warn';
                      } else if (analysis.ph > 7.45 && analysis.hco3 <= 26) {
                        zoneLabel = 'Sağ-Alt Kadran · Respiratuar Alkaloz Bölgesi';
                        zoneDesc =
                          'Alkalemi düşük pCO₂ izobarında konumlanıyor; HCO₃⁻ düşüşü akut veya kronik renal kompanzasyonu (veya eşlik eden metabolik asidozu) yansıtır.';
                        zoneTone = analysis.ph > 7.6 ? 'bad' : 'warn';
                      } else {
                        zoneLabel = 'Normal pH Bandında Sınır / Kompanse Konum';
                        zoneDesc =
                          'pH normal aralıkta ancak HCO₃⁻ referans kutusunun dışında — kronik kompanzasyon veya zıt yönlü karma bozukluk açısından kompanzasyon adımını inceleyin.';
                        zoneTone = 'warn';
                      }
                    }

                    return (
                      <div className={`rounded-lg border p-2.5 text-[11.5px] leading-relaxed space-y-1 ${stepToneStyle(zoneTone)}`}>
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className={`font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                            Harita Yorumu: {zoneLabel}
                          </span>
                          <span className={`font-mono text-[10.5px] tabular-nums ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                            pCO₂ {formatTr(analysis.pco2, 0)} izobarı
                          </span>
                        </div>
                        <p className={isDark ? 'text-slate-300' : 'text-slate-700'}>{zoneDesc}</p>
                        {pinnedBaseline && (
                          <p className={`text-[11px] font-mono tabular-nums pt-0.5 ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                            Trend Vektörü: pH {formatSignedTr(analysis.ph - pinnedBaseline.ph, 2)} · HCO₃⁻ {formatSignedTr(analysis.hco3 - pinnedBaseline.hco3, 1)} · pCO₂ {formatSignedTr(analysis.pco2 - pinnedBaseline.pco2, 0)} mmHg
                          </p>
                        )}
                      </div>
                    );
                  })()}
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Yeşil/teal kutu fizyolojik normal bölgeyi, eğriler sabit pCO₂ (10–80 mmHg) izobarlarını gösterir.
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-4 space-y-3 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Stewart SBE Katkıları (mEq/L)
                    </h4>
                    <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Story (BJA 2004)
                    </span>
                  </div>

                  {analysis.stewartRows ? (
                    <div className="space-y-3 pt-1">
                      {analysis.stewartRows.map((row) => {
                        const widthPct = Math.min(50, (Math.abs(row.value) / stewartMax) * 50);
                        const isPos = row.value >= 0;
                        return (
                          <div key={row.label} className="space-y-0.5">
                            <div className="grid grid-cols-[125px_1fr_56px] items-center gap-2 text-xs">
                              <span className={`truncate ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                {row.label}
                              </span>
                              <div
                                className={`relative h-3.5 rounded ${
                                  isDark ? 'bg-slate-950' : 'bg-slate-100'
                                }`}
                              >
                                <div
                                  className={`absolute top-0 bottom-0 left-1/2 w-px ${
                                    isDark ? 'bg-slate-600' : 'bg-slate-400'
                                  }`}
                                />
                                <div
                                  className={`absolute top-0 bottom-0 rounded-xs ${
                                    isPos ? 'bg-teal-500' : 'bg-rose-500'
                                  }`}
                                  style={{
                                    left: isPos ? '50%' : undefined,
                                    right: !isPos ? '50%' : undefined,
                                    width: `${widthPct}%`
                                  }}
                                />
                              </div>
                              <span className="text-right font-mono font-semibold tabular-nums">
                                {formatSignedTr(row.value)}
                              </span>
                            </div>
                            {row.detail && (
                              <div className={`text-[10px] font-mono pl-[133px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                {row.detail}
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* Total SBE row */}
                      <div
                        className={`pt-2.5 border-t grid grid-cols-[125px_1fr_56px] items-center gap-2 text-xs font-bold ${
                          isDark ? 'border-slate-800 text-white' : 'border-slate-200 text-slate-900'
                        }`}
                      >
                        <span>Toplam SBE</span>
                        <div className={`relative h-3.5 rounded ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                          <div
                            className={`absolute top-0 bottom-0 left-1/2 w-px ${
                              isDark ? 'bg-slate-600' : 'bg-slate-400'
                            }`}
                          />
                          <div
                            className={`absolute top-0 bottom-0 rounded-xs ${
                              analysis.sbe >= 0 ? 'bg-teal-600' : 'bg-rose-600'
                            }`}
                            style={{
                              left: analysis.sbe >= 0 ? '50%' : undefined,
                              right: analysis.sbe < 0 ? '50%' : undefined,
                              width: `${Math.min(50, (Math.abs(analysis.sbe) / stewartMax) * 50)}%`
                            }}
                          />
                        </div>
                        <span className="text-right font-mono tabular-nums">
                          {formatSignedTr(analysis.sbe)}
                        </span>
                      </div>

                      <p className={`text-[11px] pt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Negatif (kırmızı) değerler asidoz yönünde, pozitif (teal) değerler alkaloz yönünde katkıyı gösterir.
                      </p>
                    </div>
                  ) : (
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Na⁺, Cl⁻, albümin ve laktat girildiğinde SBE’nin Stewart bileşenleri burada hesaplanır.
                    </p>
                  )}
                </div>
              </div>

              {/* 4. Interactive Bedside Action & Temperature Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Mechanical Ventilation Target Calculator */}
                <div
                  className={`rounded-xl border p-4 space-y-3 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      <Wind className="w-4 h-4 text-teal-500" />
                      <span>Mekanik Ventilasyon PaCO₂ Hedef Ayarı</span>
                    </h4>
                  </div>

                  {analysis.sampleType === 'vbg' && (
                    <div
                      className={`p-2.5 rounded-lg border text-[11px] leading-relaxed flex items-start gap-2 ${
                        isDark
                          ? 'bg-amber-950/30 border-amber-800/70 text-amber-200'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        Venöz kan gazında (VBG) PvCO₂ ventilatör ayarlamasında doğrudan PaCO₂ yerine kullanılmamalıdır; hedef dakika ventilasyonu için AKG doğrulaması gerekir.
                      </span>
                    </div>
                  )}

                  {inputs.respChronicity === 'chronic' && analysis.pco2 > 48 && (
                    <div
                      className={`p-2.5 rounded-lg border text-[11px] leading-relaxed ${
                        isDark
                          ? 'bg-sky-950/30 border-sky-800/70 text-sky-200'
                          : 'bg-sky-50 border-sky-200 text-sky-900'
                      }`}
                    >
                      <strong>Kronik hiperkapni uyarısı:</strong> PaCO₂ hızla 40 mmHg’ye düşürülmez (post-hiperkapnik metabolik alkaloz ve nöbet riski); hastanın bazaline doğru kademeli düşüş hedeflenir.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelTextClass} htmlFor="mv-target-pco2">
                        Hedef PaCO₂ (mmHg)
                      </label>
                      <input
                        id="mv-target-pco2"
                        type="number"
                        step="1"
                        value={targetPco2}
                        onChange={(e) => setTargetPco2(e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                    <div>
                      <label className={labelTextClass} htmlFor="mv-current">
                        Mevcut MV (L/dk)
                      </label>
                      <input
                        id="mv-current"
                        type="number"
                        step="0.2"
                        value={currentMvLmin}
                        onChange={(e) => setCurrentMvLmin(e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  {mvCalc && (
                    <div
                      className={`p-3 rounded-lg border text-xs space-y-1 ${
                        isDark ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="font-semibold flex items-center justify-between">
                        <span>Önerilen Dakika Ventilasyonu Değişimi</span>
                        <span className="font-mono font-bold text-teal-600 dark:text-teal-400 tabular-nums">
                          {mvCalc.pctDelta >= 0 ? '+' : '−'}%{formatTr(Math.abs(mvCalc.pctDelta), 0)}
                          {mvCalc.targetMv !== null ? ` (${formatTr(mvCalc.targetMv, 1)} L/dk)` : ''}
                        </span>
                      </div>
                      <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Alveoler ventilasyon formülü: Yeni MV = Mevcut MV × (Mevcut PaCO₂ / Hedef PaCO₂). ARDS/KOAH’da permisif hiperkapni (pH ≥ 7,20) ve plato basıncı ≤ 30 cmH₂O hedeflenir.
                      </p>
                    </div>
                  )}
                </div>

                {/* NaHCO3 Deficit Helper (always visible — never hidden by temperature correction) */}
                <div
                  className={`rounded-xl border p-4 space-y-3 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Bikarbonat Açığı &amp; Sıvı Planı Hesaplayıcısı
                    </h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32">
                      <label className={labelTextClass} htmlFor="abg-wt">
                        Hasta Kilosu (kg)
                      </label>
                      <input
                        id="abg-wt"
                        type="number"
                        step="1"
                        value={patientWeightKg}
                        onChange={(e) => setPatientWeightKg(e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                    <div
                      className={`flex-1 text-xs font-mono tabular-nums p-2.5 rounded-lg border ${
                        bicarbCalc.kind === 'alkalemia_risk'
                          ? isDark
                            ? 'bg-rose-950/35 border-rose-800/70 text-rose-200'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {bicarbCalc.kind === 'ready' ? (
                        <>
                          <div>
                            Toplam Açık (Hedef HCO₃⁻ 20): <strong>{formatTr(bicarbCalc.deficit, 0)} mEq</strong>
                          </div>
                          <div className="text-[11px] opacity-80 mt-0.5 font-sans">
                            Endike ise başlangıçta yarısı (~{formatTr(bicarbCalc.halfDose, 0)} mEq) yavaş infüzyonla verilir ve kontrol AKG alınır.
                          </div>
                        </>
                      ) : bicarbCalc.kind === 'alkalemia_risk' ? (
                        <span className="font-sans font-semibold">
                          Alkalemi / normal pH (pH ≥ 7,35): Kompanzatuvar düşük HCO₃⁻ durumunda NaHCO₃ verilmez (tehlikeli alkalemi riski)!
                        </span>
                      ) : bicarbCalc.kind === 'no_metabolic_acidosis' ? (
                        <span className="font-sans">
                          Metabolik asidoz saptanmadı — düşük HCO₃⁻ kompansatuvar olduğundan NaHCO₃ replasmanı endike değildir.
                        </span>
                      ) : bicarbCalc.kind === 'mild_deficit' ? (
                        <span className="font-sans">
                          HCO₃⁻ 20–21,9 mmol/L — bikarbonat replasmanı gerektirecek düzeyde metabolik açık yok.
                        </span>
                      ) : bicarbCalc.kind === 'normal_hco3' ? (
                        <span className="font-sans">
                          HCO₃⁻ ≥ 22 mmol/L — bikarbonat açığı hesaplanacak düzeyde metabolik açık yok.
                        </span>
                      ) : (
                        <span className="font-sans">
                          Geçerli hasta kilosu (kg) girin.
                        </span>
                      )}
                    </div>
                  </div>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Uyarı: DKA ve laktik asidozda altta yatan neden düzeltilmeden rutin NaHCO₃ önerilmez; NAGMA veya hiperkalemi eşlikli ağır asidemide (pH &lt; 7,15) etkin ventilasyon eşliğinde değerlendirilir.
                  </p>
                </div>
              </div>

              {/* 4B. Dedicated Temperature Correction Card (shown whenever temp != 37°C without hiding Bicarb) */}
              {analysis.tempCorrection && (
                <div
                  className={`rounded-xl border p-4 space-y-3 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      <Thermometer className="w-4 h-4 text-sky-500" />
                      <span>Sıcaklık Düzeltmesi ({formatTr(analysis.tempCorrection.tempC, 1)} °C)</span>
                    </h4>
                    <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Alpha-stat vs pH-stat
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono tabular-nums">
                    <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[11px] font-sans font-semibold text-teal-600 dark:text-teal-400">
                        Alpha-stat (37 °C Cihaz Okuması)
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                        <span>pH: <strong>{formatTr(analysis.rawPh, 2)}</strong></span>
                        <span>pCO₂: <strong>{formatTr(analysis.rawPco2, 0)} mmHg</strong></span>
                        {(() => {
                          const rawPao2 = analysis.alveolarOxygen?.pao2Arterial ?? parseNum(inputs.pao2);
                          return rawPao2 !== null && rawPao2 > 0 && rawPao2 <= 800 ? (
                            <span>PaO₂: <strong>{formatTr(rawPao2, 0)} mmHg</strong></span>
                          ) : null;
                        })()}
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[11px] font-sans font-semibold text-sky-600 dark:text-sky-400">
                        pH-stat ({formatTr(analysis.tempCorrection.tempC, 1)} °C Hasta Sıcaklığı)
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                        <span>pH: <strong>{formatTr(analysis.tempCorrection.phStatPh, 2)}</strong></span>
                        <span>pCO₂: <strong>{formatTr(analysis.tempCorrection.phStatPco2, 0)} mmHg</strong></span>
                        {analysis.tempCorrection.phStatPao2 !== null && (
                          <span>PaO₂: <strong>{formatTr(analysis.tempCorrection.phStatPao2, 0)} mmHg</strong></span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Erişkin KPB ve serebral otoregülasyonda yaygın olarak Alpha-stat (37 °C okuması) tercih edilir; pediatrik/derin hipotermik sirkulatuar arrestte pH-stat stratejisi düşünülebilir.
                  </p>
                </div>
              )}

              {/* 5. Step-by-Step Clinical Trace */}
              <div
                className={`rounded-xl border p-4 space-y-3 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Adım Adım Sistematik Değerlendirme
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopyStepsReport}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      copiedSteps
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : isDark
                          ? 'bg-slate-950 border-slate-700 text-teal-300 hover:bg-slate-800 hover:border-teal-500/60'
                          : 'bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100'
                    }`}
                  >
                    {copiedSteps ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSteps ? 'Rapor Kopyalandı' : 'Raporu Kopyala'}</span>
                  </button>
                </div>
                <ol className="space-y-2">
                  {analysis.steps.map((step, idx) => (
                    <li
                      key={`${step.title}-${idx}`}
                      className={`p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${stepToneStyle(step.tone)}`}
                    >
                      <span className="mt-0.5">{renderToneIcon(step.tone, 'w-4 h-4')}</span>
                      <div className="min-w-0 flex-1">
                        <div className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                          {idx + 1}. {step.title}
                        </div>

                        {step.subItems && step.subItems.length > 0 ? (
                          <div className="mt-2 space-y-2">
                            {step.subItems.map((sub, si) => (
                              <div
                                key={si}
                                className={`rounded-md border px-2.5 py-2 space-y-0.5 ${
                                  isDark
                                    ? 'bg-slate-950/60 border-slate-800/90'
                                    : 'bg-white/80 border-slate-200/90'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className={`font-bold text-[11.5px] ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                                    {sub.label}
                                  </span>
                                  {sub.metric && (
                                    <span
                                      className={`font-mono font-bold text-[11px] tabular-nums ${
                                        sub.tone === 'bad'
                                          ? isDark
                                            ? 'text-rose-300'
                                            : 'text-rose-700'
                                          : sub.tone === 'warn'
                                            ? isDark
                                              ? 'text-amber-300'
                                              : 'text-amber-800'
                                            : sub.tone === 'ok'
                                              ? isDark
                                                ? 'text-emerald-300'
                                                : 'text-emerald-700'
                                              : isDark
                                                ? 'text-slate-300'
                                                : 'text-slate-700'
                                      }`}
                                    >
                                      {sub.metric}
                                    </span>
                                  )}
                                </div>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-700'}>{sub.text}</p>
                              </div>
                            ))}
                          </div>
                        ) : step.stewartBreakdown ? (
                          <div className="mt-2 space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.stewartBreakdown.rows.map((row) => (
                                <div
                                  key={row.label}
                                  className={`rounded-md border px-2.5 py-2 flex items-center justify-between gap-2 ${
                                    row.direction === 'acid'
                                      ? isDark
                                        ? 'bg-rose-950/30 border-rose-900/60'
                                        : 'bg-rose-50/70 border-rose-200/80'
                                      : row.direction === 'alkali'
                                        ? isDark
                                          ? 'bg-teal-950/30 border-teal-900/60'
                                          : 'bg-teal-50/70 border-teal-200/80'
                                        : isDark
                                          ? 'bg-slate-950/60 border-slate-800'
                                          : 'bg-white/80 border-slate-200'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className={`font-semibold text-[11.5px] ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                                      {row.label}
                                    </div>
                                    {row.note && (
                                      <div className={`text-[10.5px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        {row.note}
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-right shrink-0">
                                    <div
                                      className={`font-mono font-bold text-xs tabular-nums ${
                                        row.direction === 'acid'
                                          ? isDark
                                            ? 'text-rose-300'
                                            : 'text-rose-700'
                                          : row.direction === 'alkali'
                                            ? isDark
                                              ? 'text-teal-300'
                                              : 'text-teal-700'
                                            : isDark
                                              ? 'text-slate-200'
                                              : 'text-slate-800'
                                      }`}
                                    >
                                      {formatSignedTr(row.value)} mEq/L
                                    </div>
                                    <div className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                      {row.direction === 'acid'
                                        ? 'Asidoz yönü'
                                        : row.direction === 'alkali'
                                          ? 'Alkaloz yönü'
                                          : 'Nötr etki'}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            {step.stewartBreakdown.warnings.length > 0 && (
                              <div className="space-y-1">
                                {step.stewartBreakdown.warnings.map((warnText, wi) => (
                                  <div
                                    key={wi}
                                    className={`rounded-md border px-2.5 py-1.5 text-[11.5px] flex items-start gap-1.5 ${
                                      isDark
                                        ? 'bg-amber-950/35 border-amber-800/60 text-amber-200'
                                        : 'bg-amber-50 border-amber-200 text-amber-900'
                                    }`}
                                  >
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{warnText}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className={`mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{step.body}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 6. Differential Diagnosis & Bedside Notes */}
              <div
                className={`rounded-xl border p-4 space-y-3 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Olası Nedenler ve Yatak Başı Klinik Notlar
                  </h4>
                  <button
                    type="button"
                    onClick={() => openDifferentialStage(analysis.disorders.length > 0 ? 'detected' : 'all')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isDark
                        ? 'bg-teal-950/50 border-teal-700/70 text-teal-300 hover:bg-teal-900/60'
                        : 'bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    <span>2. Aşama: Detaylı Tabloyu Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <ul className={`space-y-1.5 text-xs leading-relaxed list-disc pl-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {analysis.clinicalNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>

                {/* Direct Disorder Deep-Jump Pills into Stage 2 */}
                {analysis.disorders.length > 0 && (
                  <div
                    className={`pt-2.5 border-t flex flex-wrap items-center gap-1.5 ${
                      isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    <span className={`text-[11px] font-medium mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Detaylı etiyoloji tablosuna geç:
                    </span>
                    {analysis.disorders.map((d) => (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => openDifferentialStage(d.key)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-slate-950 border-slate-700 text-slate-200 hover:border-teal-500/60 hover:text-teal-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-800'
                        }`}
                      >
                        <span>
                          {d.key === 'mA'
                            ? analysis.cag !== null
                              ? analysis.highAg
                                ? '1.1 HAGMA (GOLDMARK)'
                                : '1.2 NAGMA / RTA'
                              : '1. Metabolik Asidoz'
                            : d.key === 'mK'
                              ? '2. Metabolik Alkaloz'
                              : d.key === 'rA'
                                ? '3. Respiratuar Asidoz'
                                : '4. Respiratuar Alkaloz'}
                        </span>
                        <ArrowRight className="w-3 h-3 text-teal-500" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </>
          )}
        </section>
      </div>

      {/* Dipnotlar Accordion (Kapalı Açılır) */}
      <section
        aria-labelledby="abg-footnotes-heading"
        className={`rounded-xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <button
          type="button"
          onClick={() => setShowFootnotes((v) => !v)}
          aria-expanded={showFootnotes}
          className={`w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
            isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50'
          }`}
        >
          <div className="min-w-0">
            <h3
              id="abg-footnotes-heading"
              className={`text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}
            >
              Dipnotlar: Parametre Tanımları, Klinik Önemi, Normal Aralıklar ve Formüller
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              HCO₃⁻(act) vs (std), Anyon Açığı, Delta indeksleri, SBE, Stewart, UAG, P/F, A–a, CaO₂, Osmolal Gap ve kompanzasyon kuralları · {showFootnotes ? 'Kapatmak için tıklayın' : 'Açmak için tıklayın'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`hidden sm:inline text-[11px] font-mono ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
              12 Başlık · Miller · Story (BJA)
            </span>
            <span
              className={`p-1.5 rounded-lg border ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {showFootnotes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </div>
        </button>

        {showFootnotes && (
          <div
            className={`p-5 pt-4 border-t space-y-5 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
        {/* 1 - 7 Temel Parametreler (AG, Delta Gap ve Delta Oranı Ayrı Kartlarda) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FootnoteCard
            number="1"
            title="Anyon Açığı (AG — Düzeltilmemiş & Albümin Düzeltmeli)"
            normalRange="8–12 mEq/L (K⁺ dahil: 12–16 mEq/L)"
            definition="Plazmada ölçülen ana katyon (Na⁺) ile ana anyonlar (Cl⁻ + HCO₃⁻) arasındaki fark olup ölçülmemiş anyon yükünü (başta albümin, fosfat, laktat, ketonlar) yansıtır."
            significance="Metabolik asidozun altta yatan mekanizmasını ayırır. Hipoalbüminemi AG’yi yapay olarak düşürdüğünden (her 1 g/dL düşüşte ~2,5 mEq/L) yoğun bakım ve cerrahide mutlaka Figge albümin düzeltmeli cAG kullanılmalıdır."
            formula="AG = Na⁺ − (Cl⁻ + HCO₃⁻)  |  cAG (Figge) = AG + 0,25 × (42 − Albümin [g/L])"
            interpretation={[
              { range: '≤ 12 mEq/L', meaning: 'Normal aralık (asidoz varsa hiperkloremik NAGMA).' },
              { range: '13–14 mEq/L', meaning: 'Sınırda değer; albümin düzeltmesi ve laktat/keton kontrolü önerilir.' },
              { range: '> 14 mEq/L', meaning: 'Yüksek Anyon Açıklı Metabolik Asidoz (HAGMA): laktat, keton, üremi, toksinler.' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="2"
            title="Delta Gap (ΔAG − ΔHCO₃⁻ ve Öngörülen HCO₃⁻)"
            normalRange="−6 ile +6 mEq/L (Öngörülen HCO₃⁻: 22–26 mmol/L)"
            definition="Anyon açığındaki artışın (ΔAG = AG − 12) bikarbonattaki düşüşle (ΔHCO₃⁻ = 24 − HCO₃⁻) 1:1 tamponlanıp tamponlanmadığını fark üzerinden ölçer. Albümin düşükse cAG bazlı hesaplanır."
            significance="Yüksek anyon açıklı asidoz (HAGMA) zemininde gizlenmiş ikinci bir metabolik asit-baz bozukluğunun (ek NAGMA veya ek metabolik alkaloz) varlığını saptar."
            formula="Delta Gap = ΔAG − ΔHCO₃⁻  |  Eşdeğer Öngörülen HCO₃⁻ = HCO₃⁻ + (AG − 12)"
            interpretation={[
              { range: '< −6 mEq/L (Öng. HCO₃⁻ < 22)', meaning: 'HCO₃⁻ beklenenden fazla düşmüş → HAGMA + eşlik eden Normal AG’li Asidoz (NAGMA).' },
              { range: '−6 ile +6 mEq/L (22–26)', meaning: 'Bikarbonat düşüşü AG artışıyla orantılı → Saf HAGMA.' },
              { range: '> +6 mEq/L (Öng. HCO₃⁻ > 26)', meaning: 'HCO₃⁻ beklenenden az düşmüş → HAGMA + eşlik eden Metabolik Alkaloz (veya kronik CO₂ retansiyonu).' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="3"
            title="Delta Oranı (Delta Ratio = ΔAG / ΔHCO₃⁻)"
            normalRange="1,0–2,0 (HAGMA varlığında yorumlanır)"
            definition="Anyon açığındaki artışın (ΔAG = AG − 12 veya cAG − 12), bikarbonat düşüşüne (ΔHCO₃⁻ = 24 − HCO₃⁻) oranıdır."
            significance="Delta Gap ile aynı fizyolojik ilkeyi oran olarak verir; ancak HAGMA’ya eşlik eden karma metabolik bozuklukların ayırımında klinik eşikleri en yaygın standardize edilen indekstir. (HCO₃⁻ ≥ 24 iken oran hesaplanmaz, gizli alkaloz aranır)."
            formula="Delta Oranı = (AG − 12) ÷ (24 − HCO₃⁻)  |  Albümin Düzeltmeli: (cAG − 12) ÷ (24 − HCO₃⁻)"
            interpretation={[
              { range: '< 0,4', meaning: 'Saf veya baskın Normal Anyon Açıklı (Hiperkloremik) Metabolik Asidoz (NAGMA).' },
              { range: '0,4 – 0,99', meaning: 'HAGMA ve NAGMA bir arada (örn. ishal + laktik asidoz veya salin resüsitasyonu sonrası DKA).' },
              { range: '1,0 – 2,0', meaning: 'Saf Yüksek Anyon Açıklı Metabolik Asidoz (laktik asidoz ~1,6’ya kadar çıkabilir).' },
              { range: '> 2,0', meaning: 'Eşlik eden Metabolik Alkaloz (kusma/diüretik) veya kronik respiratuar asidoz kompansasyonu.' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="4"
            title="SBE (Standart Baz Fazlası)"
            normalRange="−2 ile +2 mEq/L (Ağır baz açığı: < −10 mEq/L)"
            definition="Ekstraselüler sıvıyı (Hb 5 g/dL varsayımıyla) standart koşullarda (pCO₂ 40 mmHg, 37 °C) pH 7,40’a getirmek için gereken güçlü asit veya baz miktarıdır."
            significance="Akut pCO₂ değişimlerinden (solunumsal tamponlamadan) büyük ölçüde bağımsızdır. Saf metabolik yükü, hemorajik şok derinliğini (ATLS) ve resüsitasyon yanıtını izlemede en güvenilir metabolik göstergedir."
            formula="SBE = 0,93 × [HCO₃⁻ − 24,4 + 14,8 × (pH − 7,40)]"
            interpretation={[
              { range: '< −2 mEq/L', meaning: 'Metabolik asidoz yükü (ATLS: −2/−6 hafif, −6/−10 orta, <−10 ağır şok/asidoz).' },
              { range: '−2 ile +2 mEq/L', meaning: 'Normal metabolik asit-baz dengesi.' },
              { range: '> +2 mEq/L', meaning: 'Metabolik alkaloz veya kronik hiperkapniye ikincil renal kompansasyon.' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="5"
            title="PaO₂ / FiO₂ Oranı (Horowitz İndeksi)"
            normalRange="400–500 mmHg (Normal akciğer)"
            definition="Arteriyel parsiyel oksijen basıncının (PaO₂) solunan oksijen fraksiyonuna (FiO₂) bölünmesiyle elde edilen alveoler-arteriyel gaz değişim verimliliği indeksidir."
            significance="Farklı FiO₂ düzeylerindeki hastalarda hipoksemi şiddetini standardize eder. PEEP ≥ 5 cmH₂O altında Berlin ARDS sınıflamasının ve ventilatör PEEP/recruitment kararlarının temel ölçütüdür."
            formula="P/F Oranı = PaO₂ (mmHg) ÷ FiO₂ (0,21–1,00)"
            interpretation={[
              { range: '> 300 mmHg', meaning: 'Normal / belirgin oksijenasyon defekti yok (normal fizyolojik aralık 400–500).' },
              { range: '201 – 300 mmHg', meaning: 'Hafif oksijenasyon bozukluğu (PEEP ≥ 5 ile Hafif ARDS).' },
              { range: '101 – 200 mmHg', meaning: 'Orta düzey hipoksemi (PEEP ≥ 5 ile Orta ARDS).' },
              { range: '≤ 100 mmHg', meaning: 'Ağır hipoksemi / refrakter şant (PEEP ≥ 5 ile Ağır ARDS).' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="6"
            title="A–a Gradyenti (Alveoler–Arteriyel O₂ Farkı)"
            normalRange="Oda havası üst sınır ≈ (Yaş / 4) + 4 mmHg · FiO₂ > %21: +0,65 × (FiO₂% − 21)"
            definition="Alveol içindeki hesaplanan parsiyel oksijen basıncı (PAO₂) ile arter kanındaki ölçülen PaO₂ arasındaki basınç farkıdır."
            significance="Hipokseminin ekstrapulmoner hipoventilasyondan mı, yoksa intrinsik akciğer patolojisinden mi kaynaklandığını hızla ayırır. Yüksek FiO₂’de normal üst sınır fizyolojik olarak genişler."
            formula="PAO₂ = FiO₂ × (PB − 47) − (PaCO₂ / RQ)  [PB 760, RQ 0,8]  |  A–a = PAO₂ − PaO₂  |  FiO₂ > %21 sınır = (Yaş/4 + 4) + 0,65 × (FiO₂% − 21)"
            interpretation={[
              { range: '< 0 mmHg (Negatif)', meaning: 'Fizyolojik olarak imkânsız — FiO₂ düşük girilmiş (hasta O₂ alıyor olabilir), hava kabarcığı veya analizör hatası.' },
              { range: '0 – Düzeltilmiş Üst Sınır', meaning: 'Hipoksemi varsa neden alveoler hipoventilasyon (opioid, NMB) veya düşük FiO₂’dir.' },
              { range: '> Düzeltilmiş Üst Sınır', meaning: 'V/Q uyumsuzluğu, sağ-sol şant (atelektazi, emboli, ödem) veya difüzyon bozukluğu.' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="7"
            title="Oksijen İçeriği (CaO₂)"
            normalRange="16–20 mL O₂/dL (Kadın 16–18 · Erkek 18–20)"
            definition="100 mL (1 dL) arteriyel kanda hemoglobine kimyasal bağlı ve plazmada fiziksel olarak çözünmüş toplam oksijen hacmidir."
            significance="PaO₂ ve SpO₂ normalken dahi derin anemide veya masif kanamada CaO₂ çöker. Kalp debisi ile çarpılarak (DO₂ = CO × CaO₂) gerçek doku oksijen sunumunu ve eritrosit transfüzyon ihtiyacını belirler."
            formula="CaO₂ = (1,34 × Hb [g/dL] × SaO₂ [ondalık]) + (0,0031 × PaO₂ [mmHg])"
            interpretation={[
              { range: '16–20 mL O₂/dL', meaning: 'Normal arteriyel oksijen taşıma kapasitesi.' },
              { range: '12–15,9 mL O₂/dL', meaning: 'Sınırda düşük CaO₂ (hafif anemi veya desatürasyon; doku oksijen sunumu izlenmeli).' },
              { range: '< 12 mL O₂/dL', meaning: 'Belirgin azalmış CaO₂ (anemi veya desatürasyon; doku hipoksisini önlemek için DO₂ optimize edilmeli).' }
            ]}
            isDark={isDark}
            className="md:col-span-2"
          />
        </div>

        {/* 8. Stewart SBE Katkıları */}
        <div
          className={`rounded-xl border p-4 space-y-3 ${
            isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/80 border-slate-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                8. Stewart SBE Katkıları (Story Basitleştirilmiş Fizikokimyasal Yaklaşım)
              </h4>
              <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Toplam Standart Baz Fazlasını (SBE) dört bağımsız metabolik bileşene ayırır; pozitif (+) değerler alkaloz, negatif (−) değerler asidoz yönündeki etkiyi gösterir.
              </p>
            </div>
            <span className={`text-[11px] font-mono shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Σ Bileşenler = SBE (mEq/L)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FootnoteCard
              number="8a"
              title="Na–Cl (SID / Klor & Serbest Su Etkisi)"
              normalRange="−2 ile +2 mEq/L (Referans: Na⁺ − Cl⁻ ≈ 38 mEq/L)"
              definition="Ana güçlü katyon (Na⁺) ile ana güçlü anyon (Cl⁻) arasındaki farkın normal fizyolojik referans (38 mEq/L) ile sapmasını ifade eder."
              significance="Yüksek hacimli %0,9 NaCl infüzyonuna bağlı hiperkloremik asidozu veya kusma/diüretik kaynaklı hipokloremik alkalozu doğrudan niceler."
              formula="Na–Cl Katkısı = (Na⁺ − Cl⁻) − 38"
              interpretation={[
                { range: '< −2 mEq/L', meaning: 'Hiperkloremik (veya hiponatremik) asidoz yönünde katkı.' },
                { range: '> +2 mEq/L', meaning: 'Hipokloremik (veya hipernatremik) alkaloz yönünde katkı.' }
              ]}
              isDark={isDark}
            />

            <FootnoteCard
              number="8b"
              title="Albümin Etkisi (Zayıf Asit / Atot)"
              normalRange="−2 ile +2 mEq/L (Referans albümin: 42 g/L = 4,2 g/dL)"
              definition="Plazmadaki başlıca uçucu olmayan zayıf asit olan albüminin referans düzeyden sapmasının asit-baz dengesine etkisidir."
              significance="Hipoalbüminemi zayıf asit kaybı yaratarak alkalozlaştırıcı (+) etki yapar; yoğun bakım ve sepsis hastalarında ağır laktik veya hiperkloremik asidozu kısmen maskeleyebilir."
              formula="Albümin Katkısı = 0,25 × (42 − Albümin [g/L])"
              interpretation={[
                { range: '> +2 mEq/L', meaning: 'Hipoalbüminemi kaynaklı alkalozlaştırıcı etki (asidozu maskeler).' },
                { range: '< −2 mEq/L', meaning: 'Hiperalbüminemiye bağlı zayıf asit artışı (asitleştirici etki).' }
              ]}
              isDark={isDark}
            />

            <FootnoteCard
              number="8c"
              title="Laktat Etkisi"
              normalRange="−0,6 ile +0,5 mEq/L (Normal serum laktatı: 0,5–1,6 mmol/L)"
              definition="Güçlü bir organik anyon olan laktatın (pKa ≈ 3,86) bazal 1,0 mmol/L düzeyinin üzerindeki artışının SBE üzerine doğrudan asitleştirici katkısıdır."
              significance="Laktattaki her 1 mmol/L yükseliş SBE’yi yaklaşık 1 mEq/L negatife çeker; doku hipoperfüzyonu, şok ve anaerobik metabolizma yükünü net biçimde ortaya koyar."
              formula="Laktat Katkısı = 1 − Laktat (mmol/L)"
              interpretation={[
                { range: '< −1 mEq/L (Laktat >2)', meaning: 'Belirgin hiperlaktatemi / laktik asidoz yükü; doku perfüzyonunu değerlendirin.' }
              ]}
              isDark={isDark}
            />

            <FootnoteCard
              number="8d"
              title="Ölçülemeyen İyon (SIG Benzeri Katkı)"
              normalRange="−2 ile +2 mEq/L (Klinik anlamlı yük: < −5 mEq/L)"
              definition="Ölçülen SBE içinden Na–Cl, albümin ve laktat etkileri çıkarıldıktan sonra geriye kalan açıklanamayan güçlü iyon yüküdür."
              significance="Belirgin negatif değerler keton cisimleri, üremik anyonlar veya toksik alkol metabolitlerinin varlığını güçlü biçimde işaret eder."
              formula="Ölçülemeyen İyon = SBE − [(Na⁺ − Cl⁻ − 38) + 0,25×(42 − Alb g/L) + (1 − Laktat)]"
              interpretation={[
                { range: '< −5 mEq/L', meaning: 'Yüksek olasılıkla ölçülemeyen anyon (keton, üremi, salisilat, metanol/etilen glikol).' }
              ]}
              isDark={isDark}
            />
          </div>
        </div>

        {/* 9 - 10. Serum Osmolalitesi ve Osmolal Gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FootnoteCard
            number="9"
            title="Serum Osmolalitesi (Ölçülen & Hesaplanan)"
            normalRange="275–295 mOsm/kg (Efektif tonisite: 275–290)"
            definition="Plazma çözücü kilogramı başına düşen ozmotik aktif partikül yüküdür; başlıca bileşenleri Na⁺ (ve eşlik eden anyonlar), glukoz ve üredir."
            significance="Hipo/hipertonik bozuklukları ve DKA/HHS hiperosmolar durumları izler. Üre hücre zarını serbestçe geçtiği için efektif tonisite hesabında (2×Na⁺ + Glukoz/18) yer almaz; ancak laboratuvarda ölçülen osmolaliteyle karşılaştırmak için toplam hesaplanan osmolaliteye mutlaka eklenir."
            formula="Osm = 2×Na⁺ + (Glukoz ÷ 18) + (BUN ÷ 2,8)  |  Üre ile: (Üre ÷ 6) [BUN = Üre ÷ 2,14]"
            interpretation={[
              { range: '< 275 mOsm/kg', meaning: 'Hipoosmolalite (SIADH, su intoksikasyonu, gerçek hipotonik hiponatremi).' },
              { range: '275–295 mOsm/kg', meaning: 'Normal fizyolojik serum osmolalitesi.' },
              { range: '> 295 mOsm/kg', meaning: 'Hiperosmolalite (hipernatremi, DKA/HHS, üremi, mannitol/toksik alkol; >320 HHS eşiği).' }
            ]}
            isDark={isDark}
          />

          <FootnoteCard
            number="10"
            title="Osmolal Gap (Osmolal Açık)"
            normalRange="< 10 mOsm/kg (−10 ile +10 mOsm/kg)"
            definition="Ozmometre ile ölçülen gerçek serum osmolalitesinden formül ile hesaplanan serum osmolalitesinin çıkarılmasıyla elde edilen farktır."
            significance="Nedeni açıklanamayan yüksek anyon açıklı metabolik asidozda (HAGMA) düşük molekül ağırlıklı, ölçülemeyen ozmotik aktif maddelerin (metanol, etilen glikol, izopropanol, etanol, propilen glikol, mannitol) taramasında kullanılır. Toksik alkoller organik asitlere metabolize oldukça Osmolal Gap düşerken Anyon Açığı yükselir."
            formula="Osmolal Gap = Ölçülen Serum Osmolalitesi − Hesaplanan Osmolalite"
            interpretation={[
              { range: '≤ 10 mOsm/kg', meaning: 'Fizyolojik sınırda (ancak geç başvuran toksik alkol zehirlenmesini tek başına dışlamaz).' },
              { range: '> 10 mOsm/kg', meaning: 'Ölçülemeyen ozmol şüphesi — etanol düzeyini değerlendirin; açıklamıyorsa toksik alkol/mannitol araştırın.' },
              { range: '> 25 mOsm/kg', meaning: 'Metanol, etilen glikol, izopropanol veya yüksek doz mannitol açısından yüksek klinik olasılık.' }
            ]}
            isDark={isDark}
          />
        </div>

        {/* 11. Asit-Baz Kompanzasyon Kuralları (Winter & Boston) */}
        <div
          className={`rounded-xl border p-4 space-y-3 ${
            isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/80 border-slate-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                11. Asit–Baz Kompanzasyon Kuralları (Winter &amp; Boston)
              </h4>
              <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Primer bozukluğa karşı beklenen sekonder yanıtı hesaplar; ölçülen değer aralığın dışındaysa eşlik eden ikinci bir primer asit–baz bozukluğu mevcuttur.
              </p>
            </div>
            <span className={`text-[11px] font-mono shrink-0 ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
              Berend (NEJM 2014) · Boston
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr
                  className={`border-b text-[11px] ${
                    isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                  }`}
                >
                  <th className="py-1.5 pr-3 font-semibold">Primer Bozukluk</th>
                  <th className="py-1.5 pr-3 font-semibold">Beklenen Yanıt Formülü</th>
                  <th className="py-1.5 pr-3 font-semibold">Tolerans</th>
                  <th className="py-1.5 font-semibold">Fizyolojik Sınır / Süre</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y font-mono tabular-nums text-[11.5px] ${
                  isDark ? 'divide-slate-800/70 text-slate-200' : 'divide-slate-200/80 text-slate-800'
                }`}
              >
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Metabolik Asidoz (Winter)</td>
                  <td className="py-2 pr-3">pCO₂ = 1,5 × HCO₃⁻ + 8</td>
                  <td className="py-2 pr-3">± 2 mmHg</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Taban ≈ 10 mmHg (tam yanıt 12–24 sa)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Metabolik Alkaloz</td>
                  <td className="py-2 pr-3">pCO₂ = 40 + 0,7 × (HCO₃⁻ − 24)</td>
                  <td className="py-2 pr-3">± 5 mmHg</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Hipoksik ventilasyon tavanı ≈ 55 mmHg</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Akut Resp. Asidoz</td>
                  <td className="py-2 pr-3">HCO₃⁻ = 24 + 0,1 × (pCO₂ − 40)</td>
                  <td className="py-2 pr-3">± 2 mmol/L</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Hücre içi tampon tavanı ≈ 32 mmol/L (dk–sa)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Kronik Resp. Asidoz</td>
                  <td className="py-2 pr-3">HCO₃⁻ = 24 + 0,35 × (pCO₂ − 40)</td>
                  <td className="py-2 pr-3">± 3 mmol/L</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Renal tavan ≈ 45 mmol/L (3–5 gün)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Akut Resp. Alkaloz</td>
                  <td className="py-2 pr-3">HCO₃⁻ = 24 − 0,2 × (40 − pCO₂)</td>
                  <td className="py-2 pr-3">± 2 mmol/L</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Akut taban ≈ 18 mmol/L (dk–sa)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-sans font-semibold">Kronik Resp. Alkaloz</td>
                  <td className="py-2 pr-3">HCO₃⁻ = 24 − 0,4 × (40 − pCO₂)</td>
                  <td className="py-2 pr-3">± 3 mmol/L</td>
                  <td className="py-2 font-sans text-[11px] opacity-80">Renal taban ≈ 12 mmol/L (2–5 gün)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <strong>Altın Kural:</strong> Kronik respiratuar alkaloz dışında fizyolojik kompanzasyon pH’yı asla tam normale (7,38–7,42) döndürmez. Normal pH ile birlikte pCO₂ ve HCO₃⁻ zıt yönlerde belirgin anormalse eş zamanlı mikst bozukluk düşünülmelidir.
          </p>
        </div>

        {/* 12. HCO3(act) vs HCO3(std) ve İdrar Anyon Açığı (UAG) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FootnoteCard
            number="12a"
            title="Gerçek HCO₃⁻(act) vs Standart HCO₃⁻(std)"
            normalRange="22–26 mmol/L"
            definition="HCO₃⁻(act) hastanın ölçülen pH ve PaCO₂’sinden Henderson–Hasselbalch denklemiyle hesaplanan gerçek plazma bikarbonatıdır. HCO₃⁻(std) ise örneğin PaCO₂ 40 mmHg, 37 °C ve tam O₂ satürasyonuna teorik olarak dengelenmiş varsayımsal değeridir."
            significance="Winter, Boston, Anyon Açığı (AG) ve Delta Oranı gibi tüm yatak başı asit-baz formülleri mutlaka HCO₃⁻(act) ile çalışır. Akut hiperkapni/hipokapnide HCO₃⁻(std) girilmesi Henderson–Hasselbalch tutarsızlığına ve hatalı AG hesabına yol açar."
            formula="HCO₃⁻(act) = 0,03 × PaCO₂ × 10^(pH − 6,10)"
            isDark={isDark}
          />

          <FootnoteCard
            number="12b"
            title="İdrar Anyon Açığı (UAG)"
            normalRange="NAGMA’da Negatif (< 0 mEq/L) vs Pozitif (> +10 mEq/L)"
            definition="Spot idrarda ölçülen ana katyonlar (İdrar Na⁺ + İdrar K⁺) ile ana anyon (İdrar Cl⁻) arasındaki fark olup idrar amonyum (NH₄⁺) atılımının dolaylı göstergesidir."
            significance="Normal Anyon Açıklı Metabolik Asidozda (NAGMA) gastrointestinal bikarbonat kaybını (böbrek sağlam → NH₄⁺ artar → Cl⁻ artar → UAG negatif) renal tübüler asidozdan (RTA → NH₄⁺ atılamaz → UAG pozitif) ayırır."
            formula="UAG = (İdrar Na⁺ + İdrar K⁺) − İdrar Cl⁻"
            interpretation={[
              { range: '< 0 mEq/L (Negatif)', meaning: 'Renal amonyum yanıtı sağlam → GI kayıp (ishal, fistül) veya eksojen klor yükü (neGUTive).' },
              { range: '> +10 mEq/L (Pozitif)', meaning: 'Bozulmuş renal asidifikasyon → Tip 1, Tip 2 veya Tip 4 RTA ya da erken KBH.' }
            ]}
            isDark={isDark}
          />
        </div>
          </div>
        )}
      </section>

      {/* En Alt Bölüm: Dayanak Kaynaklar & Güncel Literatür (Dipnotlar'dan sonra) */}
      <section
        aria-label="Dayanak Kaynaklar ve Güncel Literatür"
        className={`rounded-xl border p-4 space-y-2 ${
          isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          <BookOpen className="w-3.5 h-3.5 text-teal-500" />
          <span>Dayanak Kaynaklar &amp; Güncel Literatür</span>
        </div>
        <ul className={`text-[11px] space-y-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          <li>
            • <strong>Gropper MA et al.</strong> <em>Miller&apos;s Anesthesia</em> (9th &amp; 10th Eds.), Acid–Base Equilibrium &amp; Blood Gas Analysis. Elsevier.
          </li>
          <li>
            • <strong>Butterworth JF, Mackey DC, Wasnick JD.</strong> <em>Morgan &amp; Mikhail&apos;s Clinical Anesthesiology</em> (7th Ed.), Acid–Base Balance &amp; Management. McGraw-Hill.
          </li>
          <li>
            • <strong>Story DA, Morimatsu H, Bellomo R.</strong> Strong ions, weak acids and base excess: a simplified Fencl-Stewart approach to clinical acid-base disorders. <em>British Journal of Anaesthesia</em>. 2004;92(1):54–60.
          </li>
          <li>
            • <strong>Figge J, Jabor A, Kazda A, Fencl V.</strong> Anion gap and hypoalbuminemia. <em>Critical Care Medicine</em>. 1998;26(11):1807–1810.
          </li>
          <li>
            • <strong>Berend K, de Vries AP, Gans RO.</strong> Physiological approach to assessment of acid-base disturbances. <em>New England Journal of Medicine</em>. 2014;371(15):1434–1445.
          </li>
        </ul>
        <div className={`text-[11px] pt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          Klinik karar destek aracıdır; hastanın hemodinamik muayenesi ve sorumlu hekim değerlendirmesinin yerini tutmaz.
        </div>
      </section>
        </>
      )}
    </div>
  );
};

interface FootnoteCardProps {
  number: string;
  title: string;
  normalRange: string;
  definition: string;
  significance: string;
  formula: string;
  interpretation?: { range: string; meaning: string }[];
  isDark: boolean;
  className?: string;
}

const FootnoteCard: React.FC<FootnoteCardProps> = ({
  number,
  title,
  normalRange,
  definition,
  significance,
  formula,
  interpretation,
  isDark,
  className = ''
}) => {
  return (
    <article
      className={`rounded-xl border p-4 space-y-2.5 flex flex-col justify-between ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      } ${className}`}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {number}. {title}
          </h4>
          <span
            className={`text-[11px] font-mono tabular-nums font-semibold ${
              isDark ? 'text-teal-400' : 'text-teal-700'
            }`}
          >
            Normal: {normalRange}
          </span>
        </div>

        <div className={`text-xs leading-relaxed space-y-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          <p>
            <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>Tanım:</strong> {definition}
          </p>
          <p>
            <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>Klinik Önem:</strong> {significance}
          </p>
        </div>

        {interpretation && interpretation.length > 0 && (
          <div
            className={`rounded-lg border p-2.5 space-y-1 text-[11px] leading-snug ${
              isDark ? 'bg-slate-950/50 border-slate-800/80 text-slate-300' : 'bg-slate-50/90 border-slate-200/80 text-slate-700'
            }`}
          >
            <div className={`font-semibold text-[11px] ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Referans Eşikleri &amp; Yorum:
            </div>
            {interpretation.map((item) => (
              <div key={item.range} className="flex items-baseline gap-1.5">
                <span className={`font-mono tabular-nums font-semibold shrink-0 ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
                  {item.range}:
                </span>
                <span>{item.meaning}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-mono tabular-nums ${
          isDark
            ? 'bg-slate-950/70 border-slate-800 text-slate-200'
            : 'bg-slate-50 border-slate-200 text-slate-800'
        }`}
      >
        <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Hesaplama: </span>
        {formula}
      </div>
    </article>
  );
};

interface MetricTileProps {
  label: string;
  value: string;
  sub?: string;
  tone: SeverityTone;
  isDark: boolean;
}

const MetricTile: React.FC<MetricTileProps> = ({ label, value, sub, tone, isDark }) => {
  const borderClass =
    tone === 'bad'
      ? isDark
        ? 'border-rose-800/70 bg-rose-950/25'
        : 'border-rose-200 bg-rose-50/60'
      : tone === 'warn'
        ? isDark
          ? 'border-amber-800/70 bg-amber-950/20'
          : 'border-amber-200 bg-amber-50/60'
        : isDark
          ? 'border-slate-800 bg-slate-900'
          : 'border-slate-200 bg-white';

  const valClass =
    tone === 'bad'
      ? isDark
        ? 'text-rose-300'
        : 'text-rose-700'
      : tone === 'warn'
        ? isDark
          ? 'text-amber-300'
          : 'text-amber-800'
        : isDark
          ? 'text-white'
          : 'text-slate-900';

  return (
    <div className={`rounded-xl border p-3 ${borderClass}`}>
      <div className={`text-[11px] font-medium truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {label}
      </div>
      <div className={`text-lg font-bold font-mono tabular-nums mt-0.5 ${valClass}`}>{value}</div>
      {sub && (
        <div className={`text-[10.5px] font-mono tabular-nums mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {sub}
        </div>
      )}
    </div>
  );
};
