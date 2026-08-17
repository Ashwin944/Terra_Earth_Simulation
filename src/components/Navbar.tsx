import React from 'react';
import { ViewTab } from '../types';
import { Globe, Play, BarChart3, Clock, GitCompare, Info, Bookmark, AlertTriangle } from 'lucide-react';

interface NavbarProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  hasActiveResult: boolean;
  savedCount: number;
  onOpenSavedModal: () => void;
  showDisclaimer: boolean;
  setShowDisclaimer: (show: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  hasActiveResult,
  savedCount,
  onOpenSavedModal,
  showDisclaimer,
  setShowDisclaimer
}) => {
  const navItems: { id: ViewTab; label: string; shortLabel: string; icon: React.FC<{ className?: string }>; badge?: string }[] = [
    { id: 'HOME', label: 'HOME', shortLabel: 'Home', icon: Globe },
    { id: 'SIMULATE', label: 'SIMULATE', shortLabel: 'Simulate', icon: Play },
    { id: 'RESULTS', label: 'RESULTS', shortLabel: 'Results', icon: BarChart3 },
    { id: 'TIMELINE', label: 'TIMELINE', shortLabel: 'Timeline', icon: Clock },
    { id: 'COMPARE', label: 'COMPARE', shortLabel: 'Compare', icon: GitCompare },
    { id: 'ABOUT', label: 'ABOUT', shortLabel: 'About', icon: Info }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0c10]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Brand Logo & Name */}
            <div 
              onClick={() => setActiveTab('HOME')} 
              className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
            >
              <div className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-600 shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform shrink-0">
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-base sm:text-xl font-bold tracking-tight text-white font-mono">TERRA</span>
                <span className="text-[9px] sm:text-[10px] bg-white/10 px-1 sm:px-1.5 py-0.5 rounded text-gray-400 font-mono tracking-widest uppercase">
                  v1.0.4
                </span>
              </div>
            </div>

            {/* Desktop Nav Tabs */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isDisabled = (item.id === 'RESULTS' || item.id === 'TIMELINE') && !hasActiveResult;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (!isDisabled) setActiveTab(item.id);
                    }}
                    disabled={isDisabled}
                    title={isDisabled ? 'Run a simulation to view results' : item.label}
                    className={`flex items-center gap-1.5 py-1 text-xs font-mono uppercase tracking-wider transition-all ${
                      isActive
                        ? 'text-emerald-400 border-b-2 border-emerald-400 font-bold'
                        : isDisabled
                        ? 'text-gray-600 cursor-not-allowed opacity-50'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Action Tools */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Disclaimer Toggle */}
              <button
                onClick={() => setShowDisclaimer(!showDisclaimer)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full border text-xs transition-all flex items-center gap-1.5 ${
                  showDisclaimer 
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300 hover:text-white'
                }`}
                title="Toggle Scientific Disclaimer Notice"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono">Notice</span>
              </button>

              {/* Saved Scenarios Button */}
              <button
                onClick={onOpenSavedModal}
                className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-mono transition-all"
              >
                <Bookmark className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">Saved</span>
                {savedCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px]">
                    {savedCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Persistent Bottom Mobile Navigation Bar (Always reachable on mobile without scrolling back up) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#080a0f]/95 backdrop-blur-lg border-t border-white/15 px-1 py-1.5 flex items-center justify-around shadow-2xl safe-area-bottom">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isDisabled = (item.id === 'RESULTS' || item.id === 'TIMELINE') && !hasActiveResult;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (!isDisabled) {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={isDisabled}
              aria-label={item.label}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all min-w-[52px] min-h-[44px] ${
                isActive
                  ? 'text-emerald-400 bg-emerald-500/10 font-bold scale-105'
                  : isDisabled
                  ? 'text-gray-600 opacity-30 cursor-not-allowed'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : ''}`} />
              <span className="text-[10px] font-mono tracking-tight mt-0.5">{item.shortLabel}</span>
              {isActive && (
                <span className="w-1.5 h-0.5 rounded-full bg-emerald-400 mt-0.5"></span>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
};
