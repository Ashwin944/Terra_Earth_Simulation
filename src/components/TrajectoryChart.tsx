import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { ChartSeries, YearDataPoint } from '../types';
import {
  Activity,
  Layers,
  TreePine,
  ShieldAlert,
  Percent,
  Sliders,
  TrendingUp,
  Info,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface TrajectoryChartProps {
  timeSeries: YearDataPoint[];
  chartSeries: ChartSeries[];
  scenarioTitle?: string;
  startYear?: number;
  timeHorizon?: number;
  isCompact?: boolean;
}

export const TrajectoryChart: React.FC<TrajectoryChartProps> = ({
  timeSeries,
  chartSeries,
  scenarioTitle = '',
  startYear = 2026,
  timeHorizon = 50,
  isCompact = false
}) => {
  const [activeMetricKey, setActiveMetricKey] = useState<string>(
    chartSeries.length > 0 ? chartSeries[0].key : ''
  );
  const [chartMode, setChartMode] = useState<'FOCUS' | 'NORMALIZED' | 'DEMOGRAPHICS'>('FOCUS');

  // Synchronize activeMetricKey if chartSeries changes across scenario switches
  React.useEffect(() => {
    if (chartSeries.length > 0 && !chartSeries.some((s) => s.key === activeMetricKey)) {
      setActiveMetricKey(chartSeries[0].key);
    }
  }, [chartSeries, activeMetricKey]);

  // Detect if current scenario includes demographic or tree cohort series
  const hasDemographics = useMemo(() => {
    return timeSeries.some(
      (pt) => 'cumulativeMortality' in pt || 'totalPlanted' in pt || 'netSurviving' in pt
    );
  }, [timeSeries]);

  // If demographic series is unavailable in current scenario, switch out of DEMOGRAPHICS mode
  React.useEffect(() => {
    if (!hasDemographics && chartMode === 'DEMOGRAPHICS') {
      setChartMode('FOCUS');
    }
  }, [hasDemographics, chartMode]);

  // Available series with fallback colors
  const activeSeriesConfig = useMemo(() => {
    return chartSeries.find((s) => s.key === activeMetricKey) || chartSeries[0];
  }, [chartSeries, activeMetricKey]);

  // Compute domain & statistics for the focused metric
  const metricStats = useMemo(() => {
    if (!activeSeriesConfig || !timeSeries.length) return null;
    const values = timeSeries
      .map((pt) => pt[activeSeriesConfig.key])
      .filter((v): v is number => typeof v === 'number');

    if (!values.length) return null;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const startVal = values[0];
    const endVal = values[values.length - 1];
    const delta = endVal - startVal;
    const pctChange = startVal !== 0 ? ((delta / Math.abs(startVal)) * 100).toFixed(1) : 'N/A';

    // Domain calculation with 8% visual padding
    const range = max - min;
    const padding = range === 0 ? (max === 0 ? 1 : Math.abs(max) * 0.1) : range * 0.08;
    const domainMin = min >= 0 && min - padding < 0 && min === 0 ? 0 : Math.floor((min - padding) * 10) / 10;
    const domainMax = Math.ceil((max + padding) * 10) / 10;

    return {
      min,
      max,
      startVal,
      endVal,
      delta,
      pctChange,
      domain: [domainMin, domainMax] as [number, number]
    };
  }, [activeSeriesConfig, timeSeries]);

  // Normalized time series (0–100% relative progress) to eliminate flat-line scaling errors
  const normalizedTimeSeries = useMemo(() => {
    if (!timeSeries.length || !chartSeries.length) return [];

    // Calculate min/max for each series across time
    const bounds: Record<string, { min: number; max: number }> = {};
    chartSeries.forEach((s) => {
      const vals = timeSeries
        .map((pt) => pt[s.key])
        .filter((v): v is number => typeof v === 'number');
      bounds[s.key] = {
        min: vals.length ? Math.min(...vals) : 0,
        max: vals.length ? Math.max(...vals) : 1
      };
    });

    return timeSeries.map((pt) => {
      const normPt: Record<string, any> = { year: pt.year };
      chartSeries.forEach((s) => {
        const val = pt[s.key];
        if (typeof val === 'number') {
          const { min, max } = bounds[s.key];
          const range = max - min;
          // Normalized value between 0 and 100
          normPt[`${s.key}_norm`] = range === 0 ? 50 : Math.round(((val - min) / range) * 100);
          normPt[s.key] = val; // Preserve raw value for tooltip
        }
      });
      return normPt;
    });
  }, [timeSeries, chartSeries]);

  // Format tick labels
  const formatYAxisTick = (val: number) => {
    if (chartMode === 'NORMALIZED') return `${val}%`;
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(0)}k`;
    return `${val}`;
  };

  // Custom rich Tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-[#0b0e14]/95 border border-white/20 rounded-xl p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs max-w-xs space-y-2">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <span className="text-gray-400 font-bold text-[11px] uppercase tracking-wider">
            Year {label}
          </span>
          <span className="text-[10px] text-cyan-400 font-sans">
            +{label - startYear} yrs
          </span>
        </div>

        <div className="space-y-1.5">
          {payload.map((item: any) => {
            const rawKey = item.dataKey.replace('_norm', '');
            const seriesInfo = chartSeries.find((s) => s.key === rawKey) || {
              label: item.name,
              unit: ''
            };
            const rawVal = item.payload[rawKey] ?? item.value;

            let formattedVal = rawVal;
            if (typeof rawVal === 'number') {
              formattedVal = rawVal.toLocaleString(undefined, {
                maximumFractionDigits: 2
              });
            }

            return (
              <div key={item.dataKey} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color || item.stroke }}
                  />
                  <span className="text-gray-300 truncate text-[11px]">
                    {seriesInfo.label}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-white text-[11px]">
                    {formattedVal}
                  </span>{' '}
                  <span className="text-gray-400 text-[10px]">
                    {seriesInfo.unit}
                  </span>
                  {chartMode === 'NORMALIZED' && (
                    <div className="text-[9px] text-cyan-400">
                      ({item.value}% of max)
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Top Controls: Mode Switcher & Metric Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1.5 bg-[#050608] p-1 rounded-lg border border-white/10 shrink-0">
          <button
            onClick={() => setChartMode('FOCUS')}
            className={`px-3 py-1 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
              chartMode === 'FOCUS'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-700/80 font-bold shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Activity className="w-3 h-3" />
            <span>Single Metric Focus</span>
          </button>

          <button
            onClick={() => setChartMode('NORMALIZED')}
            className={`px-3 py-1 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
              chartMode === 'NORMALIZED'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/80 font-bold shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Percent className="w-3 h-3" />
            <span>Normalized Comparison (0–100%)</span>
          </button>

          {hasDemographics && (
            <button
              onClick={() => setChartMode('DEMOGRAPHICS')}
              className={`px-3 py-1 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
                chartMode === 'DEMOGRAPHICS'
                  ? 'bg-amber-950 text-amber-300 border border-amber-700/80 font-bold shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <TreePine className="w-3 h-3" />
              <span>Planting vs. Mortality</span>
            </button>
          )}
        </div>

        {/* Series Focus Pills (shown when in Single Metric Focus mode) */}
        {chartMode === 'FOCUS' && (
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {chartSeries.map((s) => (
              <button
                key={s.key}
                onClick={() => setActiveMetricKey(s.key)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all shrink-0 flex items-center gap-1.5 ${
                  activeMetricKey === s.key
                    ? 'bg-cyan-950/90 text-cyan-200 border-cyan-500 font-bold shadow-sm'
                    : 'bg-[#050608] text-gray-400 border-white/10 hover:text-gray-200 hover:border-white/20'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Focus Metric Summary Stats Header */}
      {chartMode === 'FOCUS' && metricStats && activeSeriesConfig && (() => {
        const isTreeMetric = activeSeriesConfig.unit.toLowerCase().includes('tree') || 
                             activeSeriesConfig.key.toLowerCase().includes('tree') ||
                             activeSeriesConfig.key === 'netSurviving' ||
                             activeSeriesConfig.key === 'totalPlanted';
        const isPctMetric = activeSeriesConfig.unit.includes('%');
        
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#050608]/80 border border-white/10 rounded-xl p-3 text-xs font-mono">
            <div className="border-r border-white/10 pr-2">
              <span className="text-[10px] text-gray-500 block uppercase">
                {isTreeMetric && metricStats.startVal === 0 ? `${startYear} (Scenario Start)` : `${startYear} Baseline`}
              </span>
              <span className="text-white font-bold text-sm">
                {isTreeMetric && metricStats.startVal === 0 
                  ? `0 newly planted scenario trees`
                  : `${metricStats.startVal.toLocaleString()} ${activeSeriesConfig.unit}`}
              </span>
            </div>
            <div className="border-r border-white/10 pr-2">
              <span className="text-[10px] text-gray-500 block uppercase">Target ({startYear + timeHorizon})</span>
              <span className="text-cyan-300 font-bold text-sm">
                {isTreeMetric && activeSeriesConfig.key === 'netSurviving'
                  ? `${metricStats.endVal.toLocaleString()} surviving scenario trees`
                  : `${metricStats.endVal.toLocaleString()} ${activeSeriesConfig.unit}`}
              </span>
            </div>
            <div className="border-r border-white/10 pr-2">
              <span className="text-[10px] text-gray-500 block uppercase">Net Horizon Delta</span>
              <span
                className={`font-bold text-sm ${
                  metricStats.delta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {metricStats.delta >= 0 ? '+' : ''}
                {isPctMetric 
                  ? `${metricStats.delta.toFixed(1)} percentage points` 
                  : `${metricStats.delta.toLocaleString()} ${activeSeriesConfig.unit}`}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Trajectory Scale</span>
              <span className="text-gray-300 text-xs flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-cyan-400" />
                {isPctMetric
                  ? `${metricStats.delta >= 0 ? '+' : ''}${metricStats.delta.toFixed(1)} percentage points`
                  : metricStats.pctChange !== 'N/A' 
                    ? `${metricStats.pctChange}%` 
                    : 'Calibrated'}
              </span>
            </div>
          </div>
        );
      })()}

      {/* Demographics / Tree Mortality Explanation Banner */}
      {chartMode === 'DEMOGRAPHICS' && (
        <div className="bg-amber-950/30 border border-amber-700/40 rounded-xl p-3 text-xs text-amber-200/90 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-amber-300">
              Tree Demographics & Mortality Dynamics
            </p>
            <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
              In urban forestry, annual mortality occurs every year due to sapling transplant shock, heat stress, and dry spells. 
              Out of <strong>1,000,000 planted saplings</strong> (20k/yr × 50 yrs), an estimated <strong>250,000 trees die</strong> (25% cumulative mortality loss), 
              leaving <strong>750,000 net surviving mature trees</strong> actively generating shade, cooling, and carbon sequestration.
            </p>
          </div>
        </div>
      )}

      {/* Normalized Mode Explanation Banner */}
      {chartMode === 'NORMALIZED' && (
        <div className="bg-emerald-950/30 border border-emerald-700/40 rounded-xl p-3 text-xs text-emerald-200/90 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-emerald-300">
              Normalized Trajectory Scaling (0–100% Range)
            </p>
            <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
              All multi-decade metrics are indexed to their individual baseline-to-target span. This prevents large-magnitude variables (like 750,000 trees) from flattening small-magnitude indicators (like 1.4°C cooling or 23.2% canopy) into unreadable horizontal lines.
            </p>
          </div>
        </div>
      )}

      {/* Main Chart Canvas */}
      <div className={`${isCompact ? 'h-64' : 'h-80'} w-full pt-2`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartMode === 'FOCUS' ? (
            /* Single Metric Focus Line Chart */
            <LineChart
              data={timeSeries}
              margin={{ top: 10, right: 15, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis
                dataKey="year"
                stroke="#64748b"
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <YAxis
                stroke="#64748b"
                domain={metricStats?.domain || ['auto', 'auto']}
                tickFormatter={formatYAxisTick}
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '6px' }} />
              {activeSeriesConfig && (
                <Line
                  type="monotone"
                  dataKey={activeSeriesConfig.key}
                  name={`${activeSeriesConfig.label} (${activeSeriesConfig.unit})`}
                  stroke={activeSeriesConfig.color}
                  strokeWidth={3}
                  dot={{ r: 4, fill: activeSeriesConfig.color }}
                  activeDot={{ r: 6, stroke: '#ffffff', strokeWidth: 2 }}
                />
              )}
            </LineChart>
          ) : chartMode === 'NORMALIZED' ? (
            /* Normalized 0-100% Comparison Chart */
            <LineChart
              data={normalizedTimeSeries}
              margin={{ top: 10, right: 15, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis
                dataKey="year"
                stroke="#64748b"
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <YAxis
                stroke="#64748b"
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '6px' }} />
              {chartSeries.map((s) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={`${s.key}_norm`}
                  name={`${s.label} (${s.unit})`}
                  stroke={s.color}
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: s.color }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          ) : (
            /* Demographics & Mortality Breakdown Chart */
            <LineChart
              data={timeSeries}
              margin={{ top: 10, right: 15, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis
                dataKey="year"
                stroke="#64748b"
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <YAxis
                stroke="#64748b"
                tickFormatter={formatYAxisTick}
                tick={{ fontSize: 10, fontFamily: 'monospace' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '6px' }} />
              <Line
                type="monotone"
                dataKey="totalPlanted"
                name="Total Planted Trees (Saplings)"
                stroke="#38bdf8"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#38bdf8' }}
              />
              <Line
                type="monotone"
                dataKey="cumulativeMortality"
                name="Cumulative Tree Deaths (Mortality Loss)"
                stroke="#ef4444"
                strokeWidth={2.5}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: '#ef4444' }}
              />
              <Line
                type="monotone"
                dataKey="netSurviving"
                name="Net Surviving Living Trees (Active Canopy)"
                stroke="#10b981"
                strokeWidth={3.5}
                dot={{ r: 4, fill: '#10b981' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
