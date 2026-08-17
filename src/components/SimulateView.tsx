import React, { useState, useEffect, useRef } from 'react';
import { SimulationResult, AssumptionParam } from '../types';
import { DEMO_SCENARIOS } from '../data/demoScenarios';
import { checkSpellingLocal, checkPromptSpelling, SpellCheckResult } from '../utils/spellcheck';
import {
  Play,
  RotateCcw,
  Sliders,
  Database,
  Layers,
  Calendar,
  MapPin,
  Target,
  Sparkles,
  AlertCircle,
  Info,
  TreePine,
  Zap,
  Recycle,
  Waves,
  Car,
  Compass,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Wand2,
  CheckCircle2
} from 'lucide-react';

interface SimulateViewProps {
  initialResult: SimulationResult | null;
  rawPrompt: string;
  onRunSimulation: (prompt: string, horizon: number, customAssumptions: AssumptionParam[]) => void;
  onSelectScenarioPreset: (scenario: SimulationResult) => void;
  isLoading: boolean;
}

export const SimulateView: React.FC<SimulateViewProps> = ({
  initialResult,
  rawPrompt,
  onRunSimulation,
  onSelectScenarioPreset,
  isLoading
}) => {
  const [horizon, setHorizon] = useState<number>(initialResult?.scenario.selectedTimeHorizon || 50);
  const [assumptions, setAssumptions] = useState<AssumptionParam[]>(initialResult?.assumptions || []);
  const [promptInput, setPromptInput] = useState<string>(rawPrompt || initialResult?.scenario.rawPrompt || '');
  const [isAssumptionsExpanded, setIsAssumptionsExpanded] = useState<boolean>(true);
  const [isBaselinesExpanded, setIsBaselinesExpanded] = useState<boolean>(false);

  // Spell checking state
  const [spellCheck, setSpellCheck] = useState<SpellCheckResult | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialResult) {
      setHorizon(initialResult.scenario.selectedTimeHorizon);
      setAssumptions(initialResult.assumptions);
      if (initialResult.scenario.rawPrompt) {
        setPromptInput(initialResult.scenario.rawPrompt);
      }
    }
  }, [initialResult]);

  // Debounced spell check for the editable prompt
  useEffect(() => {
    const trimmed = promptInput.trim();
    if (!trimmed || trimmed.length < 4) {
      setSpellCheck(null);
      return;
    }

    const local = checkSpellingLocal(trimmed);
    if (local.hasCorrection) {
      setSpellCheck(local);
    } else {
      setSpellCheck(null);
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await checkPromptSpelling(trimmed);
        if (res.hasCorrection) {
          setSpellCheck(res);
        } else if (!local.hasCorrection) {
          setSpellCheck(null);
        }
      } catch (_e) {
        // Keep local
      }
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [promptInput]);

  const handleAssumptionChange = (id: string, newValue: number) => {
    setAssumptions(prev => prev.map(a => a.id === id ? { ...a, value: newValue } : a));
  };

  const handleResetAssumptions = () => {
    if (initialResult) {
      setAssumptions(initialResult.assumptions);
      setHorizon(initialResult.scenario.selectedTimeHorizon);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    onRunSimulation(promptInput.trim(), horizon, assumptions);
  };

  const timeHorizonOptions = [5, 10, 25, 50, 75, 100];

  const presets = [
    { key: 'chennai_trees', label: 'Plant 1M Trees in Chennai', icon: TreePine, data: DEMO_SCENARIOS.chennai_trees },
    { key: 'chennai_cars', label: 'Chennai Private Car Surge', icon: Car, data: DEMO_SCENARIOS.chennai_cars },
    { key: 'india_renewables', label: 'India 60% Renewables 2050', icon: Zap, data: DEMO_SCENARIOS.india_renewables },
    { key: 'plastic_reduction', label: '50% Global Plastic Cut', icon: Recycle, data: DEMO_SCENARIOS.plastic_reduction },
    { key: 'coastal_sea_level', label: '1m Sea-Level Rise', icon: Waves, data: DEMO_SCENARIOS.coastal_sea_level }
  ];

  const getStatusBadge = (category: string) => {
    switch (category) {
      case 'REFERENCE DATA':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono terra-badge-ref uppercase font-bold">REFERENCE DATA</span>;
      case 'USER ASSUMPTION':
      case 'SCENARIO ASSUMPTION':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono terra-badge-assumption uppercase font-bold">ASSUMPTION</span>;
      case 'MODEL ESTIMATE':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono terra-badge-estimate uppercase font-bold">MODEL ESTIMATE</span>;
      case 'QUALITATIVE':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono terra-badge-qualitative uppercase font-bold">QUALITATIVE</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono terra-badge-nodata uppercase font-bold">INSUFFICIENT DATA</span>;
    }
  };

  const currentPresetKey = presets.find(p => p.data.scenario.title === initialResult?.scenario.title)?.key;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-4 sm:space-y-8">
      {/* Top Scenario Preset Selector Strip */}
      <div className="terra-card p-3 sm:p-4 bg-[#0f1218] border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 shadow-lg">
        <div className="flex items-center gap-2 shrink-0">
          <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
            SCENARIO PRESETS:
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none snap-x">
          {presets.map((p) => {
            const Icon = p.icon;
            const isCurrent = currentPresetKey === p.key;

            return (
              <button
                key={p.key}
                type="button"
                onClick={() => onSelectScenarioPreset(p.data)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all whitespace-nowrap snap-center shrink-0 min-h-[38px] ${
                  isCurrent
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/80 font-bold shadow-sm'
                    : 'bg-[#050608] text-gray-400 border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Page Header & Run Simulation CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-1 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            <span>SCENARIO CONFIGURATION & SYSTEM DYNAMICS</span>
          </div>
          <h1 className="text-lg sm:text-3xl font-bold text-white font-mono leading-tight">
            {initialResult ? initialResult.scenario.title : 'Configure Scenario Model'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 font-sans hidden sm:block">
            Review spatial boundaries, time horizon, interconnected systems, and adjustable model assumptions.
          </p>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={handleSubmit}
          disabled={isLoading || !promptInput.trim()}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shrink-0 min-h-[44px]"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
              <span>SIMULATING MODEL...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>RUN SIMULATION</span>
            </>
          )}
        </button>
      </div>

      {/* Structured Configuration Hierarchy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
        {/* Left Column: 1. SCENARIO, 2. LOCATION, 3. TIME HORIZON, 4. AFFECTED SYSTEMS */}
        <div className="lg:col-span-1 space-y-4 sm:space-y-6">
          <div className="terra-card p-4 sm:p-6 space-y-3.5 sm:space-y-5 bg-[#0f1218] border-white/10 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3">
              <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-400" />
                <span>SCENARIO SPECIFICATION</span>
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                Model Ready
              </span>
            </div>

            {/* 1. SCENARIO SUMMARY & PROMPT */}
            <div className="space-y-1 sm:space-y-2">
              <label htmlFor="simulate-scenario-textarea" className="text-[10px] sm:text-xs font-mono text-gray-400 uppercase flex items-center justify-between">
                <span>Scenario Prompt / Intervention</span>
                <span className="text-[9px] text-emerald-400 lowercase font-sans">(editable)</span>
              </label>
              <textarea
                id="simulate-scenario-textarea"
                rows={3}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#050608] border border-white/15 focus:border-emerald-400 text-xs text-gray-100 font-sans leading-relaxed focus:outline-none resize-none transition-colors"
                placeholder="Enter scenario or policy to simulate..."
              />

              {/* Real-time spelling suggestion badge */}
              {spellCheck && spellCheck.hasCorrection && (
                <div className="p-2 sm:p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-[11px] text-gray-200 flex items-center justify-between gap-2 shadow-sm animate-in fade-in">
                  <div className="space-y-0.5 truncate">
                    <div className="flex items-center gap-1 text-emerald-400 font-mono text-[10px] font-bold">
                      <Wand2 className="w-3 h-3" />
                      <span>Did you mean:</span>
                    </div>
                    <div className="font-medium text-emerald-200 truncate">&ldquo;{spellCheck.correctedText}&rdquo;</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPromptInput(spellCheck.correctedText);
                      setSpellCheck(null);
                    }}
                    className="px-2 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-[10px] shrink-0 transition-colors flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Apply</span>
                  </button>
                </div>
              )}
            </div>

            {/* 2. LOCATION & START YEAR */}
            {initialResult && (
              <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#050608] border border-white/10 space-y-0.5 sm:space-y-1">
                  <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cyan-400" />
                    <span>Location</span>
                  </div>
                  <div className="font-semibold text-gray-200 truncate">{initialResult.scenario.location}</div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-[#050608] border border-white/10 space-y-0.5 sm:space-y-1">
                  <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    <span>Start Year</span>
                  </div>
                  <div className="font-semibold text-gray-200">{initialResult.scenario.startYear}</div>
                </div>
              </div>
            )}

            {/* 3. TIME HORIZON SELECTOR */}
            <div className="space-y-2 sm:space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>TIME HORIZON</span>
                </label>
                <span className="text-xs font-mono text-emerald-400 font-bold">{horizon} Years</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {timeHorizonOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setHorizon(opt)}
                    className={`py-2 px-2 sm:px-3 rounded-lg text-xs font-mono border transition-all min-h-[38px] ${
                      horizon === opt
                        ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md scale-[1.02]'
                        : 'bg-[#050608] border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20'
                    }`}
                  >
                    {opt} Yrs
                  </button>
                ))}
              </div>
              <p className="text-[10px] sm:text-[11px] text-gray-400 italic font-mono">
                Projection window: {2026} → {2026 + horizon}
              </p>
            </div>

            {/* 4. AFFECTED SYSTEMS & DOMAINS */}
            {initialResult && (
              <div className="space-y-1.5 sm:space-y-2 pt-2 border-t border-white/10">
                <div className="text-[10px] font-mono text-gray-400 uppercase flex items-center gap-1.5 font-bold">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                  <span>AFFECTED SYSTEMS</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 text-[10px] font-mono font-bold">
                    Primary: {initialResult.scenario.primaryDomain}
                  </span>
                  {initialResult.scenario.affectedDomains.map((d, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10 text-[10px] font-mono">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: 5. MODEL ASSUMPTIONS & 6. BASELINE DATA */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* 5. MODEL ASSUMPTIONS WITH INTERACTIVE SLIDERS */}
          <div className="terra-card p-4 sm:p-6 space-y-3 sm:space-y-6 bg-[#0f1218] border-white/10 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3">
              <button
                type="button"
                onClick={() => setIsAssumptionsExpanded(!isAssumptionsExpanded)}
                className="flex items-center gap-2 text-left group"
              >
                <Sliders className="w-4 h-4 text-emerald-400 shrink-0" />
                <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold">
                  MODEL ASSUMPTIONS ({assumptions.length})
                </h3>
                <span className="md:hidden text-gray-400 ml-1">
                  {isAssumptionsExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </span>
              </button>

              <div className="flex items-center gap-3">
                {assumptions.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAssumptions}
                    className="flex items-center gap-1 text-[11px] font-mono text-gray-400 hover:text-amber-400 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span className="hidden sm:inline">Reset Defaults</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsAssumptionsExpanded(!isAssumptionsExpanded)}
                  className="text-[11px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 hidden md:flex items-center gap-1"
                >
                  <span>{isAssumptionsExpanded ? 'Collapse' : 'Expand'}</span>
                  {isAssumptionsExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {isAssumptionsExpanded && (
              assumptions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
                  {assumptions.map((param) => (
                    <div key={param.id} className="p-3.5 sm:p-4 rounded-xl bg-[#050608] border border-white/10 space-y-2.5 sm:space-y-3 hover:border-emerald-500/30 transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-gray-200">{param.name}</span>
                        <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 shrink-0">
                          {typeof param.value === 'number' ? param.value.toLocaleString() : param.value} {param.unit}
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-400 leading-snug font-sans">{param.description}</p>

                      <div className="space-y-1.5 pt-1">
                        <input
                          type="range"
                          min={param.min}
                          max={param.max}
                          step={param.step}
                          value={param.value}
                          onChange={(e) => handleAssumptionChange(param.id, parseFloat(e.target.value))}
                          className="w-full accent-emerald-500 cursor-pointer bg-gray-800 h-2 rounded-lg py-1"
                        />
                        <div className="flex justify-between text-[10px] font-mono text-gray-500">
                          <span>{typeof param.min === 'number' ? param.min.toLocaleString() : param.min} {param.unit}</span>
                          <span>{typeof param.max === 'number' ? param.max.toLocaleString() : param.max} {param.unit}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-gray-500 text-xs font-mono">
                  Select a scenario template above to inspect adjustable parameters.
                </div>
              )
            )}
          </div>

          {/* 6. BASELINE DATA & VERIFIED REFERENCE SOURCES */}
          <div className="terra-card p-4 sm:p-6 space-y-3 sm:space-y-5 bg-[#0f1218] border-white/10 shadow-xl">
            <button
              type="button"
              onClick={() => setIsBaselinesExpanded(!isBaselinesExpanded)}
              className="w-full flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3 text-left group"
            >
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400 shrink-0" />
                <h3 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-bold">
                  BASELINE DATA & SOURCES ({initialResult?.baselines?.length || 0})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 flex items-center gap-1">
                  <span>{isBaselinesExpanded ? 'Collapse' : 'Expand'}</span>
                  {isBaselinesExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </span>
              </div>
            </button>

            {isBaselinesExpanded && (
              <>
                {initialResult?.baselines && initialResult.baselines.length > 0 ? (
                  <div className="space-y-2.5 sm:space-y-3">
                    {initialResult.baselines.map((item) => (
                      <div key={item.id} className="p-3 sm:p-4 rounded-xl bg-[#050608] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-white font-mono">{item.metricName}</span>
                            {getStatusBadge(item.category)}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-gray-400 flex items-center gap-1 font-sans">
                            <Info className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="italic">Source: {item.source}</span>
                          </div>
                        </div>

                        <div className="md:text-right shrink-0">
                          <div className="text-sm sm:text-base font-bold font-mono text-cyan-200">
                            {typeof item.value === 'number' ? item.value.toLocaleString() : item.value} <span className="text-xs text-gray-400 font-sans">{item.unit}</span>
                          </div>
                          <div className="text-[10px] font-mono text-gray-500">Baseline Year: {item.year}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-500 text-xs font-mono">
                    No baseline data loaded.
                  </div>
                )}

                <div className="p-3 rounded-lg bg-[#050608] border border-white/10 text-[10px] sm:text-[11px] text-gray-400 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Methodological Rule:</strong> TERRA distinguishes verified reference metrics from user-adjusted assumptions. Model estimates calculate dependent system dynamics mathematically.
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
