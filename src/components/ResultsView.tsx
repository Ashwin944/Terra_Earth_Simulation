import React, { useState } from 'react';
import { SimulationResult } from '../types';
import { TrajectoryChart } from './TrajectoryChart';
import {
  Activity,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Layers,
  Globe,
  ExternalLink,
  FileText,
  Clock,
  Milestone as MilestoneIcon,
  ShieldAlert,
  Info,
  Maximize2,
  Minimize2,
  ChevronsUpDown
} from 'lucide-react';

interface ResultsViewProps {
  result: SimulationResult;
  onSaveSimulation: (res: SimulationResult) => void;
  isSaved: boolean;
}

export type ResultsMobileTab = 'OVERVIEW' | 'IMPACTS' | 'TIMELINE' | 'RISKS' | 'CONCLUSION';

export const ResultsView: React.FC<ResultsViewProps> = ({
  result,
  onSaveSimulation,
  isSaved
}) => {
  const [mobileTab, setMobileTab] = useState<ResultsMobileTab>('OVERVIEW');
  const [expandedMilestones, setExpandedMilestones] = useState<Record<number, boolean>>({});

  // Topic-level collapse / expand states
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    primaryOutcome: true,
    baselines: true,
    metrics: true,
    trajectory: true,
    causalChain: true,
    benefits: true,
    tradeoffs: true,
    conclusion: true,
    transparency: false
  });

  const toggleSection = (sectionKey: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const setAllSections = (expand: boolean) => {
    setExpandedSections({
      primaryOutcome: expand,
      baselines: expand,
      metrics: expand,
      trajectory: expand,
      causalChain: expand,
      benefits: expand,
      tradeoffs: expand,
      conclusion: expand,
      transparency: expand
    });
    // Also expand/collapse milestone details
    if (expand) {
      const allMs: Record<number, boolean> = {};
      result.milestones.forEach(m => { allMs[m.year] = true; });
      setExpandedMilestones(allMs);
    } else {
      setExpandedMilestones({});
    }
  };

  const totalSections = Object.keys(expandedSections).length;
  const activeExpandedCount = Object.values(expandedSections).filter(Boolean).length;
  const areAllExpanded = activeExpandedCount === totalSections;

  const toggleMilestoneExpanded = (year: number) => {
    setExpandedMilestones(prev => ({ ...prev, [year]: !prev[year] }));
  };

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

  const formatUncertaintyText = (confidenceOrUncertainty: string) => {
    if (!confidenceOrUncertainty) return 'UNCERTAINTY : MODERATE';
    const cUpper = confidenceOrUncertainty.toUpperCase();
    if (cUpper.includes('HIGH') && (cUpper.includes('CONFIDENCE') || !cUpper.includes('UNCERTAINTY'))) {
      return 'UNCERTAINTY : LOW';
    }
    if (cUpper.includes('LOW') && (cUpper.includes('CONFIDENCE') || !cUpper.includes('UNCERTAINTY'))) {
      return 'UNCERTAINTY : HIGH';
    }
    if (cUpper.includes('LOW')) return 'UNCERTAINTY : LOW';
    if (cUpper.includes('HIGH')) return 'UNCERTAINTY : HIGH';
    return 'UNCERTAINTY : MODERATE';
  };

  const getUncertaintyBadge = (confidenceOrUncertainty: string) => {
    const formatted = formatUncertaintyText(confidenceOrUncertainty);
    if (formatted === 'UNCERTAINTY : LOW') {
      return <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono font-bold uppercase">{formatted}</span>;
    }
    if (formatted === 'UNCERTAINTY : MODERATE') {
      return <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-mono font-bold uppercase">{formatted}</span>;
    }
    return <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 text-[10px] font-mono font-bold uppercase">{formatted}</span>;
  };

  const mobileTabsList: { id: ResultsMobileTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'OVERVIEW', label: 'OVERVIEW', icon: Activity },
    { id: 'IMPACTS', label: 'IMPACTS', icon: TrendingUp },
    { id: 'TIMELINE', label: 'TIMELINE', icon: Clock },
    { id: 'RISKS', label: 'RISKS', icon: AlertTriangle },
    { id: 'CONCLUSION', label: 'CONCLUSION', icon: Sparkles }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-8">
      {/* Header Banner */}
      <div className="terra-card p-4 sm:p-6 border-white/10 bg-[#0f1218] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 shadow-xl">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
            <span className="truncate">SIMULATION RESULTS ({result.scenario.selectedTimeHorizon} YEARS)</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-bold text-white font-mono leading-tight">
            {result.scenario.title}
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-3xl leading-relaxed">
            {result.scenario.summary}
          </p>
        </div>

        <button
          onClick={() => onSaveSimulation(result)}
          disabled={isSaved}
          className={`px-4 sm:px-5 py-2.5 rounded-full font-mono text-xs uppercase font-bold flex items-center justify-center gap-2 border transition-all shrink-0 w-full sm:w-auto ${
            isSaved
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60 cursor-default'
              : 'bg-white/5 hover:bg-white/10 text-gray-100 border-white/10 hover:border-emerald-500/50'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-emerald-400' : ''}`} />
          <span>{isSaved ? 'SAVED TO LOCAL' : 'SAVE SIMULATION'}</span>
        </button>
      </div>

      {/* Global Compress & Expand Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#0f1218] border border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2 text-gray-300">
          <ChevronsUpDown className="w-4 h-4 text-emerald-400" />
          <span className="text-gray-400">Topic Sections:</span>
          <span className="text-white font-bold">{activeExpandedCount} / {totalSections} Expanded</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAllSections(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-700/60 flex items-center gap-1.5 transition-all text-[11px] font-bold"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand All</span>
          </button>
          <button
            type="button"
            onClick={() => setAllSections(false)}
            className="px-3 py-1.5 rounded-lg bg-[#050608] hover:bg-white/5 text-gray-300 border border-white/10 hover:border-white/20 flex items-center gap-1.5 transition-all text-[11px]"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Compress All</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE SEGMENTED CATEGORY NAVIGATION (VISIBLE ON < md BREAKPOINT)        */}
      {/* OVERVIEW | IMPACTS | TIMELINE | RISKS | CONCLUSION                        */}
      {/* ========================================================================= */}
      <div className="md:hidden sticky top-14 z-30 bg-[#07090e]/95 backdrop-blur-md pt-1 pb-2 border-b border-white/10 -mx-3 px-3">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {mobileTabsList.map((tab) => {
            const Icon = tab.icon;
            const isActive = mobileTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setMobileTab(tab.id);
                  window.scrollTo({ top: 120, behavior: 'smooth' });
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-[#0f1218] text-gray-400 border border-white/10 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-emerald-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE TAB VIEWS (RENDER ONLY ACTIVE TAB ON MOBILE TO ELIMINATE SCROLLING) */}
      {/* ========================================================================= */}

      {/* MOBILE TAB 1: OVERVIEW */}
      <div className={`md:hidden ${mobileTab === 'OVERVIEW' ? 'block' : 'hidden'} space-y-4`}>
        {/* Most Important Modeled Outcome & Short Takeaway */}
        <div className="terra-card bg-indigo-950/30 border-indigo-500/30 overflow-hidden">
          <button
            onClick={() => toggleSection('primaryOutcome')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2 text-[10px] uppercase font-mono font-bold text-indigo-400 tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>PRIMARY MODELED OUTCOME</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-indigo-300">
              {expandedSections.primaryOutcome ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>
          
          {expandedSections.primaryOutcome && (
            <div className="px-4 pb-4 space-y-2.5 border-t border-indigo-500/20 pt-3">
              <p className="text-xs text-gray-200 leading-relaxed">
                {result.simpleExplanation.whatCouldHappen}
              </p>
              <div className="p-2.5 rounded-lg bg-indigo-900/30 border border-indigo-700/40 text-[11px] text-indigo-200">
                <strong className="font-mono text-indigo-300 uppercase block mb-0.5">Key Takeaway:</strong>
                {result.simpleExplanation.keyTakeaway}
              </div>
            </div>
          )}
        </div>

        {/* Key Metrics */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden">
          <button
            onClick={() => toggleSection('metrics')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>KEY IMPACT METRICS ({result.metricCards.length})</span>
            </span>
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              {expandedSections.metrics ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.metrics && (
            <div className="p-3.5 pt-0 border-t border-white/10 grid grid-cols-1 gap-2.5 mt-3">
              {result.metricCards.map((card) => (
                <div key={card.id} className="p-3 rounded-lg bg-[#050608] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="text-xs font-bold text-white font-mono">{card.metric}</span>
                    <div className="flex items-center gap-1">
                      {getStatusBadge(card.status)}
                      {getUncertaintyBadge(card.confidence)}
                    </div>
                  </div>
                  <div className="text-xl font-light text-white font-mono py-1 border-y border-white/10">
                    {card.valueOrRange} <span className="text-xs text-gray-400 font-sans">{card.unit}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-snug">{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Grounded Baseline Summary Accordion */}
        <div className="terra-card bg-[#0f1218] border-cyan-500/30 overflow-hidden">
          <button
            onClick={() => toggleSection('baselines')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 uppercase">
              <Globe className="w-3.5 h-3.5" />
              <span>EMPIRICAL BASELINE DATA ({result.baselines.length})</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-300">
              {expandedSections.baselines ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.baselines && (
            <div className="p-3.5 pt-0 space-y-2 border-t border-white/10 mt-3">
              {result.baselines.map((b) => (
                <div key={b.id} className="p-2.5 rounded-lg bg-[#050608] border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400">
                    <span>{b.metricName}</span>
                    <span>{b.year} Baseline</span>
                  </div>
                  <div className="text-base font-mono text-white">
                    {b.value} <span className="text-xs text-gray-400">{b.unit}</span>
                  </div>
                  <div className="text-[10px] text-gray-400 italic">Source: {b.source}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Nav to Next Category */}
        <div className="pt-2 flex justify-between gap-2">
          <button
            onClick={() => setMobileTab('IMPACTS')}
            className="w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center justify-center gap-1.5"
          >
            <span>Next: View Impacts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* MOBILE TAB 2: IMPACTS */}
      <div className={`md:hidden ${mobileTab === 'IMPACTS' ? 'block' : 'hidden'} space-y-4`}>
        {/* Time Series Chart */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden">
          <button
            onClick={() => toggleSection('trajectory')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold text-cyan-400 tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>TRAJECTORY PROJECTION</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-300">
              {expandedSections.trajectory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.trajectory && (
            <div className="p-3.5">
              <TrajectoryChart
                timeSeries={result.timeSeries}
                chartSeries={result.chartSeries}
                scenarioTitle={result.scenario.title}
                startYear={result.scenario.startYear || 2026}
                timeHorizon={result.scenario.selectedTimeHorizon || 50}
                isCompact={true}
              />
            </div>
          )}
        </div>

        {/* Causal Chain */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden">
          <button
            onClick={() => toggleSection('causalChain')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>CAUSAL RELATIONSHIP CHAIN ({result.causalChain.length} STEPS)</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              {expandedSections.causalChain ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.causalChain && (
            <div className="p-3.5 space-y-2.5">
              {result.causalChain.map((node, index) => (
                <div key={index} className="p-3 rounded-xl bg-[#050608] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
                      Step {node.step} • {node.domain}
                    </span>
                    <span className="text-gray-400 font-mono text-[10px]">{formatUncertaintyText(node.certainty)}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white font-mono">{node.title}</h4>
                  <p className="text-[11px] text-gray-300 leading-snug">{node.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Potential System Benefits */}
        <div className="terra-card bg-[#0f1218] border-emerald-500/20 overflow-hidden">
          <button
            onClick={() => toggleSection('benefits')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>POTENTIAL SYSTEM BENEFITS ({result.benefitsAndTradeoffs.potentialBenefits.length})</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              {expandedSections.benefits ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.benefits && (
            <div className="p-3.5 space-y-2">
              {result.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-[#050608] border border-emerald-900/30 space-y-1">
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-emerald-200">{b.title}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 shrink-0">
                      {b.impactLevel}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-snug">{b.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Navigation Footer */}
        <div className="pt-2 flex justify-between gap-2">
          <button
            onClick={() => setMobileTab('OVERVIEW')}
            className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
          >
            ← Overview
          </button>
          <button
            onClick={() => setMobileTab('TIMELINE')}
            className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center justify-center gap-1"
          >
            <span>Timeline →</span>
          </button>
        </div>
      </div>

      {/* MOBILE TAB 3: TIMELINE */}
      <div className={`md:hidden ${mobileTab === 'TIMELINE' ? 'block' : 'hidden'} space-y-4`}>
        <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[10px] uppercase font-mono font-bold text-emerald-400 tracking-wider flex items-center gap-1.5">
              <MilestoneIcon className="w-3.5 h-3.5" />
              <span>STRATEGIC MILESTONES ({result.milestones.length})</span>
            </span>
            <span className="text-[10px] font-mono text-gray-400">
              {result.scenario.selectedTimeHorizon} Years
            </span>
          </div>

          <div className="space-y-2.5">
            {result.milestones.map((ms, idx) => {
              const isExpanded = !!expandedMilestones[ms.year];
              return (
                <div key={idx} className="p-3 rounded-xl bg-[#050608] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-mono font-bold">
                      {ms.year}
                    </span>
                    {getUncertaintyBadge(ms.confidence)}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white font-mono">{ms.title}</h4>
                    <p className="text-[11px] text-gray-300 leading-snug mt-1">{ms.event}</p>
                  </div>

                  {/* Expandable Why It Matters Toggle */}
                  <div className="pt-1.5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => toggleMilestoneExpanded(ms.year)}
                      className="w-full flex items-center justify-between text-[11px] font-mono text-emerald-400 hover:text-emerald-300"
                    >
                      <span className="flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        <span>{isExpanded ? 'Hide Details' : 'View Why It Matters'}</span>
                      </span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    {isExpanded && (
                      <p className="text-xs text-gray-300 leading-relaxed font-sans pt-1.5">
                        {ms.whyItMatters}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Navigation Footer */}
        <div className="pt-2 flex justify-between gap-2">
          <button
            onClick={() => setMobileTab('IMPACTS')}
            className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
          >
            ← Impacts
          </button>
          <button
            onClick={() => setMobileTab('RISKS')}
            className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center justify-center gap-1"
          >
            <span>Risks →</span>
          </button>
        </div>
      </div>

      {/* MOBILE TAB 4: RISKS */}
      <div className={`md:hidden ${mobileTab === 'RISKS' ? 'block' : 'hidden'} space-y-4`}>
        {/* Trade-offs & Risks */}
        <div className="terra-card bg-[#0f1218] border-amber-500/30 overflow-hidden">
          <button
            onClick={() => toggleSection('tradeoffs')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>POTENTIAL TRADE-OFFS & RISKS ({result.benefitsAndTradeoffs.potentialTradeoffs.length})</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-amber-300">
              {expandedSections.tradeoffs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.tradeoffs && (
            <div className="p-3.5 space-y-2">
              {result.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-[#050608] border border-amber-900/30 space-y-1">
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-amber-200">{t.title}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800 shrink-0">
                      SEVERITY: {t.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-snug">{t.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Biggest Uncertainties */}
        <div className="terra-card p-3.5 bg-[#0f1218] border-white/10 space-y-3">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider border-b border-white/10 pb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>BIGGEST UNCERTAINTIES & SENSITIVITIES</span>
          </div>
          <ul className="space-y-2 text-xs text-gray-300 font-sans">
            {result.simpleExplanation.biggestUncertainties.map((u, i) => (
              <li key={i} className="p-2.5 rounded-lg bg-[#050608] border border-white/10 flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>{u}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Navigation Footer */}
        <div className="pt-2 flex justify-between gap-2">
          <button
            onClick={() => setMobileTab('TIMELINE')}
            className="w-1/2 py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
          >
            ← Timeline
          </button>
          <button
            onClick={() => setMobileTab('CONCLUSION')}
            className="w-1/2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center justify-center gap-1"
          >
            <span>Conclusion →</span>
          </button>
        </div>
      </div>

      {/* MOBILE TAB 5: CONCLUSION */}
      <div className={`md:hidden ${mobileTab === 'CONCLUSION' ? 'block' : 'hidden'} space-y-4`}>
        {/* Simple-Language Conclusion Card */}
        <div className="terra-card bg-indigo-950/30 border-indigo-500/30 overflow-hidden">
          <button
            onClick={() => toggleSection('conclusion')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SIMPLE-LANGUAGE CONCLUSION</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-indigo-300">
              {expandedSections.conclusion ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.conclusion && (
            <div className="p-4 space-y-3">
              <p className="text-xs text-gray-200 leading-relaxed">
                {result.simpleExplanation.whatCouldHappen}
              </p>
              <div className="p-3 rounded-xl bg-indigo-900/40 border border-indigo-700/50 space-y-1">
                <span className="text-[10px] font-mono text-indigo-300 uppercase font-bold tracking-wider block">
                  KEY TAKEAWAY:
                </span>
                <p className="text-xs font-medium text-white leading-snug">
                  {result.simpleExplanation.keyTakeaway}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Model Transparency Accordion */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden">
          <button
            onClick={() => toggleSection('transparency')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-mono font-bold text-white uppercase">
                MODEL ASSUMPTIONS & TRANSPARENCY
              </span>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              {expandedSections.transparency ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {expandedSections.transparency && (
            <div className="p-3.5 border-t border-white/10 space-y-3 text-xs text-gray-300 font-mono bg-[#050608]">
              <div className="space-y-1">
                <span className="text-emerald-400 font-bold">Key Assumptions:</span>
                <ul className="list-disc list-inside text-gray-400 font-sans space-y-0.5">
                  {result.modelTransparency.keyAssumptions.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1">
                <span className="text-emerald-400 font-bold">Simulation Method:</span>
                <p className="text-gray-400 font-sans">{result.modelTransparency.simulationMethod}</p>
              </div>

              <div className="p-2 rounded bg-white/5 border border-white/10 text-[10px] text-gray-400 italic">
                Scientific Notice: TERRA outputs are multi-domain model approximations intended for scenario exploration.
              </div>
            </div>
          )}
        </div>

        {/* Quick Navigation Footer */}
        <div className="pt-2 flex justify-between gap-2">
          <button
            onClick={() => setMobileTab('RISKS')}
            className="w-full py-2.5 rounded-xl bg-white/5 text-gray-300 border border-white/10 text-xs font-mono font-bold"
          >
            ← Risks & Uncertainties
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP VIEW (md: AND ABOVE RETAINS FULL DETAILED DASHBOARD LAYOUT)       */}
      {/* ========================================================================= */}
      <div className="hidden md:block space-y-8">
        {/* Real-World Baseline Data & Web Sources Section */}
        <div className="terra-card bg-[#0f1218] border-cyan-500/30 overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('baselines')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                  REAL-WORLD BASELINE DATA & SOURCES ({result.baselines.length} PARAMETERS)
                </span>
                <span className="text-[11px] text-gray-400 font-sans">
                  Grounded web retrieval and empirical historical baselines for {result.scenario.location}.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                {expandedSections.baselines ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.baselines ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-cyan-400" />}
            </div>
          </button>

          {expandedSections.baselines && (
            <div className="p-6 space-y-4">
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                TERRA automatically retrieved real-world baseline parameters, historical survival rates, and study sources from the internet for this scenario:
              </p>

              <div className="grid grid-cols-3 gap-4">
                {result.baselines.map((b) => (
                  <div key={b.id} className="p-4 rounded-xl bg-[#050608] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-cyan-400 font-semibold">{b.category}</span>
                      <span className="text-gray-500">{b.year} Baseline</span>
                    </div>
                    <div className="text-xs font-bold text-white font-mono">{b.metricName}</div>
                    <div className="text-xl font-light text-cyan-200 font-mono">
                      {b.value} <span className="text-xs text-gray-400">{b.unit}</span>
                    </div>
                    <div className="pt-2 border-t border-white/10 text-[10px] text-gray-400 font-sans flex items-start gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="italic">Source: {b.source}</span>
                    </div>
                  </div>
                ))}
              </div>

              {result.groundingSources && result.groundingSources.length > 0 && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold block">
                    VERIFIED WEB CITATIONS & SOURCES:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {result.groundingSources.map((src, i) => (
                      <a
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/50 text-[11px] font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span>{src.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 1. Core Metrics Cards Grid */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('metrics')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-bold font-mono">
                  1. CORE IMPACT METRICS & ESTIMATES ({result.metricCards.length} INDICATORS)
                </h2>
                <span className="text-[11px] text-gray-400 font-sans">
                  Modeled key performance indicators, cumulative ranges, and confidence levels.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                {expandedSections.metrics ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.metrics ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
            </div>
          </button>

          {expandedSections.metrics && (
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                {result.metricCards.map((card) => (
                  <div key={card.id} className="terra-card p-5 space-y-3 flex flex-col justify-between bg-[#050608] border-white/10">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1.5 flex-wrap">
                        {getStatusBadge(card.status)}
                        {getUncertaintyBadge(card.confidence)}
                      </div>
                      <h3 className="text-[11px] font-bold text-gray-300 uppercase tracking-tight font-mono">
                        {card.metric}
                      </h3>
                    </div>

                    <div className="py-2 border-y border-white/10">
                      <div className="text-3xl font-light text-white font-mono">
                        {card.valueOrRange} <span className="text-xs font-sans font-normal text-gray-400">{card.unit}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 leading-snug">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. Interactive Charts & Projections */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('trajectory')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-2.5">
              <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-mono block">
                  2. TIME-SERIES SIMULATION TRAJECTORY ({result.scenario.startYear || 2026} – {(result.scenario.startYear || 2026) + result.scenario.selectedTimeHorizon})
                </span>
                <span className="text-[11px] text-gray-400 font-sans">
                  Multi-decade projection curves across interconnected variables.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                {expandedSections.trajectory ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.trajectory ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-cyan-400" />}
            </div>
          </button>

          {expandedSections.trajectory && (
            <div className="p-6">
              <TrajectoryChart
                timeSeries={result.timeSeries}
                chartSeries={result.chartSeries}
                scenarioTitle={result.scenario.title}
                startYear={result.scenario.startYear || 2026}
                timeHorizon={result.scenario.selectedTimeHorizon || 50}
                isCompact={false}
              />
            </div>
          )}
        </div>

        {/* 3. Causal Relationship Chain */}
        <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('causalChain')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold font-mono block">
                  3. CAUSAL RELATIONSHIP CHAIN ({result.causalChain.length} STAGES)
                </span>
                <span className="text-[11px] text-gray-400 font-sans">
                  Mechanistic Cause → Effect → Secondary Feedback pathways.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                {expandedSections.causalChain ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.causalChain ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
            </div>
          </button>

          {expandedSections.causalChain && (
            <div className="p-6">
              <div className="grid grid-cols-5 gap-3 relative">
                {result.causalChain.map((node, index) => (
                  <div key={index} className="relative group">
                    <div className="terra-card p-4 space-y-2 h-full flex flex-col justify-between bg-[#050608] border-white/10 group-hover:border-emerald-500/40">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                            {node.step}
                          </span>
                          <span className="text-[10px] font-mono text-gray-500 uppercase">{node.domain}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors font-mono">
                          {node.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-snug">
                          {node.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-gray-400">
                        <span className="text-emerald-400/90 font-semibold">{formatUncertaintyText(node.certainty)}</span>
                      </div>
                    </div>

                    {index < result.causalChain.length - 1 && (
                      <div className="flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-emerald-500/50">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Benefits vs Trade-offs Split View */}
        <div className="grid grid-cols-2 gap-6">
          {/* Potential Benefits */}
          <div className="terra-card bg-[#0f1218] border-emerald-500/20 overflow-hidden shadow-xl">
            <button
              onClick={() => toggleSection('benefits')}
              className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>4A. POTENTIAL SYSTEM BENEFITS ({result.benefitsAndTradeoffs.potentialBenefits.length})</span>
              </div>
              <span className="text-emerald-400">
                {expandedSections.benefits ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </span>
            </button>

            {expandedSections.benefits && (
              <div className="p-6 space-y-3">
                {result.benefitsAndTradeoffs.potentialBenefits.map((b, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#050608] border border-emerald-900/30 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-emerald-200 font-mono">{b.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                        IMPACT: {b.impactLevel}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-snug">{b.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Potential Trade-offs / Risks */}
          <div className="terra-card bg-[#0f1218] border-amber-500/20 overflow-hidden shadow-xl">
            <button
              onClick={() => toggleSection('tradeoffs')}
              className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
            >
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase font-bold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>4B. POTENTIAL TRADE-OFFS & RISKS ({result.benefitsAndTradeoffs.potentialTradeoffs.length})</span>
              </div>
              <span className="text-amber-400">
                {expandedSections.tradeoffs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </span>
            </button>

            {expandedSections.tradeoffs && (
              <div className="p-6 space-y-3">
                {result.benefitsAndTradeoffs.potentialTradeoffs.map((t, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#050608] border border-amber-900/30 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-amber-200 font-mono">{t.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                        SEVERITY: {t.severity}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-snug">{t.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 5. Final Simple-Language Conclusion */}
        <div className="terra-card bg-[#0f1218] border-indigo-500/30 overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('conclusion')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-indigo-400 font-bold font-mono">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>5. WHAT COULD HAPPEN? (SIMPLE-LANGUAGE CONCLUSION & UNCERTAINTIES)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                {expandedSections.conclusion ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.conclusion ? <ChevronUp className="w-4 h-4 text-indigo-400" /> : <ChevronDown className="w-4 h-4 text-indigo-400" />}
            </div>
          </button>

          {expandedSections.conclusion && (
            <div className="p-6 space-y-4 text-gray-200 text-sm leading-relaxed font-sans">
              <p className="p-4 rounded-xl bg-[#050608] border border-white/10 text-sm">
                {result.simpleExplanation.whatCouldHappen}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="col-span-1 p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/50 space-y-1">
                  <span className="text-[10px] font-mono text-indigo-300 uppercase font-bold tracking-wider">
                    KEY TAKEAWAY
                  </span>
                  <p className="text-xs font-medium text-gray-200 leading-snug">
                    {result.simpleExplanation.keyTakeaway}
                  </p>
                </div>

                <div className="col-span-2 p-4 rounded-xl bg-amber-950/30 border border-amber-800/40 space-y-2">
                  <span className="text-[10px] font-mono text-amber-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>BIGGEST UNCERTAINTIES & SENSITIVITIES</span>
                  </span>
                  <ul className="grid grid-cols-2 gap-2 text-xs text-gray-300 font-sans pt-1">
                    {result.simpleExplanation.biggestUncertainties.map((u, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 6. Model Transparency ("HOW TERRA WORKED THIS OUT") */}
        <div className="terra-card border-white/10 bg-[#0f1218] overflow-hidden shadow-xl">
          <button
            onClick={() => toggleSection('transparency')}
            className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                  6. HOW TERRA WORKED THIS OUT (MODEL TRANSPARENCY & ASSUMPTIONS)
                </span>
                <span className="text-[11px] text-gray-400">
                  Transparent step-by-step breakdown of scenario inputs, formulas, and uncertainty parameters.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                {expandedSections.transparency ? 'Click to compress' : 'Click to expand'}
              </span>
              {expandedSections.transparency ? <ChevronUp className="w-5 h-5 text-gray-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
            </div>
          </button>

          {expandedSections.transparency && (
            <div className="p-6 border-t border-white/10 space-y-6 text-xs text-gray-300 font-mono bg-[#050608]">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">1. Scenario Definition</span>
                  <p className="text-gray-400 font-sans">{result.modelTransparency.scenarioSummary}</p>
                </div>
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">2. Baseline Indicators</span>
                  <p className="text-gray-400 font-sans">{result.modelTransparency.baselineDescription}</p>
                </div>
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">3. Key Model Assumptions</span>
                  <ul className="list-disc list-inside text-gray-400 font-sans space-y-1">
                    {result.modelTransparency.keyAssumptions.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">4. Core System Variables</span>
                  <ul className="list-disc list-inside text-gray-400 font-sans space-y-1">
                    {result.modelTransparency.keyVariables.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">5. Causal Relationships</span>
                  <ul className="list-disc list-inside text-gray-400 font-sans space-y-1">
                    {result.modelTransparency.causalRelationships.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold">6. Simulation Method</span>
                  <p className="text-gray-400 font-sans">{result.modelTransparency.simulationMethod}</p>
                </div>
              </div>

              <div className="p-3 rounded bg-white/5 border border-white/10 text-[11px] text-gray-400 italic">
                Scientific Notice: TERRA outputs are simplified multi-domain system estimates intended for policy exploration and educational scenario analysis. They are not deterministic predictions of real-world outcomes.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

