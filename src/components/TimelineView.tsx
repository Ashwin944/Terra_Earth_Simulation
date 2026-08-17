import React, { useState } from 'react';
import { SimulationResult } from '../types';
import {
  Clock,
  Calendar,
  CheckCircle2,
  Info,
  Milestone as MilestoneIcon,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Activity,
  TrendingUp,
  Sparkles,
  Maximize2,
  Minimize2,
  ChevronsUpDown
} from 'lucide-react';

interface TimelineViewProps {
  result: SimulationResult;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ result }) => {
  const [selectedYear, setSelectedYear] = useState<number>(result.milestones[0]?.year || result.timeSeries[0]?.year || 2026);

  // Topic-level expand/collapse states
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    chronology: true,
    milestones: true,
  });

  // Individual milestone detail expand states (default to all expanded)
  const [expandedMilestones, setExpandedMilestones] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    result.milestones.forEach((m) => {
      initial[m.year] = true;
    });
    return initial;
  });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleMilestone = (year: number) => {
    setExpandedMilestones(prev => ({ ...prev, [year]: !prev[year] }));
  };

  const setAllExpanded = (expand: boolean) => {
    setExpandedSections({
      chronology: expand,
      milestones: expand,
    });
    const msState: Record<number, boolean> = {};
    result.milestones.forEach(m => {
      msState[m.year] = expand;
    });
    setExpandedMilestones(msState);
  };

  const activeMilestonesExpanded = Object.values(expandedMilestones).filter(Boolean).length;
  const areAllExpanded = expandedSections.chronology && expandedSections.milestones && activeMilestonesExpanded === result.milestones.length;

  const getUncertaintyBadge = (confidenceOrUncertainty: string) => {
    const cUpper = (confidenceOrUncertainty || '').toUpperCase();
    if (cUpper.includes('HIGH') && (cUpper.includes('CONFIDENCE') || !cUpper.includes('UNCERTAINTY'))) {
      return (
        <span className="px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 text-[10px] font-mono font-bold uppercase tracking-wider">
          UNCERTAINTY : LOW
        </span>
      );
    }
    if (cUpper.includes('LOW') && (cUpper.includes('CONFIDENCE') || !cUpper.includes('UNCERTAINTY'))) {
      return (
        <span className="px-2.5 py-1 rounded bg-rose-950/80 text-rose-300 border border-rose-700/60 text-[10px] font-mono font-bold uppercase tracking-wider">
          UNCERTAINTY : HIGH
        </span>
      );
    }
    if (cUpper.includes('LOW')) {
      return (
        <span className="px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 text-[10px] font-mono font-bold uppercase tracking-wider">
          UNCERTAINTY : LOW
        </span>
      );
    }
    if (cUpper.includes('HIGH')) {
      return (
        <span className="px-2.5 py-1 rounded bg-rose-950/80 text-rose-300 border border-rose-700/60 text-[10px] font-mono font-bold uppercase tracking-wider">
          UNCERTAINTY : HIGH
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded bg-amber-950/80 text-amber-300 border border-amber-700/60 text-[10px] font-mono font-bold uppercase tracking-wider">
        UNCERTAINTY : MODERATE
      </span>
    );
  };

  // Single Source of Truth: Find the exact state snapshot from result.timeSeries
  const selectedDataPoint = result.timeSeries.find(t => t.year === selectedYear) || result.timeSeries[0];
  const startYear = result.scenario.startYear || 2026;
  const endYear = startYear + (result.scenario.selectedTimeHorizon || 50);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 sm:space-y-8">
      {/* Header Banner */}
      <div className="terra-card p-4 sm:p-6 border-white/10 bg-[#0f1218] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 shadow-xl">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>CHRONOLOGICAL SCENARIO TRAJECTORY ({startYear} → {endYear})</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-bold text-white font-mono leading-tight">
            {result.scenario.title}
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-3xl leading-relaxed font-sans">
            Multi-decade progression tracking key milestones, critical turning points, and state changes derived directly from the simulation model.
          </p>
        </div>

        <div className="p-3 sm:px-4 sm:py-3 rounded-xl bg-[#050608] border border-white/10 flex md:flex-col items-center md:items-end justify-between shrink-0">
          <div className="text-[10px] font-mono text-gray-400 uppercase">TIME HORIZON</div>
          <div className="text-base sm:text-xl font-bold font-mono text-emerald-400">{result.scenario.selectedTimeHorizon} Years</div>
          <div className="text-[10px] sm:text-[11px] text-gray-500 font-mono">{startYear} – {endYear}</div>
        </div>
      </div>

      {/* Global Compress & Expand Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#0f1218] border border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2 text-gray-300">
          <ChevronsUpDown className="w-4 h-4 text-emerald-400" />
          <span className="text-gray-400">Milestone Cards:</span>
          <span className="text-white font-bold">{activeMilestonesExpanded} / {result.milestones.length} Detailed</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAllExpanded(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-700/60 flex items-center gap-1.5 transition-all text-[11px] font-bold"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand All</span>
          </button>
          <button
            type="button"
            onClick={() => setAllExpanded(false)}
            className="px-3 py-1.5 rounded-lg bg-[#050608] hover:bg-white/5 text-gray-300 border border-white/10 hover:border-white/20 flex items-center gap-1.5 transition-all text-[11px]"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Compress All</span>
          </button>
        </div>
      </div>

      {/* 1. Interactive Chronological Progress Axis & State Snapshot */}
      <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
        <button
          type="button"
          onClick={() => toggleSection('chronology')}
          className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>1. INTERACTIVE CHRONOLOGY & SNAPSHOT</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] sm:text-xs font-mono text-gray-400">
              Active Year: <strong className="text-emerald-300 font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800">{selectedYear}</strong>
            </span>
            <span className="text-emerald-400">
              {expandedSections.chronology ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </div>
        </button>

        {expandedSections.chronology && (
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
            {/* Timeline Horizontal Progression Strip */}
            <div className="relative py-2 sm:py-4">
              <div className="absolute top-1/2 left-2 right-2 sm:left-4 sm:right-4 h-0.5 bg-gradient-to-r from-emerald-500/20 via-cyan-500/40 to-emerald-500/20 -translate-y-1/2 rounded"></div>

              <div className="relative z-10 flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x">
                {result.timeSeries.map((pt) => {
                  const isSelected = pt.year === selectedYear;
                  const matchingMilestone = result.milestones.find(m => m.year === pt.year);

                  return (
                    <button
                      key={pt.year}
                      onClick={() => setSelectedYear(pt.year)}
                      className={`flex flex-col items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all border shrink-0 snap-center group min-w-[64px] min-h-[44px] ${
                        isSelected
                          ? 'bg-gradient-to-b from-emerald-500 to-teal-600 text-slate-950 font-bold border-emerald-300 shadow-lg shadow-emerald-500/25 scale-105'
                          : 'bg-[#050608] text-gray-300 border-white/10 hover:border-emerald-500/40 hover:text-white'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold tracking-tight">{pt.year}</span>
                      <div className="flex items-center gap-1">
                        <span
                          className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors ${
                            isSelected
                              ? 'bg-slate-950 ring-2 ring-white/60'
                              : matchingMilestone
                              ? 'bg-emerald-400'
                              : 'bg-gray-600 group-hover:bg-emerald-400'
                          }`}
                        />
                      </div>
                      {matchingMilestone && (
                        <span className={`text-[8px] sm:text-[9px] font-mono uppercase tracking-tighter truncate max-w-[70px] ${isSelected ? 'text-slate-900 font-bold' : 'text-emerald-400'}`}>
                          Milestone
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic State Snapshot Card for Selected Year */}
            {selectedDataPoint && (
              <div className="p-3.5 sm:p-5 rounded-xl bg-[#050608] border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 border-b border-white/10 pb-2.5 sm:pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-xs font-mono uppercase text-gray-300 font-bold">
                      MODELED STATE SNAPSHOT IN YEAR <span className="text-cyan-300 font-extrabold">{selectedYear}</span>
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">
                    {selectedYear === startYear ? 'Baseline Year' : `${selectedYear - startYear} Years from Baseline`}
                  </span>
                </div>

                {/* Variable Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {result.chartSeries.map((s) => {
                    const val = selectedDataPoint[s.key];
                    return (
                      <div key={s.key} className="p-2.5 sm:p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5 sm:space-y-1 hover:border-cyan-500/30 transition-colors">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-tight block truncate">
                          {s.label}
                        </span>
                        <div className="text-base sm:text-xl font-bold font-mono text-cyan-200 truncate">
                          {typeof val === 'number' ? val.toLocaleString() : (val ?? 'N/A')}
                          <span className="text-[10px] sm:text-xs font-sans font-normal text-gray-400 ml-1">{s.unit}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. Key Strategic Milestones & Turning Points */}
      <div className="terra-card bg-[#0f1218] border-white/10 overflow-hidden shadow-xl">
        <button
          type="button"
          onClick={() => toggleSection('milestones')}
          className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors border-b border-white/10"
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            <MilestoneIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>2. KEY STRATEGIC MILESTONES & TURNING POINTS ({result.milestones.length})</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
              {expandedSections.milestones ? 'Click to compress' : 'Click to expand'}
            </span>
            <span className="text-emerald-400">
              {expandedSections.milestones ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </div>
        </button>

        {expandedSections.milestones && (
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {result.milestones.map((ms, index) => {
                const isCurrentYear = ms.year === selectedYear;
                const isDetailsOpen = !!expandedMilestones[ms.year];
                const msPoint = result.timeSeries.find(t => t.year === ms.year);

                return (
                  <div
                    key={index}
                    className={`terra-card p-4 sm:p-6 space-y-3 sm:space-y-4 transition-all bg-[#050608] border-white/10 hover:border-emerald-500/40 flex flex-col justify-between ${
                      isCurrentYear ? 'terra-card-active ring-1 ring-emerald-500/50' : ''
                    }`}
                  >
                    <div className="space-y-3 sm:space-y-4">
                      {/* Milestone Header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs sm:text-sm font-mono font-bold">
                            {ms.year}
                          </span>
                          <span className="text-[10px] sm:text-xs font-mono text-gray-400">MILESTONE #{index + 1}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getUncertaintyBadge(ms.confidence)}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleMilestone(ms.year);
                            }}
                            className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                            title={isDetailsOpen ? 'Compress Details' : 'Expand Details'}
                          >
                            {isDetailsOpen ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                          </button>
                        </div>
                      </div>

                      {/* Title & Narrative Event */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition-colors font-mono">
                          "{ms.title}"
                        </h3>
                        <p className="text-xs text-gray-300 leading-relaxed font-sans">
                          {ms.event}
                        </p>
                      </div>

                      {/* Collapsible Details Content */}
                      {isDetailsOpen && (
                        <div className="space-y-3 pt-1 border-t border-white/10">
                          {/* Quantitative Model State for this Milestone */}
                          {msPoint && (
                            <div className="p-2.5 sm:p-3 rounded-lg bg-[#0f1218] border border-white/10 space-y-1 sm:space-y-1.5">
                              <div className="text-[10px] font-mono text-gray-400 uppercase flex items-center justify-between">
                                <span className="text-emerald-400 font-semibold">MODEL STATE AT {ms.year}:</span>
                                <span>{ms.year - startYear} YRS ELAPSED</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5 sm:gap-2 text-xs font-mono text-cyan-300">
                                {result.chartSeries.slice(0, 3).map((cs) => (
                                  <span key={cs.key} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] sm:text-[11px]">
                                    {cs.label}: <strong className="text-white">{typeof msPoint[cs.key] === 'number' ? Number(msPoint[cs.key]).toLocaleString() : msPoint[cs.key]}</strong> {cs.unit}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Why It Matters Callout */}
                          <div className="p-3 sm:p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                            <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                              <Info className="w-3.5 h-3.5 shrink-0" />
                              <span>WHY IT MATTERS:</span>
                            </div>
                            <p className="text-xs text-gray-300 leading-relaxed font-sans">
                              {ms.whyItMatters}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-2.5 sm:pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-emerald-400">
                      <button
                        type="button"
                        onClick={() => setSelectedYear(ms.year)}
                        className="text-[10px] sm:text-[11px] text-gray-400 hover:text-emerald-300 flex items-center gap-1"
                      >
                        <span>{isCurrentYear ? 'Currently active' : 'Click to inspect in snapshot above'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMilestone(ms.year)}
                        className="flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-400 hover:text-emerald-300"
                      >
                        <span>{isDetailsOpen ? 'Compress' : 'Expand Details'}</span>
                        {isDetailsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

