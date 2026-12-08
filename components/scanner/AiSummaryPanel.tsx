import React from 'react';
import { BrainCircuit, AlertTriangle } from 'lucide-react';
import { Card } from '../ui/Card';

export const AiSummaryPanel: React.FC = () => {
  return (
    <Card
      title="Neural Diagnostic Assessment"
      subtitle="AI vulnerability correlation & exploit analysis"
      headerAction={
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Critical Risk Detected</span>
        </div>
      }
    >
      <div className="flex items-start gap-4 mt-2 p-3.5 rounded-lg bg-blue-950/20 border border-blue-500/20">
        <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
          <BrainCircuit className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-200 leading-relaxed">
            Target exhibits unescaped user inputs in the authentication pipeline. Parameter reflection permits
            remote execution vectors.
          </p>
          <p className="text-[11px] font-mono text-slate-400">
            Recommended Action: Implement strict parameterized statement isolation immediately to retain ISO 27001 validation.
          </p>
        </div>
      </div>
    </Card>
  );
};
