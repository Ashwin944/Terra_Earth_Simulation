import React, { useState, useEffect, useMemo } from 'react';
import { Globe, Search, Cpu, BarChart3, CheckCircle2, Loader2, Sparkles, Lightbulb } from 'lucide-react';

interface ProcessingScreenProps {
  prompt: string;
}

const FUN_FACTS = [
  "A mature tree can absorb up to 48 lbs (22 kg) of CO2 per year and produce enough oxygen for two humans.",
  "Solar power is now officially the cheapest electricity source in history according to the International Energy Agency (IEA).",
  "Mangrove coastal forests sequester carbon up to 10 times faster than tropical rainforests per square kilometer.",
  "Recycling a single aluminum can saves enough electricity to run a television for over 3 hours.",
  "Urban green roofs can reduce a building's summer cooling energy consumption by up to 30%.",
  "Every kilometer cycled instead of driven prevents roughly 250 grams of greenhouse gas emissions.",
  "Over 80% of ocean plastic pollution enters from fewer than 1,000 major rivers worldwide.",
  "The world's largest operational battery storage facility can power over 300,000 homes for 4 hours during peak demand."
];

export const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ prompt }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Pick one fun fact per loading session
  const randomFunFact = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * FUN_FACTS.length);
    return FUN_FACTS[randomIndex];
  }, []);

  const steps = [
    {
      id: 0,
      title: 'Searching the Internet',
      description: 'Connecting to online databases to find real-world statistics, survival rates, and regional baseline data...',
      icon: Search,
      badge: 'Google Search Grounding'
    },
    {
      id: 1,
      title: 'Extracting Baseline Metrics & Sources',
      description: 'Gathering scientific parameters, historical survival rates, cost figures, and source citations...',
      icon: Globe,
      badge: 'Data Extraction'
    },
    {
      id: 2,
      title: 'Simulating Multi-Decade Trajectory',
      description: 'Executing system dynamics engine to project primary and secondary domain shifts over time...',
      icon: Cpu,
      badge: 'Simulation Engine'
    },
    {
      id: 3,
      title: 'Mapping Causal Chains & Trade-offs',
      description: 'Building step-by-step cause-and-effect chains, risk analysis, and simple-language synthesis...',
      icon: BarChart3,
      badge: 'Synthesis & Results'
    }
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 2200);
    const timer2 = setTimeout(() => setCurrentStep(2), 4600);
    const timer3 = setTimeout(() => setCurrentStep(3), 6800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#050608]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="terra-card w-full max-w-2xl bg-[#0f1218] border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden my-auto">
        {/* Background glow animation */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[90px] rounded-full pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none animate-pulse"></div>

        {/* Header */}
        <div className="text-center space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 text-[10px] font-mono tracking-widest uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-emerald-400" />
            <span>TERRA REAL-TIME SIMULATION ENGINE</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white font-mono">
            Gathering Internet Data & Simulating
          </h2>

          <div className="p-3 rounded-xl bg-[#050608] border border-white/10 text-xs text-gray-300 font-sans italic max-w-xl mx-auto">
            "{prompt}"
          </div>
        </div>

        {/* Fun Fact Callout Card */}
        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-1.5 relative z-10 text-left">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-wider">
            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
            <span>DID YOU KNOW? (FUN FACT)</span>
          </div>
          <p className="text-xs font-sans text-amber-100/90 leading-relaxed pl-6">
            {randomFunFact}
          </p>
        </div>

        {/* Progress Steps List */}
        <div className="space-y-3 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = currentStep > idx;
            const isCurrent = currentStep === idx;

            return (
              <div
                key={step.id}
                className={`p-3.5 rounded-xl border transition-all flex items-start gap-3.5 ${
                  isCompleted
                    ? 'bg-emerald-950/30 border-emerald-800/40 text-emerald-300'
                    : isCurrent
                    ? 'bg-white/5 border-emerald-500/50 text-white shadow-lg shadow-emerald-500/5'
                    : 'bg-[#050608]/50 border-white/5 text-gray-500'
                }`}
              >
                <div className="pt-0.5 shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5 text-gray-600" />
                  )}
                </div>

                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">
                      {step.title}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                        isCompleted
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : isCurrent
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                          : 'bg-white/5 text-gray-600'
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <p className="text-[11px] font-sans leading-snug opacity-90">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="text-center text-[10px] font-mono text-gray-500 border-t border-white/10 pt-4">
          TERRA directly queries web grounding tools for real-world survival rates, regional studies, and domain references.
        </div>
      </div>
    </div>
  );
};
