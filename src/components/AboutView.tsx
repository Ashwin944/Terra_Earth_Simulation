import React, { useState } from 'react';
import {
  Globe,
  ShieldAlert,
  Cpu,
  Layers,
  Calculator,
  Database,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Activity,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Clock
} from 'lucide-react';

export const AboutView: React.FC = () => {
  const [showMathDetails, setShowMathDetails] = useState<boolean>(false);
  const [showWorkflowDetails, setShowWorkflowDetails] = useState<boolean>(false);
  const [showLimitationsDetails, setShowLimitationsDetails] = useState<boolean>(false);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-[10px] uppercase font-mono font-bold tracking-wider">
          <Globe className="w-3.5 h-3.5" />
          <span>System Methodology</span>
        </div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-white font-mono">
          About TERRA
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
          TERRA is an AI-assisted scenario exploration platform for evaluating multi-decade environmental, ecological, and economic interventions.
        </p>
      </div>

      {/* Mandatory Scientific Disclaimer */}
      <div className="p-4 sm:p-5 rounded-xl bg-amber-950/30 border border-amber-500/40 space-y-1.5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Scientific Notice</span>
        </div>
        <p className="text-xs text-amber-200/90 font-sans leading-relaxed">
          TERRA models possible trajectories under stated assumptions, not guaranteed future predictions. Long-term outcomes are approximations influenced by baseline data, user parameters, and real-world uncertainties.
        </p>
      </div>

      {/* 4 Core Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Pillar 1: Exploration Not Prediction */}
        <div className="terra-card p-4 sm:p-5 bg-[#0f1218] border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider border-b border-white/10 pb-2">
            <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>1. Scenario Exploration</span>
          </div>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            Rather than deterministic forecasts, TERRA runs structured "what-if" simulations across 10 to 100-year horizons to assess intervention scale, systemic benefits, and trade-offs.
          </p>
          <ul className="text-[11px] text-gray-400 font-mono space-y-1 pt-1">
            <li className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span>Explicit user assumptions</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span>Verified empirical baselines</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span>Dynamic cross-domain feedback</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: AI & Deterministic Engine */}
        <div className="terra-card p-4 sm:p-5 bg-[#0f1218] border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider border-b border-white/10 pb-2">
            <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>2. AI & Math Integration</span>
          </div>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            AI interprets prompts, categorizes domains, and synthesizes qualitative insights. All numerical metrics and time-series projections are computed using deterministic formulas.
          </p>
          <ul className="text-[11px] text-gray-400 font-mono space-y-1 pt-1">
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>AI assists narrative synthesis</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>Math governs all quantitative data</span>
            </li>
            <li className="flex items-center gap-1.5">
              <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
              <span>No hallucinated numerical metrics</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3: Interconnected Causal Cascades */}
        <div className="terra-card p-4 sm:p-5 bg-[#0f1218] border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider border-b border-white/10 pb-2">
            <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>3. Interconnected Systems</span>
          </div>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            Interventions create multi-order ripple effects. A single action propagates through climate, hydrological, ecological, and economic subsystems from a synchronized single source of truth.
          </p>
          <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 text-[11px] text-gray-300 font-mono space-y-1">
            <div className="text-emerald-300">Action → Canopy Growth</div>
            <div className="text-cyan-300">→ Microclimate Cooling & Water Infiltration</div>
            <div className="text-indigo-300">→ Carbon Sequestration & Municipal Maintenance</div>
          </div>
        </div>

        {/* Pillar 4: Uncertainty & Responsible Use */}
        <div className="terra-card p-4 sm:p-5 bg-[#0f1218] border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider border-b border-white/10 pb-2">
            <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" />
            <span>4. Limitations & Use</span>
          </div>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            Multi-decade modeling involves compounded uncertainties, including extreme weather events, species survival variances, and municipal policy shifts.
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-sans pt-1">
            <div className="p-2 rounded bg-emerald-950/30 border border-emerald-800/40 text-emerald-200">
              <strong className="block font-mono text-[10px] uppercase text-emerald-300">Best For:</strong>
              Education, exploratory scoping, and policy trade-off evaluation.
            </div>
            <div className="p-2 rounded bg-rose-950/30 border border-rose-800/40 text-rose-200">
              <strong className="block font-mono text-[10px] uppercase text-rose-300">Not For:</strong>
              Statutory environmental impact reports or financial advice.
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Technical Details */}
      <div className="space-y-3 pt-2">
        {/* Accordion 1: Mathematical Modeling Details */}
        <div className="terra-card bg-[#0f1218] border-white/10">
          <button
            onClick={() => setShowMathDetails(!showMathDetails)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors rounded-xl"
          >
            <div className="flex items-center gap-2.5">
              <Calculator className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs font-mono font-bold text-white uppercase">
                  Mathematical Engine & Currency Normalization
                </span>
                <span className="text-[11px] text-gray-400 block font-sans">
                  Deterministic equations, survival curves, and localized currency conventions.
                </span>
              </div>
            </div>
            {showMathDetails ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>

          {showMathDetails && (
            <div className="p-4 border-t border-white/10 space-y-3 text-xs text-gray-300 bg-[#050608]">
              <div className="p-3 rounded-lg bg-white/5 space-y-1 font-mono text-[11px]">
                <strong className="text-emerald-400 block">Example Formula (Afforestation Model):</strong>
                <div>Planted Trees = Annual Pace (20,000) × Years (50) = 1,000,000 saplings</div>
                <div>Surviving Population = Planted (1M) × Survival Rate (75%) = 750,000 mature trees</div>
                <div>Annual Carbon Sequestration = 750,000 × 22 kg CO2e = 16,500 tonnes CO2e/year</div>
              </div>
              <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                Calculations respect localized currency standards (₹ INR for Indian municipal budgets; $ USD for international models) to ensure contextual accuracy.
              </p>
            </div>
          )}
        </div>

        {/* Accordion 2: 9-Stage Simulation Workflow */}
        <div className="terra-card bg-[#0f1218] border-white/10">
          <button
            onClick={() => setShowWorkflowDetails(!showWorkflowDetails)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors rounded-xl"
          >
            <div className="flex items-center gap-2.5">
              <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs font-mono font-bold text-white uppercase">
                  End-to-End Simulation Architecture
                </span>
                <span className="text-[11px] text-gray-400 block font-sans">
                  The 9 sequential stages from prompt ingestion to comparative synthesis.
                </span>
              </div>
            </div>
            {showWorkflowDetails ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>

          {showWorkflowDetails && (
            <div className="p-4 border-t border-white/10 space-y-2 text-xs font-mono bg-[#050608]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { n: '01', t: 'Scenario Prompt', d: 'Natural language or preset selection.' },
                  { n: '02', t: 'Domain Extraction', d: 'Identify key sectors and boundary limits.' },
                  { n: '03', t: 'Baseline Loading', d: 'Retrieve empirical reference datasets.' },
                  { n: '04', t: 'Assumption Tuning', d: 'Configure survival and pace parameters.' },
                  { n: '05', t: 'Dynamic Execution', d: 'Compute multi-decade time-series state.' },
                  { n: '06', t: 'Results Dashboard', d: 'Present key metric cards and charts.' },
                  { n: '07', t: 'Timeline Tracker', d: 'Explore decadal milestones and turning points.' },
                  { n: '08', t: 'Dual Comparison', d: 'Contrast side-by-side interventions.' },
                  { n: '09', t: 'Synthesis', d: 'Plain-language summaries and uncertainties.' }
                ].map((s) => (
                  <div key={s.n} className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
                    <div className="text-emerald-400 font-bold text-[11px]">{s.n}. {s.t}</div>
                    <p className="text-[10px] text-gray-400 font-sans">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
