import React, { useState } from 'react';
import { SimulationResult, AssumptionParam } from '../types';
import { DEMO_SCENARIOS } from '../data/demoScenarios';
import { generateFallbackSimulation } from '../utils/simulationModels';
import {
  GitCompare,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Activity,
  Info,
  Sliders,
  TreePine,
  Zap,
  Recycle,
  Waves,
  Car,
  Sparkles,
  RefreshCw,
  Scale,
  ShieldAlert,
  Coins,
  Compass,
  FileQuestion,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  ChevronsUpDown
} from 'lucide-react';

interface CompareViewProps {
  currentResult: SimulationResult | null;
  savedScenarios: SimulationResult[];
}

export type CompareMobileCategory = 'OUTCOMES' | 'CRITERIA' | 'BENEFITS' | 'RISKS' | 'RESOURCES' | 'SYNTHESIS';

export const CompareView: React.FC<CompareViewProps> = ({ currentResult, savedScenarios }) => {
  // Scenario A Independent State
  const [scenarioAInput, setScenarioAInput] = useState<string>('What if Chennai plants 1 million trees over 50 years?');
  const [scenarioAData, setScenarioAData] = useState<SimulationResult>(
    currentResult || DEMO_SCENARIOS.chennai_trees
  );
  const [isLoadingA, setIsLoadingA] = useState<boolean>(false);
  const [errorA, setErrorA] = useState<string | null>(null);

  // Scenario B Independent State
  const [scenarioBInput, setScenarioBInput] = useState<string>('What if India achieves 60% renewable electricity by 2050?');
  const [scenarioBData, setScenarioBData] = useState<SimulationResult>(
    DEMO_SCENARIOS.india_renewables
  );
  const [isLoadingB, setIsLoadingB] = useState<boolean>(false);
  const [errorB, setErrorB] = useState<string | null>(null);

  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [mobileCategory, setMobileCategory] = useState<CompareMobileCategory>('OUTCOMES');
  const [activeMetricsTabMobile, setActiveMetricsTabMobile] = useState<'A' | 'B'>('A');

  // Topic-level expand/compress state for Desktop & Mobile comparative views
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    profiles: true,
    dimensions: true,
    metrics: true,
    benefits: true,
    risks: true,
    resources: true,
    uncertainties: true,
    differences: true,
    synthesis: true,
  });

  const toggleTopic = (key: string) => {
    setExpandedTopics(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const setAllTopics = (expand: boolean) => {
    setExpandedTopics({
      profiles: expand,
      dimensions: expand,
      metrics: expand,
      benefits: expand,
      risks: expand,
      resources: expand,
      uncertainties: expand,
      differences: expand,
      synthesis: expand,
    });
  };

  const activeExpandedCount = Object.values(expandedTopics).filter(Boolean).length;
  const totalTopicsCount = Object.keys(expandedTopics).length;

  // Recommended scenario presets
  const presets = [
    {
      key: 'chennai_trees',
      label: 'Plant 1M Trees in Chennai',
      shortLabel: '🌳 1M Trees (Chennai)',
      icon: TreePine,
      prompt: 'What if Chennai plants 1 million trees over 50 years?',
      data: DEMO_SCENARIOS.chennai_trees
    },
    {
      key: 'chennai_cars',
      label: 'Chennai Private Car Surge',
      shortLabel: '🚗 2M Cars (Chennai)',
      icon: Car,
      prompt: 'What if 2 million people in Chennai buy a private car over 20 years?',
      data: DEMO_SCENARIOS.chennai_cars
    },
    {
      key: 'india_renewables',
      label: 'India 60% Renewables 2050',
      shortLabel: '⚡ 60% Renewables (India)',
      icon: Zap,
      prompt: 'What if India achieves 60% renewable electricity by 2050?',
      data: DEMO_SCENARIOS.india_renewables
    },
    {
      key: 'plastic_reduction',
      label: '50% Global Plastic Cut',
      shortLabel: '♻️ 50% Plastic Cut (Global)',
      icon: Recycle,
      prompt: 'What if global plastic consumption is reduced by 50% over 25 years?',
      data: DEMO_SCENARIOS.plastic_reduction
    },
    {
      key: 'coastal_sea_level',
      label: '1m Sea-Level Rise Defense',
      shortLabel: '🌊 1m Sea Rise (Coastal)',
      icon: Waves,
      prompt: 'What if a coastal urban region faces a 1-metre sea level rise over 75 years?',
      data: DEMO_SCENARIOS.coastal_sea_level
    }
  ];

  // Independent simulation fetch helper
  const simulateScenario = async (prompt: string): Promise<SimulationResult> => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      throw new Error('Please provide a valid scenario description.');
    }

    // Direct match to specific presets if matches prompt
    const lower = trimmed.toLowerCase();
    if (lower.includes('chennai') && (lower.includes('car') || lower.includes('vehicle') || lower.includes('traffic'))) {
      return {
        ...DEMO_SCENARIOS.chennai_cars,
        id: 'sim_car_' + Date.now(),
        scenario: { ...DEMO_SCENARIOS.chennai_cars.scenario, rawPrompt: trimmed }
      };
    }
    if ((lower.includes('chennai') && (lower.includes('tree') || lower.includes('plant'))) || (lower.includes('million tree') || lower.includes('afforest'))) {
      return {
        ...DEMO_SCENARIOS.chennai_trees,
        id: 'sim_tree_' + Date.now(),
        scenario: { ...DEMO_SCENARIOS.chennai_trees.scenario, rawPrompt: trimmed }
      };
    }
    if (lower.includes('renew') || lower.includes('solar') || lower.includes('electricity') || (lower.includes('india') && lower.includes('power'))) {
      return {
        ...DEMO_SCENARIOS.india_renewables,
        id: 'sim_ren_' + Date.now(),
        scenario: { ...DEMO_SCENARIOS.india_renewables.scenario, rawPrompt: trimmed }
      };
    }
    if (lower.includes('plastic') || lower.includes('polymer') || lower.includes('packaging')) {
      return {
        ...DEMO_SCENARIOS.plastic_reduction,
        id: 'sim_plas_' + Date.now(),
        scenario: { ...DEMO_SCENARIOS.plastic_reduction.scenario, rawPrompt: trimmed }
      };
    }
    if (lower.includes('sea level') || lower.includes('coastal megacity') || lower.includes('inundat') || lower.includes('tidal surge')) {
      return {
        ...DEMO_SCENARIOS.coastal_sea_level,
        id: 'sim_sea_' + Date.now(),
        scenario: { ...DEMO_SCENARIOS.coastal_sea_level.scenario, rawPrompt: trimmed }
      };
    }

    // Call server API for customized scenario
    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed, timeHorizon: 50 })
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (_err) {
      // Fallback below
    }

    return generateFallbackSimulation(trimmed, 50);
  };

  // Handle Scenario A preset selection
  const handleSelectPresetA = (preset: typeof presets[0]) => {
    setScenarioAInput(preset.prompt);
    setScenarioAData({ ...preset.data });
    setErrorA(null);
  };

  // Handle Scenario B preset selection
  const handleSelectPresetB = (preset: typeof presets[0]) => {
    setScenarioBInput(preset.prompt);
    setScenarioBData({ ...preset.data });
    setErrorB(null);
  };

  // Run Comparative Simulation
  const handleCompare = async () => {
    setErrorA(null);
    setErrorB(null);

    if (!scenarioAInput.trim()) {
      setErrorA('Scenario A cannot be empty. Please enter or select a scenario.');
      return;
    }
    if (!scenarioBInput.trim()) {
      setErrorB('Scenario B cannot be empty. Please enter or select a scenario.');
      return;
    }

    setIsComparing(true);

    try {
      const [resA, resB] = await Promise.allSettled([
        scenarioAData.scenario.rawPrompt === scenarioAInput.trim()
          ? Promise.resolve(scenarioAData)
          : simulateScenario(scenarioAInput),
        scenarioBData.scenario.rawPrompt === scenarioBInput.trim()
          ? Promise.resolve(scenarioBData)
          : simulateScenario(scenarioBInput)
      ]);

      if (resA.status === 'fulfilled') {
        setScenarioAData(resA.value);
      } else {
        setErrorA(resA.reason?.message || 'Failed to simulate Scenario A.');
      }

      if (resB.status === 'fulfilled') {
        setScenarioBData(resB.value);
      } else {
        setErrorB(resB.reason?.message || 'Failed to simulate Scenario B.');
      }
    } catch (err: any) {
      console.error('Comparison execution failed:', err);
    } finally {
      setIsComparing(false);
    }
  };

  // Robust Identical Scenario Detection
  const isIdentical = React.useMemo(() => {
    if (!scenarioAData || !scenarioBData) return false;

    const sameTitle =
      scenarioAData.scenario.title.trim().toLowerCase() ===
      scenarioBData.scenario.title.trim().toLowerCase();
    const sameLocation =
      scenarioAData.scenario.location.trim().toLowerCase() ===
      scenarioBData.scenario.location.trim().toLowerCase();
    const sameHorizon =
      scenarioAData.scenario.selectedTimeHorizon ===
      scenarioBData.scenario.selectedTimeHorizon;
    const sameDomain =
      scenarioAData.scenario.primaryDomain.trim().toLowerCase() ===
      scenarioBData.scenario.primaryDomain.trim().toLowerCase();

    const assumptionsMatch =
      scenarioAData.assumptions.length === scenarioBData.assumptions.length &&
      scenarioAData.assumptions.every((a, idx) => {
        const b = scenarioBData.assumptions[idx];
        return b && a.name === b.name && a.value === b.value;
      });

    return (sameTitle && sameLocation && sameHorizon) || (sameTitle && assumptionsMatch && sameDomain);
  }, [scenarioAData, scenarioBData]);

  // Context-aware explanation of why the two scenarios differ
  const getDifferenceExplanation = () => {
    if (isIdentical) {
      return 'These scenarios are identical, so no meaningful difference or trade-off can be calculated.';
    }

    const domainA = scenarioAData.scenario.primaryDomain;
    const domainB = scenarioBData.scenario.primaryDomain;
    const locA = scenarioAData.scenario.location;
    const locB = scenarioBData.scenario.location;
    const horA = scenarioAData.scenario.selectedTimeHorizon;
    const horB = scenarioBData.scenario.selectedTimeHorizon;

    let explanation = `Scenario A ("${scenarioAData.scenario.title}") operates primarily in the ${domainA} domain within ${locA} across a ${horA}-year trajectory. In contrast, Scenario B ("${scenarioBData.scenario.title}") operates in the ${domainB} domain within ${locB} over a ${horB}-year trajectory. `;

    if (domainA.includes('Ecology') || domainA.includes('Tree') || domainA.includes('Environment')) {
      if (domainB.includes('Energy') || domainB.includes('Power')) {
        explanation += 'This contrast compares a localized, nature-based ecological intervention (biological carbon sequestration, urban shade cooling, and microclimate buffering) against a macro-scale infrastructure transition (rapid generation asset turnover, transmission upgrades, and grid-scale storage). While Scenario A delivers tangible localized quality-of-life and ecological co-benefits, Scenario B provides orders-of-magnitude larger direct greenhouse gas displacement at the national grid scale.';
      } else if (domainB.includes('Plastic') || domainB.includes('Materials')) {
        explanation += 'This contrast contrasts an urban biological restoration initiative against a global upstream supply chain and materials transition. Scenario A addresses localized urban heat and livability, whereas Scenario B tackles global marine pollution and petrochemical lifecycle emissions.';
      } else if (domainB.includes('Sea') || domainB.includes('Coast') || domainB.includes('Hydrology')) {
        explanation += 'This contrasts proactive urban climate adaptation via green infrastructure against defensive civil infrastructure and retreat planning under physical sea-level rise inundation.';
      }
    } else if (domainA.includes('Energy') && domainB.includes('Plastic')) {
      explanation += 'This compares supply-side clean energy infrastructure expansion against demand-side global manufacturing and material substitution policy. Energy transition displaces fuel combustion directly, whereas plastic reduction reduces virgin petrochemical processing and persistent environmental accumulation.';
    } else {
      explanation += `The two scenarios operate on distinct mechanistic levers: Scenario A emphasizes ${domainA.toLowerCase()} through targeted intervention, while Scenario B reorganizes ${domainB.toLowerCase()} systems. They exhibit distinct temporal lag profiles, capital expenditure schedules, and risk factors.`;
    }

    return explanation;
  };

  const mobileCategoriesList: { id: CompareMobileCategory; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'OUTCOMES', label: 'OUTCOMES', icon: Activity },
    { id: 'CRITERIA', label: 'CRITERIA', icon: Layers },
    { id: 'BENEFITS', label: 'BENEFITS', icon: CheckCircle2 },
    { id: 'RISKS', label: 'RISKS', icon: AlertTriangle },
    { id: 'RESOURCES', label: 'RESOURCES', icon: Coins },
    { id: 'SYNTHESIS', label: 'SYNTHESIS', icon: Scale }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-10">
      {/* Page Header */}
      <div className="border-b border-white/10 pb-3 sm:pb-6 space-y-1 sm:space-y-2">
        <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>SIDE-BY-SIDE SCENARIO COMPARISON & TRADE-OFFS</span>
        </div>
        <h1 className="text-lg sm:text-3xl font-bold text-white font-mono leading-tight">
          Compare Scenarios & Strategic Trade-Offs
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 max-w-3xl leading-relaxed font-sans hidden sm:block">
          Type or select two distinct intervention scenarios to evaluate divergent multi-decade trajectories, resource demands, economic scales, environmental impacts, and systemic trade-offs.
        </p>
      </div>

      {/* Dual Input Section: Scenario A vs Scenario B */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-6">
        {/* Scenario A Input Card */}
        <div className="terra-card p-3.5 sm:p-6 space-y-2.5 sm:space-y-4 bg-[#0f1218] border-white/10 shadow-xl flex flex-col justify-between">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <label htmlFor="scenario-a-input" className="text-[11px] uppercase tracking-widest text-emerald-400 font-mono font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>SCENARIO A</span>
              </label>
              <span className="text-[10px] font-mono text-gray-500">
                {scenarioAData.scenario.location}
              </span>
            </div>

            {/* Custom Input Box A */}
            <textarea
              id="scenario-a-input"
              rows={2}
              value={scenarioAInput}
              onChange={(e) => {
                setScenarioAInput(e.target.value);
                if (errorA) setErrorA(null);
              }}
              placeholder="Type a scenario description for Scenario A..."
              className="w-full bg-[#050608] border border-white/10 rounded-xl p-2.5 sm:p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 font-sans resize-none"
            />

            {errorA && (
              <div className="p-2.5 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-mono">
                {errorA}
              </div>
            )}

            {/* Recommended Preset Buttons A */}
            <div className="space-y-1 pt-1">
              <span className="text-[10px] font-mono uppercase text-gray-400 block font-semibold">
                PRESETS:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {presets.map((p) => {
                  const isSelected = scenarioAData.scenario.title === p.data.scenario.title;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => handleSelectPresetA(p)}
                      className={`px-2 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-mono border text-left truncate transition-all min-h-[34px] ${
                        isSelected
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600 font-bold'
                          : 'bg-[#050608] text-gray-400 border-white/10 hover:border-emerald-500/40 hover:text-white'
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Profile Info A */}
          <div className="mt-2 p-2 sm:p-3 rounded-lg bg-[#050608] border border-white/10 text-[10px] sm:text-[11px] text-gray-400 font-sans flex items-center justify-between gap-2">
            <span className="text-gray-300 font-semibold truncate">
              {scenarioAData.scenario.title}
            </span>
            <span className="font-mono text-emerald-400 shrink-0 text-[10px]">
              {scenarioAData.scenario.selectedTimeHorizon}Y
            </span>
          </div>
        </div>

        {/* Scenario B Input Card */}
        <div className="terra-card p-3.5 sm:p-6 space-y-2.5 sm:space-y-4 bg-[#0f1218] border-white/10 shadow-xl flex flex-col justify-between">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <label htmlFor="scenario-b-input" className="text-[11px] uppercase tracking-widest text-cyan-400 font-mono font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>SCENARIO B</span>
              </label>
              <span className="text-[10px] font-mono text-gray-500">
                {scenarioBData.scenario.location}
              </span>
            </div>

            {/* Custom Input Box B */}
            <textarea
              id="scenario-b-input"
              rows={2}
              value={scenarioBInput}
              onChange={(e) => {
                setScenarioBInput(e.target.value);
                if (errorB) setErrorB(null);
              }}
              placeholder="Type a scenario description for Scenario B..."
              className="w-full bg-[#050608] border border-white/10 rounded-xl p-2.5 sm:p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 font-sans resize-none"
            />

            {errorB && (
              <div className="p-2.5 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-mono">
                {errorB}
              </div>
            )}

            {/* Recommended Preset Buttons B */}
            <div className="space-y-1 pt-1">
              <span className="text-[10px] font-mono uppercase text-gray-400 block font-semibold">
                PRESETS:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {presets.map((p) => {
                  const isSelected = scenarioBData.scenario.title === p.data.scenario.title;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => handleSelectPresetB(p)}
                      className={`px-2 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-mono border text-left truncate transition-all min-h-[34px] ${
                        isSelected
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-600 font-bold'
                          : 'bg-[#050608] text-gray-400 border-white/10 hover:border-cyan-500/40 hover:text-white'
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Profile Info B */}
          <div className="mt-2 p-2 sm:p-3 rounded-lg bg-[#050608] border border-white/10 text-[10px] sm:text-[11px] text-gray-400 font-sans flex items-center justify-between gap-2">
            <span className="text-gray-300 font-semibold truncate">
              {scenarioBData.scenario.title}
            </span>
            <span className="font-mono text-cyan-400 shrink-0 text-[10px]">
              {scenarioBData.scenario.selectedTimeHorizon}Y
            </span>
          </div>
        </div>
      </div>

      {/* Compare Action Button */}
      <div className="flex justify-center">
        <button
          onClick={handleCompare}
          disabled={isComparing}
          className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
        >
          {isComparing ? (
            <>
              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
              <span>SIMULATING COMPARISON...</span>
            </>
          ) : (
            <>
              <Scale className="w-4 h-4" />
              <span>COMPARE SCENARIOS</span>
            </>
          )}
        </button>
      </div>

      {/* Identical Scenario Notice Banner */}
      {isIdentical && (
        <div className="terra-card p-4 sm:p-6 bg-amber-950/30 border-amber-500/50 space-y-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>IDENTICAL SCENARIOS DETECTED</span>
          </div>
          <p className="text-xs text-amber-200 font-sans leading-relaxed">
            Scenario A and Scenario B represent the exact same modeled intervention (<strong>"{scenarioAData.scenario.title}"</strong> in {scenarioAData.scenario.location} over {scenarioAData.scenario.selectedTimeHorizon} years). Because both scenarios use equivalent assumptions and system parameters, no meaningful difference or trade-off can be calculated.
          </p>
          <p className="text-[11px] text-amber-400/80 font-mono">
            💡 Tip: Choose a different recommended scenario or type a distinct intervention for either Scenario A or Scenario B above.
          </p>
        </div>
      )}

      {/* ========================================================================= */}
      {/* COMPARISON RESULTS: GLOBAL TOOLBAR & MOBILE CATEGORY NAVIGATION            */}
      {/* OUTCOMES | CRITERIA | BENEFITS | RISKS | RESOURCES | SYNTHESIS             */}
      {/* ========================================================================= */}
      {!isIdentical && scenarioAData && scenarioBData && (
        <>
          {/* Global Compress & Expand Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#0f1218] border border-white/10 text-xs font-mono">
            <div className="flex items-center gap-2 text-gray-300">
              <ChevronsUpDown className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-400">Desktop Sections:</span>
              <span className="text-white font-bold">{activeExpandedCount} / {totalTopicsCount} Expanded</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllTopics(true)}
                className="px-3 py-1.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-700/60 flex items-center gap-1.5 transition-all text-[11px] font-bold"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expand All</span>
              </button>
              <button
                type="button"
                onClick={() => setAllTopics(false)}
                className="px-3 py-1.5 rounded-lg bg-[#050608] hover:bg-white/5 text-gray-300 border border-white/10 hover:border-white/20 flex items-center gap-1.5 transition-all text-[11px]"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Compress All</span>
              </button>
            </div>
          </div>

          <div className="md:hidden sticky top-14 z-30 bg-[#07090e]/95 backdrop-blur-md pt-1 pb-2 border-b border-white/10 -mx-3 px-3">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
              {mobileCategoriesList.map((cat) => {
                const Icon = cat.icon;
                const isActive = mobileCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setMobileCategory(cat.id);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                        : 'bg-[#0f1218] text-gray-400 border border-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-emerald-400'}`} />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE COMPARISON TAB VIEWS (SHOW ONLY ACTIVE CATEGORY ON MOBILE)         */}
          {/* ========================================================================= */}

          {/* MOBILE 1: OUTCOMES */}
          <div className={`md:hidden ${mobileCategory === 'OUTCOMES' ? 'block' : 'hidden'} space-y-4`}>
            {/* Scenario Profiles Stacked */}
            <div className="space-y-3">
              <div className="terra-card p-3.5 bg-[#0f1218] border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400 font-bold">
                  <span>SCENARIO A PROFILE</span>
                  <span>{scenarioAData.scenario.primaryDomain}</span>
                </div>
                <h3 className="text-xs font-bold text-white font-mono">{scenarioAData.scenario.title}</h3>
                <p className="text-xs text-gray-300">{scenarioAData.scenario.summary}</p>
                <div className="text-[10px] text-gray-400 font-mono">
                  {scenarioAData.scenario.location} • {scenarioAData.scenario.selectedTimeHorizon} Years
                </div>
              </div>

              <div className="terra-card p-3.5 bg-[#0f1218] border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 font-bold">
                  <span>SCENARIO B PROFILE</span>
                  <span>{scenarioBData.scenario.primaryDomain}</span>
                </div>
                <h3 className="text-xs font-bold text-white font-mono">{scenarioBData.scenario.title}</h3>
                <p className="text-xs text-gray-300">{scenarioBData.scenario.summary}</p>
                <div className="text-[10px] text-gray-400 font-mono">
                  {scenarioBData.scenario.location} • {scenarioBData.scenario.selectedTimeHorizon} Years
                </div>
              </div>
            </div>

            {/* Quantitative Metrics Comparison */}
            <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
                  QUANTITATIVE METRICS
                </span>
                <div className="flex items-center bg-[#050608] p-0.5 rounded-lg border border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveMetricsTabMobile('A')}
                    className={`px-2 py-1 rounded text-[10px] font-mono ${
                      activeMetricsTabMobile === 'A'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold'
                        : 'text-gray-400'
                    }`}
                  >
                    Scenario A
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMetricsTabMobile('B')}
                    className={`px-2 py-1 rounded text-[10px] font-mono ${
                      activeMetricsTabMobile === 'B'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold'
                        : 'text-gray-400'
                    }`}
                  >
                    Scenario B
                  </button>
                </div>
              </div>

              {activeMetricsTabMobile === 'A' ? (
                <div className="space-y-2">
                  {scenarioAData.metricCards.map((c) => (
                    <div key={c.id} className="p-2.5 rounded-lg bg-[#050608] border border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-white block">{c.metric}</span>
                        <span className="text-[10px] text-gray-400">{c.description}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-mono font-bold text-emerald-300 block">
                          {c.valueOrRange} <span className="text-[10px] text-gray-400">{c.unit}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {scenarioBData.metricCards.map((c) => (
                    <div key={c.id} className="p-2.5 rounded-lg bg-[#050608] border border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-white block">{c.metric}</span>
                        <span className="text-[10px] text-gray-400">{c.description}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-mono font-bold text-cyan-300 block">
                          {c.valueOrRange} <span className="text-[10px] text-gray-400">{c.unit}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileCategory('CRITERIA')}
              className="w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center justify-center gap-1.5"
            >
              <span>Next: Common Criteria →</span>
            </button>
          </div>

          {/* MOBILE 2: CRITERIA */}
          <div className={`md:hidden ${mobileCategory === 'CRITERIA' ? 'block' : 'hidden'} space-y-4`}>
            <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase border-b border-white/10 pb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>COMMON EVALUATION DIMENSIONS</span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: 'Target Location',
                    valA: scenarioAData.scenario.location,
                    valB: scenarioBData.scenario.location,
                    highlight: false
                  },
                  {
                    label: 'Simulation Horizon',
                    valA: `${scenarioAData.scenario.selectedTimeHorizon} Years (${scenarioAData.scenario.startYear}–${scenarioAData.scenario.startYear + scenarioAData.scenario.selectedTimeHorizon})`,
                    valB: `${scenarioBData.scenario.selectedTimeHorizon} Years (${scenarioBData.scenario.startYear}–${scenarioBData.scenario.startYear + scenarioBData.scenario.selectedTimeHorizon})`,
                    highlight: false
                  },
                  {
                    label: 'Primary Domain',
                    valA: scenarioAData.scenario.primaryDomain,
                    valB: scenarioBData.scenario.primaryDomain,
                    highlight: true
                  },
                  {
                    label: 'Primary Quantitative Result',
                    valA: `${scenarioAData.metricCards[0]?.metric}: ${scenarioAData.metricCards[0]?.valueOrRange} ${scenarioAData.metricCards[0]?.unit}`,
                    valB: `${scenarioBData.metricCards[0]?.metric}: ${scenarioBData.metricCards[0]?.valueOrRange} ${scenarioBData.metricCards[0]?.unit}`,
                    highlight: true
                  },
                  {
                    label: 'Intervention Type',
                    valA: scenarioAData.scenario.primaryDomain.includes('Ecology') || scenarioAData.scenario.primaryDomain.includes('Tree')
                      ? 'Biological Nature-Based Urban Afforestation'
                      : 'Systemic Sector Transformation',
                    valB: scenarioBData.scenario.primaryDomain.includes('Energy')
                      ? 'Grid-Scale Infrastructure & Technology Transition'
                      : scenarioBData.scenario.primaryDomain.includes('Materials')
                      ? 'Upstream Supply-Chain & Circular Bio-Economy Treaty'
                      : 'Climate Adaptation & Defense Engineering',
                    highlight: false
                  },
                  {
                    label: 'Primary System Risk',
                    valA: scenarioAData.benefitsAndTradeoffs.potentialTradeoffs[0]?.title || 'Maintenance and operational costs',
                    valB: scenarioBData.benefitsAndTradeoffs.potentialTradeoffs[0]?.title || 'Transition capital and grid reliability',
                    highlight: false
                  },
                  {
                    label: 'Core Uncertainty Factor',
                    valA: scenarioAData.simpleExplanation.biggestUncertainties[0] || 'Long-term survival and climate stress',
                    valB: scenarioBData.simpleExplanation.biggestUncertainties[0] || 'Technological scaling and financing execution',
                    highlight: false
                  }
                ].map((dim, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#050608] border border-white/10 space-y-2">
                    <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                      {dim.label}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 text-xs font-mono">
                      <div className="p-2 rounded bg-emerald-950/20 border border-emerald-900/30">
                        <span className="text-[10px] text-emerald-400 font-bold block">SCENARIO A:</span>
                        <div className={`text-gray-200 ${dim.highlight ? 'text-emerald-300 font-bold' : ''}`}>
                          {dim.valA}
                        </div>
                      </div>
                      <div className="p-2 rounded bg-cyan-950/20 border border-cyan-900/30">
                        <span className="text-[10px] text-cyan-400 font-bold block">SCENARIO B:</span>
                        <div className={`text-gray-200 ${dim.highlight ? 'text-cyan-300 font-bold' : ''}`}>
                          {dim.valB}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setMobileCategory('OUTCOMES')}
                className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
              >
                ← Outcomes
              </button>
              <button
                onClick={() => setMobileCategory('BENEFITS')}
                className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold"
              >
                Benefits →
              </button>
            </div>
          </div>

          {/* MOBILE 3: BENEFITS */}
          <div className={`md:hidden ${mobileCategory === 'BENEFITS' ? 'block' : 'hidden'} space-y-4`}>
            <div className="terra-card p-3.5 bg-[#0f1218] border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase border-b border-white/10 pb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>SCENARIO A BENEFITS ({scenarioAData.benefitsAndTradeoffs.potentialBenefits.length})</span>
              </div>
              <div className="space-y-2">
                {scenarioAData.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#050608] border border-emerald-900/30 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-emerald-300 font-mono">{b.title}</strong>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {b.impactLevel}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-snug">{b.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="terra-card p-3.5 bg-[#0f1218] border-cyan-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 uppercase border-b border-white/10 pb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>SCENARIO B BENEFITS ({scenarioBData.benefitsAndTradeoffs.potentialBenefits.length})</span>
              </div>
              <div className="space-y-2">
                {scenarioBData.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#050608] border border-cyan-900/30 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-cyan-300 font-mono">{b.title}</strong>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                        {b.impactLevel}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-snug">{b.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setMobileCategory('CRITERIA')}
                className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
              >
                ← Criteria
              </button>
              <button
                onClick={() => setMobileCategory('RISKS')}
                className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold"
              >
                Risks →
              </button>
            </div>
          </div>

          {/* MOBILE 4: RISKS */}
          <div className={`md:hidden ${mobileCategory === 'RISKS' ? 'block' : 'hidden'} space-y-4`}>
            <div className="terra-card p-3.5 bg-[#0f1218] border-amber-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 uppercase border-b border-white/10 pb-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>SCENARIO A TRADE-OFFS & RISKS</span>
              </div>
              <div className="space-y-2">
                {scenarioAData.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#050608] border border-amber-900/30 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-amber-300 font-mono">{t.title}</strong>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                        {t.severity}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-snug">{t.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="terra-card p-3.5 bg-[#0f1218] border-amber-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 uppercase border-b border-white/10 pb-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>SCENARIO B TRADE-OFFS & RISKS</span>
              </div>
              <div className="space-y-2">
                {scenarioBData.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#050608] border border-amber-900/30 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-amber-300 font-mono">{t.title}</strong>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                        {t.severity}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-snug">{t.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setMobileCategory('BENEFITS')}
                className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
              >
                ← Benefits
              </button>
              <button
                onClick={() => setMobileCategory('RESOURCES')}
                className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold"
              >
                Resources →
              </button>
            </div>
          </div>

          {/* MOBILE 5: RESOURCES & UNCERTAINTY */}
          <div className={`md:hidden ${mobileCategory === 'RESOURCES' ? 'block' : 'hidden'} space-y-4`}>
            {/* Resources */}
            <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase border-b border-white/10 pb-2">
                <Coins className="w-3.5 h-3.5" />
                <span>RESOURCE & ECONOMIC DEMANDS</span>
              </div>
              <div className="space-y-2.5 text-xs font-sans">
                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                    Scenario A Capital & Maintenance:
                  </span>
                  <p className="text-gray-300 text-[11px] leading-relaxed">
                    {scenarioAData.metricCards.find(m => m.metric.toLowerCase().includes('budget') || m.metric.toLowerCase().includes('cost') || m.metric.toLowerCase().includes('investment'))?.description ||
                      'Requires ongoing operational budget for municipal tree care, watering, pest control, and sapling replacements.'}
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                    Scenario B Capital & Infrastructure:
                  </span>
                  <p className="text-gray-300 text-[11px] leading-relaxed">
                    {scenarioBData.metricCards.find(m => m.metric.toLowerCase().includes('investment') || m.metric.toLowerCase().includes('budget') || m.metric.toLowerCase().includes('cost'))?.description ||
                      'Requires major capital expenditures for generation asset installations, battery storage arrays, and high-voltage grid transmission reinforcement.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Uncertainty Factors */}
            <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 uppercase border-b border-white/10 pb-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>UNCERTAINTY & SENSITIVITY FACTORS</span>
              </div>
              <div className="space-y-2 text-xs font-sans">
                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                    Scenario A Sensitivity:
                  </span>
                  <ul className="list-disc list-inside text-gray-300 text-[11px] space-y-0.5">
                    {scenarioAData.simpleExplanation.biggestUncertainties.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                    Scenario B Sensitivity:
                  </span>
                  <ul className="list-disc list-inside text-gray-300 text-[11px] space-y-0.5">
                    {scenarioBData.simpleExplanation.biggestUncertainties.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setMobileCategory('RISKS')}
                className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
              >
                ← Risks
              </button>
              <button
                onClick={() => setMobileCategory('SYNTHESIS')}
                className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold"
              >
                Synthesis →
              </button>
            </div>
          </div>

          {/* MOBILE 6: SYNTHESIS */}
          <div className={`md:hidden ${mobileCategory === 'SYNTHESIS' ? 'block' : 'hidden'} space-y-4`}>
            {/* Why They Differ */}
            <div className="terra-card p-3.5 bg-[#0f1218] border-indigo-500/30 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-400 uppercase border-b border-white/10 pb-2">
                <Info className="w-3.5 h-3.5" />
                <span>WHY DO THESE SCENARIOS DIFFER?</span>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed font-sans">
                {getDifferenceExplanation()}
              </p>
            </div>

            {/* Strategic Synthesis */}
            <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase border-b border-white/10 pb-2">
                <Scale className="w-3.5 h-3.5" />
                <span>STRATEGIC SYNTHESIS</span>
              </div>
              <div className="space-y-2 text-xs text-gray-300 font-sans leading-relaxed">
                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <strong className="text-emerald-400 font-mono block">Scenario A Strategic Role:</strong>
                  <p className="text-[11px]">
                    Provides continuous, distributed local co-benefits (urban canopy shade, microclimate heat mitigation, rainwater absorption) with low operational complexity once established.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <strong className="text-cyan-400 font-mono block">Scenario B Strategic Role:</strong>
                  <p className="text-[11px]">
                    Provides macro-scale systemic reduction in greenhouse gas emissions and fossil-fuel dependency, but necessitates significant upfront capital financing and regulatory coordination.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setMobileCategory('OUTCOMES')}
              className="w-full py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
            >
              ← Back to Outcomes
            </button>
          </div>

          {/* ========================================================================= */}
          {/* DESKTOP COMPARISON VIEW (md: AND ABOVE RETAINS FULL MULTI-SECTION GRID)   */}
          {/* ========================================================================= */}
          <div className="hidden md:block space-y-6">
            {/* 1 & 2: SCENARIO PROFILES SIDE-BY-SIDE */}
            <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
              <button
                type="button"
                onClick={() => toggleTopic('profiles')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>1 & 2. SCENARIO PROFILES & CONTEXT</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                    {expandedTopics.profiles ? 'Expanded' : 'Compressed'}
                  </span>
                  <span className="text-emerald-400">
                    {expandedTopics.profiles ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              {expandedTopics.profiles && (
                <div className="p-6 grid grid-cols-2 gap-6">
                  {/* Scenario A Profile */}
                  <div className="p-5 rounded-xl bg-[#050608] border border-emerald-500/20 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">
                          SCENARIO A SUMMARY
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {scenarioAData.scenario.primaryDomain}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-white font-mono">{scenarioAData.scenario.title}</h3>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">{scenarioAData.scenario.summary}</p>
                      <div className="text-[11px] text-gray-400 font-mono pt-1">
                        Location: <strong className="text-white">{scenarioAData.scenario.location}</strong> • Horizon: <strong className="text-white">{scenarioAData.scenario.selectedTimeHorizon} Years</strong> ({scenarioAData.scenario.startYear}–{scenarioAData.scenario.startYear + scenarioAData.scenario.selectedTimeHorizon})
                      </div>
                    </div>
                  </div>

                  {/* Scenario B Profile */}
                  <div className="p-5 rounded-xl bg-[#050608] border border-cyan-500/20 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                        <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">
                          SCENARIO B SUMMARY
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {scenarioBData.scenario.primaryDomain}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-white font-mono">{scenarioBData.scenario.title}</h3>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">{scenarioBData.scenario.summary}</p>
                      <div className="text-[11px] text-gray-400 font-mono pt-1">
                        Location: <strong className="text-white">{scenarioBData.scenario.location}</strong> • Horizon: <strong className="text-white">{scenarioBData.scenario.selectedTimeHorizon} Years</strong> ({scenarioBData.scenario.startYear}–{scenarioBData.scenario.startYear + scenarioBData.scenario.selectedTimeHorizon})
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3: COMMON DIMENSIONS COMPARISON TABLE */}
            <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
              <button
                type="button"
                onClick={() => toggleTopic('dimensions')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold">
                    3. COMMON DIMENSIONS COMPARISON
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-gray-400">Shared Criteria Matrix</span>
                  <span className="text-emerald-400">
                    {expandedTopics.dimensions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              {expandedTopics.dimensions && (
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400 uppercase">
                          <th className="py-3 px-4 w-1/4">Evaluation Dimension</th>
                          <th className="py-3 px-4 w-3/8 text-emerald-400 font-bold bg-emerald-950/30 rounded-t-lg">
                            Scenario A: {scenarioAData.scenario.title}
                          </th>
                          <th className="py-3 px-4 w-3/8 text-cyan-400 font-bold bg-cyan-950/30 rounded-t-lg">
                            Scenario B: {scenarioBData.scenario.title}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-gray-200">
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Target Location</td>
                          <td className="py-3 px-4 font-bold">{scenarioAData.scenario.location}</td>
                          <td className="py-3 px-4 font-bold">{scenarioBData.scenario.location}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Simulation Horizon</td>
                          <td className="py-3 px-4">{scenarioAData.scenario.selectedTimeHorizon} Years ({scenarioAData.scenario.startYear}–{scenarioAData.scenario.startYear + scenarioAData.scenario.selectedTimeHorizon})</td>
                          <td className="py-3 px-4">{scenarioBData.scenario.selectedTimeHorizon} Years ({scenarioBData.scenario.startYear}–{scenarioBData.scenario.startYear + scenarioBData.scenario.selectedTimeHorizon})</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Primary Domain</td>
                          <td className="py-3 px-4 text-emerald-300 font-bold">{scenarioAData.scenario.primaryDomain}</td>
                          <td className="py-3 px-4 text-cyan-300 font-bold">{scenarioBData.scenario.primaryDomain}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Primary Quantitative Result</td>
                          <td className="py-3 px-4 text-emerald-400 font-bold">
                            {scenarioAData.metricCards[0]?.metric}: {scenarioAData.metricCards[0]?.valueOrRange} {scenarioAData.metricCards[0]?.unit}
                          </td>
                          <td className="py-3 px-4 text-cyan-400 font-bold">
                            {scenarioBData.metricCards[0]?.metric}: {scenarioBData.metricCards[0]?.valueOrRange} {scenarioBData.metricCards[0]?.unit}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Intervention Type</td>
                          <td className="py-3 px-4 text-gray-300 font-sans">
                            {scenarioAData.scenario.primaryDomain.includes('Ecology') || scenarioAData.scenario.primaryDomain.includes('Tree')
                              ? 'Biological Nature-Based Urban Afforestation'
                              : 'Systemic Sector Transformation'}
                          </td>
                          <td className="py-3 px-4 text-gray-300 font-sans">
                            {scenarioBData.scenario.primaryDomain.includes('Energy')
                              ? 'Grid-Scale Infrastructure & Technology Transition'
                              : scenarioBData.scenario.primaryDomain.includes('Materials')
                              ? 'Upstream Supply-Chain & Circular Bio-Economy Treaty'
                              : 'Climate Adaptation & Defense Engineering'}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Primary System Risk</td>
                          <td className="py-3 px-4 text-amber-300">
                            {scenarioAData.benefitsAndTradeoffs.potentialTradeoffs[0]?.title || 'Maintenance and operational costs'}
                          </td>
                          <td className="py-3 px-4 text-amber-300">
                            {scenarioBData.benefitsAndTradeoffs.potentialTradeoffs[0]?.title || 'Transition capital and grid reliability'}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-400">Core Uncertainty Factor</td>
                          <td className="py-3 px-4 text-gray-400">
                            {scenarioAData.simpleExplanation.biggestUncertainties[0] || 'Long-term survival and climate stress'}
                          </td>
                          <td className="py-3 px-4 text-gray-400">
                            {scenarioBData.simpleExplanation.biggestUncertainties[0] || 'Technological scaling and financing execution'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* 4: SCENARIO-SPECIFIC QUANTITATIVE METRICS */}
            <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
              <button
                type="button"
                onClick={() => toggleTopic('metrics')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold block">
                    4. SCENARIO-SPECIFIC QUANTITATIVE METRICS
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-gray-400">
                    {scenarioAData.metricCards.length} vs {scenarioBData.metricCards.length} Key Metrics
                  </span>
                  <span className="text-emerald-400">
                    {expandedTopics.metrics ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              {expandedTopics.metrics && (
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Scenario A Metrics */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-emerald-400 font-bold pb-1">
                        <span>Scenario A: {scenarioAData.scenario.title}</span>
                        <span className="text-[10px] text-gray-500 font-normal">{scenarioAData.metricCards.length} Metrics</span>
                      </div>

                      <div className="space-y-2.5">
                        {scenarioAData.metricCards.map((card) => (
                          <div key={card.id} className="p-3.5 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-between gap-3">
                            <div className="space-y-0.5">
                              <span className="text-xs font-bold text-white font-mono block">{card.metric}</span>
                              <span className="text-[11px] text-gray-400 font-sans line-clamp-1">{card.description}</span>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-base font-bold font-mono text-emerald-300">
                                {card.valueOrRange} <span className="text-xs text-gray-400 font-sans">{card.unit}</span>
                              </div>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400">
                                {card.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Scenario B Metrics */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-cyan-400 font-bold pb-1">
                        <span>Scenario B: {scenarioBData.scenario.title}</span>
                        <span className="text-[10px] text-gray-500 font-normal">{scenarioBData.metricCards.length} Metrics</span>
                      </div>

                      <div className="space-y-2.5">
                        {scenarioBData.metricCards.map((card) => (
                          <div key={card.id} className="p-3.5 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-between gap-3">
                            <div className="space-y-0.5">
                              <span className="text-xs font-bold text-white font-mono block">{card.metric}</span>
                              <span className="text-[11px] text-gray-400 font-sans line-clamp-1">{card.description}</span>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-base font-bold font-mono text-cyan-300">
                                {card.valueOrRange} <span className="text-xs text-gray-400 font-sans">{card.unit}</span>
                              </div>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400">
                                {card.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5 & 6: BENEFITS & TRADE-OFFS */}
            <div className="grid grid-cols-2 gap-6">
              {/* 5. Benefits */}
              <div className="terra-card bg-[#0f1218] border-emerald-500/20 overflow-hidden shadow-xl">
                <button
                  type="button"
                  onClick={() => toggleTopic('benefits')}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
                >
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>5. POTENTIAL SYSTEM BENEFITS</span>
                  </div>
                  <span className="text-emerald-400">
                    {expandedTopics.benefits ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {expandedTopics.benefits && (
                  <div className="p-6 space-y-4 text-xs font-sans">
                    {/* A Benefits */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">
                        Scenario A Benefits:
                      </span>
                      <ul className="space-y-2">
                        {scenarioAData.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                          <li key={i} className="p-3 rounded-lg bg-[#050608] border border-emerald-900/30 space-y-1">
                            <strong className="text-emerald-300 block font-mono">{b.title}</strong>
                            <p className="text-gray-300 leading-relaxed">{b.explanation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* B Benefits */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase block">
                        Scenario B Benefits:
                      </span>
                      <ul className="space-y-2">
                        {scenarioBData.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                          <li key={i} className="p-3 rounded-lg bg-[#050608] border border-cyan-900/30 space-y-1">
                            <strong className="text-cyan-300 block font-mono">{b.title}</strong>
                            <p className="text-gray-300 leading-relaxed">{b.explanation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* 6. Trade-offs */}
              <div className="terra-card bg-[#0f1218] border-amber-500/20 overflow-hidden shadow-xl">
                <button
                  type="button"
                  onClick={() => toggleTopic('risks')}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
                >
                  <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>6. POTENTIAL TRADE-OFFS & RISKS</span>
                  </div>
                  <span className="text-amber-400">
                    {expandedTopics.risks ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {expandedTopics.risks && (
                  <div className="p-6 space-y-4 text-xs font-sans">
                    {/* A Tradeoffs */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">
                        Scenario A Trade-Offs:
                      </span>
                      <ul className="space-y-2">
                        {scenarioAData.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                          <li key={i} className="p-3 rounded-lg bg-[#050608] border border-amber-900/30 space-y-1">
                            <strong className="text-amber-300 block font-mono">{t.title}</strong>
                            <p className="text-gray-300 leading-relaxed">{t.explanation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* B Tradeoffs */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase block">
                        Scenario B Trade-Offs:
                      </span>
                      <ul className="space-y-2">
                        {scenarioBData.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                          <li key={i} className="p-3 rounded-lg bg-[#050608] border border-amber-900/30 space-y-1">
                            <strong className="text-amber-300 block font-mono">{t.title}</strong>
                            <p className="text-gray-300 leading-relaxed">{t.explanation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 7 & 8: RESOURCE REQUIREMENTS & UNCERTAINTIES */}
            <div className="grid grid-cols-2 gap-6">
              {/* 7. Resource Requirements */}
              <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
                <button
                  type="button"
                  onClick={() => toggleTopic('resources')}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
                >
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                    <Coins className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>7. RESOURCE & ECONOMIC DEMANDS</span>
                  </div>
                  <span className="text-emerald-400">
                    {expandedTopics.resources ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {expandedTopics.resources && (
                  <div className="p-6 space-y-3 text-xs font-sans">
                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1.5">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                        Scenario A Capital & Maintenance:
                      </span>
                      <p className="text-gray-300 leading-relaxed">
                        {scenarioAData.metricCards.find(m => m.metric.toLowerCase().includes('budget') || m.metric.toLowerCase().includes('cost') || m.metric.toLowerCase().includes('investment'))?.description ||
                          'Requires ongoing operational budget for municipal tree care, watering, pest control, and sapling replacements.'}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1.5">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                        Scenario B Capital & Infrastructure:
                      </span>
                      <p className="text-gray-300 leading-relaxed">
                        {scenarioBData.metricCards.find(m => m.metric.toLowerCase().includes('investment') || m.metric.toLowerCase().includes('budget') || m.metric.toLowerCase().includes('cost'))?.description ||
                          'Requires major capital expenditures for generation asset installations, battery storage arrays, and high-voltage grid transmission reinforcement.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* 8. Uncertainty & Sensitivity */}
              <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
                <button
                  type="button"
                  onClick={() => toggleTopic('uncertainties')}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
                >
                  <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase">
                    <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>8. UNCERTAINTY & SENSITIVITY FACTORS</span>
                  </div>
                  <span className="text-amber-400">
                    {expandedTopics.uncertainties ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {expandedTopics.uncertainties && (
                  <div className="p-6 space-y-3 text-xs font-sans">
                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1.5">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                        Scenario A Sensitivity Drivers:
                      </span>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {scenarioAData.simpleExplanation.biggestUncertainties.map((u, i) => (
                          <li key={i}>{u}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1.5">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                        Scenario B Sensitivity Drivers:
                      </span>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {scenarioBData.simpleExplanation.biggestUncertainties.map((u, i) => (
                          <li key={i}>{u}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 9: WHY DO THESE SCENARIOS DIFFER? */}
            <div className="terra-card bg-[#0f1218] border-indigo-500/30 overflow-hidden shadow-xl">
              <button
                type="button"
                onClick={() => toggleTopic('differences')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                  <Info className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>9. WHY DO THESE SCENARIOS DIFFER?</span>
                </div>
                <span className="text-indigo-400">
                  {expandedTopics.differences ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {expandedTopics.differences && (
                <div className="p-6">
                  <p className="text-xs text-gray-200 leading-relaxed font-sans">
                    {getDifferenceExplanation()}
                  </p>
                </div>
              )}
            </div>

            {/* 10: OVERALL COMPARISON & STRATEGIC SYNTHESIS */}
            <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
              <button
                type="button"
                onClick={() => toggleTopic('synthesis')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  <Scale className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>10. OVERALL COMPARISON & STRATEGIC SYNTHESIS</span>
                </div>
                <span className="text-emerald-400">
                  {expandedTopics.synthesis ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {expandedTopics.synthesis && (
                <div className="p-6 space-y-3 text-xs text-gray-300 font-sans leading-relaxed">
                  <p>
                    Decision-making across complex long-term scenarios involves navigating distinct trade-offs rather than identifying an absolute single "winner".
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1">
                      <strong className="text-emerald-400 font-mono block">Scenario A Strategic Role:</strong>
                      <p className="text-gray-300">
                        Provides continuous, distributed local co-benefits (urban canopy shade, microclimate heat mitigation, rainwater absorption) with low operational complexity once saplings establish.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 space-y-1">
                      <strong className="text-cyan-400 font-mono block">Scenario B Strategic Role:</strong>
                      <p className="text-gray-300">
                        Provides macro-scale systemic reduction in greenhouse gas emissions and fossil-fuel dependency, but necessitates significant upfront capital financing and regulatory coordination.
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 italic pt-1 font-mono">
                    TERRA Methodology Note: Both interventions can operate synergistically within a comprehensive multi-decade climate and resilience roadmap.
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
