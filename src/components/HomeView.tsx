import React, { useState, useMemo, useEffect, useRef } from 'react';
import { DEMO_SCENARIOS } from '../data/demoScenarios';
import { SimulationResult } from '../types';
import { checkSpellingLocal, checkPromptSpelling, SpellCheckResult } from '../utils/spellcheck';
import {
  Sparkles,
  ArrowRight,
  TreePine,
  Zap,
  Waves,
  Recycle,
  Car,
  ShieldCheck,
  GitMerge,
  AlertTriangle,
  Compass,
  SlidersHorizontal,
  Globe,
  Search,
  Clock,
  Send,
  X,
  CheckCircle2,
  HelpCircle,
  Wand2
} from 'lucide-react';

interface HomeViewProps {
  onSelectScenario: (scenarioResult: SimulationResult) => void;
  onStartCustomSimulation: (prompt: string, horizon?: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectScenario, onStartCustomSimulation }) => {
  const [searchInput, setSearchInput] = useState<string>('');
  const [selectedHorizon, setSelectedHorizon] = useState<number>(50);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Spelling check states
  const [spellCheck, setSpellCheck] = useState<SpellCheckResult | null>(null);
  const [showSpellConfirmModal, setShowSpellConfirmModal] = useState<boolean>(false);
  const [isCheckingSpelling, setIsCheckingSpelling] = useState<boolean>(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced spell check as user types
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (!trimmed || trimmed.length < 4) {
      setSpellCheck(null);
      setIsCheckingSpelling(false);
      return;
    }

    // Instant local check
    const local = checkSpellingLocal(trimmed);
    if (local.hasCorrection) {
      setSpellCheck(local);
      setIsCheckingSpelling(false);
      return; // Already found high-confidence correction via fast local rules
    } else {
      setSpellCheck(null);
    }

    if (trimmed.length < 8) {
      setIsCheckingSpelling(false);
      return;
    }

    // Debounced API check for comprehensive homophones and grammar
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      setIsCheckingSpelling(true);
      try {
        const res = await checkPromptSpelling(trimmed);
        if (res.hasCorrection) {
          setSpellCheck(res);
        } else {
          setSpellCheck(null);
        }
      } catch (_e) {
        // Keep null/local result
      } finally {
        setIsCheckingSpelling(false);
      }
    }, 600);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [searchInput]);

  const scenarioCards = [
    {
      id: 'chennai_trees',
      title: 'Plant 1 Million Trees in Chennai',
      scenarioKey: 'chennai_trees',
      icon: TreePine,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-950/80 border-emerald-800/80',
      badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-700/60',
      location: 'Chennai, Tamil Nadu, India',
      horizon: '50 Years (2026–2076)',
      primaryDomain: 'Environment & Ecology',
      description: 'A 50-year urban afforestation scenario exploring tree survival, canopy expansion, microclimate effects, water interactions, carbon sequestration, and maintenance requirements in Chennai.',
      data: DEMO_SCENARIOS.chennai_trees
    },
    {
      id: 'chennai_cars',
      title: 'Universal Car Ownership in Chennai',
      scenarioKey: 'chennai_cars',
      icon: Car,
      iconColor: 'text-rose-400',
      iconBg: 'bg-rose-950/80 border-rose-800/80',
      badgeColor: 'bg-rose-950 text-rose-300 border-rose-700/60',
      location: 'Chennai Metropolitan Area',
      horizon: '25 Years (2026–2051)',
      primaryDomain: 'Mobility & Urban Systems',
      description: 'A 25-year urban mobility scenario exploring household car ownership growth, road network capacity, traffic speeds, public transit mode share, emissions, and municipal economic impacts in Chennai.',
      data: DEMO_SCENARIOS.chennai_cars
    },
    {
      id: 'india_renewables',
      title: 'India 60% Renewable Electricity by 2050',
      scenarioKey: 'india_renewables',
      icon: Zap,
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-950/80 border-amber-800/80',
      badgeColor: 'bg-amber-950 text-amber-300 border-amber-700/60',
      location: 'India National Grid',
      horizon: '25 Years (2026–2050)',
      primaryDomain: 'Energy & Power Systems',
      description: 'A 25-year power sector scenario exploring renewable capacity additions, coal power displacement, grid stability, water consumption, and capital investment requirements across the India National Grid.',
      data: DEMO_SCENARIOS.india_renewables
    },
    {
      id: 'plastic_reduction',
      title: 'Global 50% Reduction in Plastic Consumption',
      scenarioKey: 'plastic_reduction',
      icon: Recycle,
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-950/80 border-cyan-800/80',
      badgeColor: 'bg-cyan-950 text-cyan-300 border-cyan-700/60',
      location: 'Global Economy & Oceans',
      horizon: '25 Years (2026–2051)',
      primaryDomain: 'Materials & Marine Health',
      description: 'A 25-year global materials scenario exploring virgin plastic reduction, alternative bio-materials, packaging phaseout timelines, marine pollution leakage, and petrochemical lifecycle emissions.',
      data: DEMO_SCENARIOS.plastic_reduction
    },
    {
      id: 'coastal_sea_level',
      title: '1 Metre Sea-Level Rise in a Coastal Urban Region',
      scenarioKey: 'coastal_sea_level',
      icon: Waves,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-950/80 border-blue-800/80',
      badgeColor: 'bg-blue-950 text-blue-300 border-blue-700/60',
      location: 'Coastal Megacity',
      horizon: '75 Years (2026–2101)',
      primaryDomain: 'Hydrology & Civil Infrastructure',
      description: 'A 75-year coastal resilience scenario exploring sea-level rise, tidal flooding extent, storm surge risk, aquifer salinization, and protective coastal engineering adaptation requirements.',
      data: DEMO_SCENARIOS.coastal_sea_level
    }
  ];

  const quickIdeas = [
    { label: 'Tokyo: 80% Electric Transit by 2045', prompt: 'What if Tokyo shifts 80% of passenger transit to electric buses and trains over 25 years?' },
    { label: 'Restore 500k ha Mangroves in Sundarbans', prompt: 'What if we restore 500,000 hectares of mangrove forests in the Sundarbans over 50 years?' },
    { label: 'EU $100/ton Industrial Carbon Price', prompt: 'What if the European Union institutes an economy-wide carbon tax of $100 per ton over 30 years?' },
    { label: 'Bengaluru 100% Rainwater Harvesting', prompt: 'What if Bengaluru mandates and achieves 100% rooftop rainwater harvesting and lake rejuvenation over 20 years?' }
  ];

  // Filter curated cards if search matches
  const filteredCards = useMemo(() => {
    if (!searchInput.trim()) return scenarioCards;
    const q = searchInput.toLowerCase();
    return scenarioCards.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.primaryDomain.toLowerCase().includes(q)
    );
  }, [searchInput]);

  const handleSimulateCustom = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const prompt = searchInput.trim();
    if (!prompt) {
      setErrorMsg('Please enter a scenario or policy change to simulate.');
      return;
    }
    setErrorMsg(null);

    // If there is an active spelling/grammar correction that hasn't been applied, ask the user
    if (spellCheck && spellCheck.hasCorrection && spellCheck.correctedText.toLowerCase() !== prompt.toLowerCase()) {
      setShowSpellConfirmModal(true);
      return;
    }

    onStartCustomSimulation(prompt, selectedHorizon);
  };

  const handleApplyCorrection = () => {
    if (spellCheck?.correctedText) {
      setSearchInput(spellCheck.correctedText);
      setSpellCheck(null);
      setErrorMsg(null);
    }
  };

  const handleSimulateWithCorrection = (correctedPrompt: string) => {
    setShowSpellConfirmModal(false);
    setSearchInput(correctedPrompt);
    setSpellCheck(null);
    onStartCustomSimulation(correctedPrompt, selectedHorizon);
  };

  const handleSimulateAsTyped = () => {
    setShowSpellConfirmModal(false);
    onStartCustomSimulation(searchInput.trim(), selectedHorizon);
  };

  const handleSelectQuickIdea = (prompt: string) => {
    setSearchInput(prompt);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] relative overflow-hidden pt-4 sm:pt-6 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Background scientific contour glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-emerald-500/8 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[280px] bg-cyan-500/6 blur-[110px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 space-y-8 sm:space-y-10 max-w-5xl mx-auto w-full">
        {/* Hero Section */}
        <div className="text-center space-y-3 sm:space-y-4 pt-2 sm:pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-[10px] sm:text-xs font-mono tracking-wider shadow-lg">
            <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>AI-ASSISTED SCENARIO SIMULATION</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white font-mono">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              TERRA
            </span>
          </h1>

          <p className="text-xl sm:text-3xl font-semibold text-white tracking-tight max-w-2xl mx-auto font-mono">
            Explore possible futures.
          </p>

          <p className="text-xs sm:text-base text-gray-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Enter any hypothetical scenario or explore benchmark models to see how decisions reshape interconnected systems over decades.
          </p>
        </div>

        {/* PRIMARY SEARCH & CUSTOM SCENARIO INPUT BOX */}
        <div className="terra-card p-4 sm:p-6 bg-[#0f1218] border-emerald-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500"></div>

          <form onSubmit={handleSimulateCustom} className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="scenario-search-input" className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ENTER ANY SCENARIO TO SIMULATE</span>
              </label>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Horizon:</span>
                <div className="inline-flex rounded-lg bg-[#050608] border border-white/10 p-0.5">
                  {[10, 25, 50, 75].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setSelectedHorizon(yr)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                        selectedHorizon === yr
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {yr}y
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Big Search Input Field */}
            <div className="relative flex items-center">
              <div className="absolute left-3.5 sm:left-4 text-gray-500 pointer-events-none">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <input
                id="scenario-search-input"
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Type any situation: e.g., 'What if all the people in Chennai buy a car?'"
                className="w-full bg-[#050608] border-2 border-white/15 focus:border-emerald-400 rounded-xl pl-11 sm:pl-12 pr-28 sm:pr-36 py-3.5 sm:py-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all shadow-inner font-sans"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setSpellCheck(null);
                  }}
                  className="absolute right-24 sm:right-32 text-gray-500 hover:text-gray-300 p-1"
                  aria-label="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 sm:right-2 top-1.5 sm:top-2 bottom-1.5 sm:bottom-2 px-3.5 sm:px-5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-all active:scale-95"
              >
                <span>Simulate</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* REAL-TIME SPELLING & GRAMMAR SUGGESTION CARD */}
            {spellCheck && spellCheck.hasCorrection && (
              <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/80 via-teal-950/70 to-[#0f1816] border border-emerald-500/40 text-xs text-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-in fade-in slide-in-from-top-1 duration-200">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] font-bold">
                    <Wand2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>DID YOU MEAN:</span>
                    {spellCheck.changes.length > 0 && (
                      <span className="text-[10px] font-normal text-emerald-300/80 font-sans hidden sm:inline">
                        ({spellCheck.changes.map(c => c.reason).join(', ')})
                      </span>
                    )}
                  </div>
                  <div className="font-medium text-white text-xs sm:text-sm font-sans tracking-wide">
                    &ldquo;{spellCheck.correctedText}&rdquo;
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleApplyCorrection}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px] font-semibold border border-white/15 transition-all flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Apply Correction</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSimulateWithCorrection(spellCheck.correctedText)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-[11px] font-bold shadow transition-all flex items-center gap-1 active:scale-95"
                  >
                    <span>Simulate Corrected</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="text-xs text-rose-400 font-mono flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Quick Scenario Chips */}
            <div className="space-y-2 pt-1">
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                OR TRY POPULAR HYPOTHETICAL INTERVENTIONS:
              </div>
              <div className="flex flex-wrap gap-2">
                {quickIdeas.map((idea, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectQuickIdea(idea.prompt)}
                    className="text-left px-2.5 py-1.5 rounded-lg bg-[#050608] border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/40 text-[11px] font-sans text-gray-300 hover:text-emerald-200 transition-all flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>{idea.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* SPELLING CORRECTION DECISION MODAL / PROMPT */}
        {showSpellConfirmModal && spellCheck && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="bg-[#0f1218] border-2 border-emerald-500/40 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4 text-emerald-400" />
                  <span>Spelling & Grammar Correction</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSpellConfirmModal(false)}
                  className="text-gray-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm font-sans">
                <p className="text-gray-300">
                  We noticed potential typos or homophone corrections in your simulation prompt. How would you like to proceed?
                </p>

                <div className="p-3 rounded-xl bg-[#050608] border border-white/10 space-y-2">
                  <div className="text-[11px] font-mono text-gray-400 uppercase">Original Prompt (As Typed):</div>
                  <div className="text-gray-300 line-through text-xs font-sans">&ldquo;{searchInput}&rdquo;</div>

                  <div className="text-[11px] font-mono text-emerald-400 uppercase pt-1">Suggested Correction:</div>
                  <div className="text-emerald-300 font-semibold text-xs sm:text-sm font-sans">&ldquo;{spellCheck.correctedText}&rdquo;</div>
                  {spellCheck.explanation && (
                    <div className="text-[11px] text-gray-400 font-sans italic">{spellCheck.explanation}</div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleSimulateAsTyped}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-mono text-xs border border-white/15 transition-all"
                >
                  Simulate As Typed
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateWithCorrection(spellCheck.correctedText)}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5 transition-all"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Simulate with Correction</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Primary Workflow Section: CURATED BENCHMARK MODELS */}
        <div className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 border-b border-white/10 pb-2.5 sm:pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold">
                CURATED BENCHMARK MODELS
              </h2>
            </div>
            <span className="text-[10px] sm:text-xs font-mono text-gray-400">
              {filteredCards.length} scenario models available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {filteredCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.id}
                  id={`scenario-card-${card.id}`}
                  className="terra-card p-4 sm:p-5 flex flex-col justify-between hover:border-emerald-500/50 hover:bg-[#121720] transition-all group cursor-pointer space-y-3.5 sm:space-y-4"
                  onClick={() => onSelectScenario(card.data)}
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className={`p-2 sm:p-2.5 rounded-xl border ${card.iconBg}`}>
                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${card.iconColor}`} />
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${card.badgeColor}`}>
                        {card.horizon}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition-colors font-mono">
                        {card.title}
                      </h3>
                      <div className="text-[11px] font-mono text-gray-400 mt-0.5">
                        {card.location} &bull; <span className="text-gray-300">{card.primaryDomain}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 font-sans leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-400 group-hover:text-gray-300 flex items-center gap-1">
                      <SlidersHorizontal className="w-3 h-3 text-emerald-400" />
                      <span>Customizable Assumptions</span>
                    </span>
                    <button
                      type="button"
                      className="text-xs font-mono font-bold text-emerald-400 group-hover:text-emerald-300 flex items-center gap-1"
                    >
                      <span>Configure</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scientific Pillars Section */}
        <div className="pt-4 sm:pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0f1218] border border-white/10 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Grounding & Baselines</span>
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              Every simulation is grounded in real scientific benchmarks and multi-domain environmental parameters.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0f1218] border border-white/10 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold">
              <GitMerge className="w-4 h-4 text-cyan-400" />
              <span>Cross-Domain Causal Chains</span>
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              Maps multi-decade feedback loops connecting climate, water, ecology, human health, and economic costs.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0f1218] border border-white/10 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Explicit Uncertainty</span>
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              Maintains full transparency with confidence intervals, model assumptions, and sensitivity sliders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


