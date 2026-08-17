import React, { useState, useEffect } from 'react';
import { ViewTab, SimulationResult, AssumptionParam } from './types';
import { DEMO_SCENARIOS } from './data/demoScenarios';
import { generateFallbackSimulation } from './utils/simulationModels';
import { Navbar } from './components/Navbar';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { HomeView } from './components/HomeView';
import { SimulateView } from './components/SimulateView';
import { ResultsView } from './components/ResultsView';
import { TimelineView } from './components/TimelineView';
import { CompareView } from './components/CompareView';
import { AboutView } from './components/AboutView';
import { SavedScenariosModal } from './components/SavedScenariosModal';
import { ProcessingScreen } from './components/ProcessingScreen';
import { AlertTriangle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('HOME');
  const [activeResult, setActiveResult] = useState<SimulationResult | null>(DEMO_SCENARIOS.chennai_trees);
  const [currentPrompt, setCurrentPrompt] = useState<string>('What if Chennai plants 1 million trees over 50 years?');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(true);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState<boolean>(false);
  const [savedScenarios, setSavedScenarios] = useState<SimulationResult[]>([]);

  // Load saved scenarios from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('terra_saved_scenarios');
      if (stored) {
        setSavedScenarios(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load saved scenarios from localStorage:', err);
    }
  }, []);

  // Save scenario to localStorage
  const handleSaveScenario = (res: SimulationResult) => {
    setSavedScenarios((prev) => {
      if (prev.some((s) => s.id === res.id)) return prev;
      const updated = [res, ...prev];
      try {
        localStorage.setItem('terra_saved_scenarios', JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to persist to localStorage:', err);
      }
      return updated;
    });
  };

  // Delete saved scenario
  const handleDeleteSavedScenario = (id: string) => {
    setSavedScenarios((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      try {
        localStorage.setItem('terra_saved_scenarios', JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to update localStorage:', err);
      }
      return updated;
    });
  };

  // Run Simulation Handler
  const handleRunSimulation = async (
    prompt: string,
    horizon: number = 50,
    customAssumptions?: AssumptionParam[],
    presetResult?: SimulationResult
  ) => {
    setIsLoading(true);
    setErrorMsg(null);
    setCurrentPrompt(prompt);

    const minDelay = new Promise(resolve => setTimeout(resolve, 3500));

    try {
      const fetchPromise = fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          timeHorizon: horizon,
          userAssumptions: customAssumptions
        })
      });

      const [response] = await Promise.all([fetchPromise, minDelay]);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Simulation server error (${response.status})`);
      }

      const result: SimulationResult = await response.json();
      setActiveResult(result);
      setActiveTab('RESULTS');
    } catch (err: any) {
      console.warn('Simulation API call error, using local calibrated simulation:', err);
      await minDelay;
      
      const fallbackResult = generateFallbackSimulation(prompt, horizon);
      setActiveResult(fallbackResult);
      setActiveTab('RESULTS');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navigation Topbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveResult={!!activeResult}
        savedCount={savedScenarios.length}
        onOpenSavedModal={() => setIsSavedModalOpen(true)}
        showDisclaimer={showDisclaimer}
        setShowDisclaimer={setShowDisclaimer}
      />

      {/* Mandatory Scientific Disclaimer Notice */}
      {showDisclaimer && (
        <DisclaimerBanner onDismiss={() => setShowDisclaimer(false)} />
      )}

      {/* Error Alert Message */}
      {errorMsg && (
        <div className="max-w-7xl mx-auto px-4 mt-4 w-full">
          <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-800/80 text-rose-200 text-xs font-mono flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={() => setErrorMsg(null)}
              className="px-2 py-1 rounded bg-rose-900 text-rose-100 hover:bg-rose-800"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Processing overlay when loading internet data & simulation */}
      {isLoading && <ProcessingScreen prompt={currentPrompt} />}

      {/* Main Content Area */}
      <main className="flex-1 pb-20 md:pb-8">
        {activeTab === 'HOME' && (
          <HomeView
            onSelectScenario={(scenario) => {
              setActiveResult(scenario);
              setCurrentPrompt(scenario.scenario.rawPrompt);
              setActiveTab('SIMULATE');
            }}
            onStartCustomSimulation={(prompt, horizon = 50) => {
              handleRunSimulation(prompt, horizon);
            }}
          />
        )}

        {activeTab === 'SIMULATE' && (
          <SimulateView
            initialResult={activeResult}
            rawPrompt={currentPrompt}
            onRunSimulation={(prompt, horizon, assumptions) => {
              handleRunSimulation(prompt, horizon, assumptions);
            }}
            onSelectScenarioPreset={(preset) => {
              setActiveResult(preset);
              setCurrentPrompt(preset.scenario.rawPrompt);
            }}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'RESULTS' && activeResult && (
          <ResultsView
            result={activeResult}
            onSaveSimulation={handleSaveScenario}
            isSaved={savedScenarios.some((s) => s.id === activeResult.id)}
          />
        )}

        {activeTab === 'TIMELINE' && activeResult && (
          <TimelineView result={activeResult} />
        )}

        {activeTab === 'COMPARE' && (
          <CompareView
            currentResult={activeResult}
            savedScenarios={savedScenarios}
          />
        )}

        {activeTab === 'ABOUT' && <AboutView />}
      </main>

      {/* Saved Scenarios Drawer / Modal */}
      <SavedScenariosModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedScenarios={savedScenarios}
        onLoadScenario={(res) => {
          setActiveResult(res);
          setCurrentPrompt(res.scenario.rawPrompt);
          setActiveTab('RESULTS');
        }}
        onDeleteScenario={handleDeleteSavedScenario}
      />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050608] py-6 px-4 text-center text-xs font-mono text-gray-500 space-y-1">
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <span className="font-bold text-white tracking-widest">TERRA</span>
          <span>•</span>
          <span>Scientific Scenario Simulation & Educational Systems Modeling Platform</span>
        </div>
        <p className="text-[11px] text-gray-500 max-w-2xl mx-auto">
          TERRA models potential long-term system dynamics under explicit assumptions. It is an exploratory modeling tool, not a guaranteed forecast of future reality.
        </p>
      </footer>
    </div>
  );
}
