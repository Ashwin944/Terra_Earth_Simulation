import React from 'react';
import { SimulationResult } from '../types';
import { X, Bookmark, Trash2, ExternalLink, Calendar, MapPin, Download } from 'lucide-react';

interface SavedScenariosModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedScenarios: SimulationResult[];
  onLoadScenario: (res: SimulationResult) => void;
  onDeleteScenario: (id: string) => void;
}

export const SavedScenariosModal: React.FC<SavedScenariosModalProps> = ({
  isOpen,
  onClose,
  savedScenarios,
  onLoadScenario,
  onDeleteScenario
}) => {
  if (!isOpen) return null;

  const handleExportJSON = (res: SimulationResult) => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(res, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `TERRA_${res.scenario.title.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050608]/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="terra-card w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden bg-[#0f1218] border-white/10 shadow-2xl">
        {/* Modal Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-emerald-400" />
            <h2 className="text-[10px] uppercase tracking-widest font-mono font-bold text-white">
              SAVED SIMULATION SCENARIOS ({savedScenarios.length})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#050608] hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {savedScenarios.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Bookmark className="w-8 h-8 text-gray-600 mx-auto" />
              <p className="text-xs text-gray-400 font-mono">No saved scenarios yet.</p>
              <p className="text-xs text-gray-500">Run a scenario simulation and click "Save Simulation" to keep it here.</p>
            </div>
          ) : (
            savedScenarios.map((item) => (
              <div key={item.id} className="terra-card p-4 space-y-3 bg-[#050608] border-white/10 hover:border-emerald-500/40 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <h3 className="text-sm font-bold text-white">{item.scenario.title}</h3>
                  <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      {item.scenario.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-amber-400" />
                      {item.createdDate}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-300 font-sans line-clamp-2">
                  "{item.scenario.rawPrompt}"
                </p>

                <div className="flex items-center justify-between pt-2 text-xs font-mono">
                  <span className="text-[11px] text-gray-500">
                    Horizon: {item.scenario.selectedTimeHorizon} Years • {item.assumptions.length} Parameters
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleExportJSON(item)}
                      className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-[11px] border border-white/10"
                      title="Export scenario JSON"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Export</span>
                    </button>

                    <button
                      onClick={() => onDeleteScenario(item.id)}
                      className="p-1.5 rounded bg-white/5 hover:bg-rose-950 text-gray-400 hover:text-rose-400 transition-colors border border-white/10"
                      title="Delete saved scenario"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        onLoadScenario(item);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <span>Load Results</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
