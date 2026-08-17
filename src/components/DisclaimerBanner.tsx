import React from 'react';
import { ShieldAlert, X } from 'lucide-react';

interface DisclaimerBannerProps {
  onDismiss?: () => void;
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ onDismiss, compact = false }) => {
  return (
    <div className={`w-full bg-amber-950/40 border-b border-amber-500/30 text-amber-200/90 ${compact ? 'py-2 px-4' : 'py-3 px-4 sm:px-6'}`}>
      <div className="max-w-7xl mx-auto flex items-start gap-3 justify-between">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs font-sans leading-relaxed">
            <strong className="font-semibold text-amber-300 font-mono tracking-wider mr-1.5 uppercase">IMPORTANT:</strong>
            TERRA explores possible outcomes under specified assumptions. It is <span className="underline decoration-amber-500/50">not a guaranteed prediction of the future</span>. Long-term results are inherently uncertain and depend on baseline data quality, unforeseen policy changes, and real-world complex adaptive conditions.
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 text-amber-400 hover:text-amber-200 hover:bg-amber-900/40 rounded transition-colors shrink-0"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
